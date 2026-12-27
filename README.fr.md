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
  <img src="assets/screenshots/promo-en.gif" alt="Démo Panelize : interrogez ChatGPT, Claude, Gemini et DeepSeek en même temps et comparez les réponses côte à côte" width="800">
  <br>
  <a href="https://youtu.be/kCRXBVeXbrA">▶ Voir la vidéo HD</a> · <a href="https://panelize.dev">🌐 panelize.dev</a> · <a href="https://mazhenzhou1996.github.io/Panelize/fr.html">🌐 Page du fork amélioré</a>
</p>

<p align="center">
  <strong>Arrêtez de changer d'onglet. Comparez les réponses IA côte à côte.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
  <img src="https://img.shields.io/badge/type-unpacked%20enhanced%20fork-0B7285" alt="Unpacked enhanced fork">
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/badge/Obtenir%20le%20code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Obtenir le code sur GitHub"></a>
  <a href="https://mazhenzhou1996.github.io/Panelize/fr.html"><img src="https://img.shields.io/badge/Ouvrir%20la%20page-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Ouvrir la page du fork amélioré"></a>
</p>

<p align="center">
  <sub>Fork personnel amélioré de Panelize 2.4.x · 16 fournisseurs intégrés · Gratuit et sous licence MIT · Aucune clé API requise</sub><br>
  <sub>Si Panelize vous fait gagner du temps, une ⭐ sur GitHub aide d'autres personnes à le découvrir.</sub>
</p>

