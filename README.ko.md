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
  <img src="assets/screenshots/promo-en.gif" alt="Panelize 데모: ChatGPT, Claude, Gemini, DeepSeek에 한 번에 질문하고 답변을 나란히 비교" width="800">
  <br>
  <a href="https://youtu.be/kCRXBVeXbrA">▶ HD 영상 보기</a> · <a href="https://panelize.dev">🌐 panelize.dev</a> · <a href="https://mazhenzhou1996.github.io/Panelize/ko.html">🌐 강화 포크 소개 페이지</a>
</p>

<p align="center">
  <strong>탭을 전환하는 일은 이제 그만. AI 응답을 나란히 비교하세요.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
  <img src="https://img.shields.io/badge/type-unpacked%20enhanced%20fork-0B7285" alt="Unpacked enhanced fork">
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/소스%20받기-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub에서 소스 받기"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/ko.html"><img src="https://img.shields.io/badge/소개%20페이지%20열기-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="강화 포크 소개 페이지 열기"></a>
</p>

<p align="center">
  <sub>Panelize 2.4.x 기반 개인용 강화 포크 · 내장 제공자 16개 · 무료 및 MIT 라이선스 · API 키 불필요</sub><br>
  <sub>Panelize가 시간을 절약해 준다면 GitHub에서 ⭐를 눌러 더 많은 사람이 찾을 수 있게 해 주세요.</sub>
</p>

