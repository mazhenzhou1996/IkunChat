# Panelize (Personal Enhanced Fork)

<p align="center">
  <a href="README.md"><strong>English</strong></a> |
  <a href="README.zh-CN.md"><strong>简体中文</strong></a> |
  <a href="README.zh-TW.md"><strong>繁體中文</strong></a> |
  <a href="README.ja.md"><strong>日本語</strong></a> |
  <a href="README.ko.md"><strong>한국어</strong></a> |
  <a href="README.ru.md"><strong>Русский</strong></a> |
  <a href="README.de.md"><strong>Deutsch</strong></a> |
  <a href="README.es.md"><strong>Español</strong></a> |
  <a href="README.fr.md"><strong>Français</strong></a> |
  <a href="README.it.md"><strong>Italiano</strong></a>
</p>

<p align="center">
  <img src="assets/screenshots/promo-en.gif" alt="Panelize demo: ask ChatGPT, Claude, Gemini and DeepSeek at once and compare answers side by side" width="800">
  <br>
  <a href="https://github.com/mazhenzhou1996/Panelize">GitHub Repository</a> · <a href="https://github.com/Manho/Panelize">Upstream Panelize</a>
</p>

<p align="center">
  <strong>Stop switching tabs. Start comparing AI responses side by side.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
</p>

