// The portrait setting: both sets, on a computer and a phone, kept after a reload.
const h=require('./h');(async()=>{const go=async(w,hh,P)=>{const{b,p,shot}=await h.boot({w,h:hh,init:"window.AUTO=null"});
const start=()=>p.evaluate(async()=>{document.querySelector('#title').hidden=true;G.world.camOn=null;G.world.tick=null;UI.busy=0;S=Object.assign(FRESH(),{act:3,step:'x',inv:['clip'],f:{}});await enter('hall','in');await UI.fade(0)});await start();
const url=()=>p.evaluate(()=>[document.querySelector('#face').style.backgroundImage,document.querySelector('#face').getBoundingClientRect().width,SET.faces].join(' '));
const say=async(l,n)=>{p.evaluate(l=>{act(()=>T([l]))},l);await p.waitForTimeout(2600);await shot(P+n);console.log(P,n,await url());await p.keyboard.press('Enter');await p.waitForFunction(()=>!UI.busy)};
await say('dale(s): Evening. Jack Burton. I drive the Porkchop Express, and I am looking for somebody to sign for four hundred chairs.','-say');
await p.evaluate(()=>UI.menu());await p.waitForTimeout(300);await shot(P+'-menu');await p.click('#m-faces button[data-k="3d"]');await p.waitForTimeout(150);await shot(P+'-menu3');await p.evaluate(()=>UI.close());
await say('june(w): Jack. That is not what a signature looks like.','-say3');
await p.reload();await p.waitForFunction(()=>{const b=document.querySelector('#t-go');return b&&!b.disabled});console.log(P,'after reload',await p.evaluate(()=>SET.faces+' '+document.body.className));await p.evaluate(()=>{setFaces('pixel');saveSet()});await start();
const N=await p.evaluate(async()=>{const bad=[];for(const f of FACES.concat(LOOKS)){const i=new Image();i.src=faceUrl(f).slice(4,-1);await i.decode().catch(()=>bad.push(f));if(i.naturalWidth!==288)bad.push(f+' '+i.naturalWidth)}return bad});console.log(P,'missing',N);
p.evaluate(()=>{UI.chatLine('teddy','Mr. Burton! You came back! Nobody comes back!','s')});await p.waitForTimeout(700);await shot(P+'-chat');console.log(P,'errors',[...new Set(p.errs)]);await b.close()};
await Promise.all([go(1280,720,'fa'),go(844,390,'fb'),go(390,844,'fc')])})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
