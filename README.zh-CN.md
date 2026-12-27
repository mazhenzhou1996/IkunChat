# Panelize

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
  <img src="assets/screenshots/promo-zh.gif" alt="Panelize 演示：一次向 ChatGPT、Claude、Gemini、DeepSeek 提问并并排对比回答" width="800">
  <br>
  <a href="https://youtu.be/kCRXBVeXbrA">▶ 观看高清视频</a> · <a href="https://panelize.dev">🌐 panelize.dev</a> · <a href="https://mazhenzhou1996.github.io/Panelize/">🌐 增强版展示页</a>
</p>

<p align="center">
  <strong>不再来回切换标签页，把多个 AI 的回答并排放在一起对比。</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
  <img src="https://img.shields.io/badge/type-unpacked%20enhanced%20fork-0B7285" alt="Unpacked enhanced fork">
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/获取源码-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="在 GitHub 获取源码"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/"><img src="https://img.shields.io/badge/打开展示页-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="打开增强版展示页"></a>
</p>

<p align="center">
  <sub>基于 Panelize 2.4.x 的个人增强分支 · 16 个内置提供商 · 免费开源（MIT）· 无需 API Key</sub><br>
  <sub>如果 Panelize 帮你省了时间，欢迎在 GitHub 点个 ⭐ 让更多人发现它。</sub>
</p>

