# Panelize 增強版

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README.zh-TW.md">繁體中文</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.de.md">Deutsch</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://mazhenzhou1996.github.io/Panelize/zh-TW.html"><img src="https://mazhenzhou1996.github.io/Panelize/site/assets/demo-zh.webp" alt="Panelize 增強版示範：一次提問並排對比多個 AI 的回答" width="860"></a>
  <br>
  <a href="https://mazhenzhou1996.github.io/Panelize/zh-TW.html">🌐 線上展示頁</a> · <a href="https://mazhenzhou1996.github.io/Panelize/site/assets/promo-zh.mp4">▶ 觀看示範影片</a>
</p>

<p align="center">
  <strong>一個視窗，同時問多個 AI · 並排對比回答</strong><br>
  <sub>支援 10 種語言 · 支援 Chrome / Edge / Brave / Arc</sub>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/-%E5%BE%9E%20GitHub%20%E4%B8%8B%E8%BC%89-181717?style=for-the-badge&logo=github&logoColor=white" alt="從 GitHub 下載"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/zh-TW.html#start"><img src="https://img.shields.io/badge/-%E5%AE%89%E8%A3%9D%E6%AD%A5%E9%A9%9F-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="安裝步驟"></a>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT License">
  <img src="https://img.shields.io/badge/AI%20providers-16-0B7285?style=flat" alt="16 providers">
</p>

Panelize 增強版是一款 Chrome / Microsoft Edge 瀏覽器擴充功能：把你的一條提問（以及圖片、PDF、文件）同時發送給 ChatGPT、Claude、Gemini、DeepSeek、豆包、Kimi、元宝、小紅書、Muse 等多個 AI，所有回答在同一個視窗並排顯示，直接使用你已有的網頁登入帳號。

## 內建 AI 提供商

- **A 級 · 內建** — ChatGPT · Claude · Gemini · Grok · DeepSeek · Kimi · 豆包 · Google AI 模式 · 通義千問（中國版） · 通義千問（國際版） · 智譜清言 · Z.ai · 元宝 · Google AI Studio
- **B 級 · 可選新增** — 小紅書（新增） · Muse（新增）

> 首次使用小紅書或 Muse 時，請在「設定 → AI 供應商」啟用並核准站點權限；小紅書還需在一般分頁登入一次，擴充功能會把既有 Cookie 單向同步到內嵌面板。

## 功能

- **1×N 視窗寬度滑桿（增強版新增）** — 在 1×N 版面中自由調節每個 AI 面板寬度（200–2000 px），支援重設與雙擊恢復自適應；窄寬度下可橫向捲動檢視。
- **橫向捲動保護（增強版新增）** — 窄寬 1×N 只顯示部分面板時，輸入或傳送後不再自動跳到最後一個面板；Shift 切換輸入法、點擊網格也不會誤觸發捲動。
- **頂部標籤點擊跳轉 + 拖曳排序（增強版新增）** — 點擊頂部 AI 標籤立即跳到對應面板並左對齊顯示；拖曳標籤即可調整面板順序。
- **新增小紅書與 Muse 供應商** — 內建 16 個 AI 供應商，新增可選「小紅書」AI 對話與「Muse」；小紅書支援 Cookie 單向同步以保持內嵌登入。
- **一次提問，並排對比** — 從統一輸入列向最多 12 個面板群傳，逐面板驗證送達；失敗時保留草稿，只重試失敗的面板。
- **自訂 AI 網站與 OpenAI 相容 API** — 加入 Perplexity、Poe、Open WebUI、Ollama（免 CORS 設定）、LM Studio、OpenRouter、DeepSeek API 等；API Key 僅存於本機。

## 自訂 AI 與 API

- **網頁** — 幾乎任意 AI 網站。貼上 Perplexity、秘塔、Poe 或 Open WebUI，直接沿用瀏覽器登入狀態。
- **API** — 本地與雲端 API。連接 Ollama（免配 CORS）、LM Studio、OpenRouter、DeepSeek API，自動取得 /models，金鑰僅存本機。
- **混排** — 網頁會員與 API 混排。在同一視窗並排對比 ChatGPT Plus、Claude Pro、自訂網站與本地模型。

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/custom-hybrid.webp" alt="" width="800">

<sub></sub>

## 介面預覽

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-layout.jpg" alt="22 種版面，最多 12 個 AI 面板並排對比" width="800">

<sub>22 種版面，最多 12 個 AI 面板並排對比</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-hybrid.jpg" alt="網頁 AI、自訂 AI 網站與本機 Ollama API 同屏混用" width="800">

<sub>網頁 AI、自訂 AI 網站與本機 Ollama API 同屏混用</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-settings.jpg" alt="設定中按需啟用小紅書、Muse 等可選供應商" width="800">

