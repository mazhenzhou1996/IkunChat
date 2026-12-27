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
  <img src="assets/screenshots/promo-en.gif" alt="Demo di Panelize: chiedi a ChatGPT, Claude, Gemini e DeepSeek insieme e confronta le risposte affiancate" width="800">
  <br>
  <a href="https://youtu.be/kCRXBVeXbrA">▶ Guarda il video HD</a> · <a href="https://panelize.dev">🌐 panelize.dev</a> · <a href="https://mazhenzhou1996.github.io/Panelize/it.html">🌐 Pagina del fork potenziato</a>
</p>

<p align="center">
  <strong>Basta cambiare scheda. Confronta le risposte delle IA affiancate.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
  <img src="https://img.shields.io/badge/type-unpacked%20enhanced%20fork-0B7285" alt="Unpacked enhanced fork">
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/Ottieni%20il%20codice-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Ottieni il codice su GitHub"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/it.html"><img src="https://img.shields.io/badge/Apri%20la%20pagina-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Apri la pagina del fork potenziato"></a>
</p>

<p align="center">
  <sub>Fork personale potenziato di Panelize 2.4.x · 16 provider integrati · Gratuito e con licenza MIT · Nessuna chiave API richiesta</sub><br>
  <sub>Se Panelize ti fa risparmiare tempo, una ⭐ su GitHub aiuta altre persone a trovarlo.</sub>
</p>

