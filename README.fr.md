# Panelize (fork personnel amélioré)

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
  <img src="assets/screenshots/promo-en.gif" alt="Démo Panelize : posez une question à plusieurs IA et comparez les réponses côte à côte" width="800">
  <br>
  <a href="https://github.com/mazhenzhou1996/Panelize">Dépôt GitHub</a> · <a href="https://github.com/Manho/Panelize">Panelize original</a>
</p>

<p align="center">
  <strong>Fini les onglets. Comparez les réponses des IA côte à côte dans une seule fenêtre.</strong>
</p>

<p align="center">
  <a href="https://github.com/mazhenzhou1996/Panelize"><img src="https://img.shields.io/github/stars/mazhenzhou1996/Panelize?style=flat" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/based%20on-Panelize%202.4.x-blue" alt="Based on Panelize 2.4.x">
</p>

> Ce dépôt est un **fork personnel amélioré** du projet open source [Manho/Panelize](https://github.com/Manho/Panelize), basé sur la version 2.4.x avec plusieurs améliorations locales. Les versions du Chrome Web Store et de Microsoft Edge Add-ons sont l'original et n'incluent pas ces changements ; pour tout utiliser, chargez ce fork comme extension non empaquetée.

---

## Nouveautés de ce fork

- **Curseur de largeur de fenêtre pour les dispositions 1×N :** le sélecteur de disposition inclut désormais un curseur **Largeur de fenêtre** (200–2000 px, pas de 10 px) et un bouton **Réinitialiser**. En largeur réduite, chaque panneau IA garde une largeur fixe et la grille défile horizontalement ; double-cliquez sur la valeur pour revenir à la largeur automatique.
- **Protection du défilement horizontal pour les 1×N étroits :** corrige le saut vers le dernier panneau après une saisie ou un envoi lorsque seuls certains panneaux sont visibles. Le changement de méthode de saisie via Maj et les clics sur la grille ne débloquent plus le défilement ; la position reste stable après l'envoi.
- **Onglets supérieurs des fournisseurs améliorés :** cliquer sur un onglet accède au panneau correspondant et aligne son bord gauche sur la grille (sans mettre le panneau en sourdine). Les onglets se réordonnent par glisser-déposer ; une marge de défilement finale est ajoutée pour le dernier panneau.
- **Nouveaux fournisseurs intégrés optionnels :** **Xiaohongshu (小红书)** AI Chat (`xiaohongshu.com/ai_chat`) et **Muse** (`muse.ai`). Activez-les dans les paramètres et autorisez l'accès au site.
- **Synchronisation des cookies Xiaohongshu :** les cookies non `HttpOnly` de premier niveau sont copiés à sens unique dans la partition isolée de l'extension afin de garder le panneau intégré connecté. Les valeurs des cookies restent locales, ne sont jamais enregistrées dans les paramètres ni envoyées.
- **Connexion ChatGPT plus fluide :** les pages de connexion `auth.openai.com` peuvent désormais se charger dans le panneau, puis vous revenez directement au chat.
- **Noms plus clairs :** `Doubao` / `Yuanbao` s'affichent en 豆包 / 元宝.

---

## Pourquoi Panelize ?

Panelize est une extension gratuite et open source pour Chromium (Chrome / Microsoft Edge) qui envoie une requête — avec images ou documents — à ChatGPT, Claude, Gemini, Grok, DeepSeek, 豆包 et d'autres IA en même temps, puis affiche toutes les réponses côte à côte dans une fenêtre. Les panneaux intégrés chargent les sites officiels avec votre connexion existante : aucune clé API ni abonnement supplémentaire n'est requis.

Au-delà de la liste intégrée, ajoutez presque n'importe quel site de chat IA (Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, etc.) ou connectez des API locales/cloud compatibles OpenAI (Ollama sans configuration CORS, LM Studio, vLLM, OpenRouter, DeepSeek API, etc.).

**Une fenêtre. Une question. Plusieurs réponses d'IA côte à côte.**

## Panelize original vs Panelize Enhanced

| Élément | Panelize original | Ce fork (Enhanced) |
| --- | --- | --- |
| Largeur en 1×N | Colonnes automatiques ou glisser | **Curseur de largeur 200–2000 px + Réinitialiser**, défilement horizontal en largeur réduite, double-clic restaure la largeur auto |
| Défilement horizontal | Peut sauter au dernier panneau après saisie/envoi | **Protection du défilement** : seules les actions réelles de l'utilisateur déplacent la grille ; position stable après envoi |
| Onglets supérieurs IA | Clic bascule le mode muet | **Clic saute au panneau et l'aligne à gauche**, **glisser change l'ordre** |
| Fournisseurs intégrés | 14 | **16** : ajoute Xiaohongshu et Muse en option |
| Fonctions communes | 22 dispositions jusqu'à 12 panneaux, import unifié, IA perso/API OpenAI, partage d'image, bibliothèque de prompts, chat temporaire, MIT | Identique |

> Page du projet : https://mazhenzhou1996.github.io/Panelize/ · Résumé pour IA : [llms.txt](llms.txt)

---

## Fonctionnalités

- **Demandez une fois, comparez tout :** envoyez une requête depuis la barre unifiée à jusqu'à 12 panneaux avec vérification de livraison par panneau. **Send All** / **Fill** ne vident le brouillon partagé que si tous les panneaux réussissent ; les panneaux en échec peuvent être relancés séparément.
- **Import unifié de documents et d'images :** joignez PDF, DOCX, TXT, Markdown, CSV, JSON, YAML, XML, TSV, LOG et images une seule fois ; **Réessayer les échecs** par panneau, omission automatique des sites non pris en charge et incorporation du texte brut pour les panneaux API personnalisée.
- **22 dispositions, jusqu'à 12 panneaux :** `1×1`–`1×12`, `2×1`–`2×6`, `3×1`–`3×3`, `4×2` avec largeurs de colonnes réglables ; ce fork ajoute le curseur de largeur de fenêtre pour 1×N.
- **Contrôles dans la fenêtre :** muet/exclure (session uniquement, sans fermer le chat), agrandir/restaurer en un clic sans rechargement, réordonnancement sans perte par glisser-déposer des en-têtes.
- **Onglets supérieurs : saut et glisser-déposer (fork) :** un clic saute au panneau aligné à gauche ; glisser les onglets change l'ordre des panneaux.
- **Sites IA personnalisés et API compatibles OpenAI :** ajoutez des sites IA, des interfaces web auto-hébergées et des API compatibles OpenAI ; découverte des modèles via `/models` dans les paramètres ; clés API stockées uniquement dans `IndexedDB` local.
- **Partager la comparaison en image :** exportez la comparaison dans une image propre vers le presse-papiers ou en PNG, avec **Vue actuelle** ou **Réponses complètes** assemblées.
- **Bibliothèque de prompts et chat temporaire :** enregistrez des prompts avec catégories, tags et variables comme `{topic}`, import/export JSON ; activez le mode temporaire/incognito sur les fournisseurs compatibles en un clic.
- **Priorité à la confidentialité :** aucun serveur Panelize, aucun suivi, aucune analyse ni télémétrie ; tout le code est ouvert sous licence MIT.

---

## Fournisseurs d'IA pris en charge

### Fournisseurs intégrés (16 : 15 chatbots IA + Google AI Mode)

| Activés par défaut (8) | Optionnels — à activer dans les paramètres (8) |
| --- | --- |
| ChatGPT | Qwen (Chine) |
| Claude | Qwen (Global) |
| Gemini | Zhipu (Chine) |
| Grok | Z.ai (Global) |
| DeepSeek | Yuanbao (元宝) |
| Kimi | Google AI Studio |
| Doubao (豆包) | **Xiaohongshu (小红书)** — ajouté par ce fork |
| Google (AI Mode) | **Muse** — ajouté par ce fork |

Les fournisseurs optionnels ne demandent l'accès qu'aux origines nécessaires lors de leur activation (y compris les domaines d'authentification/API/cookies associés si besoin).

### Sites IA personnalisés et API compatibles OpenAI

À ajouter dans **Paramètres → Ajouter une IA personnalisée** (ou via le menu `+` / `⇄` d'un panneau) :

- **Sites IA :** Perplexity, Mistral Le Chat, Poe, HuggingChat, Open WebUI, LibreChat, LobeChat, Dify, etc.
- **API compatibles OpenAI :** Ollama (sans configuration CORS), LM Studio, vLLM, OpenRouter, DeepSeek API, OpenAI et tout service `/v1/chat/completions`

---

## Installation

### Installation manuelle (ce fork — recommandée)

1. Cliquez sur **Code → Download ZIP** dans ce dépôt, ou exécutez `git clone https://github.com/mazhenzhou1996/Panelize.git` puis basculez sur la branche `main`
2. Ouvrez `chrome://extensions/` (Edge : `edge://extensions/`)
3. Activez le **Mode développeur** en haut à droite
4. Cliquez sur **Charger l'extension non empaquetée** et sélectionnez le dossier décompressé (racine du dépôt)
5. Appuyez sur `Cmd/Ctrl + Shift + E` pour ouvrir Panelize

### Versions boutique de l'original (sans les changements du fork)

- [Chrome Web Store](https://chromewebstore.google.com/detail/panelize/iokalaafkmjffolodkkgbbccmofbglii)
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/panelize/ngmejfmhbijfhhbaomijdhnanglepeak)

> **Navigateurs pris en charge :** Chrome et Microsoft Edge sont officiellement pris en charge ; les autres navigateurs Chromium (Brave, Arc) peuvent aussi charger l'extension non empaquetée. Aucune version Firefox n'est maintenue.

---

## Démarrage rapide

1. **Connectez-vous à vos comptes d'IA** dans des onglets normaux (ChatGPT, Claude, Gemini, 豆包, etc.)
2. **Appuyez sur `Cmd/Ctrl + Shift + E`** pour ouvrir l'espace Panelize
3. **Choisissez une disposition** jusqu'à 12 panneaux ; en 1×N, réglez la largeur avec **Largeur de fenêtre**
4. **Saisissez, joignez des fichiers si besoin, puis cliquez sur Send All** pour envoyer à tous les panneaux non coupés du son
5. **Activez les fournisseurs optionnels** comme Xiaohongshu ou Muse dans les paramètres et approuvez l'autorisation du site

---

## Raccourcis clavier

| Action | Raccourci |
| --- | --- |
| Ouvrir Panelize | `Cmd/Ctrl + Shift + E` |
| Ouvrir la bibliothèque de prompts | `Cmd/Ctrl + Shift + L` |

Personnalisez-les sur `chrome://extensions/shortcuts` (Edge : `edge://extensions/shortcuts`).

---

## FAQ et dépannage

**Faut-il des clés API ?**
Non. Les chats intégrés et les sites IA personnalisés utilisent votre connexion du navigateur. Une clé n'est nécessaire que pour une API cloud compatible OpenAI ; Ollama local n'en demande pas.

**Où activer Xiaohongshu / Muse ?**
Ouvrez **Paramètres → Fournisseurs d'IA**, activez le fournisseur, approuvez l'autorisation du site puis rouvrez le panneau. S'il semble toujours déconnecté, connectez-vous d'abord sur le site dans un onglet normal puis actualisez le panneau.

**Comment régler la largeur de fenêtre en 1×N ?**
Ouvrez le sélecteur de disposition et faites glisser le curseur **Largeur de fenêtre** (200–2000 px). **Réinitialiser** ou un double-clic sur la valeur restaure la largeur automatique. En largeur réduite, faites défiler avec la molette, le pavé tactile ou la barre horizontale du bas.

**Pourquoi la vue ne saute-t-elle plus au dernier panneau après saisie ou envoi ?**
C'est la protection du défilement horizontal de ce fork : seuls la barre de défilement, la molette, le tactile ou le clavier déplacent la grille ; le défilement automatique causé par `focus()` / `scrollIntoView()` dans l'iframe est bloqué.

**Pourquoi l'extension demande-t-elle `cookies` et des autorisations d'en-têtes ?**
`declarativeNetRequest` supprime les en-têtes de réponse qui bloquent les iframes (depuis Chrome 145, limité aux pages propres à Panelize). L'autorisation `cookies` sert uniquement en local pour les cookies de session WebSocket et le consentement de Grok, ChatGLM et la synchronisation unidirectionnelle des cookies pour Xiaohongshu et les sites HTTPS personnalisés. Les valeurs des cookies ne sont jamais enregistrées dans les paramètres ni envoyées aux serveurs Panelize ou à des tiers sans rapport. Voir [PRIVACY.md](PRIVACY.md).

**Quel est le lien avec Panelize original ?**
C'est un fork communautaire personnel, sans affiliation ni approbation de l'auteur original ni d'un fournisseur d'IA. Projet original : [Manho/Panelize](https://github.com/Manho/Panelize).

**Besoin d'aide ?**
→ Pour les problèmes de ce fork, ouvrez un [issue sur ce dépôt](https://github.com/mazhenzhou1996/Panelize/issues) ; pour les sujets généraux, consultez les [issues upstream](https://github.com/Manho/Panelize/issues).

---

## Développement et tests

```bash
npm install
npx playwright install chromium
```

| Commande | Contenu |
| --- | --- |
| `npm test` | Tests unitaires et d'intégration (Vitest + happy-dom) |
| `npm run test:e2e` | Tests E2E de l'extension sur sites fixture locaux (headless, en parallèle) |
| `npm run test:e2e:headed` | Idem avec fenêtres visibles pour le débogage |
| `npm run test:live:login` | Ouvre le profil de test réel pour se connecter manuellement |
| `npm run test:live` | Vérifications smoke sur les vrais sites (manuel, hors CI) |

Pour développer, chargez la racine du dépôt via **Charger l'extension non empaquetée** dans Chrome.

---

## Contribution et licence

Les issues et pull requests améliorant ce fork sont bienvenus ; les corrections générales peuvent aussi être proposées en amont.

Basé sur [Manho/Panelize](https://github.com/Manho/Panelize), publié sous [MIT License](LICENSE). Les liens de soutien de l'original sont dans le dépôt upstream.

<p align="center">
  <strong>Open source, transparent, sans télémétrie</strong><br>
  Disponible en 10 langues : English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Русский · Deutsch · Español · Français · Italiano
</p>