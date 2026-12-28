// episode five's lock, opening, saving mid-way, picking up again: node lock5.js
const { open } = require('./look.js');
(async () => {
  const { p, errs, close } = await open({ width: 390, height: 780 }, 8345);
  const ok = (what, v) => { console.log(v ? 'ok  ' : 'FAIL', what); if (!v) process.exitCode = 1; };
  const started = () => p.waitForFunction(() => DOOR.on, null, { timeout: 20000 });
  await p.evaluate(() => { OPT.theme = false; });
  ok('locked at first', await p.evaluate(() => /Finish Moral support/.test($('ep5').innerText)));
  for (let i = 0; i < 7; i++) await p.click('#ep5', { force: true });
  ok('seven taps open it', await p.evaluate(() => SHOW.open === 5));
  await p.click('#ep5', { force: true }); await started();
  await p.evaluate(async () => { const T = DOOR.play.TEST; T.hold(true); T.auto(true); for (let i = 0; i < 4000 && T.busy; i++) { T.step(1, .05); await new Promise(r => setTimeout(r, 0)); } });
  ok('saved after the opening', await p.evaluate(() => saved(5)?.room === 'platform'));
  await p.evaluate(() => { DOOR.play.TEST.hold(false); DOOR.play.TEST.auto(false); });
  await p.click('.e5 [data-b=menu]'); await p.click('#sv0');
  ok('save slot', await p.evaluate(() => SLOTS[0]?.s?.ep === 5));
  await p.click('#o-eps');
  ok('back to the episode list', await p.evaluate(() => titled && !DOOR.on && /Carry on/.test($('ep5').innerText)));
  await p.click('#ep5', { force: true }); await started(); await p.waitForTimeout(300);
  ok('picks up without the opening', await p.evaluate(() => !DOOR.play.TEST.busy));
  ok('no errors ' + errs.join(' '), !errs.length);
  await close();
})();
