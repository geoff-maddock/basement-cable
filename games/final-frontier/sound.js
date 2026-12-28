// Music, room sounds and effects. The music is recorded (see ../music); the rest is made on the spot.
// Everything gets quieter while someone is speaking.
window.SOUND=(()=>{let ac=null,mg,sg,ag,on=true,talk=false,cur=null,want='',room='',amb=[],raw={};
 const buf={},LOOP={title:48.814,calm:75.789,wonder:65.455,tense:57.6,sad:72,joy:49.091,battle:33.103,market:34.286,keeper:80};
 window.MUSIC=window.MUSIC||{};
 // Each piece is a small script with the recording in it as text, so the game also works from a folder with no internet
 const load=k=>raw[k]||(raw[k]=new Promise(r=>{const e=document.getElementById('mus_'+k);if(e){MUSIC[k]=e.textContent;return r()}const s=document.createElement('script');s.src='mus_'+k+'.js';s.onload=r;s.onerror=()=>{delete raw[k];r()};document.head.append(s)}));
 const get=async k=>{if(buf[k])return buf[k];await load(k);if(!MUSIC[k])return null;const b=await ac.decodeAudioData(Uint8Array.from(atob(MUSIC[k]),c=>c.charCodeAt(0)).buffer);buf[k]=b;const ks=Object.keys(buf);if(ks.length>3)delete buf[ks.find(x=>x!==k&&x!==cur?.k)];return b};
 const ramp=(g,v,s)=>{const t=ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(v,t,s/3)};
 const stop=(c,s=2.5)=>{if(!c)return;ramp(c.g.gain,0,s);setTimeout(()=>{try{c.n.stop()}catch(e){}},s*1500)};
 async function play(k,once){want=k;if(!ac||ac.state!=='running'||!on)return 0;if(cur?.k===k&&!once)return 0;let b;try{b=await get(k)}catch(e){return 0}if(!b||want!==k||!on)return 0;if(cur?.k===k&&!once)return 0;stop(cur,once?.4:2.5);
  const n=ac.createBufferSource(),g=ac.createGain();n.buffer=b;g.gain.value=0;n.connect(g).connect(mg);if(!once){n.loop=true;n.loopStart=.12;n.loopEnd=.12+LOOP[k]}n.start();ramp(g.gain,1,once?.2:2);cur={k,n,g};return 1}
 const level=()=>{if(!ac)return;mg.gain.setTargetAtTime(on?(talk?.2:.62):0,ac.currentTime,.35);ag.gain.setTargetAtTime(on?(talk?.35:.8):0,ac.currentTime,.4)};
 let noiseB;const noise=()=>{if(!noiseB){noiseB=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const n=ac.createBufferSource();n.buffer=noiseB;n.loop=true;return n};
 // Rooms: [kind, pitch or filter, loudness, slow swell in Hz]
 const HUM=[['sin',49,.05,.07],['sin',73.6,.022,.11],['low',190,.05,.05]],ROOM={bridge:[...HUM,['band',2400,.004,.3]],garden:[['sin',41.2,.09,.9],['sin',82.4,.03,.9],['low',240,.07,.9]],galley:[...HUM,['band',900,.008,.17]],starlab:[...HUM,['sin',440,.0025,.2]],bay:[['sin',36.7,.07,.05],['low',130,.11,.06]],cabin:[['sin',49,.03,.06],['low',150,.03,.05]],lookout:[['sin',49,.025,.05],['low',120,.025,.04]],beam:[...HUM,['sin',220,.008,.6],['sin',331,.005,.43]],cockpit:[['sin',61.7,.05,.13],['low',330,.07,.09]],inside:[['sin',55,.05,.31],['sin',82.5,.035,.31],['band',500,.02,.08]],market:[['band',520,.05,.23],['band',900,.03,.41],['low',240,.04,.1]],hall:[['band',480,.025,.19],['low',200,.03,.07]],dock:[['band',420,.025,.13],['low',160,.05,.07]],hasker:[['sin',32.7,.08,.12],['sin',46.2,.04,.21],['low',140,.07,.1]],quillroom:[['sin',58.3,.03,.09],['low',150,.03,.06]],erebusroom:[['sin',38.9,.06,.4],['low',210,.08,.27],['band',3100,.005,.7]],choirhall:[['sin',146.8,.012,.11],['sin',220,.01,.07],['sin',293.7,.007,.13]],tamsin:[['band',420,.13,.11],['band',760,.06,.07]],thaw:[['band',520,.03,.09]],forest:[['sin',523,.004,.13],['sin',784,.003,.19],['band',1800,.008,.11]],court:[['low',170,.05,.06],['band',700,.01,.09]],harbor:[...HUM,['band',1900,.006,.9]],oruroom:[['sin',98,.04,.21],['sin',147,.018,.33],['low',200,.04,.1]],crakeroom:[['sin',43,.09,1.6],['low',220,.07,1.6]],space:[['sin',36.7,.035,.05],['low',90,.05,.04]]};
 const setRoom=k=>{room=k;if(!ac)return;amb.forEach(a=>{a.g.gain.setTargetAtTime(0,ac.currentTime,.5);setTimeout(()=>a.n.forEach(x=>{try{x.stop()}catch(e){}}),2500)});amb=(ROOM[k]||ROOM.space).map(([t,f,v,w])=>{const g=ac.createGain(),l=ac.createOscillator(),d=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(v,ac.currentTime+.2,.8);l.frequency.value=w;d.gain.value=v*.35;l.connect(d).connect(g.gain);l.start();let n;if(t==='sin'){n=ac.createOscillator();n.frequency.value=f;n.connect(g)}else{n=noise();const q=ac.createBiquadFilter();q.type=t==='low'?'lowpass':'bandpass';q.frequency.value=f;q.Q.value=t==='low'?.5:1.4;n.connect(q).connect(g)}n.start();g.connect(ag);return{g,n:[n,l]}})};
 const start=()=>{try{if(!ac){ac=new(window.AudioContext||webkitAudioContext)();const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.connect(ac.destination);[mg,sg,ag]=[0,.5,0].map(v=>{const g=ac.createGain();g.gain.value=v;g.connect(c);return g});if(room)setRoom(room)}const go=()=>{level();if(want)play(want)};ac.state==='running'?go():ac.resume().then(go)}catch(e){}};
 const f=m=>440*2**((m-69)/12);
 const tone=(m,t,d,g,type='sine',to)=>{const o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f(m),t);if(to)o.frequency.exponentialRampToValueAtTime(f(to),t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+Math.min(.02,d*.2));a.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(a).connect(sg);o.start(t);o.stop(t+d+.05)};
 const puff=(t,d,g,from,to,q=.8,type='lowpass')=>{const n=noise(),a=ac.createGain(),b=ac.createBiquadFilter();b.type=type;b.Q.value=q;b.frequency.setValueAtTime(from,t);b.frequency.exponentialRampToValueAtTime(to,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+Math.min(.03,d*.15));a.gain.exponentialRampToValueAtTime(.0005,t+d);n.connect(b).connect(a).connect(sg);n.start(t,Math.random()*2);n.stop(t+d+.05)};
 const FX={tap:t=>{tone(76,t,.07,.1,'triangle');puff(t,.03,.06,3000,1500)},soft:t=>{tone(57,t,.35,.16);tone(52,t+.09,.4,.12)},
  good:t=>[[74,0],[78,.1],[81,.2],[86,.32]].forEach(([m,a])=>{tone(m,t+a,.9,.1,'triangle');tone(m+12,t+a,.6,.025)}),
  // The transporter: a rising shimmer of bells over a breath of air
  beam:t=>{puff(t,3,.12,500,5200,2.5,'bandpass');for(let i=0;i<26;i++){const m=[62,66,69,74,78,81,86,90][(i*5)%8]+(i>13?12:0);tone(m,t+i*.1,1.1-(i*.02),.035+.02*Math.sin(i/26*3.14))}tone(38,t,2.8,.14,'sine',50)},
  call:t=>{tone(69,t,.16,.12,'triangle');tone(76,t+.13,.16,.12,'triangle');tone(74,t+.26,.34,.1,'triangle')},
  shot:t=>{tone(88,t,.38,.13,'sawtooth',52);tone(95,t,.3,.07,'square',60);puff(t,.3,.16,5000,500)},
  hit:t=>{puff(t+.32,1.3,.75,1600,70);tone(38,t+.32,.9,.5,'sine',22);puff(t+.36,.25,.25,6000,900,.7,'highpass')},
  shield:t=>{tone(62,t+.3,1.1,.16,'triangle',69);tone(69,t+.3,1.1,.09,'sine',76);puff(t+.3,.8,.14,900,3200,3,'bandpass')},
  door:t=>{puff(t,.42,.22,700,2600,1.2,'bandpass');puff(t+.4,.16,.2,420,160)},
  // Walking along the corridor, and the hum of the lift
  steps:t=>{for(let i=0;i<4;i++){puff(t+i*.26,.07,.16,700,180);tone(40,t+i*.26,.08,.12)}},
  lift:t=>{puff(t,.07,.16,700,180);puff(t+.26,.07,.16,700,180);tone(45,t+.5,1,.09,'triangle',57);puff(t+.5,1,.05,500,1500,2,'bandpass')},
  warp:t=>{puff(t,2.6,.35,120,3400,1);tone(33,t,2.4,.3,'sine',57);puff(t+2.3,1.6,.5,2600,90);tone(45,t+2.3,1.4,.25,'sine',28)},
  like:t=>{tone(81,t,.5,.06);tone(86,t+.12,.8,.06)},
  // The alarm: three slow swings between two notes. Clear, and never shrill
  alarm:t=>{for(let i=0;i<3;i++){const a=t+i*.62;for(const[m,d]of[[69,0],[64,.3]]){tone(m,a+d,.32,.2,'triangle');tone(m,a+d,.3,.07,'square');tone(m-12,a+d,.34,.12)}}}};
 const fx=k=>{if(ac&&on&&ac.state==='running')FX[k]?.(ac.currentTime)};
 return{start,fx,room:setRoom,play:(k,once)=>play(k,once),stop:s=>{want='';stop(cur,s);cur=null},get now(){return cur?.k},set on(v){on=v;if(!v){stop(cur,.5);cur=null}level();if(v&&want)play(want)},set talk(v){talk=v;level()},set mood(v){if(!LOOP[v]||want===v&&(cur?.k===v||!ac))return;play(v)}}})();
