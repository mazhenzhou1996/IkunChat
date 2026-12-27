#!/usr/bin/env node
// Build the 10 localized personal-homepage style README files.
// Usage: node scripts/build-readmes.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE, GITHUB, LANGS, projectMeta, COPY } from '../docs/home-data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const README_FILES = {
  'zh-CN': 'README.zh-CN.md',
  en: 'README.md',
  'zh-TW': 'README.zh-TW.md',
  ja: 'README.ja.md',
  ko: 'README.ko.md',
  ru: 'README.ru.md',
  de: 'README.de.md',
  es: 'README.es.md',
  fr: 'README.fr.md',
  it: 'README.it.md'
};

const HOME_LABEL = {
  'zh-CN': '我的主页',
  en: 'My homepage',
  'zh-TW': '我的主頁',
  ja: 'ホームページ',
  ko: '홈페이지',
  ru: 'Мой сайт',
  de: 'Meine Homepage',
  es: 'Mi página',
  fr: 'Mon site',
  it: 'La mia home'
};

const PROJECT_EMOJI = {
  guatiao: '📱',
  mediary: '📚',
  sourcehub: '🔎',
  panelize: '🧩'
};

const PRINCIPLE_EMOJI = ['🎯', '🔒', '🌱'];

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function badgeText(s) {
  return encodeURIComponent(String(s)).replace(/-/g, '--').replace(/_/g, '__');
}

function badgeUrl(label, message, color, { logo = '', forTheBadge = false } = {}) {
  const parts = message ? `${badgeText(label)}-${badgeText(message)}-${color}` : `${badgeText(label)}-${color}`;
  const query = `style=${forTheBadge ? 'for-the-badge' : 'flat-square'}${logo ? `&logo=${logo}&logoColor=white` : ''}`;
  return `https://img.shields.io/badge/${parts}?${query}`;
}

function renderLanguageBar(currentCode) {
  return LANGS.map((l) => {
    const name = esc(l.name);
    return l.code === currentCode ? `<strong>${name}</strong>` : `<a href="${README_FILES[l.code]}">${name}</a>`;
  }).join(' · ');
}

function renderProject(lang, project, index) {
  const t = COPY[lang.code];
  const note = project.note ? (project.note[lang.code] || project.note.en || '') : '';
  const noteHtml = note ? ` <sub><b>${esc(note)}</b></sub>` : '';
  const tags = project.tags.map((tag) => `<code>${esc(tag)}</code>`).join(' ');
  const linkLabels = { visitSite: t.visitSite, viewCode: t.viewCode, releases: t.releases };
  const links = project.links.map((link, i) => {
    const label = `${esc(linkLabels[link.labelKey])}${i === 0 ? ' →' : ''}`;
    return `<a href="${link.href}">${link.primary ? `<b>${label}</b>` : label}</a>`;
  }).join(' · ');

  return `<td width="50%" valign="top">
      <p><sub><b>${esc(t.cats[index])}</b></sub></p>
      <h3>${PROJECT_EMOJI[project.key]} ${esc(project.title)}${noteHtml}</h3>
      <p>${esc(t.descs[index])}</p>
      <p>${tags}</p>
      <p>${links}</p>
    </td>`;
}

function buildReadme(lang) {
  const t = COPY[lang.code];
  const projects = projectMeta.map((p, i) => renderProject(lang, p, i));
  const rows = [0, 2].map((start) => `  <tr>\n    ${projects[start]}\n    ${projects[start + 1]}\n  </tr>`).join('\n');
  const principles = t.principles;
  const heroTitle = lang.code === 'zh-CN' || lang.code === 'zh-TW'
    ? `${t.heroHi} silencesilme${t.heroAfter}`
    : `${t.heroHi}silencesilme${t.heroAfter}`;
  const homeBadge = `https://img.shields.io/badge/${badgeText(HOME_LABEL[lang.code])}-2456F5?style=for-the-badge&logo=googlechrome&logoColor=white`;
  const statBadges = [
    `https://img.shields.io/badge/${badgeText(t.statProjects)}-04-2456F5?style=flat-square`,
    `https://img.shields.io/badge/${badgeText(t.statPlatforms)}-02-0F9F8F?style=flat-square`,
    `https://img.shields.io/badge/${badgeText(t.statLanguages)}-10-E8623D?style=flat-square`
  ];

  return `<div align="center">
  <a href="${BASE}/">
    <img src="docs/assets/og.png" alt="silencesilme — ${esc(t.heroTagline)}" width="100%">
  </a>

  <h1>${esc(heroTitle)}</h1>
  <p><b>${esc(t.heroTagline)}</b></p>
  <p>${esc(t.heroIntro)}</p>

  <p>
    <a href="${BASE}/"><img src="${homeBadge}" alt="${esc(HOME_LABEL[lang.code])}"></a>
    <a href="${GITHUB}"><img src="${badgeUrl('GitHub', '', '0B1220', { logo: 'github', forTheBadge: true })}" alt="GitHub"></a>
  </p>

  <p>
    <img src="${statBadges[0]}" alt="${esc(t.statProjects)}: 04">
    <img src="${statBadges[1]}" alt="${esc(t.statPlatforms)}: 02">
    <img src="${statBadges[2]}" alt="${esc(t.statLanguages)}: 10">
  </p>

  <p>${renderLanguageBar(lang.code)}</p>
</div>

---

## 🚀 ${esc(t.projectsTitle)}

${esc(t.projectsSub)}

<table>
${rows}
</table>

## 👋 ${esc(t.aboutTitle)}

${esc(t.aboutIntro)}

| ${PRINCIPLE_EMOJI[0]} **${esc(principles[0][0])}** | ${PRINCIPLE_EMOJI[1]} **${esc(principles[1][0])}** | ${PRINCIPLE_EMOJI[2]} **${esc(principles[2][0])}** |
| :--- | :--- | :--- |
| ${esc(principles[0][1])} | ${esc(principles[1][1])} | ${esc(principles[2][1])} |

---

<div align="center">
  <sub>© 2026 silencesilme · ${esc(t.footerNote)}</sub><br>
  <sub>${esc(t.footerBuilt)}</sub>
</div>
`;
}

for (const lang of LANGS) {
  const file = join(ROOT, README_FILES[lang.code]);
  writeFileSync(file, buildReadme(lang), 'utf8');
  console.log(`built ${README_FILES[lang.code]}`);
}