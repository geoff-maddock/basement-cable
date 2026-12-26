// Final Frontier: three episodes and a finale. One thing on screen at a time, no timers, no way to lose.
{
const $=i=>document.getElementById(i),root=document.documentElement,esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/&quot;(.*?)&quot;/g,'“$1”').replace(/'/g,'’');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const {nodes,chs,eps,ex,nv}=STORY,NUM=['','one','two','three'],epName=k=>k<4?'Episode '+NUM[k]:'The finale';
const ep=c=>chs[c-1].ep,eve=c=>!chs[c-1].n,lastPlot=k=>chs.findLastIndex(c=>c.ep===k&&c.n)+1;
// How things stand if an episode is started by itself, without playing the ones before it
const BASE={i_tea:1,ruth:3,dunn:3,ollo:3,pell:3,hask:3,keeper:2,endC:1,answered:1,gave:1,visD:1},DEF={1:{},2:BASE,3:{...BASE,qabo:1,i_coin:1,ruth:5,pell:5},4:{...BASE,qabo:1,i_coin:1,i_fork:1,i_tea:0,ostay:1,jstay:1,ruth:7,pell:7,dunn:5,ollo:6,hask:5}};
let opt={size:0,btn:1,stop:0,voice:1,speed:1,music:1,pos:'middle',move:1,name:'',...(o=>'btn'in o?o:{...o,size:0})(store.get('merrow-settings',{}))},s=store.get('merrow-save-2',null),ends=store.get('merrow-endings',[]);
if(typeof s?.five==='string')s.five={ch:5,snap:s.five}; // saves from before episode two existed
const cap=()=>'Captain'+(opt.name?' '+opt.name:''),tx=t=>esc(t.replace(/\[Captain\]/g,cap()));
// Everything he has seen so far, for the encyclopedia. It is kept even when an episode is started again.
const seen=new Set(store.get('merrow-seen',[])),note1=k=>{if(!seen.has(k)){seen.add(k);store.set('merrow-seen',[...seen])}};
// How things stand at the start of each later chapter, if he goes straight there. His own choices are used instead when they are still saved.
const START={2:{i_tea:1,ruth:1,keeper:1,answered:1},3:{i_tea:1,ruth:1,keeper:1,answered:1,ollo:1,wOllo:1},4:{i_tea:1,ruth:2,keeper:1,answered:1,ollo:1,wOllo:1,hask:4,gave:1},5:{i_tea:1,ruth:3,keeper:1,answered:1,ollo:2,wOllo:1,hask:4,gave:1,dunn:2,visD:1,pell:1,offgarden:1,offkitchen:1},6:{i_tea:1,ruth:4,keeper:1,answered:1,ollo:4,wOllo:1,hask:4,gave:1,dunn:2,visD:1,pell:2,offgarden:1,offkitchen:1,endC:1},8:{i_tea:1,ruth:7,keeper:1,answered:1,ollo:7,wOllo:1,hask:5,gave:1,dunn:6,visD:1,pell:6,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1},9:{i_tea:1,ruth:9,keeper:1,answered:1,ollo:8,wOllo:1,hask:5,gave:1,dunn:6,visD:1,pell:6,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1},10:{i_tea:1,ruth:10,keeper:1,answered:1,ollo:8,wOllo:1,hask:5,gave:1,dunn:6,visD:1,pell:6,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,i_coupon:1,tin:1},11:{i_tea:1,ruth:10,keeper:1,answered:1,ollo:8,wOllo:1,hask:5,gave:1,dunn:7,visD:1,pell:8,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,i_coupon:1,tin:1,qabo:1,qkind:1},13:{i_tea:1,ruth:13,keeper:1,answered:1,ollo:10,wOllo:1,hask:6,gave:1,dunn:11,visD:1,pell:10,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1},14:{i_tea:1,ruth:14,keeper:1,answered:1,ollo:14,wOllo:1,hask:6,gave:1,dunn:11,visD:1,pell:10,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1},15:{ruth:18,keeper:1,answered:1,ollo:14,wOllo:1,hask:6,gave:1,dunn:11,visD:1,pell:10,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1},16:{ruth:18,keeper:1,answered:1,ollo:16,wOllo:1,hask:6,gave:1,dunn:11,visD:1,pell:12,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1,ostay:1},18:{ruth:22,keeper:1,answered:1,ollo:19,wOllo:1,hask:7,gave:1,dunn:14,visD:1,pell:16,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1,ostay:1,jstay:1,g_wrench:1,g_scarf:1,g_badger:1,plain:1},19:{ruth:26,keeper:1,answered:1,ollo:19,wOllo:1,hask:8,gave:1,dunn:14,visD:1,pell:16,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1,ostay:1,jstay:1,g_wrench:1,g_scarf:1,g_badger:1,plain:1,i_mirror:1,quill:2,rcap:1},20:{ruth:26,keeper:1,answered:1,ollo:19,wOllo:1,hask:8,gave:1,dunn:14,visD:1,pell:17,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1,ostay:1,jstay:1,g_wrench:1,g_scarf:1,g_badger:1,plain:1,i_mirror:1,quill:2,rcap:1}};
const fresh=(k=1,c=0)=>({n:chs[(c||eps[k-1].ch)-1].start,i:0,v:c?{...(store.get('merrow-chapters',{})[c]||START[c])}:{...DEF[k],...store.get('merrow-carry',{})[k]},log:[],card:1,hist:[]});

// ---------- voice ----------
const au=new Audio();let run=0,urls={},wait={},lastSay=[];
window.VOICE=window.VOICE||{};
// In the one-file version each chapter's voices sit in the page as plain text, and are only unpacked when needed.
const load=c=>c>nv?Promise.resolve():wait[c]||($('voice'+c)?wait[c]=new Promise(r=>{Object.assign(VOICE,JSON.parse($('voice'+c).textContent));$('voice'+c).remove();r()}):(wait[c]=new Promise(r=>{const e=document.createElement('script');e.src='voice'+c+'.js';e.onload=r;e.onerror=()=>{delete wait[c];r()};document.head.append(e)})));
const url=id=>urls[id]||(VOICE[id]?urls[id]=URL.createObjectURL(new Blob([Uint8Array.from(atob(VOICE[id]),c=>c.charCodeAt(0))],{type:'audio/mpeg'})):null);
const hush=()=>{run++;au.pause();document.body.classList.remove('talk');SOUND.talk=false;document.querySelectorAll('.opt.on').forEach(e=>e.classList.remove('on'))};
// list: [{v:id, el?:element to light up while it is read, c?:the chapter it was recorded for, if that is not this one}]
async function say(list,extra){hush();lastSay=list;if(!opt.voice)return;const me=run,c=s?nodes[s.n].ch:0;await Promise.all([load(0),load(c||1),extra&&load(extra),...list.map(l=>l.c&&load(l.c))]);
 for(const l of list){if(me!==run)return;const u=url(l.v);if(!u)continue;l.el?.classList.add('on');document.body.classList.add('talk');SOUND.talk=true;
  await new Promise(r=>{au.onended=au.onerror=r;au.src=u;au.playbackRate=opt.speed?1:.8;au.preservesPitch=true;au.play().catch(r);const chk=setInterval(()=>{if(me!==run){clearInterval(chk);r()}},100);au.addEventListener('ended',()=>clearInterval(chk),{once:true})});
  l.el?.classList.remove('on');if(me!==run)return;document.body.classList.remove('talk');await new Promise(r=>setTimeout(r,260))}
 if(me===run)SOUND.talk=false}

// ---------- the main viewer ----------
let pic='',shown=0,spots=[],got=[];
const ITEMS=STORY.items,ch=()=>nodes[s.n].ch;
const scene=n=>{const k=n+(s?ch():'');if(k===pic)return false;pic=k;spots=[];$('cast').innerHTML='';call();ART.scene(n,$('scene'),{ch:s?ch():1,gold:s&&(s.v.endB||s.v.endC),morn:s?.v.fMorn});
 SOUND.room(ART.room(n)||'space');if(ART.room(n)&&s)SOUND.fx('door');$('tWhere').textContent=n==='map'?'All decks':ART.room(n)?ART.ROOMS[ART.room(n)]:PLACE[n]||'Deep space';return true};
const PLACE={spar:'Battle drill',star:'Near Merrow',keeper:'Near Merrow',keeper_free:'Near Hesper',shuttle:'Shuttlecraft Nansen',goose:'Battle drill',geese:'Battle drill',flare:'Near Merrow',gold:'Near Merrow',burst:'Near Merrow',ring:'Near Merrow',standoff:'Near Merrow',candlewick:'Near Candlewick',quillfight:'Near Candlewick',hesper:'Near Hesper',choir:'Near Hesper',sister:'Beside Hesper',two:'Beside Hesper',fleet:'Near Hesper',stand:'The ring at Hesper',relight:'The ring at Hesper',lamps:'The ring at Hesper',voyage:'Somewhere new'};
// Where everyone is when they are not in the room with you
const HOME={RUTH:'bridge',PELL:'bridge',DUNN:'garden',JOSIE:'garden',WICK:'garden',OLLO:'starlab',HASK:'hasker',MIRI:'hasker',QUILL:'quillroom',TALLOW:'market',WREN:'erebusroom',SOOL:'choirhall',KEEPER:'space',SISTER:'space'};
const home=w=>w==='RUTH'&&s.v.rcap?'erebusroom':(w==='RUTH'||w==='PELL')&&s.pic==='shuttle'?'cockpit':HOME[w];
// Gives the room somebody is calling from, or nothing if they are standing in front of you.
const calling=(w,at)=>{const st=s.st||{here:[],far:{}},room=ART.room(s.pic);if(at)return at===room?null:at;if(w in st.far)return st.far[w]||home(w);if(!room)return home(w);
 if(st.here.length?st.here.includes(w):room==='bridge'?w==='RUTH'&&!s.v.rcap||w==='PELL':room==='cabin'?w!=='HASK'&&w!=='MIRI':w!=='KEEPER'&&w!=='SISTER')return null;return home(w)===room?null:home(w)};
const call=(w,at,m=0)=>{const c=$('call'),k=w?w+at:'';if((c.dataset.k||'')===k){if(w)ART.mood(c.querySelector('.man'),m);return}c.dataset.k=k;$('view').classList.toggle('oncall',!!w);c.hidden=!w;
 if(w){c.innerHTML=`<div class="chan"><div class="bg">${at==='space'?'':`<img alt="" src="${PIX['r_'+at]}">`}</div>${ART.person(w,'spk',m)}<i class="scan"></i></div><b>${at==='space'?'Speaking in lights':esc(ART.ROOMS[at])}</b>`;SOUND.fx('call')}ART.fit()};
// Shows who is speaking: beside you in the room, or in a window on the main viewer. The last person who spoke stays in the picture.
function face(w,at,m=0){if(!s)return;ART.rank={RUTH:s.v.rcap,PELL:ch()===20,QUILL:s.v.qlit};const man=[...$('cast').children];
 const look=k=>$('view').dataset.look=k;if(!w||w==='N'){man.forEach(e=>e.classList.remove('spk'));call();look('');return}
 note1('who:'+w);at=calling(w,at);if(at){man.forEach(e=>e.classList.remove('spk'));look('');return call(w,at,m)}call();
 let e=man.find(e=>e.dataset.w===w);if(!e){let k=[0,1].find(k=>!spots[k]);if(k==null)k=spots[0]===s.last?1:0;man.find(e=>e.dataset.w===spots[k])?.remove();spots[k]=w;$('cast').insertAdjacentHTML('beforeend',ART.person(w,'at'+k,m));e=$('cast').lastElementChild}else ART.mood(e,m);look(spots.indexOf(w));
 [...$('cast').children].forEach(x=>x.classList.toggle('spk',x===e));s.last=w}
const nm=w=>w==='RUTH'&&s?.v.rcap?'Captain Okafor':w==='PELL'&&s&&nodes[s.n].ch>18?'First Officer Pell':ART.NAMES[w][0];
const status=()=>{$('tCap').textContent=opt.name?cap():'';if(!s||document.body.classList.contains('title'))return;$('tGoal').innerHTML=`<small>Your goal</small>${esc(STORY.goals[ch()-1])}`};
// A small note when something he chose changes how somebody feels about him
let liked={},tt=0;const LIKE={1:'approves',2:'really liked that',3:'will never forget that','-1':'was not happy with that'},toast=()=>{const k=Object.keys(liked).slice(0,3),e=$('toast');if(!k.length)return;e.innerHTML=k.map(w=>`<span><i class="av">${ART.face(w)}</i><b>${nm(w)}</b> ${LIKE[Math.max(-1,Math.min(3,liked[w]))]||''}</span>`).join('');liked={};SOUND.fx('like');clearTimeout(tt);tt=setTimeout(()=>e.innerHTML='',7000)};
const panel=(h,title,kind)=>{hush();document.body.className=title?'title':kind||'';$('panel').innerHTML=(got.length&&!title?`<div class="got">${got.map(k=>`<span>${ART.item(k)}<b>${esc(ITEMS[k].n)}</b> is yours now</span>`).join('')}</div>`:'')+h;got=[];status();shown=performance.now();delete root.dataset.mouse;mx=null;scrollTo(0,0);if(title){liked={};$('toast').innerHTML=''}else toast();ART.fit()};
// Very quick double presses are ignored, so a shaky press never skips a screen.
const press=(el,f)=>el.addEventListener('click',()=>{if(performance.now()-shown<300)return;SOUND.start();SOUND.fx('tap');f()});
const nextBtn=(label,f)=>{const b=document.createElement('button');b.className='next';b.textContent=label;press(b,f);$('panel').append(b);b.focus({preventScroll:true});return b};
const save=()=>store.set('merrow-save-2',s);
const snap=()=>JSON.stringify({n:s.n,i:s.i,v:s.v,lg:s.log.length,card:s.card,been:s.been,done:s.done,pic:s.pic,mus:s.mus,st:s.st,room:s.room,gift:s.gift,used:s.used,deep:s.deep});
const unsnap=(j,keep)=>{const h=JSON.parse(j);h.log=h.log||s.log.slice(0,h.lg);delete h.lg;pic='';return{...h,...keep}};
const mark=()=>{s.hist.push(snap());if(s.hist.length>60)s.hist.shift()};
const apply=fx=>fx.forEach(f=>{const m=f.match(/^(\w+)([+-]\d)$/),W=m&&m[1].toUpperCase();if(m&&ART.NAMES[W])liked[W]=(liked[W]||0)+ +m[2];m?s.v[m[1]]=Math.max(0,(s.v[m[1]]||0)+ +m[2]):s.v[f]=1;if(f.startsWith('i_')&&!m){got.push(f.slice(2));note1('item:'+f.slice(2))}});
const test=c=>c.split('&').every(test1),test1=c=>{const m=c.match(/^(!?)(\w+)(?:([<>])(\d))?$/),v=s.v[m[2]]||0;return m[3]?(m[3]==='>'?v>+m[4]:v<+m[4]):m[1]?!v:!!v};
// Some places have music of their own
const tune=k=>{const p=ART.room(s.pic)||s.pic,m=s.mus||'calm';SOUND.mood=k||(['market','hall','dock','candlewick'].includes(p)&&(m==='calm'||m==='joy')?'market':['inside','keeper','two','sister'].includes(p)&&(m==='wonder'||m==='calm')?'keeper':m)};
const curPic=()=>{const nd=nodes[s.n];if(nd.pic){s.pic=nd.pic;s.mus=nd.mus;s.st=nd.st}else if(nd.st)s.st=nd.st;s.pic=s.pic||'bridge';note1('pic:'+s.pic);return s.pic};
const go=n=>{if(s.room&&nodes[n].s[0].k==='hub'){const g=want(s.room);s.room=0;if(g)s.gift=g.id}s.n=n;s.i=0};

const tag=(w,at)=>{if(w==='N')return'';at=calling(w,at);return`<div class="who">${nm(w)}${at&&!['space','bridge','cockpit'].includes(at)?`<small>on a call from ${/^(The|Tamsin|Captain|Candle|Shuttlecraft)/.test(ART.ROOMS[at])?esc(ART.ROOMS[at]).replace(/^The/,'the'):(at==='garden'?'':'the ')+esc(ART.ROOMS[at]).toLowerCase()}</small>`:`<small>${esc(role(w))}</small>`}</div>`};
const role=w=>w==='RUTH'&&s?.v.rcap?'Captain of the Erebus':w==='PELL'&&ch()>18?'Helm and first officer':ART.NAMES[w][1];
function show(){
 for(;;){const st=nodes[s.n].s[s.i];if(!st)throw Error('story stops at '+s.n);if(s.gift||pausing())break;if(st.k==='go'){go(st.to);continue}if(st.k==='end'&&!opt.stop){s.n=chs[nodes[s.n].ch].start;s.i=0;s.card=1;continue}if(st.id==='note'&&!STORY.note){s.i++;continue}if(st.k==='fx'){apply(st.fx);s.i++;continue}if(st.if&&!test(st.if)){s.i++;continue}break}
 for(let c=1;c<=nodes[s.n].ch;c++)note1('ch:'+c);
 const nd=nodes[s.n],st=nd.s[s.i];if(scene(s.gift?s.pic:curPic())&&s.pic==='beam')SOUND.fx('beam');$('scene').classList.toggle('dark',s.n==='c2in2'&&s.i<6);if(s.pic==='burst'&&!s.gift)ART.blast(s.i);tune();save();load(nd.ch).then(()=>load(nd.ch+1));
 if(s.gift)return gift(STORY.gifts.find(g=>g.id===s.gift));
 if(s.card){const c=chs[nd.ch-1],e=eps[c.ep-1],first=e.ch===nd.ch;
  if(nd.ch===lastPlot(c.ep)&&s.five?.ch!==nd.ch)s.five={ch:nd.ch,snap:snap()};
  {const all=store.get('merrow-chapters',{});all[nd.ch]=s.v;store.set('merrow-chapters',all)}
  if(first&&c.ep>1){const all=store.get('merrow-carry',{});all[c.ep]=s.v;store.set('merrow-carry',all)}
  face();panel((first?`<p class="ep">${epName(c.ep)}<b>${esc(e.t)}</b></p>`:'')+`<h2 class="chn"><small>${c.n?'Chapter '+c.n:'Between episodes'}</small>${esc(c.t)}</h2>`,0,'chapter');nextBtn('Begin',()=>{mark();s.card=0;show()});const told=say([...(first?[{v:e.tv}]:[]),{v:c.tv}]),at=shown;
  // With the stops switched off, a chapter's title goes on by itself after a moment
  if(!opt.stop&&!first&&c.n)Promise.all([told,new Promise(r=>setTimeout(r,3500))]).then(()=>{if(shown===at&&s?.card&&$('sheet').hidden&&!document.hidden){s.card=0;show()}});return}
 if(pausing())return linger();
 if(st.k==='say'){face(st.w,st.at,st.m);panel(tag(st.w,st.at)+`<p>${tx(st.t)}</p>`,0,'say');nextBtn('Next',()=>{mark();s.i++;show()});say([{v:st.v}])}
 else if(st.k==='ask')ask(st);
 else if(st.k==='puz'){const[k,id]=st.id.split(':');k==='battle'?battle(STORY.battle[id]):k==='read'?read(STORY.seq[id]):k==='use'?use(STORY.uses[id]):k==='note'?letter():puz(k)}
 else if(st.k==='hub')hub(st);
 else if(st.k==='next')next(st);
 else if(st.k==='end'){face();panel(`<h2>End of chapter ${chs[nd.ch-1].n}</h2><p>${esc(st.t)}</p><p>This is a good place to stop. Or you can go on.</p>`);SOUND.fx('good');
  nextBtn('Go on to chapter '+chs[nd.ch].n,()=>{mark();s.n=chs[nd.ch].start;s.i=0;s.card=1;show()});
  const b=document.createElement('button');b.className='opt stop';b.style.cssText='max-width:460px;margin:14px auto 0';b.textContent='Stop for now';press(b,()=>{mark();s.n=chs[nd.ch].start;s.i=0;s.card=1;save();title(1)});$('panel').append(b);say([{v:st.v},{v:ex.stop.v}])}
 else fin(st)}

function ask(st){face();panel(`<h2>${tx(st.t)}</h2><div class="opts${st.o.length>2&&st.o.every(o=>o.t.length<34)?' tri':''}">${st.o.map(o=>`<button class="opt">${esc(o.t)}</button>`).join('')}</div>`);
 const b=[...$('panel').querySelectorAll('.opt')];b.forEach((e,k)=>press(e,()=>{const o=st.o[k];mark();apply(o.fx);s.log.push([ch(),st.t,o.t]);go(o.to);show()}));
 say([{v:st.v},...st.o.map((o,k)=>({v:o.v,el:b[k]}))])}

// ---------- puzzles: hints instead of failing ----------
function pick(q,pic,opts,right,h1,h2){face();let miss=0;
 panel(`<h2>${esc(ex[q].t)}</h2><div class="pic">${pic}</div><p class="hint" hidden></p><div class="trio">${opts.map(o=>`<button class="opt" aria-label="${o[1]}">${o[0]}</button>`).join('')}</div>`,0,'busy');
 const b=[...$('panel').querySelectorAll('.opt')];
 b.forEach((e,k)=>press(e,()=>{if(k===right){SOUND.fx('good');mark();s.i++;show();return}
  miss++;SOUND.fx('soft');e.disabled=true;const h=ex[miss>1?h2:h1],p=$('panel').querySelector('.hint');p.hidden=false;p.textContent='Ollo: '+h.t.replace(/'/g,'’');if(miss>1)b[right].classList.add('right');say([{v:h.v}])}));
 say([{v:ex[q].v}])}
const dots=n=>'<i class="dot"></i>'.repeat(n);
function puz(id){
 if(id==='signal')pick('signal_q',[5,4,3].map(n=>`<span class="grp">${dots(n)}</span>`).join('')+'<span class="grp q">?</span>',[[dots(4),'Four lights'],[dots(2),'Two lights'],[dots(6),'Six lights']],1,'signal_h1','signal_h2');
 if(id==='door')pick('door_q',`<span class="door">${ART.shape('b')}</span>`,[[ART.shape('a'),'Circle'],[ART.shape('c'),'Square'],[ART.shape('b'),'Triangle']],2,'door_h1','door_h2');
 if(id==='power'){face();const off={};let go=null;const T=[['garden','Garden lamps'],['kitchen','Kitchen'],['heat','Heating']];
  panel(`<h2>${esc(ex.power_q.t)}</h2><div class="meter" aria-hidden="true"><i></i><i></i></div><div class="trio sw">${T.map(t=>`<button class="opt" aria-pressed="false"><span>${t[1]}<small>is on</small></span></button>`).join('')}</div><div class="go" style="margin-top:18px"></div>`,0,'busy');
  const b=[...$('panel').querySelectorAll('.opt')],m=$('panel').querySelectorAll('.meter i');
  b.forEach((e,k)=>press(e,()=>{const t=T[k][0];off[t]?delete off[t]:off[t]=1;const n=Object.keys(off).length;SOUND.fx(off[t]?'good':'soft');
   b.forEach((x,j)=>{const o=!!off[T[j][0]];x.classList.toggle('off',o);x.setAttribute('aria-pressed',o);x.querySelector('small').textContent=o?'is OFF':'is on';x.disabled=n===2&&!o});m.forEach((x,j)=>x.classList.toggle('f',j<n));
   if(n===2&&!go){go=nextBtn('Send the power',()=>{mark();apply(Object.keys(off).map(x=>'off'+x));SOUND.fx('good');s.i++;show()});say([{v:ex.power_go.v}])}else if(n<2){go?.remove();go=null;hush()}}));
  say([{v:ex.power_q.v},...T.map((t,k)=>({v:ex['power_'+t[0]].v,el:b[k]}))])}}

// ---------- things you carry ----------
const own=()=>Object.keys(ITEMS).filter(k=>ITEMS[k].k==='c'?s.v['i_'+k]||k==='lamp':s.v['i_'+k]||STORY.always.includes(k)),has=k=>own().includes(k),lose=l=>(l||[]).forEach(k=>s.v['i_'+k]=0);
const want=room=>STORY.gifts.find(g=>g.room===room&&!s.v[g.id]);
const card=(k,x='')=>`<button class="opt card${x}" data-i="${k}">${ART.item(k)}<span>${esc(ITEMS[k].n)}</span></button>`;
const shelves=(x)=>{const o=own();return[['c','Your pockets'],['s','Ship’s stores']].map(([k,t])=>[t,o.filter(i=>ITEMS[i].k===k)]).filter(a=>a[1].length).map(([t,l])=>`<div class="shelf"><h3>${t}</h3><div class="cards">${l.map(i=>card(i,x)).join('')}</div></div>`).join('')};
// Choose one thing, or one and then another. A wrong pick only gets a remark, and after two of them the right things light up.
function choosing(u,no,then,skip){const sel=[];let miss=0;face(u.ask.w);panel(tag(u.ask.w)+`<p class="ask">${tx(u.ask.t)}</p><p class="hint" hidden></p><div class="shelves" style="--a:${Math.max(2,own().filter(i=>ITEMS[i].k==='c').length)}fr;--b:${own().filter(i=>ITEMS[i].k==='s').length}fr">${shelves()}</div>${skip?'<div class="row"><button class="plain" id="skip">Nothing just now</button></div>':''}`,0,'busy');
 const p=$('panel').querySelector('.hint'),b=[...$('panel').querySelectorAll('.card')],tell=l=>{p.hidden=false;p.innerHTML=(l.w==='N'?'':`<b>${nm(l.w)}:</b> `)+tx(l.t);say([{v:l.v}])},glow=()=>b.forEach(e=>u.need.includes(e.dataset.i)&&e.classList.add('right'));
 b.forEach(e=>press(e,()=>{const k=e.dataset.i;if(sel.includes(k))return;
  if(u.need.includes(k)){sel.push(k);e.classList.add('sel');SOUND.fx(sel.length===u.need.length?'good':'tap');if(sel.length===u.need.length)return then();tell(ex.use_one);return}
  miss++;SOUND.fx('soft');e.disabled=true;if(miss>1)glow();tell(miss===2&&u.hint?.t?u.hint:no(k)||(miss>1?ex.use_look:ex.use_no))}));
 if(skip)press($('skip'),skip);say([{v:u.ask.v}])}
const joined=l=>`<div class="join">${l.map(k=>`<span>${ART.item(k)}<b>${esc(ITEMS[k].n)}</b></span>`).join('<i>+</i>')}</div>`;
function use(u){u.need.forEach(k=>{if(!has(k))s.v['i_'+k]=1});choosing(u,k=>u.no?.[k],()=>{mark();lose(u.lose);s.i++;if(u.need.length<2)return show();face();panel(joined(u.need));nextBtn('Next',show)})}
// On an evening aboard, the right thing for the right person. It can wait, and it can be skipped.
function gift(g){const off=()=>{mark();s.gift=0;show()};if(!g||!g.need.every(has)){if(!g)return off();face(g.ask.w);panel(tag(g.ask.w)+`<p>${tx(g.ask.t)}</p>`,0,'say');nextBtn('Next',off);return say([{v:g.ask.v}])}
 choosing({...g,hint:0},()=>g.no,()=>{mark();s.v[g.id]=1;s.gift=0;lose(g.lose);apply([g.fx]);s.log.push([ch(),0,`You gave ${ART.NAMES[g.to][0]} the ${g.need.map(k=>ITEMS[k].n.toLowerCase()).join(' and the ')}.`]);if(g.get)apply(['i_'+g.get]);face(g.ok.w);panel(tag(g.ok.w)+`<p>${tx(g.ok.t)}</p>`,0,'say');nextBtn('Next',show);say([{v:g.ok.v}])},off)}
// The words from the family, at the very end. They are in message.json.
function letter(){const m=STORY.note;face();panel(`<h2>A message for ${esc(cap())}</h2>${m.text.split(/\n+/).map(t=>`<p>${tx(t)}</p>`).join('')}${m.from?`<p class="from">${esc(m.from)}</p>`:''}`);SOUND.fx('good');nextBtn('Next',()=>{mark();s.i++;show()});say([{v:m.v}])}

// Three rounds of looking closely. Nothing can be lost: a wrong pick only gets a remark, and changes one line afterwards.
function read(c){let k=0,good=0;const LAN={bright:'Her lantern is bright.',flicker:'Her lantern is flickering.',low:'Her lantern is burning low.'},gate=c.kind==='gate';
 const line=l=>tag(l.w)+`<p>${tx(l.t)}</p>`;
 const ask=()=>{const q=c.rounds[k];face(q.say.w);panel(line(q.say)+(gate?'':`<div class="tell">${ART.lantern(q.pic)}<b>${LAN[q.pic]}</b></div>`)+`<p class="hint">${esc(c.rule.t)}</p><div class="trio">${c.opts.map((o,j)=>`<button class="opt">${gate?ART.gate(q.pic[j]):''}<span>${esc(o.t)}</span></button>`).join('')}</div>`,0,'busy');
  const b=[...$('panel').querySelectorAll('.opt')];b.forEach((e,j)=>press(e,()=>{const ok=j===q.right,l=ok?q.yes:q.no;good+=ok;SOUND.fx(ok?'good':'soft');face(l.w);panel(line(l),0,'say');
   nextBtn('Next',()=>{if(++k<c.rounds.length)return ask();mark();s.v.deal=good>1?1:0;s.i++;show()});say([{v:l.v}])}));
  say([{v:q.say.v},...(k?[]:[{v:c.rule.v}]),...c.opts.map((o,j)=>({v:o.v,el:b[j]}))])};ask()}

// ---------- the end ----------
const FEEL={PELL:['pell','Thinks you’re the best captain in the whole service, and would fly into anything if you asked.','Has written your name in the front of her rule book.','Likes you a lot, and is still a little nervous of you.'],RUTH:['ruth','Would follow you anywhere, and doesn’t mind who knows it.','Trusts you, and is proud to serve with you.','Thinks you’ll do. She’s keeping an eye on you.'],DUNN:['dunn','Named his best tomato after you, and saves you a seat by the engine.','Has started to pour your tea without asking.','Says you’re all right, for somebody with a clean uniform.'],OLLO:['ollo','Tells everyone that you’re a genius, and then sings about it.','Counts you as part of his choir.','Has a great many more things to show you.'],HASK:['hask','Has closed the book on you. You are a friend of the Corrin.','Has written your name in ink.','Respects you. For Hask, that is a lot.'],KEEPER:['keeper','Has never had a friend like you, in eight hundred years.','Will always remember your kindness.','Remembers that you came.']},feel=w=>FEEL[w][petals(w)>3?1:petals(w)>2?2:3],CORE=Object.keys(FEEL);
const crew=(f,who=CORE)=>`<ul class="crew">${who.map(w=>`<li>${ART.face(w)}<span><b>${nm(w)}</b>${f(w)}</span></li>`).join('')}</ul>`;
// Five petals show how warmly someone feels about the captain.
const petals=w=>{const v=s.v[FEEL[w][0]]||0;return 1+(v>0)+(v>2)+(v>5)+(v>9)},pet=w=>!FEEL[w]?'':`<span class="pet" role="img" aria-label="${petals(w)} of 5 petals"><svg viewBox="4 4 52 52">${ART.clasp(petals(w),30,31,1.15)}</svg></span>`;
const wide=(t,f)=>{const b=document.createElement('button');b.className='opt mid';b.textContent=t;press(b,f);$('panel').append(b);return b};
function fin(st){face();s.done=1;const k=ep(nodes[s.n].ch),E=eps[k-1].ends,e=E.find(x=>s.v[x[0]]);if(e&&!ends.includes(e[0])){ends.push(e[0]);store.set('merrow-endings',ends)}save();
 const last=k===4,road=last?eps.map(p=>[p.t,p.ends.find(x=>s.v[x[0]])?.[1]]).filter(x=>x[1]):[];
 panel(`<h2>${last?'The End':'End of '+epName(k).toLowerCase()}</h2><p>${esc(st.t)} Thank you, ${esc(cap())}.</p>${last?`<h3>The voyage of the Larkspur</h3><ul class="did">${road.map(x=>`<li>${esc(x[0])}: <b>${esc(x[1])}</b></li>`).join('')}</ul>`:`<p>Your ending: <b>${e?esc(e[1]):''}</b></p>`}<h2 style="font-size:1.1em">What your crew thinks of you</h2>${crew(w=>feel(w)+pet(w))}<p>There are three endings.</p><div class="ends">${E.map(x=>`<span class="${ends.includes(x[0])?'got':''}">${ends.includes(x[0])?'✓ '+esc(x[1]):'Not seen yet'}</span>`).join('')}</div>`);
 if(!last)nextBtn('Go on: walk around the ship',()=>{mark();s.done=0;s.n=chs[nodes[s.n].ch].start;s.i=0;s.card=1;show()});
 if(s.five&&ep(s.five.ch)===k)wide('Try a different ending',()=>{const five=s.five;s=unsnap(five.snap,{hist:[],five});s.done=0;show()});
 (last?nextBtn:wide)('Back to the start',()=>title());say([{v:st.v},...(last?[{v:ex.end.v}]:[])])}

// ---------- walking around the ship ----------
// An evening is only so long. It is counted in lamps: looking in on a room takes one, and staying for the long talk (or the battle drill) takes two more.
// There are lamps enough to look in everywhere and stay in three places. Giving somebody an item takes no time.
// Room: [the line before which he can leave, what staying is called, what he says when he goes]
const LOOK={gal:[5,'Stay, and give them a ruling','“I’ll leave you two to settle it.”'],eng:[5,'Stay for the lesson','“Carry on, both of you.”'],lab:[1,'Stay, and ask about the Long Evening','“Good night, Lieutenant. Happy Long Evening.”'],bay:[3,'Stay, and ask how she’s doing','“Fine flying, Ensign. Carry on.”'],cab:[4,'Stay on the line for the third topic','“Let’s save the third for next time.”'],loo:[2,'Sit down, and ask about the radio','“I’ll leave you in peace, Commander.”'],dri:[3,'Run the drill','“Not tonight. Well done, everyone.”'],
 f1:[3,'Stay, and hear what’s on Pell’s mind','“I’ll leave you two to your stories.”'],f2:[2,'Stay, and keep him company','“Carry on, Chief. Carry on, Wick.”'],f3:[1,'Stay, and ask what they mean by coming','“We’ll talk about it soon, Lieutenant.”'],f4:[3,'Stay for her real question','“It’s the size of an apple, Miri. It doesn’t bite.”'],f5:[3,'Stay, and listen to it with her','“Tell me in the morning, Commander.”'],f6:[2,'Run the drill','“Not tonight, Ensign.”'],
 j1:[2,'Stay, and ask how he’s settling in','“It’s good to have you aboard, Captain.”'],j2:[2,'Stay, and hear what’s on her mind','“I’m glad to hear it, Josie.”'],j3:[5,'Stay, and hear the matter they can’t settle','“Good night, both of you.”'],j4:[2,'Stay, and ask what she’s thinking about','“She looks good as new, Ensign.”'],j5:[2,'Stay on the line with her','“Tell Miri that I’m coming for that cake.”'],j6:[1,'“What’s in the letter?”','“Good night, Commander.”'],j7:[2,'Run the drill','“We’ll be ready, Ensign.”']},STAY=2;
const hubOf=c=>Object.keys(nodes).find(n=>nodes[n].ch===c&&nodes[n].s[0].k==='hub'),roomsOf=h=>nodes[h].s[0].o.filter(o=>!o.end),lamps=h=>roomsOf(h).length+6,left=h=>Math.max(0,lamps(h)-(s.used?.[h]||0)),spend=(h,n)=>{s.used={...s.used,[h]:(s.used?.[h]||0)+n}},stayed=r=>(s.deep||[]).includes(r);
const pausing=()=>!!s.room&&s.n===s.room&&!!LOOK[s.room]&&s.i===LOOK[s.room][0]&&!stayed(s.room);
const lampRow=(h,t)=>`<div class="eve"><span class="lamps" role="img" aria-label="${left(h)} of ${lamps(h)} lamps left this evening">${Array.from({length:lamps(h)},(_,i)=>`<i class="${i<left(h)?'f':''}"></i>`).join('')}</span><small>${t}</small></div>`;
// He has looked in. Now he can stay, or go on to somebody else.
function linger(){const r=s.room,h=hubOf(ch()),[,stay,bye]=LOOK[r],can=left(h)>=STAY,leave=()=>{mark();go(h);show()};face();
 panel(`<h2>${can?'Will you stay a while?':'It’s getting late. You can’t stay long.'}</h2>${lampRow(h,can?'Staying takes two lamps of your evening.':'Staying takes two lamps.')}${can?`<div class="opts"><button class="opt">${stay}</button><button class="opt">${bye}</button></div>`:''}`);
 if(!can)return void(nextBtn(bye,leave),say([]));const b=$('panel').querySelectorAll('.opt');press(b[0],()=>{mark();spend(h,STAY);s.deep=[...(s.deep||[]),r];show()});press(b[1],leave);say([])}
function hub(st){face();const h=s.n,rooms=st.o.filter(o=>!o.end),out=st.o.find(o=>o.end),been=s.been||(s.been=[]),some=rooms.some(o=>been.includes(o.to)),n=left(h),ready=o=>{const g=been.includes(o.to)&&want(o.to);return g?g.need.every(has)?2:1:0},shut=o=>ready(o)<2&&(been.includes(o.to)?stayed(o.to)||!LOOK[o.to]||n<STAY:n<1);
 panel(`<h2>${n||rooms.some(o=>!shut(o))?esc(ex.deck_q.t):'The evening is over.'}</h2>${lampRow(h,n?'Looking in takes one lamp. Staying takes two more.':'Your lamps are out for tonight.')}<div class="deck">${rooms.map(o=>{const b=been.includes(o.to),y=ready(o),P=nodes[o.to].pic;return`<button class="room${b?' been':''}${y>1?' ready':''}"${shut(o)?' disabled':''}><span class="faces" style="background-image:url('${PIX['r_'+(ART.room(P)||'bridge')]}')">${o.who.map(w=>ART.face(w)).join('')}</span><b>${esc(o.t)}</b><small>${y?esc(want(o.to).hint):b?stayed(o.to)?'✓ You stayed':'✓ Looked in':n<1?'No time tonight':o.who[0]==='HASK'?'A call from Hask':o.who.map(w=>ART.NAMES[w][0].split(' ').pop()).join(' and ')}</small></button>`}).join('')}</div>`,0,'hub');
 $('panel').querySelectorAll('.room').forEach((e,k)=>press(e,()=>{const o=rooms[k],back=ready(o)>1;if(shut(o))return;mark();if(back){const nd=nodes[o.to];s.gift=want(o.to).id;s.pic=nd.pic;s.mus=nd.mus;s.st=nd.st;return show()}const again=been.includes(o.to);if(!again){been.push(o.to);spend(h,1)}s.room=o.to;s.n=o.to;s.i=again&&LOOK[o.to]?LOOK[o.to][0]:0;show()}));
 const b=nextBtn(out.t,()=>{mark();s.room=0;s.n=out.to;s.i=0;show()});$('panel').querySelector('.deck').append(b);b.blur();say(some?[]:[{v:ex.deck_q.v}]);}
function next(st){face();s.done=1;save();const c=nodes[s.n].ch,k=ep(c)+1,home=Object.keys(nodes).find(n=>nodes[n].ch===c&&nodes[n].s[0].k==='hub');
 panel(`<h2>To be continued</h2><p>${esc(st.t)}</p><h2 style="font-size:1.1em">How your crew feels about you</h2>${crew(w=>feel(w)+pet(w))}`);
 nextBtn(epName(k)+': '+eps[k-1].t,()=>{mark();s.done=0;s.n=chs[eps[k-1].ch-1].start;s.i=0;s.card=1;show()});if(left(home)>0||roomsOf(home).some(o=>(s.been||[]).includes(o.to)&&want(o.to)?.need.every(has)))wide('Keep walking around the ship',()=>{mark();s.done=0;s.n=home;s.i=0;show()});wide('Stop for now',()=>{s.done=0;s.n=chs[eps[k-1].ch-1].start;s.i=0;s.card=1;save();title(1)});say([{v:st.v}])}

// ---------- turn-based ship battle ----------
// The other ship always shows what it is about to do. One order a turn. If the Larkspur runs out of hull, Dunn patches her and the fight goes on.
// What each fight does, says and allows is in sequences.json.
// Shots, shields and shaking on the main viewer
const fight=(k,big,held)=>{if(!k)return;const f=$('fx'),v=$('view').getBoundingClientRect(),at=q=>{const e=[...document.querySelectorAll('#scene '+q)].pop()?.getBoundingClientRect();return e?[e.x+e.width/2-v.x,e.y+e.height/2-v.y]:[v.width/2,v.height*.45]},a=at('.us'),t=at('.them'),duel=!!document.querySelector('#scene .them'),e=document.createElement('div');
 if(duel){const[p,q]=k==='us'?[a,t]:[t,a],dx=q[0]-p[0],dy=q[1]-p[1];e.innerHTML=`<i class="bolt ${k}" style="left:${p[0]}px;top:${p[1]}px;--l:${Math.hypot(dx,dy)}px;--a:${Math.atan2(dy,dx)}rad"></i><i class="${held?'shield':'boom'} ${k}" style="left:${q[0]}px;top:${q[1]}px"></i>`}else e.innerHTML=`<i class="wave ${k}" style="left:${t[0]}px;top:${t[1]}px"></i>`;
 f.append(e);setTimeout(()=>e.remove(),1500);if(k==='them'&&!held){$('scene').animate?.(root.dataset.still==null?[{transform:'none'},{transform:`translate(${big?14:7}px,-${big?9:4}px)`},{transform:`translate(-${big?12:6}px,5px)`},{transform:'none'}]:[],{duration:big?650:380,delay:350})}};
function battle(C){tune('battle');const PLAN=C.plan,WHAT=C.what,L=k=>C.lines[k]||ex[k],F=C.fire||['Fire','Does'],can=w=>!B.used[w]&&(C.all||petals(w)>1),B={me:5,it:C.hp,turn:0,used:{},weak:0,note:L('b_start')},name=w=>C.names?.[w]||nm(w);
 const pips=(n,m,c)=>`<span class="pips ${c}" role="img" aria-label="${n} of ${m}">${Array.from({length:m},(_,i)=>`<i class="${i<n?'f':''}"></i>`).join('')}</span>`;
 const draw=(spoken,help)=>{face(B.note.w);const now=PLAN[B.turn%PLAN.length];
  panel(`<div class="bars"><div><b>Larkspur</b>${pips(B.me,5,'us')}</div><div><b>${C.foe}</b>${pips(B.it,C.hp,'them')}</div></div>${help?'':`<p class="note"><b>${nm(B.note.w)}:</b> ${esc(B.note.t)}</p>`}<p class="hint">${WHAT[now]}</p><div class="duo"></div>`,0,'busy');
  const box=$('panel').querySelector('.duo'),add=(t,d,f,off)=>{const b=document.createElement('button');b.className='opt';b.innerHTML=`${t}<small>${d}</small>`;b.disabled=!!off;press(b,f);box.append(b)};
  if(help){for(const w in C.help)add(name(w),B.used[w]?'Already helped':can(w)?C.help[w][0]:'Does not know you well enough yet',()=>go(w),!can(w));add('Back','Choose another order',()=>draw([]))}
  else{add(F[0],now==='rest'?(F[1]==='Does'?'Counts for two now':F[1]+' counts for two now'):F[1]==='Does'?'Does one':'Moves it by one',()=>go('fire'));add('Brace','Blocks everything this turn',()=>go('brace'));add('Repair','Mends one',()=>go('fix'),B.me===5);add(C.all?'Call on your friends':'Call on the crew','Each can help once',()=>draw([],1),!Object.keys(C.help).some(can))}
  say(spoken.map(x=>({v:x.v})))};
 const go=o=>{const now=PLAN[B.turn%PLAN.length],out=[],kind=C.help[o]?.[1];let safe=o==='brace'||kind==='guard'||kind==='dodge',hit=0;
  if(o==='fire'){hit=(now==='rest'?2:1)+B.weak;B.weak=0;out.push(hit>1?L('b_fire2'):L('b_fire'))}
  if(o==='fix')B.me=Math.min(5,B.me+1);
  if(kind){B.used[o]=1;out.push(L('b_'+o));if(kind==='guard')hit=1;if(kind==='dodge')hit=2;if(kind==='fix')B.me=Math.min(5,B.me+2);if(kind==='aim')B.weak=2}
  B.it=Math.max(0,B.it-hit);SOUND.fx(hit?'shot':'tap');fight(hit?'us':'');
  if(!B.it){mark();panel(`<div class="bars"><div><b>Larkspur</b>${pips(B.me,5,'us')}</div><div><b>${C.foe}</b>${pips(0,C.hp,'them')}</div></div><h2>${C.all?'You held it!':'You won!'}</h2><p>${esc(L('b_win').t)}</p>`);SOUND.fx('good');nextBtn('Next',()=>{s.i++;show()});say([...out,L('b_win')].map(x=>({v:x.v})));return}
  const dmg=safe?0:now==='peck'?1:now==='blast'?3:0;
  if(dmg){B.me=Math.max(0,B.me-dmg);SOUND.fx('hit');fight('them',dmg>1);out.push(dmg>1?L('b_big'):L('b_hurt'))}else if(safe&&(now==='peck'||now==='blast')){SOUND.fx('shield');fight('them',0,1);if(o==='brace')out.push(L('b_brace'))}else if(o==='brace')out.push(now==='peck'||now==='blast'?L('b_brace'):L('b_miss'));
  if(!B.me){B.me=4;out.push(L('b_save'))}
  B.turn++;B.note=out.at(-1)||L('b_'+PLAN[B.turn%PLAN.length]);const warn=L('b_'+PLAN[B.turn%PLAN.length]);draw(out.includes(warn)||B.note===warn?[...out,...(out.includes(warn)?[]:[warn])]:[...out,warn])};
 draw([L('b_start'),L('b_'+PLAN[0])])}

// ---------- title and story so far ----------
const recapSteps=()=>{const c=nodes[s.n].ch,r=[];for(const n in nodes){const k=nodes[n].ch;if(k<c)nodes[n].s.forEach(x=>(x.k==='fin'||x.k==='end'&&ep(k)===ep(c)&&!eve(c))&&r.push({...x,c:k}))}return r};
const going=()=>s&&!(s.done&&ep(ch())===4)&&(s.hist.length||s.i||s.n!=='c1');
// The opening titles. They can be skipped with any key or click.
const opening=then=>()=>{hush();document.body.className='title film';$('panel').innerHTML='';call();$('cast').innerHTML='';pic='';INTRO.play({cap:cap(),text:k=>ex['intro_'+k].t,voice:opt.voice?async k=>{await load(0);return url(ex['intro_'+k].v)}:null,rate:opt.speed?1:.85,still:root.dataset.still!=null||matchMedia('(prefers-reduced-motion:reduce)').matches},then)};
function title(bye){hush();{const k=s;s=null;pic='';scene('title');s=k}SOUND.mood='title';SOUND.room('space');spots=[];$('cast').innerHTML='';call();const on=going(),e=on&&eps[ep(nodes[s.n].ch)-1];
 panel(`<h1 class="logo">${LOGO}</h1><p>${bye?'Your place is saved. See you soon, '+esc(cap())+'.':on?`Welcome back, ${esc(cap())}.<br>${epName(eps.indexOf(e)+1)}: ${esc(e.t)}`:'You are the captain. Take all the time you need.'}</p>`,1);
 nextBtn(on?'Continue':'Start the story',()=>{if(on)return resume();naming(opening(()=>{s=fresh();show()}))});
 const r=document.createElement('div');r.className='row';r.innerHTML='<button class="plain" id="pick">Choose an episode</button><button class="plain" id="replay">Watch the opening</button><button class="plain" id="tset">Settings</button>';$('panel').append(r);press($('tset'),settings);press($('pick'),choose);press($('replay'),opening(()=>title(bye)))}
const NAME='<input id="cname" type="text" maxlength="18" autocomplete="off" spellcheck="false" aria-label="Your name">',keepName=v=>{opt.name=v.replace(/^\s*captain\s+/i,'').replace(/[\[\]<>]/g,'').trim().slice(0,18);store.set('merrow-settings',opt);status()};
function naming(then){panel(`<h2>What’s your name, Captain?</h2><p>The crew will use it. You can also leave it empty.</p><label class="name"><b>Captain</b>${NAME}</label>`,1);const i=$('cname');i.value=opt.name;const f=()=>{keepName(i.value);then()},b=nextBtn('That’s me',f);i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();b.click()}};i.focus({preventScroll:true});SOUND.start();say([{v:ex.name_q.v}])}
// Any episode can be played by itself. If the ones before it were played, their choices still count.
function choose(){panel(`<h2>Choose an episode</h2><div class="opts">${eps.map((e,k)=>`<button class="opt">${epName(k+1)}: ${esc(e.t)}${e.ends.some(x=>ends.includes(x[0]))?'<small>✓ Finished</small>':''}</button>`).join('')}</div>`,1);
 $('panel').querySelectorAll('.opt').forEach((b,k)=>press(b,()=>chapters(k+1)));
 const r=document.createElement('div');r.className='row';r.innerHTML='<button class="plain">Back</button>';$('panel').append(r);press(r.firstChild,()=>title())}
// Any chapter can be started too, so a lost place costs him very little.
function chapters(k){const L=chs.map((c,i)=>({...c,c:i+1})).filter(c=>c.ep===k),nmc=c=>(c.n?'Chapter '+c.n+': ':'')+c.t;
 const from=c=>{const go=()=>{const f=()=>{s=fresh(k,c?.c);show()};c&&opt.name?f():naming(f)};if(!going())return go();
  panel(`<h2>${c?`Go to ${esc(nmc(c).replace(/^C/,'c'))}?`:`Start ${epName(k).toLowerCase()} from the beginning?`}</h2><p>You will lose your place in ${esc(eps[ep(ch())-1].t)}.</p>`,1);nextBtn('No, keep my place',()=>title());const y=document.createElement('div');y.className='row';y.innerHTML='<button class="plain" id="yes">Yes, start it</button>';$('panel').append(y);press($('yes'),go)};
 panel(`<h2>${epName(k)}: ${esc(eps[k-1].t)}</h2>`,1);nextBtn('From the beginning',()=>from());
 const d=document.createElement('div');d.innerHTML=`<p class="or">Or go to a chapter:</p><div class="opts two">${L.slice(1).map(c=>`<button class="opt">${esc(nmc(c))}</button>`).join('')}</div><div class="row"><button class="plain">Back</button></div>`;$('panel').append(d);
 d.querySelectorAll('.opt').forEach((b,i)=>press(b,()=>from(L[i+1])));press(d.querySelector('.plain'),choose)}
function resume(){const r=recapSteps();if(!r.length&&s.card)return show();scene(s.gift?s.pic:curPic());tune();const last=r.at(-1);
 panel(`<h2>The story so far</h2><p>${esc(last?last.t:ex.new.t)}</p>`);nextBtn('Next',show);say([{v:ex.sofar.v},last?{v:last.v,c:last.c}:{v:ex.new.v}])}

// ---------- sheets ----------
let back=null;
const sheet=(h,f)=>{hush();if($('sheet').hidden)back=document.activeElement;$('sheet').innerHTML='<div>'+h+'</div>';$('sheet').hidden=false;$('sheet').scrollTop=0;const b=document.createElement('button');b.className='next';b.textContent=document.body.classList.contains('title')?'Done':'Back to the story';b.onclick=()=>{hush();$('sheet').hidden=true;SOUND.fx('tap');back?.focus?.({preventScroll:true})};$('sheet').firstChild.append(b);b.focus({preventScroll:true});f?.()};
// Who you have met, and from which chapter their full story can be read without giving anything away
const MET={RUTH:[1,1],DUNN:[1,1],OLLO:[1,1],PELL:[1,1],HASK:[3,4],KEEPER:[2,5],TALLOW:[7,10],QUILL:[7,8],JOSIE:[8,9],WICK:[7,11],WREN:[12,15],SOOL:[13,16],SISTER:[14,18]},open=w=>nodes[s.n].ch>=MET[w][1];
function file(w,from=()=>sofar('crew')){const c=STORY.crew[w],now=c.now.filter(x=>nodes[s.n].ch>x.ch).at(-1),ties=Object.keys(c.ties).filter(open);
 sheet(`<div class="filehead">${ART.face(w)}<div><h2>${esc(c.name)}</h2><p>${esc(c.role)}</p>${pet(w)}</div></div><p>${esc(c.nature.t)}</p><h3>The past</h3><p>${esc(c.past.t)}</p><h3>What ${{KEEPER:'it',DUNN:'he',OLLO:'he',QUILL:'he',WREN:'he',WICK:'it',SOOL:'Sool'}[w]||'she'} wants</h3><p>${esc(c.wants.t)}</p>${now?`<h3>Lately</h3><p>${esc(now.t)}</p>`:''}${ties.length?'<h3>The others</h3>':''}${ties.map(o=>`<p><b>${ART.NAMES[o][0]}.</b> ${esc(c.ties[o].t)}</p>`).join('')}<button class="next" id="fback" style="margin-bottom:16px">Back</button>`,()=>{$('fback').onclick=()=>{SOUND.fx('tap');from()};$('fback').focus({preventScroll:true})});
 say([c.nature,c.past,c.wants,...(now?[now]:[]),...ties.map(o=>c.ties[o])].map(x=>({v:x.v})),nv)}
const tabs=(l,on)=>`<div class="tabs">${l.map(([k,t])=>`<button data-t="${k}" aria-pressed="${k===on}">${t}</button>`).join('')}</div>`,tabbed=f=>$('sheet').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{SOUND.fx('tap');f(b.dataset.t)});
// The captain's log: the story so far, every choice he made, and how the crew feels about him
function sofar(t='story'){const r=recapSteps(),c=ch(),T=[['story','The story so far'],['did','What you chose'],['crew','Your crew']];
 let h='';if(t==='story')h=(r.length?r:[ex.new]).map(x=>`<p>${tx(x.t)}</p>`).join('');
 if(t==='did'){const g={};s.log.forEach(l=>(g[l[0]]=g[l[0]]||[]).push(l));const k=Object.keys(g).reverse();h=k.length?k.map(k=>`<h3>${chs[k-1].n?epName(chs[k-1].ep)+', chapter '+chs[k-1].n+': ':''}${esc(chs[k-1].t)}</h3><ul class="did">${g[k].map(l=>`<li>${l[1]?`<i>${tx(l[1])}</i>`:''}<b>${tx(l[2])}</b></li>`).join('')}</ul>`).join(''):'<p>You haven’t had to choose anything yet.</p>'}
 if(t==='crew')h=`<p>Gold petals show how warmly they feel about you.</p>${crew(w=>`<em>${esc(ART.NAMES[w][1])}</em>`+(FEEL[w]?feel(w)+pet(w):'')+(open(w)?`<button class="file" data-w="${w}">Read more<span class="sr"> about ${ART.NAMES[w][0]}</span></button>`:''),Object.keys(MET).filter(w=>c>=MET[w][0]))}`;
 sheet(`<h2>${opt.name?esc(cap())+'’s log':'Captain’s log'}</h2>${tabs(T,t)}<div class="pg">${h}</div>`,()=>{tabbed(sofar);$('sheet').querySelectorAll('.file').forEach(b=>b.onclick=()=>{SOUND.fx('tap');file(b.dataset.w)})});
 say(t==='story'?[{v:ex.sofar.v},...(r.length?r.slice(-3):[ex.new]).map(x=>({v:x.v,c:x.c}))]:[])}
// Everything in his pockets and in the ship's stores
function bag(k){const it=ITEMS[k];sheet(`<h2>Items</h2>${it?`<div class="look">${ART.item(k)}<div><h3>${esc(it.n)}</h3><p>${esc(it.d)}</p></div></div>`:'<p>Choose one to look at it. When you need one of them in the story, you’ll be asked.</p>'}<div class="shelves">${shelves()}</div>`,()=>$('sheet').querySelectorAll('.card').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.i===k);b.onclick=()=>{SOUND.fx('tap');bag(b.dataset.i)}}));say([{v:it?it.v:ex.items_q.v}],nv)}
// The encyclopedia. Things he has not come across yet are only shown as gaps to fill.
const COD=[...STORY.codex,...Object.entries(ITEMS).map(([k,i])=>({id:'i_'+k,cat:'Items',n:i.n,img:'i_'+k,see:STORY.always.includes(k)?['ch:1']:['item:'+k],t:i.d,v:i.v}))],found=c=>c.see.some(k=>seen.has(k)),CATS=[...new Set(COD.map(c=>c.cat))],SPOIL={p_WREN:15};
// The galaxy map, the last tab of the encyclopedia. map.js holds the places and draws them; only what he has seen is on it.
const ctabs=on=>tabs([...CATS.map(k=>[k,k]),...(window.MAP?[['Map','Galaxy map']]:[])],on),mapPics={};
const mapState=()=>{const been=k=>seen.has(k),c=s?ch():0,n=s?s.n:'',v=s?s.v:{};return{been,ch:c,
 m:c>5||/^(A5|B4|B5|C4|C5|ep|fin)$/.test(n)?v.endA?'A':v.endB?'B':v.endC?'C':0:0,h:/^z[p-r]/.test(n)?v.fMorn?'Morn':v.fRest?'Rest':v.fLamp?'Lamp':0:0,
 ship:!s?null:c===1&&!been('pic:star')?[905,478]:c<6?[1125,395]:c===6?[1125,535]:c<11?[1195,700]:c===11?[1215,470]:/^z[qr]/.test(n)?[1500,165]:[1240,370]}};
