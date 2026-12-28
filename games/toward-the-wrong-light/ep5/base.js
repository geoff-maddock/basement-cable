/* Helpers, painted textures, the ink-and-colour renderer, the camera and the sound. */
import * as THREE from './three.js';
export { THREE };
export const $ = id => document.getElementById(id), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); }, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s = Math.imul(s ^ s >>> 15, 1 | s); s = s + Math.imul(s ^ s >>> 7, 61 | s) ^ s; return ((s ^ s >>> 14) >>> 0) / 4294967296; }; }
const KEPT = {}; export const once = (id, fn) => KEPT[id] ??= fn();
export const INK = 0x1b1430;

/* ---- textures, drawn with the ordinary 2D canvas ---- */
export function drawn(w, h, fn, rep) { const q = document.createElement('canvas'); q.width = w; q.height = h; fn(q.getContext('2d'), w, h); const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
export const FONT = '"Bagel Fat One","Arial Black",sans-serif', SIGN = 'Overpass,"Trebuchet MS",sans-serif';
export function lettering(text, { w = 512, h = 128, bg = '#fff6df', fg = '#1b1430', size = 72, font = FONT, border = 10, sub } = {}) { return drawn(w, h, c => { c.fillStyle = bg; c.fillRect(0, 0, w, h); if (border) { c.strokeStyle = fg; c.lineWidth = border; c.strokeRect(border, border, w - border * 2, h - border * 2); } c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; const L = text.split('\n'); let s = size; c.font = `${s}px ${font}`; while (L.some(l => c.measureText(l).width > w - 50) && s > 10) c.font = `${--s}px ${font}`; L.forEach((l, i) => c.fillText(l, w / 2, h / 2 + (i - (L.length - 1) / 2) * s * 1.12 - (sub ? h * .1 : 0) + s * .06)); if (sub) { c.font = `800 ${size * .32 | 0}px ${SIGN}`; c.fillText(sub, w / 2, h * .8); } }); }

/* ---- toon paint ---- */
const ramp = () => once('ramp', () => { const t = new THREE.DataTexture(new Uint8Array([96, 96, 176, 255, 255]), 5, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; });
export const toon = (color, o = {}) => new THREE.MeshToonMaterial({ color, gradientMap: ramp(), ...o });
export const flat = (color, o = {}) => new THREE.MeshBasicMaterial({ color, ...o });
export function mesh(geo, mat, x = 0, y = 0, z = 0, o = {}) { const m = new THREE.Mesh(geo, typeof mat === 'number' ? toon(mat) : mat); m.position.set(x, y, z); if (o.r) m.rotation.set(...o.r); if (o.s) typeof o.s === 'number' ? m.scale.setScalar(o.s) : m.scale.set(...o.s); m.castShadow = o.cast ?? true; m.receiveShadow = o.get ?? true; if (o.to) o.to.add(m); return m; }
export const box = (w, h, d, mat, x, y, z, o) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, o), cyl = (a, b, h, mat, x, y, z, o) => mesh(new THREE.CylinderGeometry(a, b, h, o?.n ?? 20), mat, x, y, z, o), orb = (r, mat, x, y, z, o) => mesh(new THREE.SphereGeometry(r, 22, 16), mat, x, y, z, o);
export function slab(w, h, d, r, mat, x, y, z, o) { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 5 }); g.translate(0, 0, -d / 2); return mesh(g, mat, x, y, z, o); }
/* a light that glows on screen: a soft round picture that always faces the camera */
export function halo(color, size, x = 0, y = 0, z = 0, a = .8) { const t = once('halo', () => drawn(128, 128, c => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); })); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color, transparent: true, opacity: a, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.set(size, size, 1); s.position.set(x, y, z); return s; }

