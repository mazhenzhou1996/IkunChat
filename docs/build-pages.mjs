#!/usr/bin/env node
// Build the multilingual personal homepage for silencesilme.
// Usage: node docs/build-pages.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = dirname(fileURLToPath(import.meta.url));
const BASE = 'https://mazhenzhou1996.github.io/Panelize';
const GITHUB = 'https://github.com/mazhenzhou1996';

const LANGS = [
  { code: 'zh-CN', file: 'index.html', name: '简体中文', og: 'zh_CN' },
  { code: 'en', file: 'en.html', name: 'English', og: 'en_US' },
  { code: 'zh-TW', file: 'zh-TW.html', name: '繁體中文', og: 'zh_TW' },
  { code: 'ja', file: 'ja.html', name: '日本語', og: 'ja_JP' },
  { code: 'ko', file: 'ko.html', name: '한국어', og: 'ko_KR' },
  { code: 'ru', file: 'ru.html', name: 'Русский', og: 'ru_RU' },
  { code: 'de', file: 'de.html', name: 'Deutsch', og: 'de_DE' },
  { code: 'es', file: 'es.html', name: 'Español', og: 'es_ES' },
  { code: 'fr', file: 'fr.html', name: 'Français', og: 'fr_FR' },
  { code: 'it', file: 'it.html', name: 'Italiano', og: 'it_IT' }
];

const projectMeta = [
  {
    key: 'guatiao',
    title: 'Guatiao',
    note: { 'zh-CN': '瓜条', 'zh-TW': '瓜條' },
    icon: 'tablet',
    links: [
      { icon: 'external', labelKey: 'visitSite', href: 'https://mazhenzhou1996.github.io/guatiao/', primary: true },
      { icon: 'github', labelKey: 'viewCode', href: `${GITHUB}/guatiao` }
    ],
    tags: ['Android', 'Kotlin', 'Jetpack Compose']
  },
  {
    key: 'mediary',
    title: 'Mediary',
    note: { en: 'MediaHub' },
    icon: 'library',
    links: [{ icon: 'github', labelKey: 'viewCode', href: `${GITHUB}/MediaHub`, primary: true }],
    tags: ['Android', 'Kotlin', 'Jetpack Compose']
  },
  {
    key: 'sourcehub',
    title: 'SourceHub',
    icon: 'search',
    links: [{ icon: 'github', labelKey: 'viewCode', href: `${GITHUB}/SourceHub`, primary: true }],
    tags: ['Android', 'Kotlin', 'Jetpack Compose']
  },
  {
    key: 'panelize',
    title: 'Panelize Enhanced',
    icon: 'columns',
    links: [
      { icon: 'github', labelKey: 'viewCode', href: `${GITHUB}/Panelize`, primary: true },
      { icon: 'download', labelKey: 'releases', href: `${GITHUB}/Panelize/releases` }
    ],
    tags: ['Chrome', 'Edge', 'JavaScript', 'AI']
  }
];

