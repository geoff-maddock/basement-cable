// Episode two, "Many hands". Same format as content.js.
// K Nell the shopkeeper, S the stool pigeon, L the Light, C the town clock, Y Mayor May Nott.
Object.assign(NAMES, { K: 'Nell', S: 'Stool pigeon', L: 'The Light', C: 'Town clock', Y: 'Mayor May Nott' });
Object.assign(THINGS, { shop: 'second-hand shop', pigeon: 'stool pigeon', light: 'the Light', clock: 'town clock', mayor: 'Mayor May Nott', ballot: 'ballot box', plinth: 'empty plinth', fork: 'fork in the road', gate: 'town gate' });
Object.assign(ITEMS, {
  time: { name: 'Too much time', look: ['O: It is so heavy, Bev.\nB: That is about a fortnight. Lift with your knees.\nO: One of them is a flamingo\'s.'] },
  beans: { name: 'The beans', look: ['O: They have been spilled.\nB: They\'re legally evidence now. Or lunch.'] },
  second: { name: 'Second hand', look: ['O: It keeps twitching.\nB: Once a second. That is all it has ever wanted to do.'] },
  mind: { name: 'A spare mind', look: ['N: It would like to be somewhere else, and also here.\nB: Do not put that anywhere near your stomach.'] },
  stuffing: { name: 'Stuffing', look: ['O: The inside of a sofa.\nB: You always go for what\'s inside. Then you leave.'] },
  stand: { name: 'A stand', look: ['O: I have taken a stand.\nB: You have. The founder was going to use that.'] },
  spare: { name: 'The other hand', look: ['N: It waves. It is not clear who from.\nB: I counted the hands in that vote, Osgood. I counted them twice.'] }
});
Object.assign(LEDGER, { shop: ['Nell', 'Has marked herself down'], pigeon: ['Stool pigeon', 'Testified against himself'], light: ['The Light', 'Awake'], clock: ['Town clock', 'Now worries at night'], mayor: ['Mayor May Nott', 'Less sure'], ballot: ['Ballot box', 'Feels empty inside'], plinth: ['Empty plinth', 'Told it is enough'], fork: ['Fork', 'Has a point'], gate: ['Town gate', 'Open to anything'] });
Object.assign(SUBPLOTS, { stand: ['The Light', 'Had a one-night stand'], mind: ['Osgood\'s gut', 'Has a mind of its own'], other: ['Osgood', 'Disagrees with his own hand'] });

const ENDINGS = { 'high-bright': 'Moth eaten', 'high-rest': 'A light sleeper', 'low-bright': 'Moth eaten, hand fed', 'low-rest': 'A light sleeper, lightly touched' };
const FORK = ['Take the high road', 'Take the low road'], FINAL = ['Shine, all the way up', 'Go back to sleep'];

