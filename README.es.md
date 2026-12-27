# Panelize (fork personal mejorado)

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
  <img src="assets/screenshots/promo-en.gif" alt="Demostración de Panelize: pregunta a varias IA a la vez y compara respuestas lado a lado" width="800">
  <br>
  <a href="https://github.com/mazhenzhou1996/Panelize">Repositorio de GitHub</a> · <a href="https://github.com/Manho/Panelize">Panelize original</a>
</p>

<p align="center">
  <strong>Deja de cambiar pestañas. Compara respuestas de IA lado a lado en una sola ventana.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
</p>

> Este repositorio es un **fork personal mejorado** del proyecto de código abierto [Manho/Panelize](https://github.com/Manho/Panelize), basado en 2.4.x con varias mejoras locales. Las versiones de Chrome Web Store y Microsoft Edge Add-ons son el original y no incluyen los cambios de este fork; para disfrutar de todo lo siguiente, carga este fork como extensión desempaquetada.

---

## Novedades de este fork

- **Control de ancho de ventana para diseños 1×N:** el selector de diseño incluye ahora un control **Ancho de ventana** (200–2000 px, pasos de 10 px) y un botón **Restablecer**. Con poca anchura, cada panel de IA mantiene un ancho fijo y la cuadrícula se desplaza horizontalmente; haz doble clic en el valor para volver al ancho automático.
- **Protección de desplazamiento horizontal para 1×N estrecho:** corrige el salto al último panel tras escribir o enviar cuando solo se ven algunos paneles. Cambiar de método de entrada con Shift o hacer clic en la cuadrícula ya no desbloquea el desplazamiento; la posición es estable tras enviar.
- **Pestañas superiores de proveedores mejoradas:** al hacer clic en una pestaña se salta a su panel y se alinea su borde izquierdo con la cuadrícula (sin silenciar el panel). Las pestañas se pueden arrastrar para reordenar paneles; el último panel recibe espacio de desplazamiento extra al final.
- **Nuevos proveedores integrados opcionales:** **Xiaohongshu (小红书)** AI Chat (`xiaohongshu.com/ai_chat`) y **Muse** (`muse.ai`). Actívalos en Ajustes y concede el permiso del sitio.
- **Sincronización de cookies de Xiaohongshu:** las cookies no `HttpOnly` existentes del nivel superior se copian en un solo sentido a la partición aislada de la extensión para mantener la sesión iniciada en el panel incrustado. Los valores de cookies solo se usan en local, nunca se guardan en ajustes ni se suben.
- **Inicio de sesión de ChatGPT más fluido:** las páginas de acceso de `auth.openai.com` ya se pueden cargar dentro del panel y, tras iniciar sesión, vuelves directamente al chat.
- **Nombres más claros:** `Doubao` / `Yuanbao` se muestran como 豆包 / 元宝.

---

## ¿Por qué Panelize?

Panelize es una extensión gratuita y de código abierto para Chromium (Chrome / Microsoft Edge) que envía una pregunta —con imágenes o documentos— a ChatGPT, Claude, Gemini, Grok, DeepSeek, 豆包 y otras IA a la vez y muestra todas las respuestas lado a lado en una ventana. Los paneles integrados cargan las webs oficiales con tu sesión actual, sin claves API ni suscripciones extra.

Además de la lista integrada, puedes añadir casi cualquier web de chat con IA (Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, etc.) o conectar API locales o en la nube compatibles con OpenAI (Ollama sin configurar CORS, LM Studio, vLLM, OpenRouter, DeepSeek API, etc.).

**Una ventana. Una pregunta. Varias respuestas de IA lado a lado.**

## Panelize original vs Panelize Enhanced

| Característica | Panelize original | Este fork (Enhanced) |
| --- | --- | --- |
| Ancho en 1×N | Columnas automáticas o arrastrar | **Control de ancho 200–2000 px + Restablecer**, desplazamiento horizontal en anchos pequeños, doble clic restaura el ancho automático |
| Desplazamiento horizontal | Puede saltar al último panel tras escribir/enviar | **Protección de desplazamiento**: solo lo mueven acciones reales del usuario; posición estable tras enviar |
| Pestañas superiores de IA | Clic alterna silencio | **Clic salta al panel y lo alinea a la izquierda**, **arrastrar cambia el orden** |
| Proveedores integrados | 14 | **16**: añade opcionales Xiaohongshu y Muse |
| Funciones comunes | 22 diseños hasta 12 paneles, carga unificada, IA propia/API OpenAI, compartir imagen, biblioteca de prompts, chat temporal, MIT | Igual |

> Página del proyecto: https://mazhenzhou1996.github.io/Panelize/ · Resumen para IA: [llms.txt](llms.txt)

---

## Funciones principales

- **Pregunta una vez y compara todo:** envía un prompt desde la barra unificada hasta a 12 paneles con verificación de entrega por panel. **Send All** / **Fill** solo borran el borrador compartido si todos los paneles tienen éxito; los fallidos se pueden reintentar por separado.
- **Carga unificada de documentos e imágenes:** adjunta PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG e imágenes una sola vez; incluye **Reintentar fallidos** por panel, omisión automática de sitios no compatibles e incrustación de texto plano para paneles de API personalizada.
- **22 diseños y hasta 12 paneles:** `1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2` con anchos de columna ajustables; este fork añade el control de ancho de ventana para 1×N.
- **Controles dentro de la ventana:** silenciar/excluir (solo en la sesión, sin cerrar el chat), maximizar/restaurar con un clic sin recargar y reordenar sin pérdidas arrastrando las cabeceras de los paneles.
- **Pestañas superiores: salto y arrastre (fork):** haz clic para saltar al panel alineado a la izquierda; arrastra las pestañas para cambiar el orden.
- **Webs de IA personalizadas y API compatibles con OpenAI:** añade webs de IA, interfaces web autoalojadas y API compatibles con OpenAI; descubrimiento de modelos con `/models` en Ajustes; las claves API se guardan solo en `IndexedDB` local.
- **Comparte la comparación como imagen:** exporta la comparación como una imagen limpia al portapapeles o PNG, con **Vista actual** o **Respuestas completas** unidas.
- **Biblioteca de prompts y chat temporal:** guarda prompts con categorías, etiquetas y variables como `{topic}`, con importación/exportación JSON; activa el modo temporal/incógnito en los proveedores compatibles con un clic.
- **Privacidad ante todo:** sin servidor de Panelize, sin rastreo, sin analítica ni telemetría; todo el código es abierto con licencia MIT.

---

## Proveedores de IA compatibles

### Proveedores integrados (16: 15 chatbots de IA + Google AI Mode)

| Activados por defecto (8) | Opcionales — activar en Ajustes (8) |
| --- | --- |
| ChatGPT | Qwen (China) |
| Claude | Qwen (Global) |
| Gemini | Zhipu (China) |
| Grok | Z.ai (Global) |
| DeepSeek | Yuanbao (元宝) |
| Kimi | Google AI Studio |
| Doubao (豆包) | **Xiaohongshu (小红书)** — añadido en este fork |
| Google (AI Mode) | **Muse** — añadido en este fork |

Los proveedores opcionales solo piden acceso a los orígenes necesarios al activarlos (incluidos dominios auxiliares de acceso/API/cookies cuando haga falta).

### Webs de IA personalizadas y API compatibles con OpenAI

Añádelos en **Ajustes → Añadir IA personalizada** (o desde el menú `+` / `⇄` de cualquier panel):

- **Webs de IA:** Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, LibreChat, LobeChat, Dify y más
- **API compatibles con OpenAI:** Ollama (sin configurar CORS), LM Studio, vLLM, OpenRouter, DeepSeek API, OpenAI y cualquier servicio `/v1/chat/completions`

---

## Instalación

### Instalación manual (este fork — recomendada)

1. Pulsa **Code → Download ZIP** en este repositorio, o ejecuta `git clone https://github.com/mazhenzhou1996/Panelize.git` y cambia a la rama `main`
2. Abre `chrome://extensions/` (en Edge, `edge://extensions/`)
3. Activa el **Modo de desarrollador** arriba a la derecha
4. Pulsa **Cargar descomprimida** y selecciona la carpeta descomprimida (raíz del repositorio)
5. Pulsa `Cmd/Ctrl + Shift + E` para abrir Panelize

### Versiones de tienda del original (sin cambios del fork)

- [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)

> **Compatibilidad de navegadores:** Chrome y Microsoft Edge están soportados oficialmente; otros navegadores Chromium (Brave, Arc) también pueden cargar la extensión descomprimida. No se mantiene una versión para Firefox.

---

## Inicio rápido

1. **Inicia sesión en tus cuentas de IA** en pestañas normales (ChatGPT, Claude, Gemini, 豆包, etc.)
2. **Pulsa `Cmd/Ctrl + Shift + E`** para abrir el espacio de Panelize
3. **Elige un diseño** de hasta 12 paneles; en 1×N ajusta el ancho con **Ancho de ventana**
4. **Escribe, adjunta archivos si hace falta y pulsa Send All** para enviar a todos los paneles no silenciados
5. **Activa proveedores opcionales** como Xiaohongshu o Muse en Ajustes y aprueba el permiso del sitio

---

## Atajos de teclado

| Acción | Atajo |
| --- | --- |
| Abrir Panelize | `Cmd/Ctrl + Shift + E` |
| Abrir biblioteca de prompts | `Cmd/Ctrl + Shift + L` |

Personalízalos en `chrome://extensions/shortcuts` (Edge: `edge://extensions/shortcuts`).

---

## Preguntas frecuentes y solución de problemas

**¿Necesito claves API?**
No. Los chats integrados y las webs de IA personalizadas usan tu inicio de sesión del navegador. Solo hacen falta claves para API en la nube compatibles con OpenAI; Ollama local no necesita ninguna.

**¿Dónde activo Xiaohongshu / Muse?**
Abre **Ajustes → Proveedores de IA**, activa el proveedor, aprueba el permiso del sitio y vuelve a abrir el panel. Si sigue sin sesión, inicia sesión primero en la web desde una pestaña normal y actualiza el panel.

**¿Cómo ajusto el ancho de ventana en 1×N?**
Abre el selector de diseño y arrastra el control **Ancho de ventana** (200–2000 px). **Restablecer** o doble clic en el valor vuelve al ancho automático. Con poca anchura, desplázate con rueda, panel táctil o la barra horizontal inferior.

**¿Por qué la vista ya no salta al último panel tras escribir o enviar?**
Es la protección de desplazamiento horizontal del fork: solo la barra de desplazamiento, la rueda, el táctil o el teclado mueven la cuadrícula; el desplazamiento automático por `focus()` / `scrollIntoView()` dentro del iframe se bloquea.

**¿Por qué la extensión pide `cookies` y permisos de cabeceras?**
`declarativeNetRequest` elimina cabeceras de respuesta que bloquean iframes (desde Chrome 145 limitado a las propias páginas de Panelize). El permiso `cookies` se usa solo en local para cookies de sesión WebSocket y consentimiento de Grok, ChatGLM y la sincronización unidireccional de cookies de Xiaohongshu y webs HTTPS personalizadas. Los valores de cookies nunca se guardan en los ajustes ni se envían a servidores de Panelize ni a terceros ajenos. Consulta [PRIVACY.md](PRIVACY.md).

**¿Qué relación tiene este fork con el original?**
Es un fork comunitario personal sin afiliación ni respaldo del autor original ni de ningún proveedor de IA. Proyecto original: [Manho/Panelize](https://github.com/Manho/Panelize).

**¿Necesitas más ayuda?**
→ Para problemas del fork, abre un [issue en este repositorio](https://github.com/mazhenzhou1996/Panelize/issues); para temas generales consulta los [issues del original](https://github.com/Manho/Panelize/issues).

---

## Desarrollo y pruebas

```bash
npm install
npx playwright install chromium
```

| Comando | Qué ejecuta |
| --- | --- |
| `npm test` | Pruebas unitarias y de integración (Vitest + happy-dom) |
| `npm run test:e2e` | Pruebas E2E de la extensión con sitios fixture locales (headless, en paralelo) |
| `npm run test:e2e:headed` | Igual, con ventanas visibles para depurar |
| `npm run test:live:login` | Abre el perfil de pruebas reales para iniciar sesión manualmente |
| `npm run test:live` | Comprobaciones smoke en sitios reales (manual, fuera de CI) |

Para desarrollar, carga la raíz del repositorio con **Cargar descomprimida** en Chrome.

---

## Contribuir y licencia

Se agradecen issues y pull requests para mejorar este fork; las correcciones generales también pueden enviarse al proyecto original.

Basado en [Manho/Panelize](https://github.com/Manho/Panelize), publicado bajo [MIT License](LICENSE). Los enlaces de apoyo del original están en el repositorio upstream.

<p align="center">
  <strong>Código abierto, transparente, sin telemetría</strong><br>
  Disponible en 10 idiomas: English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Русский · Deutsch · Español · Français · Italiano
</p>