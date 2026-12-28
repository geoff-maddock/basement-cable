/* scenes, walking, talking, items, the rewind, deaths */
const SCENES = {}, ITEMS = {}, DEATHS = {};
const ERAS = {
  cave: { name: 'A cave', when: '40,000 BC', year: -40000, door: 'cave' }, kai: { name: 'Kaifeng, China', when: '1094', year: 1094, door: 'kaifeng' }, monk: { name: 'A monastery in England', when: '1320', year: 1320, door: 'scriptorium' },
  lon: { name: 'London', when: 'September 1752', year: 1752, door: 'london' }, west: { name: 'Two Noons, Indiana', when: 'November 18, 1883', year: 1883, door: 'station' }, off: { name: 'Quibble Software', when: '1987', year: 1987, door: 'office' },
};
const TINS = Object.keys(ERAS);
const hero = { x: 300, y: 630, tx: null, ty: null, dir: 1, walk: null, pose: 'idle', go: null, hide: false };
let cur = null, busy = 0, talking = null, held = null, hover = null, showSpots = false, fade = 0, warp = 0, warpShot = null, verb = 'use';
const era = () => cur?.era || null;
const flag = f => !!S.f[f], has = i => S.items.includes(i), set = (f, v = true) => { S.f[f] = v; save() };
const rf = (k, e = era()) => S.r[e]?.[k], rset = (k, v = true, e = era()) => { (S.r[e] ||= {})[k] = v; save() };
const give = (i, quiet) => { if (!has(i)) { S.items.push(i); sfx('take'); if (!quiet) toast('You got: ' + ITEMS[i].name) } tray(); save() };
const take = i => { S.items = S.items.filter(q => q !== i); if (held === i) held = null; tray(); save() };
const tins = () => TINS.filter(e => S.tins[e]).length, solved = e => !!S.tins[e];
const minutes = () => flag('won') ? 60 : tins() * 10;

/* ---- talk ---- */
const ANCH = {};
const talkBox = $('talk'), tp = talkBox.querySelector('p'), tb = talkBox.querySelector('b');
function say(who, text) {
  return new Promise(res => {
    const nar = who === 'nar' || who === 'game' || !who, p = who === 'game' ? { name: "King Wendell's Quest", col: '#ffff55', v: 80 } : nar ? { name: 'Narrator', col: '#f0b63c', v: 50 } : WHO[who]; tb.textContent = p.name; talkBox.style.setProperty('--who', p.col); talkBox.className = nar ? 'nar' : '';
    tp.replaceChildren(); const spans = text.split(' ').map(w => { const i = document.createElement('i'); i.textContent = w + ' '; tp.append(i); return i }); talkBox.hidden = false; $('label').style.opacity = 0; hud(false);
    talking = { who: nar ? 'nar' : who, spans, n: 0, t: 0, p, res, text }; placeTalk();
  });
}
function placeTalk() {
  const { who } = talking, k = view.clientWidth / W, bw = talkBox.offsetWidth / k, bh = talkBox.offsetHeight / k; let x = W / 2, y = bh + 66, tail = 0;
  if (who !== 'nar') { const a = seen(who === 'della' && !ANCH.della ? [hero.x, hero.y - 316 * heroK()] : ANCH[who] || [W / 2, 260]); x = clamp(a[0], bw / 2 + 14, W - bw / 2 - 14); y = Math.max(a[1] - 18, bh + 60); tail = clamp(a[0] - x, -bw / 2 + 30, bw / 2 - 30) }
  talkBox.style.left = x * k + 'px'; talkBox.style.top = y * k + 'px'; talkBox.style.setProperty('--tail', tail * k + 'px');
}
function advance() { if (!talking) return; const q = talking; if (q.n < q.spans.length) { q.spans.forEach(s => s.className = 'v'); q.n = q.spans.length; return } talkBox.hidden = true; talking = null; if (mode === sceneMode && !busy) hud(true); q.res() }
function talkTick(dt) { if (!talking) return; const q = talking; q.t += dt; while (q.n < q.spans.length && q.t > .05) { q.t -= .05; q.spans[q.n].className = 'v'; q.n++; if (q.n % 2) sfx('blip', q.p.v + (q.n * 7 % 5) - 2) } placeTalk() }
const speaking = w => talking && talking.who === w && talking.n < talking.spans.length;
async function lines(...a) { for (let i = 0; i < a.length; i += 2) await say(a[i], a[i + 1]) }
const nar = async (...t) => { for (const s of t) await say('nar', s) };
function choose(opts) { return new Promise(res => { const b = $('choices'); b.replaceChildren(...opts.map((o, i) => { const q = document.createElement('button'); q.textContent = o; q.onclick = () => { audioOn(); b.hidden = true; res(i) }; return q })); hud(false); b.hidden = false; b.firstChild.focus({ preventScroll: true }) }) }
/* an open conversation: [[text, handler, condition]], loops until a handler returns true. Topics already asked move to the bottom */
async function topics(id, list) { const asked = (topics.seen ||= {})[id] ||= {}; for (; ;) { const v = list.filter(t => !t[2] || t[2]()); const bye = v.pop(); v.sort((a, b) => (asked[a[0]] || 0) - (asked[b[0]] || 0)); v.splice(6); v.push(bye); const i = await choose(v.map(t => t[0])); asked[v[i][0]] = 1; if (await v[i][1]() === true) return } }
const handy = s => matchMedia('(pointer:coarse)').matches ? s.replace(/\bClick/g, 'Tap').replace(/\bclick/g, 'tap') : s;
let toastT = 0; function toast(s) { $('toast').textContent = handy(s); $('toast').classList.add('on'); toastT = now + 2.8 }
/* a line that changes each time you ask, and stays on the last one */
const told = {}; const nth = a => { if (!Array.isArray(a)) return typeof a === 'function' ? nth(a()) : a; const k = a[0], i = told[k] || 0; told[k] = i + 1; return a[Math.min(i, a.length - 1)] };