> 이 저장소는 오픈 소스 프로젝트 [Manho/Panelize](https://github.com/Manho/Panelize)의 **개인용 강화 포크**로, 2.4.x 기반에 로컬 사용 개선 사항을 추가했습니다. Chrome 웹 스토어와 Microsoft Edge 추가 기능에 배포되는 것은 **업스트림 원본**이며 이 변경 사항은 **포함되지 않습니다**. 아래에서 소개하는 모든 기능을 사용하려면 이 포크를 "압축 해제된 확장 프로그램을 로드" 방식으로 설치하세요.

---

## Panelize란?

Panelize는 무료 오픈 소스 Chrome / Microsoft Edge 확장 프로그램입니다. 프롬프트 한 번만 입력하면(이미지나 문서 첨부 가능) ChatGPT, Claude, Gemini, Grok, DeepSeek, Doubao, Kimi, Yuanbao, Xiaohongshu 등 여러 AI 어시스턴트에 동시에 전송하고 모든 답변을 한 창에서 나란히 보여 줍니다. 내장 패널은 각 제공자의 공식 웹사이트를 기존 로그인 상태 그대로 불러오므로 API 키나 추가 구독이 필요 없습니다.

이 강화 포크는 업스트림 기능을 모두 유지하면서 **1×N 창 너비 슬라이더**, **좁은 레이아웃용 가로 스크롤 보호**, **상단 제공자 탭 클릭 이동 및 드래그 정렬**, 두 개의 새로운 선택형 내장 제공자(**Xiaohongshu / 小红书**, **Muse**), Xiaohongshu 단방향 쿠키 동기화, 더 매끄러운 ChatGPT 로그인, Doubao / Yuanbao 표시 이름(豆包 / 元宝)을 추가합니다.

내장 목록 외의 모델이 필요하신가요? `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI` 같은 거의 모든 AI 채팅 사이트나 로컬/클라우드 OpenAI 호환 API(`Ollama`는 CORS 설정 없이 바로 작동, `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`)를 내장 패널과 함께 추가할 수 있습니다.

**한 개의 창, 한 번의 프롬프트로 여러 AI 응답을 나란히 비교.**

---

## 주요 기능

### 🎯 한 번 질문하고 한꺼번에 비교(전송 검증 포함)

통합 입력창에서 프롬프트 한 번을 최대 12개의 선택한 패널에 동시에 보낼 수 있습니다. 16개의 내장 제공자(AI 채팅 15개 + Google AI 모드)와 사용자 지정 AI 웹사이트/API 중에서 선택합니다. 텍스트 전용 **Send All**과 **Fill**은 공용 초안을 지우기 전에 패널별 전송 성공 여부를 검증합니다. 패널 하나가 실패해도 초안이 유지되며 실패한 패널만 다시 시도할 수 있습니다.

### 📎 문서 및 이미지 통합 업로드

공용 입력창에서 **PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG**와 이미지를 한 번에 첨부하세요. 첨부 파일은 명시적인 **Fill → Submit** 검증 단계를 거치며 패널별 원클릭 **Retry Failed**를 지원합니다. 해당 파일 형식을 지원하지 않는 패널은 자동으로 건너뛰고, 일반 텍스트 파일은 Custom API 패널용으로 자동 인라인 처리됩니다. 자세한 내용은 [PDF 및 문서 업로드 가이드](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/)를 참고하세요.

### 📐 22가지 레이아웃과 창 내 패널 제어

최대 **12개 패널**을 지원하는 **22가지 레이아웃**(`1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2`)을 제공하며 열 너비를 드래그로 조정할 수 있습니다. 또한 창 안에서 다음 작업이 가능합니다:
- **음소거 / 제외(세션 한정):** 대화를 닫지 않고 현재 세션에서만 패널을 `Send All`, `Fill`, `Share` 대상에서 제외합니다.
- **최대화 및 복원:** 아무 패널이나 전체 창 오버레이로 확장해 긴 답변을 편하게 읽고, 원클릭으로 새로고침 없이 복원합니다.
- **무손실 드래그 앤 드롭 정렬:** 패널 헤더를 드래그해 정렬합니다. Chromium 네이티브 `Element.prototype.moveBefore()`를 사용해 라이브 iframe과 Custom API 대화를 새로고침 없이 유지하며 설정과 자동 동기화됩니다.
- **탭 / 팝업 모드 실시간 전환 및 Gemini 멀티 계정:** 활성 대화를 새로고침하지 않고 브라우저 탭과 독립 팝업 창을 전환하고, 패널별로 Gemini 계정(`/u/0`–`/u/9`)을 바꿀 수 있습니다.
- **1×N 창 너비 슬라이더(이 포크):** 레이아웃 선택기에 **Window width** 슬라이더(200–2000 px, 10 px 단위)와 **Reset** 버튼을 추가했습니다. 좁은 너비에서는 패널 너비를 고정하고 가로로 스크롤하며, 슬라이더 값을 더블클릭하면 자동 맞춤 너비로 복원됩니다.
- **좁은 레이아웃 가로 스크롤 보호(이 포크):** 실제 사용자가 스크롤할 때만 그리드가 움직입니다. 패널 iframe 내부의 `focus()` / `scrollIntoView()` 때문에 입력하거나 전송한 뒤 마지막 패널로 튀는 현상이 사라지고, Shift 기반 입력기 전환이나 그리드 클릭으로도 보호가 풀리지 않습니다.
- **상단 제공자 탭 이동 및 드래그 정렬(이 포크):** 상단 제공자 탭을 클릭하면 해당 패널로 이동해 패널 왼쪽 가장자리를 그리드에 맞춥니다. 탭을 드래그해 패널 순서를 바꿀 수 있으며, 끝에 추가 스크롤 여유를 두어 마지막 패널도 왼쪽 정렬됩니다.

<p align="center">
  <img src="assets/screenshots/select-layout.png" alt="최대 12개 패널과 22가지 레이아웃을 보여 주는 Panelize 레이아웃 선택기" width="600">
</p>

### 🧩 사용자 지정 AI 웹사이트 및 OpenAI 호환 API

확장 프로그램 업데이트를 기다리지 않고 새로운 모델과 서비스를 추가하세요:
- **AI 웹사이트 및 자체 호스팅 Web UI:** `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI`, `LibreChat`, `LobeChat` 등의 URL을 붙여넣어 추가합니다. 사이트별 런타임 권한(로그인 유지가 필요한 HTTPS 사이트의 경우 동반 쿠키 동기화 출처 포함)과 범용 입력창을 지원합니다.
- **OpenAI 호환 API:** 로컬 서버(`Ollama`는 CORS 설정 없이 바로 사용, `LM Studio`, `vLLM`) 또는 클라우드 엔드포인트(`OpenRouter`, `DeepSeek API`, `OpenAI`)에 연결합니다. 설정에서 `/models`로 모델 검색(**Load models** 클릭 시 저장 전에 해당 출처 권한을 요청하고 동일 출처 `/models` 엔드포인트에 API 키와 함께 요청), 스트리밍 Markdown/코드 렌더링, 이미지 및 일반 텍스트 파일 첨부, 기기 로컬 `IndexedDB`에만 API 키 저장을 지원합니다.
- 단계별 예시는 [사용자 지정 AI 및 API 설정 가이드](https://panelize.dev/guides/add-custom-ai-and-api/)를 참고하세요.

<p align="center">
  <img src="assets/screenshots/custom-hybrid.png" alt="ChatGPT 웹 세션, Perplexity 사용자 지정 사이트, 로컬 Ollama API를 나란히 보여 주는 Panelize 하이브리드 비교" width="800">
</p>

### 📸 비교 결과를 이미지로 공유

여러 모델 비교 결과를 깔끔하고 공유하기 좋은 이미지로 만들어 클립보드에 복사하거나 PNG로 다운로드할 수 있습니다. 편집 가능한 프롬프트 헤더가 포함되며, **현재 보기**를 캡처하거나 최신 프롬프트부터 아래로 **전체 답변**을 이어 붙일 수 있습니다.

<p align="center">
  <img src="assets/screenshots/share-en.webp" alt="ChatGPT, Claude, Gemini 응답을 나란히 보여 주는 Panelize 공유 비교 이미지 예시" width="760">
</p>

### 📚 프롬프트 라이브러리 및 임시 채팅

- **프롬프트 라이브러리:** 카테고리, 태그, JSON 가져오기/내보내기, `{topic}` 같은 변수를 지원하는 재사용 프롬프트를 저장합니다.
- **전체 임시 채팅:** 지원되는 내장 제공자(ChatGPT, Claude, Gemini, Grok, Yuanbao, Google AI Studio)와 사용자 지정 Web AI 사이트(예: Perplexity)에서 원클릭으로 시크릿/임시 모드를 전환합니다.

### 🔒 개인 정보 보호 및 권한

- **Panelize 서버 없음, 추적 없음, 분석 없음:** 확장 프로그램에는 백엔드 중계가 없고 텔레메트리를 수집하지 않습니다. 모든 소스 코드는 MIT 라이선스로 공개됩니다.
- **선택한 제공자로 직접 전송:** 프롬프트와 첨부 파일은 브라우저에서 선택한 AI 제공자 웹사이트 또는 API 엔드포인트로 직접 전송되며, 각 서비스의 개인 정보 보호 정책과 약관이 적용됩니다.
- **브라우저 관리 저장소 및 로컬 전용 API 키:** 지원되는 환경 설정은 브라우저 관리 저장소를 사용하며 Chrome 동기화가 켜져 있으면 Chrome Sync로 동기화될 수 있습니다. 프롬프트 라이브러리와 사용자 지정 제공자 설정은 로컬 브라우저 저장소에 저장됩니다. 선택형 Custom API 키는 **기기 로컬의 `IndexedDB`에만 엄격히 저장**되며 Chrome Sync로 동기화되지 않고 JSON 내보내기에 포함되지 않으며, 설정한 엔드포인트 URL(설정에서 모델을 불러올 때의 동일 출처 `/models` 검색 엔드포인트 포함)로 보내는 `Authorization: Bearer` 헤더에만 사용됩니다.
- **온디맨드 호스트 권한 및 투명한 쿠키 처리:** 선택형 내장 제공자와 사용자 지정 사이트/API는 활성화·추가·**Load models** 클릭 시에만 런타임 호스트 권한을 요청합니다(저장 전 모델 검색은 해당 API 출처에 접근해 동일 출처 `/models` 엔드포인트에 요청). 로그인이나 API 접근에 필요한 경우 동반 출처도 요청합니다(예: Qwen Global의 `auth.qwen.ai`, Google AI Studio의 `alkalimakersuite-pa.clients6.google.com`, ChatGLM의 `http://chatglm.cn/*`, 비공유 호스팅 하위 도메인의 HTTPS 사용자 지정 사이트용 `http://` 동반 또는 상위 도메인 와일드카드 `https://*.<domain>/*` / `http://*.<domain>/*` 쿠키 동기화 권한). `declarativeNetRequest`는 프레임 삽입을 막는 헤더를 제거하고(Chrome 145+에서는 Panelize 자체 페이지로 범위 제한), Custom API 요청에서 `chrome-extension://` `Origin` 헤더를 생략해 Ollama 같은 로컬 서버가 수동 CORS 설정 없이 작동하게 합니다. `cookies` 권한은 로컬에서만 다음 두 가지 좁은 경우에 사용됩니다. 상위 멀티 패널 탭에서 기존 `grok.com` 세션 쿠키를 Grok 자체의 `wss://grok.com/*` WebSocket 연결에 첨부(세션 한정)하고 Grok 쿠키 동의 선택을 유지하는 경우, 그리고 ChatGLM, 사용자가 추가한 HTTPS 사용자 지정 사이트, 이 포크의 선택형 Xiaohongshu 제공자에 대해 기존 상위 수준 비`HttpOnly` 쿠키를 확장 프로그램의 격리된 CHIPS 파티션으로 단방향 미러링해 내장 패널의 로그인을 유지하는 경우입니다. 쿠키 값은 Panelize 설정에 저장되지 않으며 Panelize 운영 서버나 무관한 제3자에게 전송되지 않습니다. 이 포크는 소스에서 압축 해제 방식으로 로드되며 텔레메트리나 백엔드 호출을 수행하지 않습니다. 전체 설명은 [PRIVACY.md](PRIVACY.md)를 참고하세요.

---

## 지원 AI 제공자

### 내장 제공자(총 16개: AI 채팅 15개 + Google AI 모드)

8개 핵심 제공자는 바로 사용할 수 있고, 8개 선택형 내장 제공자(`Qwen`, `Zhipu`, `Z.ai`, `Yuanbao`, `Google AI Studio`, Xiaohongshu, `Muse`)는 **설정**에서 필요할 때 활성화하며 필요한 출처에만 호스트 권한을 요청합니다.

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
    <td align="center"><strong>豆包 (Doubao)</strong></td>
    <td align="center"><strong>Google(AI 모드)</strong></td>
  </tr>
  <tr>
    <td align="center"><strong>Qwen(중국)</strong><sup>*</sup></td>
    <td align="center"><strong>Qwen(글로벌)</strong><sup>*</sup></td>
    <td align="center"><strong>Zhipu(중국)</strong><sup>*</sup></td>
    <td align="center"><strong>Z.ai(글로벌)</strong><sup>*</sup></td>
  </tr>
  <tr>
    <td align="center"><strong>元宝 (Yuanbao)</strong><sup>*</sup></td>
    <td align="center"><strong>Google AI Studio</strong><sup>*</sup></td>
    <td align="center"><strong>Xiaohongshu (小红书)</strong><sup>*</sup></td>
    <td align="center"><strong>Muse</strong><sup>*</sup></td>
  </tr>
</table>

<p align="center"><sub><sup>*</sup> 선택형 내장 제공자 — 필요할 때 설정에서 활성화합니다(해당 제공자에 필요한 출처에만 호스트 권한 요청, 필요 시 인증/API/쿠키 동반 출처 포함). Xiaohongshu와 Muse는 이 강화 포크에서 추가되었습니다.</sub></p>

### 🔌 사용자 지정 AI 웹사이트 및 OpenAI 호환 API

**설정 → 사용자 지정 AI 추가**에서 추가하거나, 아무 패널의 `+` 또는 `⇄` 메뉴에서 **사용자 지정 AI 추가 / 더 많은 제공자…**를 클릭하세요:
- **AI 웹사이트:** `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat` 등 웹 채팅 앱
- **로컬 / 자체 호스팅 Web UI:** `Open WebUI`, `LibreChat`, `LobeChat`, `Dify`, LAN/팀 채팅 포털
- **OpenAI 호환 API:** `Ollama`(CORS 설정 없음), `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`, `OpenAI`, 모든 `/v1/chat/completions` 서비스 — [설정 가이드 ↗](https://panelize.dev/guides/add-custom-ai-and-api/)

<p align="center">
  <img src="assets/screenshots/settings.png" alt="설정 및 AI 제공자 관리" width="700">
</p>

---

## 설치

### 수동 설치(이 포크 권장)

1. [이 저장소](https://github.com/mazhenzhou1996/Panelize)에서 소스 코드를 다운로드합니다(**Code → Download ZIP** 또는 `git clone https://github.com/mazhenzhou1996/Panelize.git`)
2. `chrome://extensions/`(또는 `edge://extensions/`)를 엽니다
3. 오른쪽 위의 **"개발자 모드"**를 켭니다
4. **"압축해제된 확장 프로그램을 로드합니다"**를 클릭하고 압축을 해제한 폴더(저장소 루트)를 선택합니다
5. `Cmd/Ctrl + Shift + E`를 눌러 Panelize를 엽니다

### Chrome 웹 스토어(업스트림 Panelize)

1. [Chrome 웹 스토어](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii) 페이지를 방문합니다
2. **"Chrome에 추가"**를 클릭합니다
3. `Cmd/Ctrl + Shift + E`를 눌러 Panelize를 엽니다

> Chrome 웹 스토어 항목은 **업스트림 원본**이며 창 너비 슬라이더, 스크롤 보호, Xiaohongshu/Muse 제공자 등 이 포크의 개선 사항이 포함되지 않습니다. 이 포크를 사용하려면 위의 수동 설치 절차를 따르세요.

### Microsoft Edge 추가 기능(업스트림 Panelize)

1. [Microsoft Edge 추가 기능](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak) 페이지를 방문합니다
2. **"받기"**를 클릭합니다
3. `Cmd/Ctrl + Shift + E`를 눌러 Panelize를 엽니다

> Edge 추가 기능 역시 **업스트림 원본**입니다. 이 README에서 소개한 기능을 사용하려면 이 저장소를 압축 해제된 확장 프로그램으로 로드하세요.

> **브라우저 지원:** Chrome과 Microsoft Edge는 업스트림 스토어를 통해 공식 지원됩니다. 이 포크와 다른 Chromium 기반 브라우저(Brave, Arc 등)에서도 압축 해제된 확장 프로그램으로 불러올 수 있습니다. Firefox 빌드는 현재 유지 관리되지 않습니다.

<details>
<summary><strong>수동 설치(개발자용)</strong></summary>

1. 이 포크를 복제합니다: `git clone https://github.com/mazhenzhou1996/Panelize.git`
2. `chrome://extensions/`(또는 `edge://extensions/`)를 열고 **"개발자 모드"**를 켭니다
3. **"압축해제된 확장 프로그램을 로드합니다"**를 클릭하고 저장소 루트를 선택합니다
4. `git pull` 후 확장 프로그램 카드의 **다시 로드** 버튼을 클릭하면 업데이트가 적용됩니다

</details>

---

## 빠른 시작

1. **AI 계정에 로그인** — 일반 브라우저 탭에서 ChatGPT, Claude, Gemini, Doubao, Kimi, Xiaohongshu 등에 평소처럼 로그인합니다
2. **`Cmd/Ctrl + Shift + E` 누르기** — Panelize 작업 공간이 열립니다
3. **레이아웃 선택(또는 사용자 지정 AI 추가)** — 최대 12개 패널을 고릅니다(1×N 레이아웃에서는 **Window width** 슬라이더로 패널 너비 조정). 또는 `+` → **사용자 지정 AI 추가 / 더 많은 제공자…**로 Perplexity, Ollama, OpenRouter 등을 추가합니다
4. **입력하고 필요하면 파일을 첨부한 뒤 전송** — 프롬프트가 활성(음소거되지 않은) 패널 모두에 동시에 전송됩니다. Xiaohongshu나 Muse 같은 선택형 제공자는 설정에서 활성화하고 안내가 뜨면 사이트 권한을 승인하세요

---

## 키보드 단축키

| 동작 | 단축키 |
|--------|----------|
| Panelize 열기 | `Cmd/Ctrl + Shift + E` |
| 프롬프트 라이브러리 열기 | `Cmd/Ctrl + Shift + L` |

`chrome://extensions/shortcuts`(또는 `edge://extensions/shortcuts`)에서 단축키를 사용자 지정할 수 있습니다.

---

## FAQ

**ChatGPT, Claude, Gemini에 같은 질문을 한 번에 어떻게 하나요?**
→ 이 포크를 압축 해제된 확장 프로그램으로 설치하고 `Cmd/Ctrl + Shift + E`로 연 다음, 제공자와 레이아웃을 고르고 프롬프트를 입력해 **Send All**을 클릭하세요. 각 답변이 해당 패널에 표시됩니다.

**Panelize는 무료인가요? API 키가 필요한가요?**
→ 무료이며 MIT 라이선스입니다. 내장 AI 채팅과 사용자 지정 AI 웹사이트에는 API 키가 필요 없습니다. 각 패널이 제공자의 공식 웹사이트를 일반 계정으로 불러옵니다(ChatGPT Plus, Claude Pro 같은 유료 요금제도 평소대로 사용). 클라우드 OpenAI 호환 API 엔드포인트(OpenRouter, DeepSeek API 등)를 선택적으로 연결할 때만 API 키가 필요하며, Ollama 같은 로컬 서버는 키가 전혀 필요 없습니다.

**PDF와 문서를 여러 AI 모델에 한 번에 보낼 수 있나요?**
→ 예. 통합 입력창에서 PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG 또는 이미지를 첨부하세요. 첨부 파일은 명시적인 **Fill → Submit** 미리 보기 검증과 패널별 **Retry Failed**를 따르며, 지원하지 않는 패널은 자동으로 건너뛰고 일반 텍스트 파일은 Custom API 패널용으로 인라인 처리됩니다. [PDF 및 문서 업로드 가이드](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/)를 참고하세요.

**대화를 잃지 않고 패널을 음소거, 최대화, 정렬할 수 있나요?**
→ 예. 패널의 **음소거**를 클릭하면 대화를 닫지 않고 현재 세션에서만 `Send All`, `Fill`, `Share` 대상에서 제외됩니다. **최대화**를 클릭하면 새로고침 없이 전체 창 보기로 전환됩니다. 패널 헤더(이 포크에서는 상단 제공자 탭도 포함)를 드래그하면 Chromium 네이티브 `Element.prototype.moveBefore()`로 무손실 정렬됩니다. 1×N 레이아웃에서는 **Window width** 슬라이더로 패널 너비를 조정하세요.

**Perplexity, 로컬 Ollama 또는 다른 AI 사이트를 추가할 수 있나요?**
→ 예. **설정 → 사용자 지정 AI 추가**(또는 `+` / `⇄` 패널 메뉴의 **사용자 지정 AI 추가 / 더 많은 제공자…**)를 열고 **AI 웹사이트**, **로컬/자체 호스팅 웹**, **OpenAI 호환 API** 중에서 선택하세요. [사용자 지정 AI 및 API 설정 가이드](https://panelize.dev/guides/add-custom-ai-and-api/)를 참고하세요.

**Panelize가 `cookies`와 헤더 권한을 요청하는 이유는 무엇인가요?**
→ Panelize는 `declarativeNetRequest`로 프레임 삽입을 막는 응답 헤더를 제거하고(Chrome 145+에서는 Panelize 자체 페이지로 범위 제한) 제공자 웹사이트가 패널에 로드되게 하며, Custom API 요청에서 확장 프로그램의 `Origin` 헤더를 생략해 Ollama 같은 로컬 API가 작동하게 합니다. `cookies` API는 로컬에서만 다음 두 가지 좁은 경우에 사용됩니다. 상위 멀티 패널 탭에서 기존 `grok.com` 세션 쿠키를 Grok 자체의 `wss://grok.com/*` WebSocket 연결에 첨부(세션 한정)하고 Grok 쿠키 동의 선택을 유지하는 경우, 그리고 ChatGLM, 사용자가 추가한 HTTPS 사용자 지정 사이트, 이 포크의 선택형 Xiaohongshu 제공자에 대해 기존 상위 수준 비`HttpOnly` 쿠키를 확장 프로그램의 격리된 CHIPS 파티션으로 단방향 미러링해 내장 패널의 로그인을 유지하는 경우입니다. 쿠키 값은 Panelize 설정에 저장되지 않으며 Panelize 운영 서버나 무관한 제3자에게 전송되지 않습니다. 전체 권한 표는 [PRIVACY.md](PRIVACY.md)를 참고하세요.

**Panelize를 사용하면 AI 제공자의 서비스 약관을 위반하나요?**
→ Panelize는 독립적인 오픈 소스 프로젝트이며 어떤 AI 제공자와도 제휴하거나 승인받지 않았습니다. 사용자의 로그인으로 각 제공자의 공식 웹사이트를 브라우저에서 열고, 사용자가 전송을 실행할 때만 프롬프트를 제출합니다. 서비스 약관은 제공자마다 다르고 변경될 수 있으므로 이용하는 서비스의 약관을 확인해 주세요. 제3자가 어떻게 해석할지는 보장할 수 없습니다.

**Panelize는 ChatHub, ChatALL과 어떻게 다른가요?**
→ ChatHub와 ChatALL은 여러 모델을 하나의 통합 채팅 UI 뒤에 둡니다. Panelize는 각 제공자의 실제 웹사이트를 보여 주므로 자신의 요금제, 모델 선택기, 채팅 기록을 그대로 유지하면서 사용자 지정 AI 웹사이트와 OpenAI 호환 API 패널도 나란히 섞어 쓸 수 있습니다. [Panelize vs ChatHub](https://panelize.dev/alternatives/chathub/)도 참고하세요.

**이 강화 포크는 업스트림 Panelize와 어떻게 다른가요?**
→ 업스트림 기능 전체를 유지하면서 1×N 창 너비 슬라이더(200–2000 px), 좁은 레이아웃 가로 스크롤 보호, 상단 제공자 탭 이동 및 드래그 정렬, 선택형 Xiaohongshu/Muse 제공자와 Xiaohongshu 단방향 쿠키 동기화, 패널 안에서 더 매끄러운 ChatGPT 로그인, 豆包 / 元宝 표시 이름을 추가했습니다. Panelize 2.4.x 기반의 개인 커뮤니티 포크이며, 이 포크 고유 변경에 관한 문제는 [이 저장소의 Issues](https://github.com/mazhenzhou1996/Panelize/issues)에 남겨 주세요.

## 문제 해결

**AI 제공자에 로그인 페이지가 표시되나요?**
→ 먼저 일반 브라우저 탭에서 해당 제공자에 로그인한 뒤 Panelize를 새로고침하세요. ChatGPT의 경우 이 포크는 `auth.openai.com` 로그인 페이지도 패널 안에서 바로 로드되도록 허용합니다.

**단축키가 작동하지 않나요?**
→ `chrome://extensions/shortcuts`(또는 `edge://extensions/shortcuts`)에서 충돌을 확인하세요.

**Qwen(글로벌)이 로그인 후에도 로그아웃 상태로 보이나요?**
→ 설정에서 Qwen(글로벌)을 활성화하고 `chat.qwen.ai`와 `auth.qwen.ai` 모두 접근을 승인한 뒤 패널을 다시 로드하세요. Qwen 측에서 세션이 이미 만료되었다면 먼저 공식 웹사이트에서 다시 로그인하세요.

**Xiaohongshu 또는 Muse가 없거나 로그아웃 상태로 보이나요?**
→ **설정 → AI 제공자**를 열어 해당 제공자를 활성화하고 사이트 권한을 승인한 뒤 Panelize를 새로고침하세요. Xiaohongshu는 기존 상위 수준 비`HttpOnly` 쿠키를 패널의 격리 세션으로 단방향 미러링할 수 있도록 먼저 일반 브라우저 탭에서 `xiaohongshu.com`에 로그인하세요. 그래도 로그아웃 상태로 보이면 본 사이트에서 로그인한 뒤 패널을 한 번 새로고침하세요.

**더 많은 도움이 필요하신가요?**
→ 포크 관련 문제는 [Issue 열기](https://github.com/mazhenzhou1996/Panelize/issues), 일반적인 주제는 [업스트림 Issues](https://github.com/Manho/Panelize/issues)를 확인하세요.

---

## 개발 및 테스트

```bash
npm install
npx playwright install chromium   # e2e 및 live 테스트에서 사용하는 브라우저
```

| 명령 | 실행 내용 |
| --- | --- |
| `npm test` | 단위 및 통합 테스트(Vitest + happy-dom) |
| `npm run test:e2e` | 확장 프로그램 e2e 테스트: 실제 확장 프로그램을 로컬 픽스처 사이트 대상으로 헤드리스 병렬 실행 |
| `npm run test:e2e:headed` | 동일하며 디버깅을 위해 창 표시(또는 `PANELIZE_E2E_HEADED=1` 설정) |
| `npm run test:live:login` | 일반 브라우저 창에서 live 테스트 프로필을 열어 제공자에 로그인 |
| `npm run test:live` | 실제 제공자 사이트 대상 스모크 검사(수동 실행, CI 미포함) |

### Live 스모크 테스트

live 스위트는 픽스처로는 잡을 수 없는 제공자 사이트 변경을 포착합니다. 각 제공자에 대해 실제 멀티 패널 페이지를 열고 통합 입력창에 입력한 뒤 **Fill**을 누릅니다. 그다음 텍스트가 제공자 입력창에 도달했는지, 전송 및 새 채팅 선택자가 여전히 일치하는지 확인합니다. `PANELIZE_LIVE_SEND`가 없으면 입력창을 비우고 패널을 다시 로드해 테스트 텍스트가 저장된 초안으로 남지 않았는지 확인합니다. 이미 사용자의 초안이 있는 제공자는 건너뛰므로 테스트가 사용자의 텍스트를 건드리지 않습니다.

1. `npm run test:live:login`을 실행하고 각 제공자에 로그인합니다. 패널이 계속 로그아웃 상태로 보이면 패널 iframe이 분할 저장소를 사용하므로 멀티 패널 탭의 해당 패널 안에서 로그인하세요. 완료 후 브라우저를 종료합니다(macOS에서는 Cmd+Q). 제공자가 12개를 넘으면 다음 배치가 열립니다. 로그인은 프로필에 유지되므로 한 번만 하면 됩니다.
2. `npm run test:live`를 실행합니다. 가능하면 릴리스마다 실행하세요. 일부 사이트가 헤드리스 브라우저를 차단하므로 기본적으로 표시 창으로 엽니다.
3. 실패 시 `test-results/live/` 아래에 스크린샷과 해당 제공자 프레임의 HTML이 저장됩니다.

| 변수 | 기본값 | 의미 |
| --- | --- | --- |
| `PANELIZE_LIVE_PROFILE` | `~/.panelize-live-profile` | 로그인을 유지하는 프로필 디렉터리 |
| `PANELIZE_LIVE_PROVIDERS` | 모든 제공자 | 쉼표로 구분한 id, 예: `chatgpt,doubao` |
| `PANELIZE_LIVE_SEND` | 꺼짐 | `1`이면 실제로 프롬프트를 전송하며 제공자 할당량을 사용 |
| `PANELIZE_LIVE_HEADLESS` | 꺼짐 | `1`이면 헤드리스 실행, 일부 사이트에서 Cloudflare 챌린지 발생 가능 |

---

## 기여

버그를 발견했거나 아이디어가 있나요? 기여를 환영합니다:
- 🐛 [GitHub Issues](https://github.com/mazhenzhou1996/Panelize/issues)로 버그 신고
- 💡 기능 제안
- 🌍 더 많은 언어 번역 돕기
- 🔧 Pull Request 제출

원본 프로젝트에도 적용되는 수정이라면 업스트림 [Manho/Panelize](https://github.com/Manho/Panelize)에도 보내 주시면 좋습니다.

---

## 지원

Panelize는 무료 오픈 소스입니다. 이 포크가 시간을 절약해 준다면 [이 저장소](https://github.com/mazhenzhou1996/Panelize)에 ⭐를 눌러 더 많은 사람에게 알리거나, [업스트림 저자에게 커피 한 잔 ↗](https://www.creem.io/product/prod_251L781OFoY218MIE84jx1)을 보내 업스트림 개발을 후원할 수 있습니다.

---

## 라이선스

MIT License — 자세한 내용은 [LICENSE](LICENSE)를 참고하세요.

---

<p align="center">
  <strong>오픈 소스, 투명하게 설계됨</strong><br>
  Available in 10 languages
</p>

<p align="center">
  <sub>AI 어시스턴트 사이에서 탭 전환에 지친 모든 분을 위해.</sub>
</p>