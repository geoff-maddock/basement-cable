/* The action parts of Act 3: a cave-in where time slows and you click what will save you, a seating chart, and a run for the stage. */
/** Put buttons over places in the room and wait for one. L: [label, value, gx, gy, z]. Resolves null if the time runs out. */
function pickInRoom(L,secs,ask){return new Promise(done=>{const w=G.world,box=el('div');box.id='picks';document.body.append(box);const q=el('p','ask',ask);box.append(q);let t=0,over=0;
  const B=L.map((o,i)=>{const b=el('button','');b.append(el('i','',i+1),el('span','',o[0]));b.onclick=e=>{e.stopPropagation();end(o[1])};box.append(b);return b});const key=e=>{const n=+e.key-1;if(L[n])end(L[n][1])};addEventListener('keydown',key);
  const end=v=>{if(over)return;over=1;removeEventListener('keydown',key);box.remove();bar('b2',null);w.picker=null;SND.tick();done(v)};
  w.picker=dt=>{t+=dt*(window.FAST&&!window.REAL?6:1);bar('b2',1-t/secs,'Time');const W=innerWidth,H=innerHeight,put_=[];L.forEach((o,i)=>{const p=w.px(o[2],o[3],o[4]||0);let[x,y]=w.onScreen(p.x,p.y);x=parseFloat(x);y=parseFloat(y);const bw=B[i].offsetWidth/2+8,bh=B[i].offsetHeight;x=Math.max(bw,Math.min(W-bw,x));y=Math.max(190,Math.min(H-90,y));for(const r of put_)if(Math.abs(r[0]-x)<r[2]+bw&&Math.abs(r[1]-y)<bh+6)y=r[1]+bh+8;put_.push([x,y,bw]);B[i].style.left=x+'px';B[i].style.top=y+'px'});if(t>=secs)end(null)};
  w.cancelPick=()=>end(undefined);if(window.AUTO)later(()=>end(Math.random()<(window.WIN||.75)?L.find(o=>o[5])[1]:any(L)[1]),20)})}

