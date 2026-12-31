/* Things that help the player find their way: signs on the ways out, arrows over doors that open, the notebook, and the keys for the buttons under what you carry. */
/* ---- ways through. [thing in the room, words on the sign (none: just an arrow), when it is open] */
const EXITS={
  hall:[['exit','Way out',()=>S.step!=='temple'],['kitchendoor',0,()=>S.act===3&&(F('nana1')||F('peace'))||S.act===4],['panel',0,()=>F('raid')]],
  temple:[['back','Back upstairs'],['closet',0,()=>S.act===4]],
  street:[['truck','To the truck',()=>S.act===2||S.act===3&&F('town_open')],['lodge',0],['diner',0],['store',0],['hall',0,()=>S.act===3&&F('grip_possum')||S.act>3]],
  diner:[['out','Way out']],store:[['out','Way out']],
  flats:[['truck','To the truck',()=>S.act!==4],['wash',0]],
  laundry:[['out','Way out'],['hatch',0,()=>F('knock')||F('hatch')]],pump:[['ladder','Way out']],
  grave:[['out','To the truck'],['club',0]],club:[['out','Way out']],ice:[['truck','To the truck',()=>S.act!==4]],
  deep:[['kitchen','To the kitchen']],
  tunnel:[['out','Way back',()=>!F('found_walt')]],
  kitchen:[['out','Upstairs',()=>F('grip_possum')],...['badger','muskrat','heron','walleye'].map(k=>['door_'+k,0,()=>S.act===3])],
  social:[['doors','Way out',()=>S.act===3],['hatch',0,()=>S.act===3||S.act===4]],
  corridor:['d_badger','d_muskrat','d_heron','d_walleye','vault','banquet','arena','closet'].map(k=>[k,0]),
  vault:[['out','Way out']],banquet:[['out','Way out']]};
