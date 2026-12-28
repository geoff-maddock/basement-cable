/* Bodies. Each is a list of soft blobs tied to bones, melted into one skin and hung on a skeleton, so elbows and necks bend smoothly. */
import { THREE, clamp, lerp, toon } from './base.js';
const rgb = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
export const cap = (b, a, c, r0, r1, col, k = .03) => ({ t: 0, b, a, c, r0, r1, col: rgb(col), k }), ball = (b, a, s, col, k = .03) => ({ t: 1, b, a, s: typeof s === 'number' ? [s, s, s] : s, col: rgb(col), k });
function dist(p, x, y, z) {
  if (p.t === 1) { const s = p.s, X = (x - p.a[0]) / s[0], Y = (y - p.a[1]) / s[1], Z = (z - p.a[2]) / s[2], l = Math.sqrt(X * X + Y * Y + Z * Z), g = Math.sqrt(X * X / (s[0] * s[0]) + Y * Y / (s[1] * s[1]) + Z * Z / (s[2] * s[2])); return g < 1e-6 ? -Math.min(...s) : l * (l - 1) / g; }
  const a = p.a, bx = p.c[0] - a[0], by = p.c[1] - a[1], bz = p.c[2] - a[2], X = x - a[0], Y = y - a[1], Z = z - a[2], h = clamp((X * bx + Y * by + Z * bz) / (bx * bx + by * by + bz * bz)), dx = X - bx * h, dy = Y - by * h, dz = Z - bz * h; return Math.sqrt(dx * dx + dy * dy + dz * dz) - lerp(p.r0, p.r1, h);
}
export function melt(prims, cell, bones, soft = .03) {
  const lo = [9, 9, 9], hi = [-9, -9, -9];
  for (const p of prims) { p.lo = []; p.hi = []; for (let i = 0; i < 3; i++) { p.lo[i] = p.t ? p.a[i] - p.s[i] : Math.min(p.a[i] - p.r0, p.c[i] - p.r1); p.hi[i] = p.t ? p.a[i] + p.s[i] : Math.max(p.a[i] + p.r0, p.c[i] + p.r1); lo[i] = Math.min(lo[i], p.lo[i] - cell * 3); hi[i] = Math.max(hi[i], p.hi[i] + cell * 3); } }
  const N = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / cell) + 1), [nx, ny, nz] = N, F = new Float32Array(nx * ny * nz).fill(1), at = (x, y, z) => x + nx * (y + ny * z);
  for (const p of prims) { const m = p.k + cell * 3, r0 = [0, 1, 2].map(i => Math.max(0, Math.floor((p.lo[i] - m - lo[i]) / cell))), r1 = [0, 1, 2].map(i => Math.min(N[i] - 1, Math.ceil((p.hi[i] + m - lo[i]) / cell)));
    for (let z = r0[2]; z <= r1[2]; z++) for (let y = r0[1]; y <= r1[1]; y++) for (let x = r0[0], i = at(x, y, z); x <= r1[0]; x++, i++) { const d = dist(p, lo[0] + x * cell, lo[1] + y * cell, lo[2] + z * cell), f = F[i], h = Math.max(p.k - Math.abs(d - f), 0) / p.k; F[i] = Math.min(d, f) - h * h * p.k * .25; } }
  /* surface nets: one point in each cell that the surface crosses */
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], idx = [], c = [];
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) { let s = 0; for (let k = 0; k < 8; k++) { c[k] = F[at(x + (k & 1), y + (k >> 1 & 1), z + (k >> 2))]; if (c[k] < 0) s++; } if (!s || s === 8) continue; let X = 0, Y = 0, Z = 0, n = 0; for (let k = 0; k < 8; k++) for (const e of [1, 2, 4]) if (!(k & e)) { const a = c[k], b = c[k | e]; if (a < 0 !== b < 0) { const t = a / (a - b); X += (k & 1) + (e === 1 ? t : 0); Y += (k >> 1 & 1) + (e === 2 ? t : 0); Z += (k >> 2) + (e === 4 ? t : 0); n++; } } id[at(x, y, z)] = P.length / 3; P.push(lo[0] + (x + X / n) * cell, lo[1] + (y + Y / n) * cell, lo[2] + (z + Z / n) * cell); }
  const q = (a, b, c2, d, f) => f ? idx.push(a, b, c2, a, c2, d) : idx.push(a, c2, b, a, d, c2);
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const a = F[at(x, y, z)] < 0;
    if (a !== F[at(x + 1, y, z)] < 0) q(id[at(x, y - 1, z - 1)], id[at(x, y, z - 1)], id[at(x, y, z)], id[at(x, y - 1, z)], a); if (a !== F[at(x, y + 1, z)] < 0) q(id[at(x - 1, y, z - 1)], id[at(x - 1, y, z)], id[at(x, y, z)], id[at(x, y, z - 1)], a); if (a !== F[at(x, y, z + 1)] < 0) q(id[at(x - 1, y - 1, z)], id[at(x, y - 1, z)], id[at(x, y, z)], id[at(x - 1, y, z)], a); }
  const n = P.length / 3, col = new Float32Array(n * 3), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), bi = {}; bones.forEach((b, i) => bi[b] = i);
  for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], D = prims.map(p => dist(p, x, y, z)), best = Math.min(...D), w = new Map(); let ct = 0; const cc = [0, 0, 0];
    prims.forEach((p, k) => { const g = Math.exp(-Math.max(0, D[k]) / soft * 2.2); if (g > .01) w.set(p.b, Math.max(w.get(p.b) || 0, g)); const e = Math.exp(-(D[k] - best) / (cell * .16)); if (e > .02) { ct += e; for (let j = 0; j < 3; j++) cc[j] += p.col[j] * e; } });
    for (let j = 0; j < 3; j++) col[i * 3 + j] = cc[j] / ct; const s = [...w].sort((a, b) => b[1] - a[1]).slice(0, 4); if (!s.length) s.push([prims[D.indexOf(best)].b, 1]); const tot = s.reduce((a, b) => a + b[1], 0); s.forEach(([b, g], j) => { si[i * 4 + j] = bi[b]; sw[i * 4 + j] = g / tot; }); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(idx); g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); return g;
}
/* bones: name: [parent, x, y, z] where it sits in the resting pose */
export function rig(bones) { const B = {}; for (const n in bones) { const [p, x, y, z] = bones[n], b = new THREE.Bone(), q = p ? bones[p] : [0, 0, 0, 0]; b.name = n; b.position.set(x - q[1], y - q[2], z - q[3]); b.userData.home = b.position.clone(); if (p) B[p].add(b); B[n] = b; } return B; }
const GEO = {};
export function skinned(key, prims, cell, bones, B) { const names = Object.keys(bones), g = GEO[key] ??= melt(prims(), cell, names), m = new THREE.SkinnedMesh(g, toon(0xffffff, { vertexColors: true })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.bind(new THREE.Skeleton(names.map(n => B[n]), names.map(n => new THREE.Matrix4().makeTranslation(-bones[n][1], -bones[n][2], -bones[n][3]))), new THREE.Matrix4()); return m; }
