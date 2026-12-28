// episode six's lock, saving mid-way, and going back and forth between the two episodes in 3D: node lock6.js
const { open } = require('./look.js');
(async () => {
  const { p, errs, close } = await open({ width: 390, height: 780 }, 8346);
  const ok = (what, v) => { console.log(v ? 'ok  ' : 'FAIL', what); if (!v) process.exitCode = 1; };
  const started = () => p.waitForFunction(() => DOOR.on, null, { timeout: 20000 });
  const settle = () => p.evaluate(async () => { const T = DOOR.play.TEST; T.hold(true); T.auto(true); for (let i = 0; i < 4000 && T.busy; i++) { T.step(1, .05); await new Promise(r => setTimeout(r, 0)); } T.auto(false); });
  // how many different colours are on the canvas: a canvas nothing was drawn on has one
  const colours = () => p.evaluate(() => { const T = DOOR.play.TEST, c = document.createElement('canvas'), q = c.getContext('2d'); c.width = c.height = 40; T.step(2); T.draw(); q.drawImage(T.U().cv, 0, 0, 40, 40); const d = q.getImageData(0, 0, 40, 40).data, s = new Set(); for (let i = 0; i < d.length; i += 4) s.add(d[i] >> 4 << 8 | d[i + 1] >> 4 << 4 | d[i + 2] >> 4); return s.size; });
  const list = async () => { await p.click('.e5 [data-b=menu]'); await p.click('#o-eps'); };
  await p.evaluate(() => { OPT.theme = false; SHOW.open = 5; menu(); });
  ok('locked at first', await p.evaluate(() => /Finish Train of thought/.test($('ep6').innerText)));
  for (let i = 0; i < 7; i++) await p.click('#ep6', { force: true });
  ok('seven taps open it', await p.evaluate(() => SHOW.open === 6));
  await p.screenshot({ path: 'out/s-list6.jpg', type: 'jpeg' });
  await p.click('#ep6', { force: true }); await started(); await settle();
  ok('saved after the opening', await p.evaluate(() => saved(6)?.room === 'cab' && saved(6).in === 1));
  ok('episode six is drawn', await colours() > 20);
  await p.click('.e5 [data-b=mute]');
  ok('sound switch reaches the whole game', await p.evaluate(() => muted === true));
  await p.click('.e5 [data-b=menu]'); await p.click('#o-sound');
  ok('and the menu switch reaches the episode', await p.evaluate(() => muted === false && /Sound on/.test(DOOR.play.TEST.U().mute.textContent)));
  await p.click('#sv0'); ok('save slot', await p.evaluate(() => SLOTS[0]?.s?.ep === 6)); await p.click('#o-close');
  await list(); ok('back to the episode list', await p.evaluate(() => titled && !DOOR.on && /Carry on/.test($('ep6').innerText)));
  await p.click('#ep5', { force: true }); await started(); await settle(); ok('episode five is drawn after it', await colours() > 20); await list();
  await p.click('#ep6', { force: true }); await started(); await p.waitForTimeout(300);
  ok('picks up without the opening', await p.evaluate(() => !DOOR.play.TEST.busy)); ok('episode six is drawn again', await colours() > 20);
  await p.click('.e5 [data-b=menu]'); await p.click('#o-again'); await p.click('#o-again'); await p.waitForTimeout(300);
  ok('restart goes back to the opening', await p.evaluate(() => DOOR.on && DOOR.play.TEST.busy));
  ok('no errors ' + errs.join(' '), !errs.length);
  await close();
})();
