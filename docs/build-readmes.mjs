#!/usr/bin/env node
// Generate the 10 language READMEs from the landing page sources
// (docs/locales/*.json + docs/site/assets images), so the repo front page and
// the GitHub Pages showcase always say the same thing.
// Usage: node docs/build-readmes.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const BASE = 'https://mazhenzhou1996.github.io/Panelize/';
const REPO = 'https://github.com/mazhenzhou1996/Panelize';
const ASSET = 'https://mazhenzhou1996.github.io/Panelize/site/assets';

const LANGS = [
  { code: 'zh-CN', file: 'index.html', readme: 'README.zh-CN.md', label: '简体中文' },
  { code: 'en', file: 'en.html', readme: 'README.md', label: 'English' },
  { code: 'zh-TW', file: 'zh-TW.html', readme: 'README.zh-TW.md', label: '繁體中文' },
  { code: 'ja', file: 'ja.html', readme: 'README.ja.md', label: '日本語' },
  { code: 'ko', file: 'ko.html', readme: 'README.ko.md', label: '한국어' },
  { code: 'ru', file: 'ru.html', readme: 'README.ru.md', label: 'Русский' },
  { code: 'de', file: 'de.html', readme: 'README.de.md', label: 'Deutsch' },
  { code: 'es', file: 'es.html', readme: 'README.es.md', label: 'Español' },
  { code: 'fr', file: 'fr.html', readme: 'README.fr.md', label: 'Français' },
  { code: 'it', file: 'it.html', readme: 'README.it.md', label: 'Italiano' }
];

const HEAD = {
  'zh-CN': { providers: '内置 AI 提供商', tierA: 'A 档 · 内置', tierB: 'B 档 · 可选新增', features: '功能', preview: '界面预览', install: '安装', faq: '常见问题', license: '许可与隐私', showcase: '在线展示页', download: '从 GitHub 下载', steps: '安装步骤', custom: '自定义 AI 与 API' , why: "为什么用 Panelize 增强版", share: "分享" },
  en: { providers: 'Built-in AI providers', tierA: 'Tier A · built in', tierB: 'Tier B · optional, new', features: 'Features', preview: 'Screenshots', install: 'Install', faq: 'FAQ', license: 'License & privacy', showcase: 'Live showcase', download: 'Download from GitHub', steps: 'Install steps', custom: 'Custom AI & API' , why: "Why Panelize Enhanced", share: "Share" },
  'zh-TW': { providers: '內建 AI 提供商', tierA: 'A 級 · 內建', tierB: 'B 級 · 可選新增', features: '功能', preview: '介面預覽', install: '安裝', faq: '常見問題', license: '授權與隱私', showcase: '線上展示頁', download: '從 GitHub 下載', steps: '安裝步驟', custom: '自訂 AI 與 API' , why: "為什麼用 Panelize 增強版", share: "分享" },
  ja: { providers: '内蔵 AI プロバイダー', tierA: 'A 枠 · 内蔵', tierB: 'B 枠 · 任意・新規', features: '機能', preview: '画面プレビュー', install: 'インストール', faq: 'よくある質問', license: 'ライセンスとプライバシー', showcase: 'オンライン紹介ページ', download: 'GitHub からダウンロード', steps: 'インストール手順', custom: 'カスタム AI と API' , why: "Panelize 拡張版を使う理由", share: "共有" },
  ko: { providers: '내장 AI 제공자', tierA: 'A 등급 · 내장', tierB: 'B 등급 · 선택 · 신규', features: '기능', preview: '화면 미리보기', install: '설치', faq: '자주 묻는 질문', license: '라이선스 및 개인정보', showcase: '온라인 소개 페이지', download: 'GitHub에서 다운로드', steps: '설치 단계', custom: '사용자 지정 AI 및 API' , why: "Panelize Enhanced를 쓰는 이유", share: "공유" },
  ru: { providers: 'Встроенные AI-провайдеры', tierA: 'Уровень A · встроенные', tierB: 'Уровень B · опционально, новые', features: 'Возможности', preview: 'Скриншоты', install: 'Установка', faq: 'Частые вопросы', license: 'Лицензия и приватность', showcase: 'Онлайн-страница', download: 'Скачать с GitHub', steps: 'Шаги установки', custom: 'Свой AI и API' , why: "Зачем Panelize Enhanced", share: "Поделиться" },
  de: { providers: 'Integrierte KI-Anbieter', tierA: 'Stufe A · integriert', tierB: 'Stufe B · optional, neu', features: 'Funktionen', preview: 'Vorschau', install: 'Installation', faq: 'FAQ', license: 'Lizenz & Datenschutz', showcase: 'Online-Showcase', download: 'Von GitHub herunterladen', steps: 'Installationsschritte', custom: 'Eigene KI & API' , why: "Warum Panelize Enhanced", share: "Teilen" },
  es: { providers: 'Proveedores de IA integrados', tierA: 'Nivel A · integrados', tierB: 'Nivel B · opcional, nuevos', features: 'Funciones', preview: 'Capturas', install: 'Instalación', faq: 'Preguntas frecuentes', license: 'Licencia y privacidad', showcase: 'Página en línea', download: 'Descargar desde GitHub', steps: 'Pasos de instalación', custom: 'IA propia y API' , why: "Por qué Panelize Enhanced", share: "Compartir" },
  fr: { providers: 'Fournisseurs IA intégrés', tierA: 'Niveau A · intégrés', tierB: 'Niveau B · optionnel, nouveaux', features: 'Fonctionnalités', preview: "Aperçus", install: 'Installation', faq: 'FAQ', license: 'Licence et confidentialité', showcase: 'Page en ligne', download: 'Télécharger depuis GitHub', steps: "Étapes d'installation", custom: 'IA personnalisée et API' , why: "Pourquoi Panelize Enhanced", share: "Partager" },
  it: { providers: 'Provider IA integrati', tierA: 'Livello A · integrati', tierB: 'Livello B · opzionale, nuovi', features: 'Funzioni', preview: 'Anteprime', install: 'Installazione', faq: 'Domande frequenti', license: 'Licenza e privacy', showcase: 'Pagina online', download: 'Scarica da GitHub', steps: 'Passaggi di installazione', custom: 'IA personalizzata e API' , why: "Perché Panelize Enhanced", share: "Condividi" },
};

