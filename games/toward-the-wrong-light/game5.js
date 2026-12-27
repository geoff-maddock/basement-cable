/* Episode five, "Train of thought", is in 3D and has its own engine in ep5/. This file is the door to it:
   it opens and closes that engine, keeps its place, and plays the theme and the credits around it. */
KEYS[5] = 'wrong-light-train-of-thought'; SHOWWORDS.ep[5] = 'Episode five: Train of thought';
CREDITS[5] = [['Osgood Flicker', 'Himself, from several angles'], ['Bev', 'The right size'], ['The Conductor', 'Copper, mostly'], ['Constance', 'A constant reminder'], ['Quiet', 'Kept'], ['The Head Waiter', 'Still waiting'], ['Mr Hartley', 'Popped in for his coat'], ['Rover, Dover and Moreover', 'Were not involved'], ['Mr Case', 'Open and shut'], ['The small driver', 'Asleep'], ['The beans', 'Feel much better'], ['The gap', 'Minded'], ['Head of hats', 'Is looking for one']];
CREDITS.promo[5] = ['Coming up', 'Something else', 'It is still being written'];
var EP5 = { on: 0, play: null, el: null, n: 0 };
function close5() { EP5.n++; if (!EP5.on) return; EP5.on = 0; EP5.play?.close(); EP5.el?.remove(); EP5.el = null; $('stage').inert = $('hud').inert = false; }
async function begin5(anew) {
  const s = !anew && S.room && S.started ? S : null; epoch++; titled = false; $('title').hidden = true; S = { ...fresh(5), ...s }; settle(); music(null); $('hud').classList.add('away'); $('top').classList.add('away'); const me = EP5.n, ready = import('./ep5/play.js');
  ready.catch(() => { }); if (!s && !anew && OPT.theme) { busy = 1; await theme(5); busy = 0; if (me !== EP5.n) return; } let P; try { P = EP5.play = await ready; } catch (e) { console.error(e); return sorry5(); } if (me !== EP5.n || titled) return;
  const el = EP5.el = document.createElement('div'); el.id = 'ep5'; el.style.cssText = 'position:absolute;inset:0;z-index:8'; $('game').append(el); if (!document.querySelector('link[href="ep5/look.css"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'ep5/look.css'; await new Promise(r => { l.onload = l.onerror = r; document.head.append(l); }); if (me !== EP5.n) return; }
  EP5.on = 1; $('stage').inert = $('hud').inert = true;
  try { P.open({ el, state: s, muted, setMuted() { $('mute').click(); }, menu: openMenu, leave: toMenu, endings: () => SHOW.ends5?.length || 1, save(st) { if (!EP5.on) return; S = { ...fresh(5), ...JSON.parse(JSON.stringify(st)) }; calm = JSON.stringify(S); try { localStorage.setItem(KEYS[5], calm); } catch { } touch(); }, async done(id) { const e = SHOW.ends5 || (SHOW.ends5 = []); if (!e.includes(id)) e.push(id); SHOW.last5 = id; finished(5); calm = null; if (!OPT.credits) return; const n = EP5.n; el.hidden = true; EP5.on = 0; $('stage').inert = false; S = fresh(5); await credits(5); if (n !== EP5.n) return new Promise(() => { }); el.hidden = false; EP5.on = 1; $('stage').inert = true; } }); } catch (e) { console.error(e); close5(); sorry5(); }
}
function sorry5() { toMenu(); $('ep5').querySelector('small').textContent = 'This one needs 3D graphics, and this browser would not start them'; }