> Questo repository è un **fork personale potenziato** del progetto open source [Manho/Panelize](https://github.com/Manho/Panelize), con miglioramenti per l'uso locale basati sulla 2.4.x. Le schede Chrome Web Store e Microsoft Edge Add-ons ospitano **l'originale degli autori upstream** e **non includono** queste modifiche. Per usare tutto ciò che è descritto sotto, carica questo fork come estensione non pacchettizzata.

---

## Perché Panelize?

Panelize è un'estensione gratuita e open source per Chrome e Microsoft Edge che invia un solo prompt — insieme a immagini o documenti — a ChatGPT, Claude, Gemini, Grok, DeepSeek, Doubao, Kimi, Yuanbao, Xiaohongshu e altri assistenti IA nello stesso momento, mostrando tutte le risposte affiancate in un'unica finestra. I pannelli integrati caricano il sito ufficiale di ogni provider con il tuo login attuale, quindi non servono chiavi API né abbonamenti aggiuntivi.

Questo fork potenziato mantiene l'intero set di funzioni upstream e aggiunge un **cursore della larghezza finestra per i layout 1×N**, una **protezione dello scorrimento orizzontale nei layout stretti**, **schede provider in alto cliccabili e riordinabili via trascinamento**, due nuovi provider integrati opzionali (**Xiaohongshu / 小红书** e **Muse**), sincronizzazione unidirezionale dei cookie di Xiaohongshu, un accesso a ChatGPT più fluido e i nomi visualizzati 豆包 / 元宝.

Hai bisogno di modelli fuori dalla lista integrata? Puoi aggiungere quasi qualsiasi sito di chat IA (`Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI`) o collegare API locali e cloud compatibili OpenAI (`Ollama` senza configurazione CORS, `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`) accanto ai pannelli integrati.

**Una finestra. Un prompt. Più risposte IA — affiancate.**

---

## Funzioni principali

### 🎯 Chiedi una volta, confronta tutto (con verifica dell'invio)

Invia un prompt dalla barra di input unificata fino a 12 pannelli selezionati contemporaneamente — scelti tra 16 provider integrati (15 chat IA più Google AI Mode) e qualsiasi sito IA o API personalizzati. **Send All** e **Fill** per il testo verificano la consegna pannello per pannello prima di svuotare la bozza condivisa: se un pannello fallisce, la bozza resta intatta e puoi riprovare solo i pannelli falliti.

### 📎 Caricamento unificato di documenti e immagini

Allega **PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG** e immagini una sola volta nella barra condivisa. Gli allegati seguono una verifica esplicita **Fill → Submit** con **Retry Failed** per pannello, saltano senza errori i pannelli che non supportano un tipo di file e inseriscono automaticamente i file di testo normale nei pannelli Custom API. Vedi la [Guida al caricamento di PDF e documenti](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/).

### 📐 22 layout e controlli dei pannelli nella finestra

Scegli tra **22 layout** che supportano fino a **12 pannelli** (`1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2`) con colonne ridimensionabili via trascinamento, più il pieno controllo dell'area di lavoro:
- **Muta / Escludi (solo sessione):** escludi temporaneamente un pannello da `Send All`, `Fill` e `Share` senza chiudere la conversazione.
- **Ingrandisci e ripristina:** espandi un pannello a schermo intero per leggere comodamente risposte lunghe e ripristina con un clic senza ricaricare.
- **Riordino senza perdite tramite trascinamento:** trascina le intestazioni dei pannelli per riordinarli usando `Element.prototype.moveBefore()` nativo di Chromium — iframe attivi e turni Custom API restano intatti senza ricaricare e si sincronizzano automaticamente con le impostazioni.
- **Passaggio in tempo reale tra scheda e finestra popup e più account Gemini:** passa da una scheda del browser a una finestra popup autonoma senza ricaricare le chat attive e cambia account Gemini (`/u/0`–`/u/9`) per pannello.
- **Cursore larghezza finestra 1×N (fork):** il selettore di layout aggiunge un cursore **Window width** (200–2000 px, passi di 10 px) e un pulsante **Reset**. Con larghezze ridotte i pannelli mantengono una larghezza fissa e scorrono orizzontalmente; fai doppio clic sul valore del cursore per ripristinare l'adattamento automatico.
- **Protezione dallo scorrimento orizzontale per layout stretti (fork):** solo lo scorrimento reale dell'utente muove la griglia — `focus()` / `scrollIntoView()` dall'iframe del pannello non salta più all'ultimo pannello dopo aver digitato o inviato, e il cambio di metodo di input con Shift o i clic sulla griglia non disattivano più la protezione.
- **Salto e riordino via trascinamento delle schede provider in alto (fork):** cliccare una scheda in alto salta al suo pannello e allinea il bordo sinistro alla griglia; trascina le schede per riordinare i pannelli, con spazio di scorrimento extra in coda così anche l'ultimo pannello può essere allineato a sinistra.

<p align="center">
  <img src="assets/screenshots/select-layout.png" alt="Selettore di layout di Panelize con 22 layout fino a 12 pannelli" width="600">
</p>

### 🧩 Siti IA personalizzati e API compatibili OpenAI

Aggiungi nuovi modelli e servizi senza attendere un aggiornamento dell'estensione:
- **Siti IA e Web UI self-hosted:** incolla URL come `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI`, `LibreChat` o `LobeChat` con autorizzazioni di runtime per sito (incluse le origini complementari di sincronizzazione cookie per i siti HTTPS quando servono per restare connessi) e supporto al compositore generico.
- **API compatibili OpenAI:** collega server locali (`Ollama` funziona senza configurazione CORS, `LM Studio`, `vLLM`) o endpoint cloud (`OpenRouter`, `DeepSeek API`, `OpenAI`) con rilevamento `/models` nelle impostazioni (cliccare **Load models** chiede il permesso per quell'origine prima di salvare e interroga il suo `/models` stessa origine inviando la chiave API se inserita), rendering Markdown/codice in streaming, allegati di immagini e file di testo e archiviazione delle chiavi API strettamente locale in `IndexedDB`.
- Vedi la [Guida alla configurazione di Custom AI e API](https://panelize.dev/guides/add-custom-ai-and-api/) per esempi passo per passo.

<p align="center">
  <img src="assets/screenshots/custom-hybrid.png" alt="Confronto ibrido di Panelize: sessione web ChatGPT, sito personalizzato Perplexity e API locale Ollama affiancati" width="800">
</p>

### 📸 Condividi il confronto come immagine

Trasforma qualsiasi confronto multi-modello in un'immagine pulita e condivisibile da copiare negli appunti o scaricare come PNG, con intestazione del prompt modificabile. Cattura la **Vista attuale** oppure unisci le **Risposte complete** dal tuo ultimo prompt in giù.

<p align="center">
  <img src="assets/screenshots/share-en.webp" alt="Esempio di immagine di confronto condivisa di Panelize con risposte di ChatGPT, Claude e Gemini affiancate" width="760">
</p>

### 📚 Libreria di prompt e chat temporanea

- **Libreria di prompt:** salva prompt riutilizzabili con categorie, tag, import/export JSON e variabili come `{topic}`.
- **Chat temporanea per tutti:** attiva la modalità incognito/temporanea con un clic sui provider integrati supportati (ChatGPT, Claude, Gemini, Grok, Yuanbao, Google AI Studio) e sui siti Custom Web AI (come Perplexity).

### 🔒 Privacy e autorizzazioni

- **Nessun server Panelize, nessun tracciamento, nessuna analisi:** l'estensione non ha backend di inoltro e non raccoglie telemetria. Tutto il codice sorgente è pubblico con licenza MIT.
- **Direttamente verso i provider scelti:** prompt e allegati vanno dal browser direttamente ai siti o agli endpoint API che selezioni, secondo le loro politiche sulla privacy e i loro termini.
- **Archiviazione gestita dal browser e chiavi API solo locali:** le preferenze supportate usano l'archiviazione del browser (e possono sincronizzarsi tramite Chrome Sync se attivo). Libreria di prompt e configurazioni dei provider personalizzati restano nell'archiviazione locale del browser. Le chiavi opzionali Custom API sono salvate **strettamente sul tuo dispositivo in `IndexedDB`** — mai sincronizzate tramite Chrome Sync, mai incluse negli export JSON e inviate solo negli header `Authorization: Bearer` all'URL configurato (e al suo endpoint `/models` stessa origine quando carichi i modelli nelle impostazioni).
- **Autorizzazioni host su richiesta e gestione trasparente dei cookie:** i provider integrati opzionali e i siti/API personalizzati richiedono autorizzazioni host di runtime solo quando li abiliti, li aggiungi o clicchi **Load models** (il rilevamento modelli prima del salvataggio accede a quell'origine API e interroga il suo `/models` stessa origine). Quando necessario per login o accesso API, i provider opzionali richiedono anche origini complementari (come `auth.qwen.ai` per Qwen Global, `alkalimakersuite-pa.clients6.google.com` per Google AI Studio, `http://chatglm.cn/*` per ChatGLM, e `http://` o wildcard del dominio padre `https://*.<domain>/*` / `http://*.<domain>/*` per la sincronizzazione cookie dei siti HTTPS su sottodomini non in hosting condiviso). `declarativeNetRequest` rimuove gli header che bloccano l'incorporamento (limitato alle pagine proprie di Panelize su Chrome 145+) e omette l'header `Origin` `chrome-extension://` nelle richieste Custom API così server locali come Ollama funzionano senza configurazione CORS manuale. L'autorizzazione `cookies` è usata strettamente in locale in due casi ristretti: allegare i cookie di sessione esistenti di `grok.com` alle connessioni WebSocket proprie di Grok `wss://grok.com/*` dalle schede Multi-Panel di primo livello (solo sessione) e conservare le tue scelte di consenso ai cookie di Grok; e rispecchiare in modo unidirezionale i cookie esistenti di primo livello non `HttpOnly` nella partizione CHIPS isolata dell'estensione per ChatGLM, i siti HTTPS aggiunti dall'utente e il provider opzionale Xiaohongshu di questo fork, così i pannelli incorporati restano connessi. I valori dei cookie non vengono salvati nelle impostazioni di Panelize e non vengono mai inviati a server gestiti da Panelize o a terzi non correlati. Questo fork viene caricato non pacchettizzato dai sorgenti e non esegue telemetria né chiamate backend. Vedi [PRIVACY.md](PRIVACY.md) per il dettaglio completo.

---

## Provider IA supportati

### Provider integrati (16: 15 chatbot IA + Google AI Mode)

Otto provider principali funzionano subito; otto provider integrati opzionali (`Qwen`, `Zhipu`, `Z.ai`, `Yuanbao`, `Google AI Studio`, Xiaohongshu, `Muse`) si attivano nelle **Impostazioni** con autorizzazioni host su richiesta.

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
    <td align="center"><strong>Google (AI Mode)</strong></td>
  </tr>
  <tr>
    <td align="center"><strong>Qwen (Cina)</strong><sup>*</sup></td>
    <td align="center"><strong>Qwen (Globale)</strong><sup>*</sup></td>
    <td align="center"><strong>Zhipu (Cina)</strong><sup>*</sup></td>
    <td align="center"><strong>Z.ai (Globale)</strong><sup>*</sup></td>
  </tr>
  <tr>
    <td align="center"><strong>元宝 (Yuanbao)</strong><sup>*</sup></td>
    <td align="center"><strong>Google AI Studio</strong><sup>*</sup></td>
    <td align="center"><strong>Xiaohongshu (小红书)</strong><sup>*</sup></td>
    <td align="center"><strong>Muse</strong><sup>*</sup></td>
  </tr>
</table>

<p align="center"><sub><sup>*</sup> Provider integrato opzionale — attivalo nelle impostazioni quando serve (richiede accesso solo alle origini necessarie, incluse le origini complementari di autenticazione/API/cookie). Xiaohongshu e Muse sono aggiunti da questo fork potenziato.</sub></p>

### 🔌 Siti IA personalizzati e API compatibili OpenAI

Aggiungi in **Impostazioni → Aggiungi IA personalizzata** (o clicca **Aggiungi IA personalizzata / Altri provider…** in qualsiasi menu `+` o `⇄` di un pannello):
- **Siti IA:** `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat` e altre app di chat web
- **Web UI locali / self-hosted:** `Open WebUI`, `LibreChat`, `LobeChat`, `Dify`, portali chat LAN/team
- **API compatibili OpenAI:** `Ollama` (senza configurazione CORS), `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`, `OpenAI` e qualsiasi servizio `/v1/chat/completions` — [Guida alla configurazione ↗](https://panelize.dev/guides/add-custom-ai-and-api/)

<p align="center">
  <img src="assets/screenshots/settings.png" alt="Impostazioni e gestione dei provider IA" width="700">
</p>

---

## Installazione

### Installazione manuale (questo fork — consigliata)

1. Scarica il codice sorgente da [questo repository](https://github.com/mazhenzhou1996/Panelize) (**Code → Download ZIP** o `git clone https://github.com/mazhenzhou1996/Panelize.git`)
2. Apri `chrome://extensions/` (o `edge://extensions/`)
3. Attiva la **«Modalità sviluppatore»**
4. Clicca **«Carica estensione non pacchettizzata»** e seleziona la cartella estratta (radice del repository)
5. Premi `Cmd/Ctrl + Shift + E` per aprire Panelize

### Chrome Web Store (originale upstream)

1. Visita la pagina [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
2. Clicca **«Add to Chrome»**
3. Premi `Cmd/Ctrl + Shift + E` per aprire Panelize

> La scheda Chrome Web Store è **l'originale upstream** e non include i miglioramenti di questo fork (cursore larghezza finestra, protezione scorrimento, provider Xiaohongshu / Muse, ecc.). Per questo fork usa l'installazione manuale qui sopra.

### Microsoft Edge Add-ons (originale upstream)

1. Visita la pagina [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)
2. Clicca **«Ottieni»**
3. Premi `Cmd/Ctrl + Shift + E` per aprire Panelize

> Anche la scheda Edge Add-ons è **l'originale upstream**. Per le funzioni descritte in questo README, carica questo repository come estensione non pacchettizzata.

> **Supporto browser:** Chrome e Microsoft Edge sono ufficialmente supportati tramite le schede upstream; questo fork e altri browser basati su Chromium (come Brave e Arc) possono caricare l'estensione non pacchettizzata. Una build per Firefox non è attualmente mantenuta.

<details>
<summary><strong>Installazione manuale (per sviluppatori)</strong></summary>

1. Clona questo fork: `git clone https://github.com/mazhenzhou1996/Panelize.git`
2. Apri `chrome://extensions/` (o `edge://extensions/`) e attiva la **«Modalità sviluppatore»**
3. Clicca **«Carica estensione non pacchettizzata»** e seleziona la radice del repository
4. Dopo `git pull`, clicca il pulsante **Ricarica** sulla scheda dell'estensione

</details>

---

## Avvio rapido

1. **Accedi ai tuoi account IA** — apri ChatGPT, Claude, Gemini, Doubao, Kimi, Xiaohongshu, ecc. in schede normali del browser e accedi come al solito
2. **Premi `Cmd/Ctrl + Shift + E`** — si apre l'area di lavoro di Panelize
3. **Scegli un layout (o aggiungi IA personalizzate)** — seleziona fino a 12 pannelli (nei layout 1×N trascina il cursore **Window width** per regolare la larghezza), oppure clicca `+` → **Aggiungi IA personalizzata / Altri provider…** per aggiungere Perplexity, Ollama, OpenRouter e altri
4. **Scrivi, allega file se serve e invia** — il prompt va a tutti i pannelli attivi (non mutati) insieme. Attiva provider opzionali come Xiaohongshu o Muse nelle impostazioni e approva il permesso del sito quando richiesto

---

## Scorciatoie da tastiera

| Azione | Scorciatoia |
|--------|----------|
| Apri Panelize | `Cmd/Ctrl + Shift + E` |
| Apri la libreria di prompt | `Cmd/Ctrl + Shift + L` |

Personalizza le scorciatoie su `chrome://extensions/shortcuts` (o `edge://extensions/shortcuts`).

---

## FAQ

**Come faccio la stessa domanda a ChatGPT, Claude e Gemini insieme?**
→ Installa questo fork come estensione non pacchettizzata, aprilo con `Cmd/Ctrl + Shift + E`, scegli provider e layout, scrivi il prompt e clicca **Send All**. Ogni risposta appare nel proprio pannello.

**Panelize è gratuito? Servono chiavi API?**
→ Sì, Panelize è gratuito e con licenza MIT. Non servono chiavi API per le chat IA integrate o i siti IA personalizzati: ogni pannello carica il sito ufficiale del provider con il tuo account normale (i piani a pagamento come ChatGPT Plus o Claude Pro funzionano come al solito). Le chiavi API servono solo se colleghi facoltativamente un endpoint cloud compatibile OpenAI (come OpenRouter o DeepSeek API), e server locali come Ollama non richiedono alcuna chiave.

**Posso inviare PDF e documenti a più modelli IA insieme?**
→ Sì. Allega PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG o immagini nella barra unificata. Gli allegati seguono una verifica esplicita **Fill → Submit** con **Retry Failed** per pannello, i pannelli non supportati vengono saltati senza errori e i file di testo sono inseriti nei pannelli Custom API. Vedi la [Guida al caricamento di PDF e documenti](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/).

**Posso mutare, ingrandire o riordinare i pannelli senza perdere le chat?**
→ Sì. Clicca **Muta** su un pannello per escluderlo da `Send All`, `Fill` e `Share` solo per la sessione attuale senza chiuderlo; clicca **Ingrandisci** per una vista a schermo intero senza ricaricare; trascina le intestazioni dei pannelli (e in questo fork anche le schede provider in alto) per riordinare senza perdite tramite `Element.prototype.moveBefore()` nativo di Chromium. Nei layout 1×N trascina il cursore **Window width** per regolare la larghezza.

**Posso aggiungere Perplexity, Ollama locale o altri siti IA?**
→ Sì. Apri **Impostazioni → Aggiungi IA personalizzata** (o clicca **Aggiungi IA personalizzata / Altri provider…** nel menu `+` / `⇄`) e scegli **Sito IA**, **Web locale / self-hosted** o **API compatibile OpenAI**. Vedi la [Guida alla configurazione di Custom AI e API](https://panelize.dev/guides/add-custom-ai-and-api/).

**Perché Panelize chiede `cookies` e autorizzazioni sugli header?**
→ Panelize usa `declarativeNetRequest` per rimuovere gli header che bloccano l'incorporamento (limitato alle pagine proprie di Panelize su Chrome 145+) così i siti dei provider si caricano nei pannelli, e per omettere l'header `Origin` dell'estensione nelle richieste Custom API così API locali come Ollama funzionano. L'API `cookies` è usata strettamente in locale in due casi ristretti: allegare i cookie di sessione esistenti di `grok.com` alle connessioni WebSocket proprie di Grok `wss://grok.com/*` dalle schede Multi-Panel di primo livello (solo sessione) e conservare le scelte di consenso ai cookie di Grok; e rispecchiare in modo unidirezionale i cookie esistenti di primo livello non `HttpOnly` nella partizione CHIPS isolata dell'estensione per ChatGLM, i siti HTTPS aggiunti dall'utente e il provider opzionale Xiaohongshu di questo fork. I valori dei cookie non vengono salvati nelle impostazioni di Panelize e non vengono inviati a server Panelize o a terzi non correlati. Leggi la tabella completa delle autorizzazioni in [PRIVACY.md](PRIVACY.md).

**Usare Panelize viola i Termini di servizio dei provider IA?**
→ Panelize è un progetto open source indipendente e non è affiliato né approvato da alcun provider IA. Apre il sito ufficiale di ciascun provider nel browser con il tuo login e invia prompt solo quando avvii l'invio. I termini di servizio variano tra provider e possono cambiare: controlla quelli dei servizi che usi, non possiamo garantire come li interpreterà un terzo.

**In cosa Panelize è diverso da ChatHub o ChatALL?**
→ ChatHub e ChatALL mettono molti modelli dietro un'unica interfaccia chat. Panelize mostra il vero sito di ogni provider, così mantieni i tuoi piani, selettori di modello e cronologia delle chat — e puoi anche mescolare siti IA personalizzati e pannelli API compatibili OpenAI. Vedi [Panelize vs ChatHub](https://panelize.dev/alternatives/chathub/).

**In cosa questo fork potenziato è diverso dal Panelize upstream?**
→ Mantiene tutte le funzioni upstream e aggiunge un cursore larghezza finestra 1×N (200–2000 px), protezione dallo scorrimento orizzontale nei layout stretti, salto e trascinamento delle schede provider in alto, provider opzionali Xiaohongshu e Muse con sincronizzazione unidirezionale dei cookie di Xiaohongshu, un accesso a ChatGPT più fluido nel pannello e i nomi visualizzati 豆包 / 元宝. È un fork della community personale basato su Panelize 2.4.x; i problemi legati solo alle modifiche del fork vanno nelle [Issue di questo repository](https://github.com/mazhenzhou1996/Panelize/issues).

## Risoluzione dei problemi

**Il provider IA mostra la pagina di accesso?**
→ Accedi prima a quel provider in una scheda normale del browser, poi aggiorna Panelize. Per ChatGPT, questo fork consente anche alle pagine di accesso `auth.openai.com` di caricarsi direttamente nel pannello.

**Le scorciatoie non funzionano?**
→ Controlla eventuali conflitti su `chrome://extensions/shortcuts` (o `edge://extensions/shortcuts`).

**Qwen (Globale) sembra disconnesso dopo l'accesso?**
→ Nelle impostazioni attiva Qwen (Globale) e approva l'accesso sia a `chat.qwen.ai` sia a `auth.qwen.ai`, poi ricarica il pannello. Se Qwen ha già invalidato la sessione, accedi di nuovo prima sul suo sito.

**Xiaohongshu o Muse manca o sembra disconnesso?**
→ Apri **Impostazioni → Provider IA**, attiva il provider e approva il permesso del sito, poi ricarica Panelize. Per Xiaohongshu, accedi prima su `xiaohongshu.com` in una scheda normale affinché i cookie esistenti di primo livello non `HttpOnly` possano essere rispecchiati in modo unidirezionale nella sessione isolata del pannello. Se il pannello resta disconnesso, aggiornalo una volta dopo aver effettuato l'accesso sul sito principale.

**Serve altro aiuto?**
→ [Apri una issue](https://github.com/mazhenzhou1996/Panelize/issues) per problemi del fork, oppure controlla le [issue upstream](https://github.com/Manho/Panelize/issues) per argomenti generali.

---

## Sviluppo e test

```bash
npm install
npx playwright install chromium   # browser usato dalle suite e2e e live
```

| Comando | Cosa esegue |
| --- | --- |
| `npm test` | Test unitari e di integrazione (Vitest + happy-dom) |
| `npm run test:e2e` | Test e2e dell'estensione: estensione reale contro siti fittizi locali, headless e in parallelo |
| `npm run test:e2e:headed` | Lo stesso con finestre visibili per il debug (o `PANELIZE_E2E_HEADED=1`) |
| `npm run test:live:login` | Apre il profilo dei test live in una finestra normale per accedere ai provider |
| `npm run test:live` | Smoke check contro i siti reali dei provider (manuale, fuori dalla CI) |

### Test smoke live

La suite live intercetta cambiamenti dei siti dei provider che i fixture non possono coprire. Per ogni provider apre la vera pagina multi-panel, digita nell'input unificato e preme **Fill**. Poi verifica che il testo sia arrivato nel compositore del provider e che i selettori di invio e nuova chat corrispondano ancora. Senza `PANELIZE_LIVE_SEND` svuota il compositore e ricarica il pannello per confermare che nessun testo di test resti come bozza salvata. Un provider il cui compositore contiene già una tua bozza viene saltato, quindi il test non tocca mai il tuo testo.

1. Esegui `npm run test:live:login` e accedi a ogni provider. Se un pannello sembra ancora disconnesso, accedi dentro quel pannello nella scheda multi-panel, perché gli iframe dei pannelli usano archiviazione partizionata. Chiudi il browser quando hai finito (Cmd+Q su macOS); con più di 12 provider si apre il lotto successivo. Gli accessi restano nel profilo, quindi è un passaggio una tantum.
2. Esegui `npm run test:live`, idealmente prima di ogni rilascio. Per impostazione predefinita apre una finestra visibile, perché diversi siti bloccano i browser headless.
3. In caso di errore vengono salvati uno screenshot e l'HTML del frame del provider in `test-results/live/`.

| Variabile | Predefinito | Significato |
| --- | --- | --- |
| `PANELIZE_LIVE_PROFILE` | `~/.panelize-live-profile` | Cartella del profilo che conserva gli accessi |
| `PANELIZE_LIVE_PROVIDERS` | tutti i provider | ID separati da virgola, es. `chatgpt,doubao` |
| `PANELIZE_LIVE_SEND` | disattivato | `1` invia davvero il prompt, consumando la quota del provider |
| `PANELIZE_LIVE_HEADLESS` | disattivato | `1` esegue senza interfaccia; possibili challenge Cloudflare su alcuni siti |

---

## Contributi

Hai trovato un bug? Hai un'idea? I contributi sono benvenuti:
- 🐛 Segnala bug tramite [GitHub Issues](https://github.com/mazhenzhou1996/Panelize/issues)
- 💡 Proponi funzionalità
- 🌍 Aiuta a tradurre in altre lingue
- 🔧 Invia pull request

Le correzioni valide anche per il progetto originale possono essere inviate anche a [Manho/Panelize](https://github.com/Manho/Panelize).

---

## Supporto

Panelize è gratuito e open source. Se questo fork ti fa risparmiare tempo, puoi mettere una ⭐ a [questo repository](https://github.com/mazhenzhou1996/Panelize) per aiutare altri a trovarlo, oppure [offrire un caffè all'autore upstream ↗](https://www.creem.io/product/prod_251L781OFoY218MIE84jx1) per sostenere lo sviluppo del progetto originale.

---

## Licenza

MIT License — dettagli in [LICENSE](LICENSE).

---

<p align="center">
  <strong>Open source e trasparente per design</strong><br>
  Available in 10 languages
</p>

<p align="center">
  <sub>Per chiunque sia stanco di cambiare scheda tra gli assistenti IA.</sub>
</p>