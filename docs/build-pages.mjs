#!/usr/bin/env node
// Build the multilingual personal homepage for silencesilme.
// Usage: node docs/build-pages.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = dirname(fileURLToPath(import.meta.url));
import { BASE, GITHUB, LANGS, projectMeta, COPY } from './home-data.mjs';

const ICONS = {
  tablet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h5M12 17.5h.01"/></svg>',
  library: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5z"/><path d="M4 19a2 2 0 0 1 2-2h14M8 7h8M8 11h6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5M8 10.5h5M10.5 8v5"/></svg>',
  columns: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M15 4v16M5.5 8h1M11.5 8h1M17.5 8h1"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8"/><path d="M18 13v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8A11.2 11.2 0 0 0 8.46 22.63c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.49-.29-5.11-1.25-5.11-5.55 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.31-2.63 5.25-5.13 5.53.4.35.76 1.04.76 2.1v3.11c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7.5 10.5 12 15l4.5-4.5"/><path d="M4 19.5h16"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  sun: '<svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg>',
  moon: '<svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.3 3.8 5.4 3.8 9s-1.3 6.7-3.8 9c-2.5-2.3-3.8-5.4-3.8-9S9.5 5.3 12 3z"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4-5.5-1.8L10.2 9 12 3.5zM19 3v3M17.5 4.5h3"/></svg>'
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function jsonLd(lang) {
  const t = COPY[lang.code];
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: lang.code === 'zh-CN' ? `${BASE}/` : `${BASE}/${lang.file}`,
    inLanguage: lang.code,
    mainEntity: {
      '@type': 'Person',
      name: 'silencesilme',
      alternateName: 'mazhenzhou1996',
      url: BASE + '/',
      sameAs: [GITHUB],
      description: t.metaDesc,
      knowsAbout: ['Android', 'Kotlin', 'Jetpack Compose', 'Browser Extensions', 'Chrome Extensions'],
      subjectOf: projectMeta.map((p) => ({ '@type': 'SoftwareApplication', name: p.title }))
    }
  };
}

function renderProject(lang, p, index) {
  const t = COPY[lang.code];
  const note = p.note ? (p.note[lang.code] || p.note.en || '') : '';
  const links = p.links.map((l) => {
    const label = l.labelKey === 'visitSite' ? t.visitSite : l.labelKey === 'releases' ? t.releases : t.viewCode;
    return `<a class="project-link${l.primary ? ' is-primary' : ''}" href="${l.href}" target="_blank" rel="noopener">${ICONS[l.icon]}<span>${esc(label)}</span></a>`;
  }).join('\n            ');
  const tags = p.tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join('');
  return `
        <article class="project-card" data-reveal style="--delay:${index * 70}ms">
          <div class="project-top">
            <div class="project-icon">${ICONS[p.icon]}</div>
            <span class="project-num">${String(index + 1).padStart(2, '0')} / 04</span>
          </div>
          <div class="project-meta">${esc(t.cats[index])}</div>
          <h3>${esc(p.title)}${note ? `<small>${esc(note)}</small>` : ''}</h3>
          <p class="project-desc">${esc(t.descs[index])}</p>
          <div class="tags">${tags}</div>
          <div class="project-links">
            ${links}
          </div>
        </article>`;
}

