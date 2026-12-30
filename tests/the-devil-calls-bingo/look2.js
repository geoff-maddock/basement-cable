// The ways in to a close-up: button, right-click, long press, reading, turning over, closing.
const h=require('./h');(async()=>{const go=async(w,hh,P)=>{const{b,p,shot}=await h.boot({w,h:hh,init:'window.FAST=1;window.LOOKS=1;window.AUTO=L=>L[0][1]'});
await p.evaluate(async()=>{document.querySelector('#title').hidden=true;G.world.camOn=null;G.world.tick=null;UI.busy=0;S=Object.assign(FRESH(),{act:4,step:'x',inv:['clip','map','fez','treaty','recipe'],f:{ret_m:1,ret_h:1,grip_badger:1}});await enter('diner','in');UI.inv&&UI.inv();await UI.fade(0)});await p.waitForTimeout(700);
const on=()=>p.evaluate(()=>document.querySelector('#look').classList.contains('on')),off=()=>p.waitForFunction(()=>!document.querySelector('#look').classList.contains('on')&&!UI.busy,null,{timeout:4000}),up=()=>p.waitForFunction(()=>document.querySelector('#look').classList.contains('on'),null,{timeout:4000});
const items=await p.evaluate(()=>[...document.querySelectorAll('#inv button,#inv .slot,#bag button')].map(e=>{const r=e.getBoundingClientRect();return[e.getAttribute('aria-label')||e.title||e.innerText,r.x+r.width/2,r.y+r.height/2]}));console.log(P,JSON.stringify(items).slice(0,400));
const at=n=>items.find(i=>i[0].toLowerCase().includes(n));
const c=at('receipt')||at('clip')||items[0],f=at('fez')||items[2];
await p.mouse.click(c[1],c[2],{button:'right'});await up();console.log('right-click ok');await p.waitForTimeout(200);const t=await p.evaluate(()=>{const b=document.querySelector('#look-turn');return b.hidden});console.log('turn hidden before Act 4 flag:',t);await p.click('#look-put');await off();
await p.mouse.click(f[1],f[2]);await p.waitForTimeout(250);await shot(P+'-held');await p.click('#lookb');await up();await p.keyboard.press('Escape');await off();console.log('button + Esc ok');await p.evaluate(()=>UI.hold(null));
const cdp=await p.context().newCDPSession(p);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:f[1],y:f[2]}]});await p.waitForTimeout(700);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(400);console.log('long press opens and stays:',await on());if(await on()){await p.keyboard.press('Enter');await off()}
// talking while it is up
await p.evaluate(()=>{window.FAST=0;act(()=>useSelf('map'))});await p.waitForTimeout(900);await shot(P+'-talk');await p.evaluate(()=>{window.FAST=1});for(let i=0;i<8&&await p.evaluate(()=>!!UI.busy);i++){await p.keyboard.press('Enter');await p.waitForTimeout(250)}console.log('map read, closed:',!(await on()));
console.log('errors',[...new Set(p.errs)].filter(e=>!/404/.test(e)));await b.close()};
await Promise.all([go(1280,720,'dk'),go(844,390,'ds'),go(390,844,'dp')])})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
