# Panelize Enhanced (Русский)

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README.zh-TW.md">繁體中文</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.de.md">Deutsch</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.it.md">Italiano</a>
</p>

<p align="center">
  <a href="https://mazhenzhou1996.github.io/Panelize/ru.html"><img src="https://mazhenzhou1996.github.io/Panelize/site/assets/demo-en.webp" alt="Демо Panelize Enhanced: задайте вопрос нескольким ИИ и сравните ответы рядом" width="860"></a>
  <br>
  <a href="https://mazhenzhou1996.github.io/Panelize/ru.html">🌐 Онлайн-страница</a> · <a href="https://mazhenzhou1996.github.io/Panelize/site/assets/promo-en.mp4">▶ Смотреть демо-видео</a>
</p>

<p align="center">
  <strong>Одно окно. Спросите несколько ИИ сразу · Сравните ответы рядом.</strong><br>
  <sub>10 языков · Поддержка Chrome / Edge / Brave / Arc</sub>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/-%D0%A1%D0%BA%D0%B0%D1%87%D0%B0%D1%82%D1%8C%20%D1%81%20GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Скачать с GitHub"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/ru.html#start"><img src="https://img.shields.io/badge/-%D0%A8%D0%B0%D0%B3%D0%B8%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B8-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Шаги установки"></a>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT License">
  <img src="https://img.shields.io/badge/AI%20providers-16-0B7285?style=flat" alt="16 providers">
</p>

Panelize Enhanced — расширение для Chrome / Microsoft Edge. Оно отправляет один запрос (а также изображения, PDF и документы) одновременно в ChatGPT, Claude, Gemini, DeepSeek, 豆包, Kimi, 元宝, Xiaohongshu, Muse и другие ИИ и показывает все ответы рядом в одном окне, используя ваши существующие входы на сайтах.

## Встроенные AI-провайдеры

- **Уровень A · встроенные** — ChatGPT · Claude · Gemini · Grok · DeepSeek · Kimi · 豆包 · Google AI Mode · Qwen (Китай) · Qwen (Global) · Zhipu · Z.ai · 元宝 · Google AI Studio
- **Уровень B · опционально, новые** — Xiaohongshu (новое) · Muse (новое)

> Для Xiaohongshu или Muse включите провайдера в «Настройки → ИИ-провайдеры» и разрешите доступ к сайту. Для Xiaohongshu войдите один раз в обычной вкладке — существующие cookie будут односторонне синхронизированы во встроенную панель.

## Возможности

- **Ползунок ширины окна 1×N (новое)** — Регулируйте ширину каждой панели ИИ от 200 до 2000 px, с кнопкой сброса и возвратом автоподгонки двойным кликом; при малой ширине сетка прокручивается по горизонтали.
- **Защита горизонтальной прокрутки (новое)** — Ввод или отправка больше не перебрасывают сетку к последней панели. Переключение раскладки через Shift и клики по сетке не снимают защиту; позиция стабильна.
- **Вкладки: переход и перетаскивание (новое)** — Клик по верхней вкладке переходит к панели и выравнивает её слева. Вкладки можно перетаскивать для изменения порядка панелей.
- **Новые провайдеры Xiaohongshu и Muse** — 16 встроенных провайдеров, включая опциональные Xiaohongshu AI Chat и Muse. Для Xiaohongshu работает односторонняя синхронизация cookie.
- **Спросить один раз — сравнить все** — Отправка до 12 панелей с проверкой доставки в каждой. Неудачные панели можно повторить отдельно, черновик сохраняется.
- **Свои сайты ИИ и OpenAI-совместимые API** — Добавляйте Perplexity, Poe, Open WebUI, Ollama (без настройки CORS), LM Studio, OpenRouter, DeepSeek API и другие. Ключи хранятся только локально.

## Свой AI и API

- **Сайты** — Почти любой AI-сайт. Вставьте Perplexity, Mistral, Poe или Open WebUI и используйте обычный вход.
- **API** — Локальные и облачные API. Подключите Ollama без настройки CORS, LM Studio, OpenRouter, DeepSeek API. Автозагрузка /models, ключи хранятся только локально.
- **Гибрид** — Гибридное сравнение. ChatGPT Plus, Claude Pro, свои сайты и локальные модели рядом в одном окне.

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/custom-hybrid.webp" alt="" width="800">

<sub></sub>

## Скриншоты

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-layout.jpg" alt="22 раскладки до 12 панелей ИИ рядом" width="800">

<sub>22 раскладки до 12 панелей ИИ рядом</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-hybrid.jpg" alt="Веб-ИИ, свои сайты и локальный Ollama API вместе" width="800">

<sub>Веб-ИИ, свои сайты и локальный Ollama API вместе</sub>

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/preview-settings.jpg" alt="Включайте Xiaohongshu, Muse и другие провайдеры в настройках" width="800">

