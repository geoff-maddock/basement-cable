/* the menu, the switches, three save slots, and keeping it all in the player's account.
   Everything is written to this browser first; when the page can reach the account's own private storage the two are merged there. */
const readLS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, writeLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
let OPT = Object.assign({ theme: true, credits: true, voice: 'sung', at: 0 }, readLS('wrong-light-opts', {})), SLOTS = readLS('wrong-light-slots', [null, null, null]), calm = null;
const LOCAL = writeLS('wrong-light-test', 1), WIPED = () => SHOW.wiped || 0;
const EPN = { 1: 'Exit 0', 2: 'Many hands', 3: 'Small print', 4: 'Moral support', 5: 'Train of thought', 6: 'Depth of character' }, ACTN = ['', 'act one', 'act two', 'act three'];

/* ---- the account copy: one private document, held as text ---- */
let cloud = null, cloudOk = false, sent = '', pushT = 0, first = true;
const bundle = () => JSON.stringify({ v: 1, show: SHOW, opts: OPT, slots: SLOTS, auto: { 1: saved(1), 2: saved(2), 3: saved(3), 4: saved(4), 5: saved(5), 6: saved(6) } });
function touch() { if (!cloud || first) return; clearTimeout(pushT); pushT = setTimeout(push, 1500); }
async function push() { clearTimeout(pushT); if (!cloud || first) return; const s = bundle(); if (s === sent) return; const old = sent; sent = s; try { await cloud.set({ data: s, at: Date.now() }); cloudOk = true; } catch { sent = old; cloudOk = false; } where(); }
const newer = (a, b) => !a ? b : !b ? a : (b.at || 0) > (a.at || 0) ? b : a;
/* take whatever is further along from each side; a later "start over" beats everything before it */
function merge(r) {
  if (!r || !r.show) return; const rw = r.show.wiped || 0; if (rw < WIPED()) return; if (rw > WIPED()) { forget(rw); if (!titled) toMenu(); }
  SHOW.open = Math.max(SHOW.open, r.show.open || 1); SHOW.ends = [...new Set([...SHOW.ends, ...(r.show.ends || [])])]; if ((r.show.past || []).length > SHOW.past.length) SHOW.past = r.show.past; SHOW.last2 ||= r.show.last2; SHOW.ends3 = [...new Set([...(SHOW.ends3 || []), ...(r.show.ends3 || [])])]; SHOW.last3 ||= r.show.last3; SHOW.ends4 = [...new Set([...(SHOW.ends4 || []), ...(r.show.ends4 || [])])]; SHOW.last4 ||= r.show.last4; SHOW.ends5 = [...new Set([...(SHOW.ends5 || []), ...(r.show.ends5 || [])])]; SHOW.last5 ||= r.show.last5; SHOW.last6 ||= r.show.last6; SHOW.ends6 = [...new Set([...(SHOW.ends6 || []), ...(r.show.ends6 || [])])]; SHOW.done = { ...r.show.done, ...SHOW.done }; for (const e in r.show.done || {}) SHOW.done[e] = Math.max(SHOW.done[e] || 0, r.show.done[e]);
  for (const e of [1, 2, 3, 4, 5, 6]) { if (!titled && S.ep === e) continue; const m = newer(saved(e), r.auto?.[e]); if (m && m.f && m.started && (m.at || 0) > (SHOW.done[e] || 0) && SHOW.open >= e) writeLS(KEYS[e], m); }
  SLOTS = SLOTS.map((s, i) => newer(s, r.slots?.[i]) || null); if ((r.opts?.at || 0) > OPT.at) OPT = { ...OPT, ...r.opts }; writeLS('wrong-light-slots', SLOTS); writeLS('wrong-light-opts', OPT); saveShow(); if (titled) menu(); if ($('opts').open) drawMenu();
}
async function linkAccount() {
  try { const c = window.claude; if (!c?.use) return; const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; cloud = db.doc(`data/users/${id}/wrong-light`);
    cloud.onSnapshot(s => { if (s.metadata?.fromCache) return; let r = null; if (s.exists) { sent = s.data().data; try { r = JSON.parse(sent); } catch { } } cloudOk = true; merge(r); if (first) { first = false; push(); } where(); }, () => { cloudOk = false; where(); }); } catch { cloudOk = false; }
}
addEventListener('pagehide', () => { save(); push(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); push(); } });

/* ---- starting over ---- */
function forget(stamp) { SHOW = { open: 1, ends: [], past: [], wiped: stamp }; SLOTS = [null, null, null]; for (const e in KEYS) try { localStorage.removeItem(KEYS[e]); } catch { } writeLS('wrong-light-slots', SLOTS); saveShow(); }
function wipe() { titled = true; forget(Date.now()); toMenu(); push(); }

