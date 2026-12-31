// Every tune, background and effect loads and is heard; volume, crossfade and resume work. Levels are read off the real output.
const h=require('./h');(async()=>{const{b,p}=await h.boot({w:900,h:600,init:"window.AUTO=null"});
await p.mouse.click(5,5);
const o=await p.evaluate(async()=>{const R={},w=ms=>new Promise(r=>setTimeout(r,ms));SND.start();await SND.load('fx');R.state=SND.ac.state;R.title=SND.want;
const an=SND.ac.createAnalyser();an.fftSize=8192;SND.out.connect(an);const d=new Float32Array(8192);const lev=async(ms)=>{let s=0,n=0,k=0;for(let t=0;t<ms;t+=80){await w(80);an.getFloatTimeDomainData(d);for(const x of d){s+=x*x;n++;k=Math.max(k,Math.abs(x))}}return[+(20*Math.log10(Math.sqrt(s/n)+1e-6)).toFixed(1),+k.toFixed(2)]};
SND.hush();SND.back(null);await w(1500);R.silence=await lev(300);R.tunes={};R.bad=[];
const names=new Set(Object.keys(TUNELEN));for(const n in SND.SONGS)if(!TUNELEN[n])R.bad.push('no recording '+n);for(const k in TUNES)if(!TUNELEN[TUNES[k]])R.bad.push('room '+k);for(const r of ROOMS)if(!SND.BG[r])R.bad.push('no background '+r);
for(const n of names){SND.TUNEBG={};SND.music(n);await SND.load(n);await w(350);const L=await lev(500);R.tunes[n]=L.join('/');if(L[0]<-45||L[1]>1)R.bad.push(n+' '+L);if(SND.now.n!==n)R.bad.push('not playing '+n);const u=SND.now.s.buffer.duration-TUNELEN[n];if(u<.45||u>.65)R.bad.push(n+' length '+u)}
R.kept=Object.keys(SND.got).length;
SND.music('quiet');await SND.load('quiet');await w(1200);SND.music('street');await SND.load('street');await w(300);SND.music('quiet');await SND.load('quiet');await w(200);R.resumed=+((SND.t-SND.now.t0)).toFixed(2);
SND.hush();await w(1500);R.bg={};for(const n of new Set(Object.values(SND.BG).concat(['truck']))){await SND.back(n);await w(900);R.bg[n]=(await lev(500)).join('/')}
SND.back(null);await w(1800);R.fx={};for(const k of['tick','step','good','no','clink','get_','whoosh','punch','wood','crash','thud','squash','boom','chime','vow','baa','horn','squelch','ding','cheer']){SND[k]();R.fx[k]=(await lev(320)).join('/');await w(250)}
SND.punch(1);R.fx.big=(await lev(320)).join('/');SND.blip(150);R.fx.blip=(await lev(160)).join('/');
SND.music('brawl');await SND.load('brawl');await w(300);SET.mvol=0;SND.apply();await w(500);R.musicOff=(await lev(300)).join('/');SET.mvol=100;SET.svol=100;SND.apply();await w(300);for(let i=0;i<4;i++){SND.punch(1);SND.crash()}R.loudest=(await lev(500)).join('/');return R});
console.log(JSON.stringify(o,null,1),'errors',[...new Set(p.errs)]);await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
