/* =========================================================
   PISTACHE — main.js (léger, sans bibliothèque externe)
   - pizza d'illustration du hero dessinée en SVG
   - menu mobile, navigation, apparitions au défilement
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const anim = root.classList.contains('anim');

  /* ---------- Pizza d'illustration (hero) ---------- */
  const rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const TOP = {
    pep:   { r: 22, s: () => `<circle r="22" fill="#a3322a"/><circle r="22" fill="none" stroke="#7d2219" stroke-width="2.5"/><circle r="14" fill="#b84a3c" opacity=".75"/><circle cx="-7" cy="-6" r="2.6" fill="#dc7d6e"/><circle cx="7" cy="4" r="2" fill="#7d2219"/><circle cx="-3" cy="9" r="1.8" fill="#dc7d6e"/><ellipse cx="-8" cy="-9" rx="7" ry="3" fill="#fff" opacity=".16" transform="rotate(-30 -8 -9)"/>` },
    basil: { r: 19, s: () => `<path d="M-19 0C-12-17 13-19 21 0 13 17-12 19-19 0z" fill="#4f7a2e"/><path d="M-19 0C-12-17 13-19 21 0-2-6-12-5-19 0z" fill="#69973d" opacity=".75"/><path d="M-17 0H19" stroke="#33561c" stroke-width="1.7"/><path d="M-4 0l5-7M5 0l5-6M-4 0l5 7M5 0l5 6" stroke="#33561c" stroke-width="1" opacity=".6"/>` },
    mush:  { r: 19, s: () => `<path d="M-19 4Q-19-17 0-17T19 4Q19 9 10 9L7 19H-7L-10 9Q-19 9-19 4z" fill="#e8d7b8" stroke="#b79a6e" stroke-width="2.2"/><path d="M-9 -4Q0-9 9-4" stroke="#fff6e0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>` },
    olive: { r: 11, s: () => `<circle r="11" fill="#2b3222"/><circle r="4.2" fill="#a8412c"/><circle cx="-5" cy="-5" r="2" fill="#5b6842" opacity=".8"/>` },
    mozz:  { r: 25, s: () => `<ellipse rx="25" ry="19" fill="#fffaf0"/><ellipse rx="25" ry="19" fill="none" stroke="#efe3c6" stroke-width="2.4"/><ellipse cx="-7" cy="-7" rx="11" ry="6" fill="#fff" opacity=".85"/>` },
  };
  const BASE = {
    tomate: ['#df6340', '#b43f2a'],
    creme:  ['#f9eed2', '#eadaa8'],
    pistache:['#eaf0cf', '#cfdc9e'],
    choco:  ['#7a4a2b', '#4d2d1a']
  };

  /* Retourne {defs, body} : body contient .p-crust .p-sauce .p-cheese .p-tops .p-char */
  function pizzaParts(o, pf) {
    const R = rng(o.seed || 7), rr = (a, b) => a + R() * (b - a);
    const [s1, s2] = BASE[o.base || 'tomate'];
    const defs = `<defs>
      <radialGradient id="${pf}cr" cx="42%" cy="36%" r="75%"><stop offset="0" stop-color="#f3cd77"/><stop offset=".7" stop-color="#dba748"/><stop offset="1" stop-color="#b9792a"/></radialGradient>
      <radialGradient id="${pf}sa" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></radialGradient>
      <radialGradient id="${pf}ch" cx="50%" cy="50%" r="50%"><stop offset=".62" stop-color="#5a2a0c" stop-opacity="0"/><stop offset="1" stop-color="#5a2a0c" stop-opacity=".42"/></radialGradient>
    </defs>`;
    let crust = `<circle cx="200" cy="200" r="193" fill="url(#${pf}cr)"/><circle cx="200" cy="200" r="193" fill="none" stroke="#a56d22" stroke-width="3"/>`;
    for (let i = 0; i < 34; i++) { const a = R() * 6.283, d = rr(171, 188); crust += `<ellipse cx="${(200 + Math.cos(a) * d).toFixed(1)}" cy="${(200 + Math.sin(a) * d).toFixed(1)}" rx="${rr(4, 11).toFixed(1)}" ry="${rr(2.5, 6).toFixed(1)}" transform="rotate(${(a * 57.3 + 90).toFixed(0)} ${(200 + Math.cos(a) * d).toFixed(1)} ${(200 + Math.sin(a) * d).toFixed(1)})" fill="${R() < .55 ? '#7a431a' : '#fbdf9e'}" opacity="${rr(.25, .55).toFixed(2)}"/>`; }
    crust += `<circle cx="200" cy="200" r="168" fill="none" stroke="rgba(110,62,18,.35)" stroke-width="3"/>`;
    let sauce = `<circle cx="200" cy="200" r="166" fill="url(#${pf}sa)"/>`;
    for (let i = 0; i < 16; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * 150; sauce += `<circle cx="${(200 + Math.cos(a) * d).toFixed(1)}" cy="${(200 + Math.sin(a) * d).toFixed(1)}" r="${rr(5, 16).toFixed(1)}" fill="${R() < .5 ? 'rgba(255,255,255,.1)' : 'rgba(80,20,10,.14)'}"/>`; }
    // fromage
    let cheese = '';
    if (o.base !== 'choco') {
      const n = o.base === 'tomate' ? 17 : 11;
      for (let i = 0; i < n; i++) {
        const a = R() * 6.283, d = Math.sqrt(R()) * 140, x = (200 + Math.cos(a) * d).toFixed(1), y = (200 + Math.sin(a) * d).toFixed(1), rx = rr(26, 48).toFixed(1), ry = rr(19, 34).toFixed(1), rot = (R() * 180).toFixed(0);
        const op = o.base === 'tomate' ? .93 : .55;
        cheese += `<g class="c"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#f6dd90" opacity="${op}"/><ellipse cx="${(x - rx * .22).toFixed(1)}" cy="${(y - ry * .25).toFixed(1)}" rx="${(rx * .55).toFixed(1)}" ry="${(ry * .4).toFixed(1)}" transform="rotate(${rot} ${x} ${y})" fill="#fff0b9" opacity="${(op * .75).toFixed(2)}"/>${R() < .5 ? `<circle cx="${(+x + rx * .3).toFixed(1)}" cy="${(+y + ry * .2).toFixed(1)}" r="${rr(3, 7).toFixed(1)}" fill="#cf8a31" opacity=".4"/>` : ''}</g>`;
      }
    }
    // garnitures (placement par rejet)
    const placed = [], tops = [];
    (o.tops || []).forEach(([type, count]) => {
      const T = TOP[type]; if (!T) return;
      for (let k = 0; k < count; k++) {
        let best = null;
        for (let t = 0; t < 70; t++) {
          const a = R() * 6.283, lim = Math.max(30, 148 - T.r * .5), d = (type === 'burr' ? R() * 18 : Math.sqrt(R()) * lim);
          const x = 200 + Math.cos(a) * d, y = 200 + Math.sin(a) * d;
          const ok = placed.every(p => Math.hypot(p.x - x, p.y - y) > (p.r + T.r) * .78);
          best = { x, y }; if (ok) break;
        }
        placed.push({ x: best.x, y: best.y, r: T.r });
        tops.push(`<g transform="translate(${best.x.toFixed(1)} ${best.y.toFixed(1)})"><g class="t"><g transform="rotate(${(R() * 360).toFixed(0)})">${T.s()}</g></g></g>`);
      }
    });
    // cuisson : taches + voile brûlé
    let char = `<circle cx="200" cy="200" r="193" fill="url(#${pf}ch)"/>`;
    for (let i = 0; i < 26; i++) { const a = R() * 6.283, d = rr(150, 190); char += `<circle cx="${(200 + Math.cos(a) * d).toFixed(1)}" cy="${(200 + Math.sin(a) * d).toFixed(1)}" r="${rr(2.5, 8).toFixed(1)}" fill="#3a1a08" opacity="${rr(.22, .5).toFixed(2)}"/>`; }
    // lueur d'huile
    char += `<ellipse cx="150" cy="120" rx="70" ry="30" transform="rotate(-30 150 120)" fill="#fff" opacity=".07"/>`;
    return { defs, crust, sauce, cheese, tops, char };
  }
  const bodyOf = (p, charOp = 1) => `<g class="p-crust">${p.crust}</g><g class="p-sauce">${p.sauce}</g><g class="p-cheese">${p.cheese}</g><g class="p-tops">${p.tops.join('')}</g><g class="p-char" style="opacity:${charOp}">${p.char}</g>`;
  const pizzaSVG = (o, pf, extra = '') => { const p = pizzaParts(o, pf); return `<svg viewBox="0 0 400 400" aria-hidden="true" ${extra}>${p.defs}${bodyOf(p)}</svg>`; };
  const heroBox = $('#heroPizza>div');
  const PZ = { base: 'tomate', seed: 5, tops: [['pep', 9], ['mush', 5], ['basil', 6], ['olive', 5]] };
  const N = 8; let slices = null;
  if (heroBox) heroBox.innerHTML = '<div class="pz-whole">' + pizzaSVG(PZ, 'h') + '</div><div class="pz-slices" aria-hidden="true"></div>';
  /* découpe en parts : créée au premier défilement, puis les parts s'écartent */
  const buildSlices = () => {
    const wrap = $('.pz-slices', heroBox); slices = [];
    for (let i = 0; i < N; i++) {
      const a0 = (i / N) * 360 - 90 - .4, a1 = ((i + 1) / N) * 360 - 90 + .4, pts = ['50% 50%'];
      for (let k = 0; k <= 2; k++) { const a = (a0 + (a1 - a0) * k / 2) * Math.PI / 180; pts.push((50 + 75 * Math.cos(a)).toFixed(2) + '% ' + (50 + 75 * Math.sin(a)).toFixed(2) + '%'); }
      const d = document.createElement('div'); d.className = 'slice';
      d.style.clipPath = 'polygon(' + pts.join(',') + ')';
      d.innerHTML = pizzaSVG(PZ, 'h' + i);
      d._m = ((i + .5) / N) * 2 * Math.PI - Math.PI / 2; d._s = i % 2 ? 1 : -1;
      wrap.appendChild(d); slices.push(d);
    }
  };
  const sliceTo = p => {
    if (!heroBox || !anim) return;
    if (p > .004 && !slices) buildSlices();
    heroBox.classList.toggle('sliced', p > .004);
    if (!slices) return;
    const e = p * p * (3 - 2 * p);
    slices.forEach(d => { d.style.transform = 'translate(' + (Math.cos(d._m) * e * 34).toFixed(2) + '%,' + (Math.sin(d._m) * e * 34).toFixed(2) + '%) rotate(' + (d._s * e * 16).toFixed(2) + 'deg)'; });
  };


  /* ---------- Une part de pizza qui se fait croquer pendant le défilement ---------- */
  const biteSec = $('#bite'), biteVis = $('#biteVis');
  const BITES = [[30, 10, 11], [70, 10, 11], [50, 5, 12], [40, 22, 12], [60, 22, 12], [50, 30, 12], [44, 38, 10], [56, 38, 10], [50, 46, 11]];
  let biteC = null;
  if (biteVis) {
    const a0 = -90 - 27, a1 = -90 + 27, P = a => [50 + 62 * Math.cos(a * Math.PI / 180), 50 + 62 * Math.sin(a * Math.PI / 180)];
    const pts = [[50, 50], P(a0), P((a0 + a1) / 2), P(a1)].map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
    const inner = pizzaSVG(PZ, 'b').replace('<svg viewBox="0 0 400 400" aria-hidden="true" ', '<svg x="0" y="0" width="100" height="100" viewBox="0 0 400 400" ');
    biteVis.innerHTML = '<svg viewBox="24 0 52 53" aria-hidden="true"><defs><clipPath id="bw"><polygon points="' + pts + '"/></clipPath><mask id="bm" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/>' + BITES.map(b => '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="0" fill="#000"/>').join('') + '</mask></defs><g id="bg" mask="url(#bm)"><g clip-path="url(#bw)">' + inner + '</g></g></svg>';
    biteC = $$('#bm circle');
  }
  const biteTo = () => {
    if (!biteSec || !biteC || !anim) return;
    const r = biteSec.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight)));
    biteC.forEach((c, i) => { const t = Math.max(0, Math.min(1, (p - (.05 + i * .09)) / .11)); c.setAttribute('r', (BITES[i][2] * (1 - Math.pow(1 - t, 3))).toFixed(2)); });
    biteVis.style.transform = 'rotate(' + (-p * 7).toFixed(2) + 'deg) translateY(' + (p * -3).toFixed(2) + '%)';
    biteSec.classList.toggle('done', p > .93);
  };

  /* ---------- Photos : s'affichent seulement si le fichier existe ---------- */
  $$('img[data-ph]').forEach(i => {
    i.addEventListener('load', () => i.classList.add('ok'));
    i.addEventListener('error', () => i.remove());
    if (i.complete && i.naturalWidth) i.classList.add('ok');
  });

  /* ---------- Menu mobile ---------- */
  const nav = $('#nav'), burger = $('#burger');
  const setMenu = v => { root.classList.toggle('menu-open', v); burger.setAttribute('aria-expanded', v); burger.setAttribute('aria-label', v ? 'Fermer le menu' : 'Ouvrir le menu'); };
  burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  $$('#mm a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 1100) setMenu(false); });

  /* ---------- Navigation : fond au défilement, masquée en descendant ---------- */
  let last = 0, tick = false;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    nav.classList.toggle('show-logo', y > innerHeight * .8);
    nav.classList.toggle('hide', !root.classList.contains('menu-open') && y > last && y > 500);
    last = y; tick = false;
    sliceTo(Math.min(1, y / (innerHeight * .6)));
    biteTo();
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    /* thème de la barre selon la section visible */
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) nav.dataset.theme = e.target.dataset.nav; }), { rootMargin: '-40px 0px -92% 0px' });
    $$('[data-nav]').forEach(s => io.observe(s));

    /* apparitions discrètes */
    if (anim) {
      const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
      $$('.rv').forEach(el => ro.observe(el));
    }

    /* catégories de la carte : lien actif */
    const cats = $$('.cats a');
    if (cats.length) {
      const co = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) cats.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-35% 0px -60% 0px' });
      $$('.cat-sec').forEach(s => co.observe(s));
    }
  }

  /* ---------- Horaires (uniquement s'ils sont renseignés) ---------- */
  const hd = $('#hrs');
  if (hd) {
    const H = JSON.parse(hd.textContent);
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const g = t => f.find(p => p.type === t).value;
    const d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')), now = (+g('hour') % 24) * 60 + +g('minute');
    const fm = m => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`;
    const sl = H[(d + 6) % 7] || [], op = sl.find(s => now >= s[0] && now < s[1]), st = $('#statut');
    if (st) {
      st.hidden = false;
      if (op) st.lastElementChild.textContent = `Ouvert · jusqu'à ${fm(op[1])}`;
      else { st.classList.add('closed'); const nx = sl.find(s => s[0] > now); st.lastElementChild.textContent = nx ? `Fermé · ouvre à ${fm(nx[0])}` : 'Fermé pour le moment'; }
    }
  }
})();
