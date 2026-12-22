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

  vaelg(valgt);
})();
