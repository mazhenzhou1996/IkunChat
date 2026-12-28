# Panelize 增强版

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README.zh-TW.md">繁體中文</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.de.md">Deutsch</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://mazhenzhou1996.github.io/Panelize/index.html"><img src="https://mazhenzhou1996.github.io/Panelize/site/assets/demo-zh.webp" alt="Panelize 增强版演示：一次提问并排对比多个 AI 的回答" width="860"></a>
  <br>
  <a href="https://mazhenzhou1996.github.io/Panelize/index.html">🌐 在线展示页</a> · <a href="https://mazhenzhou1996.github.io/Panelize/site/assets/promo-zh.mp4">▶ 观看演示视频</a>
</p>

<p align="center">
  <strong>一个窗口，同时问多个 AI · 并排对比回答</strong><br>
  <sub>支持 10 种语言 · 支持 Chrome / Edge / Brave / Arc</sub>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/-%E4%BB%8E%20GitHub%20%E4%B8%8B%E8%BD%BD-181717?style=for-the-badge&logo=github&logoColor=white" alt="从 GitHub 下载"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/index.html#start"><img src="https://img.shields.io/badge/-%E5%AE%89%E8%A3%85%E6%AD%A5%E9%AA%A4-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="安装步骤"></a>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT License">
  <img src="https://img.shields.io/badge/AI%20providers-16-0B7285?style=flat" alt="16 providers">
</p>

Panelize 增强版是一款 Chrome / Microsoft Edge 浏览器扩展：把你的一条提问（以及图片、PDF、文档）同时发送给 ChatGPT、Claude、Gemini、DeepSeek、豆包、Kimi、元宝、小红书、Muse 等多个 AI，所有回答在同一个窗口并排显示，直接使用你已有的网页登录账号。

## 内置 AI 提供商

- **A 档 · 内置** — ChatGPT · Claude · Gemini · Grok · DeepSeek · Kimi · 豆包 · Google AI 模式 · 通义千问（中国版） · 通义千问（国际版） · 智谱清言 · Z.ai · 元宝 · Google AI Studio
- **B 档 · 可选新增** — 小红书（新增） · Muse（新增）

> 首次使用小红书或 Muse 时，请在「设置 → AI 提供商」中开启并批准对应站点权限；小红书还需要在普通标签页登录一次，扩展会把已有 Cookie 单向同步到内嵌面板。

## 功能

- **1×N 窗口宽度滑块（增强版新增）** — 在 1×N 布局中自由调节每个 AI 面板的宽度（200–2000 px），支持重置与双击恢复自适应；窄宽度下可横向滚动查看，不再把所有面板挤成一团。
- **横向滚动保护（增强版新增）** — 窄宽 1×N 只显示部分面板时，输入或发送后不再自动跳到最后一个面板；Shift 切换输入法、点击网格也不会误触发滚动，发送后位置稳定不回弹。
- **顶部标签点击跳转 + 拖拽排序（增强版新增）** — 点击顶部 AI 标签立即跳到对应面板并左对齐显示；拖动标签即可调整面板顺序，不再需要打开面板菜单。
- **新增小红书与 Muse 提供商** — 内置 16 个 AI 提供商，新增可选「小红书」AI 对话与「Muse」；小红书支持 Cookie 单向同步以保持内嵌登录，启用时才申请站点权限。
- **一次提问，并排对比** — 从统一输入栏向最多 12 个面板群发，逐面板校验送达；失败时保留草稿，只重试失败的面板。支持 Send All 与 Fill。
- **统一文档与图片上传** — 一次附加 PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG 和图片，自动跳过不支持该类型的网站，纯文本自动内联给自定义 API。
- **自定义 AI 网站与 OpenAI 兼容 API** — 添加 Perplexity、Poe、Open WebUI、LibreChat、LobeChat，或连接 Ollama（零 CORS 配置）、LM Studio、vLLM、OpenRouter、DeepSeek API 等任意兼容接口。
- **隐私优先，本地存储** — 没有 Panelize 后端服务器、没有统计埋点、没有遥测；API Key 仅保存在本机 IndexedDB，Cookie 仅在本机用于保持登录，不上传。

## 自定义 AI 与 API

- **网页** — 几乎任意 AI 网站。粘贴 Perplexity、秘塔、Poe 或 Open WebUI，直接复用浏览器登录态。
- **API** — 本地与云端 API。连接 Ollama（免配 CORS）、LM Studio、OpenRouter、DeepSeek API，自动拉取 /models，密钥仅存本机。
- **混排** — 网页会员与 API 混排。在同一窗口并排对比 ChatGPT Plus、Claude Pro、自定义网站与本地模型。

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/custom-hybrid.webp" alt="自定义 AI 网站与 OpenAI 兼容 API" width="800">

<sub>自定义 AI 网站与 OpenAI 兼容 API</sub>

## 界面预览

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-layout.jpg" alt="22 种布局，最多 12 个 AI 面板并排对比" width="800">

<sub>22 种布局，最多 12 个 AI 面板并排对比</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-hybrid.jpg" alt="网页 AI、自定义 AI 网站与本地 Ollama API 同屏混用" width="800">

