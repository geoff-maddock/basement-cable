/* The travel map: the diner's placemat with fog over everywhere Jack hasn't been. Sizes are in pixels of assets/close/map.png (384 by 248);
   --u is how big one of those pixels is on screen. The fog opens over places he has visited and the road he took to them. */
const MAPW=384,MAPH=248;
const MAPAT={ // c: middle and size of what's cleared, a: where the truck stops on the loop road, tag: where the sign hangs
  street:{c:[192,133,92,62],a:-Math.PI/2,tag:[190,90],sub:()=>'Four lodges, one diner'},
  flats:{c:[66,137,60,44],a:-Math.PI,tag:[66,172],been:'at_flats',want:'crank',sub:()=>'Home of the Muskrats'},
  grave:{c:[312,78,72,50],a:-.62,tag:[312,119],been:'at_hill',want:'card',sub:()=>'Herons. Private'},
  ice:{c:[309,178,74,50],a:.62,tag:[304,218],been:'at_lake',want:'balls',sub:()=>'Ask about the fish'}};
const WANTED={crank:['June says the crank\'s here','You\'ve got the crank'],card:['June says the card\'s here','You\'ve got the card'],balls:['June says the balls are here','You\'ve got the balls']};
const been=k=>!MAPAT[k].been||S.act>2||!!F(MAPAT[k].been);
const onRoad=a=>[192+134*Math.cos(a),128+66*Math.sin(a)+5*Math.sin(3*a)];
const mapSub=p=>{const m=MAPAT[p.room],w=WANTED[m.want];if(p.here)return'You\'re here';if(S.act===2&&w){if(p.done)return w[1];if(!been(p.room))return w[0]}return p.done?'All done here':m.sub()};
const Fog=cv=>{const W=MAPW,H=MAPH,x=cv.getContext('2d'),im=x.createImageData(W,H),px=new Uint32Array(im.data.buffer),far=new Float32Array(W*H).fill(9);
  // two sizes of soft blobs that wrap round, so they can drift for ever
  const N=128,noise=(cell,seed)=>{let q=seed;const r=()=>(q=(q*16807)%2147483647)/2147483647,g=N/cell,v=Array.from({length:g*g},r),s=t=>t*t*(3-2*t),o=new Float32Array(N*N);for(let b=0;b<N;b++)for(let a=0;a<N;a++){const i=a/cell|0,j=b/cell|0,u=s(a/cell-i),w=s(b/cell-j),V=(i,j)=>v[(j%g)*g+i%g];o[b*N+a]=(V(i,j)*(1-u)+V(i+1,j)*u)*(1-w)+(V(i,j+1)*(1-u)+V(i+1,j+1)*u)*w}return o};
  const A=noise(32,7),B=noise(16,99),C=noise(8,41),hex=h=>(255<<24|parseInt(h.slice(5,7),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16))>>>0,TONE=['#6f6c92','#8d8cae','#a9aac6','#c4c6da','#dcdeea'].map(hex);
  const o={open(cx,cy,rx,ry){if(rx<2)return;const R=2.2;for(let b=Math.max(0,cy-ry*R|0);b<Math.min(H,cy+ry*R);b++)for(let a=Math.max(0,cx-rx*R|0);a<Math.min(W,cx+rx*R);a++){const d=Math.hypot((a-cx)/rx,(b-cy)/ry),i=b*W+a;if(d<far[i])far[i]=d}},
    road(a,b){const n=Math.max(1,Math.ceil(Math.abs(b-a)*110/7));for(let i=0;i<=n;i++){const[p,q]=onRoad(a+(b-a)*i/n);o.open(p,q,15,12)}},
    draw(t){const s1=t*3|0,s2=t*5|0;for(let b=0;b<H;b++)for(let a=0;a<W;a++){const i=b*W+a;if(a<12||a>W-13||b<12||b>H-13){px[i]=0;continue}
      const n=A[((b+(s1>>1))%N)*N+(a+s1)%N]*.55+B[(b%N)*N+(a+s2+40)%N]*.3+C[((b+s1)%N)*N+a%N]*.15,d=far[i]+(n-.5)*.75;
      if(d<1){px[i]=0;continue}if(d<1.12&&(a+b&1)){px[i]=0;continue}
      const k=d<1.2?0:n*7.4-1.4+((a+b&1)?.28:0);px[i]=TONE[k<1?d<1.2?0:1:k>4?4:k|0]}x.putImageData(im,0,0)}};return o};
