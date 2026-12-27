#!/usr/bin/env node
// Build the static multilingual GitHub Pages landing pages.
// Layout follows the Panelize showcase design (panelize.dev) while every piece of
// copy, screenshot, provider list and link is replaced with Panelize Enhanced content.
// Usage: node docs/build-pages.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'https://mazhenzhou1996.github.io/Panelize/';
const REPO = 'https://github.com/mazhenzhou1996/Panelize';
const UPSTREAM = 'https://github.com/Manho/Panelize';

export const LANGS = [
  { code: 'zh-CN', file: 'index.html', label: '简体中文' },
  { code: 'en', file: 'en.html', label: 'English' },
  { code: 'zh-TW', file: 'zh-TW.html', label: '繁體中文' },
  { code: 'ja', file: 'ja.html', label: '日本語' },
  { code: 'ko', file: 'ko.html', label: '한국어' },
  { code: 'ru', file: 'ru.html', label: 'Русский' },
  { code: 'de', file: 'de.html', label: 'Deutsch' },
  { code: 'es', file: 'es.html', label: 'Español' },
  { code: 'fr', file: 'fr.html', label: 'Français' },
  { code: 'it', file: 'it.html', label: 'Italiano' }
];

const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stripHtml = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const jsonForScript = (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');

const LOCALES_DIR = path.join(__dirname, 'locales');
const locales = {};
for (const lang of LANGS) {
  const p = path.join(LOCALES_DIR, `${lang.code}.json`);
  if (!fs.existsSync(p)) throw new Error(`Missing locale file: ${p}`);
  locales[lang.code] = JSON.parse(fs.readFileSync(p, 'utf8'));
}
const labels = JSON.parse(fs.readFileSync(path.join(__dirname, 'lp-labels.json'), 'utf8'));
const extraLabels = JSON.parse(fs.readFileSync(path.join(__dirname, 'lp-extra.json'), 'utf8'));

const CUSTOM_WORD = {'zh-CN':'自定义 AI · 网页与 API','en':'Custom AI · Web & API','zh-TW':'自訂 AI · 網頁與 API','ja':'カスタム AI · Web & API','ko':'사용자 지정 AI · 웹 & API','ru':'Свой AI · веб и API','de':'Eigene KI · Web & API','es':'IA propia · web y API','fr':'IA personnalisée · web et API','it':'IA personalizzata · web e API'};
const SHARE_WORD = {'zh-CN':'分享','en':'Share','zh-TW':'分享','ja':'共有','ko':'공유','ru':'Поделиться','de':'Teilen','es':'Compartir','fr':'Partager','it':'Condividi'};
const WHY_WORD = {'zh-CN':'为什么对比','en':'Why compare','zh-TW':'為什麼對比','ja':'比較する理由','ko':'비교하는 이유','ru':'Зачем сравнивать','de':'Warum vergleichen','es':'Por qué comparar','fr':'Pourquoi comparer','it':'Perché confrontare'};

const ARROW = '<svg class="i-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const STAR = '<svg class="i-star" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 2l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 11l-3.52 1.85.67-3.93L2.3 6.14l3.94-.57L8 2z"/></svg>';
const PLUS = '<svg class="i-plus-tray" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 2.5v7M4.75 6.25L8 9.5l3.25-3.25"/><path d="M2.5 10.5v1.75c0 .69.56 1.25 1.25 1.25h8.5c.69 0 1.25-.56 1.25-1.25V10.5"/></svg>';
const DOWN = '<svg class="i-edge" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M13.5 9.2A5.75 5.75 0 1 0 9.6 13.5"/><path d="M2.5 8.5c0-2.6 2.3-4.3 5.2-4.3 2.5 0 4.3 1.4 4.3 3.2 0 1.4-1.1 2.3-2.6 2.3-1.4 0-2.2-.8-2.2-1.8 0-.9.6-1.5 1.5-1.7"/><path d="M5.2 12.6c1.1.7 2.6 1 4.4.9"/></svg>';
const MARK = '<svg class="lp-mark" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false"><rect x="0" y="0" width="5" height="12" rx="1" fill="#1a1a1a"/><rect x="6" y="0" width="6" height="4.5" rx="1" fill="#ef4444"/><rect x="6" y="5.5" width="6" height="6.5" rx="1" fill="#3b82f6"/></svg>';
const MARK_LARGE = '<svg class="lp-final__mark" viewBox="0 0 88 96" aria-hidden="true" focusable="false"><rect x="0" y="0" width="36" height="96" rx="6" fill="#1a1a1a"/><rect x="42" y="0" width="46" height="36" rx="8" fill="#ef4444"/><rect x="42" y="42" width="46" height="54" rx="8" fill="#3b82f6"/></svg>';

const ICONS = [
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 5v14M15 5v14M12 12h.01"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 12l9-9h6a3 3 0 013 3v6l-9 9-9-9z"/><circle cx="15.5" cy="8.5" r="1.4"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 12h7"/><path d="M10 12l4-6h7"/><path d="M10 12h11"/><path d="M10 12l4 6h7"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12l-8.5 8.5a5 5 0 01-7-7L14 5a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3L15 8"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/><path d="M12 14v2"/></svg>'
];

function featuresFor(code, t) {
  const lp = labels[code];
  let feats = [...t.features];
  if (feats.length === 6 && lp.extraFeatures) {
    // Older locales list: slider, scroll guard, tags, Xiaohongshu/Muse, ask once, custom AI.
    // Normalize to the 8-item order used by zh-CN / en so icons and layout line up.
    feats = [feats[0], feats[1], feats[2], feats[3], feats[4], lp.extraFeatures[0], feats[5], lp.extraFeatures[1]];
  }
  return feats;
}

function buildFeatures(code, t, lp) {
  const feats = featuresFor(code, t).slice(0, 8);
  return feats.map((f, i) => {
    const icon = ICONS[i] || ICONS[4];
    if (i === 7) {
      const facts = lp.facts.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join('');
      return `          <div class="lp-cell lp-cell--ink" data-reveal>
            <span class="lp-ico">${icon}</span>
            <div class="lp-cell__body">
              <h3 class="lp-cell__title">${f.title}</h3>
              <p class="lp-cell__text">${f.desc}</p>
            </div>
            <dl class="lp-facts">${facts}</dl>
            <a class="lp-link lp-link--on-ink" href="${REPO}" target="_blank" rel="noopener"><span>${t.navGithub}</span><svg class="i-arrow-ne" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 11l6-6M6 5h5v5"/></svg></a>
          </div>`;
    }
    const cls = i === 0 ? 'lp-cell lp-cell--ask' : i === 1 ? 'lp-cell lp-cell--layouts' : 'lp-cell';
    let mini = '';
    if (i === 0) {
      mini = '<div class="lp-mini lp-mini--slider" aria-hidden="true"><span class="lp-slider__track"><i></i></span><span class="lp-slider__val">50%</span></div>';
    } else if (i === 1) {
      mini = '<ul class="lp-mini lp-mini--rows" aria-hidden="true"><li><span>Shift</span><em>OK</em><svg class="i-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 8.5l3 3 6-7"/></svg></li><li><span>Click grid</span><em>OK</em><svg class="i-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 8.5l3 3 6-7"/></svg></li></ul>';
    }
    return `          <div class="${cls}" data-reveal>
            <span class="lp-ico">${icon}</span>
            <h3 class="lp-cell__title">${f.title}</h3>
            <p class="lp-cell__text">${f.desc}</p>${mini ? '\n            ' + mini : ''}
          </div>`;
  }).join('\n');
}

function render(lang) {
  const t = locales[lang.code];
  const lp = { ...labels[lang.code], ...extraLabels[lang.code] };
  const url = BASE + lang.file;
  const ogImage = BASE + 'site/assets/hero-layout.jpg';
  const promo = (lang.code === 'zh-CN' || lang.code === 'zh-TW') ? 'zh' : 'en';
  const shareImg = promo === 'zh' ? 'share-zh.webp' : 'share-en.webp';
  const alternates = LANGS.map((l) => `  <link rel="alternate" hreflang="${l.code}" href="${BASE + l.file}">`).join('\n');
  const options = LANGS.map((l) => `            <option value="${l.file}"${l.code === lang.code ? ' selected' : ''}>${l.label}</option>`).join('\n');
  const footerLangs = LANGS.map((l) => `<li><a href="${l.file}"${l.code === lang.code ? ' aria-current="page"' : ''}>${l.label}</a></li>`).join('\n              ');

  const indexItems = lp.index.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join('\n          ');

  const allProviders = [
    ...t.providers.map((name, i) => ({ name, isNew: false, num: i + 1 })),
    ...t.newProviders.map((name, i) => ({ name, isNew: true, num: t.providers.length + i + 1 }))
  ];
  const providerItems = allProviders.map((p) =>
    `<li${p.isNew ? ' class="is-new"' : ''}><span class="lp-prov__num" aria-hidden="true">${String(p.num).padStart(2, '0')}</span><span class="lp-prov__name">${p.name}</span></li>`
  ).join('\n          ');

  const feats = featuresFor(lang.code, t);
  const byo1 = feats[6] || feats[feats.length - 1];
  const byo2 = feats[3] || feats[0];

  const shotFiles = ['preview-layout.jpg', 'preview-hybrid.jpg', 'preview-settings.jpg'];
  const gallery = t.shotCaptions.map((cap, i) => `          <figure class="lp-shot" data-reveal>
            <div class="lp-sheets"><img src="site/assets/${shotFiles[i]}" alt="${escAttr(stripHtml(cap))}" width="1200" height="800" loading="lazy" decoding="async"></div>
            <figcaption class="lp-caption"><span><b>Fig. ${String(i + 1).padStart(2, '0')}</b>${cap}</span></figcaption>
          </figure>`).join('\n');

  const tableRows = t.rows.map((r) => `              <tr>${r.map((c, i) => `<td${i === 0 ? ' class="lp-table__key"' : ''}>${c}</td>`).join('')}</tr>`).join('\n');

  const steps = t.steps.map((s, i) => `          <li data-reveal><span class="lp-steps__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${s.title}</h3><p>${s.text}</p></li>`).join('\n');

  const faqs = t.faqs.map((f, i) => `            <details class="lp-qa"${i === 0 ? ' open' : ''}>
              <summary><span>${f.q}</span><svg class="lp-qa__icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 3v10M3 8h10"/></svg></summary>
              <div class="lp-qa__body"><p>${f.a}</p></div>
            </details>`).join('\n');

  const appLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: t.appName,
    alternateName: ['Panelize Enhanced', 'Panelize 增强版', 'Panelize Enhanced fork'],
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome, Microsoft Edge, Chromium',
    softwareVersion: '2.4.x Enhanced',
    inLanguage: LANGS.map((l) => l.code),
    description: stripHtml(t.plainDescription),
    featureList: feats.map((f) => stripHtml(f.title)),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    license: 'https://opensource.org/licenses/MIT',
    codeRepository: REPO,
    downloadUrl: REPO,
    url,
    image: ogImage,
    author: { '@type': 'Person', name: 'mazhenzhou1996', url: 'https://github.com/mazhenzhou1996' }
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faqs.map((f) => ({
      '@type': 'Question',
      name: stripHtml(f.q),
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(f.a) }
    }))
  };

  return `<!DOCTYPE html>
<html lang="${lang.code}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t.title}</title>
  <meta name="description" content="${escAttr(stripHtml(t.description))}">
  <meta name="keywords" content="${escAttr(stripHtml(t.keywords))}">
  <meta name="author" content="mazhenzhou1996">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
${alternates}
  <link rel="alternate" hreflang="x-default" href="${BASE}en.html">
  <link rel="icon" href="site/assets/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="site/assets/apple-touch-icon.png">
  <meta name="theme-color" content="#f6f4f0">
  <meta name="color-scheme" content="light">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escAttr(t.appName)}">
  <meta property="og:title" content="${escAttr(t.title)}">
  <meta property="og:description" content="${escAttr(stripHtml(t.description))}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <script>document.documentElement.classList.add('js')</script>
  <link rel="stylesheet" href="site/styles.css">
  <link rel="stylesheet" href="site/landing.css">
  <link rel="stylesheet" href="site/custom.css">
  <link rel="preload" href="site/assets/fonts/InterVariable-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="site/assets/promo-${promo}-poster.webp" as="image" type="image/webp" fetchpriority="high">
  <script defer src="site/landing.js"></script>
  <script type="application/ld+json">
${jsonForScript(appLd)}
  </script>
  <script type="application/ld+json">
${jsonForScript(faqLd)}
  </script>
</head>
<body class="lp">
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="${lang.file}"><img src="site/assets/icon.svg" alt="" width="30" height="30">${t.brandHtml}</a>
      <nav class="nav" aria-label="${escAttr(t.navLabel || 'Navigation')}">
        <a class="hide-sm" href="#providers">${lp.ecosystem}</a>
        <a class="hide-sm" href="#features">${t.navFeatures}</a>
        <a class="hide-sm" href="#compare">${t.navCompare}</a>
        <a class="hide-sm" href="#faq">${t.navFaq}</a>
        <label class="lang-wrap">
          <span class="sr-only">${t.langLabel}</span>
          <select class="lang-select" aria-label="${escAttr(t.langLabel)}" onchange="if(this.value)location.href=this.value">
${options}
          </select>
        </label>
        <a class="btn btn-primary btn-small" href="#start">${t.ctaInstall}</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="lp-hero">
      <div class="lp-hero__rules" aria-hidden="true"></div>
      <div class="lp-hero__grid">
        <div class="lp-hero__head">
          <a class="lp-pill" href="#features">
            <span class="lp-pill__tag">Enhanced</span>
            <span class="lp-pill__text">${t.pill}</span>
            ${ARROW}
          </a>
          <h1 class="lp-display"><span class="lp-display__1">${t.h1a}${t.h1b}</span><span class="lp-display__2">${t.h1c}</span></h1>
        </div>

        <div class="lp-hero__copy">
          <p class="lp-lead">${t.lead}</p>
          <div class="lp-cta">
            <a class="btn btn-primary" href="${REPO}" target="_blank" rel="noopener">${PLUS}${t.ctaDownload}</a>
            <a class="btn btn-edge" href="#start">${DOWN}${t.ctaInstall}</a>
            <a class="btn btn-ghost" href="${UPSTREAM}" target="_blank" rel="noopener">${STAR}${t.ctaUpstream}</a>
          </div>
          <p class="lp-proof">${t.meta}</p>
        </div>

        <figure class="lp-figure lp-stage">
          <div class="lp-stage__frame">
            <div class="lp-stage__bezel">
              <img src="site/assets/promo-${promo}-poster.webp" width="1600" height="900" fetchpriority="high" decoding="async" alt="${escAttr(t.heroAlt)}">
              <video hidden muted loop playsinline preload="none" poster="site/assets/promo-${promo}-poster.webp" width="1600" height="900" aria-label="${escAttr(t.heroAlt)}">
                <source data-src="site/assets/promo-${promo}.mp4" type="video/mp4">
              </video>
            </div>
          </div>
          <figcaption class="lp-caption">
            <span><b>Fig. 01</b>${t.heroAlt}</span>
            <span class="lp-caption__ctl">
              <button class="lp-play" type="button" data-video-toggle data-js-only hidden data-state="paused" aria-label="${escAttr(lp.videoPlay)}" data-label-pause="${escAttr(lp.videoPause)}" data-label-play="${escAttr(lp.videoPlay)}">
                <svg class="i-pause" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5.5 3.5v9M10.5 3.5v9"/></svg>
                <svg class="i-play" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 3.5l7 4.5-7 4.5z"/></svg>
              </button>
            </span>
          </figcaption>
        </figure>

        <dl class="lp-index" aria-label="${escAttr(t.appName)}">
          ${indexItems}
        </dl>
      </div>
    </section>

    <section id="providers" class="lp-section">
      <div class="wrap">
        <header class="lp-head" data-reveal>
          <p class="lp-label">${MARK}<span class="lp-label__num">01</span><span>${lp.ecosystem}</span></p>
          <h2 class="lp-h2">${lp.providersTitle}</h2>
          <p class="lp-head__sub">${t.plainDescription}</p>
        </header>

        <p class="lp-tier"><span class="lp-tier__key">A</span>${lp.tierA}</p>
        <ul class="lp-panels lp-providers" data-reveal>
          ${providerItems}
        </ul>

        <p class="lp-tier"><span class="lp-tier__key">B</span>${lp.tierB}</p>
        <div class="lp-panels lp-byo" data-reveal>
          <a class="lp-byo__cell" href="#custom-ai">
            <span class="lp-byo__title">${byo1.title}</span>
            <span class="lp-byo__text">${byo1.desc}</span>
            <span class="lp-field" aria-hidden="true"><span class="lp-field__dim">https://</span>www.perplexity.ai<span class="lp-field__tag">Web</span></span>
          </a>
          <a class="lp-byo__cell" href="#start">
            <span class="lp-byo__title">${byo2.title}</span>
            <span class="lp-byo__text">${byo2.desc}</span>
            <span class="lp-field" aria-hidden="true"><span class="lp-field__dim">https://</span>www.xiaohongshu.com/ai_chat<span class="lp-field__tag">${lp.newBadge}</span></span>
          </a>
        </div>

        <p class="lp-providers-note">${t.notice}</p>
      </div>
    </section>

    <section id="custom-ai" class="lp-section lp-section--recessed">
      <div class="wrap">
        <header class="lp-head lp-head--compact" data-reveal>
          <p class="lp-label">${MARK}<span class="lp-label__num">02</span><span>${CUSTOM_WORD[lang.code]}</span></p>
        </header>
        <div class="lp-grid lp-dive" data-reveal-group>
          <div class="lp-dive__text" data-reveal>
            <h2 class="lp-h2 lp-h2--sm">${feats[6].title}</h2>
            <p class="lp-dive__intro">${feats[6].desc}</p>
            <dl class="lp-specs">
              ${lp.customSpecs.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join('\n              ')}
            </dl>
            <p class="lp-dive__more"><a class="lp-link" href="#start"><span>${t.ctaInstall}</span>${ARROW}</a></p>
          </div>
          <figure class="lp-figure lp-dive__fig" data-reveal>
            <div class="lp-plate">
              <div class="lp-crop lp-crop--hybrid">
                <img src="site/assets/custom-hybrid.webp" alt="${escAttr(feats[6].title)}" width="1600" height="973" loading="lazy" decoding="async">
              </div>
            </div>
            <figcaption class="lp-caption"><span><b>Fig. 02</b>${feats[6].title}</span></figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section id="features" class="lp-section">
      <div class="wrap">
        <header class="lp-head" data-reveal>
          <p class="lp-label">${MARK}<span class="lp-label__num">03</span><span>${t.navFeatures}</span></p>
          <h2 class="lp-h2">${t.featuresTitle}</h2>
          <p class="lp-head__sub">${t.featuresSub}</p>
        </header>

        <div class="lp-panels lp-bento" data-reveal-group>
${buildFeatures(lang.code, t, lp)}
        </div>

        <div id="preview" class="lp-gallery-block">
          <header class="lp-head lp-head--compact" data-reveal>
            <p class="lp-label">${MARK}<span>${lp.previewEyebrow}</span></p>
            <h2 class="lp-h2 lp-h2--sm">${t.shotsTitle}</h2>
            <p class="lp-head__sub">${t.shotsSub}</p>
          </header>
          <div class="lp-gallery" data-reveal-group>
${gallery}
          </div>
        </div>
      </div>
    </section>

    <section id="share" class="lp-section lp-section--recessed">
      <div class="wrap">
        <header class="lp-head lp-head--compact" data-reveal>
          <p class="lp-label">${MARK}<span class="lp-label__num">04</span><span>${SHARE_WORD[lang.code]}</span></p>
        </header>
        <div class="lp-grid lp-dive lp-dive--flip" data-reveal-group>
          <figure class="lp-figure lp-dive__fig" data-reveal>
            <div class="lp-sheets">
              <img src="site/assets/${shareImg}" alt="${escAttr(lp.shareCaption)}" width="1600" height="1067" loading="lazy" decoding="async">
            </div>
            <figcaption class="lp-caption"><span><b>Fig. 03</b>${lp.shareCaption}</span></figcaption>
          </figure>
          <div class="lp-dive__text" data-reveal>
            <h2 class="lp-h2 lp-h2--sm">${lp.shareTitle}</h2>
            <p class="lp-dive__intro">${lp.shareIntro}</p>
            <dl class="lp-specs">
              ${lp.shareSpecs.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join('\n              ')}
            </dl>
          </div>
        </div>
      </div>
    </section>

    <section id="why" class="lp-section">
      <div class="wrap">
        <header class="lp-head" data-reveal>
          <p class="lp-label">${MARK}<span class="lp-label__num">05</span><span>${WHY_WORD[lang.code]}</span></p>
          <h2 class="lp-h2">${lp.whyTitle}</h2>
          <p class="lp-head__sub">${lp.whySub}</p>
        </header>
        <figure class="lp-figure" data-reveal>
          <div class="lp-plate">
            <div class="lp-crop lp-crop--panel">
              <img src="site/assets/main-panel.webp" alt="${escAttr(lp.whyCaption)}" width="1600" height="975" loading="lazy" decoding="async">
            </div>
          </div>
          <figcaption class="lp-caption"><span><b>Fig. 04</b>${lp.whyCaption}</span></figcaption>
        </figure>
        <ul class="lp-panels lp-uses" data-reveal>
          ${lp.whyUses.map(([title, desc], i) => `<li><span class="lp-uses__key">${'ABC'[i]}</span><h3>${title}</h3><p>${desc}</p></li>`).join('\n          ')}
        </ul>

        <div id="compare" class="lp-compare-block">
          <header class="lp-head lp-head--compact" data-reveal>
            <p class="lp-label">${MARK}<span>${t.navCompare}</span></p>
            <h2 class="lp-h2 lp-h2--sm">${t.compareTitle}</h2>
            <p class="lp-head__sub">${t.compareSub}</p>
          </header>
          <div class="lp-table-wrap" data-reveal>
            <table class="lp-table">
              <thead><tr>${t.tableHead.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>
${tableRows}
                <tr class="lp-table__shared"><td class="lp-table__key">${t.sharedLabel}</td><td colspan="2">${t.sharedText}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <section id="start" class="lp-section lp-section--recessed">
      <div class="wrap">
        <header class="lp-head" data-reveal>
          <p class="lp-label">${MARK}<span class="lp-label__num">06</span><span>${t.navInstall}</span></p>
          <h2 class="lp-h2">${t.installTitle}</h2>
          <p class="lp-head__sub">${t.installSub}</p>
        </header>
        <ol class="lp-panels lp-steps" data-reveal-group>
${steps}
        </ol>
        <p class="lp-providers-note">${t.notice}</p>
      </div>
    </section>

    <section id="faq" class="lp-section" aria-labelledby="faq-heading">
      <div class="wrap">
        <div class="lp-grid lp-faq">
          <div class="lp-faq__aside">
            <p class="lp-label">${MARK}<span class="lp-label__num">07</span><span>${lp.faqEyebrow}</span></p>
            <h2 id="faq-heading" class="lp-h2 lp-h2--sm">${t.faqTitle}</h2>
            <p class="lp-faq__contact">${t.faqSub} <a href="${REPO}/issues" target="_blank" rel="noopener">${t.navGithub}</a></p>
          </div>
          <div class="lp-faq__list" data-reveal>
${faqs}
          </div>
        </div>
      </div>
    </section>
    <section class="lp-final">
      <div class="wrap lp-final__inner">
        <div class="lp-final__copy" data-reveal>
          <h2>${t.h1c}</h2>
          <p>${t.meta}</p>
          <div class="lp-cta">
            <a class="btn btn-primary" href="${REPO}" target="_blank" rel="noopener">${PLUS}${t.ctaDownload}</a>
            <a class="btn btn-edge" href="#start">${DOWN}${t.ctaInstall}</a>
            <a class="btn btn-ghost" href="${UPSTREAM}" target="_blank" rel="noopener">${STAR}${t.ctaUpstream}</a>
          </div>
        </div>
        ${MARK_LARGE}
      </div>
    </section>
  </main>

  <footer class="site-footer lp-footer">
    <div class="wrap">
      <div class="lp-footer__top">
        <div class="lp-footer__brand">
          <a class="brand" href="${lang.file}"><img src="site/assets/icon.svg" alt="" width="30" height="30">${t.brandHtml}</a>
          <p>${lp.footerTagline}</p>
          <p>${t.footer}</p>
        </div>
        <nav class="lp-footer__cols" aria-label="${escAttr(t.navLabel || 'Footer')}">
          <div>
            <h2 class="lp-footer__h">${t.navFeatures}</h2>
            <ul>
              <li><a href="#providers">${lp.ecosystem}</a></li>
              <li><a href="#features">${t.featuresTitle}</a></li>
              <li><a href="#preview">${t.shotsTitle}</a></li>
              <li><a href="#compare">${t.navCompare}</a></li>
            </ul>
          </div>
          <div>
            <h2 class="lp-footer__h">${t.navInstall}</h2>
            <ul>
              <li><a href="#start">${t.installTitle}</a></li>
              <li><a href="#faq">${t.faqTitle}</a></li>
              <li><a href="${REPO}" target="_blank" rel="noopener">GitHub</a></li>
              <li><a href="${REPO}/issues" target="_blank" rel="noopener">Issues</a></li>
            </ul>
          </div>
          <div>
            <h2 class="lp-footer__h">${t.ctaUpstream}</h2>
            <ul>
              <li><a href="${UPSTREAM}" target="_blank" rel="noopener">Manho/Panelize</a></li>
              <li><a href="${REPO}/blob/main/LICENSE" target="_blank" rel="noopener">MIT License</a></li>
              <li><a href="${REPO}/blob/main/PRIVACY.md" target="_blank" rel="noopener">PRIVACY.md</a></li>
            </ul>
          </div>
          <div>
            <h2 class="lp-footer__h">${t.langLabel}</h2>
            <ul class="lp-footer__langs">
              ${footerLangs}
            </ul>
          </div>
        </nav>
      </div>
      <div class="lp-footer__base">
        <span>© 2026 ${escAttr(t.appName)} · MIT License</span>
        <a href="${lang.file}">${lang.label}</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

let count = 0;
for (const lang of LANGS) {
  const html = render(lang);
  fs.writeFileSync(path.join(__dirname, lang.file), html, 'utf8');
  count++;
}
console.log(`Built ${count} language pages: ${LANGS.map((l) => l.file).join(', ')}`);