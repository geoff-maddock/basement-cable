/* Every sound is made here as it plays: no recordings. */
const SND={
  ac:null,
  start(){if(this.ac){this.ac.resume&&this.ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const a=this.ac=new A();this.out=a.createDynamicsCompressor();this.out.connect(a.destination);this.mus=a.createGain();this.fx=a.createGain();this.mus.connect(this.out);this.fx.connect(this.out);this.apply();
    const n=a.createBuffer(1,a.sampleRate,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.noise=n;
    const dl=a.createDelay(1);dl.delayTime.value=.31;const fb=a.createGain();fb.gain.value=.34;const lp=a.createBiquadFilter();lp.frequency.value=1800;dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(this.mus);this.echo=dl;if(this.want)this.music(this.want,1)},
  apply(){if(!this.ac)return;this.mus.gain.setTargetAtTime(SET.music?.34:0,this.ac.currentTime,.05);this.fx.gain.value=SET.sfx?.55:0},
  tone(f,t,d,type='square',v=.1,to,slide,dest){const a=this.ac;if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.012,d*.2));g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dest||this.fx);if(to)g.connect(to);o.start(t);o.stop(t+d+.03)},
  hiss(t,d,v=.2,f=1200,type='bandpass',q=1,to,dest){const a=this.ac;if(!a)return;const s=a.createBufferSource();s.buffer=this.noise;s.loop=true;const b=a.createBiquadFilter();b.type=type;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);b.Q.value=q;const g=a.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(dest||this.fx);s.start(t,Math.random()*.5);s.stop(t+d+.02)},
  get t(){return this.ac?this.ac.currentTime:0},
  blip(p){this.tone(p*(.92+Math.random()*.2),this.t,.045,'triangle',.10)},
  tick(){this.tone(620,this.t,.05,'square',.05)},
  step(snow){this.hiss(this.t,.05,snow?.10:.05,snow?2600:500,'bandpass',.8)},
  get_(){[523,659,784,1047].forEach((f,i)=>this.tone(f,this.t+i*.07,.16,'square',.06))},
  good(n){(n>1?[523,659,880]:[523,659]).forEach((f,i)=>this.tone(f,this.t+i*.07,.14,'triangle',.12))},
  clink(){const t=this.t;this.tone(2093,t,.5,'sine',.10);this.tone(2794,t+.02,.6,'sine',.07);this.hiss(t+.18,.4,.05,3000,'highpass')},
  no(){this.tone(180,this.t,.12,'sawtooth',.06);this.tone(130,this.t+.1,.16,'sawtooth',.06)},
  whoosh(){this.hiss(this.t,.16,.18,500,'bandpass',1.2,2400)},
  punch(big){const t=this.t;this.tone(big?150:190,t,big?.22:.12,'sine',big?.55:.38,null,40);this.hiss(t,big?.14:.07,big?.5:.3,big?900:1600,'lowpass')},
  crash(){const t=this.t;this.hiss(t,.35,.4,3200,'highpass');for(let i=0;i<7;i++)this.tone(1800+Math.random()*3000,t+Math.random()*.3,.09,'triangle',.05)},
  wood(){const t=this.t;this.hiss(t,.12,.4,700,'lowpass');this.tone(240,t,.08,'square',.16,null,90)},
  thud(){this.tone(90,this.t,.3,'sine',.6,null,32);this.hiss(this.t,.18,.25,300,'lowpass')},
  boom(){const t=this.t;this.tone(70,t,1.2,'sine',.7,null,24);this.hiss(t,1.1,.3,260,'lowpass',1,60)},
  chime(){[392,587,784,1175].forEach((f,i)=>{this.tone(f,this.t+i*.11,1.1,'sine',.12);this.tone(f*2.01,this.t+i*.11,.7,'sine',.04)})},
  vow(){const t=this.t;[196,294,392,494,587].forEach((f,i)=>this.tone(f,t+i*.05,1.4,'sawtooth',.045));this.hiss(t,1,.1,800,'bandpass',2,5000)},
  baa(){const t=this.t;for(let i=0;i<9;i++)this.tone(330-(i*7),t+i*.055,.06,'sawtooth',.12)},
  horn(){const t=this.t;[233,277,349].forEach(f=>this.tone(f,t,.9,'sawtooth',.09))},
  squelch(){const t=this.t;this.hiss(t,.14,.16,2200,'bandpass',.6);this.tone(900,t+.1,.05,'square',.03)},
  cheer(){const t=this.t;for(let i=0;i<5;i++)this.hiss(t+i*.07,.8,.12,700+i*260,'bandpass',.9)},
  /* ---- music: short patterns, one step at a time */
  SONGS:{
    street:{bpm:84,bass:'D2 . . D2 . . A1 . Bb1 . . Bb1 . . C2 .',pad:['D3 F3 A3','Bb2 D3 F3'],arp:'D4 . A4 . F4 . E4 . D4 . Bb4 . A4 . . .',av:.045,b:'triangle',bv:.20},
    hall:{bpm:112,bass:'F2 . C3 . F2 . C3 . Bb1 . F2 . C2 . G2 .',pad:['F3 A3 C4','Bb3 D4 F4'],arp:'. . A4 C5 . . A4 . . . D5 F5 . E5 C5 .',av:.035,b:'triangle',bv:.15,hat:'. . x . . . x . . . x . . . x .'},
    temple:{bpm:66,bass:'C2 . . . . . . . Db2 . . . . . . .',pad:['C3 G3 Eb4','Db3 Ab3 F4'],arp:'C5 . . . G4 . . . Ab4 . . . F4 . . .',av:.03,b:'sawtooth',bv:.10,drum:'x . . . . . . . x . . x . . . .'},
    goat:{bpm:152,bass:'E2 E2 E3 E2 E2 E3 E2 E3 G2 G2 G3 G2 A2 A2 B2 B2',pad:['E3 G3 B3','G3 B3 D4'],arp:'E5 . B4 . G4 . B4 . D5 . B4 . A4 G4 F#4 .',av:.04,b:'square',bv:.10,drum:'x . . x . . x . x . . x . . x .',hat:'. x . x . x . x . x . x . x . x',snare:'. . . . x . . . . . . . x . . .'},
    brawl:{bpm:138,bass:'A1 A1 A2 A1 A1 G2 A1 A2 F1 F1 F2 F1 G1 G1 G2 G1',pad:['A3 C4 E4','F3 A3 C4'],arp:'A4 . E5 . D5 . C5 . A4 . F5 . E5 . D5 .',av:.045,b:'sawtooth',bv:.13,drum:'x . . x . . x . x . . x . . x .',hat:'x x x x x x x x x x x x x x x x',snare:'. . . . x . . . . . . . x . . x'},
    freezer:{bpm:72,bass:'G1 . . . D2 . . . C2 . . . D2 . . .',pad:['G3 B3 D4 F#4','C3 E3 G3 B3'],arp:'. . D5 . . B4 . . . . G5 . E5 . . .',av:.04,b:'sine',bv:.26},
    diner:{bpm:96,bass:'C2 . G2 . A2 . E2 . F2 . C2 . G2 . G1 .',pad:['C4 E4 G4','F3 A3 C4'],arp:'G4 . E5 . . D5 C5 . A4 . C5 . B4 . . .',av:.035,b:'triangle',bv:.15},
    road:{bpm:120,bass:'D2 D2 . D2 D2 . D2 D3 C2 C2 . C2 Bb1 Bb1 C2 C2',pad:['D3 A3 D4','C3 G3 Bb3'],arp:'. . F4 . A4 . . . . . E4 . G4 . A4 .',av:.035,b:'sawtooth',bv:.085,hat:'x . x . x . x . x . x . x . x .',drum:'x . . . . . x . x . . . . . . .'}},
  music(n,force){if(this.want===n&&!force)return;this.want=n;if(!this.ac)return;clearInterval(this.iv);const s=this.SONGS[n];if(!s)return;const N={C:0,'C#':1,Db:1,D:2,Eb:3,'D#':3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,Bb:10,B:11},hz=q=>{const m=q.match(/^(.+?)(\d)$/);return 440*2**((N[m[1]]+12*(+m[2]+1)-69)/12)},P=k=>s[k]?s[k].split(' '):null,b=P('bass'),ar=P('arp'),dr=P('drum'),ht=P('hat'),sn=P('snare');let i=0,nx=this.t+.08;const d=60/s.bpm/2;
    this.iv=setInterval(()=>{while(nx<this.t+.25){const k=i%16,bar=Math.floor(i/16),M=this.mus;
      if(b[k]!=='.'){this.tone(hz(b[k]),nx,d*1.7,s.b,s.bv,null,null,M);this.tone(hz(b[k])*2,nx,d*.7,'sine',s.bv*.4,null,null,M)}
      if(k%8===0)s.pad[k/8].split(' ').forEach((q,j)=>{this.tone(hz(q),nx+j*.02,d*8.4,'triangle',.035,null,null,M);this.tone(hz(q)*1.005,nx+j*.02,d*8,'sawtooth',.007,null,null,M)});
      if(ar[k]!=='.'&&bar%4!==3)this.tone(hz(ar[k])*(bar%4===2?.5:1),nx,d*1.3,'square',s.av*.6,this.echo,null,M);
      if(dr&&dr[k]==='x')this.tone(120,nx,.16,'sine',.42,null,38,M);if(sn&&sn[k]==='x')this.hiss(nx,.14,.2,1900,'bandpass',.7,null,M);if(ht&&ht[k]==='x')this.hiss(nx,.03,.05,7000,'highpass',1,null,M);
      nx+=d;i++}},60)},
  hush(){clearInterval(this.iv);this.want=null}
};
