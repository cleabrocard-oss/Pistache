/* =========================================================
   PISTACHE — main.js
   GSAP + ScrollTrigger (animations) · Lenis (défilement fluide, MIT)
   Les pizzas sont dessinées en SVG par du code (originales, sans image externe).
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  if (!hasGSAP) root.classList.remove('anim');
  const anim = root.classList.contains('anim');
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------- Générateur de pizzas (SVG, graine fixe = rendu stable) ---------- */
  const rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const TOP = {
    pep:   { r: 22, s: () => `<circle r="22" fill="#a3322a"/><circle r="22" fill="none" stroke="#7d2219" stroke-width="2.5"/><circle r="14" fill="#b84a3c" opacity=".75"/><circle cx="-7" cy="-6" r="2.6" fill="#dc7d6e"/><circle cx="7" cy="4" r="2" fill="#7d2219"/><circle cx="-3" cy="9" r="1.8" fill="#dc7d6e"/><ellipse cx="-8" cy="-9" rx="7" ry="3" fill="#fff" opacity=".16" transform="rotate(-30 -8 -9)"/>` },
    basil: { r: 19, s: () => `<path d="M-19 0C-12-17 13-19 21 0 13 17-12 19-19 0z" fill="#4f7a2e"/><path d="M-19 0C-12-17 13-19 21 0-2-6-12-5-19 0z" fill="#69973d" opacity=".75"/><path d="M-17 0H19" stroke="#33561c" stroke-width="1.7"/><path d="M-4 0l5-7M5 0l5-6M-4 0l5 7M5 0l5 6" stroke="#33561c" stroke-width="1" opacity=".6"/>` },
    ham:   { r: 20, s: () => `<rect x="-21" y="-15" width="42" height="30" rx="13" fill="#e8a3a0"/><rect x="-21" y="-15" width="42" height="30" rx="13" fill="none" stroke="#d27f86" stroke-width="2"/><path d="M-13-4Q0-11 13-4" stroke="#f8d0cb" stroke-width="3.5" fill="none" stroke-linecap="round"/>` },
    mush:  { r: 19, s: () => `<path d="M-19 4Q-19-17 0-17T19 4Q19 9 10 9L7 19H-7L-10 9Q-19 9-19 4z" fill="#e8d7b8" stroke="#b79a6e" stroke-width="2.2"/><path d="M-9 -4Q0-9 9-4" stroke="#fff6e0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>` },
    olive: { r: 11, s: () => `<circle r="11" fill="#2b3222"/><circle r="4.2" fill="#a8412c"/><circle cx="-5" cy="-5" r="2" fill="#5b6842" opacity=".8"/>` },
    pepper:{ r: 22, s: () => `<path d="M-23 7Q0-24 23 7" fill="none" stroke="#d6942a" stroke-width="10" stroke-linecap="round"/><path d="M-21 4Q0-19 21 4" fill="none" stroke="#f0bd52" stroke-width="3.5" stroke-linecap="round"/>` },
    pepperR:{ r: 22, s: () => `<path d="M-23 7Q0-24 23 7" fill="none" stroke="#b5321f" stroke-width="10" stroke-linecap="round"/><path d="M-21 4Q0-19 21 4" fill="none" stroke="#e0624a" stroke-width="3.5" stroke-linecap="round"/>` },
    zuc:   { r: 15, s: () => `<circle r="15" fill="#6f9a3f"/><circle r="11" fill="#d5e6a8"/><circle r="4.5" fill="#eef5d2"/><circle cx="-5" cy="3" r="1" fill="#6f9a3f"/><circle cx="5" cy="-2" r="1" fill="#6f9a3f"/>` },
    aub:   { r: 15, s: () => `<circle r="15" fill="#4f3346"/><circle r="12" fill="#e9dcc2"/><circle r="3" fill="#cdbd9b"/>` },
    goat:  { r: 15, s: () => `<circle r="15" fill="#fffaf0"/><circle r="15" fill="none" stroke="#e8dec6" stroke-width="2"/><circle cx="-4" cy="-4" r="4.5" fill="#fff" opacity=".9"/><circle cx="6" cy="5" r="1.5" fill="#efe4c9"/>` },
    gorg:  { r: 21, s: () => `<path d="M-21 0C-18-15 12-20 21-4 20 14-8 20-21 0z" fill="#fbf2d6"/><circle cx="-6" cy="-3" r="3" fill="#7f9bb8"/><circle cx="6" cy="4" r="2.4" fill="#7f9bb8"/><circle cx="1" cy="-8" r="1.8" fill="#9bb2c9"/>` },
    parm:  { r: 18, s: () => `<path d="M-19 4Q0-14 19 4" fill="none" stroke="#f5e3a2" stroke-width="7" stroke-linecap="round"/><path d="M-17 2Q0-11 17 2" fill="none" stroke="#fff5cf" stroke-width="2.5" stroke-linecap="round"/>` },
    mozz:  { r: 25, s: () => `<ellipse rx="25" ry="19" fill="#fffaf0"/><ellipse rx="25" ry="19" fill="none" stroke="#efe3c6" stroke-width="2.4"/><ellipse cx="-7" cy="-7" rx="11" ry="6" fill="#fff" opacity=".85"/>` },
    burr:  { r: 38, s: () => `<ellipse rx="38" ry="31" fill="#fffaf0"/><ellipse rx="38" ry="31" fill="none" stroke="#ece0c4" stroke-width="3"/><ellipse cx="-10" cy="-11" rx="17" ry="9" fill="#fff" opacity=".85"/><path d="M-20 12Q0 22 20 10" stroke="#efe3c6" stroke-width="2.5" fill="none" stroke-linecap="round"/>` },
    pist:  { r: 8, s: () => `<ellipse rx="8" ry="5" fill="#9bc06a"/><ellipse rx="4.4" ry="2.6" fill="#6f9a3f"/>` },
    morta: { r: 20, s: () => `<circle r="20" fill="#e9a5a8"/><circle r="20" fill="none" stroke="#d27f86" stroke-width="2.2"/><circle cx="-7" cy="-5" r="2.6" fill="#fff1e8"/><circle cx="6" cy="6" r="2.2" fill="#fff1e8"/><circle cx="7" cy="-8" r="1.8" fill="#fff1e8"/><circle cx="-4" cy="9" r="1.8" fill="#fff1e8"/>` },
    salm:  { r: 25, s: () => `<path d="M-24-8C-8-19 8-2 24-11L19 9C6 20-10 5-25 11z" fill="#f08a62"/><path d="M-15-4C-5-11 6 0 16-5" stroke="#fbbca2" stroke-width="2.4" fill="none" stroke-linecap="round"/>` },
    merg:  { r: 14, s: () => `<circle r="14" fill="#8a3a22"/><circle r="14" fill="none" stroke="#5e2514" stroke-width="2.2"/><circle cx="-4" cy="-4" r="2.4" fill="#c06a48"/><circle cx="5" cy="4" r="1.8" fill="#5e2514"/>` },
    arug:  { r: 22, s: () => `<path d="M0 0C-9-15-19-10-21 1M0 0C9-15 19-10 21 1M0 0V-23" stroke="#3f6b22" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M0 0C-5-8-12-6-13 0M0 0C5-8 12-6 13 0" stroke="#6a9a3c" stroke-width="2" fill="none" stroke-linecap="round"/>` },
    nut:   { r: 17, s: () => `<circle r="17" fill="#4a2c1a"/><circle cx="-5" cy="-5" r="5.5" fill="#7a4d2f" opacity=".8"/><circle cx="7" cy="6" r="3" fill="#2f1a0e"/>` },
    ban:   { r: 14, s: () => `<circle r="14" fill="#f3dc8a"/><circle r="14" fill="none" stroke="#d9b955" stroke-width="2"/><circle r="3.4" fill="#e6c565"/>` },
    pros:  { r: 25, s: () => `<path d="M-25-6C-10-19 10-2 25-11 23 8 6 17-8 9-17 7-23 11-25-6z" fill="#c9605a"/><path d="M-14-3C-3-9 8 1 17-5" stroke="#eaa0a0" stroke-width="2.2" fill="none" stroke-linecap="round"/>` },
    anch:  { r: 22, s: () => `<path d="M-23 0Q0-11 23 0" stroke="#7a5a3c" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M-19 -1Q0-8 19-1" stroke="#a88660" stroke-width="1.8" fill="none"/>` },
    caper: { r: 6, s: () => `<circle r="5.5" fill="#7a8a3a"/><circle cx="-1.6" cy="-1.6" r="1.8" fill="#a8b866"/>` },
    pot:   { r: 15, s: () => `<circle r="15" fill="#f0da92"/><circle r="15" fill="none" stroke="#cfb35c" stroke-width="2"/><circle cx="-4" cy="-3" r="4" fill="#fbeab5" opacity=".9"/>` },
    bacon: { r: 15, s: () => `<rect x="-16" y="-6" width="32" height="12" rx="4" fill="#d98e86"/><rect x="-12" y="-3" width="24" height="3.4" rx="1.7" fill="#f2c9c3"/>` },
    onion: { r: 15, s: () => `<path d="M-15 3A15 15 0 0 1 15 3" stroke="#e8d3e6" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M-9 3A9 9 0 0 1 9 3" stroke="#f3e6f1" stroke-width="3" fill="none" stroke-linecap="round"/>` },
    reblo: { r: 22, s: () => `<ellipse rx="22" ry="16" fill="#f2d27a"/><ellipse rx="22" ry="16" fill="none" stroke="#d8ae48" stroke-width="2.2"/><ellipse cx="-6" cy="-5" rx="9" ry="5" fill="#fbe6a2" opacity=".9"/>` },
    walnut:{ r: 11, s: () => `<ellipse rx="11" ry="8" fill="#b9854f"/><path d="M-8 0Q0-7 8 0" stroke="#7d5530" stroke-width="2" fill="none"/><path d="M-8 1Q0 7 8 1" stroke="#7d5530" stroke-width="2" fill="none"/>` },
    lemon: { r: 14, s: () => `<circle r="14" fill="#f4d94c"/><circle r="11" fill="#fbeb8a"/><path d="M0 0V-10M0 0 9-5M0 0 9 5M0 0V10M0 0-9 5M0 0-9-5" stroke="#f4d94c" stroke-width="1.6"/>` },
    chili: { r: 10, s: () => `<ellipse rx="10" ry="4" fill="#d8321f"/><ellipse cx="-2" cy="-1" rx="5" ry="1.6" fill="#f0705a"/>` },
    dill:  { r: 12, s: () => `<path d="M0 0V-12M0 -4L-6 -9M0 -4L6 -9M0 0L-7 -4M0 0L7 -4" stroke="#4f7a2e" stroke-width="2" stroke-linecap="round" fill="none"/>` }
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

  /* ---------- Données ---------- */
  const MENU = [
    { g: 0, n: 'Margherita', p: 11, d: "Tomate, mozzarella, basilic frais, huile d'olive", o: { base: 'tomate', seed: 11, tops: [['mozz', 4], ['basil', 6]] } },
    { g: 0, n: 'Regina', p: 13, d: 'Tomate, mozzarella, jambon, champignons', o: { base: 'tomate', seed: 12, tops: [['ham', 7], ['mush', 7]] } },
    { g: 0, n: 'Diavola', p: 14, d: 'Tomate, mozzarella, salami piquant, piment', o: { base: 'tomate', seed: 13, tops: [['pep', 10], ['chili', 5]] } },
    { g: 0, n: 'Napolitaine', p: 13, d: 'Tomate, mozzarella, anchois, câpres, olives', o: { base: 'tomate', seed: 14, tops: [['anch', 6], ['olive', 6], ['caper', 8]] } },
    { g: 0, n: 'Orientale', p: 14, d: 'Tomate, mozzarella, merguez, poivrons, oignons', o: { base: 'tomate', seed: 15, tops: [['merg', 9], ['pepper', 4], ['onion', 5]] } },
    { g: 0, n: 'Végétarienne', p: 14, d: 'Tomate, mozzarella, courgettes, poivrons, aubergines, olives', o: { base: 'tomate', seed: 16, tops: [['zuc', 6], ['pepperR', 3], ['aub', 4], ['olive', 5]] } },
    { g: 0, n: 'Calzone', p: 14, d: 'Pizza pliée : tomate, mozzarella, jambon, œuf, champignons', o: { base: 'tomate', seed: 17, tops: [['ham', 6], ['mush', 6]] } },
    { g: 1, n: '4 Fromages', p: 15, d: 'Crème, mozzarella, gorgonzola, chèvre, parmesan', o: { base: 'creme', seed: 21, tops: [['gorg', 3], ['goat', 4], ['mozz', 3], ['parm', 4]] } },
    { g: 1, n: 'Chèvre-miel', p: 14, d: 'Crème, mozzarella, chèvre, miel, noix', o: { base: 'creme', seed: 22, tops: [['goat', 7], ['walnut', 7]] } },
    { g: 1, n: 'Savoyarde', p: 15, d: 'Crème, mozzarella, pommes de terre, lardons, reblochon, oignons', o: { base: 'creme', seed: 23, tops: [['pot', 8], ['bacon', 6], ['reblo', 3], ['onion', 4]] } },
    { g: 1, n: 'Saumon', p: 16, d: 'Crème, mozzarella, saumon fumé, citron, aneth', o: { base: 'creme', seed: 24, tops: [['salm', 6], ['lemon', 3], ['dill', 6]] } },
    { g: 2, n: 'La Pistache', p: 16, d: 'Crème de pistache, mortadelle, burrata, éclats de pistaches', o: { base: 'pistache', seed: 31, tops: [['burr', 1], ['morta', 6], ['pist', 14]] } },
    { g: 2, n: 'Burrata', p: 16, d: 'Tomate, jambon cru, burrata, roquette, copeaux de parmesan', o: { base: 'tomate', seed: 32, tops: [['burr', 1], ['pros', 5], ['arug', 7], ['parm', 4]] } },
    { g: 2, n: 'Dessert Nutella', p: 8, d: 'Pâte à pizza, Nutella, banane ou noisettes', o: { base: 'choco', seed: 33, tops: [['nut', 7], ['ban', 8]] } }
  ];
  const GROUPS = [['Base tomate', 'Sauce tomate maison'], ['Base crème', 'Crème fraîche'], ['Les gourmandes', 'Nos signatures']];
  const HERO = { base: 'tomate', seed: 5, tops: [['pep', 9], ['mush', 5], ['basil', 6], ['olive', 5]] };
  const STORY = { base: 'tomate', seed: 9, tops: [['pep', 8], ['basil', 7], ['mozz', 3], ['mush', 4]] };

  /* ---------- Construction du DOM ---------- */
  const split = (str, cls) => [...str].map(c => c === ' ' ? ' ' : `<span class="l"><span>${c}</span></span>`).join('');
  const has = s => !!$(s);
  const home = has('.hero');
  if (home) { document.body.classList.add('home'); if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) document.body.classList.remove('home'); }
  if (has('#heroPizza>div')) $('#heroPizza>div').innerHTML = pizzaSVG(HERO, 'h');
  if (has('#signPizza>div')) $('#signPizza>div').innerHTML = pizzaSVG(MENU[11].o, 's');

  // titres en mots masqués
  ['carteH', 'galH'].forEach(id => { const e = $('#' + id); if (!e) return; e.innerHTML = e.textContent.split(' ').map(w => `<span class="wi">${w}</span>`).join(' '); });

  // bandeau
  const words = ['Pizzas à emporter', 'Pâte maison', 'Préparée à la commande', 'Généreuse', 'Conviviale', 'La Jarrie'];
  const seq = words.map(w => `<span>${w}</span>`).join('');
  if (has('#mq')) $('#mq').innerHTML = seq + seq + seq + seq;

  // manifeste en mots
  const mf = $('#manif');
  if (mf) mf.innerHTML = mf.textContent.split(' ').map(w => { const k = w.toLowerCase().replace(/[^a-zàâçéèêëîïôûùüÿœ]/g, ''); return `<span class="w${/^(pâte|générosité|partager)$/.test(k) ? ' hot' : ''}">${w}</span>`; }).join(' ');

  // carte
  let idx = 0, html = '';
  GROUPS.forEach(([title, sub], g) => {
    const items = MENU.filter(m => m.g === g);
    html += `<div class="groupe"><div class="gh"><span class="script">${title}</span><small>${sub} · ${items.length}</small></div>`;
    items.forEach(m => { idx++; m.i = idx - 1; html += `<div class="row" data-i="${m.i}"><span class="idx">${String(idx).padStart(2, '0')}</span><span class="mini"></span><span class="nm">${m.n}</span><span class="ing">${m.d}</span><span class="pr">${m.p}<small>€</small></span></div>`; });
    html += '</div>';
  });
  if (has('#menuList')) $('#menuList').innerHTML = html;
  const mobile = matchMedia('(max-width:860px)').matches;
  if (mobile && has('#menuList')) $$('.row').forEach(r => { const m = MENU[+r.dataset.i]; $('.mini', r).innerHTML = pizzaSVG(m.o, 'm' + m.i); });

  // galerie : illustrations en affiche, remplacées par vos photos si elles existent
  const POSTERS = [['pizza-1.jpg', 'Margherita', 'translate(22 22) scale(.89)', MENU[0].o], ['pizza-2.jpg', 'Diavola', 'translate(30 30) scale(.85)', MENU[2].o], ['pizza-3.jpg', 'La Pistache', 'translate(30 30) scale(.85)', MENU[11].o], ['pizza-4.jpg', 'Végétarienne', 'translate(26 26) scale(.87)', MENU[5].o]];
  if (has('#gal')) $('#gal').innerHTML = POSTERS.map(([f, n, tf, o], i) => { const p = pizzaParts(o, 'g' + i); return `<figure class="ph"><div class="in"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${p.defs}<g transform="${tf}">${bodyOf(p)}</g></svg><img src="images/${f}" alt="${n}" loading="lazy" onerror="this.remove()"></div><figcaption>${n}</figcaption></figure>`; }).join('');

  // horaires & statut (heure de Paris)
  const H = { 1: null, 2: [[690, 840], [1080, 1320]], 3: [[690, 840], [1080, 1320]], 4: [[690, 840], [1080, 1320]], 5: [[690, 840], [1080, 1320]], 6: [[690, 870], [1080, 1350]], 0: [[1080, 1320]] };
  const J = [['Lundi', 1], ['Mardi', 2], ['Mercredi', 3], ['Jeudi', 4], ['Vendredi', 5], ['Samedi', 6], ['Dimanche', 0]];
  const fmt = m => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`;
  const pr = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const gp = t => pr.find(p => p.type === t).value;
  const today = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[gp('weekday')], now = (+gp('hour') % 24) * 60 + +gp('minute');
  if (has('#hor')) $('#hor').innerHTML = J.map(([n, d]) => { const s = H[d]; return `<li class="${d === today ? 'today ' : ''}${s ? '' : 'ferme'}"><span>${n}</span><span>${s ? s.map(x => fmt(x[0]) + ' – ' + fmt(x[1])).join('  ·  ') : 'Fermé'}</span></li>`; }).join('');
  const slots = H[today] || [], op = slots.find(s => now >= s[0] && now < s[1]), st = $('#statut');
  if (!st) { /* pas de pastille sur cette page */ }
  else if (op) st.lastElementChild.textContent = `Ouvert · jusqu'à ${fmt(op[1])}`;
  else { st.classList.add('closed'); const nx = slots.find(s => s[0] > now); st.lastElementChild.textContent = nx ? `Fermé · ouvre à ${fmt(nx[0])}` : 'Fermé pour le moment'; }

  // récit de la pâte : SVG composé (boule de pâte + disque garni)
  (function buildStory() {
    const p = pizzaParts(STORY, 'st'), R = rng(3);
    let flour = '', bubs = '';
    for (let i = 0; i < 26; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * 80; flour += `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${(1 + R() * 2.4).toFixed(1)}" fill="#fffaf0" opacity="${(.35 + R() * .45).toFixed(2)}"/>`; }
    for (let i = 0; i < 12; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * 70; bubs += `<circle class="bub" cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${(5 + R() * 11).toFixed(1)}" fill="#f9ecc8" stroke="#e0c58c" stroke-width="2" opacity="0"/>`; }
    if (!has('#storyVis')) return;
    $('#storyVis').insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 400 400" aria-hidden="true">${p.defs}
      <defs><radialGradient id="stg"><stop offset="0" stop-color="#ffb24d" stop-opacity=".9"/><stop offset="1" stop-color="#ff8a2b" stop-opacity="0"/></radialGradient>
      <radialGradient id="stb" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff3d2"/><stop offset=".6" stop-color="#f0dcae"/><stop offset="1" stop-color="#d8bd83"/></radialGradient></defs>
      <circle class="glow" cx="200" cy="200" r="236" fill="url(#stg)" opacity="0"/>
      <g transform="translate(200 200)"><g class="disc"><g transform="translate(-200 -200)">${bodyOf(p, 0)}</g></g></g>
      <g class="steam" opacity="0"><path d="M150 120Q130 80 150 40M200 110Q180 60 200 14M250 120Q230 80 250 40" stroke="#f5ebdd" stroke-width="7" stroke-linecap="round" fill="none" opacity=".35"/></g>
      <g transform="translate(200 200)"><g class="ball"><g class="squash"><ellipse cx="0" cy="16" rx="90" ry="14" fill="rgba(0,0,0,.22)"/><ellipse cx="0" cy="0" rx="92" ry="86" fill="url(#stb)"/>${flour}${bubs}<path d="M-70 -30Q-50 -60 -10 -64" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5"/></g></g></g></svg>`);
  })();

  /* ---------- Utilitaires ---------- */
  const fitAll = () => {};
  const nav = $('#nav'), burger = $('#burger');
  let menuOpen = false;
  function setMenu(v) {
    menuOpen = v; root.classList.toggle('menu-open', v); burger.setAttribute('aria-expanded', v);
    if (window.lenis) v ? lenis.stop() : lenis.start();
    document.body.style.overflow = (!window.lenis && v) ? 'hidden' : '';
  }
  burger.addEventListener('click', () => setMenu(!menuOpen));

  /* ===================== MODE SANS ANIMATION ===================== */
  if (!anim) {
    fitAll(); addEventListener('resize', fitAll);
    $$('[data-t]').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.fonts && document.fonts.ready.then(fitAll);
    return;
  }

  /* ===================== MODE ANIMÉ ===================== */
  gsap.registerPlugin(ScrollTrigger);
  const lenis = window.lenis = new Lenis({ lerp: .1, wheelMultiplier: .95 });
  lenis.stop();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // navigation : masquée en descendant, visible en remontant
  lenis.on('scroll', e => { nav.classList.toggle('show-logo', e.scroll > innerHeight * .85); nav.classList.toggle('solid', e.scroll > 40); nav.classList.toggle('hide', !menuOpen && e.direction === 1 && e.scroll > 500); });
  $$('[data-t]').forEach(a => a.addEventListener('click', ev => {
    const h = a.getAttribute('href'); if (!h || h[0] !== '#') return; ev.preventDefault(); setMenu(false);
    setTimeout(() => lenis.scrollTo(h === '#haut' ? 0 : h, { duration: 1.8, easing: t => 1 - Math.pow(1 - t, 4) }), menuOpen ? 0 : 0);
  }));

  // curseur + magnétisme + aperçu de pizza
  if (fine) {
    const c = $('#cur'), cx = gsap.quickTo(c, 'x', { duration: .25, ease: 'power3' }), cy = gsap.quickTo(c, 'y', { duration: .25, ease: 'power3' });
    addEventListener('pointermove', e => { c.classList.add('on'); cx(e.clientX); cy(e.clientY); }, { passive: true });
    document.addEventListener('pointerleave', () => c.classList.remove('on'));
    $$('a,button,.row').forEach(el => { el.addEventListener('mouseenter', () => c.classList.add('big')); el.addEventListener('mouseleave', () => c.classList.remove('big')); });
    $$('.mag').forEach(el => {
      const mx = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1,.5)' }), my = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1,.5)' });
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .28); my((e.clientY - r.top - r.height / 2) * .4); });
      el.addEventListener('pointerleave', () => { mx(0); my(0); });
    });
    const list = $('#menuList');
    if (list) {
    const pv = $('#pv'), pvIn = pv.firstElementChild;
    const px = gsap.quickTo(pv, 'x', { duration: .6, ease: 'power3' }), py = gsap.quickTo(pv, 'y', { duration: .6, ease: 'power3' }), pr = gsap.quickTo(pv, 'rotation', { duration: .9, ease: 'power3' });
    gsap.set(pv, { scale: .5, opacity: 0 });
    list.addEventListener('pointermove', e => { px(Math.min(e.clientX + innerWidth * .1, innerWidth - 200)); py(e.clientY); });
    $$('.row').forEach(r => r.addEventListener('mouseenter', () => {
      const m = MENU[+r.dataset.i]; pvIn.innerHTML = pizzaSVG(m.o, 'pv' + m.i);
      gsap.to(pv, { opacity: 1, scale: 1, duration: .6, ease: 'back.out(1.5)', overwrite: 'auto' }); pr(gsap.utils.random(-18, 18));
    }));
    list.addEventListener('pointerleave', () => gsap.to(pv, { opacity: 0, scale: .5, duration: .35, overwrite: 'auto' }));
    }
  }

  /* ----- Séquence d'introduction ----- */
  const heroTops = $$('#heroPizza .t');
  if (home) gsap.set(heroTops, { transformOrigin: '50% 50%' });
  function heroIn() {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('.lg-hero .w', { opacity: 0, clipPath: 'inset(100% 0 0 0)', yPercent: 16, scaleY: 1.14, transformOrigin: '50% 100%' }, { opacity: 1, clipPath: 'inset(0% 0 0 0)', yPercent: 0, scaleY: 1, duration: 1.5, ease: 'expo.out' }, 0)
      .fromTo('.lg-hero .a', { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'expo.inOut' }, .35)
      .fromTo('.lg-hero .u', { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'expo.inOut' }, .95)
      .fromTo('#heroPizza', { opacity: 0, scale: .5, rotate: -150, xPercent: 30 }, { opacity: 1, scale: 1, rotate: 0, xPercent: 0, duration: 2.1 }, .05)
      .fromTo(heroTops, { y: -180, scale: 1.8, opacity: 0, rotate: -80 }, { y: 0, scale: 1, opacity: 1, rotate: 0, duration: .95, ease: 'back.out(1.2)', stagger: { each: .04, from: 'random' } }, .75)
      .fromTo('.hero-top>*', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.2, stagger: .12 }, .9)
      .fromTo('.hero-bottom>*', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1, stagger: .1 }, 1.15)
      .fromTo('#stamp', { opacity: 0, scale: 2.4, rotate: -70 }, { opacity: 1, scale: 1, rotate: -10, duration: .9, ease: 'back.out(1.7)' }, 1.7);
    gsap.to('#heroPizza svg', { y: -12, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });
    return tl;
  }
  const cn = $('#cn'), o = { v: 0 };
  const ready = new Promise(r => { const f = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(r); document.readyState === 'complete' ? f() : addEventListener('load', f, { once: true }); });
  if (home) {
    ready.then(() => { fitAll(); ScrollTrigger.refresh(); intro(); });
    setTimeout(() => { if (!introStarted) { fitAll(); intro(); } }, 5000); // filet de sécurité
  } else {
    lenis.start(); ready.then(() => ScrollTrigger.refresh());
  }
  let introStarted = false;
  function intro() {
    if (introStarted) return; introStarted = true;
    const tl = gsap.timeline();
    tl.to(o, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => cn.textContent = Math.round(o.v) })
      .to('#pre .cnt,#pre .brand', { opacity: 0, y: -14, duration: .35, ease: 'power2.in' }, '+=.05')
      .to('#pre svg', { scale: 1.6, opacity: 0, duration: .8, ease: 'expo.in' }, '<')
      .to('#pre', { clipPath: 'inset(0 0 100% 0)', duration: 1.15, ease: 'expo.inOut' }, '-=.45')
      .add(heroIn, '-=.7')
      .add(() => { $('#pre').style.display = 'none'; lenis.start(); ScrollTrigger.refresh(); }, '-=.2');
  }

  /* ----- Hero : défilement ----- */
  if (home) {
  gsap.to('#heroPizza>div', { rotate: 90, yPercent: 10, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('#lgHero', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-top', { yPercent: -40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '10% top', end: '60% top', scrub: true } });
  gsap.to('#stamp', { rotate: 80, yPercent: -40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // bandeau : vitesse liée au défilement
  if (has('#mq')) {
  const mqT = gsap.to('#mq', { xPercent: -25, duration: 22, ease: 'none', repeat: -1 });
  lenis.on('scroll', e => mqT.timeScale(1 + Math.min(Math.abs(e.velocity), 60) / 6));
  gsap.ticker.add(() => mqT.timeScale(gsap.utils.interpolate(mqT.timeScale(), 1, .06)));
  }

  /* ----- Révélations génériques ----- */
  gsap.set('.rv', { y: 34 }); gsap.set('.row', { y: 24 });
  ScrollTrigger.batch('.rv', { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .1 }) });
  ScrollTrigger.batch('.row', { start: 'top 94%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .06 }) });
  [['#carteH .wi', '#carteH'], ['#galH .wi', '#galH'], ['#signH span i', '#signH'], ['#kraftH span i', '#kraftH'], ['#infosH span i', '#infosH']].filter(([t, tr]) => has(tr)).forEach(([t, tr]) =>
    gsap.fromTo(t, { yPercent: 112, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, ease: 'expo.out', stagger: .09, scrollTrigger: { trigger: tr, start: 'top 88%', once: true } }));

  gsap.fromTo('.f-logo img', { opacity: 0, clipPath: 'inset(100% 0 0 0)', yPercent: 14 }, { opacity: 1, clipPath: 'inset(0% 0 0 0)', yPercent: 0, duration: 1.7, ease: 'expo.out', scrollTrigger: { trigger: '.f-logo', start: 'top 92%', once: true } });

  /* ----- Manifeste : texte qui se révèle mot à mot ----- */
  if (mf) {
  gsap.fromTo($$('#manif .w'), { opacity: .13 }, { opacity: 1, ease: 'none', stagger: .12, scrollTrigger: { trigger: '#manif', start: 'top 80%', end: 'bottom 55%', scrub: true } });
  gsap.to('.brush-s path', { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: '.manif .sig', start: 'top 90%', once: true } });
  }

  /* ----- Récit de la pâte (section épinglée) ----- */
  if (has('.story')) (function story() {
    const sv = $('#storyVis svg'), O = { transformOrigin: '50% 50%' };
    const ball = $('.ball', sv), squash = $('.squash', sv), disc = $('.disc', sv), glow = $('.glow', sv), steam = $('.steam', sv), bubs = $$('.bub', sv),
      sauce = $('.p-sauce', disc), cheese = $$('.p-cheese .c', disc), tops = $$('.t', disc), char = $('.p-char', disc), timer = $('#timer');
    const steps = $$('.st'), T = { h: 0 };
    gsap.set(disc, { ...O, opacity: 0, scale: .3 });
    gsap.set(sauce, { ...O, opacity: 0, scale: .15 });
    gsap.set(cheese, { opacity: 0, ...O });
    gsap.set(tops, { opacity: 0, ...O }); gsap.set(char, { opacity: 0 });
    gsap.set(ball, { ...O, scale: .5, rotate: -20 }); gsap.set(squash, O);
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    // 01 pétrir
    tl.to(ball, { scale: 1, rotate: 24, duration: 1, ease: 'power1.out' }, 0)
      .to(squash, { scaleX: 1.16, scaleY: .84, duration: .22, ease: 'sine.inOut' }, .18)
      .to(squash, { scaleX: .9, scaleY: 1.1, duration: .22, ease: 'sine.inOut' }, .42)
      .to(squash, { scaleX: 1, scaleY: 1, duration: .25, ease: 'sine.inOut' }, .68)
      // 02 patienter
      .to(ball, { scale: 1.45, rotate: 40, duration: 1, ease: 'sine.inOut' }, 1)
      .to(bubs, { opacity: 1, duration: .5, stagger: .04 }, 1.15)
      .to(timer, { opacity: 1, duration: .15 }, 1)
      .to(T, { h: 48, duration: 1, onUpdate: () => timer.textContent = Math.round(T.h) + ' h de repos' }, 1)
      .to(timer, { opacity: 0, duration: .15 }, 1.9)
      // 03 garnir
      .to(ball, { opacity: 0, scale: 1.7, duration: .35, ease: 'power2.in' }, 2)
      .to(disc, { opacity: 1, scale: 1, duration: .55, ease: 'power3.out' }, 2.05)
      .to(sauce, { opacity: 1, scale: 1, duration: .4, ease: 'power2.out' }, 2.4)
      .fromTo(cheese, { scale: 0 }, { scale: 1, opacity: 1, duration: .2, ease: 'back.out(1.4)', stagger: .015 }, 2.55)
      .fromTo(tops, { y: -150, scale: 1.6, rotate: -60 }, { y: 0, scale: 1, rotate: 0, opacity: 1, duration: .22, ease: 'power2.out', stagger: { each: .02, from: 'random' } }, 2.65)
      // 04 cuire
      .to(glow, { opacity: .95, duration: .5 }, 3)
      .to(char, { opacity: 1, duration: .6 }, 3.05)
      .to(steam, { opacity: 1, y: -18, duration: .6 }, 3.35)
      .to(disc, { rotate: 28, duration: 1, ease: 'sine.inOut' }, 3)
      .to({}, { duration: .02 }, 4)
      .to('.prog i', { scaleX: 1, duration: 4 }, 0);
    steps.forEach((s, i) => { gsap.set(s, { opacity: i ? 0 : 1, y: i ? 44 : 0 }); if (i) tl.to(s, { opacity: 1, y: 0, duration: .2, ease: 'power2.out' }, i + .03); if (i < 3) tl.to(s, { opacity: 0, y: -44, duration: .2, ease: 'power2.in' }, i + .8); });
    ScrollTrigger.create({ trigger: '.story', start: 'top top', end: () => '+=' + Math.round(innerHeight * (innerWidth > 860 ? 3.6 : 3)), pin: true, scrub: .7, anticipatePin: 1, animation: tl, invalidateOnRefresh: true });
  })();

  /* ----- Signature ----- */
  if (has('.sign')) {
  gsap.to('#signPizza>div', { rotate: 140, ease: 'none', scrollTrigger: { trigger: '.sign', start: 'top bottom', end: 'bottom top', scrub: true } });
  (function nuts() {
    const sec = $('.sign'), R = rng(21), N = '<svg class="nut" viewBox="0 0 48 36" aria-hidden="true"><ellipse cx="24" cy="18" rx="22" ry="15" fill="#9bc06a"/><ellipse cx="24" cy="18" rx="22" ry="15" fill="none" stroke="#6f9a3f" stroke-width="3"/><path d="M6 18Q24 8 42 18" fill="none" stroke="#6f9a3f" stroke-width="2.4"/><ellipse cx="24" cy="18" rx="9" ry="5" fill="#6f9a3f" opacity=".5"/></svg>';
    for (let i = 0; i < 9; i++) {
      sec.insertAdjacentHTML('beforeend', N); const n = sec.lastElementChild;
      n.style.left = (4 + R() * 90) + '%'; n.style.top = (6 + R() * 84) + '%'; n.style.transform = `rotate(${R() * 360}deg)`;
      gsap.to(n, { y: () => -(60 + R() * 160), rotate: '+=90', ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  })();

  }
  /* ----- À emporter ----- */
  if (has('.kraft')) {
  gsap.fromTo('#box', { rotate: -14, y: 90 }, { rotate: -3, y: -30, ease: 'none', scrollTrigger: { trigger: '.kraft', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('#hand', { xPercent: 3 }, { xPercent: -3, ease: 'none', scrollTrigger: { trigger: '.kraft', start: 'top bottom', end: 'bottom top', scrub: true } });
  if (fine) {
    const bx = gsap.quickTo('#box', 'rotationY', { duration: .8, ease: 'power3' }), by = gsap.quickTo('#box', 'rotationX', { duration: .8, ease: 'power3' });
    $('.kraft').addEventListener('pointermove', e => { bx((e.clientX / innerWidth - .5) * 18); by(-(e.clientY / innerHeight - .5) * 14); });
  }
  }

  /* ----- Galerie ----- */
  $$('.ph').forEach(ph => {
    gsap.to(ph, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: ph, start: 'top 90%', once: true } });
    gsap.fromTo($('.in', ph), { yPercent: -9 }, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: ph, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ----- Thème de la navigation selon la section ----- */
  $$('[data-nav]').forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 50px', end: 'bottom 50px', onToggle: self => { if (self.isActive) nav.dataset.theme = s.dataset.nav; } }));

  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { fitAll(); ScrollTrigger.refresh(); }, 200); });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
