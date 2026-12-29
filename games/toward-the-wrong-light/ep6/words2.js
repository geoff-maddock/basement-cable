/* Episode six, "Depth of character", part two: every word in it. The same rules as words.js: "X: text" is a line and "*: name" is a stage direction,
   from CUE in play2.js. {word} is filled in while it plays. A name like "line/card.look" is what looking at the card says in the room called line.
   New here: H Hairline, C Dot, D Deadline, L Headline, P Punchline, s writing between the lines, A an advert, W Walter Wells, S the small driver, Y you,
   and o b n, who are Osgood, Bev and the narrator from earlier the same evening. Once he has a body, the narrator's name is Somebody. */
export const NAMES2 = { H: 'Hairline', C: 'Dot', D: 'Deadline', L: 'Headline', P: 'Punchline', s: 'Between the lines', A: 'Advert', W: 'Walter Wells', S: 'The small driver', Y: 'You', o: 'Osgood, earlier', b: 'Bev, earlier', n: 'Narrator, earlier' };
export const SPOTS2 = { front: 'the one in front', gap: 'the gap', card: 'the picture', behind: 'the one behind', dash: 'Osgood', glow: 'Bev', dot: 'the dot', some: 'Somebody', early: 'the Osgood from earlier', earlybev: 'the Bev from earlier', long: 'the rest of Osgood', wall: 'Walter', chain: 'the chain', them: 'the small bird', letters: 'the big letters', door1: 'door one', door2: 'door two', door3: 'door three', door4: 'door four', door5: 'door five', door6: 'door six', locker: 'the lockers', cork: 'the cork' };

/* ---- the queue: what can be said to each one, and which of the three works ---- */
export const QUEUE = {
  H: { say: ['Hold your ground!', 'Are you further back than you were?', 'What lovely thick weather'], right: 1 },
  C: { say: ['Are you all there?', 'Pull yourself together!', 'May I cut in?'], right: 2 },
  D: { say: ['I am pleased to meet you', 'We have plenty of time', 'May I have an extension?'], right: 0 },
  L: { say: ['You are old news', 'Read her out loud', 'Is there any more to you?'], right: 1 },
};
/* ---- Osgood says three daft things, and Bev has to let them go ---- */
export const DAFT = [
  { say: `O: The moon is a kind of FISH.`, pick: ['No, it isn\'t', 'Is it? What kind?'], right: 1, no: `B: No, it isn't.\n*: slack\nW: OOF. You've got to go ALONG with it.`, yes: `B: ...Is it, love? What kind?\nO: A ROUND one!\n*: wind\nB: That actually hurt.` },
  { say: `O: I was once a KING. It was on a Tuesday.`, pick: ['I remember. Lovely hat', 'You were never a king'], right: 0, no: `B: You were never a king.\nO: Not on a WEDNESDAY.\n*: slack\nW: My NECK.`, yes: `B: I remember. You had a lovely hat.\nO: I had SEVERAL!\n*: wind\nN: I was there. I did not mention a king.\nB: Sssh.` },
  { say: `O: I have always known EXACTLY where we were going.`, pick: ['You have NEVER', 'Of course you have'], right: 1, no: `B: You have NEVER. Not ONCE.\n*: slack\nW: AAGH.\nB: Sorry, Walter. It just came out.`, yes: `B: ...\nT: SHE IS GOING TO DO IT.\nB: ...Of course you have.\n*: wind\nT: SHE DID IT.` },
];

