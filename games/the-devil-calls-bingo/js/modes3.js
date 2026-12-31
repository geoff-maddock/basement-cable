/* The action parts of Act 3: a cave-in to outrun, a seating chart, and a run for the stage. */
/** Put buttons over places in the room and wait for one. L: [label, value, gx, gy, z]. Resolves null if the time runs out. */
function pickInRoom(L,secs,ask){return new Promise(done=>{const w=G.world,box=el('div');box.id='picks';document.body.append(box);const q=el('p','ask',ask);box.append(q);let t=0,over=0;
  const B=L.map((o,i)=>{const b=el('button','');b.append(el('i','',i+1),el('span','',o[0]));b.onclick=e=>{e.stopPropagation();end(o[1])};box.append(b);return b});const key=e=>{const n=+e.key-1;if(L[n])end(L[n][1])};addEventListener('keydown',key);
  const end=v=>{if(over)return;over=1;removeEventListener('keydown',key);box.remove();bar('b2',null);w.picker=null;SND.tick();done(v)};
  w.picker=dt=>{t+=dt*(window.FAST&&!window.REAL?6:1);bar('b2',1-t/secs,'Time');const W=innerWidth,H=innerHeight,put_=[];L.forEach((o,i)=>{const p=w.px(o[2],o[3],o[4]||0);let[x,y]=w.onScreen(p.x,p.y);x=parseFloat(x);y=parseFloat(y);const bw=B[i].offsetWidth/2+8,bh=B[i].offsetHeight;x=Math.max(bw,Math.min(W-bw,x));y=Math.max(190,Math.min(H-90,y));for(const r of put_)if(Math.abs(r[0]-x)<r[2]+bw&&Math.abs(r[1]-y)<bh+6)y=r[1]+bh+8;put_.push([x,y,bw]);B[i].style.left=x+'px';B[i].style.top=y+'px'});if(t>=secs)end(null)};
  w.cancelPick=()=>end(undefined);if(window.AUTO)later(()=>end(Math.random()<(window.WIN||.75)?L.find(o=>o[5])[1]:any(L)[1]),20)})}

/* ---- The cave-in. Free Walt, outrun the roof, carry him to the cart, clear the rails, ride for the door.
   M.rd is the part we're in. Each part says what to do and why (WHY), and puts an arrow over the thing to do it to. Losing starts that part again. */
