/* Act 1, "Sign here": who is where, what they say, and what every object does.
   T`who(mood): line` plays a conversation, one speaker a line. Moods: s smiling, w worried. */
async function T(s,...v){for(const l of (Array.isArray(s)?s.map((q,i)=>q+(v[i]??'')).join(''):s).split('\n')){const m=l.trim().match(/^(\w+)(?:\((\w)\))?:\s*(.+)$/);if(m)await say(m[1],m[3],m[2])}}
const F=k=>!!S.f[k],set=(k,v=true)=>{S.f[k]=v};
const pick=(k,...l)=>{const n=S.n[k]=(S.n[k]||0)+1;return T(l[Math.min(n-1,l.length-1)])};      // moves on each time you ask
const turn=(k,...l)=>{const n=S.n[k]=(S.n[k]||0)+1;return T(l[(n-1)%l.length])};                 // goes round and round
const ITEMS={
  clip:{name:'the delivery receipt',icon:'clip',hint:'All it needs is one signature.'},
  t89:{name:'claim ticket 89',icon:'ticket',hint:'Give it to somebody, or do something with it yourself.',self:'Turn it upside down'},
  t68:{name:'claim ticket 68',icon:'ticket',hint:'Give it to somebody.',self:'Turn it back over'},
  fez:{name:"Brother Lenny's fez",icon:'fez',hint:'It smells of cigars and mothballs.',self:'Put it on'},
  cod:{name:'a plate of cod',icon:'cod',hint:'Somebody here must be hungry.',self:'Eat it'},
  coin:{name:'a silver dollar',icon:'coin',hint:'1887. Very cold.',self:'Flip it'},
  check:{name:"Gus's check",icon:'check',hint:'Coffee and pie, 85 cents, April 1962.'},
  beer:{name:'a couple of beers',icon:'beer',hint:'One for Jack, one for somebody else.',self:'Drink one'},
  map:{name:'the placemat map',icon:'map',hint:'Accord and its attractions.',self:'Read it'}};
const BRAGS={snow:{line:'I could sell snow to a snowman.'},road:{line:'I never met a road that could tell me where to go.'}};
const cant=k=>turn('cant',`dale: There's a time and a place for ${ITEMS[k]?ITEMS[k].name:'that'}. This is a place, but it isn't the time.`,`dale: No. I have a system.`,`dale: I've got a feeling about that, and the feeling is no.`);
async function useSelf(k){UI.hold(null);await act(async()=>{
  if(k==='t89'){lose('t89');give('t68',1);SND.get_();await T`dale(s): Eighty-nine. Now you turn it over. Sixty-eight. That isn't cheating. That's perspective.`}
  else if(k==='t68'){lose('t68');give('t89',1);await T`dale: And back to eighty-nine. I could do this all night.`}
  else if(k==='fez')await putOn();
  else if(k==='cod')await T`dale: No sir. I don't eat fish from a gas station, and I don't eat fish from a stranger, and I've got a feeling this is both.`;
  else if(k==='beer'){S.beers=(S.beers||0)+1;lose('beer');SND.clink();await T`dale(s): Here's to four hundred chairs.\ndale: ...And here's to the other one. No sense leaving it lonely.`}
  else if(k==='coin'){SND.tick();await T(Math.random()<.5?'dale: Heads.':'dale: Tails. Best of three.')}
  else if(k==='map')await T`dale: "Fun in Accord." I count four places to go, and one of them says Private.\ndale(w): And I've been doing this maze for five minutes. It hasn't got a way out. It's for KIDS.`
})}
/* ---------- the fish fry */
const refuse=who=>({
  stosh:()=>pick('ref_stosh','stosh: Chairs? For the Social Hall?\nstosh(w): I never saw you, I never saw any chairs, and I would like you to have this bowl of nuts.','stosh(w): Take the nuts, son.'),
  dolores:()=>T`dolores: Oh, I can't sign for that, hon. I only sign for coats.`,
  marge:()=>T`marge: For the Social Hall? *She closes the oven door very gently.* No, dear.`,
  ed:()=>T`ed: Only the Exalted Badger signs for the Badgers.\ndale: Terrific. Where's he?\ned: What Exalted Badger?`,
  teddy:()=>T`teddy(s): I'd sign it! I'd sign anything!\ndale: What are you a member of?\nteddy(w): ...The library.\ndale: Keep the pen warm, kid.`,
  hart1:()=>T`hart1: Is that for the Hall? Tell my brother I'm not touching it.\nhart2: Tell HIM I'm not touching it first.`,hart2:()=>T`hart2: Not me. Ask my brother. Actually, don't. We don't speak.`,
  june:()=>T`june: You already know who has to sign it.`,dot:()=>T`dot: Honey, I don't even sign my own checks.`,gus:()=>T`gus: I can't seem to hold a pen lately.`}[who]);
const FRY={
  stosh:{label:'Stosh, at the bar',look:()=>T`dale: Built like a chest freezer, in a cardigan somebody loves him enough to have knitted.`,give:k=>k==='clip'?refuse('stosh')():k==='cod'?T`stosh: I'm a perch man.`:null,
    async use(){if(!F('met_stosh')){set('met_stosh');await T`dale(s): Evening. Jack Burton. I've got four hundred folding chairs out there in a truck, and I need one signature to never see any of you again.\nstosh: Welcome to the Badgers. You want a beer?\ndale(s): Stosh, I've wanted a beer since Indiana.\nstosh: Members only.\ndale(w): Then why'd you ask?\nstosh: It's polite.\ndale: Okay. Who signs for the chairs?\nstosh(w): Only the Exalted Badger can sign for the Hall. And he's in a meeting.\ndale: Where?\nstosh: There's no meeting.`;UI.goal('Find the Exalted Badger and get a signature');return}
      if(!F('won_stosh')){if(await winOver('stosh')){set('won_stosh');await T`stosh: All right, all right. Walt Dombrowski, he's the Exalted Badger. He's behind that paneling with half the lodge.\nstosh: Ed'll want a fez on you and the word in you.\ndale: What's the word?\nstosh(w): I swore. But the Hartley boys never could keep anything in, and Lenny's fez has been on hook sixty-eight since 1971.\nstosh(s): Here. Non-member rate. Take two, you look like a fella who shares.`;give('beer');UI.toast('Stosh has vouched for you. Big Ed will be easier to talk to');fryGoal()}return}
      await turn('stosh','stosh: Glasses are on the bar, son. Help yourself.','stosh: Everybody watches that paneling back there. So quit watching it.\ndale: I wasn\'t.\nstosh: Good. Because it isn\'t a door.','stosh: We had four lodges in this town when I joined. There\'s four now. Nothing funny about that number.\ndale: I didn\'t say there was.\nstosh(w): Good, because there\'s only ever been four.','stosh: Big Ed on the paneling, he doesn\'t let in a bare head. And he doesn\'t let in a man without the word.')}},
  dolores:{label:'Dolores, coat check',stand:[1.75,9.4],look:()=>T`dale: She's guarding forty identical parkas, and I believe she knows every one by name.`,
    async give(k){if(k==='clip')return refuse('dolores')();if(k==='t89')return T`dolores: Eighty-nine, one cap, greasy. Are you leaving us, hon?\ndale: Not yet.\ndolores(s): Then you hang on to that, and I'll hang on to this.`;
      if(k==='t68'){lose('t68');SND.get_();await T`dolores: Sixty-eight. Well now.\ndolores(s): That's Brother Lenny's. He hung it up in 1971 and went out to move his car.\ndale(w): And?\ndolores: And you've got his ticket, so you must be Lenny. You look rested.`;give('fez');set('fez');await T`dolores: He always did have a big head. That's not a remark, hon, that's a hat size.`;fryGoal()}
      else if(k==='cod')return T`dolores: Not over the coats!`},
    async use(){if(!F('ticket')){set('ticket');await T`dolores(s): Hat, hon.\ndale: The hat stays with me. It's been with me through nine states and a divorce.\ndolores: Whose?\ndale: I never got the whole story.\ndolores(s): Hat.`;give('t89',1);dress();SND.get_();UI.toast('Dolores has your cap. You have: claim ticket 89');await T`dale(w): She took it. I watched her do it, and I don't know how she did it.`}
      else if(!has('fez')&&(F('ed_met')||F('won_stosh'))){await T`dale: About that red fez on sixty-eight.\ndolores: That's Brother Lenny's. I'd need his ticket, hon.`;if(await winOver('dolores')){give('fez');set('fez');await T`dolores(s): Oh, take it. Seventeen years. It's time somebody wore it badly.`;fryGoal()}}
      else await turn('dol',F('fez')?'dolores: Mind the tassel, Lenny.':'dolores: One ticket, one hook. I don\'t look at faces, I look at numbers.','dolores: My sister says I need new glasses. I said, who said that?','dolores: Well, somebody\'s got to feed them, hon, and find their coats, and ring round when it snows. The men have a goat.\ndale: A what?\ndolores(s): A meeting.')}},
  marge:{label:'Marge, in the kitchen',look:()=>T`dale: She's frying for two hundred people with one hand and pointing at things with the other.`,
    async give(k){if(k==='clip')return refuse('marge')();if(k==='cod')return T`marge: Something the matter with it?\ndale(w): No ma'am.`},
    async use(){if(!has('cod')&&!F('fed')){await T`marge: You're letting the heat out of the window, dear. What do you want?`;
        if(!await winOver('marge'))return;await T`marge(s): Sit down before you hurt yourself. Eat.`;
        SND.get_();give('cod')}
      else await turn('marge','marge: There\'s no fish like a Thursday fish.\ndale: Isn\'t it Fridays, usually?\nmarge(w): We used to have something on Thursdays. Now we have fish.','marge: There are casserole dishes in this kitchen older than the lodge.\ndale: Who\'d they belong to?\nmarge(s): That\'s a very good question, dear, and I\'m going to go over here now.')}},
  ed:{label:'Big Ed, by the paneling',look:()=>T`dale: That's not a man. That's what they put a doorframe around.`,
    async give(k){if(k==='clip')return refuse('ed')();if(k==='fez')return edDoor();if(k==='cod')return T`ed: I'm on duty. *He looks at the plate for a long time.* I'm on duty.`},use:()=>edDoor()},
  teddy:{label:'Teddy, by the raffle jar',look:()=>T`dale: Nineteen years old, clip-on tie. He's the youngest thing in here by one fern.`,give:k=>k==='clip'?refuse('teddy')():k==='cod'?T`teddy(s): Oh, I already had four.`:null,
    use:()=>turn('teddy1','teddy(s): Hi! I\'m Teddy! Are you a member? I\'m going to be a member!\ndale: Since when?\nteddy: I\'ve applied nine times. They keep saying the committee\'s thinking.\ndale: Who\'s on the committee?\nteddy(w): Nobody will say.','teddy: There used to be bingo on Thursdays. Over at the Social Hall. Everybody went. Then the lodges had a fight, and it\'s been cancelled two weeks in a row.\ndale: Over what?\nteddy(w): Each one says the other three stole something. And nobody will say what!','teddy: You know the chairs in here have numbers under them? I checked. One to seventy-five.\ndale: Why would you check?\nteddy: I\'ve been here since four.')},
  hart1:{label:'Ray Hartley',look:()=>T`dale: Twins, two tables apart, not speaking. You can hear them not doing it.`,give:k=>hartley(k),use:()=>hartley()},
  hart2:{label:'Roy Hartley',look:()=>T`dale: Same face as the other one, and mad about it.`,give:k=>hartley(k),use:()=>hartley()},
  crowd:{label:'A Badger, eating',look:()=>T`dale: Elbows out, head down. This is a professional.`,give:k=>k==='clip'?turn('crowdref','all: *Everyone at the table finds something very interesting in their coleslaw.*','all: *A man your father\'s age slides under the table.*'):T`all: No thanks, got one.`,use:()=>turn('crowd','all: Pass the tartar.','all: You\'re the chair fella? Did you bring them back?\ndale: Back? They\'re new.\nall: Oh. No reason.','all: Sixty years I\'ve been coming here. You know what the secret is?\ndale: Of the fish?\nall: *He looks at the paneling.* Yes. The fish.')}};
