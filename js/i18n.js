// Traduction du site (FR / EN / 中文).
//
// Le site est écrit en français. Pour une autre langue, ce fichier remplace chaque texte français
// par son équivalent, à partir d'un "pack de langue" chargé avant lui :
//  - js/lang-en.js : anglais (contenu de data.js + textes de l'interface, en face du français) ;
//  - js/lang-zh.js : chinois simplifié, écrit en face des textes ANGLAIS de lang-en.js.
// Pour ajouter une langue : crée js/lang-xx.js (voir lang-zh.js), ajoute-la dans LANGS ci-dessous
// et charge le fichier avant i18n.js dans les pages.
// Le choix est mémorisé dans le navigateur (localStorage) ; ?lang=fr|en|zh force une langue.

(function () {
  'use strict';

  var STM = window.STM;
  var PACKS = window.STM_PACKS || {};

  var LANGS = [
    { code: 'fr', label: 'Français', short: 'FR', htmlLang: 'fr', locale: 'fr-FR', switchTo: 'Changer de langue' },
    { code: 'en', label: 'English', short: 'EN', htmlLang: 'en', locale: 'en-US', switchTo: 'Switch language' },
    { code: 'zh', label: '中文', short: '中文', htmlLang: 'zh-CN', locale: 'zh-CN', switchTo: '切换语言' },
  ].filter(function (l) { return l.code === 'fr' || PACKS[l.code]; });

  function known(code) { return LANGS.some(function (l) { return l.code === code; }); }

  /* ---------------- Choix de la langue ---------------- */
  var stored = null;
  try { stored = localStorage.getItem('stm_lang'); } catch (e) { /* stockage indisponible */ }
  var fromUrl = new URLSearchParams(location.search).get('lang');
  var lang = known(fromUrl) ? fromUrl : known(stored) ? stored : 'fr';
  try { localStorage.setItem('stm_lang', lang); } catch (e) { /* ignore */ }
  var current = LANGS.filter(function (l) { return l.code === lang; })[0];
  document.documentElement.lang = current.htmlLang;

  window.STM_LANG = lang;
  window.STM_LOCALE = current.locale;
  window.STM_I18N = {
    lang: lang,
    langs: LANGS,
    setLang: function (next) {
      try { localStorage.setItem('stm_lang', next); } catch (e) { /* ignore */ }
      var url = new URL(location.href);
      url.searchParams.delete('lang');
      location.href = url.toString();
    },
    init: function () {},
  };
  if (lang === 'fr') return; // français : rien à traduire

  /* ---------------- Construction du dictionnaire (français -> langue choisie) ---------------- */
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }

  // Associe chaque texte français de data.js au texte situé au même endroit dans le pack
  function pair(target, fr, other) {
    if (typeof other === 'string') {
      if (typeof fr === 'string') target[norm(fr)] = other;
    } else if (Array.isArray(other)) {
      other.forEach(function (item, i) { pair(target, fr && fr[i], item); });
    } else if (other && typeof other === 'object') {
      Object.keys(other).forEach(function (k) { pair(target, fr && fr[k], other[k]); });
    }
  }

  // Français -> anglais (toujours construit : le chinois s'appuie dessus)
  var enDict = {};
  if (PACKS.en) {
    Object.keys(PACKS.en.data).forEach(function (key) { pair(enDict, STM[key], PACKS.en.data[key]); });
    Object.keys(PACKS.en.ui).forEach(function (fr) { enDict[norm(fr)] = PACKS.en.ui[fr]; });
  }

  var pack = PACKS[lang];
  var dict = {};
  if (lang === 'en') {
    dict = enDict;
  } else {
    // Autre langue : pack.map = { 'texte anglais': 'traduction' }
    Object.keys(enDict).forEach(function (fr) {
      var en = enDict[fr];
      if (Object.prototype.hasOwnProperty.call(pack.map, en)) dict[fr] = pack.map[en];
    });
  }

  /* ---------------- Traduction d'un texte ---------------- */
  var rules = [];

  // Renvoie la traduction, ou null s'il n'y en a pas
  function translate(text) {
    var n = norm(text);
    if (!n) return null;
    if (Object.prototype.hasOwnProperty.call(dict, n)) return dict[n];
    if (n.indexOf(' | ') !== -1) { // titre d'onglet : "Page | Site"
      var parts = n.split(' | ').map(T);
      return parts.join(' | ');
    }
    for (var i = 0; i < rules.length; i++) {
      var m = n.match(rules[i][0]);
      if (m) return rules[i][1](m);
    }
    return null;
  }
  function T(text) { var r = translate(text); return r === null ? text : r; }
  rules = pack.rules(T);

  /* ---------------- Traduction de la page ---------------- */
  var ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1 };

  function translateTextNode(node) {
    var value = node.nodeValue;
    var result = translate(value);
    if (result === null || result === norm(value)) return;
    var lead = value.match(/^\s*/)[0];
    var trail = value.match(/\s*$/)[0];
    node.nodeValue = lead + result + trail;
  }

  function translateElementAttrs(el) {
    ATTRS.forEach(function (a) {
      if (el.hasAttribute && el.hasAttribute(a)) {
        var r = translate(el.getAttribute(a));
        if (r !== null) el.setAttribute(a, r);
      }
    });
    if (el.tagName === 'META' && el.getAttribute('name') === 'description') {
      var d = translate(el.getAttribute('content'));
      if (d !== null) el.setAttribute('content', d);
    }
  }

  function translateTree(root) {
    if (root.nodeType === 3) { translateTextNode(root); return; }
    if (root.nodeType !== 1 || SKIP[root.tagName]) return;
    translateElementAttrs(root);
    for (var child = root.firstChild; child; child = child.nextSibling) translateTree(child);
  }

  window.STM_I18N.init = function () {
    translateTree(document.documentElement);
    // Tout contenu ajouté ensuite (formulaires, cartes, fiches...) est traduit automatiquement
    new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(translateTree);
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  };
})();