/* ---- the menu ---- */
const day = t => new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const slotText = s => { if (!s) return ['Empty', '']; const e = s.s ? `${EPN[s.s.ep]}, ${ACTN[s.s.act] || 'act one'}` : 'Between episodes', n = s.show.open > 2 ? `${s.show.ends.length + (s.show.ends3?.length || 0) + (s.show.ends4?.length || 0) + (s.show.ends5?.length || 0) + ends6(s.show)} of ${s.show.open > 5 ? 20 : 16} endings` : s.show.open > 1 ? 'Episode two open' : 'Episode one only'; return [e, `${day(s.at)}. ${n}.`]; };
function where(msg) { $('where').textContent = msg || (cloud && cloudOk ? 'Your place is also kept as you play, in your account, so it follows you to your other devices.' : LOCAL ? 'Your place is also kept as you play, in this browser only.' : 'This browser will not keep saves, so they last until you close the page.'); }
let askSlot = -1;
function drawMenu() {
  $('slots').innerHTML = SLOTS.map((s, i) => `<div><b>${i + 1}</b><span></span><button id="sv${i}">${askSlot === i ? 'Replace?' : 'Save'}</button><button id="ld${i}" class="q" ${s ? '' : 'disabled'}>Load</button></div>`).join('');
  SLOTS.forEach((s, i) => { const [a, b] = slotText(s), sp = $('slots').children[i].children[1]; sp.textContent = a; if (b) { const m = document.createElement('small'); m.textContent = b; sp.append(m); } $('sv' + i).onclick = () => saveSlot(i); $('ld' + i).onclick = () => loadSlot(i); });
  for (const [k, id] of [['theme', 'o-theme'], ['credits', 'o-credits']]) { $(id).setAttribute('aria-checked', OPT[k]); $(id).lastElementChild.textContent = OPT[k] ? 'On' : 'Off'; } $('o-voice').lastElementChild.textContent = VOICES[OPT.voice]; $('o-voice').disabled = !OPT.theme && !titled; $('o-sound').setAttribute('aria-checked', !muted); $('o-sound').lastElementChild.textContent = muted ? 'Off' : 'On';
  $('w-theme').hidden = $('w-credits').hidden = !titled; $('o-again').hidden = $('o-eps').hidden = titled; $('o-close').textContent = titled ? 'Close' : 'Keep playing'; $('o-again').textContent = 'Restart episode'; sure = 0; where();
}
function saveSlot(i) { if (SLOTS[i] && askSlot !== i) { askSlot = i; drawMenu(); $('sv' + i).focus(); return; } askSlot = -1; save(); SLOTS[i] = { at: Date.now(), s: titled ? null : JSON.parse(calm || JSON.stringify(S)), show: JSON.parse(JSON.stringify(SHOW)) }; const ok = writeLS('wrong-light-slots', SLOTS); sfx('take'); drawMenu(); $('sv' + i).focus(); where(busy ? `Saved in slot ${i + 1}, from just before this scene.` : ok || cloud ? `Saved in slot ${i + 1}.` : 'Saved until you close the page.'); touch(); }
/* loading never locks anything that has been opened since */
function loadSlot(i) { const k = SLOTS[i]; if (!k) return; SHOW.open = Math.max(SHOW.open, k.show.open); SHOW.ends = [...new Set([...SHOW.ends, ...k.show.ends])]; SHOW.ends3 = [...new Set([...(SHOW.ends3 || []), ...(k.show.ends3 || [])])]; SHOW.ends4 = [...new Set([...(SHOW.ends4 || []), ...(k.show.ends4 || [])])]; SHOW.ends5 = [...new Set([...(SHOW.ends5 || []), ...(k.show.ends5 || [])])]; SHOW.ends6 = [...new Set([...(SHOW.ends6 || []), ...(k.show.ends6 || [])])]; if (k.show.past.length) SHOW.past = k.show.past.slice(); saveShow(); $('opts').close(); if (!k.s) return toMenu(); S = Object.assign(fresh(k.s.ep), JSON.parse(JSON.stringify(k.s))); epoch++; begin(false); hint2(`Loaded slot ${i + 1}`); setTimeout(() => hint2(''), 1800); }
function openMenu() { if (TH || over?.id === 'theme') return; audioOn(); askSlot = -1; drawMenu(); $('opts').showModal(); }
const VOICES = { sung: 'Sung', spoken: 'Spoken', none: 'Music only' };
const nextVoice = () => { const k = Object.keys(VOICES); OPT.voice = k[(k.indexOf(OPT.voice) + 1) % k.length]; fetchTake(OPT.voice); OPT.at = Date.now(); writeLS('wrong-light-opts', OPT); sfx('ui'); drawMenu(); touch(); };
const flip = k => { OPT[k] = !OPT[k]; OPT.at = Date.now(); writeLS('wrong-light-opts', OPT); sfx('ui'); drawMenu(); touch(); };
/* the title screen's own showings */
async function watch(kind) { audioOn(); $('opts').close(); $('title').hidden = true; bar(); const ep = SHOW.last6 ? 6 : SHOW.last5 ? 5 : SHOW.last4 ? 4 : SHOW.last3 ? 3 : SHOW.fresh === 2 || SHOW.last2 ? 2 : 1; await (kind === 'theme' ? theme(ep) : credits(ep)); $('title').hidden = false; music('stop'); bar(); }
$('list').onclick = $('tmenu').onclick = openMenu; $('o-close').onclick = () => $('opts').close(); $('o-theme').onclick = () => flip('theme'); $('o-credits').onclick = () => flip('credits'); $('o-voice').onclick = nextVoice; if (OPT.theme) fetchTake(OPT.voice); $('o-sound').onclick = () => { $('mute').click(); drawMenu(); };
$('w-theme').onclick = () => watch('theme'); $('w-credits').onclick = () => watch('credits'); $('o-eps').onclick = () => { $('opts').close(); save(); toMenu(); }; $('o-wipe').onclick = () => $('sure').showModal(); $('s-no').onclick = () => $('sure').close(); $('s-yes').onclick = () => { $('sure').close(); $('opts').close(); wipe(); sfx('off'); };