/* ---- The cave-in. One long room coming down behind you; at each beat time slows, and one thing in the room will help. */
function runCave(){return new Promise(async finish=>{
  const w=G.world,d=A('dale'),j=A('june'),wl=A('walt'),M={t:0},all=[d,j,wl];let luck=3,skip=0,losses=0,fall=30,slow=1,edge=30;j.mute=1;for(const a of all)a.speed=5.2;SND.music('cave');
  const gr=w.keep(w.add.graphics().setDepth(700)),rocks=[];const cage=thing(w,'cage');
  const drop=(x,y)=>{const p=w.px(x,y),r=w.keep(w.add.image(p.x,p.y-260,'dot').setScale(rnd(4,9)).setTint(any([0x6a5850,0x5a4a48,0x7a6658])).setDepth(x+y+.3));rocks.push({r,y:p.y-4,v:60,x,gy:y})};
  M.update=dt=>{const k=dt*slow;M.t+=k;if(w.picker)w.picker(dt);cage.setPosition(d.sx-2,Math.round(d.sy-60-d.z*29)).setDepth(d.gx+d.gy+.05);
    if(Math.random()<k*(slow<1?14:26))drop(rnd(Math.max(1,d.gx-5),d.gx+8),rnd(.6,6.6));if(Math.random()<k*1.6){w.shake=Math.max(w.shake||0,5*slow+1);if(slow===1)SND.boom()}
    for(const q of[...rocks]){q.v+=900*k;q.r.y+=q.v*k;q.r.rotation+=k*4;if(q.r.y>=q.y){burst(w,q.r.x,q.y,5,[0x8a7868,0x6a5850],{r:18});q.r.destroy();rocks.splice(rocks.indexOf(q),1)}}
    // the dark comes along behind
    edge+=((d.gx+2.6)-edge)*Math.min(1,k*1.2);gr.clear();if(edge<26.8){for(let i=0;i<4;i++){const e=Math.min(27,edge+i*.7),a=w.px(e,-.1,3.4),b=w.px(27.1,-.1,3.4),c=w.px(27.1,7.1),f=w.px(e,7.1),g=w.px(e,-.1);gr.fillStyle(0x0b0812,.34);gr.fillPoints([a,b,{x:b.x,y:c.y+200},c,f,g],true)}}
    bar('b1',luck/3,'Luck')};
  const run=async x=>{slow=1;SND.boom();w.shake=8;const g=[[0,0],[.9,-1],[1.3,1]];await Promise.all(all.map((a,i)=>a.walk(Math.min(25,x+g[i][0]),3.6+g[i][1]*1.0+(Math.abs(x+g[i][0]-9.8)<1.6?1.6:0),{ghost:1})));};
  const B=[
    {x:21.6,at:22.6,ask:'Walt is tied to the chair, and the roof is not tied to anything.',o:[['Pull the end of the bow','bow',24.7,4.7,.9,1],['Bite through the rope','bite',24.0,5.6,1.6],['Carry Walt AND the chair','chair',25.4,3.6,.2]],yes:'dale(s): It\'s a BOW! It\'s just a BOW!\nwalt(s): It\'s a nice one, isn\'t it?',no:{bite:'dale(w): *Thpt.* What IS this?\nwalt: Clothesline. It\'s been outside.',chair:'dale(w): Why is it a RECLINER?\nwalt: They asked me what I liked.'}},
    {x:18.2,ask:'A beam comes down across the way.',o:[['Slide under it','under',16.4,3.6,.4,1],['Hold it up','hold',16.4,3.0,2.6],['Hit it with the cage','cage',18.0,4.8,1.4]],yes:'dale(s): Still got it!\njune: You left some of it back there. On the beam.',no:{hold:'dale(w): I\'ve got it! I\'ve got it. I haven\'t got it.',cage:'june(w): NOT THE CAGE!'}},
    {x:15.6,ask:'A boulder is rolling straight for June.',o:[['Swing a ham at it','ham',14.2,.8,2.1,1],['Shout at it','shout',16.6,2.2,1.6],['Catch it','catch',17,5.0,.8]],yes:'all: *Forty pounds of ham meets four hundred pounds of Ohio. The ham wins.*\njune(s): Did you just save my life with a ham?\ndale(s): I\'d do it again.',no:{shout:'dale: HEY!\njune(w): *She steps out of the way, since nobody else is doing anything.*',catch:'dale(w): *You catch it. It catches you more.*'}},
    {x:11.8,ask:'It\'s too slow on foot. Walt has stopped to look at the mural.',o:[['Everybody in the cart','cart',9.8,3.6,.9,1],['Give Walt a push','push',12.6,4.8,1.3],['Ask him nicely','ask',11.0,1.6,1.8]],yes:'walt(s): Oh, I haven\'t been on this since I was a boy!\ndale(w): What stops it?\nwalt: Stops it?',no:{push:'walt: Easy, son. I\'ve got a hip.',ask:'dale: Walt, would you mind?\nwalt: Not at all. This one\'s 1902.\ndale(w): WALT!'}},
    {x:7.4,cart:1,ask:'The cart is flying. The next beam is at exactly the height of your hat.',o:[['Duck','duck',7.6,3.6,.5,1],['Save the hat','hat',7.6,2.6,2.7],['Look brave','brave',9.0,4.6,1.5]],yes:'dale(s): Ha! Missed me!\nall: *There is a second beam.*\ndale(w): Ow.',no:{hat:'dale(w): *You save the hat. The beam gets the rest.*',brave:'dale(s): I\'ve looked worse things than you in the...\nall: *Bonk.*'}},
    {x:3.0,cart:1,ask:'The brass door is swinging shut, all by itself.',o:[['Throw a folding chair in it','chairs',2.2,3.6,.6,1],['Throw your boot in it','boot',2.4,5.0,.4],['Throw Walt in it','walt',1.6,2.2,2.0]],yes:'dale(s): Nine pounds of steel! Rated for a two-hundred-and-fifty-pound man!\njune: You had a CHAIR with you?\ndale(s): Lady, I\'ve always got a chair with me.',no:{boot:'all: *The door eats the boot. It spits out the heel.*',walt:'walt(w): I\'d really rather you didn\'t, son.'}}];
  const cart=async x=>{slow=1;SND.whoosh();await Promise.all(all.map((a,i)=>{a.z=.5;return a.walk(x+[0,.8,1.5][i],3.6,{ghost:1})}));};
  S.fight=true;UI.inv();w.mode=M;w.camOn=d;SND.crash();SND.boom();w.shake=14;UI.toast('When time slows down, click the thing in the room that will help. Or press its number.',6000);await wait(500);const boost=()=>{skip=1;w.cancelPick&&w.cancelPick()};
  for(let i=0;i<B.length&&!skip;i++){const b=B[i];if(b.cart)for(const a of all)a.speed=8;if(i&&!b.cart)await run(b.x);else if(b.cart)await cart(b.x);slow=.12;SND.hush();let L=b.o.slice();
    while(!skip){const v=await pickInRoom(Phaser.Utils.Array.Shuffle(L.slice()),(SET.easy?9:5.2)+losses*1.5,b.ask);if(skip||v===undefined)break;const o=L.find(o=>o[1]===v);
      if(o&&o[5]){SND.good(2);if(v==='under'&&!window.FAST){d.play('dodge',()=>d.play('idle'))}if(v==='ham'){SND.punch(1);const p=w.px(15.4,2);burst(w,p.x,p.y-30,26,[0x8a7868,0xc06a5a],{r:60})}if(v==='chairs'){SND.crash();const c=thing(w,'chair'),p=w.px(.9,3.6);c.setPosition(p.x,p.y).setDepth(4.6)}await T(b.yes);break}
      luck--;SND.crash();w.shake=9;flashC(300,120,90,70);if(!window.FAST){d.play('hit',()=>d.play('idle'))}await T(v?b.no[v]:any(['dale(w): *You think it over a little too long. The ceiling doesn\'t.*','june(w): JACK! Any time!']));if(v)L=L.filter(o=>o[1]!==v);
      if(luck<=0){losses++;window.LOSSES=(window.LOSSES||0)+1;if(losses>=2)offerSkip(boost);await T(['dale: *You\'re lying in the dark. Somebody is patting your face with a hat.*\nwalt: Give him a minute. He\'s thinking.\ndale(w): I was resting my eyes.','june(w): Get UP! It\'s still going!\ndale: What is?\njune(w): EVERYTHING!'][Math.min(1,losses-1)]);luck=3;L=b.o.slice()}}
    if(!skip&&i===3)UI.bark(wl,'Wheeee!',1500)}
  slow=1;for(const a of all){a.z=0;a.speed=6}await Promise.all(all.map((a,i)=>a.walk(1.4+i*.3,3.2+i*.5,{ghost:1})));SND.boom();SND.crash();w.shake=16;await UI.fade(1,500);cage.destroy();rocks.forEach(q=>q.r.destroy());for(const a of all)a.speed=2.6;w.camOn=null;end_();j.mute=0;finish()})}
