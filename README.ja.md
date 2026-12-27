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
  <img src="assets/screenshots/promo-en.gif" alt="Panelize デモ：ChatGPT、Claude、Gemini、DeepSeek に一度に質問して回答を並べて比較" width="800">
  <br>
  <a href="https://youtu.be/kCRXBVeXbrA">▶ HD 動画を見る</a> · <a href="https://panelize.dev">🌐 panelize.dev</a> · <a href="https://mazhenzhou1996.github.io/Panelize/ja.html">🌐 拡張フォークの紹介ページ</a>
</p>

<p align="center">
  <strong>タブを切り替えるのはもう終わり。AI の回答を並べて比較しよう。</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
  <img src="https://img.shields.io/badge/type-unpacked%20enhanced%20fork-0B7285" alt="Unpacked enhanced fork">
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/ソースを取得-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub でソースを取得"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/ja.html"><img src="https://img.shields.io/badge/紹介ページを開く-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="拡張フォークの紹介ページを開く"></a>
</p>

<p align="center">
  <sub>Panelize 2.4.x ベースの個人向け拡張フォーク · 16 個の組み込みプロバイダー · 無料＆MIT ライセンス · API キー不要</sub><br>
  <sub>Panelize で時間を節約できたら、GitHub の ⭐ で他の人にも見つけてもらいましょう。</sub>
</p>