/* the Porkchop Express, seen from a long way up */
const RIG=['...........hh....','rrrrrrrrrr.bbb...','wwwwwwwwww.bccb..','wwwwwwwwww.bccbb.','wwwwwwwwwwbbbbbbb','rrrrrrrrrrbbbbbbb','ddddddddddddddddd','.oo.oo....oo..oo.'],RIGC={h:'#c8c8d8',r:'#c23a34',w:'#f3ead2',b:'#c23a34',c:'#a8dcec',d:'#3a2430',o:'#16101c'};
const rig=(x,cx,cy,flip)=>{const w=17,h=8,X=Math.round(cx-w/2),Y=Math.round(cy-h);x.fillStyle='#1a1020';x.fillRect(X-1,Y,w+2,h);x.fillRect(X,Y-1,w,h+2);RIG.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.'){x.fillStyle=RIGC[c];x.fillRect(X+(flip?w-1-i:i),Y+j,1,1)}}))};
async function pickPlace(L){const m=$('#map'),mat=m.querySelector('.travel'),fog=Fog($('#map-fog')),top=$('#map-top').getContext('2d'),here=(L.find(p=>p.here)||L[0]).room,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clear=()=>{mat.querySelectorAll('button').forEach(b=>b.remove());$('#map-stay').onclick=null},A0=MAPAT[here].a;
  for(const k in MAPAT)if(been(k)||k===here){fog.open(...MAPAT[k].c);fog.road(MAPAT.street.a,MAPAT[k].a)}
  let at=A0,back=false,t0=performance.now();const drawTop=bob=>{top.clearRect(0,0,MAPW,MAPH);const[x,y]=onRoad(at);rig(top,x,y+3-(bob?1:0),back)},fit=()=>{const low=innerHeight<520,d=devicePixelRatio||1;let u=Math.min((innerWidth-24)/MAPW,(innerHeight-(low?66:160))/MAPH,3.4);u=Math.max(1/d,Math.floor(u*d)/d);mat.style.setProperty('--u',u+'px')};
  m.hidden=false;m.classList.add('pick');fit();addEventListener('resize',fit);SND.wood();fog.draw(0);drawTop();
  const iv=setInterval(()=>{if(!still)fog.draw((performance.now()-t0)/1000)},125);
  const off=()=>{clearInterval(iv);removeEventListener('resize',fit);m.classList.remove('pick')};
  const v=await new Promise(done=>{const end=k=>{clear();removeEventListener('keydown',key);done(k===here?null:k)},key=e=>{const n=+e.key-1;if(L[n]){e.preventDefault();end(L[n].room)}if(e.code==='Escape')end(null)};addEventListener('keydown',key);
    L.forEach((p,i)=>{const M=MAPAT[p.room],b=el('button',[p.done?'done':'',p.here?'here':'',been(p.room)?'':'fog'].join(' ')),s=el('span','',p.label);b.style.left=M.tag[0]/MAPW*100+'%';b.style.top=M.tag[1]/MAPH*100+'%';s.append(el('small','',mapSub(p)));b.append(el('i','',p.done?'✓':i+1),s);b.onclick=e=>{e.stopPropagation();SND.tick();end(p.room)};mat.append(b)});
    $('#map-stay').onclick=e=>{e.stopPropagation();SND.tick();end(null)};
    if(window.AUTO){const o=L.filter(p=>!p.here).map(p=>[p.label,p.room]);setTimeout(()=>end(window.GOTO&&o.some(q=>q[1]===window.GOTO)?window.GOTO:window.AUTO(o)??o[0][1]),2)}});
  if(v&&!window.FAST){ // drive there: the fog opens as the truck goes, then over the place itself
    m.classList.add('go');const a1=MAPAT[v].a,c=MAPAT[v].c,D=Math.min(1700,650+Math.abs(a1-A0)*420),s=performance.now(),seen=been(v);back=onRoad(a1)[0]<onRoad(A0)[0];SND.horn();
    await new Promise(r=>{const f=()=>{const t=Math.min(1,(performance.now()-s)/D),e=t*t*(3-2*t);at=A0+(a1-A0)*e;fog.open(...onRoad(at),15,12);if(!seen&&t>.55){const g=(t-.55)/.45;fog.open(c[0],c[1],c[2]*g,c[3]*g)}fog.draw((performance.now()-t0)/1000);drawTop(Math.floor(t*D/90)%2);t<1?setTimeout(f,33):r()};f()});await wait(seen?120:500);m.classList.remove('go')}
  off();return v}