> 本仓库是开源项目 [Manho/Panelize](https://github.com/Manho/Panelize) 的**个人增强分支（fork）**，在 2.4.x 基础上加入本地使用向的改进。Chrome 应用商店和 Microsoft Edge 加载项中的是**上游原版**，**不包含**这些改动。要使用下面介绍的全部功能，请以“加载已解压的扩展程序”方式安装本分支。

---

## 为什么选择 Panelize？

Panelize 是一个免费、开源的 Chrome / Microsoft Edge 扩展：只需输入一次提示词（可附带图片或文档），就能同时发送给 ChatGPT、Claude、Gemini、Grok、DeepSeek、豆包、Kimi、元宝、小红书等 AI 助手，并在同一个窗口里并排查看所有回答。内置面板直接加载各家的官方网站并复用你已有的登录状态，不需要 API Key，也不需要额外订阅。

本增强分支完整保留上游功能，并新增 **1×N 窗口宽度滑块**、**窄布局横向滚动保护**、**顶部提供商标签点击跳转与拖拽排序**、两个可选内置提供商（**小红书**、**Muse**）、小红书单向 Cookie 同步、更顺畅的 ChatGPT 登录体验，以及“豆包 / 元宝”的显示名称。

需要内置列表之外的模型？你还可以把几乎任何 AI 聊天网站（`Perplexity`、`Mistral Le Chat`、`Poe`、`HuggingChat`、`Open WebUI`）或本地 / 云端 OpenAI 兼容 API（`Ollama` 零 CORS 配置、`LM Studio`、`vLLM`、`OpenRouter`、`DeepSeek API`）和内置面板放在一起使用。

**一个窗口，一次提问，多个 AI 的回答并排呈现。**

---

## 功能一览

### 🎯 一次提问，对比全部（带发送校验）

在统一输入栏输入一次提示词，即可同时发送到最多 12 个已选面板——可从 16 个内置提供商（15 个 AI 对话 + Google AI 模式）以及任意自定义 AI 网站 / API 中选择。纯文本 **Send All** 和 **Fill** 会先校验每个面板是否发送成功，再清空共享草稿；如果某个面板失败，你的草稿会保留，并且可以只重试失败的面板。

### 📎 统一文档与图片上传

在共享输入栏一次附加 **PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG** 和图片。附件采用明确的 **Fill → Submit** 校验流程，支持逐面板一键 **Retry Failed**，不支持该文件类型的站点会自动跳过，纯文本文件会自动内联给 Custom API 面板。详见 [PDF 与文档上传指南](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/)。

### 📐 22 种布局与窗口内面板控制

提供 **22 种布局**，最多支持 **12 个面板**（`1×1`–`1×12`、`2×1`–`2×6`、`3×1`–`3×3`、`4×2`），列宽可拖拽调整，并支持完整的窗口内工作区控制：
- **静音 / 排除（仅当前会话）：** 临时把某个面板排除在 `Send All`、`Fill` 和 `Share` 之外，不关闭它的对话。
- **最大化与还原：** 把任意单个面板放大到全窗口浮层，舒适阅读长回答；一键还原，无需刷新。
- **无损拖拽排序：** 拖拽面板标题即可排序，基于 Chromium 原生 `Element.prototype.moveBefore()`，保留实时 iframe 和 Custom API 对话且无需重载，并自动同步到设置。
- **标签页 / 弹窗模式实时切换与 Gemini 多账号：** 在浏览器标签页和独立弹窗之间切换而不重载当前对话，并可为每个面板切换 Gemini 账号（`/u/0`–`/u/9`）。
- **1×N 窗口宽度滑块（本分支）：** 布局选择器新增 **Window width** 滑块（200–2000 px，10 px 步进）和 **Reset** 按钮。窄宽度下面板保持固定宽度并横向滚动；双击滑块数值可恢复自动适配宽度。
- **窄布局横向滚动保护（本分支）：** 只有真实用户滚动才会移动网格——面板 iframe 内部的 `focus()` / `scrollIntoView()` 不再导致输入或发送后跳到最后一个面板，使用 Shift 切换输入法或点击网格也不会让保护失效。
- **顶部提供商标签跳转与拖拽排序（本分支）：** 点击顶部提供商标签会跳转到对应面板，并把面板左边缘与网格对齐；拖拽标签可调整面板顺序，末尾保留额外滚动空间，连最后一个面板也能左对齐。

<p align="center">
  <img src="assets/screenshots/select-layout.png" alt="Panelize 布局选择器，支持 22 种布局、最多 12 个面板" width="600">
</p>

### 🧩 自定义 AI 网站与 OpenAI 兼容 API

无需等待扩展更新即可添加新的模型和服务：
- **AI 网站与自托管 Web UI：** 粘贴 `Perplexity`、`Mistral Le Chat`、`Poe`、`HuggingChat`、`Open WebUI`、`LibreChat`、`LobeChat` 等网址，支持按站点运行时权限（HTTPS 站点需要保持登录时会申请配套的 Cookie 同步来源）和通用输入框适配。
- **OpenAI 兼容 API：** 连接本地服务（`Ollama` 零 CORS 开箱即用、`LM Studio`、`vLLM`）或云端接口（`OpenRouter`、`DeepSeek API`、`OpenAI`）。设置页支持 `/models` 发现模型（点击 **Load models** 会先申请该来源权限，再保存并请求同源的 `/models` 接口，已填写的 API Key 会随请求发送），支持流式 Markdown / 代码渲染、图片与纯文本文件附件；API Key 严格只保存在设备本地的 `IndexedDB` 中。
- 分步示例请阅读 [自定义 AI 与 API 配置指南](https://panelize.dev/guides/add-custom-ai-and-api/)。

<p align="center">
  <img src="assets/screenshots/custom-hybrid.png" alt="Panelize 混合对比：ChatGPT 网页会话、Perplexity 自定义网站和本地 Ollama API 并排显示" width="800">
</p>

### 📸 将对比分享为图片

把任意多模型对比结果导出为干净、可分享的图片，可复制到剪贴板或下载 PNG，并附带可编辑的提示词标题。支持截取 **当前视图**，或从最新一条提问向下拼接 **完整回答**。

<p align="center">
  <img src="assets/screenshots/share-zh.webp" alt="Panelize 分享对比图示例：ChatGPT、Claude 和 Gemini 的回答并排展示" width="760">
</p>

### 📚 提示词库与临时对话

- **提示词库：** 保存可复用提示词，支持分类、标签、JSON 导入导出，以及 `{topic}` 之类的变量。
- **全站临时对话：** 一键切换无痕 / 临时模式，覆盖支持的内置提供商（ChatGPT、Claude、Gemini、Grok、元宝、Google AI Studio）以及自定义 Web AI 站点（例如 Perplexity）。

### 🔒 隐私与权限

- **无 Panelize 服务器、无追踪、无统计：** 扩展没有后端中转，不收集任何遥测数据。全部源代码以 MIT 许可证公开。
- **直接连接你选择的提供商：** 提示词和附件从你的浏览器直接发送到你所选择的 AI 网站或 API 端点，适用各自的隐私政策和服务条款。
- **浏览器托管存储与本地 API Key：** 常规偏好使用浏览器托管存储（开启 Chrome 同步时可能随 Chrome Sync 同步）。提示词库和自定义提供商配置保存在本地浏览器存储中。可选的 Custom API Key **严格只保存在本机设备的 `IndexedDB`**——不会通过 Chrome Sync 同步，不会包含在 JSON 导出中，只会以 `Authorization: Bearer` 请求头发送到你配置的端点 URL（以及在设置页加载模型时的同源 `/models` 发现接口）。
- **按需申请主机权限与透明 Cookie 处理：** 可选内置提供商及自定义站点 / API 仅在你启用、添加或点击 **Load models** 时申请运行时主机权限（保存前发现模型会访问该 API 来源并查询其同源 `/models` 接口）。登录或 API 访问需要时，可选提供商还会申请配套来源（例如 Qwen Global 的 `auth.qwen.ai`、Google AI Studio 的 `alkalimakersuite-pa.clients6.google.com`、ChatGLM 的 `http://chatglm.cn/*`，以及非同共享托管子域上 HTTPS 自定义站点的 `http://` 配套或父域通配 `https://*.<domain>/*` / `http://*.<domain>/*` Cookie 同步权限）。`declarativeNetRequest` 用于移除阻止嵌入的响应头（Chrome 145+ 仅作用于 Panelize 自己的页面），并在 Custom API 请求中省略 `chrome-extension://` 的 `Origin` 请求头，让 Ollama 等本地服务无需手动配置 CORS。`cookies` 权限严格只在本地用于：把已有的 `grok.com` 会话 Cookie 附加到顶层多面板标签页中 Grok 自己的 `wss://grok.com/*` WebSocket 连接（仅当前会话）并保留你的 Grok Cookie 同意选择；以及为 ChatGLM、用户添加的 HTTPS 自定义站点和本分支可选的小红书提供商，把已有的顶层非 `HttpOnly` Cookie 单向镜像到扩展隔离的 CHIPS 分区，让嵌入面板保持登录。Cookie 值不会保存到 Panelize 设置中，也绝不会发送到 Panelize 运营的服务器或无关第三方。本分支从源码以已解压方式加载，不进行任何遥测或后端调用。完整说明见 [PRIVACY.md](PRIVACY.md)。

---

## 支持的 AI 提供商

### 内置提供商（16 个：15 个 AI 对话 + Google AI 模式）

8 个核心提供商开箱即用；8 个可选内置提供商（`Qwen`、`Zhipu`、`Z.ai`、`元宝`、`Google AI Studio`、小红书、`Muse`）可在**设置**中按需启用，并按其所需来源申请主机权限。

<table align="center">
  <tr>
    <td align="center"><strong>ChatGPT</strong></td>
    <td align="center"><strong>Claude</strong></td>
    <td align="center"><strong>Gemini</strong></td>
    <td align="center"><strong>Grok</strong></td>
  </tr>
  <tr>
    <td align="center"><strong>DeepSeek</strong></td>
    <td align="center"><strong>Kimi</strong></td>
    <td align="center"><strong>豆包</strong></td>
    <td align="center"><strong>Google（AI 模式）</strong></td>
  </tr>
  <tr>
    <td align="center"><strong>通义千问（中国版）</strong><sup>*</sup></td>
    <td align="center"><strong>Qwen（全球版）</strong><sup>*</sup></td>
    <td align="center"><strong>智谱（中国版）</strong><sup>*</sup></td>
    <td align="center"><strong>Z.ai（全球版）</strong><sup>*</sup></td>
  </tr>
  <tr>
    <td align="center"><strong>元宝</strong><sup>*</sup></td>
    <td align="center"><strong>Google AI Studio</strong><sup>*</sup></td>
    <td align="center"><strong>小红书</strong><sup>*</sup></td>
    <td align="center"><strong>Muse</strong><sup>*</sup></td>
  </tr>
</table>

<p align="center"><sub><sup>*</sup> 可选内置提供商：需要时在设置中启用（仅申请该提供商所需来源的主机权限，包括必要的登录 / API / Cookie 配套来源）。小红书和 Muse 由本增强分支新增。</sub></p>

### 🔌 自定义 AI 网站与 OpenAI 兼容 API

在**设置 → 添加自定义 AI** 中添加（也可以点击任意面板 `+` 或 `⇄` 菜单中的**添加自定义 AI / 更多提供商…**）：
- **AI 网站：** `Perplexity`、`Mistral Le Chat`、`Poe`、`HuggingChat` 等网页版聊天应用
- **本地 / 自托管 Web UI：** `Open WebUI`、`LibreChat`、`LobeChat`、`Dify`、局域网 / 团队聊天门户
- **OpenAI 兼容 API：** `Ollama`（零 CORS 配置）、`LM Studio`、`vLLM`、`OpenRouter`、`DeepSeek API`、`OpenAI`，以及任何 `/v1/chat/completions` 服务 — [配置指南 ↗](https://panelize.dev/guides/add-custom-ai-and-api/)

<p align="center">
  <img src="assets/screenshots/settings.png" alt="设置与 AI 提供商管理" width="700">
</p>

---

## 安装

### 手动安装（本分支，推荐）

1. 从[本仓库](https://github.com/mazhenzhou1996/Panelize)下载源码（**Code → Download ZIP**，或执行 `git clone https://github.com/mazhenzhou1996/Panelize.git`）
2. 打开 `chrome://extensions/`（或 `edge://extensions/`）
3. 打开右上角的**“开发者模式”**
4. 点击**“加载已解压的扩展程序”**，选择解压后的文件夹（仓库根目录）
5. 按 `Cmd/Ctrl + Shift + E` 打开 Panelize

### Chrome 应用商店（上游原版）

1. 打开 [Chrome 应用商店](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)页面
2. 点击 **“Add to Chrome”**
3. 按 `Cmd/Ctrl + Shift + E` 打开 Panelize

> Chrome 应用商店中的是**上游原版**，不包含本分支的增强功能（窗口宽度滑块、横向滚动保护、小红书 / Muse 提供商等）。使用本分支请按上面的手动安装步骤操作。

### Microsoft Edge 加载项（上游原版）

1. 打开 [Microsoft Edge 加载项](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)页面
2. 点击 **“获取”**
3. 按 `Cmd/Ctrl + Shift + E` 打开 Panelize

> Edge 加载项同样是**上游原版**。如需本 README 介绍的功能，请加载本仓库的已解压版本。

> **浏览器支持：** Chrome 和 Microsoft Edge 通过上游商店正式支持；本分支以及其他 Chromium 内核浏览器（如 Brave、Arc）可以通过“加载已解压的扩展程序”使用。目前不维护 Firefox 版本。

<details>
<summary><strong>手动安装（开发者）</strong></summary>

1. 克隆本分支：`git clone https://github.com/mazhenzhou1996/Panelize.git`
2. 打开 `chrome://extensions/`（或 `edge://extensions/`），开启**“开发者模式”**
3. 点击**“加载已解压的扩展程序”**，选择仓库根目录
4. 执行 `git pull` 后，在扩展卡片上点击**重新加载**按钮即可应用更新

</details>

---

## 快速开始

1. **登录你的 AI 账号** — 在普通浏览器标签页中访问 ChatGPT、Claude、Gemini、豆包、Kimi、小红书等网站并正常登录
2. **按 `Cmd/Ctrl + Shift + E`** — 打开 Panelize 工作区
3. **选择布局（或添加自定义 AI）** — 最多选择 12 个面板（在 1×N 布局中可拖动 **Window width** 滑块调整面板宽度），或点击 `+` → **添加自定义 AI / 更多提供商…** 添加 Perplexity、Ollama、OpenRouter 等
4. **输入内容，需要时附加文件并发送** — 提示词会同时发送到所有启用（未静音）的面板。需要小红书或 Muse 等可选提供商时，在设置中启用并按提示批准站点权限

---

## 快捷键

| 操作 | 快捷键 |
|--------|----------|
| 打开 Panelize | `Cmd/Ctrl + Shift + E` |
| 打开提示词库 | `Cmd/Ctrl + Shift + L` |

可在 `chrome://extensions/shortcuts`（或 `edge://extensions/shortcuts`）中自定义快捷键。

---

## 常见问题

**如何一次向 ChatGPT、Claude 和 Gemini 提同一个问题？**
→ 按上面的手动安装步骤安装本分支，用 `Cmd/Ctrl + Shift + E` 打开，选择提供商和布局，输入提示词后点击 **Send All**，每个回答都会显示在各自的面板中。

**Panelize 免费吗？需要 API Key 吗？**
→ 免费且采用 MIT 许可证。内置 AI 对话和自定义 AI 网站不需要 API Key：每个面板加载提供商的官方网站并使用你的正常账号（ChatGPT Plus、Claude Pro 等付费套餐照常可用）。只有当你选择连接云端 OpenAI 兼容 API（如 OpenRouter 或 DeepSeek API）时才需要 API Key；Ollama 等本地服务完全不需要 Key。

**可以一次把 PDF 和文档发给多个 AI 模型吗？**
→ 可以。在统一输入栏附加 PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG 或图片。附件遵循明确的 **Fill → Submit** 预览校验，支持逐面板 **Retry Failed**，不支持的面板会自动跳过，纯文本文件会自动内联给 Custom API 面板。详见 [PDF 与文档上传指南](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/)。

**可以不丢失对话地静音、最大化或重排面板吗？**
→ 可以。点击面板上的**静音**可将其临时排除在 `Send All`、`Fill` 和 `Share` 之外，不关闭对话；点击**最大化**获得无需刷新的全窗口视图；拖拽面板标题（以及本分支中的顶部提供商标签）可借助 Chromium 原生 `Element.prototype.moveBefore()` 无损排序。在 1×N 布局中可拖动 **Window width** 滑块调整面板宽度。

**可以添加 Perplexity、本地 Ollama 或其他 AI 网站吗？**
→ 可以。打开**设置 → 添加自定义 AI**（或点击 `+` / `⇄` 面板菜单中的**添加自定义 AI / 更多提供商…**），选择 **AI 网站**、**本地 / 自托管 Web** 或 **OpenAI 兼容 API**。详见 [自定义 AI 与 API 配置指南](https://panelize.dev/guides/add-custom-ai-and-api/)。

**为什么 Panelize 请求 `cookies` 和请求头权限？**
→ Panelize 使用 `declarativeNetRequest` 移除阻止嵌入的响应头（Chrome 145+ 仅作用于 Panelize 自己的页面），让提供商网站能在面板中加载；并在 Custom API 请求中省略扩展的 `Origin` 请求头，让 Ollama 等本地 API 正常工作。`cookies` API 严格只在本地用于两种窄场景：一是把已有的 `grok.com` 会话 Cookie 附加到顶层多面板标签页中 Grok 自己的 `wss://grok.com/*` WebSocket 连接（仅当前会话）并保留 Grok Cookie 同意选择；二是为 ChatGLM、用户添加的 HTTPS 自定义站点以及本分支可选的小红书提供商，把已有的顶层非 `HttpOnly` Cookie 单向镜像到扩展隔离的 CHIPS 分区，让嵌入面板保持登录。Cookie 值不会保存到 Panelize 设置中，也绝不会发送到 Panelize 运营的服务器或无关第三方。完整权限表见 [PRIVACY.md](PRIVACY.md)。

**使用 Panelize 会违反 AI 提供商的服务条款吗？**
→ Panelize 是独立的开源项目，与任何 AI 提供商均无关联，也未获其认可。它只是使用你自己的登录在浏览器中打开各提供商的官方网站，并且只在你主动发送时提交提示词。由于各提供商的服务条款不同且可能变化，请自行查阅你所用服务的条款——我们无法保证第三方如何解释这些条款。

**Panelize 和 ChatHub、ChatALL 有什么区别？**
→ ChatHub 和 ChatALL 把多种模型放在一个统一聊天界面后面。Panelize 展示的是每个提供商的真实网站，让你保留自己的套餐、模型选择器和聊天记录，同时还能把自定义 AI 网站和 OpenAI 兼容 API 面板并排混合使用。另请查看 [Panelize vs ChatHub](https://panelize.dev/alternatives/chathub/)。

**这个增强分支和上游 Panelize 有什么区别？**
→ 它保留上游全部功能，并新增 1×N 窗口宽度滑块（200–2000 px）、窄布局横向滚动保护、顶部提供商标签跳转与拖拽排序、可选的小红书和 Muse 提供商及小红书单向 Cookie 同步、面板内更顺畅的 ChatGPT 登录，以及“豆包 / 元宝”显示名称。它是基于 Panelize 2.4.x 的个人社区分支；仅与本分支改动有关的问题请反馈到[本仓库 Issues](https://github.com/mazhenzhou1996/Panelize/issues)。

## 故障排查

**AI 提供商显示登录页面？**
→ 先在普通浏览器标签页登录该提供商，然后刷新 Panelize。对于 ChatGPT，本分支还允许 `auth.openai.com` 登录页面直接在面板内加载。

**快捷键不起作用？**
→ 前往 `chrome://extensions/shortcuts`（或 `edge://extensions/shortcuts`）检查是否有快捷键冲突。

**Qwen（全球版）登录后看起来仍像未登录？**
→ 在设置中启用 Qwen（全球版），并批准同时访问 `chat.qwen.ai` 和 `auth.qwen.ai`，然后重新加载面板。如果 Qwen 已使会话失效，请先到其官网重新登录。

**小红书或 Muse 不显示或显示未登录？**
→ 打开**设置 → AI 提供商**，启用对应提供商并批准站点权限，然后重新加载 Panelize。小红书请先在普通浏览器标签页登录 `xiaohongshu.com`，这样已有的顶层非 `HttpOnly` Cookie 才能单向镜像到面板的隔离会话中。若面板仍显示未登录，在主站登录后刷新一次即可。

**需要更多帮助？**
→ 本分支相关问题请[提交 Issue](https://github.com/mazhenzhou1996/Panelize/issues)，通用问题可查看[上游 Issues](https://github.com/Manho/Panelize/issues)。

---

## 开发与测试

```bash
npm install
npx playwright install chromium   # e2e 和 live 测试使用的浏览器
```

| 命令 | 作用 |
| --- | --- |
| `npm test` | 单元测试与集成测试（Vitest + happy-dom） |
| `npm run test:e2e` | 扩展端到端测试：真实扩展对本地模拟站点，无头并行运行 |
| `npm run test:e2e:headed` | 同上，带可见窗口方便调试（或设置 `PANELIZE_E2E_HEADED=1`） |
| `npm run test:live:login` | 在普通浏览器窗口打开 live 测试配置，方便登录各提供商 |
| `npm run test:live` | 对真实提供商站点做冒烟检查（手动运行，不纳入 CI） |

### Live 冒烟测试

live 套件可以捕获本地模拟数据无法发现的提供商网站变化。它会为每个提供商打开真实的多面板页面，在统一输入栏中输入内容并点击 **Fill**，然后检查文字是否到达提供商的输入框，以及发送和新建对话选择器是否仍然匹配。未设置 `PANELIZE_LIVE_SEND` 时，它会清空输入框并重新加载面板，确认没有测试文字残留为草稿。如果某个提供商的输入框里已经有你写的草稿，该提供商会自动跳过，测试不会碰你的内容。

1. 运行 `npm run test:live:login` 并登录各个提供商。如果某个面板看起来仍未登录，请直接在多面板标签页的该面板内登录，因为面板 iframe 使用分区存储。完成后退出浏览器（macOS 用 Cmd+Q）；超过 12 个提供商时会继续打开下一批。登录状态保留在配置目录中，所以只需操作一次。
2. 运行 `npm run test:live`，最好每次发布前都运行。默认会打开可见窗口，因为部分网站会拦截无头浏览器。
3. 失败时会在 `test-results/live/` 下保存截图和对应提供商框架的 HTML。

| 环境变量 | 默认值 | 含义 |
| --- | --- | --- |
| `PANELIZE_LIVE_PROFILE` | `~/.panelize-live-profile` | 保存登录状态的配置目录 |
| `PANELIZE_LIVE_PROVIDERS` | 全部提供商 | 逗号分隔的 id，例如 `chatgpt,doubao` |
| `PANELIZE_LIVE_SEND` | 关闭 | 设为 `1` 会真正发送提示词，消耗提供商额度 |
| `PANELIZE_LIVE_HEADLESS` | 关闭 | 设为 `1` 使用无头模式；部分网站可能遇到 Cloudflare 验证 |

---

## 贡献

发现 Bug？有好想法？欢迎参与贡献：
- 🐛 通过 [GitHub Issues](https://github.com/mazhenzhou1996/Panelize/issues) 反馈问题
- 💡 提出功能建议
- 🌍 帮助翻译更多语言
- 🔧 提交 Pull Request

如果修复也适用于原版项目，欢迎同时提交给上游 [Manho/Panelize](https://github.com/Manho/Panelize)。

---

## 支持

Panelize 免费开源。如果这个分支帮你节省了时间，可以给[本仓库](https://github.com/mazhenzhou1996/Panelize)点个 ⭐ 让更多人看到，或者[请上游作者喝杯咖啡 ↗](https://www.creem.io/product/prod_251L781OFoY218MIE84jx1) 支持上游持续开发。

---

## 许可

MIT License — 详见 [LICENSE](LICENSE)。

---

<p align="center">
  <strong>开源透明，天然可信</strong><br>
  Available in 10 languages
</p>

<p align="center">
  <sub>献给每一位厌倦在 AI 助手之间来回切标签页的人。</sub>
</p>