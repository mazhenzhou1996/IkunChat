# Panelize（本機增強分支）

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
  <img src="assets/screenshots/promo-zh.gif" alt="Panelize 示範：一次提問，並排比較多個 AI 的回答" width="800">
  <br>
  <a href="https://github.com/mazhenzhou1996/Panelize">GitHub 儲存庫</a> · <a href="https://github.com/Manho/Panelize">上游原版</a>
</p>

<p align="center">
  <strong>告別反覆切換分頁，一次提問並排比較多個 AI 回答。</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
</p>

> 本儲存庫是以開源專案 [Manho/Panelize](https://github.com/Manho/Panelize) 為基礎的**個人本機增強分支**，在 2.4.x 上加入了一系列自用改進。Chrome 線上應用程式商店 / Edge 附加元件中的版本是上游原版，不包含本分支改動；如需完整功能，請依下方「手動安裝（本分支）」載入。

---

## 本分支新增了什麼

- **1×N 版面寬度滑桿**：版面選擇器新增「視窗寬度」滑桿（200–2000 px，步進 10 px）與「重設」按鈕。寬度較窄時每個 AI 面板維持固定寬度，可橫向捲動檢視；雙擊滑桿數值可恢復自動適應寬度。
- **窄寬 1×N 橫向捲動保護**：修正只顯示部分面板時，輸入或傳送後自動橫向跳到最後一個面板的問題；Shift 切換輸入法、點擊網格也不再誤觸發捲動，傳送後位置穩定不回彈。
- **頂部 AI 標籤增強**：點擊頂部供應商標籤會跳至對應面板並將左緣對齊網格左側（不再靜音面板）；可拖曳標籤調整面板順序，最後一個面板也補上尾部捲動空間。
- **新增可選內建供應商**：新增「小紅書」AI 對話（`xiaohongshu.com/ai_chat`）與「Muse」（`muse.ai`），在設定中啟用並核准站點權限即可使用。
- **小紅書 Cookie 同步**：將頂層已登入的非 `HttpOnly` Cookie 單向複製到擴充功能內嵌分割區，維持面板登入狀態；Cookie 值僅在本機使用，不寫入設定、不上傳。
- **更順暢的 ChatGPT 登入**：允許 `auth.openai.com` 登入頁在面板內嵌載入，登入後直接回到對話。
- **中文名稱更直覺**：內建供應商 `Doubao` / `Yuanbao` 顯示為「豆包」/「元宝」。

---

## 為什麼選擇 Panelize？

Panelize 是免費開源的 Chromium 擴充功能（Chrome / Edge），可將一個提問同時送給 ChatGPT、Claude、Gemini、Grok、DeepSeek、豆包等多個 AI，並在同一視窗並排顯示所有回答。內建面板直接載入各官方網站並沿用你現有的登入狀態，不需要 API Key 或額外訂閱。

除了內建清單，也可以加入幾乎任何 AI 聊天網站（Perplexity、Mistral Le Chat、Poe、HuggingChat、Open WebUI 等），或連接本機／雲端 OpenAI 相容 API（Ollama、LM Studio、vLLM、OpenRouter、DeepSeek API 等）。

**一個視窗、一次提問，多個 AI 回答並排呈現。**

## 原版 Panelize vs Panelize 增強版

| 對比項 | 上游原版 Panelize | 本分支（增強版） |
| --- | --- | --- |
| 1×N 版面寬度 | 自動等分或拖曳欄寬 | **200–2000 px「視窗寬度」滑桿 + 重設**，窄寬可橫向捲動，雙擊恢復自動寬度 |
| 窄寬橫向捲動 | 輸入／傳送後可能跳到最後一個面板 | **橫向捲動保護**：只回應真實使用者捲動，傳送後位置穩定不回彈 |
| 頂部 AI 標籤 | 點擊切換靜音狀態 | **點擊跳至對應面板並左對齊**，支援**拖曳標籤排序** |
| 內建 AI 供應商 | 14 個 | **16 個**：新增可選「小紅書」「Muse」 |
| 共同功能 | 22 種版面最多 12 面板、統一上傳、自訂 AI／OpenAI 相容 API、圖片分享、提示詞庫、暫時對話、MIT | 同左 |

> 線上介紹頁：https://mazhenzhou1996.github.io/Panelize/ · AI 可讀簡介：[llms.txt](llms.txt)

---

## 功能一覽

- **一次提問、並排比較**：從統一輸入列向最多 12 個面板群傳，逐面板驗證是否送達；純文字 **Send All** / **Fill** 在所有面板成功後才清除共用草稿，失敗的面板可單獨重試。
- **統一文件與圖片上傳**：一次附加 PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG 與圖片；支援每面板「重試失敗」、自動略過不支援的網站，並將純文字檔自動內嵌給自訂 API 面板。
- **22 種版面、最多 12 個面板**：支援 `1×1`–`1×12`、`2×1`–`2×6`、`3×1`–`3×3`、`4×2`，可拖曳調整欄寬；本分支另提供 1×N 視窗寬度滑桿。
- **視窗內面板控制**：靜音／排除（僅目前工作階段，不關閉對話）、最大化／一鍵還原（不重新整理）、拖曳面板標題無損排序。
- **頂部標籤跳轉與排序（本分支）**：點擊標籤跳至對應面板並左對齊，拖曳標籤可重新排序。
- **自訂 AI 網站與 OpenAI 相容 API**：可新增自訂網頁 AI、自架 Web UI 與 OpenAI 相容 API；設定中可透過 `/models` 取得模型清單，API Key 僅存於本機 `IndexedDB`。
- **將比較結果分享為圖片**：匯出整潔的比較圖片，可複製到剪貼簿或下載 PNG，支援「目前檢視」或「完整回答」拼接。
- **提示詞庫與暫時對話**：儲存含分類、標籤、變數（如 `{topic}`）的提示詞並支援 JSON 匯入／匯出；可一鍵切換支援站點的暫時／無痕對話模式。
- **隱私優先**：沒有 Panelize 伺服器、追蹤、分析或遙測，所有原始碼依 MIT 授權公開。

---

## 支援的 AI 供應商

### 內建供應商（16 個：15 個 AI 對話 + Google AI 模式）

| 預設啟用（8 個） | 可選啟用（8 個，於設定中開啟並授權） |
| --- | --- |
| ChatGPT | 通義千問（中國版） |
| Claude | 通義千問（國際版） |
| Gemini | 智譜清言（中國版） |
| Grok | Z.ai（國際版） |
| DeepSeek | 元宝 |
| Kimi | Google AI Studio |
| 豆包 | **小紅書**（本分支新增） |
| Google（AI 模式） | **Muse**（本分支新增） |

可選供應商僅在啟用時要求對應站點的存取權限（必要時包含登入／API／Cookie 相關網域）。

### 自訂 AI 網站與 OpenAI 相容 API

在 **設定 → 新增自訂 AI**（或面板 `+` / `⇄` 選單中的「新增自訂 AI」）加入：

- **AI 網站**：Perplexity、Mistral Le Chat、Poe、HuggingChat、Open WebUI、LibreChat、LobeChat、Dify 等
- **OpenAI 相容 API**：Ollama（免 CORS 設定）、LM Studio、vLLM、OpenRouter、DeepSeek API、OpenAI 及任何 `/v1/chat/completions` 服務

---

## 安裝

### 手動安裝（本分支，推薦）

1. 在本儲存庫點擊 **Code → Download ZIP**，或執行 `git clone https://github.com/mazhenzhou1996/Panelize.git` 並切換至 `main` 分支
2. 開啟 `chrome://extensions/`（Edge 為 `edge://extensions/`）
3. 開啟右上角 **開發人員模式**
4. 點擊 **載入未封裝項目**，選擇解壓縮後的資料夾（儲存庫根目錄）
5. 按 `Cmd/Ctrl + Shift + E` 開啟 Panelize

### 上游商店版本（不含本分支改動）

- [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)

> **瀏覽器支援**：正式支援 Chrome 與 Microsoft Edge；Brave、Arc 等其他 Chromium 核心瀏覽器也可載入未封裝擴充功能使用。目前未維護 Firefox 版本。

---

## 快速開始

1. **先登入 AI 帳號**：在一般分頁開啟 ChatGPT、Claude、Gemini、豆包等並登入
2. **按 `Cmd/Ctrl + Shift + E`** 開啟 Panelize 工作區
3. **選擇版面**：挑選最多 12 個面板；1×N 版面可拖曳「視窗寬度」滑桿調整寬度
4. **輸入並傳送**：輸入問題、視需要加入附件，按 **Send All** 一次送給所有未靜音面板
5. **啟用新供應商**：需要小紅書或 Muse 時，在設定中啟用並核准站點權限

---

## 鍵盤快速鍵

| 操作 | 快速鍵 |
| --- | --- |
| 開啟 Panelize | `Cmd/Ctrl + Shift + E` |
| 開啟提示詞庫 | `Cmd/Ctrl + Shift + L` |

可於 `chrome://extensions/shortcuts`（Edge 為 `edge://extensions/shortcuts`）自訂快速鍵。

---

## 常見問題與疑難排解

**需要 API Key 嗎？**
不需要。內建 AI 對話與自訂 AI 網站使用你自己的瀏覽器登入；只有連接雲端 OpenAI 相容 API 時才需要 Key，本機 Ollama 不需要。

**小紅書 / Muse 要在哪裡啟用？**
開啟 **設定 → AI 供應商**，啟用該供應商並核准站點權限，再重新開啟面板。若仍顯示未登入，請先在一般分頁登入該網站再重新整理面板。

**1×N 視窗寬度怎麼調？**
開啟版面選擇器，拖曳頂部的「視窗寬度」滑桿（200–2000 px）；按「重設」或雙擊數值可恢復預設自動寬度。窄寬時可用滑鼠滾輪、觸控板或底部橫向捲軸檢視其他面板。

**為何輸入或傳送後不再跳到最後一個面板？**
這是本分支的橫向捲動保護：只有真實的捲軸拖曳、滾輪、觸控或鍵盤捲動會移動網格，面板 iframe 內 `focus()` / `scrollIntoView()` 造成的自動捲動會被攔截。

**為何擴充功能要求 `cookies` 與標頭權限？**
`declarativeNetRequest` 會移除阻擋 iframe 載入的回應標頭（Chrome 145+ 限於 Panelize 自身頁面）；`cookies` 僅在本機用於 Grok WebSocket 工作階段 Cookie 與同意狀態、ChatGLM，以及小紅書／自訂 HTTPS 站點的單向內嵌 Cookie 同步。Cookie 值不會寫入設定，也不會傳送到 Panelize 伺服器或無關第三方。完整說明見 [PRIVACY.md](PRIVACY.md)。

**與上游 Panelize 的關係？**
本儲存庫是社群個人維護的增強分支，與上游作者及任何 AI 供應商均無隸屬或背書關係；上游專案為 [Manho/Panelize](https://github.com/Manho/Panelize)。

**問題回報**
→ 本分支相關問題請至 [本儲存庫 Issues](https://github.com/mazhenzhou1996/Panelize/issues)；上游共通問題可參考 [上游 Issues](https://github.com/Manho/Panelize/issues)。

---

## 開發與測試

```bash
npm install
npx playwright install chromium
```

| 指令 | 說明 |
| --- | --- |
| `npm test` | 單元與整合測試（Vitest + happy-dom） |
| `npm run test:e2e` | 擴充功能端對端測試（本機 fixture 網站，無頭並行） |
| `npm run test:e2e:headed` | 顯示視窗的端對端測試，便於除錯 |
| `npm run test:live:login` | 開啟真實登入設定檔，手動登入各供應商 |
| `npm run test:live` | 對真實供應商網站的冒煙檢查（手動，不列入 CI） |

開發時以 Chrome 的「載入未封裝項目」指向儲存庫根目錄即可。

---

## 貢獻與授權

歡迎提交 Issue 與 Pull Request 改進本分支；也歡迎將通用修正回饋給上游專案。

本專案基於 [Manho/Panelize](https://github.com/Manho/Panelize)，依 [MIT License](LICENSE) 授權。原版支援連結請見上游儲存庫。

<p align="center">
  <strong>開源、透明、無遙測</strong><br>
  提供 10 種語言版本：English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Русский · Deutsch · Español · Français · Italiano
</p>