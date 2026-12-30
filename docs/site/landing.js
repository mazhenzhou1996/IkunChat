/* IkunChat landing: progressive enhancement only. The page is complete without this file. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Section reveals ---------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!reduceMotion && 'IntersectionObserver' in window && revealItems.length) {
    document.querySelectorAll('[data-reveal-group]').forEach((group) => {
      Array.from(group.children)
        .filter((el) => el.hasAttribute('data-reveal'))
        .forEach((el, i) => el.style.setProperty('--i', String(i)));
    });
    // Anything already on screen is marked visible before arming, so nothing flashes out and back in.
    const fold = window.innerHeight * 0.92;
    revealItems.forEach((el) => {
      if (el.getBoundingClientRect().top < fold) el.classList.add('is-in');
    });
    root.classList.add('reveal-ready');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealItems.forEach((el) => {
      if (!el.classList.contains('is-in')) io.observe(el);
    });
  }

  /* 2. Hero video: visible pause/play (WCAG 2.2.2) + offscreen pause ------ */
  /* The MP4 is kept off the critical path: the HTML ships <source data-src> with preload="none",
     and the source is attached only after window load (in view, motion allowed) or on an explicit click.
     Until then the bezel shows an accessible poster <img>; the <video> and the toggle ship hidden, so
     assistive tech never meets a source-less media element and no click lands before a handler exists. */
  const video = document.querySelector('.lp-stage video');
  const toggle = document.querySelector('[data-video-toggle]');
  if (video && toggle) {
    const poster = document.querySelector('.lp-stage__bezel img');
    const stage = video.closest('.lp-stage__bezel') || video; // a hidden <video> never intersects
    const pendingSources = Array.from(video.querySelectorAll('source[data-src]'));
    let hydrated = pendingSources.length === 0;
    let pageLoaded = false;
    let inView = !('IntersectionObserver' in window);
    let userPaused = reduceMotion;
    const sync = () => {
      const paused = video.paused;
      toggle.dataset.state = paused ? 'paused' : 'playing';
      toggle.setAttribute('aria-label', paused ? toggle.dataset.labelPlay : toggle.dataset.labelPause);
    };
    // Swap the static poster for the (same-sized) video only once it has a source to play.
    const reveal = () => {
      video.hidden = false;
      if (poster) poster.hidden = true;
    };
    if (hydrated) reveal();
    // Single entry point for load(): attaching sources and reloading happens at most once.
    const hydrate = () => {
      if (hydrated) return;
      hydrated = true;
      reveal();
      pendingSources.forEach((source) => {
        source.src = source.dataset.src;
        source.removeAttribute('data-src');
      });
      video.preload = 'auto';
      video.load();
    };
    const play = () => {
      hydrate();
      return video.play().catch((err) => {
        console.warn('[landing] video.play() rejected:', err.name);
        sync();
      });
    };
    // The load/paint/idle gate applies only to the first automatic start; once the user has started
    // playback, re-entering the viewport resumes immediately (an explicit Pause still wins).
    const maybeAutoplay = () => {
      if (userPaused || (!pageLoaded && !hydrated) || !inView || !video.paused) return;
      play();
    };
    toggle.addEventListener('click', () => {
      if (video.paused) {
        userPaused = false;
        play();
      } else {
        userPaused = true;
        video.pause();
        sync();
      }
    });
    toggle.hidden = false;
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => {
          // One target is observed, so the last entry of a batch is its current state.
          const entry = entries[entries.length - 1];
          if (!entry) return;
          inView = entry.isIntersecting;
          if (userPaused) return;
          if (inView) maybeAutoplay();
          else if (!video.paused) video.pause();
        },
        { threshold: 0.15 }
      ).observe(stage);
    }
    // Wait for the first-contentful-paint entry where Paint Timing exists; otherwise fall back to the next frame.
    const afterFirstPaint = (cb) => {
      let done = false;
      const run = () => {
        if (done) return;
        done = true;
        cb();
      };
      const types = (window.PerformanceObserver && PerformanceObserver.supportedEntryTypes) || [];
      if (!types.includes('paint')) {
        requestAnimationFrame(() => setTimeout(run, 0));
        return;
      }
      if (performance.getEntriesByName('first-contentful-paint').length) {
        run();
        return;
      }
      const po = new PerformanceObserver((list) => {
        if (!list.getEntriesByName('first-contentful-paint').length) return;
        po.disconnect();
        run();
      });
      po.observe({ type: 'paint', buffered: true });
      setTimeout(() => {
        po.disconnect();
        run();
      }, 3000); // FCP is never reported for pages loaded in a background tab.
    };
    const onPageLoaded = () =>
      afterFirstPaint(() => {
        const start = () => {
          pageLoaded = true;
          maybeAutoplay();
        };
        if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1000 });
        else setTimeout(start, 0);
      });
    if (document.readyState === 'complete') onPageLoaded();
    else window.addEventListener('load', onPageLoaded, { once: true });
    sync();
  }

  /* 3. Bento layout toy ---------------------------------------------------- */
  const control = document.querySelector('[data-layout-control]');
  const view = document.querySelector('[data-layout-view]');
  if (control && view) {
    view.querySelectorAll('i').forEach((cell, n) => cell.style.setProperty('--n', String(n)));
    control.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-layout]');
      if (!button) return;
      control.querySelectorAll('button[data-layout]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b === button))
      );
      view.dataset.layoutView = button.dataset.layout;
      if (!reduceMotion) {
        view.classList.remove('is-switching');
        void view.offsetWidth; // restart the pop animation
        view.classList.add('is-switching');
      }
    });
  }

  /* 4. Platform-aware shortcut keycap -------------------------------------- */
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
  const isApple = /mac|iphone|ipad|ipod/i.test(platform);
  document.querySelectorAll('[data-kbd-mod]').forEach((kbd) => {
    kbd.textContent = isApple ? '⌘ Cmd' : 'Ctrl';
  });
})();
