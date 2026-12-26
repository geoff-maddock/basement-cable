/* the cast. Every figure is jointed and drawn from numbers that ease toward a pose. */
const HERO_ART = '';   // set to 'hero/' to use idle, walk, talk and glance pictures from that folder in place of the drawn moth
const HERO_EXT = 'svg';
const look = { x: 640, y: 300 };                       // what everybody's eyes follow
const blink = seed => (now * .9 + seed * 1.7) % (3.1 + seed % 1.3) < .11;
const mouth = w => w === 'T' && V.gagged ? 0 : w === 'T' && (tied('gut') || tied('mind') || S.past?.includes('gut')) && !speaking && now % 11 < 1.3 ? Math.abs(Math.sin(now * 13)) : speaking === w ? .25 + Math.abs(Math.sin(now * 15 + 1) * Math.sin(now * 9.3)) * .75 : 0;
/* an eye that looks at a world point; ox, oy is where the eye is in the world */
function eye(c, x, y, r, ox, oy, { ry = r, white = '#fff8e6', pupil = INK, pr = .45, lid = 0, shut = false, flip = 1, lidCol = '#c9b8dd', lw = 2.500 } = {}) {
  if (shut) return line(c, `M${x - r} ${y}q${r} ${r * .7} ${r * 2} 0`, INK, 3);
  const p = new Path2D(); p.ellipse(x, y, r, ry, 0, 0, TAU); c.fillStyle = white; c.fill(p); const dx = (look.x - ox) * flip, dy = look.y - oy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 120);
  c.save(); c.clip(p); const px = x + dx / d * r * (1 - pr) * k, py = y + dy / d * ry * (1 - pr) * k; dot(c, px, py, r * pr, pupil); dot(c, px + r * .16, py - r * .2, r * .15, '#fff'); if (lid) { c.fillStyle = lidCol; c.fillRect(x - r * 1.2, y - ry * 1.1, r * 2.4, ry * 2.2 * lid); line(c, `M${x - r} ${y - ry * 1.1 + ry * 2.2 * lid}h${r * 2}`, INK, 2); } c.restore();
  c.strokeStyle = INK; c.lineWidth = lw; c.stroke(p);
}

