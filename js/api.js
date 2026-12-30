// Appels vers l'API Symfony (formulaires de devis et de contact).
//
// Pour brancher le backend, renseigne l'adresse de l'API ci-dessous, par exemple :
//   window.STM_API_URL = 'https://api.ton-domaine.com';
// En local avec Symfony : 'http://localhost:8000'
// Tant que la valeur est vide, le site fonctionne en "mode démo" : rien n'est envoyé.

window.STM_API_URL = '';

(function () {
  async function post(path, data) {
    var base = window.STM_API_URL || '';
    if (!base) {
      console.info('[STM] Mode démo (STM_API_URL vide) : ' + path, data);
      await new Promise(function (resolve) { setTimeout(resolve, 600); });
      return { ok: true, demo: true };
    }

    var response = await fetch(base + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Erreur ' + response.status);
    var body = await response.json().catch(function () { return {}; });
    return Object.assign({ ok: true, demo: false }, body);
  }

  window.STM_API = {
    /** POST /api/quotes : demande de devis */
    submitQuote: function (data) { return post('/api/quotes', data); },
    /** POST /api/contact : message de contact */
    submitContact: function (data) { return post('/api/contact', data); },
  };
})();
