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
  <img src="assets/screenshots/promo-en.gif" alt="Demostración de Panelize: pregunta a ChatGPT, Claude, Gemini y DeepSeek a la vez y compara respuestas en paralelo" width="800">
  <br>
  <a href="https://youtu.be/kCRXBVeXbrA">▶ Ver el vídeo en HD</a> · <a href="https://panelize.dev">🌐 panelize.dev</a> · <a href="https://mazhenzhou1996.github.io/Panelize/es.html">🌐 Página del fork mejorado</a>
</p>

<p align="center">
  <strong>Deja de cambiar de pestaña. Compara respuestas de IA en paralelo.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
  <img src="https://img.shields.io/badge/type-unpacked%20enhanced%20fork-0B7285" alt="Unpacked enhanced fork">
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/Obtener%20el%20código-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Obtener el código en GitHub"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/es.html"><img src="https://img.shields.io/badge/Abrir%20la%20página-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Abrir la página del fork mejorado"></a>
</p>

<p align="center">
  <sub>Fork personal mejorado de Panelize 2.4.x · 16 proveedores integrados · Gratis y con licencia MIT · Sin claves API</sub><br>
  <sub>Si Panelize te ahorra tiempo, una ⭐ en GitHub ayuda a que más gente lo encuentre.</sub>
</p>