/* ---------------- Osgood ---------------- */
const POSE = { // near hand (gesturing), far hand (holding Bev), lean, head tilt, wing spread, brow, eyelid
  idle: [[-26, -84], [58, -128], 0, 0, .06, 0, .12], walk: [[-10, -84], [60, -132], .07, .02, .16, 0, .1],
  chest: [[24, -150], [60, -134], -.04, -.1, .1, -.3, .3], sky: [[34, -304], [56, -138], -.07, -.16, .55, -.5, 0], preach: [[78, -206], [62, -150], .05, .05, .3, -.35, .05], shrug: [[-74, -168], [76, -160], -.03, .12, .24, -.6, .25], point: [[104, -186], [44, -118], .09, .02, .2, .35, .1],
  reach: [[98, -118], [30, -128], .2, .1, .14, -.2, 0], low: [[74, -34], [16, -112], .42, .16, .2, -.2, 0], up: [[72, -286], [42, -128], .06, -.22, .9, -.6, 0], hug: [[96, -232], [92, -210], .18, .1, .7, -.6, .1], stun: [[-50, -110], [66, -96], -.16, .3, .5, -.6, .45], sad: [[8, -78], [38, -96], .1, .26, 0, -.7, .4], stare: [[-24, -82], [54, -122], 0, .04, .05, -.15, 0], give: [[-22, -90], [112, -172], .12, .06, .1, -.5, .2],
};
const hero = { x: 560, y: GROUND, dir: 1, pose: 'idle', v: POSE.idle.flat().slice(), ph: 0, moving: 0, vx: 0, ant: 0, antV: 0, sw: 0, swV: 0, bev: true, bx: 0, by: 0, hx: 0, hy: 0, sq: 0, art: {} };
if (HERO_ART) for (const p of ['idle', 'walk', 'talk', 'glance']) { const i = new Image(); i.src = `${HERO_ART}${p}.${HERO_EXT}`; hero.art[p] = i; }
const TALKS = ['preach', 'chest', 'sky', 'shrug', 'point', 'preach', 'chest'];
function heroTick(dt) {
  const to = POSE[hero.moving > .1 ? 'walk' : hero.pose].flat(), k = hero.moving > .1 ? 14 : 9; hero.v = hero.v.map((a, i) => damp(a, to[i], k, dt));
  const acc = -hero.vx * .0032 * hero.dir - (hero.v[4]) * .3; hero.antV += ((acc - hero.ant) * 90 - hero.antV * 7) * dt; hero.ant += hero.antV * dt;
  hero.swV += ((-hero.vx * .0011 * hero.dir - hero.sw) * 60 - hero.swV * 3.2) * dt; hero.sw += hero.swV * dt; if (V.pull) hero.sw = damp(hero.sw, V.pull * hero.dir, 5, dt);
  hero.sq = damp(hero.sq, 0, 8, dt);
}
const WING = 'M4-6C-34-14-66 24-78 84C-84 118-70 136-52 126C-46 142-28 144-20 130C-10 142 8 138 10 120C18 70 20 20 4-6Z', WING2 = 'M0-4C-26-8-50 26-58 76C-62 106-50 122-36 112C-28 126-12 124-6 110C4 84 12 26 0-4Z';
function wing(c, col, col2, spot) { ink(c, WING, col, 10); line(c, 'M0 4C-20 40-34 80-40 122M2 6C-6 50-10 90-12 126M-4 4C-32 30-54 60-68 100', rgba('#2a1650', .35), 2.500); c.save(); c.clip(P(WING)); line(c, 'M-86 92C-60 108-30 112 16 98', col2, 12); c.restore(); if (spot) { dot(c, -42, 72, 17, INK); dot(c, -42, 72, 14.500, '#f7e7b8'); dot(c, -42, 72, 9, '#ff7d4d'); dot(c, -42, 72, 5, INK); dot(c, -44, 69, 1.800, '#fff'); } }
function drawBev(c, x, y, rot, dim = 0) { // origin at the handle
  const m = mouth('B'); at(c, x, y, c => {
    line(c, 'M-15 26C-16-6 16-6 15 26', INK, 8); line(c, 'M-15 26C-16-6 16-6 15 26', '#7d929b', 3.500); ink(c, 'M-20 22h40l-5-10h-30Z', '#12805c', 5); const g = new Path2D(); g.roundRect(-18, 23, 36, 44, 7); c.fillStyle = dim ? '#5d6a7a' : grad(c, 0, 22, 0, 68, '#fffbe0', '#ffd884'); c.fill(g); const lw4 = dim ? 0 : lowB(); if (lw4) { c.fillStyle = rgba('#7a5a4a', lw4 * .62); c.fill(g); } c.strokeStyle = INK; c.lineWidth = 3; c.stroke(g);
    const b = blink(4), l = .34 + lw4 * .5; [-8, 8].forEach((e, i) => { if (dim || b) line(c, `M${e - 4} 39h8`, INK, 3); else { dot(c, e, 39, 4, INK, 5); c.fillStyle = '#ffeeb4'; c.fillRect(e - 5, 32, 10, 5 + l * 6); line(c, `M${e - 6} ${37 + (i ? 1.5 : 0)}h12`, INK, 2.500); } });
    if (m) { dot(c, 0, 53, 6, INK, 2 + m * 5); dot(c, 0, 55 + m, 3, '#e0533d', m * 2.4); } else line(c, 'M-6 54q6-3 12 1', INK, 2.800);
    line(c, 'M-18 31h-3v28h3M18 31h3v28h-3', '#0b5a41', 3.500); ink(c, 'M-22 66h44l3 11h-50Z', '#12805c', 6); line(c, 'M-12 71h24', '#5fd6a4', 2.500);
  }, 1.06, rot);
}
function drawHero(c) {
  const v = hero.v, wk = hero.ph, mv = hero.moving, t = now, talkBob = speaking === 'O' ? Math.sin(t * 9) * 1.6 : 0, bob = mv ? Math.abs(Math.cos(wk)) * -7 * mv : Math.sin(t * 2) * 1.6, y0 = bob + talkBob;
  dot(c, hero.x, hero.y + 4, 62, 'rgba(12,6,34,.42)', 10);
  if (HERO_ART) { const p = hero.art[mv > .1 ? 'walk' : speaking === 'O' && Math.sin(t * 18) > 0 ? 'talk' : hero.pose === 'stare' ? 'glance' : 'idle']; at(c, hero.x, hero.y, c => { if (p?.complete && p.naturalWidth) c.drawImage(p, -104, -300, 208, 300); }, hero.dir, 0, 1); hero.hx = hero.x; hero.hy = hero.y - 320; hero.bx = hero.x + hero.dir * 70; hero.by = hero.y - 120; if (hero.bev) drawBev(c, hero.bx, hero.by, hero.sw); return; }
  c.save(); c.translate(hero.x, hero.y); c.scale(hero.dir * (1 + hero.sq * .12), 1 - hero.sq * .14); c.rotate(v[4] * .5);
  const hip = -92 + y0, sh = -186 + y0, fl = v[6] > .4 || V.wind ? Math.sin(t * 34) * .1 : Math.sin(t * 2.2) * .02, open = v[6] + fl + (V.wind || 0) * .5;
  // the tail belongs to a pike and has never been told
  at(c, -14, hip + 4, c => { const s = Math.sin(t * 2.600) * .16 + hero.sw * .8 + (speaking === 'T' ? Math.sin(t * 16) * .12 : 0); c.rotate(-.35 + s); ink(c, 'M6-13C-24-20-50-10-66 4L-98-18Q-90 8-104 32L-66 18C-44 28-16 26 8 13Z', '#2fa39a', 9); line(c, 'M-22-10q-6 12 0 26M-38-7q-6 11 0 24M-54 0q-4 6 0 13M-90-6l12 10M-94 20l14-10', '#1c6f74', 2.600); ink(c, 'M-18-14L-34-34L-44-10Z', '#ff8f4a', 4, 2.600); });
  // far wing and far leg
  at(c, 8, sh + 6, c => wing(c, '#6c5a8d', '#8f7bb4', 0), -.92, -open * 1.25 - .05, .98); at(c, -8, sh + 40, c => ink(c, WING2, '#8a76ab', 8), 1, open * .7);
  const leg = f => {
    const a = Math.sin(wk + (f ? Math.PI : 0)) * mv, l = Math.max(0, Math.cos(wk + (f ? Math.PI : 0))) * 24 * mv, x0 = f ? -13 : 15, fx = x0 + a * 40 + (mv ? 0 : f ? -6 : 9), fy = (f ? -20 : -8) - l;
    if (f) { const e = limb(c, x0, hip, fx, fy, 38, 40, 27, '#8f9bb0', -1, 27); at(c, e[2], e[3], c => { ink(c, 'M-18-12Q0-18 18-12L22 20H-22Z', '#8f9bb0', 8); [-11, 1, 13].forEach(x => ink(c, `M${x - 6} 20q0-11 6-11t6 11Z`, '#fff0d6', 0, 2.200)); line(c, 'M-15-6q14 5 28 0M-16 2q15 5 32 0', '#6f7b93', 2.200); }, 1, l * .008 - a * .1); }
    else { const e = limb(c, x0, hip, fx, fy, 46, 42, 7, '#ff7fa8', -1, 6); dot(c, e[0], e[1], 8, INK); dot(c, e[0], e[1], 5.500, '#ff9fbe'); at(c, e[2], e[3], c => { ink(c, 'M-4-4L4-4L30 8L16 6L18 12L6 7L-4 12L-3 6L-12 8Z', '#ff7fa8', 0, 2.600); }, 1, l * .014 - a * .12); }
  };
  leg(0);
  // far arm carries Bev
  const e0 = limb(c, 20, sh + 14, v[2] - 0, v[3] + y0, 46, 46, 15, '#8d7ab0', -1, 12);
  line(c, `M${lerp(e0[0], e0[2], .3)} ${lerp(e0[1], e0[3], .3) - 5}l0 10M${lerp(e0[0], e0[2], .6)} ${lerp(e0[1], e0[3], .6) - 5}l0 10`, '#4a4658', 6);
  // near wing, behind the vest
  at(c, -16, sh + 6, c => wing(c, '#a18fc4', '#cdbde6', 1), 1, open * 1.15 + .04);
  leg(1);
  // body: fluff, vest, strips
  at(c, 0, hip + 6, c => ink(c, fur(36, 17, 20, .22, 5), '#e8dcc0', 6, 3));
  c.save(); c.translate(0, y0);
  const vest = 'M-30-188C-10-198 14-198 30-186C36-150 40-118 36-84C12-76-16-76-38-84C-40-120-38-154-30-188Z'; ink(c, vest, '#d9e23c', 13); c.save(); c.clip(P(vest)); c.fillStyle = '#ff8a3c'; c.fillRect(-60, -148, 120, 17); c.fillRect(-60, -108, 120, 17); const gl = .72 + Math.sin(t * 1.3 + hero.x * .02) * .28; c.fillStyle = rgba('#ffffff', gl); c.fillRect(-60, -144, 120, 9); c.fillRect(-60, -104, 120, 9); c.fillStyle = '#ff8a3c'; c.fillRect(-26, -200, 9, 130); c.fillRect(20, -200, 9, 130); c.fillStyle = rgba('#ffffff', gl); c.fillRect(-24, -200, 5, 130); c.fillRect(22, -200, 5, 130); c.restore(); line(c, 'M6-190L7-138', INK, 2.500); [-172, -152].forEach(y => dot(c, 12, y, 2.600, INK));
  { const g = mouth('T'), gy = -104 + Math.sin(t * 2) * .8, o = 4 + g * 17, p = new Path2D(); p.moveTo(-23, gy); p.quadraticCurveTo(4, gy - 11 - o * .55, 32, gy - 2); p.quadraticCurveTo(6, gy + 10 + o, -23, gy); p.closePath(); c.fillStyle = '#3a0f2a'; c.fill(p); c.save(); c.clip(p); dot(c, 6, gy + 9 + o * .6, 17, '#ff6f91', 8); for (let i = 0; i < 8; i++) { ink(c, `M${-22 + i * 7} ${gy - 12 - o * .5}h7l-3.500 ${10 + i % 3 * 2 + o * .3}Z`, '#fff6df', 0, 1.600); if (i % 2) ink(c, `M${-20 + i * 7} ${gy + 12 + o}h7l-3.500-${9 + o * .3}Z`, '#fff6df', 0, 1.600); } c.restore(); c.strokeStyle = '#c9563a'; c.lineWidth = 9; c.stroke(p); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(p); if (V.gagged) { const b = V.gagged < 1 ? 0 : Math.max(0, Math.sin(t * 7)) * 5; ink(c, `M-40-116Q4 ${-130 - b} 40-114L38-90Q4 ${-80 + b} -40-92Z`, '#fff6df', 5, 3); [[-24, -106], [-6, -98], [10, -110], [26, -100]].forEach(q => dot(c, q[0], q[1], 4, '#e0533d')); ink(c, 'M-38-108L-58-122L-52-104L-60-90Z', '#fff6df', 3, 2.600); } if (g) puff(Math.random() < .2 ? 1 : 0, () => ({ x: hero.x + hero.dir * 20, y: hero.y - 96, vx: hero.dir * rnd(30, 120), vy: rnd(-60, 40), g: 300, life: .5, r: 2.500, col: '#bfe6a0' })); }
  at(c, -10, -160, c => { ibox(c, -13, -9, 27, 19, '#fff6df', 2, 0, 2); text(c, 'GUIDE', .5, 1, 8, '#b6422e'); }, 1, -.08); c.restore();
  c.save(); c.translate(3, sh + 4); ink(c, fur(37, 19, 20, .28, 11), '#f4e9cf', 7, 3); line(c, 'M-18-2l3 9M-4 2l1 10M12 1l0 9M24-3l-2 8', '#cdbb95', 2.200); c.restore();
  // head
  const hx = 8, hy = sh - 40, tilt = v[5] + (speaking === 'O' ? Math.sin(t * 6.5) * .045 : Math.sin(t * .9) * .015); c.save(); c.translate(hx, hy); c.rotate(tilt - v[4] * .3);
  const ant = (x, d, col) => { const a = hero.ant * 1.1 + (V.wind || 0) * -.5 + Math.sin(t * 1.9 + d) * .05, tx = x + Math.sin(a + d * .52) * 66, ty = -34 - Math.cos(a + d * .52) * 62, mx = x + d * 2, my = -74; const q = new Path2D(); q.moveTo(x, -32); q.quadraticCurveTo(mx, my, tx, ty); line(c, q, INK, 8); line(c, q, col, 4); for (let i = 3; i < 10; i++) { const u = i / 10, bx = (1 - u) ** 2 * x + 2 * u * (1 - u) * mx + u * u * tx, by = (1 - u) ** 2 * -32 + 2 * u * (1 - u) * my + u * u * ty, n = Math.sin(u * Math.PI) * 17 + 4; line(c, `M${bx.toFixed(1)} ${by.toFixed(1)}l${(-n * .8 + a * 8).toFixed(1)} ${(-n * .62).toFixed(1)}M${bx.toFixed(1)} ${by.toFixed(1)}l${(n * .9 + a * 8).toFixed(1)} ${(-n * .42).toFixed(1)}`, col, 2.600); } dot(c, tx, ty, 5, INK); dot(c, tx, ty, 3, '#ffd88a'); };
  { const q = 'M-14-34C-20-58-34-62-36-84M-23-56C-34-58-44-54-50-66M-33-72C-24-78-22-88-24-98M-36-84C-40-92-46-94-48-104'; line(c, q, INK, 14); line(c, q, '#b98a5a', 8); line(c, q, 'rgba(255,236,190,.4)', 2.500); at(c, -50, -64, c => { line(c, 'M0 0v12', INK, 2.500); ink(c, 'M-9 12H9V24H-9Z', '#fff6df', 0, 2); line(c, 'M-5 16h10M-5 20h6', '#c93f4e', 1.800); }, 1, Math.sin(t * 2.200) * .16 - tilt); } // somebody's antler, ticket still on
  ant(18, 1, '#6f5b98'); ink(c, fur(45, 41, 30, .11, 3), '#c3b2dc', 13, 3.200); line(c, 'M-34-12l9 4M-38 4l10 1M-32 18l9-3M-6-36l3 8M8-37l0 8', '#9a86bb', 2.600);
  dot(c, -6, 20, 9, rgba('#ff8d86', .5), 6); dot(c, 38, 18, 5, rgba('#ff8d86', .5), 5);
  const wx = hero.x + hero.dir * 10, wy = hero.y - 226, lid = clamp(v[8] + (V.woozy ? .25 : 0), 0, 1), bl = blink(1); const E = (x, r, ry) => { if (bl) { line(c, `M${x - r} -2q${r} 9 ${r * 2} 0`, INK, 3.500); return; } const p = new Path2D(); p.ellipse(x, -4, r, ry, 0, 0, TAU); c.fillStyle = '#241338'; c.fill(p); c.save(); c.clip(p); dot(c, x, 12, r * 1.1, rgba('#7a4fd0', .55), ry * .7); const dx = (look.x - wx) * hero.dir, dy = look.y - wy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160); if (V.woozy) { for (let i = 0; i < 3; i++) { c.strokeStyle = '#ffe9b0'; c.lineWidth = 2.500; c.beginPath(); c.arc(x, -4, 3 + i * 4.500, t * 6 + i, t * 6 + i + 4.200); c.stroke(); } } else { dot(c, x + dx / d * r * .42 * k, -5 + dy / d * ry * .42 * k, r * .42, '#fff3c4'); dot(c, x + dx / d * r * .42 * k + 6, -14 + dy / d * ry * .42 * k, r * .17, '#fff'); dot(c, x - r * .4, 5, 2, 'rgba(255,255,255,.8)'); } if (lid > .02) { c.fillStyle = '#b09dcd'; c.fillRect(x - r - 2, -4 - ry - 2, r * 2 + 4, ry * 2 * lid + 2); line(c, `M${x - r} ${-4 - ry + ry * 2 * lid}h${r * 2}`, INK, 3); } c.restore(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(p); };
  { const o = speaking === 'T' ? 1 : clamp(Math.sin(t * .62) * 6 - 5, 0, 1), p = new Path2D(`M6-33Q15 ${-33 - 9 * o} 24-33Q15 ${-33 + 7 * o} 6-33Z`); if (o > .08) { c.fillStyle = '#d8f27a'; c.fill(p); c.save(); c.clip(p); c.fillStyle = INK; c.fillRect(12 + Math.sin(t * 5) * 3, -34, 7, 3); c.restore(); } line(c, p, INK, 2.600); } // the spare eye keeps its own hours
  E(1, 17, 20); E(33, 12.500, 18); const br = v[7]; line(c, `M${-14} ${-30 + br * 5}q14 ${-7 - br * 3} 28 ${br * 11 + 2}`, '#5c4a80', 5); line(c, `M${25} ${-28 + br * 10}q9 -7 18 ${-br * 6 + 1}`, '#5c4a80', 5);
  const m = mouth('O'); if (m) { const p = new Path2D(); p.ellipse(21, 25, 8 + m * 4, 2 + m * 8, 0, 0, TAU); c.fillStyle = '#4a1c3c'; c.fill(p); c.save(); c.clip(p); dot(c, 22, 32, 7, '#ff7d78', 5); c.restore(); c.strokeStyle = INK; c.lineWidth = 2.800; c.stroke(p); } else line(c, hero.pose === 'sad' ? 'M12 28q10-7 18 0' : hero.pose === 'stun' ? 'M10 25q5-6 10 0t10 0' : 'M11 23q10 8 20 0', INK, 3.200);
  c.restore();
  // near arm on top
  const h = limb(c, -18, sh + 16, v[0], v[1] + y0 + (speaking === 'O' ? Math.sin(t * 8.500) * 5 : 0), 48, 48, 16, '#a996cb', v[1] < -200 ? 1 : v[0] < -40 ? 1 : -1, 13), paw = (x, y, a, col) => at(c, x, y, c => { ink(c, 'M-7-8C2-12 12-11 15-7C20-6 20-1 16 0C20 2 18 7 13 7C8 11-4 10-7 7Z', col, 4, 2.800); ink(c, 'M1-8C2-15 9-15 9-9Z', col, 0, 2.500); }, 1, a);
  at(c, h[2], h[3], c => { const o = (speaking === 'O' ? Math.abs(Math.sin(t * 8)) * .4 : Math.max(0, Math.sin(t * 1.500) - .8) * 1.600) + .08; at(c, 6, 5, c => ink(c, 'M-8-4C6-6 28-2 40 14C26 14 6 16-6 8Z', '#d8432f', 5), 1, o * .7); at(c, 4, -3, c => { ink(c, 'M-10 6C-16-16 8-28 28-22C42-18 50-6 52 6C42 0 34 0 26 3C14 8 0 12-10 6Z', '#f0583c', 9); line(c, 'M24 1l3-5M33 0l2-4M42 1l1-4', INK, 2.200); dot(c, 6, -10, 3, '#ff9a7c'); dot(c, 17, -14, 2.200, '#ff9a7c'); }, 1, -o * .6); dot(c, -5, 2, 9, INK); dot(c, -5, 2, 6.500, '#c93a28'); }, 1, h[4]); const bs = [e0[2] + 4, e0[3] + 4], m2 = c.getTransform(); if (hero.bev) { c.save(); c.translate(...bs); c.rotate(-v[4] * .5); c.scale(hero.dir, 1); drawBev(c, 0, 0, hero.sw * hero.dir + (speaking === 'B' ? Math.sin(t * 14) * .05 : 0)); c.restore(); } paw(e0[2], e0[3], 0, '#4a4658'); line(c, `M${e0[2] + 4} ${e0[3] - 9}v-6M${e0[2] + 10} ${e0[3] - 8}l2-6M${e0[2] + 15} ${e0[3] - 5}l5-4`, INK, 3);
  c.restore(); const w = new DOMPoint(bs[0], bs[1]).matrixTransform(cam.m.inverse().multiply(m2)); hero.bx = w.x; hero.by = w.y; hero.hx = hero.x + hero.dir * (10 + v[4] * 90); hero.hy = hero.y + sh - 112;
}

