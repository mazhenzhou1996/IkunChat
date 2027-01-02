<p align="center" style="margin:18px auto;padding:20px 26px;border:5px solid #d32f2f;border-radius:12px;color:#d32f2f;font-size:2.2em;font-weight:800;line-height:1.5;">❗ 警告：本项目已不可行，请放弃。</p>

<p align="center" style="color:#f0b400;font-size:1.6em;font-weight:700;line-height:1.8;margin:0 auto 64px;">放弃原因：内嵌网页、同步登录态、伪装浏览器身份和自动群发容易触发平台风控，导致账号被禁言或封禁，且登录同步与页面报错问题无法稳定解决。</p>

<br>
<br>
<br>

# IkunChat

**一个窗口，同时问多个 AI · 并排对比回答**  
Windows 桌面版 + Chrome / Edge 浏览器扩展

IkunChat 把 ChatGPT、Gemini、Grok、DeepSeek、Kimi、豆包、千问、智谱、元宝、小红书、Perplexity、Claude、讯飞星火、阶跃AI Studio 等 AI 放在同一个窗口里，一次提问即可并排查看所有回答。

## 在线体验

[https://silencesilme69.github.io/IkunChat/](https://silencesilme69.github.io/IkunChat/)

## 页面展示

![IkunChat 多 AI 并排对比界面](screenshots/preview.png)

## 下载

| 版本 | 安装包 | 说明 |
| --- | --- | --- |
| Windows 桌面版 | [IkunChat-2.4.8-win32-x64.zip](https://github.com/silencesilme69/IkunChat/releases/download/v2.4.8-ikunchat/IkunChat-2.4.8-win32-x64.zip) | 免安装，解压后运行 `IkunChat.exe` |
| Chrome 扩展 | [IkunChat-2.4.9-chrome-extension.zip](https://github.com/silencesilme69/IkunChat/releases/download/v2.4.9-ikunchat/IkunChat-2.4.9-chrome-extension.zip) | 解压后在 `chrome://extensions/` 加载已解压的扩展程序 |
| 桌面版源码 | [IkunChat-2.4.8-desktop-source.zip](https://github.com/silencesilme69/IkunChat/releases/download/v2.4.8-ikunchat/IkunChat-2.4.8-desktop-source.zip) | 桌面版源码（位于仓库 `desktop/` 目录） |

全部版本见 [Releases](https://github.com/silencesilme69/IkunChat/releases)。

## 安装

### Windows 桌面版

1. 下载并解压 `IkunChat-2.4.8-win32-x64.zip`。
2. 双击 `IkunChat.exe` 运行，数据保存在 `%APPDATA%\IkunChat`。

### Chrome / Edge 扩展

1. 下载并解压 `IkunChat-2.4.9-chrome-extension.zip`（解压后根目录包含 `manifest.json`）。
2. 打开 `chrome://extensions/`（Edge 为 `edge://extensions/`），开启「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择解压目录。
4. 按 `Ctrl + Shift + E`（macOS 为 `Command + Shift + E`）打开 IkunChat。

## 功能

- **桌面版 + 浏览器扩展** — 桌面版基于 Electron，独立窗口运行，无需打开浏览器。
- **29 个内置 AI 提供商** — 保留 ChatGPT、Perplexity、Gemini、Grok、DeepSeek、Kimi、Google、豆包、千问、智谱、元宝、小红书、Muse、Claude、Dola、Felo、Genspark、Liner、Manus、Mistral、灵光、LongCat、MiMo、MiniMax、知乎直答、Duck.ai、商汤小熊猫、讯飞星火、阶跃AI Studio。
- **回答进度显示** — 顶部 IkunChat 标题后实时显示 `0% 待定` / `X% 进行中` / `100% 已完成`，空闲紫色、进行中黄色、完成绿色。
- **ChatGPT 导出修复** — 适配新版 ChatGPT 页面结构，一键导出可正确读取 ChatGPT 回答。
- **小红书新建会话修复** — 点击新建回答后，小红书面板同步开启新对话。
- **一键导出全部对话** — 点击顶部下载图标，将当前所有已打开 AI 面板的对话汇总导出为 Markdown 文件。
- **灵活布局与标签栏** — 支持 1×20 布局、百分比面板宽度、两行标签栏和可拖动标签。
- **简化设置页** — 保留外观、多面板对比、AI 提供商；默认布局下方新增每个 AI 面板的宽度滑块与重置按钮。
- **隐私优先** — 无后端服务器、无统计埋点，数据仅保存在本机。
- **自定义 AI 与 OpenAI 兼容 API** — 支持添加自定义 AI 网站，以及 Ollama、LM Studio、OpenRouter、DeepSeek API 等兼容接口。

## 项目结构

```
manifest.json          # Chrome 扩展清单
background/            # 扩展后台 Service Worker
content-scripts/       # 各 AI 网站的内容脚本
modules/               # 提供方注册表、设置、分享、面板管理等模块
multi-panel/           # 多面板主界面
options/               # 设置页
api-panel/             # 自定义 API 面板
_locales/              # 10 种语言文案
icons/                 # 应用与 AI 提供商图标
tests/                 # 单元测试与端到端测试
```

桌面版源码位于 `desktop/` 目录，包含 `main.js`（Electron 主进程）、`preload.js`（`chrome.*` 桥接层）、`chrome-login-sync.js` 与 `zh-dictionary.js`（中文界面词典）。

## 许可与隐私

- MIT License，见 [LICENSE](LICENSE)
- 隐私说明见 [PRIVACY.md](PRIVACY.md)
