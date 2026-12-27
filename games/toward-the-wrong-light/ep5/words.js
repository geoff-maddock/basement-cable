// Episode five, "Train of thought". Every word of it lives here.
// Lines are "X: text". "*: name" plays a stage direction from play.js. Each entry is a list; the game uses the next one each time.
// O Osgood, B Bev, T Osgood's gut, N narration, K the Conductor, Q Quiet, C Constance, W the Head Waiter, S Mr Hartley,
// X Mr Case, P the small driver, r d m the dogs, b the beans, h everybody in the quiet carriage, A the announcer
export const NAMES = { O: 'Osgood', B: 'Bev', T: 'Osgood\'s gut', N: '', K: 'The Conductor', Q: 'Quiet', C: 'Constance', W: 'The Head Waiter', S: 'Mr Hartley', X: 'Mr Case', P: 'The driver', r: 'Rover', d: 'Dover', m: 'Moreover', b: 'The beans', h: 'Everybody', A: 'Announcer', L: 'The lock' };
export const ITEMS = {
  bev: { name: 'Bev', look: [`B: Don't look straight at me. We've been through this.\nO: I have never looked at anything else.`] },
  letters: { name: 'HOW ARE YOU', look: [`O: Three words. I have had them since the last episode.\nB: You've only used them the once.\nO: I am saving them for somebody.`] },
  gap: { name: 'The gap', look: [`O: I am MINDING it.\nB: It's a hole, Osgood. You could put it on anything and there'd be a way through.\nO: It has so much potential.`] },
  ticket: { name: 'Ticket 41', look: [`N: LEFT LUGGAGE. Number 41. One antler. To be called for.\nO: It does not say who by.\nB: It might in the baggage car.`] },
  quiet: { name: 'Quiet', look: [`N: He is standing right behind you. He would like somewhere to lie down.`] },
  idea: { name: 'Half-baked idea', look: [`O: It is an idea. It is soft in the middle.\nB: It wants another ten minutes in something hot.`] },
  bright: { name: 'Bright idea', look: [`O: It is glowing! It is the best idea I have ever had!\nB: What is it?\nO: I do not know! But look at it!`] },
  key: { name: 'Baggage key', look: [`N: The label says BAGGAGE. It's warm. There has been a dog on it.`] },
};
export const SPOTS = { sign: 'the train sign', gapspot: 'the gap', lamp: 'the station lamp', board: 'the timetable', osgood: 'Osgood', conductor: 'the Conductor', bench: 'a bench', constance: 'Constance', quiet: 'Quiet', keep: 'the notice', papers: 'the passengers', window: 'the window', waiter: 'the Head Waiter', trolley: 'the dessert trolley', menu: 'the menu', stag: 'Mr Hartley', door2: 'the door to the sleeper car', dogR: 'Rover', dogD: 'Dover', dogM: 'Moreover', dogsign: 'the notice', bunk: 'the spare bed', door3: 'the door to the baggage car', case: 'Mr Case', card17: 'shelf 17', card8: 'shelf 8', card23: 'shelf 23', card5: 'shelf 5', lost: 'the big sign', wall: 'the front wall', small: 'the driver', lever: 'the lever', fire: 'the firebox', light: 'the light', cord: 'the whistle cord' };