/* ---------------- Dennis: sits, runs, leans, floats ---------------- */
const den = { x: 1176, y: 512, mode: 'sit', dir: -1, ph: 0, puff: 0 };
function drawDennis(c) {
  const t = now, m = den.mode, fl = m === 'float', sob = m === 'sit' && !V.den ? Math.max(0, Math.sin(t * 2.3)) * 3 : 0, talk = speaking === 'D', y = den.y + sob + (fl ? Math.sin(t * 1.1) * 9 : 0), x = den.x + (fl ? Math.sin(t * .7) * 14 : 0), k = 1 + den.puff * .34;
  if (fl) { const q = new Path2D(); q.moveTo(x, y - 74); q.bezierCurveTo(x - 30, y + 60, 470, 250, 428, 352); line(c, q, INK, 6); line(c, q, '#e0533d', 3); }
  if (!fl) dot(c, x + (m === 'sit' ? 10 * den.dir : 0), GROUND + 3, 48, 'rgba(12,6,34,.35)', 8);
  c.save(); c.translate(x, y); c.rotate(fl ? Math.sin(t * .9) * .09 : 0); c.scale(den.dir, 1); const bare = S.f.talked, cuff = (x, y, a, col) => { if (!bare) at(c, x, y, c => ink(c, 'M-9-6L8-6C22-5 28 3 27 10L-10 10Z', '#14121c', 4), 1, a); else at(c, x, y, c => { ink(c, 'M-9-5h18l3 9h-24Z', col, 3); dot(c, 0, 4, 9, '#0c0a14', 3); }, 1, a); };
  const L = (f) => { const col = f ? '#3a3b52' : '#2b2c40', x0 = f ? -10 : 9; if (m === 'sit') { const e = limb(c, x0, 0, x0 + 34 + (f ? 0 : 8), GROUND - 512 - 12 - sob, 40, 48, 17, col, -1, 14); cuff(e[2], e[3], 0, col); } else if (fl) { const s = Math.sin(t * 1.6 + f * 2) * 9, e = limb(c, x0, 0, x0 + s, 62, 34, 32, 17, col, 1, 13); cuff(e[2], e[3] + 4, s * .02, col); } else { const a = Math.sin(den.ph + f * Math.PI) * (m === 'run' ? 1 : 0), l = Math.max(0, Math.cos(den.ph + f * Math.PI)) * (m === 'run' ? 26 : 0), e = limb(c, x0, 0, x0 + a * 40 + (m === 'run' ? 0 : f ? -4 : 5), GROUND - den.y - 10 - l, 42, 40, 17, col, -1, 14); cuff(e[2], e[3], 0, col); } };
  L(0); const run = m === 'run' ? Math.sin(den.ph) * 40 : 0, arm = f => { const s = f ? -26 * k : 24 * k, h = fl ? [s * 2.900, -96 + Math.sin(t * 2 + f) * 14] : m === 'sit' ? (talk ? (f ? [34, -60 + Math.sin(t * 7) * 8] : [44, -20]) : f ? [30, -116] : [26, -112]) : m === 'run' ? [f ? 40 - run : 50 + run, -96] : f ? [-34, -22] : [52, -70 + Math.sin(t * 3) * 3], e = limb(c, s, -82, h[0], h[1] - sob, 38, 36, 15, f ? '#3a3b52' : '#2b2c40', f ? 1 : -1, 13); dot(c, e[2], e[3], 10.500, INK); dot(c, e[2], e[3], 8, '#d99e78'); }; arm(0);
  const p = new Path2D(); p.moveTo(-20, -96); p.quadraticCurveTo(-46 * k, -92, -38 * k, -44); p.quadraticCurveTo(-34 * k, 6, -20, 8); p.lineTo(20, 8); p.quadraticCurveTo(34 * k, 6, 38 * k, -44); p.quadraticCurveTo(46 * k, -92, 20, -96); p.closePath(); ink(c, p, '#33344a', 11); L(1);
  ink(c, 'M-12-98L14-98L6-36Z', '#fff8ea', 3, 2.500); line(c, 'M-16-98L4-34M18-98L5-34', '#1e1f30', 5); [-66, -52].forEach(y => dot(c, 3, y, 2.200, INK)); ink(c, 'M2-90L-14-99L-14-80ZM2-90L18-99L18-80Z', '#e0533d', 3, 2.500); dot(c, 2, -90, 4, '#a83224'); dot(c, -24 * k, -72, 7, '#fff3e0'); dot(c, -24 * k, -72, 3.500, '#ffc8b8');
  at(c, 2, -128, c => { const up = fl || m === 'stand'; ink(c, 'M-8 14h18l1 18q-10 6-20 0Z', '#c98a66', 0); ink(c, 'M-27-10C-28-40 28-42 29-8C31 14 16 28 2 28C-14 28-27 12-27-10Z', '#dda27c', 9); ink(c, 'M-30-6C-38-44-6-56 12-46C34-46 38-22 30-8C26-20 14-27 2-27C-8-26-18-22-22-4Z', '#6b3f2a', 6); ink(c, 'M8-44C12-58 26-56 24-46Z', '#6b3f2a', 0, 2.500); dot(c, -27, -1, 6, INK, 8); dot(c, -27, -1, 4, '#dda27c', 6);
    const cry = m === 'sit'; [3, 19].forEach((x, i) => { if (blink(2) || up && !talk && fl) line(c, `M${x - 5}-4q5-6 10 0`, INK, 3); else eye(c, x, -4, 6.500, den.x, den.y - 130, { flip: den.dir, pr: .5, lw: 2 }); line(c, up ? `M${x - 6}-16q6-6 12-1` : i ? `M${x - 5}-18l11 5` : `M${x - 7}-13l11-6`, '#4a2a1c', 3.500); }); ink(c, 'M12 2C20 4 20 11 12 11', '#d08f6a', 0, 2.500);
    const o = mouth('D'); if (o) { dot(c, 10, 18, 7, INK, 2 + o * 5); dot(c, 11, 20 + o, 4, '#e8776a', o * 2.600); } else line(c, up ? 'M2 15q8 9 16 0' : 'M3 20q7-7 14 0', INK, 3); if (cry) { const q = (t * .8) % 1; dot(c, 2, 4 + q * 20, 3, rgba('#9fe4ff', 1 - q), 4.500); dot(c, 21, 4 + ((q + .5) % 1) * 18, 2.600, rgba('#9fe4ff', 1 - (q + .5) % 1), 4); } dot(c, 0, 9, 5, 'rgba(230,90,80,.3)', 4); dot(c, 23, 9, 4, 'rgba(230,90,80,.3)', 4); }, 1.04, m === 'sit' && !talk ? .2 + sob * .02 : Math.sin(t * 1.4) * .04);
  arm(1); c.restore(); den.hx = x; den.hy = y - 172;
}

