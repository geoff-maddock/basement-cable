// Final Frontier. One thing on screen at a time, no timers, no way to lose.
// Season one is four stories in a row. Season two (chapters 21 and up) is open: the captain scans places on a chart and picks where to go. See season2.json.
{
const $=i=>document.getElementById(i),root=document.documentElement,esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/&quot;(.*?)&quot;/g,'“$1”').replace(/'/g,'’');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const {nodes,chs,eps,ex,nv}=STORY,NUM=['','one','two','three'],S2=5,
 // Until the first finale has been finished, nothing on screen says how many stories there are
 over1=()=>eps[3].ends.some(x=>ends.includes(x[0])),epTag=k=>k>=S2||!over1()?'':k<4?'Episode '+NUM[k]:'The finale',epFull=k=>(epTag(k)?epTag(k)+': ':'')+eps[k-1].t,reached=c=>over1()&&c<21||seen.has('ch:'+c);
const ep=c=>chs[c-1].ep,eve=c=>!chs[c-1].n,lastPlot=k=>chs.findLastIndex(c=>c.ep===k&&c.n)+1;
// How things stand if an episode is started by itself, without playing the ones before it
const BASE={i_tea:1,ruth:3,dunn:3,ollo:3,pell:3,hask:3,keeper:2,endC:1,answered:1,gave:1,visD:1},DEF={1:{},2:BASE,3:{...BASE,qabo:1,i_coin:1,ruth:5,pell:5},4:{...BASE,qabo:1,i_coin:1,i_fork:1,i_tea:0,ostay:1,jstay:1,ruth:7,pell:7,dunn:5,ollo:6,hask:5}};
DEF[S2]={ruth:9,keeper:3,answered:1,ollo:9,hask:8,gave:1,dunn:9,visD:1,pell:9,endC:1,ostay:1,jstay:1,rcap:1,qabo:1,qkind:1,fLamp:1,i_coin:1,i_fork:1,i_mirror:1,i_book:1,i_tin:1};
let opt={lvl:1,size:0,btn:1,stop:0,voice:1,speed:1,music:1,pos:'middle',move:1,name:'',...(o=>'btn'in o?o:{...o,size:0})(store.get('merrow-settings',{}))},s=store.get('merrow-save-2',null),ends=store.get('merrow-endings',[]);
if(typeof s?.five==='string')s.five={ch:5,snap:s.five}; // saves from before episode two existed
const cap=()=>'Captain'+(opt.name?' '+opt.name:''),tx=t=>esc(t.replace(/\[Captain\]/g,cap()));
// Everything he has seen so far, for the encyclopedia. It is kept even when an episode is started again.
const reach=c=>c>20?[...Array(20).keys()].map(k=>k+1).concat(c):[...Array(c).keys()].map(k=>k+1);
const seen=new Set(store.get('merrow-seen',[])),note1=k=>{if(!seen.has(k)){seen.add(k);store.set('merrow-seen',[...seen])}};
// How things stand at the start of each later chapter, if he goes straight there. His own choices are used instead when they are still saved.
const START={2:{i_tea:1,ruth:1,keeper:1,answered:1},3:{i_tea:1,ruth:1,keeper:1,answered:1,ollo:1,wOllo:1},4:{i_tea:1,ruth:2,keeper:1,answered:1,ollo:1,wOllo:1,hask:4,gave:1},5:{i_tea:1,ruth:3,keeper:1,answered:1,ollo:2,wOllo:1,hask:4,gave:1,dunn:2,visD:1,pell:1,offgarden:1,offkitchen:1},6:{i_tea:1,ruth:4,keeper:1,answered:1,ollo:4,wOllo:1,hask:4,gave:1,dunn:2,visD:1,pell:2,offgarden:1,offkitchen:1,endC:1},8:{i_tea:1,ruth:7,keeper:1,answered:1,ollo:7,wOllo:1,hask:5,gave:1,dunn:6,visD:1,pell:6,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1},9:{i_tea:1,ruth:9,keeper:1,answered:1,ollo:8,wOllo:1,hask:5,gave:1,dunn:6,visD:1,pell:6,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1},10:{i_tea:1,ruth:10,keeper:1,answered:1,ollo:8,wOllo:1,hask:5,gave:1,dunn:6,visD:1,pell:6,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,i_coupon:1,tin:1},11:{i_tea:1,ruth:10,keeper:1,answered:1,ollo:8,wOllo:1,hask:5,gave:1,dunn:7,visD:1,pell:8,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,i_coupon:1,tin:1,qabo:1,qkind:1},13:{i_tea:1,ruth:13,keeper:1,answered:1,ollo:10,wOllo:1,hask:6,gave:1,dunn:11,visD:1,pell:10,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1},14:{i_tea:1,ruth:14,keeper:1,answered:1,ollo:14,wOllo:1,hask:6,gave:1,dunn:11,visD:1,pell:10,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1},15:{ruth:18,keeper:1,answered:1,ollo:14,wOllo:1,hask:6,gave:1,dunn:11,visD:1,pell:10,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1},16:{ruth:18,keeper:1,answered:1,ollo:16,wOllo:1,hask:6,gave:1,dunn:11,visD:1,pell:12,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1,ostay:1},18:{ruth:22,keeper:1,answered:1,ollo:19,wOllo:1,hask:7,gave:1,dunn:14,visD:1,pell:16,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1,ostay:1,jstay:1,g_wrench:1,g_scarf:1,g_badger:1,plain:1},19:{ruth:26,keeper:1,answered:1,ollo:19,wOllo:1,hask:8,gave:1,dunn:14,visD:1,pell:16,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1,ostay:1,jstay:1,g_wrench:1,g_scarf:1,g_badger:1,plain:1,i_mirror:1,quill:2,rcap:1},20:{ruth:26,keeper:1,answered:1,ollo:19,wOllo:1,hask:8,gave:1,dunn:14,visD:1,pell:17,offgarden:1,offkitchen:1,endC:1,g_salt:1,g_tom:1,g_chart:1,ombrel:1,g_blank:1,tsong:1,i_coin:1,tin:1,qabo:1,qkind:1,g_coup:1,g_photo:1,g_sprout:1,miri:1,g_red:1,i_fork:1,cmd:1,ostay:1,jstay:1,g_wrench:1,g_scarf:1,g_badger:1,plain:1,i_mirror:1,quill:2,rcap:1}};
const fresh=(k=1,c=0)=>({n:chs[(c||eps[k-1].ch)-1].start,i:0,v:c?{...(store.get('merrow-chapters',{})[c]||START[c]||DEF[S2])}:{...DEF[k],...(store.get('merrow-carry',{})[k]||k===S2&&over1()&&store.get('merrow-chapters',{})[20]),...(k===S2?{rcap:1,i_book:1,i_tin:1}:{})},log:[],card:1,hist:[]});

// ---------- voice ----------
const au=new Audio();let run=0,rang=0,urls={},wait={},lastSay=[];
window.VOICE=window.VOICE||{};
// In the one-file version each chapter's voices sit in the page as plain text, and are only unpacked when needed.
const load=c=>c>nv?Promise.resolve():wait[c]||($('voice'+c)?wait[c]=new Promise(r=>{Object.assign(VOICE,JSON.parse($('voice'+c).textContent));$('voice'+c).remove();r()}):(wait[c]=new Promise(r=>{const e=document.createElement('script');e.src='voice'+c+'.js';e.onload=r;e.onerror=()=>{delete wait[c];r()};document.head.append(e)})));
const url=id=>urls[id]||(VOICE[id]?urls[id]=URL.createObjectURL(new Blob([Uint8Array.from(atob(VOICE[id]),c=>c.charCodeAt(0))],{type:'audio/mpeg'})):null);
const hush=()=>{run++;au.pause();document.body.classList.remove('talk');SOUND.talk=false;document.querySelectorAll('.opt.on').forEach(e=>e.classList.remove('on'))};
// list: [{v:id, el?:element to light up while it is read, c?:the chapter it was recorded for, if that is not this one}]
async function say(list,extra){hush();lastSay=list;if(!opt.voice)return;const me=run,c=s?nodes[s.n].ch:0;await Promise.all([load(0),load(c||1),extra&&load(extra),...list.map(l=>l.c&&load(l.c))]);if(rang){rang=0;await new Promise(r=>setTimeout(r,1700))}
 for(const l of list){if(me!==run)return;l.w&&face(l.w);const u=url(l.v);if(!u)continue;l.el?.classList.add('on');document.body.classList.add('talk');SOUND.talk=true;
  await new Promise(r=>{au.onended=au.onerror=r;au.src=u;au.playbackRate=opt.speed?1:.8;au.preservesPitch=true;au.play().catch(r);const chk=setInterval(()=>{if(me!==run){clearInterval(chk);r()}},100);au.addEventListener('ended',()=>clearInterval(chk),{once:true})});
  l.el?.classList.remove('on');if(me!==run)return;document.body.classList.remove('talk');await new Promise(r=>setTimeout(r,260))}
 if(me===run)SOUND.talk=false}

// ---------- the main viewer ----------
let pic='',shown=0,spots=[],got=[];
const ITEMS=STORY.items,ch=()=>nodes[s.n].ch;
const scene=n=>{const k=n+(s?ch():'');if(k===pic)return false;pic=k;spots=[];$('cast').innerHTML='';call();ART.scene(n,$('scene'),{ch:s?ch():1,gold:s&&(s.v.endB||s.v.endC),morn:s?.v.fMorn});
 SOUND.room(ART.room(n)||'space');if(ART.room(n)&&s)SOUND.fx('door');$('tWhere').textContent=n==='map'?'All decks':ART.room(n)?ART.ROOMS[ART.room(n)]:PLACE[n]||'Deep space';return true};
const PLACE={spar:'Battle drill',star:'Near Merrow',keeper:'Near Merrow',keeper_free:'Near Hesper',shuttle:'Shuttlecraft Nansen',goose:'Battle drill',geese:'Battle drill',flare:'Near Merrow',gold:'Near Merrow',burst:'Near Merrow',ring:'Near Merrow',standoff:'Near Merrow',candlewick:'Near Candlewick',quillfight:'Near Candlewick',hesper:'Near Hesper',choir:'Near Hesper',sister:'Beside Hesper',two:'Beside Hesper',fleet:'Near Hesper',stand:'The ring at Hesper',relight:'The ring at Hesper',lamps:'The ring at Hesper',voyage:'Somewhere new',farlight:'Past the edge',quayside:'Long Quay',glassworld:'The glass world',strait:'Needle Strait',houndfight:'Needle Strait',dorrworld:'The world of the Dorrim',storm:'The storm world',shoal:'The dust shoal',together:'Past the edge'};
// Where everyone is when they are not in the room with you
const HOME={RUTH:'bridge',PELL:'bridge',DUNN:'garden',JOSIE:'garden',WICK:'garden',OLLO:'starlab',HASK:'hasker',MIRI:'hasker',QUILL:'quillroom',TALLOW:'market',WREN:'erebusroom',SOOL:'choirhall',KEEPER:'space',SISTER:'space',SARN:'bridge',CRAKE:'crakeroom',PORT:'harbor',OMM:'court',GLASS:'forest',OSH:'oruroom'};
const home=w=>w==='RUTH'&&s.v.rcap?'erebusroom':(w==='RUTH'||w==='PELL')&&s.pic==='shuttle'?'cockpit':HOME[w];
// Gives the room somebody is calling from, or nothing if they are standing in front of you.
const calling=(w,at)=>{const st=s.st||{here:[],far:{}},room=ART.room(s.pic);if(at)return at===room?null:at;if(w in st.far)return st.far[w]||home(w);if(!room)return home(w);
 if(st.here.length?st.here.includes(w):room==='bridge'?w==='RUTH'&&!s.v.rcap||w==='PELL'||w==='SARN':room==='cabin'?w!=='HASK'&&w!=='MIRI':w!=='KEEPER'&&w!=='SISTER')return null;return home(w)===room?null:home(w)};
const call=(w,at,m=0)=>{const c=$('call'),k=w?w+at:'';if((c.dataset.k||'')===k){if(w)ART.mood(c.querySelector('.man'),m);return}c.dataset.k=k;$('view').classList.toggle('oncall',!!w);c.hidden=!w;
 if(w){c.innerHTML=`<div class="chan"><div class="bg">${at==='space'?'':`<img alt="" src="${PIX['r_'+at]}">`}</div>${ART.person(w,'spk',m)}<i class="scan"></i></div><b>${at==='space'?'Speaking in lights':esc(ART.ROOMS[at])}</b>`;SOUND.fx('call')}ART.fit()};
// Shows who is speaking: beside you in the room, or in a window on the main viewer. The last person who spoke stays in the picture.
function face(w,at,m=0){if(!s)return;ART.rank={RUTH:s.v.rcap,PELL:ch()>=20,QUILL:s.v.qlit};const man=[...$('cast').children];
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
const snap=()=>JSON.stringify({n:s.n,i:s.i,v:s.v,lg:s.log.length,card:s.card,been:s.been,done:s.done,pic:s.pic,mus:s.mus,st:s.st,room:s.room,at:s.at,gift:s.gift,used:s.used,deep:s.deep,alert:s.alert});
const unsnap=(j,keep)=>{const h=JSON.parse(j);h.log=h.log||s.log.slice(0,h.lg);delete h.lg;pic='';return{...h,...keep}};
const mark=()=>{s.hist.push(snap());if(s.hist.length>60)s.hist.shift()};
// A red alert: the alarm sounds, and the edge of the screen glows until things have calmed down
const alarm=on=>{s.alert=on;if(on){SOUND.fx('alarm');rang=1;s.an=s.n}};
const apply=fx=>fx.forEach(f=>{if(f[0]==='@')return alarm(f==='@alarm'?1:0);const m=f.match(/^(\w+)([+-]\d)$/),W=m&&m[1].toUpperCase();if(m&&ART.NAMES[W])liked[W]=(liked[W]||0)+ +m[2];m?s.v[m[1]]=Math.max(0,(s.v[m[1]]||0)+ +m[2]):s.v[f]=1;if(f.startsWith('i_')&&!m){got.push(f.slice(2));note1('item:'+f.slice(2))}});
const test=c=>c.split('&').every(test1),test1=c=>{const m=c.match(/^(!?)(\w+)(?:([<>])(\d))?$/),v=s.v[m[2]]||0;return m[3]?(m[3]==='>'?v>+m[4]:v<+m[4]):m[1]?!v:!!v};
// Some places have music of their own
const tune=k=>{const p=ART.room(s.pic)||s.pic,m=s.mus||'calm';SOUND.mood=k||(['market','hall','dock','candlewick'].includes(p)&&(m==='calm'||m==='joy')?'market':['inside','keeper','two','sister','forest','glassworld'].includes(p)&&(m==='wonder'||m==='calm')?'keeper':m)};
const curPic=()=>{const nd=nodes[s.n];if(nd.pic){s.pic=nd.pic;s.mus=nd.mus;s.st=nd.st;if(nd.mus!=='tense'&&nd.mus!=='battle'&&s.an!==s.n)s.alert=0}else if(nd.st)s.st=nd.st;s.pic=s.pic||'bridge';note1('pic:'+s.pic);return s.pic};
const go=n=>{if(s.room&&nodes[n].s[0].k==='hub'){const g=want(s.room);s.room=0;if(g)s.gift=g.id}s.n=n;s.i=0};

const tag=(w,at)=>{if(w==='N')return'';at=calling(w,at);return`<div class="who">${nm(w)}${at&&!['space','bridge','cockpit'].includes(at)?`<small>on a call from ${/^(The|Tamsin|Captain|Candle|Shuttlecraft)/.test(ART.ROOMS[at])?esc(ART.ROOMS[at]).replace(/^The/,'the'):(at==='garden'?'':'the ')+esc(ART.ROOMS[at]).toLowerCase()}</small>`:`<small>${esc(role(w))}</small>`}</div>`};
const role=w=>w==='RUTH'&&s?.v.rcap?'Captain of the Erebus':w==='PELL'&&ch()>18?'Helm and first officer':ART.NAMES[w][1];
function show(){
 for(;;){const st=nodes[s.n].s[s.i];if(!st)throw Error('story stops at '+s.n);if(s.gift||pausing())break;if(st.k==='go'){go(st.to);continue}if(st.k==='end'&&!opt.stop){tale();s.n=chs[nodes[s.n].ch].start;s.i=0;s.card=1;continue}if(st.id==='note'&&!STORY.note||skips(st)){s.i++;continue}if(st.k==='fx'){apply(st.fx);s.i++;continue}if(st.if&&!test(st.if)){s.i++;continue}break}
 reach(nodes[s.n].ch).forEach(c=>note1('ch:'+c));
 const nd=nodes[s.n],st=nd.s[s.i];if(scene(s.gift?s.pic:curPic())&&s.pic==='beam')SOUND.fx('beam');$('view').classList.toggle('alert',!!s.alert);$('scene').classList.toggle('dark',s.n==='c2in2'&&s.i<6);if(s.pic==='burst'&&!s.gift)ART.blast(s.i);tune();save();load(nd.ch).then(()=>load(nd.ch+1));
 if(s.gift)return gift(STORY.gifts.find(g=>g.id===s.gift));
 if(s.card){const c=chs[nd.ch-1],e=eps[c.ep-1],first=e.ch===nd.ch;
  if(nd.ch===lastPlot(c.ep)&&s.five?.ch!==nd.ch)s.five={ch:nd.ch,snap:snap()};
  {const all=store.get('merrow-chapters',{});all[nd.ch]=s.v;store.set('merrow-chapters',all)}
  if(first&&c.ep>1){const all=store.get('merrow-carry',{});all[c.ep]=s.v;store.set('merrow-carry',all)}
  face();panel((first?`<p class="ep">${epTag(c.ep)}<b>${esc(e.t)}</b></p>`:'')+`<h2 class="chn"><small>${c.n?'Chapter '+c.n:'Between voyages'}</small>${esc(c.t)}</h2>`,0,'chapter');nextBtn('Begin',()=>{mark();s.card=0;show()});const told=say([...(first?[{v:epTag(c.ep)?e.tv:e.tv2}]:[]),{v:c.tv}]),at=shown;
  // With the stops switched off, a chapter's title goes on by itself after a moment
  if(!opt.stop&&!first&&c.n)Promise.all([told,new Promise(r=>setTimeout(r,3500))]).then(()=>{if(shown===at&&s?.card&&$('sheet').hidden&&!document.hidden){s.card=0;show()}});return}
 if(pausing())return linger();
 if(st.k==='say'){face(st.w,st.at,st.m);panel(tag(st.w,st.at)+`<p>${tx(st.t)}</p>`,0,'say');nextBtn('Next',()=>{mark();s.i++;show()});say([{v:st.v}])}
 else if(st.k==='ask')ask(st);
 else if(st.k==='puz'){const[k,id]=st.id.split(':');k==='battle'?battle(STORY.battle[id]):k==='read'?read(STORY.seq[id]):k==='use'?use(STORY.uses[id]):k==='note'?letter():k==='scan'?scan():k==='do'?solve(STORY.puzzles[id]):puz(k)}
 else if(st.k==='hub')hub(st);
 else if(st.k==='next')next(st);
 else if(st.k==='back')back2(st);
 else if(st.k==='end'){face();panel(`<h2>End of chapter ${chs[nd.ch-1].n}</h2><p>${esc(st.t)}</p><p>This is a good place to stop. Or you can go on.</p>`);SOUND.fx('good');
  nextBtn('Go on to chapter '+chs[nd.ch].n,()=>{mark();tale();s.n=chs[nd.ch].start;s.i=0;s.card=1;show()});
  const b=document.createElement('button');b.className='opt stop';b.style.cssText='max-width:460px;margin:14px auto 0';b.textContent='Stop for now';press(b,()=>{mark();tale();s.n=chs[nd.ch].start;s.i=0;s.card=1;save();title(1)});$('panel').append(b);say([{v:st.v},{v:ex.stop.v}])}
 else fin(st)}

function ask(st){st={...st,o:st.o.filter(o=>!o.if||test(o.if))};face();panel(`<h2>${tx(st.t)}</h2><div class="opts${st.o.length>2&&st.o.every(o=>o.t.length<34)?' tri':''}">${st.o.map(o=>`<button class="opt">${esc(o.t)}</button>`).join('')}</div>`);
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

// ---------- puzzles: the crew asks, he works it out, nothing runs out ----------
// Medium leaves out the ones marked for Hard, Easy leaves out all of them. PZ[kind] fills a box and gives back step(), which makes one right move for him.
const hard=()=>opt.lvl>1,skips=st=>{if(st.k!=='puz')return false;const[k,id]=st.id.split(':'),P=k==='do'&&STORY.puzzles[id];if(P?.tell&&!opt.lvl)return false;return opt.lvl<(P?P.min:k==='use'?STORY.uses[id].min||0:k==='signal'||k==='door'?1:0)};
const rng=k=>()=>(k=k*16807%2147483647)/2147483647,subsets=n=>Array.from({length:1<<n},(_,m)=>Array.from({length:n},(_,i)=>m>>i&1));
const btn=(c,h,f,box)=>{const b=document.createElement('button');b.className=c;b.innerHTML=h;b.onclick=()=>{if(performance.now()-shown<300)return;SOUND.start();f(b)};box.append(b);return b};
// Two waves, one over the other. d: height, humps, slide, ripple, each from 1 to 5
const wave=d=>{const A=d[0]*8.5,F=d[1],S=((d[2]||1)-1)*.62,R=((d[3]||1)-1)*3.4;let p='';for(let x=0;x<=600;x+=4){const t=x/600*Math.PI*2;p+=(x?'L':'M')+x+' '+(70-A*Math.sin(t*F+S)-R*Math.sin(t*F*4+S)).toFixed(1)}return p};
// What the Oru draw
const GLYPH={home:'<path d="M14 66C14 22 86 22 86 66"/><circle cx="50" cy="66" r="7" fill="currentColor"/>',listen:'<circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="23"/><circle cx="50" cy="50" r="8"/>',danger:'<circle cx="50" cy="50" r="34"/><path d="M14 86L86 14"/>',sorry:'<path d="M60 18A34 34 0 1 0 82 40"/>',help:'<path d="M66 12V90M22 90L62 26"/>'},WORD={home:'Home',listen:'Listen',danger:'Danger',sorry:'Sorry',help:'Help'};
const glyph=k=>`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${GLYPH[k]}</g></svg>`;
const PZ={
 // Turn the pieces until the power runs from the left side to the right
 wire(box,v,ok){const W=v.w,H=v.h,R=rng(v.seed*7919),D=[[0,-1],[1,0],[0,1],[-1,0]],bit=(a,b)=>1<<D.findIndex(d=>a[0]+d[0]===b[0]&&a[1]+d[1]===b[1]),at=p=>p[1]*W+p[0],turn=m=>(m<<1|m>>3)&15,P=v.path,F=P[0],E=P.at(-1),pts=[[-1,F[1]],...P,[W,E[1]]],goal=Array.from({length:W*H},()=>R()<.45?5:3);
  P.forEach((p,i)=>goal[at(p)]=bit(p,pts[i])|bit(p,pts[i+2]));const cur=goal.map((m,i)=>{let n=1+(R()*3|0);while(n--)m=turn(m);return m===goal[i]&&P.some(p=>at(p)===i)?turn(m):m});
  box.style.setProperty('--w',W);const tiles=[];for(let y=0;y<H;y++){box.insertAdjacentHTML('beforeend',`<i class="end${y===F[1]?' on':''}">${y===F[1]?'▶':''}</i>`);for(let x=0;x<W;x++){const i=y*W+x;tiles.push(btn('tile','',()=>{SOUND.fx('tap');cur[i]=turn(cur[i]);tiles[i].dataset.r=+(tiles[i].dataset.r||0)+1;draw()},box));tiles[i].setAttribute('aria-label',`Row ${y+1}, piece ${x+1}`);tiles[i].innerHTML=`<svg viewBox="0 0 60 60"><path d="${[[30,0],[60,30],[30,60],[0,30]].map((q,k)=>cur[i]>>k&1?`M30 30L${q}`:'').join('')}"/><circle cx="30" cy="30" r="8"/></svg>`}box.insertAdjacentHTML('beforeend',`<i class="end z${y===E[1]?' on':''}">${y===E[1]?'▶':''}</i>`)}
  const draw=()=>{const lit=new Set,q=cur[at(F)]&8?[F]:[];while(q.length){const p=q.pop(),i=at(p);if(lit.has(i))continue;lit.add(i);D.forEach((d,k)=>{const n=[p[0]+d[0],p[1]+d[1]];if(cur[i]>>k&1&&n[0]>=0&&n[1]>=0&&n[0]<W&&n[1]<H&&cur[at(n)]>>(k+2&3)&1)q.push(n)})}
   tiles.forEach((t,i)=>{t.classList.toggle('lit',lit.has(i));t.firstChild.style.transform=`rotate(${90*(t.dataset.r||0)}deg)`});const won=lit.has(at(E))&&cur[at(E)]&2;box.lastElementChild&&box.querySelector('.end.z.on').classList.toggle('lit',!!won);if(won)ok()};draw();
  return{step(){const p=P.find(p=>cur[at(p)]!==goal[at(p)]);if(!p)return;const i=at(p);let n=0;while(cur[i]!==goal[i]){cur[i]=turn(cur[i]);n++}tiles[i].dataset.r=+(tiles[i].dataset.r||0)+n;draw()}}},
 // Switch things on until they add up
 load(box,v,ok,tell,P){const n=v.items.length,on=Array(n).fill(0),sum=a=>a.reduce((t,x,i)=>t+x*v.items[i][1],0),good=a=>sum(a)===v.goal&&(v.must==null||a[v.must]);box.innerHTML='<div class="sum"><b></b><span class="bar"><i></i></span></div><div class="keys"></div>';
  const b=v.items.map((t,i)=>btn('opt sq',`<span>${esc(t[0])}</span><b>${t[1]}</b><small></small>`,()=>{SOUND.fx('tap');on[i]^=1;draw()},box.lastChild)),draw=()=>{const t=sum(on);box.querySelector('.sum b').textContent=`${t} of ${v.goal}`;const bar=box.querySelector('.bar i');bar.style.width=Math.min(100,t/v.goal*100)+'%';box.classList.toggle('over',t>v.goal);b.forEach((e,i)=>{e.classList.toggle('sel',!!on[i]);e.setAttribute('aria-pressed',!!on[i]);e.lastChild.textContent=on[i]?'on':'off'});if(good(on))ok();else if(t===v.goal)tell(P.h1)};draw();
  return{step(){const best=subsets(n).filter(good).sort((a,c)=>a.filter((x,i)=>x!==on[i]).length-c.filter((x,i)=>x!==on[i]).length)[0],i=best.findIndex((x,i)=>x!==on[i]);if(i>=0){on[i]^=1;draw()}}}},
 // Two sides that have to pull equally
 balance(box,v,ok){const L=[...v.start].map(Number),n=v.items.length,half=v.items.reduce((a,b)=>a+b)/2,sum=(a,s)=>a.reduce((t,x,i)=>t+(x===s)*v.items[i],0);box.innerHTML='<div class="scale"><b></b><i><u></u></i><b></b></div><div class="pull"></div>';
  const b=v.items.map((t,i)=>btn('opt sq','',()=>{SOUND.fx('tap');L[i]^=1;draw()},box.lastChild)),draw=()=>{const l=sum(L,1),r=sum(L,0),q=box.querySelectorAll('.scale b');q[0].textContent='Left '+l;q[1].textContent='Right '+r;box.querySelector('u').style.transform=`rotate(${Math.max(-16,Math.min(16,(r-l)*1.6))}deg)`;b.forEach((e,i)=>{e.style.gridColumn=L[i]?1:2;e.innerHTML=L[i]?`<b>${v.items[i]}</b><small>swap ▶</small>`:`<small>◀ swap</small><b>${v.items[i]}</b>`;e.setAttribute('aria-label',`Line of ${v.items[i]}, on the ${L[i]?'left':'right'}`)});if(l===r)ok()};draw();
  return{step(){const d=a=>a.filter((x,i)=>x!==L[i]).length,best=subsets(n).filter(a=>sum(a,1)===half).sort((a,c)=>d(a)-d(c))[0],i=best.findIndex((x,i)=>x!==L[i]);if(i>=0){L[i]^=1;draw()}}}},
 // Every switch flips its neighbors as well. All the lights have to go out
 flip(box,v,ok){const n=v.n,on=[...v.start].map(Number),hit=(a,i)=>[i-1,i,i+1].forEach(k=>{if(k>=0&&k<n)a[k]^=1}),b=on.map((_,i)=>btn('lampkey','<i></i><span>Switch</span>',()=>{SOUND.fx('tap');hit(on,i);draw()},box)),draw=()=>{b.forEach((e,i)=>{e.classList.toggle('red',!!on[i]);e.setAttribute('aria-label',`Switch ${i+1}, its light is ${on[i]?'on':'off'}`)});if(!on.some(Boolean))ok()};draw();
  return{step(){const best=subsets(n).filter(a=>{const t=[...on];a.forEach((x,i)=>x&&hit(t,i));return!t.some(Boolean)}).sort((a,c)=>a.filter(Boolean).length-c.filter(Boolean).length)[0],i=best?.indexOf(1);if(i>=0){hit(on,i);draw()}}}},
 // Turn the dials until the blue wave lies on the gold one
 tune(box,v,ok){const d=[...v.start],N=['Height','Humps','Slide','Ripple'];box.innerHTML=`<svg class="wv" viewBox="0 0 600 140" preserveAspectRatio="none" aria-hidden="true"><path class="g" d="${wave(v.goal)}"/><path class="m"/></svg><div class="dials"></div>`;
  const cell=d.map((_,i)=>{const e=document.createElement('div');e.className='dial';e.innerHTML=`<b>${N[i]}</b><span></span>`;box.lastChild.append(e);const a=btn('opt','−',()=>{SOUND.fx('tap');d[i]=Math.max(1,d[i]-1);draw()},e),z=btn('opt','+',()=>{SOUND.fx('tap');d[i]=Math.min(5,d[i]+1);draw()},e);a.setAttribute('aria-label',N[i]+' down');z.setAttribute('aria-label',N[i]+' up');e.insertBefore(a,e.querySelector('span'));return[e,a,z]});
  const draw=()=>{box.querySelector('.m').setAttribute('d',wave(d));cell.forEach(([e,a,z],i)=>{e.querySelector('span').textContent=d[i];a.disabled=d[i]===1;z.disabled=d[i]===5});if(d.every((x,i)=>x===v.goal[i]))ok()};draw();
  return{step(){const i=d.findIndex((x,i)=>x!==v.goal[i]);if(i>=0){d[i]=v.goal[i];draw()}}}},
 // Rows of lamps. Light the next row
 lights(box,v,ok){const n=v.goal.length,cur=Array(n).fill(0);box.innerHTML=v.rows.map(r=>`<div class="lrow">${[...r].map(c=>`<i class="${+c?'f':''}"></i>`).join('')}</div>`).join('')+'<div class="lrow mine"></div>';
  const b=cur.map((_,i)=>btn('','<i></i>',()=>{SOUND.fx('tap');cur[i]^=1;draw()},box.lastChild)),draw=()=>{b.forEach((e,i)=>{e.firstChild.className=cur[i]?'f':'';e.setAttribute('aria-label',`Lamp ${i+1}, ${cur[i]?'on':'off'}`)});if(cur.join('')===v.goal)ok()};draw();
  return{step(){const i=cur.findIndex((x,i)=>x!==+v.goal[i]);if(i>=0){cur[i]^=1;draw()}}}},
 // Put them in order. The ones that are right stay where they are
 order(box,v,ok,tell){const n=v.items.length,slot=Array(n).fill(null),fixed=Array(n).fill(0);box.style.setProperty('--n',n>4?3:n);box.innerHTML='<div class="slots"></div><div class="keys two"></div>';
  const put=i=>{const k=slot.indexOf(null);if(k<0)return;SOUND.fx('tap');slot[k]=i;if(slot.includes(null))return draw();if(slot.every((x,j)=>x===v.goal[j])){draw();return ok()}slot.forEach((x,j)=>{if(x===v.goal[j])fixed[j]=1;else slot[j]=null});SOUND.fx('soft');draw();tell(ex.do_no)};
  const draw=()=>{const S=box.firstChild,K=box.lastChild;S.innerHTML=K.innerHTML='';slot.forEach((x,j)=>{const e=btn('slot'+(fixed[j]?' ok':'')+(x==null?'':' full'),`<i>${j+1}</i>${x==null?'':esc(v.items[x])}`,()=>{if(fixed[j]||x==null)return;SOUND.fx('tap');slot[j]=null;draw()},S);if(x==null||fixed[j])e.tabIndex=-1});v.start.filter(i=>!slot.includes(i)).forEach(i=>btn('opt sq',esc(v.items[i]),()=>put(i),K))};draw();
  return{step(){const k=slot.findIndex((x,j)=>x!==v.goal[j]);if(k<0)return;const i=v.goal[k];slot.forEach((x,j)=>{if(!fixed[j]&&(x===i||j===k))slot[j]=null});slot[k]=i;fixed[k]=1;draw();if(slot.every((x,j)=>x===v.goal[j]))ok()}}},
 // Pass a light along the lines, to everyone once, and finish at the last one
 chain(box,v,ok){const n=v.names.length,near=i=>v.links.filter(l=>l.includes(i)).map(l=>l[0]===i?l[1]:l[0]);let path=[0];box.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${v.links.map(l=>`<line x1="${v.xy[l[0]][0]}" y1="${v.xy[l[0]][1]}" x2="${v.xy[l[1]][0]}" y2="${v.xy[l[1]][1]}"/>`).join('')}</svg>`;
  const L=box.querySelectorAll('line'),b=v.names.map((t,i)=>{const e=btn('hill',`<i></i><span>${esc(t)}</span>`,()=>{const k=path.indexOf(i);if(k>=0){path=path.slice(0,k+1);SOUND.fx('tap')}else if(near(path.at(-1)).includes(i)&&(i!==v.end||path.length===n-1)){path.push(i);SOUND.fx('tap')}else SOUND.fx('soft');draw()},box);e.style.left=v.xy[i][0]+'%';e.style.top=v.xy[i][1]+'%';return e});
  const draw=()=>{const last=path.at(-1);b.forEach((e,i)=>{e.classList.toggle('lit',path.includes(i));e.classList.toggle('now',i===last);e.classList.toggle('can',!path.includes(i)&&near(last).includes(i)&&(i!==v.end||path.length===n-1))});L.forEach((e,k)=>{const[a,c]=v.links[k],x=path.indexOf(a),y=path.indexOf(c);e.classList.toggle('lit',x>=0&&y>=0&&Math.abs(x-y)===1)});if(path.length===n)ok()};draw();
  const find=p=>{if(p.length===n)return p.at(-1)===v.end?p:null;for(const i of near(p.at(-1)))if(!p.includes(i)&&(i!==v.end||p.length===n-1)){const r=find([...p,i]);if(r)return r}return null};
  return{step(){let r;while(!(r=find(path)))path.pop();path=r.slice(0,path.length+1);draw()}}},
 // Show the right thing for each part of the story
 match(box,v,ok,tell,P){let k=0,miss=0;const cards=[...P.cards,...(v.all?P.extra:[])];box.innerHTML='<p class="claim"></p><div class="cards"></div>';const right=()=>[...box.lastChild.children].find(e=>e.dataset.k===P.cards[P.rounds[k].right][1]);
  const draw=first=>{const q=P.rounds[k];miss=0;face(q.q.w);box.firstChild.innerHTML=`<b>${nm(q.q.w)}:</b> ${tx(q.q.t)}`;box.lastChild.innerHTML='';(v.all?[...cards].sort((a,b)=>a[1]<b[1]?-1:1):cards).forEach(c=>{const e=btn('opt card',ART.item(c[1])+`<span>${esc(c[0])}</span>`,e=>{if(c!==P.cards[q.right]){SOUND.fx('soft');e.disabled=true;if(++miss>1)right().classList.add('right');return tell(q.no)}SOUND.fx('good');box.lastChild.innerHTML=`<div class="join"><span>${ART.item(c[1])}<b>${esc(c[0])}</b></span></div>`;tell(q.yes);if(++k===P.rounds.length)return ok(1);btn('opt mid','Go on',()=>draw(),box.lastChild).focus({preventScroll:true})},box.lastChild);e.dataset.k=c[1]});if(!first){$('panel').querySelector('.hint').hidden=true;say([{v:q.q.v}])}};draw(1);
  return{lead:[{v:P.rounds[0].q.v}],step(){const e=right();e?e.classList.add('right'):box.querySelector('.mid')?.click()}}},
 // Their words, and what they mean. Only the ones that he has found, unless he skipped ahead
 glyph(box,v,ok,tell,P){const all=Object.keys(WORD),mine=all.filter(w=>s.v['w_'+w]),L=(mine.length?mine:all).slice(0,hard()?5:3),R=rng(77);let k=0;box.innerHTML='<div class="sign"></div><div class="keys"></div>';
  const draw=()=>{const w=L[k];let o=[w,...all.filter(x=>x!==w).sort(()=>R()-.5)].slice(0,hard()?5:3).sort();box.firstChild.innerHTML=glyph(w);box.lastChild.innerHTML='';o.forEach(x=>btn('opt sq',WORD[x],e=>{if(x!==w){SOUND.fx('soft');e.disabled=true;return tell(P.h1)}SOUND.fx('good');if(++k===L.length)return ok();draw()},box.lastChild))};draw();
  return{step(){[...box.lastChild.children].find(e=>e.textContent===WORD[L[k]])?.classList.add('right')}}}};
function play(P,v,then){let n=0,over=0;face(P.q.w);panel(tag(P.q.w)+`<p class="ask">${tx(P.q.t)}</p>${v.clues?`<ul class="clues">${v.clues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}<p class="hint" hidden></p><div class="pz ${P.kind}"></div><div class="row"><button class="plain" id="pzh">Give me a hint</button><button class="plain" id="pzs" hidden>Let the crew do it</button></div>`,0,'busy');
 const box=$('panel').querySelector('.pz'),p=$('panel').querySelector('.hint'),row=$('pzh').parentNode,tell=l=>{p.hidden=false;p.innerHTML=(l.w==='N'?'':`<b>${nm(l.w)}:</b> `)+tx(l.t);face(l.w);say([{v:l.v}])},ok=quiet=>{if(over)return;over=1;box.classList.add('won');box.inert=true;row.remove();if(!quiet){SOUND.fx('good');tell(P.ok)}nextBtn('Next',then)},K=PZ[P.kind](box,v,ok,tell,P);if(over)return;
 press($('pzh'),()=>{const h=[P.h1,P.h2][n++];if(h)tell(h);else{K.step();if(!over)tell(ex.do_hint)}$('pzs')&&($('pzs').hidden=n<2)});press($('pzs'),then);
 const li=[...$('panel').querySelectorAll('.clues li')];say([{v:P.q.v},...(K.lead||[]),...(v.cv||[]).map((c,i)=>({v:c,el:li[i]}))])}
function solve(P){const then=()=>{mark();s.i++;show()};
 if(!opt.lvl){let k=0;const L=P.rounds.flatMap(r=>[r.q,r.yes]),step=()=>{const l=L[k];face(l.w);panel(tag(l.w)+`<p>${tx(l.t)}</p>`,0,'say');nextBtn('Next',()=>++k<L.length?step():then());say([{v:l.v}])};return step()}
 play(P,hard()&&P.h||P.m||P.h,then)}

// ---------- season two: the glass chart ----------
// He picks a light, the ship scans it, and then he decides to go or not. The places can be done in any order.
function scan(){const R=STORY.regions,did=r=>s.v['d_'+r.id],n=R.filter(did).length,last=n>3&&!s.v.d_fin?STORY.end:null,L=[...R,...(last?[last]:[])];if(!L.some(r=>!did(r))){face();s.done=1;save();panel(`<h2>All five lights</h2><p>${esc(ex.sc_done.t)}</p>`);nextBtn('Back to the start',()=>title());return say([{v:ex.sc_done.v}])}face();const old=r=>s.v['sc_'+(r.id||'end')];
 const way=(s.v.tale||[]).map(t=>R.find(r=>nodes[t]&&r.ep===ep(nodes[t].ch)&&did(r))).filter((r,i,a)=>r&&a.indexOf(r)===i);
 panel(`<h2>${last?esc(ex.sc_4.t):esc(ex.sc_q.t)}</h2><div class="chart"><svg viewBox="0 0 100 50" aria-hidden="true">${(()=>{const q=rng(4242);return Array.from({length:150},()=>`<circle cx="${(q()*100).toFixed(1)}" cy="${(q()*50).toFixed(1)}" r="${(.08+q()*q()*.24).toFixed(2)}" opacity="${(.3+q()*.7).toFixed(2)}"/>`).join('')})()}${way.length?`<path d="M50 47${way.map(r=>`L${r.x} ${r.y/2}`).join('')}${last?`L${last.x} ${last.y/2}`:''}"/>`:''}</svg><img class="me" alt="" src="${PIX.lark}">${L.map(r=>`<button class="spot${did(r)?' did':old(r)?' old':''}${r===last?' new':''}" style="left:${r.x}%;top:${r.y}%"${did(r)?' disabled':''}><i></i><span>${did(r)?'✓ ':''}${esc(old(r)||did(r)?r.n:'Scan')}</span></button>`).join('')}</div>`,0,'busy');
 const b=[...$('panel').querySelectorAll('.spot')];b.forEach((e,k)=>press(e,()=>reading(L[k])));say([{v:last?ex.sc_4.v:ex.sc_q.v}])}
function reading(r){const id=r.id||'end',done=()=>{s.v['sc_'+id]=1;save();report(r)};if(s.v['sc_'+id]||!opt.lvl||!r.tune)return done();const g=r.tune,k=hard()?3:2;
 play({kind:'tune',q:ex.sc_t,h1:ex.sc_h1,h2:ex.sc_h2,ok:ex.sc_ok},{goal:g.slice(0,k),start:g.slice(0,k).map((x,i)=>x>2?x-2+(i===1):x+2)},done)}
function report(r){let k=0;const pic={quayside:'quay',glassworld:'w_glass',strait:'rock1',dorrworld:'w_dorr',storm:'w_storm'}[r.pic]||'third',head=`<div class="scanned"><img alt="" src="${PIX[pic]}"><div><h2>${esc(r.n)}</h2><p>${esc(r.raw)}</p></div></div>`,step=()=>{const l=r.rep[k];face(l.w);const end=k===r.rep.length-1;panel(head+`<div class="told">${r.rep.slice(0,k+1).map(l=>`<p><b>${nm(l.w)}:</b> ${tx(l.t)}</p>`).slice(-2).join('')}</div>`,0,'busy');
   if(!end)nextBtn('Next',()=>{k++;step()});else{nextBtn('Set a course',()=>{mark();SOUND.fx('warp');s.n=chs[r.ch-1].start;s.i=0;s.card=1;show()});wide('Not now. Scan somewhere else',scan)}say([...(k?[]:[{v:r.v},{v:r.rv}]),{v:l.v},...(end?[{v:ex.sc_go.v}]:[])])};step()}

// ---------- things you carry ----------
const own=()=>Object.keys(ITEMS).filter(k=>ITEMS[k].k==='c'?s.v['i_'+k]||k==='lamp':s.v['i_'+k]||STORY.always.includes(k)||ch()>20&&STORY.always2.includes(k)),has=k=>own().includes(k),lose=l=>(l||[]).forEach(k=>s.v['i_'+k]=0);
const want=room=>STORY.gifts.find(g=>g.room===room&&!s.v[g.id]);
const card=(k,x='')=>`<button class="opt card${x}" data-i="${k}">${ART.item(k)}<span>${esc(ITEMS[k].n)}</span></button>`;
const shelves=(x)=>{const o=own();return[['c','Your pockets'],['s','Ship’s stores']].map(([k,t])=>[t,o.filter(i=>ITEMS[i].k===k)]).filter(a=>a[1].length).map(([t,l])=>`<div class="shelf"><h3>${t}</h3><div class="cards">${l.map(i=>card(i,x)).join('')}</div></div>`).join('')};
// Choose one thing, or one and then another. A wrong pick only gets a remark, and after two of them the right things light up.
function choosing(u,no,then,skip){const sel=[];let miss=0;face(u.ask.w);panel(tag(u.ask.w)+`<p class="ask">${tx(u.ask.t)}</p><p class="hint" hidden></p><div class="shelves" style="--a:${Math.max(2,own().filter(i=>ITEMS[i].k==='c').length)}fr;--b:${own().filter(i=>ITEMS[i].k==='s').length}fr">${shelves()}</div>${skip?'<div class="row"><button class="plain" id="skip">Nothing just now</button></div>':''}`,0,'busy');
 const p=$('panel').querySelector('.hint'),b=[...$('panel').querySelectorAll('.card')],tell=l=>{p.hidden=false;p.innerHTML=(l.w==='N'?'':`<b>${nm(l.w)}:</b> `)+tx(l.t);say([{v:l.v}])},glow=()=>b.forEach(e=>u.need.includes(e.dataset.i)&&e.classList.add('right'));
 b.forEach(e=>press(e,()=>{const k=e.dataset.i;if(sel.includes(k))return;
  if(u.need.includes(k)){sel.push(k);e.classList.add('sel');SOUND.fx(sel.length===u.need.length?'good':'tap');if(sel.length===u.need.length)return then();tell(ex.use_one);return}
  miss++;SOUND.fx('soft');e.disabled=true;const far=opt.lvl>1?3:2;if(miss>=far)glow();tell(miss===far&&u.hint?.t?u.hint:no(k)||(miss>=far?ex.use_look:ex.use_no))}));
 if(skip)press($('skip'),skip);say([{v:u.ask.v}])}
const joined=l=>`<div class="join">${l.map(k=>`<span>${ART.item(k)}<b>${esc(ITEMS[k].n)}</b></span>`).join('<i>+</i>')}</div>`;
function use(u){if(!opt.lvl){u.need.forEach(k=>s.v['i_'+k]=1);lose(u.lose);s.i++;face();panel(joined(u.need));got=[];return nextBtn('Next',()=>{mark();show()})}
 u.need.forEach(k=>{if(!has(k))s.v['i_'+k]=1});choosing(u,k=>u.no?.[k],()=>{mark();lose(u.lose);s.i++;if(u.ok){face(u.ok.w);panel(tag(u.ok.w)+`<p>${tx(u.ok.t)}</p>`,0,'say');nextBtn('Next',show);return say([{v:u.ok.v}])}if(u.need.length<2)return show();face();panel(joined(u.need));nextBtn('Next',show)})}
// On an evening aboard, the right thing for the right person. It can wait, and it can be skipped.
function gift(g){const off=()=>{mark();s.gift=0;show()};if(!g||!g.need.every(has)){if(!g)return off();face(g.ask.w);panel(tag(g.ask.w)+`<p>${tx(g.ask.t)}</p>`,0,'say');nextBtn('Next',off);return say([{v:g.ask.v}])}
 const give=()=>{mark();s.v[g.id]=1;s.gift=0;lose(g.lose);apply([g.fx]);s.log.push([ch(),0,`You gave ${ART.NAMES[g.to][0]} the ${g.need.map(k=>ITEMS[k].n.toLowerCase()).join(' and the ')}.`]);if(g.get)apply(['i_'+g.get]);face(g.ok.w);panel(tag(g.ok.w)+`<p>${tx(g.ok.t)}</p>`,0,'say');nextBtn('Next',show);say([{v:g.ok.v}])};
 if(opt.lvl)return choosing({...g,hint:0},()=>g.no,give,off);
 face(g.ask.w);panel(tag(g.ask.w)+`<p class="ask">${tx(g.ask.t)}</p>${joined(g.need)}`,0,'busy');nextBtn(`Give ${ART.NAMES[g.to][0].split(' ').pop()} the ${g.need.map(k=>ITEMS[k].n.toLowerCase()).join(' and the ')}`,give);const d=document.createElement('div');d.className='row';d.innerHTML='<button class="plain">Nothing just now</button>';$('panel').append(d);press(d.firstChild,off);say([{v:g.ask.v}])}
// The words from the family, at the very end. They are in message.json.
function letter(){const m=STORY.note;face();panel(`<h2>A message for ${esc(cap())}</h2>${m.text.split(/\n+/).map(t=>`<p>${tx(t)}</p>`).join('')}${m.from?`<p class="from">${esc(m.from)}</p>`:''}`);SOUND.fx('good');nextBtn('Next',()=>{mark();s.i++;show()});say([{v:m.v}])}

// Three rounds of looking closely. Nothing can be lost: a wrong pick only gets a remark, and changes one line afterwards.
function read(c){let k=0,good=0;const LAN={bright:'Her lantern is bright.',flicker:'Her lantern is flickering.',low:'Her lantern is burning low.'},gate=c.kind==='gate';
 const line=l=>tag(l.w)+`<p>${tx(l.t)}</p>`;
 if(!opt.lvl){const L=c.rounds.flatMap(q=>[q.say,q.yes]),step=()=>{const l=L[k];face(l.w);panel(line(l),0,'say');nextBtn('Next',()=>{if(++k<L.length)return step();mark();s.v.deal=1;s.i++;show()});say([{v:l.v}])};return step()}
 const ask=()=>{const q=c.rounds[k];face(q.say.w);panel(line(q.say)+(gate?'':`<div class="tell">${ART.lantern(q.pic)}<b>${LAN[q.pic]}</b></div>`)+`<p class="hint">${esc(c.rule.t)}</p><div class="trio">${c.opts.map((o,j)=>`<button class="opt">${gate?ART.gate(q.pic[j]):''}<span>${esc(o.t)}</span></button>`).join('')}</div>`,0,'busy');
  const b=[...$('panel').querySelectorAll('.opt')];b.forEach((e,j)=>press(e,()=>{const ok=j===q.right,l=ok?q.yes:q.no;good+=ok;SOUND.fx(ok?'good':'soft');face(l.w);panel(line(l),0,'say');
   nextBtn('Next',()=>{if(++k<c.rounds.length)return ask();mark();s.v.deal=good>1?1:0;s.i++;show()});say([{v:l.v}])}));
  say([{v:q.say.v},...(k?[]:[{v:c.rule.v}]),...c.opts.map((o,j)=>({v:o.v,el:b[j]}))])};ask()}

// ---------- the end ----------
const FEEL={PELL:['pell','Thinks you’re the best captain in the whole service, and would fly into anything if you asked.','Has written your name in the front of her rule book.','Likes you a lot, and is still a little nervous of you.'],RUTH:['ruth','Would follow you anywhere, and doesn’t mind who knows it.','Trusts you, and is proud to serve with you.','Thinks you’ll do. She’s keeping an eye on you.'],DUNN:['dunn','Named his best tomato after you, and saves you a seat by the engine.','Has started to pour your tea without asking.','Says you’re all right, for somebody with a clean uniform.'],OLLO:['ollo','Tells everyone that you’re a genius, and then sings about it.','Counts you as part of his choir.','Has a great many more things to show you.'],HASK:['hask','Has closed the book on you. You are a friend of the Corrin.','Has written your name in ink.','Respects you. For Hask, that is a lot.'],KEEPER:['keeper','Has never had a friend like you, in eight hundred years.','Will always remember your kindness.','Remembers that you came.']},feel=w=>FEEL[w][petals(w)>3?1:petals(w)>2?2:3],CORE=Object.keys(FEEL);
FEEL.SARN=['sarn','Would follow you off the edge of any chart, and has written that down.','Has stopped apologizing for things that aren’t his fault.','Is still sure that you’ll send him home. He’s wrong.'];const crewNow=()=>ch()>20?['PELL','SARN','OLLO','DUNN','RUTH']:CORE;
const crew=(f,who=CORE)=>`<ul class="crew">${who.map(w=>`<li>${ART.face(w)}<span><b>${nm(w)}</b>${f(w)}</span></li>`).join('')}</ul>`;
// Five petals show how warmly someone feels about the captain.
const petals=w=>{const v=s.v[FEEL[w][0]]||0;return 1+(v>0)+(v>2)+(v>5)+(v>9)},pet=w=>!FEEL[w]?'':`<span class="pet" role="img" aria-label="${petals(w)} of 5 petals"><svg viewBox="4 4 52 52">${ART.clasp(petals(w),30,31,1.15)}</svg></span>`;
const wide=(t,f)=>{const b=document.createElement('button');b.className='opt mid';b.textContent=t;press(b,f);$('panel').append(b);return b};
// Season two keeps the story so far in the order that it was played
const tale=()=>{if(ch()>20&&!(s.v.tale||[]).includes(s.n))s.v.tale=[...(s.v.tale||[]),s.n]};
// Home from one of the places on the glass chart
function back2(st){face();s.done=1;const k=ep(ch()),E=eps[k-1],e=E.ends.find(x=>s.v[x[0]]);if(e&&!ends.includes(e[0])){ends.push(e[0]);store.set('merrow-endings',ends)}save();
 panel(`<h2>${esc(E.t)}</h2><p>${esc(st.t)}</p>${e?`<p>How it ended: <b>${esc(e[1])}</b></p>`:''}<h2 style="font-size:1.1em">How your crew feels about you</h2>${crew(w=>feel(w)+pet(w),crewNow())}`);SOUND.fx('good');
 nextBtn('Back to the bridge',()=>{mark();tale();s.done=0;const R=STORY.regions,g=R.find(x=>x.ep===k);if(g)s.v['d_'+g.id]=1;const n=R.filter(x=>s.v['d_'+x.id]).length;for(let i=1;i<6;i++)s.v['n'+i]=i===n?1:0;s.n='hm';s.i=0;s.card=0;show()});
 if(s.five&&ep(s.five.ch)===k)wide('Try a different ending',()=>{const five=s.five;s=unsnap(five.snap,{hist:[],five});s.done=0;show()});say([{v:st.v}])}
function fin(st){face();s.done=1;tale();const k=ep(nodes[s.n].ch),E=eps[k-1].ends,e=E.find(x=>s.v[x[0]]);if(e&&!ends.includes(e[0])){ends.push(e[0]);store.set('merrow-endings',ends)}save();
 if(k===4){const all=store.get('merrow-carry',{});all[S2]=s.v;store.set('merrow-carry',all)}
 const last=k===4||k===eps.length,road=last?eps.filter((p,i)=>(i>3)===(k>4)&&p.ends.length>1).map(p=>[p.t,p.ends.find(x=>s.v[x[0]])?.[1]]).filter(x=>x[1]):[];
 panel(`<h2>${last?'The End':esc(eps[k-1].t)}</h2><p>${esc(st.t)} Thank you, ${esc(cap())}.</p>${last?`<h3>The voyage of the Larkspur</h3><ul class="did">${road.map(x=>`<li>${esc(x[0])}: <b>${esc(x[1])}</b></li>`).join('')}</ul>`:`<p>Your ending: <b>${e?esc(e[1]):''}</b></p>`}<h2 style="font-size:1.1em">What your crew thinks of you</h2>${crew(w=>feel(w)+pet(w),crewNow())}<p>There are three endings.</p><div class="ends">${E.map(x=>`<span class="${ends.includes(x[0])?'got':''}">${ends.includes(x[0])?'✓ '+esc(x[1]):'Not seen yet'}</span>`).join('')}</div>`);
 if(!last)nextBtn('Go on: walk around the ship',()=>{mark();s.done=0;s.n=chs[nodes[s.n].ch].start;s.i=0;s.card=1;show()});
 if(k===4)nextBtn('The voyage goes on: season two',()=>seasonTwo());
 const more=k>4&&STORY.regions.some(x=>!s.v['d_'+x.id]);if(more)nextBtn('Go on exploring',()=>{mark();s.done=0;s.v.d_fin=1;s.n='cs';s.i=0;s.card=0;show()});
 if(s.five&&ep(s.five.ch)===k)wide('Try a different ending',()=>{const five=s.five;s=unsnap(five.snap,{hist:[],five});s.done=0;show()});
 (last&&k>4&&!more?nextBtn:wide)('Back to the start',()=>title());say([{v:st.v},...(last?[{v:ex.end.v}]:[])])}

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
// The Larkspur, cut open, with every room in its place. The picture is 1600 by 800; models/cutaway.py has the same table.
// Room: [left, top, width, height, the spot outside its door]. Everybody walks along the corridor; the lift goes up to the lookout.
const CUT={garden:[332,266,216,410,[592,471]],galley:[566,266,240,170,[686,471]],cabin:[858,266,240,170,[978,471]],bridge:[1116,266,244,170,[1238,471]],bay:[566,506,346,170,[739,471]],starlab:[932,506,328,170,[1096,471]],lookout:[702,72,260,166,[832,330]]},LIFT=[832,471];
const pc=(a,b)=>a/b*100+'%',cell=k=>{const[x,y,w,h]=CUT[k];return`--x:${pc(x,1600)};--y:${pc(y,800)};--w:${pc(w,1600)};--h:${pc(h,800)}`},where=()=>CUT[s.at]?s.at:'bridge',stillness=()=>root.dataset.still!=null||matchMedia('(prefers-reduced-motion:reduce)').matches;
const cutaway=open=>{const[x,y]=CUT[where()][4];return`<div class="cut" aria-hidden="true"><div class="cutin"><img alt="" src="${PIX.cutaway}">${Object.keys(CUT).filter(k=>!open.includes(k)).map(k=>`<i class="dim ${k}" style="${cell(k)}"></i>`).join('')}<i class="lit" hidden></i><svg viewBox="0 0 1600 800"><polyline class="way" points=""/></svg><b class="you" style="left:${pc(x,1600)};top:${pc(y,800)}">You</b></div></div>`};
// On a wide screen the rooms in the ship are the buttons. On a small one, or with very large letters, the ship stands above a list of rooms.
const fitShip=()=>{const e=document.querySelector('.aboard');if(!e)return;const w=Math.min(document.documentElement.clientWidth-20,(innerHeight-$('top').offsetHeight-$('bar').offsetHeight-14)*2),f=Math.min(.74*parseFloat(getComputedStyle(document.body).fontSize),27);document.body.classList.toggle('inship',w>=900&&f<=w*.0188);e.style.setProperty('--cw',w+'px')};
addEventListener('resize',fitShip);
// Bring a room up close until it fills the screen, or start from there and draw back
const closeUp=(k,back,ms)=>{const wide=document.body.classList.contains('inship'),e=document.querySelector(wide?'.aboard':'.cutin'),box=wide?{left:0,top:0,width:innerWidth,height:innerHeight}:e.parentNode.getBoundingClientRect(),v=e.getBoundingClientRect(),[x,y,w,h]=CUT[k],cx=(x+w/2)/1600,cy=(y+h/2)/800,z=Math.max(box.width/(w/1600*v.width),box.height/(h/800*v.height));
 e.style.transformOrigin=`${cx*100}% ${cy*100}%`;const near={transform:`translate(${box.left+box.width/2-v.left-cx*v.width}px,${box.top+box.height/2-v.top-cy*v.height}px) scale(${z})`},far={transform:'none'};
 return e.animate(back?[near,far]:[far,near],{duration:ms,easing:back?'cubic-bezier(.2,.7,.2,1)':'cubic-bezier(.6,0,.7,.4)',fill:back?'none':'forwards'})};
let cameFrom='',ahead=[];   // ahead: the room pictures, fetched before they are needed
const comeOut=()=>{const k=cameFrom;cameFrom='';if(k&&k===s.at&&!stillness()&&document.body.animate)closeUp(k,1,750)};
// The captain goes from the last room to the next one, and then the door opens. A click anywhere, or any key, skips the walk.
function walkTo(k,btn,then){const you=document.querySelector('.you'),from=where();if(!you||!you.animate||stillness()){cameFrom='';return then()}
 const A=CUT[from][4],B=CUT[k][4],P=[A];if(from!==k){if(from==='lookout'||k==='lookout')P.push(LIFT);P.push(B)}const len=P.slice(1).map((p,i)=>Math.hypot(p[0]-P[i][0],p[1]-P[i][1])),all=len.reduce((a,b)=>a+b,0),ms=all?Math.min(1900,600+all*1.7):0,at=p=>({left:pc(p[0],1600),top:pc(p[1],800)});
 let done=0,t=0,run=0;const lit=document.querySelector('.lit'),cover=document.createElement('div');cover.className='walkcover';document.body.append(cover);btn.classList.add('chosen');lit.hidden=false;lit.className='lit '+k;lit.style.cssText=cell(k);
 const end=()=>{if(done)return;done=1;clearTimeout(t);cover.remove();removeEventListener('keydown',key,true);if(!you.isConnected)return;cameFrom=k;then()},key=e=>{e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)end()};
 cover.onclick=()=>{if(performance.now()-began>300)end()};const began=performance.now();addEventListener('keydown',key,true);if(!document.body.classList.contains('inship'))scrollTo({top:0});
 document.querySelector('.way').setAttribute('points',P.map(p=>p.join()).join(' '));
 if(ms){let sum=0;you.animate(P.map((p,i)=>({...at(p),offset:i?(sum+=len[i-1])/all:0})),{duration:ms,easing:'ease-in-out',fill:'forwards'});SOUND.fx(P.length>2?'lift':'steps')}
 t=setTimeout(()=>{if(!you.isConnected)return end();if(document.body.classList.contains('inship'))document.querySelector('.aboard').classList.add('entering');closeUp(k,0,620);t=setTimeout(end,600)},ms+120)}
function hub(st){face();const h=s.n,rooms=st.o.filter(o=>!o.end),out=st.o.find(o=>o.end),been=s.been||(s.been=[]),some=rooms.some(o=>been.includes(o.to)),n=left(h),ready=o=>{const g=been.includes(o.to)&&want(o.to);return g?g.need.every(has)?2:1:0},shut=o=>ready(o)<2&&(been.includes(o.to)?stayed(o.to)||!LOOK[o.to]||n<STAY:n<1);
 const roomArt=o=>ART.room(nodes[o.to].pic)||'bridge';
 panel(`<div class="aboard"><div class="ask"><h2>${n||rooms.some(o=>!shut(o))?esc(ex.deck_q.t):'The evening is over.'}</h2>${lampRow(h,n?'Looking in takes one lamp. Staying takes two more.':'Your lamps are out for tonight.')}</div>${cutaway(rooms.map(roomArt))}<div class="deck">${rooms.map(o=>{const b=been.includes(o.to),y=ready(o),a=roomArt(o);return`<button class="room${b?' been':''}${y>1?' ready':''}" data-at="${a}" style="${cell(a)}"${shut(o)?' disabled':''}><span class="faces" style="background-image:url('${PIX['r_'+a]}')">${o.who.map(w=>ART.face(w)).join('')}</span><span class="tag"><b>${esc(o.t)}</b><small>${y?esc(want(o.to).hint):b?stayed(o.to)?'✓ You stayed':'✓ Looked in':n<1?'No time tonight':o.who[0]==='HASK'?'A call from Hask':o.who.map(w=>ART.NAMES[w][0].split(' ').pop()).join(' and ')}</small></span></button>`}).join('')}</div></div>`,0,'hub');
 $('panel').querySelectorAll('.room').forEach((e,k)=>press(e,()=>{const o=rooms[k],back=ready(o)>1;if(shut(o))return;hush();walkTo(roomArt(o),e,()=>{mark();s.at=roomArt(o);if(back){const nd=nodes[o.to];s.gift=want(o.to).id;s.pic=nd.pic;s.mus=nd.mus;s.st=nd.st;return show()}const again=been.includes(o.to);if(!again){been.push(o.to);spend(h,1)}s.room=o.to;s.n=o.to;s.i=again&&LOOK[o.to]?LOOK[o.to][0]:0;show()})}));
 const b=nextBtn(out.t,()=>{mark();s.room=s.at=0;s.n=out.to;s.i=0;show()});$('panel').querySelector('.deck').append(b);b.blur();ahead=rooms.map(o=>{const m=new Image();m.src=PIX['r_'+roomArt(o)];m.decode?.().catch(()=>{});return m});fitShip();comeOut();say(some?[]:[{v:ex.deck_q.v}]);}
function next(st){face();s.done=1;save();const c=nodes[s.n].ch,k=ep(c)+1,home=Object.keys(nodes).find(n=>nodes[n].ch===c&&nodes[n].s[0].k==='hub');
 panel(`<h2>The evening is over</h2><p>${esc(st.t)}</p><h2 style="font-size:1.1em">How your crew feels about you</h2>${crew(w=>feel(w)+pet(w))}`);
 nextBtn('Go on: '+eps[k-1].t,()=>{mark();s.done=0;s.n=chs[eps[k-1].ch-1].start;s.i=0;s.card=1;show()});if(left(home)>0||roomsOf(home).some(o=>(s.been||[]).includes(o.to)&&want(o.to)?.need.every(has)))wide('Keep walking around the ship',()=>{mark();s.done=0;s.n=home;s.i=0;show()});wide('Stop for now',()=>{s.done=0;s.n=chs[eps[k-1].ch-1].start;s.i=0;s.card=1;save();title(1)});say([{v:st.v}])}

// ---------- turn-based ship battle ----------
// The other ship always shows what it is about to do. One order a turn. If the Larkspur runs out of hull, Dunn patches her and the fight goes on.
// What each fight does, says and allows is in sequences.json.
// Shots, shields and shaking on the main viewer
const fight=(k,big,held)=>{if(!k)return;const f=$('fx'),v=$('view').getBoundingClientRect(),at=q=>{const e=[...document.querySelectorAll('#scene '+q)].pop()?.getBoundingClientRect();return e?[e.x+e.width/2-v.x,e.y+e.height/2-v.y]:[v.width/2,v.height*.45]},a=at('.us'),t=at('.them'),duel=!!document.querySelector('#scene .them'),e=document.createElement('div');
 if(duel){const[p,q]=k==='us'?[a,t]:[t,a],dx=q[0]-p[0],dy=q[1]-p[1];e.innerHTML=`<i class="bolt ${k}" style="left:${p[0]}px;top:${p[1]}px;--l:${Math.hypot(dx,dy)}px;--a:${Math.atan2(dy,dx)}rad"></i><i class="${held?'shield':'boom'} ${k}" style="left:${q[0]}px;top:${q[1]}px"></i>`}else e.innerHTML=`<i class="wave ${k}" style="left:${t[0]}px;top:${t[1]}px"></i>`;
 f.append(e);setTimeout(()=>e.remove(),1500);if(k==='them'&&!held){$('scene').animate?.(root.dataset.still==null?[{transform:'none'},{transform:`translate(${big?14:7}px,-${big?9:4}px)`},{transform:`translate(-${big?12:6}px,5px)`},{transform:'none'}]:[],{duration:big?650:380,delay:350})}};
function battle(C){tune('battle');const HP=C.hp+(hard()?3:0),PLAN=hard()&&C.hard||C.plan,WHAT=C.what,L=k=>C.lines[k]||ex[k],F=C.fire||['Fire','Does'],can=w=>!B.used[w]&&(C.all||petals(w)>1),B={me:5,it:HP,turn:0,used:{},weak:0,note:L('b_start')},name=w=>C.names?.[w]||nm(w);
 const pips=(n,m,c)=>`<span class="pips ${c}" role="img" aria-label="${n} of ${m}">${Array.from({length:m},(_,i)=>`<i class="${i<n?'f':''}"></i>`).join('')}</span>`;
 if(!opt.lvl)return calmFight(C,L);
 const draw=(spoken,help)=>{const said=spoken.slice(-2);face((said.at(-1)||B.note).w);const now=PLAN[B.turn%PLAN.length];
  panel(`<div class="bars"><div><b>Larkspur</b>${pips(B.me,5,'us')}</div><div><b>${C.foe}</b>${pips(B.it,HP,'them')}</div></div>${help?'':(said.length?said:[B.note]).map(n=>`<p class="note"><b>${nm(n.w)}:</b> ${esc(n.t)}</p>`).join('')}<p class="hint">${WHAT[now]}</p><div class="duo"></div>`,0,'busy');
  const box=$('panel').querySelector('.duo'),add=(t,d,f,off)=>{const b=document.createElement('button');b.className='opt';b.innerHTML=`${t}<small>${d}</small>`;b.disabled=!!off;press(b,f);box.append(b)};
  if(help){for(const w in C.help)add(name(w),B.used[w]?'Already helped':can(w)?C.help[w][0]:'Does not know you well enough yet',()=>go(w),!can(w));add('Back','Choose another order',()=>draw([]))}
  else{add(F[0],now==='rest'?(F[1]==='Does'?'Counts for two now':F[1]+' counts for two now'):F[1]==='Does'?'Does one':'Moves it by one',()=>go('fire'));add('Brace','Blocks everything this turn',()=>go('brace'));add('Repair','Mends one',()=>go('fix'),B.me===5);add(C.all?'Call on your friends':'Call on the crew','Each can help once',()=>draw([],1),!Object.keys(C.help).some(can))}
  say(spoken.map(x=>({v:x.v,w:x.w})))};
 const go=o=>{const now=PLAN[B.turn%PLAN.length],out=[],kind=C.help[o]?.[1];let safe=o==='brace'||kind==='guard'||kind==='dodge',hit=0;
  if(o==='fire'){hit=(now==='rest'?2:1)+B.weak;B.weak=0;out.push(hit>1?L('b_fire2'):L('b_fire'))}
  if(o==='fix')B.me=Math.min(5,B.me+1);
  if(kind){B.used[o]=1;out.push(L('b_'+o));if(kind==='guard')hit=1;if(kind==='dodge')hit=2;if(kind==='fix')B.me=Math.min(5,B.me+2);if(kind==='aim')B.weak=2}
  B.it=Math.max(0,B.it-hit);SOUND.fx(hit?'shot':'tap');fight(hit?'us':'');
  if(!B.it){mark();panel(`<div class="bars"><div><b>Larkspur</b>${pips(B.me,5,'us')}</div><div><b>${C.foe}</b>${pips(0,HP,'them')}</div></div><h2>${C.all?'You held it!':'You won!'}</h2><p>${esc(L('b_win').t)}</p>`);SOUND.fx('good');nextBtn('Next',()=>{s.i++;show()});s.alert=0;face(L('b_win').w);say([...out,L('b_win')].map(x=>({v:x.v,w:x.w})));return}
  const dmg=safe?0:now==='peck'?1:now==='blast'?(hard()?4:3):0;
  if(dmg){B.me=Math.max(0,B.me-dmg);SOUND.fx('hit');fight('them',dmg>1);out.push(dmg>1?L('b_big'):L('b_hurt'))}else if(safe&&(now==='peck'||now==='blast')){SOUND.fx('shield');fight('them',0,1);if(o==='brace')out.push(L('b_brace'))}else if(o==='brace')out.push(now==='peck'||now==='blast'?L('b_brace'):L('b_miss'));
  if(!B.me){B.me=4;out.push(L('b_save'))}
  B.turn++;B.note=out.at(-1)||L('b_'+PLAN[B.turn%PLAN.length]);const warn=L('b_'+PLAN[B.turn%PLAN.length]);draw(out.includes(warn)||B.note===warn?[...out,...(out.includes(warn)?[]:[warn])]:[...out,warn])};
 draw([L('b_start'),L('b_'+PLAN[0])])}

// On Easy a fight is one choice, and every choice wins it
function calmFight(C,L){const O=['a','b','c'].map(k=>ex[(C.fire?'es_':'eb_')+k]),R=C.fire?[['b_rest','b_fire2'],['b_brace','b_fire'],['b_peck','b_fire']]:[['b_OLLO','b_fire2'],['b_PELL'],['b_brace','b_fire']],st=L('b_start');face(st.w);
 panel(`<p class="note"><b>${nm(st.w)}:</b> ${esc(C.easy||ex.eb_q.t)}</p><div class="opts">${O.map(o=>`<button class="opt">${esc(o.t)}</button>`).join('')}</div>`,0,'busy');
 const b=[...$('panel').querySelectorAll('.opt')];b.forEach((e,k)=>press(e,()=>{mark();const l=[...R[k].map(L),L('b_win')];let i=0;SOUND.fx(k===2?'shield':'shot');fight(k===2?'them':'us',1,k===2);
  const step=()=>{const x=l[i];face(x.w);panel(tag(x.w)+`<p>${esc(x.t)}</p>`,0,'say');if(i===l.length-1)SOUND.fx('good');nextBtn('Next',()=>{if(++i<l.length)return step();s.i++;s.alert=0;show()});say([{v:x.v}])};step()}));
 say([{v:ex.eb_q.v},...O.map((o,k)=>({v:o.v,el:b[k]}))])}

// ---------- title and story so far ----------
const recapSteps=()=>{const c=nodes[s.n].ch,r=[];if(c>20)return(s.v.tale||[]).filter(n=>nodes[n]).map(n=>({...nodes[n].s.at(-1),c:nodes[n].ch}));for(const n in nodes){const k=nodes[n].ch;if(k<c)nodes[n].s.forEach(x=>(x.k==='fin'||x.k==='end'&&ep(k)===ep(c)&&!eve(c))&&r.push({...x,c:k}))}return r};
const going=()=>s&&!(s.done&&([4,eps.length].includes(ep(ch()))||s.n==='cs'))&&(s.hist.length||s.i||s.n!=='c1');
// The opening titles. They can be skipped with any key or click.
const opening=then=>()=>{hush();document.body.className='title film';$('panel').innerHTML='';call();$('cast').innerHTML='';pic='';INTRO.play({cap:cap(),text:k=>ex['intro_'+k].t,voice:opt.voice?async k=>{await load(0);return url(ex['intro_'+k].v)}:null,rate:opt.speed?1:.85,still:root.dataset.still!=null||matchMedia('(prefers-reduced-motion:reduce)').matches},then)};
function title(bye){hush();{const k=s;s=null;pic='';scene('title');s=k}SOUND.mood='title';SOUND.room('space');spots=[];$('cast').innerHTML='';call();const on=going(),e=on&&eps[ep(nodes[s.n].ch)-1];
 panel(`<h1 class="logo">${LOGO}</h1><p>${bye?'Your place is saved. See you soon, '+esc(cap())+'.':on?`Welcome back, ${esc(cap())}.<br>${esc(epFull(eps.indexOf(e)+1))}`:'You are the captain. Take all the time you need.'}</p>`,1);
 if(!on&&!over1()&&INTRO.load&&root.dataset.still==null)setTimeout(()=>INTRO.load('a'),1200);   // a new captain sees the opening soon
 nextBtn(on?'Continue':over1()?'Choose a season':'Start the story',()=>{if(on)return resume();if(over1())return seasons();naming(()=>levels(opening(()=>{s=fresh();show()})))});
 const r=document.createElement('div');r.className='row';r.innerHTML=(over1()?on?'<button class="plain" id="pick">Seasons</button>':'':reached(2)?'<button class="plain" id="pick">Go to a chapter</button>':'')+(saves().length?'<button class="plain" id="saved">Saved games</button>':'')+'<button class="plain" id="replay">Watch the opening</button><button class="plain" id="tset">Settings</button>';$('panel').append(r);press($('tset'),settings);$('saved')&&press($('saved'),savedGames);$('pick')&&press($('pick'),over1()?seasons:choose);press($('replay'),opening(()=>title(bye)));
 // A way in for testers: seven clicks on the first line open season two
 let taps=0;const q=$('panel').querySelector('p,h2');if(q)q.onclick=()=>{if(++taps===7)seasonTwo()}}
const NAME='<input id="cname" type="text" maxlength="18" autocomplete="off" spellcheck="false" aria-label="Your name">',keepName=v=>{opt.name=v.replace(/^\s*captain\s+/i,'').replace(/[\[\]<>]/g,'').trim().slice(0,18);store.set('merrow-settings',opt);status()};
function naming(then){panel(`<h2>What’s your name, Captain?</h2><p>The crew will use it. You can also leave it empty.</p><label class="name"><b>Captain</b>${NAME}</label>`,1);const i=$('cname');i.value=opt.name;const f=()=>{keepName(i.value);then()},b=nextBtn('That’s me',f);i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();b.click()}};i.focus({preventScroll:true});SOUND.start();say([{v:ex.name_q.v}])}
// How much of a puzzle he wants it to be. It can be changed at any time in the settings.
const LV=[['Easy','Just the story. You make the choices.','lv_0'],['Medium','The story, and some puzzles.','lv_1'],['Hard','The story, harder puzzles, and more of them. You’ll use what you carry.','lv_2']];
function levels(then){panel(`<h2>How would you like to play?</h2><div class="opts">${LV.map(l=>`<button class="opt">${l[0]}<small>${l[1]}</small></button>`).join('')}</div><p class="or">Nothing is timed, and you can’t lose. You can change this in the settings.</p>`,1);
 const b=[...$('panel').querySelectorAll('.opt')];b.forEach((e,k)=>press(e,()=>{opt.lvl=k;store.set('merrow-settings',opt);then()}));say([{v:ex.lv_q.v},...LV.map((l,k)=>({v:ex[l[2]].v,el:b[k]}))])}
const lose1=(t,go,yes='Yes, start it')=>{if(!going()||kept())return go();panel(`<h2>${t}</h2><p>You will lose your place in ${esc(eps[ep(ch())-1].t)}.</p>`,1);nextBtn('No, keep my place',()=>title());wide('Save my place first, then go',()=>keep()?go():noRoom(()=>lose1(t,go,yes)));const y=document.createElement('div');y.className='row';y.innerHTML='<button class="plain" id="yes">'+yes+'</button>';$('panel').append(y);press($('yes'),go)};
const backRow=f=>{const r=document.createElement('div');r.className='row';r.innerHTML='<button class="plain">Back</button>';$('panel').append(r);press(r.firstChild,f)};
// Saved games. The game always remembers one place by itself; these are the places he chose to keep, newest first.
const SLOTS=20,saves=()=>store.get('merrow-saves',[]),same=(a,b)=>JSON.stringify([a.n,a.i,a.v,a.done,a.gift,a.deep])===JSON.stringify([b.n,b.i,b.v,b.done,b.gift,b.deep]),kept=()=>saves().some(x=>same(x.s,s));
// Keeps this place, and says whether that worked: a browser can be full, or told not to store anything
const keep=()=>{save();const t=Date.now(),one=JSON.parse(JSON.stringify(s));one.hist=one.hist.slice(-12);store.set('merrow-saves',[{t,s:one},...saves().filter(x=>!same(x.s,s))].slice(0,SLOTS));return saves()[0]?.t===t};
const placeOf=x=>{const c=chs[nodes[x.n].ch-1],e=eps[c.ep-1];return[epFull(c.ep),c.t===e.t?'':(c.n?'Chapter '+c.n+': ':'')+c.t]},when=t=>new Date(t).toLocaleString([],{weekday:'long',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'});
const noRoom=f=>{panel('<h2>That didn’t work</h2><p>This browser wouldn’t store the game. It may be full, or in a private window. Deleting an old saved game can help.</p>',1);nextBtn('Go back',f)};
function savedGames(){const L=saves().filter(x=>nodes[x.s?.n]);if(!L.length)return title();
 panel(`<h2>Saved games</h2><div class="saves">${L.map(x=>{const[a,b]=placeOf(x.s);return`<div><button class="opt">${esc(a)}<small>${b?esc(b)+'<br>':''}${esc(when(x.t))}</small></button><button class="plain" aria-label="Delete the saved game from ${esc(when(x.t))}">Delete</button></div>`}).join('')}</div>`,1);
 $('panel').querySelectorAll('.saves>div').forEach((e,k)=>{press(e.firstChild,()=>lose1('Open this saved game?',()=>{s=JSON.parse(JSON.stringify(L[k].s));got=[];save();resume()},'Yes, open it'));
  press(e.lastChild,()=>{panel(`<h2>Delete this saved game?</h2><p>${placeOf(L[k].s).filter(Boolean).map(esc).join('<br>')}<br>${esc(when(L[k].t))}</p>`,1);nextBtn('No, keep it',savedGames);const y=document.createElement('div');y.className='row';y.innerHTML='<button class="plain">Yes, delete it</button>';$('panel').append(y);press(y.firstChild,()=>{store.set('merrow-saves',saves().filter(x=>x.t!==L[k].t));savedGames()})})});
 backRow(()=>title());say([{v:ex.saves_q.v}])}
// The Save button at the bottom of the screen
function saveSheet(){const ok=keep();sheet(ok?`<h2>Your game is saved</h2><p>${placeOf(s).filter(Boolean).map(esc).join('<br>')}</p><p>You’ll find it under Saved games on the title page.</p>`:'<h2>That didn’t work</h2><p>This browser wouldn’t store the game. It may be full, or in a private window.</p>',()=>{
  const b=document.createElement('button');b.className='opt mid';b.textContent='Go to the title page';b.onclick=()=>{$('sheet').hidden=true;SOUND.fx('tap');title(ok)};$('sheet').querySelector('.next').before(b)});if(ok)say([{v:ex.saved_q.v}],0)}
// The seasons appear on the first page once the first finale has been finished
function seasons(){panel(`<h2>Choose a season</h2><div class="opts"><button class="opt">Season one: The Keeper of Merrow<small>✓ Finished. Play any part of it again.</small></button><button class="opt">Season two: ${esc(eps[S2-1].t)}<small>${ends.some(x=>eps.at(-1).ends.some(y=>y[0]===x))?'✓ Finished. Play it again.':seen.has('ch:21')?'Under way':'New'}</small></button></div>`,1);
 const b=$('panel').querySelectorAll('.opt');press(b[0],choose);press(b[1],seasonTwo);backRow(()=>title())}
function seasonTwo(){const L=chs.map((c,i)=>({...c,c:i+1})).filter(c=>c.c>21&&seen.has('ch:'+c.c)),start=c=>()=>lose1(c?'Go there now?':'Start season two?',()=>{const f=()=>{s=fresh(S2,c);show()};opt.name?f():naming(f)});
 if(!L.length)return start(0)();
 panel(`<h2>Season two: ${esc(eps[S2-1].t)}</h2>`,1);if(going()&&ch()>20)nextBtn('Continue',resume);wide('From the beginning',start(0));
 const d=document.createElement('div');d.innerHTML=`<p class="or">Or go to a chapter:</p><div class="opts two">${L.map(c=>`<button class="opt">${esc(eps[c.ep-1].t===c.t||c.ep===S2?c.t:eps[c.ep-1].t+': '+c.t)}</button>`).join('')}</div>`;$('panel').append(d);d.querySelectorAll('.opt').forEach((b,i)=>press(b,start(L[i].c)));backRow(seasons)}
// Any part he has reached can be played by itself. If the ones before it were played, their choices still count.
function choose(){const L=eps.slice(0,4).map((e,k)=>k+1).filter(k=>reached(eps[k-1].ch));if(L.length<2)return chapters(1);panel(`<h2>${over1()?'Choose an episode':'Where would you like to go?'}</h2><div class="opts">${L.map(k=>`<button class="opt">${esc(epFull(k))}${eps[k-1].ends.some(x=>ends.includes(x[0]))?'<small>✓ Finished</small>':''}</button>`).join('')}</div>`,1);
 $('panel').querySelectorAll('.opt').forEach((b,k)=>press(b,()=>chapters(L[k])));backRow(()=>over1()?seasons():title())}
// Any chapter can be started too, so a lost place costs him very little.
function chapters(k){const L=chs.map((c,i)=>({...c,c:i+1})).filter(c=>c.ep===k&&reached(c.c)),nmc=c=>(c.n?'Chapter '+c.n+': ':'')+c.t;
 const from=c=>lose1(c?`Go to ${esc(nmc(c).replace(/^C/,'c'))}?`:`Start ${esc(eps[k-1].t)} from the beginning?`,()=>{const f=()=>{s=fresh(k,c?.c);show()};c&&opt.name?f():naming(f)});
 panel(`<h2>${esc(epFull(k))}</h2>`,1);nextBtn('From the beginning',()=>from());
 const d=document.createElement('div');d.innerHTML=L.length>1?`<p class="or">Or go to a chapter:</p><div class="opts two">${L.slice(1).map(c=>`<button class="opt">${esc(nmc(c))}</button>`).join('')}</div>`:'';$('panel').append(d);
 d.querySelectorAll('.opt').forEach((b,i)=>press(b,()=>from(L[i+1])));backRow(()=>eps.slice(0,4).filter(e=>reached(e.ch)).length<2?title():choose())}
function resume(){const r=recapSteps();if(!r.length&&s.card)return show();scene(s.gift?s.pic:curPic());tune();const last=r.at(-1);
 panel(`<h2>The story so far</h2><p>${esc(last?last.t:ex.new.t)}</p>`);nextBtn('Next',show);say([{v:ex.sofar.v},last?{v:last.v,c:last.c}:{v:ex.new.v}])}

// ---------- sheets ----------
let back=null;
const sheet=(h,f)=>{hush();if($('sheet').hidden)back=document.activeElement;$('sheet').innerHTML='<div>'+h+'</div>';$('sheet').hidden=false;$('sheet').scrollTop=0;const b=document.createElement('button');b.className='next';b.textContent=document.body.classList.contains('title')?'Done':'Back to the story';b.onclick=()=>{hush();$('sheet').hidden=true;SOUND.fx('tap');back?.focus?.({preventScroll:true})};$('sheet').firstChild.append(b);b.focus({preventScroll:true});f?.()};
// Who you have met, and from which chapter their full story can be read without giving anything away
const MET={RUTH:[1,1],DUNN:[1,1],OLLO:[1,1],PELL:[1,1],HASK:[3,4],KEEPER:[2,5],TALLOW:[7,10],QUILL:[7,8],JOSIE:[8,9],WICK:[7,11],WREN:[12,15],SOOL:[13,16],SISTER:[14,18],SARN:[21,21],PORT:[23,24],GLASS:[25,26],CRAKE:[27,28],OMM:[29,30],OSH:[34,34]},met=w=>MET[w][0]>20?seen.has('who:'+w)&&ch()>20:nodes[s.n].ch>=MET[w][0],open=w=>MET[w][0]>20?met(w):nodes[s.n].ch>=MET[w][1];
function file(w,from=()=>sofar('crew')){const c=STORY.crew[w],now=c.now.filter(x=>nodes[s.n].ch>x.ch).at(-1),ties=Object.keys(c.ties).filter(open);
 sheet(`<div class="filehead">${ART.face(w)}<div><h2>${esc(c.name)}</h2><p>${esc(c.role)}</p>${pet(w)}</div></div><p>${esc(c.nature.t)}</p><h3>The past</h3><p>${esc(c.past.t)}</p><h3>What ${{KEEPER:'it',DUNN:'he',OLLO:'he',QUILL:'he',WREN:'he',WICK:'it',SOOL:'Sool',SARN:'he',PORT:'it',GLASS:'it',OSH:'Osh'}[w]||'she'} wants</h3><p>${esc(c.wants.t)}</p>${now?`<h3>Lately</h3><p>${esc(now.t)}</p>`:''}${ties.length?'<h3>The others</h3>':''}${ties.map(o=>`<p><b>${ART.NAMES[o][0]}.</b> ${esc(c.ties[o].t)}</p>`).join('')}<button class="next" id="fback" style="margin-bottom:16px">Back</button>`,()=>{$('fback').onclick=()=>{SOUND.fx('tap');from()};$('fback').focus({preventScroll:true})});
 say([c.nature,c.past,c.wants,...(now?[now]:[]),...ties.map(o=>c.ties[o])].map(x=>({v:x.v})),nv)}
const tabs=(l,on)=>`<div class="tabs">${l.map(([k,t])=>`<button data-t="${k}" aria-pressed="${k===on}">${t}</button>`).join('')}</div>`,tabbed=f=>$('sheet').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{SOUND.fx('tap');f(b.dataset.t)});
// The captain's log: the story so far, every choice he made, and how the crew feels about him
function sofar(t='story'){const r=recapSteps(),c=ch(),T=[['story','The story so far'],['did','What you chose'],['crew','Your crew']];
 let h='';if(t==='story')h=(r.length?r:[ex.new]).map(x=>`<p>${tx(x.t)}</p>`).join('');
 if(t==='did'){const g={};s.log.forEach(l=>(g[l[0]]=g[l[0]]||[]).push(l));const k=Object.keys(g).reverse();h=k.length?k.map(k=>`<h3>${esc(eps[chs[k-1].ep-1].t)}${chs[k-1].n?', chapter '+chs[k-1].n:''}: ${esc(chs[k-1].t)}</h3><ul class="did">${g[k].map(l=>`<li>${l[1]?`<i>${tx(l[1])}</i>`:''}<b>${tx(l[2])}</b></li>`).join('')}</ul>`).join(''):'<p>You haven’t had to choose anything yet.</p>'}
 if(t==='crew')h=`<p>Gold petals show how warmly they feel about you.</p>${crew(w=>`<em>${esc(ART.NAMES[w][1])}</em>`+(FEEL[w]?feel(w)+pet(w):'')+(open(w)?`<button class="file" data-w="${w}">Read more<span class="sr"> about ${ART.NAMES[w][0]}</span></button>`:''),Object.keys(MET).filter(met))}`;
 sheet(`<h2>${opt.name?esc(cap())+'’s log':'Captain’s log'}</h2>${tabs(T,t)}<div class="pg">${h}</div>`,()=>{tabbed(sofar);$('sheet').querySelectorAll('.file').forEach(b=>b.onclick=()=>{SOUND.fx('tap');file(b.dataset.w)})});
 say(t==='story'?[{v:ex.sofar.v},...(r.length?r.slice(-3):[ex.new]).map(x=>({v:x.v,c:x.c}))]:[])}
// Everything in his pockets and in the ship's stores
function bag(k){const it=ITEMS[k];sheet(`<h2>Items</h2>${it?`<div class="look">${ART.item(k)}<div><h3>${esc(it.n)}</h3><p>${esc(it.d)}</p></div></div>`:'<p>Choose one to look at it. When you need one of them in the story, you’ll be asked.</p>'}<div class="shelves">${shelves()}</div>`,()=>$('sheet').querySelectorAll('.card').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.i===k);b.onclick=()=>{SOUND.fx('tap');bag(b.dataset.i)}}));say([{v:it?it.v:ex.items_q.v}],nv)}
// The encyclopedia. Things he has not come across yet are only shown as gaps to fill.
const COD=[...STORY.codex,...Object.entries(ITEMS).map(([k,i])=>({id:'i_'+k,cat:'Items',n:i.n,img:'i_'+k,see:STORY.always.includes(k)?['ch:1']:['item:'+k],t:i.d,v:i.v}))],found=c=>c.see.some(k=>seen.has(k)),CATS0=[...new Set(COD.map(c=>c.cat))],SPOIL={p_WREN:15};
// The galaxy map, the last tab of the encyclopedia. map.js holds the places and draws them; only what he has seen is on it.
const CATS=()=>CATS0.filter(k=>COD.some(c=>c.cat===k&&found(c)));
const ctabs=on=>tabs([...CATS().map(k=>[k,k]),...(window.MAP?[['Map','Galaxy map']]:[])],on),mapPics={};
const mapState=()=>{const been=k=>seen.has(k),c=s?Math.min(20,ch()):0,n=s?ch()>20?'zr1':s.n:'',v=s?s.v:{};return{been,ch:c,
 m:c>5||/^(A5|B4|B5|C4|C5|ep|fin)$/.test(n)?v.endA?'A':v.endB?'B':v.endC?'C':0:0,h:/^z[p-r]/.test(n)?v.fMorn?'Morn':v.fRest?'Rest':v.fLamp?'Lamp':0:0,
 s2:s&&ch()>20?s.v:null,
 ship:!s?null:s&&ch()>20?null:c===1&&!been('pic:star')?[905,478]:c<6?[1125,395]:c===6?[1125,535]:c<11?[1195,700]:c===11?[1215,470]:/^z[qr]/.test(n)?[1500,165]:[1240,370]}};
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
function codex(cat,id){if(cat==='Map'&&window.MAP)return chart();cat=CATS().includes(cat)?cat:CATS()[0]||CATS0[0];const all=COD.filter(c=>c.cat===cat),c=id&&all.find(c=>c.id===id),w=id?.startsWith('p_')&&id.slice(2);
 sheet(`<h2>Encyclopedia</h2>${ctabs(cat)}${c?`<div class="look big">${`<img class="${c.img[0]==='r'?'wideimg':''}" alt="" src="${PIX[c.img]}">`}<div><h3>${esc(c.n)}</h3><p>${esc(c.t)}</p>${w&&s&&MET[w]&&open(w)?`<button class="file" data-w="${w}">Read their whole story</button>`:''}</div></div>`:`<p>You have found ${COD.filter(found).length} thing${COD.filter(found).length===1?"":"s"}. ${all.some(found)?'Choose one to read about it.':'There is nothing here yet.'}</p>`}
 <div class="cards">${all.map(x=>found(x)?`<button class="opt card" data-c="${x.id}" aria-pressed="${x.id===id}"><img class="it" alt="" src="${PIX[x.img]}"><span>${esc(x.n)}</span></button>`:'').join('')}</div>`,()=>{tabbed(k=>codex(k));$('sheet').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{SOUND.fx('tap');codex(cat,b.dataset.c)});const f=$('sheet').querySelector('.file');if(f)f.onclick=()=>{SOUND.fx('tap');file(w,()=>codex(cat,id))}});
 say([{v:c?c.v:ex.codex_q.v}],nv)}