/* ---- the renderer: draws the scene, then inks every edge it can find in the depth picture ---- */
export const view = { scene: new THREE.Scene(), cam: new THREE.PerspectiveCamera(36, 16 / 9, .2, 260), w: 1, h: 1, ink: 1, dim: 0, tint: V(1, 1, 1), flat2d: 0 };
let R, rt, quad, qs, qc, shown = null; const stages = new Map();
/* each episode in 3D has its own canvas. Calling this again with a canvas that has already been set up goes back to drawing on it */
export function startView(canvas) {
  if (shown === canvas) return R; if (shown) stages.set(shown, { R, rt, quad, qs, qc }); shown = canvas; view.w = view.h = 1; const old = stages.get(canvas); if (old) { ({ R, rt, quad, qs, qc } = old); view.R = R; return R; } rt = null;
  R = view.R = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!view.keep }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.setClearColor(0x14102a);
  qs = new THREE.Scene(); qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tC: { value: null }, tD: { value: null }, px: { value: new THREE.Vector2() }, ink: { value: V(.105, .078, .188) }, k: { value: 1 }, dim: { value: 0 }, tint: { value: V(1, 1, 1) }, t: { value: 0 } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `varying vec2 u; uniform sampler2D tC, tD; uniform vec2 px; uniform vec3 ink, tint; uniform float k, dim, t;
      float D(vec2 o){ return 1. - texture2D(tD, u + o * px).r; }
      float E(float w){ float c = D(vec2(0.)); if (c < .0006) c = .0006; float a = abs(D(vec2(w, 0.)) + D(vec2(-w, 0.)) - 2. * D(vec2(0.))), b = abs(D(vec2(0., w)) + D(vec2(0., -w)) - 2. * D(vec2(0.))), e = abs(D(vec2(w, w) * .7) + D(vec2(-w, -w) * .7) - 2. * D(vec2(0.))), f = abs(D(vec2(w, -w) * .7) + D(vec2(-w, w) * .7) - 2. * D(vec2(0.))); return max(max(a, b), max(e, f)) / c; }
      void main(){ vec3 c = texture2D(tC, u).rgb; float d = D(vec2(0.)), fade = smoothstep(.0012, .006, d), l = max(smoothstep(.02, .045, E(1.5)), smoothstep(.05, .09, E(2.4))) * fade * k; c = mix(c, ink, l * .93); c *= tint; vec2 q = u - .5; c *= 1. - dot(q, q) * .62; c *= 1. - dim;
        float g = fract(sin(dot(floor(u / px * .75) + t, vec2(12.9898, 78.233))) * 43758.5453); c += (g - .5) * .008; c = c / (1. + max(c - .72, 0.) * .9); gl_FragColor = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.); }` }));
  qs.add(quad); return R;
}
export function sizeView(w, h, ratio) {
  const q = Math.min(ratio, 1400 / h, 2200 / w), W = Math.max(2, Math.round(w * q)), H = Math.max(2, Math.round(h * q)); if (view.w === W && view.h === H) return; view.w = W; view.h = H; view.aspect = w / h; R.setSize(W, H, false); rt?.dispose(); rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }); rt.depthTexture = new THREE.DepthTexture(W, H, THREE.FloatType); quad.material.uniforms.tC.value = rt.texture; quad.material.uniforms.tD.value = rt.depthTexture; quad.material.uniforms.px.value.set(Math.max(1, H / 720) / W, Math.max(1, H / 720) / H);
}
export function draw(now) { const c = view.cam, U = quad.material.uniforms; c.aspect = view.w / view.h; c.updateProjectionMatrix(); R.setRenderTarget(rt); R.clear(); R.render(view.scene, c); R.setRenderTarget(null); U.k.value = view.ink; U.dim.value = view.dim; U.tint.value.copy(view.tint); U.t.value = Math.floor(now * 12) % 60; R.render(qs, qc); }

