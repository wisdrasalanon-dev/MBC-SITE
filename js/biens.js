/* MBC — Biens disponibles : rendu des cartes, de la fiche détaillée et de la galerie */
(function () {
  'use strict';
  var BASE = window.MBC_BASE || '';
  var WA = '2290197582037';
  var TEL = '+2290153779191';

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'fr'; }
  function t(o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[lang()] || o.fr || ''; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function price(n) { return lang() === 'en' ? n.toLocaleString('en-US') : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  /* ---------- Données : annonces.json (modifiable par formulaire via le CMS) ---------- */
  var TYPE_EN = { 'Maison': 'House', 'Appartement': 'Apartment', 'Villa': 'Villa', 'Studio': 'Studio', 'Terrain': 'Land',
    'Bureau': 'Office', 'Boutique / local commercial': 'Shop / commercial space', 'Entrepôt': 'Warehouse', 'Autre': 'Other' };
  var PER_EN = { '/ mois': '/ month', '/ an': '/ year' };
  function slug(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function has(v) { return v != null && String(v).trim() !== ''; }
  function pair(fr, en) { fr = has(fr) ? String(fr) : ''; return { fr: fr, en: has(en) ? String(en) : fr }; }
  function strip(p) { return String(p || '').replace(/^\/+/, ''); }
  function normalize(r, idx) {
    if (!r || !has(r.titre)) return null;
    var an = r.anglais || {};
    var photos = (r.photos || []).filter(function (p) { return p && has(p.image); }).map(function (p) {
      return { src: strip(p.image), fr: p.legende || '', en: has(p.legendeEn) ? p.legendeEn : (p.legende || '') };
    });
    if (!photos.length) return null;
    var pts = Array.isArray(r.pointsForts) ? r.pointsForts.filter(has) : [];
    var ptsEn = Array.isArray(an.pointsForts) ? an.pointsForts.filter(has) : [];
    var cond = (r.conditions || []).filter(function (c) { return c && has(c.libelle); });
    var condEn = an.conditions || [];
    return {
      id: has(r.id) ? String(r.id) : (slug(r.titre) + (r.datePublication ? '-' + r.datePublication : '-' + idx)),
      visible: r.visible !== false,
      datePublication: r.datePublication ? String(r.datePublication).slice(0, 10) : '',
      transaction: r.transaction === 'vente' ? 'vente' : 'location',
      type: { fr: r.type || '', en: TYPE_EN[r.type] || r.type || '' },
      titre: pair(r.titre, an.titre),
      usage: has(r.usage) ? pair(r.usage, an.usage) : null,
      localisation: pair(r.localisation, an.localisation),
      ville: r.ville || '',
      prix: Number(r.prix) || 0,
      periode: { fr: r.periode || '', en: PER_EN[r.periode] || r.periode || '' },
      chiffres: { chambres: Number(r.chambres) || 0, sallesDeBain: Number(r.sallesDeBain) || 0, niveau: has(r.niveau) ? pair(r.niveau, an.niveau) : null },
      accroche: pair(r.accroche, an.accroche),
      pointsForts: { fr: pts, en: ptsEn.length ? ptsEn : pts },
      conditions: cond.map(function (c, i) {
        var e = condEn[i] || {};
        return { fr: [c.libelle, c.valeur || ''], en: [has(e.libelle) ? e.libelle : c.libelle, has(e.valeur) ? e.valeur : (c.valeur || '')] };
      }),
      photos: photos
    };
  }

  function list() {
    return (window.MBC_ANNONCES || []).filter(function (a) { return a.visible !== false; })
      .sort(function (a, b) { return (b.datePublication || '').localeCompare(a.datePublication || ''); });
  }
  var L = {
    location: { fr: 'À louer', en: 'For rent' }, vente: { fr: 'À vendre', en: 'For sale' },
    ch: { fr: 'chambres', en: 'bedrooms' }, sdb: { fr: 'salles de bain', en: 'bathrooms' },
    see: { fr: 'Voir le bien', en: 'View property' }, visit: { fr: 'Programmer une visite', en: 'Book a viewing' },
    call: { fr: 'Appeler l\'agence', en: 'Call the agency' }, empty: { fr: 'Aucun bien dans cette catégorie pour le moment. Écrivez-nous : nous vous informons dès qu\'un bien correspondant est disponible.', en: 'No property in this category right now. Message us and we will let you know as soon as a matching property is available.' },
    photos: { fr: 'photos', en: 'photos' }, strengths: { fr: 'Points forts', en: 'Highlights' },
    conditions: { fr: 'Conditions', en: 'Terms' }, desc: { fr: 'Description', en: 'Description' },
    back: { fr: '← Tous les biens disponibles', en: '← All available properties' },
    notfound: { fr: 'Ce bien n\'est plus disponible.', en: 'This property is no longer available.' },
    usage: { fr: 'Usage', en: 'Use' }
  };

  var ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/></svg>',
    bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.7 3 4 3.7 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
  };

  function ficheUrl(a) { return BASE + 'biens-disponibles/fiche/index.html?id=' + encodeURIComponent(a.id); }
  function waUrl(a) {
    var url = location.origin + '/biens-disponibles/fiche/?id=' + encodeURIComponent(a.id);
    var msg = lang() === 'en'
      ? 'Hello MBC, I would like to book a viewing for: ' + t(a.titre) + ' – ' + t(a.localisation) + ' (' + price(a.prix) + ' FCFA' + (t(a.periode) ? ' ' + t(a.periode) : '') + ').\n' + url
      : 'Bonjour MBC, je souhaite programmer une visite pour : ' + t(a.titre) + ' – ' + t(a.localisation) + ' (' + price(a.prix) + ' FCFA' + (t(a.periode) ? ' ' + t(a.periode) : '') + ').\n' + url;
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
  }

  function card(a) {
    var c = a.chiffres || {};
    return '<article class="bien-card">' +
      '<a href="' + ficheUrl(a) + '" class="bien-card-media">' +
        '<img src="' + BASE + esc(a.photos[0].src) + '" alt="' + esc(t(a.titre)) + '" loading="lazy">' +
        '<span class="bien-badge ' + (a.transaction === 'vente' ? 'vente' : '') + '">' + esc(t(L[a.transaction] || L.location)) + '</span>' +
        '<span class="bien-photos-count">' + ICON.cam + a.photos.length + ' ' + t(L.photos) + '</span>' +
      '</a>' +
      '<div class="bien-card-body">' +
        '<div class="bien-card-price">' + price(a.prix) + ' <small>FCFA ' + esc(t(a.periode)) + '</small></div>' +
        '<h3 class="bien-card-title"><a href="' + ficheUrl(a) + '">' + esc(t(a.titre)) + '</a></h3>' +
        '<p class="bien-card-loc">' + ICON.pin + esc(t(a.localisation)) + '</p>' +
        '<ul class="bien-facts">' +
          (c.chambres ? '<li>' + ICON.bed + c.chambres + ' ' + t(L.ch) + '</li>' : '') +
          (c.sallesDeBain ? '<li>' + ICON.bath + c.sallesDeBain + ' ' + t(L.sdb) + '</li>' : '') +
          '<li>' + ICON.home + esc(t(a.type)) + '</li>' +
        '</ul>' +
        '<a href="' + ficheUrl(a) + '" class="btn btn-royal btn-sm btn-full">' + t(L.see) + '</a>' +
      '</div></article>';
  }

  /* ---------- Liste ---------- */
  var filter = 'tous';
  function renderList() {
    var grid = document.getElementById('biens-grid');
    if (!grid) return;
    var max = parseInt(grid.getAttribute('data-max') || '0', 10);
    var items = list().filter(function (a) { return filter === 'tous' || a.transaction === filter; });
    if (max) items = items.slice(0, max);
    grid.innerHTML = items.length ? items.map(card).join('') : '<p class="biens-empty">' + t(L.empty) + '</p>';
    var section = grid.closest('[data-hide-if-empty]');
    if (section) section.style.display = list().length ? '' : 'none';
  }
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('.biens-filter');
    if (!chip) return;
    filter = chip.getAttribute('data-filter');
    document.querySelectorAll('.biens-filter').forEach(function (c) { c.classList.toggle('active', c === chip); });
    renderList();
  });

  /* ---------- Fiche ---------- */
  var current = 0;
  function renderFiche() {
    var root = document.getElementById('bien-fiche');
    if (!root) return;
    var id = new URLSearchParams(location.search).get('id');
    var a = list().filter(function (x) { return x.id === id; })[0];
    if (!a) {
      root.innerHTML = '<div class="container" style="padding:80px 0;text-align:center"><h1 style="font-size:1.6rem;margin-bottom:18px">' + t(L.notfound) + '</h1><a class="btn btn-gold" href="' + BASE + 'biens-disponibles/index.html">' + t(L.back).replace('← ', '') + '</a></div>';
      return;
    }
    document.title = t(a.titre) + ' – ' + t(a.localisation) + ' | MBC Immobilier & Services';
    var c = a.chiffres || {};
    var thumbs = a.photos.map(function (p, i) {
      return '<button type="button" class="bien-thumb' + (i === current ? ' active' : '') + '" data-i="' + i + '" aria-label="' + esc(t(p)) + '"><img src="' + BASE + esc(p.src) + '" alt="" loading="lazy"></button>';
    }).join('');
    root.innerHTML =
      '<div class="container bien-fiche-wrap">' +
        '<a class="bien-back" href="' + BASE + 'biens-disponibles/index.html">' + t(L.back) + '</a>' +
        '<div class="bien-fiche-grid">' +
          '<div class="bien-media">' +
            '<div class="bien-gallery">' +
              '<button type="button" class="bien-main" aria-label="Agrandir"><img id="bien-main-img" src="' + BASE + esc(a.photos[current].src) + '" alt="' + esc(t(a.photos[current])) + '"></button>' +
              '<button type="button" class="bien-nav prev" aria-label="Photo précédente">‹</button>' +
              '<button type="button" class="bien-nav next" aria-label="Photo suivante">›</button>' +
              '<span class="bien-counter">' + (current + 1) + ' / ' + a.photos.length + ' · ' + esc(t(a.photos[current])) + '</span>' +
            '</div>' +
            '<div class="bien-thumbs">' + thumbs + '</div>' +
          '</div>' +
          '<aside class="bien-side">' +
            '<span class="bien-badge static ' + (a.transaction === 'vente' ? 'vente' : '') + '">' + esc(t(L[a.transaction] || L.location)) + '</span>' +
            '<h1 class="bien-title">' + esc(t(a.titre)) + '</h1>' +
            '<p class="bien-card-loc">' + ICON.pin + esc(t(a.localisation)) + '</p>' +
            '<div class="bien-side-price">' + price(a.prix) + ' <small>FCFA ' + esc(t(a.periode)) + '</small></div>' +
            '<ul class="bien-facts">' +
              (c.chambres ? '<li>' + ICON.bed + c.chambres + ' ' + t(L.ch) + '</li>' : '') +
              (c.sallesDeBain ? '<li>' + ICON.bath + c.sallesDeBain + ' ' + t(L.sdb) + '</li>' : '') +
              (c.niveau ? '<li>' + ICON.home + esc(t(c.niveau)) + '</li>' : '') +
            '</ul>' +
            (a.usage ? '<p class="bien-usage"><strong>' + t(L.usage) + ' :</strong> ' + esc(t(a.usage)) + '</p>' : '') +
            '<h2 class="bien-side-h">' + t(L.conditions) + '</h2>' +
            '<dl class="bien-conditions">' + a.conditions.map(function (k) { var v = t(k); return '<div><dt>' + esc(v[0]) + '</dt><dd>' + esc(v[1]) + '</dd></div>'; }).join('') + '</dl>' +
            '<a class="btn btn-whatsapp btn-full" target="_blank" rel="noopener" href="' + waUrl(a) + '"><img src="' + BASE + 'public/images/whatsapp-icon.webp" alt="" style="width:24px;height:24px;object-fit:contain;vertical-align:middle;"> ' + t(L.visit) + '</a>' +
            '<a class="btn btn-outline-royal btn-full bien-call" href="tel:' + TEL + '">' + ICON.phone + ' ' + t(L.call) + ' · +229 01 53 77 91 91</a>' +
          '</aside>' +
          '<div class="bien-details">' +
            '<div class="bien-block"><h2>' + t(L.desc) + '</h2><p>' + esc(t(a.accroche)) + '</p></div>' +
            '<div class="bien-block"><h2>' + t(L.strengths) + '</h2><ul class="bien-points">' +
              t(a.pointsForts).map(function (p) { return '<li>' + ICON.check + esc(p) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="bien-lightbox" hidden><button type="button" class="bien-lb-close" aria-label="Fermer">×</button><button type="button" class="bien-nav prev" aria-label="Précédente">‹</button><img alt=""><button type="button" class="bien-nav next" aria-label="Suivante">›</button></div>';

    function show(i) {
      current = (i + a.photos.length) % a.photos.length;
      var p = a.photos[current];
      var img = document.getElementById('bien-main-img');
      img.src = BASE + p.src; img.alt = t(p);
      root.querySelector('.bien-counter').textContent = (current + 1) + ' / ' + a.photos.length + ' · ' + t(p);
      root.querySelectorAll('.bien-thumb').forEach(function (b, k) { b.classList.toggle('active', k === current); });
      var lb = root.querySelector('.bien-lightbox img'); lb.src = BASE + p.src; lb.alt = t(p);
    }
    var lbox = root.querySelector('.bien-lightbox');
    root.querySelectorAll('.bien-gallery .prev, .bien-lightbox .prev').forEach(function (b) { b.onclick = function () { show(current - 1); }; });
    root.querySelectorAll('.bien-gallery .next, .bien-lightbox .next').forEach(function (b) { b.onclick = function () { show(current + 1); }; });
    root.querySelectorAll('.bien-thumb').forEach(function (b) { b.onclick = function () { show(+b.getAttribute('data-i')); }; });
    root.querySelector('.bien-main').onclick = function () { show(current); lbox.hidden = false; };
    root.querySelector('.bien-lb-close').onclick = function () { lbox.hidden = true; };
    lbox.onclick = function (e) { if (e.target === lbox) lbox.hidden = true; };
    document.onkeydown = function (e) {
      if (e.key === 'ArrowLeft') show(current - 1);
      else if (e.key === 'ArrowRight') show(current + 1);
      else if (e.key === 'Escape') lbox.hidden = true;
    };
    var sx = null, g = root.querySelector('.bien-gallery');
    [g, lbox].forEach(function (el) {
      el.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
      el.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1)); sx = null; });
    });
  }

  var loaded = false;
  function renderAll() { if (loaded) { renderList(); renderFiche(); } }
  function ready() { loaded = true; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderAll); else renderAll(); }
  fetch(BASE + 'annonces.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (rows) { window.MBC_ANNONCES = rows.map(normalize).filter(Boolean); ready(); })
    .catch(function () { window.MBC_ANNONCES = []; ready(); });
  new MutationObserver(renderAll).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