/* ---- the last scene, when you are the one telling it. Whatever is picked, happens ---- */
export const TELL = [
  { pick: ['And the sun came up', 'And it began to snow'], cue: ['sunup', 'snow'], after: [`O: It is a LIGHT, Bev! It is the biggest one there is!\nB: That one you can walk toward. Nobody minds.`, `O: The sky is coming to BITS!\nB: It's snow, love.\nO: It is very WELL MADE.`] },
  { pick: ['And everybody danced', 'And there was cake'], cue: ['dance', 'cake'], after: [`B: I'm not dancing.\nB: ...I'm swinging. It's different.`, `T: CAKE. THEY SAID CAKE. THIS IS THE BEST EPISODE.\nB: Who brought cake?\nO: THEY did!`] },
  { pick: ['And the small driver slept', 'And the small driver woke up'], cue: ['sleepon', 'wake'], after: [`B: Leave him. He's got a whole railway to dream about.`, `S: ...Is it morning?\nB: It is if they say so.\nS: Who?\nO: THEM. Wave!`] },
];
export const ENDS6 = { 'stay.he': ['In his own words', 'He stayed as somebody, and said it himself.'], 'stay.you': ['Somebody else\'s turn', 'He stayed as somebody, and you told the last bit.'], 'voice.he': ['Thank you for asking', 'He went back to being the voice, and this time they answered.'], 'voice.you': ['Your word for it', 'He went back to being the voice, and he read out what you said.'] };