/* ---------------- the hand dryer ---------------- */
function drawDryer(c) {
  const t = now, on = V.blow || speaking === 'H', y = S.f.wed || V.dryerOn; at(c, 428 + (on ? Math.sin(t * 60) * 1.500 : 0), 396, c => {
    ibox(c, -40, -40, 80, 70, '#e6edf2', 15, 11); line(c, 'M-26-32h40', 'rgba(255,255,255,.95)', 5); ink(c, 'M-18 28h36l-5 17h-26Z', '#8fa3b0', 5); dot(c, 0, 45, 12, '#1b1430', 4); [-15, 15].forEach((e, i) => eye(c, e, -10, 9.500, 428, 390, { shut: blink(5), pr: .5, lid: y ? .1 : .38, lidCol: '#c9d4dc' }));
    dot(c, -25, 6, 6, 'rgba(255,120,120,.55)', 4); dot(c, 25, 6, 6, 'rgba(255,120,120,.55)', 4); const o = on ? .6 + Math.sin(t * 40) * .2 : 0; if (o) dot(c, 0, 13, 9, INK, 9 * o); else line(c, y ? 'M-9 10q9 9 18 0' : 'M-7 13h14', INK, 3.200); dot(c, 31, -31, 3, on ? '#ff5a3c' : '#5b6b78'); if (S.f.wed) { ink(c, 'M0-42L-20-55L-18-33ZM0-42L20-55L18-33Z', '#e0533d', 4, 2.600); dot(c, 0, -43, 5, '#a83224'); }
  }, 1, on ? Math.sin(t * 44) * .02 : 0); if (on && Math.random() < .7) puff(1, () => ({ x: 428 + rnd(-8, 8), y: 446, vx: rnd(-50, 50), vy: rnd(200, 330), life: .4, r: 3, kind: 'line', col: 'rgba(255,240,214,.8)', lit: true }));
}

