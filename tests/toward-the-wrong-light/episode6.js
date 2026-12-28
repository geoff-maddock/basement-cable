// Plays part one of episode six from start to finish. node episode6.js name width height port moon|mug
// "moon" moves the moon first, "mug" tries the mug first, which has to be done again once the tide is in.
const { open } = require('./look.js');
const [, , name, w, h, port, order = 'moon'] = process.argv;

(async () => {
  const { p, errs, close } = await open({ width: +w, height: +h }, +port);
  await p.evaluate(() => { SHOW.open = 6; OPT.theme = false; menu(); });
  await p.click('#ep6', { force: true });
  await p.waitForFunction(() => DOOR.on, null, { timeout: 20000 });
  await p.evaluate(() => { const T = window.T6 = DOOR.play.TEST; T.hold(true); T.auto(true); });
  const problems = [], shots = +w > 600 ? 'wide' : 'tall';
  const idle = () => p.evaluate(async () => {
    for (let i = 0; i < 6000; i++) {
      T6.step(1, .05); await new Promise(r => setTimeout(r, 0));
      if (!T6.U().end.hidden) return;
      const k = T6.U().pick; if (!k.hidden) k.firstChild.click(); else if (!T6.busy) return;
    }
    throw new Error('stuck in ' + T6.room);
  });
  const act = async (verb, id) => { await p.evaluate(([v, i]) => T6.act(v, i), [verb, id]); await idle(); };
  const use = async (item, id) => { await p.evaluate(([v, i]) => T6.use(v, i), [item, id]); await idle(); };
  const press = async which => { await p.evaluate(k => T6.U()[k].click(), which); await idle(); };
  const drag = async (id, to) => {
    await p.evaluate(() => T6.step(20, .05));
    const [box, from, spot, foot] = await p.evaluate(([i, t]) => { const r = T6.U().cv.getBoundingClientRect(); return [[r.left, r.top], T6.spot(i), T6.seeAt(...t), T6.seen(i)]; }, [id, to]);
    await p.mouse.move(box[0] + from.x, box[1] + from.y); await p.mouse.down();
    await p.mouse.move(box[0] + from.x + spot[0] - foot[0], box[1] + from.y + spot[1] - foot[1], { steps: 3 }); await p.mouse.up();
  };
  const shot = async n => { await p.evaluate(() => T6.draw()); await p.screenshot({ path: `out/s-${name}-${n}.jpg`, type: 'jpeg' }); };
  const check = async (what, fn) => { if (!await p.evaluate(fn)) problems.push(what); };
  const MOON = [3.2, .965, -.4], SEA = [1.5, -2.6, -30], MUG = [-.35, -.95, 0];
  try {
    await idle(); await shot('train');
    await act('look', 'box'); await use('bev', 'box'); await check('reaches The View', () => T6.room === 'view');
    await act('take', 'tin'); await check('cannot take the tin early', () => !T6.S.f.tin);
    await act('help', 'colonel'); await act('take', 'tin'); await check('has the tin', () => T6.S.items.includes('tin'));
    if (order === 'mug') { await press('flatter'); await drag('mug', SEA); await press('deep'); await check('mug waits for the tide', () => !T6.S.f.mug); }
    await press('flatter'); await shot('flat'); await drag('moon', MOON); await press('deep'); await check('moon on the table', () => T6.S.f.moon);
    await press('flatter'); await drag('mug', SEA); await press('deep'); await check('mug is a boat', () => T6.S.f.mug); await shot('view');
    await act('take', 'boat'); await check('reaches the bay', () => T6.room === 'bay');
    await press('flatter'); await drag('house', MUG); await press('deep'); await check('lighthouse is tiny', () => T6.S.f.giant); await shot('bay');
    await act('take', 'tiny'); await check('end card', () => !T6.U().end.hidden);
  } catch (e) { problems.push(String(e.message).slice(0, 300)); }
  await p.waitForTimeout(1700); await shot('end');
  await check('written down', () => SHOW.ends6?.includes('part-one') && !saved(6) && SHOW.open === 6);
  const bad = problems.length || errs.length;
  console.log(name, shots, order, bad ? 'FAIL' : 'END', 'problems', problems, 'errors', errs);
  await close(); process.exitCode = bad ? 1 : 0;
})();