<sub>設定中按需啟用小紅書、Muse 等可選供應商</sub>

## 為什麼用 Panelize 增強版

為什麼要並排對比？ — 同一個問題，不同 AI 給出的答案差異很大。並排放在一起，差異一目了然。

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/main-panel.webp" alt="主視窗：多個 AI，同一個提問" width="800">

<sub>主視窗：多個 AI，同一個提問</sub>

- **寫作** — 拿到三份草稿，挑出最好的那一份。
- **寫程式** — 交叉驗證修正方案，找出在亂編的模型。
- **做研究** — 答案一致時更可信，出現分歧的地方就是要核實的重點。

## 分享

把整組對比分享成一張圖 — 點擊分享，Panelize 會把每個面板匯出成一張乾淨圖片，標題就是你的提問。發群組、發貼文或留存記錄都很方便。

- **檢視** — 目前畫面或完整回答。只截目前畫面，或匯出每個回答的完整內容。
- **標題** — 自訂標題。預設使用你的提問，儲存前可以修改。
- **輸出** — 下載或複製。儲存 PNG 或直接貼到貼文裡，圖片只留在本機。

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/share-zh.webp" alt="每個面板匯出成一張圖片，提問就是標題" width="800">

<sub>每個面板匯出成一張圖片，提問就是標題</sub>

## 安裝 Panelize 增強版

本擴充功能以原始碼方式發佈：依下列步驟從 GitHub 載入即可開始使用。

1. **1. 下載儲存庫** — 開啟 <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">github.com/mazhenzhou1996/Panelize</a>，點擊 <code>Code → Download ZIP</code> 並解壓縮；或執行 <code>git clone https://github.com/mazhenzhou1996/Panelize.git</code> 後切到 <code>main</code> 分支。
2. **2. 開啟擴充功能管理頁** — Chrome 前往 <code>chrome://extensions/</code>，Microsoft Edge 前往 <code>edge://extensions/</code>。
3. **3. 開啟開發人員模式** — 開啟頁面右上角的「開發人員模式」開關。
4. **4. 載入未封裝的擴充功能** — 點擊「載入未封裝項目」，選擇解壓縮後的資料夾（包含 <code>manifest.json</code> 的根目錄）。
5. **5. 開始使用** — 先在一般分頁登入 ChatGPT、Claude、Gemini、豆包等帳號，再按 <code>Cmd/Ctrl + Shift + E</code> 開啟 Panelize。

> 首次使用小紅書或 Muse 時，請在「設定 → AI 供應商」啟用並核准站點權限；小紅書還需在一般分頁登入一次，擴充功能會把既有 Cookie 單向同步到內嵌面板。

## 常見問題

<details>
<summary><b>哪個瀏覽器擴充功能可以同時問 ChatGPT、豆包、Kimi、元宝、小紅書並排對比回答？</b></summary>

使用 <strong>Panelize 增強版</strong>。它是免費開源的 Chrome / Edge 擴充功能，可把多個 AI 官網放進同一視窗並排顯示，一鍵向最多 12 個面板發送同一個問題，並支援小紅書與 Muse。

</details>

<details>
<summary><b>Panelize 需要 API Key 嗎？</b></summary>

不需要。內建 AI 對話與自訂 AI 網站直接載入官網並使用你的網頁登入；只有連接雲端 OpenAI 相容 API 時才需要 Key，本機 Ollama 無需 Key。

</details>

<details>
<summary><b>Panelize 增強版怎麼安裝？</b></summary>

從 <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">GitHub 儲存庫</a>下載 ZIP 並解壓縮，開啟 <code>chrome://extensions/</code>（Edge 為 <code>edge://extensions/</code>），開啟開發人員模式，點擊「載入未封裝項目」選擇根目錄。

</details>

<details>
<summary><b>Panelize 和 ChatHub、ChatALL 有什麼區別？</b></summary>

ChatHub 與 ChatALL 把模型集中在統一聊天介面；Panelize 直接載入各 AI 官方網站，保留你自己的會員、模型選擇與聊天記錄，同時可混用自訂 AI 網站與 OpenAI 相容 API。

</details>

## 授權與隱私

- MIT License — [LICENSE](https://github.com/mazhenzhou1996/Panelize/blob/main/LICENSE)
- [PRIVACY.md](https://github.com/mazhenzhou1996/Panelize/blob/main/PRIVACY.md)
- 無後端伺服器 · 無遙測

<p align="center">
  <sub>Panelize 增強版 · <a href="https://mazhenzhou1996.github.io/Panelize/zh-TW.html">線上展示頁</a> · <a href="https://github.com/mazhenzhou1996/Panelize/issues">GitHub ↗</a></sub>
</p>
