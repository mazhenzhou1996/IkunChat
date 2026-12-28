# Panelize 拡張版

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README.zh-TW.md">繁體中文</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.de.md">Deutsch</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://mazhenzhou1996.github.io/Panelize/ja.html"><img src="https://mazhenzhou1996.github.io/Panelize/site/assets/demo-en.webp" alt="Panelize 拡張版デモ：複数の AI に同時質問して回答を並べて比較" width="860"></a>
  <br>
  <a href="https://mazhenzhou1996.github.io/Panelize/ja.html">🌐 オンライン紹介ページ</a> · <a href="https://mazhenzhou1996.github.io/Panelize/site/assets/promo-en.mp4">▶ デモ動画を見る</a>
</p>

<p align="center">
  <strong>1 つのウィンドウで、複数の AI に同時質問 · 回答を並べて比較</strong><br>
  <sub>10 言語対応 · Chrome / Edge / Brave / Arc 対応</sub>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/-GitHub%20%E3%81%8B%E3%82%89%E3%83%80%E3%82%A6%E3%83%B3%E3%83%AD%E3%83%BC%E3%83%89-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub からダウンロード"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/ja.html#start"><img src="https://img.shields.io/badge/-%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB%E6%89%8B%E9%A0%86-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="インストール手順"></a>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT License">
  <img src="https://img.shields.io/badge/AI%20providers-16-0B7285?style=flat" alt="16 providers">
</p>

Panelize 拡張版は Chrome / Microsoft Edge 向けの拡張機能です。入力した質問（画像・PDF・ドキュメントも可）を ChatGPT、Claude、Gemini、DeepSeek、豆包、Kimi、元宝、小紅書、Muse などへ同時送信し、すべての回答を同じウィンドウに並べて表示します。各 AI の公式サイトを既存のログイン状態のまま利用できます。

## 内蔵 AI プロバイダー

- **A 枠 · 内蔵** — ChatGPT · Claude · Gemini · Grok · DeepSeek · Kimi · 豆包 · Google AI モード · Qwen（中国版） · Qwen（グローバル版） · Zhipu · Z.ai · 元宝 · Google AI Studio
- **B 枠 · 任意・新規** — 小紅書（新規） · Muse（新規）

> 小紅書や Muse を初めて使うときは「設定 → AI プロバイダー」で有効にし、サイト権限を許可してください。小紅書は通常のタブで一度ログインすると、既存の Cookie が埋め込みパネルへ一方向に同期されます。

## 機能

- **1×N ウィンドウ幅スライダー（拡張版の新機能）** — 1×N レイアウトで各 AI パネルの幅を 200–2000 px で調整可能。リセットやダブルクリックで自動幅に戻せます。狭い幅では横スクロールして表示できます。
- **横スクロール保護（拡張版の新機能）** — 一部のパネルだけが見える狭い 1×N で、入力や送信後に最後のパネルへ自動で飛ばなくなりました。Shift 切り替えやグリッドのクリックでも誤作動しません。
- **上部タブのジャンプとドラッグ並べ替え（新機能）** — 上部の AI タブをクリックすると該当パネルへ移動して左揃えで表示。タブをドラッグしてパネル順を変更できます。
- **小紅書と Muse を追加** — 組み込みプロバイダーが 16 個に。任意で「小紅書」AI チャットと「Muse」を追加でき、小紅書は Cookie の一方向同期でログイン状態を維持します。
- **一度に質問して並べて比較** — 統合入力バーから最大 12 パネルへ一斉送信し、パネルごとに送信完了を検証。失敗したパネルだけ再試行でき、下書きも保持されます。
- **カスタム AI と OpenAI 互換 API** — Perplexity、Poe、Open WebUI、Ollama（CORS 設定不要）、LM Studio、OpenRouter、DeepSeek API などを追加可能。API キーは端末内にのみ保存されます。

## カスタム AI と API

- **Web サイト** — ほぼ任意の AI サイト。Perplexity、Mistral、Poe、Open WebUI を貼り付けるだけで、通常のログインを再利用できます。
- **API** — ローカル＆クラウド API。CORS 設定不要の Ollama、LM Studio、OpenRouter、DeepSeek API に対応。/models を自動取得し、キーは端末内のみに保存。
- **ハイブリッド** — 公式会員と API を混在。ChatGPT Plus、Claude Pro、カスタムサイト、ローカルモデルを同じウィンドウで並べて比較。

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/custom-hybrid.webp" alt="" width="800">

<sub></sub>

## 画面プレビュー

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-layout.jpg" alt="22 レイアウト、最大 12 個の AI パネルを並べて比較" width="800">

<sub>22 レイアウト、最大 12 個の AI パネルを並べて比較</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-hybrid.jpg" alt="Web AI、カスタムサイト、ローカル Ollama API を混在" width="800">

<sub>Web AI、カスタムサイト、ローカル Ollama API を混在</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-settings.jpg" alt="設定で小紅書や Muse などを必要に応じて有効化" width="800">