Object.assign(LINES, {
  'act21': ['N: Tonight\'s episode: MANY HANDS.\nB: He can hear you now, you know. Since the drawer.'],
  'e2.intro': ['N: Lower Ample. Population: ample.\nB: It\'s very dark.\nO: A town that has lost its light, Bev. They must be desperate.\nN: A window opens. "We\'re fine, thanks," says somebody. It closes.\nO: Desperate.\nT: I SMELL CUTLERY.\nB: There\'s a motto on the gate. MANY HANDS MAKE LIGHT WORK.\nO: A recipe!\nB: A motto.\nO: Then we need hands, Bev. Many.\nB: I want it noted that I was against this from the comma.'],
  'past.moon': ['O: Look, the moon has followed us!\nB: It commutes now. You did that.'],
  'past.dennis': ['N: Something in a tuxedo drifts over the rooftops, trailing half a washroom.\nB: Hello, Dennis.\nD: It\'s going really well!'],

  'gate.look': ['O: "Many hands make light work."\nB: Underneath it says "Mind the gate".\nO: It has a mind?\nB: Keep walking.'],
  'gate.take': ['O: I would only have to carry it.\nB: That has never stopped you.'],
  'gate.use': ['N: He opens the gate. He closes the gate. He feels he has made a statement.'],
  'gate.help': ['O: You need not keep anyone out.\nN: The gate swings wide open.\nB: It was keeping something out, Osgood. That was the word it used. Something.'],

  // ---- the Light ----
  'light.talk': ['O: The Light! It has gone out!\nL: I have not gone out. I\'m in. I\'m just not doing anything.\nO: Are you broken?\nL: I\'m burnt out. Two hundred years. Every night. Not one of them ever looked at me and said "nice".\nB: What would get you up again?\nL: Something easy. LIGHT WORK.\nO: Bev. The gate.\nB: Please don\'t say recipe.'],
  'light.look': ['L: Do you know what I see when I close my eyes? Nothing. It\'s wonderful.', 'L: Moths used to visit. They\'d stay an hour, hit their heads, and leave. You\'ve got a look of them.\nO: I am a Guide.\nL: They said that too.', 'O: It is so beautiful, Bev.\nB: It\'s a lamp in a dressing gown.'],
  'light.take': ['O: Come away with me.\nL: Is there lying down?\nO: There is mostly walking.\nL: No.'],
  'light.use': ['N: He flicks the switch. The Light looks at him until he flicks it back.'],
  'light.help': ['O: You need not shine to be loved.\nL: I know. I was fine with it.\nO: But do you lie awake wondering if...\nL: I do now.\nB: It was asleep, Osgood. It was the only one here getting any rest.'],
  'light.help2': ['O: Up, friend! Rise!\nL: With what? I\'d need lifting. I\'d need a lot of hands.', 'L: You\'re doing that thing where you help.\nB: You get used to it. You don\'t, actually.'],

  // ---- the clock ----
  'clock.look': ['C: Ten past nothing. It\'s been ten past nothing since March.\nO: You have stopped.\nC: I\'ve too much TIME ON MY HANDS. Look at it all. I can\'t lift a minute.\nB: If only somebody took things that didn\'t belong to him.', 'C: I used to tell people the time. Now I just hold it.'],
  'clock.look2': ['C: Lovely and light. But I\'m a hand short. The quick one.\nB: Where did it go?\nC: I sold it. I was young. It was only a second.', 'C: Two hands are plenty for waving. For time you want the little quick one.'],
  'clock.look3': ['C: Quarter past everything! I\'m running! I\'ve never run!', 'C: You\'ll have my hands, all three, when that lamp wants lifting. I\'ll stop for nobody else.'],
  'clock.phrase': ['O: Give me your burden.\nC: Mind out, it\'s all Mondays at the bottom.\n*: tick\nN: Osgood takes TOO MUCH TIME. He ages slightly, then puts it in his vest.\n*: peel time'],
  'clock.take': ['O: I would take the tower, but where would I keep it?\nB: He\'s asking me. He actually wants to know.'],
  'clock.use': ['O: I pass the time.\nC: You didn\'t even slow down.'],
  'clock.help': ['O: Do you ever think about how much time is left?\nC: ...In general?\nO: In everything.\nN: The clock had not. It does now.\nB: She only had to do up to twelve.'],
  'second>clock': ['O: I believe this belongs to you.\nC: My second hand! First time in years!\n*: fit\nN: It snaps into place. The clock coughs up a small spring, and begins.\nC: Tick. Oh! Tock! I\'d forgotten tock!\nN: Something comes out of the clock face. It is small. There are hundreds. They have wings.\nB: What are those?\nC: Minutes, love.\n*: slam TIME FLIES\nC: You\'ve given me a hand. I\'ll give you mine. All three, when you need them.\nO: That is three hands, Bev.\nB: The gate said many.'],
  'time>clock': ['C: Don\'t you dare put that back.'],

  // ---- the stool pigeon ----
  'pigeon.look': ['S: You didn\'t see me.\nO: You are on a stool.\nS: I\'m a stool pigeon. I see things. I tell people. It\'s a living.\nB: What happened to the Light?\nS: I could SPILL. But I\'d need time, and I haven\'t got any.', 'S: I know who\'s been in the bins.\nO: Who?\nS: Me. That one\'s free.', 'S: Everybody in this town\'s got something to hide. Mostly it\'s bread.'],
  'pigeon.look2': ['S: I\'ve told you everything I know. I feel clean. I hate it.', 'S: I\'ve got two weeks now. I might learn the piano.\nB: With what?\nS: That\'s what the two weeks is for.'],
  'pigeon.take': ['S: You can\'t take me in. I\'m already in. I\'m so far in I\'m out.'],
  'pigeon.use': ['O: Tell me a secret.\nS: The mayor may not be the mayor.\nB: That\'s just her name.\nS: Or is it.'],
  'pigeon.help': ['O: Have you ever tried telling the truth about yourself?\nS: ...Officer, it was me. It was always me. I had the chips.\nN: He looks round for somebody to arrest him. Nobody is free until Thursday.'],
  'time>pigeon': ['O: You said you needed time.\nS: Is that... that\'s two weeks. In cash.\n*: spill\nN: He SPILLS THE BEANS. There are nine. He had them in his hat.\nS: Nobody put the Light out. It\'s burnt out. The hills stopped watching the same night. Then you turned up.\nB: The hills were watching?\nS: Not the hills. What\'s sat on them.\nO: Beans!\n*: peel beans'],

  // ---- Nell's second-hand shop ----
  'shop.look': ['K: Welcome to Second Hand. It\'s in the window.\nO: What is?\nK: The second hand.\nB: You have one item?\nK: One BEAN. That\'s the price. Not the item. The item\'s the hand.', 'K: The coats are not for sale. I\'m wearing them in.\nB: All four?\nK: They were hand-me-downs. I\'m the bottom.', 'O: How long have you been here?\nK: I came with the shop. There\'s a tag on me somewhere.'],
  'shop.look2': ['K: Sold out. I might shut. I might stock up. I\'ve seen another hand about.', 'K: Nine beans in one night. I\'ll have to get a drawer.'],
  'shop.low': ['K: Mind that sofa. It\'s losing its STUFFING.\nO: Aren\'t we all.\nK: No. Just the sofa.'],
  'shop.take': ['K: You touch it, you\'ve bought it.\nO: And if I am touched by it?\nK: Double.'],
  'shop.use': ['O: I browse.\nK: Don\'t do it so near the glass.'],
  'shop.help': ['O: Do you ever feel second hand yourself?\nK: ...\nN: She turns over a tag on her sleeve. She crosses out a number and writes a smaller one.\nB: She was full price when we got here.'],
  'beans>shop': ['O: I have beans.\nK: I said one. You\'ve nine. I can\'t give change, I\'d need a hand.\nB: You have one. We\'re buying it.\nK: So I am. So you do.\n*: clunk\nN: Nell wraps up THE SECOND HAND. It ticks at the paper.\n*: peel second'],
  'shop.phrase': ['O: This sofa has been holding it in for years.\nK: That\'s what makes it a sofa.\n*: blow\nN: He pulls out THE STUFFING. The sofa sighs, and becomes a rug.\n*: peel stuffing'],

  // ---- the mayor ----
  'mayor.look': ['O: You are the mayor?\nY: I\'m Mayor May Nott.\nB: May not what?\nY: Precisely.', 'Y: I may call a vote about the Light. I may not. We could do it on a SHOW OF HANDS.\nO: Hands! How many?\nY: Everyone\'s. Or nobody\'s. I\'d have to decide.', 'Y: My first act as mayor was to consider being mayor.'],
  'mayor.minds': ['Y: I think we should.\nY: I think we shouldn\'t.\nB: She is IN TWO MINDS. You did that. You can see both of them.'],
  'mayor.after': ['Y: I\'ve made up my mind. It took a minute and it didn\'t hurt.', 'Y: Next I may do the bins. I MAY do the bins!'],
  'mayor.rigged': ['Y: One hundred and fourteen per cent turnout. I\'ve never been so sure of anything.\nB: That should worry you.\nY: It may.'],
  'mayor.take': ['Y: You may.\nO: Truly?\nY: Not.'],
  'mayor.use': ['O: May I?\nY: May you what?\nO: I had not got that far.\nY: You\'d do well here.'],
  'mayor.help': ['O: Trust your doubts, Mayor.\nY: I was fairly sure about that hat.\nN: She is no longer sure about that hat.'],
  'mayor.high': ['O: You need not choose, Mayor. Listen to every voice within you.\nY: All of them?\nO: Give them room.\n*: minds\nN: They make room. There is now a second one.\nY: Good evening.\nY: Is it?\nB: You have put her IN TWO MINDS. Properly. With necks.'],
  'mayor.phrase': ['O: Let me relieve you of one of these.\nY: Take her.\nY: Take HER.\n*: unmind\nN: Osgood takes A SPARE MIND. It comes off with a sound like a jar.\n*: peel mind\nY: Oh. Oh, it\'s so quiet. I know exactly what I think. ALL THOSE IN FAVOUR?\n*: show\nN: Every window opens. Every window has a hand in it.\nB: That is a SHOW OF HANDS. A real one. You did that by accident, honestly.\nO: The high road, Bev.'],
  'ballot.look': ['N: A box with a slot. It says VOTE HERE. Under that it says OR DON\'T.'],
  'ballot.look2': ['N: It is so full that it has gone quiet.'],
  'ballot.take': ['Y: You may not steal the election.\nB: For once she was quite clear.'],
  'ballot.use': ['O: I cast my vote.\nB: For what?\nO: I wrote "yes" and drew the Light.'],
  'ballot.help': ['O: You are more than what people put in you.\nN: The box considers this. It has nothing else.'],
  'stuffing>ballot': ['O: It looked so empty.\n*: rig\nB: You are stuffing the ballot box.\nO: I am comforting it.\nB: With a sofa.\nY: Goodness. The people have spoken. Mostly horsehair. ALL THOSE IN FAVOUR?\n*: show\nN: Every window opens. Every window has a hand in it. Some windows have six.\nB: That\'s more hands than people.\nO: A generous town.\nN: One hand has no window at all. It has come down to be nearer.'],
  'stuffing>*': ['O: The {target} did not need stuffing.\nB: Nothing has ever needed stuffing.'],
  'high.no': ['Y: We\'re on the high road now. I may need talking into it. Nobody\'s stuffing anything.'],
  'low.no': ['Y: You\'re on the low road, dear. Nobody down here listens to their inner voice. We just fix it.'],

  // ---- the empty plinth and the one-night stand ----
  'plinth.look': ['O: "In memory of our Founder."\nB: There\'s nobody on it.\nN: Underneath, in smaller letters: NOT FOUND.', 'O: Where did the Founder go?\nB: Lost. So they looked, and somebody found her, and now that woman\'s the Founder too.'],
  'plinth.look2': ['N: It is now a patch of slightly cleaner ground.'],
  'plinth.take': ['O: For once in my life, Bev, I shall take A STAND.\n*: heave\nN: He takes it. It was holding up the memory of somebody.\n*: peel stand'],
  'plinth.use': ['N: He climbs up and strikes a pose. A pigeon takes notes.\nB: Get down before they find you.'],
  'plinth.help': ['O: You are enough, even empty.\nN: The plinth had assumed somebody was coming back.'],
  'stand>light': ['O: Something for beside your bed.\nL: Is that a stand?\nB: He\'ll want it back in the morning.\n*: night\nL: So it\'s only for one night.\nB: Nobody say it.\n*: slam ONE NIGHT STAND\nL: It\'s got a drawer and everything. I\'ve never had anywhere to put my glass.\nN: SUBPLOT TIED OFF. It will not ring in the morning. It is furniture.'],
  'stand>mayor': ['O: Mayor, take a stand!\nY: I couldn\'t possibly. What if I needed to sit?'],

  // ---- a mind of its own, or the other hand ----
  'mind>osgood': ['B: Osgood, no. I said not near the...\n*: gulp\nN: The gut eats the spare mind.\nT: I THINK.\nB: Oh no.\nT: THEREFORE I HAVE SOME NOTES.\n*: slam A MIND OF ITS OWN\nT: WHY DO WE WALK EVERYWHERE? WE HAVE WINGS, OSGOOD. WE HAVE ALWAYS HAD WINGS.\nO: It has never raised this before.\nN: SUBPLOT TIED OFF, by the subplot.'],
  'spare.take': ['O: A helping hand! Come, little friend.\n*: scuttle\nN: He takes THE OTHER HAND. Or it takes him. They shake on it.\n*: peel spare'],
  'spare.look': ['N: A hand, standing on its fingers. It has excellent posture for something with no spine.'],
  'spare.use': ['O: I give it a high five.\nN: It gives him a low one.'],
  'spare.help': ['O: Who do you belong to?\nN: It points. It points at the hills. It curls up again.'],
  'spare>osgood': ['O: I shall keep it, Bev. On the one claw, we need more hands.\n*: other\nN: The hand settles on his shoulder, and shakes its finger.\nO: But on the other hand...\n*: slam ON THE OTHER HAND\nB: You\'re going to be like this at every meal now.\nO: On the one claw, yes.\nN: The other hand disagrees. SUBPLOT TIED OFF, two votes to one.'],

  // ---- the fork ----
  'break21': ['C: I\'ll strike for a word from our sponsors.\nO: Our what?'],
  'ad3': ['A: Is your button depressed?\nA: Doorbells. Lifts. Coats. One in three buttons is down right now, and nobody is asking why.\nA: New LIFTAMOL picks buttons up. Not people. We checked.\nA: Do not take Liftamol if you are a zip.'],
  'ad3.play': ['A: Find the buttons that are down and give them a lift! Leave the happy ones alone. They\'ve been through enough.'],
  'ad3.good': ['A: {n} buttons lifted! They are now too cheerful to do up a coat. Winter is coming.'],
  'ad3.bad': ['A: {n}. The others say they are fine. You know that voice.'],
  'act22': ['O: ...and that is why I no longer own a coat.\nB: Osgood. Above you.\nT: CUTLERY.\n*: fork\nB: What is that?\nO: Bev, we have come to a FORK IN THE ROAD.\nB: It says "high road" on one side and "low road" on the other. It doesn\'t say which one\'s the salad.'],
  'go.high': ['O: I have always taken the high road.\nB: Name once.\n*: high\nN: The town goes up. It takes its time and its drains.\nY: The air is thinner up here. So are the excuses.'],
  'go.low': ['O: The low road is humbler.\nB: The low road is crimes.\n*: low\nN: The town goes down. Something with roots says good evening.\nY: Down here we find ways of doing things.'],
  'fork.look': ['O: Such a big fork. What could be so large that it...\nB: Do not finish that. I\'ll dream about it.'],
  'fork.take': ['O: It is stuck fast.\nB: Somebody was very finished with something.'],
  'fork.use': ['O: I would need a bigger pie.'],
  'fork.help': ['O: You have a point.\nB: It has four.'],

  // ---- the lift, the choice, the endings ----
  'act23': ['N: That is many hands.\nB: The gate only said they make light work. It didn\'t say what happens then.\nO: What could happen, Bev? It is a light.\nN: On the hills, everything holds very still.'],
  'lift': ['O: All together, friends. All hands!\n*: hands\nN: Many hands take hold.\n*: raise\n*: slam MANY HANDS MAKE LIGHT WORK\nN: And the Light works. A bit. It is about as bright as a fridge.\nL: Oh. I\'m up. Nobody\'s ever carried me before.\nO: How do you feel?\nL: Held. Do I have to do all of it? The whole shining? I will, if you say.\nB: It\'s asking you, Osgood. You.\nT: CAREFUL.'],
  'end.bright': ['O: Shine, friend. All the way up!\nL: All right. Tell them I said sorry.\n*: blaze\nN: The Light comes on. It can be seen from everywhere.\nO: It is the most beautiful thing I have ever...\nB: Osgood. Who else likes a light?\n*: moths\nN: The eyes on the hills have wings behind them. They always did.\nN: Every moth there is arrives. They queue. They are very polite. Then they eat what moths eat.\n*: slam MOTH EATEN\nK: Those coats were MINE. I was the BOTTOM.\nY: I may be cold.\nN: Lower Ample has no clothes, no curtains and no flags. It has never seen itself so clearly.\nO: My people, Bev! They came!\nB: One of them is eating your vest.\nT: THAT IS COUSIN ALAN.'],
  'end.rest': ['O: Then... rest.\nB: You\'ve never said that to a lamp before.\nO: No. It hurts, here.\nT: THAT IS ME. I AM FINE.\n*: bed\nN: The Light lies back down. For a moment there is nothing at all.\n*: stars\nN: Then there is everything else. It was always up there. The Light had been in the way.\nS: I never saw that. I see everything, and I never saw that.\n*: slam A LIGHT SLEEPER\nY: We may still need a light. A small one. For the stairs.\nN: Everybody looks at Bev.\nB: Don\'t.\nY: We\'ve a contract here. It\'s already signed.\nN: There is a small scorch mark by the signature. It is dated tomorrow.\nO: Bev?\nB: Look, a fork.'],
  'coda.high': ['N: Behind them, the hands wave goodbye. They are all attached to somebody. It is a low bar, and the town has cleared it.'],
  'coda.low': ['N: Behind them, some hands wave goodbye with nobody attached. They follow as far as the gate, on their fingertips.'],
  'next.bright': ['A: Next time: Lower Ample has nothing to wear. It files a suit.'],
  'next.rest': ['A: Next time: Bev has a contract, and somebody has read the small print. The small print has slippers.'],

  'hint2.light': ['B: There\'s a very large lamp lying down over there. You\'ve been staring at it for a while.', 'B: Go and talk to it. You were going to anyway.', 'B: Look at the Light.'],
  'hint2.time': ['B: That clock looks weighed down. Some people hold on to things.', 'B: She\'s got too much time on her hands. You\'re good at taking things off people.', 'B: Take time from the town clock.'],
  'hint2.pigeon': ['B: You\'ve got a fortnight in your vest. Who do we know that\'s short of time?', 'B: The pigeon would talk if he had the time.', 'B: Use too much time on the stool pigeon.'],
  'hint2.beans': ['B: Nine beans. In this economy.', 'B: That shop only sells one thing and only takes one thing.', 'B: Use the beans on the second-hand shop.'],
  'hint2.second': ['B: You\'ve a hand in your vest that isn\'t yours. Again.', 'B: The clock said she was missing the little quick one.', 'B: Use the second hand on the town clock.'],
  'hint2.high1': ['B: We need the whole town\'s hands. The mayor can\'t decide. You could make that worse.', 'B: Go on. Help her. I can\'t believe I\'m asking.', 'B: Use Help on the mayor.'],
  'hint2.high2': ['B: She\'s in two minds. One of them is spare.', 'B: You take things. Take one.', 'B: Use Take on the mayor.'],
  'hint2.low1': ['B: That ballot box is empty, and we\'re on the low road. I\'ll say no more.', 'B: Nell\'s sofa is losing something you could use.', 'B: Take the stuffing from the second-hand shop.'],
  'hint2.low2': ['B: You have stuffing. There\'s a ballot box. I am not part of this.', 'B: What do people do to ballot boxes, Osgood? The bad ones?', 'B: Use the stuffing on the ballot box.'],
  'hint2.lift': ['B: You\'ve got your many hands. There\'s the light. There\'s the work.', 'B: It said it needed lifting.', 'B: Use Help on the Light.'],
  'hint2.more': ['B: Before you do, that plinth is just standing there. So is anything you\'ve got left in your vest.']
});