async function hartley(k){
  if(k==='clip')return refuse('hart1')();
  if(k==='cod'){lose('cod');set('fed');set('hint_pw');SND.get_();return T`hart1(s): Oh, you're a gentleman. Now, tell my brother the word last week was a stinker.\nhart2: Tell HIM I know it was. H-C-R-E-P. I got it all down my shirt.\ndale: That's not a word.\nhart1: It's a word if you say it backward.\nhart2: It's always the special! Every week, the special, hind end first. Forty years I've been saying change it.\nhart1: Tell him I've been saying change it for forty-one.`.then(()=>{UI.toast('The password is always the week\'s fish, spelled backward');fryGoal()})}
  if(k)return T`hart2: What's that? Can you eat it?`;
  if(F('fed'))return turn('hart2','hart1: Tell my brother he still owes me for the boat.\nhart2: Tell him it wasn\'t a boat, it was a door.','hart2: He started it.\nhart1: I\'m older.\nhart2: By four minutes!\nhart1: They were good minutes.');
  if(S.n.hart){if(await winOver('hart1')){set('fed');set('hint_pw');SND.get_();await T`hart2: It's the special! It's always the special, spelled hind end first!\nhart1: Last week was perch! H-C-R-E-P! I got it all down my shirt!\nhart2: Forty years I've been saying change it!\nhart1: Tell him I said it first!`;UI.toast('The password is always the week\'s fish, spelled backward');fryGoal()}return}
  return pick('hart','hart1: Tell my brother I\'d talk to him if I had a plate in front of me.\nhart2: Tell HIM they skipped us both.\ndale: Skipped?\nhart1: It\'s the feud. Marge says when we talk, we eat. I could tell a man things, if I had some fish in me.','hart1: Fish first. Then secrets.')}
async function edDoor(){
  if(!F('ed_met')){set('ed_met');await T`dale(s): Big fella. I'm looking for the Exalted Badger.\ned: Never heard of him.\ndale: You've got it stitched on your vest. "Assistant to."\ned: ...No bare heads. No word, no way.\ndale: No way into what?\ned: The wall.`;fryGoal();if(!has('fez'))return}
  if(!has('fez'))return T`ed: Still a bare head.`;
  if(S.wear!=='fez'){await T`ed: Still a bare head.\ndale(s): Hold that thought.`;await putOn()}
  await T`ed: Lenny?\ndale(s): It's been a while.\ned(w): You got taller. ...What's the word?`;
  if(await choose([['Say the password.','say'],['Talk your way past him.','talk']])==='talk'){if(!await winOver('ed',F('won_stosh')?1:0))return;await T`ed(s): Aw, go on. Don't tell anybody I didn't get the word.`}else{
  const o=[['"Cod."','cod'],['"Please."','please']];if(F('hint_pw'))o.push(['"Doc."','doc'],['"Hcrep."','perch']);else o.push(['"Swordfish."','sword'],['"Badger."','badger']);
  const w=await choose(o);
  if(w==='cod')return T`ed: That's lunch.`;if(w==='please')return T`ed(s): That's nice. That's a real nice word. No.`;if(w==='sword')return T`ed: Everybody tries that. Every single one.`;if(w==='badger')return T`ed: That's the animal.`;if(w==='perch')return T`ed: *He wipes his face with a handkerchief.* That was last week.`;
  await T`ed(s): Doc! There he is!`}
  await T`ed: One more thing, Lenny. It's been seventeen years. You stand with us or you stand outside. What's your standing?`;
  S.brag=await choose([['"I\'ve never been thrown off anything in my life."','grip'],['"My reflexes are considered a public resource."','quick'],['"I once rode a refrigerator down an interstate."','calm']],'Say something big');
  await T({grip:'ed: ...Anything?\ndale(s): Name a thing.\ned(s): Oh, we will.',quick:'ed: Considered by who?\ndale(s): The public.',calm:'ed: On purpose?\ndale: By the end.'}[S.brag]);
  set('panel');SND.wood();await UI.fade(1);await templeScene()}
const fryGoal=()=>UI.goal(!F('ed_met')&&!F('fez')?'Find the Exalted Badger and get a signature':!F('fez')?'Get past Big Ed: find a fez':!F('hint_pw')?'Get past Big Ed: learn the password':'Give Big Ed the password');
const HALL={
  bar:{label:'The bar',look:()=>T`dale: Six kinds of beer, and they're all the same beer. And up on the top shelf there's a bottle with one long blade of grass in it, and nobody's allowed to touch that till somebody gets married.`,use:()=>barStool()},
  coats:{label:'The coat hooks',look:()=>F('fez')?T`dale: Hook sixty-eight's empty. Sorry, Lenny.`:T`dale: Parka, parka, parka, my hat, parka...\ndale(s): And way in the back, on number sixty-eight, one dusty red fez. Nobody's touched it in years.`,use:()=>HALL.coats.look()},
  kitchen:{label:'The kitchen window',look:()=>T`dale: That oil's been hot since Eisenhower.`,use:()=>act(()=>actorDef('marge')?actorDef('marge').use():HALL.kitchen.look())},
  dish:{label:'Casserole dishes',look:()=>T`dale: They've each got a strip of tape on, with a name. I thought these lodges didn't talk to each other. They've got each other's dishes.\ndale: And it's all the same handwriting.`,use(){set('clue_dish');return HALL.dish.look()}},
  kitchendoor:{label:'The kitchen door',look:()=>T`dale: "Ladies' Auxiliary. Knock." There's a little opossum painted on it. Cute.`,use:()=>F('raid')?T`dale: I've been in the freezer. I'm still partly in the freezer.`:T`marge: Whatever it is, dear, it can come to the window!`},
  menu:{label:'The specials board',look:()=>T(F('raid')?'dale: "CLOSED DUE TO." That\'s all it says.':'dale: "Tonight\'s special: COD." There\'s chalk under it that didn\'t wipe off. "Last week: PERCH." And down in the corner, "Pierogi, till they\'re gone." They\'re gone.'),use(){return HALL.menu.look()}},
  panel:{label:'The wood paneling',look:()=>T`dale: Nice paneling. It's got hinges.`,use:()=>F('raid')?(async()=>{SND.wood();await UI.fade(1);await enter('temple','in');await UI.fade(0)})():F('ed_met')||A('ed')?edDoor():null},
  trophy:{label:'The stuffed badger',look:()=>T`dale: "Bernard, 1902 to 1911. He tried."`,use:()=>HALL.trophy.look()},
  photos:{label:'The lodge photographs',async look(){set('photos');peek('goats');await T`dale: Hundred years of new members, every one of them sitting on the same mechanical goat and screaming.\ndale: There's a brass tag on the goat's collar in the 1919 one. "Clarence."\ndale(s): Clarence. Huh.`;peek()},use(){return HALL.photos.look()}},
  stack:{label:'Folding chairs',look:()=>T`dale: Folding chairs. I've got four hundred outside, and I'd like to say these are garbage by comparison. They're the same chair.\ndale: This one's got a number under it. Forty-one.`,use:()=>HALL.stack.look()},
  jar:{label:'The raffle jar',look:()=>T`dale: "Guess the number of beans, win a ham." There's one bean in it.`,use:()=>pick('bean','dale: One.\nteddy(w): That\'s what everybody says.','dale: Still one.')},
  exit:{label:'The way out',look:()=>T`dale: It's snowing sideways out there.`,use:()=>F('raid')?go('street','lodge'):T`dale: Four hundred chairs, one signature. I'm not leaving without it. I left Toledo without one, and they still call me.`}};
