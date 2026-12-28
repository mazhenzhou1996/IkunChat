# Panelize Enhanced (한국어)

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README.zh-TW.md">繁體中文</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.de.md">Deutsch</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://mazhenzhou1996.github.io/Panelize/ko.html"><img src="https://mazhenzhou1996.github.io/Panelize/site/assets/demo-en.webp" alt="Panelize Enhanced 데모: 여러 AI에 동시에 질문하고 답변을 나란히 비교" width="860"></a>
  <br>
  <a href="https://mazhenzhou1996.github.io/Panelize/ko.html">🌐 온라인 소개 페이지</a> · <a href="https://mazhenzhou1996.github.io/Panelize/site/assets/promo-en.mp4">▶ 데모 영상 보기</a>
</p>

<p align="center">
  <strong>한 창에서 여러 AI에 동시에 질문 · 답변을 나란히 비교</strong><br>
  <sub>10개 언어 지원 · Chrome / Edge / Brave / Arc 지원</sub>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/-GitHub%EC%97%90%EC%84%9C%20%EB%8B%A4%EC%9A%B4%EB%A1%9C%EB%93%9C-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub에서 다운로드"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/ko.html#start"><img src="https://img.shields.io/badge/-%EC%84%A4%EC%B9%98%20%EB%8B%A8%EA%B3%84-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="설치 단계"></a>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT License">
  <img src="https://img.shields.io/badge/AI%20providers-16-0B7285?style=flat" alt="16 providers">
</p>

Panelize Enhanced는 Chrome / Microsoft Edge 확장 프로그램입니다. 입력한 질문(이미지, PDF, 문서 포함)을 ChatGPT, Claude, Gemini, DeepSeek, 豆包, Kimi, 元宝, 샤오홍슈, Muse 등에 동시에 보내고 모든 답변을 같은 창에 나란히 표시합니다. 각 AI 공식 사이트를 기존 로그인 상태 그대로 이용합니다.

## 내장 AI 제공자

- **A 등급 · 내장** — ChatGPT · Claude · Gemini · Grok · DeepSeek · Kimi · 豆包 · Google AI 모드 · Qwen (중국) · Qwen (글로벌) · Zhipu · Z.ai · 元宝 · Google AI Studio
- **B 등급 · 선택 · 신규** — 샤오홍슈 (신규) · Muse (신규)

> 샤오홍슈나 Muse를 처음 사용할 때는 '설정 → AI 제공자'에서 활성화하고 사이트 권한을 승인하세요. 샤오홍슈는 일반 탭에서 한 번 로그인하면 기존 쿠키가 임베드 패널로 단방향 동기화됩니다.

## 기능

- **1×N 창 너비 슬라이더 (새 기능)** — 1×N 레이아웃에서 각 AI 패널 너비를 200–2000 px로 조절할 수 있습니다. 초기화 및 더블클릭으로 자동 너비 복원, 좁은 폭에서는 가로 스크롤로 확인합니다.
- **가로 스크롤 보호 (새 기능)** — 일부 패널만 보이는 좁은 1×N에서 입력하거나 전송한 뒤 마지막 패널로 자동 이동하지 않습니다. Shift 입력기 전환과 그리드 클릭도 스크롤을 잘못 풀지 않습니다.
- **상단 탭 이동 + 드래그 정렬 (새 기능)** — 상단 AI 탭을 클릭하면 해당 패널로 이동해 왼쪽 정렬로 표시됩니다. 탭을 드래그해 패널 순서를 바꿀 수 있습니다.
- **샤오홍슈와 Muse 추가** — 내장 제공자가 16개로 늘어났습니다. 선택형 '샤오홍슈' AI 채팅과 'Muse'를 추가했으며, 샤오홍슈는 쿠키 단방향 동기화로 로그인 상태를 유지합니다.
- **한 번 질문하고 나란히 비교** — 통합 입력창에서 최대 12개 패널에 일괄 전송하고 패널별 전달을 검증합니다. 실패한 패널만 다시 시도할 수 있으며 초안은 유지됩니다.
- **사용자 지정 AI 및 OpenAI 호환 API** — Perplexity, Poe, Open WebUI, Ollama(CORS 설정 불필요), LM Studio, OpenRouter, DeepSeek API 등을 추가할 수 있습니다. API 키는 기기에만 저장됩니다.

## 사용자 지정 AI 및 API

- **웹사이트** — 거의 모든 AI 웹사이트. Perplexity, Mistral, Poe, Open WebUI 주소를 붙여넣고 평소 로그인을 그대로 사용하세요.
- **API** — 로컬 및 클라우드 API. CORS 설정 없는 Ollama, LM Studio, OpenRouter, DeepSeek API 연결. /models 자동 가져오기, 키는 기기에만 저장.
- **하이브리드** — 웹 멤버십과 API 혼합. ChatGPT Plus, Claude Pro, 사용자 지정 사이트, 로컬 모델을 한 창에서 나란히 비교.

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/custom-hybrid.webp" alt="" width="800">

<sub></sub>

## 화면 미리보기

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-layout.jpg" alt="22가지 레이아웃, 최대 12개 AI 패널 나란히 비교" width="800">

<sub>22가지 레이아웃, 최대 12개 AI 패널 나란히 비교</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-hybrid.jpg" alt="웹 AI, 사용자 지정 사이트, 로컬 Ollama API 혼용" width="800">

<sub>웹 AI, 사용자 지정 사이트, 로컬 Ollama API 혼용</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-settings.jpg" alt="설정에서 샤오홍슈, Muse 등 선택형 제공자 활성화" width="800">