/* ---------------- the vending machine ---------------- */
function drawMachine(c) {
  const t = now, cool = S.f.cool, rich = S.subs.includes('machine') || V.rich, m = mouth('V'), hot = !cool, wob = hot ? Math.sin(t * 5) * .009 : 0, sq = m * .02 + (V.jolt || 0); dot(c, 882, GROUND + 3, 108, 'rgba(12,6,34,.45)', 11);
  at(c, 880, GROUND, c => {
    ibox(c, -88, -8, 22, 10, '#271c33', 2); ibox(c, 64, -8, 22, 10, '#271c33', 2); ibox(c, -96, -312, 192, 306, hot ? '#e8492f' : '#d9432f', 16, 20, 3.500); line(c, 'M-84-298h120', 'rgba(255,255,255,.35)', 5);
    ibox(c, -84, -300, 168, 58, hot ? '#ffce73' : '#c8f4ff', 9, 0);
    [-38, 38].forEach((e, i) => { eye(c, e, -270, 21, 880 + e, 300, { shut: blink(6), pr: .42, lid: hot ? .4 : rich ? .34 : 0, lidCol: hot ? '#e8a04a' : '#8fcfe0' }); line(c, hot ? (i ? `M${e - 18}-298l34 10` : `M${e - 16}-288l34-10`) : `M${e - 16}-297q16-6 32 0`, INK, 5); }); if (hot) { const q = (t * .6) % 1; dot(c, 72, -276 + q * 40, 5, rgba('#9fe4ff', 1 - q), 7); } if (rich) { c.strokeStyle = '#ffd35a'; c.lineWidth = 5; c.beginPath(); c.arc(38, -270, 27, 0, TAU); c.stroke(); line(c, 'M62-258q12 44-2 80', '#ffd35a', 2.500); }
    ibox(c, -82, -232, 122, 142, '#221a35', 7, 0); c.save(); const g = new Path2D(); g.roundRect(-79, -229, 116, 136, 5); c.clip(g); c.fillStyle = grad(c, 0, -230, 0, -92, hot ? '#ffa65c' : '#a9ecf7', hot ? '#d9562e' : '#4fa6c4'); c.fillRect(-90, -240, 150, 160);
    for (let r = 0; r < 3; r++) { for (let i = 0; i < 4; i++) { const x = -64 + i * 27, y = -196 + r * 44, k = (r * 4 + i) % 5, d = hot ? Math.sin(t * 2 + i + r) * 1.500 : 0, col = ['#7b4bd1', '#ffd35a', '#1fa67a', '#ff6fa0', '#f7efd8'][k]; if (r === 2 && hot) { dot(c, x, y + 8, 14, '#5b2a1c', 6); continue; } if (k === 1 || k === 4) ink(c, `M${x - 10} ${y - 17 + d}l5 3l5-3l5 3l5-3v32h-20Z`, col, 4, 2); else if (k === 2) ibox(c, x - 8, y - 18 + d, 16, 32, col, 5, 4, 2); else ibox(c, x - 11, y - 10 + d, 22, 24, col, 3, 4, 2); dot(c, x, y - 1 + d, 4, 'rgba(255,255,255,.75)'); } line(c, `M-84 ${-179 + r * 44}h130`, 'rgba(27,20,48,.75)', 4); } c.fillStyle = 'rgba(255,255,255,.2)'; c.fill(P('M-60-235h26l-52 150h-26Z')); c.fill(P('M-22-235h10l-52 150h-10Z')); if (cool) { c.fillStyle = 'rgba(236,252,255,.9)'; c.fill(P('M-90-240h140v26l-12 14l-8-12l-12 22l-14-24l-12 16l-12-20l-16 28l-14-26l-14 14l-14-12ZM-90-84v-22l16-6l12 8l18-12l16 10l20-8l18 8l16-10l24 12v20Z')); } c.restore();
    ibox(c, 50, -228, 34, 48, '#f4ecd8', 4, 0, 2.600); for (let i = 0; i < 9; i++) box(c, 55 + i % 3 * 9, -222 + (i / 3 | 0) * 9, 6, 6, i === 4 ? '#e0533d' : '#8b8fa8', 1); box(c, 55, -194, 24, 8, cool ? '#3bffb0' : '#ff5a3c', 1); ibox(c, 58, -168, 18, 28, '#cdb9a0', 3, 0, 2.600); box(c, 65, -162, 4, 15, INK); ink(c, 'M52-128h30v12h-30Z', '#8e2a1e', 0, 2.500);
    const o = 6 + m * 24; ibox(c, -70, -74, 140, 50, '#4a1420', 10, 0, 3.200); c.save(); const f = new Path2D(); f.roundRect(-67, -71, 134, 44, 8); c.clip(f); dot(c, 0, -22, 40, '#ff7d78', 16 * (m ? 1 : .5)); for (let i = 0; i < 7; i++) box(c, -62 + i * 18, -72, 15, 10, '#fff6df', 2); c.fillStyle = hot ? '#9c3322' : '#a93624'; c.fillRect(-70, -72 + 0, 140, 44 - o); line(c, `M-50 ${-34 - o * .9}h100`, 'rgba(255,255,255,.25)', 3); c.restore();
    if (S.helped.includes('machine')) { [-38, 38].forEach((e, i) => { const q = (t * .7 + i * .4) % 1; box(c, e - 6, -250, 11, 118 + (i ? 20 : 0), '#ff9d2e', 5); box(c, e - 3, -250, 3, 100, '#ffc875', 2); dot(c, e, -132 + q * 118, 6, '#ff9d2e', 9); }); }
    if (rich) at(c, -14, -314, c => { ink(c, 'M-44 0L-38-76Q0-90 38-76L44 0Z', '#2c2440', 12); box(c, -42, -22, 84, 14, '#d9a93c'); ink(c, 'M-72 2Q0-20 72 2Q0 20-72 2Z', '#3a3052', 6); }, 1, -.07 + Math.sin(t * 1.500) * .015);
  }, 1 + sq * .5, wob, 1 - sq);
}

