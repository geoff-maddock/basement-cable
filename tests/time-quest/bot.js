/* plays the game through its own clicks, stepping the clock by hand */
window.BOT = (() => {
  const mc = new MessageChannel(); let q = []; mc.port1.onmessage = () => q.shift()?.(); const yieldM = () => new Promise(r => { q.push(r); mc.port2.postMessage(0) });
  const log = [], said = []; let plan = [], gamePlay = 'skip', cmds = [], steps = 0;
  const say0 = say; say = (w, t) => { said.push((w || 'nar') + ': ' + t); return say0(w, t) };
  const die0 = die; die = (...a) => { log.push('died ' + a[0]); return die0(...a) };
  async function settle(max = 40000) {
    for (let i = 0; i < max; i++) {
      steps++; frame(.04); if (i % 3 === 0) await yieldM(); if (talking) { advance(); advance(); await yieldM(); continue }
      if (!$('choices').hidden) { const b = [...$('choices').children]; let k = plan.findIndex(p => b.some(x => x.textContent.startsWith(p))); if (window.RAND) { b[Math.floor(RAND() * b.length)].click(); await yieldM(); continue } if (k < 0) { const bye = b[b.length - 1]; log.push('default choice: ' + bye.textContent + ' of ' + b.map(x => x.textContent).join(' | ')); bye.click() } else { const p = plan.splice(k, 1)[0]; b.find(x => x.textContent.startsWith(p)).click() } await yieldM(); continue }
      if (cardOpen()) { const b = [...$('card').querySelectorAll('.go button')], t = $('card').querySelector('h2').textContent; const g = Object.values(GAMES).some(x => x.title === t); if (g) { if (gamePlay === 'skip') b[1].click(); else b[0].click() } else b[0].click(); await yieldM(); continue }
      if (answer) { $('cmd').value = cmds.shift() || 'QUIT'; submit(); await yieldM(); continue }
      if (GM && !GM.wait) { if (gamePlay !== 'skip') BOT.ai?.() ; continue }
      if (!busy && hero.tx == null && !fades && !warp) { await yieldM(); await yieldM(); if (!busy && !talking && !fades) return }
    } throw Error('stuck in ' + cur?.id + ' busy ' + busy + ' ' + (GM ? 'game' : '') + ' talk ' + !!talking);
  }
  async function act(name, o = {}) {
    const hs = spots().filter(h => nameOf(h).startsWith(name)); if (!hs.length) throw Error(`no spot "${name}" in ${cur.id}: ` + spots().map(nameOf).join(', ')); const h = hs.find(h => nameOf(h) === name) || hs[0]; let pt = null; mouse.touch = false; const [x, y, w, hh] = h.r; for (const [a, b] of [[.5, .5], [.5, .3], [.5, .7], [.3, .5], [.7, .5], [.5, .1], [.2, .2], [.8, .2], [.1, .5], [.9, .5], [.2, .8], [.8, .8], [.5, .95], [.05, .05], [.95, .05]]) { const X = x + w * a, Y = y + hh * b; if (hit(X, Y) === h) { pt = [X, Y]; if (a !== .5 || b !== .5) log.push(`covered center: ${name} in ${cur.id} by ${nameOf(hit(x + w / 2, y + hh / 2))}`); break } } if (!pt) throw Error('cannot reach ' + name + ' in ' + cur.id);
    plan = [...(o.pick || [])]; if (o.item) { if (!has(o.item)) throw Error('missing item ' + o.item); setVerb('use'); itemClick(o.item); if (held !== o.item) throw Error('not held ' + o.item) } else setVerb(o.verb || 'use'); sceneMode.down(...pt); await settle(); if (plan.length) throw Error('unused picks ' + plan + ' at ' + name + ' in ' + cur.id);
  }
  const combine = async (a, b) => { setVerb('use'); itemClick(a); itemClick(b); await settle() };
  const start = async () => { localStorage.clear(); for (const k in dead) delete dead[k]; $('title').hidden = true; newGame(); await yieldM(); await settle(); await day() };
  /* the whole of Della's last ordinary day, up to the frozen square */
  const day = async (extra) => { for (const n of ['The telephone', "Mr. Dabney's kitchen clock", 'The cupboard']) await act(n); await act('Minute', { item: 'catfood' }); await act("Otto's present"); await act('The door'); if (cur.id !== 'town') throw Error('not in town'); await act('Mr. Dabney', { item: 'kclock' }); await act('Mayor', { pick: ['How did the vote go?'] }); await act('The clock tower'); if (!S.f.frozen || cur.id !== 'square') throw Error('the day did not end') };
  return { settle, act, combine, start, log, said, set plan(v) { plan = v }, set games(v) { gamePlay = v }, set cmds(v) { cmds = v }, get steps() { return steps }, yieldM };
})();
