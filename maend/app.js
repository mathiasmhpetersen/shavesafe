/* ShaveSafe, landingpage til mænd */
(function () {
  'use strict';

  // Samme varer og abonnementer som shavesafe.dk/pages/startpakker med "Mand" valgt (tjekket 22/12-2026).
  // Gaverne bliver 0 kr. via en automatisk rabat i Shopify.
  var PAKKER = [
    { knap: 'Start i dag', navn: 'Prøvepakke',         pris: '79 kr.',  billede: 'img/pakke-1md.jpg',  vare: 44871391084790, plan: 691278479697, gaver: [] },
    { knap: 'Start i dag', navn: '3 måneders forbrug', pris: '429 kr.', billede: 'img/pakke-3mdr.jpg', vare: 56192201752913, plan: 692812677457, gaver: [39758452097203, 44539558527222, 49055051546961, 44744575353078] },
    { knap: 'Start i dag', navn: '5 måneders forbrug', pris: '529 kr.', billede: 'img/pakke-5mdr.jpg', vare: 56332702024017, plan: 692877394257, gaver: [39758452097203, 44539558527222, 49055051546961, 44744575353078, 39826627920051] }
  ];

  // Siden ligger på et andet domæne end butikken, så kurven fyldes med et link i stedet for fetch.
  // Kurven tømmes først, så to klik ikke giver to abonnementer.
  function kurvLink(p) {
    var q = ['items[0][id]=' + p.vare, 'items[0][quantity]=1', 'items[0][selling_plan]=' + p.plan];
    p.gaver.forEach(function (id, i) {
      var n = i + 1;
      q.push('items[' + n + '][id]=' + id, 'items[' + n + '][quantity]=1', 'items[' + n + '][properties][_gave]=1');
    });
    // Annoncesporing (utm_*, fbclid) følger med til butikken
    var spor = [];
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (/^utm_|^fbclid$|^gclid$/.test(k)) spor.push(encodeURIComponent(k) + '=' + encodeURIComponent(v));
    });
    var checkout = '/checkout' + (spor.length ? '?' + spor.join('&') : '');
    var add = '/cart/add?' + q.join('&') + '&return_to=' + encodeURIComponent(checkout);
    return 'https://shavesafe.dk/cart/clear?' + (spor.length ? spor.join('&') + '&' : '') + 'return_to=' + encodeURIComponent(add);
  }

  var alle = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var valgt = 1;

  function visBillede(navn) {
    alle('[data-billede]').forEach(function (b) { b.classList.toggle('on', b.dataset.billede === navn); });
    alle('[data-thumb]').forEach(function (t) {
      t.classList.toggle('on', t.dataset.thumb === (navn.charAt(0) === 'p' ? 'p' : navn));
    });
    var stribe = document.querySelector('.smaa'), nu = document.querySelector('.thumb.on');
    if (stribe && nu) stribe.scrollTo({ left: nu.offsetLeft - stribe.offsetLeft - (stribe.clientWidth - nu.offsetWidth) / 2, behavior: 'smooth' });
  }

  function vaelg(k) {
    valgt = k;
    alle('[data-pakke]').forEach(function (el) {
      var on = Number(el.dataset.pakke) === k;
      el.classList.toggle('valgt', on);
      el.querySelector('[data-vaelg]').setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    alle('[data-knap]').forEach(function (el) { el.textContent = PAKKER[k].knap; });
    alle('[data-kurv]').forEach(function (a) { a.href = kurvLink(PAKKER[k]); });
    alle('[data-pakkebillede]').forEach(function (i) { i.src = PAKKER[k].billede; });
    alle('[data-sticky-navn]').forEach(function (el) { el.textContent = PAKKER[k].navn; });
    alle('[data-sticky-pris]').forEach(function (el) { el.textContent = PAKKER[k].pris; });
    visBillede('p' + k);
  }

  alle('[data-vaelg]').forEach(function (b) {
    b.addEventListener('click', function () { vaelg(Number(b.dataset.vaelg)); });
  });
  alle('[data-thumb]').forEach(function (t) {
    t.addEventListener('click', function () { visBillede(t.dataset.thumb === 'p' ? 'p' + valgt : t.dataset.thumb); });
  });

  // Knappen i tilbuddet lægger altid 5-månederspakken i kurven
  alle('[data-kurv-fast]').forEach(function (a) { a.href = kurvLink(PAKKER[Number(a.dataset.kurvFast)]); });

  // Nanas video: billedet med knappen forsvinder, og videoen starter
  alle('[data-spil]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.parentNode.querySelector('video');
      b.hidden = true;
      v.focus();
      v.play();
    });
  });

  // Kampagner kan forvælge en pakke via ?pakke=0|1|2 eller proevepakke|3mdr|5mdr
  var pakkeParam = new URLSearchParams(location.search).get('pakke');
  if (pakkeParam) {
    var kort = { '0': 0, 'proevepakke': 0, 'proeve': 0, '1': 1, '3mdr': 1, '2': 2, '5mdr': 2 };
    var idx = kort[pakkeParam.toLowerCase()];
    if (idx !== undefined) valgt = idx;
  }

  // Vinkler: linket i annoncen bestemmer toppen, fx /maend/?vinkel=hals. Uden vinkel vises den almindelige side.
  // over = lille linje, h1 = overskrift, sub = tekst under, h2/p = afsnittet med Nana, citat = nr. på det store citat.
  var VINKLER = {
    hals: {
      over: 'Til mænd med knopper på halsen',
      h1: 'Rød hals, hver gang du barberer dig?',
      sub: 'Pæn klokken syv, men rød og irriteret op ad dagen? ShaveSafe-gelen bruger du i stedet for barberskum. Den eliminerer bakterierne på både hud og skraber, mens du barberer dig.',
      h2: 'Det er ikke bladet. Det er bakterierne.',
      p: 'Når du barberer halsen, laver bladet små rifter i huden. Bakterierne trænger ned i dem, og op ad dagen bliver huden rød og begynder at klø under kraven.',
      citat: 0
    },
    skum: {
      over: 'Gel i stedet for barberskum',
      h1: 'Skift barberskummet ud, og slip for røde knopper',
      sub: 'Du barberer dig, som du plejer. Forskellen er gelen: Den eliminerer bakterierne på både hud og skraber, mens du barberer dig.',
      h2: 'Samme barbering. Bare uden skum.',
      p: 'Almindeligt barberskum får skraberen til at glide, men det gør ikke noget ved bakterierne. De trænger ned i de små rifter, bladet laver, og det er det, der giver knopper og kløe.',
      i1h: '1. Smør gelen på', i1p: 'Den er klar, så du kan se, hvor du barberer.',
      i2h: '2. Barbér dig', i2p: 'Gelen eliminerer bakterierne på hud og skraber undervejs.',
      i3h: '3. Skyl af, og dup tør', i3p: 'Så er du færdig.',
      citat: 0
    },
    proevet: {
      over: 'Til dig, der har prøvet alt',
      h1: 'Har du prøvet alt mod røde knopper?',
      sub: 'Så er der en grund til, at det ikke virkede. Aftershave og creme bruger du bagefter. ShaveSafe eliminerer bakterierne, mens du barberer dig.',
      h2: 'Derfor virkede det andet ikke',
      p: 'Når du barberer dig, laver bladet små rifter i huden, og bakterierne trænger ned i dem med det samme. Det, du smører på bagefter, kommer for sent.',
      citat: 0
    },
    hans: {
      over: 'Til dig, der køber det til ham',
      h1: 'Har din mand knopper på halsen?',
      sub: 'Han siger måske ikke noget om det, men han mærker det, hver gang han har barberet sig. ShaveSafe eliminerer de bakterier, der giver ham knopperne.',
      h2: 'Derfor får han knopper, uanset hvilken skraber han bruger',
      p: 'Når han barberer sig, laver bladet små rifter i huden. Bakterierne trænger ned i dem, og det er det, der giver røde knopper, kløe og indgroede hår.',
      i3p: 'Gelen ligger på huden, mens han barberer sig, og eliminerer bakterierne, før de laver knopper.',
      citat: 1
    }
  };
  var v = VINKLER[(new URLSearchParams(location.search).get('vinkel') || '').toLowerCase()];
  if (v) {
    // Annoncerne til disse sider sælger prøvepakken til 79 kr., så den er valgt på forhånd, medmindre linket siger andet
    if (!pakkeParam) valgt = 0;
    alle('[data-t]').forEach(function (el) { if (v[el.dataset.t]) el.textContent = v[el.dataset.t]; });
    var fig = document.querySelectorAll('.citater figure');
    if (v.citat && fig[v.citat]) {
      ['blockquote', 'figcaption'].forEach(function (s) {
        var a = fig[0].querySelector(s), b = fig[v.citat].querySelector(s), x = a.innerHTML;
        a.innerHTML = b.innerHTML; b.innerHTML = x;
      });
    }
  }
  document.documentElement.classList.remove('skift');

  // Swipe i galleriet på mobil
  var ramme = document.querySelector('.vis').parentNode, x0 = null, y0 = 0;
  ramme.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  ramme.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    var t = alle('[data-thumb]'), i = t.findIndex(function (b) { return b.classList.contains('on'); });
    t[(i + (dx < 0 ? 1 : -1) + t.length) % t.length].click();
  }, { passive: true });

  vaelg(valgt);
})();
