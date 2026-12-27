# Panelize (개인용 강화 포크)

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
  <img src="assets/screenshots/promo-en.gif" alt="Panelize 데모: 여러 AI에 한 번에 질문하고 답변을 나란히 비교" width="800">
  <br>
  <a href="https://github.com/mazhenzhou1996/Panelize">GitHub 저장소</a> · <a href="https://github.com/Manho/Panelize">업스트림 프로젝트</a>
</p>

<p align="center">
  <strong>탭 전환을 그만하고, 여러 AI의 답변을 한 화면에서 나란히 비교하세요.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
</p>

> 이 저장소는 오픈소스 프로젝트 [Manho/Panelize](https://github.com/Manho/Panelize)의 **개인용 강화 포크**로, 2.4.x를 기반으로 여러 로컬 사용 편의 기능을 추가했습니다. Chrome 웹 스토어 / Microsoft Edge 추가 기능에 올라온 버전은 업스트림 원본이며 본 포크의 변경 사항은 포함되지 않습니다. 아래 내용을 모두 사용하려면 **수동 설치(이 포크)** 방식으로 불러오세요.

---

## 이 포크에서 추가된 기능

- **1×N 레이아웃 창 너비 슬라이더**: 레이아웃 선택 화면에 **창 너비** 슬라이더(200–2000 px, 10 px 단위)와 **초기화** 버튼을 추가했습니다. 좁은 너비에서도 각 AI 패널은 고정 너비를 유지하며 그리드를 가로로 스크롤해 볼 수 있습니다. 슬라이더 값을 더블클릭하면 자동 맞춤 너비로 돌아갑니다.
- **좁은 1×N 레이아웃의 가로 스크롤 보호**: 일부 패널만 보일 때 입력하거나 전송한 뒤 그리드가 마지막 패널로 자동 이동하던 문제를 수정했습니다. Shift 키로 입력기를 전환하거나 그리드를 클릭해도 스크롤 잠금이 풀리지 않으며, 전송 후에도 위치가 안정적으로 유지됩니다.
- **상단 AI 탭 강화**: 상단 제공자 탭을 클릭하면 해당 패널로 이동하고 패널 왼쪽 끝을 그리드 왼쪽에 맞춰 표시합니다(더 이상 패널을 음소거하지 않음). 탭을 드래그해 패널 순서를 바꿀 수 있으며, 마지막 패널에도 끝부분 스크롤 여백을 추가했습니다.
- **선택형 내장 제공자 추가**: **샤오홍슈(小红书)** AI 채팅(`xiaohongshu.com/ai_chat`)과 **Muse**(`muse.ai`)를 추가했습니다. 설정에서 활성화하고 해당 사이트 권한을 허용하면 사용할 수 있습니다.
- **샤오홍슈 쿠키 동기화**: 최상위 페이지의 기존 비(非) `HttpOnly` 쿠키를 확장 프로그램의 격리 파티션으로 단방향 복사해 임베드 패널의 로그인 상태를 유지합니다. 쿠키 값은 로컬에서만 사용되며 설정에 저장되거나 업로드되지 않습니다.
- **더 원활한 ChatGPT 로그인**: `auth.openai.com` 로그인 페이지가 패널 안에 임베드되어 로그인 후 바로 대화로 돌아올 수 있습니다.
- **알기 쉬운 이름 표시**: `Doubao` / `Yuanbao`가 豆包 / 元宝로 표시됩니다.

---

## Panelize란?

Panelize는 Chrome 및 Microsoft Edge용 무료 오픈소스 Chromium 확장 프로그램입니다. 하나의 질문을 ChatGPT, Claude, Gemini, Grok, DeepSeek, 豆包 등 여러 AI에 동시에 보내고 모든 답변을 한 창에 나란히 표시합니다. 내장 패널은 각 서비스의 공식 웹사이트를 기존 로그인 상태 그대로 불러오므로 API 키나 추가 구독이 필요 없습니다.

내장 목록 외에도 거의 모든 AI 채팅 웹사이트(Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI 등)를 추가하거나 로컬/클라우드 OpenAI 호환 API(Ollama, LM Studio, vLLM, OpenRouter, DeepSeek API 등)를 연결할 수 있습니다.

**하나의 창, 하나의 질문, 여러 AI의 답변을 나란히.**

## 업스트림 Panelize vs Panelize Enhanced

| 항목 | 업스트림 Panelize | 이 포크(Enhanced) |
| --- | --- | --- |
| 1×N 너비 | 자동 균등 분할/열 너비 드래그 | **200–2000 px 너비 슬라이더 + 초기화**, 좁은 폭에서는 가로 스크롤, 더블클릭 시 자동 너비 복원 |
| 좁은 폭 가로 스크롤 | 입력/전송 후 마지막 패널로 튀는 경우 있음 | **스크롤 보호**: 실제 사용자 스크롤만 반영, 전송 후 위치 안정 |
| 상단 AI 탭 | 클릭 시 음소거 전환 | **클릭 시 해당 패널로 이동 후 왼쪽 정렬**, **드래그로 순서 변경** |
| 내장 제공자 | 14개 | **16개**: 선택형 「샤오홍슈」「Muse」 추가 |
| 공통 기능 | 22가지 레이아웃 최대 12패널, 통합 업로드, 사용자 지정 AI/OpenAI 호환 API, 이미지 공유, 프롬프트 라이브러리, 임시 채팅, MIT | 동일 |

> 소개 페이지: https://mazhenzhou1996.github.io/Panelize/ · AI용 요약: [llms.txt](llms.txt)

---

## 주요 기능

- **한 번 질문하고 나란히 비교**: 통합 입력창에서 최대 12개 패널에 동시 전송하며 패널별 전달 여부를 검증합니다. 텍스트 **Send All** / **Fill**은 모든 패널이 성공한 뒤에만 공유 초안을 지우며, 실패한 패널만 다시 시도할 수 있습니다.
- **문서 및 이미지 일괄 업로드**: PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG, 이미지를 한 번에 첨부할 수 있습니다. 패널별 **실패 항목 다시 시도**, 미지원 사이트 자동 건너뛰기, 사용자 지정 API 패널용 텍스트 자동 인라인을 지원합니다.
- **22가지 레이아웃, 최대 12개 패널**: `1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2`를 지원하며 열 너비를 드래그로 조절할 수 있습니다. 이 포크에서는 1×N용 창 너비 슬라이더를 추가했습니다.
- **패널 내부 제어**: 음소거/제외(현재 세션에만 적용, 대화는 닫지 않음), 최대화/원클릭 복원(새로고침 없음), 패널 헤더를 드래그해 대화를 유지한 채 순서 변경.
- **상단 탭 이동 및 드래그 정렬(포크)**: 탭을 클릭하면 해당 패널로 이동해 왼쪽 정렬 표시, 드래그로 패널 순서를 변경할 수 있습니다.
- **사용자 지정 AI 웹사이트 및 OpenAI 호환 API**: 사용자 지정 웹 AI, 자체 호스팅 웹 UI, OpenAI 호환 API를 추가할 수 있습니다. 설정의 `/models`로 모델 목록을 불러올 수 있으며 API 키는 로컬 `IndexedDB`에만 저장됩니다.
- **비교 결과를 이미지로 공유**: 여러 모델의 비교 결과를 깔끔한 이미지로 내보내 클립보드 복사 또는 PNG로 저장할 수 있습니다. **현재 보기**와 **전체 답변 이어 붙이기**를 지원합니다.
- **프롬프트 라이브러리 및 임시 채팅**: 분류, 태그, `{topic}` 같은 변수가 포함된 프롬프트를 저장하고 JSON으로 가져오기/내보내기 할 수 있습니다. 지원되는 제공자에서 임시/시크릿 채팅을 한 번에 전환합니다.
- **개인정보 보호 우선**: Panelize 서버, 추적, 분석, 텔레메트리가 없습니다. 모든 소스 코드는 MIT 라이선스로 공개됩니다.

---

## 지원 AI 제공자

### 내장 제공자 (총 16개: AI 채팅 15개 + Google AI 모드)

| 기본 활성화 (8) | 선택 활성화 — 설정에서 켜기 (8) |
| --- | --- |
| ChatGPT | Qwen (중국) |
| Claude | Qwen (글로벌) |
| Gemini | Zhipu (중국) |
| Grok | Z.ai (글로벌) |
| DeepSeek | 元宝 (Yuanbao) |
| Kimi | Google AI Studio |
| 豆包 (Doubao) | **샤오홍슈** (이 포크에서 추가) |
| Google (AI 모드) | **Muse** (이 포크에서 추가) |

선택형 제공자는 활성화할 때 필요한 원본(origin)에만 호스트 권한을 요청합니다(필요 시 인증/API/쿠키 관련 도메인 포함).

### 사용자 지정 AI 웹사이트 및 OpenAI 호환 API

**설정 → 사용자 지정 AI 추가** 또는 각 패널의 `+` / `⇄` 메뉴에서 추가할 수 있습니다:

- **AI 웹사이트**: Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, LibreChat, LobeChat, Dify 등
- **OpenAI 호환 API**: Ollama(CORS 설정 없이 바로 사용), LM Studio, vLLM, OpenRouter, DeepSeek API, OpenAI 및 모든 `/v1/chat/completions` 서비스

---

## 설치

### 수동 설치 (이 포크 권장)

1. 이 저장소에서 **Code → Download ZIP**을 클릭하거나 `git clone https://github.com/mazhenzhou1996/Panelize.git` 후 `main` 브랜치로 체크아웃
2. `chrome://extensions/`(Edge는 `edge://extensions/`) 열기
3. 오른쪽 위의 **개발자 모드** 켜기
4. **압축해제된 확장 프로그램을 로드합니다** 클릭 후 압축을 푼 폴더(저장소 루트) 선택
5. `Cmd/Ctrl + Shift + E`를 눌러 Panelize 열기

### 업스트림 스토어 버전 (이 포크 변경 사항 없음)

- [Chrome 웹 스토어](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
- [Microsoft Edge 추가 기능](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)

> **브라우저 지원**: Chrome과 Microsoft Edge를 공식 지원하며 Brave, Arc 등 다른 Chromium 기반 브라우저에서도 압축해제된 확장으로 불러와 사용할 수 있습니다. Firefox 빌드는 현재 유지 관리되지 않습니다.

---

## 빠른 시작

1. **AI 계정 로그인**: 일반 탭에서 ChatGPT, Claude, Gemini, 豆包 등에 로그인
2. **`Cmd/Ctrl + Shift + E`**로 Panelize 작업 공간 열기
3. **레이아웃 선택**: 최대 12개 패널 선택. 1×N 레이아웃에서는 **창 너비** 슬라이더로 패널 너비 조절
4. **입력 후 전송**: 질문을 입력하고 필요 시 파일을 첨부한 뒤 **Send All** 클릭—음소거하지 않은 모든 패널에 동시에 전송됩니다
5. **추가 제공자 활성화**: 샤오홍슈나 Muse가 필요하면 설정에서 활성화하고 사이트 권한을 승인

---

## 키보드 단축키

| 동작 | 단축키 |
| --- | --- |
| Panelize 열기 | `Cmd/Ctrl + Shift + E` |
| 프롬프트 라이브러리 열기 | `Cmd/Ctrl + Shift + L` |

`chrome://extensions/shortcuts`(Edge는 `edge://extensions/shortcuts`)에서 단축키를 변경할 수 있습니다.

---

## FAQ 및 문제 해결

**API 키가 필요한가요?**
아니요. 내장 AI 채팅과 사용자 지정 AI 웹사이트는 브라우저 로그인을 그대로 사용합니다. 클라우드 OpenAI 호환 API를 연결할 때만 키가 필요하며, 로컬 Ollama는 키가 필요 없습니다.

**샤오홍슈 / Muse는 어디서 켜나요?**
**설정 → AI 제공자**에서 해당 제공자를 활성화하고 사이트 권한을 승인한 뒤 패널을 다시 여세요. 여전히 로그아웃 상태로 보이면 먼저 일반 탭에서 해당 사이트에 로그인한 뒤 패널을 새로고침하세요.

**1×N 창 너비는 어떻게 조절하나요?**
레이아웃 선택 화면 상단의 **창 너비** 슬라이더(200–2000 px)를 드래그하세요. **초기화**를 클릭하거나 값을 더블클릭하면 기본 자동 맞춤 너비로 복원됩니다. 좁은 너비에서는 마우스 휠, 트랙패드 또는 하단 가로 스크롤바로 다른 패널을 볼 수 있습니다.

**입력하거나 전송한 뒤 마지막 패널로 화면이 튀지 않는 이유는?**
이 포크의 가로 스크롤 보호 기능 덕분입니다. 실제 스크롤바 드래그, 휠, 터치, 키보드 스크롤만 그리드를 움직이며 패널 iframe 내부의 `focus()` / `scrollIntoView()`로 인한 자동 스크롤은 차단됩니다.

**확장 프로그램이 `cookies`와 헤더 권한을 요청하는 이유는?**
`declarativeNetRequest`가 iframe 로드를 막는 응답 헤더를 제거합니다(Chrome 145 이상에서는 Panelize 자체 페이지로 범위 제한). `cookies` 권한은 Grok WebSocket 세션 쿠키와 동의 상태, ChatGLM, 샤오홍슈 및 사용자 지정 HTTPS 사이트의 단방향 임베드 쿠키 동기화에만 로컬로 사용됩니다. 쿠키 값은 Panelize 설정에 저장되지 않으며 Panelize 서버나 무관한 제3자에게 전송되지 않습니다. 자세한 내용은 [PRIVACY.md](PRIVACY.md)를 참고하세요.

**업스트림 Panelize와의 관계는?**
이 저장소는 개인이 운영하는 커뮤니티 포크이며 업스트림 작성자나 어떤 AI 제공자와도 제휴하거나 보증받지 않았습니다. 원본 프로젝트는 [Manho/Panelize](https://github.com/Manho/Panelize)입니다.

**도움이 더 필요하신가요?**
→ 이 포크 관련 문제는 [이 저장소의 Issues](https://github.com/mazhenzhou1996/Panelize/issues)에 남겨 주세요. 일반적인 주제는 [업스트림 Issues](https://github.com/Manho/Panelize/issues)도 참고할 수 있습니다.

---

## 개발 및 테스트

```bash
npm install
npx playwright install chromium
```

| 명령 | 실행 내용 |
| --- | --- |
| `npm test` | 단위 및 통합 테스트 (Vitest + happy-dom) |
| `npm run test:e2e` | 로컬 fixture 사이트 대상 확장 E2E 테스트(헤드리스 병렬) |
| `npm run test:e2e:headed` | 창을 표시한 상태로 E2E 테스트 실행(디버깅용) |
| `npm run test:live:login` | 실제 사이트 프로필을 열어 각 제공자에 수동 로그인 |
| `npm run test:live` | 실제 제공자 사이트 대상 스모크 체크(수동, CI 미포함) |

개발 시 Chrome의 **압축해제된 확장 프로그램을 로드합니다**로 저장소 루트를 지정하세요.

---

## 기여 및 라이선스

이 포크를 개선하는 Issue와 Pull Request를 환영합니다. 범용 수정은 업스트림에 기여하는 것도 환영합니다.

[Manho/Panelize](https://github.com/Manho/Panelize)를 기반으로 하며 [MIT License](LICENSE)로 공개됩니다. 원본 프로젝트의 후원 링크는 업스트림 저장소를 참고하세요.

<p align="center">
  <strong>오픈소스, 투명함, 텔레메트리 없음</strong><br>
  10개 언어로 제공: English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Русский · Deutsch · Español · Français · Italiano
</p>