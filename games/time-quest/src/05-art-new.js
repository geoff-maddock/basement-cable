/* ---------- Two Noons, Indiana, 1883: a dime novel cover ---------- */
function dots(c, x, y, w, h, col, a, b, gap = 11, vert = true) { c.fillStyle = col; for (let j = 0; j * gap * .5 < h; j++) for (let i = 0; i * gap < w; i++) { const t = vert ? j * gap * .5 / h : i * gap / w, r = lerp(a, b, t); if (r > .3) { c.beginPath(); c.arc(x + i * gap + (j % 2) * gap / 2, y + j * gap * .5, r, 0, TAU); c.fill() } } }
const pbox = (c, x, y, w, h, col, lw = 3) => { R(c, x, y, w, h, col); c.strokeStyle = '#3a140c'; c.lineWidth = lw; c.strokeRect(x, y, w, h) };
const planks = (c, x, y, w, h, col, gap = 20, vert) => { pbox(c, x, y, w, h, col); for (let q = gap; q < (vert ? w : h); q += gap) L(c, vert ? `M${x + q} ${y}v${h}` : `M${x} ${y + q}h${w}`, 'rgba(58,20,12,.3)', 2) };
SCENES.station = {
  era: 'west', look: 'dime', start: [210, 630], k: .88, music: 'west',
  bg(c) {
    c.fillStyle = G(c, 0, 0, 0, 470, '#e8803c', '#f6b95a', '#fde9b0'); c.fillRect(0, 0, W, 480); dots(c, 0, 46, W, 330, 'rgba(190,60,30,.5)', 4.2, 0, 12); O(c, 780, 150, 62, '#fff3c0'); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; L(c, new Path2D(`M${780 + Math.cos(a) * 76} ${150 + Math.sin(a) * 76}L${780 + Math.cos(a) * (98 + i % 2 * 16)} ${150 + Math.sin(a) * (98 + i % 2 * 16)}`), '#fff3c0', 7) }
    F(c, 'M0 420C200 396 420 420 640 408C860 396 1080 420 1280 404L1280 600L0 600Z', '#d99a4a'); F(c, 'M0 462C300 440 700 470 1280 446L1280 600L0 600Z', '#c97a3a'); dots(c, 0, 470, W, 100, 'rgba(120,40,20,.4)', 0, 3.6, 11); for (let i = 0; i < 40; i++) { const x = (i * 97) % 1280, y = 424 + (i * 31) % 90; L(c, `M${x} ${y}l-3-12M${x} ${y}l4-11`, '#8a4a1c', 2.5) }
    // tracks run off to the horizon
    F(c, 'M962 412L970 412L1086 600L850 600Z', '#a8602f'); for (let i = 0; i < 12; i++) { const t = (i / 12) ** 1.8, y = 412 + t * 188, w = 8 + t * 220; R(c, 966 + t * 2 - w / 2, y, w, 3 + t * 9, '#5a2a18') } L(c, 'M964 412L884 600M968 412L1052 600', '#3a140c', 7); L(c, 'M964 412L884 600M968 412L1052 600', '#c9b8a0', 2.5);
    // water tower
    L(c, 'M700 412L712 300M768 412L756 300M734 412V300M704 380L764 330M764 380L704 330', '#5a2a18', 6); planks(c, 696, 220, 76, 84, '#a8562c', 13, 1); tri(c, [[688, 222], [734, 184], [780, 222]], '#5a2a18');
    // station
    planks(c, 236, 214, 404, 366, '#d8b070', 24); F(c, 'M196 220L680 220L636 140L240 140Z', '#a83226'); L(c, 'M196 220L680 220L636 140L240 140Z', '#3a140c', 4); for (let i = 0; i < 12; i++) L(c, `M${246 + i * 35} 142L${204 + i * 42} 218`, 'rgba(58,20,12,.35)', 3); dots(c, 440, 142, 200, 76, 'rgba(58,20,12,.35)', 2, 4, 10); pbox(c, 312, 158, 252, 44, '#fdf0c8'); T(c, 'TWO NOONS', 438, 181, 27, '#a83226', { f: RYE, w: 230 }); [212, 660].forEach(x => { R(c, x - 6, 222, 12, 358, '#6a3420'); L(c, `M${x} 268L${x + (x < 400 ? 34 : -34)} 226`, '#6a3420', 8) });
    // ticket window, clocks
    pbox(c, 270, 330, 128, 128, '#6a3420'); R(c, 280, 340, 108, 108, '#2a1510'); pbox(c, 258, 456, 152, 14, '#a86f3c'); T(c, 'TICKETS', 334, 318, 18, '#3a140c', { f: RYE }); planks(c, 270, 472, 128, 106, '#c08c4c', 26);
    [[470, 'SUN TIME'], [574, 'RAILROAD']].forEach(([x, s]) => { O(c, x, 294, 40, '#3a140c'); O(c, x, 294, 35, '#fdf0c8'); T(c, s, x, 346, 13.5, '#a83226', { f: RYE, w: 92 }) }); 
    planks(c, 436, 530, 190, 14, '#a86f3c'); L(c, 'M452 546V580M610 546V580', '#6a3420', 9);
    // saloon
    planks(c, 1092, 160, 220, 420, '#b8643a', 22, 1); pbox(c, 1080, 142, 240, 24, '#6a3420'); pbox(c, 1108, 178, 180, 60, '#fdf0c8'); T(c, 'SALOON', 1196, 209, 31, '#a83226', { f: RYE, w: 160 }); pbox(c, 1120, 316, 120, 264, '#2a1510'); [[1124], [1181]].forEach(([x]) => { pbox(c, x, 392, 55, 118, '#d8a058'); for (let i = 0; i < 6; i++) R(c, x + 7, 404 + i * 17, 41, 6, '#8a4a24') }); 
    // platform
    planks(c, -6, 578, W + 12, 150, '#a8683a', 23); dots(c, 0, 582, W, 140, 'rgba(58,20,12,.3)', 3.4, 0, 12);
  },
  live(c) {
    vdoor(c, 60, 588, .9); capsule(c, 164, 596, .88, '#8a7a5a'); const hand = (x, h, m) => { const f = (a, l, w) => L(c, new Path2D(`M${x} 294L${x + Math.sin(a * TAU) * l} ${294 - Math.cos(a * TAU) * l}`), '#3a140c', w); f((h + m / 60) / 12, 17, 5); f(m / 60, 27, 3.5) }; const late = rf('gone') ? 9 : 0; hand(470, 12, late); hand(574, 11, 51 + late);
    if (!has('timetable')) at(c, 520, 432, c => { pbox(c, -32, -42, 64, 84, '#fffdf5', 2.5); T(c, 'TIME TABLE', 0, -31, 8.500, '#a83226', { f: RYE, w: 56 }); for (let i = 0; i < 8; i++) R(c, -25, -20 + i * 7, 32 + (i * 13) % 18, 3, '#6a5a4a') }); if (!has('whistle') && !S.f.whistle) at(c, 420, 372, c => { L(c, 'M0-20V-4', '#3a140c', 4); ITEMS.whistle.draw(c) }, .62);
    if (S.train != null) { at(c, 966, lerp(412, 640, S.train ** 2.2), c => { O(c, 0, -10, 100, 'rgba(58,20,12,.3)', 14); pbox(c, -70, -190, 140, 176, '#2a1a1c'); O(c, 0, -120, 62, '#4a3a3c'); O(c, 0, -120, 46, '#2a1a1c'); O(c, 0, -120, 17, '#fff3c0'); glow(c, 0, -120, 160, 'rgba(255,240,170,.8)'); R(c, -14, -260, 28, 74, '#2a1a1c'); F(c, 'M-28-262L28-262L18-240L-18-240Z', '#c8452f'); F(c, 'M-80-30L80-30L44 6L-44 6Z', '#c8452f'); wisp(c, 0, -270, 8, '#fff6e0', .5, 22) }, .1 + S.train ** 2.2 * 1.9) }
  },
  people: () => { const s = solved('west'), l = [{ who: 'pruitt', x: 330, y: 538, k: .8, noshadow: true, dir: 1, clip: c => { pbox(c, 258, 456, 152, 14, '#a86f3c'); planks(c, 270, 472, 128, 106, '#c08c4c', 26); if (!s) tinAt(c, 376, 443, .75) } }]; if (S.stage) return [...l, ...S.stage()]; if (s) return [...l, { who: 'cobb', x: 760, y: 604, k: .88, dir: 1 }, { who: 'stroud', x: 868, y: 604, k: .86, dir: -1 }]; if (!rf('gone')) l.push({ who: 'cobb', x: 770, y: 604, k: .88, dir: 1, pose: 'hips' }); else l.push({ who: 'stroud', x: 672, y: 604, k: .86, dir: 1, pose: 'hold' }); return l },
  fg(c) { dots(c, 0, 640, W, 80, 'rgba(58,20,12,.18)', 0, 4, 12) },
};
SCENES.saloon = {
  era: 'west', title: 'The saloon, Two Noons, 1883', look: 'dime', start: [180, 630], k: .9, music: 'west', rew: 'station',
  bg(c) {
    R(c, 0, 0, W, H, '#a8502f'); for (let i = 0; i < 32; i++) { R(c, i * 42, 46, 20, 400, 'rgba(255,220,160,.13)'); for (let j = 0; j < 7; j++) at(c, i * 42 + 31, 84 + j * 54, c => F(c, 'M0-9Q7 0 0 9Q-7 0 0-9Z', 'rgba(255,220,160,.35)')) } dots(c, 0, 46, W, 180, 'rgba(58,20,12,.42)', 4.6, 0, 12); planks(c, -6, 440, W + 12, 140, '#7d4224', 60, 1); pbox(c, -6, 430, W + 12, 14, '#5a2a18'); planks(c, -6, 578, W + 12, 150, '#9a5a32', 23); dots(c, 0, 582, W, 140, 'rgba(58,20,12,.32)', 3.6, .4, 12);
    // doors out
    pbox(c, 86, 250, 124, 330, '#fde9b0'); O(c, 170, 330, 24, '#fff'); F(c, 'M88 470C130 450 170 470 208 456L208 578L88 578Z', '#c97a3a'); [[90], [150]].forEach(([x]) => { pbox(c, x, 372, 57, 124, '#d8a058'); for (let i = 0; i < 6; i++) R(c, x + 8, 386 + i * 17, 41, 6, '#8a4a24') }); pbox(c, 76, 240, 144, 14, '#5a2a18');
    // mirror and bottles
    pbox(c, 330, 110, 400, 250, '#5a2a18', 4); pbox(c, 348, 128, 364, 130, '#e0b880'); L(c, 'M372 240L450 140M400 246L486 138', 'rgba(255,255,255,.4)', 9); for (let j = 0; j < 2; j++) { R(c, 340, 288 + j * 56, 380, 9, '#3a140c'); const r = seeded(3 + j); for (let i = 0; i < 17; i++) { const x = 354 + i * 21.500, h = 26 + r() * 12, col = ['#4a7a5a', '#c8452f', '#f0c23c', '#6a8a9a', '#8a4a24'][r() * 5 | 0]; R(c, x, 288 + j * 56 - h * .7, 13, h * .7, col, 2); R(c, x + 4, 288 + j * 56 - h, 5, h * .4, col); R(c, x + 2, 288 + j * 56 - h * .5, 9, 6, '#fdf0c8') } }
    // moose head, notice, piano
    at(c, 830, 178, c => { O(c, 0, 18, 58, '#5a2a18', 66); F(c, 'M-22-30Q0-44 22-30L30 34Q26 72 0 74Q-26 72-30 34Z', '#8a5a34', 10); O(c, 0, 58, 21, '#a87a50', 15); O(c, -15, -4, 4.5, INK); O(c, 15, -4, 4.5, INK); L(c, 'M-20-30Q-70-20-84-66M-50-34L-58-72M-34-30L-34-62M20-30Q70-20 84-66M50-34L58-72M34-30L34-62', '#e0c48c', 11); O(c, -8, 58, 3, INK); O(c, 8, 58, 3, INK); F(c, 'M-26-36L26-36L20-46L16-66L-16-66L-20-46Z', '#c8452f') });
    planks(c, 1100, 398, 170, 182, '#5a2a18', 34); pbox(c, 1084, 478, 190, 20, '#fdf0c8'); for (let i = 0; i < 13; i++) R(c, 1096 + i * 14, 478, 7, 12, '#2a1510'); pbox(c, 1130, 336, 86, 62, '#fdf0c8'); T(c, 'DO NOT SHOOT', 1173, 356, 10, '#a83226', { f: RYE, w: 78 }); T(c, 'THE PIANO', 1173, 372, 11, '#a83226', { f: RYE, w: 78 }); T(c, '(AGAIN)', 1173, 387, 9, '#3a140c', { f: RYE });
    [560, 960].forEach(x => { L(c, `M${x} 46V92`, '#3a140c', 4); glow(c, x, 116, 130, 'rgba(255,230,150,.7)'); O(c, x, 104, 34, '#3a140c', 12); O(c, x, 116, 17, '#fff3c0') });
  },
  live(c) { wisp(c, 980, 440, 5, '#fdf0c8', .1, 12) },
  people: () => { const l = [{ who: 'etta', x: 520, y: 590, k: .9, noshadow: true, dir: 1, pose: 'hold', clip: bar1883 }]; if (rf('gone') && !solved('west')) l.push({ who: 'cobb', x: 716, y: 604, k: .88, dir: -1, sad: true }); l.push({ x: 1050, y: 590, draw: c => { person(c, 'pruitt', 1066, 602, { k: .84, dir: -1, noshadow: true, shut: true, tilt: .1 }) } }); return l.filter(p => p.who !== undefined || 0) },
  fg(c) { // the poker table
    O(c, 934, 612, 150, 'rgba(58,20,12,.3)', 13); if (!flag('dummy')) dummy(c, 902, 596, .82); L(c, 'M934 540V608M880 612H988', '#5a2a18', 16); O(c, 934, 538, 128, '#3a140c', 28); O(c, 934, 533, 124, '#4a7a5a', 25); [[880, 530, -.2], [893, 528, 0], [906, 530, .2]].forEach(([x, y, a]) => at(c, x, y, c => pbox(c, -8, -11, 16, 20, '#fffdf5', 1.5), 1, a)); for (let i = 0; i < 6; i++) O(c, 950, 534 - i * 4, 11, i % 2 ? '#c8452f' : '#fdf0c8', 5); for (let i = 0; i < 4; i++) O(c, 976, 536 - i * 4, 11, i % 2 ? '#3a5a8a' : '#fdf0c8', 5);
  },
};
function bar1883(c) {
  planks(c, 318, 470, 330, 112, '#8a4a24', 55, 1); pbox(c, 304, 452, 358, 20, '#c98a4a'); L(c, 'M330 560H640', '#d9a92c', 7); if (!has('pies')) [[360, 446], [414, 446]].forEach(([x, y]) => pie(c, x, y, .8)); at(c, 612, 452, c => { F(c, 'M-22 0L-22-44Q-22-52-14-54L14-54Q22-52 22-44L22 0Z', 'rgba(220,240,240,.45)'); for (let i = 0; i < 6; i++) L(c, `M${-14 + i * 5}-4L${-12 + (i * 7) % 24}-38`, '#7a2f14', 6); R(c, -18, -62, 36, 10, '#3a140c', 3); T(c, 'JERKY', 0, -22, 10, '#fdf0c8', { f: RYE }) }); if (!has('peaches') && !S.f.fake) at(c, 562, 433, c => ITEMS.peaches.draw(c), .7);
}
const pie = (c, x, y, k = 1) => at(c, x, y, c => { F(c, 'M-34-10L34-10L26 8L-26 8Z', '#c9c4b8', 6); O(c, 0, -11, 36, '#d9964a', 9); O(c, 0, -14, 29, '#fff3c8', 8); O(c, -6, -19, 13, '#fffdf5', 6); O(c, 8, -18, 11, '#fffdf5', 5); O(c, 2, -24, 5, '#c8452f') }, k);

