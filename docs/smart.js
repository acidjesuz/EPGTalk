// Ask EPGTalk, part 2: understands "movies after 9", "hockey tonight", "NBA tomorrow", "películas esta noche".
// EPGSmart.parse(text) -> plan (or null); EPGSmart.run(plan, lang) -> { kind, items, until }.
// Movies and new episodes come from api/tonight.json (the next day and a half), games from ESPN plus the guides.
// Runs in the visitor's browser. Needs mine.js.
window.EPGSmart = (() => {
  const H = 3600000, M = window.EPGMine;
  const SOCCER = ['epl', 'laliga', 'ligamx', 'mls', 'ucl', 'seriea', 'bundesliga'];
  // [words, kind, ESPN leagues, what the guides call it]
  const KINDS = [
    [/\b(college football|futbol americano universitario|ncaaf)\b/, 'games', ['ncaaf'], /NCAAF|College Football|Americano Universit/i],
    [/\b(college basketball|baloncesto universitario|ncaam|ncaab)\b/, 'games', ['ncaam'], /NCAA[BM]|College Basketball|Baloncesto Universit/i],
    [/\bnfl\b/, 'games', ['nfl'], /\bNFL\b/], [/\bwnba\b/, 'games', ['wnba'], /\bWNBA\b/], [/\bnba\b/, 'games', ['nba'], /\bNBA\b(?! G)/], [/\bnhl\b/, 'games', ['nhl'], /\bNHL\b/], [/\bmlb\b/, 'games', ['mlb'], /\bMLB\b/],
    [/\b(futbol americano|football)\b/, 'games', ['nfl', 'ncaaf'], /NFL|NCAAF|College Football|Americano/i],
    [/\bhockey\b/, 'games', ['nhl'], /hockey|NHL|IIHF/i], [/\b(basketball|baloncesto|basquetbol)\b/, 'games', ['nba', 'ncaam'], /basketball|baloncesto|NBA/i], [/\b(baseball|beisbol)\b/, 'games', ['mlb'], /baseball|b[eé]isbol|MLB/i],
    [/\b(premier league|epl)\b/, 'games', ['epl'], /\[EPL\]|Premier League/i], [/\b(liga mx)\b/, 'games', ['ligamx'], /Liga MX/i], [/\b(la ?liga)\b/, 'games', ['laliga'], /La ?Liga/i], [/\bmls\b/, 'games', ['mls'], /\bMLS\b/],
    [/\b(soccer|futbol)\b/, 'games', SOCCER, /soccer|f[uú]tbol(?! americano)/i],
    [/\b(ufc|mma)\b/, 'games', [], /UFC|MMA|PFL/], [/\b(boxing|boxeo)\b/, 'games', [], /box/i], [/\bgolf\b/, 'games', [], /golf|PGA/i], [/\b(tennis|tenis)\b/, 'games', [], /ten+is|ATP|WTA/i], [/\b(racing|nascar|f1|formula 1|carreras)\b/, 'games', [], /NASCAR|F1|IndyCar|racing/i],
    [/\b(sports?|games?|deportes|partidos?|juegos?)\b/, 'games', ['nfl', 'nba', 'nhl', 'mlb', 'ncaaf', 'epl', 'ligamx'], /./],
    [/\b(movies?|films?|peliculas?|pelis?)\b/, 'movies'], [/\b(new episodes?|new shows?|premieres?|episodios? nuevos?|estrenos?)\b/, 'new'],
  ];
  const DAYS = [['sunday', 'domingo'], ['monday', 'lunes'], ['tuesday', 'martes'], ['wednesday', 'miercoles'], ['thursday', 'jueves'], ['friday', 'viernes'], ['saturday', 'sabado']];
  const FILL = /\b(whats?|is|are|on|the|a|an|any|show|me|tv|in|of|to|watch|for|que|hay|en|la|el|los|las|de|del|por|ver|tele|night|noche|this|esta|este)\b/g;

  function hour(h, m, ap) {                                // "9" in the evening unless they say am
    h = +h; if (h > 24) return null;
    if (/^p/.test(ap || '')) h = h % 12 + 12; else if (/^a/.test(ap || '')) h = h % 12; else if (h < 12) h += 12; else if (h === 12) h = 24;
    return h + (+m || 0) / 60;
  }
  function parse(raw, nowMs) {
    let t = M.norm(String(raw).replace(/(\d):(\d\d)/g, '$1h$2').replace(/([ap])\.\s?m\.?/gi, '$1m')), timed = false, off = 0, lo = null, hi = null, soft = false, m;
    const now = nowMs || Date.now(), day0 = new Date(now); if (day0.getHours() < 4) day0.setDate(day0.getDate() - 1); day0.setHours(0, 0, 0, 0);
    const at = (d, h) => { const x = new Date(day0); x.setDate(x.getDate() + d); x.setMinutes(Math.round(h * 60)); return x.getTime(); };
    const eat = re => { const x = t.match(re); if (x) t = t.replace(re, ' '); return x; };
    let from = now, to = now + 24 * H, len = 1;
    const CL = '(\\d{1,2})(?:h(\\d\\d))? ?(am|pm)?\\b';
    if ((m = eat(new RegExp('\\b(?:after|from|since|despues de|a partir de)(?: las?)? ' + CL)))) lo = hour(m[1], m[2], m[3]);
    if ((m = eat(new RegExp('\\b(?:before|until|antes de|hasta)(?: las?)? ' + CL)))) hi = hour(m[1], m[2], m[3]);
    if (lo === null && hi === null && (m = eat(new RegExp('\\b(?:at|around|a las?) ' + CL)))) { const h = hour(m[1], m[2], m[3]); if (h !== null) { lo = h - .25; hi = h + .75; } }
    let eve = false, all = false, live = false;
    if (eat(/\b(tomorrow night|tomorrow evening|manana (?:en|por) la noche)\b/)) { off = 1; eve = timed = true; }
    else if (eat(/\b(tomorrow|manana)\b/)) { off = 1; all = timed = true; }
    else if (eat(/\b(tonight|this evening|esta noche)\b/)) { eve = timed = true; }
    else if (eat(/\b(right now|on now|now|ahora mismo|ahora)\b/)) { timed = soft = live = true; to = now + 60000; }
    else if (eat(/\b(this weekend|weekend|fin de semana)\b/)) { const d = day0.getDay(); off = d === 0 ? 0 : 6 - d; len = d === 0 ? 1 : 2; all = timed = true; }
    else if (eat(/\b(today|hoy)\b/)) { all = timed = true; }
    else for (let i = 0; i < 7; i++) if (eat(new RegExp('\\b(?:on |el )?(' + DAYS[i].join('|') + ')(?: (?:night|noche))?\\b'))) { off = (i - day0.getDay() + 7) % 7; all = timed = true; break; }
    if (eve) { from = at(off, 16.5); to = at(off, 28); } else if (all) { from = at(off, off ? 4 : 0); to = at(off + len - 1, 28); }
    if (lo !== null || hi !== null) {
      timed = true;
      const base = eve || all ? off : 0;
      if (lo !== null) { from = at(base, lo); if (hi === null) to = at(base, 28); }
      if (hi !== null) { to = at(base, hi); if (lo === null && !eve && !all) from = now; }
      if (to <= now && !eve && !all) { from += 24 * H; to += 24 * H; }
    }
    if (from < now && lo === null) { soft = true; }        // things already on count too
    let kind = null, leagues = null, re = null;
    for (const k of KINDS) if (k[0].test(t)) { t = t.replace(k[0], ' '); kind = k[1]; leagues = k[2] || null; re = k[3] || null; break; }
    if (kind === 'games') t = t.replace(/\b(sports?|games?|deportes|partidos?|juegos?)\b/g, ' ');
    const rest = t.replace(FILL, ' ').replace(/\s+/g, ' ').trim();
    if (!kind && (!timed || (live && !rest))) return null;
    if (live && kind && kind !== 'games') return { page: 'movies' };        // "movies now": the guide has a page for that
    return { kind, leagues, re, timed, from, to, soft, rest, list: !!kind || !rest };
  }

  const j = u => fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const ymd = ms => { const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms)); return p.replace(/-/g, ''); };
  async function espn(lg, plan, lang) {
    // one request per day (ESPN refuses a range of days)
    const days = []; for (let x = plan.from - (plan.soft ? 4 * H : 0); x < plan.to - 5 * H || !days.length; x += 24 * H) if (days.length < 4) { const y = ymd(x); if (!days.includes(y)) days.push(y); } else break;
    const more = '&limit=300' + (lg === 'ncaaf' ? '&groups=80' : lg === 'ncaam' ? '&groups=50' : '') + (lang === 'es' ? '&lang=es&region=us' : '');
    const got = await Promise.all(days.map(y => j('https://site.api.espn.com/apis/site/v2/sports/' + M.PATH[lg] + '/scoreboard?dates=' + y + more).catch(() => ({}))));
    const seen = new Set(), d = { events: [].concat(...got.map(g => g.events || [])).filter(e => !seen.has(e.id) && seen.add(e.id)) };
    return (d.events || []).map(ev => {
      const c = (ev.competitions || [])[0] || {}, st = ((c.status || ev.status || {}).type) || {}, cs = c.competitors || [], nets = [];
      for (const b of c.broadcasts || []) for (const n of b.names || []) if (n && !nets.includes(n)) nets.push(n);
      const start = Date.parse(c.date || ev.date), home = cs.find(x => x.homeAway === 'home') || cs[0] || {};
      return { game: true, title: ev.name, start, stop: start + 3 * H, valid: c.timeValid !== false, state: st.state, detail: st.shortDetail, score: st.state === 'in' ? cs.map(x => (x.team || {}).abbreviation + ' ' + x.score).join(', ') : '',
               sub: M.NAME[lg], channels: nets.slice(0, 4), image: (home.team || {}).logo || '', words: cs.map(x => M.norm((x.team || {}).name || (x.team || {}).displayName)).filter(Boolean), locs: cs.map(x => M.norm((x.team || {}).location)).filter(Boolean),
               teams: cs.filter(x => x.team && x.team.id).map(x => ({ key: lg + ':' + x.team.id, name: x.team.shortDisplayName || x.team.displayName })) };
    }).filter(x => x.state !== 'post' && x.start);
  }
  async function run(plan, lang) {
    const now = Date.now(), kind = plan.kind || 'all';
    const jobs = [j('api/tonight.json').catch(() => ({ picks: [] })), M.info().catch(() => M.cached())];
    for (const lg of plan.leagues || (kind === 'all' ? ['nfl', 'nba', 'nhl', 'mlb', 'ncaaf'] : [])) jobs.push(espn(lg, plan, lang));
    const [d, mine, ...es] = await Promise.all(jobs);
    const inTime = x => x.stop > now && x.start < plan.to && (x.start >= plan.from || (plan.soft && x.stop > plan.from) || x.state === 'in' && plan.from <= now);
    const items = [].concat(...es).filter(inTime);
    const type = { movies: ['movie'], new: ['new_episode', 'premiere'], games: ['sports'], all: ['movie', 'new_episode', 'premiere', 'sports'] }[kind];
    let last = 0; const own = [];
    for (const p of d.picks || []) {
      last = Math.max(last, p.start * 1000);
      if (!type.includes(p.type)) continue;
      const x = { game: p.type === 'sports', title: M.clean(p.title), start: p.start * 1000, stop: p.stop * 1000, sub: M.clean(p.subtitle), year: p.type === 'movie' ? p.year : '', channels: p.channels || [], image: p.image, lang: p.lang || 'en', raw: p };
      if (!inTime(x) || (x.game && plan.re && !plan.re.test(p.title + ' ' + (p.subtitle || '') + ' ' + (p.sport || '')))) continue;
      if (x.game && /\b(pre-?game|post-?game|previa|post partido)\b/i.test(x.title)) continue;
      own.push(x);
    }
    const here = own.filter(x => x.lang === (lang === 'es' ? 'es' : 'en') || M.chanOf(x.channels)), list = here.length >= 5 ? here : own;
    for (const x of list) {
      const n = ' ' + M.norm(x.title) + ' ';
      const dup = items.find(y => y.title === x.title && (!x.game || Math.abs(y.start - x.start) < 12 * H)) ||
        (x.game && items.find(y => y.words && (Math.abs(y.start - x.start) < 12 * H) && (y.words.filter(w => n.includes(' ' + w + ' ')).length > 1 || (y.locs || []).filter(w => n.includes(' ' + w + ' ')).length > 1)));
      if (dup) { if (dup.words && !dup.channels.length) dup.channels = x.channels; if (dup.words && !/tmsimg/.test(dup.image) && /tmsimg/.test(x.image || '')) dup.image = x.image; if (!dup.words && !M.chanOf(dup.channels) && M.chanOf(x.channels)) dup.channels = x.channels.concat(dup.channels); continue; }
      items.push(x);
    }
    const w = plan.rest ? plan.rest.split(' ') : [];
    const out = items.filter(x => { const h = M.norm(x.title + ' ' + x.sub + ' ' + x.channels.join(' ')).split(' '); return w.every(a => h.some(b => b.startsWith(a))); });
    for (const x of out) {
      if ((x.teams || []).some(t => M.hasTeam(t.key)) || (x.raw && x.game && M.teamOf(x.raw.title, x.raw.subtitle, x.raw.sport || '', mine))) x.why = 'yourTeam';
      else { const c = M.chanOf(x.channels); if (c) { x.why = 'yourCh'; x.channels = [c].concat(x.channels.filter(n => n !== c)); } }
    }
    out.sort((a, b) => a.start - b.start || (a.title < b.title ? -1 : 1));
    return { kind, items: out, until: kind !== 'games' && last && plan.to > last + H ? last : null };
  }
  return { parse, run };
})();
