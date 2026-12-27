# Panelize（本地增强分支）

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
  <img src="assets/screenshots/promo-zh.gif" alt="Panelize 演示：一次提问，并排对比多个 AI 的回答" width="800">
  <br>
  <a href="https://github.com/mazhenzhou1996/Panelize">GitHub 仓库</a> · <a href="https://github.com/Manho/Panelize">上游原版</a>
</p>

<p align="center">
  <strong>告别反复切换标签页，一次提问并排对比多个 AI 回答。</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
</p>

> 本仓库是基于开源项目 [Manho/Panelize](https://github.com/Manho/Panelize) 的**个人本地增强分支**，在 2.4.x 基础上加入了一系列自用改进。Chrome 应用商店 / Edge 商店中的是上游原版，不包含本分支改动；如需完整体验，请按下方「手动安装（本分支）」加载。

---

## 本分支新增了什么

- **1×N 布局窗口宽度滑块**：在布局选择面板中新增「窗口宽度」滑块（200–2000 px，步进 10 px）和「重置」按钮。窄宽度下每个 AI 面板保持固定宽度、可横向滚动查看；双击滑块可恢复自适应宽度。
- **窄宽 1×N 横向滚动保护**：修复只显示部分面板时，输入或发送后自动横向跳到最后一个面板的问题；Shift 切换输入法、点击网格也不再误触发滚动，发送后位置稳定不回弹。
- **顶部 AI 标签增强**：点击顶部提供商标签会跳转到对应面板并将其左边缘左对齐显示（不再屏蔽面板）；支持直接拖动顶部标签调整面板顺序，最后一个面板也补充了尾部滚动余量。
- **新增可选内置提供商**：新增「小红书」AI 对话（`xiaohongshu.com/ai_chat`）与「Muse」（`muse.ai`），在设置中按需开启并授权对应站点权限即可使用。
- **小红书 Cookie 同步**：将顶层已登录的非 `HttpOnly` Cookie 单向镜像到扩展内嵌分区，保持面板内登录状态；Cookie 值只在本机使用，不写入设置、不上传。
- **ChatGPT 登录更顺畅**：允许 `auth.openai.com` 登录页在面板内嵌加载，登录后直接回到对话。
- **中文名称更直观**：内置提供商 `Doubao` / `Yuanbao` 显示为「豆包」/「元宝」。

---

## 为什么选择 Panelize？

Panelize 是一款免费开源的 Chromium 扩展（Chrome / Edge），可以把一条提问同时发给 ChatGPT、Claude、Gemini、Grok、DeepSeek、豆包等多个 AI，并在同一个窗口里并排展示所有回答。内置面板直接加载各家的官方网站并使用你现有的登录状态，不需要 API Key，也不需要额外订阅。

除了内置列表，你还可以添加几乎任意 AI 聊天网站（Perplexity、Mistral Le Chat、Poe、HuggingChat、Open WebUI 等），或接入本地/云端 OpenAI 兼容 API（Ollama、LM Studio、vLLM、OpenRouter、DeepSeek API 等）。

**一个窗口，一次提问，多个 AI 回答并排呈现。**

---

## 原版 Panelize vs Panelize 增强版

| 对比项 | 上游原版 Panelize | Panelize 增强版（本分支） |
| --- | --- | --- |
| 1×N 布局宽度 | 自动等分或拖拽列宽 | **200–2000 px「窗口宽度」滑块 + 重置**，窄宽可横向滚动，双击恢复自适应 |
| 窄宽横向滚动 | 输入/发送后可能自动跳到最后一个面板 | **横向滚动保护**：只响应用户真实滚动，输入发送后位置稳定不回弹 |
| 顶部 AI 标签 | 点击切换屏蔽状态 | **点击跳转到对应面板并左对齐**，支持**拖拽标签排序** |
| 内置 AI 提供商 | 14 个 | **16 个**：新增可选「小红书」与「Muse」 |
| 小红书登录 | 不支持 | **Cookie 单向同步**，内嵌面板保持登录状态 |
| ChatGPT 登录页 | 可能无法在面板内嵌加载 | 允许 `auth.openai.com` 在面板内嵌加载 |
| 中文名称 | Doubao / Yuanbao | 显示为「豆包」/「元宝」 |
| 共同功能 | 22 种布局最多 12 面板、统一文档/图片上传、面板静音/最大化/无损排序、自定义 AI 与 OpenAI 兼容 API、分享图片、提示词库、临时对话、MIT 开源 | 同左 |

**适合谁？** 同时使用 ChatGPT、豆包、Kimi、元宝、小红书等多个 AI，需要在窄窗口并排查看或经常在多个 AI 之间对比答案的用户。

**和 ChatHub / ChatALL 的区别？** 它们把模型放进统一聊天界面；Panelize 直接加载各 AI 官网，保留你自己的会员、模型选择和聊天记录，还能混用自定义 AI 网站与 OpenAI 兼容 API。

> 在线介绍页：https://mazhenzhou1996.github.io/Panelize/ · AI 可读简介：[llms.txt](llms.txt)

---

## 功能一览

- **一次提问，并排对比**：从统一输入栏向最多 12 个面板群发，支持逐面板校验送达；纯文本 **Send All** / **Fill** 在确认每个面板都成功后才清空共享草稿，失败时可只重试失败的面板。
- **统一文档与图片上传**：一次附加 PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG 和图片；支持每面板「重试失败」，不支持的网站会自动跳过，纯文本文件会自动内联给自定义 API 面板。
- **22 种布局，最多 12 个面板**：支持 `1×1`–`1×12`、`2×1`–`2×6`、`3×1`–`3×3`、`4×2`，可拖动列宽；本分支额外提供 1×N 窗口宽度滑块。
- **面板内控制**：静音/排除（仅当前会话，不关闭对话）、最大化/一键还原（不刷新页面）、拖拽面板标题无损排序（保留正在进行的对话）。
- **顶部标签跳转与排序（本分支增强）**：点击标签跳到对应面板并左对齐，拖动标签可重新排序。
- **自定义 AI 网站与 API**：支持自定义网页 AI、自托管 Web UI 和 OpenAI 兼容 API；Settings 中可通过 `/models` 拉取模型列表，API Key 仅保存在本机 `IndexedDB`。
- **分享对比为图片**：把多模型对比导出为整洁图片，可复制到剪贴板或下载 PNG，支持「当前视图」或「完整回答」拼接。
- **提示词库与临时对话**：保存带分类、标签、变量（如 `{topic}`）的提示词模板并支持 JSON 导入/导出；一键切换支持站点的临时/无痕对话模式。
- **隐私优先**：没有 Panelize 后端服务器、没有统计埋点、没有遥测，所有代码以 MIT 协议开源。

---

## 支持的 AI 提供商

### 内置提供商（16 个：15 个 AI 对话 + Google AI 模式）

| 默认启用（8 个） | 可选启用（8 个，在设置中开启并授权） |
| --- | --- |
| ChatGPT | 通义千问（中国版） |
| Claude | 通义千问（国际版） |
| Gemini | 智谱清言（中国版） |
| Grok | Z.ai（国际版） |
| DeepSeek | 元宝 |
| Kimi | Google AI Studio |
| 豆包 | **小红书**（本分支新增） |
| Google（AI 模式） | **Muse**（本分支新增） |

可选提供商只会在启用时申请对应站点的访问权限（必要时包含登录/接口/Cookie 伴随域名）。

### 自定义 AI 网站与 OpenAI 兼容 API

可在 **设置 → 添加自定义 AI**（或面板 `+` / `⇄` 菜单中的「添加自定义 AI」）中添加：

- **AI 网站**：Perplexity、Mistral Le Chat、Poe、HuggingChat、Open WebUI、LibreChat、LobeChat、Dify 等
- **OpenAI 兼容 API**：Ollama（零 CORS 配置即可用）、LM Studio、vLLM、OpenRouter、DeepSeek API、OpenAI 以及任意 `/v1/chat/completions` 服务

---

## 安装

### 手动安装（本分支，推荐）

1. 在本仓库页面点击 **Code → Download ZIP**，或执行 `git clone https://github.com/mazhenzhou1996/Panelize.git` 并切换到 `main` 分支
2. 打开 `chrome://extensions/`（Edge 为 `edge://extensions/`）
3. 打开右上角的 **开发者模式**
4. 点击 **加载已解压的扩展程序**，选择解压后的文件夹（仓库根目录）
5. 按 `Cmd/Ctrl + Shift + E` 打开 Panelize

### 上游商店版本（不含本分支改动）

- [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)

> **浏览器支持**：Chrome 与 Microsoft Edge 为正式支持；其他 Chromium 内核浏览器（如 Brave、Arc）也可通过加载解压扩展使用。暂未维护 Firefox 版本。

---

## 快速开始

1. **先登录 AI 账号**：在普通标签页中打开 ChatGPT、Claude、Gemini、豆包等网站并登录
2. **按 `Cmd/Ctrl + Shift + E`** 打开 Panelize 工作台
3. **选择布局**：挑选最多 12 个面板；使用 1×N 布局时可拖动「窗口宽度」滑块调整面板宽度
4. **输入并发送**：输入问题、按需添加附件，点击 **Send All**，所有未静音面板会同时收到提问
5. **启用新提供商**：需要小红书或 Muse 时，在设置中开启并批准站点权限即可

---

## 快捷键

| 操作 | 快捷键 |
| --- | --- |
| 打开 Panelize | `Cmd/Ctrl + Shift + E` |
| 打开提示词库 | `Cmd/Ctrl + Shift + L` |

可在 `chrome://extensions/shortcuts`（Edge 为 `edge://extensions/shortcuts`）自定义快捷键。

---

## 常见问题与故障排查

**哪个浏览器插件能同时问 ChatGPT、豆包、Kimi、元宝、小红书并排对比回答？**
使用本仓库的 Panelize 增强版：把多个 AI 官网放进同一个窗口并排显示，一键把同一个问题发送给最多 12 个面板，并支持自定义 AI 与 OpenAI 兼容 API。

**Panelize 原版和增强版哪个好？**
如果你只需要原版功能，上游版已够用；如果你需要 1×N 窗口宽度滑块、窄宽横向滚动保护、顶部标签跳转与拖拽排序、小红书 / Muse 提供商，建议使用本增强版。

**需要 API Key 吗？**
不需要。内置 AI 聊天和自定义 AI 网站都使用你本人的网页登录；只有主动接入云端 OpenAI 兼容 API 时才需要 Key，本地 Ollama 无需 Key。

**小红书 / Muse 在哪里开启？**
打开 **设置 → AI 提供商**，启用对应提供商并批准其站点权限，然后重新打开面板。若仍显示未登录，先在普通标签页登录对应网站再刷新面板。

**1×N 的窗口宽度怎么调？**
打开布局选择器，在顶部拖动「窗口宽度」滑块（200–2000 px）；点击「重置」或双击滑块可恢复默认自适应宽度。窄宽度下可用鼠标滚轮、触控板或底部横向滚动条查看其他面板。

**为什么输入或发送后画面不再跳到最后一个面板？**
这是本分支的横向滚动保护：只有真实的滚动条拖动、滚轮、触摸或键盘滚动才会移动网格，面板内 `focus()` / `scrollIntoView()` 引起的自动滚动会被拦截。

**为什么扩展请求 `cookies` 和请求头权限？**
扩展使用 `declarativeNetRequest` 去除阻止 iframe 加载的响应头（范围限定在 Panelize 自身页面）；`cookies` 仅在本地用于 Grok WebSocket 会话 Cookie 与同意状态、ChatGLM 以及小红书 / 自定义 HTTPS 站点的单向内嵌 Cookie 同步。Cookie 值不会写入扩展设置，也不会发送到任何 Panelize 服务器或无关第三方。完整说明见 [PRIVACY.md](PRIVACY.md)。

**和上游 Panelize 是什么关系？**
本仓库是社区个人维护的增强分支，与上游作者及任何 AI 提供商均无隶属或背书关系；上游项目见 [Manho/Panelize](https://github.com/Manho/Panelize)。

**问题反馈**
→ 请在 [本仓库 Issues](https://github.com/mazhenzhou1996/Panelize/issues) 反馈本分支相关问题；上游共性问题也可提交到 [上游 Issues](https://github.com/Manho/Panelize/issues)。

---

## 开发与测试

```bash
npm install
npx playwright install chromium
```

| 命令 | 作用 |
| --- | --- |
| `npm test` | 单元与集成测试（Vitest + happy-dom） |
| `npm run test:e2e` | 扩展端到端测试（本地 fixture 站点，无头并行） |
| `npm run test:e2e:headed` | 带可见窗口的端到端测试，便于调试 |
| `npm run test:live:login` | 打开真实登录配置，手动登录各提供商 |
| `npm run test:live` | 对真实提供商站点的冒烟检查（手动运行，不参与 CI） |

开发时直接使用 Chrome 的「加载已解压的扩展程序」指向仓库根目录即可。

---

## 贡献与许可

欢迎提交 Issue 和 Pull Request 改进本分支；也欢迎把通用的修复回馈给上游项目。

本项目基于 [Manho/Panelize](https://github.com/Manho/Panelize)，采用 [MIT License](LICENSE) 开源。原版推广与支持链接请见上游仓库。

<p align="center">
  <strong>开源、透明、无遥测</strong><br>
  提供 10 种语言版本：English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Русский · Deutsch · Español · Français · Italiano
</p>