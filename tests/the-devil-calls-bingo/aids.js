// Ways out, notebook, key badges and fight meters. Usage: node aids.js W H prefix
const h=require('./h');(async()=>{const[w,hh,P]=[+process.argv[2]||1280,+process.argv[3]||720,process.argv[4]||'aa'];const{b,p,shot}=await h.boot({w,h:hh,init:'window.AUTO=null'});
const st=(act,f,room,mark='in',inv=[])=>p.evaluate(async([act,f,room,mark,inv])=>{document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false;G.world.camOn=null;G.world.tick=null;UI.busy=0;S=Object.assign(FRESH(),{act,step:'x',inv:['clip','fez',...inv],f:Object.assign({t_move:1,met_june:1,coffee:1,raid:1},f)});UI.goal('Get the crank, the master card and the balls (0 of 3)');await enter(room,mark);await UI.fade(0,1);UI.inv();Notes.badge()},[act,f,room,mark,inv]);
await st(2,{at_flats:1},'flats');await p.waitForTimeout(700);await shot(P+'-flats');
await st(2,{at_flats:1,suds1:1,notice:1},'laundry');await p.waitForTimeout(700);await shot(P+'-laundry');
await p.keyboard.press('n');await p.waitForTimeout(300);await shot(P+'-notes');await p.keyboard.press('Escape');console.log('closed',await p.evaluate(()=>document.querySelector('#notes').hidden&&!UI.open));
await p.locator('.exit').first().click();await p.waitForTimeout(3500);console.log('went to',await p.evaluate(()=>S.room));
await st(2,{pell:1,stake:1,scores:1,won_winnie:1},'club');p.evaluate(()=>{runDuel()});await p.waitForTimeout(2500);for(let i=0;i<9&&await p.evaluate(()=>document.querySelector('#choices').hidden);i++){await p.keyboard.press('Space');await p.waitForTimeout(250)}await p.waitForTimeout(300);await p.keyboard.press('1');await p.waitForTimeout(900);await shot(P+'-duel');
console.log('errors',[...new Set(p.errs)]);await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)})
