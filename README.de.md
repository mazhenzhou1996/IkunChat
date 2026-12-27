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
  <img src="assets/screenshots/promo-en.gif" alt="Panelize-Demo: ChatGPT, Claude, Gemini und DeepSeek gleichzeitig fragen und Antworten nebeneinander vergleichen" width="800">
  <br>
  <a href="https://youtu.be/kCRXBVeXbrA">▶ HD-Video ansehen</a> · <a href="https://panelize.dev">🌐 panelize.dev</a> · <a href="https://mazhenzhou1996.github.io/Panelize/de.html">🌐 Showcase des erweiterten Forks</a>
</p>

<p align="center">
  <strong>Schluss mit Tab-Wechseln. Vergleiche KI-Antworten Seite an Seite.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
  <img src="https://img.shields.io/badge/type-unpacked%20enhanced%20fork-0B7285" alt="Unpacked enhanced fork">
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/Quellcode%20auf%20GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Quellcode auf GitHub"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/de.html"><img src="https://img.shields.io/badge/Showcase%20öffnen-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Showcase des erweiterten Forks öffnen"></a>
</p>

<p align="center">
  <sub>Persönlicher erweiterter Fork von Panelize 2.4.x · 16 integrierte Anbieter · Kostenlos &amp; MIT-lizenziert · Keine API-Schlüssel nötig</sub><br>
  <sub>Wenn Panelize dir Zeit spart, hilft ein ⭐ auf GitHub anderen, es zu finden.</sub>
</p>

