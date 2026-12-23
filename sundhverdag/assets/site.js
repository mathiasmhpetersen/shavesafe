/* ═══════════════════════════════════════════════════════════
   Sund Hverdag — fælles script
   - indsætter header (ticker, masthead, menu) og footer
   - bygger artikellister ud fra window.ARTIKLER (artikler.js)
   Siden fortæller hvor roden er via <body data-root="../../">
   ═══════════════════════════════════════════════════════════ */
(function () {
  var body = document.body;
  var ROOT = body.getAttribute('data-root') || '';
  var CUR_SLUG = body.getAttribute('data-slug') || '';
  var CUR_KAT = body.getAttribute('data-kategori') || '';

  var KATEGORIER = [
    { id: 'hud-pleje', navn: 'Hud & pleje', beskrivelse: 'Hudpleje, barbering, hårfjerning og de hudproblemer, vi sjældent taler om.' },
    { id: 'sundhed', navn: 'Sundhed', beskrivelse: 'Vitaminer, forebyggelse og viden om kroppen – formidlet uden pegefinger.' },
    { id: 'kost-motion', navn: 'Kost & motion', beskrivelse: 'Enkle råd om mad og bevægelse, der kan holde i en travl hverdag.' },
    { id: 'soevn', navn: 'Søvn & velvære', beskrivelse: 'Søvn, stress og de små vaner, der giver overskud.' },
    { id: 'familie', navn: 'Familie', beskrivelse: 'Sundhed for hele familien – fra børn og teenagere til bedsteforældre.' }
  ];
  function kat(id) { for (var i = 0; i < KATEGORIER.length; i++) if (KATEGORIER[i].id === id) return KATEGORIER[i]; return { id: id, navn: id }; }

  var MDR = ['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'];
  var DAGE = ['Søndag','Mandag','Tirsdag','Onsdag','Torsdag','Fredag','Lørdag'];
  function fmt(iso) { var p = iso.split('-'); return parseInt(p[2], 10) + '. ' + MDR[parseInt(p[1], 10) - 1] + ' ' + p[0]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var now = new Date();
  var today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');

  // Publicerede artikler, nyeste først (fremtidige datoer skjules)
  var ALL = (window.ARTIKLER || []).filter(function (a) { return a.dato <= today; })
    .sort(function (a, b) { return a.dato < b.dato ? 1 : a.dato > b.dato ? -1 : 0; });
  var EDITORIAL = ALL.filter(function (a) { return !a.sponsoreret; });

  function url(a) { return ROOT + 'artikler/' + a.slug + '/'; }
  function img(a) { return ROOT + 'img/' + a.billede; }
  function katUrl(id) { return ROOT + 'kategori/?k=' + id; }

  // ── HEADER ──
  var hdr = document.getElementById('site-header');
  if (hdr) {
    var tick = EDITORIAL.slice(0, 6).map(function (a) { return '<a href="' + url(a) + '">' + esc(a.titel) + '</a>'; }).join('');
    var nav = '<a href="' + ROOT + '"' + (body.getAttribute('data-page') === 'forside' ? ' class="on"' : '') + '>Forside</a>' +
      '<a href="' + ROOT + 'nyeste/"' + (body.getAttribute('data-page') === 'nyeste' ? ' class="on"' : '') + '>Nyeste</a>' +
      KATEGORIER.map(function (k) { return '<a href="' + katUrl(k.id) + '"' + (CUR_KAT === k.id ? ' class="on"' : '') + '>' + esc(k.navn) + '</a>'; }).join('') +
      '<a href="' + ROOT + 'om-os/"' + (body.getAttribute('data-page') === 'om-os' ? ' class="on"' : '') + '>Om os</a>';
    hdr.innerHTML =
      (tick ? '<div class="ticker"><div class="ticker-inner"><span class="ticker-lbl">Nyheder</span><div class="ticker-track"><div class="ticker-move">' + tick + tick + '</div></div></div></div>' : '') +
      '<div class="topbar"><div class="topbar-inner"><span>' + DAGE[now.getDay()] + ' ' + fmt(today) + '</span><span>Danmarks magasin om sundhed i hverdagen</span></div></div>' +
      '<header class="masthead"><div class="masthead-inner">' +
        '<button class="burger" aria-label="Åbn menu" id="burger"><i></i><i></i><i></i></button>' +
        '<a class="logo" href="' + ROOT + '">Sund Hverdag<span>.</span></a>' +
        '<span style="width:34px"></span>' +
      '</div></header>' +
      '<nav class="nav-wrap" aria-label="Sektioner"><div class="sections">' + nav + '</div></nav>' +
      '<div class="drawer" id="drawer"><div class="drawer-bg" data-close></div><div class="drawer-panel">' +
        '<button class="drawer-close" data-close aria-label="Luk menu">×</button>' +
        '<a class="logo" href="' + ROOT + '">Sund Hverdag<span>.</span></a>' +
        nav.replace(/<a /g, '<a class="dl" ').replace(/ class="dl" (href="[^"]*") class="on"/g, ' class="dl" $1') +
        '<a class="dl" href="' + ROOT + 'sponsoreret-indhold/">Om sponsoreret indhold</a>' +
      '</div></div>';
    var drawer = document.getElementById('drawer');
    document.getElementById('burger').addEventListener('click', function () { drawer.classList.add('open'); });
    drawer.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) drawer.classList.remove('open'); });
  }

  // ── FOOTER ──
  var ftr = document.getElementById('site-footer');
  if (ftr) {
    ftr.innerHTML =
      '<footer class="footer"><div class="footer-inner">' +
        '<div><a class="logo" href="' + ROOT + '" style="display:inline-block">Sund Hverdag<span style="color:var(--red)">.</span></a>' +
        '<p>Sund Hverdag er et dansk onlinemagasin, der formidler viden om sundhed, hud, kost, søvn og familieliv – kort, konkret og til at bruge i hverdagen.</p>' +
        '<p style="margin-top:10px">Nogle artikler er sponsoreret af annoncører. De er altid tydeligt markeret med <em>Sponsoreret</em>.</p></div>' +
        '<div><h4>Sektioner</h4><a href="' + ROOT + 'nyeste/">Nyeste artikler</a>' +
          KATEGORIER.map(function (k) { return '<a href="' + katUrl(k.id) + '">' + esc(k.navn) + '</a>'; }).join('') + '</div>' +
        '<div><h4>Om os</h4><a href="' + ROOT + 'om-os/">Om Sund Hverdag</a><a href="' + ROOT + 'sponsoreret-indhold/">Retningslinjer for sponsoreret indhold</a>' +
          '<a href="' + ROOT + 'privatlivspolitik/">Privatlivspolitik</a><a href="' + ROOT + 'cookiepolitik/">Cookiepolitik</a>' +
          '<a href="#" data-cookie-settings>Cookieindstillinger</a><a href="' + ROOT + 'om-os/#kontakt">Kontakt</a></div>' +
      '</div><div class="footer-bottom"><div>© ' + now.getFullYear() + ' Sund Hverdag · Indholdet erstatter ikke rådgivning fra læge eller andet sundhedspersonale.</div></div></footer>';
  }

  // ── KORT ──
  function card(a, opts) {
    opts = opts || {};
    return '<a class="card" href="' + url(a) + '">' +
      '<div class="card-img"><img src="' + img(a) + '" alt="" loading="lazy" /></div>' +
      '<div class="card-body">' +
        '<div class="card-kat">' + esc(kat(a.kategori).navn) + (a.sponsoreret ? '<span class="sp">· Sponsoreret</span>' : '') + '</div>' +
        '<div class="card-title">' + esc(a.titel) + '</div>' +
        (opts.teaser ? '<div class="card-teaser">' + esc(a.teaser) + '</div>' : '') +
        (opts.date !== false ? '<div class="card-date">' + fmt(a.dato) + '</div>' : '') +
        (opts.read ? '<span class="read">Læs hele artiklen ›</span>' : '') +
      '</div></a>';
  }

  function pick(spec) {
    var src = spec.indexOf('alle') === 0 ? ALL : EDITORIAL;
    if (spec.indexOf('kategori:') === 0) { var id = spec.split(':')[1]; src = ALL.filter(function (a) { return a.kategori === id; }); }
    if (spec === 'sponsoreret') src = ALL.filter(function (a) { return a.sponsoreret; });
    if (spec === 'relateret') {
      var me = ALL.filter(function (a) { return a.slug === CUR_SLUG; })[0];
      var same = EDITORIAL.filter(function (a) { return me && a.kategori === me.kategori; });
      var other = EDITORIAL.filter(function (a) { return !me || a.kategori !== me.kategori; });
      src = same.concat(other);
    }
    return src.filter(function (a) { return a.slug !== CUR_SLUG; });
  }

  // Lister og featured-blokke bygges i rækkefølge ned ad siden.
  // På forsiden foretrækkes artikler, der ikke allerede er vist højere oppe (fyldes op med resten).
  var SHOWN = {};
  var DEDUPE = body.getAttribute('data-page') === 'forside';
  function choose(list, limit) {
    if (!DEDUPE) return list.slice(0, limit);
    var fresh = list.filter(function (a) { return !SHOWN[a.slug]; });
    var used = list.filter(function (a) { return SHOWN[a.slug]; });
    var out = fresh.concat(used).slice(0, limit);
    out.forEach(function (a) { SHOWN[a.slug] = 1; });
    return out;
  }
  document.querySelectorAll('[data-list], [data-feature]').forEach(function (el) {
    if (el.hasAttribute('data-feature')) {
      var f = choose(pick(el.getAttribute('data-feature')), 1)[0];
      if (!f) { el.style.display = 'none'; return; }
      el.href = url(f);
      el.innerHTML = '<img src="' + img(f) + '" alt="" loading="lazy" /><div><div class="card-kat">' + esc(kat(f.kategori).navn) + '</div>' +
        '<div class="card-title">' + esc(f.titel) + '</div><div class="card-teaser">' + esc(f.teaser) + '</div><span class="btn">Læs artiklen</span></div>';
      return;
    }
    var spec = el.getAttribute('data-list');
    var limit = parseInt(el.getAttribute('data-limit') || '99', 10);
    var skip = parseInt(el.getAttribute('data-skip') || '0', 10);
    var style = el.getAttribute('data-style') || 'grid';
    var items = choose(pick(spec).slice(skip), limit);
    if (style === 'top') {
      el.innerHTML = items.map(function (a) { return '<li><a href="' + url(a) + '">' + esc(a.titel) + '</a></li>'; }).join('');
    } else if (style === 'list') {
      el.innerHTML = items.map(function (a) { return card(a, { teaser: true, read: true }); }).join('');
    } else if (style === 'side') {
      el.innerHTML = items.map(function (a) { return card(a, { date: false }); }).join('');
    } else if (style === 'hero') {
      el.innerHTML = items.map(function (a) { return card(a, { teaser: true }); }).join('');
    } else {
      el.innerHTML = items.map(function (a) { return card(a, { teaser: el.hasAttribute('data-teaser') }); }).join('');
    }
    if (!items.length && el.closest('[data-hide-empty]')) el.closest('[data-hide-empty]').style.display = 'none';
  });

  // Kategoriside (?k=)
  var katHead = document.getElementById('kat-head');
  if (katHead) {
    var k = kat(new URLSearchParams(location.search).get('k') || 'hud-pleje');
    document.title = k.navn + ' — Sund Hverdag';
    katHead.innerHTML = '<h1>' + esc(k.navn) + '</h1><p>' + esc(k.beskrivelse || '') + '</p>';
    var list = document.getElementById('kat-list');
    var items = ALL.filter(function (a) { return a.kategori === k.id; });
    list.innerHTML = items.length ? items.map(function (a) { return card(a, { teaser: true, read: true }); }).join('') : '<p style="padding:20px 0;font-family:var(--sans)">Der er endnu ingen artikler i denne sektion.</p>';
    document.querySelectorAll('.sections a').forEach(function (x) { x.classList.toggle('on', x.getAttribute('href').indexOf('k=' + k.id) > -1); });
  }

  // Kategori-chips (nyeste)
  var chips = document.getElementById('chips');
  if (chips) chips.innerHTML = '<a href="' + ROOT + 'nyeste/" class="on">Alle</a>' + KATEGORIER.map(function (k) { return '<a href="' + katUrl(k.id) + '">' + esc(k.navn) + '</a>'; }).join('');

  // ── ARTIKEL: dato, kategori, forrige/næste, del ──
  if (CUR_SLUG) {
    var me = ALL.filter(function (a) { return a.slug === CUR_SLUG; })[0] || (window.ARTIKLER || []).filter(function (a) { return a.slug === CUR_SLUG; })[0];
    if (me) {
      document.querySelectorAll('[data-dato]').forEach(function (el) { el.textContent = fmt(me.dato); });
      document.querySelectorAll('[data-kat-link]').forEach(function (el) { el.href = katUrl(me.kategori); el.textContent = kat(me.kategori).navn; });
      var pn = document.getElementById('prevnext');
      if (pn) {
        var list2 = ALL; // kronologisk, nyeste først
        var i = list2.indexOf(me);
        var newer = i > 0 ? list2[i - 1] : null, older = i > -1 && i < list2.length - 1 ? list2[i + 1] : null;
        pn.innerHTML = (older ? '<a href="' + url(older) + '"><div class="pn-lbl">← Forrige</div><div class="pn-title">' + esc(older.titel) + '</div></a>' : '<span></span>') +
          (newer ? '<a class="next" href="' + url(newer) + '"><div class="pn-lbl">Næste →</div><div class="pn-title">' + esc(newer.titel) + '</div></a>' : '<span></span>');
      }
    }
  }
  var share = document.getElementById('share');
  if (share) {
    var u = encodeURIComponent(location.href.split('?')[0]);
    share.innerHTML = '<span>Del artiklen:</span><a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + u + '">Facebook</a>' +
      '<a href="mailto:?subject=' + encodeURIComponent(document.title) + '&body=' + u + '">E-mail</a><button type="button" id="copylink">Kopiér link</button>';
    document.getElementById('copylink').addEventListener('click', function () {
      var b = this; (navigator.clipboard ? navigator.clipboard.writeText(location.href.split('?')[0]) : Promise.resolve()).then(function () { b.textContent = 'Kopieret ✓'; });
    });
  }
})();
