# Panelize (fork personale potenziato)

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
  <img src="assets/screenshots/promo-en.gif" alt="Demo di Panelize: chiedi a più IA contemporaneamente e confronta le risposte affiancate" width="800">
  <br>
  <a href="https://github.com/mazhenzhou1996/Panelize">Repository GitHub</a> · <a href="https://github.com/Manho/Panelize">Panelize originale</a>
</p>

<p align="center">
  <strong>Basta cambiare schede. Confronta le risposte delle IA affiancate in un'unica finestra.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
</p>

> Questo repository è un **fork personale potenziato** del progetto open source [Manho/Panelize](https://github.com/Manho/Panelize), basato sulla versione 2.4.x con diverse migliorie locali. Le versioni su Chrome Web Store e Microsoft Edge Add-ons sono l'originale e non includono queste modifiche; per usare tutto quanto descritto, carica il fork come estensione non pacchettizzata.

---

## Novità di questo fork

- **Slider larghezza finestra per layout 1×N:** nel selettore di layout ora ci sono uno slider **Larghezza finestra** (200–2000 px, passi di 10 px) e un pulsante **Reimposta**. A larghezze ridotte ogni pannello IA mantiene una larghezza fissa e la griglia scorre orizzontalmente; doppio clic sul valore per tornare alla larghezza automatica.
- **Protezione dello scorrimento orizzontale per 1×N stretti:** corregge il salto all'ultimo pannello dopo digitazione o invio quando sono visibili solo alcuni pannelli. Il cambio di input con Maiusc e i clic sulla griglia non sbloccano più lo scorrimento; la posizione resta stabile dopo l'invio.
- **Schede superiori dei provider migliorate:** un clic su una scheda salta al pannello e ne allinea il bordo sinistro alla griglia (senza mettere in muto il pannello). Le schede si riordinano trascinandole; per l'ultimo pannello è stato aggiunto spazio di scorrimento finale.
- **Nuovi provider integrati opzionali:** **Xiaohongshu (小红书)** AI Chat (`xiaohongshu.com/ai_chat`) e **Muse** (`muse.ai`). Attivali nelle impostazioni e approva il permesso del sito.
- **Sincronizzazione cookie Xiaohongshu:** i cookie non `HttpOnly` di primo livello vengono copiati in modo unidirezionale nella partizione isolata dell'estensione per mantenere l'accesso nel pannello incorporato. I valori dei cookie restano locali, non vengono salvati nelle impostazioni né caricati online.
- **Login ChatGPT più fluido:** le pagine di accesso `auth.openai.com` possono ora caricarsi nel pannello, tornando direttamente alla chat dopo il login.
- **Nomi più chiari:** `Doubao` / `Yuanbao` vengono mostrati come 豆包 / 元宝.

---

## Perché Panelize?

Panelize è un'estensione gratuita e open source per Chromium (Chrome / Microsoft Edge) che invia una richiesta — con immagini o documenti — a ChatGPT, Claude, Gemini, Grok, DeepSeek, 豆包 e altre IA contemporaneamente e mostra tutte le risposte affiancate in una finestra. I pannelli integrati caricano i siti ufficiali con il tuo accesso esistente: nessuna chiave API né abbonamento extra.

Oltre all'elenco integrato puoi aggiungere quasi qualsiasi sito di chat IA (Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, ecc.) o collegare API locali/cloud compatibili OpenAI (Ollama senza configurazione CORS, LM Studio, vLLM, OpenRouter, DeepSeek API, ecc.).

**Una finestra. Una domanda. Più risposte IA affiancate.**

## Panelize originale vs Panelize Enhanced

| Voce | Panelize originale | Questo fork (Enhanced) |
| --- | --- | --- |
| Larghezza in 1×N | Colonne automatiche o trascinamento | **Slider larghezza 200–2000 px + Reimposta**, scorrimento orizzontale a larghezze ridotte, doppio clic ripristina la larghezza automatica |
| Scorrimento orizzontale | Può saltare all'ultimo pannello dopo digitazione/invio | **Protezione scorrimento**: solo azioni reali dell'utente muovono la griglia; posizione stabile dopo l'invio |
| Schede superiori IA | Clic attiva/disattiva il muto | **Clic salta al pannello e lo allinea a sinistra**, **trascina per riordinare** |
| Provider integrati | 14 | **16**: aggiunge Xiaohongshu e Muse opzionali |
| Funzioni comuni | 22 layout fino a 12 pannelli, upload unificato, IA personalizzate/API OpenAI, condivisione immagine, libreria prompt, chat temporanea, MIT | Uguale |

> Pagina del progetto: https://mazhenzhou1996.github.io/Panelize/ · Riepilogo per IA: [llms.txt](llms.txt)

---

## Funzioni principali

- **Chiedi una volta, confronta tutto:** invia un prompt dalla barra unificata fino a 12 pannelli con verifica di consegna per pannello. **Send All** / **Fill** svuotano la bozza condivisa solo dopo il successo di tutti i pannelli; quelli falliti si possono riprovare singolarmente.
- **Caricamento unificato di documenti e immagini:** allega PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG e immagini una sola volta; **Riprova falliti** per pannello, salto automatico dei siti non supportati e incorporamento del testo per i pannelli API personalizzata.
- **22 layout fino a 12 pannelli:** `1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2` con larghezza colonne regolabile; questo fork aggiunge lo slider di larghezza finestra per 1×N.
- **Controlli nella finestra:** muto/esclusione (solo sessione, senza chiudere la chat), ingrandisci/ripristina con un clic senza ricaricare, riordino senza perdite trascinando le intestazioni dei pannelli.
- **Schede superiori: salto e trascinamento (fork):** clic per saltare al pannello allineato a sinistra; trascina le schede per cambiare l'ordine.
- **Siti IA personalizzati e API compatibili OpenAI:** aggiungi siti IA, interfacce web self-hosted ed endpoint compatibili OpenAI; scoperta modelli via `/models` nelle impostazioni; chiavi API salvate solo in `IndexedDB` locale.
- **Condividi il confronto come immagine:** esporta il confronto in un'immagine pulita negli appunti o come PNG, con **Vista attuale** o **Risposte complete** unite.
- **Libreria prompt e chat temporanea:** salva prompt con categorie, tag e variabili come `{topic}`, import/export JSON; attiva la modalità temporanea/incognito sui provider supportati con un clic.
- **Privacy prima di tutto:** nessun server Panelize, nessun tracciamento, analisi o telemetria; tutto il codice è aperto con licenza MIT.

---

## Provider IA supportati

### Provider integrati (16: 15 chatbot IA + Google AI Mode)

| Attivi per impostazione predefinita (8) | Opzionali — attiva nelle impostazioni (8) |
| --- | --- |
| ChatGPT | Qwen (Cina) |
| Claude | Qwen (Global) |
| Gemini | Zhipu (Cina) |
| Grok | Z.ai (Global) |
| DeepSeek | Yuanbao (元宝) |
| Kimi | Google AI Studio |
| Doubao (豆包) | **Xiaohongshu (小红书)** — aggiunto in questo fork |
| Google (AI Mode) | **Muse** — aggiunto in questo fork |

I provider opzionali richiedono l'accesso solo alle origini necessarie quando vengono attivati (inclusi i domini ausiliari di login/API/cookie se serve).

### Siti IA personalizzati e API compatibili OpenAI

Aggiungili in **Impostazioni → Aggiungi IA personalizzata** (o dal menu `+` / `⇄` di qualsiasi pannello):

- **Siti IA:** Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, LibreChat, LobeChat, Dify e altri
- **API compatibili OpenAI:** Ollama (senza configurazione CORS), LM Studio, vLLM, OpenRouter, DeepSeek API, OpenAI e qualsiasi servizio `/v1/chat/completions`

---

## Installazione

### Installazione manuale (questo fork — consigliata)

1. Fai clic su **Code → Download ZIP** in questo repository oppure esegui `git clone https://github.com/mazhenzhou1996/Panelize.git` e passa al branch `main`
2. Apri `chrome://extensions/` (Edge: `edge://extensions/`)
3. Attiva la **Modalità sviluppatore** in alto a destra
4. Fai clic su **Carica estensione non pacchettizzata** e seleziona la cartella decompressa (radice del repository)
5. Premi `Cmd/Ctrl + Shift + E` per aprire Panelize

### Versioni store dell'originale (senza modifiche del fork)

- [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)

> **Browser supportati:** Chrome e Microsoft Edge sono supportati ufficialmente; altri browser Chromium (Brave, Arc) possono caricare l'estensione non pacchettizzata. Una build per Firefox non è attualmente mantenuta.

---

## Avvio rapido

1. **Accedi ai tuoi account IA** in schede normali (ChatGPT, Claude, Gemini, 豆包, ecc.)
2. **Premi `Cmd/Ctrl + Shift + E`** per aprire l'area di lavoro Panelize
3. **Scegli un layout** fino a 12 pannelli; con 1×N regola la larghezza con **Larghezza finestra**
4. **Scrivi, allega file se necessario e fai clic su Send All** per inviare a tutti i pannelli non silenziati
5. **Attiva i provider opzionali** come Xiaohongshu o Muse nelle impostazioni e approva il permesso del sito

---

## Scorciatoie da tastiera

| Azione | Scorciatoia |
| --- | --- |
| Apri Panelize | `Cmd/Ctrl + Shift + E` |
| Apri la libreria prompt | `Cmd/Ctrl + Shift + L` |

Personalizzale su `chrome://extensions/shortcuts` (Edge: `edge://extensions/shortcuts`).

---

## FAQ e risoluzione problemi

**Servono chiavi API?**
No. Le chat integrate e i siti IA personalizzati usano il tuo login del browser. Le chiavi servono solo per API cloud compatibili OpenAI; Ollama locale non ne richiede.

**Dove attivo Xiaohongshu / Muse?**
Apri **Impostazioni → Provider IA**, attiva il provider, approva il permesso del sito e riapri il pannello. Se risulta ancora disconnesso, accedi prima al sito in una scheda normale e aggiorna il pannello.

**Come regolo la larghezza finestra in 1×N?**
Apri il selettore di layout e trascina lo slider **Larghezza finestra** (200–2000 px). **Reimposta** o doppio clic sul valore ripristina la larghezza automatica. A larghezze ridotte scorri con rotellina, touchpad o barra orizzontale in basso.

**Perché la vista non salta più all'ultimo pannello dopo digitazione o invio?**
È la protezione dello scorrimento orizzontale di questo fork: solo barra di scorrimento, rotellina, touch o tastiera muovono la griglia; lo scorrimento automatico da `focus()` / `scrollIntoView()` nell'iframe viene bloccato.

**Perché l'estensione richiede `cookies` e permessi di intestazione?**
`declarativeNetRequest` rimuove le intestazioni di risposta che bloccano gli iframe (da Chrome 145 limitato alle pagine proprie di Panelize). Il permesso `cookies` è usato solo localmente per i cookie di sessione WebSocket e consenso di Grok, ChatGLM e la sincronizzazione unidirezionale dei cookie per Xiaohongshu e siti HTTPS personalizzati. I valori dei cookie non vengono mai salvati nelle impostazioni né inviati ai server Panelize o a terzi estranei. Vedi [PRIVACY.md](PRIVACY.md).

**Che rapporto c'è con Panelize originale?**
È un fork comunitario personale, senza affiliazione né approvazione dell'autore originale o di alcun provider IA. Progetto originale: [Manho/Panelize](https://github.com/Manho/Panelize).

**Serve altro aiuto?**
→ Per problemi di questo fork apri una [issue su questo repository](https://github.com/mazhenzhou1996/Panelize/issues); per argomenti generali controlla le [issue upstream](https://github.com/Manho/Panelize/issues).

---

## Sviluppo e test

```bash
npm install
npx playwright install chromium
```

| Comando | Cosa esegue |
| --- | --- |
| `npm test` | Test unitari e di integrazione (Vitest + happy-dom) |
| `npm run test:e2e` | Test E2E dell'estensione su siti fixture locali (headless, in parallelo) |
| `npm run test:e2e:headed` | Come sopra con finestre visibili per il debug |
| `npm run test:live:login` | Apre il profilo dei test reali per accedere manualmente ai provider |
| `npm run test:live` | Controlli smoke sui siti reali (manuale, fuori dalla CI) |

Per lo sviluppo carica la radice del repository con **Carica estensione non pacchettizzata** in Chrome.

---

## Contributi e licenza

Issue e pull request per migliorare questo fork sono benvenuti; le correzioni generali possono essere proposte anche upstream.

Basato su [Manho/Panelize](https://github.com/Manho/Panelize), rilasciato con [MIT License](LICENSE). I link di supporto dell'originale sono nel repository upstream.

<p align="center">
  <strong>Open source, trasparente, senza telemetria</strong><br>
  Disponibile in 10 lingue: English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Русский · Deutsch · Español · Français · Italiano
</p>