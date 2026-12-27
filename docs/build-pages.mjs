#!/usr/bin/env node
// Build the static multilingual GitHub Pages landing pages from docs/locales/*.json.
// Usage: node docs/build-pages.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'https://mazhenzhou1996.github.io/Panelize/';
const RAW = 'https://raw.githubusercontent.com/mazhenzhou1996/Panelize/main/assets/screenshots/';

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
const jsonForScript = (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');

const LOCALES_DIR = path.join(__dirname, 'locales');
const locales = {};
for (const lang of LANGS) {
  const p = path.join(LOCALES_DIR, `${lang.code}.json`);
  if (!fs.existsSync(p)) throw new Error(`Missing locale file: ${p}`);
  locales[lang.code] = JSON.parse(fs.readFileSync(p, 'utf8'));
}

function render(lang) {
  const t = locales[lang.code];
  const url = BASE + lang.file;
  const promo = (lang.code === 'zh-CN' || lang.code === 'zh-TW') ? 'promo-zh.gif' : 'promo-en.gif';
  const alternates = LANGS.map((l) => `  <link rel="alternate" hreflang="${l.code}" href="${BASE + l.file}">`).join('\n');
  const options = LANGS.map((l) => `        <option value="${l.file}"${l.code === lang.code ? ' selected' : ''}>${l.label}</option>`).join('\n');
  const footerLangs = LANGS.map((l) => `<a href="${l.file}"${l.code === lang.code ? ' aria-current="page"' : ''}>${l.label}</a>`).join('\n      ');

  const features = t.features.map((f) => `        <article class="card">
          <div class="icon">${f.icon}</div>
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
        </article>`).join('\n');

  const rows = t.rows.map((r) => `            <tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('\n');
  const tags = [
    ...t.providers.map((p) => `<span class="tag">${p}</span>`),
    ...t.newProviders.map((p) => `<span class="tag new">${p}</span>`)
  ].join('');

  const shots = t.shotCaptions.map((cap, i) => {
    const files = ['select-layout.png', 'custom-hybrid.png', 'settings.png'];
    return `        <figure class="shot"><img src="${RAW + files[i]}" alt="${escAttr(cap)}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;
  }).join('\n');

  const steps = t.steps.map((s) => `        <div class="step"><b>${s.title}</b><span>${s.text}</span></div>`).join('\n');

  const faqs = t.faqs.map((f, i) => `      <details${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`).join('\n');

  const appLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: t.appName,
    alternateName: ['Panelize Enhanced', 'Panelize 增强版', 'Panelize 增强分支'],
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome, Microsoft Edge, Chromium',
    softwareVersion: '2.4.x Enhanced',
    inLanguage: LANGS.map((l) => l.code),
    description: t.plainDescription,
    featureList: t.features.map((f) => f.title),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    license: 'https://opensource.org/licenses/MIT',
    codeRepository: 'https://github.com/mazhenzhou1996/Panelize',
    downloadUrl: 'https://github.com/mazhenzhou1996/Panelize',
    url,
    image: RAW + promo,
    author: { '@type': 'Person', name: 'mazhenzhou1996', url: 'https://github.com/mazhenzhou1996' }
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q.replace(/<[^>]+>/g, ''),
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') }
    }))
  };

  return `<!DOCTYPE html>
<html lang="${lang.code}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t.title}</title>
  <meta name="description" content="${escAttr(t.description)}">
  <meta name="keywords" content="${escAttr(t.keywords)}">
  <meta name="author" content="mazhenzhou1996">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
${alternates}
  <link rel="alternate" hreflang="x-default" href="${BASE}en.html">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escAttr(t.title)}">
  <meta property="og:description" content="${escAttr(t.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${RAW + promo}">
  <link rel="stylesheet" href="site.css">
  <script type="application/ld+json">
${jsonForScript(appLd)}
  </script>
  <script type="application/ld+json">
${jsonForScript(faqLd)}
  </script>
</head>
<body>
  <header class="nav">
    <div class="wrap nav-inner">
      <a class="logo" href="${lang.file}">${t.brandHtml}</a>
      <nav class="nav-links" aria-label="${escAttr(t.navLabel)}">
        <a href="#features">${t.navFeatures}</a>
        <a href="#compare">${t.navCompare}</a>
        <a href="#install">${t.navInstall}</a>
        <a href="#faq">${t.navFaq}</a>
        <label class="lang-wrap" title="${escAttr(t.langLabel)}">
          <span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${t.langLabel}</span>
          <select class="lang-select" aria-label="${escAttr(t.langLabel)}" onchange="if(this.value)location.href=this.value">
${options}
          </select>
        </label>
        <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">${t.navGithub}</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero wrap">
      <span class="pill">${t.pill}</span>
      <h1>${t.h1a}<span class="grad">${t.h1b}</span><br>${t.h1c}</h1>
      <p class="lead">${t.lead}</p>
      <div class="btns">
        <a class="btn btn-primary" href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">${t.ctaDownload}</a>
        <a class="btn btn-ghost" href="#install">${t.ctaInstall}</a>
        <a class="btn btn-ghost" href="https://github.com/Manho/Panelize" target="_blank" rel="noopener">${t.ctaUpstream}</a>
      </div>
      <div class="meta">${t.meta}</div>
      <figure class="hero-shot">
        <img src="${RAW + promo}" alt="${escAttr(t.heroAlt)}" fetchpriority="high">
      </figure>
    </section>

    <section id="features" class="wrap">
      <div class="section-head">
        <h2>${t.featuresTitle}</h2>
        <p>${t.featuresSub}</p>
      </div>
      <div class="grid">
${features}
      </div>
    </section>

    <section id="compare" class="wrap">
      <div class="section-head">
        <h2>${t.compareTitle}</h2>
        <p>${t.compareSub}</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>${t.tableHead[0]}</th><th>${t.tableHead[1]}</th><th>${t.tableHead[2]}</th></tr></thead>
          <tbody>
${rows}
            <tr><td>${t.sharedLabel}</td><td colspan="2">${t.sharedText}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="providers" aria-label="AI providers">${tags}</div>
    </section>

    <section class="wrap">
      <div class="section-head">
        <h2>${t.shotsTitle}</h2>
        <p>${t.shotsSub}</p>
      </div>
      <div class="shots">
${shots}
      </div>
    </section>

    <section id="install" class="wrap">
      <div class="section-head">
        <h2>${t.installTitle}</h2>
        <p>${t.installSub}</p>
      </div>
      <div class="steps">
${steps}
      </div>
      <div class="notice">${t.notice}</div>
    </section>

    <section id="faq" class="wrap">
      <div class="section-head">
        <h2>${t.faqTitle}</h2>
        <p>${t.faqSub}</p>
      </div>
${faqs}
    </section>
  </main>

  <footer class="wrap">
    <p>${t.footer}</p>
    <div class="langs" aria-label="${escAttr(t.langLabel)}">
      ${footerLangs}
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