/* ---------- after the raid, the lodge as a place to visit */
const LODGE2={
  stosh:{label:'Stosh, sweeping',look:()=>T`dale: He's swept that same spot since the windows came in.`,give:k=>k==='clip'?T`stosh(w): Walt still has the pen, son.`:k==='coin'?T`stosh: Your money's no good here. I mean that. That's from 1887.`:null,
    use:()=>turn('stosh2','stosh(w): Walt was my best man. Twice.\ndale: We\'ll get him back.\nstosh(s): You mean that?\ndale(w): It came out of my mouth, so I guess I\'m stuck with it.','stosh: My grandfather dug coal under half of Silesia. Then he came over here, and he dug under Ohio, for the change.\ndale: Is that how come it\'s badgers?\nstosh: That\'s how come it\'s UNDERGROUND, son. The badger was so people wouldn\'t ask.','stosh: You want to swear to something, you say it in here, out loud, with somebody listening. That\'s how it\'s always been.')},
  ed:{label:'Big Ed',look:()=>T`dale: He's holding up what's left of the paneling. I don't think he knows it's staying up by itself.`,use:()=>turn('ed2','ed(s): Free Space! Go right in. No word. There\'s no word anymore.','ed(w): I let them past me.\ndale: Ed, they came through the windows.\ned: ...I should\'ve been bigger.')},
  marge:{label:'Marge',look:()=>T`dale: Still frying. Half the wall's missing, and she's still frying.`,give:k=>k==='clip'?refuse('marge')():null,use:()=>turn('marge2','marge(s): You eat something. You\'re a champion now, and you look like a coat rack.','marge: June\'s a good girl. She\'s smarter than any of them.\nmarge: Smarter than you, dear.\ndale: I got that on my own.')},
  dolores:{label:'Dolores',stand:[1.75,9.4],look:()=>T`dale: There's glass everywhere, and not one parka's on the floor.`,use:()=>turn('dol2','dolores: June came by for your hat, hon. She didn\'t have a ticket.\ndale: And you gave it to her?\ndolores(s): I gave it to her.','dolores: Lenny, dear, your car\'s still out there.')}};
/* ---------- the temple, afterwards */
const TEMPLE={
  idol:{label:'The great brass badger',look:()=>T`dale: Twelve hundred pounds of brass, and somebody's gone and given it eyelashes.`,use:()=>TEMPLE.idol.look()},
  throne:{label:"Walt's chair",look:()=>T`dale: There's a cushion on it with a duck. I miss that guy, and I only knew him ten minutes.`,use:()=>TEMPLE.throne.look()},
  cage:{label:'Where the cage was',look:()=>T`dale: Four clean spots in the dust. A hundred years it sat there.`,use:()=>TEMPLE.cage.look()},
  closet:{label:'A tall closet',look:()=>T`dale: Locked. Something inside just shifted its weight.`,use:()=>pick('closet','dale: Hello?\nall: *Politely, from inside, somebody coughs.*\ndale(w): Nope. That\'s another night\'s problem.','dale: Another night.')},
  roll:{label:'The roll of members',look:()=>T`dale: Every Badger since 1887, in ink. "I do swear, in Loyalty, Under Counsel, In Unity, Service..."\ndale: Somebody's gone down the first letters with a red pencil. L, U, C, I, U, S.\ndale: Lucius. Must be the printer.`,use:()=>TEMPLE.roll.look()},
  shovels:{label:'Ceremonial shovels',look:()=>T`dale: One empty hook. Walt's.`,use:()=>TEMPLE.shovels.look()},
  back:{label:'Back to the hall',look:()=>T`dale: Back to where it smells like fish.`,use:async()=>{await UI.fade(1);await enter('hall','panel');await UI.fade(0)}}};
const goatDef={label:'The mechanical goat',look:()=>T`dale: We've got an understanding, me and him. He understands I'm not getting back on.`,async use(){
  if(F('clarence'))return T`goat: *Clarence nudges your sleeve.*`;if(!F('photos'))return turn('goat','dale: Hey, fella. Got a name?\ngoat: *It doesn\'t answer. It looks like it\'s waiting for something.*');
  set('clarence');S.june++;SND.baa();await T`dale(s): Easy, Clarence.\ngoat: *The brass horns come up. Something inside it that's been wound tight since 1919 lets go.*\ndale(w): ...Nobody ever called you by your name, did they?\ngoat: *Baa.*`;UI.toast('Side story: Clarence will remember this')}};
/* ---------- Lodge Row */
const STREET={
  lodge:{label:'Badger Lodge 114',look:()=>T`dale: They've got a bedsheet over the front window. It's got ducks on it.`,use:()=>go('hall','exit')},
  hall:{label:'The Social Hall',look:()=>T`dale: Used to be a church, from the front end. Chain on the door as thick as my arm. There's a word cut in the stone over it. "RZYM, 1887." I guess that's the builder.`,use:()=>F('tried')?turn('hallknock','dale: Hello?\nvoice: *Something under the floor stops moving, the way you\'d stop if somebody said your name.*','dale(w): Nope. Still down there.'):T`dale: Chained up. This is where the chairs go, too. Four hundred, one address, no doorbell.`},
  board:{label:'The bingo sign',look:()=>T`dale: "Bingo, Thursday 8 PM, since 1887." Somebody's taped over it. "Cancelled." Then somebody taped another one over that.`,use:()=>STREET.board.look()},
  diner:{label:"Dot's Diner",look:()=>T`dale: Neon, pie and a parking lot. Somebody up there likes me.`,use:()=>go('diner','in')},
  store:{label:'Hrabak Hardware',look:()=>T`dale: "If we don't have it, you're wrong."`,use:()=>go('store','in')},
  truck:{label:'The Porkchop Express',look:()=>T`dale(s): There's my girl. Seven hundred thousand miles, and she's never asked me a question.`,use:()=>tryTruck()},
  phone:{label:'The phone box',look:()=>T`dale: Somebody left it off the hook. There's just breathing. No, wait, it's counting.`,use:()=>pick('phone','voice: ...*a very old, very pleasant voice, reading out numbers*...\ndale: Hello?\nvoice: Ah. Would you hold?\ndale(w): I would not.','dale: I\'m not picking that up twice.')},
  manhole:{label:'A manhole cover',look:()=>T`dale: "Accord Water, I.O.M. 1887." It's warm. Nothing in this town's warm.`,use:()=>T`dale: Weighs about as much as Ed. Somebody's knocking on the other side, though. Shave and a haircut.`},
  sign:{label:'The town sign',look:()=>T`dale: "Accord. Population 1,887. Always."\ndale: Always?`,use:()=>STREET.sign.look()},
  dumpster:{label:'A dumpster',look:()=>T`dale: Fish heads. Forty years of fish heads.`,use:()=>T`dale: I've got a rule about dumpsters. It's a good rule, and I'm not going to break it for a bit.`},
  snowman:{label:'A snowman in a fez',look:()=>T(F('sold')?'dale: He looks smug, for a guy with less than he started with.':'dale: Good posture. Somebody\'s given him a fez.'),use:()=>snowman()},
  west:{label:'Route 9, west',look:()=>T`dale: That way's Indiana. I never thought I'd say it wistfully.`,use:()=>leave('west')},
  east:{label:'Route 9, east',look:()=>T`dale: That way's anywhere else.`,use:()=>leave('east')}};
const tries=()=>['west','east','truck'].filter(k=>F('left_'+k)).length;
async function leave(way){
  if(S.act>1)return turn('leave3','dale: On foot? In these boots? I\'ve got a truck.','june: The truck, Jack. It has a heater.');
  if(F('coffee'))return turn('leave2','dale: I\'ve walked out of this town. Twice. I\'m saving my boots.','june: *From somewhere behind you:* It\'s the same street, Jack!');
  const d=A('dale');await UI.fade(1,700);await wait(500);if(F('left_'+way)){const o=way==='west'?[29.4,9.2]:[1.6,9.2];d.gx=o[0];d.gy=o[1];await UI.fade(0,600);return T`dale: Yep. Same as last time.`}
  set('left_'+way);const o=way==='west'?[29.4,9.2,4]:[1.6,9.2,0];d.gx=o[0];d.gy=o[1];d.dir=o[2];G.world.frameCam(1);await UI.fade(0,700);
  if(tries()===1)await T(way==='west'?'dale: So I walk west, out of town, in a straight line, for ten minutes.\ndale(w): And I come in from the east.\ndale: Town\'s round. Happens all the time.':'dale: I walked east. Ten minutes, dead straight, wind at my back.\ndale(w): So why am I walking in from the west?\ndale: That\'s wind for you.');
  else await T`dale(w): Oh, come on.`;
  await afterTry()}
