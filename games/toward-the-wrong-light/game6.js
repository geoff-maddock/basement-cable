/* Episode six, "Depth of character", in 3D. So far it is part one: the train, The View and the bay. The door in game5.js opens it.
   Finishing part one is written down, but it does not count as finishing the episode, so nothing after it is unlocked and there are no credits yet. */
KEYS[6] = 'wrong-light-depth-of-character'; SHOWWORDS.ep[6] = 'Episode six: Depth of character';
EP3D[6] = { play: './ep6/play.js', css: ['ep5/look.css', 'ep6/look.css'], done(id) { const e = SHOW.ends6 || (SHOW.ends6 = []); if (!e.includes(id)) e.push(id); SHOW.done = { ...SHOW.done, 6: Date.now() }; try { localStorage.removeItem(KEYS[6]); } catch { } calm = null; saveShow(); } };