/* ---------------- Maureen ---------------- */
function drawMaureen(c) {
  const t = now, miss = S.helped.includes('maureen'), m = mouth('M'), wed = S.subs.includes('maureen') || V.sash, talk = speaking === 'M', knit = talk ? 0 : Math.sin(t * 6); at(c, 1796, 462 + Math.sin(t * 1.8) * 1.200, c => {
    ink(c, 'M-60 6C-62-44-34-62 0-62C34-62 62-44 60 6Z', '#177a5c', 15); line(c, 'M-44-20l12 10l12-10l12 10l12-10l12 10l12-10l12 10l12-10', '#49b88d', 4); ink(c, 'M-18-62L0-36L18-62Z', '#fff3dc', 4, 2.500); [-24, 24].forEach((x, i) => dot(c, x * .7, -52 + Math.abs(i) * 0, 4, '#ffe08a')); if (wed) { c.save(); c.clip(P('M-60 6C-62-44-34-62 0-62C34-62 62-44 60 6Z')); line(c, 'M-46-58L52 14', INK, 25); line(c, 'M-46-58L52 14', '#ff9fc0', 20); at(c, 2, -22, c => text(c, S.subs.includes('maureen') ? 'MISSUS' : 'MISS', 0, 0, 14, '#8c1f4b'), 1, .63); c.restore(); }
    at(c, 0, -92, c => { ink(c, 'M-10 14h20v22h-20Z', '#845239', 0); dot(c, 3, -52, 23, INK, 21); dot(c, 3, -52, 20, '#e6e1ea', 18); line(c, 'M-10-58q14-10 26 2M-8-48q12-6 22 2', '#b9b1c4', 3); ink(c, 'M-31-2C-32-40 32-40 31-2C31 24 14 36 0 36C-14 36-31 24-31-2Z', '#9a6246', 9); ink(c, 'M-34 4C-46-40-20-48 2-46C28-48 46-34 34 4C32-14 20-24 2-25C-16-24-30-14-34 4Z', '#efeaf2', 6); line(c, 'M12-66l26-20M-6-66l-22-22', '#ffb04a', 4); dot(c, 38, -86, 4, '#e0533d'); dot(c, -28, -88, 4, '#e0533d');
      [-13, 13].forEach(e => { eye(c, e, 0, 8, 1796 + e, 370, { shut: blink(8), pr: .52, lid: miss ? .15 : .48, lidCol: '#80503a', lw: 2 }); c.strokeStyle = '#ffd35a'; c.lineWidth = 3; c.beginPath(); c.arc(e, 1, 12, 0, TAU); c.stroke(); }); line(c, 'M-1 0h2M-25-2l-7-3M25-2l7-3', '#ffd35a', 3); line(c, miss ? 'M-21-17l12-5M21-17l-12-5' : 'M-22-18h14M8-18h14', '#d8d0dd', 4); line(c, 'M-2 6q6 5 1 9', '#6d402b', 2.600);
      if (m) { dot(c, 0, 24, 8, INK, 2 + m * 6); dot(c, 0, 26 + m, 5, '#e8776a', m * 3); } else line(c, miss ? 'M-7 25q7-5 14 0' : 'M-8 23h16', INK, 3.200); if (miss) { const q = (t * .6) % 1; dot(c, -13, 12 + q * 22, 3, rgba('#9fe4ff', 1 - q), 4.500); dot(c, 14, 12 + ((q + .5) % 1) * 22, 3, rgba('#9fe4ff', 1 - (q + .5) % 1), 4.500); } }, 1, talk ? Math.sin(t * 5) * .05 : miss ? -.08 : 0);
    [-1, 1].forEach(s => { const h = limb(c, s * 46, -34, s * (talk && s > 0 ? 50 : 17), talk && s > 0 ? -66 + Math.sin(t * 8) * 6 : -8 + knit * 3 * s, 30, 34, 17, '#1f8f6d', s, 15); dot(c, h[2], h[3], 9.500, INK); dot(c, h[2], h[3], 7, '#9a6246'); }); if (!talk) { line(c, `M${-20 + knit * 3}-12L18 ${-26 - knit * 3}M${20 - knit * 3}-12L-16 ${-26 + knit * 3}`, '#ffd9a0', 3.500); ink(c, 'M-14-10h28l3 16h-34Z', '#e0533d', 4, 2.500); line(c, 'M-10-4h20M-11 1h22', '#ff9d86', 2); }
  }, 1.06);
}