function runCave(){return new Promise(async finish=>{
  const w=G.world,d=A('dale'),j=A('june'),wl=A('walt'),FULL=SET.easy?8:5,slow=SET.easy?.68:1,M={rd:0,on:false,wx:1};let hp=FULL,edge=28.5,t=0,next=1.6,stun=0,safe=0,hold=0,carry=0,crack=0,cool=0,losses=0,cx=9.8,cv=0,door=0,bonk=[],moan=0,over=0;
  const floor=w.keep(w.add.graphics().setDepth(.02)),dark=w.keep(w.add.graphics().setDepth(700)),mark=w.keep(w.add.graphics().setDepth(890)),rocks=[],dust=[],beams=[];
  const cage=thing(w,'cage'),cart=w.cart&&w.cart.scene?w.cart:thing(w,'tcart'),put=(o,x,y,z=0,k=0)=>{const p=w.px(x,y,z);return o.setPosition(Math.round(p.x),Math.round(p.y)).setDepth(x+y+k)};put(cart,cx,3.6);
  const slab=thing(w,'bdoor').setVisible(false);let stone=null;for(const a of[j,wl]){a.mute=1;a.fixed=1}
  const WHY=['The ceiling is coming down, and Walt is tied to his chair. Get him loose!','Run for the door, before the roof catches up! Jump the beams.','Walt\'s hip has given out. Carry him to the mine cart. It rolls, and he can\'t.','A boulder is on the rails, and the cart can\'t get past it. Punch it to bits!','The rails are clear. Get behind the cart and push!','Low beams! Hold Space to duck, or they\'ll take your head off.','The brass door is closing. Jam a folding chair in it!'];
  const aim=el('div');aim.id='aim';aim.setAttribute('role','status');$('#hud').after(aim);const tell=()=>{aim.textContent=WHY[M.rd];aim.classList.remove('new');void aim.offsetWidth;aim.classList.add('new')};
  M.close=()=>aim.remove();
  const near_=(x,y,r)=>Math.hypot(d.gx-x,d.gy-y)<r,ptr=()=>w.input.activePointer,busy=()=>KEY.KeyE||ptr().isDown||window.AUTO;
  const target=()=>[[wl.gx,wl.gy,1.9],[0.6,3.6,0],carry?[9.8,3.6,1.5]:[wl.gx,wl.gy,1.9],[6.6,3.6,1.6],[cx+.9,3.6,1.6],null,[.9,3.6,2.9]][M.rd];
  const hurt=(why,n=1)=>{if(safe>0||!M.on)return;hp-=n;safe=1.1;nick(w,d,n,'#ff7a6a');w.shake=8;SND.punch(1);flashC(160,120,50,40);if(!d.air&&!carry&&M.rd<5)d.play('hit',()=>d.play('idle'));if(why)UI.bark(d,why,1300);if(hp<=0)lose_()};
  /* the start of each part, and where a lost one picks up again */
  const start=n=>{M.rd=n;tell();hold=0;stun=0;safe=1;for(const r of rocks.splice(0))r.im.destroy();next=1.3;
    if(n===0){edge=29}
    if(n===1){edge=28;UI.bark(j,'Go! Go! It\'s coming down behind us!',2200)}
    if(n===2){carry=0;edge=Math.max(edge,20.5);UI.bark(wl,'You go on, son. It\'s my hip.',2600);later(()=>M.rd===2&&!carry&&UI.bark(j,'Pick him up, Jack! Put him in the cart!',2400),1500)}
    if(n===3){edge=Math.max(edge,15.5);crack=0;if(!stone){stone=thing(w,'boulder');stone.z=6;SND.boom()}UI.bark(j,'It\'s on the rails! Hit it!',2200)}
    if(n===4){edge=Math.max(edge,14.5);UI.bark(wl,'She only wants a push!',2200)}
    if(n===5){cx=9.8;cv=0;bonk=[7.6,3.3].map(x=>({x,done:0,im:[0,1,2,3,4,5].map(q=>put(thing(w,'beam',q%3===1?1:0),x,1+q,1.75,.6))}));UI.bark(wl,'Wheeee!',1700)}
    if(n===6){door=0;slab.setVisible(true);UI.bark(j,'The door, Jack! Wedge it!',1900)}};
  const lose_=async()=>{if(!M.on)return;M.on=false;losses++;window.LOSSES=(window.LOSSES||0)+1;SND.crash();carry=0;d.play('fall',()=>{d.once=1;d.anim='fall';d.t=9});if(losses>=2)offerSkip(()=>{over=1;leave()});await wait(700);if(over)return;
    await T([`dale: *You're lying in the dark. Somebody is patting your face with a hat.*\nwalt: Give him a minute. He's thinking.\ndale(w): I was resting my eyes.`,`june(w): Get UP! It's still going!\ndale: What is?\njune(w): EVERYTHING!`,`walt: You've got a rock on you, son.\ndale(w): Which one?`][(losses-1)%3]);if(over)return;
    d.once=0;d.play('idle');d.z=0;d.air=null;hp=FULL;const n=M.rd;for(const b of bonk)b.im.forEach(i=>i.destroy());bonk=[];
    if(n===0){d.gx=23.2;d.gy=3.4}if(n===1){d.gx=22.2;d.gy=3.6;wl.gx=23.6;edge=28}if(n===2){d.gx=13.4;d.gy=4.6;wl.gx=14.4;wl.gy=4.6;wl.z=0;edge=20.5;stand(wl)}if(n===3){d.gx=8.4;d.gy=4.9;edge=15.5}if(n===4){d.gx=11.4;d.gy=4.6;edge=14.5}
    start(n);M.on=true};
  const stand=a=>{a.once=0;a.dz=0;a.z=0;a.anim='idle'};
  const leave=async()=>{M.on=false;over=1;aim.remove();endSkip();carry=0;for(const a of[d,j,wl]){a.once=0;a.z=0;a.dz=0;a.fixed=0;a.vis=true;a.air=null;a.anim='idle'}SND.boom();SND.crash();w.shake=16;await UI.fade(1,500);w.camOn=null;end_();j.mute=0;wl.mute=0;[cage,slab,cart,stone].forEach(o=>o&&o.destroy());w.cart=null;finish()};
  const go_=(a,x,y,v,dt)=>{const dx=x-a.gx,dy=y-a.gy,l=Math.hypot(dx,dy);if(l<.12){if(a.anim==='walk')a.play('idle');return}const q=Math.min(l,v*dt);a.gx+=dx/l*q;a.gy+=dy/l*q;a.face(x,y);a.play('walk');let z=0;for(const b of beams)if(b.z<=0&&Math.abs(a.gx-b.x)<.9)z=.62*Math.cos((a.gx-b.x)/.9*Math.PI/2);a.z=z};
  const punch=()=>{if(cool>0||M.rd!==3||!near_(6.6,3.6,1.75)||stone.z>0)return;cool=.27;d.face(6.6,3.6);d.play('punch',()=>d.play('idle'));later(()=>{if(!M.on||M.rd!==3)return;crack++;SND.punch(crack%3===0);w.shake=4;const p=w.px(6.6,3.6);burst(w,p.x,p.y-18,8,[0x8a7868,0xb8a898],{r:26});pop(w,p.x,p.y-48,crack%3===0?'CRACK':'-1',crack%3===0?'#ffe08a':'#fff2b0',crack%3===0);thingFrame(stone,Math.min(2,Math.floor(crack/3)));if(crack>=8){SND.crash();burst(w,p.x,p.y-14,30,[0x8a7868,0x6a5850,0xb8a898],{r:70});stone.destroy();stone=null;start(4)}},window.FAST?2:70)};
  const jam=()=>{if(M.rd!==6||M.done)return;M.done=1;M.on=false;SND.whoosh();const c=thing(w,'chair'),a={k:0};d.dir=4;d.play('lift',()=>d.play('idle'));w.tweens.add({targets:a,k:1,duration:window.FAST?5:330,onUpdate:()=>put(c,d.gx+(.75-d.gx)*a.k,3.6,1.1+Math.sin(a.k*3)*.5-a.k*.9,1.2),onComplete:async()=>{SND.crash();w.shake=9;pop(w,c.x,c.y-40,'CLANG','#ffe08a',1);cart.setDepth(cart.depth-.3);await T`dale(s): Nine pounds of steel! Rated for a two-hundred-and-fifty-pound man!\njune: You had a CHAIR with you?\ndale(s): Lady, I've always got a chair with me.`;leave()}})};
  M.down=()=>{if(!M.on)return;punch();jam()};
  const step=dt=>{t+=dt;stun-=dt;safe-=dt;cool-=dt;moan-=dt;const n=M.rd,g=target();
    /* the roof: it falls where Jack is standing, and the floor shows where a moment before */
    if(n<5){next-=dt;if(next<=0){next=[1.05,.85,1.15,1.25,1.3][n]/slow*rnd(.8,1.2);const[vx,vy]=wish(),T_=.95/slow;const add=(x,y)=>{x=Phaser.Math.Clamp(x,.8,Math.min(26,edge-.6));y=Phaser.Math.Clamp(y,.8,6.4);rocks.push({x,y,t:0,T:T_,im:thing(w,'rock',Math.random()<.5?1:0).setVisible(false)})};add(d.gx+vx*(n===1?2.4:.5)+rnd(-.7,.7),d.gy+vy*.5+rnd(-.8,.8));add(d.gx+rnd(-5,2),rnd(.8,6.4))}}
    for(const r of[...rocks]){r.t+=dt;const k=r.t/r.T;if(k>.55){r.im.setVisible(true);put(r.im,r.x,r.y,Math.max(0,7*(1-(k-.55)/.45)),.3)}if(k>=1){SND.thud();const p=w.px(r.x,r.y);burst(w,p.x,p.y,7,[0x8a7868,0x6a5850],{r:22});rocks.splice(rocks.indexOf(r),1);if(near_(r.x,r.y,.72)&&!d.air)hurt(any(['Ow!','Hat! Hat!','That was a big one!','Who throws a CEILING?']));const im=r.im;later(()=>im.destroy(),900)}}
    /* moving */
    if(n<5){let[vx,vy]=wish();const p=ptr(),acting=g&&n!==1&&near_(g[0],g[1],2)&&p.isDown;if(!vx&&!vy&&p.isDown&&!acting){const q=w.cameras.main.getWorldPoint(p.x,p.y),h=w.grid(q.x,q.y+14),l=Math.hypot(h[0]-d.gx,h[1]-d.gy);if(l>.3){vx=(h[0]-d.gx)/l;vy=(h[1]-d.gy)/l}}
      if(window.AUTO){const a=n===0?[wl.gx-1,wl.gy-.6]:n===1?[13,4.6]:n===2?carry?[9.8,4.6]:[wl.gx-.8,wl.gy]:n===3?[7.7,4.4]:[11.2,4.4],l=Math.hypot(a[0]-d.gx,a[1]-d.gy);if(l>.25){vx=(a[0]-d.gx)/l;vy=(a[1]-d.gy)/l}else vx=vy=0;const r=rocks.find(r=>near_(r.x,r.y,.95));if(r&&r.t>.2){vy=d.gy>r.y?1:-1;vx*=.5}}
      const jump=tapped('Space')||window.AUTO&&beams.some(b=>d.gx-b.x>0&&d.gx-b.x<1);if(jump&&!d.air&&!carry&&stun<=0){const x=vx||vy?vx:-1,y=vx||vy?vy:0;w.leap(d,x,y,1.7,2.7,()=>{SND.thud();for(const b of beams)if(Math.abs(d.gx-b.x)<.45)d.gx=b.x+(x<0?-.5:.5)})}
      if((vx||vy)&&!d.air&&stun<=0){const ox=d.gx;stepBy(w,d,vx*(carry?2.7:4.7),vy*(carry?2.7:4.7),dt);if(stone&&stone.z<=0&&near_(6.6,3.6,.85)){const a=Math.atan2(d.gy-3.6,d.gx-6.6);d.gx=6.6+.86*Math.cos(a);d.gy=3.6+.86*Math.sin(a)}for(const b of beams)if(b.z<=0&&(ox-b.x)*(d.gx-b.x)<=0||b.z<=0&&Math.abs(d.gx-b.x)<.42){d.gx=b.x+(ox>b.x?.43:-.43);if(!b.told){b.told=1;SND.wood();UI.bark(j,'Over it! Space! JUMP!',1500)}}
        d.face(d.gx+vx,d.gy+vy);if(d.anim!=='punch'&&d.anim!=='hit')d.play(carry?'walk':'run')}else if(!d.air&&(d.anim==='run'||d.anim==='walk'))d.play('idle')}
    if(tapped('KeyE')||window.AUTO){punch();if(n===6&&door>.3)jam()}
    if(n===6&&tapped('Space'))jam();
    /* the front of the cave-in */
    if(n>0&&n<5){edge-=dt*[0,2.7,.8,.55,.5][n]*slow;if(n>2&&edge<11.6){edge=13.2;hurt();UI.bark(wl,'It\'s getting dusty back here, son!',1800)}if(d.gx>edge-.35){edge=d.gx+1.9;if(!d.air)d.gx=Math.max(1,d.gx-.9);hurt('It\'s right behind me!')}}
    if(n<5&&M.on){go_(j,n===0?22.6:n===1?Math.max(9,d.gx-2.3):n===2?11.2:n===3?8.0:11.6,n===3?5.6:n===4?2.5:n===0?2.8:2.6,5.4,dt);if(n===1)go_(wl,Math.min(edge-.7,Math.max(14.4,d.gx+1.25)),4.6,4.6,dt)}
    /* what each part wants */
    if(n===0){if(near_(wl.gx,wl.gy,1.95)&&busy()&&!wish()[0]&&!wish()[1]){hold+=dt/(1.7*slow);d.look(wl);if(d.anim==='idle')d.play('guard');if(moan<=0){moan=1.6;UI.bark(d,any(['It\'s a BOW! It\'s just a BOW!','Who ties a bow this tight?','Hold still, Walt!']),1400)}}else{hold=Math.max(0,hold-dt*.25);if(d.anim==='guard')d.play('idle')}if(hold>=1){SND.good(2);UI.bark(wl,'Thank you, son. It was a nice one.',2000);start(1)}}
    if(n===1){for(const[i,x]of[19.9,17.4,15.0].entries())if(!beams[i]&&d.gx<x+4.6){beams[i]={x,z:5,im:[0,1,2,3,4,5,6].map(q=>thing(w,'beam',q%3===1?1:0))};SND.boom()}
      if(d.gx<13.9&&!d.air&&wl.gx<14.8)start(2)}
    for(const b of beams)if(b){if(b.z>0){b.z-=dt*13;if(b.z<=0){b.z=0;w.shake=9;SND.crash();if(Math.abs(d.gx-b.x)<.6)d.gx=b.x+.7}}b.im.forEach((o,q)=>put(o,b.x,q+.5,b.z,.05))}
    if(n===2){if(!carry){if(near_(wl.gx,wl.gy,1.35)&&(busy())){carry=1;SND.good(1);wl.once=1;wl.anim='fall';wl.t=9;UI.bark(wl,'I used to carry YOU people.',2000)}}else if(near_(9.8,3.6,1.75)){carry=0;SND.wood();stand(wl);thingFrame(cart,1);const p=w.px(9.8,3.6);burst(w,p.x,p.y-20,12,[0xc06a5a,0xe09a80],{r:36});start(3)}}
    if(stone&&stone.z>0){stone.z-=dt*14;if(stone.z<=0){stone.z=0;w.shake=12;SND.crash();if(near_(6.6,3.6,1))d.gx=7.7}}if(stone)put(stone,6.6,3.6,Math.max(0,stone.z));
    if(n===4){if(near_(cx+1.1,3.6,1.5)&&d.gx>cx&&(busy()||left()||upK())){hold+=dt/(1.1*slow);d.dir=4;d.play('guard');cx=9.8-hold*.35}else{hold=Math.max(0,hold-dt*.4);cx=9.8-hold*.35;if(d.anim==='guard')d.play('idle')}if(hold>=1){d.play('idle');SND.whoosh();start(5)}}
    if(n===5){cv=Math.min(2.7*(.55+.45*slow),cv+dt*1.5);cx-=cv*dt;const b=bonk.find(b=>!b.done&&cx-b.x<1.5),down=KEY.Space||downK()||ptr().isDown||window.AUTO&&b;M.duck=!!down;for(const b of bonk)if(!b.done&&cx<=b.x+.15){b.done=1;if(M.duck){SND.good(1);UI.bark(d,any(['Ha! Missed me!','Still got the hat!']),1100)}else{pop(w,d.sx,d.sy-70,'BONK','#ff8a6a',1);hurt()}}
      if(!M.on)return;if(cx<=1.9){cx=1.9;cv=0;SND.crash();w.shake=12;start(6)}}
    if(n===6){door+=dt/(4.2/slow);if(door>=1){door=.35;hurt();if(M.on)UI.bark(j,'I\'ve got my foot in it! HURRY!',1700)}}};
  const show=dt=>{const n=M.rd,g=target();
    if(carry){wl.gx=d.gx;wl.gy=d.gy;wl.z=1.2+d.z;wl.dz=.25;wl.dir=(d.dir+2)%8}
    if(n>=3){wl.gx=cx+(n>=5?.42:0);wl.gy=3.6;wl.z=.42;wl.dz=-.1;wl.dir=4;wl.anim=n===5?'talk':'idle'}
    if(n>=5){const c=M.duck&&n===5?-.42:0;d.gx=cx-.42;d.gy=3.6;d.z=.42+c;d.dz=-.1;d.dir=4;if(d.anim!=='lift')d.anim=M.duck&&n===5?'guard':'idle';j.gx=cx;j.gy=3.6;j.z=.42+c;j.dz=-.1;j.dir=4;j.anim='idle'}
    put(cart,cx,3.6,0,.25);cage.setPosition(d.sx-2,Math.round(d.sy-60-(d.z||0)*29-(carry?16:0))).setDepth(d.gx+d.gy+.3);if(n===6)put(slab,.3,1.75+1.5*Math.min(1,door),0,.1);
    if(Math.random()<dt*(M.on?9:2)){const x=n&&n<5?rnd(edge-.4,edge+3):rnd(d.gx-6,d.gx+6),y=rnd(.6,6.6),p=w.px(Math.min(26.5,x),y);dust.push({r:w.keep(w.add.image(p.x,p.y-240,'dot').setScale(rnd(3,7)).setTint(any([0x6a5850,0x5a4a48,0x7a6658])).setDepth(x+y+.3)),y:p.y,v:60})}
    for(const q of[...dust]){q.v+=900*dt;q.r.y+=q.v*dt;if(q.r.y>=q.y){burst(w,q.r.x,q.y,4,[0x8a7868,0x6a5850],{r:14});q.r.destroy();dust.splice(dust.indexOf(q),1)}}if(Math.random()<dt*1.1){w.shake=Math.max(w.shake||0,4);SND.boom()}
    floor.clear();for(const r of rocks){const p=w.px(r.x,r.y),k=Math.min(1,r.t/r.T);floor.fillStyle(0x14080a,.35+.35*k).fillEllipse(p.x,p.y,44*(.4+.6*k),22*(.4+.6*k)).lineStyle(2,0xff5a3a,.5+.5*k).strokeEllipse(p.x,p.y,44,22)}
    dark.clear();if(edge<27)for(let i=0;i<4;i++){const e=Math.min(27,edge+i*.7),a=w.px(e,-.1,3.4),b=w.px(27.1,-.1,3.4),c=w.px(27.1,7.1),f=w.px(e,7.1),q=w.px(e,-.1);dark.fillStyle(0x0b0812,.34).fillPoints([a,b,{x:b.x,y:c.y+200},c,f,q],true)}
    mark.clear();if(g&&M.on){const p=w.px(g[0],g[1],g[2]),y=p.y-26+Math.sin(t*7)*4,at=n!==1&&near_(g[0],g[1],1.9);if(n!==1){mark.fillStyle(0x14102a,1).fillTriangle(p.x-11,y-2,p.x+11,y-2,p.x,y+13).fillStyle(at?0x9aff8a:0xffcf50,1).fillTriangle(p.x-7,y,p.x+7,y,p.x,y+9);if(hold>0){mark.fillStyle(0x0b0a18,1).fillRect(p.x-25,y-14,50,8).fillStyle(0x9aff8a,1).fillRect(p.x-23,y-12,46*Math.min(1,hold),4)}}}
    bar('b1',Math.max(0,hp)/FULL,'Jack');if(n===0)bar('b2',hold,'The knot');else if(n===3)bar('b2',1-crack/8,'The boulder');else if(n===4)bar('b2',hold,'Push!');else if(n===5)bar('b2',Math.max(0,(cx-1.9)/7.9),'To the door');else if(n===6)bar('b2',1-door,'The door');else bar('b2',Math.min(1,Math.max(0,(edge-d.gx-.35)/7)),'Ahead of the cave-in')};
  M.update=dt=>{if(M.on)for(let q=STEPS();q--&&M.on;)step(Math.min(.05,dt));if(!over)show(dt)};
  SND.music('cave');begin_(M);w.camOn=null;SND.crash();SND.boom();w.shake=14;if(d.gx<22){d.gx=23.2;d.gy=3.4}d.play('idle');wl.gx=24.75;wl.gy=4.6;start(0);await wait(700);M.on=true})}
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