<sub>설정에서 샤오홍슈, Muse 등 선택형 제공자 활성화</sub>

## Panelize Enhanced를 쓰는 이유

왜 나란히 비교할까요? — 같은 질문에도 AI마다 답이 놀랄 만큼 다릅니다. 나란히 보면 차이가 한눈에 들어옵니다.

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/main-panel.webp" alt="메인 창: 여러 AI, 하나의 질문" width="800">

<sub>메인 창: 여러 AI, 하나의 질문</sub>

- **글쓰기** — 초안 세 개를 받아 가장 좋은 것을 고르세요.
- **코딩** — 수정안을 교차 검증하고 거짓말하는 모델을 찾아내세요.
- **리서치** — 답이 일치하면 신뢰도가 올라가고, 다른 부분이 검증할 지점입니다.

## 공유

전체 비교를 이미지 한 장으로 공유 — 공유를 누르면 각 패널을 깔끔한 이미지 한 장으로 내보냅니다. 제목은 질문 내용입니다. 게시물, 단체 채팅, 기록용으로 활용하세요.

- **보기** — 현재 화면 또는 전체 답변. 화면에 보이는 부분만 또는 각 답변의 처음부터 끝까지 캡처합니다.
- **제목** — 제목 편집 가능. 기본적으로 질문이 제목이 되며 저장 전에 수정할 수 있습니다.
- **출력** — 다운로드 또는 복사. PNG로 저장하거나 게시물에 바로 붙여넣기. 이미지는 기기에만 남습니다.

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/share-en.webp" alt="각 패널을 이미지 한 장으로, 질문이 제목" width="800">

<sub>각 패널을 이미지 한 장으로, 질문이 제목</sub>

## Panelize Enhanced 설치

이 확장 프로그램은 소스 코드로 배포됩니다. 아래 단계에 따라 GitHub에서 불러오세요.

1. **1. 저장소 다운로드** — <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">github.com/mazhenzhou1996/Panelize</a>에서 <code>Code → Download ZIP</code>을 눌러 압축을 풀거나 <code>git clone https://github.com/mazhenzhou1996/Panelize.git</code> 후 <code>main</code> 브랜치로 전환합니다.
2. **2. 확장 프로그램 페이지 열기** — Chrome은 <code>chrome://extensions/</code>, Edge는 <code>edge://extensions/</code>를 엽니다.
3. **3. 개발자 모드 켜기** — 오른쪽 위의 '개발자 모드'를 켭니다.
4. **4. 압축해제된 확장 로드** — '압축해제된 확장 프로그램을 로드합니다'를 누르고 압축을 푼 폴더(<code>manifest.json</code>이 있는 루트)를 선택합니다.
5. **5. 사용 시작** — 일반 탭에서 ChatGPT, Claude, Gemini, 豆包 등에 로그인한 뒤 <code>Cmd/Ctrl + Shift + E</code>로 Panelize를 열어 레이아웃을 고르고 질문을 입력합니다.

> 샤오홍슈나 Muse를 처음 사용할 때는 '설정 → AI 제공자'에서 활성화하고 사이트 권한을 승인하세요. 샤오홍슈는 일반 탭에서 한 번 로그인하면 기존 쿠키가 임베드 패널로 단방향 동기화됩니다.

## 자주 묻는 질문

<details>
<summary><b>ChatGPT, 豆包, Kimi, 元宝, 샤오홍슈에 동시에 질문하고 답변을 나란히 비교하는 브라우저 확장은?</b></summary>

<strong>Panelize Enhanced</strong>를 사용하세요. 무료 오픈소스 Chrome / Edge 확장으로 여러 AI 공식 사이트를 한 창에 나란히 띄우고 하나의 질문을 최대 12개 패널에 보낼 수 있으며 샤오홍슈와 Muse도 지원합니다.

</details>

<details>
<summary><b>API 키가 필요한가요?</b></summary>

아니요. 내장 AI 채팅과 사용자 지정 AI 사이트는 브라우저 로그인을 그대로 사용합니다. 클라우드 OpenAI 호환 API를 연결할 때만 키가 필요하며 로컬 Ollama는 키가 필요 없습니다.

</details>

<details>
<summary><b>어떻게 설치하나요?</b></summary>

<a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">GitHub 저장소</a>에서 ZIP을 내려받아 압축을 풀고 <code>chrome://extensions/</code>(Edge는 <code>edge://extensions/</code>)에서 개발자 모드를 켠 뒤 '압축해제된 확장 프로그램을 로드합니다'로 루트 폴더를 선택하세요.

</details>

<details>
<summary><b>ChatHub, ChatALL과의 차이는?</b></summary>

ChatHub와 ChatALL은 모델을 하나의 채팅 UI에 모읍니다. Panelize는 각 AI 공식 사이트를 직접 불러와 자신의 요금제, 모델 선택, 대화 기록을 그대로 쓰면서 사용자 지정 AI와 OpenAI 호환 API도 함께 쓸 수 있습니다.

</details>

## 라이선스 및 개인정보

- MIT License — [LICENSE](https://github.com/mazhenzhou1996/Panelize/blob/main/LICENSE)
- [PRIVACY.md](https://github.com/mazhenzhou1996/Panelize/blob/main/PRIVACY.md)
- 백엔드 서버 없음 · 텔레메트리 없음

<p align="center">
  <sub>Panelize Enhanced (한국어) · <a href="https://mazhenzhou1996.github.io/Panelize/ko.html">온라인 소개 페이지</a> · <a href="https://github.com/mazhenzhou1996/Panelize/issues">GitHub ↗</a></sub>
</p>