function chart(){const q=mapState();let cur=null,busy=0;
 sheet(`<h2>Encyclopedia</h2>${ctabs('Map')}<div class="gmap"><div class="gv"><div class="gh" aria-live="polite"></div><button class="gz">Zoom out</button></div></div><div class="gt"></div>`,()=>{tabbed(k=>codex(k));
  const v=$('sheet').querySelector('.gv'),info=$('sheet').querySelector('.gt'),out=v.querySelector('.gz'),pics=MAP.art.map(k=>mapPics[k]||(mapPics[k]=Object.assign(new Image(),{src:PIX[k]}))),ready=Promise.all(pics.map(i=>i.complete?0:new Promise(r=>{i.addEventListener('load',r);i.addEventListener('error',r)})));
  const tell=(n,o)=>{const c=o.c&&COD.find(x=>x.id===o.c),t=o.t||c?.t||'';info.innerHTML=`<h3>${esc(n)}</h3><p>${esc(t)}</p>`;say(c&&!o.t?[{v:c.v}]:o.c&&c?[{v:c.v}]:[],nv)};
  const show1=async(k,from)=>{if(busy)return;busy=1;const L=MAP.level(k,q),e=document.createElement('div'),c=document.createElement('canvas');e.className='lay';c.width=MAP.W;c.height=MAP.H;if(k!=='galaxy'&&k!=='arm')await Promise.race([ready,new Promise(r=>setTimeout(r,2500))]);if(!v.isConnected)return;
   MAP.paint(c.getContext('2d'),k,q,mapPics);e.append(c);
   const at=(x,y)=>`left:${x/16}%;top:${y/9}%`;
   e.insertAdjacentHTML('beforeend',L.m.map((o,i)=>`<button class="gm s${o.s}${o.to?' go':''}${o.big?' big':''}" data-i="${i}" style="${at(o.x,o.y)};--o:${(o.o||(o.big?128:36))/16}cqw"${o.to?'':' aria-pressed="false"'}>${o.to||o.id==='last'?'<i></i>':''}<span>${esc(o.n)}</span></button>`).join('')+(L.ship?`<span class="gy" style="${at(...L.ship)}">You are here</span>`:''));
   const old=v.querySelector('.lay'),still='still'in root.dataset||matchMedia('(prefers-reduced-motion:reduce)').matches,P=from&&(from.to===k?from:L.m.find(o=>o.to===cur));v.prepend(e);
   if(old){if(P&&!still&&e.animate){const inn=from.to===k,org=P.x/16+'% '+P.y/9+'%',T={duration:950,easing:'cubic-bezier(.45,0,.2,1)',fill:'both'};old.style.transformOrigin=e.style.transformOrigin=org;old.style.pointerEvents='none';old.style.zIndex=inn?1:0;e.style.zIndex=inn?0:1;
     old.animate(inn?[{transform:'scale(1)',opacity:1},{opacity:.9,offset:.45},{transform:'scale(7)',opacity:0}]:[{transform:'scale(1)',opacity:1},{transform:'scale(.12)',opacity:0}],T);e.animate(inn?[{transform:'scale(.6)'},{transform:'scale(1)'}]:[{transform:'scale(7)',opacity:0},{opacity:.9,offset:.55},{transform:'scale(1)',opacity:1}],T);setTimeout(()=>old.remove(),960)}else old.remove()}
   cur=k;v.querySelector('.gh').innerHTML=`<b>${esc(L.n)}</b><small>${esc(L.z)}</small>`;out.hidden=!L.up;out.onclick=()=>{SOUND.fx('tap');show1(L.up,{})};
   e.querySelectorAll('.gm').forEach(b=>b.onclick=()=>{if(busy)return;const o=L.m[b.dataset.i];SOUND.fx('tap');if(o.to)return show1(o.to,o);e.querySelectorAll('.gm').forEach(x=>x.setAttribute('aria-pressed',x===b));tell(o.n,o)});
   tell(L.n,L);if(from)(L.up?out:e.querySelector('.gm')).focus({preventScroll:true});busy=0};
  show1(MAP.start)})}
