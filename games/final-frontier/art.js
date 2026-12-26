// What the main viewer shows. Ships, rooms and people are pictures made in Blender (see ../models); this file puts them together and moves them.
// ART.scene(name,box,state) fills the viewer. ART.face(who) is a small portrait, ART.person(who) a standing one that speaks and blinks.
window.ART=(()=>{const A={},pix=k=>PIX[k]||'';
 A.rank={};const who=w=>w==='PELL'&&A.rank.PELL?'PELL2':w==='RUTH'&&A.rank.RUTH?'RUTH5':w==='QUILL'&&A.rank.QUILL?'QUILL2':w;
 A.face=w=>`<img class="pf" alt="" src="${pix('p_'+who(w)+'_a')}">`;
 // Faces: a and b are the resting face with the mouth shut and open, d and e the same with a smile, f and g worried
 const FACE=['ab','de','fg'],face2=(w,m)=>{const f=pix('p_'+who(w)+'_'+FACE[m||0][0])?FACE[m||0]:'ab';return[...f].map(k=>pix('p_'+who(w)+'_'+k))};
 // Where the eyes end, in percent from the top, so that a blink moves only the eyes
 const EYES={DUNN:33,JOSIE:33,PELL:34,WREN:35,HASK:40,MIRI:40,SOOL:42,QUILL:43,TALLOW:43,OLLO:44,SARN:40,CRAKE:42,OMM:42,OSH:46,PORT:100,GLASS:100,KEEPER:100,SISTER:100,WICK:100};
 A.mood=(e,m)=>{const[a,b]=face2(e.dataset.w,m),i=e.querySelectorAll('img');if(i[0].getAttribute('src')!==a){i[0].src=a;i[1].src=b}};
 A.person=(w,c='',m=0)=>`<div class="man ${c}" data-w="${w}" style="--eye:${100-(EYES[w]||36)}%"><img alt="" src="${face2(w,m)[0]}"><img alt="" class="b" src="${face2(w,m)[1]}">${pix('p_'+who(w)+'_c')?`<img alt="" class="c" src="${pix('p_'+who(w)+'_c')}">`:''}</div>`;
 A.item=k=>`<img class="it" alt="" src="${pix('i_'+k)}">`;
 // Rooms you can stand in, and what they are called
 const ROOMS=A.ROOMS={bridge:'Bridge',garden:'Engineering',galley:'Galley',starlab:'Star lab',bay:'Shuttle bay',cabin:'Captain’s cabin',lookout:'Lookout deck',beam:'Transporter room',cockpit:'Shuttlecraft Nansen',inside:'Inside the Keeper',market:'Candlewick market',hall:'The auction hall',dock:'Candlewick harbor',hasker:'The Ninth Winter',quillroom:'The Magpie',erebusroom:'The Erebus',choirhall:'The choir ship',tamsin:'Tamsin',thaw:'Tamsin',space:'Outside',forest:'The glass forest',court:'The court of Ommerin',harbor:'The harbor office',oruroom:'The Third Try',crakeroom:'The Second Helping'};
 A.room=n=>({nansen:'cockpit',erebus:'erebusroom'})[n]||(ROOMS[n]?n:null);
 // Glows laid over a room: x and y in percent, size in percent of the width, color, seconds
 const GLOW={bridge:[[50,47,46,'#7fe8d0',7],[18,62,16,'#ffb45a',3.1],[82,62,16,'#ffb45a',3.9]],garden:[[50,50,30,'#ffb050',2.2],[12,50,20,'#ffe0b0',6],[88,50,20,'#ffe0b0',7]],galley:[[37,38,18,'#ffd9a0',5],[63,38,18,'#ffd9a0',6]],starlab:[[50,56,20,'#ffb060',4],[78,66,12,'#7fe8d0',2.6]],bay:[[50,70,40,'#ffcf8a',5]],cabin:[[41,42,18,'#ffd090',5]],beam:[[50,62,40,'#ffe6a0',2.4]],cockpit:[[50,20,16,'#ffc060',3],[50,68,30,'#7fe8d0',4]],inside:[[50,46,34,'#9fffe4',2.6],[50,85,40,'#7fffdc',2.6]],market:[[25,40,30,'#ffb060',4],[75,42,30,'#ff9a90',5],[50,30,30,'#ffe0a0',6]],hall:[[50,58,22,'#9fffe0',3],[20,30,24,'#ffb0a0',5],[80,30,24,'#ffd9a0',6]],dock:[[30,16,40,'#ffd090',6]],hasker:[[27,58,18,'#ff8a40',1.9],[73,58,18,'#ff8a40',2.3],[50,30,50,'#ff3a22',5]],quillroom:[[68,56,16,'#ffd070',4]],erebusroom:[[20,12,24,'#ff8a50',.9],[80,55,20,'#ffd9a0',4]],choirhall:[[50,30,60,'#ffe6b0',5]],tamsin:[[50,72,50,'#ffb060',5]],thaw:[[50,20,60,'#ffe9a0',6]],lookout:[],forest:[[42,72,10,'#d8fff4',3],[60,86,12,'#d8fff4',3.7],[50,40,60,'#9fb0ff',7]],court:[[50,34,34,'#e8f0a0',6]],harbor:[[29,20,20,'#ffd9a0',5],[70,20,20,'#ffd9a0',6]],oruroom:[[22,68,18,'#7fe8ff',2.6],[73,68,18,'#ffb0d0',3.1],[50,46,40,'#ffcf90',5]],crakeroom:[[50,34,20,'#ffd090',5],[20,32,18,'#ffd090',6],[83,32,18,'#ffd090',4]]};
 const glows=n=>(GLOW[n]||[]).map(g=>`<i class="gl" style="left:${g[0]}%;top:${g[1]}%;width:${g[2]}%;--c:${g[3]};animation-duration:${g[4]}s"></i>`).join('');
 // Small drifting lights: snow on Tamsin, sparks of light inside the Keeper, warm dust in the garden
 const MOTE={inside:'#c8fff0',garden:'#ffe0a0',market:'#ffd090',choirhall:'#fff0c8',tamsin:'#ffffff',lookout:'#dff6ff',quillroom:'#ffd080',forest:'#d8f0ff',court:'#e8f0a0',oruroom:'#ffd0a0'};
 const motes=n=>MOTE[n]?Array.from({length:18},(_,i)=>`<i class="mote${n==='tamsin'?' snow':''}" style="left:${(i*37.7+9)%100}%;top:${(i*23.3+12)%84}%;--c:${MOTE[n]};--s:${3+i%4*1.6}px;animation-duration:${7+i%5*2.3}s;animation-delay:-${i*1.9}s"></i>`).join(''):'';
 A.place=n=>`<div class="rm"><img alt="" src="${pix('r_'+n)}">${glows(n)}${motes(n)}${n==='beam'?'<i class="shim"></i><i class="shim b"></i><i class="shim c"></i>':''}</div>`;
 // A thing in space. x, y: middle, in a frame 1600 by 900. w: width. o: turn, flip, motion class, filter
 const sp=(k,x,y,w,o={})=>`<div class="sp ${o.c||''}" ${o.id?`id="${o.id}"`:''} style="left:${x/16}%;top:${y/9}%;width:${w/16}%;${o.z?'z-index:'+o.z+';':''}${o.d?`animation-delay:-${o.d}s;`:''}"><div style="transform:rotate(${o.r||0}deg) scaleX(${o.f?-1:1});${o.fl?'filter:'+o.fl:''}"><img alt="" src="${pix(k)}">${o.x||''}</div></div>`;
 const eng=(x,y,w,c='#ffc860')=>`<i class="eng" style="left:${x}%;top:${y}%;width:${w}%;--c:${c}"></i>`;
 const lark=(x,y,w,o={})=>sp(o.away?'lark_away':'lark',x,y,w,{c:'bob us',x:o.away?eng(41,46,24):eng(34,50,18),...o});
 const ninth=(x,y,w,o={})=>sp('ninth',x,y,w,{c:'bob slow them',f:1,x:eng(12,64,16,'#ff6a3a'),...o}),mag=(x,y,w,o={})=>sp('magpie',x,y,w,{c:'bob them',f:0,x:eng(28,48,14,'#ff9a50'),...o});
 const keeper=(x,y,w,k='keeper',o={})=>sp(k,x,y,w,{c:'float',x:'<i class="heart"></i>',...o});
 const rays=(x,y,c)=>`<div class="rays" style="left:${x/16}%;top:${y/9}%;--c:${c}"></div>`;
 // Things going around a ring. They are moved by the frame loop below.
 let orb=[];const ring=(list,x,y,rx,ry,sp_=.03)=>list.map((q,i)=>{orb.push([i/list.length*6.283,x,y,rx,ry,sp_,q[1]]);return `<div class="sp orb" style="width:${q[1]/16}%"><img alt="" src="${pix(q[0])}" style="transform:scaleX(${q[2]?-1:1})"></div>`}).join('');
 const S={ // name: [sky, things]. The sky's star is [x,y,size,kind] with kind 1 red, 2 gold, 3 fallen in
  title:()=>[{p:'blue',n:[-.62,-.66,.72,2],s:[.95,.44,.05,2],f:.8},lark(960,265,600,{r:-6})],
  star:q=>[{p:'teal',n:[-.86,.3,.13,4],s:q.ch>16?[.42,.02,.13,3]:q.ch>10?[0,0,0,0]:[.38,.02,.17,1]},q.ch<2?'<i class="sig" style="left:73%;top:42%"></i>':''+lark(470,470,430)],
  shuttle:()=>[{p:'teal',n:[-.9,.32,.12,4]},keeper(1060,440,400)+sp('nansen',500,520,330,{c:'bob fly',x:eng(4,50,18)})],
  spar:()=>[{p:'blue',n:[.0,-.52,.42,1]},lark(400,450,430)+ninth(1190,440,430)],
  goose:()=>[{p:'blue',n:[.0,-.52,.42,1]},lark(400,450,430)+sp('goose',1210,450,330,{c:'bob them',f:1})],
  geese:()=>[{p:'blue'},lark(400,450,430)+sp('goose',1290,520,290,{c:'bob them',f:1})+sp('goose',1040,370,210,{c:'bob slow',f:1,d:2})],
  keeper:()=>[{p:'teal'},keeper(860,440,360)+lark(420,520,230)],
  keeper_free:q=>[{p:'teal'},keeper(870,440,400,'keeper_free')+lark(400,540,240)+sp('barge1',1290,300,90,{c:'bob'})+sp('barge2',1390,420,110,{c:'bob slow'})+ninth(1250,600,220)],
  flare:()=>[{p:'gold',s:[0,-.0,.2,1],f:3.2},rays(800,480,'#ff6a3a')+keeper(800,440,360)+lark(360,560,230)],
  gold:q=>[{p:'gold',s:q.ch>16?[0,0,.1,2]:[0,0,0,0],f:2},rays(800,480,'#ffd070')+(q.ch>16?keeper(610,450,240,'keeper_free')+keeper(990,460,230,'keeper_free',{d:3}):keeper(800,440,360,'keeper_gold'))+lark(1220,540,260,{f:1})],
  burst:()=>[{p:'gold',s:[0,.02,.14,2],f:4},rays(800,440,'#ffe08a')+keeper(1110,335,500,'keeper_open')+lark(400,590,240)],
  ring:q=>[{p:'gold',s:[0,.0,.15,q.gold?2:1],f:2},ring(Array.from({length:14},(_,i)=>[i%2?'sail1':'sail2',120]),800,450,470,150)+keeper(1330,420,190,'keeper_free')+lark(300,580,250)],
  standoff:()=>[{p:'teal'},keeper(800,400,190)+lark(430,490,360)+ninth(1190,470,440)],
  candlewick:()=>[{p:'rose',n:[-.5,.12,.3,3]},sp('candlewick',860,440,400,{c:'float'})+lark(380,540,300)+sp('barge1',1190,330,120,{c:'bob'})+sp('barge2',1320,560,170,{c:'bob slow'})+sp('barge3',620,300,100,{c:'bob',d:2})],
  quillfight:()=>[{p:'rose',n:[.0,-.1,.34,3]},sp('candlewick',820,300,130)+lark(400,490,420)+mag(1190,460,430,{f:1})],
  hesper:()=>[{p:'dark',s:[.2,.0,.16,3]},lark(420,520,330)],
  choir:()=>[{p:'dark',s:[-.62,.2,.05,3]},sp('choir',950,450,440,{c:'float',x:'<i class="heart w"></i>'})+lark(430,540,280)],
  sister:()=>[{p:'dark',s:[0,0,0,0]},keeper(760,440,430,'sister')+sp('erebus',1130,560,190,{c:'bob slow',r:14})],
  two:()=>[{p:'teal',s:[-.62,.2,.04,3]},keeper(640,440,320,'keeper_free')+keeper(980,450,300,'keeper_free',{d:3,fl:'hue-rotate(-28deg) brightness(1.05)'})+'<i class="spark"></i>'],
  fleet:()=>[{p:'dark',s:[.7,.24,.05,3]},ninth(1230,400,300)+ninth(1400,530,190)+ninth(1060,320,150)+sp('choir',330,400,210,{c:'float'})+sp('erebus',620,330,190,{c:'bob slow'})+Array.from({length:7},(_,i)=>sp('barge'+(1+i%3),690+i*78,590+Math.sin(i*1.7)*34,92,{c:'bob',d:i})).join('')+mag(520,600,170,{f:1})+lark(850,460,290)],
  stand:q=>[{p:'dark',s:[0,0,.12,3]},ring(['ninth','barge1','choir','ninth','barge2','sail1','erebus','ninth','barge3','sail2','magpie','ninth','barge1','sail1'].map((k,i)=>[k,{ninth:200,choir:150,erebus:160,magpie:170}[k]||104,i%2]),800,440,500,165,.022)+lark(800,610,220,{z:9})+keeper(1290,340,150,'keeper_free')],
  relight:()=>[{p:'gold',s:[0,.01,.21,2],f:3},rays(800,440,'#ffe08a')+ring(['ninth','barge1','choir','barge2','sail1','erebus','ninth','barge3','sail2','magpie'].map((k,i)=>[k,{ninth:180,choir:140,erebus:150,magpie:160}[k]||98,i%2]),800,450,530,170,.022)+lark(420,600,220)],
  lamps:()=>[{p:'dark',s:[0,0,.07,3]},ring(Array.from({length:12},(_,i)=>['barge'+(1+i%3),110,i%2]),800,450,560,180,.02)+ring(Array.from({length:8},(_,i)=>[i%2?'choir':'ninth',140]),800,450,330,100,-.026)+keeper(1330,380,150,'keeper_free')+keeper(270,390,150,'keeper_free')],
  voyage:()=>[{p:'blue',n:[.62,-.12,.36,2],s:[-.8,.36,.05,2]},lark(800,470,430,{away:1,c:'bob away'})+'<i class="sig" style="left:64%;top:36%"></i>'],
  map:()=>[{p:'teal'},lark(800,450,760)],
  // Season two
  farlight:()=>[{p:'blue',n:[.5,-.2,.3,2],s:[-.7,.3,.04,2]},lark(560,500,420,{away:1,c:'bob away'})+'<i class="sig" style="left:68%;top:34%"></i>'],
  quayside:()=>[{p:'teal',n:[-.7,.2,.12,4]},sp('quay',850,420,560,{c:'float'})+sp('hauler1',300,250,230,{c:'bob slow'})+sp('hauler2',1370,240,210,{c:'bob slow',f:1,d:2})+sp('hauler2',1400,600,260,{c:'bob slow',f:1,d:4})+sp('sleeper',1180,690,250,{c:'bob',d:1})+lark(360,610,280)],
  glassworld:()=>[{p:'rose',s:[-.75,-.35,.07,2]},sp('w_glass',960,430,560,{c:'float'})+lark(400,560,280)],
  strait:()=>[{p:'dark',s:[-.14,-.3,.04,2],f:1.4},sp('rock1',180,250,560,{c:'bob slow'})+sp('rock2',1420,240,540,{c:'bob slow',d:3})+sp('rock2',160,760,520,{c:'bob slow',d:5,f:1})+sp('rock1',1450,740,560,{c:'bob slow',d:2,f:1})+sp('helping',960,400,330,{c:'bob'})+lark(560,560,250)],
  houndfight:()=>[{p:'dark',f:1.4},sp('rock1',120,180,460,{c:'bob slow'})+sp('rock2',1500,760,480,{c:'bob slow',d:3})+lark(390,490,400)+sp('hound',1220,480,360,{c:'bob them',f:1})+sp('hound',1010,270,190,{c:'bob slow',f:1,d:2})+sp('hound',1390,250,170,{c:'bob slow',f:1,d:4})],
  dorrworld:()=>[{p:'teal',s:[.7,-.35,.06,2]},sp('w_dorr',930,440,600,{c:'float'})+lark(380,560,270)],
  storm:()=>[{p:'gold',s:[0,0,0,0],f:1.6},sp('w_storm',980,430,780,{c:'float'})+sp('erebus',830,520,150,{c:'bob',r:12})+lark(360,420,270)],
  shoal:()=>[{p:'rose',f:1.7},sp('rock2',220,680,260,{c:'bob slow'})+sp('rock1',1430,230,220,{c:'bob slow',d:2})+sp('third',1080,410,270,{c:'bob'})+lark(500,510,340)],
  together:()=>[{p:'blue',n:[.0,-.3,.36,2],s:[-.72,.3,.05,2]},lark(610,480,430)+sp('third',1060,430,260,{c:'bob',d:2})]};
 // What can be seen through the windows of a room, by chapter
 const OUT=(n,q)=>{const c=q.ch,F={forest:[{p:'rose',s:[-.3,.3,.05,2],f:1.6},''],court:[{p:'teal',s:[.0,.1,.07,2]},''],harbor:[{p:'teal'},sp('hauler1',700,330,190,{c:'bob slow'})+sp('hauler2',960,300,150,{c:'bob slow',f:1,d:3})],oruroom:[{p:'blue',n:[.4,.2,.2,2]},lark(800,400,250)],crakeroom:[{p:'dark'},sp('rock1',620,350,300)+sp('rock2',1020,330,300)]};if(F[n])return F[n];if(n==='erebusroom'&&c>20)return[{p:'gold',f:2},''];if(n==='cockpit')return[{p:'dark',s:[0,.06,.09,3],w:.5},''];if(n==='erebusroom')return[{p:'dark'},keeper(800,380,430,'sister')];if(n==='hasker')return[{p:'teal'},''];if(n==='quillroom')return[{p:'rose'},''];
  if(n==='tamsin')return[{p:'ice',s:[.3,.2,.06,1]},''];if(n==='thaw')return[{p:'gold',s:[.3,.2,.1,2],f:2},''];if(n==='inside')return[{p:'teal'},''];
  if(n==='market'||n==='hall'||n==='dock')return[{p:'rose',n:[.28,.2,.16,3]},''];
  if(c===1)return[{p:'teal'},''];if(c<6)return[{p:'teal'},keeper(800,350,q.ch===2||n!=='bridge'?170:200,q.gold?'keeper_gold':'keeper')];if(c===7||c===10&&n==='bridge')return[{p:'rose'},sp('candlewick',800,360,190,{c:'float'})];
  if(c<12)return[{p:'blue',n:[.0,.02,.13,1]},''];if(c<20)return[{p:'dark',s:[.0,.13,.07,3]},''];if(c>20)return[c===33||c===34?{p:'rose',f:1.4}:{p:'blue',n:[.16,.06,.1,2]},''];return[{p:q.morn?'gold':'blue',s:q.morn?[0,.13,.08,2]:[0,0,0,0]},'']};
 A.scene=(n,box,q={})=>{orb=[];const r=A.room(n),z=r?OUT(r,q):S[n](q);box.className=r?'in':'out';box.innerHTML=`${n==='burst'?'<canvas class="nova"></canvas>':''}<div class="stage">${z[1]}</div>${r?A.place(r):''}${n==='burst'?'<i class="wash"></i>':''}`;if(n==='burst'){box.classList.add('nv');NOVA.make()}A.fit(1);SKY.set(z[0]);spin(performance.now())};
 // Merrow explodes. A.blast(i) is called with the number of the line on screen: 0 starts the explosion, 1 sends the shock wave past the ships.
 // Later lines, or a return to a saved place, show what is left. With "Moving pictures" off it draws one still picture of the explosion.
 const NOVA=(()=>{const T0=1.5,N=384;let tex=null;
  const HT=new Float32Array(65536);{let r=9;for(let i=0;i<65536;i++)HT[i]=(r=r*16807%2147483647)/2147483647}const h=(x,y)=>HT[(x&255)+(y&255)*256],n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const a=h(i,j),b=h(i+1,j),c=h(i,j+1),d=h(i+1,j+1);return a+(b-a)*f+(c-a)*g+(a-b-c+d)*f*g},
   fb=(x,y,o)=>{let v=0,a=.5;while(o--){v+=a*n2(x,y);const t=1.6*x+1.2*y+3.1;y=-1.2*x+1.6*y+3.1;x=t;a*=.5}return v},ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
  // Two clouds: 0 the torn shell of gas, 1 the white-hot fire inside it. Made a few rows at a time, so that nothing stutters.
  const make=()=>{if(tex)return;tex=[0,1].map(k=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');return{c,x,k,y:0,d:x.createImageData(N,N)}});const step=()=>{if(rows(16))setTimeout(step,0)};step()};
  const rows=m=>{const q=tex.find(q=>q.y<N);if(!q)return false;for(;m--&&q.y<N;q.y++)for(let i=0;i<N;i++){const X=i/N*2-1,Y=q.y/N*2-1,r=Math.hypot(X,Y)||1e-6,o=(q.y*N+i)*4;if(r>1){continue}
     const a=X/r,b=Y/r,z=q.k*17,st=fb(a*3.1+r*.9+z,b*3.1-r*.7+z,4),w=fb(X*2.6+z,Y*2.6-z,3),f=fb(X*4.2+w*2.4+z,Y*4.2-w*2+z,5),e=.5+.72*st;let c,v;
     if(q.k){v=ss(e*.95,.05,r)*(.45+1.1*f);c=mix([255,122,34],[255,246,214],ss(.25,.75,v))}
     else{const d=r/e,fil=1-Math.min(1,Math.abs(f-.47)*7);v=ss(1.1,.7,d)*ss(.12,.8,d)*(.22+.95*Math.pow(fil,1.6)+.5*ss(.45,.7,st));c=mix(mix([255,206,120],[238,84,34],ss(.3,.75,d)),[150,42,92],ss(.72,.95,d));c=mix(c,[96,150,226],ss(.88,1.04,d)*.7)}
     v=Math.max(0,Math.min(1,v))*ss(1,.9,r);q.d.data[o]=c[0];q.d.data[o+1]=c[1];q.d.data[o+2]=c[2];q.d.data[o+3]=v*255}
   if(q.y>=N)q.x.putImageData(q.d,0,0);return true};
  const SP=Array.from({length:120},(_,i)=>[h(i,1)*6.283,.25+h(i,2)*.95,.6+h(i,3)*1.6,h(i,4)]);
  // One picture of it, t seconds after the start. cx, cy, H: where the star is and how tall the scene is.
  const paint=(x,W,Ht,cx,cy,H,t)=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,Ht);x.globalCompositeOperation='lighter';
   const glow=(r,c,a)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r*H);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.35,`rgba(${c},${a*.38})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,0,W,Ht)},u=t-T0;
   if(u<0){glow(.3+.35*t/T0,'255,214,140',.15+.5*Math.pow(t/T0,2));return}
   const ex=1-Math.exp(-u/2.3),R=.16+.78*ex,img=(q,r,a,rot)=>{if(a<=.01)return;x.save();x.globalAlpha=Math.min(1,a);x.translate(cx,cy);x.rotate(rot);x.drawImage(q.c,-r*H,-r*H,2*r*H,2*r*H);x.restore()};
   while(rows(N));
   glow(R*1.5,'255,120,50',.4*Math.exp(-u/5)+.1);glow(R*1.1,'255,240,205',.95*Math.exp(-u/1.1));
   img(tex[0],R,.95*ss(.1,1.6,u),.3*ex);img(tex[0],R*.68,.6*ss(.3,2.4,u),2.1-.5*ex);img(tex[1],R*.86,1.1*Math.exp(-u/3.2)+.12,-.4*ex);img(tex[1],R*.6,1.1*Math.exp(-u/1.4),.9);
   // Two rings: the round shock wave, and a flat one seen at a slant
   const ring=(rx,ry,rot,a,w,c)=>{if(a<=0||rx<=0)return;for(const[k,b]of[[5,.13],[2.2,.3],[.7,.9]]){x.beginPath();x.ellipse(cx,cy,rx*H,ry*H,rot,0,6.2832);x.lineWidth=w*k*H;x.strokeStyle=`rgba(${c},${a*b})`;x.stroke()}};
   ring(.16+.5*u,.16+.5*u,0,.8*ss(3.4,.1,u),.012,'255,226,170');ring(.2+.74*u,.05+.17*u,-.17,ss(3.8,.3,u),.01,'190,240,255');
   x.lineCap='round';for(const[a,v,w,k]of SP){const p=1-Math.exp(-u/2.6),d=.12+v*p*1.15,l=.16*v*Math.exp(-u/1.5)+.006,al=ss(9,2,u)*(.5+.5*k)*ss(0,.12,u);if(al<=.01)continue;const c=Math.cos(a),s=Math.sin(a);x.strokeStyle=k>.75?`rgba(170,240,255,${al})`:`rgba(255,${200+k*50|0},${120+k*90|0},${al})`;x.lineWidth=w*H*.0026;x.beginPath();x.moveTo(cx+c*(d-l)*H,cy+s*(d-l)*H);x.lineTo(cx+c*d*H,cy+s*d*H);x.stroke()}
   {const a=ss(1.5,5,u);if(a>0){glow(.1,'214,240,255',.95*a);for(const[dx,dy]of[[1,0],[0,1]]){const g=x.createLinearGradient(cx-dx*.13*H,cy-dy*.13*H,cx+dx*.13*H,cy+dy*.13*H);g.addColorStop(0,'rgba(220,245,255,0)');g.addColorStop(.5,`rgba(240,250,255,${a})`);g.addColorStop(1,'rgba(220,245,255,0)');x.fillStyle=g;x.fillRect(cx-(dx?.13:.0022)*H,cy-(dy?.13:.0022)*H,(dx?.26:.0044)*H,(dy?.26:.0044)*H)}}}
   // One soft flash, never more than one
   {const a=.84*(u<.22?u/.22:Math.exp(-(u-.22)/.7));if(a>.01){x.globalCompositeOperation='source-over';const g=x.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,Ht)*.75);g.addColorStop(0,`rgba(255,252,240,${Math.min(1,a*1.3)})`);g.addColorStop(.4,`rgba(255,240,206,${a})`);g.addColorStop(1,`rgba(255,206,130,${a*.7})`);x.fillStyle=g;x.fillRect(0,0,W,Ht)}}};
  // How big the star itself is, t seconds after the start
  const star=t=>t<T0+.2?[0,.02,.14+.07*Math.pow(Math.min(1,t/T0),2)+Math.sin(t*31)*.0022*Math.min(1,t),2]:[0,0,0,0];
  return{T0,make,paint,star}})();
 A.nova=NOVA;
 A.blast=i=>{const b=document.getElementById('scene'),c=b.querySelector('.nova');if(!c)return;const calm='still'in document.documentElement.dataset||matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(i===1)c.wave=1;
  if(c.t0!=null)return;c.t0=performance.now()-(i?11000:0);let last=-99;if(i||calm)b.classList.add('blown');
  const tick=now=>{if(!c.isConnected)return;const off='still'in document.documentElement.dataset||matchMedia('(prefers-reduced-motion:reduce)').matches,t=off?NOVA.T0+(i?9.5:2.4):(now-c.t0)/1000;
   if(document.hidden||now-last<(off?400:t>25?200:'lite'in document.documentElement.dataset?80:32))return requestAnimationFrame(tick);last=now;if(t>NOVA.T0)b.classList.add('blown');if(c.wave&&t>NOVA.T0+1.6)b.classList.add('ride');
   const W=b.clientWidth,H=b.clientHeight,k=Math.min(1,1000/Math.max(W,1)),w=Math.max(2,W*k|0),h=Math.max(2,H*k|0),[x,y,z]=SKY.at();if(c.width!==w||c.height!==h){c.width=w;c.height=h}
   SKY.star(NOVA.star(t));NOVA.paint(c.getContext('2d'),w,h,x*k,(y-.02*z)*k,z*k,t);requestAnimationFrame(tick)};tick(performance.now())};
 // The picture fills the whole screen. The gap is the part that the words and the keys leave free: the action is centered there.
 A.fit=now=>{const v=document.getElementById('view'),g=document.getElementById('gap');if(!v||!g)return;const W=v.clientWidth,H=v.clientHeight,p=document.body.classList.contains('title')||document.body.classList.contains('film')?[0,H]:[g.offsetTop,Math.max(120,Math.min(g.offsetHeight,H-g.offsetTop))],[gt,gh]=p,set=(k,x)=>v.style.setProperty(k,x+'px');
  const k=Math.max(Math.min(W/1300,gh/440),Math.min(W/1000,gh/900)),rw=Math.max(W,H*16/9)*1.06,rh=rw*9/16,rt=Math.min(0,Math.max(H-rh,gt+gh/2-rh*.47)),room=document.getElementById('scene')?.className==='in',c=document.getElementById('call'),on=!room&&v.classList.contains('oncall')&&!c.hidden&&W>700,cx=on?Math.max(W*.26,c.offsetLeft*.5):W/2,z=on?.8:1;
  set('--gt',gt);set('--gh',gh);set('--sw',room?rw:1600*k*z);set('--sx',room?W/2:cx);set('--sy',room?rt+rh/2:gt+gh/2);set('--rw',rw);set('--ry',rt+rh/2);room?SKY.frame(W/2,rt+rh/2,rh,now===1):SKY.frame(cx,gt+gh/2,Math.min(gh,W*.62)*z,now===1)};
 const spin=t=>{const e=document.querySelectorAll('.orb');orb.forEach((o,i)=>{if(!e[i])return;const a=o[0]+t/1000*o[5],d=Math.sin(a),k=1+d*.28;e[i].style.left=(o[1]+Math.cos(a)*o[3])/16+'%';e[i].style.top=(o[2]+d*o[4])/9+'%';e[i].style.setProperty('--k',k);e[i].style.zIndex=d>0?5:1;e[i].style.filter=`brightness(${.75+d*.25})`})};
 let lt=0;const loop=t=>{requestAnimationFrame(loop);if(!orb.length||document.hidden||'still'in document.documentElement.dataset||t-lt<30)return;lt=t;spin(t)};
 A.mount=()=>{document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="hGold"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".95"/><stop offset=".45" stop-color="#ffb84a" stop-opacity=".4"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient> <radialGradient id="hMint"><stop offset="0" stop-color="#b9ffe6" stop-opacity=".9"/><stop offset="1" stop-color="#5fd9bd" stop-opacity="0"/></radialGradient></defs></svg>`);SKY.mount(document.getElementById('space'));{const o=new ResizeObserver(()=>A.fit(1));['view','gap'].forEach(i=>o.observe(document.getElementById(i)))}requestAnimationFrame(loop)};
 const clasp=(n,x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${[0,1,2,3,4].map(i=>`<ellipse transform="rotate(${i*72})" cy="-11" rx="6.5" ry="11" fill="${i<n?'#ffe08a':'#8f9bff'}" stroke="#1a2050" stroke-width="2"/>`).join('')}<circle r="5" fill="#ff8a5c"/></g>`;
 const lantern=k=>{const o={bright:1,flicker:.62,low:.22}[k];return `<svg viewBox="0 0 160 170" aria-hidden="true"><circle class="${k==='flicker'?'flick':'glow'}" cx="80" cy="92" r="78" fill="url(#hGold)" opacity="${o}"/><path d="M80 6V28" stroke="#e8c9a0" stroke-width="6"/><path d="M50 30H110L124 92L106 148H54L36 92Z" fill="#fff4d6" fill-opacity="${o*.35}" stroke="#e8c9a0" stroke-width="7" stroke-linejoin="round"/><path class="${k==='flicker'?'flick':''}" transform="translate(80 128) scale(${k==='low'?.42:k==='flicker'?.8:1.15})" d="M0 0C-26 -10 -24 -40 -4 -62C0 -44 24 -36 18 -12C15 -3 8 0 0 0Z" fill="${k==='low'?'#d9683a':'#ffd36a'}"/></svg>`};
 const gate=k=>{const st=p=>p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#eafff6"/>`).join('');return `<svg viewBox="0 0 140 110" aria-hidden="true"><rect width="140" height="110" rx="14" fill="#0b1f33"/>${({line:()=>st([10,30,50,70,90,110,130].map(x=>[x,55])),curve:()=>st([10,30,50,70,90,110,130].map((x,i)=>[x,88-Math.sin(i/6*3.14)*64])),swirl:()=>st([0,1,2,3,4,5,6,7].map(i=>[70+Math.cos(i*.95)*(8+i*6.4),55+Math.sin(i*.95)*(6+i*5.6)])),wide:()=>'<path d="M0 12L140 26V84L0 98" fill="#5a7fb8"/>',narrow:()=>'<path d="M0 44L140 50V60L0 66" fill="#5a7fb8"/>',pinch:()=>'<path d="M0 12Q80 40 140 52V58Q80 70 0 98" fill="#5a7fb8"/>',lamps3:()=>[35,70,105].map(x=>`<circle cx="${x}" cy="55" r="21" fill="url(#hMint)"/><circle cx="${x}" cy="55" r="9" fill="#c4ffec"/>`).join(''),lamps1:()=>'<circle cx="70" cy="55" r="21" fill="url(#hMint)"/><circle cx="70" cy="55" r="9" fill="#c4ffec"/>',lamps0:()=>'<circle cx="70" cy="55" r="34" fill="#02070d"/>'})[k]()}</svg>`};
 const shape=k=>`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="9" stroke-linejoin="round" stroke-linecap="round">${{a:'<circle cx="50" cy="50" r="36"/><path d="M50 14V86"/>',b:'<path d="M50 12L88 82H12Z"/><circle cx="50" cy="60" r="8" fill="currentColor"/>',c:'<path d="M16 16H84V84H16ZM16 50H84"/>'}[k]}</g></svg>`;
 A.clasp=clasp;A.shape=shape;A.lantern=lantern;A.gate=gate;
 A.NAMES={RUTH:['Commander Okafor','First officer'],DUNN:['Chief Dunn','Engineer'],OLLO:['Lieutenant Ollo','Science officer'],PELL:['Ensign Pell','Helm'],HASK:['Commander Hask','The Ninth Winter'],KEEPER:['The Keeper','The giant beside the star Merrow'],TALLOW:['Tallow','Auctioneer of Candlewick'],QUILL:['Vesper Quill','Collector'],JOSIE:['Josie Dunn','Mechanic, and the Chief’s daughter'],WICK:['Wick','A very young Keeper'],WREN:['Captain Wren','The Erebus'],SOOL:['Sool','The choir ship'],SISTER:['The Sister','The giant beside Hesper'],MIRI:['Miri','Hask’s niece'],SARN:['Ensign Sarn','Helm'],PORT:['The Harbormaster','In charge of Long Quay'],CRAKE:['Captain Crake','Pirate, of the Second Helping'],OMM:['Judge Ommeral','Judge of the Dorrim'],GLASS:['The forest','It remembers what it hears'],OSH:['Captain Osh','Captain of the Third Try']};
 return A})();
