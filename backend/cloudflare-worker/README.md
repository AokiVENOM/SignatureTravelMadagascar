# Déployer le backend Signature AI (Cloudflare Workers)

GitHub Pages ne peut pas garder une clé API secrète. Ce Worker sert de passerelle sécurisée entre le chat du site et l'API OpenAI.

## 1. Créer le Worker
1. Créez un compte sur https://dash.cloudflare.com/ et ouvrez **Workers & Pages**.
2. Créez un Worker nommé `signature-ai`.
3. Collez le contenu de `worker.js` dans l'éditeur, puis déployez.
4. Dans **Settings > Variables and Secrets**, ajoutez :
   - `OPENAI_API_KEY` : secret contenant votre clé API OpenAI.
   - `ALLOWED_ORIGIN` : `https://aokivenom.github.io` (à adapter au propriétaire réel du dépôt GitHub).
   - `OPENAI_MODEL` : `gpt-5-mini` (facultatif).
5. Redéployez le Worker après avoir ajouté les variables.

L'URL du Worker sera du type `https://signature-ai.VOTRE-COMPTE.workers.dev`.

## 2. Connecter le site
Dans `js/signature-ai.js`, remplacez la constante `ENDPOINT` par :
`https://signature-ai.VOTRE-COMPTE.workers.dev/chat`

## 3. Clé et facturation
- Créez une clé dans https://platform.openai.com/api-keys.
- Configurez la facturation API dans la plateforme OpenAI : l'abonnement ChatGPT ne paie pas automatiquement les appels API.
- Ne mettez jamais cette clé dans un fichier HTML, CSS ou JavaScript du site.

## 4. Avant l'ouverture publique
Ajoutez une règle de limitation de débit (rate limiting) dans Cloudflare pour `POST /chat`, surveillez l'usage API et fixez un budget/une alerte de dépenses dans OpenAI. Le Worker limite déjà la taille des messages et l'historique, mais un site public doit aussi être protégé contre les abus.
