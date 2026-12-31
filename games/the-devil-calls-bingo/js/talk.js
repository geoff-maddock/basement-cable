/* Winning people over. Jack picks a way of talking each round; everybody falls for something different, and nothing works for ever.
   Each way holds beats of [what Jack says, what happens, how it goes]. 2 = loves it, 1 = likes it, 0 = nothing, -1 = costs patience. */
const WAYS={charm:'Charm',fast:'Fast talk',one:'One-liner',muscle:'Muscle',beer:'Beer',honest:'Straight'};
const styled=k=>{S.style=S.style||{};S.style[k]=(S.style[k]||0)+1};
const PITCH={
  stosh:{who:'Stosh',need:4,
    charm:[['Somebody who loves you knitted that cardigan.','stosh(s): My Helen. Thirty-one winters ago. She did the elbows twice.',2],['She around? I\'d like to shake the hand that did those elbows.','stosh(s): She\'s in the kitchen. She\'d shake it back. You\'d want the other one for driving.',1]],
    fast:[['The fella before you said to ask you, and he said you\'d say to ask him, so we\'re basically done here. Who signs?','stosh(w): Walt. Wait. What fella?',2],['The fella. From before. You remember.','stosh(w): I don\'t, and now I\'m worried.',-1]],
    one:[['I\'ve had warmer welcomes from weigh stations.','stosh(s): Ha! You ever been through the one at Findlay?',1],['Been through it? They send me a card at Christmas.','stosh(s): *He laughs so hard he has to put the nuts down.*',1]],
    muscle:[['I\'m going to lean on this bar until somebody tells me something.','stosh: It\'s a good bar for leaning. Take your time.',0],['Okay. Now I\'m going to lean harder.','stosh: *The bar doesn\'t move. Something in your shoulder does.*',-1]],
    fail:'stosh: That\'s about my limit, son. Come back when I\'ve forgotten you. Couple of minutes ought to do it.'},
  dolores:{who:'Dolores',need:4,
    charm:[['You\'ve got the only honest job in the place. Everybody gets back exactly what they gave.','dolores(s): Well! Thirty years, and nobody\'s ever put it like that.',2],['And that\'s a terrific hairdo. It\'s got altitude.','dolores(s): It\'s got a can and a half of spray, hon. Don\'t light anything.',1]],
    fast:[['It\'s me. Lenny. I went to move the car. You wouldn\'t believe the parking.','dolores: For seventeen years?',1],['It was a very big lot.','dolores(s): ...He did always park far away.',2]],
    one:[['I came in with one hat, and I\'d like to leave with two. That\'s called growth.','dolores: That\'s called stealing, hon.',0],['Not if it looks better on me.','dolores(s): Turn sideways. ...Hm. Well, it couldn\'t look worse than it did on Lenny.',1]],
    muscle:[['I could just reach over and take it.','dolores(s): *She doesn\'t stop smiling. She does pick up the stapler.*',-1],['I\'ve been stapled before.','dolores: Not by me.',-1]],
    beer:'dolores(s): Put it behind the parkas, hon. That\'s where the others are.',
    fail:'dolores: I think one of us needs some air, hon, and I\'m working.'},
  marge:{who:'Marge',need:3,
    charm:[['I\'ve eaten in forty-one states, and this is the first kitchen that made me want to wash my hands.','marge(s): That\'s the nicest disgusting thing anybody\'s ever said to me.',2],['What\'s in the batter?','marge(s): Forty years, and you\'re the first man to ask. No.',1]],
    fast:[['County fish inspector. Routine visit. I\'ll need one of each.','marge: There\'s only one kind, dear.',0],['Then I\'ll need one of that.','marge(s): The county\'s never that quick. Or that hungry.',2]],
    one:[['I could fry a better fish on my engine block.','marge(s): Then bring me the engine block, because mine\'s older.',1],['Mine\'s got more miles on it.','marge(s): Mine\'s had more complaints.',1]],
    muscle:[['*You reach through the window for a piece.*','marge: *A spatula comes down, flat and very fast.*\ndale(w): Ow.\nmarge: Everybody gets one of those, too.',-1],['*You reach through with the other hand.*','marge: *Spatula.* I raised six boys and a badger, dear.',-1]],
    beer:'marge(s): *She takes one swallow and pours the rest in the batter.* There. Now it\'s helping.',
    fail:'marge: I\'ve got two hundred people to feed, dear, and you\'re in the way of all of them.'},
  hart1:{who:'the Hartleys',need:4,
    charm:[['You two have got the same eyes. Shame to break up a matching set.','hart1: Tell my brother the man thinks I\'m handsome.\nhart2: Tell HIM he was looking at me.',1],['I\'ve never had anybody stick around long enough to be that mad at. You don\'t know how good you\'ve got it.','hart2: ...Huh.\nhart1: *They look at each other, by accident.*',2]],
    fast:[['He says you\'re the one who forgot the word last week.','hart1: I never forgot it! It was H-C-R-E-P! I had it wrote on my sleeve!',2],['And he says you couldn\'t explain how it works if you tried.','hart2: Hind end first! Any fool can say it hind end first!',2]],
    one:[['If you two got any closer, you\'d need separate tables.','hart1: We\'ve got separate tables.',0],['I know. I\'m admiring the work.','hart2: Tell my brother I like this one.\nhart1: Tell him I liked him first.',1]],
    muscle:[['I could just knock your heads together.','hart1: *They stand up at exactly the same time. There\'s more of them standing.*',-1],['One at a time, then. Who\'s first?','hart2: Me!\nhart1: No, ME!\nhart2: *It\'s the first thing they\'ve agreed on since 1981.*',2]],
    beer:'hart1: One beer, for the two of us?\nhart2: Tell my brother we could split it.\nhart1: ...Tell him all right.',
    fail:'hart1: Tell my brother this fella\'s bothering me.\nhart2: Tell him that\'s two of us.'},
  ed:{who:'Big Ed',need:5,
    charm:[['I bet nobody ever asks how YOU\'RE doing.','ed(w): ...Nobody does.\ndale: How are you doing, Ed?\ned(s): My feet hurt.',2],['That\'s a heck of a bow tie.','ed(s): My mom does it.',1]],
    fast:[['The word\'s changed. I\'m here to give you the new one. What\'ve you got down for the old one?','ed: It\'s d... *He stops. You can see him thinking. It\'s like watching a barge turn around.*',2],['So it starts with a D.','ed(w): I never said that.\ndale: You did, Ed. I won\'t tell anybody.',1]],
    one:[['You know what you call a wall with a guard on it? A door.','ed(s): Heh. *There\'s a long pause.* Heh.',1],['I\'d tell you another one, but I\'d have to go around you.','ed(s): Heh. Nobody\'s ever gone around me.',1]],
    muscle:[['Step aside, big fella, or we\'ve got ourselves a problem.','ed(s): Okay! Arm wrestle?\nall: *It\'s over before you\'ve finished sitting down.*\ndale(w): Best of three.',1],['Best of three. Other arm.','all: *You find out what the other arm was for.*\ned(s): I like you. You keep coming.',2]],
    beer:'ed: I\'m on duty. *The glass is empty. You didn\'t see it happen.* What beer?',
    fail:'ed: That\'s a lot of talking. I\'m going to look at the ceiling now.'},
  snowman:{who:'the snowman',need:4,
    charm:[['You\'ve got great bones. Well. Sticks.','snowman: ...Thank you. They are ash.',1],['I look at you, and I see a fella who deserves a little more of himself.','snowman: ...I have been feeling thin.',2]],
    fast:[['There\'s a guy up the street who\'ll take all I\'ve got. I\'m only telling you because I like you.','snowman: ...What guy?',2],['I can\'t say. Tall. Straw hat.','snowman: ...It is always the ones with the top hats.',1]],
    one:[['This isn\'t snow, friend. This is you, to go.','snowman: ...Ha.',1],['Act now, before spring.','snowman: *It gets ten degrees colder.* ...We do not say that word.',-1]],
    muscle:[['Buy the snow, or I go and get a hair dryer.','snowman: ...You would need to plug it in.',-1],['I\'ve got a very long cord.','snowman: ...You do not.',0]],
    beer:'snowman: *It runs slowly down through the middle of him.* ...Refreshing.',
    fail:'snowman: ...I am only looking, thank you.'}};
