// Plays episode five from start to finish. node episode5.js name width height port give|keep point|off
const { open } = require('./look.js');
const [, , name, w, h, port, antler = 'give', stop = 'point'] = process.argv;

// The way through, in order: a verb and a thing, or @item and a thing. "expect" is the carriage it should lead to.
const ROUTE = [
  ['take', 'gapspot'], ['turn', 'sign'], ['take', 'osgood'], ['@ticket', 'conductor', 'quiet'],
  ['turn', 'constance'], ['look', 'keep'], ['take', 'quiet', 'dining'],
  ['take', 'trolley'], ['look', 'stag'], ['help', 'waiter'], ['@bev', 'door2', 'sleeper'],
  ['look', 'dogM'], ['@quiet', 'bunk'], ['take', 'dogR'], ['take', 'dogM'], ['@key', 'door3', 'baggage'],
  ['@ticket', 'case'], ['turn', 'card17'], ['turn', 'card8'], ['turn', 'card23'], ['turn', 'card5'],
  ['turn', 'lost'], ['@gap', 'wall', 'engine'],
  ['@letters', 'small'], ['@idea', 'fire'], ['@bev', 'small'], ['turn', 'lever'],
];

(async () => {
  const { p, errs, close } = await open({ width: +w, height: +h }, +port);
  await p.evaluate(() => { SHOW.open = 5; OPT.theme = OPT.credits = false; menu(); });
  await p.click('#ep5', { force: true });
  await p.waitForFunction(() => DOOR.on, null, { timeout: 20000 });
  let failed = 0;
  const said = await p.evaluate(async ([route, picks]) => {
    const T = DOOR.play.TEST, out = []; T.hold(true); T.auto(true);
    const nap = () => new Promise(r => setTimeout(r, 0)), ended = () => !T.U().end.hidden;
    const idle = async () => {
      for (let i = 0; i < 9000; i++) {
        T.step(1, .05); await nap();
        if (ended()) return;
        const k = T.U().pick;
        if (!k.hidden) k.children[T.room === 'baggage' ? picks[0] : T.room === 'engine' ? picks[1] : 0].click();
        else if (!T.busy && !T.mode) return;
      }
      out.push('STUCK in ' + T.room);
    };
    await idle();
    for (const [v, id, expect] of route) {
      if (out.length) break;
      if (v[0] === '@') T.S.items.includes(v.slice(1)) ? T.use(v.slice(1), id) : out.push('no ' + v + ' in ' + T.room); else T.act(v, id);
      await idle();
      if (expect && T.room !== expect) out.push(`${v} ${id} led to ${T.room}, not ${expect}`);
    }
    if (!ended()) out.push('no end card');
    return { out, card: T.U().end.innerText.replace(/\n+/g, ' | '), ends: SHOW.ends5 };
  }, [ROUTE, [antler === 'keep' ? 1 : 0, stop === 'off' ? 1 : 0]]);
  failed = said.out.length || errs.length || !(said.ends || []).length;
  await p.screenshot({ path: `out/s-${name}-end.jpg`, type: 'jpeg' });
  console.log(name, antler, stop, failed ? 'FAIL' : 'END', said.ends, said.card, 'problems', said.out, 'errors', errs);
  await close();
  process.exitCode = failed ? 1 : 0;
})();
