/* Start-up: loading, the title screen, keys and the menu. */
class Boot extends Phaser.Scene{constructor(){super('Boot')}
  preload(){const L=this.load,b=$('#t-go');L.setPath('assets/');L.on('progress',v=>{b.textContent='Loading '+Math.round(v*100)+'%'});L.on('loaderror',f=>{b.textContent='Could not load '+f.key});
    for(const r of[...ROOMS,'street4','street5']){L.json('r-'+r,`rooms/${r}.json`);L.image('r-'+r,`rooms/${r}.png`);L.image('c-'+r,`rooms/${r}-cut.png`);L.image('i-'+r,`rooms/${r}-id.png`)}
    for(const p of PEOPLE.concat(LOOKS,GO,KNEEL)){L.json('p-'+p,`people/${p}.json`);L.image('p-'+p,`people/${p}.png`)}
    for(const t of['truck','goat','goatride','goatride_fez','road','drift','barricade','cone','tripod','chair','cage','board','deer','ice','roller','hitch','ramp','gap','log',...EXTRA]){L.json('t-'+t,`things/${t}.json`);L.image('t-'+t,`things/${t}.png`)}
    for(const f of FACES.concat(LOOKS))new Image().src=faceUrl(f).slice(4,-1)}
  create(){this.scene.start('World')}}
const zoom=()=>{const v=Math.min(innerWidth/540,innerHeight/330);return Math.max(1,v<3?Math.floor(v*2)/2:Math.floor(v))};
G.z=zoom();
const game=new Phaser.Game({type:Phaser.WEBGL,parent:'game',width:Math.ceil(innerWidth/G.z),height:Math.ceil(innerHeight/G.z),backgroundColor:'#0b0a18',pixelArt:true,roundPixels:true,banner:false,disableContextMenu:true,audio:{noAudio:true},scale:{mode:Phaser.Scale.NONE,zoom:G.z},scene:[Boot,World]});
addEventListener('resize',()=>{G.z=zoom();game.scale.setZoom(G.z);game.scale.resize(Math.ceil(innerWidth/G.z),Math.ceil(innerHeight/G.z))});
function title(){const w=G.world;S=null;UI.goal=UI.goal;$('#hud').hidden=true;$('#end').hidden=true;$('#map').hidden=true;$('#say').hidden=true;$('#choices').hidden=true;$('#title').hidden=false;UI.close();UI.busy=1;w.open('street');w.camOn={sx:640,sy:330};w.frameCam(1);
  w.tick=()=>{w.camOn.sx=640+Math.sin(performance.now()/9000)*130};UI.fade(0,900);const sv=loadSave(),g=$('#t-go'),n=$('#t-new');g.disabled=false;g.textContent=sv?'Continue':'Start driving';n.hidden=!sv;$('#t-easy').checked=SET.easy;
  const off=async f=>{SND.start();SND.tick();SET.easy=$('#t-easy').checked;saveSet();await UI.fade(1,500);$('#title').hidden=true;w.camOn=null;w.tick=null;UI.busy=0;f()};g.onclick=()=>off(()=>sv?resume(sv):newGame());n.onclick=()=>off(newGame);chapters(off);SND.music('title')}
G.start=()=>title();World.prototype.onReady=()=>title();
$('#say').onclick=()=>UI.skip&&UI.skip();
$('#game').addEventListener('click',()=>UI.skip&&!UI.pending&&UI.skip());
$('#b-lou').onclick=()=>askLou();$('#b-hot').onclick=()=>G.world.showAll();$('#b-menu').onclick=()=>UI.menu();$('#b-notes').onclick=e=>{e.currentTarget.blur();Notes.open()};
const runBtn=()=>$('#b-run').classList.toggle('on',!!SET.run);$('#b-run').onclick=e=>{SET.run=!SET.run;saveSet();SND.tick();runBtn();e.currentTarget.blur()};runBtn();$('#b-jump').onclick=e=>{e.currentTarget.blur();G.world.jump()};
$('#alone').onclick=()=>UI.held&&useSelf(UI.held);
$('#m-easy').onchange=e=>{SET.easy=e.target.checked;saveSet()};
const vol=(i,k)=>{const e=$('#'+i),show=()=>{e.style.setProperty('--v',e.value+'%');e.parentNode.querySelector('output').textContent=+e.value?e.value:'off'};e.sync=()=>{e.value=SET[k];show()};e.oninput=()=>{SET[k]=+e.value;show();SND.start();SND.apply()};e.onchange=()=>{saveSet();if(k==='svol')SND.clink()};e.sync()};vol('m-music','mvol');vol('m-sfx','svol');
for(const b of document.querySelectorAll('#m-text button'))b.onclick=()=>{setText(b.dataset.k);saveSet();SND.tick()};setText(SET.text);
for(const b of document.querySelectorAll('#m-faces button'))b.onclick=()=>{setFaces(b.dataset.k);saveSet();SND.tick()};setFaces(SET.faces);
$('#m-resume').onclick=()=>UI.close();$('#m-quit').onclick=()=>{if(!UI.busy)save();location.reload()}; // in the middle of a scene, the last save stands
const pause=()=>{if(S&&S.fight&&G.world.mode&&!UI.busyTalk())UI.menu()};addEventListener('blur',pause);
for(const e of['pointerdown','keydown'])document.addEventListener(e,()=>SND.start(),{capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();if(SND.ac)document.hidden?SND.ac.suspend():SND.ac.resume()});
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='Escape'){if(!$('#title').hidden||!$('#end').hidden)return;UI.open?UI.close():UI.held?UI.hold(null):UI.menu();return}
  if(!UI.open&&(e.code==='Space'||e.code==='Enter')&&UI.skip&&!UI.pending){e.preventDefault();UI.skip();return}
  if(e.code==='KeyN'&&!$('#notes').hidden){UI.close();return}if(UI.open||!S)return;if(e.code==='KeyN'){Notes.open();return}if(e.code==='Space'&&!UI.pending){e.preventDefault();G.world.jump();return}if(e.code==='KeyE'||e.code==='Enter'){G.world.useNear();return}if(e.code==='KeyH')G.world.showAll();if(e.code==='KeyL')askLou()});
