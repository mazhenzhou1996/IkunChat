# Panelize Enhanced

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README.zh-TW.md">繁體中文</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.de.md">Deutsch</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://mazhenzhou1996.github.io/Panelize/en.html"><img src="https://mazhenzhou1996.github.io/Panelize/site/assets/demo-en.webp" alt="Panelize Enhanced demo: ask multiple AIs at once and compare answers side by side" width="860"></a>
  <br>
  <a href="https://mazhenzhou1996.github.io/Panelize/en.html">🌐 Live showcase</a> · <a href="https://mazhenzhou1996.github.io/Panelize/site/assets/promo-en.mp4">▶ Watch the demo video</a>
</p>

<p align="center">
  <strong>One window. Ask multiple AIs at once · Compare answers side by side.</strong><br>
  <sub>10 languages · Chrome / Edge / Brave / Arc support</sub>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/-Download%20from%20GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Download from GitHub"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/en.html#start"><img src="https://img.shields.io/badge/-Install%20steps-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Install steps"></a>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT License">
  <img src="https://img.shields.io/badge/AI%20providers-16-0B7285?style=flat" alt="16 providers">
</p>

Panelize Enhanced is a Chrome / Microsoft Edge extension that sends one prompt — plus images, PDFs and documents — to ChatGPT, Claude, Gemini, DeepSeek, Doubao, Kimi, Yuanbao, Xiaohongshu, Muse and more, then shows every answer side by side in one window using your existing website logins.

## Built-in AI providers

- **Tier A · built in** — ChatGPT · Claude · Gemini · Grok · DeepSeek · Kimi · Doubao · Google AI Mode · Qwen (China) · Qwen (Global) · Zhipu · Z.ai · Yuanbao · Google AI Studio
- **Tier B · optional, new** — Xiaohongshu (new) · Muse (new)

> For Xiaohongshu or Muse, enable the provider under Settings → AI Providers and approve its site permission first. Sign in to Xiaohongshu once in a normal tab so its existing cookies can be mirrored into the embedded panel.

## Features

- **1×N window width slider (new)** — Resize every AI panel in 1×N layouts from 200–2000 px, with Reset and double-click auto-fit; narrow layouts scroll horizontally instead of squeezing every panel.
- **Horizontal scroll guard (new)** — Typing or sending no longer jumps the grid to the last panel when only some panels are visible. Shift-based IME switching and grid clicks do not unlock scrolling; positions stay stable.
- **Top tab jump + drag reorder (new)** — Click a top provider tab to jump to its panel and align it to the left edge. Drag top tabs to reorder panels without opening menus.
- **New Xiaohongshu & Muse providers** — 16 built-in providers now include optional Xiaohongshu AI Chat and Muse, with one-way cookie sync for Xiaohongshu and on-demand host permissions.
- **Ask once, compare all** — Send one prompt to up to 12 panels with per-panel delivery verification. Failed panels keep your draft and can be retried individually.
- **Unified document & image uploads** — Attach PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG and images once; unsupported sites skip gracefully and plain text is inlined for custom APIs.
- **Custom AI websites & OpenAI-compatible APIs** — Add Perplexity, Poe, Open WebUI, LibreChat, LobeChat, or connect Ollama (zero CORS setup), LM Studio, vLLM, OpenRouter, DeepSeek API and any compatible endpoint.
- **Privacy first, local storage** — No Panelize backend server, no tracking, no analytics, no telemetry. API keys live only in local IndexedDB; cookies are handled locally and never uploaded.

## Custom AI & API

- **Websites** — Almost any AI website. Paste Perplexity, Mistral, Poe or Open WebUI and keep your normal login.
- **APIs** — Local & cloud APIs. Connect Ollama with zero CORS setup, LM Studio, OpenRouter or DeepSeek API, with auto /models discovery and local-only keys.
- **Hybrid** — Hybrid comparison. Run ChatGPT Plus, Claude Pro, custom sites and local models side by side in one window.

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/custom-hybrid.webp" alt="Custom AI websites & OpenAI-compatible APIs" width="800">

<sub>Custom AI websites & OpenAI-compatible APIs</sub>

## Screenshots

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-layout.jpg" alt="22 layouts for up to 12 AI panels" width="800">

<sub>22 layouts for up to 12 AI panels</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-hybrid.jpg" alt="Mix web AIs, custom websites and local Ollama APIs" width="800">

<sub>Mix web AIs, custom websites and local Ollama APIs</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-settings.jpg" alt="Enable Xiaohongshu, Muse and other optional providers in Settings" width="800">

