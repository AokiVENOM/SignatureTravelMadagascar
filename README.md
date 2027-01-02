# Signature Travel Madagascar - site en HTML, CSS et JavaScript

Version sans React, sans Node et sans build : de simples fichiers à ouvrir ou à envoyer sur un hébergement.

## Voir le site

- Double-clique sur `index.html` (ça marche directement dans le navigateur), ou
- lance un petit serveur local dans ce dossier : `python3 -m http.server 8000` puis ouvre http://localhost:8000
- Dans PhpStorm : clic droit sur `index.html` > Open in > Browser.

## Structure

```
index.html, a-propos.html, destinations.html, circuits.html, infos-pratiques.html,
actualites.html, galerie.html, contact.html, devis.html, mentions-legales.html, 404.html
destination.html?slug=...   (fiche destination, remplie par JavaScript)
circuit.html?id=...         (fiche circuit, remplie par JavaScript)
css/style.css               (toute la mise en forme, variables --stm-* en haut du fichier)
js/data.js                  (TON CONTENU : infos du site, destinations, circuits, FAQ, articles, galerie)
js/api.js                   (adresse de l'API Symfony et envoi des formulaires)
js/i18n.js                  (moteur de traduction FR / EN / 中文 + menu de langue)
js/lang-en.js               (pack anglais : textes français -> anglais)
js/lang-zh.js               (pack chinois : textes anglais -> chinois)
js/app.js                   (navbar, footer, filtres, formulaire de devis en 4 étapes, contact, galerie...)
images/                     (logo, favicon, illustration du hero)
```

## Modifier le contenu

- Téléphone, email, WhatsApp, réseaux, partenaires, destinations, circuits, textes de la FAQ, articles, photos de la galerie : tout est dans `js/data.js`.
- Prix : `price: null` affiche "Sur devis" ; mets un nombre (en euros) pour afficher "À partir de ... €".
- Photos : renseigne `image: 'images/ma-photo.jpg'` sur une destination ou un circuit (et `src` dans la galerie).
- Textes des pages "À propos", accueil (hero), mentions légales : directement dans les fichiers `.html`.

## Brancher le backend Symfony

Dans `js/api.js`, renseigne l'adresse de l'API :

```js
window.STM_API_URL = 'http://localhost:8000';   // ou https://api.ton-domaine.com
```

Le site envoie alors en JSON : `POST /api/quotes` (devis) et `POST /api/contact` (message).
Pense à autoriser le domaine du site dans le CORS de Symfony. Tant que l'adresse est vide, le site est en "mode démo" (rien n'est envoyé, un message l'indique).

## Mise en ligne

Envoie tout le dossier sur l'hébergement (dossier `public_html` ou équivalent). Aucune installation côté serveur.

## À savoir

- La navbar et le footer sont ajoutés par `js/app.js` : si tu les modifies, c'est dans ce fichier (fonctions `renderNavbar` et `renderFooter`).
- Le menu de langue (FR / EN / 中文) traduit tout le site, sans API externe (choix mémorisé dans le navigateur ; `?lang=fr|en|zh` force une langue). Le français reste la langue d'écriture. Quand tu modifies un texte dans `data.js` ou une page : mets à jour sa traduction anglaise dans `js/lang-en.js`, puis sa traduction chinoise dans `js/lang-zh.js` (le chinois est écrit en face du texte ANGLAIS). Un texte sans traduction reste en français.
- Ajouter une langue : créer `js/lang-xx.js` sur le modèle de `lang-zh.js`, la déclarer dans `LANGS` (`js/i18n.js`) et la charger avant `i18n.js` dans les pages (et dans la liste des scripts si tu régénères les pages).
- Les fiches destination et circuit sont générées par JavaScript : pour un meilleur référencement Google à long terme, on pourra plus tard générer des pages HTML dédiées (ou passer par le backend).

## Assistant IA Signature AI (OpenAI)

Le site intègre maintenant une fenêtre de chat flottante sur toutes les pages. Pour activer les réponses IA, déployez le backend sécurisé Cloudflare Worker décrit dans `backend/cloudflare-worker/README.md`, puis remplacez `ENDPOINT` dans `js/signature-ai.js` par l'URL réelle du Worker (`https://...workers.dev/chat`).

**Important :** ne placez jamais la clé OpenAI dans les fichiers du site. Les appels API sont facturés séparément de l'abonnement ChatGPT. Avant une mise en production publique, configurez une limite de débit Cloudflare et un budget/une alerte de dépenses OpenAI.
