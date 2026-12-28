/* the town of Little Haste, painted at night */
const tri = (c, a, col) => F(c, 'M' + a.map(p => p.join(' ')).join('L') + 'Z', col);
const poly = (a, close = true) => new Path2D('M' + a.map(p => p.map(n => +n.toFixed(1)).join(' ')).join('L') + (close ? 'Z' : ''));
function stars(c, n, h, seed, col = '#fff', skip) { const r = seeded(seed); for (let i = 0; i < n; i++) { c.globalAlpha = .3 + r() * .7; const x = r() * W, y = r() * h, k = .8 + r() * 1.6; if (!skip || x > 720) O(c, x, y, k, col) } c.globalAlpha = 1 }
function hills(c, y, cols, seed) { const r = seeded(seed); cols.forEach((col, j) => { let d = `M0 ${H}L0 ${y + j * 34}`; for (let x = 0; x < W; x += 320) d += `C${x + 90} ${(y + j * 34 - 30 - r() * 60).toFixed()} ${x + 210} ${(y + j * 34 + r() * 40).toFixed()} ${x + 320} ${(y + j * 34 - r() * 20).toFixed()}`; F(c, d + `L${W} ${H}Z`, col) }) }
function gear(c, x, y, r, n, col, rot = 0, hub = '#5a3420') {
  c.save(); c.translate(x, y); c.rotate(rot); const p = new Path2D(), t = r * .13; for (let i = 0; i < n; i++) { const a = i / n * TAU, w = TAU / n; [[0, r - t], [.12, r], [.42, r], [.54, r - t]].forEach(([q, R0], j) => { const X = Math.cos(a + q * w) * R0, Y = Math.sin(a + q * w) * R0; i || j ? p.lineTo(X, Y) : p.moveTo(X, Y) }) } p.closePath();
  const spokes = r > 50 ? 5 : 0; if (spokes) { p.arc(0, 0, r * .72, 0, TAU, true) } c.fillStyle = col; c.fill(p, 'evenodd'); if (spokes) { for (let i = 0; i < spokes; i++) { c.rotate(TAU / spokes); R(c, 0, -r * .06, r * .78, r * .12, col) } } c.strokeStyle = 'rgba(255,236,190,.3)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r * .84, 3.4, 5.2); c.stroke(); O(c, 0, 0, r * .2, col); O(c, 0, 0, r * .11, hub); c.restore();
}
function clockFace(c, x, y, r, h, m, o = {}) {
  O(c, x, y, r + r * .1, o.rim || '#c9962c'); O(c, x, y, r, o.face || '#fff3cf'); for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, big = i % 5 === 0; c.save(); c.translate(x, y); c.rotate(a); R(c, -(big ? r * .025 : r * .008), -r * .94, big ? r * .05 : r * .016, big ? r * .14 : r * .06, o.ink || INK); c.restore() }
  const hand = (a, l, w, col) => { c.save(); c.translate(x, y); c.rotate(a * TAU); F(c, new Path2D(`M${-w} ${r * .14}L${-w * .6} ${-l * .7}L0 ${-l}L${w * .6} ${-l * .7}L${w} ${r * .14}Z`), col); c.restore() }; hand(h / 12 + m / 720, r * .56, r * .055, o.ink || INK); hand(m / 60, r * .84, r * .035, o.ink || INK); O(c, x, y, r * .06, '#c8452f');
}
const windows = (c, x, y, nx, ny, dx, dy, w, h, seed, on = .3) => { const r = seeded(seed); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const l = r() < on, X = x + i * dx, Y = y + j * dy; R(c, X - 4, Y - 4, w + 8, h + 8, 'rgba(20,20,50,.5)', 2); R(c, X, Y, w, h, l ? '#ffd98a' : '#33406f'); if (l) glow(c, X + w / 2, Y + h / 2, w * 1.7, 'rgba(255,210,120,.35)'); R(c, X + w / 2 - 1.5, Y, 3, h, 'rgba(20,20,50,.45)'); R(c, X, Y + h * .45, w, 3, 'rgba(20,20,50,.45)') } };
function shop(c, x, y, w, h, col, sign, aw, seed, roof) {
  R(c, x, y - h, w, h, col); c.fillStyle = 'rgba(15,15,45,.18)'; c.fillRect(x + w * .8, y - h, w * .2, h); for (let i = 0; i < h / 22; i++) R(c, x, y - h + i * 22, w, 1.5, 'rgba(15,15,45,.12)'); if (roof) tri(c, [[x - 12, y - h], [x + w / 2, y - h - 70], [x + w + 12, y - h]], '#262a55'); else { R(c, x - 8, y - h - 14, w + 16, 16, '#262a55'); }
  windows(c, x + w * .16, y - h + 34, 2, Math.max(1, Math.floor((h - 230) / 80)), w * .42, 82, w * .24, 50, seed, .25); R(c, x + 14, y - 128, w * .56, 92, '#1f2750', 3); R(c, x + 20, y - 122, w * .56 - 12, 80, '#3f4a80'); L(c, `M${x + 30} ${y - 60}l36-54M${x + 52} ${y - 56}l24-38`, 'rgba(255,255,255,.14)', 5); R(c, x + w - 62, y - 124, 44, 124, '#2b2148', 3); R(c, x + w - 56, y - 116, 32, 52, '#465088'); O(c, x + w - 26, y - 52, 3.500, '#f0b63c');
  R(c, x + 8, y - 178, w - 16, 28, '#1b1f45', 3); T(c, sign, x + w / 2, y - 163, 17, '#f3e2b0', { w: w - 34 }); const n = Math.round(w / 24); for (let i = 0; i < n; i++) F(c, new Path2D(`M${x + i * w / n} ${y - 148}h${w / n}v20q${-w / n / 2} 14 ${-w / n} 0Z`), i % 2 ? '#d9d2c8' : aw);
}
const lampPost = (c, x, y, h = 230) => { R(c, x - 5, y - h, 10, h, '#151a38'); R(c, x - 14, y - 16, 28, 16, '#151a38', 3); F(c, new Path2D(`M${x - 17} ${y - h - 38}L${x + 17} ${y - h - 38}L${x + 11} ${y - h}L${x - 11} ${y - h}Z`), '#ffe6a3'); F(c, new Path2D(`M${x - 23} ${y - h - 36}Q${x} ${y - h - 66} ${x + 23} ${y - h - 36}Z`), '#151a38') };

