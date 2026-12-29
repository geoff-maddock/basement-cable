/* Episode five, "Train of thought", is in 3D and has its own engine in ep5/. Episode six is in ep6/.
   This file is the door to both: it opens and closes the engine, keeps its place, and plays the theme and the credits around it. */
KEYS[5] = 'wrong-light-train-of-thought'; SHOWWORDS.ep[5] = 'Episode five: Train of thought';
CREDITS[5] = [['Osgood Flicker', 'Himself, from several angles'], ['Bev', 'The right size'], ['The Conductor', 'Copper, mostly'], ['Constance', 'A constant reminder'], ['Quiet', 'Kept'], ['The Head Waiter', 'Still waiting'], ['Mr Hartley', 'Popped in for his coat'], ['Rover, Dover and Moreover', 'Were not involved'], ['Mr Case', 'Open and shut'], ['The small driver', 'Asleep'], ['The beans', 'Feel much better'], ['The gap', 'Minded'], ['Head of hats', 'Is looking for one']];
CREDITS.promo[5] = ['Coming up', 'Depth of character', 'Somebody has his hat'];
const EP3D = { 5: { play: './ep5/play.js', css: ['ep5/look.css'] } };
var DOOR = { on: 0, play: null, el: null, n: 0 };
function close3d() { DOOR.n++; if (!DOOR.on) return; DOOR.on = 0; DOOR.play?.close(); DOOR.el?.remove(); DOOR.el = null; $('stage').inert = $('hud').inert = false; }
const styled = href => document.querySelector(`link[href="${href}"]`) ? null : new Promise(r => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.onload = l.onerror = r; document.head.append(l); });
async function begin3d(ep, anew) {
  const s = !anew && S.room && S.started ? S : null; epoch++; titled = false; $('title').hidden = true; S = { ...fresh(ep), ...s }; settle(); music(null); $('hud').classList.add('away'); $('top').classList.add('away'); const me = DOOR.n, ready = import(EP3D[ep].play);
  ready.catch(() => { }); if (!s && !anew && OPT.theme) { busy = 1; await theme(ep); busy = 0; if (me !== DOOR.n) return; } let P; try { P = DOOR.play = await ready; } catch (e) { console.error(e); return sorry3d(ep); } if (me !== DOOR.n || titled) return;
  const el = DOOR.el = document.createElement('div'); el.id = 'play3d'; el.style.cssText = 'position:absolute;inset:0;z-index:8'; $('game').append(el); for (const c of EP3D[ep].css) await styled(c); if (me !== DOOR.n) return el.remove();
  DOOR.on = 1; $('stage').inert = $('hud').inert = true;
  const save3d = st => { if (!DOOR.on) return; S = { ...fresh(ep), ...JSON.parse(JSON.stringify(st)) }; calm = JSON.stringify(S); try { localStorage.setItem(KEYS[ep], calm); } catch { } touch(); };
  try { P.open({ el, state: s, muted, setMuted() { $('mute').click(); }, menu: openMenu, leave: toMenu, endings: () => EP3D[ep].count?.() || SHOW['ends' + ep]?.length || 1, ...EP3D[ep].more, save: save3d, done: id => ended3d(id, ep, el) }); } catch (e) { console.error(e); close3d(); sorry3d(ep); }
}
/* an ending: write it down, unlock what comes next, and roll the credits */
async function ended3d(id, ep, el) {
  const e = SHOW['ends' + ep] || (SHOW['ends' + ep] = []); if (!e.includes(id)) e.push(id); SHOW['last' + ep] = id; finished(ep); calm = null; if (!OPT.credits) return;
  const n = DOOR.n; el.hidden = true; DOOR.on = 0; $('stage').inert = false; S = fresh(ep); await credits(ep); if (n !== DOOR.n) return new Promise(() => { }); el.hidden = false; DOOR.on = 1; $('stage').inert = true;
}
function sorry3d(ep) { toMenu(); $('ep' + ep).querySelector('small').textContent = 'This one needs 3D graphics, and this browser would not start them'; }
/* the sound switch in the menu works inside the 3D episodes too */
$('mute').addEventListener('click', () => { if (DOOR.on) DOOR.play?.setMuted?.(muted); });