/* ---------- 1987 ---------- */
SCENES.office = {
  era: 'off', look: 'plain', start: [210, 630], k: .9, music: 'office',
  bg(c) {
    c.fillStyle = G(c, 0, 0, 0, 580, '#2a1f5a', '#4a2f7a'); c.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { const x = (i * 173) % 1280, y = 70 + (i * 97) % 480, k = i % 4; at(c, x, y, c => { k === 0 ? L(c, 'M-12 0l8-8l8 8l8-8', 'rgba(95,255,255,.22)', 4) : k === 1 ? tri(c, [[-8, 8], [0, -8], [8, 8]], 'rgba(255,95,190,.2)') : k === 2 ? O(c, 0, 0, 5, 'rgba(255,228,92,.22)') : R(c, -7, -7, 14, 14, 'rgba(120,140,255,.22)') }) }
    // window: the sun going down over a grid
    R(c, 260, 96, 330, 236, '#0f0a2c', 6); c.save(); c.beginPath(); c.rect(270, 106, 310, 216); c.clip(); c.fillStyle = G(c, 0, 106, 0, 240, '#1a1050', '#d2559f', '#ffb45c'); c.fillRect(270, 106, 310, 140); O(c, 425, 226, 58, '#ffe45c'); for (let i = 0; i < 5; i++) R(c, 360, 196 + i * 11, 130, 2 + i, '#e0709a'); R(c, 270, 240, 310, 90, '#1a0f44'); for (let i = -8; i < 9; i++) L(c, `M${425 + i * 14} 240L${425 + i * 62} 324`, '#5ff', 1.4); for (let i = 0; i < 6; i++) R(c, 270, 242 + i * i * 3, 310, 1.500, '#5ff'); [[290, 40], [322, 62], [512, 54], [546, 34]].forEach(([x, h]) => R(c, x, 240 - h, 26, h, '#2a1a5a')); c.restore(); R(c, 420, 106, 9, 216, '#0f0a2c');
    // posters
    R(c, 640, 96, 130, 176, '#0000aa'); R(c, 648, 104, 114, 160, '#000'); T(c, "KING WENDELL'S", 705, 122, 11, '#ff5', { w: 104 }); T(c, 'QUEST', 705, 142, 21, '#f55'); at(c, 705, 226, c => ladle(c, .8)); T(c, 'FOR THE LADLE', 705, 256, 10, '#5ff', { w: 104 }); R(c, 800, 118, 112, 82, '#ff5fbe', 3); T(c, 'SHIP DATE:', 856, 142, 13, '#fff'); T(c, 'TODAY', 856, 166, 21, '#ffe45c'); T(c, '(since March)', 856, 188, 10, '#fff', { f: 'Figtree,sans-serif', wt: 700 });
    // floor and desk
    c.fillStyle = G(c, 0, 576, 0, H, '#5a3f8a', '#35245e'); c.fillRect(0, 576, W, 150); for (let i = 0; i < 46; i++) { const x = (i * 131) % 1280, y = 588 + (i * 53) % 120; L(c, `M${x} ${y}l9-6l7 7`, ['rgba(95,255,255,.35)', 'rgba(255,95,190,.35)', 'rgba(255,228,92,.3)'][i % 3], 3) } R(c, 0, 570, W, 8, '#1f1548');
    R(c, 560, 458, 480, 18, '#c9b8e8', 3); R(c, 560, 474, 480, 6, 'rgba(15,10,44,.4)'); R(c, 580, 480, 18, 118, '#8d7ab8'); R(c, 1004, 480, 18, 118, '#8d7ab8'); R(c, 890, 480, 112, 112, '#a08cc8', 3); [496, 532].forEach(y => { R(c, 900, y, 92, 30, '#8d7ab8', 3); R(c, 934, y + 12, 24, 5, '#e8e0ff') });
    // printer stand, coffee, shelf
    R(c, 1086, 446, 130, 12, '#8d7ab8', 2); R(c, 1096, 458, 12, 124, '#6a588f'); R(c, 1194, 458, 12, 124, '#6a588f'); R(c, 1092, 398, 118, 48, '#d8d0c0', 6); R(c, 1104, 408, 94, 8, '#6d6860'); O(c, 1196, 434, 4, '#5f5'); R(c, 940, 300, 270, 12, '#8d7ab8', 2); for (let i = 0; i < 8; i++) { R(c, 956 + i * 19, 236 + (i % 3) * 6, 16, 64 - (i % 3) * 6, ['#5ff', '#ff5fbe', '#ffe45c', '#7a8aff'][i % 4], 2) }
  },
  live(c) {
    vdoor(c, 60, 588, .9); capsule(c, 168, 596, .88, '#7a6fae'); at(c, 1160, 300, c => { R(c, -34, -10, 68, 10, '#25202e', 3); R(c, -34, -76, 14, 70, '#25202e'); R(c, -34, -84, 68, 14, '#25202e', 3); F(c, 'M-16-10L-18-46L24-46L22-10Z', 'rgba(210,230,255,.35)'); F(c, 'M-16-10L-17-32L23-32L22-10Z', '#2a1a10'); O(c, 0, -32, 17, '#6a9a5a', 5); O(c, -6, -34, 5, '#8fbf7a', 4); wisp(c, 2, -46, 3, '#9fd08a', .1, 5) });
    // the computer
    at(c, 800, 458, c => { R(c, -96, -30, 192, 30, '#e0d8c4', 4); R(c, 26, -22, 60, 6, '#6d6860'); R(c, 26, -12, 60, 5, '#6d6860'); R(c, -84, -182, 168, 146, '#d8d0bc', 10); R(c, -70, -170, 140, 112, '#141026', 8); const q = c; q.save(); q.beginPath(); q.rect(-64, -164, 128, 100); q.clip(); R(q, -64, -164, 128, 100, '#00a'); R(q, -64, -104, 128, 40, '#0a0'); R(q, 20, -134, 34, 40, '#aaa'); R(q, 30, -112, 13, 18, '#000'); O(q, -30, -104, 9, '#a50'); R(q, -34, -100, 8, 14, '#f55'); R(q, -64, -78, 128, 14, '#000'); if ((now * 2 | 0) % 2) R(q, -58, -74, 6, 7, '#fff'); q.restore(); glow(c, 0, -114, 160, 'rgba(95,200,255,.25)'); R(c, -62, -52, 40, 6, '#a8a090'); O(c, 68, -48, 4, '#5f5') });
    if (!solved('off')) tinAt(c, 924, 440, .95); R(c, 640, 446, 92, 12, '#e0d8c4', 3); for (let i = 0; i < 9; i++) R(c, 645 + i * 9, 448, 7, 4, '#a8a090', 1);
    if (!flag('printout')) at(c, 1150, 446, c => { F(c, 'M-40-50L40-50L40 60Q44 84 30 92L-34 92Q-46 80-40 60Z', '#fffdf5'); for (let i = 0; i < 9; i++) R(c, -40, -40 + i * 14, 80, 7, 'rgba(95,200,170,.3)') }); 
    at(c, 1040, 598, c => { for (let i = 0; i < 7; i++) L(c, `M${-60 + i * 8} ${-4 - i % 3 * 5}Q${-20 + i * 6} ${-40 + i * 9} ${10 + i * 7} ${-10 + i % 2 * 9}T${70 - i * 4}-6`, ['#5ff', '#ff5fbe', '#ffe45c', '#25202e'][i % 4], 5); R(c, -16, -20, 44, 22, '#e8e0ff', 4); if (Math.sin(now * 5) > .8) L(c, 'M6-20l-6-14l12-6l-5-16', '#fff', 3) });
  },
  people: () => [{ who: 'marge', x: 640, y: 604, k: .92, dir: 1, hands: speaking('marge') || solved('off') ? null : [[74, -146 + Math.sin(now * 14) * 4], [56, -146 + Math.cos(now * 13) * 4]] }],
  fg(c) { glow(c, 800, 340, 420, 'rgba(120,200,255,.12)') },
};
const ladle = (c, k = 1) => at(c, 0, 0, c => { L(c, 'M0-60Q14-20 0 0', '#ffe45c', 9); F(c, 'M-24-4L24-4Q22 24 0 24Q-22 24-24-4Z', '#ffe45c', 8) }, k);
/* the game inside the game. Flat colors, because it only has sixteen of them */
const QS = { room: 0, x: 200, troll: true, float: false, open: false, t: 0 };
SCENES.quest = {
  era: 'off', title: "King Wendell's Quest for the Ladle", look: 'ega', noHero: 1, noRewind: 1, music: 'quest',
  bg(c) {
    const q = QS.room; R(c, 0, 0, W, H, '#5555ff'); R(c, 0, 0, W, 130, '#0000aa');
    [[200, 120], [620, 90], [1010, 150]].forEach(([x, y]) => { const X = (x + now * 12) % 1500 - 100; R(c, X, y, 150, 30, '#fff'); R(c, X + 30, y - 24, 80, 30, '#fff') });
    if (q === 0) { F(c, 'M0 340L180 200L330 330L520 180L720 340L960 220L1280 350L1280 480L0 480Z', '#555'); F(c, 'M490 206L520 180L556 210L530 222ZM160 218L180 200L206 222Z', '#fff'); R(c, 0, 400, W, 320, '#00aa00'); for (let i = 0; i < 60; i++) R(c, (i * 197) % 1280, 420 + (i * 83) % 260, 16, 8, i % 2 ? '#55ff55' : '#005500'); [[90, 470], [330, 440], [1180, 470]].forEach(([x, y]) => { R(c, x - 14, y - 60, 28, 80, '#aa5500'); O(c, x, y - 110, 74, '#005500', 80); O(c, x - 14, y - 126, 46, '#00aa00', 46) }); F(c, 'M700 400L980 400L1060 720L560 720Z', '#0000aa'); for (let i = 0; i < 12; i++) R(c, 700 + (i * 71 + now * 40) % 240, 420 + i * 25, 44, 6, '#5555ff'); F(c, 'M620 500Q810 420 1010 500L1010 560Q810 480 620 560Z', '#aa5500'); for (let i = 0; i < 10; i++) L(c, `M${636 + i * 40} ${500 - Math.sin(i / 9 * 3.1) * 36}v-46`, '#555', 9); L(c, 'M630 450Q810 372 1000 450', '#aa5500', 12) }
    if (q === 1) { R(c, 0, 400, W, 320, '#00aa00'); R(c, 700, 120, 520, 360, '#aaa'); for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) if ((i + j) % 2) R(c, 704 + i * 58, 124 + j * 40, 54, 36, '#888'); [[680, 60], [1160, 60]].forEach(([x, y]) => { R(c, x, y, 90, 430, '#aaa'); R(c, x + 60, y, 30, 430, '#555'); F(c, `M${x - 14} ${y}L${x + 45} ${y - 90}L${x + 104} ${y}Z`, '#aa0000'); R(c, x + 34, y + 60, 20, 46, '#000') }); for (let i = 0; i < 8; i++) R(c, 774 + i * 50, 92, 28, 30, '#aaa'); R(c, 890, 270, 140, 210, '#aa5500'); R(c, 902, 282, 116, 198, QS.open ? '#000' : '#884400'); if (!QS.open) { R(c, 958, 282, 5, 198, '#000'); R(c, 936, 380, 12, 12, '#ffff55') } R(c, 440, 470, 840, 110, '#0000aa'); for (let i = 0; i < 16; i++) R(c, 450 + (i * 97 + now * 30) % 780, 482 + (i % 5) * 20, 54, 6, '#55ffff'); F(c, `M${560 + Math.sin(now) * 60} 520l34-26l0 26Z`, '#555') }
    if (q === 2) { R(c, 0, 0, W, 480, '#555'); for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) if ((i + j) % 2) R(c, i * 110, j * 40, 104, 36, '#666'); R(c, 0, 460, W, 260, '#aa0000'); for (let j = 0; j < 5; j++) for (let i = 0; i < 16; i++) if ((i + j) % 2) R(c, i * 84, 460 + j * 52, 84, 52, '#aa5500'); [[200], [1010]].forEach(([x]) => { R(c, x, 90, 80, 230, '#aa00aa'); tri(c, [[x, 320], [x + 40, 280], [x + 80, 320]], '#555'); R(c, x + 30, 150, 20, 90, '#ffff55') }); glow(c, 640, 300, 320, 'rgba(255,255,160,.9)'); R(c, 560, 420, 160, 90, '#aaa'); R(c, 540, 400, 200, 26, '#fff'); if (!QS.won) at(c, 640, 356, c => ladle(c, 1.7)) }
  },
  live(c) {
    if (QS.room === 0 && QS.troll) at(c, 830, 520, c => { const b = Math.sin(now * 3) * 4; R(c, -30, -40, 26, 50, '#00aa00'); R(c, 8, -40, 26, 50, '#00aa00'); O(c, 0, -90 + b, 62, '#00aa00', 66); O(c, 0, -166 + b, 40, '#55ff55', 38); O(c, -16, -174 + b, 9, '#fff'); O(c, 16, -174 + b, 9, '#fff'); O(c, -14, -173 + b, 4, '#000'); O(c, 18, -173 + b, 4, '#000'); R(c, -20, -152 + b, 40, 12, '#000'); R(c, -12, -152 + b, 7, 9, '#fff'); R(c, 6, -152 + b, 7, 9, '#fff'); L(c, 'M56-110L92-190', '#aa5500', 22); R(c, -44, -56, 88, 22, '#aa5500') });
    const x = QS.x, w = QS.walk ? Math.sin(now * 12) * 14 : 0, f = QS.float ? 1 : 0; at(c, x, (QS.room === 1 && f ? 540 : 600) + (f ? Math.sin(now * 3) * 5 : 0), c => { if (f) { F(c, 'M-70-20L70-20L44 26L-44 26Z', '#aa0000'); L(c, 'M44-20Q90-80 70-110', '#ffff55', 9) } else { L(c, `M-10-60L${-12 - w} 0M10-60L${12 + w} 0`, '#0000aa', 18); O(c, -12 - w, 2, 13, '#aa5500', 8); O(c, 14 + w, 2, 13, '#aa5500', 8) } R(c, -24, -124, 48, 70, '#aa0000'); R(c, -24, -78, 48, 10, '#ffff55'); L(c, `M-22-114L${-38 + w}-70M22-114L${38 - w}-70`, '#aa0000', 15); O(c, 0, -146, 24, '#ff8060', 26); O(c, 10, -150, 4, '#000'); R(c, -26, -138, 48, 18, '#aa5500'); if (!f) { F(c, 'M-32-160L32-160L22-196L-20-196Z', '#aa0000'); L(c, 'M18-170Q50-210 34-230', '#ffff55', 8) } });
  },
  fg(c) { if (QS.flash) R(c, 0, 0, W, H, `rgba(255,255,255,${QS.flash})`) },
};