async function tryTruck(){
  if(S.act>1)return travel();
  if(F('bound_road'))return finale();
  if(F('coffee'))return T`dale: Those three in the vests have got every road out of here laid end to end. Driving won't do it. Not until the road listens to me.`;
  if(F('left_truck'))return T`dale: Eleven miles in a straight line, and I parked in my own tire tracks. She needs a rest. She's embarrassed.`;
  set('left_truck');await UI.fade(1,500);SND.horn();await wait(900);await UI.card('Eleven miles later','',1800);await UI.fade(0,600);
  await T`dale: Eleven miles. Never touched the wheel.\ndale(w): And there's the fish fry sign.\nlou: Porkchop Express, this is Lou. You sound like you're standing still.\ndale: I'm going fifty-five, Lou! I'm going fifty-five and I'm standing still!\nlou: Well now. That town must like you.`;
  await afterTry()}
async function afterTry(){
  if(tries()<3){UI.goal(`Get out of Accord (${tries()} of 3 ways tried)`);if(tries()===1)UI.toast('Try the other roads, or the truck');return}
  const w=G.world,d=A('dale');set('coffee');set('hat_june');const j=person('june',looks('june'),d.gx>16?d.gx-3.2:d.gx+3.2,Math.min(12,Math.max(8,d.gy)),2);j.vis=true;await wait(300);await j.walk(...w.beside(d,j));j.look(d);d.look(j);
  await T`june(s): Coffee?\ndale: How long have you been standing there?\njune: Since the first time. I figured you'd want to get it out of your system.\ndale: The road's broken.\njune: The road's fine. The Engineers laid it. It goes where they say, and right now they say here.`;
  const c=await choose([['"Is that my hat you\'re wearing?"','hat','charm'],['"You make good coffee, for a kidnapper."','kid','one'],['"Three tries. You could\'ve said something."','say','honest']]);
  if(c==='hat'){S.june++;await T`june(s): You left it with Dolores. It's evidence now.\ndale: Of what?\njune: I haven't decided. It's warm, though.`}
  if(c==='kid'){S.june++;await T`june(s): It's Dot's coffee. I only carried it.\ndale: You carry it well.\njune: That's the worst line I've heard this week, and the Badgers did a poetry night.`}
  if(c==='say')await T`june: I did say something. I said, "You can't leave." You said, "Watch me."\njune(s): So I watched you. It was a good show.`;
  await T`dale: So how do I get out?\njune: The same way you got in. You talked.\ndale: I talk all the time.\njune: I've noticed. Tonight you told a room full of Badgers ${{grip:'you\'d never been thrown off anything',quick:'your reflexes were a public resource',calm:'you once rode a refrigerator down an interstate'}[S.brag]}. And then nobody could get you off that goat.\ndale: It's an expression.\njune: You said it under a lodge roof, to a witness. Every rule in those buildings was written by Vail, and his rules hold you to your word. Any word. You say it, somebody hears it, and it's an oath.\ndale: So if I say something dumb in there...\njune: Then you have to go and do it. And you CAN do it. That's the part nobody's ever been dumb enough to use.\ndale(s): June, I think you just called me the most powerful man in Ohio.\njune(w): Oh no.`;
  UI.goal('Find some Big Talk that will move a road');UI.toast('Big Talk: say a brag to a witness in the Badger Lodge, and it comes true');
  await T`june: I'll be at Dot's, or around. Go and be yourself at people.`;
  j.walk(15.0,8.2).then(()=>{if(j.w.actors.june===j)j.dir=1});SND.squelch();await T`lou: Jack? Lou. I'd help those folks out, if I was you.\ndale: You're usually on me about the schedule.\nlou: Do it for me. Just say you owe me one.\ndale: Sure, Lou. I owe you one.\nlou: ...There we are.`;S.owe++}
async function snowman(){
  await noticed('snowman');
  if(F('sold'))return turn('sm2','snowman: No refunds.','dale: Pleasure doing business.');
  if(!F('bound_snow')){if(has('snow'))return T`dale(s): Friend, have I got an offer for you.\nsnowman: *Nothing. He's a snowman.*\ndale: Tough crowd. I guess I'd have to say it where it counts.`;return pick('sm','dale: Evening.\nsnowman: *He\'s a snowman.*\ndale: Strong, silent. I respect it.','dale: Just us two out here, huh.')}
  await T`dale(s): Sir, I can see you're a man who knows snow. So I'm not going to insult you with that stuff you're standing in.\ndale: This right here is Indiana snow. Hand-gathered. One owner.\nsnowman: *The carrot turns, very slowly, to look at it.* ...Go on.`;
  if(!await winOver('snowman'))return;SND.chime();await T`snowman: How much?\ndale(w): Hang on. You can talk?\nsnowman: You swore you could sell me snow. I can hardly buy it in silence.\ndale(s): One dollar.`;set('sold');give('coin');await T`dale: He had it in his hat. I'm the greatest salesman who ever lived, and I can't put this on a resume.`;UI.goal('You have a silver dollar. Who needs one?');await snowWar()}
const STREETP={june:{label:'June',look:()=>T(['dale: '+(F('jacket')?'My hat, my jacket. I\'m being replaced, and she\'s better at it.':'Red coat, green visor, my hat on top. She looks like Christmas got a job.'),'dale: She looks at this town like it\'s a waiting room.'][S.n.jl=(S.n.jl||0)+1&1]),give:k=>k==='clip'?refuse('june')():k==='coin'?T`june: Where did you... no. Don't tell me. I want to work it out.`:k==='map'?T`june: I colored that maze in when I was six. There isn't a way out. I wrote to them about it.`:null,use:()=>S.act>1?JUNE_DEF.use():juneTalk()}};
async function juneTalk(){
  if(!F('jt1')){set('jt1');await T`dale: So what do you do, when you're not calling numbers?\njune: I wait to call numbers.\njune(w): I've got a suitcase under my bed. It's been packed since 1979. I change the sweaters out every spring.\ndale: Where would you go?`;
    const c=await choose([['"I could drive you. Anywhere you can point to."','drive','charm'],['"What\'s stopping you?"','stop','honest'],['"Nowhere\'s that great. I\'ve been to all of it."','all','one']]);
    if(c==='drive'){S.june++;await T`june(s): Careful, Jack. One of these days you'll say that under a roof.\ndale: ...I know which roof I'm under.\njune: *She looks at you a moment longer than the joke needed.*`}
    if(c==='stop')await T`june: Thursdays.\ndale: That's it?\njune: If I'm not here to call, it gets out. My grandmother told me that when I was ten. She said it like it was good news.`;
    if(c==='all'){await T`june: You've been past all of it. At fifty-five.\ndale(w): ...That's a pretty mean thing to be right about.\njune(s): I'm saving it up. We don't get many people.`}return}
  if(!F('jt2')&&F('freed')){set('jt2');S.june++;return T`june: Dot says booth four's empty. Twenty-six years, and all it took was somebody paying the check.\ndale: It was eighty-five cents.\njune(s): You could have bought yourself a beer.\ndale: I thought about it the whole time.\njune: *She laughs, and then looks annoyed that she did.*`}
  return turn('june',has('road')||F('bound_road')?'june(s): "Never met a road that could tell me where to go." It\'s horrible. It might work. Say it in the lodge.':'june: You need a brag about a road. A good stupid one. You must know somebody who talks like that.\ndale: Every trucker alive.\njune: There\'s one at Dot\'s. Well. "Alive."','june: Nobody in that lodge has said a big thing out loud in years. They\'re all too scared of having to do it.\njune(s): You\'ve really never worried about that?\ndale: About what?')}
/* ---------- Dot's */
const DINER={
  counter:{label:'The counter',look:()=>T`dale: You can tell a lot about a town by its counter. This one's been wiped by somebody thinking about something else.`,use:()=>DINERP.dot.use()},
  coffee:{label:'The coffee pots',look:()=>T`dale: One regular, one decaf. The decaf's never been opened.`,use:()=>T`dot: It's a quarter, and it's hot, and those are its two qualities.`},
  wall:{label:'Photographs',look:()=>T`dale: Dot with a mayor. Dot with a bigger mayor. And a trucker in booth four, grinning. "Gus, Easter '62. Be right back!"`,use:()=>DINER.wall.look()},
  booth4:{label:'Booth four',look:()=>T(F('freed')?'dale: Empty. The seat\'s still cold, but it\'s regular cold now.':'dale: There\'s a check on the table. Coffee, pie, eighty-five cents. April 1962. Never paid.'),use(){if(F('freed'))return DINER.booth4.look();if(has('check'))return T`dale: I've already got his check.`;return (async()=>{await DINER.booth4.look();give('check')})()}},
  placemats:{label:'A paper placemat',look:()=>T`dale: "Fun in Accord!" There's a map of the whole town, drawn by somebody who'd never seen a map.`,use:()=>has('map')?T`dale: One's plenty.`:T`dot: Placemats are for customers, sugar!\ndale: What makes a customer?\ndot: Money.`},
  pie:{label:'The pie case',look:()=>T`dale: Cherry, apple, and one that's just labelled "Pie."`,use:()=>pick('pie','dot: Don\'t touch the one that says Pie. It\'s load-bearing.','dale: She said it\'s load-bearing.')},
  out:{label:'The way out',look:()=>T`dale: Snow.`,use:()=>go('street','diner')}};