const SET=[['lvl','How to play',[[0,'Easy'],[1,'Medium'],[2,'Hard']]],['size','Text size',[[-1,'Small'],[0,'Medium'],[1,'Large'],[2,'Larger'],[3,'Largest']]],['btn','Button size',[[0,'Small'],[1,'Medium'],[2,'Large']]],['stop','Stop at the end of each chapter',[[1,'On'],[0,'Off']]],['voice','Read everything aloud',[[1,'On'],[0,'Off']]],['speed','Speaking speed',[[0,'Slower'],[1,'Normal']]],['music','Music and sounds',[[1,'On'],[0,'Off']]],['pos','Put the words on the',[['left','Left'],['middle','Middle'],['right','Right']]],['move','Moving pictures',[[1,'On'],[0,'Off']]]];
const prefs=()=>{root.dataset.size=opt.size;root.dataset.btn=opt.btn;root.dataset.pos=opt.pos;opt.move?delete root.dataset.still:root.dataset.still='';SKY.still(!opt.move||matchMedia('(prefers-reduced-motion:reduce)').matches);SOUND.on=!!opt.music;au.playbackRate=opt.speed?1:.8};
function settings(){sheet('<h2>Settings</h2><label class="set name"><b>Captain</b>'+NAME+'</label>'+SET.map((r,k)=>`<div class="set"><b>${r[1]}</b>${r[2].map((o,j)=>`<button data-k="${k}" data-j="${j}" aria-pressed="${opt[r[0]]===o[0]}">${o[1]}</button>`).join('')}</div>`).join(''),()=>{$('cname').value=opt.name;$('cname').oninput=e=>keepName(e.target.value);$('sheet').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const r=SET[b.dataset.k];opt[r[0]]=r[2][b.dataset.j][0];store.set('merrow-settings',opt);prefs();SOUND.start();SOUND.fx('tap');b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(r[0]==='speed'||r[0]==='voice'){const keep=lastSay;say([{v:ex.new.v}]);lastSay=keep}})});
 if(document.body.classList.contains('title'))$('sheet').querySelector('.next').textContent='Done'}

press($('bBack'),()=>{if(!s.hist.length)return title();const h=s.hist;s=unsnap(h.pop(),{five:s.five,hist:h});got=[];show()});
press($('bSay'),()=>say(lastSay));press($('bLog'),()=>sofar());press($('bItems'),()=>bag());press($('bCodex'),()=>codex());press($('bSave'),saveSheet);press($('bSet'),settings);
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
