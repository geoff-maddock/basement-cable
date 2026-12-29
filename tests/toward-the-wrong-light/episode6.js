// Plays episode six from start to finish. node episode6.js name width height port moon|mug|queue stay|voice he|you
// "moon" moves the moon first, "mug" tries the mug first, which has to be done again once the tide is in. "queue" starts at part two.
// In part two it gives every wrong answer once, asks for a hint in every room, and saves and reloads as it goes.
const { open } = require('./look.js');
const [, , name, w, h, port, order = 'moon', who = 'stay', tell = 'he'] = process.argv;

(async () => {
  const { p, errs, close } = await open({ width: +w, height: +h }, +port);
  await p.evaluate(q => { SHOW.open = 6; OPT.theme = OPT.credits = false; if (q) SHOW.ends6 = ['part-one']; menu(); }, order === 'queue');
  await p.click('#ep6', { force: true });
  await p.waitForFunction(() => DOOR.on, null, { timeout: 20000 });
  await p.evaluate(() => { const T = window.T6 = DOOR.play.TEST; T.hold(true); T.auto(true); });
  const problems = [], shots = +w > 600 ? 'wide' : 'tall';
  // runs until the game is waiting for the player. A choice comes back as "pick"
  const idle = (stop = true) => p.evaluate(async stop => {
    for (let i = 0; i < 9000; i++) {
      T6.step(1, .05); await new Promise(r => setTimeout(r, 0));
      if (!T6.U().end.hidden) return 'end';
      const k = T6.U().pick; if (!k.hidden) { if (stop && k.childElementCount > 1) return 'pick'; k.firstChild.click(); } else if (!T6.busy) return 'idle';
    }
    throw new Error('stuck in ' + T6.room);
  }, stop);
  const act = async (verb, id) => { await p.evaluate(([v, i]) => T6.act(v, i), [verb, id]); return idle(); };
  const use = async (item, id) => { await p.evaluate(([v, i]) => T6.use(v, i), [item, id]); return idle(); };
  const press = async which => { await p.evaluate(k => T6.U()[k].click(), which); return idle(); };
  const pick = async i => { await p.evaluate(i => T6.U().pick.children[i].click(), i); return idle(); };
  const hint = async () => { await p.click('.e6 [data-b=ask]'); await idle(); };
  const when = async i => { await p.evaluate(i => T6.U().times.children[i].click(), i); await idle(); };
  const drag = async (id, to) => {
    await p.evaluate(() => T6.step(20, .05));
    const [box, from, spot, foot] = await p.evaluate(([i, t]) => { const r = T6.U().cv.getBoundingClientRect(); return [[r.left, r.top], T6.spot(i), T6.seeAt(...t), T6.seen(i)]; }, [id, to]);
    await p.mouse.move(box[0] + from.x, box[1] + from.y); await p.mouse.down();
    await p.mouse.move(box[0] + from.x + spot[0] - foot[0], box[1] + from.y + spot[1] - foot[1], { steps: 3 }); await p.mouse.up();
  };
  const pull = async (dx, dy) => { const x = +w / 2, y = +h * .55; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx, y + dy, { steps: 4 }); await p.mouse.up(); await idle(); };
  const shot = async n => { await p.evaluate(() => { T6.step(20, .05); T6.draw(); }); await p.screenshot({ path: `out/s-${name}-${n}.jpg`, type: 'jpeg' }); };
  const check = async (what, fn) => { if (!await p.evaluate(fn)) problems.push(what); };
  // what is in the browser's own storage, started again
  const reload = async () => { const r = await p.evaluate(() => { const r = T6.room; T6.begin(saved(6)); return r; }); const how = await idle(); await check('picks up again in ' + r, new Function(`return T6.room === '${r}'`)); return how; };
  const MOON = [3.2, .965, -.4], SEA = [1.5, -2.6, -30], MUG = [-.35, -.95, 0], U = Math.min(+w, +h);
  try {
    const first = await idle();
    if (order === 'queue') { if (first !== 'pick') problems.push('offers part two'); await pick(1); }
    else {
      await shot('train');
      await act('look', 'box'); await use('bev', 'box'); await check('reaches The View', () => T6.room === 'view');
      await act('take', 'tin'); await check('cannot take the tin early', () => !T6.S.f.tin);
      await act('help', 'colonel'); await act('take', 'tin'); await check('has the tin', () => T6.S.items.includes('tin'));
      if (order === 'mug') { await press('flatter'); await drag('mug', SEA); await press('deep'); await check('mug waits for the tide', () => !T6.S.f.mug); }
      await press('flatter'); await shot('flat'); await drag('moon', MOON); await press('deep'); await check('moon on the table', () => T6.S.f.moon);
      await press('flatter'); await drag('mug', SEA); await press('deep'); await check('mug is a boat', () => T6.S.f.mug); await shot('view');
      await act('take', 'boat'); await check('reaches the bay', () => T6.room === 'bay');
      await press('flatter'); await drag('house', MUG); await press('deep'); await check('lighthouse is tiny', () => T6.S.f.giant); await shot('bay');
      await act('take', 'tiny');
    }
    await check('reaches the queue', () => T6.room === 'line'); await check('one button', () => !T6.U().cut.hidden && T6.U().flatter.hidden);
    for (const [i, right] of [[0, 1], [1, 2], [2, 0], [3, 1]]) {
      await hint(); await act('look', 'gap'); await hint(); await act('look', 'card');
      for (const j of [0, 1, 2]) if (j !== right) { await press('cut'); await pick(j); }
      await check('nobody moves for a wrong answer', new Function(`return (T6.S.f.q ?? 0) === ${i}`));
      await press('cut'); await pick(right); await check('passes number ' + (i + 1), new Function(`return T6.S.f.q === ${i + 1}`)); if (i === 1) { await reload(); await shot('queue'); }
    }
    await hint(); await press('cut'); await check('advert', () => T6.room === 'ad6'); await hint(); await shot('advert');
    for (let i = 0; i < 20 && await p.evaluate(() => T6.room === 'ad6'); i++) { await p.keyboard.press('ArrowLeft'); await idle(); }
    await check('reaches the point', () => T6.room === 'point'); await hint(); await reload();
    await pull(20, 0); await check('a small pull is not enough', () => T6.S.f.stage === undefined);
    await pull(U * .3, 0); await pull(0, -U * .3); await reload(); await shot('page'); await pull(-U * .2, U * .2); await check('he has sides', () => T6.S.f.stage === 3 && T6.S.f.solid); await reload(); await shot('somebody'); await pull(-w * .3, 0);
    await check('the whole evening', () => T6.room === 'long'); await check('four buttons', () => !T6.U().when.hidden && !T6.U().times.hidden);
    await act('help', 'parasol'); await check('too early for the parasol', () => !T6.S.f.lp); await hint();
    await when(3); await check('stops at arriving', () => T6.S.when === 1); await hint(); await act('look', 'early'); await act('help', 'early'); await act('take', 'bell'); await act('help', 'parasol'); await check('parasol', () => T6.S.f.lp); await reload();
    await hint(); await when(2); await hint(); await act('take', 'bell'); await check('bell', () => T6.S.f.lb); await shot('evening'); await hint(); await when(3); await hint(); await act('look', 'house'); await use('tin', 'early'); await act('help', 'bench');
    await check('reaches the wall', () => T6.room === 'wall'); await hint(); await act('take', 'wall'); await act('help', 'wall'); await reload(); await hint(); await use('tin', 'wall'); await act('take', 'chain');
    for (const right of [1, 0, 1]) { await pick(1 - right); await pick(right); }
    await check('time to knock', () => !!T6.set.hand); await hint(); await reload(); await shot('knock');
    for (let i = 0; i < 3; i++) { await p.mouse.click(+w / 2, +h * .4); await p.evaluate(() => T6.step(4, .05)); } await idle(); await pick(2);
    await check('your side', () => T6.room === 'yours'); await shot('yours');
    for (const [v, i] of [['look', 'letters'], ['take', 'letters'], ['look', 'door1'], ['take', 'door2'], ['take', 'door6'], ['look', 'locker'], ['take', 'cork'], ['help', 'them'], ['look', 'some']]) await act(v, i);
    await hint(); await act('help', 'some'); await check('first choice', () => T6.S.f.at === 1); await pick(who === 'stay' ? 0 : 1); await check('second choice', () => T6.S.f.at === 2);
    if (await reload() !== 'pick') problems.push('the second choice is asked again'); await shot('choice');
    await pick(tell === 'he' ? 0 : 1); if (tell === 'you') for (const i of [who === 'stay' ? 1 : 0, 0, 1]) await pick(i);
    await check('end card', () => !T6.U().end.hidden);
  } catch (e) { problems.push(String(e.stack).slice(0, 900)); }
  await p.waitForTimeout(400); await shot('end').catch(() => { });
  await check('written down', new Function(`return SHOW.ends6?.includes('${who}.${tell}') && !saved(6) && SHOW.open === 7`));
  try { // go back to the first choice from the end card, and take the other way
    await p.evaluate(() => [...T6.U().end.querySelectorAll('button')].pop().click()); if (await idle() !== 'pick') problems.push('back to the first choice'); await pick(who === 'stay' ? 1 : 0); await pick(0);
    await check('another ending', () => !T6.U().end.hidden && SHOW.ends6.filter(e => e !== 'part-one').length === 2 && /2 of 4/.test(T6.U().end.innerText));
  } catch (e) { problems.push('again: ' + String(e.message).slice(0, 300)); }
  const bad = problems.length || errs.length;
  console.log(name, shots, order, who, tell, bad ? 'FAIL' : 'END', 'problems', problems, 'errors', errs);
  await close(); process.exitCode = bad ? 1 : 0;
})();
