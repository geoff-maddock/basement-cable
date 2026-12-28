/* ---------- the monastery, 1320: a painted book page ---------- */
const BLACK = 'UnifrakturMaguntia,"Old English Text MT",serif', FELL = '"IM Fell English SC",Garamond,Georgia,serif', RYE = 'Rye,Rockwell,serif';
function diaper(c, x, y, w, h, a, b, d, s = 46) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); R(c, x, y, w, h, a); for (let j = -1; j < h / s + 1; j++) for (let i = -1; i < w / s + 1; i++) { const X = x + i * s, Y = y + j * s; if ((i + j) & 1) F(c, poly([[X + s / 2, Y], [X + s, Y + s / 2], [X + s / 2, Y + s], [X, Y + s / 2]]), b); O(c, X + s / 2, Y + s / 2, 4, d); [[7, 0], [-7, 0], [0, 7], [0, -7]].forEach(([p, q]) => O(c, X + s / 2 + p, Y + s / 2 + q, 2.4, d)); L(c, poly([[X, Y + s / 2], [X + s / 2, Y], [X + s, Y + s / 2]], false), 'rgba(255,240,190,.35)', 1.5) } c.restore() }
const inked = (c, d, col, w = 3.5, sx) => { F(c, d, col, sx); L(c, d, '#2a1710', w) };
const ibox = (c, x, y, w, h, col, lw = 3.5) => { R(c, x, y, w, h, col); c.strokeStyle = '#2a1710'; c.lineWidth = lw; c.lineJoin = 'round'; c.strokeRect(x, y, w, h) };
function vineBorder(c, seed) { // both sides of the page
  const r = seeded(seed); for (const s of [0, 1]) { const X = s ? W - 46 : 0; R(c, X, 0, 46, H, '#f4e8cc'); R(c, s ? X : 42, 0, 5, H, '#d9a92c'); L(c, `M${s ? X + 2 : 44} 0V${H}`, '#2a1710', 1.5); const p = []; for (let y = -10; y < H + 20; y += 12) p.push([X + 23 + Math.sin(y * .035 + s) * 11, y]); L(c, poly(p, false), '#2f7a4c', 4); for (let y = 20; y < H; y += 34) { const x = X + 23 + Math.sin(y * .035 + s) * 11, d = (y / 34 | 0) % 2 ? 1 : -1, k = r(); at(c, x + d * 9, y, c => { if (k < .3) { O(c, 0, 0, 7, '#b8301e'); O(c, 0, 0, 3, '#f0c23c') } else if (k < .5) { O(c, 0, 0, 6, '#26407a') ; O(c, 0, 0, 2.5, '#fff') } else F(c, 'M-10 0Q0-11 10 0Q0 11-10 0Z', '#2f7a4c') }, 1, d * .6) } }
}
const garch = (c, x, y, w, h, col = '#c9c2b0') => { const p = `M${x - w / 2} ${y}L${x - w / 2} ${y - h * .6}Q${x - w / 2} ${y - h * .9} ${x} ${y - h}Q${x + w / 2} ${y - h * .9} ${x + w / 2} ${y - h * .6}L${x + w / 2} ${y}Z`; return p };
const stiles = (c, y, a, b) => { R(c, 46, y, W - 92, H - y, a); let q = y, h = 14, r = 0; while (q < H) { const w0 = 56 + (q - y) * .5, w1 = 56 + (q + h - y) * .5; for (let i = -14; i < 14; i++) if ((i + r) & 1) { c.fillStyle = b; c.beginPath(); c.moveTo(640 + i * w0, q); c.lineTo(640 + (i + 1) * w0, q); c.lineTo(640 + (i + 1) * w1, q + h); c.lineTo(640 + i * w1, q + h); c.fill() } q += h; h *= 1.3; r++ } L(c, `M46 ${y}H${W - 46}`, '#2a1710', 4) };
SCENES.scriptorium = {
  era: 'monk', look: 'manu', start: [220, 630], k: .9, music: 'monk',
  bg(c) {
    diaper(c, 0, 0, W, 580, '#b8301e', '#a82818', '#f0c23c'); stiles(c, 574, '#e8d8b0', '#3f7a6a');
    ibox(c, 46, 46, W - 92, 40, '#d9a92c'); for (let i = 0; i < 20; i++) O(c, 80 + i * 60, 66, 8, i % 2 ? '#26407a' : '#b8301e');
    [210, 640, 1066].forEach((x, i) => { const w = i === 1 ? 390 : 330, d = garch(c, x, 576, w, 470); L(c, d, '#2a1710', 26); L(c, d, '#e2d8c0', 19); }); // windows inside the arches
    [[210, 330], [1066, 330]].slice(0, 1).forEach(([x, y]) => { const d = garch(c, x + 26, y + 30, 120, 210); c.save(); c.clip(P2(d)); const cs = ['#3f6ab8', '#b8301e', '#f0c23c', '#2f8f5c', '#7a4aa8']; const r = seeded(5); for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) ibox(c, x - 40 + i * 27, y - 190 + j * 28, 27, 28, cs[r() * 5 | 0], 2.5); O(c, x + 26, y - 70, 34, '#f0c23c'); c.restore(); L(c, d, '#2a1710', 7) });
    // shelves of books
    ibox(c, 496, 190, 290, 190, '#8a5a32'); const bk = ['#26407a', '#b8301e', '#2f7a4c', '#d9a92c', '#6a3a7a']; for (let j = 0; j < 2; j++) { R(c, 504, 200 + j * 90, 274, 80, '#5a3420'); let x = 508, r = seeded(j + 3); while (x < 760) { const w = 14 + r() * 16, h = 50 + r() * 26; ibox(c, x, 280 + j * 90 - h, w, h, bk[r() * 5 | 0], 2.4); R(c, x + 2, 280 + j * 90 - h + 12, w - 4, 4, '#f0c23c'); x += w + 1.5 } }
    // garden door
    const d = garch(c, 1130, 576, 150, 330); F(c, d, '#8fc2d8'); c.save(); c.clip(P2(d)); O(c, 1100, 590, 120, '#4f9a5a', 70); O(c, 1190, 600, 90, '#3f8a4c', 90); O(c, 1160, 420, 30, '#f0c23c'); c.restore(); L(c, d, '#2a1710', 13); L(c, d, '#e2d8c0', 7);
    inked(c, 'M970 150L1162 150L1150 178L1162 206L970 206L982 178Z', '#fff6df', 3); T(c, 'Silence, please', 1066, 179, 25, '#8a2014', { f: BLACK, w: 160 }); 
    vineBorder(c, 4);
  },
  live(c) { vdoor(c, 104, 584, .9); capsule(c, 206, 592, .85, '#7a8a90') },
  people: () => [{ who: 'anselm', x: 596, y: 592, k: .9, dir: 1, hands: [[56, -124 + Math.sin(now * 6) * 3], [40, -110]], }],
  fg(c) { // the great desk with the page on it
    inked(c, 'M640 470L836 440L846 456L650 488Z', '#8a5a32'); inked(c, 'M664 486L684 482L700 596L672 596ZM800 462L822 458L836 596L808 596Z', '#8a5a32'); inked(c, 'M646 462L672 380L852 356L838 440Z', '#fff6df', 3.5); at(c, 752, 408, c => { c.transform(1, -.14, -.16, 1, 0, 0); R(c, -70, -34, 34, 34, '#26407a'); T(c, 'S', -53, -17, 30, '#f0c23c', { f: BLACK }); for (let i = 0; i < 5; i++) R(c, i < 3 ? -30 : -70, -32 + i * 13, i < 3 ? 80 : 120, 4, '#5a4030'); const gone = !solved('monk'); if (!gone) at(c, 58, 24, c => { snail(c, 0, 0, .14, 1); snail(c, -30, 0, .1, 1); F(c, 'M16 0Q14-14 22-16Q34-14 30 0Z', '#4f9a3a') }) });
    ibox(c, 850, 480, 60, 10, '#8a5a32'); inked(c, 'M866 480L868 456L888 456L890 480Z', '#2b2830', 3); L(c, 'M878 458L902 400', '#fff6df', 5); if (!flag('quill')) { L(c, 'M944 588L1004 372', '#2a1710', 11); L(c, 'M944 588L1004 372', '#f8efd8', 6); inked(c, 'M976 470Q1010 420 1018 330Q986 372 966 440Z', '#fffdf5', 3) }
  },
  };
