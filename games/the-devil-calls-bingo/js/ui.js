/* The words on top of the picture: dialogue, choices, things carried, menus. Plain HTML over the Phaser canvas. */
const $=s=>document.querySelector(s),/** Like setTimeout, but holds on while an action scene is paused */
later=(f,ms)=>setTimeout(()=>{if(!UI.paused())return f();const iv=setInterval(()=>{if(!UI.paused()){clearInterval(iv);f()}},50)},ms),wait=ms=>new Promise(r=>later(r,ms*(window.FAST?.02:1)));
const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
const NAMES={dale:'Jack',june:'June',walt:'Walt',stosh:'Stosh',dolores:'Dolores',marge:'Marge',ed:'Big Ed',teddy:'Teddy',dot:'Dot',gus:'Gus',grade:'Mr. Grade',yield_:'Mr. Yield',merge:'Mr. Merge',lou:'Lou, on the CB',hart1:'Ray Hartley',hart2:'Roy Hartley',all:'Everybody',snowman:'Snowman',goat:'The goat',voice:'A voice below',petrakis:'Mrs. Petrakis'};
const TINT={dale:'#ffcf6a',june:'#ff8f8f',walt:'#d9b8ff',stosh:'#9fe0bf',dolores:'#a9d8f0',marge:'#9fe6dc',ed:'#ff9c9c',teddy:'#ffb27a',dot:'#ffa0c8',gus:'#a8ecff',grade:'#ff9a4a',yield_:'#ff7a5a',merge:'#ffc05a',lou:'#b6ff9a',petrakis:'#e8d08a'};
const VOICE={dale:150,june:290,walt:125,stosh:95,dolores:330,marge:215,ed:75,teddy:250,dot:270,gus:140,grade:62,yield_:56,merge:70,lou:118,hart1:130,hart2:135,goat:180,snowman:400,voice:50,petrakis:310};
/* *words between stars* are what happens, not what is said */
const put=(p,t)=>{p.replaceChildren(...t.split('*').map((q,i)=>i%2?el('em','',q):document.createTextNode(q)))};
/** Change a button's words and keep the key drawn on it */
const label=(b,t)=>{const k=b.querySelector('kbd');b.replaceChildren(document.createTextNode(t));if(k)b.append(k)};
const UI={
  busyTalk(){return !$('#say').hidden||!$('#choices').hidden},
  skip:null,busy:0,said:0,
  /** The menu is up in the middle of an action scene */
  paused(){return !!(this.open&&S&&S.fight)},
  /** One line of dialogue. mood: 's' smiling, 'w' worried. Resolves when the player clicks on. */
  say(who,text,mood){this.said++;this.speaker=who;if(S){(S.log=S.log||[]).push([who,text]);if(S.log.length>60)S.log.shift()}
    return new Promise(done=>{
      const box=$('#say'),p=$('#words'),f=$('#face');box.hidden=false;box.style.setProperty('--c',TINT[who]||'#e8dcc0');$('#who').textContent=who==='all'&&text[0]==='*'?'':NAMES[who]||who;
      const has=FACES.includes(who);f.hidden=!has&&who!=='lou';f.className=who==='lou'?'cb':'';f.style.backgroundImage=has?faceUrl(looks(who)):who==='lou'?`url(${this.cb||(this.cb=icon('cb').toDataURL())})`:'';f.style.backgroundPositionX='';
      const rest=mood==='s'?2:mood==='w'?3:0,fr=n=>{if(has)f.style.backgroundPositionX=`calc(var(--f)*-${n})`};fr(rest);
      const a=G.world&&G.world.actors[who];if(a&&!a.path.length&&!a.sit&&a.anim==='idle')a.play('talk');
      p.textContent='';const full=text;let i=0,t0=performance.now(),spd=window.FAST?1:22;$('#next').hidden=true;
      const end=()=>{i=full.length;put(p,full);fr(rest);clearInterval(iv);$('#next').hidden=false;if(a&&a.anim==='talk')a.play('idle')};
      const iv=setInterval(()=>{const n=Math.min(full.length,Math.floor((performance.now()-t0)/spd));if(n>i){for(;i<n;i++);put(p,full.slice(0,i));if(i%3===0){SND.blip(VOICE[who]||170);fr(Math.floor(i/3)%2?1:rest)}}if(i>=full.length)end()},16);
      this.skip=()=>{if(i<full.length)return end();this.skip=null;box.hidden=true;done()};
      if(window.FAST){end();setTimeout(()=>this.skip&&this.skip(),1)}
    })
  },
  /** Offer choices. opts: strings or [text, value, tag]. Resolves with the value (or index). */
  choose(opts,ask){
    return new Promise(done=>{
      const c=$('#choices');c.replaceChildren();c.hidden=false;if(ask&&ask.who){const p=el('p','ask meter'),m=(t,n,of,k)=>{const s=el('span','',t);for(let i=0;i<of;i++)s.append(el('b',i<n?k:'')) ;return s};p.append(m('Winning over '+ask.who,ask.got,ask.need,'won'),m('Patience',ask.calm,2,'calm'));c.append(p)}else if(ask)c.append(el('p','ask',ask));
      const L=opts.filter(Boolean).map((o,i)=>Array.isArray(o)?o:[o,i]);
      const pick=v=>{const w=L.find(o=>o[1]===v);if(w&&w[2]&&WAYS[w[2]]&&!(ask&&ask.who))styled(w[2]);c.hidden=true;removeEventListener('keydown',key);SND.tick();this.pending=null;done(v)};
      L.forEach((o,i)=>{const b=el('button',o[2]||'');b.append(el('i','',i+1),el('span','',o[0]));if(WAYS[o[2]])b.append(el('em','way',WAYS[o[2]]));b.onclick=e=>{e.stopPropagation();pick(o[1])};c.append(b)});
      const key=e=>{const n=+e.key-1;if(L[n])pick(L[n][1])};addEventListener('keydown',key);this.pending={list:L,pick};
      if(window.AUTO)setTimeout(()=>{const v=window.AUTO(L);if(v!==undefined&&!c.hidden)pick(v)},2)
    })
  },
  /** Talk that goes on while the player is busy driving: lines queue up, stay a moment and move on by themselves. Resolves after the last one. */
  chatQ:Promise.resolve(),chatN:0,
  chat(lines){const id=this.chatId=this.chatId||1;for(const l of lines.split('\n')){const m=l.trim().match(/^(\w+)(?:\((\w)\))?:\s*(.+)$/);if(m){this.chatN++;this.chatQ=this.chatQ.then(()=>id===this.chatId&&this.chatLine(m[1],m[3],m[2])).then(()=>{this.chatN--})}}return this.chatQ},
  /** Only said if nobody else is talking */
  quip(l){if(!this.chatN&&!this.busyTalk())this.chat(l)},
  hush(){this.chatId=(this.chatId||1)+1;$('#chat').hidden=true},
  async chatLine(who,text,mood){while(this.busyTalk())await wait(100);const id=this.chatId,c=$('#chat'),f=c.querySelector('i'),has=FACES.includes(who),rest=mood==='s'?2:mood==='w'?3:0,fr=n=>{if(has)f.style.backgroundPositionX=`calc(var(--f)*-${n})`};
    c.hidden=false;c.style.setProperty('--c',TINT[who]||'#e8dcc0');c.querySelector('b').textContent=NAMES[who]||who;put(c.querySelector('span'),text);f.className=has?'':'cb';f.style.backgroundImage=has?faceUrl(looks(who)):`url(${this.cb||(this.cb=icon('cb').toDataURL())})`;f.style.backgroundPositionX='';
    const ms=Math.max(1700,900+text.length*48);for(let t=0;t<ms&&id===this.chatId;t+=90){const on=t<text.length*24;fr(on&&t/90%2<1?1:rest);if(on)SND.blip(VOICE[who]||170);if(window.FAST){await wait(ms);break}await wait(90)}
    if(id===this.chatId&&this.chatN<2)c.hidden=true;await wait(120)},
  toast(t,ms=3200){const e=el('div','toast',t);$('#toasts').append(e);setTimeout(()=>e.classList.add('out'),ms);setTimeout(()=>e.remove(),ms+500)},
  goal(t){S.goal=t;$('#goal span').textContent=t||'';$('#goal').hidden=!t;if(t){$('#goal').classList.remove('new');void $('#goal').offsetWidth;$('#goal').classList.add('new')}},
  /** Words that float over somebody's head */
  bark(a,t,ms=2600){if(!a||window.FAST)return;const e=el('div','bark',t);e.style.color=TINT[a.name]||'#f4ecd8';$('#barks').append(e);a.barkEl&&a.barkEl.remove();a.barkEl=e;clearTimeout(a.barkT);a.barkT=setTimeout(()=>{e.remove();if(a.barkEl===e)a.barkEl=null},ms)},
  async card(big,small,ms=2600){const c=$('#card');c.replaceChildren(el('h2','',big),el('p','',small||''));c.hidden=false;c.classList.add('on');await wait(ms);c.classList.remove('on');await wait(600);c.hidden=true},
  async fade(on,ms=450){const f=$('#fade');f.style.transitionDuration=(window.FAST?1:ms)+'ms';f.classList.toggle('on',on);await wait(ms)},
  inv(){
    const b=$('#bag');b.replaceChildren();
    for(const k of S.inv){const it=ITEMS[k],e=el('button','item'+(this.held===k?' held':''));e.id='item-'+k;e.title=it.name;e.append(icon(it.icon),el('span','',it.name));e.onclick=ev=>{ev.stopPropagation();if(UI.busy)return;SND.tick();this.hold(this.held===k?null:k)};b.append(e)}
    const t=$('#talkbag');t.replaceChildren();for(const k of S.brags){const e=el('button','brag'+(this.held===k?' held':''));e.id='brag-'+k;e.append(el('b','','Big Talk'),el('span','','“'+BRAGS[k].line+'”'));e.onclick=ev=>{ev.stopPropagation();if(UI.busy)return;SND.tick();this.hold(this.held===k?null:k)};t.append(e)}
    $('#hud').hidden=!S.room||S.fight
  },
  hold(k){this.held=k;this.inv();const h=$('#held');h.hidden=!k;if(k)h.textContent=ITEMS[k]?`Using: ${ITEMS[k].name}. ${ITEMS[k].hint||'Click a person or thing.'}`:`Big Talk ready. Say it to a witness, under a lodge roof.`;if(k&&ITEMS[k])$('#alone').hidden=!ITEMS[k].self,$('#alone').textContent=k==='fez'&&S.wear==='fez'?'Take it off':ITEMS[k].self||'';else $('#alone').hidden=true},
  async menu(){if(this.open)return;this.open=1;G.world&&G.world.tip(null);if(this.paused())G.world.tweens.pauseAll();SND.tick();$('#menu').hidden=false;$('#m-music').sync();$('#m-sfx').sync();$('#m-easy').checked=SET.easy;setFaces(SET.faces);$('#m-resume').focus({preventScroll:true});$('#menu').scrollTop=0},
  close(){if(this.paused())G.world.tweens.resumeAll();this.open=0;$('#menu').hidden=true;$('#notes').hidden=true}
};
/* Little pictures for the things you carry, drawn as pixels */
const ICONS={
  beer:['............','..eeeeee....','.eeeeeeee...','.jeejeejkkk.'.replace(/k/g,'c'),'.jjjjjjj..c.','.jnjjnjj..c.','.jnjjnjj..c.','.jnjjnjj..c.','.jnjjnjjccc.','.jjjjjjj....','.nnnnnnn....','............'],
  cb:['............','.qqqqqqqqqq.','.qnnnnnqjqq.','.qnkknnqqqq.','.qnnnnnqjqq.','.qqqqqqqqqq.','....l...l...','....ll..l...','.....lppl...','.....pqqp...','.....pqqp...','......pp....'],
  clip:['..aaaaaaaa..','..abbccbba..','.dddccccddd.','.deeeeeeeed.','.defffffeed.','.deeeeeeeed.','.deffffefed.','.deeeeeeeed.','.defffeeeed.','.deeeeeeeed.','.dddddddddd.','............'],
  ticket:['............','............','.gggggggggg.','.ghhhhhhhhg.','.ghiihhiihg.','.ghihihihig.','.ghiihhiihg.','.ghihihhihg.','.ghiihhiihg.','.ghhhhhhhhg.','.gggggggggg.','............'],
  fez:['......jj....','....kkkkj...','...kkkkkkj..','...kkjjkkjj.','...kkjjkk.j.','..kkkkkkkk..','..kkkkkkkk..','..kkkkkkkk..','.kkkkkkkkkk.','.llllllllll.','............','............'],
  cod:['............','............','...mmmmmm...','.mmeeeeeemm.','.meennnneem.','.menjjjjnem.','.menjnjjnem.','.meennnneem.','.mmeeeeeemm.','...mmmmmm...','............','............'],
  coin:['............','....oooo....','..oopppoo...','..oppppppo..','.oppqqpppo..','.oppqppppo..','.oppqqpppo..','.opppqpppo..','..opqqppo...','..oopppoo...','....oooo....','............'],
  map:['............','.rrrrrrrrrr.','.rsssrrrrtr.','.rrrsrrttrr.','.rrrssrtrrr.','.rruurssrrr.','.rruurrrsrr.','.rrrrrrrsrr.','.rttrrrrskr.','.rrttrrrrkr.','.rrrrrrrrrr.','............'],
  check:['............','..eeeeeeee..','..evvvvvve..','..eeeeeeee..','..effffeee..','..eeeeeeee..','..efffffee..','..eeeeeeee..','..eeekkkke..','..eeeeeeee..','..e.ee.ee...','............'],
  cap:['............','............','...kkkkkk...','..kkkeekkk..','.kkkeeeekkk.','.kkkkeekkkk.','.kkkkkkkkkk.','.eeeeeeeeeee','....eeeeeeee','............','............','............']};
const IPAL={a:'#7a4726',b:'#a8743c',c:'#c8d0d8',d:'#8a5a2c',e:'#f6f0dc',f:'#8a94a8',g:'#b0522a',h:'#f0c868',i:'#7a2a18',j:'#f0c040',k:'#b0202c',l:'#7a1420',m:'#8ab8d0',n:'#e0a050',o:'#7a8494',p:'#d0dae4',q:'#8a94a4',r:'#f0e0b0',s:'#c86a3a',t:'#5aa0c8',u:'#5a9a58',v:'#3a8a80'};
function icon(k){const c=el('canvas');c.width=c.height=12;const x=c.getContext('2d');(ICONS[k]||[]).forEach((r,j)=>[...r].forEach((q,i)=>{if(IPAL[q]){x.fillStyle=IPAL[q];x.fillRect(i,j,1,1)}}));return c}
