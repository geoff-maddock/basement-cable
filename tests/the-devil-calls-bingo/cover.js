// Draws covers/the-devil-calls-bingo.jpg from the game's own title page and portraits. node cover.js OUT.png, then save it as a JPEG
const h=require('./h');(async()=>{const{b,p}=await h.boot({w:1200,h:630});await p.waitForTimeout(1200);
await p.addStyleTag({content:`#t-btns,#title .lead,#title .fine{display:none!important}#title{align-items:center;z-index:45;background:none}#title h2{font-size:38px;margin-top:.5em}#t-body{padding:0 0 0 50px}#title h1{font-size:108px}#title{--b:116px}
.cv{position:fixed;image-rendering:pixelated;background-repeat:no-repeat;z-index:50}
#sh{position:fixed;inset:0;z-index:40;background:radial-gradient(ellipse 420px 420px at 1010px 250px,#1fa04a55,transparent 70%),linear-gradient(90deg,#0b0a18cc 0,#0b0a1866 55%,#0b0a1800 75%),linear-gradient(0deg,#0b0a18 0,#0b0a1800 40%)}`});
await p.evaluate(()=>{const T=document.querySelector('#title');const add=(n,fr,x,y,s,f)=>{const d=document.createElement('div');d.className='cv';d.style.cssText=`left:${x}px;top:${y}px;width:${72*s}px;height:${72*s}px;background-image:url(assets/pixfaces/${n}.png);background-size:${288*s}px ${72*s}px;background-position:${-72*s*fr}px 0;${f||''}`;document.body.append(d)};
const sh=document.createElement('div');sh.id='sh';document.body.append(sh);add('vail',2,760,-20,6,'filter:brightness(.72) saturate(1.1)');add('june',0,880,270,5);add('dale_cap',2,590,198,6)});
await p.waitForTimeout(300);await p.screenshot({path:process.argv[2]||'out/cover.png'});await b.close()})()
