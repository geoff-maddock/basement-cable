/* canvas, state, input and small drawing helpers */
const W = 1280, H = 720, TAU = Math.PI * 2;
const $ = id => document.getElementById(id);
const view = $('view'), stage = $('stage');
const g = view.getContext('2d');
let RES = 1;                                  // canvas pixels per game unit
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const INK = '#1b1d33', CREAM = '#f8efd8', FONT = '"Alfa Slab One",Rockwell,serif', BODY = 'Figtree,"Gill Sans",sans-serif';

/* ---- state ---- */
/* f: what has happened for good. r: what a rewind undoes, kept per era. cap: what is in the time capsule */
const fresh = () => ({ v: 1, scene: '', items: [], f: {}, r: {}, tins: {}, cap: null, x: 0, start: Date.now() });
let S = fresh();
const KEY = 'time-quest-1', PREF = 'time-quest-prefs', DEAD = 'time-quest-deaths', ENDS = 'time-quest-endings';
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch { } } };
const prefs = Object.assign({ music: .7, sfx: .8 }, store.get(PREF));
const save = () => { if (S.scene) store.set(KEY, S) };

/* ---- drawing ---- */
const paths = new Map();
const P2 = d => { let p = paths.get(d); if (!p) { p = new Path2D(d); if (paths.size < 3000) paths.set(d, p) } return p };
let SOFT = false; /* figures are shaded round, buildings are shaded flat */
/* fill an SVG path; `sx` puts the shaded side from that x rightward */
function F(c, d, col, sx, a = .17) {
  const p = typeof d === 'string' ? P2(d) : d; c.fillStyle = col; c.fill(p);
  if (sx !== undefined) { c.save(); c.clip(p); const q = c.createLinearGradient(sx - 90, 0, sx, 0); q.addColorStop(0, 'rgba(255,244,214,.17)'); q.addColorStop(1, 'rgba(255,244,214,0)'); c.fillStyle = q; c.fillRect(-3000, -3000, 3000 + sx, 6000); if (SOFT) { const s = c.createLinearGradient(sx - 20, 0, sx + 24, 0); s.addColorStop(0, 'rgba(38,14,62,0)'); s.addColorStop(1, `rgba(38,14,62,${Math.min(.5, a * 1.6)})`); c.fillStyle = s; c.fillRect(sx - 20, -2000, 3000, 4000); c.restore(); return } c.fillStyle = `rgba(28,18,60,${a})`; c.beginPath(); c.moveTo(sx + 12, -2000); c.lineTo(3000, -2000); c.lineTo(3000, 2000); c.lineTo(sx - 12, 2000); c.fill(); c.restore() }
}
function L(c, d, col, w = 3, cap = 'round') { c.strokeStyle = col; c.lineWidth = w; c.lineCap = cap; c.lineJoin = 'round'; c.stroke(typeof d === 'string' ? P2(d) : d) }
function R(c, x, y, w, h, col, r = 0) { c.fillStyle = col; if (!r) return c.fillRect(x, y, w, h); c.beginPath(); c.roundRect(x, y, w, h, r); c.fill() }
function O(c, x, y, rx, col, ry = rx, rot = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); c.fill() }
function T(c, s, x, y, size, col, { f = FONT, al = 'center', w, rot = 0, bl = 'middle', wt = '' } = {}) {
  const m = c.getTransform(); c.save(); c.translate(x, y); if (m.a * m.d - m.b * m.c < 0) c.scale(-1, 1); c.rotate(rot); /* lettering never reads backwards */ c.font = `${wt} ${size}px ${f}`; c.textAlign = al; c.textBaseline = bl; c.fillStyle = col; c.fillText(s, 0, 0, w); c.restore();
}
function G(c, x0, y0, x1, y1, ...st) { const q = c.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => q.addColorStop(i / (st.length - 1), s)); return q }
function glow(c, x, y, r, col, a = 1) { const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); c.save(); c.globalAlpha *= a; c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore() }
const at = (c, x, y, fn, k = 1, rot = 0, ky = k) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(k, ky); fn(c); c.restore() };
/* a cloud of overlapping circles as one shape: curls, foliage, smoke */
const puff = l => { const p = new Path2D(); l.forEach(([x, y, r]) => { p.moveTo(x + r, y); p.arc(x, y, r, 0, TAU) }); return p };
const mk = (w, h) => { const q = document.createElement('canvas'); q.width = Math.ceil(w); q.height = Math.ceil(h); return q };
/* paper grain, tiled over painted backgrounds */
const grain = (() => { const q = mk(256, 256), c = q.getContext('2d'), d = c.createImageData(256, 256), r = seeded(77); for (let i = 0; i < d.data.length; i += 4) { const v = r(); d.data[i] = d.data[i + 1] = d.data[i + 2] = v > .5 ? 255 : 20; d.data[i + 3] = Math.abs(v - .5) * 34 } c.putImageData(d, 0, 0); return q })();
const plates = new Map();
/* paint once at screen resolution, then reuse */
function plate(c, id, fn, post) {
  let p = plates.get(id);
  if (!p) { p = mk(W * RES, H * RES); const q = p.getContext('2d'); q.scale(RES, RES); fn(q); post?.(q, p); q.setTransform(1, 0, 0, 1, 0, 0); q.fillStyle = q.createPattern(grain, 'repeat'); q.fillRect(0, 0, p.width, p.height); if (plates.size > 7) plates.delete(plates.keys().next().value); plates.set(id, p) }
  c.drawImage(p, 0, 0, W, H);
}
/* ---- sizing ---- */
function size() {
  const vw = innerWidth, vh = innerHeight, k = Math.min(vw / W, vh / H); stage.style.setProperty('--sw', W * k + 'px'); stage.style.setProperty('--sh', H * k + 'px');
  const r = Math.min(k * (devicePixelRatio || 1), 2); if (Math.abs(r - RES) > .01 || view.width !== Math.round(W * r)) { RES = r; view.width = Math.round(W * r); view.height = Math.round(H * r); plates.clear() }
}
addEventListener('resize', size);

