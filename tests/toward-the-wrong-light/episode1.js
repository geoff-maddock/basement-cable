const {open}=require('./look.js');const [,,name,w,h,port,mode]=process.argv;
(async()=>{const {p,errs,close}=await open({width:+w,height:+h},+port);const shot=async n=>{await p.evaluate(()=>{GAME.render()});await p.waitForTimeout(260);await p.screenshot({path:`out/q-${name}-${n}.jpg`,type:'jpeg',quality:80})};
await p.evaluate(()=>GAME.hold(true));const step=s=>p.evaluate(s=>GAME.run(s),s);const over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(over>0)console.log('OVERFLOW',over);
let bad=new Set();const chk=async()=>{const r=await p.evaluate(()=>{const t=document.querySelector('#talk');if(t.hidden)return null;const b=t.getBoundingClientRect();return (b.left<-1||b.right>innerWidth+1||b.top<0||b.bottom>innerHeight+1)?[document.querySelector('#say').textContent.slice(0,60),b.left|0,b.top|0,b.right|0,b.bottom|0].join(' '):null});if(r)bad.add(r)};
// drain until idle; shots: {substring of line or cue moment: name}
const drain=async(shots={},max=400)=>{for(let i=0;i<max;i++){const s=await p.evaluate(()=>({b:GAME.busy,t:GAME.talking(),c:GAME.choosing(),m:GAME.mode,o:GAME.over,say:document.querySelector('#say').textContent,big:!!bigWord,peel:peels.length&&now-peels[0].t,mt:mode?.t}));
 for(const k in shots){const v=shots[k];if((s.t&&s.say.includes(k))||(k==='@big'&&s.big)||(k==='@peel'&&s.peel>.2)||(k==='@back'&&s.o==='back')||(k==='@act'&&s.o&&s.o!=='back')||(k==='@ad'&&s.m&&s.m.startsWith('ad')&&!s.t&&s.mt>3.5)||(k==='@moon'&&s.m==='moon')||(k==='@fly'&&!s.t&&await p.evaluate(v=>eval(v),shots.when||'false'))){await step(k==='@big'?.9:k==='@act'?.8:.35);await shot(v);delete shots[k];break}}
 if(s.c){await shot('choice'+i);await p.click('#p-'+(i%2));continue}
 if(s.t){await step(.12);await chk();await p.evaluate(()=>{GAME.next()});await step(.04);continue}
 if(!s.b)return true;
 if(s.m==='ad1'&&s.mt>1&&mode!=='idle')await p.evaluate(()=>mode.play&&mode.key('go'));if(s.m==='ad2'&&mode!=='idle')await p.evaluate(()=>{if(mode.play){const f=mode.list.filter(f=>!f.done&&f.y<470).sort((a,b)=>b.y-a.y)[0];if(f)mode.goal=f.main?f.x+(f.x>VW/2?-220:220):f.x}});if(s.m==='moon')await p.evaluate(()=>{const q=toScreen(748,158);ptr.x=q[0];ptr.y=q[1]});
 await step(.25)}console.log('STUCK',await p.evaluate(()=>JSON.stringify([GAME.busy,GAME.mode,GAME.over,S.f])));await shot('stuck');throw 1};
const act=async(v,id,shots)=>{if(await p.evaluate(i=>!i,await p.evaluate(id=>!!document.querySelector(`[data-t="${id}"]`),id))){console.log('missing spot',id);return}if(v[0]==='#')await p.click('#i-'+v.slice(1));else await p.click('#v-'+v);await p.evaluate(id=>document.querySelector(`[data-t="${id}"]`).click(),id);await drain(shots)};
try{await step(1);await shot('title');await p.click('#ep1');await drain({'@act':'act1','Always guiding':'x','NO. SOUP':'gut','Lower Ample':'intro','That is how':'intro2'});await shot('start');
// a real click on the canvas
const pt=await p.evaluate(()=>{const s=spots().find(s=>s.id==='dennis'),q=toScreen(s.r[0][0]+50,s.r[0][1]+80),r=cv.getBoundingClientRect();return[r.left+q[0]/VW*r.width,r.top+q[1]/H*r.height]});if(pt[0]>0&&pt[0]<+w){await p.mouse.click(...pt);await drain({'cold feet':'dennis','COLD FEET':'feet'})}else await act('look','dennis',{'COLD FEET':'feet'});
await act('take','feet',{'@peel':'peel'});await act('help','machine',{'weep':'weep'});await act('#feet','machine',{'Frost':'frost'});await act('take','coin');
await act('help','dennis',{'@fly':'elope',when:"den.mode==='run'&&den.x<900"});await act('take','vows');await act('#vows','printer');await act('take','receipt',{'@ad':'ad1','@back':'back','@act':'act2','A TERRIBLE':'x'});
await act('look','clause');await act('help','lamp',{'@fly':'bonk',when:"!!V.woozy"});await act('take','lamp',{'@peel':'peel2'});await act('#lighthead','moon',{'@moon':'moon','@big':'slam1'});await shot('moonlit');
await act('take','dryer');await act('#hotair','dennis',{'@fly':'float',when:"den.mode==='float'&&den.y<400",'@big':'slam2','@ad':'ad2','@act':'act3'});await shot('slant');
if(name!=='phone'){await act('help','bin');await act('#cert','machine',{'@fly':'magnet',when:"A.binY>40",'@big':'slam3'});await act('help','maureen');await act('take','dennis');await act('#ring','maureen',{'@fly':'sash',when:"!!V.sash&&A.bell>.9",'@big':'slam4'});}
for(const i of['sign','moon','phone','osgood'])await act('help',i);await shot('all');await act('use','phone');await act('use','sign');await act('help','barrier');
for(let i=0;i<2;i++){await p.click('#ask');await drain()}await p.click('#ledger');await p.waitForTimeout(150);await p.screenshot({path:`out/q-${name}-ledger.jpg`,type:'jpeg'});await p.click('#cb');
await act('#bev','maureen',{'NOW IT IS JUST US':'dark'});await shot('dark2');await act('look','dennis');await act('#receipt','maureen');await act('#coin','maureen',{'Eleven':'refund'});await shot('open');await act('look','road',{'@fly':'leave',when:"goal&&hero.x>2050",'@big':'next'});

await step(1);await p.screenshot({path:`out/q-${name}-end.jpg`,type:'jpeg'});console.log(name,'EP1',await p.evaluate(()=>[document.querySelector('#card').open,S.subs.join('+'),SHOW.open].join()));
await p.click('#cb');await p.waitForTimeout(300);await step(.5);await shot('menu2');}catch(e){console.log(name,'FAIL',String(e).slice(0,300))}
console.log(name,'errors',errs,'offscreen',[...bad]);await close()})()