> Ce dépôt est un **fork personnel amélioré** du projet open source [Manho/Panelize](https://github.com/Manho/Panelize), avec des améliorations pour un usage local basées sur 2.4.x. Les fiches Chrome Web Store et Microsoft Edge Add-ons hébergent **l'original des auteurs amont** et **n'incluent pas** ces modifications. Pour profiter de tout ce qui est décrit ci-dessous, chargez ce fork comme extension non empaquetée.

---

## Pourquoi Panelize ?

Panelize est une extension gratuite et open source pour Chrome et Microsoft Edge qui envoie un même prompt — avec images ou documents — à ChatGPT, Claude, Gemini, Grok, DeepSeek, Doubao, Kimi, Yuanbao, Xiaohongshu et d'autres assistants IA en même temps, et affiche toutes les réponses côte à côte dans une seule fenêtre. Les panneaux intégrés chargent le vrai site de chaque fournisseur avec votre session habituelle : aucune clé API ni abonnement supplémentaire n'est nécessaire.

Ce fork amélioré conserve toutes les fonctionnalités amont et ajoute un **curseur de largeur de fenêtre pour les dispositions 1×N**, une **protection du défilement horizontal dans les dispositions étroites**, **des onglets fournisseurs du haut cliquables et réorganisables par glisser-déposer**, deux nouveaux fournisseurs intégrés optionnels (**Xiaohongshu / 小红书** et **Muse**), une synchronisation unidirectionnelle des cookies Xiaohongshu, une connexion ChatGPT plus fluide et les noms affichés 豆包 / 元宝.

Besoin de modèles hors de la liste intégrée ? Vous pouvez aussi ajouter presque n'importe quel site de chat IA (`Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI`) ou connecter des API locales et cloud compatibles OpenAI (`Ollama` sans configuration CORS, `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`) à côté des panneaux intégrés.

**Une fenêtre. Un prompt. Plusieurs réponses IA — côte à côte.**

---

## Fonctionnalités en un coup d'œil

### 🎯 Demander une fois, tout comparer (avec vérification d'envoi)

Envoyez un prompt depuis la barre de saisie unifiée jusqu'à 12 panneaux sélectionnés à la fois — choisis parmi 16 fournisseurs intégrés (15 chats IA plus Google AI Mode) et n'importe quel site IA ou API personnalisée. **Send All** et **Fill** pour le texte vérifient l'envoi panneau par panneau avant de vider le brouillon partagé : si un panneau échoue, votre brouillon est conservé et vous pouvez relancer uniquement les panneaux en échec.

### 📎 Chargement unifié de documents et d'images

Joignez **PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG** et des images une seule fois dans la barre partagée. Les pièces jointes suivent une étape explicite **Fill → Submit** avec **Retry Failed** par panneau, les panneaux qui ne prennent pas en charge un type de fichier sont ignorés proprement, et les fichiers texte brut sont intégrés automatiquement pour les panneaux Custom API. Voir le [Guide d'envoi de PDF et documents](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/).

### 📐 22 dispositions et contrôles de panneaux dans la fenêtre

Choisissez parmi **22 dispositions** prenant en charge jusqu'à **12 panneaux** (`1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2`) avec colonnes redimensionnables par glisser-déposer, plus le contrôle complet de l'espace de travail :
- **Mettre en sourdine / Exclure (session uniquement) :** exclure temporairement un panneau de `Send All`, `Fill` et `Share` sans fermer sa conversation.
- **Maximiser et restaurer :** agrandir un panneau en superposition plein écran pour lire confortablement les réponses longues, puis restaurer en un clic sans rechargement.
- **Réorganisation sans perte par glisser-déposer :** faites glisser les en-têtes de panneau pour réorganiser grâce à `Element.prototype.moveBefore()` natif de Chromium — les iframes actives et les échanges Custom API sont conservés sans rechargement et synchronisés automatiquement avec les paramètres.
- **Passage en direct entre onglet et fenêtre contextuelle et multi-comptes Gemini :** basculez entre un onglet du navigateur et une fenêtre contextuelle autonome sans recharger les chats actifs, et changez de compte Gemini (`/u/0`–`/u/9`) par panneau.
- **Curseur de largeur de fenêtre 1×N (fork) :** le sélecteur de disposition ajoute un curseur **Window width** (200–2000 px, pas de 10 px) et un bouton **Reset**. En largeur étroite, les panneaux gardent une largeur fixe et défilent horizontalement ; double-cliquez sur la valeur du curseur pour revenir à l'ajustement automatique.
- **Protection du défilement horizontal pour les dispositions étroites (fork) :** seul le défilement réel de l'utilisateur déplace la grille — `focus()` / `scrollIntoView()` depuis l'iframe d'un panneau ne saute plus vers le dernier panneau après une saisie ou un envoi, et le changement de méthode de saisie avec Shift ou un clic dans la grille ne désactive plus la protection.
- **Saut et réorganisation par glisser-déposer des onglets fournisseurs du haut (fork) :** cliquer sur un onglet du haut saute à son panneau et aligne son bord gauche sur la grille ; faites glisser les onglets pour réorganiser les panneaux, avec un espace de défilement supplémentaire à la fin pour aligner même le dernier panneau à gauche.

<p align="center">
  <img src="assets/screenshots/select-layout.png" alt="Sélecteur de disposition Panelize avec 22 dispositions jusqu'à 12 panneaux" width="600">
</p>

### 🧩 Sites IA personnalisés et API compatibles OpenAI

Ajoutez de nouveaux modèles et services sans attendre une mise à jour de l'extension :
- **Sites IA et Web UIs auto-hébergées :** collez des URL comme `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat`, `Open WebUI`, `LibreChat` ou `LobeChat` avec des autorisations d'exécution par site (y compris les origines complémentaires de synchronisation des cookies pour les sites HTTPS lorsqu'il faut rester connecté) et la prise en charge d'un compositeur générique.
- **API compatibles OpenAI :** connectez des serveurs locaux (`Ollama` fonctionne sans configuration CORS, `LM Studio`, `vLLM`) ou des points de terminaison cloud (`OpenRouter`, `DeepSeek API`, `OpenAI`) avec découverte `/models` dans les paramètres (cliquer sur **Load models** demande l'autorisation de cette origine avant d'enregistrer et interroge son `/models` de même origine en envoyant votre clé API si saisie), rendu Markdown/code en streaming, pièces jointes image et fichier texte brut, et stockage des clés API strictement local dans `IndexedDB`.
- Consultez le [Guide de configuration Custom AI et API](https://panelize.dev/guides/add-custom-ai-and-api/) pour des exemples pas à pas.

<p align="center">
  <img src="assets/screenshots/custom-hybrid.png" alt="Comparaison hybride Panelize : session web ChatGPT, site personnalisé Perplexity et API locale Ollama côte à côte" width="800">
</p>

### 📸 Partager la comparaison en image

Transformez n'importe quelle comparaison multi-modèles en une image propre et partageable à copier dans le presse-papiers ou à télécharger en PNG, avec un en-tête de prompt modifiable. Capturez la **Vue actuelle** ou assemblez les **Réponses complètes** depuis votre dernier prompt vers le bas.

<p align="center">
  <img src="assets/screenshots/share-en.webp" alt="Exemple d'image de comparaison partagée Panelize montrant les réponses de ChatGPT, Claude et Gemini côte à côte" width="760">
</p>

### 📚 Bibliothèque de prompts et chat temporaire

- **Bibliothèque de prompts :** enregistrez des prompts réutilisables avec catégories, tags, import/export JSON et variables comme `{topic}`.
- **Chat temporaire pour tous :** activez le mode incognito/temporaire en un clic sur les fournisseurs intégrés compatibles (ChatGPT, Claude, Gemini, Grok, Yuanbao, Google AI Studio) et les sites Custom Web AI (comme Perplexity).

### 🔒 Confidentialité et autorisations

- **Aucun serveur Panelize, aucun pistage, aucune analyse :** l'extension n'a pas de backend relais et ne collecte aucune télémétrie. Tout le code source est public sous licence MIT.
- **Directement vers vos fournisseurs :** les prompts et pièces jointes vont directement de votre navigateur aux sites ou points de terminaison API que vous choisissez, selon leurs propres politiques de confidentialité et conditions.
- **Stockage géré par le navigateur et clés API locales uniquement :** les préférences prises en charge utilisent le stockage du navigateur (et peuvent se synchroniser via Chrome Sync s'il est activé). La bibliothèque de prompts et les configurations de fournisseurs personnalisés restent dans le stockage local du navigateur. Les clés optionnelles de Custom API sont stockées **strictement en local sur votre appareil dans `IndexedDB`** — jamais synchronisées via Chrome Sync, jamais incluses dans les exports JSON, et envoyées uniquement dans les en-têtes `Authorization: Bearer` vers l'URL configurée (ainsi que son point de terminaison `/models` de même origine lors du chargement des modèles dans les paramètres).
- **Autorisations d'hôte à la demande et gestion transparente des cookies :** les fournisseurs intégrés optionnels et les sites/API personnalisés ne demandent des autorisations d'hôte à l'exécution que lorsque vous les activez, les ajoutez ou cliquez sur **Load models** (la découverte de modèles avant enregistrement interroge cette origine API et son `/models` de même origine). Si nécessaire pour la connexion ou l'accès API, les fournisseurs optionnels demandent aussi des origines complémentaires (par exemple `auth.qwen.ai` pour Qwen Global, `alkalimakersuite-pa.clients6.google.com` pour Google AI Studio, `http://chatglm.cn/*` pour ChatGLM, et `http://` ou wildcard du domaine parent `https://*.<domain>/*` / `http://*.<domain>/*` pour la synchronisation des cookies des sites HTTPS sur des sous-domaines non mutualisés). `declarativeNetRequest` supprime les en-têtes bloquant l'intégration (limité aux propres pages de Panelize sur Chrome 145+) et omet l'en-tête `Origin` `chrome-extension://` sur les requêtes Custom API pour que les serveurs locaux comme Ollama fonctionnent sans configuration CORS manuelle. L'autorisation `cookies` est utilisée strictement en local dans deux cas étroits : attacher les cookies de session existants de `grok.com` aux propres connexions WebSocket de Grok `wss://grok.com/*` depuis les onglets Multi-Panel de premier niveau (session uniquement) et conserver vos choix de consentement aux cookies Grok ; et refléter à sens unique les cookies existants de premier niveau non `HttpOnly` vers la partition CHIPS isolée de l'extension pour ChatGLM, les sites HTTPS ajoutés par l'utilisateur et le fournisseur optionnel Xiaohongshu de ce fork afin que les panneaux intégrés restent connectés. Les valeurs des cookies ne sont jamais enregistrées dans les paramètres de Panelize et ne sont jamais envoyées à des serveurs exploités par Panelize ou à des tiers non concernés. Ce fork est chargé non empaqueté depuis les sources et n'effectue aucune télémétrie ni appel backend. Voir [PRIVACY.md](PRIVACY.md) pour le détail complet.

---

## Fournisseurs d'IA pris en charge

### Fournisseurs intégrés (16 : 15 chatbots IA + Google AI Mode)

Huit fournisseurs principaux fonctionnent immédiatement ; huit fournisseurs intégrés optionnels (`Qwen`, `Zhipu`, `Z.ai`, `Yuanbao`, `Google AI Studio`, Xiaohongshu, `Muse`) s'activent dans les **Paramètres** avec des autorisations d'hôte à la demande.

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
    <td align="center"><strong>Qwen (Chine)</strong><sup>*</sup></td>
    <td align="center"><strong>Qwen (Global)</strong><sup>*</sup></td>
    <td align="center"><strong>Zhipu (Chine)</strong><sup>*</sup></td>
    <td align="center"><strong>Z.ai (Global)</strong><sup>*</sup></td>
  </tr>
  <tr>
    <td align="center"><strong>元宝 (Yuanbao)</strong><sup>*</sup></td>
    <td align="center"><strong>Google AI Studio</strong><sup>*</sup></td>
    <td align="center"><strong>Xiaohongshu (小红书)</strong><sup>*</sup></td>
    <td align="center"><strong>Muse</strong><sup>*</sup></td>
  </tr>
</table>

<p align="center"><sub><sup>*</sup> Fournisseur intégré optionnel — à activer dans les paramètres selon vos besoins (demande l'accès uniquement aux origines nécessaires, y compris les origines complémentaires d'authentification/API/cookies). Xiaohongshu et Muse sont ajoutés par ce fork amélioré.</sub></p>

### 🔌 Sites IA personnalisés et API compatibles OpenAI

Ajoutez dans **Paramètres → Ajouter une IA personnalisée** (ou cliquez sur **Ajouter une IA personnalisée / Plus de fournisseurs…** dans n'importe quel menu `+` ou `⇄` de panneau) :
- **Sites IA :** `Perplexity`, `Mistral Le Chat`, `Poe`, `HuggingChat` et autres applications de chat web
- **Web UIs locales / auto-hébergées :** `Open WebUI`, `LibreChat`, `LobeChat`, `Dify`, portails de chat LAN/équipe
- **API compatibles OpenAI :** `Ollama` (sans configuration CORS), `LM Studio`, `vLLM`, `OpenRouter`, `DeepSeek API`, `OpenAI` et tout service `/v1/chat/completions` — [Guide de configuration ↗](https://panelize.dev/guides/add-custom-ai-and-api/)

<p align="center">
  <img src="assets/screenshots/settings.png" alt="Paramètres et gestion des fournisseurs d'IA" width="700">
</p>

---

## Installation

### Installation manuelle (ce fork — recommandée)

1. Téléchargez le code source depuis [ce dépôt](https://github.com/mazhenzhou1996/Panelize) (**Code → Download ZIP**, ou `git clone https://github.com/mazhenzhou1996/Panelize.git`)
2. Ouvrez `chrome://extensions/` (ou `edge://extensions/`)
3. Activez le **« Mode développeur »**
4. Cliquez sur **« Charger l'extension non empaquetée »** et sélectionnez le dossier extrait (racine du dépôt)
5. Appuyez sur `Cmd/Ctrl + Shift + E` pour ouvrir Panelize

### Chrome Web Store (original amont)

1. Visitez la page [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
2. Cliquez sur **« Add to Chrome »**
3. Appuyez sur `Cmd/Ctrl + Shift + E` pour ouvrir Panelize

> La fiche Chrome Web Store correspond à **l'original amont** et n'inclut pas les améliorations de ce fork (curseur de largeur de fenêtre, protection du défilement, fournisseurs Xiaohongshu / Muse, etc.). Utilisez l'installation manuelle ci-dessus pour ce fork.

### Microsoft Edge Add-ons (original amont)

1. Visitez la page [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)
2. Cliquez sur **« Obtenir »**
3. Appuyez sur `Cmd/Ctrl + Shift + E` pour ouvrir Panelize

> La fiche Edge Add-ons est également **l'original amont**. Pour les fonctionnalités décrites dans ce README, chargez ce dépôt comme extension non empaquetée.

> **Compatibilité navigateurs :** Chrome et Microsoft Edge sont officiellement pris en charge via les fiches amont ; ce fork et d'autres navigateurs basés sur Chromium (comme Brave et Arc) peuvent charger l'extension non empaquetée. Aucune version Firefox n'est actuellement maintenue.

<details>
<summary><strong>Installation manuelle (pour développeurs)</strong></summary>

1. Clonez ce fork : `git clone https://github.com/mazhenzhou1996/Panelize.git`
2. Ouvrez `chrome://extensions/` (ou `edge://extensions/`) et activez le **« Mode développeur »**
3. Cliquez sur **« Charger l'extension non empaquetée »** et sélectionnez la racine du dépôt
4. Après `git pull`, cliquez sur le bouton **Actualiser** de la carte de l'extension

</details>

---

## Démarrage rapide

1. **Connectez-vous à vos comptes IA** — ouvrez ChatGPT, Claude, Gemini, Doubao, Kimi, Xiaohongshu, etc. dans des onglets normaux du navigateur et connectez-vous comme d'habitude
2. **Appuyez sur `Cmd/Ctrl + Shift + E`** — ouvre l'espace de travail Panelize
3. **Choisissez une disposition (ou ajoutez des IA personnalisées)** — sélectionnez jusqu'à 12 panneaux (en 1×N, faites glisser le curseur **Window width** pour régler la largeur), ou cliquez sur `+` → **Ajouter une IA personnalisée / Plus de fournisseurs…** pour ajouter Perplexity, Ollama, OpenRouter, etc.
4. **Saisissez, joignez des fichiers si besoin et envoyez** — votre prompt part vers tous les panneaux actifs (non mis en sourdine) en même temps. Activez les fournisseurs optionnels comme Xiaohongshu ou Muse dans les paramètres et approuvez l'autorisation du site lorsque demandé

---

## Raccourcis clavier

| Action | Raccourci |
|--------|----------|
| Ouvrir Panelize | `Cmd/Ctrl + Shift + E` |
| Ouvrir la bibliothèque de prompts | `Cmd/Ctrl + Shift + L` |

Personnalisez les raccourcis dans `chrome://extensions/shortcuts` (ou `edge://extensions/shortcuts`).

---

## FAQ

**Comment poser la même question à ChatGPT, Claude et Gemini en même temps ?**
→ Installez ce fork comme extension non empaquetée, ouvrez-le avec `Cmd/Ctrl + Shift + E`, choisissez vos fournisseurs et votre disposition, saisissez votre prompt et cliquez sur **Send All**. Chaque réponse apparaît dans son propre panneau.

**Panelize est-il gratuit ? Faut-il des clés API ?**
→ Oui, Panelize est gratuit et sous licence MIT. Aucune clé API n'est nécessaire pour les chats IA intégrés ou les sites IA personnalisés : chaque panneau charge le site officiel du fournisseur avec votre compte habituel (les offres payantes comme ChatGPT Plus ou Claude Pro fonctionnent normalement). Les clés API ne sont nécessaires que si vous connectez en option un point de terminaison cloud compatible OpenAI (comme OpenRouter ou DeepSeek API), et les serveurs locaux comme Ollama n'ont besoin d'aucune clé.

**Puis-je envoyer des PDF et documents à plusieurs modèles IA à la fois ?**
→ Oui. Joignez PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG ou images dans la barre unifiée. Les pièces jointes suivent une vérification explicite **Fill → Submit** avec **Retry Failed** par panneau, les panneaux non compatibles sont ignorés proprement et les fichiers texte sont intégrés pour les panneaux Custom API. Voir le [Guide d'envoi de PDF et documents](https://panelize.dev/guides/send-pdf-to-multiple-ai-models/).

**Puis-je mettre en sourdine, maximiser ou réorganiser les panneaux sans perdre mes chats ?**
→ Oui. Cliquez sur **Mettre en sourdine** sur un panneau pour l'exclure de `Send All`, `Fill` et `Share` uniquement pour la session en cours sans le fermer ; cliquez sur **Maximiser** pour une vue plein écran sans rechargement ; faites glisser les en-têtes de panneau (et les onglets fournisseurs du haut dans ce fork) pour réorganiser sans perte via `Element.prototype.moveBefore()` natif de Chromium. En 1×N, faites glisser le curseur **Window width** pour régler la largeur.

**Puis-je ajouter Perplexity, Ollama local ou d'autres sites IA ?**
→ Oui. Ouvrez **Paramètres → Ajouter une IA personnalisée** (ou **Ajouter une IA personnalisée / Plus de fournisseurs…** dans le menu `+` / `⇄`) et choisissez **Site IA**, **Web local / auto-hébergé** ou **API compatible OpenAI**. Voir le [Guide de configuration Custom AI et API](https://panelize.dev/guides/add-custom-ai-and-api/).

**Pourquoi Panelize demande-t-il `cookies` et des autorisations d'en-têtes ?**
→ Panelize utilise `declarativeNetRequest` pour supprimer les en-têtes bloquant l'intégration (limité aux propres pages de Panelize sur Chrome 145+) afin que les sites des fournisseurs puissent se charger dans les panneaux, et pour omettre l'en-tête `Origin` de l'extension sur les requêtes Custom API afin que des API locales comme Ollama fonctionnent. L'API `cookies` est utilisée strictement en local dans deux cas étroits : attacher les cookies de session existants de `grok.com` aux connexions WebSocket propres à Grok `wss://grok.com/*` depuis les onglets Multi-Panel de premier niveau (session uniquement) et conserver vos choix de consentement aux cookies Grok ; et refléter à sens unique les cookies existants de premier niveau non `HttpOnly` vers la partition CHIPS isolée de l'extension pour ChatGLM, les sites HTTPS ajoutés par l'utilisateur et le fournisseur optionnel Xiaohongshu de ce fork. Les valeurs des cookies ne sont pas enregistrées dans les paramètres de Panelize et ne sont jamais envoyées à des serveurs Panelize ou à des tiers non concernés. Lire le tableau complet des autorisations dans [PRIVACY.md](PRIVACY.md).

**Utiliser Panelize enfreint-il les conditions d'utilisation des fournisseurs IA ?**
→ Panelize est un projet open source indépendant, sans affiliation ni approbation d'aucun fournisseur IA. Il ouvre le site officiel de chaque fournisseur dans votre navigateur avec votre propre connexion et n'envoie de prompts que lorsque vous déclenchez l'envoi. Les conditions d'utilisation varient selon les fournisseurs et peuvent changer : vérifiez celles des services que vous utilisez, nous ne pouvons pas garantir leur interprétation par un tiers.

**En quoi Panelize diffère-t-il de ChatHub ou ChatALL ?**
→ ChatHub et ChatALL placent de nombreux modèles derrière une interface de chat unifiée. Panelize affiche le vrai site de chaque fournisseur pour que vous gardiez vos offres, sélecteurs de modèle et historiques de chat — tout en pouvant mélanger des sites IA personnalisés et des panneaux API compatibles OpenAI. Voir [Panelize vs ChatHub](https://panelize.dev/alternatives/chathub/).

**En quoi ce fork amélioré diffère-t-il du Panelize amont ?**
→ Il conserve toutes les fonctionnalités amont et ajoute un curseur de largeur de fenêtre 1×N (200–2000 px), une protection du défilement horizontal pour les dispositions étroites, le saut et le glisser-déposer des onglets fournisseurs du haut, les fournisseurs optionnels Xiaohongshu et Muse avec synchronisation unidirectionnelle des cookies Xiaohongshu, une connexion ChatGPT plus fluide dans le panneau et les noms affichés 豆包 / 元宝. C'est un fork communautaire personnel basé sur Panelize 2.4.x ; les problèmes liés uniquement aux changements du fork vont dans les [Issues de ce dépôt](https://github.com/mazhenzhou1996/Panelize/issues).

## Dépannage

**Le fournisseur IA affiche une page de connexion ?**
→ Connectez-vous d'abord à ce fournisseur dans un onglet normal du navigateur, puis actualisez Panelize. Pour ChatGPT, ce fork permet aussi aux pages de connexion `auth.openai.com` de se charger directement dans le panneau.

**Les raccourcis ne fonctionnent pas ?**
→ Vérifiez les conflits dans `chrome://extensions/shortcuts` (ou `edge://extensions/shortcuts`).

**Qwen (Global) semble déconnecté après connexion ?**
→ Dans les paramètres, activez Qwen (Global) et approuvez l'accès à `chat.qwen.ai` et `auth.qwen.ai`, puis rechargez le panneau. Si Qwen a déjà invalidé la session, reconnectez-vous d'abord sur son site.

**Xiaohongshu ou Muse est absent ou semble déconnecté ?**
→ Ouvrez **Paramètres → Fournisseurs d'IA**, activez le fournisseur et approuvez l'autorisation du site, puis rechargez Panelize. Pour Xiaohongshu, connectez-vous d'abord sur `xiaohongshu.com` dans un onglet normal afin que les cookies existants de premier niveau non `HttpOnly` puissent être reflétés à sens unique dans la session isolée du panneau. Si le panneau reste déconnecté, actualisez-le une fois après vous être connecté sur le site principal.

**Besoin d'aide supplémentaire ?**
→ [Ouvrez une issue](https://github.com/mazhenzhou1996/Panelize/issues) pour les problèmes liés au fork, ou consultez les [issues amont](https://github.com/Manho/Panelize/issues) pour les sujets généraux.

---

## Développement et tests

```bash
npm install
npx playwright install chromium   # navigateur utilisé par les suites e2e et live
```

| Commande | Ce qu'elle exécute |
| --- | --- |
| `npm test` | Tests unitaires et d'intégration (Vitest + happy-dom) |
| `npm run test:e2e` | Tests e2e de l'extension : extension réelle contre sites fictifs locaux, headless et en parallèle |
| `npm run test:e2e:headed` | Idem avec fenêtres visibles pour le débogage (ou `PANELIZE_E2E_HEADED=1`) |
| `npm run test:live:login` | Ouvre le profil de test live dans une fenêtre normale pour se connecter aux fournisseurs |
| `npm run test:live` | Vérifications rapides contre les vrais sites des fournisseurs (manuel, hors CI) |

### Tests smoke live

La suite live détecte les changements des sites fournisseurs que les fixtures ne peuvent pas couvrir. Pour chaque fournisseur, elle ouvre la vraie page multi-panel, saisit dans l'entrée unifiée et clique sur **Fill**. Elle vérifie ensuite que le texte est arrivé dans le compositeur du fournisseur et que les sélecteurs d'envoi et de nouveau chat correspondent toujours. Sans `PANELIZE_LIVE_SEND`, elle vide ensuite le compositeur et recharge le panneau pour confirmer qu'aucun texte de test ne reste en brouillon. Un fournisseur dont le compositeur contient déjà un brouillon à vous est ignoré, le test ne touche donc jamais votre texte.

1. Lancez `npm run test:live:login` et connectez-vous à chaque fournisseur. Si un panneau semble encore déconnecté, connectez-vous dans ce panneau sur l'onglet multi-panel, car les iframes de panneau utilisent un stockage partitionné. Quittez le navigateur quand vous avez terminé (Cmd+Q sur macOS) ; au-delà de 12 fournisseurs, le lot suivant s'ouvre. Les connexions sont conservées dans le profil, c'est donc une étape unique.
2. Lancez `npm run test:live`, idéalement avant chaque version. Par défaut il ouvre une fenêtre visible, car plusieurs sites bloquent les navigateurs headless.
3. En cas d'échec, une capture d'écran et le HTML du frame du fournisseur sont enregistrés sous `test-results/live/`.

| Variable | Défaut | Signification |
| --- | --- | --- |
| `PANELIZE_LIVE_PROFILE` | `~/.panelize-live-profile` | Dossier de profil conservant les connexions |
| `PANELIZE_LIVE_PROVIDERS` | tous les fournisseurs | IDs séparés par des virgules, ex. `chatgpt,doubao` |
| `PANELIZE_LIVE_SEND` | désactivé | `1` envoie réellement le prompt, ce qui consomme le quota du fournisseur |
| `PANELIZE_LIVE_HEADLESS` | désactivé | `1` s'exécute sans interface ; prévoyez des défis Cloudflare sur certains sites |

---

## Contribuer

Un bug ? Une idée ? Les contributions sont bienvenues :
- 🐛 Signaler des bugs via [GitHub Issues](https://github.com/mazhenzhou1996/Panelize/issues)
- 💡 Proposer des fonctionnalités
- 🌍 Aider à traduire dans d'autres langues
- 🔧 Soumettre des pull requests

Les corrections qui s'appliquent aussi au projet original peuvent être proposées en amont à [Manho/Panelize](https://github.com/Manho/Panelize).

---

## Soutien

Panelize est gratuit et open source. Si ce fork vous fait gagner du temps, vous pouvez mettre une ⭐ à [ce dépôt](https://github.com/mazhenzhou1996/Panelize) pour aider d'autres personnes à le trouver, ou [offrir un café à l'auteur amont ↗](https://www.creem.io/product/prod_251L781OFoY218MIE84jx1) pour soutenir le développement du projet original.

---

## Licence

MIT License — voir [LICENSE](LICENSE) pour plus de détails.

---

<p align="center">
  <strong>Open source et transparent par conception</strong><br>
  Available in 10 languages
</p>

<p align="center">
  <sub>Pour toutes celles et ceux qui en ont assez de changer d'onglet entre assistants IA.</sub>
</p>