/* the one place that knows what the town clock says, so the pictures, the title bar and the narrator agree */
let DUSK = false; /* paints the same square at the end of an ordinary day */
const townTime = () => S.f.y2003 ? [3, 9] : S.f.day ? [5, 40] : S.f.early ? [1, 45] : S.f.after ? (S.f.auto ? [12, 0] : [2, 0]) : flag('back') ? [1, 0] : flag('frozen') || S.f.two ? [2, 0] : [1, 58];
const townSays = () => { const [h, m] = townTime(); return `${h}:${String(m).padStart(2, '0')} ${S.f.day ? 'PM' : 'AM'}` };
let handTurn = null; // [hour, minute] while Della is cranking
const roomHands = (c, [h, m]) => { const hand = (a, l, w) => { c.save(); c.rotate(a * TAU); F(c, new Path2D(`M${-w} 24L${-w * .6} ${-l * .7}L0 ${-l}L${w * .6} ${-l * .7}L${w} 24Z`), '#4a2838'); c.restore() }; c.save(); c.translate(640, 262); hand(h / 12 + m / 720, 100, 11); hand(m / 60, 164, 8); c.restore(); O(c, 640, 262, 15, '#c9962c') };
SCENES.square = {
  title: () => `Little Haste, ${townSays()}`, look: 'night', start: [160, 630], k: .9, music: 'night', plate: () => (S.f.after ? 'b' : '') + townTime().join(),
  bg(c) {
    if (DUSK) duskSky(c); else { c.fillStyle = G(c, 0, 0, 0, 560, '#121638', '#28326d', '#5a5a9a'); c.fillRect(0, 0, W, H); stars(c, 120, 330, 5); glow(c, 150, 128, 190, 'rgba(220,226,255,.4)'); O(c, 150, 128, 44, '#f4f1dc'); O(c, 138, 118, 8, 'rgba(160,160,180,.35)'); O(c, 164, 140, 11, 'rgba(160,160,180,.3)'); hills(c, 452, ['#262d63', '#1e2452'], 14) }
    const pc = DUSK ? ['#c9785a', '#b8586a', '#5f8f9c', '#a86a7a', '#c99a7c'] : ['#4a4a86', '#5d4a80', '#3f5590', '#564682', '#6a5f9a']; shop(c, -40, 566, 200, 330, pc[0], 'BAKERY', '#b8465a', 3); shop(c, 160, 566, 190, 290, pc[1], 'SHOES', '#3f7f8c', 6, true); shop(c, 350, 566, 230, 380, pc[2], 'HATS AND BAIT', '#c98a3c', 11); shop(c, 1118, 566, 220, 340, pc[3], 'BANK', '#4a8a6a', 9);
    // tower
    const x = 900; R(c, x - 150, 40, 300, 540, pc[4]); F(c, `M${x - 176} 40L${x + 176} 40L${x + 150} 72L${x - 150} 72Z`, '#4a4279'); R(c, x + 90, 72, 60, 510, 'rgba(18,18,52,.28)'); const r = seeded(4); for (let j = 0; j < 17; j++) for (let i = 0; i < 7; i++) if (r() < .5) R(c, x - 148 + i * 43 + (j % 2) * 18, 76 + j * 30, 38, 26, `rgba(${r() < .5 ? '255,255,255' : '10,10,50'},.06)`, 3); R(c, x - 166, 318, 332, 16, '#857ab8'); R(c, x - 166, 334, 332, 7, 'rgba(18,18,52,.4)');
    glow(c, x, 192, 260, 'rgba(255,224,150,.55)'); clockFace(c, x, 192, 100, ...townTime(), { rim: '#4a4279' }); R(c, x - 64, 392, 128, 190, '#3a3266', 64); R(c, x - 52, 404, 104, 178, '#7a4a30', 52); for (let i = 1; i < 5; i++) R(c, x - 52 + i * 21, 412, 2.500, 170, 'rgba(20,10,30,.4)'); L(c, `M${x - 48} 450h30M${x - 48} 540h30`, '#2a2550', 8); O(c, x + 32, 506, 6, '#f0b63c');
    R(c, x - 120, 350, 240, 30, '#2a2550', 3); T(c, 'TOWN CLOCK, EST. 1871', x, 366, 15, '#f3e2b0', { w: 220 });
    // ground
    c.fillStyle = DUSK ? G(c, 0, 566, 0, H, '#c98a6c', '#7a4a5c') : G(c, 0, 566, 0, H, '#4d5190', '#333868'); c.fillRect(0, 566, W, 160); R(c, 0, 562, W, 8, DUSK ? '#e8b088' : '#6a6fae'); const q = seeded(8); for (let j = 0; j < 7; j++) for (let i = -1; i < 22; i++) { const Y = 576 + j * j * 2.6 + j * 8, w = 50 + j * 9; O(c, 640 + (i - 10.5) * w * 1.3 + (j % 2) * w * .6, Y + 6, w * .55, `rgba(${q() < .5 ? '255,255,255' : '10,12,50'},.06)`, 4 + j) }
    // ceremony
    F(c, `M${x - 220} 562L${x + 220} 562L${x + 236} 590L${x - 236} 590Z`, '#8d5a4a'); R(c, x - 236, 588, 472, 10, '#5a3448'); 
    lampPost(c, 610, 590, 250); lampPost(c, 1180, 590, 250); [610, 1180].forEach(q => { glow(c, q, 320, 170, 'rgba(255,214,130,.5)'); c.fillStyle = 'rgba(255,220,140,.12)'; c.beginPath(); c.ellipse(q, 612, 170, 24, 0, 0, TAU); c.fill() });
    // statue
    R(c, 206, 470, 130, 122, '#7d78b0', 4); R(c, 194, 462, 154, 16, '#948fc6', 3); R(c, 290, 478, 46, 114, 'rgba(18,18,52,.25)'); R(c, 222, 506, 98, 50, '#5d588e', 3); T(c, 'AUGUSTUS HASTE', 271, 521, 11, '#e8e2ff', { w: 90 }); T(c, 'HE WAS EARLY', 271, 539, 11, '#e8e2ff', { w: 90 });
    at(c, 271, 462, c => { F(c, 'M-24 0L-20-86L-34-150Q-34-176 0-178Q32-176 34-150L22-86L28 0L6 0L2-78L-4 0Z', '#8f9ac0', 10); O(c, 2, -200, 21, '#8f9ac0', 25); F(c, 'M-34-214L38-214L30-222L24-262L-20-262L-24-222Z', '#7d88b0', 6); L(c, 'M28-160L74-222', '#8f9ac0', 15); L(c, 'M-28-160L-44-104L-18-92', '#8f9ac0', 14); O(c, 78, -230, 13, '#a5b0d4'); L(c, 'M78-230l0-9M78-230l6 0', '#4d5688', 2.500) });
  },
  live(c) {
    const x = 900; if (!flag('after')) { // ribbon across the door
      if (!flag('key')) { L(c, `M${x - 120} 500Q${x} 534 ${x + 120} 500`, '#c8452f', 13); L(c, `M${x - 120} 500Q${x} 534 ${x + 120} 500`, '#e87a66', 3); } [-120, 120].forEach(q => { R(c, x + q - 5, 480, 10, 108, '#d9d2c8'); O(c, x + q, 478, 9, '#f0b63c') });
      if (!flag('scissors') && flag('frozen')) at(c, 1062, 604, c => { scissors(c, 1) });
      at(c, 468, flag('frozen') ? 330 : 246, c => { O(c, 0, -20, 30, '#4a7a5c', 18); [[-18, -30], [2, -36], [18, -28]].forEach(([a, b]) => { O(c, a, b, 9, '#d8607a'); O(c, a, b, 4, '#f0b63c') }); F(c, 'M-26-14L26-14L18 26L-18 26Z', '#b8623c', 6); R(c, -30, -18, 60, 10, '#cf7a50', 2); L(c, 'M-34-60L-34-84M0-66L0-96M34-60L34-84', 'rgba(255,255,255,.35)', 3) }, 1, flag('frozen') ? .3 : 0);
      pigeon(c, 700, 190, 1.1, 1, true); pigeon(c, 1040, 588, .8, -1);
      at(c, 1010, 470, c => { R(c, -62, -44, 124, 72, '#1b1f45', 5); R(c, -56, -38, 112, 60, '#f2c230', 3); T(c, 'NOON TIME CO.', 0, -24, 13, INK, { w: 100 }); T(c, 'Clocks that set themselves!', 0, -6, 9, INK, { f: 'Figtree,sans-serif', wt: 700, w: 100 }); T(c, 'You can go home, Della.', 0, 9, 8.500, '#a83226', { f: 'Figtree,sans-serif', wt: 700, w: 100 }); L(c, 'M-44 28L-52 124M44 28L52 124', '#1b1f45', 6) }, 1, 0);
    }
  },
  people: () => flag('after') ? (SCENES.square.crowd?.() || []) : !flag('frozen') ? [{ who: 'al', x: 690, y: 600, dir: 1, k: .86, mail: false }, { who: 'mayor', x: 800, y: 604, dir: -1, k: .88 }, { who: 'walker', x: 470, y: 610, dir: 1, k: .86 }, { who: 'chet', x: 1000, y: 612, dir: -1, k: .88, pose: 'hips' }] : [{ who: 'al', x: 690, y: 600, dir: 1, still: 9.13, walk: .9, k: .86, mail: false, over: c => { if (!flag('letters')) at(c, -44, -96, c => { F(c, 'M-40-46Q0-62 40-46L50 40Q0 62-50 40Z', '#c9b98d', 14); F(c, 'M-22-52Q0-70 22-52L14-40L-14-40Z', '#a8956a'); T(c, 'QUIBBLE', 0, -4, 13, '#5a4a30', { w: 74 }); T(c, 'SOFTWARE', 0, 12, 12, '#5a4a30', { w: 74 }) }) } }, { who: 'mayor', x: 800, y: 604, dir: -1, still: 7.2, k: .88, pose: 'point', over: c => { if (!flag('key')) { L(c, 'M-24-168Q6-110 34-168', '#c8452f', 6); at(c, 8, -118, c => bigKey(c), .8, .2) } } }, { who: 'walker', x: 470, y: 610, dir: 1, still: 4.4, k: .86, pose: 'think', look: -2, shut: true }],
  fg(c) { if (!flag('after')) { c.fillStyle = 'rgba(150,200,255,.07)'; if (flag('frozen')) c.fillRect(0, 0, W, H) } },
};
const bigKey = c => { O(c, 0, 0, 15, '#f0b63c'); O(c, 0, 0, 7, '#26407a'); R(c, -4, 12, 8, 50, '#f0b63c', 2); R(c, 2, 44, 17, 7, '#f0b63c'); R(c, 2, 55, 13, 7, '#f0b63c'); L(c, 'M-9-9Q-2-14 6-11', '#fff', 3) };
const scissors = (c, k = 1) => at(c, 0, 0, c => { L(c, 'M-14 8L60-14M-14-8L60 12', '#cfd8e8', 9); L(c, 'M-10 6L56-13M-10-6L56 11', '#8d9ab8', 2); O(c, -30, 14, 15, '#c8452f', 11); O(c, -30, 14, 8, '#33386a', 5); O(c, -30, -13, 15, '#c8452f', 11); O(c, -30, -13, 8, '#33386a', 5); O(c, 14, 0, 4, INK) }, k);

