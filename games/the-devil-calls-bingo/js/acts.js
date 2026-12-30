/* What every act after the first is built on: the map, June riding along, act cards and chapters, and "skip this part". */
const SETUP={},HINTS={},JUNE_SAYS={},TRIPS={},spotL=(label,look,use)=>({label,look:()=>typeof look==='function'?look():T(look),use:()=>use?typeof use==='function'?use():T(use):typeof look==='function'?look():T(look)});
const addRoom=(n,tune,people,spots,low)=>{ROOMS.push(n);DEFS[n]=()=>people;SP[n]=spots;TUNES[n]=tune;if(low)LOW[n]=low};
const addFolk=(k,name,tint,voice,o={})=>{NAMES[k]=name;if(tint)TINT[k]=tint;VOICE[k]=voice||150;if(!o.noface)FACES.push(k);if(!o.nosheet)PEOPLE.push(k)};
/* ---- June comes too: she follows a few steps behind, and has something to say about wherever they are */
function companion(who='june'){const w=G.world,d=A('dale');if(!d||!d.sp)return;let b=null;for(const[x,y]of[[-1.2,.3],[.3,-1.2],[1.2,-.2],[-.2,1.3],[-1.1,-1.1],[1.1,1.1]])if(w.isFree(d.gx+x,d.gy+y)&&w.clear([d.gx,d.gy],[d.gx+x,d.gy+y])){b=[d.gx+x,d.gy+y];break}b=b||[d.gx+.4,d.gy+.4];
  const j=person(who,looks(who),b[0],b[1],d.dir);let t=0,still=0;w.follow=dt=>{if(!j.sp.scene||S.fight||UI.busy||w.mode){return}t-=dt;const q=Math.hypot(j.gx-d.gx,j.gy-d.gy);if(q>2.9&&t<=0){t=.45;j.speed=q>5?4.6:3.1;const p=w.beside(d,j);const a=Math.random()*.8;j.walk(p[0]+(p[0]-d.gx)*a*.4,p[1]+(p[1]-d.gy)*a*.4)}else if(!j.path.length){still+=dt;if(still>1.2){still=0;j.look(d)}}};return j}
const JUNE_DEF={label:'June',look:()=>T(F('gown')?'dale: Whoever lost that dress in 1929 lost it so she could find it. That\'s the only explanation.':['dale: She\'s got my hat on straighter than I ever did.','dale: She\'s counting something. I don\'t know what. Exits, probably.'][(S.n.jl2=(S.n.jl2||0)+1)&1]),give:k=>k==='clip'?refuse('june')():k==='beer'?null:null,
  use:()=>{const L=JUNE_SAYS[S.room]||JUNE_SAYS.any;return turn('js_'+S.act+S.room,...(typeof L==='function'?L():L))}};
/* ---- the map */
const PLACES={street:{at:[200,121],label:'Lodge Row',mark:'truck'}};
async function pickPlace(L){const m=$('#map'),box=m.querySelector('.paper');box.querySelectorAll('button').forEach(b=>b.remove());m.hidden=false;m.classList.add('pick');SND.wood();
  const v=await new Promise(done=>{const end=k=>{box.querySelectorAll('button').forEach(b=>b.remove());m.classList.remove('pick');removeEventListener('keydown',key);done(k)},key=e=>{const n=+e.key-1;if(L[n])end(L[n].room);if(e.code==='Escape')end(null)};addEventListener('keydown',key);
    L.forEach((p,i)=>{const b=el('button',p.done?'done':p.here?'here':'');b.style.left=p.at[0]/4.2+'%';b.style.top=p.at[1]/2.3+'%';b.append(el('i','',p.done?'✓':i+1),el('span','',p.label+(p.here?' (you are here)':'')));b.onclick=e=>{e.stopPropagation();SND.tick();end(p.here?null:p.room)};box.append(b)});
    const s=el('button','stay','Stay here');s.onclick=e=>{e.stopPropagation();end(null)};box.append(s);if(window.AUTO){const o=L.filter(p=>!p.here).map(p=>[p.label,p.room]);setTimeout(()=>end(window.GOTO&&o.some(q=>q[1]===window.GOTO)?window.GOTO:window.AUTO(o)??o[0][1]),2)}});return v}
async function travel(){const L=Object.entries(PLACES).filter(([k,p])=>!p.when||p.when()).map(([k,p])=>({...p,room:k,here:S.room===k,done:p.isDone&&p.isDone()}));if(L.length<2)return turn('nomap','dale: I could drive somewhere. But whatever I\'m supposed to be doing is back in that lodge.','june: Not now, Jack. One thing at a time.');const v=await pickPlace(L);if(!v){$('#map').hidden=true;return}
  const B=TRIPS[S.act]||[],n=S.n['trip'+S.act]=(S.n['trip'+S.act]||0)+1;SND.horn();await UI.fade(1,350);$('#map').hidden=true;SND.music('road');if(B[n-1])await T(B[n-1]);else await wait(500);
  await enter(v,PLACES[v].mark||'in');await UI.fade(0,700);if(PLACES[v].arrive)await PLACES[v].arrive()}
