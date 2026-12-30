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
- Le bouton FR / EN ne change que son étiquette : les textes ne sont pas encore traduits.
- Les fiches destination et circuit sont générées par JavaScript : pour un meilleur référencement Google à long terme, on pourra plus tard générer des pages HTML dédiées (ou passer par le backend).