> Dieses Repository ist ein **persönlicher erweiterter Fork** des Open-Source-Projekts [Manho/Panelize](https://github.com/Manho/Panelize) und ergänzt Verbesserungen für die lokale Nutzung auf Basis von 2.4.x. Die Chrome Web Store- und Microsoft Edge Add-ons-Einträge enthalten das **Original der Upstream-Autoren** und **nicht** diese Änderungen. Um alles unten Beschriebene zu nutzen, lade diesen Fork als entpackte Erweiterung.

---

## Warum Panelize?

Panelize ist eine kostenlose Open-Source-Erweiterung für Chrome und Microsoft Edge. Sie sendet eine Eingabe – samt Bildern oder Dokumenten – gleichzeitig an ChatGPT, Claude, Gemini, Grok, DeepSeek, Doubao, Kimi, Yuanbao, Xiaohongshu und andere KI-Assistenten und zeigt jede Antwort nebeneinander in einem Fenster. Die integrierten Panels laden die echten Websites der Anbieter mit deinem bestehenden Login – API-Schlüssel oder Zusatz-Abos sind nicht nötig.

Dieser erweiterte Fork behält den gesamten Funktionsumfang des Originals und ergänzt einen **Fensterbreiten-Regler für 1×N-Layouts**, einen **Schutz vor horizontalem Scrollen in schmalen Layouts**, **klickbare und per Drag-and-drop sortierbare Anbieter-Tabs oben**, zwei neue optionale integrierte Anbieter (**Xiaohongshu / 小红书** und **Muse**), eine einseitige Xiaohongshu-Cookie-Synchronisierung, einen reibungsloseren ChatGPT-Login sowie die Anzeigenamen 豆包 / 元宝.

Modelle außerhalb der integrierten Liste? Du kannst fast jede KI-Chat-Website (`Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI`) oder lokale und Cloud-OpenAI-kompatible APIs (`Ollama` ohne CORS-Einrichtung, `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`) direkt neben den integrierten Panels hinzufügen.

**Ein Fenster. Eine Eingabe. Mehrere KI-Antworten – Seite an Seite.**

---

## Funktionen im Überblick

### 🎯 Einmal fragen, alles vergleichen (mit Zustellprüfung)

Sende eine Eingabe aus der gemeinsamen Eingabeleiste an bis zu 12 ausgewählte Panels gleichzeitig – wählbar aus 16 integrierten Anbietern (15 KI-Chatbots plus Google AI Mode) und beliebigen eigenen KI-Websites oder APIs. **Send All** und **Fill** für Text prüfen die Zustellung pro Panel, bevor der gemeinsame Entwurf geleert wird – schlägt ein Panel fehl, bleibt dein Entwurf erhalten und du kannst nur die fehlgeschlagenen Panels erneut senden.

### 📎 Einheitlicher Dokument- und Bild-Upload

Hänge **PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG** und Bilder einmal in der gemeinsamen Eingabeleiste an. Anhänge durchlaufen einen expliziten **Fill → Submit**-Prüfschritt mit **Retry Failed** pro Panel, nicht unterstützte Panels werden sauber übersprungen, und reine Textdateien werden für Custom-API-Panels automatisch eingebettet. Mehr dazu im [PDF- & Dokument-Upload-Guide](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/).

### 📐 22 Layouts & Panel-Steuerung im Fenster

Wähle aus **22 Layouts** mit bis zu **12 Panels** (`1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2`) mit per Drag-and-drop anpassbaren Spaltenbreiten und voller Steuerung im Fenster:
- **Stummschalten / Ausschließen (nur Sitzung):** Ein Panel vorübergehend aus `Send All`, `Fill` und `Share` ausschließen, ohne den Chat zu schließen.
- **Maximieren & Wiederherstellen:** Ein Panel über das ganze Fenster legen, um lange Antworten bequem zu lesen, und mit einem Klick ohne Neuladen wiederherstellen.
- **Verlustfreie Drag-and-drop-Sortierung:** Panel-Header ziehen zum Sortieren – über Chromium-natives `Element.prototype.moveBefore()` bleiben Live-iframes und Custom-API-Züge ohne Neuladen erhalten und werden automatisch mit den Einstellungen synchronisiert.
- **Live-Wechsel Tab / Popup & mehrere Gemini-Konten:** Ohne Neuladen zwischen Browser-Tab und eigenständigem Popup-Fenster wechseln und pro Panel das Gemini-Konto (`/u/0`–`/u/9`) wechseln.
- **1×N-Fensterbreiten-Regler (Fork):** Die Layout-Auswahl erhält einen **Window width**-Regler (200–2000 px, 10-px-Schritte) und eine **Reset**-Schaltfläche. Bei schmalen Breiten behalten Panels ihre feste Breite und scrollen horizontal; Doppelklick auf den Reglerwert stellt die automatische Breite wieder her.
- **Horizontaler Scroll-Schutz für schmale Layouts (Fork):** Nur echtes Scrollen durch dich bewegt das Raster – `focus()` / `scrollIntoView()` aus einem Panel-iframe springt nach Tippen oder Senden nicht mehr zum letzten Panel, und Shift-basierte IME-Umschaltung oder Klicks ins Raster heben den Schutz nicht mehr auf.
- **Anbieter-Tabs oben: Sprung & Drag-and-drop (Fork):** Ein Klick auf einen Anbieter-Tab springt zu seinem Panel und richtet dessen linke Kante am Raster aus; Tabs lassen sich ziehen, um Panels neu zu ordnen, mit zusätzlichem Scrollraum am Ende, sodass auch das letzte Panel linksbündig ausgerichtet werden kann.

<p align="center">
  <img src="assets/screenshots/select-layout.png" alt="Panelize-Layoutauswahl mit 22 Layouts für bis zu 12 Panels" width="600">
</p>

### 🧩 Eigene KI-Websites & OpenAI-kompatible APIs

Füge neue Modelle und Dienste hinzu, ohne auf ein Erweiterungs-Update zu warten:
- **KI-Websites & selbst gehostete Web-UIs:** URLs wie `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI`, `LibreChat` oder `LobeChat` einfügen – mit Laufzeitberechtigungen pro Website (inklusive begleitender Cookie-Sync-Ursprünge für HTTPS-Seiten, falls zum Angemeldetbleiben nötig) und generischer Eingabefeld-Unterstützung.
- **OpenAI-kompatible APIs:** Lokale Server (`Ollama` läuft ohne CORS-Einrichtung sofort, `LM Studio`, `vLLM`) oder Cloud-Endpunkte (`OpenRouter`, `DeepSeek API`, `OpenAI`) verbinden – mit `/models`-Erkennung in den Einstellungen (**Load models** fragt vor dem Speichern die Berechtigung dieses Ursprungs ab und ruft dessen gleichursprüngliches `/models` mit deinem API-Schlüssel auf), Streaming-Markdown/Code-Darstellung, Bild- und Textdatei-Anhängen und strikt lokalem API-Schlüssel-Speicher in `IndexedDB`.
- Schritt-für-Schritt-Beispiele im [Custom-AI-&-API-Setup-Guide](https://panelize.dev/guides/add-custom-ai-and-api/).

<p align="center">
  <img src="assets/screenshots/custom-hybrid.png" alt="Panelize-Hybridvergleich: ChatGPT-Websitzung, eigene Perplexity-Website und lokale Ollama-API nebeneinander" width="800">
</p>

### 📸 Vergleich als Bild teilen

Verwandle jeden Multi-Modell-Vergleich in ein sauberes, teilbares Bild – in die Zwischenablage kopieren oder als PNG herunterladen, inklusive bearbeitbarer Prompt-Überschrift. Erfasse die **aktuelle Ansicht** oder füge **vollständige Antworten** ab deiner letzten Eingabe nach unten zusammen.

<p align="center">
  <img src="assets/screenshots/share-en.webp" alt="Beispiel eines geteilten Panelize-Vergleichsbilds mit ChatGPT-, Claude- und Gemini-Antworten nebeneinander" width="760">
</p>

### 📚 Prompt-Bibliothek & temporärer Chat

- **Prompt-Bibliothek:** Wiederverwendbare Prompts mit Kategorien, Tags, JSON-Import/-Export und Variablen wie `{topic}` speichern.
- **Temporärer Chat für alle:** In unterstützten integrierten Anbietern (ChatGPT, Claude, Gemini, Grok, Yuanbao, Google AI Studio) und Custom-Web-AI-Seiten (wie Perplexity) mit einem Klick in den Inkognito-/Temporärmodus wechseln.

### 🔒 Datenschutz & Berechtigungen

- **Kein Panelize-Server, kein Tracking, keine Analyse:** Die Erweiterung hat kein Backend als Vermittler und sammelt keine Telemetrie. Der gesamte Quellcode ist unter der MIT-Lizenz öffentlich.
- **Direkt zu deinen Anbietern:** Prompts und Anhänge gehen direkt aus deinem Browser an die gewählten KI-Websites oder API-Endpunkte – nach deren eigenen Datenschutzrichtlinien und Bedingungen.
- **Vom Browser verwalteter Speicher & ausschließlich lokale API-Schlüssel:** Unterstützte Einstellungen nutzen den Browser-Speicher (und können bei aktiviertem Chrome Sync darüber synchronisiert werden). Prompt-Bibliothek und eigene Anbieterkonfigurationen bleiben im lokalen Browser-Speicher. Optionale Custom-API-Schlüssel werden **strikt lokal auf deinem Gerät in `IndexedDB`** gespeichert – nie über Chrome Sync synchronisiert, nie in JSON-Exporten enthalten und nur im `Authorization: Bearer`-Header an deine konfigurierte Endpunkt-URL gesendet (sowie an deren gleichursprüngliches `/models` beim Laden von Modellen in den Einstellungen).
- **Host-Berechtigungen bei Bedarf & transparente Cookie-Behandlung:** Optionale integrierte Anbieter und eigene Websites/APIs fordern Laufzeit-Host-Berechtigungen erst bei Aktivierung, Hinzufügen oder Klick auf **Load models** an (die Modellerkennung vor dem Speichern greift auf diesen API-Ursprung zu und fragt dessen `/models` ab). Wo für Login oder API-Zugriff nötig, fordern optionale Anbieter auch Begleitursprünge an (z. B. `auth.qwen.ai` für Qwen Global, `alkalimakersuite-pa.clients6.google.com` für Google AI Studio, `http://chatglm.cn/*` für ChatGLM und `http://` bzw. Wildcard der übergeordneten Domain `https://*.<domain>/*` / `http://*.<domain>/*` für Cookie-Sync von HTTPS-Websites auf Subdomains ohne Shared Hosting). `declarativeNetRequest` entfernt Header, die das Einbetten blockieren (auf Chrome 145+ auf Panelize-eigene Seiten beschränkt), und lässt den `chrome-extension://`-`Origin`-Header bei Custom-API-Anfragen weg, damit lokale Server wie Ollama ohne manuelle CORS-Konfiguration funktionieren. Die `cookies`-Berechtigung wird strikt lokal nur in zwei engen Fällen genutzt: um bestehende `grok.com`-Sitzungs-Cookies an Groks eigene `wss://grok.com/*`-WebSocket-Verbindungen aus übergeordneten Multi-Panel-Tabs anzuhängen (nur Sitzung) und deine Grok-Cookie-Zustimmungen zu erhalten, sowie um bestehende übergeordnete Nicht-`HttpOnly`-Cookies einseitig in die isolierte CHIPS-Partition der Erweiterung für ChatGLM, selbst hinzugefügte HTTPS-Websites und den optionalen Xiaohongshu-Anbieter dieses Forks zu spiegeln, damit eingebettete Panels angemeldet bleiben. Cookie-Werte werden nicht in Panelize-Einstellungen gespeichert und nie an von Panelize betriebene Server oder unbeteiligte Dritte gesendet. Dieser Fork wird entpackt aus dem Quellcode geladen und führt keine Telemetrie- oder Backend-Aufrufe aus. Die vollständige Übersicht steht in [PRIVACY.md](PRIVACY.md).

---

## Unterstützte KI-Anbieter

### Integrierte Anbieter (16 — 15 KI-Chatbots + Google AI Mode)

Acht Kernanbieter funktionieren sofort; acht optionale integrierte Anbieter (`Qwen`, `Zhipu`, `Z.ai`, `Yuanbao`, `Google AI Studio`, Xiaohongshu, `Muse`) lassen sich in den **Einstellungen** mit Host-Berechtigungen bei Bedarf aktivieren.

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
    <td align="center"><strong>Qwen (China)</strong><sup>*</sup></td>
    <td align="center"><strong>Qwen (Global)</strong><sup>*</sup></td>
    <td align="center"><strong>Zhipu (China)</strong><sup>*</sup></td>
    <td align="center"><strong>Z.ai (Global)</strong><sup>*</sup></td>
  </tr>
  <tr>
    <td align="center"><strong>元宝 (Yuanbao)</strong><sup>*</sup></td>
    <td align="center"><strong>Google AI Studio</strong><sup>*</sup></td>
    <td align="center"><strong>Xiaohongshu (小红书)</strong><sup>*</sup></td>
    <td align="center"><strong>Muse</strong><sup>*</sup></td>
  </tr>
</table>

<p align="center"><sub><sup>*</sup> Optionaler integrierter Anbieter — bei Bedarf in den Einstellungen aktivieren (fordert nur die benötigten Ursprünge an, inklusive begleitender Auth-/API-/Cookie-Ursprünge). Xiaohongshu und Muse wurden von diesem erweiterten Fork hinzugefügt.</sub></p>

### 🔌 Eigene KI-Websites & OpenAI-kompatible APIs

Hinzufügen unter **Einstellungen → Eigene KI hinzufügen** (oder **Eigene KI hinzufügen / Weitere Anbieter…** im `+`- oder `⇄`-Panelmenü):
- **KI-Websites:** `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat` und weitere Web-Chat-Apps
- **Lokale / selbst gehostete Web-UIs:** `Open WebUI`, `LibreChat`, `LobeChat`, `Dify`, LAN-/Team-Chatportale
- **OpenAI-kompatible APIs:** `Ollama` (ohne CORS-Einrichtung), `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`, `OpenAI` und jeder `/v1/chat/completions`-Dienst — [Setup-Guide ↗](https://panelize.dev/guides/add-custom-ai-and-api/)

<p align="center">
  <img src="assets/screenshots/settings.png" alt="Einstellungen und KI-Anbieter-Verwaltung" width="700">
</p>

---

## Installation

### Manuelle Installation (dieser Fork — empfohlen)

1. Lade den Quellcode aus [diesem Repository](https://github.com/mazhenzhou1996/Panelize) herunter (**Code → Download ZIP** oder `git clone https://github.com/mazhenzhou1996/Panelize.git`)
2. Öffne `chrome://extensions/` (oder `edge://extensions/`)
3. Aktiviere den **„Entwicklermodus“**
4. Klicke auf **„Entpackte Erweiterung laden“** und wähle den entpackten Ordner (Repository-Wurzel)
5. Drücke `Cmd/Ctrl + Shift + E`, um Panelize zu öffnen

### Chrome Web Store (Original der Upstream-Autoren)

1. Öffne die [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)-Seite
2. Klicke auf **„Add to Chrome“**
3. Drücke `Cmd/Ctrl + Shift + E`, um Panelize zu öffnen

> Der Chrome-Web-Store-Eintrag ist das **Original der Upstream-Autoren** und enthält nicht die Verbesserungen dieses Forks (Fensterbreiten-Regler, Scroll-Schutz, Xiaohongshu-/Muse-Anbieter usw.). Nutze für diesen Fork die manuelle Installation oben.

### Microsoft Edge Add-ons (Original der Upstream-Autoren)

1. Öffne die [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)-Seite
2. Klicke auf **„Abrufen“**
3. Drücke `Cmd/Ctrl + Shift + E`, um Panelize zu öffnen

> Auch der Edge-Add-ons-Eintrag ist das **Original**. Für die in diesem README beschriebenen Funktionen lade dieses Repository als entpackte Erweiterung.

> **Browser-Unterstützung:** Chrome und Microsoft Edge werden über die Upstream-Store-Einträge offiziell unterstützt; dieser Fork und andere Chromium-basierte Browser (z. B. Brave und Arc) können die entpackte Erweiterung laden. Ein Firefox-Build wird derzeit nicht gepflegt.

<details>
<summary><strong>Manuelle Installation (für Entwickler)</strong></summary>

1. Klone diesen Fork: `git clone https://github.com/mazhenzhou1996/Panelize.git`
2. Öffne `chrome://extensions/` (oder `edge://extensions/`) und aktiviere den **„Entwicklermodus“**
3. Klicke auf **„Entpackte Erweiterung laden“** und wähle die Repository-Wurzel
4. Nach `git pull` klicke auf **Neu laden** in der Erweiterungskarte

</details>

---

## Schnellstart

1. **Bei deinen KI-Konten anmelden** — ChatGPT, Claude, Gemini, Doubao, Kimi, Xiaohongshu usw. in normalen Browser-Tabs öffnen und wie gewohnt anmelden
2. **`Cmd/Ctrl + Shift + E` drücken** — öffnet den Panelize-Arbeitsbereich
3. **Layout wählen (oder eigene KIs hinzufügen)** — bis zu 12 Panels wählen (in 1×N-Layouts mit dem Regler **Window width** die Panelbreite einstellen) oder über `+` → **Eigene KI hinzufügen / Weitere Anbieter…** Perplexity, Ollama, OpenRouter und mehr hinzufügen
4. **Tippen, bei Bedarf Dateien anhängen und senden** — deine Eingabe geht an alle aktiven (nicht stummgeschalteten) Panels. Optionale Anbieter wie Xiaohongshu oder Muse in den Einstellungen aktivieren und die angefragte Website-Berechtigung bestätigen

---

## Tastenkürzel

| Aktion | Kürzel |
|--------|----------|
| Panelize öffnen | `Cmd/Ctrl + Shift + E` |
| Prompt-Bibliothek öffnen | `Cmd/Ctrl + Shift + L` |

Kürzel anpassen unter `chrome://extensions/shortcuts` (oder `edge://extensions/shortcuts`).

---

## FAQ

**Wie stelle ich ChatGPT, Claude und Gemini gleichzeitig dieselbe Frage?**
→ Installiere diesen Fork als entpackte Erweiterung, öffne ihn mit `Cmd/Ctrl + Shift + E`, wähle Anbieter und Layout, gib deinen Prompt ein und klicke auf **Send All**. Jede Antwort erscheint in ihrem eigenen Panel.

**Ist Panelize kostenlos? Brauche ich API-Schlüssel?**
→ Ja, Panelize ist kostenlos und MIT-lizenziert. Für integrierte KI-Chats und eigene KI-Websites sind keine API-Schlüssel nötig: Jedes Panel lädt die offizielle Website mit deinem normalen Konto (kostenpflichtige Tarife wie ChatGPT Plus oder Claude Pro funktionieren normal). API-Schlüssel brauchst du nur, wenn du optional einen Cloud-OpenAI-kompatiblen API-Endpunkt (z. B. OpenRouter oder DeepSeek API) verbindest; lokale Server wie Ollama benötigen gar keinen Schlüssel.

**Kann ich PDFs und Dokumente gleichzeitig an mehrere KI-Modelle senden?**
→ Ja. Hänge PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG oder Bilder in der gemeinsamen Leiste an. Anhänge folgen einer expliziten **Fill → Submit**-Vorschauprüfung mit **Retry Failed** pro Panel, nicht unterstützte Panels werden sauber übersprungen und Textdateien für Custom-API-Panels eingebettet. Siehe [PDF- & Dokument-Upload-Guide](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/).

**Kann ich Panels stummschalten, maximieren oder neu sortieren, ohne Chats zu verlieren?**
→ Ja. Klicke auf **Stummschalten** eines Panels, um es in der aktuellen Sitzung aus `Send All`, `Fill` und `Share` auszuschließen, ohne den Chat zu schließen; **Maximieren** liefert eine Vollfensteransicht ohne Neuladen; Panel-Header (in diesem Fork auch die oberen Anbieter-Tabs) lassen sich per Chromium-nativem `Element.prototype.moveBefore()` verlustfrei verschieben. In 1×N-Layouts stellst du die Panelbreite mit dem **Window width**-Regler ein.

**Kann ich Perplexity, lokales Ollama oder andere KI-Websites hinzufügen?**
→ Ja. Öffne **Einstellungen → Eigene KI hinzufügen** (oder **Eigene KI hinzufügen / Weitere Anbieter…** im `+`-/`⇄`-Panelmenü) und wähle **KI-Website**, **Lokales / selbst gehostetes Web** oder **OpenAI-kompatible API**. Siehe [Custom-AI-&-API-Setup-Guide](https://panelize.dev/guides/add-custom-ai-and-api/).

**Warum fordert Panelize `cookies` und Header-Berechtigungen an?**
→ Panelize nutzt `declarativeNetRequest`, um einbettungsblockierende Header zu entfernen (auf Chrome 145+ auf eigene Panelize-Seiten beschränkt), damit Anbieter-Websites in Panels laden, und lässt den `Origin`-Header der Erweiterung bei Custom-API-Anfragen weg, damit lokale APIs wie Ollama funktionieren. Die `cookies`-API wird strikt lokal in zwei engen Fällen verwendet: Anhängen bestehender `grok.com`-Sitzungs-Cookies an Groks eigene `wss://grok.com/*`-WebSocket-Verbindungen aus übergeordneten Multi-Panel-Tabs (nur Sitzung) plus Erhalt deiner Grok-Cookie-Zustimmung; sowie einseitiges Spiegeln bestehender übergeordneter Nicht-`HttpOnly`-Cookies in die isolierte CHIPS-Partition der Erweiterung für ChatGLM, selbst hinzugefügte HTTPS-Websites und den optionalen Xiaohongshu-Anbieter dieses Forks. Cookie-Werte werden nicht in Panelize-Einstellungen gespeichert und nie an Panelize-Server oder unbeteiligte Dritte gesendet. Die vollständige Berechtigungstabelle steht in [PRIVACY.md](PRIVACY.md).

**Verstößt die Nutzung von Panelize gegen die Nutzungsbedingungen der KI-Anbieter?**
→ Panelize ist ein unabhängiges Open-Source-Projekt und weder mit KI-Anbietern verbunden noch von ihnen unterstützt. Es öffnet die offiziellen Websites mit deinem eigenen Login im Browser und übermittelt Prompts nur, wenn du sendest. Da sich Nutzungsbedingungen unterscheiden und ändern können, prüfe die Bedingungen der Dienste, die du nutzt – wir können nicht garantieren, wie Dritte sie auslegen.

**Wie unterscheidet sich Panelize von ChatHub oder ChatALL?**
→ ChatHub und ChatALL stecken viele Modelle hinter einer einheitlichen Chat-Oberfläche. Panelize zeigt die echten Websites der Anbieter, sodass du deine Tarife, Modellauswahl und Chatverläufe behältst – und gleichzeitig eigene KI-Websites und OpenAI-kompatible API-Panels mischen kannst. Siehe [Panelize vs ChatHub](https://panelize.dev/alternatives/chathub/).

**Wie unterscheidet sich dieser erweiterte Fork vom Original Panelize?**
→ Er behält den gesamten Funktionsumfang des Originals und ergänzt einen 1×N-Fensterbreiten-Regler (200–2000 px), einen horizontalen Scroll-Schutz für schmale Layouts, Sprung und Drag-and-drop der oberen Anbieter-Tabs, optionale Xiaohongshu- und Muse-Anbieter mit einseitigem Xiaohongshu-Cookie-Sync, einen reibungsloseren ChatGPT-Login im Panel sowie die Anzeigenamen 豆包 / 元宝. Es ist ein persönlicher Community-Fork auf Basis von Panelize 2.4.x; Probleme nur zu Fork-Änderungen gehören in die [Issues dieses Repositories](https://github.com/mazhenzhou1996/Panelize/issues).

## Fehlerbehebung

**KI-Anbieter zeigt eine Anmeldeseite?**
→ Melde dich zuerst in einem normalen Browser-Tab bei diesem Anbieter an und aktualisiere dann Panelize. Für ChatGPT erlaubt dieser Fork außerdem, dass `auth.openai.com`-Anmeldeseiten direkt im Panel laden.

**Tastenkürzel funktionieren nicht?**
→ Prüfe Konflikte unter `chrome://extensions/shortcuts` (oder `edge://extensions/shortcuts`).

**Qwen (Global) wirkt nach dem Anmelden abgemeldet?**
→ Aktiviere in den Einstellungen Qwen (Global), erlaube den Zugriff auf `chat.qwen.ai` und `auth.qwen.ai` und lade das Panel neu. Falls Qwen die Sitzung bereits ungültig gemacht hat, melde dich zuerst erneut auf der Website an.

**Xiaohongshu oder Muse fehlt oder wirkt abgemeldet?**
→ Öffne **Einstellungen → KI-Anbieter**, aktiviere den Anbieter, bestätige die Website-Berechtigung und lade Panelize neu. Melde dich für Xiaohongshu zuerst in einem normalen Tab auf `xiaohongshu.com` an, damit bestehende übergeordnete Nicht-`HttpOnly`-Cookies einseitig in die isolierte Sitzung des Panels gespiegelt werden können. Wirkt das Panel weiterhin abgemeldet, aktualisiere es einmal nach der Anmeldung auf der Hauptseite.

**Brauchst du weitere Hilfe?**
→ [Issue eröffnen](https://github.com/mazhenzhou1996/Panelize/issues) für Fork-Probleme oder [Upstream-Issues](https://github.com/Manho/Panelize/issues) für allgemeine Themen.

---

## Entwicklung und Tests

```bash
npm install
npx playwright install chromium   # Browser für E2E- und Live-Suites
```

| Befehl | Was er ausführt |
| --- | --- |
| `npm test` | Unit- und Integrationstests (Vitest + happy-dom) |
| `npm run test:e2e` | Erweiterungs-E2E-Tests: echte Erweiterung gegen lokale Fixture-Sites, headless und parallel |
| `npm run test:e2e:headed` | Dasselbe mit sichtbaren Fenstern zum Debuggen (oder `PANELIZE_E2E_HEADED=1`) |
| `npm run test:live:login` | Öffnet das Live-Testprofil in einem normalen Browserfenster zur Anmeldung bei Anbietern |
| `npm run test:live` | Smoke-Checks gegen echte Anbieter-Websites (manuell, nicht in CI) |

### Live-Smoke-Tests

Die Live-Suite erkennt Änderungen an Anbieter-Websites, die Fixtures nicht abdecken. Für jeden Anbieter öffnet sie die echte Multi-Panel-Seite, tippt in die gemeinsame Eingabe und drückt **Fill**. Dann prüft sie, ob der Text im Eingabefeld des Anbieters angekommen ist und ob die Senden- und Neu-Chat-Selektoren noch passen. Ohne `PANELIZE_LIVE_SEND` leert sie danach das Eingabefeld und lädt das Panel neu, um sicherzustellen, dass kein Testtext als Entwurf gespeichert bleibt. Anbieter, deren Eingabefeld bereits deinen Entwurf enthält, werden übersprungen – der Test berührt deinen Text nie.

1. Führe `npm run test:live:login` aus und melde dich bei jedem Anbieter an. Wirkt ein Panel weiter abgemeldet, melde dich in diesem Panel auf dem Multi-Panel-Tab an, da Panel-iframes partitionierten Speicher nutzen. Beende den Browser danach (Cmd+Q auf macOS); bei mehr als 12 Anbietern öffnet sich dann der nächste Stapel. Die Logins bleiben im Profil erhalten – dies ist also einmalig.
2. Führe `npm run test:live` aus, am besten vor jedem Release. Standardmäßig öffnet sich ein sichtbares Fenster, da mehrere Websites Headless-Browser blockieren.
3. Bei Fehlern werden ein Screenshot und das HTML des Anbieter-Frames unter `test-results/live/` gespeichert.

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `PANELIZE_LIVE_PROFILE` | `~/.panelize-live-profile` | Profilordner mit gespeicherten Logins |
| `PANELIZE_LIVE_PROVIDERS` | alle Anbieter | Kommagetrennte IDs, z. B. `chatgpt,doubao` |
| `PANELIZE_LIVE_SEND` | aus | `1` sendet den Prompt wirklich und nutzt Anbieterkontingent |
| `PANELIZE_LIVE_HEADLESS` | aus | `1` läuft headless; auf manchen Sites drohen Cloudflare-Challenges |

---

## Mitwirken

Bug gefunden? Eine Idee? Beiträge sind willkommen:
- 🐛 Fehler über [GitHub Issues](https://github.com/mazhenzhou1996/Panelize/issues) melden
- 💡 Funktionen vorschlagen
- 🌍 Bei Übersetzungen in weitere Sprachen helfen
- 🔧 Pull Requests einreichen

Fixes, die auch dem Originalprojekt helfen, können gerne zusätzlich an [Manho/Panelize](https://github.com/Manho/Panelize) gesendet werden.

---

## Unterstützung

Panelize ist kostenlos und Open Source. Wenn dieser Fork dir Zeit spart, gib [diesem Repository](https://github.com/mazhenzhou1996/Panelize) ein ⭐, damit andere es finden, oder [spendiere dem Upstream-Autor einen Kaffee ↗](https://www.creem.io/product/prod_251L781OFoY218MIE84jx1), um die Entwicklung des Originals zu unterstützen.

---

## Lizenz

MIT License — Details in [LICENSE](LICENSE).

---

<p align="center">
  <strong>Open Source &amp; transparent von Grund auf</strong><br>
  Available in 10 languages
</p>

<p align="center">
  <sub>Für alle, die genug vom Tab-Wechseln zwischen KI-Assistenten haben.</sub>
</p>