/* ---- the frame around the picture ---- */
function hud(on) { const w = on && mode === sceneMode; $('tray').hidden = !w; $('verbs').hidden = !w; $('rew').hidden = !w || !era() || !flag('watch') || !!cur.noRewind || solved(era()); }
function bar() { $('bar').hidden = mode !== sceneMode; if (!cur) return; const e = ERAS[cur.era]; $('where').textContent = (typeof cur.title === 'function' ? cur.title() : cur.title) || (e ? `${e.name}, ${e.when}` : 'Little Haste, 2:00 AM'); const m = minutes(); $('mins').hidden = !flag('watch'); $('mins').innerHTML = `${m} of 60 minutes<i style="--p:${m / .6}%"></i>` }
function setVerb(v) { verb = v; held = null; tray(); document.querySelectorAll('#verbs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); hover = null }
function tray() {
  $('tray').replaceChildren(...S.items.map(id => { const b = document.createElement('button'), q = mk(132, 116), c = q.getContext('2d'); c.translate(66, 58); ITEMS[id].draw(c); b.append(q); b.title = ITEMS[id].name; b.setAttribute('aria-label', ITEMS[id].name); b.dataset.i = id; b.className = held === id ? 'on' : ''; b.onclick = () => itemClick(id); b.oncontextmenu = e => { e.preventDefault(); if (!busy) run(() => nar(nth(ITEMS[id].look))) }; b.onpointerenter = () => label(ITEMS[id].name, 640, 628); b.onpointerleave = () => $('label').style.opacity = 0; return b }));
}
const TOGETHER = ["You hold them together. They have nothing to say to each other.", "Those two things don't work together. Della makes a small crunching noise with her mouth anyway.", "It was worth a try. It wasn't, really, but you had to know."];
function itemClick(id) {
  if (busy) return; audioOn(); document.activeElement?.blur(); const it = ITEMS[id];
  if (verb === 'look') return run(() => nar(nth(it.look)));
  if (verb === 'taste') return run(async () => typeof it.taste === 'function' ? it.taste() : nar(nth(it.taste || ["It tastes like the inside of Della's coat.", "It tastes the way it looks. That isn't a compliment."])));
  if (held && held !== id) { const a = held; held = null; tray(); const f = ITEMS[a].with?.[id] || it.with?.[a]; return run(async () => f ? f() : nar(pick(TOGETHER))) }
  if (held === id) { held = null; tray(); return run(() => nar(nth(it.look))) }
  held = id; tray(); label('Use ' + it.name + ' on...  (click it again to look at it)', 640, 628);
}
function label(t, x, y) { const l = $('label'), k = view.clientWidth / W; l.textContent = handy(t); l.style.opacity = 1; const w = l.offsetWidth; l.style.transform = `translate(${clamp(x * k - w / 2, 6, W * k - w - 6)}px,${clamp(y * k - l.offsetHeight, 50 * k, H * k)}px)` }
async function run(fn) { busy++; hud(false); $('label').style.opacity = 0; try { await fn() } finally { busy--; hero.pose = 'idle'; if (mode === sceneMode && !busy) hud(true); save() } }

/* ---- walking ---- */
const heroK = () => (cur?.k || .92) * lerp(.9, 1.04, clamp((hero.y - 580) / 70, 0, 1));
function walkTo(x, y) { return new Promise(r => { hero.tx = clamp(x, 50, W - 50); hero.ty = clamp(y, cur.fl?.[0] || 592, cur.fl?.[1] || 636); hero.go?.(); hero.go = r }) }
function walkTick(dt) {
  if (hero.tx == null) { hero.walk = null; return } const dx = hero.tx - hero.x, dy = hero.ty - hero.y, d = Math.hypot(dx, dy * 1.6), v = 390 * dt;
  if (d <= v) { hero.x = hero.tx; hero.y = hero.ty; hero.tx = null; hero.walk = null; S.x = hero.x; const f = hero.go; hero.go = null; f?.(); return }
  const p0 = hero.walk || 0; hero.walk = p0 + dt * 10.5; if ((p0 / Math.PI | 0) !== (hero.walk / Math.PI | 0)) sfx('step'); hero.x += dx / d * v; hero.y += dy / d * v; if (Math.abs(dx) > 3) hero.dir = Math.sign(dx);
}

/* ---- scene mode ---- */
const spots = () => cur.hs.filter(h => !h.if || h.if());
const hit = (x, y) => {
  const l = spots();
  if (mouse.touch) { const m = 22 * W / view.clientWidth, near = l.filter(h => Math.min(h.r[2], h.r[3]) < m * 2).map(h => [h, Math.max(Math.abs(x - h.r[0] - h.r[2] / 2) / Math.max(m, h.r[2] / 2), Math.abs(y - h.r[1] - h.r[3] / 2) / Math.max(m, h.r[3] / 2))]).filter(q => q[1] <= 1).sort((a, b) => a[1] - b[1]); if (near.length) return near[0][0] }
  for (let i = l.length - 1; i >= 0; i--) { const h = l[i]; if (x >= h.r[0] && x <= h.r[0] + h.r[2] && y >= h.r[1] && y <= h.r[1] + h.r[3]) return h }
};
const nameOf = h => typeof h.name === 'function' ? h.name() : h.name;
const LICK = {
  any: ["Della licks it. It tastes like she should be working.", "It tastes the way it looks.", "She has licked a lot of things tonight. This was one of them.", "Dusty. A hint of oak, but it isn't oak.", "Her mother warned her about this. Not this exactly. But this."],
  person: ["Della leans in. The two of them make eye contact. She thinks better of it.", "No. There are rules, and that's most of them.", "She doesn't lick people. She has that much going for her."],
};
const NOPE = ["That doesn't do anything, but it's nice to see Della trying.", "No. It's a no from me, and I'm only narrating.", "Those don't go together. Few things do.", "She tries it. Nothing happens, and everyone nearby saw.", "That's creative. It isn't correct, but it's creative."];
const NOPEP = ["They don't want that. They're being polite about it.", "A pause. That wasn't a good gift.", "They look at it, then at Della, then at the door."];
async function act(h, v, it) {
  if (it) { const u = h.use?.[it] || h.useAny; if (u) { await approach(h); return u(it) } return nar(pick(h.who ? NOPEP : NOPE)) }
  if (v === 'look') return nar(nth(h.look || "It's exactly what you think it is."));
  if (v === 'taste') { if (typeof h.taste === 'function') { await approach(h); return h.taste() } if (h.taste) { await approach(h); return nar(nth(h.taste)) } return nar(pick(h.who ? LICK.person : LICK.any)) }
  if (!h.do) return nar(nth(h.look)); await approach(h); return h.do();
}
async function approach(h) { if (h.far) return; const [tx, ty] = h.to || [h.r[0] + h.r[2] / 2, 630]; await walkTo(tx, ty); hero.dir = h.face || Math.sign(h.r[0] + h.r[2] / 2 - hero.x) || 1 }
const sceneMode = {
  update(dt) {
    walkTick(dt); cur.tick?.(dt); if (!busy && S.f.nb && !cardOpen()) { delete S.f.nb; notebook() }
    if (!busy && mouse.seen) { const h = hit(mouse.x, mouse.y); if (h !== hover) { hover = h; if (h) label(held ? `Use ${ITEMS[held].name} on ${nameOf(h)}` : (verb === 'use' ? '' : verb === 'look' ? 'Look at: ' : 'Taste: ') + nameOf(h), h.r[0] + h.r[2] / 2, Math.max(h.r[1] - 6, 84)); else $('label').style.opacity = 0; view.style.cursor = h ? 'pointer' : 'default' } } else if (busy && hover) { hover = null; $('label').style.opacity = 0 }
  },
  draw(c) {
    drawScene(c, cur);
    if (showSpots && !busy) spots().forEach(h => { const x = clamp(h.r[0] + h.r[2] / 2, 40, W - 40), y = clamp(h.r[1] + h.r[3] / 2, 76, H - 90), p = 1 + Math.sin(now * 5 + x) * .12; O(c, x, y, 13 * p, INK); O(c, x, y, 10 * p, '#fff'); O(c, x, y, 6 * p, '#c8452f') });
  },
  down(x, y) { if (busy) return; const h = hit(x, y); if (!h) { if (held) { held = null; tray(); $('label').style.opacity = 0 } else if (y > 380) walkTo(x, y); return } const it = held; run(async () => { if (it) { held = null; tray() } await act(h, verb, it) }) },
  alt(x, y) { if (busy) return; const h = hit(x, y); if (h) run(() => act(h, 'look')) },
  key(k) { if (k === 'spots') { showSpots = !showSpots; $('bSpots').setAttribute('aria-pressed', showSpots) } if (busy) return; if (k === 'notes') notebook(); if (k === 'rewind' && !$('rew').hidden) doRewind(); if (k[0] === 'v' && k.length === 2) setVerb(['use', 'look', 'taste'][k[1] - 1]); if (k === 'esc') held ? (held = null, tray()) : menu() },
};

/* ---- every era is drawn its own way. People are painted on their own sheet, and the sheet is treated to match the place ---- */
let sheet = mk(1, 1), sheet2 = mk(1, 1), sheet3 = mk(1, 1);
/* the part of the screen that has people in it. The figure sheets only ever work inside it, which keeps slow machines smooth */
let BOX = null;
function crowd(s) { let x0 = W, x1 = 0, y0 = H, y1 = 0; const add = (x, y, w, h) => { x0 = Math.min(x0, x - w); x1 = Math.max(x1, x + w); y0 = Math.min(y0, y - h); y1 = Math.max(y1, y + 60) }; if (!hero.hide && !s.noHero) add(hero.x, hero.y, 170, 380); for (const p of s.people?.() || []) p.wide ? add(640, H, W, H) : p.draw ? add(p.x, p.y, 380, 470) : add(p.x, p.y, 170 * (p.k || 1), 390 * (p.k || 1)); if (x1 <= x0) return [0, 0, 1, 1]; const a = seen([x0, y0]), b = seen([x1, y1]), l = Math.max(0, Math.floor(a[0] * RES)), t = Math.max(0, Math.floor(a[1] * RES)); return [l, t, Math.max(1, Math.min(view.width, Math.ceil(b[0] * RES)) - l), Math.max(1, Math.min(view.height, Math.ceil(b[1] * RES)) - t)] }
const sized = (q, w = view.width, h = view.height) => { const c = q.getContext('2d'); c.restore(); if (q.width !== w || q.height !== h) { q.width = w; q.height = h } c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.save(); if (BOX) { c.beginPath(); c.rect(...BOX); c.clip() } c.clearRect(0, 0, w, h); return c };
/* paint over the figures only: fn draws on top, then everything outside them is cut away again */
function treat(src, fn) { const c = sized(sheet2); c.drawImage(src, 0, 0); fn(c); c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; c.drawImage(src, 0, 0); c.globalCompositeOperation = 'source-over'; return sheet2 }
const blend = (c, m, col, a = 1) => { c.globalCompositeOperation = m; c.globalAlpha = a; c.fillStyle = col; c.fillRect(0, 0, view.width, view.height); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over' };
function edge(c, src, col, w) { const q = sized(sheet3); q.drawImage(src, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = col; q.fillRect(0, 0, view.width, view.height); q.globalCompositeOperation = 'source-over'; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.drawImage(sheet3, Math.cos(a) * w, Math.sin(a) * w, W, H) } }
const tile = (w, h, fn) => { let q; return () => { if (!q) { q = mk(w, h); fn(q.getContext('2d')) } return q } };
const HATCH = tile(8, 8, c => { c.strokeStyle = '#1a1714'; c.lineWidth = 1.1; for (let i = -8; i < 16; i += 4) { c.beginPath(); c.moveTo(i, 8); c.lineTo(i + 8, 0); c.stroke() } });
const HALF = tile(7, 7, c => { c.fillStyle = '#5a2413'; c.beginPath(); c.arc(3.5, 3.5, 1.5, 0, TAU); c.fill() });
const SPECK = tile(180, 180, c => { const r = seeded(31); for (let i = 0; i < 900; i++) { c.fillStyle = r() < .5 ? 'rgba(255,214,160,.5)' : 'rgba(40,16,8,.4)'; c.fillRect(r() * 180, r() * 180, 1 + r() * 2.5, 1 + r() * 2.5) } });
const pat = (c, t, m, a) => { c.globalCompositeOperation = m; c.globalAlpha = a; c.fillStyle = c.createPattern(t(), 'repeat'); c.fillRect(0, 0, view.width, view.height); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over' };
const LOOKS = {
  plain(c, s) { c.drawImage(s, 0, 0, W, H) },
  night(c, s) { c.drawImage(treat(s, q => blend(q, 'multiply', '#aab2e6', 1)), 0, 0, W, H) },
  warm(c, s) { c.drawImage(treat(s, q => blend(q, 'multiply', '#f3dcc0', 1)), 0, 0, W, H) },
  cave(c, s) { edge(c, s, 'rgba(30,12,6,.35)', 2.4); c.drawImage(treat(s, q => { blend(q, 'color', '#a8501f', .8); blend(q, 'source-over', '#7a3216', .38); pat(q, SPECK, 'source-over', .26) }), 0, 0, W, H) },
  ink(c, s) { edge(c, s, 'rgba(34,30,32,.75)', 1.5); c.drawImage(treat(s, q => { blend(q, 'saturation', '#807a70', .5); blend(q, 'screen', '#6a5f4c', .32) }), 0, 0, W, H) },
  manu(c, s) { edge(c, s, '#2a1710', 2.6); c.drawImage(treat(s, q => { blend(q, 'saturation', '#c03020', .3); blend(q, 'multiply', '#fff0cf', 1) }), 0, 0, W, H) },
  engr(c, s) { edge(c, s, '#171412', 2.2); c.drawImage(treat(s, q => { blend(q, 'saturation', '#808080', .72); blend(q, 'screen', '#5a564e', 1); blend(q, 'multiply', '#fbf4e2', 1); pat(q, HATCH, 'multiply', .2) }), 0, 0, W, H) },
  dime(c, s) { edge(c, s, '#3a140c', 2.6); c.drawImage(treat(s, q => { blend(q, 'color', '#d88a3c', .26); blend(q, 'multiply', '#ffe9b8', 1); pat(q, HALF, 'multiply', .34) }), 0, 0, W, H) },
};
/* 1987: the whole picture is redrawn small in sixteen colors */
const EGA = [[0, 0, 0], [0, 0, 170], [0, 170, 0], [0, 170, 170], [170, 0, 0], [170, 0, 170], [170, 85, 0], [170, 170, 170], [85, 85, 85], [85, 85, 255], [85, 255, 85], [85, 255, 255], [255, 85, 85], [255, 85, 255], [255, 255, 85], [255, 255, 255]];
let egaMap = null, egaQ = mk(320, 180);
function ega(c, paint) {
  if (!egaMap) { egaMap = new Uint8Array(4096); for (let i = 0; i < 4096; i++) { const r = (i >> 8) * 17, g = (i >> 4 & 15) * 17, b = (i & 15) * 17; let best = 0, bd = 1e9; EGA.forEach((e, j) => { const d = (r - e[0]) ** 2 * .3 + (g - e[1]) ** 2 * .59 + (b - e[2]) ** 2 * .2; if (d < bd) { bd = d; best = j } }); egaMap[i] = best } }
  const q = egaQ.getContext('2d', { willReadFrequently: true }); q.setTransform(.25, 0, 0, .25, 0, 0); q.imageSmoothingEnabled = true; paint(q); q.setTransform(1, 0, 0, 1, 0, 0); const d = q.getImageData(0, 0, 320, 180), a = d.data;
  for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i += 4) { const n = ((x + y) & 1) * 26 - 13, e = EGA[egaMap[(clamp(a[i] + n, 0, 255) >> 4) << 8 | (clamp(a[i + 1] + n, 0, 255) >> 4) << 4 | clamp(a[i + 2] + n, 0, 255) >> 4]]; a[i] = e[0]; a[i + 1] = e[1]; a[i + 2] = e[2]; a[i + 3] = 255 }
  q.putImageData(d, 0, 0); c.save(); c.imageSmoothingEnabled = false; c.drawImage(egaQ, 0, 0, W, H); c.restore();
}
function drawPeople(c, s) {
  const ppl = [...(s.people?.() || [])]; for (const k in ANCH) delete ANCH[k];
  if (!hero.hide && !s.noHero) ppl.push({ who: 'della', x: hero.x, y: hero.y, k: heroK(), dir: hero.dir, walk: hero.walk, pose: hero.pose, over: hero.hold && (c => at(c, 40, -152, c => hero.hold(c), .85)), ...(s.hero?.() || {}) }); ppl.sort((a, b) => a.y - b.y);
  for (const p of ppl) {
    if (p.still) { const n = now; now = p.still; person(c, p.who, p.x, p.y, { dir: 1, ...p }); now = n; ANCH[p.who] = [p.x, p.y - 260]; continue }
    if (p.draw) { p.draw(c, speaking(p.who)); if (p.who) ANCH[p.who] = [p.x, p.top ?? p.y - 200]; p.clip?.(c); continue }
    const o = WHO[p.who]; if (!p.dir) p.dir = hero.x < p.x ? -1 : 1; person(c, p.who, p.x, p.y, { ...p, talk: speaking(p.who), line: talking?.text }); ANCH[p.who] = [p.x, p.y - (o.leg + o.tl + o.neck + o.hy * 2 + (o.tall || 14)) * (p.k || 1)]; p.clip?.(c);
  }
}
function drawScene(c, s) {
  if (s.look === 'ega') return ega(c, q => { s.bg(q); s.live?.(q); drawPeople(q, s); s.fg?.(q) });
  c.save(); aim(c); plate(c, s.plate ? s.id + s.plate() : s.id, q => { s.bg(q); MORE[s.id]?.(q) }, (q, p) => glaze(q, p, s)); s.live?.(c); LIFE[s.id]?.(c);
  const f = LOOKS[s.look]; if (f) { BOX = crowd(s); const q = sized(sheet); q.setTransform(RES, 0, 0, RES, 0, 0); aim(q); drawPeople(q, s); relight(sheet, s); mirror(c, sheet, s); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.rect(...BOX); c.clip(); c.setTransform(RES, 0, 0, RES, 0, 0); f(c, sheet); c.restore(); BOX = null } else drawPeople(c, s);
  s.fg?.(c); s.grade?.(c); c.restore(); front(c, s);
}
async function goto(id, x, y, dir = 1) { await fadeTo(1); enter(id, x, y, dir); await fadeTo(0); const o = OPENS[id]; if (o && !flag(o[1])) await chapter(o[0]); const f = cur.arrive; if (f) await f() }
/* the first visit to a place gets a title card */
const OPENS = { vault: ['vault', 'watch'], cave: ['cave', 'caveSeen'], kaifeng: ['kai', 'kaiSeen'], scriptorium: ['monk', 'monkSeen'], london: ['lon', 'lonSeen'], station: ['west', 'westSeen'], office: ['off', 'offSeen'] };
function enter(id, x, y, dir = 1) {
  cur = SCENES[id]; cur.id = id; S.scene = id; CAM.z = 1; CAM.x = 640; CAM.y = 360; hero.tx = null; hero.go = null; hero.hide = false; hero.hold = null; [hero.x, hero.y] = x != null ? [x, y] : cur.start || [200, 630]; hero.dir = dir; hero.pose = 'idle'; hover = null; $('label').style.opacity = 0; mode = sceneMode; bar(); tray(); hud(!busy); music(typeof cur.music === 'function' ? cur.music() : cur.music); save();
}
let fades = null; const fadeTo = v => new Promise(r => { fades = { v, r } });

/* ---- the watch ---- */
async function wobble(swap) { sfx('rew'); hud(false); warp = .001; await wait(.8); swap(); await wait(.7); warp = 0 }
function drawWarp(c) {
  const a = Math.sin(clamp(warp / 1.5, 0, 1) * Math.PI); const q = sized(warpShot ||= mk(1, 1)); q.drawImage(view, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const n = 90, h = view.height / n; for (let i = 0; i < n; i++) c.drawImage(warpShot, 0, i * h, view.width, h + 1, Math.sin(i * .16 - now * 9) * 46 * RES * a * (REDUCED ? .15 : 1), i * h, view.width, h + 1); c.restore(); c.fillStyle = `rgba(190,226,255,${a * .5})`; c.fillRect(0, 0, W, H);
  at(c, W / 2, H / 2, c => { c.globalAlpha = a; O(c, 0, 0, 130, '#f0b63c'); O(c, 0, 0, 114, '#fffdf5'); for (let i = 0; i < 12; i++) { c.save(); c.rotate(i / 12 * TAU); R(c, -3, -104, 6, 18, INK); c.restore() } c.save(); c.rotate(-warp * 24); R(c, -4, -88, 8, 92, INK, 4); c.restore(); c.save(); c.rotate(-warp * 5); R(c, -5, -58, 10, 62, '#c8452f', 4); c.restore(); O(c, 0, 0, 10, INK) });
}
const REW = ["Ten minutes earlier.", "Ten minutes earlier. Everyone has forgotten what you did. I haven't.", "Back we go.", "Ten minutes earlier, and Della is the only one who's tired."];
const doRewind = () => run(async () => { const e = era(); await wobble(() => { S.r[e] = {}; enter(cur.rew || cur.id, ...(SCENES[cur.rew || cur.id].start || [])) }); if (!flag('rew1')) { set('rew1'); await nar("Everything here goes back ten minutes. Della keeps what she's carrying, and she remembers what she saw.") } else await nar(pick(REW)); await cur.arrive?.() });

/* ---- dying, which is only an inconvenience ---- */
const dead = store.get(DEAD) || {};
async function die(id, back) {
  const d = DEATHS[id], first = !dead[id]; dead[id] = 1; store.set(DEAD, dead); sfx('die'); const m = tune?.id; music(null); await wait(.5);
  const el = card(`<h2>The late Della Tardif</h2><canvas width="560" height="300" style="width:56%"></canvas><p>${d.text}</p><p><b>${d.name}</b>. ${first ? 'New! ' : ''}${Object.keys(dead).length} of ${Object.keys(DEATHS).length} deaths found.</p>`, []);
  const c = el.querySelector('canvas').getContext('2d'); c.scale(2, 2); deathPic(c, d);
  await new Promise(r => { const go = el.querySelector('.go'), b = document.createElement('button'); b.textContent = 'Rewind a few seconds'; b.onclick = () => { shut(); r() }; go.append(b); b.focus({ preventScroll: true }) });
  await wobble(() => { hero.pose = 'idle'; hero.hide = false; back?.() }); music(m);
}
function deathPic(c, d) {
  c.fillStyle = G(c, 0, 0, 0, 150, '#5f8fc9', '#c3d9ee'); c.fillRect(0, 0, 280, 150); rays(c, 140, 150, 14, 'rgba(255,255,255,.16)', .1); [[40, 132, 50], [110, 142, 60], [190, 138, 62], [250, 130, 46]].forEach(([x, y, r]) => O(c, x, y + 8, r, '#fff', r * .4));
  c.save(); c.beginPath(); c.rect(0, 0, 280, 150); c.clip(); const q = mk(560, 300), z = q.getContext('2d'); z.scale(2, 2); person(z, 'della', 140, 136, { k: .37, noshadow: true, shut: true, pose: 'shrug', dir: 1, ...(d.pose || {}) }); if (d.tint) { z.globalCompositeOperation = 'source-atop'; z.globalAlpha = d.ta || .8; z.fillStyle = d.tint; z.fillRect(0, 0, 280, 150); z.globalAlpha = 1; z.globalCompositeOperation = 'source-over' } d.over?.(z); c.drawImage(q, 0, 0, 280, 150);
  if (!d.nohalo) { c.strokeStyle = '#e0981c'; c.lineWidth = 4; c.beginPath(); c.ellipse(141 + (d.hx || 0), d.hy || 9, 22, 6, 0, 0, TAU); c.stroke() } c.restore();
}

/* ---- cards ---- */
function card(html, buttons) {
  const k = $('card'), d = k.firstElementChild; d.innerHTML = handy(html); const go = document.createElement('div'); go.className = 'go'; go.append(...buttons.map(([t, f, q]) => { const b = document.createElement('button'); b.textContent = t; b.className = q || ''; b.onclick = () => { audioOn(); f() }; return b })); d.append(go); k.hidden = false; d.scrollTop = 0; go.firstChild?.focus({ preventScroll: true }); return d;
}
const shut = () => { $('card').hidden = true }, cardOpen = () => !$('card').hidden;
const ask = (html, ...bs) => new Promise(r => card(html, bs.map(([t, q], i) => [t, () => { shut(); r(i) }, q])));

/* ---- main loop ---- */
let last = 0;
function frame(dt) {
  now += dt; const due = timers.filter(t => t.t <= now); if (due.length) { timers = timers.filter(t => t.t > now); due.forEach(t => t.r()) }
  if (fades) { fade = fades.v > fade ? Math.min(fades.v, fade + dt * 4) : Math.max(fades.v, fade - dt * 4); if (fade === fades.v) { const f = fades.r; fades = null; f() } }
  if (warp) warp += dt; if (toastT && now > toastT) { toastT = 0; $('toast').classList.remove('on') }
  camTick(dt); talkTick(dt); if (!cardOpen()) mode?.update?.(dt); pump();
}
function paint() { g.setTransform(RES, 0, 0, RES, 0, 0); if (D0.shake) g.translate(rnd(-9, 9), rnd(-7, 7)); mode?.draw?.(g); g.setTransform(RES, 0, 0, RES, 0, 0); drawTitle(g); if (warp) drawWarp(g); if (fade > 0) { g.fillStyle = `rgba(15,18,38,${fade})`; g.fillRect(0, 0, W, H) } }
function loop(t) { const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (!window.PAUSE) { frame(dt); paint() } requestAnimationFrame(loop) }

/* ---- small effects ---- */
const rays = (c, x, y, n, col, spin) => { c.fillStyle = col; for (let i = 0; i < n; i++) { const a = i / n * TAU + spin; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 1300, a, a + Math.PI / n); c.fill() } };
const sparks = () => { const l = []; return { burst(x, y, n, cols, v = 320, g = 500) { for (let i = 0; i < n; i++) { const a = rnd(TAU), q = rnd(.3, 1) * v; l.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - v * .3, g, c: pick(cols), t: 0, d: rnd(.5, 1.1), r: rnd(4, 9), a }) } }, step(dt) { for (const p of l) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt } for (let i = l.length - 1; i >= 0; i--) if (l[i].t > l[i].d) l.splice(i, 1) }, draw(c) { for (const p of l) { c.save(); c.globalAlpha = clamp((p.d - p.t) * 4, 0, 1); O(c, p.x, p.y, p.r, p.c); c.restore() } } } };
const motes = (c, x, y, w, h, n = 22, col = '255,240,200') => { for (let i = 0; i < n; i++) { const a = i * 2.399, px = x + ((Math.sin(a * 7) * .5 + .5) * w + Math.sin(now * .3 + a) * 22), py = y + (((Math.cos(a * 5) * .5 + .5) * h - now * (5 + i % 5 * 2)) % h + h) % h; O(c, px, py, 1.3 + i % 3 * .7, `rgba(${col},${(.25 + .3 * Math.sin(now * 1.5 + a)).toFixed(2)})`) } };
const wisp = (c, x, y, n, col = '#fffdf2', sp = .16, r = 8) => { for (let i = 0; i < n; i++) { const p = (now * sp + i / n) % 1; c.save(); c.globalAlpha = Math.sin(p * Math.PI) * .4; O(c, x + Math.sin(now + i * 2) * 8 * p + p * 26, y - p * 90, r + p * r * 2, col); c.restore() } };
const pops = () => { const l = []; return { add: (s, x, y, col = CREAM, size = 30, life = .9, f = null) => l.push({ s, x, y, col, size, t: 0, life, f }), step(dt) { for (const p of l) { p.t += dt; if (p.f) p.x = p.f() } for (let i = l.length - 1; i >= 0; i--) if (l[i].t > l[i].life) l.splice(i, 1) }, draw(c) { for (const p of l) { c.save(); c.globalAlpha = clamp((p.life - p.t) * 4, 0, 1); c.lineWidth = 8; c.lineJoin = 'round'; c.strokeStyle = INK; c.font = `${p.size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; const y = p.y - ease(Math.min(1, p.t * 2)) * 30; c.strokeText(p.s, p.x, y); c.fillStyle = p.col; c.fillText(p.s, p.x, y); c.restore() } } } };
const hs = (id, ...l) => { SCENES[id].hs = l };
