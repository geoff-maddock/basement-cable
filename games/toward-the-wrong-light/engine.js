'use strict';
/* canvas, camera, light, input, clock and sound */
const H = 720, WORLD = 2400, GROUND = 566, ROAD = 590, TAU = Math.PI * 2, INK = '#1b1430';
const $ = id => document.getElementById(id);
const cv = $('view'), X = cv.getContext('2d');
let VW = 1280, RES = 1, now = 0;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, smooth = t => (t = clamp(t, 0, 1), t * t * (3 - 2 * t));
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FAT = '"Bagel Fat One","Arial Black",sans-serif', SIGN = 'Overpass,"Trebuchet MS",sans-serif';

/* ---- drawing helpers ---- */
const paths = new Map(), shades = new Map();
const P = d => { if (typeof d !== 'string') return d; let p = paths.get(d); if (!p) paths.set(d, p = new Path2D(d)); return p; };
/* fill, a crescent of shadow down one side, then an ink line */
function ink(c, d, col, sh = 0, lw = 3, a = .26) {
  const p = P(d); c.fillStyle = col; c.fill(p);
  if (sh) {
    const key = typeof d === 'string' ? d + '|' + sh : null; let q = key && shades.get(key);
    if (!q) { q = new Path2D(); q.rect(-4000, -4000, 8000, 8000); q.addPath(p, new DOMMatrix([1, 0, 0, 1, -sh, -Math.abs(sh) * .45])); if (key) shades.set(key, q); }
    c.save(); c.clip(p); c.fillStyle = `rgba(36,14,70,${a})`; c.fill(q, 'evenodd'); c.restore();
  }
  if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = c.lineCap = 'round'; c.stroke(p); }
}
function line(c, d, col = INK, w = 3) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(P(d)); }
function box(c, x, y, w, h, col, r = 0) { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
function ibox(c, x, y, w, h, col, r = 0, sh = 0, lw = 3) { const p = new Path2D(); p.roundRect(x, y, w, h, r); ink(c, p, col, sh, lw); }
function dot(c, x, y, rx, col, ry = rx, rot = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); c.fill(); }
function text(c, s, x, y, size, col, { f = SIGN, wt = 900, al = 'center', out = 0, w } = {}) {
  const m = c.getTransform(); c.save(); c.translate(x, y); if (m.a * m.d - m.b * m.c < 0) c.scale(-1, 1);
  c.font = `${f === FAT ? 400 : wt} ${size}px ${f}`; c.textAlign = al; c.textBaseline = 'middle';
  if (out) { c.strokeStyle = INK; c.lineWidth = out; c.lineJoin = 'round'; c.strokeText(s, 0, 0, w); } c.fillStyle = col; c.fillText(s, 0, 0, w); c.restore();
}
function grad(c, x0, y0, x1, y1, ...st) { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; }
function at(c, x, y, fn, sx = 1, rot = 0, sy = sx) { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(c); c.restore(); }
const mk = (w, h) => { const q = document.createElement('canvas'); q.width = Math.ceil(w); q.height = Math.ceil(h); return q; };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
function halo(c, x, y, r, hex, a = 1) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(hex, a)); g.addColorStop(.35, rgba(hex, a * .42)); g.addColorStop(1, rgba(hex, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
/* two-bone limb, inked and shaded; returns the joint */
function limb(c, x0, y0, x1, y1, l1, l2, w, col, bend = 1, w2 = w * .82) {
  const dx = x1 - x0, dy = y1 - y0, d0 = Math.hypot(dx, dy) || 1, d = clamp(d0, Math.abs(l1 - l2) + .5, (l1 + l2) * .995), a = Math.atan2(dy, dx);
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)) * bend;
  const ex = x0 + Math.cos(a) * k - Math.sin(a) * h, ey = y0 + Math.sin(a) * k + Math.cos(a) * h; x1 = x0 + Math.cos(a) * d; y1 = y0 + Math.sin(a) * d;
  c.lineCap = c.lineJoin = 'round';
  const pass = (cl, a, b, ox, oy) => { c.strokeStyle = cl; c.lineWidth = a; c.beginPath(); c.moveTo(x0 + ox, y0 + oy); c.quadraticCurveTo(lerp(x0, ex, .7) + ox, lerp(y0, ey, .7) + oy, ex + ox, ey + oy); c.stroke(); c.lineWidth = b; c.beginPath(); c.moveTo(ex + ox, ey + oy); c.lineTo(x1 + ox, y1 + oy); c.stroke(); };
  pass(INK, w + 6, w2 + 6, 0, 0); pass(col, w, w2, 0, 0); pass('rgba(36,14,70,.2)', w * .34, w2 * .34, w * .28, w * .12);
  return [ex, ey, x1, y1, Math.atan2(y1 - ey, x1 - ex)];
}
/* a round shape with a furry edge */
const furs = new Map();
function fur(rx, ry, n, amp, seed = 7) {
  const k = [rx, ry, n, amp, seed].join(); let p = furs.get(k); if (p) return p; const r = seeded(seed); p = new Path2D();
  for (let i = 0; i <= n; i++) { const a = i / n * TAU, b = (i + .5) / n * TAU, m = 1 + amp * (.6 + r() * .8); if (!i) p.moveTo(Math.cos(a) * rx, Math.sin(a) * ry); else p.lineTo(Math.cos(a) * rx, Math.sin(a) * ry); if (i < n) p.quadraticCurveTo(Math.cos((a + b) / 2) * rx * 1.03, Math.sin((a + b) / 2) * ry * 1.03, Math.cos(b + .05) * rx * m, Math.sin(b + .05) * ry * m); }
  p.closePath(); furs.set(k, p); return p;
}
const NOISE = (() => { const q = mk(256, 256), c = q.getContext('2d'), d = c.createImageData(256, 256), r = seeded(91); for (let i = 0; i < d.data.length; i += 4) { const v = r(); d.data[i] = d.data[i + 1] = d.data[i + 2] = v > .5 ? 255 : 0; d.data[i + 3] = Math.abs(v - .5) * 30; } c.putImageData(d, 0, 0); return q; })();
const STATIC = (() => { const q = mk(256, 256), c = q.getContext('2d'), d = c.createImageData(256, 256), r = seeded(17); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() * 255; d.data[i + 3] = 255; } c.putImageData(d, 0, 0); return q; })();
/* paint once at screen resolution, then reuse */
const plates = new Map();
function plate(c, id, x, y, w, h, fn) {
  let p = plates.get(id);
  if (!p) { p = mk(w * RES, h * RES); const q = p.getContext('2d'); q.scale(RES, RES); q.translate(-x, -y); fn(q); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = q.createPattern(NOISE, 'repeat'); q.fillRect(0, 0, p.width, p.height); plates.set(id, p); }
  c.drawImage(p, x, y, w, h);
}

