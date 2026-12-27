// The opening titles. A small brass ship crosses an old paper chart, sails over its edge and becomes the Larkspur. Then the crew, the captain and the name.
// Two pieces are filmed beforehand (../film/film.py, kept in film/*.webm); the rest is played live over the sky.
// Everything follows the clock of the music (../music/score.py, intro: a bar is 2.25 seconds).
window.INTRO=(()=>{
 window.FILM=window.FILM||{};
 const wait={},urls={};
 // Each piece is a small script with the film in it as text, so the game also works from a folder with no internet
 const load=k=>wait[k]||(wait[k]=new Promise(r=>{const e=document.getElementById('film_'+k),done=()=>{if(FILM[k]){urls[k]=URL.createObjectURL(new Blob([Uint8Array.from(atob(FILM[k]),c=>c.charCodeAt(0))],{type:'video/webm'}));delete FILM[k]}else delete wait[k];r(urls[k])};if(e){FILM[k]=e.textContent;e.remove();return done()}const s=document.createElement('script');s.src='film_'+k+'.js';s.onload=s.onerror=done;document.head.append(s)}));
 const ready=v=>new Promise(r=>{if(!v.src||v.error)return r(false);v.onerror=()=>r(false);if(v.readyState>2)return r(true);v.oncanplay=()=>r(true)});
 const late=(p,s)=>Promise.race([p,new Promise(r=>setTimeout(r,s*1000,false))]);
 // When a browser cannot play the film, or moving pictures are off: the same story in stills, with the second each one starts
 const STILLS=[[0,0],[6,1],[11.5,2],[17,3],[22.5,4],[27.3,5],[32.5,6],[37.5,7]];
 // The crew: who, where, and what is outside the window
 const SHOTS=[['RUTH','bridge',{p:'blue',n:[-.35,-.5,.62,2],s:[.9,.5,.05,2],f:.8}],['DUNN','garden',{p:'gold',s:[-.9,.4,.16,1],f:1}],['OLLO','starlab',{p:'rose',n:[.12,.05,.13,3],s:[-.6,.5,.04,2],f:.7}],['PELL','cockpit',{p:'blue',w:.8,f:.6}]];
 const build=()=>`<div class="bk"></div><video class="va" muted playsinline preload="auto"></video><div class="st"></div><div class="shots"></div><video class="vb" muted playsinline preload="auto"></video><div class="fl"></div><div class="lg"></div><div class="cap" aria-live="polite"></div><button id="skip">Skip</button>`;
 function play(o,then){
  const f=document.createElement('div');f.id='film';f.innerHTML=build();document.body.append(f);const q=x=>f.querySelector(x),T=[],au=new Audio(),A=q('.va'),B=q('.vb');let over=0,film=false,t1=0;
  const at=(s,g)=>T.push(setTimeout(()=>!over&&g(),s*1000));
  const end=()=>{if(over)return;over=1;T.forEach(clearTimeout);au.pause();SOUND.talk=false;SOUND.stop(1.2);removeEventListener('keydown',key,true);f.style.transition='opacity .7s';f.style.opacity=0;setTimeout(()=>{[A,B].forEach(v=>{v.pause();v.removeAttribute('src');v.load()});f.remove()},o.still?0:700);document.body.classList.remove('film');then()};
  const t0=performance.now(),key=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab'||e.key==='Shift')return;e.preventDefault();e.stopPropagation();if(!e.repeat&&performance.now()-t0>700)end()};addEventListener('keydown',key,true);f.addEventListener('click',()=>performance.now()-t0>700&&end());q('#skip').focus({preventScroll:true});
  const cap=t=>{const c=q('.cap');c.classList.toggle('on',!!t);if(t)c.textContent=t.replace(/'/g,'’')};
  const say=async(k,hold)=>{cap(o.text(k));const u=o.voice&&await o.voice(k);if(over)return;if(u){SOUND.talk=true;au.src=u;au.playbackRate=o.rate;au.onended=()=>{SOUND.talk=false};au.play().catch(()=>{SOUND.talk=false})}at(hold,()=>cap(''))};
  const flash=()=>{if(o.still)return;const e=q('.fl');e.classList.remove('on');void e.offsetWidth;e.classList.add('on')};
  const name=(a,b,c='')=>`<div class="nm ${c}"><b>${a}</b><i></i><small>${b}</small></div>`;
  const shot=i=>f.querySelectorAll('.shot').forEach((e,j)=>e.classList.toggle('on',i===j));
  const still=k=>{const e=q('.st');[...e.children].forEach((x,j,a)=>{if(j<a.length-1)x.remove()});e.insertAdjacentHTML('beforeend',`<img alt="" src="${PIX['film'+k]}">`);const n=e.lastChild;void n.offsetWidth;n.classList.add('on')};
  // The five sails become the five petals of the name
  const flower=()=>{const l=q('.lg');l.innerHTML=LOGO;l.classList.add('on');const v=l.querySelector('svg'),g=v.querySelector('g[transform^="translate(800"]');if(o.still||!g||!g.animate)return;const r=v.getBoundingClientRect(),u=r.width/1600,W=innerWidth,H=innerHeight,k=(W<H?Math.min:Math.max)(W/16,H/9),size=film?k*16*END[2]:168*u*1.6,x=W/2+(END[0]-.5)*k*16,y=H/2+(END[1]-.5)*k*9;
   g.animate([{transform:`translate(${(x-r.left)/u}px,${(y-r.top)/u}px) scale(${size/168/u})`},{transform:'translate(800px,232px) scale(1)'}],{duration:2300,easing:'cubic-bezier(.5,0,.15,1)',fill:'backwards'});
   g.querySelectorAll('path').forEach(p=>{const a=+/rotate\((-?\d+)/.exec(p.getAttribute('transform'))[1];p.animate([{transform:`rotate(${a/52*72}deg)`},{transform:`rotate(${a}deg)`}],{duration:2300,easing:'cubic-bezier(.5,0,.15,1)'})});
   [...v.children].filter(e=>e!==g&&!/defs|metadata/i.test(e.tagName)).forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:1300,delay:1000+i*170,easing:'ease-out',fill:'backwards'}))};
  document.getElementById('scene').innerHTML='';document.getElementById('scene').className='';SKY.frame(innerWidth/2,innerHeight/2,innerHeight,1);SOUND.start();SOUND.stop(.3);
  const go=()=>{if(over)return;t1=performance.now();SOUND.play('intro',1);if(film)A.play().catch(()=>{});else STILLS.forEach(([s,k])=>at(s,()=>still(k)));
   // the chart, and over the edge of it
   at(1.4,()=>say(1,3.6));at(5.6,()=>say(2,10.2));at(17.4,()=>say(3,8.6));at(28.4,()=>say(4,9));at(40.6,()=>SOUND.fx('warp'));
   // a slow computer may fall behind the music: catch up now and then
   if(film)[8,16,24,32,38].forEach(s=>at(s,()=>{const d=(performance.now()-t1)/1000-A.currentTime;if(Math.abs(d)>.35)A.currentTime+=d}));
   // the crew, one shot every four and a half seconds. Each looks up, and smiles
   at(38,()=>{q('.shots').innerHTML=SHOTS.map(([w,r],i)=>`<div class="shot s${i}${i%2?' rv':''}"><div class="r"><img alt="" src="${PIX['r_'+r]}">${r==='garden'?'<div class="core"></div>':''}</div><div class="p">${['a','c','d'].map(k=>`<img class="f${k}" alt="" src="${PIX['p_'+w+'_'+k]||PIX['p_'+w+'_a']}">`).join('')}</div>${name(...ART.NAMES[w])}</div>`).join('')+`<div class="shot cp"><div class="r"><img alt="" src="${PIX.r_captain}"></div>${name(o.cap.replace(/[<>&]/g,''),'Commanding the starship Larkspur','mid')}</div>`});
   SHOTS.forEach((x,i)=>at(45+i*4.5,()=>{if(!i){flash();q('.bk').style.opacity=0;at(1,()=>{A.style.opacity=0;q('.st').innerHTML=''})}SKY.set(x[2]);shot(i)}));
   // the captain's chair, the ship opening its sails, the name
   at(63,()=>{SKY.set({p:'blue',n:[.62,-.42,.34,2],s:[-.46,.02,.05,2],f:1.3});shot(SHOTS.length)});at(63.6,()=>say(5,5.6));
   if(film)at(66.3,()=>{if(B.readyState<2||B.error)return;B.style.opacity=1;B.play().catch(()=>{B.style.opacity=0})});
   at(69.75,()=>{flash();cap('');shot(-1);SKY.set({p:'blue',s:[-.95,.5,.05,2],n:[-.62,-.66,.72,2],f:1});flower();B.style.transition='opacity 1.8s';B.style.opacity=0});at(79.5,end)};
  if(o.still)return go();
  const reel=(v,k)=>load(k).then(u=>{if(u&&!over)v.src=u;return ready(v)});reel(B,'b');
  late(reel(A,'a'),9).then(ok=>{film=!!ok;if(!ok)A.style.display='none';go()})}
 // Where the flower stands at the end of the second piece: middle (x, y) and the length of a sail, as parts of the picture
 const END=[.5,.49,.235];
 return{play,load}})();
