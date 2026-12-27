# Panelize (persönlicher erweiterter Fork)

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
  <img src="assets/screenshots/promo-en.gif" alt="Panelize-Demo: mehrere KIs gleichzeitig fragen und Antworten nebeneinander vergleichen" width="800">
  <br>
  <a href="https://github.com/mazhenzhou1996/Panelize">GitHub-Repository</a> · <a href="https://github.com/Manho/Panelize">Original-Panelize</a>
</p>

<p align="center">
  <strong>Schluss mit Tab-Wechsel. Vergleiche KI-Antworten nebeneinander in einem Fenster.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
</p>

> Dieses Repository ist ein **persönlicher erweiterter Fork** des Open-Source-Projekts [Manho/Panelize](https://github.com/Manho/Panelize) auf Basis von 2.4.x mit mehreren lokalen Verbesserungen. Die Versionen im Chrome Web Store und bei Microsoft Edge Add-ons sind das Original ohne die Änderungen dieses Forks. Lade für alle Funktionen unten den Fork als entpackte Erweiterung.

---

## Neu in diesem Fork

- **Fensterbreiten-Regler für 1×N-Layouts:** Die Layout-Auswahl enthält jetzt einen **Fensterbreite**-Regler (200–2000 px, 10-px-Schritte) und eine **Zurücksetzen**-Schaltfläche. Bei schmaler Breite behalten alle KI-Panels ihre feste Breite und das Raster lässt sich horizontal scrollen; Doppelklick auf den Wert stellt die automatische Breite wieder her.
- **Horizontaler Scroll-Schutz für schmale 1×N-Layouts:** Behebt das Springen zum letzten Panel nach dem Tippen oder Senden, wenn nur einige Panels sichtbar sind. Shift zur IME-Umschaltung und Klicks auf das Raster entsperren den Scroll-Schutz nicht mehr; die Position bleibt nach dem Senden stabil.
- **Verbesserte obere Anbieter-Tabs:** Ein Klick auf einen Tab springt zum zugehörigen Panel und richtet dessen linken Rand am Raster aus (statt das Panel stummzuschalten). Tabs lassen sich per Drag & Drop neu anordnen; für das letzte Panel gibt es zusätzlichen Scroll-Platz am Ende.
- **Neue optionale integrierte Anbieter:** **Xiaohongshu (小红书)** AI Chat (`xiaohongshu.com/ai_chat`) und **Muse** (`muse.ai`). In den Einstellungen aktivieren und die Website-Berechtigung erteilen.
- **Xiaohongshu-Cookie-Synchronisierung:** Vorhandene Nicht-`HttpOnly`-Cookies der obersten Ebene werden einseitig in die isolierte Partition der Erweiterung gespiegelt, damit das eingebettete Panel angemeldet bleibt. Cookie-Werte werden nur lokal verwendet, nicht in Einstellungen gespeichert und nicht hochgeladen.
- **Reibungsloserer ChatGPT-Login:** Anmeldeseiten von `auth.openai.com` dürfen jetzt im Panel geladen werden – nach dem Login geht es direkt zurück zum Chat.
- **Klarere Anbieternamen:** `Doubao` / `Yuanbao` werden als 豆包 / 元宝 angezeigt.

---

## Warum Panelize?

Panelize ist eine kostenlose Open-Source-Erweiterung für Chromium (Chrome / Microsoft Edge), die eine Anfrage samt Bildern oder Dokumenten gleichzeitig an ChatGPT, Claude, Gemini, Grok, DeepSeek, 豆包 und weitere KIs sendet und alle Antworten nebeneinander in einem Fenster zeigt. Integrierte Panels laden die offiziellen Websites mit deinem bestehenden Login – keine API-Schlüssel und keine Zusatzabos nötig.

Über die integrierte Liste hinaus kannst du nahezu jede KI-Chat-Website (Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI u. a.) hinzufügen oder lokale/Cloud-APIs im OpenAI-Format anbinden (Ollama ohne CORS-Einrichtung, LM Studio, vLLM, OpenRouter, DeepSeek API u. a.).

**Ein Fenster. Eine Frage. Mehrere KI-Antworten nebeneinander.**

## Original Panelize vs Panelize Enhanced

| Merkmal | Original Panelize | Dieser Fork (Enhanced) |
| --- | --- | --- |
| Breite in 1×N | Automatische Spalten oder Ziehen | **Fensterbreiten-Regler 200–2000 px + Zurücksetzen**, horizontales Scrollen bei schmaler Breite, Doppelklick stellt Auto-Breite her |
| Horizontales Scrollen | Springt nach Eingabe/Senden evtl. zum letzten Panel | **Scroll-Schutz**: nur echte Nutzeraktionen bewegen das Raster, Position bleibt nach dem Senden stabil |
| Obere KI-Tabs | Klick schaltet Stummschaltung um | **Klick springt zum Panel und richtet es links aus**, **Ziehen ändert die Reihenfolge** |
| Integrierte Anbieter | 14 | **16**: optional Xiaohongshu und Muse ergänzt |
| Gemeinsame Funktionen | 22 Layouts bis 12 Panels, gemeinsamer Upload, eigene KI/OpenAI-APIs, Bild-Export, Prompt-Bibliothek, temporärer Chat, MIT | Gleich |

> Projektseite: https://mazhenzhou1996.github.io/Panelize/ · KI-Zusammenfassung: [llms.txt](llms.txt)

---

## Funktionen im Überblick

- **Einmal fragen, alles vergleichen:** Ein Prompt aus der gemeinsamen Eingabeleiste an bis zu 12 Panels senden – mit Zustellprüfung pro Panel. **Send All** / **Fill** leeren den gemeinsamen Entwurf erst, wenn alle Panels erfolgreich waren; fehlgeschlagene Panels lassen sich einzeln wiederholen.
- **Gemeinsamer Dokument- und Bild-Upload:** PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG und Bilder auf einmal anhängen; mit **Fehlgeschlagene wiederholen**, automatischem Überspringen nicht unterstützter Websites und Inline-Einfügen von Textdateien für Custom-API-Panels.
- **22 Layouts bis 12 Panels:** `1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2` mit ziehbaren Spaltenbreiten; dieser Fork ergänzt den 1×N-Fensterbreiten-Regler.
- **Panel-Steuerung im Fenster:** Stummschalten/Ausschließen (nur für die Sitzung, Chat bleibt offen), Maximieren/Zurück in einem Klick ohne Neuladen, verlustfreies Umsortieren per Drag & Drop der Panel-Köpfe.
- **Obere Tabs: Sprung und Drag-Reihenfolge (Fork):** Klick springt zum Panel und richtet es links aus; Ziehen der Tabs ändert die Panel-Reihenfolge.
- **Eigene KI-Websites und OpenAI-kompatible APIs:** Eigene Web-KIs, selbst gehostete Web-UIs und OpenAI-kompatible Endpunkte hinzufügen; Modellliste per `/models` in den Einstellungen; API-Schlüssel nur lokal in `IndexedDB`.
- **Vergleich als Bild teilen:** Jeden Vergleich als sauberes Bild exportieren – in die Zwischenablage kopieren oder als PNG speichern, mit **Aktuelle Ansicht** oder zusammengesetzten **Vollständigen Antworten**.
- **Prompt-Bibliothek & temporärer Chat:** Prompts mit Kategorien, Tags und Variablen wie `{topic}` speichern und als JSON importieren/exportieren; temporären/Inkognito-Modus bei unterstützten Anbietern per Klick umschalten.
- **Datenschutz zuerst:** Kein Panelize-Server, kein Tracking, keine Analyse, keine Telemetrie; der gesamte Quellcode ist unter MIT-Lizenz offen.

---

## Unterstützte KI-Anbieter

### Integrierte Anbieter (16: 15 KI-Chatbots + Google AI Mode)

| Standardmäßig aktiv (8) | Optional – in den Einstellungen aktivieren (8) |
| --- | --- |
| ChatGPT | Qwen (China) |
| Claude | Qwen (Global) |
| Gemini | Zhipu (China) |
| Grok | Z.ai (Global) |
| DeepSeek | Yuanbao (元宝) |
| Kimi | Google AI Studio |
| Doubao (豆包) | **Xiaohongshu (小红书)** – neu in diesem Fork |
| Google (AI Mode) | **Muse** – neu in diesem Fork |

Optionale Anbieter fordern Host-Berechtigungen nur beim Aktivieren für die benötigten Ursprünge an (bei Bedarf inklusive Begleit-Ursprünge für Login/API/Cookies).

### Eigene KI-Websites & OpenAI-kompatible APIs

Hinzufügen unter **Einstellungen → Eigene KI hinzufügen** (oder im `+`-/`⇄`-Menü eines Panels):

- **KI-Websites:** Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, LibreChat, LobeChat, Dify u. a.
- **OpenAI-kompatible APIs:** Ollama (ohne CORS-Einrichtung), LM Studio, vLLM, OpenRouter, DeepSeek API, OpenAI und jeder `/v1/chat/completions`-Dienst

---

## Installation

### Manuelle Installation (dieser Fork – empfohlen)

1. Im Repository auf **Code → Download ZIP** klicken oder `git clone https://github.com/mazhenzhou1996/Panelize.git` ausführen und den Branch `main` auschecken
2. `chrome://extensions/` öffnen (Edge: `edge://extensions/`)
3. Oben rechts den **Entwicklermodus** einschalten
4. Auf **Entpackte Erweiterung laden** klicken und den entpackten Ordner (Repository-Wurzel) wählen
5. Mit `Cmd/Ctrl + Shift + E` Panelize öffnen

### Store-Versionen des Originals (ohne Fork-Änderungen)

- [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)

> **Browser-Unterstützung:** Chrome und Microsoft Edge werden offiziell unterstützt; andere Chromium-Browser (Brave, Arc) können die entpackte Erweiterung ebenfalls laden. Ein Firefox-Build wird derzeit nicht gepflegt.

---

## Schnellstart

1. **Bei den KI-Konten anmelden** – ChatGPT, Claude, Gemini, 豆包 usw. in normalen Tabs öffnen und einloggen
2. **`Cmd/Ctrl + Shift + E`** öffnet den Panelize-Arbeitsbereich
3. **Layout wählen** – bis zu 12 Panels; bei 1×N die Panelbreite mit dem Regler **Fensterbreite** einstellen
4. **Eingeben, ggf. Dateien anhängen und senden** – **Send All** erreicht alle nicht stummgeschalteten Panels gleichzeitig
5. **Optionale Anbieter aktivieren** – Xiaohongshu oder Muse in den Einstellungen einschalten und Website-Berechtigung bestätigen

---

## Tastenkürzel

| Aktion | Kürzel |
| --- | --- |
| Panelize öffnen | `Cmd/Ctrl + Shift + E` |
| Prompt-Bibliothek öffnen | `Cmd/Ctrl + Shift + L` |

Kürzel lassen sich unter `chrome://extensions/shortcuts` (Edge: `edge://extensions/shortcuts`) anpassen.

---

## FAQ & Fehlerbehebung

**Brauche ich API-Schlüssel?**
Nein. Integrierte Chats und eigene KI-Websites nutzen deinen Browser-Login. Schlüssel sind nur für Cloud-APIs im OpenAI-Format nötig; lokales Ollama braucht keinen.

**Wo aktiviere ich Xiaohongshu / Muse?**
Unter **Einstellungen → KI-Anbieter** den Anbieter aktivieren, die Website-Berechtigung erteilen und das Panel neu öffnen. Falls weiterhin abgemeldet: zuerst in einem normalen Tab auf der Website anmelden und das Panel aktualisieren.

**Wie stelle ich die 1×N-Fensterbreite ein?**
In der Layout-Auswahl den Regler **Fensterbreite** (200–2000 px) ziehen. **Zurücksetzen** oder Doppelklick auf den Wert stellt die automatische Breite wieder her. Bei schmaler Breite per Mausrad, Touchpad oder unterer horizontaler Scrollleiste scrollen.

**Warum springt die Ansicht nach Eingabe oder Senden nicht mehr zum letzten Panel?**
Das ist der horizontale Scroll-Schutz des Forks: Nur echtes Scrollen per Scrollleiste, Mausrad, Touch oder Tastatur bewegt das Raster; automatisches Scrollen durch `focus()` / `scrollIntoView()` in Panel-iframes wird blockiert.

**Warum fordert die Erweiterung `cookies` und Header-Berechtigungen an?**
`declarativeNetRequest` entfernt Antwort-Header, die iframe-Einbettung blockieren (ab Chrome 145 auf Panelize-eigene Seiten begrenzt). `cookies` wird nur lokal genutzt: für Grok-WebSocket-Sitzungscookies und Einwilligungsstatus, ChatGLM sowie die einseitige Cookie-Synchronisierung für Xiaohongshu und eigene HTTPS-Websites. Cookie-Werte werden nicht in den Einstellungen gespeichert und nie an Panelize-Server oder Unbeteiligte gesendet. Details in [PRIVACY.md](PRIVACY.md).

**Wie hängt dieser Fork mit dem Original zusammen?**
Es ist ein persönlicher Community-Fork ohne Verbindung oder Billigung durch den Originalautor oder einen KI-Anbieter. Originalprojekt: [Manho/Panelize](https://github.com/Manho/Panelize).

**Hilfe benötigt?**
→ Probleme mit dem Fork bitte in den [Issues dieses Repositorys](https://github.com/mazhenzhou1996/Panelize/issues); allgemeine Themen auch in den [Upstream-Issues](https://github.com/Manho/Panelize/issues).

---

## Entwicklung & Tests

```bash
npm install
npx playwright install chromium
```

| Befehl | Inhalt |
| --- | --- |
| `npm test` | Unit- und Integrationstests (Vitest + happy-dom) |
| `npm run test:e2e` | E2E-Tests der Erweiterung gegen lokale Fixture-Seiten (headless, parallel) |
| `npm run test:e2e:headed` | Wie oben, mit sichtbaren Fenstern zum Debuggen |
| `npm run test:live:login` | Öffnet das Live-Testprofil zur manuellen Anmeldung bei Anbietern |
| `npm run test:live` | Smoke-Tests gegen echte Anbieter-Websites (manuell, nicht in CI) |

Zur Entwicklung den Repository-Stamm über **Entpackte Erweiterung laden** in Chrome laden.

---

## Mitwirken & Lizenz

Issues und Pull Requests zur Verbesserung dieses Forks sind willkommen; allgemeine Korrekturen gern auch upstream.

Basiert auf [Manho/Panelize](https://github.com/Manho/Panelize), veröffentlicht unter der [MIT License](LICENSE). Support-Links des Originals stehen im Upstream-Repository.

<p align="center">
  <strong>Open Source, transparent, keine Telemetrie</strong><br>
  In 10 Sprachen verfügbar: English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Русский · Deutsch · Español · Français · Italiano
</p>