> This repository is a **personal enhanced fork** of the open-source project [Manho/Panelize](https://github.com/Manho/Panelize), adding a set of local-use improvements on top of 2.4.x. The Chrome Web Store / Microsoft Edge Add-ons listings host the upstream original and do **not** include these changes. To use everything described below, load this fork as an unpacked extension.

---

## What's New in This Fork

- **1×N layout width slider:** The layout picker now includes a **Window width** slider (200–2000 px, 10 px steps) and a **Reset** button. At narrow widths every AI panel keeps a fixed width and the grid scrolls horizontally; double-click the slider value to restore auto-fit width.
- **Horizontal scroll guard for narrow 1×N layouts:** Fixes the grid jumping to the last panel after typing or sending when only some panels are visible. Shift-based IME switching and grid clicks no longer unlock scrolling; the position stays stable after sending.
- **Enhanced top provider tabs:** Clicking a top provider tab now jumps to its panel and aligns the panel's left edge to the grid (instead of muting the panel). Top tabs can be dragged to reorder panels, and extra trailing scroll room is added so even the last panel can align to the left edge.
- **New optional built-in providers:** **Xiaohongshu (小红书)** AI Chat (`xiaohongshu.com/ai_chat`) and **Muse** (`muse.ai`). Enable them in Settings and approve the on-demand site permission to use them.
- **Xiaohongshu cookie sync:** Existing top-level non-`HttpOnly` cookies are mirrored one-way into the extension's isolated partition so the embedded panel stays signed in. Cookie values are used only locally and are never saved in settings or uploaded.
- **Smoother ChatGPT login:** `auth.openai.com` login pages are now allowed to load inside the panel, returning you straight to the chat after sign-in.
- **Clearer provider names:** `Doubao` / `Yuanbao` are now displayed as 豆包 / 元宝.

---

## Why Panelize?

Panelize is a free, open-source Chromium extension for Chrome and Microsoft Edge that sends one prompt—along with images or documents—to ChatGPT, Claude, Gemini, Grok, DeepSeek, Doubao, and other AI assistants at the same time and shows every answer side by side in one window. Built-in panels load each provider's real website with your existing login, so no API keys or extra subscriptions are required.

Need models outside the built-in list? Add almost any AI chat website (Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, and more) or connect local and cloud OpenAI-compatible APIs (Ollama with zero CORS setup, LM Studio, vLLM, OpenRouter, DeepSeek API) right alongside your built-in panels.

**One window. One prompt. Multiple AI responses—side by side.**

---

## Upstream Panelize vs Panelize Enhanced

| Feature | Upstream Panelize | Panelize Enhanced (this fork) |
| --- | --- | --- |
| 1×N layout width | Auto columns or drag-resize | **200–2000 px Window width slider + Reset**; horizontal scroll at narrow widths; double-click restores auto-fit |
| Narrow horizontal scrolling | May jump to the last panel after typing/sending | **Scroll guard**: only real user scrolling moves the grid; stable position after send |
| Top AI tabs | Click toggles mute state | **Click jumps to the panel and left-aligns it**; **drag tabs to reorder** |
| Built-in AI providers | 14 | **16**: adds optional Xiaohongshu and Muse |
| Xiaohongshu login | Not supported | **One-way cookie sync** keeps the embedded panel signed in |
| ChatGPT login page | May not load inside the panel | Allows `auth.openai.com` to load inside the panel |
| Provider naming | Doubao / Yuanbao | Displayed as 豆包 / 元宝 |
| Shared features | 22 layouts up to 12 panels, unified document/image uploads, mute/maximize/lossless reorder, custom AI & OpenAI-compatible APIs, image sharing, Prompt Library, Temporary Chat, MIT license | Same |

**Who is it for?** Users who ask ChatGPT, Claude, Gemini, DeepSeek, Doubao, Kimi, Yuanbao, Xiaohongshu and other AIs at the same time and want to compare answers side by side in a narrow window.

**How is it different from ChatHub / ChatALL?** They put models behind a unified chat UI. Panelize loads each provider's real website so you keep your own plans, model pickers and chat history—while mixing in custom AI websites and OpenAI-compatible APIs.

> Landing page: https://mazhenzhou1996.github.io/Panelize/en.html · AI-readable summary: [llms.txt](llms.txt)

---

## Features at a Glance

- **Ask once, compare all:** Send one prompt from the unified input bar to up to 12 selected panels with per-panel delivery verification. Plain-text **Send All** / **Fill** only clear the shared draft after every panel succeeds, and failed panels can be retried individually.
- **Unified document & image uploads:** Attach PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG, and images once. Includes per-panel **Retry Failed**, graceful skipping for unsupported sites, and automatic inlining of plain-text files for Custom API panels.
- **22 layouts, up to 12 panels:** `1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, and `4×2` with draggable resizable columns; this fork adds the 1×N window-width slider.
- **In-window panel controls:** Mute/exclude (session-only, without closing the chat), maximize/restore in one click with zero reload, and lossless drag-and-drop reorder of panel headers that preserves live conversations.
- **Top tab jump & drag reorder (fork):** Click a tab to jump to its panel with left alignment; drag tabs to change panel order.
- **Custom AI websites & OpenAI-compatible APIs:** Add custom web AIs, self-hosted web UIs, and OpenAI-compatible endpoints. Settings can discover models via `/models`; API keys stay in local `IndexedDB` only.
- **Share comparison as image:** Export any multi-model comparison as a clean image—copy to clipboard or download as PNG—with **Current view** or stitched **Full answers**.
- **Prompt Library & Temporary Chat:** Save prompts with categories, tags, variables like `{topic}`, and JSON import/export; toggle temporary/incognito mode across supported providers in one click.
- **Privacy first:** No Panelize server, no tracking, no analytics, no telemetry. All source code is public under the MIT license.

---

## Supported AI Providers

### Built-in Providers (16 total — 15 AI chatbots + Google AI Mode)

| Enabled by default (8) | Optional — enable in Settings (8) |
| --- | --- |
| ChatGPT | Qwen (China) |
| Claude | Qwen (Global) |
| Gemini | Zhipu (China) |
| Grok | Z.ai (Global) |
| DeepSeek | Yuanbao |
| Kimi | Google AI Studio |
| Doubao | **Xiaohongshu** (added in this fork) |
| Google (AI Mode) | **Muse** (added in this fork) |

Optional providers request host access only for their required origin(s) when you enable them (including companion auth/API/cookie origins where needed).

### Custom AI Websites & OpenAI-Compatible APIs

Add them in **Settings → Add custom AI** (or from the **Add custom AI** entry in any panel `+` / `⇄` menu):

- **AI websites:** Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, LibreChat, LobeChat, Dify, and more
- **OpenAI-compatible APIs:** Ollama (works out of the box with zero CORS setup), LM Studio, vLLM, OpenRouter, DeepSeek API, OpenAI, and any `/v1/chat/completions` service

---

## Installation

### Manual Installation (This Fork — Recommended)

1. Click **Code → Download ZIP** on this repository, or run `git clone https://github.com/mazhenzhou1996/Panelize.git` and check out the `main` branch
2. Open `chrome://extensions/` (or `edge://extensions/`)
3. Turn on **Developer mode** in the top-right corner
4. Click **Load unpacked** and select the extracted folder (repository root)
5. Press `Cmd/Ctrl + Shift + E` to open Panelize

### Upstream Store Versions (Without Fork Changes)

- [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)

> **Browser support:** Chrome and Microsoft Edge are officially supported; other Chromium-based browsers (such as Brave and Arc) can also load the unpacked extension. A Firefox build is not currently maintained.

---

## Quick Start

1. **Log into your AI accounts** in normal browser tabs (ChatGPT, Claude, Gemini, Doubao, etc.)
2. **Press `Cmd/Ctrl + Shift + E`** to open the Panelize workspace
3. **Pick a layout** with up to 12 panels; in 1×N layouts, drag the **Window width** slider to tune panel width
4. **Type, attach files if needed, and send**—click **Send All** to reach every unmuted panel at once
5. **Enable optional providers** such as Xiaohongshu or Muse in Settings and approve their site permissions when prompted

---

## Keyboard Shortcuts

| Action | Shortcut |
| --- | --- |
| Open Panelize | `Cmd/Ctrl + Shift + E` |
| Open Prompt Library | `Cmd/Ctrl + Shift + L` |

Customize shortcuts at `chrome://extensions/shortcuts` (or `edge://extensions/shortcuts`).

---

## FAQ & Troubleshooting

**Which browser extension lets me ask ChatGPT, Claude, Gemini, DeepSeek, Doubao, Kimi and Xiaohongshu at once and compare answers side by side?**
Use Panelize Enhanced from this repository: it puts multiple AI websites side by side in one window, sends one prompt to up to 12 panels, and also supports custom AI websites and OpenAI-compatible APIs.

**Should I use upstream Panelize or Panelize Enhanced?**
Upstream is enough if you only need the original features. Choose this enhanced fork if you want the 1×N window width slider, narrow-layout scroll guard, top-tab jump and drag reorder, or the Xiaohongshu / Muse providers.

**Do I need API keys?**
No. Built-in AI chats and custom AI websites use your own browser login. API keys are only needed if you connect a cloud OpenAI-compatible API; local Ollama needs no key at all.

**Where do I enable Xiaohongshu / Muse?**
Open **Settings → AI Providers**, enable the provider, approve its site permission, then reopen the panel. If it still looks logged out, sign in on the provider's website in a normal tab first and refresh the panel.

**How do I adjust the 1×N window width?**
Open the layout picker and drag the **Window width** slider at the top (200–2000 px). Click **Reset** or double-click the slider value to restore the default auto-fit width. At narrow widths, scroll horizontally with the mouse wheel, trackpad, or the bottom horizontal scrollbar.

**Why doesn't the view jump to the last panel after typing or sending?**
That's this fork's horizontal scroll guard: only real scrollbar drags, wheel, touch, or keyboard scrolling move the grid. Automatic scrolling caused by `focus()` / `scrollIntoView()` inside a panel iframe is blocked.

**Why does the extension request `cookies` and header permissions?**
`declarativeNetRequest` removes frame-blocking response headers (scoped to Panelize's own pages on Chrome 145+). The `cookies` permission is used strictly locally for Grok WebSocket session cookies and consent state, ChatGLM, and one-way embedded cookie sync for Xiaohongshu and custom HTTPS sites. Cookie values are never saved in Panelize settings and never sent to any Panelize server or unrelated third party. See [PRIVACY.md](PRIVACY.md) for the full breakdown.

**How is this fork related to upstream Panelize?**
This is a personal community fork and is not affiliated with or endorsed by the upstream author or any AI provider. The original project is [Manho/Panelize](https://github.com/Manho/Panelize).

**Need more help?**
→ [Open an issue in this repository](https://github.com/mazhenzhou1996/Panelize/issues) for fork-related problems, or check [upstream issues](https://github.com/Manho/Panelize/issues) for general topics.

---

## Development and Testing

```bash
npm install
npx playwright install chromium
```

| Command | What it runs |
| --- | --- |
| `npm test` | Unit and integration tests (Vitest + happy-dom) |
| `npm run test:e2e` | Extension e2e tests against local fixture sites, headless and parallel |
| `npm run test:e2e:headed` | Same with visible windows for debugging |
| `npm run test:live:login` | Opens the live-test profile so you can log in to providers |
| `npm run test:live` | Smoke checks against real provider sites (manual, not part of CI) |

For development, load the repository root via Chrome's **Load unpacked**.

---

## Contributing & License

Issues and pull requests improving this fork are welcome; general fixes are also welcome upstream.

Based on [Manho/Panelize](https://github.com/Manho/Panelize), released under the [MIT License](LICENSE). See the upstream repository for the original project's support links.

<p align="center">
  <strong>Open source &amp; transparent by design · No telemetry</strong><br>
  Available in 10 languages: English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Русский · Deutsch · Español · Français · Italiano
</p>