<sub>Enable Xiaohongshu, Muse and other optional providers in Settings</sub>

## Why Panelize Enhanced

Why compare answers? — Different AIs give surprisingly different answers to the same question. Seeing them side by side makes the gaps obvious.

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/main-panel.webp" alt="The main window: multiple AIs, one prompt" width="800">

<sub>The main window: multiple AIs, one prompt</sub>

- **Writing** — Get three drafts, keep the best one.
- **Coding** — Cross-check a fix and spot the model that’s making things up.
- **Research** — Where the answers agree, trust goes up. Where they differ, that’s what you verify.

## Share

Share the whole comparison as one image — Click Share and Panelize turns every panel into one clean image, with your prompt as the headline. Post it, drop it in a group chat, or keep it as a record.

- **View** — Current view or full answers. Capture what’s on screen, or every answer from top to bottom.
- **Headline** — Your headline. The prompt is the title by default, and you can edit it before saving.
- **Output** — Download or copy. Save a PNG or paste it straight into a post. The image stays on your device.

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/share-en.webp" alt="Every panel exported as one image, prompt as the headline" width="800">

<sub>Every panel exported as one image, prompt as the headline</sub>

## Install Panelize Enhanced

This extension is distributed as source code: follow the steps below to load it from GitHub.

1. **1. Download the repository** — Open <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">github.com/mazhenzhou1996/Panelize</a>, click <code>Code → Download ZIP</code> and extract, or run <code>git clone https://github.com/mazhenzhou1996/Panelize.git</code> and check out <code>main</code>.
2. **2. Open the extensions page** — Visit <code>chrome://extensions/</code> in Chrome or <code>edge://extensions/</code> in Microsoft Edge.
3. **3. Enable Developer mode** — Turn on the Developer mode switch in the top-right corner.
4. **4. Load unpacked** — Click “Load unpacked” and choose the extracted folder (the repository root containing <code>manifest.json</code>).
5. **5. Start using it** — Sign in to ChatGPT, Claude, Gemini, Doubao, etc. in normal tabs, then press <code>Cmd/Ctrl + Shift + E</code> to open Panelize, pick a layout and send your prompt.

> For Xiaohongshu or Muse, enable the provider under Settings → AI Providers and approve its site permission first. Sign in to Xiaohongshu once in a normal tab so its existing cookies can be mirrored into the embedded panel.

## FAQ

<details>
<summary><b>Which browser extension lets me ask ChatGPT, Claude, Gemini, DeepSeek, Doubao, Kimi and Xiaohongshu at once and compare answers side by side?</b></summary>

Panelize Enhanced. It is a free, open-source Chrome / Edge extension that opens multiple AI websites side by side in one window, sends the same prompt to up to 12 panels at once, and includes optional Xiaohongshu and Muse providers.

</details>

<details>
<summary><b>Does Panelize require API keys?</b></summary>

No. Built-in AI chats and custom AI websites use your existing browser login. API keys are only optional for cloud OpenAI-compatible APIs; local Ollama needs none.

</details>

<details>
<summary><b>How do I install Panelize Enhanced?</b></summary>

Download the ZIP from the <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">GitHub repository</a> and extract it, open <code>chrome://extensions/</code> (or <code>edge://extensions/</code>), enable Developer mode, click Load unpacked and select the extracted root folder, then press <code>Cmd/Ctrl + Shift + E</code>.

</details>

<details>
<summary><b>How is Panelize different from ChatHub or ChatALL?</b></summary>

ChatHub and ChatALL put models behind a unified chat UI. Panelize loads each provider's real website so you keep your own plans, model pickers and chat history, while also mixing custom AI websites and OpenAI-compatible APIs.

</details>

<details>
<summary><b>Which browsers are supported?</b></summary>

Google Chrome, Microsoft Edge, and other Chromium-based browsers such as Brave and Arc. A Firefox build is not currently maintained.

</details>

## License & privacy

- MIT License — [LICENSE](https://github.com/mazhenzhou1996/Panelize/blob/main/LICENSE)
- [PRIVACY.md](https://github.com/mazhenzhou1996/Panelize/blob/main/PRIVACY.md)
- No backend server · No telemetry

<p align="center">
  <sub>Panelize Enhanced · <a href="https://mazhenzhou1996.github.io/Panelize/en.html">Live showcase</a> · <a href="https://github.com/mazhenzhou1996/Panelize/issues">GitHub ↗</a></sub>
</p>