/* ---- camera ---- */
const cam = { x: 640, y: 360, z: 1, fx: null, fy: 360, fz: 1, shake: 0, bars: 0, skew: 0, m: new DOMMatrix() };
const shot = (x, y, z) => { cam.fx = x; cam.fy = y; cam.fz = z; }, cut = () => { cam.fx = null; cam.fz = 1; cam.fy = 360; };
function moveCam(dt, follow, snap) {
  const k = snap ? 1e6 : cam.fx == null ? 3.2 : 4; cam.z = damp(cam.z, cam.fz, k, dt);
  const hw = VW / 2 / cam.z, hh = 360 / cam.z; cam.x = damp(cam.x, clamp(cam.fx ?? follow, hw, WORLD - hw), k, dt); cam.y = damp(cam.y, clamp(cam.fy, hh, H - hh), k, dt); cam.x = clamp(cam.x, hw, WORLD - hw);
  cam.shake = Math.max(0, cam.shake - dt * 26);
}
/* everything at parallax f shares the camera; f = 1 is the world itself */
function lens(c, f = 1) {
  const z = 1 + (cam.z - 1) * f, s = CALM ? 0 : cam.shake * f; c.setTransform(RES, 0, 0, RES, 0, 0); c.translate(VW / 2 + Math.sin(now * 71) * s, 360 + Math.cos(now * 83) * s); c.scale(z, z);
  c.translate(-cam.x * f, -(360 + (cam.y - 360) * f)); if (cam.skew) c.transform(1, 0, cam.skew * f, 1, -cam.skew * f * GROUND, 0);
}
const flat = c => c.setTransform(RES, 0, 0, RES, 0, 0);
const toScreen = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(cam.m); return [p.x / RES, p.y / RES]; };
const toWorld = (x, y) => { const p = new DOMPoint(x * RES, y * RES).matrixTransform(cam.m.inverse()); return [p.x, p.y]; };