/** Runs one attempt. Resolves true if they come round. Every failed try makes the next one easier. */
async function winOver(k,start=0){
  const P=PITCH[k],tries=S.n['pitch_'+k]||0,need=Math.max(1,P.need-tries),used={};let got=start,calm=2,beer=false,last='';
  if(!F('told_ways')){set('told_ways');UI.toast('Everybody falls for something different. Mix it up: the same trick twice running is worth less.',6000)}
  while(got<need&&calm>0){
    const o=[];for(const w of['charm','fast','one','muscle']){const b=P[w][used[w]||0];if(b)o.push([b[0][0]==='*'?b[0].replace(/\*/g,''):'"'+b[0]+'"',w,w])}
    if(has('beer')&&P.beer&&!beer)o.push(['Offer to split a beer.','beer','beer']);if(!o.length)break;o.push(['Leave it for now.','bye']);
    const w=await choose(o,{who:P.who,got:Math.max(0,got),need,calm});
    if(w==='bye')return false;styled(w);
    if(w==='beer'){beer=true;lose('beer');S.beers=(S.beers||0)+1;got++;calm=Math.min(2,calm+1);last='';SND.clink();await T('dale(s): I got two. One of them\'s mine.\n'+P.beer);continue}
    const b=P[w][used[w]||0];used[w]=(used[w]||0)+1;await T((b[0][0]==='*'?'all: ':'dale(s): ')+b[0]+'\n'+b[1]);
    const v=b[2]>0&&w===last?b[2]-1:b[2];last=w;if(b[2]>0&&!v&&!F('told_same')){set('told_same');UI.toast('Twice in a row wears thin. Try another way.')}
    if(v<0)calm--;else got+=v;if(v>0)SND.good(v);else SND.no()}
  if(got>=need)return true;S.n['pitch_'+k]=tries+1;await T(P.fail);return false}
