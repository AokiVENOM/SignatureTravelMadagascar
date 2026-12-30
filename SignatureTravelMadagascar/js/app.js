// Signature Travel Madagascar : script commun à toutes les pages (HTML + JavaScript simple, sans build).
// Il injecte la navbar et le footer, puis lance le code de la page courante (body[data-page]).

(function () {
  'use strict';

  var STM = window.STM;
  var site = STM.site;
  var API = window.STM_API;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ------------------------------------------------------------------ */
  /* Outils                                                              */
  /* ------------------------------------------------------------------ */

  // Échappe le texte avant de l'insérer dans du HTML
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  function telHref(phone) { return 'tel:' + phone.replace(/\s/g, ''); }

  function setTitle(title) {
    document.title = title ? title + ' | ' + site.name : site.name + ' | Circuits sur mesure à Madagascar';
  }

  function currentPage() {
    var name = location.pathname.split('/').pop();
    return name === '' ? 'index.html' : name;
  }

  /* ------------------------------------------------------------------ */
  /* Composants (fonctions qui renvoient du HTML)                        */
  /* ------------------------------------------------------------------ */

  // Bouton ou lien. opts : { href, external, variant, size, className, label, attrs }
  function button(opts) {
    var cls = 'btn btn--' + (opts.variant || 'primary') + ' btn--' + (opts.size || 'md') + (opts.className ? ' ' + opts.className : '');
    if (opts.href) {
      var ext = opts.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(opts.href) + '" class="' + cls + '"' + ext + '>' + opts.label + '</a>';
    }
    return '<button type="' + (opts.type || 'button') + '" class="' + cls + '"' + (opts.attrs ? ' ' + opts.attrs : '') + '>' + opts.label + '</button>';
  }

  function cover(image, tone, alt, ratio, inner) {
    return (
      '<div class="cover cover--' + esc(tone || 'highland') + '" style="aspect-ratio:' + esc(ratio || '16 / 10') + '">' +
      (image ? '<img class="cover__img" src="' + esc(image) + '" alt="' + esc(alt || '') + '" loading="lazy">' : '') +
      (inner || '') +
      '</div>'
    );
  }

  var LEVEL_CLASS = { Facile: 'easy', 'Modéré': 'medium', Difficile: 'hard' };

  function circuitCard(c) {
    return (
      '<article class="glass-card glass-card--hover circuit" style="padding:0">' +
      '<a href="circuit.html?id=' + encodeURIComponent(c.id) + '" class="circuit__link">' +
      cover(c.image, c.tone, c.title, '16 / 10',
        '<span class="circuit__category">' + esc(c.category) + '</span><span class="circuit__days">' + c.days + ' jours</span>') +
      '<div class="circuit__body">' +
      '<h3 class="circuit__title">' + esc(c.title) + '</h3>' +
      '<p class="circuit__summary">' + esc(c.summary) + '</p>' +
      '<dl class="circuit__meta">' +
      '<div><dt>Difficulté</dt><dd class="circuit__level--' + (LEVEL_CLASS[c.difficulty] || 'easy') + '">' + esc(c.difficulty) + '</dd></div>' +
      '<div><dt>Saison</dt><dd>' + esc(c.season) + '</dd></div>' +
      '<div><dt>Tarif</dt><dd>' + (c.price ? 'À partir de ' + esc(c.price) + ' €' : 'Sur devis') + '</dd></div>' +
      '</dl>' +
      '<span class="circuit__more">Voir le circuit</span>' +
      '</div></a></article>'
    );
  }

  function destinationCard(d) {
    return (
      '<article class="glass-card glass-card--hover destination" style="padding:0">' +
      '<a href="destination.html?slug=' + encodeURIComponent(d.slug) + '" class="destination__link">' +
      cover(d.image, d.tone, d.name, '4 / 3', '<span class="destination__region">' + esc(d.region) + '</span>') +
      '<div class="destination__body">' +
      '<h3 class="destination__name">' + esc(d.name) + '</h3>' +
      '<p class="destination__intro">' + esc(d.intro) + '</p>' +
      '<p class="destination__season"><strong>Meilleure période :</strong> ' + esc(d.bestSeason) + '</p>' +
      '<span class="destination__more">Découvrir</span>' +
      '</div></a></article>'
    );
  }

  function accordion(items) {
    return (
      '<div class="accordion">' +
      items.map(function (it) {
        return '<details' + (it.id ? ' id="' + esc(it.id) + '"' : '') + ' class="accordion__item">' +
          '<summary class="accordion__question">' + esc(it.q) + '</summary>' +
          '<div class="accordion__answer">' + esc(it.a) + '</div></details>';
      }).join('') +
      '</div>'
    );
  }

  function pageHeader(opts) {
    return (
      '<section class="page-header"><div class="container page-header__inner">' +
      (opts.eyebrow ? '<p class="page-header__eyebrow">' + esc(opts.eyebrow) + '</p>' : '') +
      '<h1 class="page-header__title">' + esc(opts.title) + '</h1>' +
      (opts.subtitle ? '<p class="page-header__subtitle">' + esc(opts.subtitle) + '</p>' : '') +
      (opts.extra || '') +
      '</div></section>'
    );
  }

  function ctaBand() {
    return (
      '<section class="cta"><div class="container cta__inner">' +
      '<div class="cta__text"><h2 class="cta__title">Un projet de voyage à Madagascar ?</h2>' +
      '<p>Parlez-nous de vos envies : nous composons un itinéraire sur mesure et vous envoyons un devis.</p></div>' +
      '<div class="cta__actions">' +
      button({ href: 'devis.html', variant: 'accent', size: 'lg', label: 'Demander un devis' }) +
      button({ href: site.whatsapp, external: true, variant: 'glass', size: 'lg', label: 'WhatsApp' }) +
      '</div></div></section>'
    );
  }

  function notFoundHtml() {
    return (
      pageHeader({ eyebrow: 'Erreur 404', title: 'Page introuvable', subtitle: "Cette page n'existe pas ou a été déplacée." }) +
      '<section class="section container" style="text-align:center">' +
      button({ href: 'index.html', label: "Retour à l'accueil" }) +
      '</section>'
    );
  }

  function field(label, htmlFor, inner, opts) {
    opts = opts || {};
    return (
      '<div class="field">' +
      (label ? '<label class="field__label"' + (htmlFor ? ' for="' + htmlFor + '"' : '') + '>' + label + '</label>' : '') +
      inner +
      (opts.hint && !opts.error ? '<span class="field__hint">' + opts.hint + '</span>' : '') +
      (opts.error ? '<span class="field__error" role="alert">' + esc(opts.error) + '</span>' : '') +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------ */
  /* Navbar + footer (injectés sur toutes les pages)                     */
  /* ------------------------------------------------------------------ */

  var NAV_LINKS = [
    { label: 'Accueil', href: 'index.html' },
    { label: 'À propos', href: 'a-propos.html' },
    { label: 'Destinations', href: 'destinations.html', also: ['destination.html'] },
    { label: 'Circuits', href: 'circuits.html', also: ['circuit.html'] },
    {
      label: 'Ressources',
      children: [
        { label: 'Infos pratiques', href: 'infos-pratiques.html' },
        { label: 'Actualités', href: 'actualites.html' },
        { label: 'Galerie', href: 'galerie.html' },
      ],
    },
    { label: 'Contact', href: 'contact.html' },
  ];

  function renderNavbar() {
    var page = currentPage();
    var items = NAV_LINKS.map(function (item) {
      if (!item.children) {
        var active = item.href === page || (item.also && item.also.indexOf(page) !== -1);
        return '<li class="navbar__item"><a href="' + item.href + '" class="navbar__link' + (active ? ' active' : '') + '"' +
          (active ? ' aria-current="page"' : '') + '>' + item.label + '</a></li>';
      }
      return (
        '<li class="navbar__item">' +
        '<button type="button" class="navbar__link navbar__link--button" aria-expanded="false" aria-haspopup="true" data-dropdown-toggle>' +
        item.label + '<span class="navbar__caret" aria-hidden="true"></span></button>' +
        '<ul class="navbar__dropdown" hidden>' +
        item.children.map(function (c) {
          return '<li><a href="' + c.href + '" class="navbar__dropdown-link">' + c.label + '</a></li>';
        }).join('') +
        '</ul></li>'
      );
    }).join('');

    var html =
      '<header class="navbar-wrap">' +
      '<nav class="navbar" aria-label="Navigation principale">' +
      '<a href="index.html" class="navbar__logo" aria-label="Signature Travel Madagascar - Accueil">' +
      '<span class="navbar__logo-mark"><img src="images/logo-mark.png" alt=""></span>' +
      '<span class="navbar__logo-text"><strong>Signature Travel</strong><small>Madagascar</small></span></a>' +
      '<ul class="navbar__links">' + items + '</ul>' +
      '<div class="navbar__actions">' +
      '<button type="button" class="navbar__lang" aria-label="Langue : FR. Cliquer pour changer" data-lang>FR</button>' +
      button({ href: 'devis.html', variant: 'accent', size: 'sm', className: 'navbar__cta', label: 'Demander un devis' }) +
      '<button type="button" class="navbar__burger" aria-expanded="false" aria-label="Ouvrir le menu" data-burger><span></span><span></span><span></span></button>' +
      '</div></nav></header>';

    document.body.insertAdjacentHTML('afterbegin', html);

    var nav = $('.navbar');
    var links = $('.navbar__links');
    var burger = $('[data-burger]');
    var toggle = $('[data-dropdown-toggle]');
    var dropdown = $('.navbar__dropdown');
    var lang = $('[data-lang]');

    function setDropdown(open) {
      dropdown.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }
    function setMenu(open) {
      nav.classList.toggle('navbar--open', open);
      links.classList.toggle('navbar__links--open', open);
      burger.setAttribute('aria-expanded', String(open));
    }

    // Verre léger en haut de page, plus opaque après un peu de scroll
    function onScroll() { nav.classList.toggle('navbar--scrolled', window.scrollY > 40); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setDropdown(dropdown.hidden);
    });
    burger.addEventListener('click', function () { setMenu(!links.classList.contains('navbar__links--open')); });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setDropdown(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setDropdown(false); setMenu(false); }
    });

    // Le sélecteur FR / EN change seulement l'étiquette pour l'instant : les textes ne sont pas traduits
    lang.addEventListener('click', function () {
      var next = lang.textContent === 'FR' ? 'EN' : 'FR';
      lang.textContent = next;
      lang.setAttribute('aria-label', 'Langue : ' + next + '. Cliquer pour changer');
    });
  }

  function renderFooter() {
    var quick = [
      ['Destinations', 'destinations.html'],
      ['Circuits', 'circuits.html'],
      ['Demander un devis', 'devis.html'],
      ['Infos pratiques', 'infos-pratiques.html'],
      ['Contact', 'contact.html'],
    ];
    var html =
      '<footer class="footer"><div class="container footer__grid">' +
      '<section class="footer__brand"><div class="footer__logo">' +
      '<img src="images/logo-full.jpg" alt="' + esc(site.name + ' - ' + site.tagline) + '" width="1205" height="1059" loading="lazy"></div>' +
      '<address class="footer__text footer__address">' + esc(site.address) + '<br>' +
      '<a href="' + telHref(site.phone) + '">' + esc(site.phone) + '</a><br>' +
      '<a href="mailto:' + esc(site.email) + '">' + esc(site.email) + '</a></address></section>' +
      '<section><h3 class="footer__title">Explorer</h3><ul class="footer__list">' +
      quick.map(function (l) { return '<li><a href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('') +
      '</ul></section>' +
      '<section><h3 class="footer__title">Suivez-nous</h3><ul class="footer__list">' +
      site.socials.map(function (s) {
        return '<li><a href="' + esc(s.href) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a></li>';
      }).join('') +
      '</ul></section>' +
      '<section><h3 class="footer__title">Partenaires</h3><ul class="footer__list footer__partners">' +
      site.partners.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') +
      '</ul></section></div>' +
      '<div class="container footer__bottom"><p>© ' + new Date().getFullYear() + ' ' + esc(site.name) +
      '. Tous droits réservés.</p><a href="mentions-legales.html">Mentions légales</a></div></footer>';
    document.body.insertAdjacentHTML('beforeend', html);
  }

  /* ------------------------------------------------------------------ */
  /* Pages                                                               */
  /* ------------------------------------------------------------------ */

  var pages = {};

  // Chiffre clé qui s'incrémente quand il devient visible
  function figure(value, label) {
    return (
      '<div class="glass-card glass-card--dark figure" style="padding:1.2rem 1.6rem">' +
      '<p class="figure__value" data-count="' + value + '">' + value + '</p>' +
      '<p class="figure__label">' + esc(label) + '</p></div>'
    );
  }

  function animateFigures(root) {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;
    $$('[data-count]', root).forEach(function (el) {
      var target = Number(el.getAttribute('data-count'));
      var duration = 1600;
      el.textContent = '0';
      var observer = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        var start = performance.now();
        function step(now) {
          var t = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
          el.textContent = Math.round(target * eased).toLocaleString('fr-FR');
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }, { threshold: 0.4 });
      observer.observe(el);
    });
  }

  pages.home = function () {
    $('#home-figures').innerHTML =
      figure(STM.destinations.length, 'Destinations') +
      figure(STM.circuits.length, 'Circuits proposés') +
      figure(STM.categories.length, 'Types de voyage');
    animateFigures($('#home-figures'));

    $('#home-destinations').innerHTML = STM.destinations.slice(0, 3).map(destinationCard).join('');
    $('#home-circuits').innerHTML = STM.circuits.slice(0, 3).map(circuitCard).join('');
    $('#home-values').innerHTML = STM.values.map(function (v) {
      return '<div class="glass-card home__value" style="padding:1.6rem"><h3>' + esc(v.title) + '</h3><p>' + esc(v.text) + '</p></div>';
    }).join('');
    $('#home-process').innerHTML = STM.howItWorks.map(function (s) {
      return '<li class="home__step"><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>';
    }).join('');
  };

  pages.about = function () {
    $('#about-values').innerHTML = STM.values.map(function (v) {
      return '<div class="glass-card" style="padding:1.6rem"><h3 style="font-size:1.2rem;margin-bottom:.5rem">' + esc(v.title) +
        '</h3><p class="prose" style="margin:0">' + esc(v.text) + '</p></div>';
    }).join('');
    $('#about-partners').innerHTML = site.partners.map(function (p) {
      return '<span class="chip" style="cursor:default">' + esc(p) + '</span>';
    }).join('');
  };

  pages.destinations = function () {
    $('#destinations-list').innerHTML = STM.destinations.map(destinationCard).join('');
  };

  pages.destination = function () {
    var slug = new URLSearchParams(location.search).get('slug');
    var d = STM.getDestination(slug);
    var main = $('#main');
    if (!d) { setTitle('Page introuvable'); main.innerHTML = notFoundHtml(); return; }

    setTitle(d.name);
    var related = STM.circuitsForDestination(d.slug);
    main.innerHTML =
      pageHeader({
        eyebrow: 'Destination - ' + d.region,
        title: d.name,
        subtitle: d.intro,
        extra: '<div class="pills"><span class="pill">Meilleure période : ' + esc(d.bestSeason) + '</span></div>',
      }) +
      '<section class="section container"><div class="detail-layout"><div>' +
      '<div class="detail-block"><h2>À ne pas manquer</h2><ul class="check-list">' +
      d.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') +
      '</ul></div>' +
      '<div class="detail-block"><h2>Pour s\'y rendre</h2><p class="prose">' + esc(d.access) + '</p></div></div>' +
      '<aside class="glass-card sticky-card" style="padding:1.6rem"><h3>Envie d\'y aller ?</h3>' +
      '<p class="prose">Nous composons un itinéraire adapté à vos dates et à votre rythme.</p>' +
      button({ href: 'devis.html?destination=' + encodeURIComponent(d.slug), variant: 'accent', label: 'Demander un devis' }) +
      '</aside></div></section>' +
      (related.length
        ? '<section class="section section--tint"><div class="container"><div class="detail-block"><h2>Circuits qui passent par ici</h2>' +
          '<div class="cards-grid">' + related.map(circuitCard).join('') + '</div></div></div></section>'
        : '') +
      ctaBand();
  };

  pages.circuits = function () {
    var chips = $('#circuit-filters');
    var list = $('#circuits-list');
    var current = 'Tous';

    function draw() {
      var visible = current === 'Tous' ? STM.circuits : STM.circuits.filter(function (c) { return c.category === current; });
      list.innerHTML = visible.length
        ? visible.map(circuitCard).join('')
        : '<p class="prose" style="text-align:center;grid-column:1/-1">Aucun circuit dans cette catégorie pour le moment. Demandez-nous un voyage sur mesure.</p>';
      $$('.chip', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.category === current)); });
    }

    chips.innerHTML = ['Tous'].concat(STM.categories).map(function (c) {
      return '<button type="button" class="chip" data-category="' + esc(c) + '" aria-pressed="false">' + esc(c) + '</button>';
    }).join('');
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      current = b.dataset.category;
      draw();
    });
    draw();
  };

  pages.circuit = function () {
    var id = new URLSearchParams(location.search).get('id');
    var c = STM.getCircuit(id);
    var main = $('#main');
    if (!c) { setTitle('Page introuvable'); main.innerHTML = notFoundHtml(); return; }

    setTitle(c.title);
    var places = c.destinations.map(STM.getDestination).filter(Boolean);
    main.innerHTML =
      pageHeader({
        eyebrow: c.category,
        title: c.title,
        subtitle: c.summary,
        extra: '<div class="pills"><span class="pill">' + c.days + ' jours</span><span class="pill">Difficulté : ' + esc(c.difficulty) +
          '</span><span class="pill">Saison : ' + esc(c.season) + '</span></div>',
      }) +
      '<section class="section container"><div class="detail-layout"><div>' +
      '<div class="detail-block"><h2>Les points forts</h2><ul class="check-list">' +
      c.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="detail-block"><h2>L\'itinéraire en bref</h2><ol class="timeline">' +
      c.steps.map(function (s) { return '<li><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('') +
      '</ol><p class="notice" style="margin-top:1.5rem">Cet itinéraire est une base : nous l\'adaptons à vos dates, votre rythme et vos envies.</p></div>' +
      (places.length
        ? '<div class="detail-block"><h2>Régions traversées</h2><div class="chips" style="justify-content:flex-start;margin-bottom:0">' +
          places.map(function (p) { return '<a href="destination.html?slug=' + encodeURIComponent(p.slug) + '" class="chip">' + esc(p.name) + '</a>'; }).join('') +
          '</div></div>'
        : '') +
      '</div>' +
      '<aside class="glass-card sticky-card" style="padding:1.6rem"><h3>' + (c.price ? 'À partir de ' + esc(c.price) + ' €' : 'Tarif sur devis') + '</h3>' +
      '<p class="prose">Par personne, selon la période, le nombre de voyageurs et le confort souhaité.</p>' +
      button({ href: 'devis.html?circuit=' + encodeURIComponent(c.id), variant: 'accent', label: 'Demander un devis' }) +
      '<p class="prose" style="margin-top:1rem;margin-bottom:0">Une question ? <a href="' + esc(site.whatsapp) +
      '" target="_blank" rel="noopener noreferrer" style="font-weight:600">Écrivez-nous sur WhatsApp</a></p></aside>' +
      '</div></section>' + ctaBand();
  };

  pages.practical = function () {
    $('#practical-list').innerHTML = accordion(STM.practicalInfo);
    // Ouvre la question indiquée dans l'ancre de l'URL (ex : infos-pratiques.html#visa)
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target && target.tagName === 'DETAILS') target.open = true;
    }
  };

  pages.news = function () {
    $('#news-list').innerHTML = STM.posts.map(function (p) {
      return '<article class="glass-card post-card" style="padding:1.6rem"><span class="tag">' + esc(p.tag) + '</span><h3>' +
        esc(p.title) + '</h3><p>' + esc(p.excerpt) + '</p></article>';
    }).join('');
  };

  pages.gallery = function () {
    var grid = $('#gallery-list');
    grid.innerHTML = STM.gallery.map(function (item, i) {
      var visual = item.src
        ? '<button type="button" data-index="' + i + '" aria-label="Agrandir : ' + esc(item.caption) + '"><img src="' + esc(item.src) +
          '" alt="' + esc(item.caption) + '" loading="lazy"></button>'
        : cover('', item.tone, '', item.ratio.replace('/', ' / '));
      return '<figure class="gallery__item">' + visual + '<figcaption class="gallery__caption">' + esc(item.caption) + '</figcaption></figure>';
    }).join('');

    var box = null;
    function close() {
      if (box) { box.remove(); box = null; document.removeEventListener('keydown', onKey); }
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    function open(item) {
      close();
      box = document.createElement('div');
      box.className = 'lightbox';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-label', item.caption);
      box.innerHTML = button({ variant: 'glass', size: 'sm', className: 'lightbox__close', label: 'Fermer' }) +
        '<img src="' + esc(item.src) + '" alt="' + esc(item.caption) + '">';
      box.addEventListener('click', function (e) {
        if (e.target.tagName !== 'IMG') close();
      });
      document.body.appendChild(box);
      document.addEventListener('keydown', onKey);
    }
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-index]');
      if (b) open(STM.gallery[Number(b.dataset.index)]);
    });
  };

  pages.contact = function () {
    var root = $('#contact-form-root');
    var state = { name: '', email: '', message: '' };
    var errors = {};
    var status = 'idle'; // idle | sending | sent | error
    var demo = false;

    $('#contact-info').innerHTML =
      '<ul class="contact-list">' +
      '<li><strong>Adresse</strong>' + esc(site.address) + '</li>' +
      '<li><strong>Téléphone</strong><a href="' + telHref(site.phone) + '">' + esc(site.phone) + '</a></li>' +
      '<li><strong>Email</strong><a href="mailto:' + esc(site.email) + '">' + esc(site.email) + '</a></li>' +
      '<li><strong>WhatsApp</strong><a href="' + esc(site.whatsapp) + '" target="_blank" rel="noopener noreferrer">Discuter sur WhatsApp</a></li></ul>';
    $('#contact-faq').innerHTML = accordion(STM.quickFaq);

    function draw() {
      if (status === 'sent') {
        root.innerHTML =
          '<div><h2 style="font-size:1.5rem;margin-bottom:.6rem">Message envoyé, merci !</h2>' +
          '<p class="prose">Nous vous répondons dès que possible.</p>' +
          (demo ? '<p class="notice">Mode démo : aucune API n\'est connectée, le message n\'a pas été envoyé. Voir <code>js/api.js</code>.</p>' : '') +
          button({ variant: 'ghost', label: 'Envoyer un autre message', attrs: 'data-again' }) + '</div>';
        $('[data-again]', root).addEventListener('click', function () { status = 'idle'; draw(); });
        return;
      }

      root.innerHTML =
        '<form class="form" novalidate>' +
        '<div class="form__row">' +
        field('Nom', 'c-name', '<input id="c-name" name="name" autocomplete="name" class="input" value="' + esc(state.name) + '"' + (errors.name ? ' aria-invalid="true"' : '') + '>', { error: errors.name }) +
        field('Email', 'c-email', '<input id="c-email" name="email" type="email" autocomplete="email" class="input" value="' + esc(state.email) + '"' + (errors.email ? ' aria-invalid="true"' : '') + '>', { error: errors.email }) +
        '</div>' +
        field('Message', 'c-message', '<textarea id="c-message" name="message" class="input"' + (errors.message ? ' aria-invalid="true"' : '') + '>' + esc(state.message) + '</textarea>', { error: errors.message }) +
        (status === 'error' ? '<p class="notice" role="alert">L\'envoi a échoué. Réessayez, ou écrivez-nous à ' + esc(site.email) + '.</p>' : '') +
        '<div class="form__actions"><span></span>' +
        button({ type: 'submit', variant: 'accent', label: status === 'sending' ? 'Envoi...' : 'Envoyer', attrs: status === 'sending' ? 'disabled' : '' }) +
        '</div></form>';

      var form = $('form', root);
      form.addEventListener('input', function (e) { state[e.target.name] = e.target.value; });
      form.addEventListener('submit', onSubmit);
    }

    async function onSubmit(e) {
      e.preventDefault();
      errors = {};
      if (!state.name.trim()) errors.name = 'Votre nom est requis.';
      if (!EMAIL_RE.test(state.email)) errors.email = 'Adresse email invalide.';
      if (state.message.trim().length < 5) errors.message = 'Écrivez-nous quelques mots.';
      if (Object.keys(errors).length) { status = 'idle'; draw(); return; }

      status = 'sending';
      draw();
      try {
        var result = await API.submitContact(state);
        demo = Boolean(result.demo);
        status = 'sent';
        state = { name: '', email: '', message: '' };
      } catch (err) {
        status = 'error';
      }
      draw();
    }

    draw();
  };

  pages.quote = function () {
    var STEPS = ['Votre voyage', 'Les voyageurs', 'Vos envies', 'Vos coordonnées'];
    var BUDGETS = [
      'Moins de 1 500 € par personne',
      'Entre 1 500 € et 3 000 € par personne',
      'Entre 3 000 € et 5 000 € par personne',
      'Plus de 5 000 € par personne',
      'Je ne sais pas encore',
    ];
    var COMFORTS = ['Simple et authentique', 'Confortable', 'Haut de gamme'];

    var params = new URLSearchParams(location.search);
    var presetCircuit = STM.getCircuit(params.get('circuit')) ? params.get('circuit') : '';
    var presetDestination = params.get('destination');
    var today = new Date().toISOString().slice(0, 10);

    var step = 0;
    var errors = {};
    var status = 'idle'; // idle | sending | sent | error
    var demo = false;
    var data = {
      circuit: presetCircuit || (presetDestination ? 'sur-mesure' : ''),
      dateFrom: '',
      flexible: false,
      days: '',
      adults: 2,
      children: 0,
      budget: '',
      comfort: '',
      interests: [],
      message: presetDestination ? 'Destination souhaitée : ' + presetDestination + '\n' : '',
      name: '',
      email: '',
      phone: '',
      consent: false,
    };

    var header = $('#quote-header');
    var root = $('#quote-root');

    function validate(s) {
      var er = {};
      if (s === 0) {
        if (!data.circuit) er.circuit = 'Choisissez un circuit ou "Voyage sur mesure".';
        if (!data.dateFrom && !data.flexible) er.dateFrom = 'Indiquez une date, ou cochez "mes dates sont flexibles".';
      }
      if (s === 1) {
        if (!Number.isInteger(Number(data.adults)) || Number(data.adults) < 1) er.adults = 'Au moins 1 adulte.';
        if (!Number.isInteger(Number(data.children)) || Number(data.children) < 0) er.children = 'Nombre invalide.';
      }
      if (s === 3) {
        if (!data.name.trim()) er.name = 'Votre nom est requis.';
        if (!EMAIL_RE.test(data.email)) er.email = 'Adresse email invalide.';
        if (!data.consent) er.consent = "Merci d'accepter pour que nous puissions vous répondre.";
      }
      return er;
    }

    function invalid(name) { return errors[name] ? ' aria-invalid="true"' : ''; }

    function stepHtml() {
      if (step === 0) {
        return (
          field('Quel voyage vous intéresse ?', 'circuit',
            '<select id="circuit" name="circuit" class="input"' + invalid('circuit') + '>' +
            '<option value="">Choisir...</option>' +
            '<option value="sur-mesure"' + (data.circuit === 'sur-mesure' ? ' selected' : '') + '>Voyage sur mesure</option>' +
            STM.circuits.map(function (c) {
              return '<option value="' + esc(c.id) + '"' + (data.circuit === c.id ? ' selected' : '') + '>' + esc(c.title) + ' (' + c.days + ' jours)</option>';
            }).join('') + '</select>', { error: errors.circuit }) +
          '<div class="form__row">' +
          field('Date de départ souhaitée', 'dateFrom',
            '<input id="dateFrom" name="dateFrom" type="date" min="' + today + '" class="input" value="' + esc(data.dateFrom) + '"' + invalid('dateFrom') + '>', { error: errors.dateFrom }) +
          field('Durée (en jours)', 'days',
            '<input id="days" name="days" type="number" min="1" max="60" class="input" value="' + esc(data.days) + '">', { hint: 'Optionnel' }) +
          '</div>' +
          '<label class="consent"><input type="checkbox" name="flexible"' + (data.flexible ? ' checked' : '') + '><span>Mes dates sont flexibles</span></label>'
        );
      }
      if (step === 1) {
        return (
          '<div class="form__row">' +
          field('Adultes', 'adults', '<input id="adults" name="adults" type="number" min="1" class="input" value="' + esc(data.adults) + '"' + invalid('adults') + '>', { error: errors.adults }) +
          field('Enfants (moins de 12 ans)', 'children', '<input id="children" name="children" type="number" min="0" class="input" value="' + esc(data.children) + '"' + invalid('children') + '>', { error: errors.children }) +
          '</div>' +
          field('Budget indicatif', 'budget',
            '<select id="budget" name="budget" class="input"><option value="">Choisir...</option>' +
            BUDGETS.map(function (b) { return '<option value="' + esc(b) + '"' + (data.budget === b ? ' selected' : '') + '>' + esc(b) + '</option>'; }).join('') +
            '</select>', { hint: 'Pour nous aider à proposer des options adaptées' })
        );
      }
      if (step === 2) {
        return (
          field('Ce qui vous attire', '',
            '<div class="choice-grid">' + STM.categories.map(function (c) {
              return '<label class="choice"><input type="checkbox" name="interest" value="' + esc(c) + '"' + (data.interests.indexOf(c) !== -1 ? ' checked' : '') + '>' + esc(c) + '</label>';
            }).join('') + '</div>') +
          field('Niveau de confort souhaité', '',
            '<div class="choice-grid">' + COMFORTS.map(function (c) {
              return '<label class="choice"><input type="radio" name="comfort" value="' + esc(c) + '"' + (data.comfort === c ? ' checked' : '') + '>' + esc(c) + '</label>';
            }).join('') + '</div>') +
          field('Un message pour nous ?', 'message',
            '<textarea id="message" name="message" class="input">' + esc(data.message) + '</textarea>', { hint: 'Envies particulières, occasion spéciale, contraintes...' })
        );
      }
      return (
        '<div class="form__row">' +
        field('Nom et prénom', 'name', '<input id="name" name="name" autocomplete="name" class="input" value="' + esc(data.name) + '"' + invalid('name') + '>', { error: errors.name }) +
        field('Email', 'email', '<input id="email" name="email" type="email" autocomplete="email" class="input" value="' + esc(data.email) + '"' + invalid('email') + '>', { error: errors.email }) +
        '</div>' +
        field('Téléphone / WhatsApp', 'phone', '<input id="phone" name="phone" type="tel" autocomplete="tel" class="input" value="' + esc(data.phone) + '">', { hint: 'Optionnel, pratique pour échanger rapidement' }) +
        '<label class="consent"><input type="checkbox" name="consent"' + (data.consent ? ' checked' : '') + "><span>J'accepte que mes informations soient utilisées pour répondre à ma demande de devis.</span></label>" +
        (errors.consent ? '<span class="field__error" role="alert">' + esc(errors.consent) + '</span>' : '') +
        (status === 'error' ? '<p class="notice" role="alert">L\'envoi a échoué. Réessayez, ou écrivez-nous directement à ' + esc(site.email) + '.</p>' : '')
      );
    }

    function draw() {
      if (status === 'sent') {
        header.innerHTML = pageHeader({ eyebrow: 'Demande de devis', title: 'Merci, votre demande est prête' });
        root.innerHTML =
          '<div class="glass-card quote__done narrow" style="padding:2rem"><h2>Nous revenons vers vous très vite</h2>' +
          '<p class="prose">Nous préparons une proposition d\'itinéraire à partir de vos réponses. Pour aller plus vite, vous pouvez aussi nous écrire sur WhatsApp.</p>' +
          (demo ? '<p class="notice">Mode démo : aucune API n\'est connectée, la demande n\'a pas été envoyée. Voir <code>js/api.js</code>.</p>' : '') +
          '<div class="quote__done-actions">' +
          button({ href: 'index.html', variant: 'primary', label: "Retour à l'accueil" }) +
          button({ href: site.whatsapp, external: true, variant: 'ghost', label: 'WhatsApp' }) +
          '</div></div>';
        window.scrollTo({ top: 0 });
        return;
      }

      root.innerHTML =
        '<div class="glass-card narrow" style="padding:2rem">' +
        '<div class="progress" aria-hidden="true">' +
        STEPS.map(function (label, i) { return '<span class="progress__step' + (i <= step ? ' progress__step--done' : '') + '"></span>'; }).join('') +
        '</div>' +
        '<p class="progress__label">Étape ' + (step + 1) + ' sur ' + STEPS.length + ' : ' + STEPS[step] + '</p>' +
        '<form class="form" novalidate>' + stepHtml() +
        '<div class="form__actions">' +
        (step > 0 ? button({ variant: 'ghost', label: 'Retour', attrs: 'data-back' }) : '<span></span>') +
        (step < STEPS.length - 1
          ? button({ type: 'submit', variant: 'primary', label: 'Continuer', attrs: 'data-next' })
          : button({ type: 'submit', variant: 'accent', label: status === 'sending' ? 'Envoi...' : 'Envoyer ma demande', attrs: status === 'sending' ? 'disabled' : '' })) +
        '</div></form></div>';

      var form = $('form', root);
      form.addEventListener('input', onInput);
      form.addEventListener('change', onInput);
      form.addEventListener('submit', onSubmit);
      var back = $('[data-back]', root);
      if (back) back.addEventListener('click', function () { errors = {}; step = Math.max(0, step - 1); draw(); });
    }

    // Met à jour l'état à chaque saisie (sans redessiner, pour garder le focus)
    function onInput(e) {
      var t = e.target;
      if (t.name === 'interest') {
        data.interests = $$('input[name="interest"]:checked', root).map(function (i) { return i.value; });
      } else if (t.type === 'checkbox') {
        data[t.name] = t.checked;
      } else if (t.name) {
        data[t.name] = t.value;
      }
      if (errors[t.name]) {
        delete errors[t.name];
        var fieldEl = t.closest('.field');
        var msg = fieldEl && $('.field__error', fieldEl);
        if (msg) msg.remove();
        t.removeAttribute('aria-invalid');
      }
    }

    function goNext() {
      errors = validate(step);
      if (Object.keys(errors).length === 0) step += 1;
      draw();
    }

    async function onSubmit(e) {
      e.preventDefault();
      // Touche Entrée avant la dernière étape : on passe à l'étape suivante au lieu d'envoyer
      if (step < STEPS.length - 1) { goNext(); return; }
      errors = validate(3);
      if (Object.keys(errors).length) { draw(); return; }

      status = 'sending';
      draw();
      try {
        var payload = Object.assign({}, data, { adults: Number(data.adults), children: Number(data.children) });
        var result = await API.submitQuote(payload);
        demo = Boolean(result.demo);
        status = 'sent';
      } catch (err) {
        status = 'error';
      }
      draw();
    }

    draw();
  };

  pages.legal = function () {
    $('#legal-publisher').innerHTML = esc(site.name) + '<br>' + esc(site.address) + '<br>' + esc(site.email);
  };

  pages.notfound = function () {};

  /* ------------------------------------------------------------------ */
  /* Démarrage                                                           */
  /* ------------------------------------------------------------------ */

  function start() {
    renderNavbar();
    renderFooter();
    var page = document.body.dataset.page;
    if (pages[page]) pages[page]();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