export const LINES2 = {
  // ---- the line ----
  'line.in': [`N: And they were put in a line.
B: Osgood? I can't feel my sides.
O: I do not seem to HAVE any, Bev. I have a FRONT and a BACK.
B: Which one am I next to?
O: ...I would rather not say.
T: I AM A TUBE. I HAVE ALWAYS BEEN A TUBE.
P: Excuse me. Is this the end?
B: It is now.
P: Lovely. I always come at the end.
B: What's everybody queueing for?
N: Nobody knew. It would have been rude to ask.
B: He's put us in here to keep us busy, Osgood. He's hiding something at the front.
N: The line was very long. They might as well settle in.
*: card`],
  'H.in': [`H: Are you looking at me? You're looking at me. Is it the front?
O: I can only see your BACK, sir.
H: There's more of my back than there used to be.
N: He was a hairline. He had been there for years, and was holding on.`],
  'H.gap': [`s: he is frightened of going back.
s: please do not say the word "back".
B: There's WRITING down here. In between. It's ever so small.
O: You are reading between the LINES, Bev!`],
  'H.0': [`O: Hold your GROUND, my friend!
H: I'm trying! I've been holding it since I was twenty-six!
N: He stayed exactly where he was. He was very pleased.`],
  'H.2': [`O: What lovely THICK weather.
H: Thick. He said thick. He's only being kind. That's WORSE.`],
  'H.1': [`O: Are you further BACK than you were?
H: Am I? I am. Oh, I AM. It's going. It's GOING!
*: recede
N: He receded. He receded past Osgood, and he receded past a lantern.
B: That was unkind.
O: I was only INTERESTED.`],
  'C.in': [`C: Hello. I'm Dot. I come. And go.
O: Where do you go?
C: ...
B: She's gone.
C: And come. And go.
N: She was a dotted line. She had more gaps than most people admit to.`],
  'C.gap': [`s: you may cut along her. it says so on the back.
s: i wrote it. nobody ever reads the instructions.
B: Who's writing this?`],
  'C.0': [`O: Are you all THERE?
C: Mostly. No. About. Half.
B: Osgood!`],
  'C.1': [`O: Pull yourself TOGETHER!
C: I did. Once. I was. A dash.
O: Where to?
C: ...Just a dash.`],
  'C.2': [`O: Madam, may I cut IN?
C: You can't. Cut IN. There's a queue. You can cut. ALONG.
B: You've got a claw, Osgood.
*: snip
C: Ooh. That's. Better.
N: They cut along the dotted line, and came out at the other end of it.`],
  'D.in': [`D: STOP.
O: Good evening!
D: It is not evening. It is nearly MIDNIGHT. It is ALWAYS nearly midnight.
N: He was a deadline. Everybody had been told not to go past him.`],
  'D.gap': [`s: everybody dreads him. nobody has ever been pleased to meet him.
s: i know how that is.
B: ...That's not about him, is it? That last bit.`],
  'D.1': [`O: There is plenty of TIME.
D: There WAS.
*: loom
N: The deadline was suddenly a lot closer.`],
  'D.2': [`O: May I have an EXTENSION?
D: In ONE DIMENSION?
*: longer
N: He got longer. It did not help.`],
  'D.0': [`O: My friend! I am very pleased to MEET you!
D: ...Say that again.
O: I am very pleased to meet you.
D: They MET me. Somebody MET me. And with a whole MINUTE to spare!
*: pass
N: He stood aside. There was no aside. He managed it anyway.`],
  'L.in': [`L: MOTH MAN JOINS QUEUE!
O: I have HEARD of him!
L: LANTERN "NOT HAPPY"!
B: I never said that.
L: LANTERN DENIES IT!
N: She was a headline. She had always gone at the front, and she was not going quietly.`],
  'L.gap': [`s: she only wants somebody to read her out.
s: so do i.
B: Oh.
B: It's HIM, Osgood. It's the narrator. He's been writing it down here, where he thought nobody'd look.
N: ...Nobody was supposed to look.`],
  'L.0': [`O: You are OLD news.
L: EXCLUSIVE! MOTH MAN IS RUDE!
B: She's not wrong.`],
  'L.2': [`O: Is there any MORE to you?
L: CONTINUED ON PAGE FOUR!
B: Where's page four?
L: NO FURTHER DETAILS!`],
  'L.1': [`O: "MOTH MAN MEETS HEADLINE! IT IS GOING VERY WELL!"
L: ...You did the VOICE.
L: I'm OUT! They've put me OUT! READ ALL ABOUT IT!
*: pass
N: She had been read out, so she went.`],
  'dot.in': [`N: And that was the front of the queue. There was nothing there. It was a pity, but there we are.
B: There's a dot.
N: It was only a point.
O: What is the POINT, Bev?
B: I think that is.
B: They've all been queueing up to see the point, and you've never let one of them. What's in there?
N: ...
N: It is where I live.`],
  'dot.go': [`O: I am getting to the POINT, Bev!
B: Twice in one lifetime.
P: Hang on. Is this the bit where I come in?
B: Go on, then.
P: "That's not a full stop, madam. That's the NARRATOR!"
N: Nobody laughed.
N: ...I did, a bit.
*: topoint`],
  'line/card.look': [`N: It was an artist's impression. The artist had never seen them from the side. Nobody had.`, `B: Who's holding that up?\nN: Nobody was holding it up.\nB: He's got a lot of jobs, Nobody.`],
  'line/behind.look': [`P: Don't start me yet. I'm no good without the build-up.`, `P: A man walks into a line.\nB: And?\nP: I only do the last bit.`], 'line/dash.look': [`O: I am a very short STORY.\nB: You're a purple dash with a red bit on the end.`, `T: I AM MOSTLY MIDDLE.`], 'line/glow.look': [`B: Green, then yellow, then green. That's me. That's my whole life story.`],
  'line/dot.look': [`B: That's him, that is. Go on. Get to the point.`],
  'hint.line.gap': [`B: There's something written in the gap in front of us. Press the gap, and I'll shine on it.`], 'hint.line.H': [`B: He's scared of going back. So ask him about it. I'm not proud of it.`], 'hint.line.C': [`B: She's a dotted line, love. You're allowed to cut. You've only got to ask nicely.`], 'hint.line.D': [`B: Nobody's ever pleased to MEET a deadline. So be pleased.`], 'hint.line.L': [`B: She wants reading out. Read her out loud, with the voice.`], 'hint.line.dot': [`B: That's the front. Press the button. Get to the point.`],

  // ---- the advert ----
  'ad6.in': [`A: Is your home full of FURNITURE?
A: Does it insist on having SIDES?
A: Introducing the LEAN, from Plane and Simple. It's the only chair in the world that is a chair from HERE.
A: Some assembly required. Assemble yourself in the right place.`],
  'ad6.yes': [`*: click
A: There! It's a CHAIR!
O: It is BEAUTIFUL. I will sit on it.
A: Sir, it's not for...
*: adsit
A: PLANE AND SIMPLE. It's all in how you look at it.
A: May contain up to one chair. Not suitable for sitting.
O: I am COMFORTABLE.
B: You're on the floor.`],
  'hint.ad': [`B: Turn it round till it looks like a chair. Not for long. It only has to look like one.`],

  // ---- the point ----
  'point.in': [`N: There was only a point.
N: It had no length and no width. It was not anywhere in particular.
N: There was nobody there.
B: You're there.
N: ...
N: People do not usually answer.
B: People don't usually ask. What's it like?
N: It was quite small.
N: Bev spoke to him once. It was in the second episode. She said, "He can hear you now, you know." He kept that.
O: And what did I say to you?
N: Osgood had not said anything. He had been looking at a gate.
O: ...
O: How ARE you?
N: ...
N: The narrator did not know what came next.
B: That's all right. It's not a line, love. It's a question.
N: ...
N: I would like to be somebody.
N: I only ever say what other people did. I thought you started with a hat.
O: Then we will start you PROPERLY. Bev! Where are his EDGES?
B: He's not got any. Somebody'll have to pull him out.`],
  'pull.1': [`N: Oh.
N: I am a line. I have always HAD lines. I have never BEEN one.
B: Keep going. Now pull him up.`],
  'pull.2': [`N: I am a page! I can be READ!
O: You are very well LAID OUT.
B: He's only got a front, though. Pull him towards you. Give him a side.`],
  'pull.3': [`*: stand
N: {shape}
O: BEV! There is SOMEBODY in the words!
N: ...Is there?
B: There is, you know.
N: Somebody. Is that who I am?
B: It suits you.
*: named
N: Then Somebody took the hat. That was me. I did say.
B: You did. And you said nobody opened my parasol. And nobody rang the bell.
N: Nobody did. I only say what happens. I never saw who DID it.
O: Then let us go back and LOOK!
N: You cannot go back. There is only wide, and tall, and deep.
N: ...
N: There is one more direction. It is the one everybody is already going in. You would have to pull me again.`],
  'pull.4': [`N: That is not me getting longer.
N: That is me getting LATER.
*: tolong`],
  'hint.point': [`B: I'm here. I'm not anywhere, but I'm here. Put your finger on him, and pull.`],

  // ---- the long evening ----
  'long.in': [`N: This is the whole evening. All of it at once. It is still here.
B: Is that US?
O: I am LONG, Bev! Look at me! I go right back to the TRAIN!
B: That's everywhere you've been tonight. Look, there's where you stopped to admire yourself.
*: rewind
N: And this is before you came. There is nobody about.
N: Only, I said that somebody had left half a mug of coffee.
B: Well, go on, then. Somebody.
*: leavemug
N: I LEFT something somewhere!
B: Three dimensions for ten minutes, and he's made a mess. You're one of us.
N: That leaves the parasol, and the bell, and the bench. I said that nobody did those.
O: Then I will BE nobody!
B: You've been working up to it for years.
*: label`],
  'when.1': [`n: A small parasol opened over the lantern.
n: ...
N: It is not opening. I SAID it, and it is not opening.
b: ...
B: Look at me. I've stopped. He can't get on to the next bit till it happens.
N: I said that nobody did it.
B: Off you go then, Nobody.`],
  'when.2': [`n: The sea came up to see where the moon had gone.
n: ...
N: There ought to be a bell here. It goes "ding", and she says "That," and he says "Who rang the bell?"
o: ...
B: I'm just stood there with my mouth open. Hurry up.`],
  'when.3': [`o: All ABOARD!
n: But it was too far to step. And then a bench came along.
n: ...
N: And then a bench came ALONG.
o: ...
B: He'll stand there for ever. He will, you know. I've seen him do it.`],
  'l.parasol': [`O: I am only a PASSING BREEZE.
*: popopen
b: Who did that?
n: Nobody. It just opened.
O: That is ME!
B: Sssh! I'll hear you!
B: ...
B: That was you. I thought, that's the first kind thing anybody's ever put over me. And it was YOU.
O: It was nobody, Bev.
B: Yes. All right.`],
  'l.bell': [`*: dingding
b: That. She does that.
o: Who rang the bell?
n: Nobody.
N: I was RIGHT. I was right all along. I just did not know why!`],
  'l.bench': [`O: It is far too HEAVY!
N: I did say.
B: You'll not shift that on your own.
O: But I am NOT on my own, Bev. Look at me. There is a whole EVENING of me!
*: allpush
N: And they all pushed. The one from the terrace, and the one from the tide, and the one who had only just got off the train.
o: What a THOUGHTFUL bench.
*: pastsail
B: Many hands.
O: And every one of them was MINE.`],
  'long.done': [`N: That is all of it. That is everything that nobody did.
B: So what happens next?
N: I do not know. I have not said it yet.
O: Then we will go where nobody has BEEN!
B: You're nobody. You've been everywhere.
N: There is along, and up, and through, and after. That only leaves one way.
O: Which?
*: turnround
N: Towards THEM.
B: ...I wondered when he'd bring them up.`],
  'long/parasol.early': [`B: There's nobody under it yet. Wait till I've got there.`], 'long/parasol.done': [`B: Leave it open. I like it.`], 'long/parasol.look': [`O: It is a very small ROOF.`],
  'long/bell.early': [`B: That's for high tide. If you ring it now, I'll remember it, and I don't.`], 'long/bell.done': [`N: Nobody rang it. It only needs doing once.`], 'long/bell.look': [`N: A small brass bell, for ringing at high tide. I said that it would get its moment.`],
  'long/bench.early': [`N: Nobody needs it yet.\nO: I am Nobody.\nN: You do not need it yet EITHER.`], 'long/bench.done': [`N: It came along. It is a very easy-going bench.`], 'long/bench.look': [`N: It was far too heavy to move. I asked you to remember that.\nB: Why, though?\nN: I had a feeling.`],
  'long/early.look': [`O: What a fine FIGURE.\nB: That's your own back you're looking at.\nO: It is the only part of me I have never met.`], 'long/early.take': [`B: You can't take yourself anywhere. We've been through this.`], 'long/early.help': [`O: Psst! Osgood! Believe in YOURSELF!\no: I DO!\nB: So THAT'S why he does. It's a loop. It's a great big daft loop.`],
  'long/earlybev.look': [`B: Look at her. She's got no idea.\nO: You look exactly the SAME.\nB: I've had a long evening.`], 'long/earlybev.take': [`O: Now I have TWO Bevs!\nB: Put her down. You can't cope with one.`], 'long/earlybev.help': [`B: Tell her it'll be all right.\nB: ...No. Don't. She'll only ask who said so.`],
  'long/long.look': [`O: I go on for HOURS.\nB: You do.`, `N: It was him at every moment since the train. Most of them had their mouth open.`], 'long/long.take': [`O: I will take it all BACK.\nB: You can't. That's the trouble with it.`], 'long/long.help': [`O: You did your BEST, all of you!\nN: Some of them had. There was one by the table who was only thinking about soup.`],
  'long/colonel.look': [`V: There are TWO of that fellow now, sir!\nF: I can only see one. The other's behind him.`], 'long/miss.look': [`F: I take things at face value. There's more of you than there was.`],
  'long/mug.look': [`N: That is mine. I LEFT that. It was somebody after all, and it was me.`], 'long/mug.take': [`B: Leave it. We need that for sailing in.`],
  'long/moon.look': [`O: She is still asleep.\nN: She is asleep for all of it. I checked.`], 'long/moon.take': [`B: You've already had her once tonight.`],
  'long/house.look': [`N: I am in there. I am still nobody. I am just about to draw the curtains.\nB: Do you want to wave?\n*: winkback\nN: ...I always wondered who that was for.`],
  'long/tin.look': [`V: CIRCLE!\nF: Square.\nB: Leave them. They've got it all to come.`], 'long/tin.take': [`B: You've already got it. You're about to have it.`],
  'long/boat.look': [`O: We are going to sail in that!\nB: We have done. We will have. Stop it.`], 'long/sea.look': [`N: It was coming in and going out. It was doing both, if you stood in the right place.`], 'long/table.look': [`B: "Reserved." It was for the moon. I was JOKING.`], 'long/scope.look': [`N: He looked through the telescope, and saw himself about an hour ago, looking the other way.`],
  'hint.long.1': [`B: Press When, and go to where we've just arrived. Then see to that parasol.`], 'hint.long.1b': [`B: Nobody opened that parasol. That's you. HELP the parasol.`], 'hint.long.2': [`B: That bell wants ringing at high tide. Press When, and go there.`], 'hint.long.2b': [`B: It's high tide. TAKE hold of that bell, and ring it.`], 'hint.long.3': [`B: There's only the bench left. Press When, and go to where we set off.`], 'hint.long.3b': [`B: He needs that bench, or he'll never get in the mug. HELP the bench along.`],

  // ---- the fourth wall ----
  'wall6.in': [`O: Bev! There is a WALL here!
W: Evening.
B: Walter! It's Walter Wells, Osgood. How's Farrah?
W: Still deep. How's the moral?
B: We lost it again.
N: That is the fourth wall. I have been leaning on him since episode one.
W: That was YOU?
O: Stand BACK, Bev! I am going to BREAK the fourth wall!
W: I've only just had my back done.`],
  'wall/wall.look': [`W: I'm load-bearing, me. Everything you can see is leaning on me. Everything you can't see is leaning on the other side.`, `O: You have a very OPEN face.\nW: That's the knothole.`],
  'wall/wall.take': [`O: I will take you DOWN!\n*: thump\nW: Ow.\nO: Ow.\nB: Have you thought about asking him?`], 'wall/wall.take2': [`W: I'll move when there's something holding the roof up. See to that chain.`],
  'wall.ask': [`O: HOW can we get through a WALL, Bev?
B: Could we come through, Walter?
W: You could've just said.
O: ...Oh.
W: I'd move like a shot, only the roof's sat on my head. It's meant to hang off that chain.
B: What is it?
*: seechain
W: That's the suspension of disbelief. It's gone slack. Nobody's believed a word of it since the mug.`],
  'wall.ask2': [`W: It's not me you want to help. It's that chain.`], 'wall.ask3': [`W: I'm a wall, not a door. Somebody's got to knock. From the OTHER side.`],
  'wall/chain.look': [`N: There was a chain, and a handle, and a small brass plate. "SUSPENSION OF DISBELIEF. Wind gently."`],
  'chain.go': [`W: Right. One of you says something daft, and the other one goes along with it. It winds itself.
B: ...I've got to go ALONG with him?
W: Three times.
O: I have been PREPARING for this.`], 'chain.again': [`W: Off you go, then. Something daft. And go ALONG with it.`],
  'chain.done': [`*: windup
W: Ohhh, that's better. I've not stood up straight since the pilot.
W: Now, I can't open by myself. I'm a wall, not a door. Somebody's got to knock.
N: I am Somebody!
*: someknock
W: From the OTHER side.
B: ...Oh.
*: facethem
B: Hello, love. Yes, you. Could you give him a knock?`], 'chain.after': [`W: Lovely, that. Don't touch it.`],
  'knock.who': [`W: Hang on. There's somebody at the... Who is it?`], 'knock.0': [`W: They say it's "me". They always say it's "me".`], 'knock.1': [`O: No, that is ME! I have a LABEL!\nW: They're having you on, son.`], 'knock.2': [`W: So you're the one who's been poking him.\nO: THAT was you?`],
  'wall.open': [`W: In you come, then. Or out you go. I never know which side I'm on.
*: wallopen`],
  'wall/some.look': [`O: You are STANDING very well.\nN: There is a lot of it to remember.`], 'wall/some.take': [`N: Where would you take me?\nB: Don't ask him that.`], 'wall/some.help': [`O: You can be ANYBODY!\nN: I have only just got used to somebody.`],
  'long/some.look': [`O: You are standing up very WELL.\nN: There is a lot of it to remember.`], 'long/some.take': [`N: I will stay here, please. I have never stayed anywhere.`], 'long/some.help': [`O: You can be ANYBODY!\nN: I have only just got used to somebody.`],
  'hint.wall.ask': [`B: Don't break him. HELP him. Ask him nicely.`], 'hint.wall.chain': [`B: Take hold of that chain. It's what's meant to be holding the roof up.`], 'hint.wall.knock': [`B: It's got to come from your side, love. Knock on the screen. Three times.`],

  // ---- your side ----
  'yours.in': [`O: We are OUT!
O: ...Where is out?
N: This is the front. It is where it says what we are called.
O: "Toward the wrong light." Who is THAT about?
B: ...
B: Couldn't say.
*: bird
O: Bev. BEV. There is a very small BIRD. It is all white, and it has one pointed wing.
B: That's not a bird, love. That's them.
O: It has been following me since the TOLL BOOTH.
B: I know. I didn't like to say anything, in case you got shy.
B: {verb}
N: {hour}
B: He's only looking at your clock. It's all right. We don't tell anybody.`],
  'yours/letters.look': [`N: You have only ever seen them from the front. They are mostly hill.`], 'yours/letters.take': [`O: I will take the W.\nB: Then it'd say "the rong light".\nO: That would still be WRONG.\nB: ...Fair enough.`], 'yours/letters.help': [`O: You are going in the right DIRECTION!\nB: They're not, though. It says so.`],
  'yours/door1.look': [`N: Through it, somebody was being asked for the exact change.\nB: That's the rest stop. Keep walking.`], 'yours/door2.look': [`N: Behind it, a whole town was fine, thanks.\nO: They were DESPERATE.`], 'yours/door3.look': [`O: "By opening this door, you agree."\nB: Then don't.`], 'yours/door4.look': [`N: There was a small sob behind it, and then a piano.\nB: That one's mine. That one's about me.`], 'yours/door5.look': [`N: A long way down it, a very small light was getting bigger.\nO: I KNOW him!`],
  'yours/door6.look': [`N: That is this one.\nO: What can you hear?\nN: Us. Asking what I can hear.`], 'yours/door6.take': [`B: Not yet. He's got something to decide first. Go and see Somebody.`],
  'yours/door.take': [`B: That's a whole other evening. Leave it shut.`], 'yours/door.help': [`O: You will never be only a WAY THROUGH to me.`],
  'yours/locker.look': [`N: Three lockers, for keeping your place in.\n*: lockeropen\no: HELLO!\nO: That is ME!\nB: That's you from the last time they saved. Shut it, he'll catch cold.\n*: lockershut`], 'yours/locker.take': [`O: Can I KEEP him?\nB: One's plenty.`], 'yours/locker.help': [`O: You are not as shut as you SEEM.\nN: It was exactly as shut as it seemed.`],
  'yours/cork.look': [`N: A cork, on a bit of string. The label says SOUND.`], 'yours/cork.take': [`*: corkout\nB: (PUT IT BACK.)\nO: (                        )\nB: (THE CORK. PUT THE CORK BACK.)\n*: corkin\nO: ...and THAT is the whole meaning of life!\nB: We missed it, love.`], 'yours/cork.help': [`O: You must not BOTTLE things up.\nB: It's a cork. That's all it does.`],
  'yours/them.look': [`O: There is somebody OUT there, Bev. They are looking right at me.\nB: They've been looking at you for six episodes.\nO: Is there something on my FACE?\nB: Where do you want me to start?`], 'yours/them.take': [`B: You can't take them with us. They've got things to do.`], 'yours/them.help': [`O: How are YOU?\nB: ...That's a nice thing to ask. Give them a minute.\n*: minute\nN: They did not say. But somebody asked.`],
  'who.1': [`N: I have got to give the hat back.
B: Yes, love.
N: It is the only thing I have got on.
N: I could stay like this. I would have to say what I mean, in front of people. And there would not be a narrator.
N: Or I could go back to being the voice. It is not much. But I was quite good at it.
B: It's up to you.
N: I only ever say what happens. I have never DECIDED any of it.
O: Then ask the BIRD!`],
  'who.stay': [`N: Then I am staying. I am. I AM.
B: That's the whole sentence, love. That's all it needs.
*: hatoff
B: I'll carry the hat.`],
  'who.voice': [`N: Then I am going back. I would like you to know it was very nice, having sides.
*: unmake
N: He went back to being the voice. It was quieter in there than he remembered.
B: We can still hear you.
N: ...They could still hear him.
O: And from now on we will ANSWER!
B: I've got the hat.`],
  'who.2': [`B: Right. There's a little lad asleep on a train, with a cold head. That's the last scene.
O: I will tell it!
B: No.
N: Somebody has to say what happens in it.`],
  'who.he': [`N: I will do it. I know how it goes. I think.\n*: tolast`], 'who.they': [`N: They are going to say it? What if they say something SILLY?\nB: Then we'll fit right in.\n*: tolast`], 'who.they2': [`N: They would say it, and he would read it out. He had never read somebody else's before.\nB: You'll be fine.\n*: tolast`],
  'yours/some.look': [`N: I have been thinking.\nB: He's got a face for it now.`],
  'hint.yours': [`B: He's got something on his mind. Go and HELP Somebody.`], 'hint.yours2': [`B: It's time we took that hat back. TAKE door six.`],

  // ---- the four last scenes ----
  'last.stay.he': [`N: I am going to say the next bit. I have not got it written down.
N: I took your hat. It was me. I am sorry.
*: hatback
N: That was it. That was all of it.
B: You said "I".
N: I did, didn't I?
*: wake
S: ...Are you driving?
N: No. I am Somebody.
S: Can somebody put some coal on, then?
N: ...YES. Yes, he CAN.
*: coal
*: sunup
O: Nobody is saying what happens NEXT, Bev. How will we KNOW?
B: We'll have to look out of the window.`],
  'last.stay.you': [`N: I have never just been IN one. What do I do?
B: Stand there. They'll say something, and then it'll happen to you.
N: ...You start it with "And".`],
  'last.stay.you2': [`N: And I would like to say one bit. Only a small one.
N: And Somebody gave him back his hat.
*: hatback
B: That was lovely.
N: It was only what happened.`],
  'last.voice.he': [`N: The train went on into the night.
B: Did it? What was it like out?
N: ...It was a bit cold. There were stars.
O: How MANY?
N: Nobody had ever asked him that. There were four hundred and six.
O: That is PLENTY.
*: hatback
N: A lantern put the hat back. It had been Somebody's, for a bit.
B: And how are YOU?
N: ...
N: He was all right, actually. Thank you for asking.
*: sunup`],
  'last.voice.you': [`N: He had a piece of paper with the next bit on it. It was in somebody else's writing.
B: Read it out, then.`],
  'last.voice.you2': [`N: There was one line left on the paper. It said, "And the lantern gave him back his hat."
*: hatback
N: That is good. I would not have put it like that. I would have said it was raining.`],
  'fifth.stay': [`N: That was the end. I am not narrating. I just happened to be stood here.
N: Only, there is a door behind you.`], 'fifth.voice': [`N: And that was the end.\nN: Behind you, there was a door.`],
  'fifth.2': [`*: fifth
O: Bev. Who is THAT, behind them?
*: creak
B: ...Don't turn round, love.`],
};
/* what they have noticed about you. It comes from this game's own save and the clock in the browser, and goes nowhere else */
export const VERBSAY = { look: `They press Look more than anything. They're careful. I like that.`, take: `They press Take more than anything. I'd count your legs.`, help: `They press HELP more than anything. They've seen what happens, and they press it again.` };
export const hourSay = h => h < 5 ? `It is after midnight where they are. They ought to be in bed.` : h < 12 ? `It is still morning where they are. They have not even had lunch.` : h < 17 ? `It is the afternoon where they are. They are supposed to be doing something else.` : h < 22 ? `It is evening where they are. Something is going cold in a kitchen.` : `It is late where they are. They said "five more minutes" some time ago.`;
export const SHAPES = { wide: `I am WIDE. I feel as if somebody could sit on me.`, tall: `I am so TALL! Is it windy for everybody up here?`, deep: `There is a great deal of me round the BACK.`, even: `I have a side. I have TWO of them!` };
export const FLATTERED = { wall: `O: You are a very WELL-BUILT man.\nW: Give over.\n*: blush\nN: A bit of plaster came down.`, some: `O: You are a fascinating READ.\nN: ...I will remember that until I am a very old box.`, them: `O: You have a wonderful SCREEN presence.\nB: They've got the screen, love. You've got the presence.`, early: `O: You are looking very WELL.\no: I KNOW!` };