const DINERP={
  dot:{label:'Dot',stand:[3.1,3.7],look:()=>T`dale: She's got a pencil in her hair, another one behind her ear, and she's looking for a pencil.`,
    async give(k){if(k==='clip')return refuse('dot')();if(k==='check')return T`dot(w): Gus's check? Put it back, sugar. I tried tearing it up once. The lights went out for a week.\ndot: It's got to be paid. That's how a check works.\ndale: Eighty-five cents? *You go through your pockets.* I've got a toothpick, a fuse, and somebody else's lighter.\ndot: And not by me. I'm the house. It's got to be real money, sugar, off somebody who earned it.\ndale(s): Then I'd better go and sell somebody something.`;
      if(k==='coin'){if(!has('check')&&!F('gus1'))return T`dot: That's a pretty old dollar. What's it for?\ndale: I haven't decided. Let me look around.`;
        lose('coin');lose('check');set('freed');await T`dale(s): Booth four. I'd like to get that fella's check.\ndot(w): ...You're sure?\ndale: Coffee and pie. Keep the change.\ndot: *She rings it up. The drawer hasn't opened for that check in twenty-six years, and it opens now.*`;SND.chime();const g=A('gus');
        await T`gus: Hey, now. You didn't have to do that.\ndale: Trucker to trucker.\ngus(s): I kept thinking she'd forgot me. I didn't want to make a fuss.\ngus: You heading out tonight? They'll tell you the road's closed. You tell them what I always said.\ngus(s): "I never met a road that could tell me where to go."`;give('road');if(g){g.play('idle');G.world.tweens.add({targets:[g.sp,g.sh],alpha:0,duration:window.FAST?1:2200,onComplete:()=>g.remove()});SND.vow();await wait(1800)}
        await T`dot(w): Well. Twenty-six years, and he left his cup neat.\ndot(s): You're a customer now, sugar. Take a placemat.`;give('map');UI.goal('Say Gus\'s Big Talk to a witness in the Badger Lodge');return}},
    use:()=>turn('dot',F('freed')?'dot(s): I keep going to fill his cup.':'dot(s): Sit anywhere, sugar. Not four.\ndale: What\'s wrong with four?\ndot: It\'s taken.',F('freed')?'dot: You tell June I said you\'ll do. No, don\'t. She\'ll argue.':'dot: That\'s Gus. He asked for his check on Easter Sunday, 1962, and I got busy.\ndot(w): He went out to his truck to get his wallet. They found it in the river. He came back in for his check anyway.','dot: Bingo night I used to close at seven. Whole town in one room, all four lodges, elbow to elbow. You\'d think they liked each other.')},
  gus:{label:'The man in booth four',stand:[8.8,2.3],look:()=>T`dale: I can see the seat through him. I'm going to be polite about it.`,give:k=>k==='check'?T`gus(s): That's the one! You can leave it with her.`:k==='coin'?T`gus: I couldn't take money off you. You could square it up with the lady, though.`:k==='clip'?refuse('gus')():null,
    async use(){if(!F('gus1')){set('gus1');return T`gus(s): Evening, driver. What're you hauling?\ndale: Chairs. You?\ngus: Oranges. They'll be fine, it's only been a few minutes.\ndale(w): What year have you got, friend?\ngus: Same as you, I expect. You haven't seen the waitress? I'm just waiting on my check.`}
      return turn('gus','gus: No rush. I like a place where they don\'t hurry you.','gus: Somebody ought to do something about these roads. Fella in an orange vest told me it was closed, and I told him what I tell everybody.\ndale: What do you tell everybody?\ngus: Oh, I couldn\'t. Not till I\'ve paid up. It\'d be rude.')}}};
/* ---------- Hrabak Hardware */
const STORE={
  shovels:{label:'Snow shovels',look:()=>T`dale: Red for Badgers, blue for Herons. You can't even move snow in this town without picking a side.`,use:()=>STORE.shovels.look()},
  nails:{label:'Shelves of nails',look:()=>T`dale: Every size of nail, in the wrong drawer. It's a kind of filing system.`,use:()=>STORE.nails.look()},
  shelf:{label:'Paint and things',look:()=>T`dale: "Church white." "Lodge brown." "Regret." That's a real one, it's a grey.`,use:()=>STORE.shelf.look()},
  counter:{label:'The counter',look:()=>T`dale: There's a jar of keys with a sign. "One of these is yours."`,use:()=>STORE.counter.look()},
  application:{label:'A lodge application',look:()=>T`dale: "Name: Theodore Hrabak. Age: 19. Reason for joining: I would like to be in a room where people are glad when I come in."\ndale: ...Aw, kid.`,use(){set('app');return STORE.application.look()}},
  rope:{label:'Coils of rope',look:()=>T`dale: You can never have too much rope. I've met people who had too much rope. It wasn't the rope's fault.`,use:()=>STORE.rope.look()},
  out:{label:'The way out',look:()=>T`dale: Snow.`,use:()=>go('street','store')}};
const STOREP={teddy:{label:'Teddy',stand:[6.6,2.6],look:()=>T`dale: He's straightened everything on that counter twice since I came in.`,give:k=>k==='clip'?refuse('teddy')():k==='coin'?T`teddy: Is that REAL? My grandpa says the old Badgers were buried with those. ...Where'd you get it?\ndale: Fair and square.`:null,
  async use(){
    if(!F('ted1')){set('ted1');await T`teddy(s): Mr. Burton! You're the Free Space! I saw the whole fight, I was under the ham!\ndale(s): Then you saw some history, kid.\nteddy: I saw Miss Pulaski knock out four guys with a tray.\ndale(w): ...That was mostly wind.\nteddy(w): I haven't sold a thing since Christmas. Who'd buy a snow shovel? It's just going to snow again.`;
      const c=await choose([['"Kid, I could sell snow to a snowman."','a'],['"Selling\'s easy. You want advice?"','b']]);if(c==='b')await T`dale(s): You find out what a man's got too much of, and you sell him more of it. I could sell snow to a snowman.`;await T`teddy(s): Wow. Could you really?\ndale: It's an expression.\nteddy: Grandpa says there's no such thing as an expression. Not in the lodge.`;give('snow');if(F('coffee'))UI.goal('Say your Big Talk to a witness in the Badger Lodge');return}
    return turn('ted','teddy: I built the snowman out front! I gave him a fez so he\'d feel like a member.',F('app')?'dale: I read your application.\nteddy(w): Oh. Was it dumb?\ndale: No. It wasn\'t dumb.\nteddy(s): I\'m on draft ten.':'teddy: I\'m on draft ten of my application. It\'s right there. Don\'t read it. You can read it.','teddy: What\'s it like, being the Free Space?\ndale: It\'s a lot like being lost, but people clap.')}}};
/* ---------- saying Big Talk */
async function sayBrag(k,who){
  const b=BRAGS[k];if(b.say)return b.say(who);if(S.room!=='hall'||!who||who==='crowd')return T(S.room==='hall'?`dale: I need somebody to hear it. A person.`:`dale(s): "${b.line}"\ndale: Nothing. June said it has to be under a lodge roof, with somebody listening.`);
  if(!F('coffee'))return T`dale: I could say it, but I don't know what it'd get me.`;
  if(F('bound_'+k))return T`dale: I already swore to that one.`;
  await T(`dale(s): I want you to hear this. "${b.line}"`);const d=A('dale');SND.vow();G.world.cameras.main.flash(window.FAST?1:500,255,214,120);const g=G.world.keep(G.world.add.image(d.sx,d.sy-26,'glow').setTint(0xffd070).setBlendMode('ADD').setDepth(900));G.world.tweens.add({targets:g,scale:3.4,alpha:0,duration:1300});await wait(1000);
  set('bound_'+k);S.brags=S.brags.filter(x=>x!==k);UI.inv();await T(who==='stosh'?'stosh(w): ...Oh, son. You said that in here?':who==='ed'?'ed(w): I heard that. I wish I hadn\'t.':who==='marge'?'marge: Well, dear, now you\'ve got to.':'dolores(s): That\'s a big one, hon.');
  if(k==='snow'){await T`dale: My ears popped. Is that normal?\ndale: So I have to go and sell snow to a snowman.`;UI.goal('Sell snow to the snowman')}else{await T`dale(s): I can feel it in the wheel, and I'm not even holding the wheel.`;UI.goal('Get in the truck and drive out of Accord')}UI.toast('Oath sworn: “'+b.line+'”')}
