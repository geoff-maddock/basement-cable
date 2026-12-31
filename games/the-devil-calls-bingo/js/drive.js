/* ---- Route 9: steer the Porkchop Express through the snow. Used at both ends of the act.
   Everything on the road sits at t.s metres along it and t.y metres across it (-2.7 far side, 2.7 near side). The story puts things there with R.at(metres, function). */
const HAZ={ // reach: how close is too close. soft: bounces off. slow: how hard it slows the truck
  drift:{reach:1.75,slow:.8},cone:{reach:1.35,soft:1},tripod:{reach:1.3,soft:1},chair:{reach:1.3,soft:1},log:{reach:2.5,slow:1.0},deer:{reach:1.5,slow:.9},ice:{reach:1.9},roller:{reach:2.05,slow:1.3},barricade:{reach:2.0,good:1}};
function openRoad(last,tile='road'){
  const w=G.world;for(const a of Object.values(w.actors))a.remove();w.bits.forEach(b=>b.destroy());w.bits=[];w.hl=null;w.tick=null;w.name='road';S.fight=true;UI.inv();
  const cam=w.cameras.main;w.r={w:900,h:640,ox:300,oy:180,zp:29.4,spots:{},size:[1,1]};w.ids=new Uint8Array(900*640);w.glows=[];w.camLock=true;
  const M=w.cache.json.get('t-'+tile),P=M.period,tiles=[];for(let i=-3;i<4;i++)tiles.push(w.keep(w.add.image(0,0,'t-'+tile).setOrigin(0).setDepth(-5+i*.01)));
  const truck=thing(w,'truck',1).setDepth(20),beam=w.keep(w.add.image(0,0,'glow').setTint(0xfff0c0).setBlendMode('ADD').setScale(3.4,1.5).setAlpha(.24).setDepth(10)),under=w.keep(w.add.image(0,0,'shadow').setDepth(8).setScale(7,4).setAlpha(0)),signs=w.keep(w.add.graphics().setDepth(995));
  if(tile==='road')w.flakes(230,2.6);else w.snow=null;const sky=cam.backgroundColor.rgba;cam.setBackgroundColor(tile==='road'?0x2b3c86:0x8a4a50);
  const R={s:0,v:last?17:15,vv:0,y:1.1,vy:0,z:0,play:false,t:0,hit:0,ice:0,things:[],men:0,next:70,wob:0,cam:6.5,smash:0,hits:0,near:0,chairs:0,mix:null,free:1};
  let waits=[],done=null,plan=[];const FASTX=window.FAST?6:1,any=l=>l[Math.floor(Math.random()*l.length)];
  /** Put something on the road gx metres ahead of the truck */
  const put=R.put=(n,gx,y,o={})=>{const h=HAZ[n]||{},t={n,s:R.s+gx,y,z:0,...h,...o};if(o.man){t.a=new Actor(w,'m'+n,n,0,0,4);t.a.noShadow=false}else{t.im=thing(w,n,o.frame||0);if(n==='drift')t.im.setTint(0xa4b4ec);if(o.flat!=null)t.im.setDepth(o.flat)}R.things.push(t);return t};
  /** A board at the roadside, read as it goes by */
  R.board=(frame,gx=46)=>put('board',gx,-5.4,{frame,scene:1});
  R.at=(s,f)=>{plan.push([s,f]);plan.sort((a,b)=>a[0]-b[0])};
  R.until=s=>new Promise(r=>waits.push([R.t+s,r]));R.run=()=>new Promise(r=>{done=r;R.play=true});
  /** Hold the traffic back for a moment, so people can talk */
  R.calm=on=>{R.free=!on;if(!on)R.next=Math.max(R.next,R.s+50)};
  const shake=()=>w.shake>0?(Math.random()-.5)*w.shake:0;
  const place=()=>{const K=w.px(R.cam,0,R.z*.8);cam.setScroll(Math.round(K.x-cam.width/2+shake()),Math.round(K.y-cam.height/2+shake()*.5));const o=R.s%P;tiles.forEach((t,i)=>{const p=w.px((i-2)*P-o,0);t.setPosition(Math.round(p.x+M.dx),Math.round(p.y+M.dy))});
    const p=w.px(0,R.y,R.z);truck.setPosition(Math.round(p.x),Math.round(p.y+(R.play&&!R.z?Math.sin(R.s*2.2)*.7:0)));truck.rotation=R.pitch||0;const q=w.px(9,R.y);beam.setPosition(q.x,q.y).setAlpha(R.z>.1?.08:.24);const g=w.px(0,R.y);under.setPosition(g.x,g.y).setAlpha(R.z>.6?.4:0)};
  /* Arrows at the edge of the picture, in the lane of whatever is coming */
  const warn=()=>{signs.clear();if(!R.play||R.jump)return;const v=cam.worldView,pad=20/cam.zoom*2;for(const t of R.things){if(t.dead||t.scene||t.a||t.fly)continue;const gx=t.s-R.s;if(gx>46||gx<4||Math.abs(t.y)>4.4)continue;const p=w.px(gx,t.y);if(p.x<v.right-6&&p.y<v.bottom-6)continue;let e=null;for(let g=gx;g>0;g-=.25){const q=w.px(g,t.y);if(q.x<v.right-pad&&q.y<v.bottom-pad){e=q;break}}if(!e)continue;
      const k=1-(gx/46)*.45,z=8*k,on=t.good||Math.floor(R.t*8)%3;signs.fillStyle(0x0b0a18,.85).fillTriangle(e.x-z-3,e.y+z*.7+2,e.x+z+3,e.y+z*.7+2,e.x,e.y-z-4);signs.fillStyle(t.good?0x9aff8a:t.n==='ice'?0x9ad8ff:on?0xff6a3a:0xffc050,1).fillTriangle(e.x-z,e.y+z*.7,e.x+z,e.y+z*.7,e.x,e.y-z)}};
  /* What turns up when the story hasn't asked for anything in particular */
  const scatter=()=>{const L=[-2,0,2],y=any(L),k=any(R.mix||['drift']);let gap=last?(SET.easy?31:24):(SET.easy?31:26);
    if(k==='barricade'){put('barricade',50,y);if(Math.random()<.55)put('cone',50,y>0?-1.6:1.8)}
    else if(k==='pair'){const free=any(L);for(const q of L)if(q!==free)put('drift',50,q)}
    else if(k==='deer'){const n=Math.random()<.4&&!SET.easy?2:1;for(let i=0;i<n;i++)put('deer',50+i*3.2,-5.8-i*.8,{to:7,go:31,run:3.3});gap+=8}
    else if(k==='log')put('log',50,y>0?1.9:-1.9,{});
    else if(k==='ice'){put('ice',50,y,{flat:5});if(Math.random()<.5)put('drift',61,any(L)),gap+=8}
    else if(k==='roller'){put('roller',56,y>0?1.9:y<0?-1.9:any([-1.9,1.9]),{come:SET.easy?3:5});gap+=9}
    else if(k==='throw')thrower(),gap+=4;
    else put(k,50,y);
    R.next=R.s+50+gap+Math.random()*8};
  /* An Engineer at the roadside, with one of Jack's own chairs */
  const thrower=()=>{const n=any(['grade','yield_','merge']);if(R.things.some(t=>t.n===n))return;const m=put(n,48,-4.7,{man:1});m.toss=1};
  const smash=t=>{const p=w.px(t.s-R.s,t.y,.6);t.dead=1;t.fly=(t.y-R.y>0?1:-1)*(4+Math.random()*4);t.z=Math.max(.1,t.z);t.vz=9;t.spin=6;return p};
  const bump=t=>{const gx=t.s-R.s,p=w.px(gx,t.y,.6);
    if(t.good){smash(t);R.smash++;SND.wood();SND.crash();w.shake=5;burst(w,p.x,p.y,18,[0xff8a20,0xf6f0e0,0xffc050],{r:60});pop(w,p.x,p.y-30,['CRUNCH','OPEN NOW','BEEP BEEP','EXCUSE ME','DETOUR THIS'][R.smash%5]);return R.on&&R.on('smash')}
    if(t.n==='ice'){t.dead=1;R.ice=1.1;R.vy+=(Math.random()<.5?-1:1)*4.5;SND.whoosh();pop(w,p.x,p.y-60,'Whoooa','#9ad8ff');return R.on&&R.on('ice')}
    if(t.soft){smash(t);t.vz=7;t.spin=9;SND.wood();if(t.n==='chair'){R.chairs++;pop(w,p.x,p.y-40,'CHAIR '+(400-R.chairs))}return R.on&&R.on(t.n)}
    R.hits++;R.hit=t.slow;R.ow=1;w.shake=7;SND.thud();
    if(t.n==='deer'){t.dead=1;t.vz=11;t.z=.3;t.run=5;t.hop=1;pop(w,p.x,p.y-70,any(['RUDE','NICE HOP','AFTER YOU']))}
    else if(t.n==='roller'){smash(t);t.vz=6;t.spin=1.2;w.shake=11;SND.crash();burst(w,p.x,p.y,24,[0xff8a20,0xffffff,0xa8b0bc],{r:80,size:2});pop(w,p.x,p.y-50,'CLANG','#ff8a6a',1)}
    else if(t.n==='log'){smash(t);SND.wood();burst(w,p.x,p.y,20,[0x5a3a24,0x2a5a44,0xffffff],{r:70,size:2});pop(w,p.x,p.y-40,'TIMBER')}
    else{t.dead=1;t.im.setVisible(false);burst(w,p.x,p.y,26,[0xdfe8fb,0xffffff,0xa8b8e0],{r:70,size:2})}
    if(R.on)R.on(t.n)};
  const steer=dt=>{const m=w.input.activePointer,k=(right()||upK()?-1:0)+(left()||downK()?1:0);let ty=R.y;
    if(R.jump||UI.busyTalk())ty=0;
    else if(k){ty=R.y+k*1.4;R.keys=1}
    else if(m.moved0!==m.x+m.y*1e4||!R.keys){R.keys=0;m.moved0=m.x+m.y*1e4;const q=cam.getWorldPoint(m.x,m.y);ty=Phaser.Math.Clamp(w.grid(q.x,q.y)[1],-2.5,2.5)}
    if(window.AUTO&&!R.jump){let b=0,best=1e9;for(let y=-2.5;y<=2.5;y+=.25){let c=Math.abs(y-R.y)*.15+Math.abs(y)*.02;for(const t of R.things){const g=t.s-R.s;if(t.dead||t.scene||t.a||!t.reach||g<-5||g>26)continue;const at=t.to!=null&&t.n==='deer'?t.y+t.run*Math.max(0,(g-3)/Math.max(6,R.vv)):t.y,d=Math.abs(at-y);if(t.good)c+=Math.min(d,3)*.6;else if(d<t.reach+.25)c+=(t.reach+.25-d+1)*(30-g)*.4}if(c<best){best=c;b=y}}ty=b}
    R.ice-=dt;const grip=R.ice>0?.22:1,push=last&&!R.jump&&!UI.busyTalk()?Math.sin(R.wob*.9)*(R.shove||1.2)*Math.min(1,R.s/200):0;R.wob+=dt;
    R.vy+=((ty-R.y)*7*grip+push*2-R.vy*4.2*(R.ice>0?.35:1))*dt;R.y+=R.vy*dt;if(Math.abs(R.y)>2.7){R.y=Math.sign(R.y)*2.7;R.vy*=-.3}};
  /* The edge of town: a ramp, and then a stretch of road nobody has built yet */
  const leap=dt=>{const J=R.jump,r=J.ramp.s-R.s; // where the ramp is now
    if(J.st===0){R.v+=(24-R.v)*Math.min(1,dt*1.2);const up=Phaser.Math.Clamp((10-r)/6.6,0,1);R.z=up*1.35;R.pitch=-up*.10;if(up>=1){J.st=1;J.vz=7.2;SND.whoosh();SND.horn();w.shake=4;const p=w.px(6,R.y,1);burst(w,p.x,p.y,30,[0xffffff,0xdfe8fb,0xffb040],{r:90,size:2});pop(w,p.x,p.y-90,'YEEEE-HAW','#ffe08a',1);R.on&&R.on('air')}}
    else if(J.st===1){R.z+=J.vz*dt;J.vz-=8.6*dt;R.pitch=Phaser.Math.Clamp(-J.vz*.018,-.13,.10);if(R.z<=0){R.z=0;J.st=2;J.vz=0;R.pitch=0;R.v=16;R.hit=.5;w.shake=18;SND.boom();SND.crash();for(const x of[-4,2,6]){const p=w.px(x,R.y);burst(w,p.x,p.y,22,[0xffffff,0xdfe8fb,0xffd080],{r:100,size:2})}R.on&&R.on('land')}}};
  R.leap=()=>{R.calm(true);for(const t of R.things)if(!t.scene&&!t.a&&t.s-R.s>20){t.im.destroy();t.gone=1}const ramp=put('ramp',52,0,{scene:1,flat:6});put('gap',52+3.3+6.6,0,{scene:1,flat:4});R.jump={st:0,ramp}};
  R.update=dt0=>{const dt=dt0*(R.jump&&R.jump.st===1?.62:1),busy=UI.busyTalk();
    if(!busy){R.t+=dt;waits=waits.filter(([t,r])=>R.t<t||(r(),false))}
    const go=(R.play?1:.55)*(busy&&R.play?.8:1);R.vv+=((R.v*go*(R.hit>0?.45:1))-R.vv)*Math.min(1,dt*1.6);R.s+=R.vv*dt*FASTX;
    while(plan.length&&R.s>=plan[0][0])plan.shift()[1]();
    if(R.play)steer(dt);
    if(R.jump)leap(dt);
    thingFrame(truck,R.vy>.7?2:R.vy<-.7?0:1);R.hit-=dt;
    if(R.play&&R.free&&!R.men&&!busy&&R.mix&&R.s+50>R.next)scatter();
    // the three men in the road, the first time
    if(R.men===1){R.men=1.5;R.things=R.things.filter(t=>{if(t.s-R.s<24||t.scene)return true;t.im&&t.im.destroy();t.a&&t.a.remove()});put('grade',46,.2,{man:1});put('yield_',46.6,-1.7,{man:1});put('merge',46.4,2.1,{man:1});put('tripod',45,1.1,{scene:1})}
    if(R.men===2){R.men=2.5;for(const t of R.things)if(t.a)t.to=t.y<=0?-4.6:4.7;const g=R.things.find(t=>t.n==='grade');if(g)g.to=-5.6;const tp=R.things.find(t=>t.n==='tripod');if(tp)tp.y=4.4}
    if(R.men===1.5){const g=R.things.find(t=>t.a);if(g)R.vv=Math.min(R.vv,Math.max(0,(g.s-R.s-10.5)*1.1));R.stopped=R.vv<.4}
    const want=R.men?7.5:R.jump&&R.jump.st===1?5:cam.width/cam.zoom<330?6:7.7;R.cam+=(want-R.cam)*Math.min(1,dt*1.4);
    for(const t of R.things){if(t.gone)continue;if(t.come&&!t.dead&&t.s-R.s<48){t.s-=t.come*dt*FASTX;thingFrame(t.im,Math.floor(R.t*7)%2)}const gx=t.s-R.s;
      const going=t.to!=null&&Math.abs(t.to-t.y)>.1&&gx<(t.go||99);if(going)t.y+=Phaser.Math.Clamp(t.to-t.y,-(t.run||3.6)*dt,(t.run||3.6)*dt);
      if(t.n==='deer')thingFrame(t.im,t.z>.05?0:going?Math.floor(R.t*9)%4:2);
      if(t.a){t.a.gx=gx;t.a.gy=t.y;t.a.dir=going?(t.to>0?2:6):t.y<-4?2:4;t.a.play(going?'walk':t.wave>0?'talk':'idle');if(t.wave>0)t.wave-=dt;
        if(t.toss&&gx<33){t.toss=0;t.wave=1.2;SND.whoosh();const y=any([-1.9,0,1.9]),c=put(R.s<520||Math.random()<.7?'chair':'cone',gx-1,t.y+.3);c.z=1.4;c.arc={vz:7.5,vy:(y-t.y)/1.45}}}
      if(t.im){if(t.arc){t.y+=t.arc.vy*dt;t.z+=t.arc.vz*dt;t.arc.vz-=11.5*dt;t.im.rotation+=9*dt;if(t.z<=0){t.z=0;t.arc=null;t.im.rotation=0;SND.wood()}}
        if(t.hop){t.z+=t.vz*dt;t.vz-=14*dt;if(t.z<0){t.z=0;t.hop=0}t.s+=R.vv*dt*.7}
        const p=w.px(gx,t.y,t.z);t.im.setPosition(Math.round(p.x),Math.round(p.y));if(t.flat==null)t.im.setDepth(20+(gx+(t.y-R.y))*.05);if(t.fly){t.z+=t.vz*dt;t.vz-=14*dt;t.y+=t.fly*dt;t.im.rotation+=t.spin*dt;t.s+=R.vv*dt*.9}}
      if(R.play&&!R.z&&!t.dead&&!t.a&&!t.scene&&t.reach&&t.z<1.2&&gx<6.4&&gx>-4.6&&!busy){const d=Math.abs(t.y-R.y);if(d<t.reach)bump(t);else if(!t.good&&!t.soft&&d<t.reach+.45&&gx<0&&!t.seen){t.seen=1;R.near++;R.on&&R.on('near')}}}
    R.things=R.things.filter(t=>{if(!t.gone&&t.s-R.s>-24&&!(t.fly&&t.z<-1))return true;t.im&&t.im.destroy();t.a&&t.a.remove();return false});
    if(R.goal){bar('b1',R.s/R.goal,'Edge of town');
      if(R.wall===1&&R.things.some(t=>t.a&&t.wall&&t.s-R.s<24)){R.wall=2;SND.horn();for(const t of R.things)if(t.wall)t.to=t.y<0?-5:5}
      if(R.s>R.goal&&done){R.play=false;const f=done;done=null;f()}}
    warn();place()};
  /** The Engineers' last word: three of them across the road, behind barricades */
  R.block=()=>{R.calm(true);R.wall=1;put('grade',58,-1.2,{man:1,wall:1});put('yield_',58.6,.4,{man:1,wall:1});put('merge',58,1.8,{man:1,wall:1});put('barricade',55,-1.4);put('barricade',55,1.3);SND.horn()};
  /** The snowman who wants a lift */
  R.snowman=(frame,y=-4.9)=>put('hitch',46,y,{frame,scene:1});
  R.down=()=>{if(R.play)SND.horn()};R.close=()=>{UI.hush();bar('b1',null);S.fight=false;cam.setBackgroundColor(sky)};w.mode=R;place();return R}