function buildPage(lang) {
  const t = COPY[lang.code];
  const canonical = lang.code === 'zh-CN' ? `${BASE}/` : `${BASE}/${lang.file}`;
  const alternates = LANGS.map((l) => {
    const href = l.code === 'zh-CN' ? `${BASE}/` : `${BASE}/${l.file}`;
    return `  <link rel="alternate" hreflang="${l.code}" href="${href}">`;
  }).join('\n');
  const langOptions = LANGS.map((l) => {
    const value = l.code === 'zh-CN' ? './' : l.file;
    const selected = l.code === lang.code ? ' selected' : '';
    return `<option value="${value}"${selected}>${esc(l.name)}</option>`;
  }).join('');
  const projects = projectMeta.map((p, i) => renderProject(lang, p, i)).join('');
  const principles = t.principles.map(([title, desc], i) => `
          <div class="principle" data-reveal style="--delay:${i * 90}ms">
            <strong>${esc(title)}</strong>
            <p>${esc(desc)}</p>
          </div>`).join('');
  const codeLines = `<span class="c-punc">{</span>
  <span class="c-key">"name"</span><span class="c-punc">:</span> <span class="c-str">"silencesilme"</span><span class="c-punc">,</span>
  <span class="c-key">"focus"</span><span class="c-punc">:</span> <span class="c-punc">[</span><span class="c-str">"Android"</span><span class="c-punc">,</span> <span class="c-str">"Compose"</span><span class="c-punc">,</span>
            <span class="c-str">"Extensions"</span><span class="c-punc">]</span><span class="c-punc">,</span>
  <span class="c-key">"mode"</span><span class="c-punc">:</span> <span class="c-str">"local-first"</span>
<span class="c-punc">}</span>`;

  return `<!DOCTYPE html>
<html lang="${lang.code}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.metaTitle)}</title>
  <meta name="description" content="${esc(t.metaDesc)}">
  <meta name="author" content="silencesilme">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${canonical}">
${alternates}
  <link rel="alternate" hreflang="x-default" href="${BASE}/">
  <link rel="icon" href="assets/icon.svg" type="image/svg+xml">
  <meta name="theme-color" content="#f6f4ef" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#070b14" media="(prefers-color-scheme: dark)">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="silencesilme">
  <meta property="og:title" content="${esc(t.metaTitle)}">
  <meta property="og:description" content="${esc(t.metaDesc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${BASE}/assets/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="${lang.og}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(t.metaTitle)}">
  <meta name="twitter:description" content="${esc(t.metaDesc)}">
  <meta name="twitter:image" content="${BASE}/assets/og.png">
  <script>document.documentElement.classList.add('js');</script>
  <link rel="stylesheet" href="assets/home.css">
  <script defer src="assets/home.js"></script>
  <script type="application/ld+json">
${JSON.stringify(jsonLd(lang), null, 2)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">${esc(t.skip)}</a>

  <header class="site-header">
    <div class="wrap nav">
      <a class="brand" href="./" aria-label="silencesilme">
        <img class="brand-mark" src="assets/icon.svg" alt="" width="32" height="32">
        <span class="brand-text">silencesilme<span class="brand-dot">.</span></span>
      </a>
      <nav class="nav-links" aria-label="Main navigation">
        <a href="#projects">${esc(t.navProjects)}</a>
        <a href="#about">${esc(t.navAbout)}</a>
        <a href="${GITHUB}" target="_blank" rel="noopener">${esc(t.navGithub)}</a>
      </nav>
      <div class="nav-actions">
        <div class="lang-wrap">
          ${ICONS.globe}
          <select class="lang-select" data-lang-select aria-label="${esc(t.langAria)}">
            ${langOptions}
          </select>
        </div>
        <button class="icon-btn" type="button" data-theme-toggle aria-label="${esc(t.toDark)}" title="${esc(t.toDark)}" data-label-to-dark="${esc(t.toDark)}" data-label-to-light="${esc(t.toLight)}">
          ${ICONS.sun}${ICONS.moon}
        </button>
        <a class="icon-btn" href="${GITHUB}" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">
          ${ICONS.github}
        </a>
      </div>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy" data-reveal>
          <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>${esc(t.heroEyebrow)}</p>
          <h1>${esc(t.heroHi)}<span class="grad">silencesilme</span>${esc(t.heroAfter)}</h1>
          <p class="hero-tagline">${esc(t.heroTagline)}</p>
          <p class="hero-intro">${esc(t.heroIntro)}</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="#projects"><span>${esc(t.ctaProjects)}</span>${ICONS.arrow}</a>
            <a class="btn btn-ghost" href="${GITHUB}" target="_blank" rel="noopener">${ICONS.github}<span>${esc(t.ctaGithub)}</span></a>
          </div>
        </div>

        <div class="hero-side" data-reveal style="--delay:120ms">
          <div class="hero-orbit" aria-hidden="true"></div>
          <aside class="profile-card" aria-label="${esc(t.cardName)}">
            <div class="profile-head">
              <div class="profile-id">
                <img class="avatar" src="assets/icon.svg" alt="" width="46" height="46">
                <div>
                  <div class="profile-name">${esc(t.cardName)}</div>
                  <div class="profile-role">${esc(t.cardRole)}</div>
                </div>
              </div>
              <span class="live-badge"><i aria-hidden="true"></i>${esc(t.cardStatus)}</span>
            </div>
            <pre class="code-block" aria-label="profile.json"><code>${codeLines}</code></pre>
            <div class="profile-stats">
              <div class="stat"><strong>04</strong><span>${esc(t.statProjects)}</span></div>
              <div class="stat"><strong>02</strong><span>${esc(t.statPlatforms)}</span></div>
              <div class="stat"><strong>10</strong><span>${esc(t.statLanguages)}</span></div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section" id="projects">
      <div class="wrap">
        <div class="section-head" data-reveal>
          <div>
            <p class="section-label">${esc(t.projectsLabel)}</p>
            <h2>${esc(t.projectsTitle)}</h2>
            <p>${esc(t.projectsSub)}</p>
          </div>
          <span class="section-index" aria-hidden="true">01 — 04</span>
        </div>
        <div class="projects-grid">${projects}
        </div>
      </div>
    </section>

    <section class="section about" id="about">
      <div class="wrap">
        <div class="about-panel" data-reveal>
          <p class="section-label">${esc(t.aboutLabel)}</p>
          <h2 style="margin:0 0 18px;font-size:clamp(1.7rem,3.2vw,2.3rem);letter-spacing:-.03em;line-height:1.15;">${esc(t.aboutTitle)}</h2>
          <p class="about-intro">${esc(t.aboutIntro)}</p>
          <div class="principles">${principles}
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div class="footer-brand">
        <img src="assets/icon.svg" alt="" width="22" height="22">
        <span>© 2026 silencesilme · ${esc(t.footerNote)}</span>
      </div>
      <div class="footer-meta">
        <span>${esc(t.footerBuilt)}</span>
        <a href="${GITHUB}" target="_blank" rel="noopener">GitHub</a>
        <a href="#main">${esc(t.backTop)} ↑</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const alternates = LANGS.map((l) => {
    const href = l.code === 'zh-CN' ? `${BASE}/` : `${BASE}/${l.file}`;
    return `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${href}"/>`;
  }).join('\n');
  const entries = LANGS.map((l) => {
    const loc = l.code === 'zh-CN' ? `${BASE}/` : `${BASE}/${l.file}`;
    return `  <url>
    <loc>${loc}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE}/"/>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${l.code === 'zh-CN' ? '1.0' : '0.8'}</priority>
  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
}

for (const lang of LANGS) {
  writeFileSync(join(DOCS, lang.file), buildPage(lang), 'utf8');
  console.log(`built ${lang.file}`);
}
writeFileSync(join(DOCS, 'sitemap.xml'), buildSitemap(), 'utf8');
console.log('built sitemap.xml');
