// EPGTalk "Backlit" look: line icons and drawn flags instead of emoji, and the live "on TV" set on the home page.
// Loaded in <head> so everything is swapped before it is painted (no flash of the old logo or emoji).
// Looks only: if anything here fails, the page keeps working. Old-style JavaScript for older TV boxes.
(function () {
  var me = document.currentScript, base = (me && me.getAttribute('data-base')) || '';
  var P = {
    tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    calplus: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M12 12.500v5M9.500 15h5"/>', search: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
    trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.200 4.600 3.700 4.900M16 6h3.500c0 3-1.200 4.600-3.700 4.900M12 14v3.500M8.500 20.500h7M10 17.500h4"/>', dish: '<path d="M12 12v8.500M8.500 20.500h7M8.500 8.500a5 5 0 0 0 0 7M15.500 8.500a5 5 0 0 1 0 7M5.600 5.600a9 9 0 0 0 0 12.800M18.400 5.600a9 9 0 0 1 0 12.800"/><circle cx="12" cy="12" r="1.200"/>',
    clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.200l3.300 2"/>', star: '<path d="m12 3.800 2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8z"/>', moon: '<path d="M20 14.300A8.300 8.300 0 0 1 9.700 4 8.300 8.300 0 1 0 20 14.300z"/>',
    grid: '<rect x="3.500" y="4.500" width="17" height="15" rx="2"/><path d="M3.500 9.500h17M3.500 14.500h17M9 4.500v15"/>', sofa: '<path d="M5 11V8a2.500 2.500 0 0 1 2.500-2.500h9A2.500 2.500 0 0 1 19 8v3M3 12.500a1.800 1.800 0 0 1 3.600 0V14h10.800v-1.500a1.800 1.800 0 0 1 3.600 0V18H3zM5.500 18v1.800M18.500 18v1.800"/>',
    play: '<circle cx="12" cy="12" r="8.500"/><path d="m10.200 8.700 5 3.300-5 3.300z"/>', free: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="m10.500 8.500 4 2.500-4 2.500zM8 21h8"/>', link: '<path d="M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
    book: '<path d="M12 6.500C10 5 7.500 4.500 4 4.500v13.500c3.500 0 6 .5 8 2 2-1.500 4.500-2 8-2V4.500c-3.500 0-6 .5-8 2zM12 6.500V20"/>', tools: '<path d="M4 9.500h16V19H4zM9 9.500V6.800A1.300 1.300 0 0 1 10.300 5.500h3.400A1.300 1.300 0 0 1 15 6.800v2.700M4 14h5.500M14.500 14H20M9.500 12.500h5v3h-5z"/>', help: '<circle cx="12" cy="12" r="8.500"/><path d="M9.600 9.500a2.500 2.500 0 1 1 3.600 2.300c-.8.400-1.200.9-1.200 1.800M12 16.700v.1"/>',
    list: '<path d="m4 7 1.500 1.500L8 6M4 16l1.500 1.500L8 15M11.500 7.500H20M11.500 16.500H20"/>', chat: '<path d="M4 5.500h16v11h-9l-4.500 3.500v-3.500H4z"/>', code: '<path d="m8.500 7.500-5 4.500 5 4.500M15.500 7.500l5 4.500-5 4.500M13.500 5l-3 14"/>', bars: '<path d="M4 20h16M7 16.500v-5M12 16.500V5.500M17 16.500V9"/>',
    mail: '<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><path d="m4 7.500 8 5.500 8-5.500"/>', home: '<path d="m4 11 8-6.500 8 6.500M6 9.800V19.500h12V9.800M10 19.500v-5h4v5"/>', dawn: '<path d="M3 18.500h18M6.500 18.500a5.500 5.500 0 0 1 11 0M12 5v4M5 9.500l2.200 2.200M19 9.500l-2.200 2.200M8 21.500h8"/>',
    spark: '<path d="M11 4.500 12.700 10l5.300 1.700-5.300 1.700L11 19l-1.700-5.600L4 11.700 9.300 10zM18.500 4v4M16.500 6h4"/>', phone: '<rect x="7" y="3" width="10" height="18" rx="2.200"/><path d="M11 18h2"/>', install: '<rect x="7" y="3" width="10" height="18" rx="2.200"/><path d="M12 7.500v6M9.700 11.300 12 13.600l2.300-2.300"/>',
    gear: '<path d="M4 7.500h9M17 7.500h3M4 16.500h3M11 16.500h9"/><circle cx="15" cy="7.500" r="2"/><circle cx="9" cy="16.500" r="2"/>', file: '<path d="M6.500 3.500h7l4 4v13h-11zM13.500 3.500v4h4"/>', cup: '<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M8.500 3.500v2.500M12.500 3.500v2.500"/>',
    film: '<rect x="3.500" y="5" width="17" height="14" rx="2"/><path d="M8 5v14M16 5v14M3.500 9.700H8M3.500 14.300H8M16 9.700h4.500M16 14.300h4.500"/>', bolt: '<path d="M13 3.500 5.500 13.500H11l-1 7 7.500-10H12z"/>', kids: '<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14a4 4 0 0 0 7 0M9.300 9.500v.1M14.700 9.500v.1"/>', news: '<path d="M4 5.500h13V19H6a2 2 0 0 1-2-2zM17 9.500h3V17a2 2 0 0 1-3 1.700M7 9h7M7 12.500h7M7 16h4"/>',
    globe: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/>', lock: '<rect x="5.500" y="10.500" width="13" height="9.500" rx="2"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>', folder: '<path d="M3.500 6.500h6l2 2.500h9V19h-17z"/>', copy: '<rect x="8.500" y="8.500" width="11" height="12" rx="2"/><path d="M15.500 8.500V5.500a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    computer: '<rect x="3.500" y="5" width="17" height="11.500" rx="2"/><path d="M12 16.500V20M8.500 20h7"/>', down: '<path d="M12 4.500v10.500M7.500 11 12 15.500 16.500 11M5 19.500h14"/>', plus: '<circle cx="12" cy="12" r="8.500"/><path d="M12 8.500v7M8.500 12h7"/>', loop: '<path d="M19.500 12a7.500 7.500 0 0 1-13 5M4.500 12a7.500 7.500 0 0 1 13-5M17.500 3.500V7H14M6.500 20.500V17H10"/>',
    ring: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3.500"/><path d="m6 6 3.500 3.500M18 6l-3.500 3.500M6 18l3.500-3.500M18 18l-3.500-3.500"/>', mic: '<rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>', warn: '<path d="M12 4.500 3.500 19.500h17zM12 10v4.500M12 17v.1"/>', box: '<path d="m12 3.500 8 4v9l-8 4-8-4v-9zM4 7.500l8 4 8-4M12 11.500v9"/>',
    merge: '<path d="M5 4.500c0 6 7 5 7 11M19 4.500c0 6-7 5-7 11M12 15.500V20.500M9 17.500l3 3 3-3"/>', send: '<path d="M20.500 3.500 3.500 10.500l6.500 3 3 6.500zM10 13.500 20.500 3.500"/>', compass: '<circle cx="12" cy="12" r="8.500"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>', cam: '<rect x="3.500" y="7" width="12" height="10" rx="2"/><path d="m15.500 11 5-3v8l-5-3"/>', wave: '<path d="M3 9.500c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0"/>',
    ok: '<circle cx="12" cy="12" r="8.500"/><path d="m8.300 12.300 2.500 2.500 5-5.200"/>', no: '<circle cx="12" cy="12" r="8.500"/><path d="m9 9 6 6M15 9l-6 6"/>', maybe: '<circle cx="12" cy="12" r="8.500"/><path d="M8.500 12h7"/>', bulb: '<path d="M9 17.500h6M10 20.500h4M8.500 14.500a5.800 5.800 0 1 1 7 0c-.4.700-.5 1.700-.5 3H9c0-1.300-.1-2.300-.5-3z"/>', heart: '<path d="M12 19.500C5 15 3.500 11.500 3.500 9a4.300 4.300 0 0 1 8.500-1 4.300 4.300 0 0 1 8.500 1c0 2.500-1.500 6-8.500 10.500z"/>',
    dot: '<circle cx="12" cy="12" r="4.500" fill="currentColor"/>', back: '<path d="M19.500 12h-15M10.500 6 4.500 12l6 6"/>', feather: '<path d="M19.500 4.500c-7-.5-12 4-12 11.500 7.500 0 12-4.500 12-11.500zM4.500 19.500l9-9"/>'
  };
  // emoji -> icon. Sports balls and holiday emoji stay, they are part of the listings.
  var M = { '📺': 'tv', '📅': 'cal', '🗓': 'cal', '🔎': 'search', '🔍': 'search', '🏆': 'trophy', '📡': 'dish', '⭐': 'star', '🌟': 'star', '🆓': 'free', '📖': 'book', '🔗': 'link', '🧰': 'tools', '🔧': 'tools', '🛠': 'tools', '⚙': 'gear', '📄': 'file', '🧾': 'file', '📧': 'mail', '☕': 'cup',
    '📱': 'phone', '📲': 'install', '❓': 'help', '✨': 'spark', '🆕': 'spark', '🤓': 'code', '🌙': 'moon', '🎬': 'film', '🍿': 'film', '📊': 'bars', '⏱': 'clock', '⏳': 'clock', '🕓': 'clock', '🕒': 'clock', '⏰': 'clock', '🔴': 'dot', '⚡': 'bolt', '⬇': 'down', '🧒': 'kids', '📰': 'news', '🌎': 'globe', '🌐': 'globe',
    '🛋': 'sofa', '🔒': 'lock', '📂': 'folder', '🟡': 'maybe', '❌': 'no', '✅': 'ok', '⚠': 'warn', '🏠': 'home', '📋': 'copy', '🐧': 'computer', '🖥': 'computer', '🪟': 'computer', '💻': 'computer', '🤖': 'phone', '⬅': 'back', '🔄': 'loop', '➕': 'plus', '🛟': 'ring', '💬': 'chat', '🤝': 'heart', '🎤': 'mic', '💡': 'bulb', '🔀': 'merge', '📦': 'box', '🚀': 'send', '🧭': 'compass', '📹': 'cam', '🌊': 'wave', '🎉': 'spark', '🕊': 'dawn', '🪶': 'feather', '▶️': 'play' };
  var F = { '🇺🇸': 'us', '🇬🇧': 'gb', '🇨🇦': 'ca', '🇲🇽': 'mx' };
  var MENU = { 'season.html': 'spark', 'now.html': 'clock', 'tvguide.html': 'grid', 'tonight.html': 'moon', 'tv.html': 'sofa', 'antenna.html': 'free', 'live.html': 'play', 'events.html': 'trophy', 'weekend.html': 'cal', 'calendars/': 'calplus', '#urls': 'link', 'setup.html': 'book', 'builder/': 'tools', '#faq': 'help',
    'channels.html': 'search', 'playlist.html': 'list', 'ask.html': 'chat', 'api.html': 'code', '#live-stats': 'bars', 'mailto:': 'mail', 'github.com': 'star', 'onedayatatime.html': 'dawn', 'index.html': 'home' };
  var keys = Object.keys(M).concat(Object.keys(F)).sort(function (a, b) { return b.length - a.length; }), ALL = new RegExp('(' + keys.join('|') + ')️?');
  var LEAD = /^\s*(?:[☀-☄☆-➿⭐⏩-⏺️‍★]|\uD83C[\uDC00-\uDDE5\uDE00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF])+\s*/;
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE|NOSCRIPT|TITLE)$/;
  // headings, menu, buttons: no emoji in front at all
  var CLEAN = '.btn,.section-title,.nav-quick a,.nav-menu a,.nav-menu h4,h1,main h2,main h3,dialog h3,dialog li,dialog li a,.nav-logo,.logo,.season-chip,.footer-logo,.foot-logo,.hub-title,option,.acts button,.acts a,.copy,.copy-alt,.news-t,.newyear .count,.newyear .jump a,.newyear .greet';
  function svg(n) { return '<svg class="ic ic-' + n + '" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>'; }
  function has(e, sel) { var f = e.matches || e.webkitMatchesSelector || e.msMatchesSelector; return f ? f.call(e, sel) : false; }
  // Spanish: the page is written in English and translated at its end; show it when that is done
  var L = ''; try { L = localStorage.getItem('epgtalk-lang') || ''; } catch (e) {}
  if (L !== 'en' && L !== 'es') L = (navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  function show() { document.documentElement.className = document.documentElement.className.replace(/\s*wait\b/, ''); }
  if (L === 'es') { document.documentElement.className += ' wait'; document.addEventListener('DOMContentLoaded', show); setTimeout(show, 2500); }
  // "Brooklyn 🏀 [NBA] Nets at 🏀 [NBA] Sacramento Kings" -> "Brooklyn Nets at Sacramento Kings" (the guides themselves keep their tags)
  var PIC = '(?:[\\u2600-\\u27BF\\u2B50\\uFE0F\\u200D]|\\uD83C[\\uDC00-\\uDFFF]|\\uD83D[\\uDC00-\\uDFFF]|\\uD83E[\\uDC00-\\uDFFF])',
    TAG = new RegExp('(^|\\s)(?:' + PIC + '+\\s*)*\\[(?:NFL|NBA|WNBA|NHL|MLB|MLS|NCAA[A-Z]?|CFP|EPL|EFL|UCL|SPL|NRL|AFL|NWSL|FIFA|UFC|MMA|PFL|BKFC|WWE|AEW|TNA|F1|WRC|MotoGP|NASCAR|IndyCar|Golf|PGA|LIV|Tennis|ATP|WTA|Boxing|Rugby|Cricket|Olympics|Soccer|Liga MX|LaLiga|Serie A|Ligue 1|Bundesliga|Libertadores)\\]:?\\s*', 'g');
  function untag(t) { return t.indexOf('[') < 0 ? t : t.replace(TAG, '$1'); }
  // small copies of logos and posters: a 280 KB channel logo is 10 KB at the size it is shown. The full picture is the fallback.
  function sizes(u) {
    var m, card = /(tonight|season)(\.html)?$/.test(location.pathname);
    if ((m = /^https:\/\/a\.espncdn\.com(\/i\/teamlogos\/)(nfl|nba|wnba|nhl|mlb|ncaa|soccer)\/500\/([\w-]+\.png)$/.exec(u))) { m = 'https://a.espncdn.com/combiner/i?w=160&h=160&img=' + m[1] + m[2] + '/500'; return [m + '-dark/' + RegExp.$3, m + '/' + RegExp.$3, u]; }
    if (/^https:\/\/zpmc\.tmsimg\.com\/h3\/[^?]+$/.test(u)) return [u + '?w=240', u];
    if (card && /^https:\/\/zpmc\.tmsimg\.com\/assets\/[^?]+\?w=360$/.test(u)) return [u.replace('w=360', 'w=240'), u];
    if (/^https:\/\/images\.sr\.roku\.com\/[^?]+\.(jpe?g|png)$/i.test(u)) return [u + '/magic/360x0/filters:quality(70)', u];
    if (/^https:\/\/images\.pluto\.tv\/.*h=1000&q=75&w=694$/.test(u)) return [u.replace('h=1000&q=75&w=694', 'h=520&q=75&w=360'), u];
    return [u];
  }
  var small = false;
  try {
    var IP = HTMLImageElement.prototype, SRC = Object.getOwnPropertyDescriptor(IP, 'src');
    if (SRC && SRC.set && SRC.configurable) {
      Object.defineProperty(IP, 'src', { configurable: true, enumerable: true, get: SRC.get, set: function (u) {
        var im = this, l = sizes(String(u)), k = 0;
        if (im._sz) { im.removeEventListener('error', im._sz); im._sz = null; }
        if (l.length > 1) {
          if (l.length > 2) im.setAttribute('data-l', '-');
          im._sz = function (e) { if (++k >= l.length) return; e.stopImmediatePropagation(); if (k === l.length - 1) { im.removeEventListener('error', im._sz); im._sz = null; } SRC.set.call(im, l[k]); };
          im.addEventListener('error', im._sz);
        }
        SRC.set.call(im, l[0]);
      } });
      small = true;
    }
  } catch (e) {}
  function text(n) {
    var v = n.nodeValue, e = n.parentNode, m;
    if (v.indexOf('[') > -1 && e && e.nodeType === 1 && !SKIP.test(e.tagName)) { m = untag(v); if (m !== v) n.nodeValue = v = m; }
    if (L === 'es' && e && e.id === 'h1' && e.getAttribute('data-es')) { v = n.nodeValue = e.getAttribute('data-es'); e.removeAttribute('data-es'); }
    if (!e || e.nodeType !== 1 || SKIP.test(e.tagName) || !/[^\x00-↏]/.test(v)) return;
    var pv = n.previousSibling, first = !pv || (pv.nodeType === 1 && has(pv, 'svg.ic') && has(e, '.nav-menu a'));
    if (first && has(e, CLEAN) && !(e.closest && e.closest('.p-season:not(.newyear) .hero'))) {
      var t = v.replace(LEAD, '');
      if (t !== v && (/\S/.test(t) || (n.nextSibling && !pv))) { n.nodeValue = v = t; }
    }
    if (e.tagName === 'OPTION' || !ALL.test(v)) return;
    var h = document.createElement('span'), out = '', rest = v;
    while ((m = ALL.exec(rest))) {
      out += esc(rest.slice(0, m.index)) + (F[m[1]] ? '<i class="fl fl-' + F[m[1]] + '" role="img" aria-label="' + F[m[1]].toUpperCase() + '"></i>' : svg(M[m[1]]));
      rest = rest.slice(m.index + m[0].length);
    }
    h.innerHTML = out + esc(rest);
    while (h.firstChild) e.insertBefore(h.firstChild, n);
    e.removeChild(n);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); }
  function menu(a) {                                       // one icon in front of every menu choice
    if (a.querySelector('.ic') || !a.firstChild) return;
    var h = a.getAttribute('href') || '', k, best = '';
    for (k in MENU) if (h.indexOf(k) > -1 && (!best || k.charAt(0) === '#')) best = k;
    if (best) a.insertAdjacentHTML('afterbegin', svg(MENU[best]));
  }
  function walk(root) {
    if (root.nodeType === 3) { text(root); root = root.parentNode; if (!root) return; }
    else if (root.nodeType === 1 && !SKIP.test(root.tagName)) {
      var w = document.createTreeWalker(root, 4, null, false), l = [], n;
      while ((n = w.nextNode())) l.push(n);
      for (var i = 0; i < l.length; i++) text(l[i]);
    } else return;
    if (root.nodeType !== 1) return;
    var q = root.querySelectorAll('.nav-menu a'), j;
    for (j = 0; j < q.length; j++) menu(q[j]);
    if (has(root, '.nav-menu a')) menu(root);
    q = root.querySelectorAll('.hero-ask input,.askq'); for (j = 0; j < q.length; j++) { var t = q[j].placeholder.replace(LEAD, ''); if (t !== q[j].placeholder) q[j].placeholder = t; }
  }
  // team logos: ESPN's versions for dark screens (Penn State, Capitals, Jets... are nearly black otherwise)
  var LOGO = /(a\.espncdn\.com\/.*?teamlogos\/(?:nfl|nba|wnba|nhl|mlb|ncaa|soccer)\/500)\//;
  function dark(i) { var u = i.getAttribute('src') || ''; if (!i.getAttribute('data-l') && LOGO.test(u)) { if (small) { i.src = u; return; } i.setAttribute('data-l', u); i.setAttribute('src', u.replace(LOGO, '$1-dark/')); } }
  function logos(n) { if (n.tagName === 'IMG') dark(n); else if (n.querySelectorAll) { var l = n.querySelectorAll('img'); for (var i = 0; i < l.length; i++) dark(l[i]); } }
  document.addEventListener('error', function (e) {       // no dark version: back to the normal logo
    var i = e.target; if (!i || i.tagName !== 'IMG') return;
    var u = i.getAttribute('data-l'); if (u && u !== '-' && /500-dark/.test(i.src)) { i.setAttribute('data-l', '-'); e.stopPropagation(); i.src = u; }
  }, true);
  function safe(n) { try { walk(n); logos(n); } catch (e) {} }
  if (window.MutationObserver) new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) { if (list[i].type === 'characterData') safe(list[i].target); else for (var j = 0; j < list[i].addedNodes.length; j++) safe(list[i].addedNodes[j]); }
    if (window.EPGTidy) window.EPGTidy();             // New Year title: emoji off again before it is painted
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    safe(document.body);
  if (navigator.deviceMemory && navigator.deviceMemory <= 1) document.body.className += ' weak';   // small Firesticks: no blur
  // ---- the TV on the home page ----
  var tv = document.getElementById('tvset');
  if (!tv || !window.fetch) return;
  var es = document.documentElement.lang === 'es', eve = new Date().getHours() >= 17 || new Date().getHours() < 4,
    L = es ? [eve ? 'Esta noche en la TV' : 'Hoy en la TV', 'es-US'] : [eve ? 'Tonight on TV' : 'Today on TV', 'en-US'], W = es ? 91 : 57;
  function txt(s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); }
  function clock(t) { return new Date(t * 1000).toLocaleTimeString(L[1], { hour: 'numeric', minute: '2-digit' }); }
  function get(u) { return fetch(base + u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  var G = es ? 'latino' : 'us';
  var WANT = es ? [['Las Estrellas', /estrellas/i], ['Univision', /univisi/i], ['Telemundo', /telemundo/i], ['Azteca', /azteca/i], ['ESPN', /espn/i]]
                : [['ABC', /^US - ABC/], ['CBS', /^US - CBS/], ['FOX', /^US - FOX/], ['NBC', /^US - NBC/], ['ESPN', /^ESPN$/]];
  var ME = window.EPGMine;
  // starred teams: names are kept in the browser; the very first time wait for ESPN, but not longer than 1.5 s
  function mine() {
    if (!ME || !ME.teams().length) return Promise.resolve([]);
    var c = ME.cached(), p = ME.info().catch(function () { return c; });
    var fresh = c.length === ME.teams().filter(function (k) { return !/\*$/.test(k); }).length && c.every(function (t) { return Date.now() - t.at < 6 * 3600000; });
    return fresh ? Promise.resolve(c) : Promise.race([p, new Promise(function (ok) { setTimeout(function () { ok(c); }, 1500); })]);
  }
  Promise.all([get('api/tonight.json'), get('api/now/' + G + '.json'), mine()]).then(function (d) {
    var f = ME ? ME.chans() : [];                          // starred channels that are only in the big guide
    if (!f.length || G === 'combined' || f.every(function (n) { return d[1].channels.some(function (c) { return c.name === n; }); })) return d;
    return get('api/now/combined.json').then(function (x) { d[3] = x; return d; }, function () { return d; });
  }).then(function (d) {
    var now = Date.now() / 1000, t0 = Math.floor(now / 1800) * 1800, span = 7200, seen = {}, mv = [];
    function clean(t) { return untag(String(t || '')).replace(LEAD, '').replace(/\s+/g, ' ').replace(/^\s|\s$/g, ''); }
    var BIG = es ? /estrellas|univisi|telemundo|azteca|unim|espn|tudn|fox dep|canal 5/i : /^(US - )?(ABC|CBS|NBC|FOX|ESPN|TNT|TBS|HBO|USA|AMC|FX|Hallmark|Lifetime|Disney|Discovery|HGTV|Food|History|A&E|Showtime|Starz|Paramount|Syfy|TLC|CW|Bravo|Freeform|Cinemax|Sportsnet|NFL|NBA|NHL|MLB)/i;
    var LG = /\[(NFL|NBA|NHL|MLB|NCAAF|CFP|EPL|UCL|MLS|LIGA MX|LALIGA)\]/i;
    function code(n) { return /^[A-Z]{4,}\d?$/.test(n) && !/^(ESPN|TUDN|STARZ)$/.test(n) ? 1 : 0; }
    function chan(x) { var c = x.channels.filter(function (n) { return BIG.test(n) && (es || !/latino|espa/i.test(n)); }).sort(function (a, b) { return code(a) - code(b) || a.length - b.length; })[0] || (es ? x.channels[0] : '') || ''; return c.replace(/^US - /, '').replace(/ (US HD|US|HD|East|Detroit|Chicago|New York)$/g, '').replace(/ US$/, '').replace(/ (East|West)?( Latino)$/, ''); }
    function pick(type, n, sort) {
      var o = [], had = {};
      d[0].picks.filter(function (x) { return (type === 'new' ? x.type === 'new_episode' || x.type === 'premiere' : x.type === type) && x.image && /tmsimg/.test(x.image) && x.stop > now + 900 && x.start < now + 72000 && (x.lang || 'en') === (es ? 'es' : 'en') && chan(x) && (type !== 'new' || x.channels.some(function (n) { return BIG.test(n); })) && (type !== 'sports' || LG.test(x.title) || es); })
        .sort(sort).forEach(function (x) { var k = clean(x.title).split(' ').pop(); if (o.length < n && !had[k]) { had[k] = 1; o.push(x); } });
      return o;
    }
    function eveScore(x) { var h = new Date(x.start * 1000).getHours(); return (h >= 18 && h < 23 ? 3 : 0) + (/^(US - )?(ABC|CBS|NBC|FOX)/.test(x.channels.join('|')) ? 2 : 0) + (/news|show|today|sports|update|live|shop|market|money|tonight/i.test(x.title) ? -6 : 0) + (x.type === 'premiere' ? 4 : 0) + (x.subtitle ? 1 : 0); }
    var A = pick('sports', 2, function (a, b) { return a.start - b.start; }), B = pick('movie', 2, function (a, b) { return (+b.year || 0) - (+a.year || 0) || a.start - b.start; }),
        C = pick('new', 2, function (a, b) { return eveScore(b) - eveScore(a) || a.start - b.start; });
    // starred teams first: from the guide, or else their next game from ESPN
    var my = [];
    d[2].forEach(function (t) {
      var g = d[0].picks.filter(function (x) { return x.type === 'sports' && x.stop > now && ME.teamOf(x.title, x.subtitle, x.sport || '', [t]); })
        .sort(function (a, b) { return a.start - b.start || (/tmsimg/.test(b.image) ? 1 : 0) - (/tmsimg/.test(a.image) ? 1 : 0); }), x = g[0], n = t.next;
      if (n && n.state !== 'post' && n.start / 1000 > now - 14400 && n.start / 1000 < now + 8 * 86400 && (!x || n.start / 1000 < x.start + 5400)) {   // ESPN knows the real start and channel
        my.push({ title: n.name, start: n.start / 1000, stop: n.start / 1000 + 10800, valid: n.valid, image: x && /tmsimg/.test(x.image) ? x.image : t.logo, channels: n.nets.length ? n.nets : x ? x.channels : [], nets: n.nets.join(', '), subtitle: x && clean(x.subtitle) || t.league, type: 'sports', team: t });
      } else if (x) my.push({ title: x.title, start: x.start, stop: x.stop, image: /tmsimg/.test(x.image) ? x.image : t.logo, channels: x.channels, subtitle: x.subtitle, type: 'sports', team: t });
    });
    my = my.sort(function (a, b) { return a.start - b.start; }).filter(function (x, i) { for (var j = 0; j < i; j++) if (clean(my[j].title) === clean(x.title)) return false; return true; }).slice(0, 3);
    my.forEach(function (x) { mv.push(x); });
    function isLogo(x) { return /espncdn/.test(x.image || ''); }
    function pic(x) { return isLogo(x) ? sizes(x.image)[0].replace('w=160&h=160', 'w=240&h=240') : x.image; }
    function shown(x) { return my.some(function (y) { return Math.abs(y.start - x.start) < 5400 && ME.teamOf(x.title, x.subtitle, x.sport || '', [y.team]); }); }
    A = A.filter(function (x) { return !shown(x); });
    [A, B, C, A, B, C].forEach(function (l, i) { if (mv.length > 5) return; var x = l[i < 3 ? 0 : 1]; if (x) mv.push(x); });
    if (mv.length < 6) pick('movie', 8, function (a, b) { return (+b.year || 0) - (+a.year || 0); }).forEach(function (x) { if (mv.length < 6 && mv.indexOf(x) < 0) mv.push(x); });
    var rows = '', count = 0;
    var list = [], used = {};                              // starred channels first, then the usual ones
    (ME ? ME.chans() : []).forEach(function (n) {
      var c = d[1].channels.concat(d[3] ? d[3].channels : []).filter(function (c) { return c.name === n && c.programmes.length; })[0];
      if (c && list.length < 5) { used[c.name] = 1; list.push([n.replace(/^(US|UK|CA|MX|ES)( -|:) /, '').replace(/ (HD|East)$/, ''), c, 1]); }
    });
    WANT.forEach(function (w) {
      var ch = d[1].channels.filter(function (c) { return w[1].test(c.name) && c.programmes.length > 1; })[0];
      if (ch && !used[ch.name] && list.length < 5) list.push([w[0], ch]);
    });
    var stars = list.some(function (w) { return w[2]; }); if (stars) W = 91;
    list.forEach(function (w) {
      var ch = w[1];
      var cells = '';
      ch.programmes.forEach(function (q) {
        var a = Math.max(q.start, t0), b = Math.min(q.stop, t0 + span);
        if (b - a < 600) return;
        cells += '<a href="tvguide.html"' + (q.start <= now && now < q.stop ? ' class="now"' : '') + ' style="flex:' + Math.round((b - a) / 60) + ' 1 0">' + txt(q.title.replace(/^[^\[]{0,8}\[[^\]]+\]\s*/, '')) + '</a>';
      });
      if (cells) { rows += '<div class="row"><b>' + txt(w[0]) + '</b>' + cells + '</div>'; count++; }
    });
    if (mv.length < 4 && count < 3) { tv.style.display = 'none'; return; }
    var times = ''; for (var i = 0; i < 4; i++) times += '<span>' + clock(t0 + i * 1800) + '</span>';
    tv.innerHTML = '<div class="halo one">' + mv.map(function (x) { return '<i style="background-image:url(' + txt(pic(x)) + ')"></i>'; }).join('') + '</div><div class="set"><div class="screen"><div>' +
      '<div class="bar">' + L[0] + ' <span>' + clock(now) + '</span></div><div class="feat"><a class="big"></a><div class="inf"><div class="say"></div><div class="pk"><button class="pv" type="button" aria-label="' + (es ? 'Anterior' : 'Previous') + '"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      mv.map(function (x) { return '<button class="th' + (isLogo(x) ? ' lg' : '') + '" type="button" aria-label="' + txt(clean(x.title)) + '" style="background-image:url(' + txt(pic(x)) + ')"></button>'; }).join('') + '<button class="nx" type="button" aria-label="' + (es ? 'Siguiente' : 'Next') + '"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div></div>' +
      (count ? '<div class="rows"><div class="times">' + times + '</div>' + rows + '<i class="line" style="left:calc(' + W + 'px + (100% - ' + W + 'px) * ' + ((now - t0) / span).toFixed(3) + ')"></i></div>' : '') +
      '</div></div></div><div class="stand"></div>';
    tv.className = es || stars ? 'tv wide' : 'tv';
    var at = 0, big = tv.querySelector('.big'), say = tv.querySelector('.say'), th = tv.querySelectorAll('.th'), hl = tv.querySelectorAll('.halo i'), hold = false, focus = false;
    function show(i) {
      at = (i + mv.length) % mv.length; var x = mv[at], n = Date.now() / 1000, on = x.start <= n && n < x.stop, u = x.team && x.team.name ? 'ask.html?q=' + encodeURIComponent(x.team.name) : 'tvguide.html?show=' + encodeURIComponent(clean(x.title)), ds = new Date(x.start * 1000).toDateString() === new Date().toDateString() ? '' : new Date(x.start * 1000).toLocaleDateString(L[1], { weekday: 'long' }) + ' ';
      big.href = u; big.setAttribute('aria-label', clean(x.title)); big.style.backgroundImage = 'url(' + pic(x) + ')'; big.className = isLogo(x) ? 'big lg' : 'big';
      say.innerHTML = '<p class="wh">' + (on ? '<b class="lv">' + (es ? 'Ahora' : 'On now') + '</b> ' + (x.team ? '' : es ? 'hasta las ' : 'until ') + (x.team ? '' : clock(x.stop)) : '<b>' + ds + (x.valid === false ? '' : clock(x.start)) + '</b>') + ' <span>' + txt(x.nets || chan(x) || (x.team ? x.channels[0] || '' : '')) + '</span></p><a class="ti" href="' + txt(u) + '">' + txt(clean(x.title)) + '</a><p class="su">' + (x.team ? '<b class="my">' + svg('star') + txt(es ? 'Tu equipo' : 'Your team') + '</b> ' : '') + txt(x.type === 'movie' ? (es ? 'Película, ' : 'Movie, ') + (x.year || '') : clean(x.subtitle) || (es ? 'Episodio nuevo' : 'New episode')) + '</p>';
      for (var k = 0; k < mv.length; k++) { th[k].className = (k === at ? 'th on' : 'th') + (isLogo(mv[k]) ? ' lg' : ''); hl[k].className = k === at ? 'on' : ''; }
    }
    tv.querySelector('.nx').onclick = function () { show(at + 1); }; tv.querySelector('.pv').onclick = function () { show(at - 1); };
    Array.prototype.forEach.call(th, function (b, i) { b.onclick = function () { show(i); }; });
    tv.onmouseenter = function () { hold = true; }; tv.onmouseleave = function () { hold = false; }; tv.addEventListener('focusin', function () { focus = true; }); tv.addEventListener('focusout', function () { focus = false; });
    show(0); if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) setInterval(function () { if (hold || focus || document.hidden) return; var n = Date.now() / 1000, k = 1; while (k < mv.length && mv[(at + k) % mv.length].stop < n) k++; show(at + k); }, 8000);
  }).catch(function () { tv.style.display = 'none'; });
  });
})();