function codex(cat,id){if(cat==='Map'&&window.MAP)return chart();cat=CATS.includes(cat)?cat:CATS[0];const all=COD.filter(c=>c.cat===cat),c=id&&all.find(c=>c.id===id),w=id?.startsWith('p_')&&id.slice(2);
 sheet(`<h2>Encyclopedia</h2>${ctabs(cat)}${c?`<div class="look big">${`<img class="${c.img[0]==='r'?'wideimg':''}" alt="" src="${PIX[c.img]}">`}<div><h3>${esc(c.n)}</h3><p>${esc(c.t)}</p>${w&&s&&MET[w]&&open(w)?`<button class="file" data-w="${w}">Read their whole story</button>`:''}</div></div>`:`<p>You have found ${COD.filter(found).length} of ${COD.length} things. ${all.some(found)?'Choose one to read about it.':'There is nothing here yet.'}</p>`}
 <div class="cards">${all.map(x=>found(x)?`<button class="opt card" data-c="${x.id}" aria-pressed="${x.id===id}"><img class="it" alt="" src="${PIX[x.img]}"><span>${esc(x.n)}</span></button>`:'<span class="card gap"><b>?</b><span>Not seen yet</span></span>').join('')}</div>`,()=>{tabbed(k=>codex(k));$('sheet').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{SOUND.fx('tap');codex(cat,b.dataset.c)});const f=$('sheet').querySelector('.file');if(f)f.onclick=()=>{SOUND.fx('tap');file(w,()=>codex(cat,id))}});
 say([{v:c?c.v:ex.codex_q.v}],nv)}