/* ---------- who is where */
const DEFS={hall:()=>F('raid')?LODGE2:FRY,temple:()=>({goat:goatDef}),street:()=>STREETP,diner:()=>DINERP,store:()=>STOREP,freezer:()=>({})},SP={hall:HALL,temple:TEMPLE,street:STREET,diner:DINER,store:STORE,freezer:{}};
const actorDef=k=>S&&S.room&&(k==='june'&&S.act>1?JUNE_DEF:k==='gerald'&&S.act===4?GERALD_DEF:DEFS[S.room]()[k]||(k.startsWith('crowd')&&S.room==='hall'&&!F('raid')?FRY.crowd:null)),spotDef=k=>S&&S.room&&SP[S.room][k];
const TUNES={hall:'hall',temple:'temple',freezer:'freezer',street:'street',diner:'diner',store:'diner'};
function person(name,sheet,gx,gy,dir,o={}){const a=new Actor(G.world,name,sheet,gx,gy,dir);Object.assign(a,o);if(o.sit){a.anim='sit';a.fixed=1;a.dz=.18}a.draw();return a}
const SPOT_AT=k=>{const s=G.world.r.spots[k];return s?[...s.stand,2]:null};
/* coming in by a thing in the room rather than a named mark: stand at it, facing in */
const markAt=k=>{const r=G.world.r,s=r.spots[k];if(!s)return null;const[x,y]=s.stand;return[x,y,(Math.round(Math.atan2(r.size[1]/2-y,r.size[0]/2-x)/(Math.PI/4))+8)%8]};
async function enter(room,mark){
  const w=G.world;S.room=room;w.open(room);const m=w.r.marks;
  const st=({street:{lodge:[6.2,1.6,2],diner:[26.2,1.7,2],store:[1.9,12.8,0],keep_hall:SPOT_AT('hall')},hall:{exit:[14.5,10.9,4],panel:[13.6,1.6,2],kitchen_:[8.6,1.6,2]}}[room]||{})[mark]||m[mark]||markAt(mark)||(m.in||[6,6,1]);if(mark&&!w.isFree(st[0],st[1])){const q=w.nearest(st[0],st[1]);if(q){st[0]=(q[0]+.5)/4;st[1]=(q[1]+.5)/4}}if(mark)person('dale',looks('dale'),...st);
  if(room==='hall'){
    if(!F('raid')){person('stosh','stosh',2.7,4.2,0);person('dolores','dolores',.55,9.2,0,{fixed:1});person('marge','marge',5,.15,2,{fixed:1});person('ed','ed',12.9,1.35,2,{fixed:1});person('teddy','teddy',12.85,6.9,2);
      const H=[['hart1','badg1',4.55,3.9,2],['hart2','badg2',10.64,3.9,2]];H.forEach(h=>person(...h,{sit:1}));
      const C=w.r.solid.filter(s=>Math.abs(s[2]-s[0]-.4)<.01&&Math.abs(s[3]-s[1]-.4)<.01&&s[0]>3.4&&s[0]<11.7);let n=0;C.forEach((s,i)=>{const x=(s[0]+s[2])/2,y=(s[1]+s[3])/2;if((i*7)%10>5||Math.hypot(x-4.55,y-3.9)<.9||Math.hypot(x-10.64,y-3.9)<.5)return;person('crowd'+n,'badg'+(1+(i*5+n)%3),x,y,(y<4.6||(y>6&&y<8.2))?2:6,{sit:1});n++})}
    else{person('stosh','stosh',7.6,6.4,2);person('dolores','dolores',.55,9.2,0,{fixed:1});person('marge','marge',5,.15,2,{fixed:1});person('ed','ed',12.9,1.35,2,{fixed:1})}}
  if(room==='temple'){person('goat','goat',7.5,7.4,0,{fixed:1})}
  if(room==='street'){if(F('coffee')&&!(S.act>1))person('june',looks('june'),15,8.2,1)}
  if(room==='diner'){person('dot','dot',1.05,3.6,0,{fixed:1});if(!F('freed')){const g=person('gus','gus',9.5,1.0,4,{sit:1});g.sp.setAlpha(.82)}}
  if(room==='store')person('teddy','teddy',6.6,.75,2,{fixed:1});
  if(S.act>1&&!F('alone')&&mark)companion();if(SETUP[room])SETUP[room](mark);
  w.frameCam(1);SND.music(TUNES[room]);UI.inv();if(!UI.busy)save(); /* in a scene, the save from before it stands, so a reload can't land halfway through one */if(!F('t_move')&&!window.FAST){const iv=setInterval(()=>{if(!S||F('t_move'))return clearInterval(iv);if(G.world.canRoam()){set('t_move');clearInterval(iv);UI.toast('Jack can run and jump: hold Shift to run, press Space to jump. Double-click runs too, and WASD walks.',7500)}},600)}}
async function go(room,mark){SND.wood();await UI.fade(1,300);await enter(room,mark);if(room==='diner'&&!F('dv')){set('dv')}await UI.fade(0,350)}
/* ---------- Lou, who gives hints */
async function askLou(){if(UI.busy||!S.room||S.fight||S.step==='temple')return;await act(async()=>{SND.squelch();let h;
  if(S.act>1)h=HINTS[S.act]();else if(S.step==='hall')h=!F('ed_met')?'Somebody that big standing in front of a wall? I\'d go ask him about the wall.':!F('fez')?(!F('ticket')?'Lady at the coat check seems organized. Give her your hat and see what she gives you.':has('t89')?'Eighty-nine, huh? Funny number. Looks like something else, if you hold it wrong way up.':'You\'ve got sixty-eight now. Hand that to the coat check.'):!F('hint_pw')?(has('cod')?'Those twins sound hungry. A fed man talks.':'The twins know things. They want feeding, or a good talking to. Kitchen\'s right there.'):'Special\'s cod. Spell it hind end first.';
  else if(!F('coffee'))h='Can\'t get out? Did you try both ends of the street, and the truck?';
  else if(!F('ted1'))h='That kid at the hardware store looks up to you. Go show off a little.';
  else if(!F('bound_snow'))h='You told the kid you could sell snow to a snowman. Go say it to Stosh, in the lodge.';
  else if(!F('sold'))h='You swore to it. So go make a sale. He\'s the one in the fez, by the hardware store.';
  else if(!F('freed'))h=F('gus1')||has('check')?'Fella in booth four needs his check paid. You\'ve got a dollar. Give it to Dot.':'Trucker in the diner, booth four. I\'d go say hello.';
  else if(!F('bound_road'))h='That line of Gus\'s is a good one. Say it out loud in the lodge, to somebody.';else h='Truck\'s warm, Jack. Go.';
  await T(`dale: Lou, you there? I'm a little... I'm not stuck. I'm resting.\nlou: ${h}`);await T(S.owe===0?'lou: That\'s one you owe me.\ndale: Put it on my tab.\nlou(s): Oh, I am.':`lou: That's ${S.owe+1} you owe me.`);S.owe++;UI.inv()})}
/* ---------- the set pieces, in order */
const FRESH=()=>({v:1,act:1,step:'road',room:null,inv:[],brags:[],f:{},n:{},june:0,owe:0,goal:'',brag:'grip'});
async function newGame(){S=FRESH();await act(async()=>{await roadScene()})}
async function resume(s){S=s;S.act=S.act||1;S.fight=false;UI.goal(S.goal);const st=S.step;await act(async()=>{
  if(st==='road')return roadScene();if(st==='temple')return templeScene();if(st==='brawl')return raidScene();if(st==='freezer')return freezerScene();if(st==='end')return finale();if(st==='next')return beginAct(S.act||2);if(st==='a5')return A5();if(st==='dawn'){await enter('street','dawn_');await UI.fade(0);return}
  const d=[S.x,S.y,S.dir];await enter(S.room,'keep');const a=A('dale');if(a&&d[0]!=null){a.gx=d[0];a.gy=d[1];a.dir=d[2]||1;a.draw()}G.world.frameCam(1);await UI.fade(0)})}