// ---- New Year page: long-exposure fireworks behind the title instead of a big emoji ----
document.addEventListener('DOMContentLoaded', function () {
  if (!/(^|\s)p-season(\s|$)/.test(document.body.className)) return;
  var GOLD = ['255,214,130', '255,176,64'], CHAMP = ['255,240,214', '236,196,140'], VIOLET = ['226,206,255', '150,110,255'], BLUE = ['210,236,255', '70,160,255'], ROSE = ['255,220,226', '255,92,120'];
  var EMO = /^\s*(?:[☀-➿️]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF])+\s*/;
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function shell(x, y, r, pal, seed) {                     // one burst: curved light trails that fall a little, with a spark at the end
    var R = rnd(seed), rays = [], n = Math.round(70 + r / 3.2);
    for (var i = 0; i < n; i++) {
      var a = i / n * 6.2832 + (R() - .5) * .12, ring = R() < .3 ? .55 : 1, len = r * ring * (.78 + R() * .3);
      rays.push({ dx: Math.cos(a) * len, dy: Math.sin(a) * len, g: r * (.12 + R() * .12), w: .5 + R() * 1.1, s: R(), a: .45 + R() * .55 });
    }
    return { x: x, y: y, r: r, pal: pal, rays: rays };
  }
  function draw(c, b, k) {                                 // k = 0..1 how far it has opened
    var e = 1 - Math.pow(1 - k, 3), g;
    g = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 1.15);
    g.addColorStop(0, 'rgba(' + b.pal[1] + ',' + (.30 * k) + ')'); g.addColorStop(.35, 'rgba(' + b.pal[1] + ',' + (.09 * k) + ')'); g.addColorStop(1, 'rgba(' + b.pal[1] + ',0)');
    c.fillStyle = g; c.beginPath(); c.arc(b.x, b.y, b.r * 1.15, 0, 7); c.fill();
    for (var i = 0; i < b.rays.length; i++) {
      var q = b.rays[i], x0 = b.x + q.dx * .1 * e, y0 = b.y + q.dy * .1 * e, x1 = b.x + q.dx * e, y1 = b.y + q.dy * e + q.g * e * e;
      g = c.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, 'rgba(' + b.pal[1] + ',0)'); g.addColorStop(.3, 'rgba(' + b.pal[1] + ',' + (.30 * q.a) + ')'); g.addColorStop(.85, 'rgba(' + b.pal[0] + ',' + (.85 * q.a) + ')'); g.addColorStop(1, 'rgba(255,255,255,' + (.95 * q.a) + ')');
      c.strokeStyle = g; c.lineWidth = q.w; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(b.x + q.dx * .62 * e, b.y + q.dy * .62 * e, x1, y1); c.stroke();
      if (q.s > .45) { c.fillStyle = 'rgba(255,255,255,' + (.9 * q.a) + ')'; c.beginPath(); c.arc(x1, y1, q.w * .95, 0, 7); c.fill(); }
      if (q.s > .8) { c.fillStyle = 'rgba(' + b.pal[0] + ',.7)'; c.beginPath(); c.arc(x1 + q.dx * .07, y1 + q.dy * .07 + 3, .8, 0, 7); c.fill(); }
    }
  }
  function strip(e) { var n = e && e.firstChild; if (n && n.nodeType === 3) { var t = n.nodeValue.replace(EMO, ''); if (t !== n.nodeValue) n.nodeValue = t; } }
  var cv, shells, tile;
  function size() {
    var hero = document.querySelector('.hero'), w = hero.clientWidth, h = hero.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2), s = Math.min(1, Math.max(.5, w / 1300));
    cv.width = w * d; cv.height = h * d; cv.style.width = w + 'px'; cv.style.height = h + 'px';
    var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.globalCompositeOperation = 'lighter';
    var small = w < 700;
    shells = small
      ? [shell(w * .13, h * .17, 72, GOLD, 11), shell(w * .89, h * .15, 68, VIOLET, 23), shell(w * .52, h * .05, 46, CHAMP, 37)]
      : [shell(w * .15, h * .42, 170 * s, GOLD, 11), shell(w * .86, h * .38, 180 * s, CHAMP, 23), shell(w * .285, h * .13, 92 * s, VIOLET, 37), shell(w * .735, h * .10, 86 * s, BLUE, 41), shell(w * .045, h * .14, 84 * s, ROSE, 53), shell(w * .965, h * .80, 88 * s, GOLD, 67)];
    return c;
  }
  function paint(c, t) { c.clearRect(0, 0, cv.width, cv.height); for (var i = 0; i < shells.length; i++) { var k = t === null ? 1 : Math.min(1, Math.max(0, (t - i * 260) / 1500)); if (k > 0) draw(c, shells[i], k); } }
  function start() {
    var hero = document.querySelector('.hero'); if (!hero || cv) return;
    cv = document.createElement('canvas'); cv.className = 'fw'; cv.setAttribute('aria-hidden', 'true'); hero.insertBefore(cv, hero.firstChild);
    var c = size(), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, t0 = null, end = 1500 + shells.length * 260;
    if (still) paint(c, null);
    else requestAnimationFrame(function f(t) { if (t0 === null) t0 = t; paint(c, t - t0); if (t - t0 < end) requestAnimationFrame(f); });
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(function () { c = size(); paint(c, null); }, 150); });
    var k = document.createElement('canvas'); k.width = 152; k.height = 216; var kc = k.getContext('2d'); kc.globalCompositeOperation = 'lighter';
    draw(kc, shell(76, 92, 66, GOLD, 11), 1); draw(kc, shell(116, 40, 28, VIOLET, 5), 1); tile = 'url(' + k.toDataURL() + ')';
  }
  function tidy() {
    if (!/(^|\s)newyear(\s|$)/.test(document.body.className)) return;
    try {
      start(); strip(document.getElementById('h1')); strip(document.getElementById('count'));
      var l = document.querySelectorAll('.jump a,.greet'), i; for (i = 0; i < l.length; i++) strip(l[i]);
      var em = document.querySelector('.hero h1 .emo'); if (em) { var nx = em.nextSibling; em.parentNode.removeChild(em); if (nx && nx.nodeType === 3) nx.nodeValue = nx.nodeValue.replace(/^\s+/, ''); }
      l = document.querySelectorAll('.card .ph'); for (i = 0; i < l.length; i++) if (!l[i].style.backgroundImage) { l[i].textContent = ''; l[i].style.backgroundImage = tile; l[i].style.backgroundSize = 'cover'; }
    } catch (e) {}
  }
  var busy = false; window.EPGTidy = function () { if (!busy) { busy = true; tidy(); busy = false; } };
  tidy(); var n = 0, iv = setInterval(function () { tidy(); if (++n > 40) clearInterval(iv); }, 250);
  document.addEventListener('click', function () { setTimeout(tidy, 60); });
  document.addEventListener('error', function () { setTimeout(tidy, 60); }, true);
});