const COPY = {
  'zh-CN': {
    metaTitle: 'silencesilme · 独立开发者主页',
    metaDesc: 'silencesilme（mazhenzhou1996）的个人主页：专注 Android、Jetpack Compose 与浏览器扩展，做安静、顺手、本地优先的小工具。',
    skip: '跳到主要内容',
    navProjects: '项目',
    navAbout: '关于',
    navGithub: 'GitHub',
    langAria: '选择语言',
    toDark: '切换到深色主题',
    toLight: '切换到浅色主题',
    heroEyebrow: '独立开发者 · Android 与浏览器扩展',
    heroHi: '你好，我是',
    heroAfter: '',
    heroTagline: '做安静、顺手、本地优先的小工具。',
    heroIntro: '专注 Android、Jetpack Compose 与浏览器扩展。喜欢把复杂的流程收进简单的界面，让每天都会用的工具更轻、更快、更顺手。',
    ctaProjects: '查看项目',
    ctaGithub: 'GitHub 主页',
    cardName: 'silencesilme',
    cardRole: '独立开发者',
    cardStatus: '持续构建',
    statProjects: '公开项目',
    statPlatforms: '平台',
    statLanguages: '页面语言',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: '我在做的项目',
    projectsSub: '四个认真打磨的小工具，覆盖 Android 本地应用与浏览器扩展。',
    cats: ['平板社区 App', '本地媒体库', '聚合搜索与下载', 'AI 对比扩展'],
    descs: [
      '面向平板大屏的社区 App，使用 Jetpack Compose 构建，优先优化大屏浏览与操作体验。',
      'Android 本地媒体库：把漫画、视频、小说与音乐集中在一个书架里，离线也能随手翻看。',
      '面向 Android 的源 / BT / 网盘链接聚合搜索与下载工具，使用 Jetpack Compose 构建。',
      '多 AI 并排对比浏览器扩展增强版：16 个内置 AI 提供商、1×N 窗口宽度调节、滚动保护、标签拖拽排序与自定义 AI 接入。'
    ],
    visitSite: '访问官网',
    viewCode: '查看源码',
    releases: '发布版本',
    aboutLabel: 'ABOUT',
    aboutTitle: '关于我',
    aboutIntro: '我相信好工具应该安静地待在手边：需要时顺手可用，不需要时不打扰。所以我把时间花在 Android、Compose 和浏览器扩展上，持续打磨几个自己每天都会用的产品。',
    principles: [
      ['少即是多', '把复杂功能收进克制的界面里，让工具安静地工作。'],
      ['本地优先', '能留在本机的数据就不上传，隐私不该是可选项。'],
      ['开源共享', '代码公开、持续迭代，也欢迎一起提 Issue 和 PR。']
    ],
    footerNote: '用点心，做小工具。',
    footerBuilt: '保持好奇，持续构建。',
    backTop: '回到顶部'
  },
  en: {
    metaTitle: 'silencesilme · Indie developer homepage',
    metaDesc: 'Personal homepage of silencesilme (mazhenzhou1996): Android, Jetpack Compose and browser extension developer building quiet, local-first tools.',
    skip: 'Skip to main content',
    navProjects: 'Projects',
    navAbout: 'About',
    navGithub: 'GitHub',
    langAria: 'Choose language',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
    heroEyebrow: 'Indie developer · Android & browser extensions',
    heroHi: "Hi, I'm ",
    heroAfter: '',
    heroTagline: 'Quiet, handy, local-first tools.',
    heroIntro: 'I work with Android, Jetpack Compose and browser extensions. I enjoy folding complex workflows into simple interfaces, making everyday tools lighter, faster and more pleasant to use.',
    ctaProjects: 'View projects',
    ctaGithub: 'GitHub profile',
    cardName: 'silencesilme',
    cardRole: 'Indie developer',
    cardStatus: 'BUILDING',
    statProjects: 'Public projects',
    statPlatforms: 'Platforms',
    statLanguages: 'Page languages',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'Things I build',
    projectsSub: 'Four carefully crafted tools across Android utility apps and browser extensions.',
    cats: ['Tablet community app', 'Local media library', 'Search & download', 'AI comparison extension'],
    descs: [
      'A community app designed tablet-first, built with Jetpack Compose and optimized for large-screen browsing and interaction.',
      'A local media library for Android that brings comics, videos, novels and music into one shelf — available offline whenever you want.',
      'An Android tool for aggregated search and downloads from sources, torrents and cloud-drive links, built with Jetpack Compose.',
      'An enhanced side-by-side AI comparison browser extension with 16 built-in providers, a 1×N window width slider, scroll guard, draggable tab reordering and custom AI support.'
    ],
    visitSite: 'Visit website',
    viewCode: 'Source code',
    releases: 'Releases',
    aboutLabel: 'ABOUT',
    aboutTitle: 'About me',
    aboutIntro: 'I believe good tools should sit quietly at hand: useful when needed, invisible when not. That is why I spend my time on Android, Compose and browser extensions, steadily polishing a few products I use every day.',
    principles: [
      ['Less, but better', 'Complex features folded into a restrained interface, so tools can work quietly.'],
      ['Local first', 'If data can stay on your device, it does. Privacy is not optional.'],
      ['Open source', 'Public code, steady iteration, and always open to issues and pull requests.']
    ],
    footerNote: 'Small tools, made with care.',
    footerBuilt: 'Stay curious. Keep building.',
    backTop: 'Back to top'
  },
  'zh-TW': {
    metaTitle: 'silencesilme · 獨立開發者主頁',
    metaDesc: 'silencesilme（mazhenzhou1996）的個人主頁：專注 Android、Jetpack Compose 與瀏覽器擴充功能，打造安靜、順手、本地優先的小工具。',
    skip: '跳到主要內容',
    navProjects: '專案',
    navAbout: '關於',
    navGithub: 'GitHub',
    langAria: '選擇語言',
    toDark: '切換到深色主題',
    toLight: '切換到淺色主題',
    heroEyebrow: '獨立開發者 · Android 與瀏覽器擴充功能',
    heroHi: '你好，我是',
    heroAfter: '',
    heroTagline: '打造安靜、順手、本地優先的小工具。',
    heroIntro: '專注 Android、Jetpack Compose 與瀏覽器擴充功能。喜歡把複雜流程收進簡單介面，讓每天使用的工具更輕、更快、更順手。',
    ctaProjects: '查看專案',
    ctaGithub: 'GitHub 主頁',
    cardName: 'silencesilme',
    cardRole: '獨立開發者',
    cardStatus: '持續打造',
    statProjects: '公開專案',
    statPlatforms: '平台',
    statLanguages: '頁面語言',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: '我在做的專案',
    projectsSub: '四個認真打磨的小工具，涵蓋 Android 本地應用與瀏覽器擴充功能。',
    cats: ['平板社群 App', '本地媒體庫', '聚合搜尋與下載', 'AI 對比擴充功能'],
    descs: [
      '面向平板大螢幕的社群 App，使用 Jetpack Compose 打造，優先最佳化大螢幕瀏覽與操作體驗。',
      'Android 本地媒體庫：把漫畫、影片、小說與音樂集中在一個書架裡，離線也能隨手翻看。',
      '面向 Android 的來源 / BT / 網盤連結聚合搜尋與下載工具，使用 Jetpack Compose 打造。',
      '多 AI 並排對比瀏覽器擴充功能增強版：16 個內建 AI 供應商、1×N 視窗寬度調節、捲動保護、標籤拖曳排序與自訂 AI 接入。'
    ],
    visitSite: '造訪官網',
    viewCode: '查看原始碼',
    releases: '發佈版本',
    aboutLabel: 'ABOUT',
    aboutTitle: '關於我',
    aboutIntro: '我相信好工具應該安靜地待在手邊：需要時順手可用，不需要時不打擾。所以我把時間花在 Android、Compose 與瀏覽器擴充功能上，持續打磨幾個自己每天都會用的產品。',
    principles: [
      ['少即是多', '把複雜功能收進克制的介面裡，讓工具安靜地工作。'],
      ['本地優先', '能留在本機的資料就不上傳，隱私不該是可選項。'],
      ['開源共享', '程式碼公開、持續迭代，也歡迎一起提 Issue 和 PR。']
    ],
    footerNote: '用點心，做小工具。',
    footerBuilt: '保持好奇，持續打造。',
    backTop: '回到頂部'
  },
  ja: {
    metaTitle: 'silencesilme · インディー開発者ホームページ',
    metaDesc: 'silencesilme（mazhenzhou1996）の個人ホームページ。Android、Jetpack Compose、ブラウザ拡張を中心に、静かで扱いやすいローカルファーストのツールを作っています。',
    skip: 'メインコンテンツへ移動',
    navProjects: 'プロジェクト',
    navAbout: 'プロフィール',
    navGithub: 'GitHub',
    langAria: '言語を選択',
    toDark: 'ダークテーマに切り替え',
    toLight: 'ライトテーマに切り替え',
    heroEyebrow: 'インディー開発者 · Android & ブラウザ拡張',
    heroHi: 'こんにちは、',
    heroAfter: ' です',
    heroTagline: '静かで、使いやすく、ローカルファーストなツールを。',
    heroIntro: 'Android、Jetpack Compose、ブラウザ拡張を中心に開発しています。複雑な流れをシンプルな画面に収め、毎日使うツールをより軽く、速く、気持ちよく使えるようにするのが好きです。',
    ctaProjects: 'プロジェクトを見る',
    ctaGithub: 'GitHub プロフィール',
    cardName: 'silencesilme',
    cardRole: 'インディー開発者',
    cardStatus: '制作中',
    statProjects: '公開プロジェクト',
    statPlatforms: 'プラットフォーム',
    statLanguages: 'ページ言語',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'つくっているもの',
    projectsSub: 'Android アプリとブラウザ拡張にわたる、4 つの小さなツール。',
    cats: ['タブレット向けコミュニティアプリ', 'ローカルメディアライブラリ', '検索＆ダウンロード', 'AI 比較拡張'],
    descs: [
      'タブレットの大画面を優先して設計したコミュニティアプリ。Jetpack Compose で構築し、大画面での閲覧と操作を最適化しています。',
      'Android 向けのローカルメディアライブラリ。漫画、動画、小説、音楽を 1 つの棚にまとめ、オフラインでも気軽に楽しめます。',
      'ソース・BT・クラウドドライブのリンクをまとめて検索・ダウンロードする Android ツール。Jetpack Compose で構築しています。',
      '複数の AI を並べて比較できるブラウザ拡張の強化版。16 の内蔵プロバイダー、1×N ウィンドウ幅スライダー、スクロールガード、タブのドラッグ並べ替え、カスタム AI 連携を備えています。'
    ],
    visitSite: '公式サイト',
    viewCode: 'ソースコード',
    releases: 'リリース',
    aboutLabel: 'ABOUT',
    aboutTitle: 'プロフィール',
    aboutIntro: '良いツールは手元で静かに役立つべきだと思っています。必要なときは使いやすく、不要なときは邪魔をしない。だから Android、Compose、ブラウザ拡張に時間をかけ、自分が毎日使うプロダクトを少しずつ磨き続けています。',
    principles: [
      ['少なく、より良く', '複雑な機能を控えめな画面に収め、ツールが静かに働くように。'],
      ['ローカルファースト', '端末に置けるデータはアップロードしない。プライバシーは選択肢ではありません。'],
      ['オープンソース', 'コードは公開し、継続的に改善。Issue や PR も歓迎します。']
    ],
    footerNote: '小さなツールを、丁寧に。',
    footerBuilt: '好奇心を持ち続け、つくり続ける。',
    backTop: 'トップへ戻る'
  },
  ko: {
    metaTitle: 'silencesilme · 인디 개발자 홈페이지',
    metaDesc: 'silencesilme(mazhenzhou1996)의 개인 홈페이지. Android, Jetpack Compose, 브라우저 확장을 중심으로 조용하고 쓰기 편한 로컬 우선 도구를 만듭니다.',
    skip: '본문으로 이동',
    navProjects: '프로젝트',
    navAbout: '소개',
    navGithub: 'GitHub',
    langAria: '언어 선택',
    toDark: '다크 테마로 전환',
    toLight: '라이트 테마로 전환',
    heroEyebrow: '인디 개발자 · Android & 브라우저 확장',
    heroHi: '안녕하세요, ',
    heroAfter: '입니다',
    heroTagline: '조용하고 쓰기 편한, 로컬 우선 도구를 만듭니다.',
    heroIntro: 'Android, Jetpack Compose, 브라우저 확장을 중심으로 개발합니다. 복잡한 흐름을 단순한 인터페이스에 담아 매일 쓰는 도구를 더 가볍고 빠르고 편하게 만드는 것을 좋아합니다.',
    ctaProjects: '프로젝트 보기',
    ctaGithub: 'GitHub 프로필',
    cardName: 'silencesilme',
    cardRole: '인디 개발자',
    cardStatus: '만드는 중',
    statProjects: '공개 프로젝트',
    statPlatforms: '플랫폼',
    statLanguages: '페이지 언어',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: '만들고 있는 것들',
    projectsSub: 'Android 앱과 브라우저 확장에 걸친 네 가지 작은 도구입니다.',
    cats: ['태블릿 커뮤니티 앱', '로컬 미디어 라이브러리', '검색 & 다운로드', 'AI 비교 확장'],
    descs: [
      '태블릿 큰 화면에 우선 최적화한 커뮤니티 앱. Jetpack Compose로 만들었으며 큰 화면 탐색과 조작 경험을 다듬었습니다.',
      'Android 로컬 미디어 라이브러리. 만화, 동영상, 소설, 음악을 한 책장에 모아 오프라인에서도 편하게 볼 수 있습니다.',
      '소스·BT·클라우드 드라이브 링크를 모아 검색하고 다운로드하는 Android 도구. Jetpack Compose로 만들었습니다.',
      '여러 AI를 나란히 비교하는 브라우저 확장 강화판. 16개 내장 AI 제공자, 1×N 창 너비 조절, 스크롤 보호, 탭 드래그 정렬, 사용자 지정 AI 연결을 지원합니다.'
    ],
    visitSite: '웹사이트',
    viewCode: '소스 코드',
    releases: '릴리스',
    aboutLabel: 'ABOUT',
    aboutTitle: '소개',
    aboutIntro: '좋은 도구는 손 가까이에서 조용히 제 역할을 해야 한다고 믿습니다. 필요할 때는 쓰기 쉽고, 필요 없을 때는 방해하지 않아야 합니다. 그래서 Android, Compose, 브라우저 확장에 시간을 쏟으며 매일 쓰는 제품을 꾸준히 다듬고 있습니다.',
    principles: [
      ['적지만 더 나은', '복잡한 기능을 절제된 인터페이스에 담아 도구가 조용히 작동하게 합니다.'],
      ['로컬 우선', '기기에 둘 수 있는 데이터는 올리지 않습니다. 프라이버시는 선택이 아닙니다.'],
      ['오픈 소스', '코드를 공개하고 꾸준히 개선하며 Issue와 PR을 환영합니다.']
    ],
    footerNote: '작은 도구를 정성껏.',
    footerBuilt: '호기심을 갖고 계속 만듭니다.',
    backTop: '맨 위로'
  },
  ru: {
    metaTitle: 'silencesilme · Домашняя страница независимого разработчика',
    metaDesc: 'Личная страница silencesilme (mazhenzhou1996): Android, Jetpack Compose и браузерные расширения — спокойные и удобные инструменты с приоритетом локальности.',
    skip: 'Перейти к основному содержимому',
    navProjects: 'Проекты',
    navAbout: 'Обо мне',
    navGithub: 'GitHub',
    langAria: 'Выбрать язык',
    toDark: 'Включить тёмную тему',
    toLight: 'Включить светлую тему',
    heroEyebrow: 'Независимый разработчик · Android и браузерные расширения',
    heroHi: 'Привет, я ',
    heroAfter: '',
    heroTagline: 'Спокойные, удобные инструменты с приоритетом локальных данных.',
    heroIntro: 'Разрабатываю под Android, Jetpack Compose и браузерные расширения. Люблю превращать сложные сценарии в простые интерфейсы, чтобы ежедневные инструменты становились легче, быстрее и приятнее.',
    ctaProjects: 'Смотреть проекты',
    ctaGithub: 'Профиль GitHub',
    cardName: 'silencesilme',
    cardRole: 'Независимый разработчик',
    cardStatus: 'СОЗДАЮ',
    statProjects: 'Публичных проекта',
    statPlatforms: 'Платформы',
    statLanguages: 'Языка страницы',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'Что я создаю',
    projectsSub: 'Четыре небольших инструмента для Android и браузера.',
    cats: ['Приложение-сообщество для планшетов', 'Локальная медиатека', 'Поиск и загрузка', 'Расширение для сравнения ИИ'],
    descs: [
      'Приложение-сообщество, спроектированное в первую очередь для планшетов. Создано на Jetpack Compose, оптимизировано для большого экрана.',
      'Локальная медиатека для Android: комиксы, видео, книги и музыка на одной полке — доступны офлайн в любой момент.',
      'Android-инструмент для агрегированного поиска и загрузки по источникам, торрентам и ссылкам на облачные диски. Создан на Jetpack Compose.',
      'Усиленное браузерное расширение для сравнения нескольких ИИ рядом: 16 встроенных провайдеров, регулировка ширины окна 1×N, защита от прокрутки, перетаскивание вкладок и подключение своих ИИ.'
    ],
    visitSite: 'Открыть сайт',
    viewCode: 'Исходный код',
    releases: 'Релизы',
    aboutLabel: 'ABOUT',
    aboutTitle: 'Обо мне',
    aboutIntro: 'Я верю, что хорошие инструменты должны тихо находиться под рукой: помогать, когда нужны, и не мешать, когда нет. Поэтому я вкладываю время в Android, Compose и браузерные расширения, постепенно улучшая продукты, которыми пользуюсь каждый день.',
    principles: [
      ['Меньше, но лучше', 'Сложные функции прячутся в сдержанном интерфейсе, чтобы инструмент работал тихо.'],
      ['Локальность прежде всего', 'Если данные можно хранить на устройстве — они не отправляются в сеть. Приватность не опция.'],
      ['Открытый код', 'Публичный код, постоянные улучшения и открытость к Issue и PR.']
    ],
    footerNote: 'Небольшие инструменты, сделанные с заботой.',
    footerBuilt: 'Оставаться любопытным. Продолжать создавать.',
    backTop: 'Наверх'
  },
  de: {
    metaTitle: 'silencesilme · Homepage eines Indie-Entwicklers',
    metaDesc: 'Persönliche Homepage von silencesilme (mazhenzhou1996): Android, Jetpack Compose und Browser-Erweiterungen für ruhige, praktische Local-First-Werkzeuge.',
    skip: 'Zum Hauptinhalt springen',
    navProjects: 'Projekte',
    navAbout: 'Über mich',
    navGithub: 'GitHub',
    langAria: 'Sprache wählen',
    toDark: 'Zum dunklen Design wechseln',
    toLight: 'Zum hellen Design wechseln',
    heroEyebrow: 'Indie-Entwickler · Android & Browser-Erweiterungen',
    heroHi: 'Hallo, ich bin ',
    heroAfter: '',
    heroTagline: 'Ruhige, praktische Werkzeuge mit Local-First-Fokus.',
    heroIntro: 'Ich arbeite mit Android, Jetpack Compose und Browser-Erweiterungen. Ich mag es, komplexe Abläufe in schlichte Oberflächen zu verwandeln und alltägliche Werkzeuge leichter, schneller und angenehmer zu machen.',
    ctaProjects: 'Projekte ansehen',
    ctaGithub: 'GitHub-Profil',
    cardName: 'silencesilme',
    cardRole: 'Indie-Entwickler',
    cardStatus: 'IN ENTWICKLUNG',
    statProjects: 'Öffentliche Projekte',
    statPlatforms: 'Plattformen',
    statLanguages: 'Sprachen',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'Was ich baue',
    projectsSub: 'Vier sorgfältig gestaltete Werkzeuge für Android und den Browser.',
    cats: ['Community-App für Tablets', 'Lokale Medienbibliothek', 'Suche & Download', 'KI-Vergleichserweiterung'],
    descs: [
      'Eine Community-App mit Fokus auf große Tablet-Displays, gebaut mit Jetpack Compose und für das Browsen und Bedienen auf großen Bildschirmen optimiert.',
      'Eine lokale Medienbibliothek für Android: Comics, Videos, Romane und Musik an einem Ort – auch offline jederzeit griffbereit.',
      'Ein Android-Werkzeug für gebündelte Suche und Downloads aus Quellen, Torrents und Cloud-Links, gebaut mit Jetpack Compose.',
      'Eine erweiterte Browser-Erweiterung für den KI-Vergleich nebeneinander: 16 integrierte Anbieter, 1×N-Fensterbreitenregler, Scroll-Schutz, ziehbare Tabs und eigene KI-Anbindung.'
    ],
    visitSite: 'Website öffnen',
    viewCode: 'Quellcode',
    releases: 'Releases',
    aboutLabel: 'ABOUT',
    aboutTitle: 'Über mich',
    aboutIntro: 'Ich glaube, gute Werkzeuge sollten ruhig zur Hand sein: nützlich, wenn man sie braucht, und unsichtbar, wenn nicht. Deshalb verbringe ich meine Zeit mit Android, Compose und Browser-Erweiterungen und schleife einige Produkte, die ich täglich nutze.',
    principles: [
      ['Weniger, aber besser', 'Komplexe Funktionen in eine zurückhaltende Oberfläche packen, damit Werkzeuge ruhig arbeiten.'],
      ['Local First', 'Was auf dem Gerät bleiben kann, wird nicht hochgeladen. Privatsphäre ist keine Option.'],
      ['Open Source', 'Offener Code, stetige Verbesserung und offene Ohren für Issues und PRs.']
    ],
    footerNote: 'Kleine Werkzeuge, mit Sorgfalt gebaut.',
    footerBuilt: 'Neugierig bleiben. Weiterbauen.',
    backTop: 'Nach oben'
  },
  es: {
    metaTitle: 'silencesilme · Página personal de desarrollador indie',
    metaDesc: 'Página personal de silencesilme (mazhenzhou1996): Android, Jetpack Compose y extensiones de navegador para crear herramientas tranquilas, prácticas y local-first.',
    skip: 'Saltar al contenido principal',
    navProjects: 'Proyectos',
    navAbout: 'Sobre mí',
    navGithub: 'GitHub',
    langAria: 'Elegir idioma',
    toDark: 'Cambiar al tema oscuro',
    toLight: 'Cambiar al tema claro',
    heroEyebrow: 'Desarrollador indie · Android y extensiones de navegador',
    heroHi: 'Hola, soy ',
    heroAfter: '',
    heroTagline: 'Herramientas tranquilas, prácticas y local-first.',
    heroIntro: 'Trabajo con Android, Jetpack Compose y extensiones de navegador. Me gusta convertir flujos complejos en interfaces sencillas y hacer que las herramientas de cada día sean más ligeras, rápidas y agradables.',
    ctaProjects: 'Ver proyectos',
    ctaGithub: 'Perfil de GitHub',
    cardName: 'silencesilme',
    cardRole: 'Desarrollador indie',
    cardStatus: 'CREANDO',
    statProjects: 'Proyectos públicos',
    statPlatforms: 'Plataformas',
    statLanguages: 'Idiomas',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'Lo que construyo',
    projectsSub: 'Cuatro herramientas cuidadas para Android y el navegador.',
    cats: ['App de comunidad para tabletas', 'Biblioteca multimedia local', 'Búsqueda y descargas', 'Extensión de comparación de IA'],
    descs: [
      'Una app de comunidad pensada primero para pantallas grandes de tableta, creada con Jetpack Compose y optimizada para navegar y actuar cómodamente.',
      'Una biblioteca multimedia local para Android: cómics, vídeos, novelas y música en un solo estante, disponible sin conexión cuando quieras.',
      'Una herramienta para Android que reúne búsqueda y descargas de fuentes, torrents y enlaces de nube, creada con Jetpack Compose.',
      'Una extensión de navegador mejorada para comparar varias IA en paralelo: 16 proveedores integrados, control de ancho de ventana 1×N, protección de desplazamiento, pestañas arrastrables y conexión de IA personalizada.'
    ],
    visitSite: 'Visitar web',
    viewCode: 'Código fuente',
    releases: 'Versiones',
    aboutLabel: 'ABOUT',
    aboutTitle: 'Sobre mí',
    aboutIntro: 'Creo que las buenas herramientas deben estar tranquilamente a mano: útiles cuando se necesitan e invisibles cuando no. Por eso dedico mi tiempo a Android, Compose y las extensiones de navegador, puliendo poco a poco productos que uso a diario.',
    principles: [
      ['Menos, pero mejor', 'Funciones complejas dentro de una interfaz contenida para que la herramienta trabaje en silencio.'],
      ['Local primero', 'Si los datos pueden quedarse en tu dispositivo, no se suben. La privacidad no es opcional.'],
      ['Código abierto', 'Código público, mejora constante y siempre abierto a issues y pull requests.']
    ],
    footerNote: 'Pequeñas herramientas, hechas con cuidado.',
    footerBuilt: 'Mantén la curiosidad. Sigue creando.',
    backTop: 'Volver arriba'
  },
  fr: {
    metaTitle: 'silencesilme · Page personnelle de développeur indépendant',
    metaDesc: 'Page personnelle de silencesilme (mazhenzhou1996) : Android, Jetpack Compose et extensions de navigateur pour des outils discrets, pratiques et local-first.',
    skip: 'Aller au contenu principal',
    navProjects: 'Projets',
    navAbout: 'À propos',
    navGithub: 'GitHub',
    langAria: 'Choisir la langue',
    toDark: 'Passer au thème sombre',
    toLight: 'Passer au thème clair',
    heroEyebrow: 'Développeur indépendant · Android et extensions de navigateur',
    heroHi: 'Bonjour, je suis ',
    heroAfter: '',
    heroTagline: 'Des outils discrets, pratiques et local-first.',
    heroIntro: "Je travaille avec Android, Jetpack Compose et les extensions de navigateur. J'aime transformer des parcours complexes en interfaces simples et rendre les outils du quotidien plus légers, plus rapides et plus agréables.",
    ctaProjects: 'Voir les projets',
    ctaGithub: 'Profil GitHub',
    cardName: 'silencesilme',
    cardRole: 'Développeur indépendant',
    cardStatus: 'EN COURS',
    statProjects: 'Projets publics',
    statPlatforms: 'Plateformes',
    statLanguages: 'Langues',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'Ce que je construis',
    projectsSub: 'Quatre outils travaillés avec soin, entre applications Android et extensions de navigateur.',
    cats: ['App communautaire pour tablette', 'Bibliothèque multimédia locale', 'Recherche et téléchargement', 'Extension de comparaison IA'],
    descs: [
      "Une app communautaire pensée d'abord pour les grands écrans de tablette, construite avec Jetpack Compose et optimisée pour la navigation et les interactions.",
      "Une bibliothèque multimédia locale pour Android : BD, vidéos, romans et musique réunis sur une seule étagère, accessibles hors ligne à tout moment.",
      "Un outil Android pour la recherche et le téléchargement agrégés depuis des sources, des torrents et des liens cloud, construit avec Jetpack Compose.",
      "Une extension de navigateur améliorée pour comparer plusieurs IA côte à côte : 16 fournisseurs intégrés, réglage de largeur de fenêtre 1×N, garde de défilement, glisser-déposer des onglets et IA personnalisée."
    ],
    visitSite: 'Voir le site',
    viewCode: 'Code source',
    releases: 'Versions',
    aboutLabel: 'ABOUT',
    aboutTitle: 'À propos',
    aboutIntro: "Je crois qu'un bon outil doit rester discrètement à portée de main : utile quand on en a besoin, invisible sinon. C'est pourquoi je consacre mon temps à Android, Compose et aux extensions de navigateur, en améliorant un peu chaque jour quelques produits que j'utilise moi-même.",
    principles: [
      ['Moins, mais mieux', "Des fonctions complexes dans une interface sobre, pour que l'outil travaille en silence."],
      ['Local d’abord', 'Si les données peuvent rester sur votre appareil, elles n’y sont pas envoyées. La confidentialité n’est pas une option.'],
      ['Open source', 'Code public, amélioration continue et toujours ouvert aux issues et aux pull requests.']
    ],
    footerNote: 'De petits outils, faits avec soin.',
    footerBuilt: 'Rester curieux. Continuer à construire.',
    backTop: 'Retour en haut'
  },
  it: {
    metaTitle: 'silencesilme · Homepage di sviluppatore indie',
    metaDesc: 'Pagina personale di silencesilme (mazhenzhou1996): Android, Jetpack Compose ed estensioni del browser per strumenti silenziosi, comodi e local-first.',
    skip: 'Vai al contenuto principale',
    navProjects: 'Progetti',
    navAbout: 'Chi sono',
    navGithub: 'GitHub',
    langAria: 'Scegli lingua',
    toDark: 'Passa al tema scuro',
    toLight: 'Passa al tema chiaro',
    heroEyebrow: 'Sviluppatore indie · Android ed estensioni del browser',
    heroHi: 'Ciao, sono ',
    heroAfter: '',
    heroTagline: 'Strumenti silenziosi, comodi e local-first.',
    heroIntro: 'Lavoro con Android, Jetpack Compose ed estensioni del browser. Mi piace trasformare flussi complessi in interfacce semplici e rendere gli strumenti di ogni giorno più leggeri, veloci e piacevoli.',
    ctaProjects: 'Vedi i progetti',
    ctaGithub: 'Profilo GitHub',
    cardName: 'silencesilme',
    cardRole: 'Sviluppatore indie',
    cardStatus: 'IN CORSO',
    statProjects: 'Progetti pubblici',
    statPlatforms: 'Piattaforme',
    statLanguages: 'Lingue',
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'Cosa costruisco',
    projectsSub: 'Quattro strumenti curati, tra app Android ed estensioni del browser.',
    cats: ['App community per tablet', 'Libreria multimediale locale', 'Ricerca e download', 'Estensione per confronto IA'],
    descs: [
      'Un’app community progettata prima di tutto per i grandi schermi dei tablet, realizzata con Jetpack Compose e ottimizzata per navigazione e interazione.',
      'Una libreria multimediale locale per Android: fumetti, video, romanzi e musica in un unico scaffale, disponibili offline quando vuoi.',
      'Uno strumento Android per ricerca e download aggregati da fonti, torrent e link cloud, realizzato con Jetpack Compose.',
      'Un’estensione del browser potenziata per confrontare più IA affiancate: 16 provider integrati, regolazione larghezza finestra 1×N, protezione dello scorrimento, schede trascinabili e IA personalizzata.'
    ],
    visitSite: 'Visita il sito',
    viewCode: 'Codice sorgente',
    releases: 'Release',
    aboutLabel: 'ABOUT',
    aboutTitle: 'Chi sono',
    aboutIntro: 'Credo che i buoni strumenti debbano stare tranquilli a portata di mano: utili quando servono, invisibili quando no. Per questo dedico tempo ad Android, Compose ed estensioni del browser, rifinendo giorno dopo giorno alcuni prodotti che uso io stesso.',
    principles: [
      ['Meno, ma meglio', 'Funzioni complesse dentro un’interfaccia sobria, perché lo strumento lavori in silenzio.'],
      ['Local first', 'Se i dati possono restare sul dispositivo, non vengono caricati. La privacy non è un’opzione.'],
      ['Open source', 'Codice pubblico, miglioramenti continui e apertura a issue e pull request.']
    ],
    footerNote: 'Piccoli strumenti, fatti con cura.',
    footerBuilt: 'Resta curioso. Continua a costruire.',
    backTop: 'Torna su'
  }
};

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