/* ---- light: a small canvas multiplied over the picture ---- */
const lc = mk(10, 10), LX = lc.getContext('2d'), LS = 4;
let ambient = [104, 118, 178];
function lightFrame(lights) {
  LX.setTransform(1, 0, 0, 1, 0, 0); LX.globalCompositeOperation = 'source-over'; LX.fillStyle = `rgb(${ambient.map(Math.round)})`; LX.fillRect(0, 0, lc.width, lc.height); LX.globalCompositeOperation = 'lighter';
  const m = cam.m; LX.setTransform(m.a / RES / LS, m.b / RES / LS, m.c / RES / LS, m.d / RES / LS, m.e / RES / LS, m.f / RES / LS);
  for (const l of lights) { if (l.a <= 0) continue; if (l.cone) { const g = LX.createLinearGradient(0, l.y, 0, l.y2); g.addColorStop(0, rgba(l.col, l.a)); g.addColorStop(1, rgba(l.col, l.a * .35)); LX.fillStyle = g; LX.beginPath(); LX.moveTo(l.x - l.w1, l.y); LX.lineTo(l.x + l.w1, l.y); LX.lineTo(l.x + l.w2, l.y2); LX.lineTo(l.x - l.w2, l.y2); LX.fill(); } else halo(LX, l.x, l.y, l.r, l.col, l.a); }
  flat(X); X.save(); X.globalCompositeOperation = 'multiply'; X.imageSmoothingEnabled = true; X.drawImage(lc, 0, 0, VW, H); X.restore();
}
/* the wet road: the picture above it, upside down and rippling */
const rc = document.createElement('canvas'), RX = rc.getContext('2d');
function reflect() {
  const y0 = toScreen(0, ROAD)[1], n = 40, sh = (H - y0) / n; if (y0 >= H - 2) return; const top = Math.max(0, y0 - (H - y0) * 2.300), rh = y0 - top; rc.width !== Math.ceil(VW / 2) && (rc.width = Math.ceil(VW / 2)); rc.height !== Math.ceil(rh / 2) && (rc.height = Math.ceil(rh / 2)); RX.drawImage(cv, 0, top * RES, cv.width, rh * RES, 0, 0, rc.width, rc.height); X.save(); flat(X); X.globalCompositeOperation = 'screen';
  for (let i = 0; i < n; i++) { const sy = y0 - (i + 1) * sh * 2.3; if (sy < top) break; X.globalAlpha = .5 * (1 - i / n * .75); const dx = Math.sin(now * 1.7 + i * .55) * (1 + i * .16); X.drawImage(rc, 0, (sy - top) / 2, rc.width, sh * 1.15, dx, y0 + i * sh, VW, sh + .6); } X.restore();
}

/* ---- particles ---- */
let bits = [];
const puff = (n, f) => { for (let i = 0; i < n && bits.length < 420; i++) bits.push({ t: 0, vx: 0, vy: 0, g: 0, life: 1, r: 4, col: '#fff', rot: rnd(0, TAU), vr: rnd(-4, 4), drag: 0, ...f(i) }); };
function moveBits(dt) { for (const b of bits) { b.t += dt; b.vy += b.g * dt; if (b.drag) { b.vx *= 1 - b.drag * dt; b.vy *= 1 - b.drag * dt; } b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; if (b.floor && b.y > b.floor) { b.y = b.floor; b.vy *= -.35; b.vx *= .6; b.vr *= .5; } } bits = bits.filter(b => b.t < b.life); }
function drawBits(c, lit) {
  for (const b of bits) {
    if (!!b.lit !== lit) continue; const k = b.t / b.life, a = Math.min(1, (1 - k) * 2.2) * (b.a ?? 1); c.save(); c.globalAlpha = a; c.translate(b.x, b.y);
    if (b.kind === 'smoke') dot(c, 0, 0, b.r * (1 + k * 2.4), b.col); else if (b.kind === 'paper') { c.rotate(b.rot); c.scale(1, Math.cos(b.rot * 1.7)); box(c, -b.r, -b.r * .6, b.r * 2, b.r * 1.2, b.col); } else if (b.kind === 'ring') { c.strokeStyle = b.col; c.lineWidth = 7 * (1 - k); c.beginPath(); c.arc(0, 0, b.r + k * b.grow, 0, TAU); c.stroke(); } else if (b.kind === 'line') { c.rotate(Math.atan2(b.vy, b.vx)); box(c, -b.r * 4, -1.5, b.r * 8, 3, b.col, 2); } else if (b.kind === 'star') { c.rotate(b.rot); ink(c, 'M0-9L2.600-3L9-2L4 2L6 9L0 5L-6 9L-4 2L-9-2L-2.600-3Z', b.col, 0, 2); } else if (b.kind === 'z') text(c, b.ch, 0, 0, b.r, b.col, { f: FAT }); else dot(c, 0, 0, b.r * (b.shrink ? 1 - k : 1), b.col);
    c.restore();
  }
}