SCENES.garden = {
  era: 'monk', title: 'The kitchen garden, 1320', look: 'manu', start: [190, 630], k: .9, music: 'monk', rew: 'scriptorium',
  bg(c) {
    diaper(c, 0, 0, W, 460, '#d9a92c', '#e8c04a', '#b8301e', 52); inked(c, 'M46 470C200 380 360 400 480 440C640 380 800 400 900 430C1020 380 1160 390 1240 420L1240 600L46 600Z', '#7ab86a'); inked(c, 'M46 520C240 470 460 500 640 490C840 470 1060 500 1240 480L1240 720L46 720Z', '#4f9a5a'); const r = seeded(8); for (let i = 0; i < 90; i++) { const x = 60 + r() * 1160, y = 520 + r() * 180; L(c, `M${x | 0} ${y | 0}l-5-10M${x | 0} ${y | 0}l0-13M${x | 0} ${y | 0}l6-10`, '#2f7a4c', 2.4); if (r() < .3) { O(c, x + 12, y - 8, 5, r() < .5 ? '#b8301e' : '#fffdf5'); O(c, x + 12, y - 8, 2, '#f0c23c') } }
    [[150, 420, 1.1], [1030, 380, .9], [560, 420, .75]].forEach(([x, y, k]) => at(c, x, y, c => { inked(c, 'M-9 0L-7-80L7-80L9 0Z', '#8a5a32'); inked(c, 'M0-210C40-200 60-160 54-120C48-80 20-64 0-64C-20-64-48-80-54-120C-60-160-40-200 0-210Z', '#2f7a4c', 4); for (let j = 0; j < 14; j++) O(c, Math.sin(j * 2.4) * (12 + j * 2), -128 + Math.cos(j * 2.4) * (14 + j * 3.4), 6, j % 3 ? '#5aa85a' : '#c8452f') }, k));
    // the wall and the gate
    ibox(c, 700, 250, 540, 200, '#c9c2b0'); for (let j = 0; j < 7; j++) for (let i = 0; i < 10; i++) { c.strokeStyle = 'rgba(42,23,16,.35)'; c.lineWidth = 2; if (i || !(j % 2)) c.strokeRect(700 + i * 58 - (j % 2) * 28, 250 + j * 29, 58, 29) } for (let i = 0; i < 9; i++) ibox(c, 700 + i * 62, 220, 40, 34, '#c9c2b0'); const d = garch(c, 1140, 452, 110, 210); F(c, d, '#5a3420'); L(c, d, '#2a1710', 9); 
    const e = garch(c, 104, 580, 110, 280); F(c, e, '#8a6a4a'); L(c, e, '#2a1710', 10); L(c, e, '#e2d8c0', 5);
    // vegetable bed
    inked(c, 'M390 560L640 552L668 594L372 602Z', '#7a4a2a'); for (let i = 0; i < 6; i++) { const x = 412 + i * 42; O(c, x, 576 - i, 9, '#3a2010', 5); L(c, `M${x} ${574 - i}l-3-9M${x} ${574 - i}l4-8`, '#5aa85a', 3) } ibox(c, 640, 520, 6, 60, '#8a5a32'); ibox(c, 612, 504, 62, 26, '#fff6df'); T(c, 'LETTUCE', 643, 518, 13, '#2a1710', { f: FELL, w: 52 }); vineBorder(c, 9);
  },
  live(c) {
    cow(c, 290, 590, .82, 1); if (!flag('pot')) at(c, 480, 540, c => { L(c, 'M-60 50L0-90L60 50', '#5a3420', 8); L(c, 'M0-90L0-44', '#33303c', 4); O(c, 0, 48, 36, '#33303c', 10); L(c, 'M-30 48L30 40M-26 40L28 50', '#5a3420', 10); F(c, 'M-36-34Q-44 26 0 26Q44 26 36-34Z', '#6d6a72', 14); L(c, 'M-36-34Q-44 26 0 26Q44 26 36-34Z', '#2a1710', 4); ibox(c, -41, -42, 82, 11, '#4a4852') });
    else at(c, 480, 540, c => { L(c, 'M-60 50L0-90L60 50', '#5a3420', 8); O(c, 0, 48, 36, '#33303c', 10); L(c, 'M-30 48L30 40M-26 40L28 50', '#5a3420', 10) });
  },
  people: () => solved('monk') && S.f.monkEnd === 'lettuce' ? [] : [{ who: 'helix', x: 1000, y: 606, top: 390, draw: (c, t) => snail(c, 1000, 606, 1.12, -1, { talk: t, up: !solved('monk'), angry: !solved('monk'), lance: !solved('monk'), top: c => { if (!solved('monk')) at(c, -4, -74, tinBox, 1, .05) } }) }, { who: 'squire', x: 830, y: 566, top: 430, draw: (c, t) => snail(c, 838, 566, .5, -1, { talk: t, shell: '#26407a', v: 1, lance: false }) }, { x: 1160, y: 560, draw: c => snail(c, 1160, 560, .45, -1, { shell: '#2f7a4c', v: 2, shield: false, up: 1 }) }],
};
Object.assign(WHO, { helix: { name: 'Sir Helix', col: '#a83226', v: 46 }, squire: { name: 'The squire', col: '#26407a', v: 76 } });

