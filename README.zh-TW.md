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
  <img src="assets/screenshots/promo-zh.gif" alt="Panelize 展示：一次向 ChatGPT、Claude、Gemini、DeepSeek 提問並排比較回答" width="800">
  <br>
  <a href="https://youtu.be/kCRXBVeXbrA">▶ 觀看高畫質影片</a> · <a href="https://panelize.dev">🌐 panelize.dev</a> · <a href="https://mazhenzhou1996.github.io/Panelize/zh-TW.html">🌐 增強版展示頁</a>
</p>

<p align="center">
  <strong>不用再來回切換分頁，把多個 AI 的回答並排放在一起比較。</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
  <img src="https://img.shields.io/badge/type-unpacked%20enhanced%20fork-0B7285" alt="Unpacked enhanced fork">
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/取得原始碼-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="在 GitHub 取得原始碼"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/zh-TW.html"><img src="https://img.shields.io/badge/開啟展示頁-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="開啟增強版展示頁"></a>
</p>

<p align="center">
  <sub>以 Panelize 2.4.x 為基礎的個人增強分支 · 16 個內建供應商 · 免費開源（MIT）· 無需 API Key</sub><br>
  <sub>如果 Panelize 幫你省下了時間，歡迎在 GitHub 給個 ⭐ 讓更多人發現它。</sub>
</p>