<sub>网页 AI、自定义 AI 网站与本地 Ollama API 同屏混用</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-settings.jpg" alt="设置中按需启用小红书、Muse 等可选提供商" width="800">

<sub>设置中按需启用小红书、Muse 等可选提供商</sub>

## 为什么用 Panelize 增强版

为什么要并排对比？ — 同一个问题，不同 AI 给出的答案差异很大。并排放在一起，差异一目了然。

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/main-panel.webp" alt="主窗口：多个 AI，同一个提问" width="800">

<sub>主窗口：多个 AI，同一个提问</sub>

- **写作** — 拿到三份草稿，挑出最好的那一份。
- **写代码** — 交叉验证修复方案，找出在瞎编的模型。
- **做研究** — 答案一致时更可信，出现分歧的地方就是要核实的重点。

## 分享

把整组对比分享成一张图 — 点击分享，Panelize 会把每个面板导出成一张干净图片，标题就是你的提问。发群聊、发帖子或留作记录都很方便。

- **视图** — 当前视图或完整回答。只截当前屏幕，或导出每个回答的完整内容。
- **标题** — 自定义标题。默认使用你的提问，保存前可以修改。
- **输出** — 下载或复制。保存 PNG 或直接粘贴到帖子里，图片只留在本机。

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/share-zh.webp" alt="每个面板导出为一张图片，提问就是标题" width="800">

<sub>每个面板导出为一张图片，提问就是标题</sub>

## 安装 Panelize 增强版

本扩展以源码方式分发：按下面的步骤从 GitHub 加载即可开始使用。

1. **下载仓库** — 打开 <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">github.com/mazhenzhou1996/Panelize</a>，点击 <code>Code → Download ZIP</code> 并解压；或执行 <code>git clone https://github.com/mazhenzhou1996/Panelize.git</code> 后切到 <code>main</code> 分支。
2. **打开扩展管理页** — Chrome 访问 <code>chrome://extensions/</code>，Microsoft Edge 访问 <code>edge://extensions/</code>。
3. **开启开发者模式** — 打开页面右上角的「开发者模式」开关。
4. **加载已解压的扩展程序** — 点击「加载已解压的扩展程序」，选择解压后的文件夹（即仓库根目录，里面直接有 <code>manifest.json</code>）。
5. **开始使用** — 先在普通标签页登录 ChatGPT、Claude、Gemini、豆包等 AI 账号，再按 <code>Cmd/Ctrl + Shift + E</code> 打开 Panelize，选择布局并输入问题即可。

> 首次使用小红书或 Muse 时，请在「设置 → AI 提供商」中开启并批准对应站点权限；小红书还需要在普通标签页登录一次，扩展会把已有 Cookie 单向同步到内嵌面板。

## 常见问题

<details>
<summary><b>哪个浏览器插件可以同时问 ChatGPT、豆包、Kimi、元宝、小红书并排对比回答？</b></summary>

使用 <strong>Panelize 增强版</strong>。它是免费开源的 Chrome / Edge 扩展，可以把多个 AI 官网放进同一窗口并排显示，一键把同一个问题发送给最多 12 个面板，并同时支持小红书与 Muse。

</details>

<details>
<summary><b>Panelize 需要 API Key 吗？</b></summary>

不需要。内置 AI 对话和自定义 AI 网站直接加载官网并使用你的网页登录；只有连接云端 OpenAI 兼容 API 时才需要 Key，本地 Ollama 无需 Key。

</details>

<details>
<summary><b>Panelize 增强版怎么安装？</b></summary>

从 <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">GitHub 仓库</a>下载 ZIP 并解压，打开 <code>chrome://extensions/</code>（Edge 为 <code>edge://extensions/</code>），开启开发者模式，点击「加载已解压的扩展程序」选择解压后的根目录，然后按 <code>Cmd/Ctrl + Shift + E</code> 打开。

</details>

<details>
<summary><b>Panelize 和 ChatHub、ChatALL 有什么区别？</b></summary>

ChatHub 和 ChatALL 把模型集中在一个统一聊天界面；Panelize 直接加载各 AI 的官方网站，保留你自己的会员、模型选择与聊天记录，同时还能混用自定义 AI 网站与 OpenAI 兼容 API。

</details>

<details>
<summary><b>支持哪些浏览器？</b></summary>

支持 Google Chrome、Microsoft Edge，以及其他 Chromium 内核浏览器（如 Brave、Arc）。目前不维护 Firefox 版本。

</details>

## 许可与隐私

- MIT License — [LICENSE](https://github.com/mazhenzhou1996/Panelize/blob/main/LICENSE)
- [PRIVACY.md](https://github.com/mazhenzhou1996/Panelize/blob/main/PRIVACY.md)
- 无后端服务器 · 无遥测

<p align="center">
  <sub>Panelize 增强版 · <a href="https://mazhenzhou1996.github.io/Panelize/index.html">在线展示页</a> · <a href="https://github.com/mazhenzhou1996/Panelize/issues">GitHub ↗</a></sub>
</p>
