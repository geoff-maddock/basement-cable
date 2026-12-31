/* Rooms, people and walking. Room pictures are cut into slices by depth (see art/iso.py), so people pass behind and in front of things correctly.
   Grid: gx runs down-right, gy runs down-left, one unit is a metre. Depth is gx+gy. */
const FACES=['dale','june','walt','stosh','dolores','marge','ed','teddy','dot','gus','grade'];
const PEOPLE=['dale','june','walt','stosh','dolores','marge','ed','teddy','dot','gus','badg1','badg2','badg3','raider','bruiser','grade','yield_','merge'];
const SNOWY=n=>n==='street'||n==='flats';
const ROOMS=['hall','temple','freezer','street','diner','store'];
const EXTRA=[]; // loose things that later acts bring with them
const G={world:null};
let S=null; // the saved game
const SET=Object.assign({mvol:70,svol:70,easy:false,faces:'pixel',text:''},(()=>{try{const o=JSON.parse(localStorage.getItem('lodgewar.set'))||{};if(o.music===false&&o.mvol==null)o.mvol=0;if(o.sfx===false&&o.svol==null)o.svol=0;delete o.music;delete o.sfx;return o}catch(e){return{}}})());
const setText=k=>{SET.text=k;k?document.documentElement.dataset.text=k:delete document.documentElement.dataset.text;for(const b of document.querySelectorAll('#m-text button'))b.setAttribute('aria-pressed',b.dataset.k===k)};
/* two sets of portraits, pixel art and 3D: same names, same four pictures in a row */
const faceUrl=k=>`url(assets/${SET.faces==='3d'?'faces':'pixfaces'}/${k}.png)`;
const setFaces=k=>{SET.faces=k;document.body.classList.toggle('pix',k!=='3d');for(const e of document.querySelectorAll('#face,#chat i,#seating i')){const b=e.style.backgroundImage,m=b.match(/faces\/(\w+)\.png/);if(m)e.style.backgroundImage=faceUrl(m[1])}for(const b of document.querySelectorAll('#m-faces button'))b.setAttribute('aria-pressed',b.dataset.k===k)};
const saveSet=()=>{try{localStorage.setItem('lodgewar.set',JSON.stringify(SET))}catch(e){}SND.apply()};
const FPS={idle:3,walk:11,talk:5,punch:12,hay:11,hit:9,fall:9,dodge:15,lift:8,guard:4,sit:1.2,power:4,ride:4};
class Actor{
  constructor(w,name,sheet,gx,gy,dir=1){Object.assign(this,{w,name,sheet,gx,gy,dir,path:[],speed:2.5,anim:'idle',t:Math.random()*9,z:0,vis:true});this.m=w.cache.json.get('p-'+sheet)||w.cache.json.get('t-'+sheet);this.sh=w.add.image(0,0,'shadow').setDepth(.01).setAlpha(.45);this.sp=w.add.image(0,0,w.textures.exists('p-'+sheet)?'p-'+sheet:'t-'+sheet,0).setOrigin(0);this.base=this.key=this.sp.texture.key;w.actors[name]=this;this.draw()}
  play(a,then){if(this.anim===a&&!then)return;this.anim=a;this.t=0;this.then=then}
  face(x,y){const a=Math.atan2(y-this.gy,x-this.gx);this.dir=((Math.round(a/(Math.PI/4))%8)+8)%8}
  look(o){if(o)this.face(o.gx,o.gy)}
  /** The sheet this movement is drawn on: running and jumping have their own */
  get src(){if(this.m.anims[this.anim])return[this.m,this.base];const g=this.w.cache.json.get(this.base+'_go');return g&&g.anims[this.anim]?[g,this.base+'_go']:[this.m,this.base]}
  get n(){const a=this.src[0].anims[this.anim];return a?a[1]:4}
  walk(x,y,o={}){return new Promise(done=>{const p=this.w.route(this.gx,this.gy,x,y,o.ghost);if(this.arrive)this.arrive(false);if(!p){done(false);return}this.path=p;this.arrive=v=>{this.arrive=null;done(v!==false)};if(!p.length){this.arrive()}})}
  stop(){this.path=[];this.dash=0;if(this.anim==='walk'||this.anim==='run')this.play('idle');if(this.arrive)this.arrive(false)}
  update(dt){
    if(this.air){const a=this.air;a.t+=dt*(window.FAST?12:1);const k=Math.min(1,a.t/a.d);this.gx=a.x0+(a.x1-a.x0)*k;this.gy=a.y0+(a.y1-a.y0)*k;this.z=a.h*4*k*(1-k);this.adz=a.over&&k>.06&&k<.94?1.5:0;this.anim=a.kick!=null?'kick':'jump';this.then=null;this.fix=a.kick!=null?(a.t-a.kick<.06?0:1):k<.12?0:k<.45?1:k<.85?2:3;
      if(k>=1){this.air=null;this.z=0;this.adz=0;this.fix=null;this.anim='jump';this.play('idle');if(a.then)a.then()}this.draw();return}
    if(this.path.length){const hurry=this.name==='dale'&&!UI.busy&&(this.dash||running()),mv=hurry?'run':'walk';let go=this.speed*(hurry?1.85:1)*dt*(window.FAST?12:1);if(this.anim!==mv)this.play(mv);
      while(go>0&&this.path.length){const[x,y]=this.path[0],dx=x-this.gx,dy=y-this.gy,d=Math.hypot(dx,dy);if(d>.02)this.face(x,y);if(d<=go){this.gx=x;this.gy=y;this.path.shift();go-=d}else{this.gx+=dx/d*go;this.gy+=dy/d*go;go=0}}
      if(!this.path.length){this.dash=0;this.play('idle');if(this.arrive)this.arrive()}}
    const o=Math.floor(this.t*(FPS[this.anim]||5));this.t+=dt;const n=Math.floor(this.t*(FPS[this.anim]||5));
    if((this.anim==='walk'||this.anim==='run')&&n!==o&&n%4===0&&this.name==='dale')SND.step(SNOWY(this.w.name));
    if(this.then&&n>=this.n){const f=this.then;this.then=null;f()}
    this.draw()}
  draw(){const[m,key]=this.src,an=m.anims[this.anim]||m.anims.idle||m.anims.all,f=Math.floor(this.t*(FPS[this.anim]||5)),i=this.fix!=null?this.fix:this.then||this.once?Math.min(f,an[1]-1):f%an[1],k=an[0]+(m.dirs===1?0:this.dir*an[1])+i,r=m.frames[k],p=this.w.px(this.gx,this.gy);
    this.sx=p.x;this.sy=p.y;if(this.key!==key){this.key=key;this.sp.setTexture(key,k)}this.sp.setFrame(k).setPosition(Math.round(p.x)+r[4],Math.round(p.y-this.z*29.4)+r[5]).setDepth(this.gx+this.gy+(this.dz||0)+(this.adz||0)).setVisible(this.vis);this.sh.setScale(1-Math.max(0,this.z)*.35).setPosition(Math.round(p.x),Math.round(p.y)).setVisible(this.vis&&!this.noShadow)}
  remove(){this.sp.destroy();this.sh.destroy();this.barkEl&&this.barkEl.remove();if(this.arrive)this.arrive(false);delete this.w.actors[this.name]}
}
class World extends Phaser.Scene{
  constructor(){super('World')}
  create(){G.world=this;this.actors={};this.bits=[];this.name=null;
    if(!this.textures.exists('shadow')){const g=this.textures.createCanvas('shadow',30,15),x=g.getContext();x.fillStyle='#0a0714';for(let j=0;j<15;j++)for(let i=0;i<30;i++)if(((i-14.5)/14.5)**2+((j-7)/7)**2<=1)x.fillRect(i,j,1,1);g.refresh();
      const dot=this.textures.createCanvas('dot',2,2);dot.getContext().fillStyle='#fff';dot.getContext().fillRect(0,0,2,2);dot.refresh();
      const gl=this.textures.createCanvas('glow',96,96),q=gl.getContext();for(let r=6;r>0;r--){q.fillStyle=`rgba(255,255,255,${.05+.03*(6-r)})`;for(let j=0;j<96;j++)for(let i=0;i<96;i++)if((i-47.5)**2+(j-47.5)**2<=(r*8)**2)q.fillRect(i,j,1,1)}gl.refresh()}
    for(const n of[...PEOPLE.concat(LOOKS,GO,KNEEL).map(p=>'p-'+p),'t-goat','t-goatride_fez','t-goatride','t-truck','t-drift','t-barricade','t-cone','t-tripod','t-chair','t-cage','t-board','t-deer','t-ice','t-roller','t-hitch','t-ramp','t-gap','t-log',...EXTRA.filter(t=>!t.includes('road')).map(t=>'t-'+t)]){const t=this.textures.get(n),m=this.cache.json.get(n);if(t.frameTotal<3)m.frames.forEach((f,i)=>t.add(i,0,f[0],f[1],f[2],f[3]))}
    this.input.mouse&&this.input.mouse.disableContextMenu();this.input.on('pointerdown',p=>this.click(p));this.input.on('pointermove',p=>this.hover(p));this.scale.on('resize',()=>this.frameCam(1));
    if(this.onReady)this.onReady()}
  px(gx,gy,z=0){const r=this.r;return{x:r.ox+(gx-gy)*24,y:r.oy+(gx+gy)*12-z*r.zp}}
  grid(x,y){const r=this.r,a=(x-r.ox)/24,b=(y-r.oy)/12;return[(a+b)/2,(b-a)/2]}
  /** Build a room. Anything in it from before is thrown away. */
  open(name){
    for(const a of Object.values(this.actors))a.remove();if(this.mode&&this.mode.close)this.mode.close();this.mode=null;this.camLock=false;this.bits.forEach(b=>b.destroy());this.bits=[];this.hl=null;this.hot=null;this.tick=null;this.follow=null;this.name=name;const skin=name==='street'&&S&&S.act>3?S.f.dawn?'street5':'street4':name,r=this.r=this.cache.json.get('r-'+skin),t=this.textures.get('c-'+skin);this.cameras.main.setRotation(0).setZoom(1);
    this.keep(this.add.image(0,0,'r-'+skin).setOrigin(0).setDepth(-1));if(t.frameTotal<3)r.cuts.forEach((c,i)=>t.add(i,0,c[0],c[1],c[2],c[3]));
    this.cuts=r.cuts.map((c,i)=>this.keep(this.add.image(c[4],c[5],'c-'+skin,i).setOrigin(0).setDepth(c[6])));
    this.C=4;this.W=Math.ceil(r.size[0]*4);this.H=Math.ceil(r.size[1]*4);this.free=new Uint8Array(this.W*this.H);const pad=.21;
    for(let j=0;j<this.H;j++)for(let i=0;i<this.W;i++){const x=(i+.5)/4,y=(j+.5)/4;let ok=x>.3&&y>.3&&x<r.size[0]-.25&&y<r.size[1]-.25;if(ok)for(const s of r.solid)if(x>s[0]-pad&&x<s[2]+pad&&y>s[1]-pad&&y<s[3]+pad){ok=false;break}this.free[j*this.W+i]=ok?1:0}
    const im=this.textures.get('i-'+skin).getSourceImage(),c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data;this.ids=new Uint8Array(c.width*c.height);for(let i=0;i<this.ids.length;i++)this.ids[i]=d[i*4];
    this.byId={};for(const k in r.spots)this.byId[r.spots[k].id]=k;this.hot=null;if(this.hl){this.hl.destroy();this.hl=null}this.ambient(name);this.frameCam(1)}
  onScreen(x,y){const k=this.cameras.main,cx=k.width/2,cy=k.height/2;return[((x-k.scrollX-cx)*k.zoom+cx)*G.z+'px',((y-k.scrollY-cy)*k.zoom+cy)*G.z+'px']}
  keep(o){this.bits.push(o);return o}
  isFree(x,y){const i=Math.floor(x*4),j=Math.floor(y*4);return i>=0&&j>=0&&i<this.W&&j<this.H&&this.free[j*this.W+i]===1}
  nearest(x,y,max=26){let i=Math.floor(x*4),j=Math.floor(y*4),b=null,bd=1e9;if(this.isFree(x,y))return[i,j];for(let q=-max;q<=max;q++)for(let p=-max;p<=max;p++){const a=i+p,c=j+q;if(a<0||c<0||a>=this.W||c>=this.H||!this.free[c*this.W+a])continue;const d=p*p+q*q;if(d<bd){bd=d;b=[a,c]}}return b}
  clear(a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d*8);for(let k=0;k<=n;k++)if(!this.isFree(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n))return false;return true}
  /** Shortest way round the furniture, then pulled straight */
  route(x0,y0,x1,y1,ghost){
    if(ghost)return[[x1,y1]];const s=this.nearest(x0,y0),e=this.nearest(x1,y1);if(!s||!e)return null;const W=this.W,H=this.H,id=(i,j)=>j*W+i,g=new Float32Array(W*H).fill(1e9),from=new Int32Array(W*H).fill(-1),done=new Uint8Array(W*H),heap=[];
    const push=(n,f)=>{heap.push([f,n]);let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}},pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let a=2*i+1,m=i;if(a<heap.length&&heap[a][0]<heap[m][0])m=a;if(a+1<heap.length&&heap[a+1][0]<heap[m][0])m=a+1;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return t[1]};
    const h=(i,j)=>{const a=Math.abs(i-e[0]),b=Math.abs(j-e[1]);return Math.max(a,b)+.41*Math.min(a,b)},goal=id(...e);g[id(...s)]=0;push(id(...s),h(...s));let best=id(...s),bh=h(...s);
    while(heap.length){const n=pop();if(done[n])continue;done[n]=1;const i=n%W,j=(n-i)/W,q=h(i,j);if(q<bh){bh=q;best=n}if(n===goal)break;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const a=i+di,b=j+dj;if(a<0||b<0||a>=W||b>=H)continue;const m=id(a,b);if(!this.free[m]||done[m])continue;if(di&&dj&&(!this.free[id(a,j)]||!this.free[id(i,b)]))continue;const c=g[n]+(di&&dj?1.414:1);if(c<g[m]){g[m]=c;from[m]=n;push(m,c+h(a,b))}}}
    let n=done[goal]?goal:best,P=[];while(n>=0){P.push([(n%W+.5)/4,(Math.floor(n/W)+.5)/4]);n=from[n]}P.reverse();if(done[goal]&&this.isFree(x1,y1))P[P.length-1]=[x1,y1];
    const o=[];let a=[x0,y0],k=0;while(k<P.length){let m=P.length-1;while(m>k&&!this.clear(a,P[m]))m--;o.push(P[m]);a=P[m];k=m+1}return o}
  frameCam(snap){const c=this.cameras.main,r=this.r;if(!r)return;let tx=r.w/2,ty=r.h/2;const a=this.camOn||this.actors.dale,z=c.zoom,vw=c.width/z,vh=c.height/z;if(a){const cl=(v,lo,hi)=>lo>hi?(lo+hi)/2:Math.max(lo,Math.min(hi,v)),talk=UI.busyTalk()&&!this.camOn?26:0;tx=cl(a.sx,vw/2-20,r.w-vw/2+20);ty=cl((a.sy||0)-18,vh/2-26,r.h-vh/2+18+talk*1.6)+(r.h<vh?talk*.5:0);if(S&&S.room==='street'&&!this.camOn&&a.gy<3.6&&a.gx<11.5)ty=Math.min(ty,vh/2-14) /* at the lodge, look up far enough to see the badger on the roof */}
    if(a&&!this.camOn&&!this.mode&&UI.busyTalk()){ // keep whoever is talking on screen, and clear of the words
      const box=$('#say').hidden?$('#choices'):$('#say'),floor=ty+vh/2-(innerHeight-(box.offsetTop||innerHeight*.75))/G.z/z-8;const who=[a,this.actors[UI.speaker]].filter(q=>q&&q.vis);const low=Math.max(...who.map(q=>q.sy||0));if(low>floor&&$('#choices').hidden)ty+=Math.min(low-floor,vh*.4);
      for(const q of who.slice(1)){const m=34;if(q.sx>tx+vw/2-m)tx=Math.min(q.sx-vw/2+m,a.sx+vw/2-m);if(q.sx<tx-vw/2+m)tx=Math.max(q.sx+vw/2-m,a.sx-vw/2+m);const top=ty-vh/2+54;if(q.sy<top)ty-=Math.min(top-q.sy,Math.max(0,floor-(low>floor?low:low)))}}
    const x=tx-c.width/2,y=ty-c.height/2,k=snap?1:.09;if(Math.abs(x-this.cx)<1&&Math.abs(y-this.cy)<1&&!snap&&!(this.shake>0))return;this.cx=snap?x:this.cx+(x-this.cx)*k;this.cy=snap?y:this.cy+(y-this.cy)*k;const s=this.shake>0?(Math.random()-.5)*this.shake:0;c.setScroll(Math.round(this.cx+s),Math.round(this.cy+s*.7))}
  /* ---- pointing and clicking */
  under(p){const w=this.cameras.main.getWorldPoint(p.x,p.y),x=w.x,y=w.y;let hit=null,hd=-1;for(const k in this.actors){const a=this.actors[k];if(k==='dale'||!a.vis||a.mute)continue;const s=a.sp;if(x>=s.x-3&&x<=s.x+s.width+3&&y>=s.y-3&&y<=s.y+s.height+3){const D=s.depth-(k.startsWith('crowd')?100:0);if(!hit||D>hd){hit={who:k};hd=D}}}if(hit)return hit;
    const i=Math.floor(x),j=Math.floor(y),r=this.r;if(i>=0&&j>=0&&i<r.w&&j<r.h){for(const[a,b]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]]){const id=this.ids[(j+b)*r.w+i+a];if(id&&this.byId[id]&&spotDef(this.byId[id]))return{spot:this.byId[id]}}}return{x,y}}
  hover(p){this.byKeys=0;if(!this.r||UI.busy||S.fight||UI.open){this.tip(null);return}const h=this.under(p);this.tip(h.who?actorDef(h.who)&&h:h.spot?h:null,p)}
  tip(h,p){const t=$('#tip'),k=h?(h.who||h.spot):null;if(k!==this.hot){this.hot=k;if(this.hl){this.hl.destroy();this.hl=null}if(h&&h.spot)this.hl=this.glow(h.spot);if(this.hotA){this.hotA.sp.clearTint();this.hotA=null}if(h&&h.who){this.hotA=this.actors[h.who];this.hotA.sp.setTint(0xffe9b0)}}t.hidden=!h;$('#game').classList.toggle('hot',!!h);if(h){const d=h.who?actorDef(h.who):spotDef(h.spot);t.textContent=UI.held?`${ITEMS[UI.held]?'Use '+ITEMS[UI.held].name+' on':'Say it to'} ${d.label}`:d.label;t.style.left=p.x*G.z+'px';t.style.top=p.y*G.z+'px'}}
  /** A bright outline round one thing, made from the room's map of what is where */
  glow(spot){const key='hl-'+this.name+'-'+spot,r=this.r,id=r.spots[spot].id;if(!this.textures.exists(key)){let x0=1e9,y0=1e9,x1=-1,y1=-1;const I=this.ids;for(let i=0;i<I.length;i++)if(I[i]===id){const x=i%r.w,y=(i-x)/r.w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return null;const w=x1-x0+3,h=y1-y0+3,c=this.textures.createCanvas(key,w,h),q=c.getContext();q.fillStyle='#ffe08a';const at=(x,y)=>x>=0&&y>=0&&x<r.w&&y<r.h&&I[y*r.w+x]===id;for(let y=-1;y<h-1;y++)for(let x=-1;x<w-1;x++){const X=x0+x,Y=y0+y;if(!at(X,Y)&&(at(X+1,Y)||at(X-1,Y)||at(X,Y+1)||at(X,Y-1)))q.fillRect(x+1,y+1,1,1)}c.refresh();c.at=[x0-1,y0-1]}const c=this.textures.get(key);return this.add.image(c.at[0],c.at[1],key).setOrigin(0).setDepth(900)}
  showAll(){if(UI.busy||!this.r||S.fight)return;for(const k in this.r.spots)if(spotDef(k)){const g=this.glow(k);if(g)this.tweens.add({targets:g,alpha:0,duration:1500,onComplete:()=>g.destroy()})}for(const k in this.actors){const a=this.actors[k],d=k!=='dale'&&!k.startsWith('crowd')&&actorDef(k);if(d)UI.bark(a,d.label,1500)}}
  async click(p,at){SND.start();if(this.mode){this.mode.down&&this.mode.down(p);return}if(UI.open||!this.r)return;if(UI.busy){return}const d=this.actors.dale;if(!d||S.fight||d.air)return;const h=at||this.under(p),right=p.rightButtonDown&&p.rightButtonDown();
    if(h.who||h.spot){const def=h.who?actorDef(h.who):spotDef(h.spot);if(!def)return;const use=UI.held;this.want=h;let st;const dash=p.event&&p.event.detail>1;
      if(h.who){const a=this.actors[h.who];st=def.stand||this.beside(a,d)}else st=def.stand||this.r.spots[h.spot].stand;
      if(right&&def.look&&!use){d.stop();await act(()=>def.look());return}
      this.tip(null);const go=st?d.walk(st[0],st[1]):true;d.dash=dash;const ok=await go;if(!ok&&this.want!==h)return;if(this.want!==h||UI.busy)return;this.want=null;
      if(h.who){const a=this.actors[h.who];if(!a)return;d.look(a);if(!a.sit&&!a.fixed)a.look(d)}else if(this.r.spots[h.spot].face!=null)d.dir=[1,6,4,1,4][this.r.spots[h.spot].face]??d.dir;
      if(bringsHome(h,use)){UI.hold(null);await act(badgerHome)}
      else if(use){UI.hold(null);if(BRAGS[use])await act(()=>sayBrag(use,h.who));else await act(async()=>{const n=UI.said,rm=S.room,bag=S.inv.length;await(use==='beer'?beerWith(h.who):def.give&&def.give(use));if(UI.said===n&&S.room===rm&&S.inv.length===bag&&S.step!=='temple')await cant(use)})}else await act(async()=>{if(h.who)await noticed(h.who);return def.use()})}
    else{this.want=null;const[gx,gy]=this.grid(h.x,h.y);if(gx<-1||gy<-1||gx>this.r.size[0]+1||gy>this.r.size[1]+1)return;this.ping(h.x,h.y);const go=d.walk(gx,gy);d.dash=p.event&&p.event.detail>1;await go}}
  beside(a,d){let b=null,bd=1e9;for(let k=0;k<16;k++)for(const R of[.75,1.0,1.4,1.9]){const t=k*Math.PI/8,x=a.gx+Math.cos(t)*R,y=a.gy+Math.sin(t)*R;if(!this.isFree(x,y))continue;const q=Math.hypot(x-d.gx,y-d.gy)*.5+R*2;if(q<bd){bd=q;b=[x,y]}}return b||[a.gx,a.gy]}
  ping(x,y){const e=this.add.ellipse(x,y,10,5).setStrokeStyle(1,0xffe08a).setDepth(.05);this.tweens.add({targets:e,scaleX:1.8,scaleY:1.8,alpha:0,duration:320,onComplete:()=>e.destroy()})}
  /* ---- weather and light */
  flakes(n,k){this.wind=k;for(let i=0;i<n;i++){const s=this.keep(this.add.image(0,0,'dot').setDepth(800).setScale(i%5?.5:1).setAlpha(.35+.5*Math.random()));Object.assign(s,{ax:Math.random()*900,ay:Math.random()*560,v:(26+Math.random()*44)*k,w:Math.random()*6})}this.snow=this.bits.filter(b=>b.v)}
  ambient(n){
    this.snow=null;if(n==='street'&&!(S&&S.f.dawn))this.flakes(170,1);if(n==='flats')this.flakes(130,1);
    this.glows=[];const g=(gx,gy,z,c,s,a,f=0)=>{const p=this.px(gx,gy,z),o=this.keep(this.add.image(p.x,p.y,'glow').setTint(c).setBlendMode('ADD').setScale(s).setAlpha(a).setDepth(700));o.a=a;o.f=f;this.glows.push(o)};
    if(n==='temple'){for(const[x,y,z]of[[1.7,.3,1.95],[13.4,.3,1.95],[.3,2,1.95],[.3,11.2,1.95],[4.3,4.3,1.45],[10.7,4.3,1.45],[4.3,10.6,1.45],[10.7,10.6,1.45]])g(x,y,z,0xff8a30,.62,.34,1);g(7.23,.7,3.2,0xff4020,.22,.5,.4);g(7.77,.7,3.2,0xff4020,.22,.5,.4)}
    if(n==='street'&&!(S&&S.f.dawn)){for(const[x,y]of[[3.2,2.8],[11,2.8],[22.6,2.8],[29.8,2.9],[5.6,12.6],[24,12.4]])g(x,y,3.4,0xffc060,.75,.30);if(!(S&&S.act>3))g(26.2,.1,3.95,0xff4a90,1.5,.20,.5);if(!(S&&S.act>3))g(9,.1,3.35,0x50c8ff,.8,.26,.6),g(18.6,14.6,1.2,0xfff0c0,.7,.25)}
    if(n==='flats'){for(const[x,y]of[[7.2,3.5],[14.9,3.5],[.8,7.4],[18,11]])g(x,y,3.2,0xffc060,.7,.28);g(11.2,.1,4,0xff4a90,1.4,.2,.4);g(11.2,1,1.4,0xfff0c0,1.6,.2);g(16.4,.1,3.4,0xffd060,.4,.2);g(16,9.9,1,0xfff0c0,.7,.3)}
    if(n==='laundry'){this.dust('bubble');g(5.6,.3,2.3,0xff7ab0,.9,.2,.3)}if(n==='pump'){g(1.4,.4,2.1,0xffb050,.6,.3,1);g(12.6,.4,2.1,0xffb050,.6,.3,1);g(8.9,.5,3.3,0x60ffd0,.8,.18,.4)}
    if(n==='grave'||n==='ice'||n==='golf')this.flakes(n==='golf'?110:80,1);if(n==='grave'){g(14.6,5.8,1.3,0xff8a30,.8,.35,1);g(10.4,1.7,2.4,0xffc870,1.1,.22);g(8.9,12,3.4,0xffc060,.7,.3);g(12.4,5.2,3.4,0xffc060,.7,.3)}
    if(n==='club'){g(8.4,.7,.9,0xff8a30,1.1,.34,1);g(5.6,4.6,2.1,0xffe0a0,1,.2);g(9.8,7.4,2.1,0xffe0a0,1,.2)}
    if(n==='ice'){g(8,12.7,.7,0xff8a30,1.1,.4,1);g(16.6,7.2,1.3,0xffb860,.7,.25);g(10.6,9.2,.1,0x60c0ff,.8,.22,.6)}if(n==='golf')for(const x of[3,13.2,22,32])g(x,11,3.4,0xffc060,.7,.28);
    if(n==='hall'){g(.1,5,2.1,0xffb030,.9,.20,.3);g(5,.3,1.6,0xffe8b0,1,.16)}if(n==='diner')g(.1,4,2.15,0xff5090,.9,.24,.4);if(n==='freezer')g(5.4,.3,1.6,0xffe0a0,.5,.3)}
  /** Small things that drift upward: soap bubbles, embers */
  dust(k){const c={bubble:[0xc8f0ff,.5],ember:[0xff9a40,.8],motes:[0xffe8b0,.35]}[k];for(let i=0;i<26;i++){const p=this.px(1+Math.random()*(this.r.size[0]-2),1+Math.random()*(this.r.size[1]-2)),s=this.keep(this.add.image(p.x,p.y,'dot').setDepth(790).setTint(c[0]).setAlpha(0));this.tweens.add({targets:s,y:p.y-70-Math.random()*60,x:p.x+(Math.random()-.5)*40,alpha:{from:c[1],to:0},duration:3500+Math.random()*4000,delay:Math.random()*5000,repeat:-1})}}
  update(time,ms){const dt=Math.min(.05,ms/1000);if(!this.r||UI.paused())return;if(this.mode)this.mode.update(dt);else this.roam(dt);for(const k in this.actors)this.actors[k].update(dt);if(this.tick)this.tick(dt);if(this.follow)this.follow(dt);if(this.shake>0)this.shake=Math.max(0,this.shake-dt*14);if(!this.camLock)this.frameCam(window.FAST);
    const c=this.cameras.main;if(this.snow)for(const s of this.snow){s.ay+=s.v*dt;s.ax-=(14+10*Math.sin(time/900+s.w))*dt*this.wind*this.wind;const W=c.width+40,H=c.height+40;s.setPosition(Math.round(c.scrollX-20+(((s.ax-c.scrollX*.0)%W)+W)%W),Math.round(c.scrollY-20+((s.ay%H)+H)%H))}
    if(this.glows)for(const g of this.glows)if(g.f)g.setAlpha(g.a*(1-.35*g.f*Math.abs(Math.sin(time/130+g.x)*Math.sin(time/71+g.y))));if(this.hl)this.hl.setAlpha(.65+.35*Math.sin(time/160));
    for(const k in this.actors){const a=this.actors[k];if(a.barkEl){[a.barkEl.style.left,a.barkEl.style.top]=this.onScreen(a.sx,a.sy-64-a.z*29.4)}}}
}
/** Run a scene that takes control away from the player until it ends */
async function act(f){UI.busy++;UI.hold(null);$('#hud').classList.add('dim');G.world&&G.world.tip(null);try{return await f()}catch(e){console.error(e)}finally{UI.busy--;if(S&&S.act===3&&F('dishes')&&!F('peace'))goal3();if(!UI.busy)$('#hud').classList.remove('dim');UI.inv();save()}}
const A=n=>G.world.actors[n],say=(...a)=>UI.say(...a),choose=(...a)=>UI.choose(...a);
const has=k=>S.inv.includes(k)||S.brags.includes(k),give=(k,quiet)=>{if(!has(k)){(BRAGS[k]?S.brags:S.inv).push(k);if(!quiet){SND.get_();UI.toast(BRAGS[k]?'Big Talk learned: “'+BRAGS[k].line+'”':'You have: '+ITEMS[k].name)}UI.inv()}},lose=k=>{S.inv=S.inv.filter(x=>x!==k);S.brags=S.brags.filter(x=>x!==k);UI.inv()};
const save=()=>{if(!S||!S.room||S.fight||window.FAST&&!window.SAVETEST)return;const d=A('dale');if(d){S.x=d.gx;S.y=d.gy;S.dir=d.dir}try{localStorage.setItem('lodgewar.save',JSON.stringify(S))}catch(e){}};
const loadSave=()=>{try{const s=JSON.parse(localStorage.getItem('lodgewar.save'));return s&&s.v===1?s:null}catch(e){return null}};