const SET=[['size','Text size',[[-1,'Small'],[0,'Medium'],[1,'Large'],[2,'Larger'],[3,'Largest']]],['btn','Button size',[[0,'Small'],[1,'Medium'],[2,'Large']]],['stop','Stop at the end of each chapter',[[1,'On'],[0,'Off']]],['voice','Read everything aloud',[[1,'On'],[0,'Off']]],['speed','Speaking speed',[[0,'Slower'],[1,'Normal']]],['music','Music and sounds',[[1,'On'],[0,'Off']]],['pos','Put the words on the',[['left','Left'],['middle','Middle'],['right','Right']]],['move','Moving pictures',[[1,'On'],[0,'Off']]]];
const prefs=()=>{root.dataset.size=opt.size;root.dataset.btn=opt.btn;root.dataset.pos=opt.pos;opt.move?delete root.dataset.still:root.dataset.still='';SKY.still(!opt.move||matchMedia('(prefers-reduced-motion:reduce)').matches);SOUND.on=!!opt.music;au.playbackRate=opt.speed?1:.8};
function settings(){sheet('<h2>Settings</h2><label class="set name"><b>Captain</b>'+NAME+'</label>'+SET.map((r,k)=>`<div class="set"><b>${r[1]}</b>${r[2].map((o,j)=>`<button data-k="${k}" data-j="${j}" aria-pressed="${opt[r[0]]===o[0]}">${o[1]}</button>`).join('')}</div>`).join(''),()=>{$('cname').value=opt.name;$('cname').oninput=e=>keepName(e.target.value);$('sheet').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const r=SET[b.dataset.k];opt[r[0]]=r[2][b.dataset.j][0];store.set('merrow-settings',opt);prefs();SOUND.start();SOUND.fx('tap');b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(r[0]==='speed'||r[0]==='voice'){const keep=lastSay;say([{v:ex.new.v}]);lastSay=keep}})});
 if(document.body.classList.contains('title'))$('sheet').querySelector('.next').textContent='Done'}

