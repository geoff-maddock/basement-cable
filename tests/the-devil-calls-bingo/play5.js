// Plays Act Five. node play5.js [part 0-5 or dawn] [ending]   parts: 0 sky 1 roof 2 back 3 hall 4 last 5 sign
require('./lib').start({init:process.env.INIT||''}).then(async({b,p,shot,st,idle,click})=>{const from=process.argv[2]||'0',en=process.argv[3]||'burn';
const f={raid:1,met_june:1,coffee:1,ted1:1,t_move:1,act2done:1,act3done:1,act4done:1,mowed:1,freed:1,alone:1,treaty:1,earl:1,town_open:1,grip_badger:1};if(process.env.ALL)Object.assign(f,{harts:1,gerald_done:1,teddy_done:1,clarence:1});
try{p.evaluate(([f,from])=>{document.querySelector('#title').hidden=true;UI.busy=0;G.world.camOn=null;G.world.tick=null;S=Object.assign(FRESH(),{act:5,f,inv:['clip','treaty','efez','visor'],june:15,owe:3});if(from==='dawn'){act(dawn5)}else{S.n.at5=+from;act(A5)}},[f,from]).catch(()=>{});
const t0=Date.now();let last='';while(!(await p.evaluate(()=>S&&S.step==='dawn'&&!UI.busy))){await p.waitForTimeout(400);const s=await st(),k=await p.evaluate(()=>S&&S.n.at5);if(k!==last){last=k;console.log('part',k,Date.now()-t0,'ms')}if(Date.now()-t0>95000){console.log('SLOW',JSON.stringify(s));await shot('slow5');throw 1}}
console.log('dawn',JSON.stringify(await st()),'scr',await p.evaluate(()=>S.n.scr));await shot('dawn5');
for(const k of['nana','walt','stosh','arlene','suds','preston','winnie','marge','ed','goat','hart1','ruiz','gerald','teddy','truck','west','lodge'])await click(k,null,['p']);console.log('six',await p.evaluate(()=>six()));
await p.evaluate(e=>{window.WANT=[e,'y']},en);p.evaluate(()=>act(decide));await p.waitForFunction(()=>!document.querySelector('#end').hidden,null,{timeout:60000});await shot('end5');console.log(await p.evaluate(()=>document.querySelector('#end').innerText));
await p.evaluate(()=>document.querySelector('#e-again').click());await idle();console.log('again',JSON.stringify(await st()))
}catch(e){console.log('stopped',e.message||e)}console.log('losses',await p.evaluate(()=>window.LOSSES||0),'errors',p.errs);await b.close()})