/* ---------- the clock room ---------- */
SCENES.clock = {
  title: () => `The clock room, ${townSays()}`, look: 'warm', start: [160, 630], k: .92, music: () => flag('chetHere') && !flag('won') ? 'chase' : 'night',
  bg(c) {
    c.fillStyle = G(c, 0, 0, 0, 560, '#2a2038', '#5a3c44', '#7d5548'); c.fillRect(0, 0, W, H); const r = seeded(21); for (let x = 0; x < W; x += 64) { R(c, x, 0, 60, 566, `rgba(${r() < .5 ? '255,200,140' : '20,8,30'},${.03 + r() * .06})`); R(c, x + 60, 0, 4, 566, 'rgba(20,8,30,.35)') }
    // the back of the big clock
    glow(c, 640, 262, 430, 'rgba(255,224,150,.5)'); O(c, 640, 262, 206, '#3a2434'); O(c, 640, 262, 188, '#ffeec0'); c.save(); c.beginPath(); c.arc(640, 262, 188, 0, TAU); c.clip(); glow(c, 600, 220, 240, 'rgba(255,255,255,.7)'); for (let i = 0; i < 8; i++) { c.save(); c.translate(640, 262); c.rotate(i / 8 * TAU); R(c, -4, -190, 8, 190, 'rgba(90,50,40,.35)'); c.restore() } c.restore(); O(c, 640, 262, 100, 'rgba(0,0,0,0)'); c.strokeStyle = 'rgba(90,50,40,.35)'; c.lineWidth = 7; c.beginPath(); c.arc(640, 262, 104, 0, TAU); c.stroke(); for (let i = 0; i < 12; i++) { c.save(); c.translate(640, 262); c.rotate(i / 12 * TAU); R(c, -6, -182, 12, 30, 'rgba(90,50,40,.6)', 2); c.restore() }
    // beams
    R(c, 0, 46, W, 32, '#3d2430'); R(c, 0, 74, W, 6, 'rgba(0,0,0,.3)'); [[30, 34], [1218, 34]].forEach(([x, w]) => { R(c, x, 46, w, 526, '#4a2c34'); R(c, x + w - 9, 46, 9, 526, 'rgba(0,0,0,.25)') }); F(c, 'M64 78L64 200L186 78Z', '#3d2430'); F(c, 'M1218 78L1218 200L1096 78Z', '#3d2430');
    // bell
    at(c, 640, 80, c => { R(c, -8, -6, 16, 20, '#33202c'); });
    // vault frame
    R(c, 1008, 250, 172, 322, '#33202c', 6); T(c, 'SKIPPED HOURS', 1094, 268, 15, '#f0b63c', { w: 150 }); 
    // floor
    c.fillStyle = G(c, 0, 566, 0, H, '#8a5a40', '#5d3a34'); c.fillRect(0, 566, W, 160); for (let i = -14; i < 30; i++) L(c, `M${640 + (i - 8) * 74} 566L${640 + (i - 8) * 146} ${H}`, 'rgba(30,10,30,.25)', 2.500); R(c, 0, 562, W, 8, 'rgba(20,8,30,.4)');
    // desk
    R(c, 214, 470, 210, 16, '#9a6a44', 3); R(c, 214, 484, 210, 7, 'rgba(0,0,0,.3)'); R(c, 226, 490, 14, 92, '#6a4030'); R(c, 398, 490, 14, 92, '#6a4030'); R(c, 300, 490, 98, 40, '#7d5038', 2); O(c, 349, 510, 5, '#f0b63c'); // lunchbox, papers, photo
    R(c, 340, 442, 62, 28, '#c8452f', 5); R(c, 340, 452, 62, 4, '#7a2418'); L(c, 'M358 442q13-14 26 0', '#7a2418', 4); at(c, 256, 464, c => { R(c, -30, -5, 60, 9, '#f4ead0', 1); R(c, -26, -10, 52, 6, '#e0d2ae', 1) });
    // phone
    R(c, 128, 300, 66, 110, '#7d4a30', 6); O(c, 161, 328, 13, '#25202e'); O(c, 161, 328, 6, '#5a5468'); [145, 177].forEach(x => { O(c, x, 312, 8, '#d9b25a'); O(c, x - 2, 310, 3, '#fff2c0') }); R(c, 140, 372, 42, 26, '#5a3020', 2);
    // photo of Otto
    R(c, 230, 260, 124, 148, '#c9962c', 4); R(c, 240, 270, 104, 128, '#d9c9a0'); c.save(); c.beginPath(); c.rect(240, 270, 104, 128); c.clip(); const n = now; now = 1; person(c, 'otto', 288, 560, { k: .92, noshadow: true, dir: 1 }); now = n; c.fillStyle = 'rgba(150,100,40,.25)'; c.fillRect(240, 270, 104, 128); c.restore(); R(c, 262, 412, 62, 16, '#c9962c', 2); T(c, 'OTTO, 1981 TO 2003', 293, 420.500, 6.500, INK, { w: 58 });
    // gears behind the clock go in live()
    R(c, 470, 520, 340, 52, '#4a2c34', 4); R(c, 470, 520, 340, 8, '#6a4038'); F(c, 'M440 606L600 606L624 650L420 650Z', '#2a1826'); L(c, 'M440 606L600 606L624 650L420 650Z', '#9a6a44', 6); for (let i = 0; i < 3; i++) R(c, 466 - i * 8, 614 + i * 12, 108 + i * 16, 5, '#7d5038', 2);
  },
  live(c) {
    const on = flag('running') || S.f.early, t = on ? now * .5 : 0; gear(c, 470, 440, 78, 18, '#b07a36', t); gear(c, 584, 506, 52, 12, '#8d5a2c', -t * 1.5 + .1); gear(c, 806, 452, 88, 20, '#c08c44', -t * .9); gear(c, 700, 510, 48, 11, '#9a6630', t * 1.64 + .2); gear(c, 900, 520, 40, 9, '#8d5a2c', t * 1.98);
    roomHands(c, handTurn || townTime());
    const a = on ? Math.sin(now * 1.9) * .34 : .34; c.save(); c.translate(640, 80); c.rotate(a); R(c, -4, 0, 8, 380, '#d9b25a'); O(c, 0, 392, 44, '#f0b63c'); O(c, -10, 382, 24, '#ffdf8a'); O(c, 0, 392, 44, 'rgba(90,40,20,.12)'); c.restore();
    at(c, 640, 84, c => { F(c, 'M-22 0Q-24 40-56 62L56 62Q24 40 22 0Z', '#c9962c', 14); R(c, -60, 58, 120, 10, '#a87a24', 4); O(c, 0, 72, 10, '#6a4428') });
    // crank under the coat
    if (!flag('crank')) { at(c, 934, 330, c => { R(c, -10, -34, 20, 12, '#33202c'); if (!flag('coat')) F(c, 'M-10-26Q-40-10-40 40L-46 120L-4 128L40 118L36 36Q30-12 8-28Z', '#a83a30', 6); else crank(c) }) }
    // the vault door
    if (flag('back')) { R(c, 1024, 284, 140, 288, '#1a1440'); glow(c, 1094, 430, 180, 'rgba(150,130,255,.8)'); stars(c, 0, 0, 1); for (let i = 0; i < 12; i++) O(c, 1034 + (i * 47) % 120, 294 + (i * 71 + now * 12) % 268, 2, '#fff'); F(c, 'M1164 284L1206 304L1206 588L1164 572Z', '#59607a') } else { R(c, 1024, 284, 140, 288, '#59607a', 3); R(c, 1034, 294, 120, 268, '#6b7390', 3); for (let i = 0; i < 12; i++) O(c, i % 2 ? 1148 : 1040, 306 + (i >> 1) * 48, 4, '#3f4560'); O(c, 1094, 420, 34, '#3f4560'); O(c, 1094, 420, 26, '#c9962c'); T(c, '1:00', 1094, 421, 17, INK) }
  },
  people: () => SCENES.clock.cast?.() || [],
  fg(c) { motes(c, 420, 90, 460, 440, 26) },
};
const crank = c => { L(c, 'M0-24L0 40L34 40', '#8d95a8', 12); L(c, 'M0-20L0 36', '#c5ccdc', 4); R(c, 30, 30, 34, 20, '#c8452f', 6); R(c, -10, -34, 20, 18, '#5f6780', 3) };