/* the same room in 2003, after everybody had gone home: a bare table, a coat, and the lights turned down */
function emptyParty(c) {
  at(c, 640, 640, c => { O(c, 0, 0, 150, 'rgba(20,8,30,.3)', 12); F(c, 'M-140-78L140-78L148-4L-148-4Z', '#fffdf5', 80); for (let i = 0; i < 10; i++) F(c, `M${-140 + i * 28}-78h28v14q-14 12-28 0Z`, i % 2 ? '#c8452f' : '#f0b63c'); O(c, -30, -84, 62, '#d9d2c8', 9); O(c, -30, -86, 50, '#c8c0b8', 7); [[52, -84], [88, -80], [118, -92]].forEach(([x, y], i) => at(c, x, y, c => R(c, -7, -16, 14, 18, '#c8452f', 2), 1, i === 1 ? 1.5 : 0)); });
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(72,74,140,.62)'; c.fillRect(0, 0, W, H); c.restore(); c.save(); c.globalCompositeOperation = 'screen'; glow(c, 640, 250, 420, 'rgba(255,214,140,.34)'); shaft(c, [[560, 330], [720, 330], [900, 716], [380, 716]], 'rgba(255,220,150,1)', .16); c.restore(); motes(c, 380, 200, 520, 440, 20, '255,232,190');
}
/* ---------- the party nobody left ---------- */
SCENES.party = {
  title: () => S.f.y2003 ? 'The clock room, 3:09 AM' : "Otto's retirement party", plate: () => S.f.y2003 ? 'e' : '', look: 'warm', start: [170, 630], k: .9, music: 'party', noRewind: 1,
  bg(c) {
    SCENES.clock.bg(c); c.fillStyle = 'rgba(255,190,110,.16)'; c.fillRect(0, 0, W, H); R(c, 1000, 244, 186, 332, '#4a2c34', 4); for (let i = 0; i < 5; i++) R(c, 1000 + i * 37, 244, 3, 332, 'rgba(20,8,30,.35)');
    roomHands(c, S.f.y2003 ? [3, 9] : [1, 50]); c.fillStyle = '#fffdf5'; at(c, 640, 128, c => { F(c, 'M-330-30Q0 20 330-30L330 30Q0 80-330 30Z', '#fffdf5'); [...'HAPPY RETIREMENT OTTO'].forEach((q, i) => { const x = -300 + i * 30, y = 23 - (x / 330) ** 2 * 24; T(c, q, x, y, 32, ['#c8452f', '#26407a', '#2f8f8c'][i % 3], { rot: -x / 330 * .15 }) }) });
    for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const x = 90 + i * 28 + k * 860, y = 92 + Math.sin(i / 8 * Math.PI) * 26; tri(c, [[x, y], [x + 24, y], [x + 12, y + 28]], ['#c8452f', '#f0b63c', '#2f8f8c', '#d2559f'][i % 4]) }
    for (let i = 0; i < 90; i++) { const x = (i * 137) % 1280, y = 590 + (i * 61) % 120; at(c, x, y, c => R(c, -4, -2, 8, 4, ['#c8452f', '#f0b63c', '#2f8f8c', '#d2559f'][i % 4]), 1, i) }
  },
  live(c) { gear(c, 470, 440, 78, 18, '#b07a36', now * .2); gear(c, 806, 452, 88, 20, '#c08c44', -now * .18); [[210, 260, '#c8452f'], [254, 226, '#f0b63c'], [1060, 250, '#2f8f8c'], [1108, 214, '#d2559f'], [1150, 262, '#f0b63c']].forEach(([x, y, col], i) => { const b = Math.sin(now * 1.2 + i) * 8; L(c, new Path2D(`M${x} ${y + 40 + b}Q${x + 12} ${y + 120} ${x + (i < 2 ? 20 : -10)} ${y + 210}`), 'rgba(255,255,255,.5)', 2); O(c, x, y + b, 33, col, 40); O(c, x - 11, y - 14 + b, 7, 'rgba(255,255,255,.5)', 11); tri(c, [[x - 6, y + 46 + b], [x + 6, y + 46 + b], [x, y + 36 + b]], col) }) },
  people: () => SCENES.party.cast?.() || [],
  fg(c) { if (S.f.y2003) return emptyParty(c); if (S.f.gifted && !hero.hold) at(c, 522, 540, c => ottoClock(c), .72); at(c, 640, 640, c => { O(c, 0, 0, 150, 'rgba(20,8,30,.25)', 12); F(c, 'M-140-78L140-78L148-4L-148-4Z', '#fffdf5', 80); for (let i = 0; i < 10; i++) F(c, `M${-140 + i * 28}-78h28v14q-14 12-28 0Z`, i % 2 ? '#c8452f' : '#f0b63c'); O(c, -30, -84, 62, '#d9d2c8', 9); R(c, -78, -128, 96, 44, '#fff3dc', 6); R(c, -78, -112, 96, 9, '#d2559f'); R(c, -62, -160, 64, 36, '#fff3dc', 6); R(c, -62, -148, 64, 7, '#2f8f8c'); for (let i = 0; i < 4; i++) { R(c, -52 + i * 14, -178, 5, 19, '#7ab8d8'); const f = 1 + Math.sin(now * 11 + i) * .2; O(c, -49.500 + i * 14, -183, 3.500, '#ffb43c', 6 * f); glow(c, -49 + i * 14, -183, 34, 'rgba(255,200,90,.5)') } F(c, 'M70-84L126-84Q122-108 98-108Q74-108 70-84Z', '#7ad0c0'); [[52, -84], [118, -92]].forEach(([x, y]) => R(c, x, y - 16, 14, 18, '#c8452f', 2)) }) ; motes(c, 100, 90, 1080, 460, 30, '255,220,140') },
};