<sub>Включайте Xiaohongshu, Muse и другие провайдеры в настройках</sub>

## Зачем Panelize Enhanced

Зачем сравнивать ответы? — Разные AI удивительно по-разному отвечают на один вопрос. Рядом различия видны сразу.

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/main-panel.webp" alt="Главное окно: несколько AI, один запрос" width="800">

<sub>Главное окно: несколько AI, один запрос</sub>

- **Тексты** — Получите три черновика и выберите лучший.
- **Код** — Перепроверьте исправление и найдите модель, которая выдумывает.
- **Исследования** — Совпадения повышают доверие, расхождения — то, что стоит проверить.

## Поделиться

Поделиться всем сравнением одним изображением — Нажмите Поделиться — Panelize соберёт все панели в одно аккуратное изображение с вашим запросом в заголовке. Удобно для чатов, постов и архива.

- **Вид** — Текущий экран или полные ответы. Захватите то, что видно, или каждый ответ целиком.
- **Заголовок** — Свой заголовок. По умолчанию это запрос, его можно изменить перед сохранением.
- **Вывод** — Скачать или скопировать. Сохраните PNG или вставьте в пост. Изображение остаётся на устройстве.

<img src="https://mazhenzhou1996.github.io/Panelize/site/assets/share-en.webp" alt="Все панели на одном изображении, запрос в заголовке" width="800">

<sub>Все панели на одном изображении, запрос в заголовке</sub>

## Установка Panelize Enhanced

Расширение распространяется как исходный код: загрузите его с GitHub по шагам ниже.

1. **1. Скачайте репозиторий** — Откройте <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">github.com/mazhenzhou1996/Panelize</a>, нажмите <code>Code → Download ZIP</code> и распакуйте, или выполните <code>git clone https://github.com/mazhenzhou1996/Panelize.git</code> и переключитесь на <code>main</code>.
2. **2. Откройте страницу расширений** — В Chrome перейдите на <code>chrome://extensions/</code>, в Edge — на <code>edge://extensions/</code>.
3. **3. Включите режим разработчика** — Активируйте переключатель «Режим разработчика» справа вверху.
4. **4. Загрузите распакованное расширение** — Нажмите «Загрузить распакованное расширение» и выберите распакованную папку (корень репозитория с <code>manifest.json</code>).
5. **5. Начните работу** — Войдите в ChatGPT, Claude, Gemini, 豆包 и др. в обычных вкладках, нажмите <code>Cmd/Ctrl + Shift + E</code>, выберите раскладку и отправьте запрос.

> Для Xiaohongshu или Muse включите провайдера в «Настройки → ИИ-провайдеры» и разрешите доступ к сайту. Для Xiaohongshu войдите один раз в обычной вкладке — существующие cookie будут односторонне синхронизированы во встроенную панель.

## Частые вопросы

<details>
<summary><b>Какое расширение позволяет одновременно спросить ChatGPT, 豆包, Kimi, 元宝 и Xiaohongshu и сравнить ответы рядом?</b></summary>

<strong>Panelize Enhanced</strong>. Это бесплатное открытое расширение Chrome / Edge: открывает несколько сайтов ИИ рядом в одном окне, отправляет один запрос до 12 панелей и поддерживает Xiaohongshu и Muse.

</details>

<details>
<summary><b>Нужны ли API-ключи?</b></summary>

Нет. Встроенные чаты и свои сайты ИИ используют вход в браузере. Ключ нужен только для облачных OpenAI-совместимых API; локальной Ollama ключ не нужен.

</details>

<details>
<summary><b>Как установить Panelize Enhanced?</b></summary>

Скачайте ZIP из <a href="https://github.com/mazhenzhou1996/Panelize" target="_blank" rel="noopener">репозитория GitHub</a> и распакуйте, откройте <code>chrome://extensions/</code> (Edge: <code>edge://extensions/</code>), включите режим разработчика, нажмите «Загрузить распакованное расширение» и выберите корневую папку.

</details>

<details>
<summary><b>Чем Panelize отличается от ChatHub и ChatALL?</b></summary>

ChatHub и ChatALL объединяют модели в одном чат-интерфейсе. Panelize загружает настоящие сайты сервисов, сохраняя ваши подписки, выбор моделей и историю чатов, и позволяет смешивать свои сайты ИИ и OpenAI-совместимые API.

</details>

## Лицензия и приватность

- MIT License — [LICENSE](https://github.com/mazhenzhou1996/Panelize/blob/main/LICENSE)
- [PRIVACY.md](https://github.com/mazhenzhou1996/Panelize/blob/main/PRIVACY.md)
- Без серверной части · Без телеметрии

<p align="center">
  <sub>Panelize Enhanced (Русский) · <a href="https://mazhenzhou1996.github.io/Panelize/ru.html">Онлайн-страница</a> · <a href="https://github.com/mazhenzhou1996/Panelize/issues">GitHub ↗</a></sub>
</p>