press($('bBack'),()=>{if(!s.hist.length)return title();const h=s.hist;s=unsnap(h.pop(),{five:s.five,hist:h});got=[];show()});
press($('bSay'),()=>say(lastSay));press($('bLog'),()=>sofar());press($('bItems'),()=>bag());press($('bCodex'),()=>codex());press($('bSet'),settings);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||document.body.classList.contains('film'))return;if(e.ctrlKey||e.metaKey||e.altKey||e.repeat&&e.key!=='Tab'){if(e.repeat&&(e.key===' '||e.key==='Enter'))e.preventDefault();return}
 if(!$('sheet').hidden){if(e.key==='Escape')[...$('sheet').querySelectorAll('.next')].pop().click();return}
 const o=[...$('panel').querySelectorAll('.opt:not(:disabled),.room')];if(/^[1-9]$/.test(e.key))$('panel').querySelectorAll('.opt,.room')[e.key-1]?.click();
 if(e.key==='Backspace'&&!document.body.classList.contains('title'))$('bBack').click();
 if(e.key.startsWith('Arrow')&&o.length){e.preventDefault();const k=o.indexOf(document.activeElement),d=/Down|Right/.test(e.key)?1:-1;o[k<0?0:(k+d+o.length)%o.length].focus()}
 if((e.key===' '||e.key==='Enter')&&document.activeElement===document.body){const n=$('panel').querySelector('.next');if(n){e.preventDefault();n.click()}}});
// A save from the first version of the game: fill the encyclopedia with what was already played.
if(s&&!seen.size)for(const n in nodes)if(nodes[n].ch<ch()){if(nodes[n].pic)note1('pic:'+nodes[n].pic);nodes[n].s.forEach(x=>x.k==='say'&&note1('who:'+x.w))}
ART.mount();prefs();load(0);load(1);
// A button only reacts to the mouse once the mouse moves, so no choice looks picked for you.
let mx=null;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&mx&&Math.hypot(e.clientX-mx[0],e.clientY-mx[1])>6)root.dataset.mouse='';if(!mx)mx=[e.clientX,e.clientY]});
const boot=d=>{title();if(d?.playing&&s)show()};
window.claude?.hot?.snapshot?.(()=>({playing:!document.body.classList.contains('title')}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