/* ---------------- the moon ---------------- */
const moon = { x: 0, y: 0, s: 1, job: 0, hide: 0 };
/* a joke, running */
let gag = { x: -9999, dir: 1, on: 0, next: 0 };
function gagBody(c, p) {
  const o = Math.abs(Math.sin(p * 1.700)) * .5; [0, 1].forEach(i => { const a = p + i * Math.PI, fx = Math.sin(a) * 17, fy = -Math.max(0, Math.cos(a)) * 13, e = limb(c, i * 12 - 6, -28, fx + i * 4, fy - 6, 14, 14, 6, '#ffb9a0', -1, 5); ink(c, `M${e[2] - 7} ${e[3] - 5}h11q9 3 10 10h-21Z`, i ? '#53d0b2' : '#ffd35a', 3, 2.500); });
  c.save(); c.translate(0, -48); at(c, -20, 2, c => { at(c, 0, 0, c => teeth(c, -1), 1, -o); at(c, 0, 4, c => teeth(c, 1), 1, o * .5); }); ink(c, `M-20-6Q-44-${(8 + Math.sin(p * 2) * 8).toFixed(1)} -56 2Q-46 8-40 18Q-30 6-18 8Z`, '#fff6df', 4, 2.600); dot(c, -36, 2, 3.500, '#e0533d'); dot(c, -28, 5, 2.500, '#e0533d'); eye(c, 2, -26, 8, 9999, 0, {}); eye(c, 18, -26, 8, 9999, 0, {}); c.restore();
}
function teeth(c, d) { const y = d < 0 ? -20 : 0; ibox(c, 0, y, 46, 20, '#ff6f91', 8, 5, 3); for (let i = 0; i < 5; i++) ibox(c, 4 + i * 8, d < 0 ? -9 : -3, 8, 12, '#fffdf0', 2, 0, 2); }
function gagTick(dt) {
  const ok = S.f.talked && !S.f.gagGot && !S.f.paid && !mode && !over && !titled && !ended; if (!ok) { gag.on = 0; gag.x = -9999; gag.next = now + 5; return; }
  if (!gag.on) { if (now > gag.next && !busy) gagRun(); return; } if (busy && S.f.gagHold) return; gag.x += gag.dir * dt * (VW < 800 ? 170 : 240); gag.p = (gag.p || 0) + dt * 15; if (Math.abs(gag.x - cam.x) > VW / 2 + 260) { gag.on = 0; gag.x = -9999; gag.next = now + 13; }
}
function gagRun() { gag.on = 1; gag.dir = Math.random() < .5 ? 1 : -1; gag.x = cam.x - gag.dir * (VW / 2 + 60); sfx('boing'); }
const drawGag = c => { if (gag.on) { dot(c, gag.x, GROUND + 18, 26, 'rgba(12,6,34,.4)', 5); at(c, gag.x, GROUND + 16 - Math.abs(Math.sin((gag.p || 0))) * 9, c => { c.scale(gag.dir, 1); gagBody(c, gag.p || 0); }, 1.150); } };
const stain = (c, x, y, r = 17) => { c.save(); c.strokeStyle = 'rgba(122,66,28,.62)'; c.lineWidth = r * .2; c.beginPath(); c.arc(x, y, r, .4, 5.900); c.stroke(); c.lineWidth = r * .08; c.beginPath(); c.arc(x + 1, y, r * .8, 2, 7); c.stroke(); dot(c, x + r * 1.200, y + r * .7, r * .12, 'rgba(122,66,28,.6)'); c.restore(); };
function drawMoon(c) {
  const t = now, awake = moon.job || V.moon, s = moon.s; at(c, moon.x, moon.y, c => {
    dot(c, 0, 0, 65, INK); dot(c, 0, 0, 62, '#fff0bd'); c.save(); c.beginPath(); c.arc(0, 0, 62, 0, TAU); c.clip(); dot(c, 26, 10, 74, 'rgba(214,160,92,.0)'); c.fillStyle = 'rgba(203,140,96,.42)'; c.beginPath(); c.arc(0, 0, 64, 0, TAU); c.arc(-17, -11, 62, 0, TAU, true); c.fill('evenodd'); [[-36, 24, 9], [34, -34, 12], [-20, -44, 6], [42, 20, 6], [8, 46, 8]].forEach(q => { dot(c, q[0], q[1], q[2], '#e8cd8e', q[2] * .85); dot(c, q[0] - 1.500, q[1] - 1.500, q[2] * .74, '#f3dda2', q[2] * .6); }); stain(c, 30, 34, 15); c.restore();
    if (!awake) { [-19, 17].forEach(x => line(c, `M${x - 11}-4q11 10 22 0`, INK, 4)); line(c, 'M-8 24q8 5 16-1', INK, 3.500); if (Math.random() < .012) puff(1, () => ({ x: moon.x + 50, y: moon.y - 40, vx: 14, vy: -20, life: 2.600, r: 26, kind: 'z', ch: 'z', col: '#fff0bd', vr: 0, rot: 0, sky: 1 })); }
    else { [-19, 17].forEach(x => eye(c, x, -4, 12, moon.x, moon.y, { shut: blink(9), pr: .5, lid: moon.job ? .42 : 0, lidCol: '#f0d596' })); line(c, moon.job ? 'M-12 26q12 6 24-2' : 'M0 0', INK, 3.500); if (!moon.job) dot(c, 0, 28, 8, INK, 10 + Math.sin(t * 9) * 2); }
    if (moon.job) { ink(c, 'M-52-34C-46-84 46-84 52-34Z', '#ffb32e', 12); ink(c, 'M-68-32Q0-52 68-32Q0-20-68-32Z', '#ffc95c', 6); line(c, 'M-8-72q-6 18-6 32M10-72q6 18 6 32', '#d98a14', 4); dot(c, 1, -52, 9, INK); dot(c, 1, -52, 6.500, '#fff8d0'); }
  }, s, Math.sin(t * .8) * .04);
  if (moon.hide > .01) { c.save(); c.globalAlpha = moon.hide; [[-46, 34, 34], [-6, 22, 44], [44, 34, 34], [10, 48, 40]].forEach(q => dot(c, moon.x + q[0] - (1 - moon.hide) * 120, moon.y + q[1], q[2], '#6f9fb8')); [[-46, 26, 24], [-6, 14, 32], [44, 26, 22]].forEach(q => dot(c, moon.x + q[0] - (1 - moon.hide) * 120, moon.y + q[1], q[2], '#8fbccd')); c.restore(); }
}