export const LINES = {
  // ---- the platform ----
  intro: [`N: Last time, he asked her how she was. That was nine minutes ago. He has not stopped mentioning it.
O: How are you, Bev?
B: Same as before, love.
O: I am very good at this.
B: What's that humming?
N: Behind the scenery, two rails run off in a direction there has never been before.
O: Which direction is that?
B: I think it's... AWAY.
*: swing
O: BEV! You have a SIDE!
B: You've got a BACK. Five episodes you've carried me about, and you've had a back the whole time.
O: People have often told me I lack depth.
B: Well, you've got some now. Try not to fall in it.
N: Everything has another side here. If something is no help, try TURNING it round.`],
  'sign.look': [`N: "The 22:41 to THE POINT." Under that, in big solid letters: LATE.\nB: The late train. It doesn't say how it died.\nO: We should send flowers.`, `O: It is still LATE.\nB: From where you're standing.`],
  'sign.take': [`N: It is bolted to the post. It turns, though. It's the sort that turns.`],
  'sign.help': [`O: Do not be sad about being LATE, my friend. You were very well liked.\nB: That's what they say to people afterwards.`],
  'sign.turned': [`O: It says HERE.\nB: It was LATE a minute ago.\nO: It depends how you look at it.\nB: ...I hate that that's right.\n*: arrive\nN: The train is here. It has been here since you looked at it properly.\n*: board`],
  'sign.after': [`O: It still says HERE.\nB: Leave it alone. You'll make it leave.`],
  board: [`K: ALL ABOARD! All aboard the TRAIN OF THOUGHT! Calling at whatever comes up!
O: A train of thought! Whose is it?
K: One careless owner! Lost it years ago, halfway through a sentence!
B: ...Osgood. It's yours.
O: I would have noticed.
B: You lost it in a car park. You said "as I was saying", and then you stood there. It got dark.
O: ...As I was SAYING...
K: TICKETS, please!
O: I have a certificate.
K: Sir, I am a CONDUCTOR! Trains! Orchestras! Lightning! Nonsense goes STRAIGHT THROUGH ME! A TICKET!
B: There's one on your head. It's been on your head since I met you.`],
  'gapspot.look': [`B: "Mind the gap."\nO: Of course. And who is minding it at the moment?\nB: That's not what it...\nO: NOBODY, Bev! It is out here on its own!`, `N: It is a very small gap. It looks up at him.`],
  'gapspot.take': [`N: He picks up the gap. It comes away from the platform with a pop, like the lid of a jar.\nB: You're going to look after a hole.\nO: Somebody has to.\nT: NOBODY MINDED ME. I TURNED OUT FINE.`],
  'gapspot.help': [`O: There, there. You are not empty. You are ROOMY.\nN: The gap gets slightly wider. It might be a smile.\nB: Pick it up, then, if you're so worried about it.`],
  'gapspot.turn': [`N: He turns the gap over. There is a gap on the other side as well.`],
  'lamp.look': [`O: Good evening.\nB: Osgood.\nO: I was being polite.`, `O: I am not looking at it.\nB: You're doing very well.\nO: It is looking at ME.`],
  'lamp.take': [`B: No.\nO: I only wanted to hold it.\nB: That's what you said about the lighthouse.`], 'lamp.help': [`O: You do not have to shine for everybody, you know.\nN: The lamp flickers.\nB: Leave it alone. It's got a job.`],
  'lamp.turn': [`N: He turns the lamp round. It is bright on that side too. There is no safe side to a lamp.`],
  'board.look': [`N: "Calling at: ATTENTION. NAMES. INTO QUESTION. TIME. Then THE POINT."\nB: There's a bit at the bottom. "This train does not always get to the point."`, `O: What is at the point, Bev?\nB: I don't know, love. You've never got to it.`],
  'board.take': [`O: I shall need this for the journey.\nN: It is a wall. He puts it back.`], 'board.help': [`O: You are trying to please too many stations.`], 'board.turn': [`N: On the back it says: "Trains going the other way." There's only one. "THURSDAY."\nB: Hm.`],
  'bench.look': [`N: A small brass plate: "In memory of the 22:41, which is LATE."`], 'bench.take': [`B: We're not taking a bench.\nO: It is taking a seat, Bev. People do it every day.`], 'bench.help': [`O: Many have leaned on you. Who do YOU lean on?\nN: The wall.`], 'bench.turn': [`N: He turns the bench round. Now it is waiting for something else.`],
  'osgood.look': [`O: I am magnificent from every angle.\nB: You haven't seen the one I've got.`, `B: That ticket's still on your antler, you know.\nO: It is a decoration.`],
  'osgood.turn': [`N: He turns round. There is a tail. He turns to look at it. There is a different bit of tail.\nB: That's enough. You'll be sick.`],
  'osgood.help': [`O: Osgood, you are doing wonderfully.\nO: Thank you, Osgood.\nB: Should I leave you two alone?`],
  'osgood.take': [`O: I am already with me.`],
  'osgood.ticket': [`N: He reaches up and takes the ticket off his antler. It has been there so long there's a pale patch under it.\nO: Forty-one.\nB: I always thought that was the price.`],
  'conductor.look': [`N: He's made of copper. There is a lightning rod on his hat, and the hat is slightly on fire.`, `K: A conductor must feel the CURRENT, sir! Usually in the KNEES!`],
  'conductor.take': [`K: Don't TOUCH me, sir! It isn't rudeness! It's four thousand VOLTS!`], 'conductor.help': [`O: You give so many orders. Who conducts YOU?\nK: The WEATHER, sir!`], 'conductor.turn': [`N: On his back somebody has painted: IF YOU CAN READ THIS, STAND ON SOME RUBBER.`],
  'ticket>conductor': [`K: Let's SEE! "Left luggage. Forty-one. One antler. To be CALLED FOR."
O: That is MY antler.
K: It's a cloakroom ticket, sir. Somebody left it. Somebody's coming back.
O: ...
K: It's good as far as the BAGGAGE CAR! After that it's between you and whoever owns the rest of you!
N: Nobody has ever said "the rest of you" to him before. He had thought he was all of it.
*: zap
K: Thank you! That was the weather! It likes to check them too! ALL ABOARD!
*: leave0`],
  'gone.hint': [`B: Hang on. Before we go. That gap's still out there on the platform with nobody minding it.\nO: BEV! The GAP!\n*: getgap\nN: He goes back for the gap. It had not moved, but it looked as if it might have cried.`],

  // ---- the quiet carriage ----
  'quiet.in': [`N: The quiet carriage. Everybody who ever told him to be quiet is in here, being quiet.
O: WHAT A PEACEFUL...
h: SHHHHH!
B: (Whisper, you daft moth. Go when the train rattles. Stand still when it doesn't.)`],
  'sneak.shh': [`h: SHHHHH!\nO: Sorry! I said SORRY!\nh: SHHHHH!`, `h: SHHHHH!\nN: It was his knee. It is a flamingo's knee. It isn't built for this.`, `h: SHHHHH!\nT: WHO ARE THEY TALKING TO?\nh: SHHHHHHHH!`, `h: SHHHHH!\nB: (Only when it RATTLES, love.)`],
  'sneak.done': [`C: You've FORGOTTEN something!
h: SHHHHH!
O: Have I? What?
C: I don't KNOW! I'm not the MEMORY! I'm only the REMINDER!
B: And you are?
C: Constance! I'm a CONSTANT REMINDER!
N: Something very large, by the door, flinches.`],
  'constance.look': [`C: It's IMPORTANT, whatever it is! You PROMISED!\nO: That does sound like me.`, `N: She is covered in notes. They all say DON'T FORGET. None of them says what.`, `C: Did you leave the GAS on?\nO: I do not have gas.\nT: I DO.`],
  'constance.take': [`N: He takes one of her notes. It says DON'T TAKE THIS.\nC: Put it BACK!\nh: SHHHHH!`], 'constance.help': [`O: Perhaps, my friend, it is time to let it GO.\nC: Let WHAT go?\nO: I do not know.\nC: Then how will I know when it's GONE?\nN: She writes GONE? on a note and sticks it to his face.`],
  'constance.turn': [`N: He turns her round. There is a note in the middle of her back, where she can't reach it.
B: "It's about THURSDAY."
C: THURSDAY! It's about THURSDAY! Oh, that's a WEIGHT off!
O: What about Thursday?
C: ...I'll think of it. Quietly.
N: She sits down. For the first time in years, nothing is on her mind. By the door, somebody large lets go of the handle.
*: calm`],
  'constance.after': [`C: (Thursday. It's something about Thursday.)`, `C: (It's not the gas. I've ruled out the gas.)`],
  'quiet.look': [`N: A very large, soft somebody is holding the door shut. His badge says QUIET.\nO: Hello, Quiet.\nQ: ...\nB: She's frightening him. He'll not let go of that door while she's shouting.`],
  'quiet.look2': [`Q: ...\nB: He's calmed down. He's still in the way, though.\nO: He has nowhere to go, Bev. Nobody has told him where he belongs.`],
  'quiet.help': [`O: My friend, you keep it all IN. Speak UP! Let the world HEAR you!\nQ: ...\nN: He takes a breath. He has been saving this one since he was four.\n*: boom\nQ: HELLO.\nN: Every hat in the carriage is now in a different carriage.\nQ: ...\nB: You've made him blush.`, `O: Again! From the CHEST!\nQ: ...\nN: He shakes his head. That one took him thirty years.`],
  'quiet.take0': [`O: Come along, Quiet.\nN: He holds the door tighter. Every time Constance shouts, he shuts his eyes.`], 'quiet.take1': [`O: Come along, Quiet.\nQ: ...\nN: He would like to. But he looks at the notice on the wall, as if it's up to that.`],
  'quiet.take': [`O: It is all right. It is OFFICIAL. We are KEEPING you.\nN: Nobody has ever kept Quiet before. They ask for him, and then they start talking.\n*: join\nQ: ...\nB: He's holding your wing.\nO: I know. Do not say anything. He would hate it.`],
  'quiet.turn': [`N: He goes round to the back of Quiet. It takes a while. There is more Quiet.`],
  'keep.look': [`B: "KEEP QUIET."\nO: KEEP him? What, for ever?\nB: It doesn't mean...\nO: It is an official notice, Bev. It is in CAPITALS. We are to KEEP Quiet.\nB: ...Do you know what, go on.`], 'keep.take': [`B: Leave it up. Somebody might need telling.`], 'keep.help': [`O: You could ask more NICELY.\nN: Somebody has already written "please" on it. Very small.`], 'keep.turn': [`N: On the back it says: "Thank you."`],
  'window.look': [`N: Hills, and some very quiet telegraph poles.\nB: (Those signs all say HA. We're still on the laugh track.)`], 'window.take': [`O: (I shall take in the VIEW.)\nN: He breathes on it. There is less view.`], 'window.help': [`O: (You are so OPEN.)\nN: It is painted shut.`], 'window.turn': [`N: He looks out, and then turns round and looks in. It's much the same people.`],
  'papers.look': [`N: They're all behind newspapers. The headline is MAN HEARD BREATHING.`, `N: Tonight's crossword has one clue. "Shh (3)."`], 'papers.take': [`h: SHHHHH!`], 'papers.help': [`O: (Is anybody here lonely?)\nN: Eleven newspapers go up slightly higher.`], 'papers.turn': [`N: He turns a newspaper round. On the inside it says WE CAN HEAR YOU READING THIS.`],

  // ---- the dining car ----
  'dining.in': [`N: The dining car. It does FOOD FOR THOUGHT. It smells of Wednesday.
W: Good evening, sir. I am the HEAD WAITER.
O: You are a head.
W: And I wait, sir.
B: What for?
W: I have never liked to ask.`],
  'waiter.look': [`W: ...\nO: Is he all right?\nW: I am waiting, sir.`, `W: I was once a whole waiter, sir. There were cutbacks.`],
  'waiter.take': [`W: I'm afraid I'm already taken, sir. By the shoulders, I believe.`], 'waiter.turn': [`N: He turns him round. The back of the Head Waiter's head is beautifully combed. Nobody has ever told him.\nW: How is it, sir?\nO: It is IMMACULATE.\nW: ...Thank you, sir. I've waited a long time for that.`],
  'waiter.help': [`O: What are you waiting FOR, my friend?
W: Table four, sir. He ordered the BEANS an hour ago. I can't carry them. I have no arms.
O: And you did not say anything?
W: I was waiting to be asked.
O: Then I shall be your ARMS!
W: Very good, sir. Only, whatever you do, do not SPILL THE BEANS. They know EVERYTHING.
*: tray`],
  'waiter.after': [`W: That was the best service we've had in years, sir. Most of it is on the ceiling.`],
  'tray.done': [`N: He puts the tray down without losing a bean. Nobody is more surprised than the tray.\nN: Then the train goes round a bend.\n*: spill`], 'tray.fail': [`N: He was doing so well.\n*: spill`],
  beans: [`B: Osgood. You've spilled the beans.
b: HE'S GOT YOUR ANTLER!
S: I beg your pardon?
b: IT'S ON HIS HEAD! IT'S BEEN ON HIS HEAD FOR AGES!
O: They are only beans! They're full of hot air!
b: THE DRIVER'S ONLY LITTLE! NOBODY'S TOLD HIM ABOUT TUNNELS!
B: What tunnels?
b: AND THE SLEEPER DOOR JUST WANTS SOMEBODY TIRED! AND SHE'S SHATTERED!
B: ...
b: THAT'S EVERYTHING! WE FEEL MUCH BETTER!
N: They cool down. One of them whispers "sorry".`],
  'stag.look': [`O: Good evening. Are you celebrating?
S: It's my STAG NIGHT.
B: Where are the others?
S: It's just the one stag.
O: You seem to be missing a...
S: I left it in a cloakroom. I only popped in for my coat. I've been going round in circles ever since. You do, with one.
N: They both look at his antler. Then he looks at Osgood's. Osgood puts a napkin over it.
S: Funny. I had one just like that.
O: It is a very common shape.`],
  'stag.look2': [`S: You know when you've lost something, and you keep putting your hand up to check?\nO: ...No.\nB: Osgood.`, `S: I expect it's gone to a good home.\nN: Osgood adjusts his napkin.`],
  'stag.knows': [`S: I heard what the beans said.\nO: Beans say all sorts of things.\nS: I'll be in the baggage car, if you wanted a word. I won't make a fuss. I'm not a fusser.`],
  'stag.take': [`S: I don't really do parties.\nO: You are ON one.\nS: That's how I know.`], 'stag.help': [`O: Do not think of it as a missing antler. Think of it as a WINDOW.\nS: I walk into things, on that side.`], 'stag.turn': [`N: He turns Mr Hartley round. Mr Hartley keeps turning. It takes a moment to stop him.`],
  'menu.look': [`N: "STARTERS: Word salad. An apple, for discord. MAINS: Humble pie (nobody has finished one). DESSERTS: A half-baked idea."\nB: "All our food comes with a grain of salt."`, `N: "Today's special." It doesn't say what is. It's just a nice thing to be told.`], 'menu.take': [`O: I shall need something to read.\nW: It's the menu, sir.\nO: I read it for the CHARACTERS.`], 'menu.help': [`O: There is too much CHOICE. I shall take one off.\nN: He crosses out the humble pie. It has never been so relieved.`], 'menu.turn': [`N: On the back: "Allergens: may contain nuts, home truths."`],
  'trolley.look': [`N: There's a HALF-BAKED IDEA on the trolley. It has sunk in the middle.\nB: Somebody took it out too early.\nO: I know how it feels.`, `N: There is only humble pie left. It says it's sorry to be here.`],
  'trolley.take': [`O: I have often had one of these.\nB: I've SEEN you have them.\nN: He takes the HALF-BAKED IDEA. It wobbles.`], 'trolley.take2': [`O: Humble pie? For ME?\nB: Just a slice.\nN: He can't get it past his chest.`], 'trolley.help': [`O: You are ALL enough, just as you are.\nN: A trifle bursts into tears.`], 'trolley.turn': [`N: He turns the trolley round. Now it's a trolley going to the kitchen. It has given up on its dreams.`],
  'door2.look': [`B: "Sleeper car. TIRED passengers only." How would a door know?`, `B: It wants somebody who's tired.`],
  'door2.take': [`L: ARE YOU TIRED?\nO: I am NEVER tired! I am a BEACON!\nL: THEN NO.`], 'door2.help': [`O: You are so CLOSED, my friend.\nL: IT'S MOST OF THE JOB.`], 'door2.turn': [`N: He turns the handle.\nL: ARE YOU TIRED?\nO: Of being asked!\nL: THAT DOESN'T COUNT.`],
  'door2.early': [`L: ARE YOU TIRED?\nB: Yes.\nW: I'm so sorry, madam. Nobody leaves until table four has been served. It's the only rule I've got.\nB: Then ask if he wants a HAND, Osgood. He hasn't any.`],
  'bev>door2': [`L: ARE YOU TIRED?\nB: Yes.\nN: The lock doesn't ask her anything else. It has an ear for it.\n*: leave2`],

  // ---- the advert ----
  'ad.in': [`A: Have you ever been SURE of something?`], 'ad.pick1': [`A: Would you like to never feel that way again?`], 'ad.a': [`A: New SECOND THOUGHTS! One tablet, and you'll wish you hadn't!`], 'ad.pick2': [`A: Order now! Yes?`], 'ad.b': [`A: Are you SURE?`], 'ad.pick3': [`A: Really sure?`], 'ad.c': [`A: ...You know what? We've had a think about it. It isn't for sale.\nA: SECOND THOUGHTS. We're not certain about the name.`],

  // ---- the sleeper car ----
  'sleep.in': [`N: The sleeper car. Everything he ever meant to get round to is asleep in here.
O: What is that lump?
B: That's "learn the piano".
N: On the beds by the door, three dogs are talking in their sleep.`],
  'dogsign.look': [`B: "Let sleeping dogs LIE."\nO: That is good advice.\nB: I think it's more of a warning. I think that's what they DO.\nO: Sleep?\nB: LIE, Osgood. All three of them. All the time.`], 'dogsign.take': [`O: It is nailed up. It must be TRUE.\nB: It's about the only thing in here that is.`], 'dogsign.help': [`O: Perhaps they would RATHER stand.`], 'dogsign.turn': [`N: On the back it says: "The key is under one of them. We are not saying which. ASK them."`],
  'dogR.look': [`r: ...the key's under ME...`], 'dogD.look': [`d: ...it's under me, or it's under Rover...`], 'dogM.look': [`m: ...I'm awake...`],
  'dog.help': [`O: The truth will set you FREE, little one.\nr: ...you're a very good listener...`, `O: Tell me something TRUE. Just one thing.\nd: ...we're cats...`, `O: You can trust me with ANYTHING.\nm: ...we like your vest...`], 'dog.turn': [`N: He turns the dog round. It's asleep at that end as well.`],
  'dog.loud': [`N: He lifts a paw. The floor creaks. Three heads come up at once.\n*: bark\nr: WE DIDN'T HEAR ANYTHING!\nN: They go straight back to sleep. It's far too noisy for this. What you need in here is some QUIET.`],
  'dog.wrong': [`N: He lifts the dog. There is nothing under it but a warm patch.\nr: ...told you so...\nB: He told you a LIE. That's what they do.`],
  'dog.right': [`N: He lifts Moreover very gently. Underneath is a KEY, and it's lovely and warm.\nm: ...that's not a key...\n*: gotkey`],
  'dog.done': [`N: Let them lie.`],
  'quiet>dogs': [`N: Quiet looks at the spare bed. He looks at Osgood. He climbs in.\n*: settle\nN: And it is quiet. It is the whole of Quiet, from one end of the carriage to the other.\nB: (I could stay here a week.)\nQ: ...night.\nO: (Bev. He SAID something.)\nB: (I know. Come on.)`],
  'bunk.look': [`N: An empty bed, turned down at the corner. It's a big one. It would suit somebody large and soft.`], 'bunk.look2': [`N: Quiet is asleep. You can hardly hear him.`], 'bunk.take': [`O: I am not tired.\nB: Nobody's asking you.`], 'bunk.help': [`O: Every bed is only a floor that BELIEVED in itself.\nB: That's one of your worse ones.`], 'bunk.turn': [`N: He turns the pillow over to the cool side. Something in the dark says "ohh, lovely".`],
  'door3.look': [`B: Locked. "BAGGAGE. Please have yours ready."`], 'door3.take': [`N: Locked. It wants a key, and this carriage has three liars in it.`], 'door3.help': [`O: Open UP to me.\nN: It's a door. It has heard that one.`], 'door3.turn': [`N: The handle turns. The lock doesn't.`],
  'key>door3': [`N: The key turns. Behind him, three tails wag in their sleep.\nr: ...we'll never miss you...\nO: That was cruel.\nB: They LIE, Osgood.\nO: ...Oh.\n*: leave3`],

  // ---- the baggage car ----
  'bag.in': [`N: The baggage car. Some of this is luggage. Some of it is just things he said at parties.
X: Left Luggage. We open when I say, and we shut when I say.
B: Who are you?
X: Case. I'm OPEN AND SHUT.`],
  'case.look': [`X: You'll need a ticket.\nO: I have a ticket!\nX: Then I'll need a ticket.`, `X: Whatever it is, I've had worse left on me.`], 'case.look2': [`X: You're all here, sir. It's all on the shelves. TURN the cards round if you want the rest of it.`], 'case.take': [`X: I don't travel. I'm luggage that stays. It's a bitter thing.`], 'case.help': [`O: What are you holding IN, my friend?\nX: Socks, sir.`], 'case.turn': [`N: On the back there's a sticker: THIS WAY ROUND.\nX: Do you mind?`],
  'ticket>case': [`X: Forty-one. One antler, left by a Mr Hartley, stag. Would you hold still, sir?
O: Why?
X: I'm checking you off. Antler, 41. One claw, shelf 17. Leg, elephant, shelf 8. Leg, flamingo, 23. Tail, 5.
O: Those are my THINGS.
X: They're somebody's, sir. Have a look at the shelves.
N: There are four shelves with nothing on them but a card. They are exactly his size.`],
  'card.early': [`N: An empty shelf with a card on it. The card is face down.\nX: Ticket holders only.`],
  'card17.look': [`N: "17. One claw, right. Left by: a lobster."\nO: It was in a bucket outside a restaurant. It waved.`], 'card17.turn': [`N: On the back, in small wet writing: "Only popped in to see a friend. Back in ten minutes."\nB: ...Oh.\nO: He was not back in ten minutes.\n*: card`],
  'card8.look': [`N: "8. One leg, back, elephant."\nO: It was just standing there.`], 'card8.turn': [`N: On the back: "I will NEVER forget this."\nB: He forgot it.\nO: He was very upset. He could not remember what about.\n*: card`],
  'card23.look': [`N: "23. One leg, flamingo."\nO: She said she only ever used the other one.`], 'card23.turn': [`N: On the back: "Keep it. I've got my balance."\nB: That's nice, actually.\nO: She fell over almost at once.\n*: card`],
  'card5.look': [`N: "5. One tail, pike."\nO: He swam off without it. I called after him. I was not in the water, so it was mostly pointing.`], 'card5.turn': [`N: On the back: "This isn't mine either."\nB: So whose IS it?\nX: We don't talk about the pike.\n*: card`],
  'card.take': [`X: Cards stay on the shelf. You've had everything else.`], 'card.help': [`O: You are not EMPTY. You are waiting.\nN: It's a shelf.`],
  shelf: [`X: That's all of you accounted for, sir. Bar the wings, the head and the talking.
O: Bev. I am not a person.
B: Osgood...
O: I am a CUPBOARD. I am where people left things. If they all came back, there would be a moth on the floor, and a vest.
T: AND ME. I CAME WITH THE VEST.
N: He looks at the big sign over the counter. It says LOST.
B: Have you looked at that from the other side?`],
  'lost.look0': [`N: Big solid letters over the counter: LOST. As in property.`], 'lost.look': [`N: LOST.\nO: It is talking about me.\nB: Turn it round, love.`], 'lost.take': [`X: That's bolted down. It's the only thing in here nobody's lost.`], 'lost.help': [`O: You will find yourself, one day.\nN: It says LOST. It looks unconvinced.`], 'lost.early': [`X: Ticket holders only.\nB: Show him your ticket, love.`], 'lost.early2': [`B: Read the cards first. Turn them over. There's something on the backs.`],
  'lost.after': [`O: It says KEPT.\nN: He reads it again, in case it has changed.`],
  'lost.turned': [`N: KEPT.
O: It says KEPT.
B: Nobody came back for any of it, Osgood. Not one of them. And you KEPT it. You've been looking after all of it, all this time.
O: The claw does not like the cold.
B: I know. You put a sock on it.
O: ...It likes the sock.
*: stagin
S: I don't want to interrupt.
N: Mr Hartley is in the doorway. He is holding his hat. He has a hat with one hole in it.
S: It's only, I think that's mine.`],
  'give.pick': [`N: It has been on his head for eleven years. It's a bit loose. It always was.`],
  'give.yes': [`N: He takes hold of the antler. It comes off very easily. That's the worst part.
*: unhorn
S: Oh. Oh, there it is.
N: Mr Hartley puts it on. He takes four steps in a perfectly straight line. He looks as if he might cry.
S: You've kept it lovely.
O: I used to polish it on Sundays.
S: You could come and see it. If you liked. I'm only ever at home.
O: ...I should like that very much.
B: That was a good thing to do.
O: My head is cold on one side, Bev.
B: I know, love.`],
  'give.no': [`O: No. It is mine. I have had it the longest.
S: Right you are.
O: I looked after it.
S: I can see that. It looks well.
N: Mr Hartley puts his hat back on. He says good night. He leaves in a slow circle.
*: stagout
O: ...Say something.
B: No.
O: I would have missed it.
B: I know you would. So does he.`],
  'after.give': [`X: That's you signed for. If you're wanting the engine, there's no door. There never has been. Nobody goes up there.
O: Who drives it?
X: We hear him singing sometimes.
B: No door. If only we had a way through a wall.`],
  'wall.look': [`N: A solid iron wall. On the other side, there's a ladder, and the roof, and a lot of weather. You can hear somebody singing.\nB: There's no gap in it anywhere.\nO: ...\nB: I'm just SAYING.`], 'wall.look0': [`N: A solid iron wall. There's no door in it. It's not your problem yet.`], 'wall.take': [`O: I shall take DOWN these walls!\nN: He hits it with his claw. It makes a nice note.`], 'wall.help': [`O: You have put up a WALL, my friend.\nN: It is one.`], 'wall.turn': [`N: He cannot turn a wall round. He tries facing it from behind, in his mind. It's still a wall.`], 'wall.early': [`X: You're not going anywhere till this is settled, sir.`],
  'gap>wall': [`O: Little gap. I have minded you all this way. It is time.
N: He puts the gap in the wall. It fits as if it had been left out by mistake.
B: You've put a gap in it.
O: It has put ITSELF in it, Bev. I only believed.
N: The gap looks very proud. They have to leave it there. He looks back twice.
*: leave4`],
  'gap.none': [`B: You left that gap on the platform. ...No you didn't. It's followed us. Look at it.\n*: getgap`],

  // ---- the roof ----
  'roof.in': [`N: The roof. It's a long way to the engine, and the train is going faster.\nB: DUCK for the LOW ones! JUMP the GAPS!\nO: What if I...\nB: DUCK, Osgood!`],
  'roof.done': [`N: He gets to the front with most of his dignity. It was not a large amount to begin with.\nB: There's a hatch. And somebody IS singing.`],

  // ---- the engine ----
  'cab.in': [`P: Hello. Are you the grown-up?
O: ...
B: No.
P: Oh, good. They tell you not to look at it.
O: Look at what?
P: THE LIGHT.
*: seelight
O: Oh. Oh, Bev. It is BEAUTIFUL.
B: Osgood. It's a light, in a tunnel, on some rails, and it's getting bigger. What do you think is BEHIND it?
O: Hope?
B: A TRAIN, Osgood.
P: I've been driving at it ever since I was small.
B: You ARE small.
P: I know. I haven't had time to do anything else.
*: driver
N: He has big dark eyes and a vest that's far too long for him. Osgood has seen him before, in puddles.`],
  'small.look': [`P: I saw a light, and I thought, "there".\nO: And then?\nP: That's all of it.`, `B: He's you.\nO: He is much shorter.\nB: He's you when you first thought it. He's been up here with his foot down ever since.`, `P: We must be nearly there. We've been nearly there for YEARS.`],
  'small.take': [`O: Come away from there, little one.\nP: I CAN'T. If I look away, it might go out.\nN: He's holding on to the lever with everything he's got. He only has two hands. He's using both of them twice.`], 'small.help': [`O: Follow your DREAM, little moth! Do not let ANYBODY slow you down!\nN: The train goes faster.\nB: Osgood. What are you like.`, `O: Believe in the LIGHT!\nN: The train goes much faster.\nB: Stop HELPING him! ASK him something!`], 'small.turn': [`N: He turns the driver round. The driver's head stays exactly where it was.\nP: I'm WATCHING it.`],
  'letters>small': [`O: Excuse me. HOW ARE YOU?
P: ...
N: Nobody has ever come up here before. Nobody has ever asked him that.
P: I don't like the dark.
O: No.
P: That's all it is, really. It's dark, and there was a light, so I went at it. I've been going at it all this time.
O: ...Is that all I am, Bev?
B: No, love. That's just who's been driving.
P: If I stop, will it be dark?
B: Put me down next to him, Osgood.
O: But you are...
B: I'm a LIGHT, aren't I? I'm only a little one. So's he. Put me down.`],
  'small.asked': [`P: Is she staying?\nB: He's got to put me down first.`], 'bev>small': [`N: He puts her down beside the driver. It's the second time he's put her down. This time he does it gently.\n*: size`], 'bev>early': [`P: That's a nice lamp. It's not THAT light, though.\nB: Charming.\nO: He will not look away. Perhaps nobody has ever ASKED him anything.`],
  'size.in': [`B: Not too bright. I don't want to frighten him. Not too dim, either.`], 'size.done': [`P: You're not very big.
B: No.
P: You're warm, though.
N: He looks at her. He looks at the tunnel. It's the first time in his life he has had a choice of light.
P: Will you still be on when I wake up?
B: Yes.
N: He lets go of the lever.
*: asleep`],
  'lever.look': [`N: The lever is big solid letters. It says MORE.\nB: It would.`], 'lever.take': [`P: NO! We're nearly THERE!\nN: He won't let go of it.`], 'lever.help': [`O: You have given ENOUGH, my friend.\nN: The lever says MORE. It has only ever said MORE.`], 'lever.early': [`P: NO! DON'T! We're nearly THERE!\nN: He has hold of it with both hands, twice. You'd have to get him to look at something else.`],
  'lever.turned': [`N: STOP.\n*: brake\nB: It's slowing down! It isn't slowing down ENOUGH!\nK: JUNCTION AHEAD! Left for THE POINT! Straight on goes right OFF THE RAILS! You'll have to CHOOSE, sir, it's YOUR train!\nO: Mine?\nK: It always WAS!`],
  'fire.look': [`N: It burns whatever's left in the back of his mind. At the moment it's a jingle for carpets.`], 'fire.take': [`N: It's a fire. He takes the point, but not the fire.`], 'fire.help': [`O: You have such WARMTH.\nN: It has heard that from moths before.`], 'fire.turn': [`N: He turns the poker round. The other end is the hot end. He turns it back.`],
  'idea>fire': [`N: He puts the HALF-BAKED IDEA in the firebox and shuts the door. He counts to ten. He gets to seven twice.\n*: bake\nN: It comes out as a BRIGHT IDEA. You can hardly look at it.\nO: I can.\nB: I know you can.`],
  'bright>small': [`P: OOH! What's THAT?\nN: He looks at it. He lets go with one hand.\nN: Then it goes off, the way they do.\nP: ...It was a good idea. It wasn't a very LONG one.\nB: He doesn't need an idea, love. He needs ASKING.`],
  'light.look': [`O: It is so ROUND.\nB: It's a HEADLAMP.\nO: It is so round, Bev.`, `N: It's closer. It seems pleased to see him.`], 'light.take': [`O: I am TRYING, Bev! The train is doing its best!`], 'light.help': [`O: You are DOING it! You are getting CLOSER!\nB: Please don't encourage it.`], 'light.turn': [`N: You can't turn round a light. You can only turn round from one.\nB: That's very good. Who said that?\nN: ...`],
  'cord.look': [`N: The whistle cord. It has a little label: FOR ATTENTION.`], 'cord.take': [`*: toot\nN: It says "excuse me", but very loudly.`], 'cord.help': [`O: What do you YEARN for?\n*: toot\nO: That is beautiful.`], 'cord.turn': [`N: He twirls the cord round his claw. Now he's attached to the train, more than usual.`],
  'points.pick': [`K: WHICH WAY, sir?`],

  // ---- the endings ----
  'point.go': [`O: I should like to get to THE POINT!\nB: Five episodes I've waited to hear you say that.\n*: siding`],
  'rails.go': [`O: We go STRAIGHT ON!\nB: There's no track that way!\nO: There was no track THIS way, Bev! It was people LAUGHING!\n*: offrails`],
  thursday: [`N: The other train goes by. It is close enough to touch. There's nobody driving it. On the side, in big plain letters, it says THURSDAY.
C: THURSDAY! That's IT! THAT'S what it was! You said you'd ASK her again on THURSDAY!
N: Constance has her head out of a window. She takes one note off her front, and screws it up, and sits down.`],
  ask: [`O: Bev.
B: Mm?
O: It is Thursday.
B: ...So it is.
O: How are you?
N: He doesn't say anything after it. He's getting better at that part.`],
  'ask.give': [`B: I've been thinking about that antler.
O: So have I.
B: You asked how I am. I'm PROUD, a bit. It's horrible. I don't know where to put it.
O: There is a space on the left side of my head.`],
  'ask.keep': [`B: I'm all right. I keep thinking about him, though. Going round.
O: ...So do I.
B: Good.
O: I could write to him.
B: You could. You could put something in the envelope.
N: He puts his claw up to the antler, to check. It's still there. It's heavier than it was.`],
  'point.end': [`N: The Point. It's a very small station. There's a bench, and a lamp that isn't on, and the sun coming up behind a hill.
O: So this is it.
B: It's not very big, is it?
O: It has a bench.
B: It has.
N: They sit on it. He had a speech ready. He can't think what it was for.
O: As I was saying...
B: Yes?
O: ...No. That was all of it.`],
  'rails.end': [`N: The train goes off the end of the track, and carries on. It turns out nobody had told it.
B: Where are we going?
O: I have not thought.
B: Is that the first time?
O: I believe it is the first time I have NOTICED.
N: It's very quiet up here. Somewhere at the back, he turns over in his sleep.
O: As I was saying, Bev...
B: Go on, then.
O: ...I have completely lost my train of thought.
B: It's under you, love.`],
  'end.turned': [`N: AND.
O: And?
B: And what?
O: It just says AND.
*: lastshot
N: At the front of the train, the small driver is fast asleep. They have left the hatch open, so he can see her light from there.
*: hat
N: Somebody has taken his hat.`],

  // ---- hints ----
  'hint.0a': [`B: That sign says LATE. Have you tried TURNING it round?`, `B: Press Turn, then the sign. The train can't be HERE while it says LATE.`], 'hint.0b': [`B: He wants a ticket. There's one on your antler.`, `B: Press Take, then yourself. It's on your head.`], 'hint.0c': [`B: Give him that ticket.`, `B: Pick up the ticket, then the Conductor.`],
  'hint.1a': [`B: (She's frightening him. Whatever she's forgotten, it might be written on her somewhere. TURN her round.)`], 'hint.1b': [`B: (What does that notice say? The one on the wall.)`, `B: (LOOK at the notice by the door.)`], 'hint.1c': [`B: (You're allowed to keep him now. It's official. TAKE Quiet.)`],
  'hint.2a': [`B: That waiter's got something on his mind. It's the only place he could have it. HELP him.`], 'hint.2b': [`B: The door wants somebody tired. ...Osgood. It's me. Use ME.`, `B: Pick me up, down there with your things, and then the door.`],
  'hint.3a': [`B: They'll wake if we so much as breathe. Quiet needs a bed, and there's a spare one.`, `B: Pick up QUIET, and then the spare bed.`], 'hint.3b': [`B: LOOK at each dog. They tell you where the key is, and they're all LYING.`, `B: Rover says it's under him, so it isn't. Dover says it's him or Rover, so it's neither. TAKE the other one.`], 'hint.3c': [`B: You've got the key. The door's at the end.`],
  'hint.4a': [`B: Show Mr Case your ticket.`], 'hint.4b': [`B: Go along the shelves, and TURN the cards over. All four.`], 'hint.4c': [`B: That big sign. LOST. TURN it round.`], 'hint.4d': [`B: There's no gap in that wall. And you've been carrying one about all night.`, `B: Pick up the GAP, and put it on the front wall.`],
  'hint.5a': [`B: Don't tell him anything. ASK him something. You've still got those three words.`, `B: Pick up HOW ARE YOU, and use it on the driver.`], 'hint.5b': [`B: Put me down next to him. Use ME on him.`], 'hint.5c': [`B: He's let go. Quick. TURN that lever.`],
};
export const GENERIC = { look: [`O: Fascinating.\nB: You're not looking at it.`], take: [`O: I would not know where to put it.`, `B: Leave it.`], turn: [`N: He turns it round. It's much the same from there.`], help: [`O: You are doing very WELL.\nN: It doesn't need any help. It feels a bit worse now.`], use: [`B: No. Try something else.`, `O: They do not seem to get on.`, `N: Nothing happens. It happens quite slowly.`] };
export const LOWS = ['LOW BRIDGE', 'LOW BLOW', 'LOW POINT', 'LOW STANDARDS', 'LOW TEA'], GAPS = ['A GAP', 'GAP YEAR', 'PAY GAP', 'GENERATION GAP', 'GAP IN THE PLOT'];
export const TOOK = { LOW: ['It hit him where the antler was.', 'That was a low one.', 'He ducked afterwards.'], GAP: ['He minded that gap less well.', 'He went down it, and came up again.', 'It was wider than it looked.'] };
export const ENDS = { 'give.point': ['Straight home', 'He gave the antler back, and got to the point.'], 'give.rails': ['Lighter on one side', 'He gave the antler back, and went off the rails.'], 'keep.point': ['Beside the point', 'He kept the antler, and got to the point.'], 'keep.rails': ['Off his head', 'He kept the antler, and went off the rails.'] };