const Exits={key:'',list:[],box:{},n:0,
  /** Where a thing is in the room's picture: its middle and its top */
  at(w,k){const id=w.name+'-'+k;if(this.box[id])return this.box[id];const r=w.r,q=r.spots[k];if(!q)return null;let x0=1e9,x1=-1,y0=1e9;const I=w.ids;for(let i=0;i<I.length;i++)if(I[i]===q.id){const x=i%r.w,y=(i-x)/r.w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y}const s=w.px(q.stand[0],q.stand[1]);return this.box[id]=x1<0?{x:s.x,y:s.y-46,sx:s.x,sy:s.y}:x1-x0>150?{x:s.x,y:s.y-92,sx:s.x,sy:s.y}:y0>s.y-26?{x:s.x,y:s.y+6,sx:s.x,sy:s.y,up:1}:{x:(x0+x1)/2,y:Math.min(y0,s.y-8),sx:s.x,sy:s.y}},
  art(w){if(w.textures.exists('way'))return;const A=['.kkkkkkkkk.','kyyyyyyyyyk','kyoooooooyk','.kyoooooyk.','..kyoooyk..','...kyoyk...','....kyk....','.....k.....'],C={k:'#1a1020',y:'#fff0b0',o:'#ffb830'},c=w.textures.createCanvas('way',11,8),x=c.getContext();A.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.'){x.fillStyle=C[q];x.fillRect(i,j,1,1)}}));c.refresh()},
  clear(){for(const e of this.list){e.img&&e.img.destroy();e.mat&&e.mat.destroy();e.el&&e.el.remove()}this.list=[]},
  build(w){this.clear();this.art(w);for(const[k,t]of this.open_){const p=this.at(w,k);if(!p)continue;const e={k,p,t};e.img=w.add.image(0,0,'way').setDepth(905).setOrigin(.5,p.up?0:1).setFlipY(!!p.up);e.mat=w.add.image(p.sx,p.sy,'glow').setTint(0xffc050).setBlendMode('ADD').setScale(t?1:.7,t?.5:.35).setDepth(700);
      if(t){const b=e.el=el('button','exit');b.append(el('i'),el('span','',t));b.tabIndex=-1;b.onclick=q=>{q.stopPropagation();b.blur();w.click({x:0,y:0},{spot:k})};$('#exits').append(b)}this.list.push(e)}},
  tick(w,t){const on=S&&S.room&&w.r&&w.name===S.room&&!S.fight&&!w.mode&&!UI.open&&w.actors.dale&&$('#title').hidden&&$('#end').hidden,show=on&&!UI.busy;
    if(on&&(this.key.split('|')[0]!==w.name||this.n--<=0)){this.n=15;this.open_=(EXITS[w.name]||[]).filter(([k,,c])=>spotDef(k)&&(!c||c()));const key=w.name+'|'+this.open_.map(q=>q[0]);if(key!==this.key||!this.list.every(e=>e.img.scene)){this.key=key;this.build(w)}}
    if(!on&&this.list.length&&(!w.r||!S||w.name!==S.room)){this.clear();this.key=''}
    const hop=Math.round(Math.abs(Math.sin(t/330))*5);
    for(const e of this.list){e.img.setVisible(!!show);e.mat.setVisible(!!show);if(e.el)e.el.hidden=!show;if(!show)continue;e.img.setPosition(Math.round(e.p.x),Math.round(e.p.y+(e.p.up?4+hop:-4-hop)));e.mat.setAlpha((e.t?.5:.28)+.14*Math.sin(t/330));if(!e.el)continue;
      const b=e.el,[X,Y]=w.onScreen(e.p.x,e.p.y+(e.p.up?18:-18)).map(parseFloat),W=b.offsetWidth/2+10,H=b.offsetHeight,Y0=e.p.up?Y+H:Y,top=innerWidth<560?112:66,bot=innerHeight-96,x=Math.max(W,Math.min(innerWidth-W,X)),y=Math.max(top+H,Math.min(bot,Y0)),far=Math.abs(x-X)>24||Math.abs(y-Y0)>24;
      b.style.transform=`translate(${Math.round(x-W+10)}px,${Math.round(y-H)}px)`;b.firstChild.textContent=!far?'':Math.abs(x-X)>Math.abs(y-Y0)?X<x?'◀':'▶':Y0<y?'▲':'▼'}}};
{const u=World.prototype.update;World.prototype.update=function(t,d){u.call(this,t,d);Exits.tick(this,t)}}
/* ---- the notebook. [act, who said it, when it goes in, what they said, when it is finished with] */
const dn=k=>()=>!!F(k),past=n=>()=>S.act>n,NOTES=[
  [1,'stosh',dn('met_stosh'),'You need Walt Dombrowski to sign. He\'s the Exalted Badger. Nobody else can.',dn('panel')],
  [1,'ed',dn('ed_met'),'No bare heads. No word, no way. *He means the fez, and he means the wall.*',dn('panel')],
  [1,'dolores',dn('ticket'),'Every hat goes in by number, hon. You give me the ticket, I give you the hat. *She doesn\'t look at which way up it is.*',dn('fez')],
  [1,'hart1',dn('hint_pw'),'It\'s whatever\'s on the board, hind end first. Perch was H-C-R-E-P. *So look at tonight\'s special.*',dn('panel')],
  [1,'dale',dn('photos'),'There\'s a brass tag on that goat, in the 1919 picture. "Clarence." So he\'s got a name.',dn('clarence')],
  [1,'june',dn('met_june'),'There\'s a wizard called Lucius Vail under the Social Hall. He only has power when everything\'s in perfect order, so once a week I read out seventy-five numbers, all wrong. We\'ve missed two Thursdays. We can\'t miss a third.',past(3)],
  [1,'june',dn('met_june'),'Each lodge hid its own piece of the game, and blamed the rest.',past(2)],
  [1,'june',dn('coffee'),'Anything you say under a lodge roof, in front of a witness, is an oath. You\'ll have to go and do it. The good part is, you\'ll be able to.'],
  [1,'gus',dn('gus1'),'I can\'t go till I\'ve paid my check. Then I\'ll tell you what I tell everybody about these roads.',dn('freed')],
  [1,'teddy',dn('app'),'"I would like to be in a room where people are glad when I come in." *It\'s on his application. He didn\'t say it. He wouldn\'t.*',dn('teddy_done')],
  [2,'june',()=>S.act>1,'The Muskrats have the crank, down in the Flats. They won\'t say where their lodge is, but they look after the water. So find some water, and see where it\'s going.',()=>F('hatch')||own('crank')||S.act>2],
  [2,'june',()=>S.act>1,'The Herons have the master card, up on the hill. They won\'t have let it out of their sight.',()=>own('card')||S.act>2],
  [2,'june',()=>S.act>1,'The balls are out on Lake Contrary. Don\'t ask me what a Walleye wants with them.',()=>own('balls')||S.act>2],
  [2,'suds',dn('suds1'),'The Muskrats are behind that hatch, and it wants a knock. I swore I\'d never teach it to anybody. But if an appliance wants to talk, that\'s between you and the appliance. *Dryer five. It takes a quarter.*',()=>F('knock')||S.act>2],
  [2,'dryer',dn('knock'),'*Thump. Thump-thump, thump, thump.* And then the two that it leaves out. That\'s the knock.',()=>F('hatch')||S.act>2],
  [2,'ruiz',dn('ruiz1'),'Two junctions, one and then the other. The valves\'ll tell you which to turn. They just don\'t all tell the truth.',()=>own('crank')||S.act>2],
  [2,'dale',dn('notice'),'It\'s on the notice board in the laundromat. First junction, one valve tells the truth and two lie. Second junction, two tell the truth and one lies.',()=>own('crank')||S.act>2],
  [2,'winnie',dn('win1'),'Members, and families of members. If a Pell turned up I\'d have to let him in. He\'d have to show me the name, in stone. *And she said to mind the wreath, because the card on it is good and stiff.*',()=>F('pell')||S.act>2],
  [2,'winnie',dn('scores'),'He looks at the ceiling before he swings high. If he\'s fixing his cuffs, he\'s up on one leg. And do look out when he mentions Father. *That\'s from the margins of the score book.*',()=>own('card')||S.act>2],
  [2,'arlene',dn('arl1'),'The Grand Walleye ate the balls. He\'ll give them back to anybody who sits down and tells him one true thing. *And you bring your own chair.*',()=>own('balls')||S.act>2],
  [2,'teddy',dn('appl'),'My application needs one signature from every lodge. All five. And nobody\'s talking to anybody.',dn('teddy_done')],
  [2,'dale',dn('ring'),'There was a wedding ring in the Muskrats\' strainer. "G and H, 1887." Somebody must have looked everywhere.',()=>F('gerald_done')||F('hettie_ring')&&!has('ring')],
  [3,'stosh',dn('grip_badger'),'Two down, like you mean it. One round, like you\'re stirring a pot. And then pull, and don\'t let go. That\'s the Badger Grip.',dn('tunnel_open')],
  [3,'marge',dn('dishes'),'You take every dish home to the lady it belongs to. And you don\'t take a dish back empty!',dn('peace')],
  [3,'dale',()=>['m','h','w','b'].some(k=>F('ret_'+k)),'Four ladies, one recipe. Start with the cod, hang it up, fold it in with the crates, and the door goes last. That sounds like Marge\'s freezer.',dn('nana1')],
  [3,'june',dn('found_walt'),'That knot he was tied with has a loop, and another loop, and it\'s tucked under. That\'s how you tie the ribbon on the Exalted Badger.',past(4)],
  [3,'nana',dn('nana1'),'The fifth piece isn\'t a thing. It\'s whoever calls the numbers. It\'s June.',past(4)],
  [3,'hettie',()=>S.n.het>1||F('clue_phone'),'There\'s a line down through the floor that\'s never been connected, and it started ringing three weeks ago Thursday. *That\'s when Lou first came on the radio.*',past(3)],
  [3,'hettie',()=>S.n.het>1,'My Gerald only went down to fetch a chair. He\'s tall, he\'s thin, and he\'s got lovely hands.',dn('gerald_done')],
  [4,'nana',()=>S.act>3,'There\'s a man in the closet in the Badger temple. He\'s been down there before. He\'s very polite, but you have to knock.',()=>F('gerald')||S.act>4],
  [4,'gerald',dn('gerald'),'Mr. Vail did the founding supper, and nobody set him a place. He said that one day they\'d all be sitting comfortably, and he\'d say when they could get up.',past(4)],
  [4,'gerald',dn('up4'),'Those doors go up to the lodges, sir. You can go back as often as you like. It\'s only the way out of town he\'s shut.',past(4)],
  [4,'clerk',dn('clerk1'),'A to F, G to M, N to Z. The wooden cabinet is for people who won\'t give their right names.',()=>F('bfile')||S.act>4],
  [4,'dale',dn('see'),'My file says, "See what he calls himself." I know what I call myself. I say it on the radio every night, right after the name of the truck.',()=>F('bfile')||S.act>4],
  [4,'dale',dn('q_joke'),'Father Mike never finished the one about the two Muskrats and the ladder. He\'s the only one who knew how it ended.',()=>F('broke')||S.act>4],
  [4,'dale',dn('q_snow'),'Lenny Kowalczyk said he\'d bring Walt\'s snowblower back Saturday. That was seventeen years ago.',()=>F('broke')||S.act>4],
  [4,'gerald',dn('no_vail'),'He\'s never sworn to anything, sir. Not once. He gets other people to.'],
  [1,'june',dn('snow_ok'),'You get the talent, and you get the customers. And you get whoever it belonged to in the first place. *So whatever I say out loud, I get all of it.*'],
  [2,'hank',dn('hank_ok'),'LIFETIME. GUARANTEE. *It covers anything that falls off.*',past(4)],
  [3,'nana',dn('nana1'),'If you\'ve started anything with people tonight, you finish it. A favor half done is a door left open, and that\'s how he gets in. *There\'s a page in here for those: Side stories.*',()=>STORIES.every(s=>s.done())],
  [3,'stosh',dn('act3done'),'Every lodge got a letter saying the others were coming to rob them, and nobody signed it. *Somebody wanted them all angry at once.*',dn('walt4')],
  [4,'walt',dn('walt4'),'I typed those letters. He told me what to put. Get them cross, miss a Thursday or two, and I\'d be the fella who got the whole town back around one table.',past(4)],
  [4,'fine',dn('fine_ok'),'"Reverse of receipt. Whoever signs accepts the goods as delivered, and every..." *And then it wouldn\'t say. It says he never reads it either.*',past(5)],
  [2,'fish',dn('pike'),'You may have one. Say "By the pike\'s command." Do not spend it on a sandwich.',dn('piked')],
  [2,'suds',dn('cups'),'The landlord keeps twelve cups with lids on, and there\'s somebody in them. *He takes Fridays off.*',()=>F('lids')||S.act>4],
  [3,'nana',dn('nana1'),'They came over with the old man from the mine, and the one from the river, and the stork, and the pike. Then they each picked an American animal and hid him behind it.'],
  [3,'nana',dn('nana1'),'In the old country you lay one more place than you need, for whoever knocks. *They\'d stopped doing it by 1887.*',past(5)],
  [4,'fine',dn('fine_ok'),'"Payable in Rome, and at no other place." *It\'s in every one of his contracts.*',past(5)]];
const Notes={page:'told',
  list(){return NOTES.map((n,i)=>({i,act:n[0],who:n[1],text:n[3],done:!!(n[4]&&n[4]()),on:!!n[2]()})).filter(n=>n.on&&n.act<=S.act)},
  fresh(){const seen=S.nb||[];return this.list().filter(n=>!n.done&&!seen.includes(n.i))},
  badge(){const b=$('#b-notes');if(S&&S.room)b.classList.toggle('new',this.fresh().length>0)},
  open(){if(UI.open||UI.busy||!S||!S.room||S.fight)return;UI.open=1;UI.hold(null);G.world.tip(null);SND.wood();this.new_=new Set(this.fresh().map(n=>n.i));if(this.new_.size>5)this.new_.clear();$('#notes').hidden=false;this.show('told');S.nb=[...new Set([...(S.nb||[]),...this.list().map(n=>n.i)])];save();this.badge()},
  put(p,t){t.split('*').forEach((q,i)=>q&&p.append(i%2?el('em','',q):document.createTextNode(q)))},
  row(who,text,cls=''){const r=el('div','note '+cls),f=el('i'),p=el('p');if(FACES.includes(who))f.style.backgroundImage=faceUrl(who==='dale'?looks('dale'):who);else if(who==='lou'){f.className='cb';f.style.backgroundImage=`url(${UI.cb||(UI.cb=icon('cb').toDataURL())})`}else f.className='none';p.append(el('b','',who==='all'||!NAMES[who]?'':who==='dale'?'You':NAMES[who]));this.put(p,text);r.append(f,p);return r},
  show(k){this.page=k;const B=$('#n-body');B.replaceChildren();for(const b of document.querySelectorAll('#notes [data-k]'))b.classList.toggle('on',b.dataset.k===k);
    if(k==='told'){if(S.goal){const g=el('p','now');g.append(el('b','','Right now'),document.createTextNode(S.goal));B.append(g)}const L=this.list(),live=L.filter(n=>!n.done).reverse(),old=L.filter(n=>n.done).reverse();if(!L.length)B.append(el('p','none','Nobody\'s told you anything worth writing down yet. Go and talk to somebody.'));
      for(const n of live)B.append(this.row(n.who,n.text,this.new_&&this.new_.has(n.i)?'new':''));if(old.length){B.append(el('h3','','Taken care of'));for(const n of old)B.append(this.row(n.who,n.text,'done'))}}
    else if(PAGES[k])PAGES[k].call(this,B);
    else{const L=(S.log||[]);if(!L.length)B.append(el('p','none','It\'s been quiet.'));for(const[w,t]of L)B.append(this.row(w,t,'said'));}
    B.scrollTop=k==='said'?B.scrollHeight:0;B.focus({preventScroll:true})}};
$('#n-close').onclick=()=>UI.close();for(const b of document.querySelectorAll('#notes [data-k]'))b.onclick=()=>{SND.tick();Notes.show(b.dataset.k)};$('#notes').onclick=e=>{if(e.target.id==='notes')UI.close()};
{const a0=act;act=async function(f){const r=await a0(f);if(S&&S.room&&!UI.busy){const n=Notes.fresh().length;if(n>(Notes.had||0)&&!UI.open&&!window.FAST){$('#b-notes').classList.remove('pulse');void $('#b-notes').offsetWidth;$('#b-notes').classList.add('pulse')}Notes.had=n;Notes.badge()}return r}}
/* ---- keys for the two buttons that come with a thing in your hand, and the ones under a close-up */
{const key=(b,k)=>{if(!b.querySelector('kbd'))b.append(el('kbd','',k))};const h=UI.hold;UI.hold=function(k){h.call(this,k);if(k)key($('#alone'),'U')};
addEventListener('keydown',e=>{if(e.repeat||!S)return;if(!UI.open&&UI.held&&!UI.busy){if(e.code==='KeyU'&&!$('#alone').hidden)$('#alone').click();if(e.code==='KeyR'&&!$('#lookb').hidden)$('#lookb').click()}})}
/* ---- what to press, on screen for as long as the action lasts. Each row: [keys, what it does, when it matters most, when to leave it out] */
const jk=()=>A('dale')||{},md=()=>G.world.mode||{},MOVE=['WASD','Arrows'],Pad={rows:null,at:'',
  on(title,rows){this.rows=rows;this.title=title;this.at='';this.draw()},
  draw(){const P=$('#pad'),L=this.rows.filter(r=>!r[3]||!r[3]());const at=L.map(r=>r[1]).join();if(at!==this.at){this.at=at;P.replaceChildren(el('b','',this.title));for(const r of L){const e=el('p');for(const k of r[0])e.append(el('kbd','',k));e.append(el('span','',r[1]));e.row=r;P.append(e)}}for(const e of P.children)if(e.row)e.classList.toggle('hot',!!(e.row[2]&&e.row[2]()))},
  tick(){const P=$('#pad'),m=G.world&&G.world.mode;if(!this.rows||!S)return;const show=!!m&&!UI.open&&!(UI.busyTalk()&&this.title!=='The duel');P.hidden=!show;if(show){this.draw();this.seen=1;const r=P.getBoundingClientRect(),L=[jk(),...(m.foes||[])].filter(a=>a.sx!=null&&a.st!=='down').map(a=>G.world.onScreen(a.sx,a.sy-30).map(parseFloat));P.classList.toggle('thin',L.some(([x,y])=>x>r.left-10&&x<r.right+20&&y>r.top-10&&y<r.bottom+20))}else if(!m&&this.seen){this.rows=null;this.seen=0}}};
setInterval(()=>Pad.tick(),110);
const last_=n=>()=>md().rd!==n,read_=()=>F('scores'),HOW={
  runGoat:['Stay on the goat',[[['Mouse','← →'],'Lean the other way to stay level'],[['Click','Space'],'Grab on when the ring closes']]],
  runBrawl:['The brawl',[[MOVE,'Move'],[['Click'],'Punch. The third in a row hits harder',null,()=>!!jk().chair||!!jk().air],[['Hold','let go'],'Haymaker, three times as hard',()=>md().ch>.32,()=>!!jk().chair||!!jk().air],[['Click'],'Throw the chair!',()=>1,()=>!jk().chair],[['Space'],'Jump',null,()=>!!jk().air],[['Click'],'Flying kick, now!',()=>1,()=>!jk().air],[['Right-click','E'],'Roll clear when you see the !',()=>(md().foes||[]).some(f=>f.st==='wind')],[['Shift'],'Run']]],
  runSnow:['The snowballing',[[MOVE,'Move. Keep out of the red circles'],[['Click','E'],'Throw a snowball'],[['Hold','let go'],'A packed one: three times as hard',()=>md().ch>.4],[['Space'],'Jump over one, or over the beast']]],
  runHank:['The Muffler Man',[[MOVE,'Move. He steps where you are',null,()=>md().rd>1],[['Hydrant'],'Stand by it, wait for the red circle, then get clear',()=>1,()=>md().rd>1],[['Hold E','Hold click'],'Pull off the vest, up close',()=>1,last_(2)],[[...MOVE],'Get clear when the red circle fills',null,last_(2)],[['Space'],'Jump']]],
  runLink:['The dragon of Krakow',[[MOVE,'Move. Get round behind it'],[['Hold E','Hold click'],'Grab the tail, and hang on',()=>1],[['!'],'It\'s about to charge. Let go and dodge'],[['Space'],'Jump over the ham']]],
  runFine:['The Fine Print',[[MOVE,'Stand between the lines'],[['Space'],'Jump over the words'],[['E','Click'],'Stamp it when it stops for breath',()=>!!$('#aim.go')]]],
  runMop:['Hold back the river',[[MOVE,'Move'],[['Click','Space'],'Sweep the wave back']]],
  runPipes:['Follow the knock',[[['Eyes'],'Watch the pipe that knocks'],[['Click'],'Pick it after they\'ve moved']]],
  runDuel:['The duel',[[['Eyes'],'Watch what he does, then answer it'],[['1','2','3'],'Pick your answer',()=>!$('#choices').hidden],[['Ceiling'],'He\'s swinging high. Duck',null,()=>!read_()],[['Cuffs'],'He\'s on one leg. Kick it',null,()=>!read_()],[['Father'],'That\'s the poke. Step aside',null,()=>!read_()]]],
  runGolf:['Red light, green light',[[MOVE,'Walk while the sign is green'],[['Shift'],'Run. It\'s harder to stop'],[['Let go'],'Freeze when it says stop']]],
  runLake:['The lake',[[MOVE,'Slide about'],[['Click','Space'],'By a house: send it at them',()=>(md().sh||[]).some(s=>Math.hypot(s.x-jk().gx,s.y-jk().gy)<1.95)],[['Click','Space'],'By a raincoat: punch, twice to drop him',()=>(md().foes||[]).some(f=>f.st!=='down'&&Math.hypot(f.gx-jk().gx,f.gy-jk().gy)<1.5)],[['Hole'],'Anybody who slides in is out. You too']]],
  runCave:['The cave-in',[[MOVE,'Move. Keep off the red circles',null,()=>md().rd>4],[['Hold E','Hold click'],'Untie Walt, up close',()=>1,last_(0)],[['Space'],'Jump the beams',()=>1,last_(1)],[['E','Click'],'Pick Walt up, then walk to the cart',()=>1,last_(2)],[['Click','E'],'Punch the boulder',()=>1,last_(3)],[['Hold E','Hold click'],'Push, from behind the cart',()=>1,last_(4)],[['Hold Space','Hold click'],'Duck',()=>1,last_(5)],[['Click','Space'],'Throw the chair',()=>1,last_(6)]]],
  runDash:['Get to June',[[[...MOVE,'Hold mouse'],'Run'],[['Space'],'Jump a row of chairs']]],
  runEngineers:['The Engineers',[[['Click'],'Step to a white square'],[['Arrows','Space'],'Choose a square, then go'],[['Colored'],'Where they hit next. Get off it'],[['Trick'],'Leave another one of them standing in it']]],
  runSky:['Over Ohio',[[['Mouse','Arrows'],'Steer'],[['Click','Space'],'Jump']]],
  runBack:['Reversing',[[['Mouse'],'Point where the back of the trailer should go'],[['Hold mouse','Space'],'Pull forward']]],
  runLast:['Bingo',[[['Hold mouse','Space'],'Pull. Keep the marker in the green',null,last_(0)],[['Mouse','← →'],'Get in front of the balls',null,last_(1)],[['Mouse','← →'],'Lean, and stay in the green',null,last_(2)],[['Click'],'Hit the balls. Never the green one',null,last_(3)],[['Hold mouse','Space'],'Creep up on him',null,last_(4)],[['Let go'],'Drop dead when he turns round',null,last_(4)]]],
  openRoad:['The Porkchop Express',[[['Mouse','Arrows'],'Steer'],[['Click'],'Horn'],[['Space'],'Jump']]]};
for(const k in HOW){const f=window[k];if(!f){console.error('no such game',k);continue}window[k]=function(...a){Pad.on(...HOW[k]);return f.apply(this,a)}}