/* ---------- London, 1752: an engraving ---------- */
const PAP = '#efe6d0', EI = '#1d1a18';
function hatch(c, d, gap = 6, ang = .8, a = .55, w = 1.2) { c.save(); c.clip(typeof d === 'string' ? P2(d) : d); c.translate(640, 360); c.rotate(ang); c.strokeStyle = `rgba(29,26,24,${a})`; c.lineWidth = w; c.beginPath(); for (let y = -760; y < 760; y += gap) { c.moveTo(-800, y); c.lineTo(800, y) } c.stroke(); c.restore() }
const rect = (x, y, w, h) => { const p = new Path2D(); p.rect(x, y, w, h); return p };
const ebox = (c, x, y, w, h, col = PAP, lw = 2.5) => { R(c, x, y, w, h, col); c.strokeStyle = EI; c.lineWidth = lw; c.strokeRect(x, y, w, h) };
function sash(c, x, y, w, h, dark = 1) { ebox(c, x - 6, y - 6, w + 12, h + 12); ebox(c, x, y, w, h, '#6d6860'); hatch(c, rect(x, y, w, h), 4, .8, .6); for (let i = 1; i < 3; i++) R(c, x + w * i / 3 - 1.5, y, 3, h, PAP); for (let j = 1; j < 4; j++) R(c, x, y + h * j / 4 - 1.5, w, 3, PAP); R(c, x - 12, y + h + 6, w + 24, 6, PAP); L(c, `M${x - 12} ${y + h + 12}h${w + 24}`, EI, 2.5) }
function terrace(c, x, w, top, seed, floors = 3) { R(c, x, top, w, 580 - top, PAP); const r = seeded(seed); c.strokeStyle = 'rgba(29,26,24,.28)'; c.lineWidth = 1; for (let y = top + 10, j = 0; y < 576; y += 11, j++) for (let X = x + (j % 2) * 13; X < x + w; X += 27) if (r() < .42) c.strokeRect(X, y, 25, 9); c.strokeStyle = EI; c.lineWidth = 3; c.strokeRect(x, top, w, 580 - top); ebox(c, x - 8, top - 16, w + 16, 18); hatch(c, rect(x + w - 26, top, 26, 580 - top), 5, .8, .6) }
SCENES.london = {
  era: 'lon', look: 'engr', start: [210, 630], k: .88, music: 'london',
  bg(c) {
    R(c, 0, 0, W, H, PAP); c.strokeStyle = 'rgba(29,26,24,.3)'; c.lineWidth = 1; for (let y = 50; y < 330; y += 7) { c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + Math.sin(x * .012 + y * .05) * 5); c.stroke() } [[300, 130, 1.3], [860, 100, 1], [560, 170, .8]].forEach(([x, y, k]) => at(c, x, y, c => { const d = 'M-90 26C-104-4-66-14-56-8C-50-44-6-46 6-22C36-40 60-28 58-4C92-10 104 14 88 26Z'; F(c, d, PAP); L(c, d, EI, 2); }, k));
    // the dome
    at(c, 640, 330, c => { ebox(c, -96, -30, 192, 90); hatch(c, rect(20, -30, 76, 90), 5); for (let i = 0; i < 9; i++) ebox(c, -90 + i * 21, -20, 9, 76, PAP, 1.5); const d = 'M-84-30Q-80-138 0-146Q80-138 84-30Z'; F(c, d, PAP); L(c, d, EI, 3); hatch(c, 'M10-30L10-146Q80-138 84-30Z', 4.500); for (let i = -2; i < 3; i++) L(c, `M${i * 32}-30Q${i * 28}-110 0-146`, EI, 1.5); ebox(c, -13, -176, 26, 32); F(c, 'M-15-176Q0-200 15-176Z', PAP); L(c, 'M-15-176Q0-200 15-176ZM0-190V-216M-8-206H8', EI, 2.5) }, 1.05);
    terrace(c, -20, 270, 190, 4); terrace(c, 250, 220, 250, 6); terrace(c, 1090, 220, 210, 8); terrace(c, 770, 320, 150, 11);
    [[30, 230], [140, 230]].forEach(([x, y]) => sash(c, x, y, 60, 96)); [[280, 290], [380, 290]].forEach(([x, y]) => sash(c, x, y, 54, 90)); sash(c, 1130, 256, 64, 100); sash(c, 1216, 256, 50, 100); [[806, 190], [902, 190], [998, 190]].forEach(([x, y]) => sash(c, x, y, 58, 88));
    ebox(c, 276, 420, 168, 160); hatch(c, rect(276, 420, 168, 160), 5, 1.2, .3); ebox(c, 296, 440, 128, 100, '#6d6860'); hatch(c, rect(296, 440, 128, 100), 4); T(c, 'CALENDARS', 360, 410, 19, EI, { f: FELL }); T(c, 'half price', 360, 490, 23, PAP, { f: FELL });
    // Mrs. Tull's door
    ebox(c, 884, 330, 124, 250); F(c, 'M868 330L1024 330L946 290Z', PAP); L(c, 'M868 330L1024 330L946 290Z', EI, 3); hatch(c, 'M946 290L1024 330L946 330Z', 4); ebox(c, 902, 386, 88, 194, '#4a4640'); hatch(c, rect(902, 386, 88, 194), 4, .8, .7); [[912, 398], [950, 398], [912, 476], [950, 476]].forEach(([x, y]) => { c.strokeStyle = PAP; c.lineWidth = 1.5; c.strokeRect(x, y, 30, 64) }); F(c, 'M902 384A44 34 0 0 1 990 384Z', '#8d877c'); L(c, 'M902 384A44 34 0 0 1 990 384ZM946 384V350M946 384L916 360M946 384L976 360', EI, 2); O(c, 980, 486, 5, '#c9b26a'); ebox(c, 876, 576, 140, 14); 
    ebox(c, 786, 340, 88, 118); T(c, 'ELEVEN', 830, 360, 19, EI, { f: FELL }); T(c, 'ROOMS', 830, 380, 19, EI, { f: FELL }); T(c, 'the 3rd', 830, 404, 15, EI, { f: FELL }); T(c, 'to the 13th', 830, 420, 15, EI, { f: FELL }); T(c, 'NO VACANCY', 830, 444, 13, '#a83226', { f: FELL });
    // cobbles
    R(c, 0, 580, W, 140, '#ddd3ba'); L(c, `M0 580H${W}`, EI, 4); const r = seeded(4); for (let j = 0; j < 8; j++) for (let i = -1; i < 26; i++) { const w = 44 + j * 7, x = 640 + (i - 12.5) * w * 1.15 + (j % 2) * w / 2, y = 590 + j * 13 + j * j; c.strokeStyle = `rgba(29,26,24,${.25 + r() * .3})`; c.lineWidth = 1.4; c.beginPath(); c.ellipse(x, y, w * .5, 6 + j * .8, 0, Math.PI, TAU); c.stroke() } hatch(c, rect(0, 580, W, 16), 4, 0, .4);
    // wet patch under the window
    O(c, 1166, 620, 66, 'rgba(29,26,24,.35)', 12); O(c, 1146, 612, 24, 'rgba(29,26,24,.3)', 6); for (let i = 0; i < 6; i++) O(c, 1110 + i * 24, 630 + (i % 3) * 5, 5, 'rgba(29,26,24,.35)', 2.5);
  },
  live(c) {
    vdoor(c, 60, 588, .9); capsule(c, 168, 596, .88, '#8d8a80'); at(c, 1068, 596, c => { ebox(c, -44, -66, 88, 10); L(c, 'M-34-56L-38 0M34-56L38 0', EI, 5); if (!has('lease')) { ebox(c, -34, -78, 56, 11, '#fffdf5', 2); ebox(c, -30, -86, 54, 8, '#fffdf5', 2) } else ebox(c, -34, -74, 56, 7, '#fffdf5', 2); O(c, 34, -74, 7, EI); L(c, 'M34-78L42-108', EI, 3) });
    at(c, 1162, 250, c => { const p = Math.sin(now * .7) > .4; if (p) { O(c, 0, 26, 15, '#d8cdb4'); F(c, 'M-20 22Q0-6 20 22Z', '#fffdf5'); L(c, 'M-20 22Q0-6 20 22Z', EI, 2) } ebox(c, 14, 88, 30, 18, '#fffdf5', 2.5); L(c, 'M44 92q10 4 0 10', EI, 3) });
  },
  people: () => { const s = solved('lon'), l = []; if (!s) { for (let i = 0; i < 3; i++) l.push({ x: 490 + i * 46, y: 584 + (i % 2) * 6, draw: c => at(c, 490 + i * 46, 584 + (i % 2) * 6, c => { const b = Math.abs(Math.sin(now * 3 + i)) * 6; F(c, `M-22 0L-26-90Q-26-130 0-132Q26-130 26-90L22 0Z`, ['#7d776c', '#5f5a52', '#8d877a'][i]); O(c, 0, -152 - b * .3, 18, '#d8c8b0', 21); F(c, 'M-34-160Q0-150 34-160L18-168L16-188L-16-188L-18-168Z', EI); L(c, new Path2D(`M22-110L36 ${-150 - b}`), ['#7d776c', '#5f5a52', '#8d877a'][i], 11); O(c, 38, -156 - b, 9, '#d8c8b0') }) }); l.push({ who: 'bodkin', x: 652, y: 604, k: .88, dir: -1, hands: [[52, -230 + Math.sin(now * 3) * 6], [30, -150]], over: c => { L(c, 'M54-120L50-330', '#6a4a2c', 7); R(c, -32, -430, 164, 108, '#fffdf5', 3); c.strokeStyle = EI; c.lineWidth = 4; c.strokeRect(-32, -430, 164, 108); T(c, 'GIVE US', 50, -406, 21, EI, { f: FELL }); T(c, 'OUR ELEVEN', 50, -380, 21, EI, { f: FELL }); T(c, 'DAYS', 50, -350, 32, '#a83226', { f: FELL }) } }) } l.push({ who: 'tull', x: s ? 860 : 950, y: 606, k: .88, dir: -1, pose: 'hips' }); return l },
  fg(c) { if (solved('lon') && S.f.lonEnd === 'cheese') wisp(c, 946, 400, 7, '#9fb860', .2, 14) },
};
const HALL = []; for (let i = 0; i < 6; i++) HALL.push([128 + i * 205, 268, i + 3]); for (let i = 0; i < 5; i++) HALL.push([230 + i * 205, 576, i + 9]);
SCENES.hall = {
  era: 'lon', title: "Mrs. Tull's rooms, the 3rd to the 13th", look: 'engr', start: [640, 636], k: .74, fl: [606, 640], music: 'chase', noRewind: 1,
  bg(c) {
    R(c, 0, 0, W, H, '#e2d8c0'); for (let i = 0; i < 33; i++) { R(c, i * 40, 46, 20, 230, 'rgba(29,26,24,.06)'); R(c, i * 40, 320, 20, 260, 'rgba(29,26,24,.06)'); for (let j = 0; j < 12; j++) { const y = 66 + j * 44; if (y > 266 && y < 330) continue; O(c, i * 40 + 30, y, 3, 'rgba(29,26,24,.3)', 6) } }
    hatch(c, rect(0, 46, W, 30), 4, .8, .5); R(c, 0, 268, W, 20, '#8d877a'); L(c, `M0 268H${W}M0 288H${W}`, EI, 3); hatch(c, rect(0, 288, W, 34), 4, .8, .5); for (let i = 0; i < 46; i++) { const x = 6 + i * 28; if (HALL.some(d => d[1] < 300 && Math.abs(d[0] - x) < 52)) continue; R(c, x, 206, 6, 62, PAP); L(c, `M${x} 206v62M${x + 6} 206v62`, EI, 1.2) }
    R(c, 0, 576, W, 150, '#c9bfa4'); L(c, `M0 576H${W}`, EI, 4); for (let i = -12; i < 26; i++) L(c, `M${640 + (i - 7) * 90} 576L${640 + (i - 7) * 170} 720`, 'rgba(29,26,24,.4)', 1.5); R(c, 120, 600, 1040, 60, 'rgba(168,50,38,.28)');
  },
  live(c) { HALL.forEach((d, i) => hallDoor(c, d, 0)) },
};
function hallDoor(c, [x, y, n], open, who) { // open is 0 to 1
  ebox(c, x - 50, y - 176, 100, 176); ebox(c, x - 40, y - 166, 80, 166, '#1d1a18'); if (open > .02) { c.save(); c.beginPath(); c.rect(x - 40, y - 166, 80, 166); c.clip(); who?.(c); c.restore() }
  const w = 80 * (1 - open * .82); F(c, poly([[x - 40, y - 166], [x - 40 + w, y - 166 + open * 10], [x - 40 + w, y + open * 6], [x - 40, y]]), '#a39b88'); if (open < .3) { hatch(c, rect(x - 40, y - 166, w, 166), 6, .8, .25); [[-32, -156], [4, -156], [-32, -82], [4, -82]].forEach(([a, b]) => { c.strokeStyle = EI; c.lineWidth = 1.5; c.strokeRect(x + a * (w / 80), y + b, 28 * (w / 80), 62) }); O(c, x + 30, y - 84, 4, '#c9b26a') } L(c, poly([[x - 40, y - 166], [x - 40 + w, y - 166 + open * 10], [x - 40 + w, y + open * 6]], false), EI, 2.5); ebox(c, x - 17, y - 200, 34, 22, '#fffdf5', 2); T(c, n + (n === 3 ? 'rd' : 'th'), x, y - 188, 14, EI, { f: FELL });
}