async function roadScene(){S.step='road';S.room=null;UI.inv();try{localStorage.setItem('lodgewar.save',JSON.stringify(S))}catch(e){}
  await UI.fade(1,300);const R=openRoad(false);await UI.fade(0,900);SND.music('road');UI.card('Route 9, Ohio','Thursday, February 4, 1988',2400);await wait(2600);
  await T`lou: Porkchop Express, this is Lou. How's the weather?\ndale(s): Lou, I've driven through weather that would make this weather call its mother.\nlou: You'll make Accord tonight?`;
  UI.toast('Steer with the mouse or the arrow keys. Click for the horn.',4600);R.play=true;R.mix=['drift','drift','cone'];
  const at=R.at,say=l=>UI.chat(l);let bad=0,slid=0;
  R.on=k=>{if(k==='deer')UI.quip('dale(w): Sorry! Sorry. Had the right of way, though.');else if(k==='ice')UI.quip(slid++?'dale(s): And that time I meant it.':'dale(w): That was on purpose, Lou.');else if(k==='log')UI.quip('dale: Somebody left a tree in the road.\nlou: They grow there, Jack.');else if(k==='drift')UI.quip(['dale(s): She likes the snow.','lou: What was that?\ndale: Scenery.','dale: The suspension wanted to know what it was for.','lou: You all right out there?\ndale(s): Never better. Little lower than before.'][bad++%4])};
  // Boards by the road, four to a rhyme
  [0,1,2,3].forEach(i=>at(14+i*24,()=>R.board(i)));at(40,()=>say('lou: County won\'t plow out there till Sunday. You see anything odd, you holler.\ndale: Define odd, Lou.'));
  at(150,()=>say('dale: There\'s a sign out here says I\'ll be staying.\nlou: That\'ll be the tourist board.'));
  at(200,()=>{R.snowman(0);R.mix=['drift','pair','log','ice'];say('dale: Huh. Snowman. Got his thumb out.\nlou: You don\'t pick up riders, Jack. It\'s policy.\ndale(s): He\'d only drip on the seat.')});
  at(330,()=>{R.mix=['deer','deer','ice','drift'];say('dale(w): I\'ve got deer, Lou. They\'re crossing single file. In step.\nlou: Least they\'re organized.')});
  at(462,()=>{R.snowman(1);say('dale(w): That\'s the same snowman.\nlou: Same how?\ndale: Same hat. He\'s got a vest on now.')});
  const mark=m=>new Promise(r=>at(m,r));
  await mark(535);R.calm(true);await R.until(window.FAST?.1:2.6);while(UI.chatN)await R.until(.2);
  await T`dale(s): Lou, I could back this rig through a church door and not touch the paint.\nlou: Could you, now.\ndale: That's not bragging. Bragging is when you're not sure.\nlou: You mind if I write that one down?`;
  R.calm(false);R.mix=['pair','deer','log','ice','cone'];const z=R.s;[4,5,6,7].forEach((f,i)=>at(z+6+i*24,()=>R.board(f)));
  at(z+30,()=>say('dale: What am I hauling, anyway?\nlou: It\'s chairs, Jack. Four hundred folding chairs for the Accord Social Hall.\nlou: You get one signature, and you go home.\ndale(s): One signature. What could go wrong with a chair?'));
  at(z+205,()=>{R.snowman(2);say('dale: Lou, how fast can a snowman walk?\nlou: Depends who\'s asking.\ndale(w): He\'s got a sign now. It says "Anywhere but here."')});
  await mark(z+330);while(UI.chatN)await R.until(.1);
  R.men=1;SND.boom();while(!R.stopped)await R.until(.1);await R.until(window.FAST?.1:.7);await T`dale(w): Lou, there's three men in the road.\nlou: What kind of men?\ndale: The big hat kind. They've got orange vests on. Lou, I think they're... surveying it.`;
  R.men=2;SND.horn();await R.until(window.FAST?.1:3);R.play=false;
  await T`dale: They just stepped aside. Real polite. One of them tipped his hat.\ndale: I'm looking in the mirror, Lou.\ndale(w): The road's gone.\nlou: Gone how?\ndale: Gone like there's trees where it was. Big ones. With old snow on them.\nlou: Well, then. I guess you're going to Accord.`;
  await UI.fade(1,900);closeMode();S.step='hall';give('clip',1);await UI.card('Act One','Sign Here',2600);await enter('hall','exit');await UI.fade(0,900);
  await T`all: *Two hundred people stop chewing.*\ndale(s): Evening! Which one of you lucky folks is signing for four hundred chairs?\nall: *Two hundred people start chewing again.*\ndale: ...Tough room.`;
  UI.goal('Get somebody to sign the delivery receipt');UI.toast('Click to walk, talk and use things. Right-click to look. Press H to see everything.',6500)}
async function templeScene(){S.step='temple';await enter('temple','in');save();const w=G.world,d=A('dale');UI.goal('');
  const wl=person('walt','walt',7.5,4.7,2);person('stosh','stosh',4.4,6.4,0);person('ed','ed',11.6,5.6,3);for(const[i,p]of[[1,[2.2,6.2]],[2,[2.6,8.6]],[3,[11.8,8.7]],[4,[4.8,10.2]]])person('crowd'+i,'badg'+(1+i%3),p[0],p[1],i<3||i===4?0:4);
  await UI.fade(0,900);await d.walk(8.6,9.4);d.look(wl);
  await T`dale(w): You folks have a torch-lit temple. Behind the fish.\nwalt(s): Lenny! No. You're not Lenny. Lenny was shorter, and he owed me a snowblower.\nwalt(s): Doesn't matter! Come in, come in, you're cold. Walt Dombrowski. I'm the Exalted Badger, but it's mostly paperwork.\ndale(s): Walt, you're the first person in this county I've liked. All I need is a signature.\nwalt: And you'll have it! Only, it's the darnedest thing, we're one short. The rite calls for somebody to stand for the town.\nstosh(w): Walt, he's a truck driver.\nwalt: The town isn't picky, Stosh. Will you stand for Accord, son?`;
  const c=await choose(['"Sure, count me in."','"If it gets that paper signed, count me in."','"Stand? I\'ve been sitting all day. Count me in."']);SND.vow();w.cameras.main.flash(window.FAST?1:400,255,190,90);
  await T(`all: *Every torch in the room leans toward you.*\ndale(w): Was that a draft?\nwalt(s): ${['He said "count me in"! You all heard it!','That\'s an oath with a condition on it! I love this fella!','He made a joke AND an oath! Lenny never did both!'][c]}\nwalt: Bring out the goat.\ndale: Bring out the what?`);
  await T({grip:'ed: You said you\'ve never been thrown off anything.\ndale(w): I said that to a door, Ed.',quick:'ed: You said you had reflexes.\ndale(w): For driving!',calm:'ed: You said you rode a refrigerator.\ndale(w): It was lying down!'}[S.brag]);
  d.remove();await runGoat(S.brag);const D=person('dale',looks('dale'),7.5,9.2,6);A('goat').vis=true;
  await T`dale(w): Is it... off?\nwalt(s): Forty-one years I've been watching that goat. Nobody's ever stayed on it. I fell off it twice, and I built the ramp!\ndale(s): I've had worse seats in Nebraska.`;
  SND.crash();w.shake=5;await wait(500);await T`stosh(w): Walt. The cage.\nall: *On the altar, the old brass bingo cage is turning. Nobody's touching it.*`;SND.chime();
  await T`stosh(w): It dropped a ball.\nwalt: What's it say?\nstosh: It doesn't say anything. It's blank.`;
  {const L=Object.keys(w.actors).filter(k=>k!=='dale'&&k!=='goat'&&k!=='walt');L.forEach((k,i)=>later(()=>{const a=w.actors[k];if(a){a.stop();a.look(D);a.play('kneel');SND.thud()}},window.FAST?1:250+i*420))}
  await T`all: *One by one, the Benevolent Order of Badgers go down on one knee. It takes a while. There are hips involved.*\ndale: What's everybody doing?\nstosh: The Free Space. He belongs to no lodge, so he counts for all of them.\ndale(s): That does sound like me.\nwalt: *Walt is laughing so hard he has to hold on to the throne.*\nwalt(s): Oh, that's wonderful. Oh, that's just perfect. Come on out front, son, let's get your paper signed.`;
  await UI.fade(1,600);await raidScene()}
async function raidScene(){S.step='brawl';S.f.fez_done=1;S.fezWas=has('fez');await enter('hall','keep');save();const w=G.world,d=A('dale');d.gx=8;d.gy=6.4;d.dir=6;UI.goal('');
  for(const k of Object.keys(w.actors))if(k==='teddy'||k==='stosh'||k==='ed')w.actors[k].remove();const wl=person('walt','walt',8.1,5.75-.0,2);wl.gy=6.0;d.gy=7.0;d.dir=6;person('stosh','stosh',6.9,6.4,0);const j=person('june','june',13.2,10.2,4);
  await UI.fade(0,600);
  await T`walt(s): Four hundred chairs! Do you know how long it's been since we needed four hundred chairs?\ndale: Just sign by the X.\nwalt: I'll miss you, son. You've got a real way of walking in on things. Now, how do I spell my name...\ndale(s): *The pen touches the paper.*`;
  await runBrawl();S.step='freezer';await freezerScene()}