/* ---- a beer with somebody, no business attached */
async function pour(){if(has('beer'))return T`dale: I've still got two full ones. I'm not an animal.`;SND.clink();give('beer')}
const BEER={
  stosh:()=>T`stosh(s): I'm behind the bar all night, son. If I start, who stops?`,
  crowd:async()=>{lose('beer');S.beers=(S.beers||0)+1;SND.clink();return T`all: Well, aren't you a gentleman!\ndale(s): I've been called worse by better.`},
  teddy:()=>T`teddy(w): I'm nineteen.\ndale: Right. Then hold it for me and look thirsty.`,
  june:async()=>{if(F('beer_june'))return T`june(s): One was a gift, Jack. Two is a habit.`;set('beer_june');S.june++;S.beers=(S.beers||0)+1;lose('beer');SND.clink();return T`dale(s): I got two. One of them's yours.\njune: It's ten degrees out.\ndale: Then they're cold.\njune(s): *She knocks the cap off on the edge of the phone box, without looking.*\ndale(w): Who taught you that?\njune: My grandmother. She said a lady should be able to open anything.\nall: *You stand there and drink them, and watch the snow come down on a street that doesn't go anywhere. It's the best either of you has felt all day.*`},
  dot:()=>T`dot(s): Not in here, sugar. I've got a license to serve pie and that's all I've got.`,
  gus:async()=>{lose('beer');S.beers=(S.beers||0)+1;SND.clink();return T`gus(s): Now that's kind. *He lifts it. It goes straight through him and onto the seat.*\ngus: That hit the spot.\ndale(s): It hit a spot.`},
  goat:()=>T`dale: You're driving, pal.`};
const beerWith=who=>{const f=BEER[who]||(who&&who.startsWith('crowd')?BEER.crowd:null);if(f)return f();if(S.room==='hall'&&!F('raid')&&PITCH[who==='hart2'?'hart1':who])return T`dale: I'll get talking first. A beer's better with a conversation around it.`;if(who&&S.room==='hall'){lose('beer');S.beers=(S.beers||0)+1;SND.clink();return T`dale(s): To Walt.\nall: *You drink to Walt.*`}return null};
async function barStool(){
  if(!F('raid')){if(F('won_stosh'))return pour();return T`dale: Six kinds of beer, and they're all the same beer. And they're all members only.`}
  if(F('walts_stool'))return pour();set('walts_stool');SND.clink();S.beers=(S.beers||0)+1;
  await T`stosh: That's Walt's stool.\ndale(w): Sorry.\nstosh: No. Sit. *He puts two glasses down.* He'd hate to see it empty.\ndale: How long have you known him?\nstosh(s): He stole my lunch in second grade. Then he felt so bad he brought me his, every day, until June.\ndale: I've been on the road twenty years. I don't think anybody's got a stool with my name on it.\nstosh: *He looks at you for a while, and tops up the glass.*\nstosh(s): You didn't look.`;give('beer')}
const MANNER={charm:'He charmed his way through Accord. Dolores is telling people he has altitude.',fast:'He talked fast. Several people are still working out what they agreed to.',one:'He had a line for everything. Marge has started writing them down, to use against him.',muscle:'He led with his shoulder. His shoulder would like a word.',beer:'He bought a round wherever he went. Accord has had worse visitors.',honest:'He told the truth when it counted. It surprised him as much as anybody.'};
const manner=()=>{const s=Object.entries(S.style||{}).sort((a,b)=>b[1]-a[1])[0];return(s?MANNER[s[0]]:'He got through it somehow.')+(S.beers?` Beers: ${S.beers}.`:'')};