<sub>設定で小紅書や Muse などを必要に応じて有効化</sub>

## Panelize 拡張版を使う理由

なぜ並べて比較するのか？ — 同じ質問でも AI によって答えは驚くほど異なります。並べて見ることで違いがはっきりします。

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/main-panel.webp" alt="メインウィンドウ：複数の AI に同じ質問" width="800">

<sub>メインウィンドウ：複数の AI に同じ質問</sub>

- **文章作成** — 3 つの下書きからベストを選ぶ。
- **コーディング** — 修正案を照合し、嘘をつくモデルを見抜く。
- **リサーチ** — 一致する答えは信頼度アップ、違う点を検証する。

## 共有

比較結果を 1 枚の画像で共有 — 共有をクリックすると、各パネルを 1 枚のきれいな画像に書き出します。見出しは質問文です。SNS やグループチャット、記録用にどうぞ。

- **表示** — 現在の表示または回答全体。画面に見えている範囲か、各回答の最後までを選んで書き出せます。
- **見出し** — 見出しは編集可能。既定では質問文がタイトルになり、保存前に変更できます。
- **出力** — ダウンロードまたはコピー。PNG 保存や投稿への貼り付けが可能。画像は端末外に出ません。

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/share-en.webp" alt="各パネルを 1 枚の画像に書き出し、質問を見出しに" width="800">

<sub>各パネルを 1 枚の画像に書き出し、質問を見出しに</sub>

## Panelize 拡張版のインストール

この拡張機能はソースコードとして配布されています。以下の手順で GitHub から読み込んでください。

1. **1. リポジトリをダウンロード** — <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">github.com/mazhenzhou1996/Panelize</a> を開き <code>Code → Download ZIP</code> で解凍するか、<code>git clone https://github.com/mazhenzhou1996/Panelize.git</code> 後に <code>main</code> ブランチへ切り替えます。
2. **2. 拡張機能ページを開く** — Chrome は <code>chrome://extensions/</code>、Edge は <code>edge://extensions/</code> を開きます。
3. **3. デベロッパーモードをオン** — 画面右上の「デベロッパーモード」をオンにします。
4. **4. パッケージ化されていない拡張機能を読み込む** — 「パッケージ化されていない拡張機能を読み込む」をクリックし、解凍したフォルダー（<code>manifest.json</code> があるルート）を選択します。
5. **5. 使い始める** — 通常のタブで ChatGPT、Claude、Gemini、豆包 などにログインし、<code>Cmd/Ctrl + Shift + E</code> で Panelize を開いてレイアウトを選び、質問を入力します。

> 小紅書や Muse を初めて使うときは「設定 → AI プロバイダー」で有効にし、サイト権限を許可してください。小紅書は通常のタブで一度ログインすると、既存の Cookie が埋め込みパネルへ一方向に同期されます。

## よくある質問

<details>
<summary><b>ChatGPT、豆包、Kimi、元宝、小紅書に同時に質問して回答を並べて比較できるブラウザー拡張は？</b></summary>

<strong>Panelize 拡張版</strong>がおすすめです。無料オープンソースの Chrome / Edge 拡張で、複数の AI 公式サイトを同じウィンドウに並べ、1 つの質問を最大 12 パネルへ送信できます。小紅書と Muse にも対応しています。

</details>

<details>
<summary><b>API キーは必要ですか？</b></summary>

不要です。組み込み AI とカスタム AI サイトはブラウザーのログインをそのまま利用します。クラウドの OpenAI 互換 API を接続する場合のみキーが必要で、ローカル Ollama はキー不要です。

</details>

<details>
<summary><b>インストール方法は？</b></summary>

<a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">GitHub リポジトリ</a>から ZIP をダウンロードして解凍し、<code>chrome://extensions/</code>（Edge は <code>edge://extensions/</code>）でデベロッパーモードをオンにし、「パッケージ化されていない拡張機能を読み込む」でルートフォルダーを選択します。

</details>

<details>
<summary><b>ChatHub や ChatALL との違いは？</b></summary>

ChatHub や ChatALL はモデルを 1 つのチャット画面にまとめます。Panelize は各 AI の公式サイトを直接読み込むため、自分の有料プランやモデル選択、履歴をそのまま使え、カスタム AI や OpenAI 互換 API も併用できます。

</details>

## ライセンスとプライバシー

- MIT License — [LICENSE](https://github.com/mazhenzhou1996/Panelize/blob/main/LICENSE)
- [PRIVACY.md](https://github.com/mazhenzhou1996/Panelize/blob/main/PRIVACY.md)
- バックエンドサーバーなし · テレメトリーなし

<p align="center">
  <sub>Panelize 拡張版 · <a href="https://mazhenzhou1996.github.io/Panelize/ja.html">オンライン紹介ページ</a> · <a href="https://github.com/mazhenzhou1996/Panelize/issues">GitHub ↗</a></sub>
</p>