> Este repositorio es un **fork personal mejorado** del proyecto de código abierto [Manho/Panelize](https://github.com/Manho/Panelize), con mejoras para uso local sobre 2.4.x. Las fichas de Chrome Web Store y Microsoft Edge Add-ons alojan el **original de los autores upstream** y **no incluyen** estos cambios. Para usar todo lo descrito abajo, carga este fork como extensión descomprimida.

---

## ¿Por qué Panelize?

Panelize es una extensión gratuita y de código abierto para Chrome y Microsoft Edge que envía un mismo prompt —junto con imágenes o documentos— a ChatGPT, Claude, Gemini, Grok, DeepSeek, Doubao, Kimi, Yuanbao, Xiaohongshu y otros asistentes de IA a la vez, y muestra todas las respuestas en paralelo en una sola ventana. Los paneles integrados cargan la web oficial de cada proveedor con tu sesión habitual, así que no necesitas claves API ni suscripciones extra.

Este fork mejorado conserva todo el conjunto de funciones upstream y añade un **deslizador de ancho de ventana para diseños 1×N**, una **protección de desplazamiento horizontal en diseños estrechos**, **pestañas superiores de proveedores con salto al panel y arrastre para reordenar**, dos nuevos proveedores integrados opcionales (**Xiaohongshu / 小红书** y **Muse**), sincronización unidireccional de cookies de Xiaohongshu, un inicio de sesión más fluido en ChatGPT y los nombres visibles 豆包 / 元宝.

¿Necesitas modelos fuera de la lista integrada? También puedes añadir casi cualquier web de chat de IA (`Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI`) o conectar APIs locales y en la nube compatibles con OpenAI (`Ollama` sin configurar CORS, `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`) junto a tus paneles integrados.

**Una ventana. Un prompt. Varias respuestas de IA en paralelo.**

---

## Funciones principales

### 🎯 Pregunta una vez, compara todo (con verificación de envío)

Envía un prompt desde la barra de entrada unificada a hasta 12 paneles seleccionados a la vez, elegidos entre 16 proveedores integrados (15 chats de IA más Google AI Mode) y cualquier web de IA o API personalizada. **Send All** y **Fill** para texto verifican la entrega en cada panel antes de borrar el borrador compartido: si un panel falla, tu borrador se conserva y puedes reintentar solo los paneles fallidos.

### 📎 Carga unificada de documentos e imágenes

Adjunta **PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG** e imágenes una sola vez en la barra compartida. Los adjuntos siguen una comprobación explícita **Fill → Submit** con **Retry Failed** por panel, omiten sin errores los paneles que no admiten ese tipo de archivo e insertan automáticamente archivos de texto plano en los paneles de Custom API. Más info en la [Guía de carga de PDF y documentos](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/).

### 📐 22 diseños y controles de panel dentro de la ventana

Elige entre **22 diseños** con hasta **12 paneles** (`1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2`) con columnas redimensionables por arrastre, además de control completo dentro de la ventana:
- **Silenciar / Excluir (solo sesión):** excluye temporalmente un panel de `Send All`, `Fill` y `Share` sin cerrar su conversación.
- **Maximizar y restaurar:** amplía cualquier panel a pantalla completa para leer respuestas largas con comodidad y restaura con un clic y sin recargar.
- **Reordenar por arrastre sin pérdida:** arrastra los encabezados de panel para reordenar con `Element.prototype.moveBefore()` nativo de Chromium, conservando iframes vivos y turnos de Custom API sin recargar y sincronizado automáticamente con Ajustes.
- **Cambio en vivo entre pestaña y ventana emergente y varias cuentas de Gemini:** cambia entre pestaña del navegador y ventana emergente independiente sin recargar los chats activos, y cambia la cuenta de Gemini (`/u/0`–`/u/9`) por panel.
- **Deslizador de ancho de ventana 1×N (fork):** el selector de diseño añade un deslizador **Window width** (200–2000 px, pasos de 10 px) y un botón **Reset**. Con anchos estrechos los paneles mantienen su ancho fijo y se desplazan en horizontal; haz doble clic en el valor del deslizador para volver al ajuste automático.
- **Protección de desplazamiento horizontal en diseños estrechos (fork):** solo el desplazamiento real del usuario mueve la cuadrícula; `focus()` / `scrollIntoView()` desde el iframe de un panel ya no salta al último panel tras escribir o enviar, y cambiar de método de entrada con Shift o hacer clic en la cuadrícula ya no desactiva la protección.
- **Salto y arrastre de pestañas superiores de proveedores (fork):** al hacer clic en una pestaña superior se salta a su panel y se alinea su borde izquierdo con la cuadrícula; arrastra las pestañas para reordenar paneles, con espacio extra de desplazamiento al final para que incluso el último panel quede alineado a la izquierda.

<p align="center">
  <img src="assets/screenshots/select-layout.png" alt="Selector de diseño de Panelize con 22 diseños de hasta 12 paneles" width="600">
</p>

### 🧩 Webs de IA personalizadas y APIs compatibles con OpenAI

Añade nuevos modelos y servicios sin esperar a que se actualice la extensión:
- **Webs de IA y Web UIs autoalojadas:** pega URLs como `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI`, `LibreChat` o `LobeChat`, con permisos de ejecución por sitio (incluidos orígenes de sincronización de cookies para sitios HTTPS cuando haga falta para mantener la sesión) y compatibilidad de compositor genérico.
- **APIs compatibles con OpenAI:** conecta servidores locales (`Ollama` funciona sin configurar CORS, `LM Studio`, `vLLM`) o endpoints en la nube (`OpenRouter`, `DeepSeek API`, `OpenAI`) con descubrimiento `/models` en Ajustes (pulsar **Load models** pide permiso para ese origen antes de guardar y consulta su `/models` del mismo origen enviando tu clave API si la has introducido), renderizado de Markdown/código en streaming, adjuntos de imágenes y archivos de texto plano, y almacenamiento de claves API estrictamente local en `IndexedDB`.
- Consulta la [Guía de configuración de Custom AI y API](https://panelize.dev/guides/add-custom-ai-and-api/) con ejemplos paso a paso.

<p align="center">
  <img src="assets/screenshots/custom-hybrid.png" alt="Comparación híbrida de Panelize: sesión web de ChatGPT, web personalizada de Perplexity y API local de Ollama en paralelo" width="800">
</p>

### 📸 Compartir la comparación como imagen

Convierte cualquier comparación de varios modelos en una imagen limpia y compartible: cópiala al portapapeles o descárgala como PNG, con encabezado de prompt editable. Captura la **Vista actual** o combina **Respuestas completas** desde tu último prompt hacia abajo.

<p align="center">
  <img src="assets/screenshots/share-en.webp" alt="Ejemplo de imagen comparativa compartida de Panelize con respuestas de ChatGPT, Claude y Gemini en paralelo" width="760">
</p>

### 📚 Biblioteca de prompts y chat temporal

- **Biblioteca de prompts:** guarda prompts reutilizables con categorías, etiquetas, importación/exportación JSON y variables como `{topic}`.
- **Chat temporal para todos:** activa el modo incógnito/temporal con un clic en los proveedores integrados compatibles (ChatGPT, Claude, Gemini, Grok, Yuanbao, Google AI Studio) y en webs Custom Web AI (como Perplexity).

### 🔒 Privacidad y permisos

- **Sin servidor de Panelize, sin rastreo, sin analíticas:** la extensión no tiene backend intermediario y no recopila telemetría. Todo el código fuente es público con licencia MIT.
- **Directo a los proveedores que elijas:** los prompts y archivos adjuntos van directamente de tu navegador a las webs o endpoints de API que selecciones, bajo sus propias políticas de privacidad y términos.
- **Almacenamiento gestionado por el navegador y claves API solo locales:** las preferencias compatibles usan almacenamiento del navegador (y pueden sincronizarse con Chrome Sync si está activado). La biblioteca de prompts y las configuraciones de proveedores personalizados se quedan en el almacenamiento local del navegador. Las claves opcionales de Custom API se guardan **estrictamente en tu dispositivo, en `IndexedDB`**: nunca se sincronizan con Chrome Sync, nunca se incluyen en exportaciones JSON y solo se envían en cabeceras `Authorization: Bearer` a la URL del endpoint configurado (y a su endpoint `/models` del mismo origen al cargar modelos en Ajustes).
- **Permisos de host bajo demanda y gestión transparente de cookies:** los proveedores integrados opcionales y las webs/APIs personalizadas solicitan permisos de host en tiempo de ejecución solo al activarlos, añadirlos o pulsar **Load models** (el descubrimiento previo al guardado accede a ese origen de API y consulta su `/models`). Cuando es necesario para login o acceso a API, los proveedores opcionales también solicitan orígenes complementarios (como `auth.qwen.ai` para Qwen Global, `alkalimakersuite-pa.clients6.google.com` para Google AI Studio, `http://chatglm.cn/*` para ChatGLM, y `http://` o comodín del dominio padre `https://*.<domain>/*` / `http://*.<domain>/*` para la sincronización de cookies de webs HTTPS en subdominios sin hosting compartido). `declarativeNetRequest` elimina cabeceras que bloquean el incrustado (limitado a páginas propias de Panelize en Chrome 145+) y omite la cabecera `Origin` de `chrome-extension://` en peticiones Custom API para que servidores locales como Ollama funcionen sin configurar CORS a mano. El permiso `cookies` se usa estrictamente en local en dos casos acotados: adjuntar cookies de sesión existentes de `grok.com` a las conexiones WebSocket propias de Grok `wss://grok.com/*` desde pestañas Multi-Panel de nivel superior (solo sesión) y conservar tus elecciones de consentimiento de cookies de Grok; y replicar en un solo sentido las cookies existentes de nivel superior no `HttpOnly` a la partición CHIPS aislada de la extensión para ChatGLM, webs HTTPS añadidas por el usuario y el proveedor opcional Xiaohongshu de este fork, para que los paneles incrustados sigan con sesión iniciada. Los valores de cookies no se guardan en los ajustes de Panelize ni se envían nunca a servidores operados por Panelize ni a terceros ajenos. Este fork se carga descomprimido desde el código fuente y no realiza telemetría ni llamadas a backend. Consulta [PRIVACY.md](PRIVACY.md) para el desglose completo.

---

## Proveedores de IA compatibles

### Proveedores integrados (16: 15 chatbots de IA + Google AI Mode)

Ocho proveedores principales funcionan de serie; ocho proveedores integrados opcionales (`Qwen`, `Zhipu`, `Z.ai`, `Yuanbao`, `Google AI Studio`, Xiaohongshu, `Muse`) se activan en **Ajustes** con permisos de host bajo demanda.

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

<p align="center"><sub><sup>*</sup> Proveedor integrado opcional: actívalo en Ajustes cuando lo necesites (solo pide acceso a los orígenes necesarios, incluidos orígenes complementarios de autenticación/API/cookies). Xiaohongshu y Muse los añade este fork mejorado.</sub></p>

### 🔌 Webs de IA personalizadas y APIs compatibles con OpenAI

Añádelos en **Ajustes → Añadir IA personalizada** (o pulsa **Añadir IA personalizada / Más proveedores…** en cualquier menú `+` o `⇄` de panel):
- **Webs de IA:** `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat` y otras apps de chat web
- **Web UIs locales / autoalojadas:** `Open WebUI`, `LibreChat`, `LobeChat`, `Dify`, portales de chat de LAN/equipo
- **APIs compatibles con OpenAI:** `Ollama` (sin configurar CORS), `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`, `OpenAI` y cualquier servicio `/v1/chat/completions` — [Guía de configuración ↗](https://panelize.dev/guides/add-custom-ai-and-api/)

<p align="center">
  <img src="assets/screenshots/settings.png" alt="Ajustes y gestión de proveedores de IA" width="700">
</p>

---

## Instalación

### Instalación manual (este fork — recomendada)

1. Descarga el código fuente de [este repositorio](https://github.com/mazhenzhou1996/Panelize) (**Code → Download ZIP** o `git clone https://github.com/mazhenzhou1996/Panelize.git`)
2. Ve a `chrome://extensions/` (o `edge://extensions/`)
3. Activa el **«Modo de desarrollador»**
4. Pulsa **«Cargar descomprimida»** y selecciona la carpeta extraída (raíz del repositorio)
5. Pulsa `Cmd/Ctrl + Shift + E` para abrir Panelize

### Chrome Web Store (original upstream)

1. Visita la página de [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
2. Pulsa **«Add to Chrome»**
3. Pulsa `Cmd/Ctrl + Shift + E` para abrir Panelize

> La ficha de Chrome Web Store es el **original upstream** y no incluye las mejoras de este fork (deslizador de ancho de ventana, protección de desplazamiento, proveedores Xiaohongshu / Muse, etc.). Usa la instalación manual de arriba para este fork.

### Microsoft Edge Add-ons (original upstream)

1. Visita la página de [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)
2. Pulsa **«Obtener»**
3. Pulsa `Cmd/Ctrl + Shift + E` para abrir Panelize

> La ficha de Edge Add-ons también es el **original upstream**. Para las funciones descritas en este README, carga este repositorio como extensión descomprimida.

> **Compatibilidad de navegadores:** Chrome y Microsoft Edge tienen soporte oficial mediante las fichas upstream; este fork y otros navegadores basados en Chromium (como Brave y Arc) pueden cargar la extensión descomprimida. Actualmente no se mantiene una versión para Firefox.

<details>
<summary><strong>Instalación manual (para desarrolladores)</strong></summary>

1. Clona este fork: `git clone https://github.com/mazhenzhou1996/Panelize.git`
2. Ve a `chrome://extensions/` (o `edge://extensions/`) y activa el **«Modo de desarrollador»**
3. Pulsa **«Cargar descomprimida»** y selecciona la raíz del repositorio
4. Tras `git pull`, pulsa el botón **Recargar** en la tarjeta de la extensión

</details>

---

## Inicio rápido

1. **Inicia sesión en tus cuentas de IA** — visita ChatGPT, Claude, Gemini, Doubao, Kimi, Xiaohongshu, etc. en pestañas normales del navegador e inicia sesión como siempre
2. **Pulsa `Cmd/Ctrl + Shift + E`** — se abre el espacio de trabajo de Panelize
3. **Elige un diseño (o añade IAs personalizadas)** — selecciona hasta 12 paneles (en diseños 1×N, arrastra el deslizador **Window width** para ajustar el ancho) o pulsa `+` → **Añadir IA personalizada / Más proveedores…** para añadir Perplexity, Ollama, OpenRouter y más
4. **Escribe, adjunta archivos si hace falta y envía** — tu prompt va a todos los paneles activos (no silenciados) a la vez. Activa proveedores opcionales como Xiaohongshu o Muse en Ajustes y aprueba el permiso del sitio cuando se solicite

---

## Atajos de teclado

| Acción | Atajo |
|--------|----------|
| Abrir Panelize | `Cmd/Ctrl + Shift + E` |
| Abrir biblioteca de prompts | `Cmd/Ctrl + Shift + L` |

Personaliza los atajos en `chrome://extensions/shortcuts` (o `edge://extensions/shortcuts`).

---

## Preguntas frecuentes

**¿Cómo hago la misma pregunta a ChatGPT, Claude y Gemini a la vez?**
→ Instala este fork como extensión descomprimida, ábrelo con `Cmd/Ctrl + Shift + E`, elige proveedores y diseño, escribe tu prompt y pulsa **Send All**. Cada respuesta aparece en su propio panel.

**¿Panelize es gratis? ¿Necesito claves API?**
→ Sí, Panelize es gratis y tiene licencia MIT. No hacen falta claves API para los chats integrados ni para webs de IA personalizadas: cada panel carga la web oficial del proveedor con tu cuenta normal (los planes de pago como ChatGPT Plus o Claude Pro funcionan igual). Solo necesitas claves API si conectas opcionalmente un endpoint en la nube compatible con OpenAI (como OpenRouter o DeepSeek API); servidores locales como Ollama no necesitan ninguna clave.

**¿Puedo enviar PDFs y documentos a varios modelos de IA a la vez?**
→ Sí. Adjunta PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG o imágenes en la barra unificada. Los adjuntos siguen una comprobación explícita **Fill → Submit** con **Retry Failed** por panel, los paneles no compatibles se omiten sin errores y los archivos de texto plano se insertan en los paneles Custom API. Consulta la [Guía de carga de PDF y documentos](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/).

**¿Puedo silenciar, maximizar o reordenar paneles sin perder mis chats?**
→ Sí. Pulsa **Silenciar** en un panel para excluirlo de `Send All`, `Fill` y `Share` solo en la sesión actual sin cerrarlo; pulsa **Maximizar** para una vista a pantalla completa sin recargar; arrastra los encabezados de panel (y las pestañas superiores de proveedores en este fork) para reordenar sin pérdida mediante `Element.prototype.moveBefore()` nativo de Chromium. En diseños 1×N, arrastra el deslizador **Window width** para ajustar el ancho.

**¿Puedo añadir Perplexity, Ollama local u otras webs de IA?**
→ Sí. Abre **Ajustes → Añadir IA personalizada** (o pulsa **Añadir IA personalizada / Más proveedores…** en el menú `+` / `⇄`) y elige **Web de IA**, **Web local / autoalojada** o **API compatible con OpenAI**. Consulta la [Guía de configuración de Custom AI y API](https://panelize.dev/guides/add-custom-ai-and-api/).

**¿Por qué Panelize pide `cookies` y permisos de cabeceras?**
→ Panelize usa `declarativeNetRequest` para eliminar cabeceras que bloquean el incrustado (limitado a páginas propias de Panelize en Chrome 145+) y así cargar webs de proveedores en los paneles, y para omitir la cabecera `Origin` de la extensión en peticiones Custom API para que APIs locales como Ollama funcionen. La API `cookies` se usa estrictamente en local en dos casos acotados: adjuntar cookies de sesión existentes de `grok.com` a las conexiones WebSocket propias de Grok `wss://grok.com/*` desde pestañas Multi-Panel de nivel superior (solo sesión) y conservar tus elecciones de consentimiento de cookies de Grok; y replicar en un solo sentido cookies existentes de nivel superior no `HttpOnly` a la partición CHIPS aislada de la extensión para ChatGLM, webs HTTPS añadidas por el usuario y el proveedor opcional Xiaohongshu de este fork. Los valores de cookies no se guardan en los ajustes de Panelize ni se envían a servidores de Panelize o terceros ajenos. Consulta la tabla completa de permisos en [PRIVACY.md](PRIVACY.md).

**¿Usar Panelize infringe los Términos de servicio de los proveedores de IA?**
→ Panelize es un proyecto independiente de código abierto y no está afiliado ni respaldado por ningún proveedor de IA. Abre la web oficial de cada proveedor en tu navegador con tu propio inicio de sesión y solo envía prompts cuando tú lo indicas. Los términos de servicio varían según el proveedor y pueden cambiar, así que revisa los de los servicios que uses: no podemos garantizar cómo los interpretará un tercero.

**¿En qué se diferencia Panelize de ChatHub o ChatALL?**
→ ChatHub y ChatALL ponen muchos modelos tras una única interfaz de chat unificada. Panelize muestra la web real de cada proveedor para que conserves tus planes, selectores de modelo e historial de chat, y además puedes mezclar webs de IA personalizadas y paneles de API compatibles con OpenAI. Consulta [Panelize vs ChatHub](https://panelize.dev/alternatives/chathub/).

**¿En qué se diferencia este fork mejorado del Panelize upstream?**
→ Conserva todas las funciones upstream y añade un deslizador de ancho de ventana 1×N (200–2000 px), protección de desplazamiento horizontal en diseños estrechos, salto y arrastre de pestañas superiores de proveedores, proveedores opcionales Xiaohongshu y Muse con sincronización unidireccional de cookies de Xiaohongshu, un inicio de sesión más fluido en ChatGPT dentro del panel y los nombres visibles 豆包 / 元宝. Es un fork comunitario personal basado en Panelize 2.4.x; los problemas exclusivos de los cambios del fork van en las [Issues de este repositorio](https://github.com/mazhenzhou1996/Panelize/issues).

## Solución de problemas

**¿El proveedor de IA muestra una página de inicio de sesión?**
→ Inicia sesión en ese proveedor en una pestaña normal del navegador y luego actualiza Panelize. Para ChatGPT, este fork también permite cargar las páginas de inicio de sesión de `auth.openai.com` directamente dentro del panel.

**¿No funcionan los atajos?**
→ Comprueba conflictos en `chrome://extensions/shortcuts` (o `edge://extensions/shortcuts`).

**¿Qwen (Global) parece desconectado tras iniciar sesión?**
→ En Ajustes, activa Qwen (Global) y aprueba el acceso a `chat.qwen.ai` y `auth.qwen.ai`, luego recarga el panel. Si Qwen ya ha invalidado la sesión, vuelve a iniciar sesión primero en su web.

**¿Falta Xiaohongshu o Muse, o parece desconectado?**
→ Abre **Ajustes → Proveedores de IA**, activa el proveedor y aprueba el permiso del sitio, luego recarga Panelize. Para Xiaohongshu, inicia sesión primero en `xiaohongshu.com` en una pestaña normal para que las cookies existentes de nivel superior no `HttpOnly` puedan replicarse en un solo sentido a la sesión aislada del panel. Si el panel sigue desconectado, actualízalo una vez tras iniciar sesión en la web principal.

**¿Necesitas más ayuda?**
→ [Abre una issue](https://github.com/mazhenzhou1996/Panelize/issues) para problemas del fork o consulta las [issues upstream](https://github.com/Manho/Panelize/issues) para temas generales.

---

## Desarrollo y pruebas

```bash
npm install
npx playwright install chromium   # navegador usado por las suites e2e y live
```

| Comando | Qué ejecuta |
| --- | --- |
| `npm test` | Pruebas unitarias y de integración (Vitest + happy-dom) |
| `npm run test:e2e` | Pruebas e2e de la extensión: extensión real contra sitios de prueba locales, sin interfaz y en paralelo |
| `npm run test:e2e:headed` | Lo mismo con ventanas visibles para depurar (o `PANELIZE_E2E_HEADED=1`) |
| `npm run test:live:login` | Abre el perfil de pruebas live en una ventana normal para iniciar sesión en proveedores |
| `npm run test:live` | Comprobaciones rápidas contra webs reales de proveedores (manual, fuera de CI) |

### Pruebas smoke live

La suite live detecta cambios en las webs de los proveedores que los fixtures no pueden cubrir. Para cada proveedor abre la página real de multi-panel, escribe en la entrada unificada y pulsa **Fill**. Luego comprueba que el texto llegó al compositor del proveedor y que los selectores de enviar y nuevo chat siguen coincidiendo. Sin `PANELIZE_LIVE_SEND`, limpia el compositor y recarga el panel para confirmar que no queda texto de prueba como borrador guardado. Si el compositor de un proveedor ya tiene un borrador tuyo, se omite, así que la prueba nunca toca tu texto.

1. Ejecuta `npm run test:live:login` e inicia sesión en cada proveedor. Si un panel sigue desconectado, inicia sesión dentro de ese panel en la pestaña multi-panel, porque los iframes de panel usan almacenamiento particionado. Cierra el navegador al terminar (Cmd+Q en macOS); con más de 12 proveedores se abrirá el siguiente lote. Los inicios de sesión se guardan en el perfil, así que es un paso único.
2. Ejecuta `npm run test:live`, idealmente antes de cada versión. Por defecto abre una ventana visible, porque varios sitios bloquean navegadores headless.
3. Los fallos guardan una captura y el HTML del frame del proveedor en `test-results/live/`.

| Variable | Por defecto | Significado |
| --- | --- | --- |
| `PANELIZE_LIVE_PROFILE` | `~/.panelize-live-profile` | Directorio de perfil que conserva los inicios de sesión |
| `PANELIZE_LIVE_PROVIDERS` | todos los proveedores | IDs separados por comas, p. ej. `chatgpt,doubao` |
| `PANELIZE_LIVE_SEND` | desactivado | `1` envía realmente el prompt, lo que consume cuota del proveedor |
| `PANELIZE_LIVE_HEADLESS` | desactivado | `1` ejecuta sin interfaz; puede encontrar desafíos de Cloudflare en algunos sitios |

---

## Contribuir

¿Encontraste un bug? ¿Tienes una idea? Las contribuciones son bienvenidas:
- 🐛 Informa de errores en [GitHub Issues](https://github.com/mazhenzhou1996/Panelize/issues)
- 💡 Sugiere funciones
- 🌍 Ayuda a traducir a más idiomas
- 🔧 Envía pull requests

Si la corrección también aplica al proyecto original, considera enviarla también a [Manho/Panelize](https://github.com/Manho/Panelize).

---

## Apoyo

Panelize es gratis y de código abierto. Si este fork te ahorra tiempo, puedes dar una ⭐ a [este repositorio](https://github.com/mazhenzhou1996/Panelize) para que lo encuentre más gente, o [invitar un café al autor upstream ↗](https://www.creem.io/product/prod_251L781OFoY218MIE84jx1) para apoyar el desarrollo del original.

---

## Licencia

MIT License — consulta [LICENSE](LICENSE) para más detalles.

---

<p align="center">
  <strong>Código abierto y transparente por diseño</strong><br>
  Available in 10 languages
</p>

<p align="center">
  <sub>Hecho para quienes están cansados de cambiar de pestaña entre asistentes de IA.</sub>
</p>