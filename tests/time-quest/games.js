const { open } = require('./lib'); (async () => { const { b, p, errs } = await open(); await p.addScriptTag({ path: __dirname + '/bot.js' });
 console.log(JSON.stringify(await p.evaluate(async () => { const out = {}; await BOT.start(); S.f.frozen = true; enter('square'); BOT.games = 'play'; let rng = 1;
  const AI = {
   gong: s => { const n = GM.peek().find(n => !n.done && !n.cat && Math.abs(n.t - GM.t) < .05); if (n && Math.random() < s) GM.strike() },
   joust: s => { const [his] = GM.peek(); if (GM.pt > 3.6 && !GM._d) { GM._d = 1; const v = Math.random() < s ? his : (his + 2) % 3 - 1; GM.down(0, v < 0 ? 200 : v ? 600 : 400) } if (GM.pt < 1) GM._d = 0 },
   doors: s => { const st = GM.peek(), i = st.findIndex(d => d.who === 'fitch' && d.to && d.o > .5 && d.t < 1.5 - (2 - s)); if (i >= 0) GM.down(HALL[i][0], HALL[i][1] - 80) },
   gears: s => { const { p, top } = GM.peek(); if (p.on && (top(p.x + 26 + (1 - s) * Math.random() * 60) === null)) { GM.jump(); keys.go = true } if (p.vy > -120) keys.go = false },
  };
  for (const id of ['gong', 'joust', 'doors', 'gears']) for (const s of [1, .6, 0]) { const t0 = now, l0 = BOT.log.length; let gm, info = {}; BOT.ai = () => { gm = GM; if (s) AI[id](s === 1 ? 1 : id === 'doors' ? 1.2 : s) }; const pr = game(id); let done = 0; pr.then(r => done = r || 1); for (let i = 0; i < 400 && !done; i++) { const st = BOT.settle(600).catch(() => 0); await Promise.race([st, pr]); if (now - t0 > 150 && GM && !GM.wait) { finish('skip', .1) } } out[id + s] = [done, (now - t0) | 0, BOT.log.slice(l0).filter(x => x.startsWith('died')).length, id === 'gears' ? gm.peek().p.falls : ''] } return out }), null, 0)); console.log(errs.slice(0, 3)); await b.close() })();