/* ---- "Skip this part": offered after two losses in any action scene */
function offerSkip(win){let b=$('#skip');if(!b||!b.hidden)return;b.hidden=false;UI.toast('No shame in it: there is a button to skip this part, if you want it.',5000);b.onclick=e=>{e.stopPropagation();b.hidden=true;b.blur();win()}}
const endSkip=()=>{const b=$('#skip');if(b){b.hidden=true;b.onclick=null}};
/** Is the player losing? Counts, eases off, and offers the way out */
function lossCount(M,win){M.losses=(M.losses||0)+1;window.LOSSES=(window.LOSSES||0)+1;if(M.losses>=2)offerSkip(win);return Math.pow(.82,M.losses)}
/* ---- acts */
const ACTS={1:{title:'Sign Here'}};
const keepStart=n=>{try{const o=JSON.parse(JSON.stringify(S));localStorage.setItem('lodgewar.start'+n,JSON.stringify(o))}catch(e){}};
/** The saved beginning of an act, if the player has got that far */
function actStart(n){try{const s=JSON.parse(localStorage.getItem('lodgewar.start'+n));if(s&&s.v===1)return s;if(n===2){const o=JSON.parse(localStorage.getItem('lodgewar.act1'));if(o)return Object.assign(FRESH(),{step:'next',act:2,inv:['clip'],june:o.june||0,owe:o.owe||0,brag:o.brag||'grip',style:o.style,beers:o.beers||0,drive:o.drive,f:{raid:1,met_june:1,coffee:1,freed:1,sold:1,photos:1,ticket:1,ted1:1,bound_road:1,bound_snow:1,gus1:1,t_move:1,told_ways:1,clarence:!!o.clarence}})}}catch(e){}return null}
/** Begin act n from the state as it is */
async function beginAct(n){S.act=n;S.step='next';S.inv=S.inv.filter(k=>(ACTS[n].keep||['clip','fez','beer','map']).includes(k)||(ITEMS[k]&&ITEMS[k].keep));S.brags=[];S.fight=false;S.room=null;keepStart(n);try{localStorage.setItem('lodgewar.save',JSON.stringify(S))}catch(e){}$('#end').hidden=true;await act(()=>ACTS[n].start())}
/** The page between acts. rows: [who, what] */
async function actCard(n,sub,rows,next){S.step='done'+n;S.room=null;UI.inv();UI.goal('');const e=$('#end'),b=e.firstElementChild;b.replaceChildren(el('h2','','End of Act '+['','One','Two','Three','Four','Five'][n]),el('p','',sub));const dl=el('dl');for(const[k,v]of rows)if(v)dl.append(el('dt','',k),el('dd','',v));b.append(dl);if(next)b.append(el('p','',next));
  const go=el('button','big','On to Act '+['','','Two','Three','Four','Five'][n+1]),q=el('button','','Back to the title');q.id='e-back';q.onclick=()=>location.reload();if(ACTS[n+1]&&ACTS[n+1].start){go.id='e-next';go.onclick=()=>{SND.tick();beginAct(n+1)};b.append(go)}b.append(q);e.hidden=false;
  if(ACTS[n+1]&&ACTS[n+1].start){const was=[S.act,S.step,S.inv,S.brags];S.act=n+1;S.step='next';keepStart(n+1);try{localStorage.setItem('lodgewar.save',JSON.stringify(S))}catch(x){}[S.act,S.step,S.inv,S.brags]=was}await UI.fade(0,900)}
/** The acts already reached, on the title screen */
function chapters(off){const c=$('#t-acts');c.replaceChildren();let any=0;for(let n=2;n<=5;n++){if(!ACTS[n]||!ACTS[n].start)continue;const s=actStart(n);if(!s)continue;any++;const b=el('button','','Act '+['','','Two','Three','Four','Five'][n]);b.title=ACTS[n].title;b.onclick=()=>off(()=>{S=s;S.fight=false;return beginAct(n)});c.append(b)}c.hidden=!any;if(any)c.prepend(el('span','','Start from:'))}
/** The gold flash when an oath takes */
async function swear(){const w=G.world,d=A('dale');SND.vow();w.cameras.main.flash(window.FAST?1:500,255,214,120);const g=w.keep(w.add.image(d.sx,d.sy-26,'glow').setTint(0xffd070).setBlendMode('ADD').setDepth(900));w.tweens.add({targets:g,scale:3.4,alpha:0,duration:1300});await wait(1000)}
const grip=(k,name)=>{set('grip_'+k);SND.chime();UI.toast('Lodge grip learned: '+name,5000)};
/* ---- quiet moments: everything holds still, and it's just the two of them */
async function quiet(f){SND.music('quiet');const w=G.world;$('#bars-top').classList.add('on');try{await f()}finally{$('#bars-top').classList.remove('on');SND.music(TUNES[S.room])}}
SND.SONGS.quiet={bpm:63,bass:'F1 . . . . . . . Bb1 . . . . . . .',pad:['F3 A3 C4 E4','Bb2 D3 F3 A3'],arp:'. . A4 . C5 . . . . . F4 . D5 . . .',av:.05,b:'sine',bv:.24};
