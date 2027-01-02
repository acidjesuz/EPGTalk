// EPGTalk "my teams and channels": one place that knows what this person starred, used by the home page TV,
// Tonight's Picks and Ask. Stars live only in this browser: "epgtalk-fav-teams" (nfl:8, ufc:*) and
// "epgtalk-fav-ch" (channel names). Team names and the next game come from ESPN and are kept for 30 minutes.
// Old-style JavaScript on purpose (older TV boxes).
window.EPGMine = (function () {
  var API = 'https://site.api.espn.com/apis/site/v2/sports/', KEEP = 'epgtalk-mine-info', TTL = 30 * 60000;
  var SOC = { mls: 'usa.1', epl: 'eng.1', laliga: 'esp.1', ligamx: 'mex.1', bundesliga: 'ger.1', seriea: 'ita.1', ligue1: 'fra.1', ucl: 'uefa.champions', uel: 'uefa.europa', concacaf: 'concacaf.champions', intl: 'fifa.friendly', wcq: 'fifa.worldq.concacaf', nations: 'uefa.nations' };
  var PATH = { nfl: 'football/nfl', ncaaf: 'football/college-football', nba: 'basketball/nba', wnba: 'basketball/wnba', ncaam: 'basketball/mens-college-basketball', mlb: 'baseball/mlb', nhl: 'hockey/nhl' };
  var NAME = { nfl: 'NFL', ncaaf: 'NCAAF', nba: 'NBA', wnba: 'WNBA', ncaam: 'NCAAM', mlb: 'MLB', nhl: 'NHL', mls: 'MLS', epl: 'Premier League', laliga: 'LaLiga', ligamx: 'Liga MX', bundesliga: 'Bundesliga', seriea: 'Serie A', ligue1: 'Ligue 1', ucl: 'Champions League', uel: 'Europa League' };
  for (var k in SOC) PATH[k] = 'soccer/' + SOC[k];
  // how a listing says which league it is
  var LG = { nfl: /\bNFL\b/, nba: /\bNBA\b(?! G)/, wnba: /\bWNBA\b/, nhl: /\bNHL\b/, mlb: /\bMLB\b/, ncaaf: /NCAAF|College Football|Americano Universit/i, ncaam: /NCAAM|NCAAB|College Basketball|Baloncesto Universit/i };
  var SERIES = { ufc: /\bUFC\b/, pfl: /\bPFL\b/, f1: /\[F1\]|Formula (1|One)|F[oó]rmula 1/i, indycar: /IndyCar/i, nascar: /NASCAR/, nascar2: /NASCAR/, nascartruck: /NASCAR/, pga: /\bPGA\b/, lpga: /\bLPGA\b/, liv: /LIV Golf/i, dpwt: /DP World/i };
  var MANY = /^(new york|los angeles|la|chicago)$/;       // two teams in one city: the city alone is not enough

  function read(key) { try { var l = JSON.parse(localStorage.getItem(key) || '[]'); return l && l.length ? l : []; } catch (e) { return []; } }
  function save(key, l) { try { localStorage.setItem(key, JSON.stringify(l)); sessionStorage.removeItem('epgtalk-gd-cache'); } catch (e) {} }
  function flip(key, v) { var l = read(key), i = l.indexOf(v); if (i < 0) l.push(v); else l.splice(i, 1); save(key, l); return i < 0; }
  function teams() { return read('epgtalk-fav-teams'); }
  function chans() { return read('epgtalk-fav-ch'); }

  function norm(s) {
    s = String(s || ''); if (s.normalize) s = s.normalize('NFKD').replace(/[̀-ͯ]/g, '');
    return s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').replace(/^ | $/g, '');
  }
  function clean(t) {                                      // "Brooklyn 🏀 [NBA] Nets" -> "Brooklyn Nets"
    return String(t || '').replace(/(?:[☀-➿⭐️‍]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF])+/g, ' ').replace(/\[[A-Za-z0-9 ]{2,14}\]:?/g, ' ').replace(/\s+/g, ' ').replace(/^\s|\s$/g, '');
  }
  function chKey(n) { return String(n).toLowerCase().replace(/^(us|uk|ca|mx|es) - /, '').replace(/\b(hd|us)\b/g, ' ').replace(/\s+/g, ' ').replace(/^ | $/g, ''); }

  function cache() { try { return JSON.parse(localStorage.getItem(KEEP) || '{}') || {}; } catch (e) { return {}; } }
  function cached() { var c = cache(), out = []; teams().forEach(function (k) { if (c[k] && c[k].name) out.push(c[k]); }); return out; }
  function fetchTeam(key) {
    var p = key.split(':');
    if (!PATH[p[0]] || !/^\d+$/.test(p[1])) return Promise.resolve(null);
    return fetch(API + PATH[p[0]] + '/teams/' + p[1]).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      var t = j.team, ev = (t.nextEvent || [])[0], c = ev && (ev.competitions || [])[0], nets = [];
      if (c) (c.broadcasts || []).forEach(function (b) { var n = (b.media && b.media.shortName) || (b.names && b.names[0]); if (n && nets.indexOf(n) < 0) nets.push(n); });
      return { key: key, lg: p[0], league: NAME[p[0]] || '', at: Date.now(), name: t.displayName, short: t.shortDisplayName, nick: t.name, loc: t.location, logo: ((t.logos || [])[0] || {}).href || '',
        next: ev && c ? { name: ev.name, start: Date.parse(c.date || ev.date), state: (((c.status || {}).type) || {}).state, valid: c.timeValid !== false, nets: nets.slice(0, 3) } : null };
    });
  }
  // everything known about the starred teams; old answers are used when ESPN does not answer
  function info() {
    var c = cache(), keys = teams();
    return Promise.all(keys.map(function (k) {
      if (c[k] && Date.now() - c[k].at < TTL) return c[k];
      return fetchTeam(k).catch(function () { return c[k] || null; });
    })).then(function (l) {
      var o = {}; l = l.filter(function (x) { return x; }); l.forEach(function (x) { o[x.key] = x; });
      try { localStorage.setItem(KEEP, JSON.stringify(o)); } catch (e) {}
      return l;
    });
  }

  function sides(title) { var s = clean(title).split(/\s+(?:vs\.?|v\.?|at|@)\s+/i); return s.length === 2 ? [norm(s[0]), norm(s[1])] : null; }
  // is this listing a game of a starred team (or series)? gives the team back
  function teamOf(title, sub, sport, list) {
    var txt = title + ' ' + (sub || ''), s = sides(title), i, j, t;
    if (s) for (i = 0; i < list.length; i++) {
      t = list[i];
      if (SOC[t.lg] ? !/soccer|f[uú]tbol(?! americano)/i.test(sport + ' ' + sub) : !(LG[t.lg] && LG[t.lg].test(txt))) continue;
      if (t.lg !== 'wnba' && /women|femen/i.test(txt)) continue;
      for (j = 0; j < 2; j++) if (s[j] === norm(t.name) || s[j] === norm(t.short) || s[j] === norm(t.nick) || (s[j] === norm(t.loc) && !MANY.test(s[j]))) return t;
    }
    var f = teams();
    for (i = 0; i < f.length; i++) if (/:\*$/.test(f[i])) { j = f[i].split(':')[0]; if (SERIES[j] && SERIES[j].test(txt)) return { key: f[i], lg: j, name: j.toUpperCase(), short: j.toUpperCase() }; }
    return null;
  }
  function chanOf(names) {
    var f = chans(), i, j, l = names || [];
    for (i = 0; i < f.length; i++) for (j = 0; j < l.length; j++) if (f[i] === l[j] || chKey(f[i]) === chKey(l[j])) return l[j];
    return '';
  }
  return { teams: teams, chans: chans, flipTeam: function (k) { var on = flip('epgtalk-fav-teams', k); if (on) info(); return on; }, flipChan: function (n) {                               // off: every spelling of this channel; on: this one
      var l = chans(), k = l.filter(function (f) { return f !== n && chKey(f) !== chKey(n); });
      if (k.length === l.length) k.push(n); save('epgtalk-fav-ch', k); return k.indexOf(n) > -1; },
    hasTeam: function (k) { return teams().indexOf(k) > -1; }, hasChan: function (n) { return !!chanOf([n]); }, any: function () { return teams().length + chans().length > 0; },
    info: info, cached: cached, teamOf: teamOf, chanOf: chanOf, clean: clean, norm: norm, PATH: PATH, NAME: NAME };
})();