/* ---- the camera: glides to a spot, looks at a spot, and rattles with the train ---- */
export const eye = { p: V(0, 1.6, 6), l: V(0, 1, 0), P: V(0, 1.6, 6), L: V(0, 1, 0), f: 36, F: 36, k: 2.4, shake: 0, roll: 0 };
export function aim(p, l, f = 36, k = 2.4) { eye.P.set(...p); eye.L.set(...l); eye.F = f; eye.k = k; } export function cut(p, l, f) { if (p) aim(p, l, f); eye.p.copy(eye.P); eye.l.copy(eye.L); eye.f = eye.F; }
export function moveCam(dt, now) { const k = eye.k, tall = clamp((1.25 - view.w / view.h) / .8), c = view.cam; eye.p.lerp(eye.P, 1 - Math.exp(-k * dt)); eye.l.lerp(eye.L, 1 - Math.exp(-k * dt)); eye.f = damp(eye.f, eye.F, k, dt); c.fov = Math.min(78, eye.f * (1 + tall * .75)); const s = eye.shake; c.position.set(eye.p.x + Math.sin(now * 31) * s * .02, eye.p.y + Math.sin(now * 23.7) * s * .03 + Math.sin(now * 1.3) * .006, eye.p.z); c.lookAt(eye.l.x, eye.l.y, eye.l.z); c.rotateZ(eye.roll + Math.sin(now * 17) * s * .003); eye.shake = Math.max(0, eye.shake - dt * 2.5); }

/* ---- sound: a small synth ---- */
export const snd = { AC: null, music: null, fx: null, muted: false, hiss: null };
export function audioOn() { const s = snd; if (s.AC) { if (s.AC.state === 'suspended') s.AC.resume().catch(() => { }); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { s.AC = new C(); } catch { return; } const comp = s.AC.createDynamicsCompressor(); comp.connect(s.AC.destination); s.music = s.AC.createGain(); s.fx = s.AC.createGain(); s.music.connect(comp); s.fx.connect(comp); volume(); s.hiss = s.AC.createBuffer(1, s.AC.sampleRate, s.AC.sampleRate); const d = s.hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
export function volume() { if (snd.AC) { snd.music.gain.value = snd.muted ? 0 : .5; snd.fx.gain.value = snd.muted ? 0 : .8; } }
const hz = m => 440 * 2 ** ((m - 69) / 12);
export function note(t, m, len, { type = 'triangle', v = .15, a = .006, rel = .12, lp = 0, to, vib = 0, bus = snd.music } = {}) { const A = snd.AC, o = A.createOscillator(), e = A.createGain(); o.type = type; o.frequency.setValueAtTime(hz(m - (bus === snd.music ? snd.flat ?? 0 : 0)), t); if (to != null) o.frequency.exponentialRampToValueAtTime(hz(to), t + len); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + a); e.gain.setValueAtTime(v, t + Math.max(a, len)); e.gain.exponentialRampToValueAtTime(.0006, t + len + rel); let n = o; if (vib) { const l = A.createOscillator(), g = A.createGain(); l.frequency.value = 5.2; g.gain.value = vib; l.connect(g); g.connect(o.detune); l.start(t); l.stop(t + len + rel); } if (lp) { const f = A.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = 2; n.connect(f); n = f; } n.connect(e); e.connect(bus); o.start(t); o.stop(t + len + rel + .05); }
export function hiss(t, len, f, v, { type = 'bandpass', to, bus = snd.music, q = 1 } = {}) { const A = snd.AC, s = A.createBufferSource(), b = A.createBiquadFilter(), e = A.createGain(); s.buffer = snd.hiss; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + len); e.gain.setValueAtTime(v, t); e.gain.exponentialRampToValueAtTime(.0006, t + len); s.connect(b); b.connect(e); e.connect(bus); s.start(t, Math.random() * .5); s.stop(t + len + .03); }
export const thud = (t, v = .5, bus = snd.music, m = 38) => note(t, m, .05, { type: 'sine', v, to: 24, rel: .16, bus });