const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const alt = (s) => strip(s).replace(/["|]/g, "'");
const extraLabels = JSON.parse(fs.readFileSync(path.join(__dirname, 'lp-extra.json'), 'utf8'));

const VIDEO_WORD = {'zh-CN':'观看演示视频','en':'Watch the demo video','zh-TW':'觀看示範影片','ja':'デモ動画を見る','ko':'데모 영상 보기','ru':'Смотреть демо-видео','de':'Demo-Video ansehen','es':'Ver el vídeo de demostración','fr':'Voir la vidéo de démonstration','it':'Guarda il video di dimostrazione'};
const switchRow = LANGS.map((l) => `<a href="${l.readme}">${l.label}</a>`).join(' | ');

function buildReadme(lang) {
  const t = JSON.parse(fs.readFileSync(path.join(__dirname, 'locales', `${lang.code}.json`), 'utf8'));
  const h = HEAD[lang.code];
  const promo = (lang.code === 'zh-CN' || lang.code === 'zh-TW') ? 'zh' : 'en';
  const site = BASE + lang.file;
  const pageName = t.appName;
  const allProviders = [...t.providers, ...t.newProviders];
  const shots = [
    ['preview-layout.jpg', t.shotCaptions[0]],
    ['preview-hybrid.jpg', t.shotCaptions[1]],
    ['preview-settings.jpg', t.shotCaptions[2]]
  ];
  const featureBlocks = t.features.map((f) => `- **${strip(f.title)}** — ${strip(f.desc)}`).join('\n');
  const providerA = t.providers.join(' · ');
  const providerB = t.newProviders.join(' · ');
  const steps = t.steps.map((s, i) => `${i + 1}. **${strip(s.title)}** — ${s.text}`).join('\n');
  const faqs = t.faqs.map((f) => `<details>\n<summary><b>${strip(f.q)}</b></summary>\n\n${f.a}\n\n</details>`).join('\n\n');
  const gallery = shots.map(([file, cap]) => `<img src="${ASSET}/${file}" alt="${alt(cap)}" width="800">\n\n<sub>${strip(cap)}</sub>`).join('\n\n');
  const lp = extraLabels[lang.code];
  const specs = (list) => list.map(([dt, dd]) => `- **${strip(dt)}** — ${strip(dd)}`).join('\n');
  const uses = lp.whyUses.map(([title, desc]) => `- **${strip(title)}** — ${strip(desc)}`).join('\n');
  const shareImg = promo === 'zh' ? 'share-zh.webp' : 'share-en.webp';

  return `# ${pageName}

<p align="center">
  ${switchRow}
</p>

<p align="center">
  <a href="${site}"><img src="${ASSET}/demo-${promo}.webp" alt="${alt(t.heroAlt)}" width="860"></a>
  <br>
  <a href="${site}">🌐 ${h.showcase}</a> · <a href="${ASSET}/promo-${promo}.mp4">▶ ${VIDEO_WORD[lang.code]}</a>
</p>

<p align="center">
  <strong>${strip(t.h1a)}${strip(t.h1b)} · ${strip(t.h1c)}</strong><br>
  <sub>${strip(t.meta)}</sub>
</p>

<p align="center">
  <a href="${REPO}"><img src="https://img.shields.io/badge/-${encodeURIComponent(h.download)}-181717?style=for-the-badge&logo=github&logoColor=white" alt="${h.download}"></a>
  <a href="${site}#start"><img src="https://img.shields.io/badge/-${encodeURIComponent(h.steps)}-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="${h.steps}"></a>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT License">
  <img src="https://img.shields.io/badge/AI%20providers-${allProviders.length}-0B7285?style=flat" alt="${allProviders.length} providers">
</p>

${strip(t.lead)}

## ${h.providers}

- **${h.tierA}** — ${providerA}
- **${h.tierB}** — ${providerB}

> ${strip(t.notice)}

## ${h.features}

${featureBlocks}

## ${h.custom}

${specs(lp.customSpecs)}

<img src="${ASSET}/custom-hybrid.webp" alt="${alt(t.features[6] ? t.features[6].title : '')}" width="800">

<sub>${strip(t.features[6] ? t.features[6].title : '')}</sub>

## ${h.preview}

${gallery}

## ${h.why}

${strip(lp.whyTitle)} — ${strip(lp.whySub)}

<img src="${ASSET}/main-panel.webp" alt="${alt(lp.whyCaption)}" width="800">

<sub>${strip(lp.whyCaption)}</sub>

${uses}

## ${h.share}

${strip(lp.shareTitle)} — ${strip(lp.shareIntro)}

${specs(lp.shareSpecs)}

<img src="${ASSET}/${shareImg}" alt="${alt(lp.shareCaption)}" width="800">

<sub>${strip(lp.shareCaption)}</sub>

## ${strip(t.installTitle)}

${strip(t.installSub)}

${steps}

> ${strip(t.notice)}

## ${h.faq}

${faqs}

## ${h.license}

- MIT License — [LICENSE](${REPO}/blob/main/LICENSE)
- [PRIVACY.md](${REPO}/blob/main/PRIVACY.md)
- ${strip(t.footer).replace(/<[^>]+>/g, '').split('·').slice(-2).join('·').trim()}

<p align="center">
  <sub>${pageName} · <a href="${site}">${h.showcase}</a> · <a href="${REPO}/issues">${strip(t.navGithub)}</a></sub>
</p>
`;
}

let n = 0;
for (const lang of LANGS) {
  const md = buildReadme(lang);
  fs.writeFileSync(path.join(root, lang.readme), md, 'utf8');
  n++;
  console.log(`${lang.readme} (${lang.code}) ${md.length} chars`);
}
console.log(`Built ${n} localized READMEs.`);