> 本儲存庫是開源專案 [Manho/Panelize](https://github.com/Manho/Panelize) 的**個人增強分支（fork）**，以 2.4.x 為基礎加入本地使用導向的改進。Chrome 線上應用程式商店與 Microsoft Edge 擴充功能中的是**上游原版**，**不包含**這些改動。若要使用以下介紹的全部功能，請以「載入解壓縮的擴充功能」方式安裝本分支。

---

## 為什麼選擇 Panelize？

Panelize 是一個免費、開源的 Chrome / Microsoft Edge 擴充功能：只要輸入一次提示詞（可附加圖片或文件），就能同時傳送給 ChatGPT、Claude、Gemini、Grok、DeepSeek、豆包、Kimi、元寶、小紅書等 AI 助手，並在同一個視窗並排檢視所有回答。內建面板直接載入各家官方網站並沿用你既有的登入狀態，不需要 API Key，也不需要額外訂閱。

本增強分支完整保留上游功能，並新增 **1×N 視窗寬度滑桿**、**窄版面橫向捲動保護**、**頂部供應商分頁點擊跳轉與拖曳排序**、兩個可選內建供應商（**小紅書**、**Muse**）、小紅書單向 Cookie 同步、更順暢的 ChatGPT 登入體驗，以及「豆包 / 元寶」的顯示名稱。

需要內建清單以外的模型？你還可以加入幾乎任何 AI 聊天網站（`Perplexity`、`Mistral Le Chat`、`Poe`、`HuggingChat`、`Open WebUI`）或連線本地 / 雲端 OpenAI 相容 API（`Ollama` 零 CORS 設定、`LM Studio`、`vLLM`、`OpenRouter`、`DeepSeek API`），與內建面板並排使用。

**一個視窗，一次提問，多個 AI 的回答並排呈現。**

---

## 功能一覽

### 🎯 一次提問，對比全部（含傳送驗證）

在統一輸入列輸入一次提示詞，即可同時傳送到最多 12 個已選面板——可從 16 個內建供應商（15 個 AI 對話 + Google AI 模式）以及任意自訂 AI 網站 / API 中選擇。純文字 **Send All** 與 **Fill** 會先驗證每個面板是否傳送成功，再清除共用草稿；如果某個面板失敗，你的草稿會保留，並可只重試失敗的面板。

### 📎 統一文稿與圖片上傳

在共用輸入列一次附加 **PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG** 與圖片。附件採用明確的 **Fill → Submit** 驗證流程，支援逐面板一鍵 **Retry Failed**，不支援該檔案類型的站點會自動略過，純文字檔案會自動內嵌給 Custom API 面板。詳見 [PDF 與文件上傳指南](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/)。

### 📐 22 種版面與視窗內面板控制

提供 **22 種版面**，最多支援 **12 個面板**（`1×1`–`1×12`、`2×1`–`2×6`、`3×1`–`3×3`、`4×2`），欄寬可拖曳調整，並支援完整的視窗內工作區控制：
- **靜音 / 排除（僅目前工作階段）：** 暫時把某個面板排除在 `Send All`、`Fill` 與 `Share` 之外，不關閉它的對話。
- **最大化與還原：** 把任意單一面板放大到全視窗浮層，舒適閱讀長回答；一鍵還原，無需重新整理。
- **無損拖曳排序：** 拖曳面板標題即可排序，基於 Chromium 原生 `Element.prototype.moveBefore()`，保留即時 iframe 與 Custom API 對話且無需重新載入，並自動同步到設定。
- **分頁 / 彈出視窗模式即時切換與 Gemini 多帳號：** 在瀏覽器分頁與獨立彈出視窗之間切換而不重新載入目前對話，並可為每個面板切換 Gemini 帳號（`/u/0`–`/u/9`）。
- **1×N 視窗寬度滑桿（本分支）：** 版面選擇器新增 **Window width** 滑桿（200–2000 px，10 px 步進）與 **Reset** 按鈕。窄寬度下面板保持固定寬度並橫向捲動；雙擊滑桿數值可恢復自動調整寬度。
- **窄版面橫向捲動保護（本分支）：** 只有真實使用者捲動才會移動網格——面板 iframe 內部的 `focus()` / `scrollIntoView()` 不再導致輸入或傳送後跳到最後一個面板，使用 Shift 切換輸入法或點擊網格也不會讓保護失效。
- **頂部供應商分頁跳轉與拖曳排序（本分支）：** 點擊頂部供應商分頁會跳轉到對應面板，並把面板左邊緣與網格對齊；拖曳分頁可調整面板順序，結尾保留額外捲動空間，連最後一個面板也能靠左對齊。

<p align="center">
  <img src="assets/screenshots/select-layout.png" alt="Panelize 版面選擇器，支援 22 種版面、最多 12 個面板" width="600">
</p>

### 🧩 自訂 AI 網站與 OpenAI 相容 API

無需等待擴充功能更新即可加入新的模型與服務：
- **AI 網站與自行託管的 Web UI：** 貼上 `Perplexity`、`Mistral Le Chat`、`Poe`、`HuggingChat`、`Open WebUI`、`LibreChat`、`LobeChat` 等網址，支援按站點執行階段權限（HTTPS 站點需要保持登入時會要求搭配的 Cookie 同步來源）與通用輸入框支援。
- **OpenAI 相容 API：** 連線本地服務（`Ollama` 零 CORS 開箱即用、`LM Studio`、`vLLM`）或雲端端點（`OpenRouter`、`DeepSeek API`、`OpenAI`）。設定頁支援 `/models` 探索模型（點擊 **Load models** 會先要求該來源權限，再儲存並查詢同源的 `/models` 端點，已填寫的 API Key 會隨請求傳送），支援串流 Markdown / 程式碼渲染、圖片與純文字檔案附件；API Key 嚴格只儲存在裝置本地的 `IndexedDB` 中。
- 逐步範例請參閱 [自訂 AI 與 API 設定指南](https://panelize.dev/guides/add-custom-ai-and-api/)。

<p align="center">
  <img src="assets/screenshots/custom-hybrid.png" alt="Panelize 混合對比：ChatGPT 網頁工作階段、Perplexity 自訂網站與本地 Ollama API 並排顯示" width="800">
</p>

### 📸 將對比分享為圖片

把任意多模型對比結果匯出為乾淨、可分享的圖片，可複製到剪貼簿或下載 PNG，並附上可編輯的提示詞標題。支援擷取 **目前檢視**，或從最新一則提問向下拼接 **完整回答**。

<p align="center">
  <img src="assets/screenshots/share-zh.webp" alt="Panelize 分享對比圖範例：ChatGPT、Claude 與 Gemini 的回答並排呈現" width="760">
</p>

### 📚 提示詞庫與暫時對話

- **提示詞庫：** 儲存可重複使用的提示詞，支援分類、標籤、JSON 匯入匯出，以及 `{topic}` 之類的變數。
- **全站暫時對話：** 一鍵切換無痕 / 暫時模式，涵蓋支援的內建供應商（ChatGPT、Claude、Gemini、Grok、元寶、Google AI Studio）以及自訂 Web AI 站點（例如 Perplexity）。

### 🔒 隱私與權限

- **沒有 Panelize 伺服器、沒有追蹤、沒有統計：** 擴充功能沒有後端轉送，也不收集任何遙測資料。全部原始碼以 MIT 授權公開。
- **直接連線到你選擇的供應商：** 提示詞與附件從你的瀏覽器直接傳送到你所選擇的 AI 網站或 API 端點，適用各自的隱私權政策與服務條款。
- **瀏覽器代管儲存與本地 API Key：** 一般偏好設定使用瀏覽器代管儲存（開啟 Chrome 同步時可能隨 Chrome Sync 同步）。提示詞庫與自訂供應商設定保存在本地瀏覽器儲存中。可選的 Custom API Key **嚴格只儲存在本機裝置的 `IndexedDB`**——不會透過 Chrome Sync 同步，不會包含在 JSON 匯出中，只會以 `Authorization: Bearer` 請求標頭傳送到你設定的端點 URL（以及設定頁載入模型時的同源 `/models` 探索端點）。
- **按需要求主機權限與透明 Cookie 處理：** 可選內建供應商及自訂站點 / API 僅在你啟用、加入或點擊 **Load models** 時要求執行階段主機權限（儲存前探索模型會存取該 API 來源並查詢其同源 `/models` 端點）。登入或 API 存取需要時，可選供應商也會要求搭配來源（例如 Qwen Global 的 `auth.qwen.ai`、Google AI Studio 的 `alkalimakersuite-pa.clients6.google.com`、ChatGLM 的 `http://chatglm.cn/*`，以及非共用託管子網域上 HTTPS 自訂站點的 `http://` 搭配或父網域萬用字元 `https://*.<domain>/*` / `http://*.<domain>/*` Cookie 同步權限）。`declarativeNetRequest` 用於移除阻擋嵌入的回應標頭（Chrome 145+ 僅作用於 Panelize 自己的頁面），並在 Custom API 請求中省略 `chrome-extension://` 的 `Origin` 標頭，讓 Ollama 等本地服務無需手動設定 CORS。`cookies` 權限嚴格只在本地用於：把既有的 `grok.com` 工作階段 Cookie 附加到頂層多面板分頁中 Grok 自己的 `wss://grok.com/*` WebSocket 連線（僅目前工作階段）並保留你的 Grok Cookie 同意選擇；以及為 ChatGLM、使用者加入的 HTTPS 自訂站點和本分支可選的小紅書供應商，把既有的頂層非 `HttpOnly` Cookie 單向鏡像到擴充功能隔離的 CHIPS 分割區，讓嵌入面板保持登入。Cookie 值不會儲存到 Panelize 設定中，也絕不會傳送到 Panelize 營運的伺服器或無關第三方。本分支從原始碼以解壓縮方式載入，不進行任何遙測或後端呼叫。完整說明見 [PRIVACY.md](PRIVACY.md)。

---

## 支援的 AI 供應商

### 內建供應商（16 個：15 個 AI 對話 + Google AI 模式）

8 個核心供應商開箱即用；8 個可選內建供應商（`Qwen`、`Zhipu`、`Z.ai`、`元寶`、`Google AI Studio`、小紅書、`Muse`）可在**設定**中按需啟用，並依其所需來源要求主機權限。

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
    <td align="center"><strong>通義千問（中國版）</strong><sup>*</sup></td>
    <td align="center"><strong>Qwen（全球版）</strong><sup>*</sup></td>
    <td align="center"><strong>智譜（中國版）</strong><sup>*</sup></td>
    <td align="center"><strong>Z.ai（全球版）</strong><sup>*</sup></td>
  </tr>
  <tr>
    <td align="center"><strong>元寶</strong><sup>*</sup></td>
    <td align="center"><strong>Google AI Studio</strong><sup>*</sup></td>
    <td align="center"><strong>小紅書</strong><sup>*</sup></td>
    <td align="center"><strong>Muse</strong><sup>*</sup></td>
  </tr>
</table>

<p align="center"><sub><sup>*</sup> 可選內建供應商：需要時在設定中啟用（僅要求該供應商所需來源的主機權限，包括必要的登入 / API / Cookie 搭配來源）。小紅書與 Muse 由本增強分支新增。</sub></p>

### 🔌 自訂 AI 網站與 OpenAI 相容 API

在**設定 → 新增自訂 AI** 中新增（也可以點擊任意面板 `+` 或 `⇄` 選單中的**新增自訂 AI / 更多供應商…**）：
- **AI 網站：** `Perplexity`、`Mistral Le Chat`、`Poe`、`HuggingChat` 等網頁版聊天應用
- **本地 / 自行託管 Web UI：** `Open WebUI`、`LibreChat`、`LobeChat`、`Dify`、區域網路 / 團隊聊天入口
- **OpenAI 相容 API：** `Ollama`（零 CORS 設定）、`LM Studio`、`vLLM`、`OpenRouter`、`DeepSeek API`、`OpenAI`，以及任何 `/v1/chat/completions` 服務 — [設定指南 ↗](https://panelize.dev/guides/add-custom-ai-and-api/)

<p align="center">
  <img src="assets/screenshots/settings.png" alt="設定與 AI 供應商管理" width="700">
</p>

---

## 安裝

### 手動安裝（本分支，推薦）

1. 從[本儲存庫](https://github.com/mazhenzhou1996/Panelize)下載原始碼（**Code → Download ZIP**，或執行 `git clone https://github.com/mazhenzhou1996/Panelize.git`）
2. 開啟 `chrome://extensions/`（或 `edge://extensions/`）
3. 開啟右上角的**「開發人員模式」**
4. 點擊**「載入解壓縮的擴充功能」**，選擇解壓縮後的資料夾（儲存庫根目錄）
5. 按 `Cmd/Ctrl + Shift + E` 開啟 Panelize

### Chrome 線上應用程式商店（上游原版）

1. 開啟 [Chrome 線上應用程式商店](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)頁面
2. 點擊 **「Add to Chrome」**
3. 按 `Cmd/Ctrl + Shift + E` 開啟 Panelize

> Chrome 線上應用程式商店中的是**上游原版**，不包含本分支的增強功能（視窗寬度滑桿、橫向捲動保護、小紅書 / Muse 供應商等）。使用本分支請依上方手動安裝步驟操作。

### Microsoft Edge 擴充功能（上游原版）

1. 開啟 [Microsoft Edge 擴充功能](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)頁面
2. 點擊 **「取得」**
3. 按 `Cmd/Ctrl + Shift + E` 開啟 Panelize

> Edge 擴充功能同樣是**上游原版**。如需本 README 介紹的功能，請載入本儲存庫的解壓縮版本。

> **瀏覽器支援：** Chrome 與 Microsoft Edge 透過上游商店正式支援；本分支以及其他 Chromium 核心瀏覽器（如 Brave、Arc）可透過「載入解壓縮的擴充功能」使用。目前不維護 Firefox 版本。

<details>
<summary><strong>手動安裝（開發者）</strong></summary>

1. 複製本分支：`git clone https://github.com/mazhenzhou1996/Panelize.git`
2. 開啟 `chrome://extensions/`（或 `edge://extensions/`），開啟**「開發人員模式」**
3. 點擊**「載入解壓縮的擴充功能」**，選擇儲存庫根目錄
4. 執行 `git pull` 後，在擴充功能卡片上點擊**重新載入**按鈕即可套用更新

</details>

---

## 快速開始

1. **登入你的 AI 帳號** — 在一般瀏覽器分頁中開啟 ChatGPT、Claude、Gemini、豆包、Kimi、小紅書等網站並正常登入
2. **按 `Cmd/Ctrl + Shift + E`** — 開啟 Panelize 工作區
3. **選擇版面（或新增自訂 AI）** — 最多選擇 12 個面板（在 1×N 版面中可拖曳 **Window width** 滑桿調整面板寬度），或點擊 `+` → **新增自訂 AI / 更多供應商…** 加入 Perplexity、Ollama、OpenRouter 等
4. **輸入內容，需要時附加檔案並傳送** — 提示詞會同時傳送到所有啟用（未靜音）的面板。需要小紅書或 Muse 等可選供應商時，在設定中啟用並依提示核准站點權限

---

## 鍵盤快速鍵

| 動作 | 快速鍵 |
|--------|----------|
| 開啟 Panelize | `Cmd/Ctrl + Shift + E` |
| 開啟提示詞庫 | `Cmd/Ctrl + Shift + L` |

可在 `chrome://extensions/shortcuts`（或 `edge://extensions/shortcuts`）自訂快速鍵。

---

## 常見問題

**如何一次向 ChatGPT、Claude 與 Gemini 提問同一個問題？**
→ 依上方手動安裝步驟安裝本分支，用 `Cmd/Ctrl + Shift + E` 開啟，選擇供應商與版面，輸入提示詞後點擊 **Send All**，每個回答都會顯示在各自的面板中。

**Panelize 免費嗎？需要 API Key 嗎？**
→ 免費且採用 MIT 授權。內建 AI 對話與自訂 AI 網站不需要 API Key：每個面板載入供應商的官方網站並使用你的正常帳號（ChatGPT Plus、Claude Pro 等付費方案照常可用）。只有當你選擇連線雲端 OpenAI 相容 API（如 OpenRouter 或 DeepSeek API）時才需要 API Key；Ollama 等本地服務完全不需要 Key。

**可以一次把 PDF 與文件傳給多個 AI 模型嗎？**
→ 可以。在統一輸入列附加 PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG 或圖片。附件遵循明確的 **Fill → Submit** 預覽驗證，支援逐面板 **Retry Failed**，不支援的面板會自動略過，純文字檔案會自動內嵌給 Custom API 面板。詳見 [PDF 與文件上傳指南](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/)。

**可以不遺失對話地靜音、最大化或重排面板嗎？**
→ 可以。點擊面板上的**靜音**可將其暫時排除在 `Send All`、`Fill` 與 `Share` 之外，不關閉對話；點擊**最大化**取得無需重新整理的全視窗檢視；拖曳面板標題（以及本分支中的頂部供應商分頁）可藉由 Chromium 原生 `Element.prototype.moveBefore()` 無損排序。在 1×N 版面中可拖曳 **Window width** 滑桿調整面板寬度。

**可以新增 Perplexity、本地 Ollama 或其他 AI 網站嗎？**
→ 可以。開啟**設定 → 新增自訂 AI**（或點擊 `+` / `⇄` 面板選單中的**新增自訂 AI / 更多供應商…**），選擇 **AI 網站**、**本地 / 自行託管 Web** 或 **OpenAI 相容 API**。詳見 [自訂 AI 與 API 設定指南](https://panelize.dev/guides/add-custom-ai-and-api/)。

**為什麼 Panelize 要求 `cookies` 與標頭權限？**
→ Panelize 使用 `declarativeNetRequest` 移除阻擋嵌入的回應標頭（Chrome 145+ 僅作用於 Panelize 自己的頁面），讓供應商網站能在面板中載入；並在 Custom API 請求中省略擴充功能的 `Origin` 標頭，讓 Ollama 等本地 API 正常工作。`cookies` API 嚴格只在本地用於兩種特定情境：一是把既有的 `grok.com` 工作階段 Cookie 附加到頂層多面板分頁中 Grok 自己的 `wss://grok.com/*` WebSocket 連線（僅目前工作階段）並保留 Grok Cookie 同意選擇；二是為 ChatGLM、使用者新增的 HTTPS 自訂站點以及本分支可選的小紅書供應商，把既有的頂層非 `HttpOnly` Cookie 單向鏡像到擴充功能隔離的 CHIPS 分割區，讓嵌入面板保持登入。Cookie 值不會儲存到 Panelize 設定中，也絕不會傳送到 Panelize 營運的伺服器或無關第三方。完整權限表見 [PRIVACY.md](PRIVACY.md)。

**使用 Panelize 會違反 AI 供應商的服務條款嗎？**
→ Panelize 是獨立的開源專案，與任何 AI 供應商均無關聯，也未獲其認可。它只是使用你自己的登入在瀏覽器中開啟各供應商的官方網站，並且只在你主動傳送時提交提示詞。由於各供應商的服務條款不同且可能變動，請自行查閱你所用服務的條款——我們無法保證第三方如何解釋這些條款。

**Panelize 和 ChatHub、ChatALL 有什麼不同？**
→ ChatHub 與 ChatALL 把多種模型放在一個統一聊天介面後面。Panelize 展示的是每個供應商的真實網站，讓你保留自己的方案、模型選擇器與聊天記錄，同時還能將自訂 AI 網站與 OpenAI 相容 API 面板並排混合使用。另請參閱 [Panelize vs ChatHub](https://panelize.dev/alternatives/chathub/)。

**這個增強分支和上游 Panelize 有什麼不同？**
→ 它保留上游全部功能，並新增 1×N 視窗寬度滑桿（200–2000 px）、窄版面橫向捲動保護、頂部供應商分頁跳轉與拖曳排序、可選的小紅書與 Muse 供應商及小紅書單向 Cookie 同步、面板內更順暢的 ChatGPT 登入，以及「豆包 / 元寶」顯示名稱。它是基於 Panelize 2.4.x 的個人社群分支；僅與本分支改動有關的問題請回報到[本儲存庫 Issues](https://github.com/mazhenzhou1996/Panelize/issues)。

## 疑難排解

**AI 供應商顯示登入頁面？**
→ 先在一般瀏覽器分頁登入該供應商，然後重新整理 Panelize。對於 ChatGPT，本分支還允許 `auth.openai.com` 登入頁面直接在面板內載入。

**快速鍵沒有作用？**
→ 前往 `chrome://extensions/shortcuts`（或 `edge://extensions/shortcuts`）檢查是否有快速鍵衝突。

**Qwen（全球版）登入後看起來仍未登入？**
→ 在設定中啟用 Qwen（全球版），並核准同時存取 `chat.qwen.ai` 與 `auth.qwen.ai`，然後重新載入面板。如果 Qwen 已使工作階段失效，請先到其官網重新登入。

**小紅書或 Muse 沒有顯示或顯示未登入？**
→ 開啟**設定 → AI 供應商**，啟用對應供應商並核准站點權限，然後重新載入 Panelize。小紅書請先在一般瀏覽器分頁登入 `xiaohongshu.com`，如此既有的頂層非 `HttpOnly` Cookie 才能單向鏡像到面板的隔離工作階段中。若面板仍顯示未登入，在主站登入後重新整理一次即可。

**需要更多協助？**
→ 本分支相關問題請[提交 Issue](https://github.com/mazhenzhou1996/Panelize/issues)，通用問題可查看[上游 Issues](https://github.com/Manho/Panelize/issues)。

---

## 開發與測試

```bash
npm install
npx playwright install chromium   # e2e 與 live 測試使用的瀏覽器
```

| 指令 | 作用 |
| --- | --- |
| `npm test` | 單元測試與整合測試（Vitest + happy-dom） |
| `npm run test:e2e` | 擴充功能端對端測試：真實擴充功能對本地模擬站點，無頭並行執行 |
| `npm run test:e2e:headed` | 同上，帶可見視窗方便除錯（或設定 `PANELIZE_E2E_HEADED=1`） |
| `npm run test:live:login` | 在一般瀏覽器視窗開啟 live 測試設定檔，方便登入各供應商 |
| `npm run test:live` | 對真實供應商站點進行冒煙檢查（手動執行，不納入 CI） |

### Live 冒煙測試

live 套件可以捕捉本地模擬資料無法發現的供應商網站變化。它會為每個供應商開啟真實的多面板頁面，在統一輸入列輸入內容並點擊 **Fill**，然後檢查文字是否到達供應商的輸入框，以及傳送與新對話選擇器是否仍然符合。未設定 `PANELIZE_LIVE_SEND` 時，它會清空輸入框並重新載入面板，確認沒有測試文字殘留為草稿。如果某個供應商的輸入框裡已經有你的草稿，該供應商會自動略過，測試不會碰你的內容。

1. 執行 `npm run test:live:login` 並登入各個供應商。若某個面板看起來仍未登入，請直接在多面板分頁的該面板內登入，因為面板 iframe 使用分割儲存。完成後退出瀏覽器（macOS 按 Cmd+Q）；超過 12 個供應商時會繼續開啟下一批。登入狀態保留在設定檔中，因此只需操作一次。
2. 執行 `npm run test:live`，最好每次發布前都執行。預設會開啟可見視窗，因為部分網站會阻擋無頭瀏覽器。
3. 失敗時會在 `test-results/live/` 下儲存截圖與對應供應商框架的 HTML。

| 環境變數 | 預設值 | 含義 |
| --- | --- | --- |
| `PANELIZE_LIVE_PROFILE` | `~/.panelize-live-profile` | 保存登入狀態的設定檔目錄 |
| `PANELIZE_LIVE_PROVIDERS` | 全部供應商 | 逗號分隔的 id，例如 `chatgpt,doubao` |
| `PANELIZE_LIVE_SEND` | 關閉 | 設為 `1` 會真正傳送提示詞，消耗供應商額度 |
| `PANELIZE_LIVE_HEADLESS` | 關閉 | 設為 `1` 使用無頭模式；部分網站可能遇到 Cloudflare 驗證 |

---

## 貢獻

發現 Bug？有好想法？歡迎參與貢獻：
- 🐛 透過 [GitHub Issues](https://github.com/mazhenzhou1996/Panelize/issues) 回報問題
- 💡 提出功能建議
- 🌍 協助翻譯更多語言
- 🔧 提交 Pull Request

如果修正也適用於原版專案，歡迎同時提交給上游 [Manho/Panelize](https://github.com/Manho/Panelize)。

---

## 支持

Panelize 免費開源。如果這個分支幫你節省了時間，可以給[本儲存庫](https://github.com/mazhenzhou1996/Panelize)點個 ⭐ 讓更多人看到，或者[請上游作者喝杯咖啡 ↗](https://www.creem.io/product/prod_251L781OFoY218MIE84jx1) 支持上游持續開發。

---

## 授權

MIT License — 詳見 [LICENSE](LICENSE)。

---

<p align="center">
  <strong>開源透明，天然可信</strong><br>
  Available in 10 languages
</p>

<p align="center">
  <sub>獻給每一位厭倦在 AI 助手之間來回切換分頁的人。</sub>
</p>