/* ---------------- the Grandfather Clause ---------------- */
function drawClause(c, x, y, k = 1, who = 'G') {
  const t = now, m = mouth(who), tap = Math.max(0, Math.sin(t * 5)) * .25; dot(c, x, y + 3, 44 * k, 'rgba(12,6,34,.4)', 7 * k); at(c, x, y, c => {
    [-1, 1].forEach(s => { line(c, `M${s * 16}-24V-8`, INK, 13); line(c, `M${s * 16}-24V-8`, '#6b7a86', 8); at(c, s * 16, -6, c => ink(c, 'M-11-8Q0-13 9-8L22-3Q26 6 20 8L-12 8Z', '#a03a5c', 4, 2.600), 1, s > 0 ? -tap : 0); });
    ibox(c, -40, -138, 80, 116, '#8a5230', 5, 9); ibox(c, -31, -129, 62, 98, '#fff4d8', 2, 5, 2.500); line(c, 'M-22-120h44M-22-113h30', '#b7a67c', 3); line(c, 'M-20-48h40M-20-41h26', '#b7a67c', 2.500); [-13, 13].forEach(e => { eye(c, e, -94, 7.500, x + e, y - 94, { shut: blink(10), pr: .5, lid: .45, lidCol: '#ead9ae', lw: 2 }); line(c, e < 0 ? `M${e - 10}-107q9-7 19 1` : `M${e - 9}-106q10-8 19-1`, '#e9e4da', 7); line(c, e < 0 ? `M${e - 10}-107q9-7 19 1` : `M${e - 9}-106q10-8 19-1`, '#b9b1a4', 2); }); if (m) dot(c, 0, -62, 9, INK, 3 + m * 6);
    at(c, 0, -72 - m * 3, c => ink(c, 'M0-6C-12-14-28-6-36 8C-24 12-8 12 0 4C8 12 24 12 36 8C28-6 12-14 0-6Z', '#f1ece2', 5, 2.600)); const h = limb(c, 40, -84, 58, -52, 24, 24, 10, '#7a6aa0', 1); line(c, `M${h[2]} ${h[3] - 6}q10-14 18-4M${h[2]} ${h[3] - 4}L58 0`, INK, 8); line(c, `M${h[2]} ${h[3] - 6}q10-14 18-4M${h[2]} ${h[3] - 4}L58 0`, '#b9713c', 4); dot(c, h[2], h[3], 7, INK); dot(c, h[2], h[3], 5, '#fff4d8');
  }, k, Math.sin(t * 1.300) * .025);
}