/* ---- input ---- */
const mouse = { x: 640, y: 360, down: false, seen: false, touch: false }, keys = {};
const pos = e => { const b = view.getBoundingClientRect(); mouse.x = (e.clientX - b.left) / b.width * W; mouse.y = (e.clientY - b.top) / b.height * H; mouse.seen = true; mouse.touch = e.pointerType === 'touch' };
/* `mode` owns the screen: {update(dt), draw(c), down(x,y), key(k), up()} */
let mode = null, now = 0;
view.addEventListener('pointermove', pos);
view.addEventListener('pointerdown', e => { pos(e); audioOn(); if (talking) return advance(); if (e.button === 2) return mode?.alt?.(mouse.x, mouse.y); mouse.down = true; mode?.down?.(mouse.x, mouse.y) });
view.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('pointerup', () => { mouse.down = false; mode?.up?.() });
const KEYS = { ' ': 'go', Enter: 'go', ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down', ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', Escape: 'esc', h: 'spots', n: 'notes', r: 'rewind', 1: 'v1', 2: 'v2', 3: 'v3' };
addEventListener('keydown', e => {
  const k = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key]; if (!k || e.metaKey || e.ctrlKey) return;
  const btn = document.activeElement?.closest?.('button,input'); if (k === 'go' && btn && !talking) return; if (btn?.tagName === 'INPUT') { if (k === 'esc') btn.blur(); if (!(talking && k === 'go')) return }
  if (k !== 'esc') e.preventDefault(); if (e.repeat) return; keys[k] = true; audioOn();
  if (talking) { if (k === 'go' || k === 'right') advance(); return } mode?.key?.(k);
});
addEventListener('keyup', e => { const k = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key]; if (k) keys[k] = false });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouse.down = false });

/* timers that run on game time, so tests can drive them */
let timers = [];
const wait = s => new Promise(r => timers.push({ t: now + s, r }));