async function freezerScene(){S.step='freezer';set('raid');set('met_june');S.inv=['clip',...S.inv.filter(k=>k==='fez'||k==='beer')];await enter('freezer','keep');save();const w=G.world,d=A('dale');d.gx=5.2;d.gy=1.6;const j=person('june','june',4.7,2.4,2);UI.goal('');
  await UI.fade(0,500);SND.thud();await d.walk(3.3,2.9);j.look(d);d.look(j);
  await T`june: Stay down, stop talking, and don't touch the hams.\ndale: I had that fight won.\njune: You were hitting a coat.\ndale: It had a mean look.\njune: June Pulaski. I call the bingo.\ndale(s): Jack Burton. I had a feeling there'd be a woman in here.\njune: In the freezer?\ndale: In general.`;
  await T`dale: Okay. Who were the guys in the yellow raincoats, who's the tall fella that tipped the floor over, and where's Walt going with my pen?\njune: You want the long one or the short one?`;
  const a=await choose([['"The short one. I\'m freezing."','s'],['"All of it."','l']]);
  await T(a==='s'?'june: There\'s a wizard under the bingo hall, and we missed two Thursdays.\ndale: ...Give me the long one.':'june: You might want to sit on something. Not the hams.');
  await T`june: 1887. A man named Lucius Vail sold every lodge in the Midwest its secret oaths. He'd hidden his own name in all of them. So every man who ever swore one was really swearing to him, and he lived on it.\njune: The lodges here found out. They couldn't kill him, so they sealed him under the Social Hall. With a game.\ndale: What kind of game?\njune: He can only work when everything's in perfect order. So once a week, somebody shuffles seventy-five numbers and reads them out loud, all wrong.\ndale(w): You're telling me bingo...\njune: Is a prison. Yes. I'm the guard. There's a cardigan.`;
  await T`june(w): Two weeks ago each lodge hid its piece of the game and blamed the rest. We've missed two Thursdays. After the first, his voice got out. After the second, the Engineers did. That was one of them tonight.\ndale: And if you miss the third?\njune: It's Thursday, Jack. It's nine o'clock.`;
  await T`dale: Lady, I've got a load of chairs, a dispatcher and a policy. I don't join, I don't sign and I don't stay.\njune: You're blue.\ndale: It's a figure of speech.\njune: No. You're turning blue.`;
  const c=await choose([['Give her your jacket','coat','honest'],['"So are you. It suits you."','suit','charm'],['"I don\'t get cold. I get focused."','brag','one']]);
  if(c==='coat'){S.june+=2;set('jacket');dress();await T`june: What are you doing?\ndale: You've been in here longer than I have.\njune(w): ...It smells like diesel.\ndale: That's the good one.\njune(s): *She keeps it on. She'd clearly been planning not to.*`}
  if(c==='suit'){S.june++;await T`june: Does that work on people?\ndale: I'm usually leaving, so I never find out.\njune(s): *It isn't a smile. It's what a smile leaves behind when you catch it.*`}
  if(c==='brag')await T`june: Your teeth are chattering.\ndale(w): Th-they're applauding.\njune(s): *She laughs. It turns into a small cloud, and you both watch it go.*`;
  await T`dale: You were pretty good out there. With the tray.\njune: I took three of them down while you were telling one of them about yourself.\ndale: He seemed interested.\njune: He was unconscious.`;
  await T`june: The cage picked you. It's never picked anybody. I know what you are, even if you don't: you belong to nobody, so none of his oaths can hold you. We need you.\ndale: June, I'm going to be honest, and I don't do it often. You need somebody else.`;
  const e=await choose([['"I\'m sorry. I mean it."','sorry','honest'],['"But I hope it works out with the wizard."','wiz','one']]);
  if(e==='sorry'){S.june++;await T`june(w): I know you do. That's the annoying part.`}else await T`june: You'll want your hat, then.\ndale: Where is it?\njune: Safe.`;
  await T`june: Go on, then. Drive away. I'll put some coffee on.\ndale: Why?\njune(s): No reason.`;
  await UI.fade(1,700);S.step='street';await UI.card('Lodge Row','You can go anywhere on this street. Leaving it is another matter.',3200);await enter('street','lodge');UI.goal('Get out of Accord');await UI.fade(0,900);await T`dale(s): No signature, no hat, no Walt. But I've got a full tank and a road.\ndale: So long, Accord.`}
async function finale(){S.step='end';save();const j=A('june');
  await UI.fade(1,500);const R=openRoad(true);await UI.fade(0,800);SND.music('brawl');R.june=1;
  await T`june: Move over.\ndale: What are you doing?\njune(s): If this works, it'll be the first time I've been past the town sign. I'm not going to read about it.\ndale(s): Then buckle up. I never met a road that could tell me where to go.`;
  UI.toast('Smash the ROAD CLOSED barricades. Dodge everything else.',4600);
  const at=R.at,say=l=>UI.chat(l),n={};R.mix=['barricade','barricade','drift'];
  const more=(k,...l)=>{const i=n[k]=(n[k]||0)+1;if(i<=l.length)UI.quip(l[i-1])};
  R.on=k=>{if(k==='smash')more(k,'june(w): You\'re supposed to go AROUND those!\ndale: Says who?','june: Do that one again.','june(s): Left! Get the one on the left!','dale(s): You want to try the horn?\njune(s): I thought you\'d never ask.');
    else if(k==='chair')more(k,'dale(w): Those are MY chairs!','june: Does the receipt say four hundred?\ndale: It says "about."','dale: I\'m going to have to initial that.');
    else if(k==='ice')more(k,'june(w): Are we going sideways?\ndale(s): Partly.','june(w): Sideways again!');
    else if(k==='roller')more(k,'june(w): You HIT it!\ndale: It hit me. I was driving. It was rolling.','june: That was a second one.');
    else if(k==='near')more(k,'june(w): That was close.\ndale(s): That was parking.','june: You breathe out when you do that.','june(s): Show-off.');
    else if(k==='drift'||k==='log')more(k,'june: That one was as big as a cow.\ndale: I took it personally.','june: Is the wheel for decoration?','june(w): My coffee!\ndale: You brought coffee?');
    else if(k==='land')UI.chat('june(s): AGAIN!')};
  at(20,()=>R.board(8));at(70,()=>say('june: They put a sign up.\ndale: I see it.\njune: It says the road is closed.\ndale(s): It didn\'t look me in the eye.'));at(130,()=>R.board(9));
  at(215,()=>{R.board(10);R.mix=['throw','throw','barricade','ice']});at(255,()=>say('june(w): Jack, the Engineers are throwing chairs.\ndale: Where\'d they get...'));
  at(345,()=>say('june: What do you do out here? When there\'s nobody shooting furniture at you?\ndale: Talk, mostly.\njune: To who?\ndale: That\'s the trouble with it.'));
  at(500,()=>{R.mix=['roller','pair','roller','barricade'];R.shove=2.0;UI.hush();say('june(w): Steamroller!\ndale: Where?\njune(w): In the ROAD!')});
  at(590,()=>say('june(w): The road just moved over.\ndale(s): I felt it. I\'m moving it back.'));at(640,()=>R.board(11));
  at(700,()=>{R.mix=['throw','barricade','pair']});
  at(800,()=>{R.block();UI.hush();say('june: They\'re not moving, Jack.\ndale(s): They don\'t know that yet.')});
  at(862,()=>{UI.hush();say('june(w): Jack. The road stops.\ndale: Stops how?\njune(w): They haven\'t BUILT it yet!\ndale(s): Hold on to something. Not the hat.')});
  at(935,()=>R.leap());at(1005,()=>{R.board(12);R.snowman(1,-6.8).s+=6});R.goal=1085;
  await R.run();SND.vow();S.drive={smash:R.smash,hits:R.hits,chairs:R.chairs};while(UI.chatN&&!window.FAST)await R.until(.1);
  await T(R.hits<3?'june: You hit almost nothing.\ndale: Almost?\njune(s): I\'m a bingo caller. I count things.':R.hits<8?'june: I counted '+R.hits+' things you didn\'t have to hit.\ndale(s): Any I missed?':'june(w): Is there anything back there you DIDN\'T hit?\ndale(s): You, me and the sandwich.');
  await T`june: Jack. That's the edge of town.\ndale: So?\njune(w): So there's supposed to be nothing there. And there's a lake.\ndale(s): I told you. It's the road's problem now.`;
  await UI.fade(1,900);closeMode();SND.music('temple');await showMap();
  await T`june: It takes a crank to turn it, and the balls to go in it, and the master card so nobody can argue. And they've each got one, and they're each sitting on it.\ndale: And somebody else has got the cage.\njune: And Walt. And we've got till midnight.\ndale: I'm only doing this because I need that signature.\njune: I know.\ndale: And my hat.\njune(s): I know, Jack.\njune: Who were you talking to, on the radio?\ndale: Lou. He's my dispatcher, at Consolidated. Everybody knows Lou.\njune: I've filed every freight bill in this town for ten years. I've never heard of a Lou.\ndale: Huh. Well, he's new.`;
  $('#map').hidden=true;SND.hush();SND.boom();await wait(900);await T`voice: *Under the Social Hall, in the dark, somebody turns to a fresh page.*\nvoice: One.`;await endCard()}
async function showMap(){const m=$('#map');m.hidden=false;SND.wood()}
const herView=()=>S.june>=5?'She likes you. She would deny it under oath, and in this town that means something.':S.june>=3?'She is keeping your hat, and has stopped pretending it is evidence.':'She thinks you are an idiot. She has not ruled out that it is the good kind.';
async function endCard(){try{localStorage.setItem('lodgewar.act1',JSON.stringify({june:S.june,owe:S.owe,clarence:F('clarence'),brag:S.brag,style:S.style,beers:S.beers||0,drive:S.drive}))}catch(x){}const D=S.drive;
  await actCard(1,'One crank, one master card, seventy-five balls, one brass cage and one missing friend. Three hours to midnight.',[['Jack',manner()],['June',herView()],['Lou',S.owe===1?'You owe Lou one favor. He wrote it down.':`You owe Lou ${S.owe} favors. He has written down every one.`],['The goat',F('clarence')?'You called the goat by its name.':'The goat has a name. You never found it out.'],['The truck',!D?'The Porkchop Express has seen worse.':`${D.smash} barricades smashed, ${D.hits||'no'} ${D.hits===1?'thing':'things'} hit that ${D.hits===1?'was':'were'} not barricades, and ${400-D.chairs} chairs left. Close to four hundred.`]],'Next: the Flats, Heron Hill and Lake Contrary, in any order you like.')}