> このリポジトリはオープンソースプロジェクト [Manho/Panelize](https://github.com/Manho/Panelize) の**個人向け拡張フォーク**で、2.4.x にローカル利用向けの改善を加えたものです。Chrome ウェブストアと Microsoft Edge アドオンで配信されているのは**上流のオリジナル版**であり、これらの変更は**含まれていません**。以下で紹介する機能をすべて使うには、このフォークを「パッケージ化されていない拡張機能を読み込む」方法でインストールしてください。

---

## Panelize とは？

Panelize は無料・オープンソースの Chrome / Microsoft Edge 拡張機能です。プロンプトを 1 回入力するだけで（画像やドキュメントを添付することも可能）、ChatGPT、Claude、Gemini、Grok、DeepSeek、Doubao、Kimi、Yuanbao、Xiaohongshu などの AI アシスタントに同時に送信し、すべての回答を 1 つのウィンドウに並べて表示します。組み込みパネルは各プロバイダーの公式サイトを既存のログイン状態のまま読み込むため、API キーや追加のサブスクリプションは不要です。

この拡張フォークは上流の機能をすべて維持し、**1×N ウィンドウ幅スライダー**、**狭いレイアウト向けの横スクロール保護**、**上部プロバイダータブのクリックジャンプとドラッグ並べ替え**、2 つの新しい任意の組み込みプロバイダー（**Xiaohongshu / 小红书** と **Muse**）、Xiaohongshu の一方向 Cookie 同期、スムーズな ChatGPT ログイン、Doubao / Yuanbao の表示名（豆包 / 元宝）を追加しています。

組み込みリスト以外のモデルが必要ですか？`Perplexity`、`Mistral Le Chat`、`Poe`、`HuggingChat`、`Open WebUI` などほぼ任意の AI チャットサイトや、ローカル／クラウドの OpenAI 互換 API（`Ollama` は CORS 設定なしで動作、`LM Studio`、`vLLM`、`OpenRouter`、`DeepSeek API`）を組み込みパネルと並べて追加できます。

**1 つのウィンドウ、1 つのプロンプトで、複数 AI の回答を並べて比較。**

---

## 主な機能

### 🎯 一度質問してすべて比較（送信検証付き）

統一入力バーから 1 回のプロンプトを最大 12 個の選択パネルへ同時送信できます。対象は 16 個の組み込みプロバイダー（15 個の AI チャット + Google AI モード）と任意のカスタム AI サイト／API から選択できます。テキストのみの **Send All** と **Fill** は共有ドラフトをクリアする前にパネルごとの送信成功を検証します。失敗したパネルがあってもドラフトは保持され、失敗したパネルだけを再試行できます。

### 📎 ドキュメントと画像の統合アップロード

共有入力バーで **PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG** と画像を一度に添付できます。添付ファイルは **Fill → Submit** の明示的な検証手順を経由し、パネルごとのワンクリック **Retry Failed** に対応。未対応のファイル形式のパネルは自動的にスキップされ、テキストファイルは Custom API パネル向けに自動でインライン化されます。詳しくは [PDF とドキュメントのアップロードガイド](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/) をご覧ください。

### 📐 22 種類のレイアウトとウィンドウ内パネル操作

最大 **12 パネル** に対応する **22 種類のレイアウト**（`1×1`–`1×12`、`2×1`–`2×6`、`3×1`–`3×3`、`4×2`）を用意し、列幅はドラッグで調整可能。さらにウィンドウ内で次の操作ができます：
- **ミュート / 除外（セッションのみ）：** 会話を閉じずに、そのセッションだけパネルを `Send All`、`Fill`、`Share` の対象から外します。
- **最大化と復元：** 任意のパネルをウィンドウ全体のオーバーレイに拡大して長い回答を快適に読み、ワンクリックでリロードなしに復元できます。
- **ロスレスなドラッグ＆ドロップ並べ替え：** パネルヘッダーをドラッグして並べ替え。Chromium ネイティブの `Element.prototype.moveBefore()` を使用するため、ライブ iframe や Custom API の会話をリロードせず保持し、設定にも自動同期されます。
- **タブ／ポップアップモードのライブ切替と Gemini マルチアカウント：** 開いているチャットをリロードせずにブラウザータブと独立ポップアップを切り替え、パネルごとに Gemini アカウント（`/u/0`–`/u/9`）を切り替えられます。
- **1×N ウィンドウ幅スライダー（本フォーク）：** レイアウト選択に **Window width** スライダー（200–2000 px、10 px 刻み）と **Reset** ボタンを追加。狭い幅ではパネル幅を固定して横スクロールでき、スライダー値をダブルクリックすると自動フィット幅に戻ります。
- **狭いレイアウト向け横スクロール保護（本フォーク）：** 実際のユーザー操作によるスクロールだけでグリッドが動きます。パネル iframe 内の `focus()` / `scrollIntoView()` で入力や送信後に最後のパネルへ飛ぶことがなくなり、Shift での IME 切替やグリッドのクリックでも保護が解除されません。
- **上部プロバイダータブのジャンプとドラッグ並べ替え（本フォーク）：** 上部タブをクリックするとそのパネルへ移動し、パネル左端をグリッドに揃えます。タブをドラッグして並べ替えでき、末尾に余分なスクロール余白を確保しているため最後のパネルも左揃えできます。

<p align="center">
  <img src="assets/screenshots/select-layout.png" alt="22 種類のレイアウトと最大 12 パネルに対応した Panelize のレイアウト選択画面" width="600">
</p>

### 🧩 カスタム AI サイトと OpenAI 互換 API

拡張機能の更新を待たずに新しいモデルやサービスを追加できます：
- **AI サイトとセルフホスト Web UI：** `Perplexity`、`Mistral Le Chat`、`Poe`、`HuggingChat`、`Open WebUI`、`LibreChat`、`LobeChat` などの URL を貼り付けて追加。サイト単位の実行時権限（HTTPS サイトでログイン維持に必要な場合は付随する Cookie 同期オリジンも要求）と汎用コンポーザーに対応します。
- **OpenAI 互換 API：** ローカルサーバー（`Ollama` は CORS 設定ゼロで利用可能、`LM Studio`、`vLLM`）やクラウドエンドポイント（`OpenRouter`、`DeepSeek API`、`OpenAI`）に接続。設定画面の `/models` によるモデル検出（**Load models** をクリックすると保存前にそのオリジンの権限を要求し、同一オリジンの `/models` エンドポイントへ API キー付きで問い合わせ）、ストリーミング Markdown／コード表示、画像とテキストファイルの添付、端末ローカルの `IndexedDB` のみへの API キー保存に対応します。
- 手順付きの例は [カスタム AI と API の設定ガイド](https://panelize.dev/guides/add-custom-ai-and-api/) をご覧ください。

<p align="center">
  <img src="assets/screenshots/custom-hybrid.png" alt="ChatGPT のウェブセッション、Perplexity のカスタムサイト、ローカル Ollama API を並べた Panelize のハイブリッド比較" width="800">
</p>

### 📸 比較結果を画像として共有

複数モデルの比較結果を、見やすく共有しやすい画像に変換し、クリップボードへコピーまたは PNG でダウンロードできます。編集可能なプロンプトヘッダー付きで、**現在の表示** をキャプチャするか、最新のプロンプトから下へ **回答全体** を結合できます。

<p align="center">
  <img src="assets/screenshots/share-en.webp" alt="ChatGPT、Claude、Gemini の回答を並べた Panelize 共有比較画像の例" width="760">
</p>

### 📚 プロンプトライブラリと一時チャット

- **プロンプトライブラリ：** カテゴリ、タグ、JSON インポート／エクスポート、`{topic}` のような変数を使って再利用可能なプロンプトを保存できます。
- **全プロバイダー対応の一時チャット：** 対応する組み込みプロバイダー（ChatGPT、Claude、Gemini、Grok、Yuanbao、Google AI Studio）とカスタム Web AI サイト（Perplexity など）で、ワンクリックでシークレット／一時モードを切り替えられます。

### 🔒 プライバシーと権限

- **Panelize サーバーなし、追跡なし、解析なし：** 拡張機能にバックエンド中継はなく、テレメトリも収集しません。すべてのソースコードは MIT ライセンスで公開されています。
- **選択したプロバイダーへ直接送信：** プロンプトと添付ファイルはブラウザーから選択した AI プロバイダーのサイトまたは API エンドポイントへ直接送信され、各社のプライバシーポリシーと利用規約に従います。
- **ブラウザー管理のストレージとローカル専用 API キー：** 対応する設定はブラウザー管理のストレージを使用し、Chrome 同期が有効な場合は Chrome Sync で同期されることがあります。プロンプトライブラリとカスタムプロバイダー設定はローカルのブラウザーストレージに保存されます。任意の Custom API キーは**端末ローカルの `IndexedDB` にのみ保存**され、Chrome Sync で同期されず、JSON エクスポートにも含まれず、設定したエンドポイント URL（および設定画面でモデルを読み込む際の同一オリジン `/models` 検出エンドポイント）への `Authorization: Bearer` ヘッダーにのみ使用されます。
- **オンデマンドのホスト権限と透過的な Cookie 処理：** 任意の組み込みプロバイダーとカスタムサイト／API は、有効化・追加・**Load models** クリック時にのみ実行時ホスト権限を要求します（保存前のモデル検出はその API オリジンにアクセスし、同一オリジンの `/models` エンドポイントへ問い合わせます）。ログインや API アクセスに必要な場合は、付随オリジンも要求します（Qwen Global の `auth.qwen.ai`、Google AI Studio の `alkalimakersuite-pa.clients6.google.com`、ChatGLM の `http://chatglm.cn/*`、共有ホスティングでないサブドメイン上の HTTPS カスタムサイト向けの `http://` 付随または親ドメインワイルドカード `https://*.<domain>/*` / `http://*.<domain>/*` の Cookie 同期権限など）。`declarativeNetRequest` はフレーム埋め込みを防ぐヘッダーを削除し（Chrome 145+ では Panelize 自身のページに限定）、Custom API リクエストで `chrome-extension://` の `Origin` ヘッダーを省略するため、Ollama などのローカルサーバーが手動の CORS 設定なしで動作します。`cookies` 権限はローカルに限り、次の 2 つの狭いケースでのみ使用されます：トップレベルのマルチパネルタブから既存の `grok.com` セッション Cookie を Grok 自身の `wss://grok.com/*` WebSocket 接続に付与し（セッションのみ）、Grok の Cookie 同意選択を保持すること。ChatGLM、ユーザーが追加した HTTPS カスタムサイト、本フォークの任意の Xiaohongshu プロバイダーについて、既存のトップレベル非 `HttpOnly` Cookie を拡張機能の隔離 CHIPS パーティションへ一方向にミラーして埋め込みパネルのログインを維持すること。Cookie の値が Panelize の設定に保存されたり、Panelize 運営サーバーや無関係な第三者へ送信されたりすることはありません。このフォークはソースからパッケージ化せずに読み込まれ、テレメトリやバックエンド呼び出しを行いません。詳細は [PRIVACY.md](PRIVACY.md) をご覧ください。

---

## 対応 AI プロバイダー

### 組み込みプロバイダー（16 個：AI チャット 15 個 + Google AI モード）

8 個のコアプロバイダーはすぐに使えます。8 個の任意の組み込みプロバイダー（`Qwen`、`Zhipu`、`Z.ai`、`Yuanbao`、`Google AI Studio`、Xiaohongshu、`Muse`）は**設定**で必要に応じて有効化でき、必要なオリジンのみオンデマンドでホスト権限を要求します。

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
    <td align="center"><strong>豆包（Doubao）</strong></td>
    <td align="center"><strong>Google（AI モード）</strong></td>
  </tr>
  <tr>
    <td align="center"><strong>Qwen（中国版）</strong><sup>*</sup></td>
    <td align="center"><strong>Qwen（グローバル版）</strong><sup>*</sup></td>
    <td align="center"><strong>Zhipu（中国版）</strong><sup>*</sup></td>
    <td align="center"><strong>Z.ai（グローバル版）</strong><sup>*</sup></td>
  </tr>
  <tr>
    <td align="center"><strong>元宝（Yuanbao）</strong><sup>*</sup></td>
    <td align="center"><strong>Google AI Studio</strong><sup>*</sup></td>
    <td align="center"><strong>Xiaohongshu（小红书）</strong><sup>*</sup></td>
    <td align="center"><strong>Muse</strong><sup>*</sup></td>
  </tr>
</table>

<p align="center"><sub><sup>*</sup> 任意の組み込みプロバイダー — 必要に応じて設定で有効化します（そのプロバイダーに必要なオリジンのみホスト権限を要求し、必要に応じて認証／API／Cookie の付随オリジンも含みます）。Xiaohongshu と Muse はこの拡張フォークで追加されました。</sub></p>

### 🔌 カスタム AI サイトと OpenAI 互換 API

**設定 → カスタム AI を追加** から追加できます（任意のパネルの `+` または `⇄` メニューにある **カスタム AI を追加 / その他のプロバイダー…** からも追加可能）：
- **AI サイト：** `Perplexity`、`Mistral Le Chat`、`Poe`、`HuggingChat` などの Web チャットアプリ
- **ローカル／セルフホスト Web UI：** `Open WebUI`、`LibreChat`、`LobeChat`、`Dify`、LAN／チームチャットポータル
- **OpenAI 互換 API：** `Ollama`（CORS 設定ゼロ）、`LM Studio`、`vLLM`、`OpenRouter`、`DeepSeek API`、`OpenAI`、および任意の `/v1/chat/completions` サービス — [設定ガイド ↗](https://panelize.dev/guides/add-custom-ai-and-api/)

<p align="center">
  <img src="assets/screenshots/settings.png" alt="設定と AI プロバイダー管理画面" width="700">
</p>

---

## インストール

### 手動インストール（本フォーク推奨）

1. [このリポジトリ](https://github.com/mazhenzhou1996/Panelize)からソースコードをダウンロードします（**Code → Download ZIP**、または `git clone https://github.com/mazhenzhou1996/Panelize.git`）
2. `chrome://extensions/`（または `edge://extensions/`）を開きます
3. 右上の**「デベロッパーモード」**をオンにします
4. **「パッケージ化されていない拡張機能を読み込む」** をクリックし、展開したフォルダー（リポジトリのルート）を選択します
5. `Cmd/Ctrl + Shift + E` を押して Panelize を開きます

### Chrome ウェブストア（上流 Panelize）

1. [Chrome ウェブストア](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)のページを開きます
2. **「Chrome に追加」** をクリックします
3. `Cmd/Ctrl + Shift + E` を押して Panelize を開きます

> Chrome ウェブストアのものは**上流のオリジナル版**であり、本フォークの拡張機能（ウィンドウ幅スライダー、横スクロール保護、Xiaohongshu / Muse プロバイダーなど）は含まれていません。本フォークを使う場合は上記の手動インストール手順をご利用ください。

### Microsoft Edge アドオン（上流 Panelize）

1. [Microsoft Edge アドオン](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)のページを開きます
2. **「入手」** をクリックします
3. `Cmd/Ctrl + Shift + E` を押して Panelize を開きます

> Edge アドオンのものも**上流のオリジナル版**です。この README で紹介している機能を使うには、このリポジトリをパッケージ化せずに読み込んでください。

> **ブラウザー対応：** Chrome と Microsoft Edge は上流のストア版で公式に対応しています。本フォークやその他の Chromium 系ブラウザー（Brave、Arc など）でもパッケージ化されていない拡張機能として読み込めます。Firefox 版は現在メンテナンスされていません。

<details>
<summary><strong>手動インストール（開発者向け）</strong></summary>

1. 本フォークをクローンします：`git clone https://github.com/mazhenzhou1996/Panelize.git`
2. `chrome://extensions/`（または `edge://extensions/`）を開き、**「デベロッパーモード」**をオンにします
3. **「パッケージ化されていない拡張機能を読み込む」** をクリックし、リポジトリのルートを選択します
4. `git pull` 後、拡張機能カードの**再読み込み**ボタンをクリックすると更新が反映されます

</details>

---

## クイックスタート

1. **AI アカウントにログイン** — 通常のブラウザータブで ChatGPT、Claude、Gemini、Doubao、Kimi、Xiaohongshu などを開き、いつも通りログインします
2. **`Cmd/Ctrl + Shift + E` を押す** — Panelize ワークスペースが開きます
3. **レイアウトを選ぶ（またはカスタム AI を追加）** — 最大 12 パネルを選択できます（1×N レイアウトでは **Window width** スライダーでパネル幅を調整）。または `+` → **カスタム AI を追加 / その他のプロバイダー…** から Perplexity、Ollama、OpenRouter などを追加します
4. **入力し、必要ならファイルを添付して送信** — プロンプトはアクティブ（ミュートされていない）なすべてのパネルへ同時に送信されます。Xiaohongshu や Muse などの任意のプロバイダーは設定で有効化し、プロンプトが表示されたらサイト権限を承認してください

---

## キーボードショートカット

| 操作 | ショートカット |
|--------|----------|
| Panelize を開く | `Cmd/Ctrl + Shift + E` |
| プロンプトライブラリを開く | `Cmd/Ctrl + Shift + L` |

ショートカットは `chrome://extensions/shortcuts`（または `edge://extensions/shortcuts`）で変更できます。

---

## FAQ

**ChatGPT、Claude、Gemini に同じ質問を一度に聞くには？**
→ このフォークをパッケージ化されていない拡張機能としてインストールし、`Cmd/Ctrl + Shift + E` で開き、プロバイダーとレイアウトを選択してプロンプトを入力し、**Send All** をクリックします。各回答がそれぞれのパネルに表示されます。

**Panelize は無料ですか？API キーは必要ですか？**
→ 無料で MIT ライセンスです。組み込み AI チャットやカスタム AI サイトに API キーは不要です。各パネルはプロバイダーの公式サイトを通常のアカウントで読み込みます（ChatGPT Plus や Claude Pro などの有料プランもそのまま使えます）。クラウドの OpenAI 互換 API エンドポイント（OpenRouter や DeepSeek API など）を任意で接続する場合にのみ API キーが必要で、Ollama などのローカルサーバーはキー不要です。

**PDF やドキュメントを複数の AI モデルに一度に送れますか？**
→ はい。統合入力バーで PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG、画像を添付できます。添付ファイルは **Fill → Submit** のプレビュー検証を行い、パネルごとの **Retry Failed** に対応。未対応のパネルは自動的にスキップされ、テキストファイルは Custom API パネル向けにインライン化されます。詳しくは [PDF とドキュメントのアップロードガイド](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/) をご覧ください。

**チャットを失わずにパネルをミュート、最大化、並べ替えできますか？**
→ はい。パネルの**ミュート**をクリックすると、会話を閉じずにそのセッションだけ `Send All`、`Fill`、`Share` から除外できます。**最大化**でリロードなしの全ウィンドウ表示になり、パネルヘッダー（および本フォークの上部プロバイダータブ）をドラッグすると Chromium ネイティブの `Element.prototype.moveBefore()` でロスレスに並べ替えられます。1×N レイアウトでは **Window width** スライダーでパネル幅を調整できます。

**Perplexity、ローカルの Ollama、その他の AI サイトを追加できますか？**
→ はい。**設定 → カスタム AI を追加**（または `+` / `⇄` パネルメニューの **カスタム AI を追加 / その他のプロバイダー…**）を開き、**AI サイト**、**ローカル／セルフホスト Web**、**OpenAI 互換 API** から選択します。詳しくは [カスタム AI と API の設定ガイド](https://panelize.dev/guides/add-custom-ai-and-api/) をご覧ください。

**Panelize が `cookies` とヘッダー権限を要求するのはなぜですか？**
→ Panelize は `declarativeNetRequest` を使ってフレーム埋め込みを防ぐヘッダーを削除し（Chrome 145+ では Panelize 自身のページに限定）、プロバイダーサイトをパネル内に読み込めるようにします。また Custom API リクエストで拡張機能の `Origin` ヘッダーを省略し、Ollama などのローカル API が動作するようにします。`cookies` API はローカルに限り、次の 2 つの狭いケースでのみ使用されます：トップレベルのマルチパネルタブから既存の `grok.com` セッション Cookie を Grok 自身の `wss://grok.com/*` WebSocket 接続に付与し（セッションのみ）、Grok の Cookie 同意選択を保持すること。ChatGLM、ユーザーが追加した HTTPS カスタムサイト、本フォークの任意の Xiaohongshu プロバイダーについて、既存のトップレベル非 `HttpOnly` Cookie を拡張機能の隔離 CHIPS パーティションへ一方向にミラーして埋め込みパネルのログインを維持すること。Cookie の値が Panelize の設定に保存されたり、Panelize 運営サーバーや無関係な第三者へ送信されたりすることはありません。完全な権限表は [PRIVACY.md](PRIVACY.md) をご覧ください。

**Panelize を使うと AI プロバイダーの利用規約に違反しますか？**
→ Panelize は独立したオープンソースプロジェクトであり、どの AI プロバイダーとも提携も承認もされていません。ユーザー自身のログインで各プロバイダーの公式サイトをブラウザーで開き、送信操作を行ったときだけプロンプトを送信します。利用規約はプロバイダーごとに異なり変更される可能性があるため、利用するサービスの規約をご確認ください。第三者がどのように解釈するかは保証できません。

**Panelize は ChatHub や ChatALL とどう違いますか？**
→ ChatHub と ChatALL は多くのモデルを 1 つの統合チャット UI の背後に置きます。Panelize は各プロバイダーの実際の Web サイトを表示するため、自分のプラン、モデル選択、チャット履歴をそのまま使えます。さらにカスタム AI サイトや OpenAI 互換 API パネルも並べて混在させられます。[Panelize vs ChatHub](https://panelize.dev/alternatives/chathub/) もご覧ください。

**この拡張フォークは上流の Panelize とどう違いますか？**
→ 上流の全機能を維持しつつ、1×N ウィンドウ幅スライダー（200–2000 px）、狭いレイアウト向け横スクロール保護、上部プロバイダータブのジャンプとドラッグ並べ替え、任意の Xiaohongshu / Muse プロバイダーと Xiaohongshu の一方向 Cookie 同期、パネル内でのスムーズな ChatGPT ログイン、Doubao / Yuanbao の表示名（豆包 / 元宝）を追加しています。Panelize 2.4.x ベースの個人コミュニティフォークです。本フォーク固有の変更に関する問題は[このリポジトリの Issues](https://github.com/mazhenzhou1996/Panelize/issues) へお願いします。

## トラブルシューティング

**AI プロバイダーでログインページが表示される？**
→ 先に通常のブラウザータブでそのプロバイダーにログインし、Panelize を更新してください。ChatGPT については、本フォークでは `auth.openai.com` のログインページもパネル内で直接読み込めるようになっています。

**ショートカットが動かない？**
→ `chrome://extensions/shortcuts`（または `edge://extensions/shortcuts`）で競合を確認してください。

**Qwen（グローバル版）がログイン後もログアウト表示になる？**
→ 設定で Qwen（グローバル版）を有効にし、`chat.qwen.ai` と `auth.qwen.ai` の両方へのアクセスを承認してからパネルを再読み込みしてください。Qwen 側ですでにセッションが無効になっている場合は、先に公式サイトで再度ログインしてください。

**Xiaohongshu や Muse が表示されない、またはログアウト表示になる？**
→ **設定 → AI プロバイダー** を開き、対象のプロバイダーを有効にしてサイト権限を承認し、Panelize を再読み込みします。Xiaohongshu は、既存のトップレベル非 `HttpOnly` Cookie をパネルの隔離セッションへ一方向にミラーできるよう、先に通常のブラウザータブで `xiaohongshu.com` にログインしてください。それでもログアウト表示になる場合は、本サイトでログインした後に一度パネルを更新してください。

**さらにサポートが必要ですか？**
→ 本フォークに関する問題は[Issue を作成](https://github.com/mazhenzhou1996/Panelize/issues)、一般的な話題は[上流の Issues](https://github.com/Manho/Panelize/issues) をご確認ください。

---

## 開発とテスト

```bash
npm install
npx playwright install chromium   # e2e および live スイートが使うブラウザー
```

| コマンド | 実行内容 |
| --- | --- |
| `npm test` | ユニットテストと統合テスト（Vitest + happy-dom） |
| `npm run test:e2e` | 拡張機能の e2e テスト：実際の拡張機能をローカルのフィクスチャサイトに対してヘッドレス並列実行 |
| `npm run test:e2e:headed` | 同上、デバッグ用にウィンドウを表示（または `PANELIZE_E2E_HEADED=1` を設定） |
| `npm run test:live:login` | 通常のブラウザーウィンドウで live テスト用プロファイルを開き、プロバイダーにログイン |
| `npm run test:live` | 実際のプロバイダーサイトに対するスモークチェック（手動実行、CI 対象外） |

### Live スモークテスト

live スイートは、フィクスチャでは検出できないプロバイダーサイトの変更を捕捉します。各プロバイダーについて実際のマルチパネルページを開き、統一入力欄に入力して **Fill** を押します。その後、テキストがプロバイダーのコンポーザーに届いたか、送信と新規チャットのセレクターがまだ一致しているかを確認します。`PANELIZE_LIVE_SEND` が未設定の場合は、コンポーザーをクリアしてパネルを再読み込みし、テストテキストが下書きとして残っていないことを確認します。すでにユーザーの下書きがあるプロバイダーはスキップされるため、テストがあなたのテキストに触れることはありません。

1. `npm run test:live:login` を実行し、各プロバイダーにログインします。パネルがログアウト表示のままなら、パネル iframe はパーティション化されたストレージを使うため、マルチパネルタブのそのパネル内でログインしてください。完了したらブラウザーを終了します（macOS では Cmd+Q）。12 個を超えるプロバイダーがある場合は次のバッチが開きます。ログインはプロファイルに保持されるため、一度だけの作業です。
2. `npm run test:live` を実行します。できればリリースごとに実行してください。一部のサイトはヘッドレスブラウザーをブロックするため、既定では可視ウィンドウで開きます。
3. 失敗時は `test-results/live/` にスクリーンショットとプロバイダーフレームの HTML が保存されます。

| 変数 | 既定値 | 意味 |
| --- | --- | --- |
| `PANELIZE_LIVE_PROFILE` | `~/.panelize-live-profile` | ログインを保持するプロファイルディレクトリ |
| `PANELIZE_LIVE_PROVIDERS` | すべてのプロバイダー | カンマ区切りの ID（例：`chatgpt,doubao`） |
| `PANELIZE_LIVE_SEND` | オフ | `1` で実際にプロンプトを送信（プロバイダーのクォータを消費） |
| `PANELIZE_LIVE_HEADLESS` | オフ | `1` でヘッドレス実行。一部サイトで Cloudflare チャレンジが発生する可能性あり |

---

## コントリビュート

バグを見つけましたか？アイデアはありますか？コントリビュートを歓迎します：
- 🐛 [GitHub Issues](https://github.com/mazhenzhou1996/Panelize/issues) でバグを報告
- 💡 機能を提案
- 🌍 他言語への翻訳に協力
- 🔧 Pull Request を送信

オリジナルプロジェクトにも適用できる修正は、上流の [Manho/Panelize](https://github.com/Manho/Panelize) にも送っていただけると助かります。

---

## サポート

Panelize は無料でオープンソースです。このフォークで時間を節約できたら、[このリポジトリ](https://github.com/mazhenzhou1996/Panelize) に ⭐ を付けて他の人にも見つけてもらうか、[上流の作者にコーヒーを一杯おごる ↗](https://www.creem.io/product/prod_251L781OFoY218MIE84jx1) ことで上流の継続的な開発を支援できます。

---

## ライセンス

MIT License — 詳細は [LICENSE](LICENSE) をご覧ください。

---

<p align="center">
  <strong>オープンソースで透明性抜群</strong><br>
  Available in 10 languages
</p>

<p align="center">
  <sub>AI アシスタント間のタブ切り替えに疲れたすべての人へ。</sub>
</p>