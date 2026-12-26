// The opening titles: an old chart drawn in ink, the edge where it stops, and the ship that goes on from there.
// Everything follows the clock of the music (../music/score.py, intro: a bar is 2.25 seconds).
window.INTRO=(()=>{
 const rnd=k=>()=>(k=k*16807%2147483647)/2147483647;
 // A coast: a ring of points pushed in and out, drawn as one ink line
 const isle=(x,y,rx,ry,seed,n=54,j=.2)=>{const R=rnd(seed),a=[];let v=0;for(let i=0;i<n;i++){v=v*.62+(R()-.5)*j*1.5;const t=i/n*6.2832;a.push([x+Math.cos(t)*rx*(1+v+(R()-.5)*j*.35),y+Math.sin(t)*ry*(1+v+(R()-.5)*j*.35)])}return a};
 const line=a=>{const m=(p,q)=>((p[0]+q[0])/2).toFixed(1)+' '+((p[1]+q[1])/2).toFixed(1),n=a.length;return'M'+m(a[n-1],a[0])+a.map((p,i)=>'Q'+p[0].toFixed(1)+' '+p[1].toFixed(1)+' '+m(p,a[(i+1)%n])).join('')+'Z'},grow=(a,x,y,k)=>a.map(p=>[x+(p[0]-x)*k,y+(p[1]-y)*k]);
 const L=[[120,300,430,330,71],[250,900,360,170,13],[900,250,120,70,5],[1035,330,60,38,9],[860,395,46,30,21],[1330,690,190,105,33],[1500,560,44,28,45],[1710,250,150,80,57],[1130,860,80,34,63]];
 const NAMES=[[250,330,'Old Harbor',50,3.5,-6],[945,130,'Tern Islands',34,4.5],[1330,700,'Farrow',42,6],[1710,262,'Last Light',38,8],[1010,560,'Cold Sound',52,5,9],[1560,840,'The Long Shoal',36,8,-7]];
 const chart=()=>{const R=rnd(17);let h='';
  // rhumb lines, fanning out of the compass
  h+=`<g stroke="#7a4a22" stroke-width="1.1" opacity=".34">${Array.from({length:20},(_,i)=>{const a=i*Math.PI/10;return`<path class="ln" pathLength="1" style="--t:5s;--w:${.2+i*.05}s" d="M700 640L${(700+Math.cos(a)*1900).toFixed(0)} ${(640+Math.sin(a)*1900).toFixed(0)}"/>`}).join('')}</g>`;
  L.forEach(([x,y,rx,ry,s],i)=>{const a=isle(x,y,rx,ry,s),w=.6+i*.55;h+=`<path d="${line(a)}" fill="#c99b5c" fill-opacity=".34"/><path class="ln" pathLength="1" style="--t:5s;--w:${w}s" d="${line(a)}" fill="none" stroke="#3b1f0e" stroke-width="4.2" stroke-linejoin="round"/>`+[1.045,1.1].map((k,j)=>`<path class="ln" pathLength="1" style="--t:5s;--w:${w+.6+j*.4}s" d="${line(grow(a,x,y,rx<70?k+j*.12+.06:k))}" fill="none" stroke="#3b1f0e" stroke-width="1.4" opacity="${.5-j*.2}"/>`).join('')
   ;for(let k=0;k<rx/34;k++){const p=x+(R()-.5)*rx*1.05,q=y+(R()-.5)*ry*.95,z=14+R()*16;if(NAMES.some(n=>Math.abs(p-n[0])<n[3]*n[2].length*.36+z&&Math.abs(q-n[1]+12)<n[3]*.75+z*.6))continue;h+=`<path class="ap" style="--w:${w+3+k*.2}s" d="M${p-z} ${q+z*.6}Q${p-z*.3} ${q-z*.7} ${p} ${q-z*.7}Q${p+z*.4} ${q-z*.5} ${p+z} ${q+z*.6}M${p+z*.1} ${q-z*.4}L${p+z*.35} ${q+z*.5}" fill="none" stroke="#3b1f0e" stroke-width="2.4" stroke-linecap="round"/>`}});
  // depths written on the water
  for(let k=0;k<46;k++){const x=560+R()*1560,y=70+R()*870;if(L.some(l=>Math.hypot((x-l[0])/l[2],(y-l[1])/l[3])<1.3)||Math.hypot(x-700,y-640)<170||NAMES.some(n=>Math.abs(x-n[0])<n[3]*n[2].length*.36+20&&Math.abs(y-n[1])<n[3]+16))continue;h+=`<text class="ap" style="--w:${3+R()*6}s" x="${x.toFixed(0)}" y="${y.toFixed(0)}" font-size="21" fill="#5b3418" opacity=".7">${3+(R()*60|0)}</text>`}
  const T=(x,y,t,s,w,r=0)=>`<text class="ap" style="--w:${w}s" transform="translate(${x} ${y}) rotate(${r})" text-anchor="middle" font-size="${s}" font-weight="700" fill="#4a2812">${t}</text>`;
  h+=NAMES.map(n=>T(...n)).join('');
  // the compass: a larkspur with five petals
  h+=`<g transform="translate(700 640)">${[118,104].map(r=>`<circle class="ln" pathLength="1" style="--w:1.5s;--t:4s" r="${r}" fill="none" stroke="#3b1f0e" stroke-width="2.6"/>`).join('')}${[0,72,144,216,288].map((a,i)=>`<path class="ap" style="--w:${3+i*.3}s" transform="rotate(${a})" d="M0 -8C-30 -34 -26 -74 0 -98C26 -74 30 -34 0 -8Z" fill="${i?'#8a5a2c':'#a8371c'}" fill-opacity="${i?.35:.8}" stroke="#3b1f0e" stroke-width="3"/>`).join('')}<circle class="ap" style="--w:4.6s" r="9" fill="#3b1f0e"/></g>`;
  return h};
 // The ragged right-hand edge of the paper
 const edge=()=>{const R=rnd(29);let x=2230,p='M-20 -20L2230 -20';for(let y=0;y<=1040;y+=13){x+=(R()-.5)*26;x=Math.max(2190,Math.min(2270,x));p+=`L${x.toFixed(0)} ${y}`}return p+'L-20 1040Z'};
 // The course: from the harbor, past every name, to the edge. After it, only points of light.
 const course='M470 470C640 420 700 420 800 470S1080 660 1240 520S1500 380 1640 430S1980 520 2235 470',beyond=[[2300,462],[2368,448],[2440,455],[2515,430],[2590,440],[2670,408],[2760,398],[2850,372]];
 const build=()=>`<div class="bk"></div><svg id="chart" viewBox="0 0 3000 1000" preserveAspectRatio="xMinYMid slice" font-family="Josefin,serif"><defs><radialGradient id="pp" cx=".4" cy=".45" r=".8"><stop offset="0" stop-color="#f0dcae"/><stop offset=".6" stop-color="#dcbd84"/><stop offset="1" stop-color="#a97b45"/></radialGradient><filter id="fib" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="5" seed="8"/><feColorMatrix values="0 0 0 0 .36 0 0 0 0 .2 0 0 0 0 .08 0 0 0 1.5 -.62"/></filter><clipPath id="pc"><path d="${edge()}"/></clipPath></defs><path d="${edge()}" fill="url(#pp)" stroke="#6b431f" stroke-width="7"/><g clip-path="url(#pc)"><rect width="2300" height="1000" filter="url(#fib)" opacity=".7"/>${chart()}</g><path class="ln" pathLength="1" style="--t:19s;--w:4s" d="${course}" fill="none" stroke="#a8371c" stroke-width="6" stroke-linecap="round"/><g class="pts">${beyond.map(([x,y],i)=>`<circle class="pt" cx="${x}" cy="${y}" r="${i%3?6:8}" fill="#ffe9b0" style="filter:drop-shadow(0 0 9px #ffc860);opacity:0;transition:opacity 1.2s ${i*.45}s"/>`).join('')}</g></svg><div class="lamp"></div><div class="shots"></div><img class="fly" alt=""><div class="fl"></div><div class="lg"></div><div class="cap" aria-live="polite"></div><button id="skip">Skip</button>`;
 function play(o,then){
  const f=document.createElement('div');f.id='film';f.innerHTML=build();document.body.append(f);const q=x=>f.querySelector(x),T=[],au=new Audio(),img=q('.fly'),ch=q('#chart');let over=0;
  const at=(s,g)=>T.push(setTimeout(()=>!over&&g(),s*1000)),move=(e,s,ease,tr)=>{e.style.transition=`transform ${s}s ${ease},opacity 1.6s`;e.style.transform=tr};
  const end=()=>{if(over)return;over=1;T.forEach(clearTimeout);au.pause();SOUND.talk=false;SOUND.stop(1.2);removeEventListener('keydown',key,true);f.style.transition='opacity .7s';f.style.opacity=0;setTimeout(()=>f.remove(),o.still?0:700);document.body.classList.remove('film');then()};
  const t0=performance.now(),key=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab'||e.key==='Shift')return;e.preventDefault();e.stopPropagation();if(!e.repeat&&performance.now()-t0>700)end()};addEventListener('keydown',key,true);f.addEventListener('click',()=>performance.now()-t0>700&&end());q('#skip').focus({preventScroll:true});
  const cap=t=>{const c=q('.cap');c.classList.toggle('on',!!t);if(t)c.textContent=t.replace(/'/g,'’')};
  const say=async(k,hold)=>{cap(o.text(k));const u=o.voice&&await o.voice(k);if(over)return;if(u){SOUND.talk=true;au.src=u;au.playbackRate=o.rate;au.onended=()=>{SOUND.talk=false};au.play().catch(()=>{SOUND.talk=false})}at(hold,()=>cap(''))};
  const X=x=>{const h=innerHeight,w=h*3;return`translateX(${-Math.max(0,x/3000*w-innerWidth*.5)}px)`};
  document.getElementById('scene').innerHTML='';document.getElementById('scene').className='';SKY.frame(innerWidth/2,innerHeight/2,innerHeight,1);SKY.set({p:'blue',f:1});img.src=PIX.lark;SOUND.start();SOUND.stop(.3);SOUND.play('intro',1);
  // the chart
  ch.style.transform=X(500);void f.offsetWidth;q('#chart').classList.add('go');q('.lamp').style.opacity=.75;
  at(1.4,()=>say(1,3.6));at(4.2,()=>move(ch,21,'cubic-bezier(.45,.02,.5,1)',X(2180)));at(5.6,()=>say(2,10.2));at(9,()=>q('.lamp').style.opacity=.45);
  at(16.5,()=>{q('.bk').style.opacity=0});at(17.4,()=>say(3,8.6));at(21,()=>f.querySelectorAll('.pt').forEach(p=>p.style.opacity=1));
  // over the edge
  at(26.4,()=>{move(ch,10,'cubic-bezier(.5,0,.4,1)',`translateX(${-innerHeight*3.1}px)`);q('.lamp').style.opacity=0});
  img.style.transform='translate(-95%,46%) scale(.55) rotate(-3deg)';at(27.4,()=>{img.style.opacity=1;move(img,13,'cubic-bezier(.2,.5,.3,1)','translate(6%,2%) scale(1) rotate(-5deg)')});
  at(28.4,()=>say(4,9));at(40.4,()=>{SKY.set({p:'blue',w:1});SOUND.fx('warp');move(img,4.4,'cubic-bezier(.7,0,.9,.4)','translate(150%,-46%) scale(.12) rotate(-8deg)')});at(44,()=>img.style.opacity=0);
  // the crew, one shot every four and a half seconds
  const shots=[['RUTH','bridge'],['DUNN','garden'],['OLLO','starlab'],['PELL','cockpit']];
  at(38,()=>{q('.shots').innerHTML=shots.map(([w,r],i)=>`<div class="shot${i%2?' rv':''}"><img class="r" alt="" src="${PIX['r_'+r]}"><img class="p" alt="" src="${PIX['p_'+w+'_d']||PIX['p_'+w+'_a']}"><div class="nm">${ART.NAMES[w][0]}<small>${ART.NAMES[w][1]}</small></div></div>`).join('')});
  const flash=()=>{const e=q('.fl');e.classList.remove('on');void e.offsetWidth;e.classList.add('on')};
  shots.forEach((_,i)=>at(45+i*4.5,()=>{if(!i)flash();SKY.set({p:'blue',n:[-.62,-.66,.72,2],s:[.95,.44,.05,2],f:.8});f.querySelectorAll('.shot').forEach((e,j)=>e.classList.toggle('on',i===j));f.querySelectorAll('.shot')[i].querySelectorAll('img').forEach(e=>{e.style.animationName='none';void e.offsetWidth;e.style.animationName=''})}));
  // the captain, the ship, the name
  at(62.8,()=>{f.querySelectorAll('.shot').forEach(e=>e.classList.remove('on'));img.style.transition='none';img.src=PIX.lark_away||PIX.lark;img.style.transform='translate(-60%,30%) scale(1.5)';void img.offsetWidth;img.style.opacity=1;move(img,14,'cubic-bezier(.1,.6,.3,1)','translate(58%,34%) scale(.5)');q('.shots').insertAdjacentHTML('beforeend',`<div class="shot on"><div class="nm mid" style="bottom:60%">${o.cap.replace(/[<>&]/g,'')}<small>Commanding the starship Larkspur</small></div></div>`)});
  at(63.4,()=>say(5,6));at(69.75,()=>{flash();cap('');f.querySelectorAll('.shot').forEach(e=>e.classList.remove('on'));q('.lg').innerHTML=LOGO;q('.lg').classList.add('on')});at(79.5,end)}
 return{play}})();
