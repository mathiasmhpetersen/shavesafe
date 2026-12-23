/* ═══════════════════════════════════════════════════════════
   Sund Hverdag — cookie-samtykke + Meta Pixel
   - Meta Pixel indlæses KUN efter samtykke (cookiebekendtgørelsen + GDPR art. 6(1)(a)).
   - "Afvis" er lige så synlig og let som "Accepter" (Datatilsynets vejledning).
   - Samtykket gemmes lokalt i 12 måneder og kan til enhver tid ændres
     via linket "Cookieindstillinger" i footeren (alle elementer med [data-cookie-settings]).
   Indlæses i <head> på alle sider: <script src="…/assets/consent.js"></script>
   ═══════════════════════════════════════════════════════════ */
(function () {
  var PIXEL_ID = '1342341102497517';
  var KEY = 'sh_consent';
  var VERSION = 1;                 // hæv tallet, hvis cookiebrugen ændres → alle spørges igen
  var MAX_AGE = 365 * 24 * 3600 * 1000;

  // Find sitets rod ud fra scriptets egen sti (…/assets/consent.js)
  var me = document.currentScript;
  var ROOT = me ? me.getAttribute('src').replace(/assets\/consent\.js.*$/, '') : '';

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!c || c.v !== VERSION || Date.now() - c.t > MAX_AGE) return null;
      return c;
    } catch (e) { return null; }
  }
  function save(marketing) {
    var c = { v: VERSION, t: Date.now(), marketing: !!marketing };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    return c;
  }

  var pixelLoaded = false;
  function loadPixel() {
    if (pixelLoaded) return; pixelLoaded = true;
    /* Meta Pixel Code */
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    /* End Meta Pixel Code */
  }
  function clearMetaCookies() {
    ['_fbp', '_fbc', 'fr'].forEach(function (n) {
      var host = location.hostname, parts = host.split('.');
      var domains = ['', host];
      for (var i = 0; i < parts.length - 1; i++) domains.push('.' + parts.slice(i).join('.'));
      domains.forEach(function (d) {
        document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  var current = read();
  if (current && current.marketing) loadPixel();

  // ── Banner ──
  var CSS = '' +
    '.ck{position:fixed;left:0;right:0;bottom:0;z-index:100;background:#fff;border-top:1px solid #e3e3e3;box-shadow:0 -6px 24px rgba(0,0,0,.12);font-family:Inter,-apple-system,BlinkMacSystemFont,Arial,sans-serif;color:#222}' +
    '.ck-in{max-width:1120px;margin:0 auto;padding:16px;display:grid;gap:12px}' +
    '.ck h2{font:700 15px/1.3 Inter,Arial,sans-serif;margin:0;color:#121212}' +
    '.ck p{font-size:13px;line-height:1.5;margin:0;color:#444}' +
    '.ck a{color:#121212;text-decoration:underline}' +
    '.ck-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.ck button{font:600 14px Inter,Arial,sans-serif;padding:12px 14px;border-radius:4px;cursor:pointer;border:1.5px solid #121212;background:#fff;color:#121212}' +
    '.ck button:hover{background:#f4f4f2}' +
    '@media(min-width:800px){.ck-in{grid-template-columns:1fr auto;align-items:center;gap:24px;padding:18px 16px}.ck-btns{grid-template-columns:auto auto}.ck button{min-width:150px}}';

  function showBanner() {
    if (document.getElementById('ck')) return;
    if (!document.getElementById('ck-css')) {
      var st = document.createElement('style'); st.id = 'ck-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    var el = document.createElement('div');
    el.className = 'ck'; el.id = 'ck';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Cookie-samtykke');
    el.innerHTML = '<div class="ck-in"><div>' +
      '<h2>Vi bruger cookies</h2>' +
      '<p>Med dit samtykke bruger vi cookies fra Meta til statistik og markedsføring, så vi kan måle besøg og vise relevante annoncer. Du kan altid ændre dit valg under “Cookieindstillinger” nederst på siden. ' +
      '<a href="' + ROOT + 'cookiepolitik/">Læs cookiepolitikken</a>.</p></div>' +
      '<div class="ck-btns"><button type="button" data-ck="0">Afvis</button><button type="button" data-ck="1">Accepter</button></div></div>';
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ck]'); if (!b) return;
      var yes = b.getAttribute('data-ck') === '1';
      var before = current;
      current = save(yes);
      el.parentNode.removeChild(el);
      if (yes) loadPixel();
      else if (before && before.marketing) { clearMetaCookies(); location.reload(); }
    });
    document.body.appendChild(el);
  }

  function init() {
    if (!current) showBanner();
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-cookie-settings]');
      if (t) { e.preventDefault(); showBanner(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.SundHverdagConsent = { open: showBanner, get: read };
})();