SND.SONGS.cave={bpm:168,bass:'E1 E1 E2 E1 E1 E2 E1 G1 F1 F1 F2 F1 F1 F2 F1 D#1'.replace('D#1','Eb1'),pad:['E3 G3 B3','F3 Ab3 C4'],arp:'E5 . . B4 . . G4 . F5 . . C5 . . Ab4 .',av:.035,b:'square',bv:.10,drum:'x . x . x . x . x . x . x x x .',snare:'. . . . x . . . . . . . x . . x',hat:'x x x x x x x x x x x x x x x x'};
SND.SONGS.supper={bpm:96,bass:'C2 . G2 . C2 . G2 . F2 . C2 . G2 . D2 .',pad:['C4 E4 G4','F3 A3 C4','G3 B3 D4'],arp:'G4 . E4 . C5 . B4 A4 A4 . F4 . B4 . G4 .',av:.05,b:'triangle',bv:.2,hat:'. . x . . . x . . . x . . . x .'};
SND.SONGS.waltz={bpm:84,bass:'F1 . . C2 . . F1 . . C2 . . Bb1 . . .',pad:['F3 A3 C4','Bb3 D4 F4','C4 E4 G4'],arp:'A4 . . C5 . . F5 . . E5 . . D5 . C5 .',av:.055,b:'sine',bv:.24};
SND.SONGS.numbers={bpm:120,bass:'C1 . C1 . C#1 . C1 . C1 . C1 . D1 . C#1 .'.replace(/C#1/g,'Db1'),pad:['C3 Eb3 Gb3','C3 Db3 G3'],arp:'C5 . . . . . . . C5 . . . . . . .',av:.05,b:'square',bv:.08,drum:'x . . . x . . . x . . . x . . .',hat:'x . x . x . x . x . x . x . x .'};

/* ---- The seating chart: eight people, eight chairs, one answer. Seats 0-3 face the stage wall, 4-7 are across from them. */
const SEATED=['stosh','hart1','hart2','ruiz','suds','preston','winnie','arlene'];
const nextTo=(a,b)=>(a<4)===(b<4)&&Math.abs(a-b)===1,facing=(a,b)=>Math.abs(a-b)===4;
const WISH={
  preston:{say:'The first chair, nearest the stage. On the portrait side.',ok:s=>s.preston===0,no:'I am not in the first chair. I can feel it.'},
  hart1:{say:'Next to the Heron. He won\'t talk to me, and I won\'t notice.',ok:s=>nextTo(s.hart1,s.preston),no:'I said next to the Heron.'},
  hart2:{say:'Straight across from my brother, so he can see I\'m not looking at him.',ok:s=>facing(s.hart1,s.hart2),no:'How\'s he supposed to see me not looking at him from here?'},
  ruiz:{say:'An end seat, in case of pipes. Not the Heron\'s end.',ok:s=>s.ruiz===3||s.ruiz===7,no:'I can\'t get out. What if there\'s a pipe?'},
  suds:{say:'Next to the Deacon. He\'s forgotten how to let go of a fork.',ok:s=>nextTo(s.suds,s.ruiz),no:'Somebody\'s got to be next to him, hon. Look at that fork.'},
  winnie:{say:'Across from Suds. We\'ve been swapping dishes for thirty years, and I\'ve never seen her eat.',ok:s=>facing(s.winnie,s.suds),no:'I\'d hoped to be across from Mrs. Malloy.'},
  stosh:{say:'Not beside a Walleye, and not across from one. Not till somebody\'s said sorry.',ok:s=>!nextTo(s.stosh,s.arlene)&&!facing(s.stosh,s.arlene),no:'I can smell bait.'},
  arlene:{say:'On the coffee side, with my back to the wall that\'s nearest the lake.',ok:s=>s.arlene>3,no:'Wrong side. I can\'t smell the coffee.'}};
function seatChart(){return new Promise(done=>{
  const S0=S.n.seat||(S.n.seat=Array(8).fill(null)),box=el('div');box.id='seating';let cur=null;const face=k=>{const i=el('i');i.style.backgroundImage=faceUrl(k==='hart1'||k==='hart2'?'stosh':k);return i};
  const short={stosh:'Stosh',hart1:'Ray',hart2:'Roy',ruiz:'Deacon Ruiz',suds:'Suds',preston:'Preston',winnie:'Winnie',arlene:'Arlene'},lodge={stosh:'b',hart1:'b',hart2:'b',ruiz:'m',suds:'m',preston:'h',winnie:'h',arlene:'w'};
  const card=k=>{const e=el('span','who '+lodge[k]);if(FACES.includes(k))e.append(face(k));e.append(el('b','',short[k]));return e};
  const p=el('div','panel');box.append(p);const say_=el('p','say','Click a name, then a chair. Everybody has told Walt where they want to be.');
  const end=v=>{box.remove();removeEventListener('keydown',key);S.n.seat=S0;save();done(v)},key=e=>{if(e.code==='Escape')end(false)};addEventListener('keydown',key);
  const draw=()=>{p.replaceChildren(el('h2','','The seating chart'),say_);const g=el('div','table');g.append(el('em','stage','Stage'));const side=(a,n)=>{const r=el('div','side');r.append(el('em','',n));for(let i=a;i<a+4;i++){const b=el('button','seat'+(cur&&!S0[i]?' open':''));b.append(el('i','num',i+1));if(S0[i])b.append(card(S0[i]));b.setAttribute('aria-label','Chair '+(i+1)+(S0[i]?', '+short[S0[i]]:', empty'));b.onclick=()=>{SND.tick();const was=S0[i];if(cur){const o=S0.indexOf(cur);if(o>=0)S0[o]=was;S0[i]=cur;cur=null;SND.wood()}else if(was){cur=was}draw()};if(S0[i]&&S0[i]===cur)b.classList.add('cur');r.append(b)}return r};
    g.append(side(0,'Portrait side'),el('div','cloth'),side(4,'Coffee side'));p.append(g);const tr=el('div','people');for(const k of SEATED){if(S0.includes(k))continue;const b=el('button','seat'+(cur===k?' cur':''));b.append(card(k));b.onclick=()=>{SND.tick();cur=cur===k?null:k;draw()};tr.append(b)}p.append(tr);
    const ul=el('ul');for(const k of SEATED){const li=el('li','',''),known=F('wish_'+k);li.append(el('b','',short[k]+': '),el('span','',known?WISH[k].say:'(go and ask)'));if(!known)li.className='dim';ul.append(li)}p.append(ul);
    const f=el('div','foot'),go=el('button','big','Ring the bell'),cl=el('button','','Close');go.disabled=S0.includes(null);go.onclick=()=>ring();cl.onclick=()=>end(false);f.append(go,cl);p.append(f)};
  const ring=()=>{SND.chime();const s={};S0.forEach((k,i)=>s[k]=i);const bad=SEATED.filter(k=>!WISH[k].ok(s));if(!bad.length){SND.cheer();end(true);return}SND.no();S.n.seatbad=(S.n.seatbad||0)+1;const k=bad[S.n.seatbad%bad.length];say_.textContent=`${short[k]}: "${WISH[k].no}"`+(S.n.seatbad>2?` (${8-bad.length} of 8 are happy.)`:'');draw()};
  document.body.append(box);draw();if(window.AUTO)later(()=>{if(!window.SEATED1){window.SEATED1=1;SEATED.forEach((k,i)=>S0[i]=k);ring();setTimeout(()=>{['preston','hart1','suds','ruiz','stosh','hart2','winnie','arlene'].forEach((k,i)=>S0[i]=k);ring()},40)}else{['preston','hart1','suds','ruiz','stosh','hart2','winnie','arlene'].forEach((k,i)=>S0[i]=k);ring()}},30)})}

/* ---- The last fifteen numbers: get through the rows to the stage before seventy-five. */
function runDash(board,rows){return new Promise(async finish=>{
  const w=G.world,d=A('dale'),M={t:0,on:true};let n=60,t=0,over=0,stun=0,hop=0;const EACH=SET.easy?1.7:1.25;
  M.down=()=>{};const jump=()=>{if(hop>0||d.air)return;let[vx,vy]=wish();if(!vx&&!vy)return;hop=.5;w.leap(d,vx,vy,1.7,2.9,()=>{SND.thud()})};
  const end=ok=>{if(over)return;over=1;M.on=false;end_();finish({ok,n})};
  M.step=dt=>{if(!M.on)return;t+=dt;hop-=dt;stun-=dt;if(t>EACH){t=0;n++;board(n);w.shake=2+(n-60)*.35;if(n>=74){end(false);return}}if(tapped('Space'))jump();
    for(const r of rows){r.x+=r.v*dt;if(r.x>1.3||r.x<-1.3)r.v*=-1;r.move()}
    let[vx,vy]=wish();const p=w.input.activePointer;if(!vx&&!vy&&p.isDown){const q=w.cameras.main.getWorldPoint(p.x,p.y),g=w.grid(q.x,q.y+14),l=Math.hypot(g[0]-d.gx,g[1]-d.gy);if(l>.3){vx=(g[0]-d.gx)/l;vy=(g[1]-d.gy)/l}}
    if(window.AUTO){const r=rows.filter(r=>r.y<d.gy-.2).sort((a,b)=>b.y-a.y)[0];const tx=r?r.gap+r.x:13.9,ty=r?(Math.abs(d.gx-(r.gap+r.x))<.5?r.y-.6:r.y+.8):3.7,l=Math.hypot(tx-d.gx,ty-d.gy)||1;vx=(tx-d.gx)/l;vy=(ty-d.gy)/l}
    if((vx||vy)&&!d.air&&stun<=0){const ox=d.gx,oy=d.gy;stepBy(w,d,vx*4.7,vy*4.7,dt);d.face(d.gx+vx,d.gy+vy);d.play('run');for(const r of rows)if(Math.abs(d.gy-r.y)<.42&&Math.abs(d.gx-(r.gap+r.x))>.75&&d.gx>r.a+r.x-.4&&d.gx<r.b+r.x+.4){d.gy=oy;if(Math.abs(d.gy-r.y)<.42)d.gy=r.y+(oy>r.y?.43:-.43);if(!r.told){r.told=1;SND.thud();UI.bark(d,any(['Excuse me! Pardon me!','Up! Everybody up!','Coming through!','Sorry, ma\'am!']),1400)}}}else if(!d.air&&(d.anim==='run'||d.anim==='walk'))d.play('idle');
    if(Math.hypot(d.gx-13.6,d.gy-3.7)<1.3)end(true)};
  M.update=dt=>{for(let i=0;i<STEPS()&&w.mode===M;i++)M.step(dt);if(w.mode===M)bar('b1',(75-n)/15,'Numbers left: '+(75-n))};begin_(M);UI.toast('Get to June! Run with WASD, the arrows or by holding the mouse button. Space jumps a row of chairs.',5000)})}
