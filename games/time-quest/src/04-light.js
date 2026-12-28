/* light, camera and depth. Every place gets a light source, a rim on the figures, a soft bloom, and something close to the lens */
const CAM = { x: 640, y: 360, z: 1 }, MORE = {}, LIFE = {}, FORE = {};
/* side: where the light comes from. rim: its color. dim: what the shadows turn */
const LIGHT = {
  square: { side: 1, rim: '#ffd98f', dim: '#0b0f3c', bloom: .5, vig: '10,8,44', wet: .2, y: 628 }, town: { side: -1, rim: '#ffd08a', dim: '#4a1f56', bloom: .4, vig: '70,20,60' }, home: { side: -1, rim: '#ffd597', dim: '#3a1840', bloom: .4, vig: '40,14,40' },
  clock: { side: 1, rim: '#fff0bd', dim: '#2a0f3a', bloom: .45, vig: '26,8,30', wet: .07, y: 632 }, party: { side: 1, rim: '#ffe2a0', dim: '#4a1836', bloom: .4, vig: '50,14,30' }, vault: { side: 1, rim: '#cfc2ff', dim: '#0d0740', bloom: .6, vig: '10,4,50', wet: .22, y: 630 },
  cave: { side: 1, rim: '#ffc46a', dim: '#2a0a04', bloom: .5, vig: '34,8,0' }, ledge: { side: 1, rim: '#ffd98f', dim: '#3a1206', bloom: .4, vig: '70,20,0' }, kaifeng: { side: 1, rim: '#fffaf0', dim: '#28303c', bloom: .12, vig: '90,66,40' }, teahouse: { side: 1, rim: '#fff6e0', dim: '#3a2418', bloom: .16, vig: '80,48,20' },
  scriptorium: { side: 1, rim: '#ffe9a0', dim: '#3a0a10', bloom: .15, vig: '60,10,0' }, garden: { side: -1, rim: '#fff3b8', dim: '#123a2a', bloom: .12, vig: '50,40,0' }, london: { side: -1, rim: '#ffffff', dim: '#1a1712', bloom: 0, vig: '60,50,30' }, hall: { side: -1, rim: '#ffffff', dim: '#1a1712', bloom: 0, vig: '60,50,30' },
  station: { side: 1, rim: '#fff0b0', dim: '#4a120c', bloom: .35, vig: '110,24,0' }, saloon: { side: 1, rim: '#ffe49a', dim: '#3a0c10', bloom: .45, vig: '50,8,0' }, office: { side: 1, rim: '#7af0ff', dim: '#1a0a4a', bloom: .6, vig: '20,4,60' },
};
/* ---- the camera leans in on whoever's talking ---- */
function camTick(dt) {
  let z = 1, x = 640, y = 360; if (mode === sceneMode && cur && cur.look !== 'ega' && !warp) {
    const w = talking?.who; if (w && w !== 'nar') { const a = w === 'della' ? [hero.x, hero.y] : ANCH[w]; if (a) { z = 1.3; x = lerp(a[0], hero.x, w === 'della' ? 0 : .28); y = 392 } } else if (CAM.shot) [x, y, z] = CAM.shot; else if (w) z = 1.05;
  } if (REDUCED) z = 1; const k = 1 - Math.exp(-dt * 3.2), hw = 640 / z, hh = 360 / z; CAM.z += (z - CAM.z) * k; CAM.x += (clamp(x, hw, W - hw) - CAM.x) * k; CAM.y += (clamp(y, hh, H - hh) - CAM.y) * k;
  CAM.x = clamp(CAM.x, 640 / CAM.z, W - 640 / CAM.z); CAM.y = clamp(CAM.y, 360 / CAM.z, H - 360 / CAM.z);
}
const aim = c => { c.translate(640, 360); c.scale(CAM.z, CAM.z); c.translate(-CAM.x, -CAM.y) }, seen = ([x, y]) => [(x - CAM.x) * CAM.z + 640, (y - CAM.y) * CAM.z + 360], fromScreen = (x, y) => [(x - 640) / CAM.z + CAM.x, (y - 360) / CAM.z + CAM.y];
/* ---- light on the figures: a bright edge toward the lamp, a dark one away from it, and darker feet ---- */
let sheetR = mk(1, 1);
function sliver(src, dx, dy, col, a, m = 'source-atop') { const q = sized(sheetR); q.drawImage(src, 0, 0); q.globalCompositeOperation = 'destination-out'; q.drawImage(src, dx, dy); q.globalCompositeOperation = 'source-in'; q.fillStyle = col; q.fillRect(0, 0, view.width, view.height); const c = src.getContext('2d'); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = m; c.globalAlpha = a; c.drawImage(sheetR, 0, 0); c.restore() }
function relight(src, s) {
  const l = LIGHT[s.id]; if (!l) return; const w = RES * CAM.z, c = src.getContext('2d'); sliver(src, l.side * 9 * w, -2 * w, l.dim, .3); sliver(src, -l.side * 3.4 * w, 2.6 * w, l.rim, s.look === 'engr' ? .5 : .8);
  c.save(); c.setTransform(RES, 0, 0, RES, 0, 0); c.globalCompositeOperation = 'source-atop'; const y0 = seen([0, 470])[1], y1 = seen([0, 640])[1], q = c.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, l.dim + '00'); q.addColorStop(1, l.dim + '66'); c.fillStyle = q; c.fillRect(0, 0, W, H); c.restore();
}
/* wet stones and polished floors */
function mirror(c, src, s) { const l = LIGHT[s.id]; if (!l?.wet) return; c.save(); c.beginPath(); c.rect(0, l.y - 26, W, H); c.clip(); c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.rect(BOX[0], 0, BOX[2], view.height); c.clip(); c.setTransform(RES, 0, 0, RES, 0, 0); const y = seen([0, l.y])[1]; c.translate(0, 2 * y); c.scale(1, -1); c.globalAlpha = l.wet; c.drawImage(src, 0, 0, W, H); c.restore() }
/* ---- finishing a painted background: bloom from the lamps, then a vignette ---- */
function glaze(q, p, s) {
  const l = LIGHT[s.id]; if (!l) return; const w = p.width, h = p.height; q.save(); q.setTransform(1, 0, 0, 1, 0, 0);
  if (l.bloom) { let a = mk(w / 6, h / 6), c = a.getContext('2d'); c.drawImage(p, 0, 0, a.width, a.height); c.globalCompositeOperation = 'multiply'; c.drawImage(a, 0, 0); c.drawImage(a, 0, 0); for (const k of [2, 2, 2]) { const b = mk(a.width / k, a.height / k), d = b.getContext('2d'); d.imageSmoothingQuality = 'high'; d.drawImage(a, 0, 0, b.width, b.height); a = b } for (const k of [2, 2, 2]) { const b = mk(a.width * k, a.height * k), d = b.getContext('2d'); d.imageSmoothingQuality = 'high'; d.drawImage(a, 0, 0, b.width, b.height); a = b } q.globalCompositeOperation = 'screen'; q.globalAlpha = l.bloom; q.imageSmoothingQuality = 'high'; q.drawImage(a, 0, 0, w, h); q.globalAlpha = 1 }
  q.globalCompositeOperation = 'multiply'; const v = q.createRadialGradient(w / 2, h * .46, h * .42, w / 2, h * .46, w * .66); v.addColorStop(0, 'rgba(255,255,255,0)'); v.addColorStop(1, `rgba(${l.vig},.62)`); q.fillStyle = v; q.fillRect(0, 0, w, h); q.restore();
}
/* things near the lens slide a little as Della walks, which is most of what makes a flat picture look deep */
function front(c, s) { const f = FORE[s.id]; if (!f) return; c.save(); c.translate(640, 360); const z = 1 + (CAM.z - 1) * 1.5; c.scale(z, z); c.translate(-640 - (REDUCED ? 0 : (hero.x - 640) * .045) - (CAM.x - 640) * 1.2, -360 - (CAM.y - 360)); f(c); c.restore() }