/* ---- sizing ---- */
let MAXRES = 1.75;
function size() {
  const r = $('stage').getBoundingClientRect(); if (r.width < 10 || r.height < 10) return; const k = r.height / H; VW = clamp(r.width / k, 380, 2100);
  const q = Math.min(k * (devicePixelRatio || 1), MAXRES), w = Math.round(VW * q), h = Math.round(H * q);
  if (cv.width !== w || cv.height !== h) { if (Math.abs(q - RES) > .001) plates.clear(); RES = q; cv.width = w; cv.height = h; lc.width = Math.ceil(VW / LS); lc.height = H / LS; plates.delete('sky'); }
}
new ResizeObserver(size).observe($('stage'));

/* ---- clock: waits run on game time, so a test can drive them ---- */
let timers = [], epoch = 0;
const wait = s => new Promise(r => timers.push({ t: now + s, r }));
const tween = (s, fn) => new Promise(r => timers.push({ t0: now, t: now + s, fn, r }));
function runTimers() { for (const k of timers.slice()) { if (k.fn) k.fn(clamp((now - k.t0) / (k.t - k.t0), 0, 1)); if (now >= k.t) { timers.splice(timers.indexOf(k), 1); k.r(); } } }

/* ---- sound: a small synth ---- */
let AC = null, busM, busS, hissBuf, muted = false; try { muted = localStorage.getItem('wrong-light-mute') === '1'; } catch { }
function audioOn() {
  if (AC) { if (AC.state === 'suspended') AC.resume().catch(() => { }); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { AC = new C(); } catch { return; }
  const comp = AC.createDynamicsCompressor(); comp.connect(AC.destination); busM = AC.createGain(); busS = AC.createGain(); busM.connect(comp); busS.connect(comp); volume();
  hissBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = hissBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
function volume() { if (AC) { busM.gain.value = muted ? 0 : .55; busS.gain.value = muted ? 0 : .8; } }
document.addEventListener('visibilitychange', () => { if (AC) document.hidden ? AC.suspend() : AC.resume(); });
const hz = m => 440 * 2 ** ((m - 69) / 12);
function note(t, m, len, { type = 'triangle', v = .15, a = .006, rel = .12, lp = 0, to, vib = 0, bus = busM } = {}) {
  const o = AC.createOscillator(), e = AC.createGain(); o.type = type; o.frequency.setValueAtTime(hz(m), t); if (to != null) o.frequency.exponentialRampToValueAtTime(hz(to), t + len);
  e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + a); e.gain.setValueAtTime(v, t + Math.max(a, len)); e.gain.exponentialRampToValueAtTime(.0006, t + len + rel); let n = o;
  if (vib) { const l = AC.createOscillator(), g = AC.createGain(); l.frequency.value = 5.2; g.gain.value = vib; l.connect(g); g.connect(o.detune); l.start(t); l.stop(t + len + rel); }
  if (lp) { const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = 2; n.connect(f); n = f; } n.connect(e); e.connect(bus); o.start(t); o.stop(t + len + rel + .05);
}
function hiss(t, len, f, v, { type = 'bandpass', to, bus = busM, q = 1 } = {}) { const s = AC.createBufferSource(), b = AC.createBiquadFilter(), e = AC.createGain(); s.buffer = hissBuf; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + len); e.gain.setValueAtTime(v, t); e.gain.exponentialRampToValueAtTime(.0006, t + len); s.connect(b); b.connect(e); e.connect(bus); s.start(t, Math.random() * .5); s.stop(t + len + .03); }
const thud = (t, v = .5, bus = busM, m = 38) => note(t, m, .05, { type: 'sine', v, to: 24, rel: .16, bus });
/* each tune plays one step at a time; meters are allowed to be wrong */
const TUNES = {
  stop: { bpm: 92, n: 7, ch: [[45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 53, 59], [40, 47, 52, 56]], play(s, t, c, d, b) { if (s === 0 || s === 4) note(t, c[0] - 12, d * 1.6, { v: .2, lp: 420, type: 'sawtooth' }); if (s === 2 || s === 5) c.slice(1).forEach(n => note(t, n + 12, d * .7, { type: 'square', v: .014, lp: 900, a: .03 })); if (s % 2) hiss(t, .05, 6000, .018, { type: 'highpass' }); if (s === 3) hiss(t, .12, 1800, .03); const mel = [[76, , 72, , 69], [, 72, , 74, , 72], [71, , 74, , , 67], [, , 68, , 71, , 74]][b % 4][s]; if (mel && (b >> 2) % 2) note(t, mel, d * 1.5, { type: 'sine', v: .055, a: .06, vib: 28, rel: .35 }); } },
  ad1: { bpm: 176, n: 6, ch: [[48, 52, 55], [53, 57, 60], [55, 59, 62], [48, 52, 55]], play(s, t, c, d, b) { if (s % 3 === 0) note(t, c[s ? 2 : 0] - 12, d, { v: .26, lp: 500, type: 'sawtooth' }); else c.forEach(n => note(t, n + 12, d * .35, { v: .045, type: 'square', lp: 1600 })); const m = [[72, , , 76, 74, 72], [77, , , 81, 79, 77], [79, , 77, 74, , 71], [72, , 76, 72, , ,]][b % 4][s]; if (m) note(t, m + 12, d * 1.2, { v: .06, type: 'triangle' }); } },
  ad2: { bpm: 126, n: 8, ch: [[50, 57, 60, 65], [43, 53, 59, 64], [48, 55, 59, 64], [45, 55, 61, 64]], play(s, t, c, d, b) { if ([0, 3, 4, 7].includes(s)) note(t, c[s === 3 || s === 7 ? 1 : 0] - 12, d * .9, { v: .2, lp: 500 }); if ([1, 4, 6].includes(s)) c.slice(1).forEach(n => note(t, n + 7 - 7, d * .5, { v: .035, type: 'square', lp: 1300 })); hiss(t, .04, 7000, s % 2 ? .035 : .018, { type: 'highpass' }); const m = [[77, , , 76, , 72, , 74], [, , 71, , 74, , , 77], [76, , , 74, , 71, , 72], [, , 73, , 76, , 79, ,]][b % 4][s]; if (m) note(t, m, d * 1.4, { type: 'sine', v: .075, vib: 14, a: .03 }); } },
  dark: { bpm: 54, n: 8, ch: [[33, 40, 44], [32, 39, 44]], play(s, t, c, d, b) { if (!s) { note(t, c[0], d * 7, { type: 'sawtooth', v: .1, lp: 160, a: 1.2 }); note(t, c[1] + 24, d * 5, { type: 'sine', v: .025, a: 1, vib: 40 }); } if (s === 5 && b % 2) note(t, c[2] + 36, .1, { type: 'sine', v: .04, rel: 1.6 }); } },
  win: { bpm: 104, n: 7, ch: [[48, 55, 60, 64], [53, 57, 60, 65], [55, 59, 62, 67], [48, 55, 60, 64]], play(s, t, c, d, b) { if (s === 0 || s === 4) { note(t, c[0] - 12, d * 1.6, { v: .24, lp: 500, type: 'sawtooth' }); thud(t, .25); } if (s === 2 || s === 5) { c.slice(1).forEach(n => note(t, n + 12, d * .6, { type: 'square', v: .022, lp: 1500 })); hiss(t, .1, 2500, .06); } note(t, c[[0, 1, 2, 3, 2, 1, 2][s]] + 24, d * .6, { v: .035 }); } },
};
let tune = null;
function music(id) { if (tune?.id !== id) tune = id ? { id, s: 0, next: 0 } : null; }
function pump() { if (!AC || AC.state !== 'running' || !tune) return; const q = TUNES[tune.id], d = 30 / q.bpm; if (tune.next < AC.currentTime - .3) tune.next = AC.currentTime + .05; while (tune.next < AC.currentTime + .15) { const b = tune.s / q.n | 0; q.play(tune.s % q.n, tune.next, q.ch[b % q.ch.length], d, b); tune.s++; tune.next += d; } }
const VOICE = { O: [57, 'triangle', .1], B: [76, 'square', .028], D: [62, 'triangle', .1], M: [55, 'square', .035], V: [45, 'sawtooth', .05], H: [50, 'sawtooth', .03], G: [43, 'square', .045], A: [66, 'sawtooth', .035] };
function sfx(n, x) {
  if (!AC || AC.state !== 'running') return; const t = AC.currentTime + .004, bus = busS;
  ({
    boing: () => { note(t, 52, .09, { type: 'triangle', v: .16, to: 71, bus }); note(t + .1, 71, .1, { type: 'triangle', v: .1, to: 58, bus }); }, blip: () => { const v = VOICE[x]; if (v) note(t, v[0] + (Math.random() * 7 | 0), .03, { type: v[1], v: v[2], rel: .04, lp: 2200, bus }); }, step: () => hiss(t, .06, 420 + Math.random() * 200, .09, { bus }), ui: () => note(t, 79, .02, { type: 'square', v: .03, rel: .04, bus }),
    pop: () => note(t, 60, .07, { type: 'sine', v: .22, to: 84, bus }), take: () => [67, 72, 79, 84].forEach((m, i) => note(t + i * .06, m, .06, { v: .14, bus })), nope: () => [50, 46].forEach((m, i) => note(t + i * .12, m, .09, { type: 'sawtooth', v: .1, lp: 700, bus })),
    bonk: () => { thud(t, .8, bus, 50); note(t, 81, .02, { type: 'square', v: .1, rel: .3, bus }); hiss(t, .1, 900, .3, { bus }); }, clunk: () => { thud(t, .7, bus); note(t + .02, 64, .02, { type: 'square', v: .07, rel: .1, bus }); }, clang: () => { [62, 69, 75.500, 81].forEach(m => note(t, m, .04, { type: 'square', v: .06, rel: .9, bus })); thud(t, .9, bus); hiss(t, .2, 3000, .3, { bus }); },
    blow: () => hiss(t, 1.3, 700, .3, { to: 1500, q: .7, bus }), whoosh: () => hiss(t, .45, 300, .3, { to: 2800, bus }), ding: () => [88, 95].forEach(m => note(t, m, .03, { type: 'sine', v: .16, rel: 1, bus })), dong: () => { [40, 47.200, 52, 59.300, 64].forEach((m, i) => note(t, m, .05, { type: 'sine', v: .26 / (i * .5 + 1), rel: 3, bus })); thud(t, .6, bus); },
    slam: () => { thud(t, 1, bus, 45); hiss(t, .35, 1200, .4, { type: 'lowpass', to: 150, bus }); [48, 55, 60, 64, 67].forEach(m => note(t + .03, m, .3, { type: 'sawtooth', v: .05, lp: 2400, rel: .4, bus })); }, rise: () => note(t, 48, 1.4, { type: 'triangle', v: .13, to: 79, vib: 30, bus }), fall: () => note(t, 76, 1, { type: 'triangle', v: .13, to: 40, vib: 30, bus }), off: () => { note(t, 60, .5, { type: 'sawtooth', v: .15, to: 24, lp: 900, bus }); thud(t + .1, .5, bus); },
    fizz: () => hiss(t, .5, 5000, .12, { type: 'highpass', bus }), stamp: () => { thud(t, .9, bus, 48); hiss(t, .05, 1500, .3, { bus }); }, tv: () => hiss(t, .4, 4000, .2, { q: .3, bus }), frost: () => [96, 91, 98, 88, 93].forEach((m, i) => note(t + i * .07, m, .02, { type: 'sine', v: .06, rel: .4, bus })), print: () => { for (let i = 0; i < 9; i++) hiss(t + i * .07, .04, 2600, .16, { bus }); }, car: () => hiss(t, 2.6, 240, .16, { to: 700, q: .6, bus }), sob: () => note(t, 70, .22, { type: 'triangle', v: .07, to: 63, vib: 60, bus }),
  })[n]?.();
}
