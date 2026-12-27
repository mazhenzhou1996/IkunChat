# Panelize（個人向け拡張フォーク）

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
  <img src="assets/screenshots/promo-en.gif" alt="Panelize デモ：複数の AI に一度に質問して回答を並べて比較" width="800">
  <br>
  <a href="https://github.com/mazhenzhou1996/Panelize">GitHub リポジトリ</a> · <a href="https://github.com/Manho/Panelize">上流プロジェクト</a>
</p>

<p align="center">
  <strong>タブ切り替えをやめて、複数 AI の回答を 1 画面で比較。</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
</p>

> このリポジトリはオープンソースプロジェクト [Manho/Panelize](https://github.com/Manho/Panelize) の**個人用拡張フォーク**です。2.4.x をベースに独自の改善を加えています。Chrome ウェブストア / Edge アドオンの掲載版は上流のオリジナルであり、本フォークの変更は含まれません。下記の「手動インストール（本フォーク）」から読み込んでください。

---

## 本フォークでの追加・改善点

- **1×N レイアウト用ウィンドウ幅スライダー**：レイアウト選択画面に「ウィンドウ幅」スライダー（200～2000 px、10 px 刻み）と「リセット」ボタンを追加。狭い幅では各 AI パネルが固定幅を保ち、グリッドを横スクロールして表示できます。スライダーの数値をダブルクリックすると自動フィット幅に戻ります。
- **狭幅 1×N の横スクロール保護**：一部のパネルしか表示されていないとき、入力や送信後に最後のパネルへ自動で横スクロールしてしまう問題を修正。Shift による IME 切り替えやグリッドのクリックで誤ってスクロール許可が解除されなくなり、送信後も位置が安定します。
- **上部の AI タブを強化**：上部のプロバイダータブをクリックすると、対象パネルへ移動して左端をグリッド左端に揃えます（パネルをミュートしなくなりました）。タブをドラッグしてパネル順を並べ替え可能。最後のパネルにも末尾スクロール余白を追加しました。
- **オプションの組み込みプロバイダーを追加**：**小紅書（Xiaohongshu）** AI チャット（`xiaohongshu.com/ai_chat`）と **Muse**（`muse.ai`）を追加。設定で有効化し、サイト権限を許可すると使えます。
- **小紅書の Cookie 同期**：トップレベルの既存の非 `HttpOnly` Cookie を拡張機能の隔離パーティションへ一方向にコピーし、埋め込みパネルのログイン状態を維持します。Cookie の値はローカルでのみ使用され、設定への保存やアップロードは行いません。
- **ChatGPT のログインをスムーズに**：`auth.openai.com` のログインページをパネル内で埋め込み表示できるようにし、ログイン後そのままチャットへ戻れます。
- **プロバイダー名をわかりやすく**：`Doubao` / `Yuanbao` の表示名を「豆包」/「元宝」に変更しました。

---

## Panelize とは？

Panelize は Chrome / Microsoft Edge 向けの無料・オープンソースの Chromium 拡張機能です。1 つの質問を ChatGPT、Claude、Gemini、Grok、DeepSeek、豆包などの複数 AI に同時に送り、すべての回答を同じウィンドウに並べて表示します。組み込みパネルは各社の公式サイトを既存のログイン状態のまま読み込むため、API キーも追加のサブスクリプションも不要です。

組み込みリスト以外にも、ほぼ任意の AI チャットサイト（Perplexity、Mistral Le Chat、Poe、HuggingChat、Open WebUI など）や、ローカル／クラウドの OpenAI 互換 API（Ollama、LM Studio、vLLM、OpenRouter、DeepSeek API など）を追加できます。

**1 つのウィンドウ、1 つの質問、複数の AI 回答を並べて比較。**

## 上流 Panelize と Panelize Enhanced の違い

| 項目 | 上流 Panelize | 本フォーク（Enhanced） |
| --- | --- | --- |
| 1×N の幅 | 自動等分／列幅ドラッグ | **200–2000 px の幅スライダー + リセット**、狭幅は横スクロール、ダブルクリックで自動幅に復帰 |
| 狭幅の横スクロール | 入力・送信後に最後のパネルへ飛ぶことがある | **スクロール保護**：実際のユーザー操作のみ反映し、送信後も位置が安定 |
| 上部 AI タブ | クリックでミュート切替 | **クリックで該当パネルへ移動し左揃え**、**ドラッグで並べ替え** |
| 組み込みプロバイダー | 14 個 | **16 個**：任意で「小紅書」「Muse」を追加 |
| 共通機能 | 22 レイアウト最大 12 パネル、一括アップロード、カスタム AI／OpenAI 互換 API、画像共有、プロンプトライブラリ、一時チャット、MIT | 同左 |

> 紹介ページ：https://mazhenzhou1996.github.io/Panelize/ · AI 向け概要：[llms.txt](llms.txt)

---

## 主な機能

- **一度に質問して並べて比較**：統合入力バーから最大 12 パネルへ一斉送信し、パネルごとに送信完了を検証。テキストの **Send All** / **Fill** は全パネル成功後にのみ共有下書きを消去し、失敗したパネルだけを再試行できます。
- **ドキュメントと画像の一括アップロード**：PDF、DOCX、TXT、Markdown、CSV、JSON、YAML、XML、TSV、LOG、画像に対応。パネルごとの「失敗を再試行」、非対応サイトの自動スキップ、カスタム API パネル向けのテキスト自動インライン化を備えています。
- **22 種類のレイアウト、最大 12 パネル**：`1×1`～`1×12`、`2×1`～`2×6`、`3×1`～`3×3`、`4×2` に対応し、列幅をドラッグで調整可能。本フォークでは 1×N 用ウィンドウ幅スライダーを追加しています。
- **ウィンドウ内パネル操作**：ミュート／除外（セッション限定、チャットは閉じない）、最大化／ワンクリック復元（リロードなし）、パネルヘッダーのドラッグによる無損失並べ替え。
- **上部タブのジャンプと並べ替え（本フォーク）**：タブをクリックすると該当パネルへ移動して左揃え表示、ドラッグでパネル順を変更できます。
- **カスタム AI サイトと OpenAI 互換 API**：カスタム Web AI、セルフホスト型 Web UI、OpenAI 互換 API を追加可能。設定の `/models` でモデル一覧を取得でき、API キーは端末内の `IndexedDB` にのみ保存されます。
- **比較結果を画像として共有**：複数モデルの比較を画像に書き出し、クリップボードへコピーまたは PNG で保存。「現在の表示」と「回答全体の結合」に対応します。
- **プロンプトライブラリと一時チャット**：カテゴリ・タグ・`{topic}` などの変数付きプロンプトを保存し、JSON で入出力可能。対応プロバイダーでは一時／シークレットチャットをワンクリックで切り替えられます。
- **プライバシー優先**：Panelize のサーバー、追跡、アクセス解析、テレメトリーはありません。すべてのソースコードは MIT ライセンスで公開されています。

---

## 対応 AI プロバイダー

### 組み込みプロバイダー（16 個：AI チャット 15 個 + Google AI モード）

| 既定で有効（8） | オプション — 設定で有効化（8） |
| --- | --- |
| ChatGPT | Qwen（中国版） |
| Claude | Qwen（グローバル版） |
| Gemini | Zhipu（中国版） |
| Grok | Z.ai（グローバル版） |
| DeepSeek | 元宝（Yuanbao） |
| Kimi | Google AI Studio |
| 豆包（Doubao） | **小紅書**（本フォークで追加） |
| Google（AI モード） | **Muse**（本フォークで追加） |

オプションのプロバイダーは、有効化したときに必要なオリジンのみホスト権限を要求します（必要に応じて認証・API・Cookie 用の関連オリジンを含みます）。

### カスタム AI サイトと OpenAI 互換 API

**設定 → カスタム AI を追加**（または各パネルの `+` / `⇄` メニュー内の「カスタム AI を追加」）から追加できます：

- **AI サイト**：Perplexity、Mistral Le Chat、Poe、HuggingChat、Open WebUI、LibreChat、LobeChat、Dify など
- **OpenAI 互換 API**：Ollama（CORS 設定不要ですぐ動作）、LM Studio、vLLM、OpenRouter、DeepSeek API、OpenAI、任意の `/v1/chat/completions` サービス

---

## インストール

### 手動インストール（本フォーク推奨）

1. このリポジトリの **Code → Download ZIP** をクリックするか、`git clone https://github.com/mazhenzhou1996/Panelize.git` を実行して `main` ブランチをチェックアウト
2. `chrome://extensions/`（Edge は `edge://extensions/`）を開く
3. 右上の **デベロッパーモード** をオンにする
4. **パッケージ化されていない拡張機能を読み込む** をクリックし、展開したフォルダー（リポジトリ直下）を選択
5. `Cmd/Ctrl + Shift + E` を押して Panelize を開く

### 上流のストア版（本フォークの変更なし）

- [Chrome ウェブストア](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
- [Microsoft Edge アドオン](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)

> **ブラウザー対応**：Chrome と Microsoft Edge を正式サポート。Brave や Arc など他の Chromium 系ブラウザーでも展開済み拡張として読み込んで利用できます。Firefox 版は現在メンテナンスされていません。

---

## クイックスタート

1. **AI アカウントにログイン**：通常のタブで ChatGPT、Claude、Gemini、豆包などを開いてログイン
2. **`Cmd/Ctrl + Shift + E`** で Panelize ワークスペースを開く
3. **レイアウトを選択**：最大 12 パネルを選択。1×N レイアウトでは「ウィンドウ幅」スライダーで幅を調整できます
4. **入力して送信**：質問を入力し、必要ならファイルを添付して **Send All** をクリック。ミュートしていない全パネルへ同時に送信されます
5. **追加プロバイダーを有効化**：小紅書や Muse を使う場合は設定で有効化し、サイト権限を許可します

---

## キーボードショートカット

| 操作 | ショートカット |
| --- | --- |
| Panelize を開く | `Cmd/Ctrl + Shift + E` |
| プロンプトライブラリを開く | `Cmd/Ctrl + Shift + L` |

ショートカットは `chrome://extensions/shortcuts`（Edge は `edge://extensions/shortcuts`）で変更できます。

---

## FAQ・トラブルシューティング

**API キーは必要ですか？**
不要です。組み込みの AI チャットとカスタム AI サイトは、お使いのブラウザーのログインをそのまま利用します。クラウドの OpenAI 互換 API に接続する場合のみキーが必要で、ローカルの Ollama はキー不要です。

**小紅書 / Muse はどこで有効にしますか？**
**設定 → AI プロバイダー** で該当プロバイダーを有効にし、サイト権限を許可してからパネルを開き直してください。ログイン済みにならない場合は、先に通常のタブでそのサイトへログインしてからパネルを更新してください。

**1×N のウィンドウ幅はどう調整しますか？**
レイアウト選択画面の上部にある「ウィンドウ幅」スライダー（200～2000 px）をドラッグします。「リセット」をクリックするか、数値をダブルクリックすると既定の自動フィット幅に戻ります。狭い幅ではマウスホイール、トラックパッド、下部の横スクロールバーで他のパネルを表示できます。

**入力や送信後に最後のパネルへ画面が飛ばなくなったのはなぜですか？**
本フォークの横スクロール保護によるものです。実際のスクロールバー操作、ホイール、タッチ、キーボード操作でのみグリッドが移動し、パネル iframe 内の `focus()` / `scrollIntoView()` による自動スクロールはブロックされます。

**なぜ `cookies` とヘッダー権限を要求するのですか？**
`declarativeNetRequest` で iframe の読み込みを妨げるレスポンスヘッダーを除去します（Chrome 145 以降は Panelize 自身のページに限定）。`cookies` 権限は、Grok の WebSocket セッション Cookie と同意状態、ChatGLM、小紅書、カスタム HTTPS サイトへの一方向の埋め込み Cookie 同期にのみローカルで使用されます。Cookie の値は Panelize の設定に保存されず、Panelize のサーバーや無関係な第三者へ送信されることもありません。詳細は [PRIVACY.md](PRIVACY.md) をご覧ください。

**上流の Panelize との関係は？**
本リポジトリは個人がメンテナンスするコミュニティフォークであり、上流の作者やいかなる AI プロバイダーとも提携・推奨関係にありません。上流プロジェクトは [Manho/Panelize](https://github.com/Manho/Panelize) です。

**サポート**
→ 本フォークに関する問題は [このリポジトリの Issues](https://github.com/mazhenzhou1996/Panelize/issues) へ。上流共通の話題は [上流の Issues](https://github.com/Manho/Panelize/issues) も確認してください。

---

## 開発とテスト

```bash
npm install
npx playwright install chromium
```

| コマンド | 内容 |
| --- | --- |
| `npm test` | ユニット・統合テスト（Vitest + happy-dom） |
| `npm run test:e2e` | ローカル fixture サイトに対する拡張機能 E2E テスト（ヘッドレス並列） |
| `npm run test:e2e:headed` | ウィンドウを表示して E2E テストを実行（デバッグ用） |
| `npm run test:live:login` | 実サイト用プロファイルを開き、各プロバイダーへ手動ログイン |
| `npm run test:live` | 実プロバイダーサイトに対するスモークチェック（手動、CI 対象外） |

開発時は Chrome の「パッケージ化されていない拡張機能を読み込む」でリポジトリ直下を指定してください。

---

## コントリビュートとライセンス

本フォークへの Issue・Pull Request を歓迎します。汎用的な修正は上流への還元も歓迎です。

[Manho/Panelize](https://github.com/Manho/Panelize) をベースにしており、[MIT License](LICENSE) で公開されています。オリジナルのサポートリンクは上流リポジトリをご参照ください。

<p align="center">
  <strong>オープンソースで透明、テレメトリーなし</strong><br>
  10 言語で提供：English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Русский · Deutsch · Español · Français · Italiano
</p>