/* ---------- the room of skipped hours ---------- */
const DOORX = { cave: 212, kai: 362, monk: 512, lon: 662, west: 812, off: 962 }, BLANK = 1104;
function jar(c, x, y, k, col, full = 1, big) { at(c, x, y, c => { F(c, 'M-22-6L-22-50Q-22-60-14-62L14-62Q22-60 22-50L22-6Q22 0 16 0L-16 0Q-22 0-22-6Z', 'rgba(200,220,255,.22)'); if (full) { F(c, `M-19-6L-19-44Q0-${50 + Math.sin(now * 2 + x) * 3 | 0} 19-44L19-6Q18-3 14-3L-14-3Q-18-3-19-6Z`, col); O(c, -6, -20 - (now * 9 + x) % 20, 2.500, 'rgba(255,255,255,.8)') } R(c, -17, -72, 34, 11, big || '#c9962c', 3); L(c, 'M-15-48L-15-14', 'rgba(255,255,255,.6)', 3) }, k) }
SCENES.vault = {
  title: 'The skipped hours', look: 'plain', start: [1170, 630], k: .8, music: 'vault', fl: [604, 636],
  bg(c) {
    c.fillStyle = G(c, 0, 0, 0, 600, '#140f3a', '#2c2068', '#4a3a92'); c.fillRect(0, 0, W, H); stars(c, 220, 560, 12); [[200, 200, 260, 'rgba(230,90,170,.26)'], [980, 170, 300, 'rgba(70,170,230,.28)'], [620, 380, 340, 'rgba(150,110,255,.3)']].forEach(a => glow(c, ...a));
    R(c, 40, 224, 1200, 14, '#7a5a9a', 3); R(c, 40, 236, 1200, 6, 'rgba(10,5,40,.5)'); R(c, 40, 130, 1200, 12, '#6a4c8c', 3); R(c, 40, 141, 1200, 5, 'rgba(10,5,40,.5)');
    c.fillStyle = G(c, 0, 576, 0, H, '#5a4aa6', '#2a2060'); c.fillRect(0, 576, W, 150); for (let j = 0; j < 5; j++) R(c, 0, 580 + j * j * 8 + j * 6, W, 2, 'rgba(255,255,255,.1)'); for (let i = -10; i < 30; i++) L(c, `M${640 + (i - 10) * 90} 576L${640 + (i - 10) * 170} ${H}`, 'rgba(255,255,255,.08)', 2); R(c, 0, 572, W, 6, 'rgba(255,255,255,.25)');
  },
  live(c) {
    const cols = ['rgba(255,190,80,.85)', 'rgba(120,220,255,.85)', 'rgba(255,130,190,.85)', 'rgba(160,255,190,.85)', 'rgba(200,160,255,.85)']; for (let i = 0; i < 26; i++) { if (i === 12) continue; const row = i % 2; jar(c, 70 + (i >> 1) * 94 + row * 30, row ? 224 : 130, row ? 1 : .9, cols[(i * 7) % 5]) }
    jar(c, 70 + 6 * 94, 130, 1, `rgba(255,214,110,${.75 + Math.sin(now * 3) * .2})`, 1, '#c8452f'); T(c, '2003', 634, 112, 10, INK); if (!flag('ottoHere')) for (let i = 0; i < 3; i++) { const p = (now * .4 + i / 3) % 1; c.globalAlpha = 1 - p; T(c, '♪', 652 + i * 9 + p * 14, 66 - p * 22 + 14, 18, '#ffe9a0', { f: 'serif' }); c.globalAlpha = 1 }
    for (const e of TINS) eraDoor(c, e, DOORX[e]);
    // the way back, and the blank door
    at(c, 1222, 576, c => { R(c, -46, -250, 104, 250, '#33202c', 4); c.fillStyle = G(c, 0, -240, 0, 0, '#7d5548', '#c98a5a'); c.fillRect(-36, -240, 94, 240); O(c, 14, -190, 34, '#ffeec0'); gear(c, 36, -60, 40, 12, '#b07a36', .2); F(c, 'M-36-240L-58-226L-58 8L-36 0Z', '#59607a') });
    at(c, BLANK, 576, c => { R(c, -52, -250, 104, 250, '#8d86b8', 4); R(c, -42, -240, 84, 240, '#b7b0da', 3); O(c, 28, -116, 6, '#5a5288'); R(c, -26, -210, 52, 20, '#8d86b8', 2) });
  },
  people: () => SCENES.vault.cast?.() || [],
  fg(c) { at(c, 84, 644, c => { O(c, 0, 4, 60, 'rgba(10,5,40,.4)', 9); F(c, 'M-34 0L-24-54L24-54L34 0Z', '#6a4c8c', 6); R(c, -40, -62, 80, 12, '#8a6aac', 3) }, .82); jarBig(c, 84, 593) },
};
const jarBig = (c, x, y) => at(c, x, y, c => { const m = flag('poured') ? 6 : S.poured || 0; F(c, 'M-34-6L-34-76Q-34-92-20-94L20-94Q34-92 34-76L34-6Q34 0 26 0L-26 0Q-34 0-34-6Z', 'rgba(200,220,255,.25)'); if (m) { const h = m * 13; c.fillStyle = `rgba(255,214,90,${.8 + Math.sin(now * 4) * .1})`; c.beginPath(); c.roundRect(-30, -4 - h, 60, h, 6); c.fill(); glow(c, 0, -h / 2, 90, 'rgba(255,214,90,.5)') } R(c, -24, -106, 48, 13, '#c8452f', 3); L(c, 'M-24-74L-24-20', 'rgba(255,255,255,.6)', 4); R(c, -20, -46, 40, 20, '#fffaf0', 2); T(c, '2026', 0, -35.500, 13, INK) });
const DOORART = {
  cave(c) { F(c, 'M-62 0L-66-150Q-60-250-6-256Q56-252 64-160L60 0Z', '#8a5a36', 20); F(c, 'M-46 0L-48-150Q-44-226-2-230Q42-226 46-150L44 0Z', '#3a1c10'); mammoth(c, -2, -110, .14, 1); O(c, 28, -20, 5, '#e87a2c') },
  kai(c) { R(c, -56, -230, 112, 230, '#a83226', 3); R(c, -46, -218, 92, 218, '#c8452f'); R(c, -2, -218, 4, 218, '#7a1f16'); for (let i = 0; i < 9; i++) O(c, -36 + (i % 3) * 14, -196 + (i / 3 | 0) * 40, 4, '#f0b63c'), O(c, 36 - (i % 3) * 14, -196 + (i / 3 | 0) * 40, 4, '#f0b63c'); F(c, 'M-82-226Q-50-236-44-262L44-262Q50-236 82-226L70-216L-70-216Z', '#2f5f62'); O(c, -9, -96, 8, '#f0b63c'); O(c, 9, -96, 8, '#f0b63c') },
  monk(c) { F(c, 'M-60 0L-60-150Q-54-232 0-262Q54-232 60-150L60 0Z', '#a8a296', 20); F(c, 'M-46 0L-46-150Q-42-212 0-238Q42-212 46-150L46 0Z', '#7a4a2a'); for (let i = -2; i < 3; i++) R(c, i * 18 - 1, -220, 2.500, 220, 'rgba(20,10,20,.4)'); L(c, 'M-42-60Q-10-70 6-50M-42-160Q-10-170 6-150', '#33303c', 7); O(c, 26, -110, 7, '#33303c') },
  lon(c) { R(c, -58, -236, 116, 236, '#e8e2d2', 2); R(c, -44, -196, 88, 196, '#33303c'); [[-34, -184], [4, -184], [-34, -110], [4, -110]].forEach(([x, y]) => R(c, x, y, 30, 60, '#4a4656', 2)); F(c, 'M-66-232L66-232L0-268Z', '#d4ccb8'); F(c, 'M-44-200A44 32 0 0 1 44-200Z', '#8d95a8'); O(c, 0, -120, 7, '#c9962c'); T(c, '11', 0, -148, 15, '#c9962c') },
  west(c) { R(c, -60, -240, 120, 240, '#8a5a34', 2); R(c, -46, -226, 92, 226, '#e0b070'); R(c, -46, -160, 44, 100, '#a86f3c', 3); R(c, 2, -160, 44, 100, '#a86f3c', 3); for (let i = 0; i < 6; i++) { R(c, -42, -152 + i * 15, 36, 5, '#7a4a24'); R(c, 6, -152 + i * 15, 36, 5, '#7a4a24') } R(c, -56, -262, 112, 26, '#5a3420', 3); T(c, '1883', 0, -248, 17, '#f0d9a0', { f: 'Rye,' + FONT }) },
  off(c) { R(c, -56, -236, 112, 236, '#5a5f8a', 3); R(c, -46, -226, 92, 226, '#d4d0e8'); R(c, 8, -200, 26, 110, '#5ff'); R(c, -40, -200, 40, 6, '#d2559f'); R(c, -40, -188, 30, 6, '#d2559f'); O(c, -34, -100, 6, '#5a5f8a'); T(c, '1987', -20, -150, 13, '#5a3fae') },
};
function eraDoor(c, e, x) {
  at(c, x, 576, c => { const lit = e !== 'off' || tins() >= 5, done = solved(e); if (lit) glow(c, 0, -130, 170, done ? 'rgba(255,220,110,.5)' : 'rgba(190,170,255,.4)'); DOORART[e](c); if (!lit) { R(c, -46, -150, 92, 56, '#fffaf0', 2); T(c, 'STAFF ONLY', 0, -132, 12, '#c8452f', { w: 82 }); T(c, 'until five are done', 0, -114, 8.500, INK, { f: 'Figtree,sans-serif', wt: 700, w: 84 }) } R(c, -58, 4, 116, 22, 'rgba(15,10,45,.75)', 3); T(c, ERAS[e].when.replace('September ', '').replace('November 18, ', ''), 0, 15.500, 12, done ? '#f0b63c' : '#e8e2ff', { w: 108 }); if (done) { O(c, 44, -20, 15, '#2f8f5c'); L(c, 'M37-20l5 6l9-12', '#fff', 4) } }, .92);
}
