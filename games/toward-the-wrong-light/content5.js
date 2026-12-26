// Episode four, "Moral support": the very special episode. Same format as content.js.
// f Farrah Wells, w Owen Wells, m Mae Wells, k the fourth wall, c the Cue Ball, d Viewer Discretion, h Shady, l Lord Nose, p Lord Elpus, r the Hotline, t the studio audience.
Object.assign(NAMES, { f: 'Farrah Wells', w: 'Owen Wells', m: 'Mae Wells', k: 'The fourth wall', c: 'The Cue Ball', d: 'Viewer Discretion', h: 'Shady', l: 'Lord Nose', p: 'Lord Elpus', r: 'The Hotline', t: 'Studio audience' });
Object.assign(THINGS, { cue: 'the Cue Ball', farrah: 'Farrah Wells', owen: 'Owen Wells', casserole: 'casserole', sampler: 'needlework', cushion: 'cushion', cans: 'canned goods', portrait: 'portrait', hotline: 'the Hotline', door: 'front door', stairs: 'stairs', aud: 'the audience', shady: 'Shady', lords: 'the wrong crowd', nosign: 'sign', track: 'laugh track', stagedoor: 'way back', mae: 'Mae Wells', piano: 'piano', laundry: 'laundry', moral: 'the moral' });
Object.assign(ITEMS, {
  fine: { name: 'FINE', look: [`O: Bev said she was this.
B: And I am.
O: It came off very easily.`] },
  stash: { name: 'A night-light', look: [`O: I am only holding it.
B: You've been only holding it for some time.`] },
  can: { name: 'Canned laughter', look: [`O: "Best before 1974."
B: Weren't we all.`] },
  tin: { name: 'An empty can', look: [`N: He holds it to his ear. In the distance, one man is still getting the joke.`] },
  end: { name: 'A loose end of string', look: [`O: I have always been at one of these. I have never owned one.
B: It's string, Osgood. You could tie it to something.`] },
  cannot: { name: 'A cannot', look: [`O: It is a CAN, with a KNOT in it.
B: You've made a cannot.
O: I did not think I could!`] },
  penny: { name: 'A penny', look: [`O: I have dropped it four times. It will not drop.
B: No. I've noticed that.`] },
  letters: { name: 'Some letters', look: [`O: They have each written me a letter. I have a W, an H, an O, an A...
B: I think you were meant to open them, love.`] }
});
Object.assign(LEDGER, { cue: ['The Cue Ball', 'Feels things, now, without being told to'], farrah: ['Farrah Wells', 'Told she was deep. Has gone in to check'], owen: ['Owen Wells', 'Told to be himself. Is asking which'], casserole: ['The casserole', 'Is a helping short'], sampler: ['The needlework', 'Has lost its thread'], cushion: ['A cushion', 'Finally supported. Collapsed'], cans: ['Canned goods', 'One opened by itself. Still sniggering'], portrait: ['A portrait', 'Hung straight. Everything else is crooked'], hotline: ['The Hotline', 'Put on hold, by itself'], door: ['The front door', 'Encouraged to open up. Will not stop'], stairs: ['The stairs', 'Told to take themselves one at a time'], aud: ['The audience', 'Reassured that they are only weather'], shady: ['Shady', 'Told he was bright. Moved to tears, and fused'], lords: ['Two peers', 'Raised further. Cannot get down'], nosign: ['A sign', 'Told there are no rules. It was one'], track: ['The laugh track', 'Encouraged. Now laughs at nothing, coming closer'], stagedoor: ['The way back', 'Told to look forward'], mae: ['Mae Wells', 'Helped with the folding. Eleven years of it'], piano: ['The piano', 'Cheered up. Out of work'], laundry: ['The laundry', 'Helped off the pile it was holding up'], moral: ['The moral', 'Loosened'] });
Object.assign(SUBPLOTS, { fine: ['Bev', 'Fine, a fine, FIN'], can: ['The fourth wall', 'Said he cannot. Was sent one'], piano: ['The sad piano', 'Somebody asked who was playing'] });
SHOWWORDS.ep[4] = 'Episode four: Moral support';
CREDITS[4] = [['Osgood Flicker', 'Himself. He is told it was about him'], ['Bev', 'Fine'], ['Farrah Wells', 'Herself, deeply'], ['Owen Wells', 'Money, by now'], ['Mae Wells', 'Upstairs'], ['The fourth wall', 'Walter Wells'], ['The Cue Ball', 'On time'], ['Viewer Discretion', 'Was advised'], ['Shady', 'By appointment'], ['Lord Nose', 'Who?'], ['Lord Elpus', 'Us all'], ['The Hotline', 'Do not touch the handle'], ['Sad piano', 'Mae Wells'], ['Studio audience', 'Weather'], ["Osgood's gut", 'Has learned nothing, and is hungry']];
CREDITS.promo[3] = ['Coming up', 'Moral support', 'A very special episode']; CREDITS.promo[4] = ['Coming up', 'Another one', 'It is still being written'];
const ENDINGS4 = { 'sit-stay': 'Behind closed walls', 'sit-go': 'Lights out', 'fix-stay': 'Light through the cracks', 'fix-go': 'Very bright, very special' };

/* ---- what Osgood says he has learned. You pick; he means every one of them ---- */
const LESSONS = [
  ['Never look under a cushion', 'A friend is somebody whose things you keep', 'If you love someone, slam them a door'],
  ['The bottom is where they keep the money', 'Fall far enough and you are a geologist', 'Always say no to a nose'],
  ['Laundry is a cry for help', 'Stairs go both ways, like a sandwich', 'If you lose a daughter, try above the ceiling']
];
const ASKS = ['The universe', 'The audience', 'Bev'];
/* the faces the Cue Ball asks for: brow, eyes, mouth, each from 0 (down, shut, sad) to 1 (up, wide, glad) */
const FACES = [
  { w: 'CONCERN', at: [.86, .42, .18], say: `O: I was thinking about soup.
c: Beautiful. It's all there. It's in the eyes.` },
  { w: 'SHOCK', at: [1, 1, .5], say: `O: I was thinking there might not BE any soup.
c: I got a chill. I'm a ball, and I got a chill.` },
  { w: 'LEARNING SOMETHING', at: [.3, .12, .86], say: `O: What was I thinking of there?
c: Nothing. That's what it looks like. That's exactly what it looks like.` }
];
const NOES = ['KNOW', 'NOSE', 'NOW', 'ON', 'GNOME', 'NOON', 'SNOW', 'NOD', 'YES', 'NOT YET', 'KNOB', 'NORMAN'];
const PRESS = ['Go on', 'Everybody is', 'Just the one', 'We did, at school', 'Do not be a commoner', 'It is only light', 'Breathe in', 'Are you a moth or a mouse?'];
const WISHES = [
  `N: "I wish for a bicycle." It is a very old wish. There is a bicycle on top of it.`,
  `N: "I wish I had my penny back."`,
  `N: "I wish Dad would come home. Any wall."
O: Any wall?
B: Shh. It's a wish.`,
  `N: "I wish for one more wish." It has been thrown in forty times.`,
  `N: "I wish somebody would do something about that piano."`
];

Object.assign(LINES, {
  // ---- picking up a signal ----
  'e4.bear-sign': [`N: Later. Osgood Flicker carries the RESPONSIBILITY. Bev goes in front. The bear is having a sit down.
B: You're quiet.
O: My head is receiving something.
B: That'll be a thought. Don't fight it.`],
  'e4.bill-sign': [`N: Later. Osgood Flicker carries the RESPONSIBILITY. Bev goes in front. Bill has gone to be read a second time.
B: You're quiet.
O: My head is receiving something.
B: That'll be a thought. Don't fight it.`],
  'e4.bear-tear': [`N: Later. Osgood Flicker walks beside a lantern who does not have to be there. The bear carries half a contract.
B: You're quiet.
O: My head is receiving something.
B: Is it notice? I was told somebody'd have notice.`],
  'e4.bill-tear': [`N: Later. Osgood Flicker walks beside a lantern who does not have to be there. Bill has come to nothing, and seems happier.
B: You're quiet.
O: My head is receiving something.
B: Is it notice? I was told somebody'd have notice.`],
  'e4.none': [`N: Tomorrow. It smells of paint.
B: You're quiet.
O: My head is receiving something.
B: That'll be a thought. Don't fight it.`],
  'tune.in': [`N: His ANTENNAE have picked something up. The picture is terrible.`],
  'tune.half': [`A: ...night's episode... a VERY... not suitable for...
O: It is warning me about a suit!`],
  'tune.done': [`A: The following is a VERY SPECIAL EPISODE.
O: Bev! It says I'm special!
A: It deals with a serious subject.
O: Which?
A: It will not say.
*: discretion
A: VIEWER DISCRETION is advised.
d: Hello. I'm Viewer Discretion. I've been advised.
O: What did they advise?
d: Against it.
N: He puts up his umbrella, and leaves. He is not seen again.`],

  // ---- on set ----
  'enter': [`N: It is a lovely room. It has a sofa, a staircase, and three walls.
*: aww
t: Awwwww.
O: What was that?
B: There's people out there. In the dark. In rows.
O: No, that's a draught. It has opinions.
c: And we're ROLLING. I'm the CUE BALL. When I point, you feel. Who are you?
O: I am a wandering healer of...
c: Special guest. Love it. Stand on the tape.
c: Welcome to ALL'S WELLS. Most weeks there's a misunderstanding about a ham. This week, somebody learns a LESSON.
O: Who?
c: It says here, "O. has a problem. O. does not know he has a problem." That's all I've got.
w: Oh, what NOW.
O: Owen. That poor boy.
B: Osgood. What does YOUR name begin with?
O: It begins with "Good evening, I am".
f: You're letting the heat out, and there's no wall to keep it in. I'm Farrah. Farrah Wells. And how are YOU, dear?
B: Me? Oh. I'm FINE.
*: aww
t: Ooooooh.
O: Bev is FINE. I shall keep that.
*: peel fine
B: That's... all right. Yes. You keep that.
N: Her flame is a little lower than it was. Nobody mentions it. One of us was told not to.
c: Right. There's a problem in this home. I need it FOUND, and I need it FELT. Then we can go to a break.`],
  'set.item': [`c: Cut. Nobody gives a {target} a {item} on television.`, `N: He offers the {target} a {item}. The audience shifts in its seat, like weather.`, `B: That's a {target}, love.`],
  'mix4': [`O: They will not go together.
B: They hardly know each other.`],

  // ---- the Cue Ball ----
  'cue.face': [`c: I need a face off you. Just the one. We'll tell them it's three.
O: I have several. They came with the head.`],
  'cue.faced': [`c: That's a face! That's a face with a mortgage! Now go and find me something TERRIBLE. It's usually under the furniture.`],
  'cue.look': [`c: You're waiting for me to point, aren't you. It's not your cue yet. It's the sofa's.`, `O: May I confide in you? I am not sure what everybody is upset about.
c: That's fine. Nobody watching is either. They came in for the ham.`],
  'cue.look3': [`c: We've got tears, we've got a hug booked, and we've got no MORAL. I can't end a special without a moral. They'd just stop, out there. In their chairs.`],
  'cue.take': [`O: You are the culprit!
c: Not till page thirty.`, `O: You have been framed!
c: I'm a cue ball. I've been racked, I've been broken. That's a different table.`],
  'cue.use': [`N: He hugs the Cue Ball. It is like hugging a decision.
c: Four seconds. Lovely. Any longer and it's cable.`],
  'cue.help': [`O: You tell everyone else what to feel. What do YOU feel?
c: I feel... hang on. I haven't got a card for this.
N: The Cue Ball points at himself. Nothing happens. He points harder.`],

  // ---- the Wells ----
  'farrah.look': [`O: I would like to tell you something in confidence.
f: Go on, love. I'm deep.
O: Hello.
N: It comes back up. "Hello." "Hello." "Hello."
f: You're a very good listener. You sounded just like you.`, `f: It's been hard, since the wall left. You've got to be a mother AND a partition.`, `f: There's just the three of us. Me, and Owen, and... no. Two. I always lay for four. I don't know why I do that.
*: sad
N: Somewhere, a PIANO plays a sad chord.
O: Is there a man in your wall?
f: Don't mention walls.`],
  'farrah.look3': [`f: I counted the plates again. FOUR. I've been washing that fourth plate for eleven years, and I never asked it.`],
  'farrah.look4': [`f: You go on up as often as you like, Mae. No. You don't. You stop down here where I can see you.`],
  'farrah.take': [`O: YOU are hiding something!
f: It's a bucket.`, `O: Admit it! You let him go!
f: He was a wall, love. You can't hold them. They're load-bearing or they're not.`],
  'farrah.use': [`N: He puts his arms round her. They do not meet at the back. Neither, she says, did she and Walter.`],
  'farrah.help': [`O: Everyone comes to you to draw on. But who draws on you?
B: That's not...
f: Nobody ever ASKED me that.
N: She leans over to have a look down herself, and it is a long time before she comes up.`],
  'stash.none': [`f: What's he done? Has he done something? Under something?`],
  'owen.look': [`w: You're going to tell me to be myself, aren't you.
O: Good heavens, no. Try a few others first.`, `O: You may tell me anything, Owen.
w: Your leg is a bird's.
O: Anything ELSE.`, `f: Oh, Wells.
w: Everyone says it like that.`],
  'owen.look3': [`w: I threw a coin in every week. For Mae. You're the first person who's ever gone down and READ them.`],
  'owen.look4': [`w: She says my room's hers. We haven't GOT rooms.`],
  'owen.take': [`O: What have you got to say for yourself?
w: Nothing.
O: Good. I had a lot to say for you.`],
  'owen.use': [`w: Get OFF.
*: aww
t: Awwwww.
O: The draught approves.`],
  'owen.help': [`O: Do not try to fit in, Owen. Stand out.
N: Owen goes and stands out. It is raining out. It is a hose.
w: Now I'm a well with WATER in. Thanks. Thanks a lot.`],

  // ---- the furniture ----
  'casserole.look': [`O: I feel I can tell you anything.
N: The casserole has gone quiet. It was making a noise before.`, `f: Would you like a HELPING?
O: Madam, I AM one.`],
  'casserole.take': [`O: Something in here is not what it seems!
f: That's the cheese.`],
  'casserole.use': [`N: He hugs a casserole. It is the warmest thing that has happened to either of them this week.`],
  'casserole.help': [`O: Then I shall help myself.
B: Well. That's new.
N: He helps himself. He is no better. The casserole is worse.`],
  'sampler.look': [`O: "HOME IS WHERE THE". It stops there.
f: He left before I got to the end. I ran out of heart.`, `N: Below the words she has sewn the family. A well, a wall, a small well, and a medium one.
B: Who's the medium one?
f: That's a mistake. I do that every time.`],
  'sampler.take': [`O: You are a stitch-up.
N: It is. It says so on the back.`],
  'sampler.use': [`N: He hugs the needlework. It gets the point across.`],
  'sampler.help': [`O: Let me pull your threads together.
N: He pulls one. HOME IS WHERE. HOME IS. HOM.`],
  'cushion.look': [`O: Something is weighing on you.
N: The cushion has been sat on since 1974. It confides everything. It confides a NIGHT-LIGHT.
O: It is still warm.
*: glow
B: Osgood. Put it down.
O: I am only HOLDING it.
*: peel stash
c: Somebody confront somebody! Mum or the boy, I don't mind! Go with the face!`],
  'cushion.look2': [`O: Is there anything else you want to tell me?
N: It is a cushion. It has told you more than most.`],
  'cushion.take': [`O: You have been covering for somebody.
N: It is a cushion cover. It has.`],
  'cushion.use': [`N: The cushion has waited its whole life to be hugged. It does not know what to do with its corners.`],
  'cushion.help': [`O: You support everyone else. Tonight, lie back. Let ME support YOU.
N: He holds the cushion up. It goes completely to pieces.`],
  'cans.look': [`O: "Canned laughter. Canned applause. Canned ham."
c: Take a laugh if you like. We can't use them this week. It's a SPECIAL.
*: peel can`],
  'cans.look2': [`N: There is one gasp left, and a tin with no label. Nobody opens that one. It is somebody's.`],
  'cans.take': [`O: Whose laughter IS this?
c: Nobody's, now. They did it in 1974. They're all dead. Great crowd.
B: That's... oh, I don't like that.`],
  'cans.use': [`N: He hugs a shelf. The ham is moved.`],
  'cans.help': [`O: You mustn't keep it all bottled up.
N: It is not bottled. One tin goes off by itself, and laughs at him until the seal on the ham goes.`],
  'portrait.look': [`O: A very fine wall.
f: That's WALTER. That's my husband. He was the FOURTH.
O: You had three others?
f: He just stood there, all those years. We never saw what was behind him. Then one night he said he felt looked through, and he went.
*: aww
t: Awwwww.
B: So that's why there's a... Osgood, they can SEE us.
O: Who can?
N: Do not look at the camera. It is not polite.`, `w: Everyone says I've got his height.
O: You have your mother's depth.
w: That's just NUMBERS.`],
  'portrait.look3': [`f: Somebody ought to tell him. About Mae. But he's not on the phone. He was never one for the phone. He said they'd only put a jack in him.
B: You'd want something he'd recognise. Something with a bit of string. A LOOSE END would do.`],
  'portrait.take': [`O: Desertion!
N: The portrait says nothing. He was always like this at parties.`],
  'portrait.use': [`N: He hugs a picture of a wall. Behind it is a wall. It is one of the others, and it feels awkward.`],
  'portrait.help': [`O: You are hanging slightly to the left.
N: He straightens the portrait. The room had been relying on that.`],
  'hotline.look': [`r: You've reached the HOTLINE. Are you affected by any of the issues in tonight's programme?
O: What are the issues?
r: They haven't said.
O: Then yes.`, `r: If you'd like to talk to somebody, press one. If you'd like to be LISTENED to, that's a different number. I don't think we've got that number.
B: Hm.`],
  'hotline.take': [`O: You know more than you are letting on!
r: Sir, I'm a phone. I only know what I'm told, and I've been told it's private.`],
  'hotline.use': [`N: He hugs the Hotline.
O: OW.
r: Yes. It's in the name.`],
  'hotline.help': [`O: And who do YOU call?
N: The Hotline has never thought about it. It rings itself. It is engaged.`],
  'door.look': [`O: I would like to open up to you.
N: The door would like that too, but it only opens for exits in tears.`],
  'door.look3': [`c: Don't go OUT. We've got everybody IN. Do you know how long it took to get everybody in?`],
  'door.take': [`O: You are ajar!
B: Give it a minute. It's thinking about that one.`],
  'door.use': [`N: He hugs the door. It opens. He is now hugging a doorway, which is easier on the arms.`],
  'door.help': [`O: When one door closes, another opens.
N: It closes. He looks round for the other one. It opens, closes, and opens, looking for it too.`],
  'stairs.look': [`O: Where do you lead?
c: Nowhere. They're for coming down. In a nice dress, usually.
f: There's no upstairs, love. It's six steps and a painting of a landing.
*: sad
N: From above, a PIANO agrees sadly.
O: The man in the wall has moved.`, `B: If there's no upstairs, where does she put the washing?
f: I just leave it on the bottom step. It goes.
B: It GOES?`],
  'stairs.wait': [`c: Not YET, big guy. Nobody goes up those till the last part of the show.`, `c: Those are for LATER. We've got a scene to do first.`],
  'stairs.take': [`O: You have been up to something.
N: They have. It is what they are up to that nobody says.`],
  'stairs.use': [`N: He hugs the stairs, one at a time. The third one creaks. It has not been held since the carpet.`],
  'stairs.help': [`O: Do not look at the whole staircase. Take yourself one step at a time.
N: The stairs take themselves one step at a time. This takes them down to five.`],
  'aud.look': [`O: The weather is very close tonight.
t: ...
O: You see? It has gone still.
B: They're PEOPLE, Osgood. They've got coats on their knees.`, `t: Awwwww.
O: It does that when anyone is sad. I believe it is pressure.
B: You're not even wrong. That's what's so annoying.`],
  'aud.take': [`O: Somebody out there KNOWS something!
N: One of you does.`],
  'aud.use': [`N: He hugs the place where the wall was. From out here, it looks as if he is hugging you. It is best to hold still.`],
  'aud.help': [`O: Do not be afraid. You are only a low front, moving in from the seats.
t: Awwwww.
N: It is the kindest thing anyone has said to them. A small amount of rain falls on row F.`],

  // ---- the confrontation ----
  'found.early': [`c: Hold it, hold it. You can't confront anyone with THAT face. Come and see me. We'll fit you for one.`],
  'found': [`c: Aaaand... CONCERN.
O: Farrah. I found THIS. Under a cushion.
f: Is that... Owen Wells. Is that a LIGHT?
*: gasp
t: GASP.
w: It's not MINE! I'm holding it for a FRIEND!
O: What a coincidence. So am I.
f: Under my own roof. I've only GOT a little roof.
w: Everyone's DOING it, Mum! You don't even know what it's LIKE down there! It's DARK!
*: sad
N: The PIANO has something in its eye.
f: If your father was here he'd... he'd stand there.
w: Well he's NOT here! And you're not my real DEEP!
*: storm
*: aww
t: Ooooooh.
f: Give me that thing. I'm putting it in the bin.
O: Of course.
N: He does not give it to her.
B: Osgood.
O: I am still holding it. For the friend of the friend.
B: Your eyes have gone round.
O: They are round.
B: They've gone ROUNDER.
c: Lovely. Now turn to the lens, big guy, and tell us what we've learned.`],
  'learn.1': [`*: camera
O: Friends. Tonight I learned something. {lesson}.
*: aww
t: Awwwww.
c: That's not... what page is that? That's not on ANY page.
B: And we'll be back after this. I expect we'll have to be.`],

  // ---- a public service announcement ----
  'ad5': [`A: It is TEN O'CLOCK.
A: Do you know where your ELBOWS are?`],
  'ad5.play': [`A: Every night, thousands of elbows go unaccounted for. TAP an elbow to account for it.`],
  'ad5.good': [`A: {n} elbows, safe and accounted for. Sleep well. On your back.`],
  'ad5.bad': [`A: Only {n}. Somewhere out there tonight, an elbow is bending, and it does not know why.`],
  'ad5.out': [`A: This has been a message from the Council for Joints.
O: I have never known where mine were. I assumed they were happy.
B: One of them's a lobster's.`],

  // ---- the back of the set ----
  'act42': [`N: On the other side of the front door there is no street. There is the back of the front of the house. It is held up with sticks.
O: So this is what is behind things!
B: Mind out. There's a CROWD.
O: What sort?
N: There is a sign on them. It says WRONG.
w: What are you doing here? These are my FRIENDS. They're PEERS.
O: He does not mean of his own age, does he.
B: No. They've got the little hats.`],
  'owen.alley': [`w: They said if I sat here long enough I'd be cool. I'm a well. I was cool ALREADY.`, `w: Lord Nose says he's never been asked to leave ANYWHERE.
B: He hasn't been asked to leave here, either. That sign's got a bit missing.`],
  'owen.alley2': [`w: You said NO to them. To their FACES. There's a lot of face on that one.`],
  'lords.look': [`l: Good evening. I am Lord NOSE.
O: Who does?
l: Lord Nose.
O: Then why ask me?
p: And I am Lord ELPUS.
B: Lord 'elp us.
p: Quite. We are PEERS, and this is PRESSURE.
O: What do you want with the boy?
l: We only want him to try a LIGHT. We want YOU to try one. We should like everybody to be holding one, so that nobody asks about ours.
B: You've got to just say NO, Osgood.
O: Know what?
B: Just NO.
O: Just know WHAT, Bev?
*: peers`],
  'peers.squash': [`N: He is pressed, and folded once. It says here that peer pressure is measured in lords per square inch.
B: It's two letters! You've got it in you! I've heard you say it to soap!`],
  'peers.no': [`O: NO!
l: I beg your pardon?
O: NO!
p: He said it to a PEER. To one's face.
l: And one has so much of it.
O: I do not know what I have refused, but it was WONDERFUL. NO! Good evening! NO!
B: That's it. That's all it is. I'm actually quite proud.
l: We shall simply linger, then, until he weakens. We are extremely good at lingering. It is hereditary.`],
  'lords.linger': [`l: Still lingering.
p: One could do this for centuries. One's family has.`],
  'lords.take': [`O: You are a BAD INFLUENCE!
p: Lord Bad-Influence is my cousin. He has the estate next door.`],
  'lords.use': [`N: He hugs two peers at once. They have never been hugged. They have been bowed to, from about there.`],
  'lords.help': [`O: You are above no one, my lords. And no one is above you.
N: They think about this. They try to look down on each other at the same time, and rise.
B: They're FLOATING. You've given them more height.`],
  'nosign.look': [`O: "NO LINGERING. PENALTY: A blank."
B: The word's dropped off. That's why nobody minds it.
O: What word do you suppose it was?
B: I'd have thought that was... I'd have thought that was obvious.`],
  'nosign.done': [`N: NO LINGERING. PENALTY: A FINE. Nobody is lingering. It is a very fine sign.`],
  'nosign.take': [`O: Who are YOU to tell us no?
N: It is a sign. It is all it was ever told.`],
  'nosign.use': [`N: He hugs a post. The post was not expecting anyone.`],
  'nosign.help': [`O: Rules are only walls we have not walked through.
f: DON'T mention walls!
N: She said that from the other side of one.`],
  'fine>nosign': [`O: This says PENALTY, A. And I have a FINE!
B: That's mine. That's what I said when she...
O: And it FITS!
*: fined
l: A FINE? How much?
B: Everything I had, on the day.
p: One does not PAY. One has never paid. One LEAVES.
*: leave4
*: slam THEY WERE FINED
N: The sign gives the word back, with a stamp on it.
B: You could look at that, you know. While you've got it. You could wonder why it comes off so easy.
O: It is very well made, Bev.`],
  'fine.early': [`l: I shouldn't hang that up yet, old chap. One has not finished INFLUENCING anybody.
B: Better go and deal with them first.`],
  'shady.busy': [`h: Not while there's peers about, squire. They never carry change. Come and see me when it's quiet.`],
  'shady.look': [`h: Evening. I'm SHADY.
O: You are a lamp.
h: I'm a lamp with a SHADE. I'm just a bloke who knows a lot of bulbs.
w: Don't, mister. He's got a SIXTY.
h: First one's free. Forty watt. Pearl. It'll just take the edge off the dark.
B: Osgood, you're a MOTH. Osgood. Look at me.
O: I am looking at you, Bev.
N: He is not.
O: It is only a LITTLE light.
B: You've GOT a little light. You're HOLDING one.
O: I shall need both hands.
*: setdown
N: He puts her down. On the ground. By a bin. He has never done that before.
*: aww
t: ...
N: The audience does not say aww. The audience has not got a noise for this.
*: shade`],
  'shady.after': [`N: He walks into it. BONK. He walks into it again. BONK. This goes on until quarter past four.
h: Most people just look at it, squire.
w: Mister? Mister, are you all right?
N: That is the first time anybody has asked anybody that. It took a boy with a bucket.
O: I am FINE.
T: WE ARE NOT.
N: He steps back, to show them how fine he is.
*: bottom`],
  'shady.take': [`O: You are up to no good!
h: I'm up to a HUNDRED, mate, with the right fitting.`],
  'shady.use': [`N: He hugs a lamp. It goes on a little longer than it should.
B: That's enough. That's ENOUGH, Osgood.`],
  'shady.help': [`O: Why hide under that shade? I believe you are very BRIGHT.
h: Nobody ever said that to me. Not at school. Not...
N: He weeps. He is wired to the mains. It is over quite quickly.
h: I'm all right. I'm all right. It's only the ONE fuse.`],
  'track.look': [`O: "LAUGH TRACK. No service this week, out of respect."
N: It is two rails, going away into the dark. If you put your head down you can hear someone chuckling, a very long way off.`, `B: Where does it go?
N: It has never said. People laugh, and then they are somewhere else.`],
  'track.take': [`O: What is so FUNNY?
N: Far away in the dark, somebody tells it what he said.`],
  'track.use': [`N: He lies down and hugs a rail.
B: Get UP. Honestly. That's how a special ENDS.`],
  'track.help': [`O: Do not wait for the joke. Laugh NOW.
N: It does. It has not stopped. It sounds nearer than it was.`],
  'stagedoor.look': [`c: You can't come back in yet! He's not SAVED! You've got to save him, there's a hug at half past!`],
  'stagedoor.take': [`O: You only open one way!
N: It is a door in a play. That is more than most of them do.`],
  'stagedoor.use': [`N: He hugs the back of a door. There is a coat on it. The coat hugs back a bit.`],
  'stagedoor.help': [`O: Do not look back.
N: It is the way back. It has now got nothing to do.`],

  // ---- rock bottom ----
  'bottom.in': [`N: He has hit ROCK BOTTOM. There is a small brass plate that says so.
O: How convenient. I might have gone straight past.
N: All the wells in the world have the same bottom. This is where the WISHES go.`],
  'bottom.mae': [`N: This one is newer. There are hundreds the same. "I wish MAE would come DOWN."
O: Who is May?
N: It is not the month. It has been thrown in every week, for eleven years, by somebody with small handwriting.
O: Four plates. Four stitches. A man in the ceiling, with a piano.
T: GO ON.
O: ...It's gone.
T: YOU NEARLY HAD ONE.`],
  'bottom.out': [`O: I shall keep a PENNY, to remember this by.
*: peel penny
N: He drops it. It does not drop. It stays about where his thoughts are.
O: And yet, down here, I feel that I have learned...`],
  'learn.2': [`O: {lesson}.
N: It echoes. "Learned." "Learned." "Earned." "Urn."
w: Mister? I'm sending the bucket down. The lantern told me how. She's been calling for ages. You didn't answer.
O: Was she? I thought that was the light.
N: It was.`],

  // ---- the intervention ----
  'act43': [`N: The living room. The chairs are in a circle. Everyone has washed.
O: Bev! There you are. You were not where I left you.
B: I was exactly where you left me. I just didn't stay there.
f: Sit down, love. We're all here because we CARE.
O: About Owen. Quite right. Owen, we are all very worried.
w: It's not about ME.
c: It says here, "O. has a problem with LIGHT. O. puts down the lantern. O. hits bottom."
O: You have had a dreadful evening, Owen.
B: Osgood. Who put down the lantern?
O: I did. Why?
N: The audience leans forward. You can hear the seats.
O: OH.
N: Here it comes.
O: You have the wrong SCRIPT! How embarrassing for you all!
t: Awwwww.
f: We've each written you a LETTER.
*: peel letters
O: I have been given an O! It's my favourite!
B: They're INSIDE the...
c: Leave it, leave it. We're two minutes over. Read us the MORAL and we'll freeze on a laugh. Who's got the moral?
f: It's not down here. It's the moral of the STOREY.
c: Which storey?
f: The SECOND one.
*: sad
N: Above them, a PIANO plays four notes, and stops, as if it is listening.
w: Mum. Who's upstairs?
f: Nobody's upstairs. There isn't an upstairs. There's only... there's...
N: She counts on her bucket.`],
  'up.go': [`O: I shall climb them.
c: You can't. They're PAINTED. Past the sixth one it's just a man's idea of a landing.
O: Then I shall climb his idea.`],
  'up.in': [`N: UPSTAIRS. It is dark, and it has not been finished. There is a floor, more or less as far as the lamp.
B: Oh, love.
m: Are you here about the noise?`],

  // ---- upstairs ----
  'mae.look': [`O: You are the man in the wall!
m: I'm MAE. Mae Wells. I went up to fold the laundry. In the first series.
O: And?
m: And that was it. Nobody ever said "Mae, come down." There was just an episode without me, and then another one.
B: How long?
m: They keep leaving washing on the bottom step. So I thought, well. Somebody knows I'm here.
B: ELEVEN YEARS. And nobody asked?
m: They asked where the towels were.
*: sad
N: There is no PIANO this time. She is standing up.`, `m: You get used to it. I'm FINE, really.
N: Bev looks at her for some time. It is one FINE looking at another.`, `m: We may as well.
O: Mae as Wells!
m: Yes. I've had eleven years of that one on my own. You go ahead.`],
  'mae.take': [`O: You LEFT them!
m: I went up the stairs.
O: ...It does look worse from the sofa.`],
  'mae.use': [`N: He hugs her. She has been folded away for eleven years, and it takes a moment to find the edges.
m: You smell of about six animals.
O: Thank you.`],
  'mae.help': [`O: Let me take some of that off your hands.
N: He helps with the folding. Eleven years of towels come down. She thanks him, quite quietly, and starts again.`],
  'piano.look': [`N: There is an old piano. One of the keys is a clothes peg.
O: It was YOU. Every time somebody was sad.
m: You can hear them through the floor. I didn't know what else to do about it. So I played along.
B: You kept them company.
m: Somebody had to. No one's ever asked who it was.
*: asked
O: I asked! I asked if you were a man in a wall!
m: You did. That was really nice.
*: slam UPRIGHT CITIZEN
B: It's an upright. She's... yes. All right. That one can stay.`],
  'piano.done': [`N: The lid is up. There is a tune in it that is not sad. It has not been let out before.`],
  'piano.take': [`O: You have been playing with our EMOTIONS!
m: Just the left hand. I'm not very good.`],
  'piano.use': [`N: He hugs the piano, with all of his arms, on most of the keys. Downstairs, everyone suddenly feels something enormous.`],
  'piano.help': [`O: Cheer up!
N: He plays it something cheerful. Downstairs a very sad moment is ruined, and a man loses his job.`],
  'laundry.look': [`O: You have an entire family here, pressed.
m: That jumper's Dad's. It's just a sheet of plasterboard, with cuffs. There's a LOOSE END. I never liked to pull it.
O: I have been at one for years!
*: peel end`],
  'laundry.look2': [`m: Sheets, towels, sheets. That pile's ones I did twice. For something to do.`],
  'laundry.take': [`O: This is a COVER-UP.
m: That's a duvet.`],
  'laundry.use': [`N: He hugs the washing. It is warm. It is the only thing up here that is.`],
  'laundry.help': [`O: You should not be at the bottom of the pile.
N: He frees the pillowcase at the bottom of the pile. It was the only one who was happy there.`],
  'moral.early': [`m: That's the MORAL. It came with the house. I've been putting my tea on it.
B: Talk to HER first, Osgood. Before the big rock.`],
  'moral.look': [`O: So this is the MORAL of the storey! Bev, I can carry this.
B: It's bigger than you are.
O: Morals should be.
m: I'll walk behind you. In case it slips.
O: That would be a great support.
m: Yes. That's... yes. That's what it's called.
B: And you'll come DOWN, Mae?
m: Is it all right?
B: Nobody's stopping you, love. I don't think anybody ever was.`],
  'end.give': [`m: Hang on. There's a LOOSE END on Dad's jumper. Take it, will you? It's good string. It's been bothering me since the second series.
O: I have been at one for years!
*: peel end`],
  'stairs.down': [`B: Not without her. And not without that rock, I suppose.`],
  'stairs.look4': [`O: I have been up there. It is mostly towels.
B: And a person.
O: And a person.`],
  'cue.look4': [`c: We've got the girl! We've got the tears! Now I need a FATHER. Somebody get him on the phone. Or whatever it is you've got.`],
  'mae.look4': [`m: It's very LIGHT, down here. Has it always had only three walls?`, `m: Everyone keeps asking me things. How I am. If I want a biscuit. I'd forgotten which one of those was hard.`],
  'moral.look4': [`O: "SEE OTHER SIDE." I have. I have seen both of them.
B: That's more than most people do with one.`],
  'moral.take': [`O: You think you are BETTER than us.
N: It is a moral. It does think that.`],
  'moral.use': [`N: He embraces the moral. He does not take it in. His arms are too short.`],
  'moral.help': [`O: You are carrying too much weight.
N: He chips a bit off to help. It is now a loose moral.`],
  'descent.slip': [`N: The moral slips.
m: Got it. I've got it. Other way a bit.`, `N: The moral slips again. They do, if you carry them on your own.
m: Lean on me a bit. That's what I'm for.`, `O: It is heavier than it looks!
m: They all are. Go on. I've got the back.`],
  'home': [`*: mae
N: Six steps. She does them one at a time.
f: ...
w: MAE!
f: Mae? But you were... I left the washing on the... Oh. Oh, my girl. ELEVEN YEARS of towels.
m: I did them in thirds. The way you like.
f: I never ASKED. I thought it just WENT.
*: sad4
t: SOB.
O: It is raining again. In rows.
c: That's it. That's the one. That's every award there is. Now READ THE MORAL!
O: It says, "MORAL: SEE OTHER SIDE."
*: turn
O: It says, "SEE OTHER SIDE."
B: So nobody's got one. We'll have to do it ourselves.
c: Then somebody LEARN something! You! Feathers!`],
  'learn.3': [`*: camera
O: I have learned a great deal. {lesson}.
t: ...
B: You're so close. You're standing right next to it.
f: Somebody should tell her father.
c: He's a WALL. You can't just ring up a WALL.`],

  // ---- calling the wall ----
  'can.make': [`O: This is a CAN. And this end wants tying.
*: knot
O: I have put a KNOT in it.
B: So it's a can. With a knot. It's a CANNOT.
O: You speak in one end, Bev, and somebody listens at the other!
B: Fancy that. Somebody listens at the other.`],
  'can.how': [`O: The string will not go through. It is full of laughing.
B: Empty it on somebody first. Preferably when it's completely wrong.`],
  'can>*': [`N: He opens the tin. Eleven people from 1974 laugh at the {target}, get their breath back, and laugh again.
B: You can't open that at a time like THIS.
O: It was at its best before.
N: The CAN is empty. It holds a little of the sound, the way they do.`],
  'can>farrah': [`N: He opens the tin. Eleven people from 1974 laugh at a woman whose husband has left her.
f: Is that... that's HAROLD. That was my first audience. Oh, he had a lovely laugh.
B: I don't know how that went well. I'd have put money on that.
N: The CAN is empty. It holds a little of the sound, the way they do.`],
  'can>mae': [`N: He opens the tin. Eleven people from 1974 laugh in the dark, a long way above the ceiling.
m: Oh! I remember THEM.
N: She listens until the very last one has stopped.
N: The CAN is empty. It holds a little of the sound, the way they do.`],
  'tin.early': [`N: It is an empty can. The {target} has enough of those.
B: Hang on to that, Osgood. It's for later. There's nothing to do with it yet.`],
  'tin>*': [`N: It is an empty can. The {target} has enough of those. It wants a bit of STRING.
B: A LOOSE END would do it.`],
  'end>*': [`O: I am at a loose end.
B: Tie it to something, then. Something with a hole. Not the {target}.`],
  'cannot.no': [`O: Hello?
N: The {target} is not on the other end. Somebody a long way off is, and wishes someone would ask for him.`],
  'cannot>portrait': [`O: HELLO? Is that the wall?
*: ring4
k: ...Who's this?
O: I am a man holding a can.
k: Is something the matter? Is it the boy?
f: Walter. It's MAE. She's come DOWN.
k: She was UP?
f: You never said, either.
k: I thought you KNEW. I heard the piano. I thought, somebody'll be seeing to that. I'm a wall, Farrah. I hear everything. I just never SAID.
f: Then come home and say it.
k: I CANNOT.
O: That is what it's CALLED!
k: What?
O: The thing you are holding! It's a CANNOT! We have one end and you have the other!
N: There is a long pause. It is the sound of a wall looking at a can.
k: ...I'll get my coat.
*: slam NOW HE CAN
*: wallhome`],
  'penny.no': [`N: He tries to drop the penny. It will not drop.`],
  'stash>*': [`B: Put it away, Osgood.
O: I was only showing the {target}.`],
  'stash>shady': [`h: That's one of mine, that is. Keep it, squire. You look like you'd miss it.`],
  'fine>*': [`B: You can't just put FINE on the {target} and walk off.
O: You do.
B: ...Yes. I know I do.`],
  'letters>*': [`O: Would you like a vowel?
N: The {target} would not.`],

  // ---- the fourth wall ----
  'wall.in': [`k: Budge up. I'm coming in.
N: And that is the end of the programme, from here. There is a wall in the way.
c: I can't SEE! Walter, they can't SEE! It's the best bit!
N: There is a KNOTHOLE. You did not hear that from us.`],
  'wall.farrah': [`k: You've done something with the room.
f: I've had it OPEN. I've had the whole country looking in at my washing-up.
k: I'm sorry, Farrah. I thought if I stood still, that was the same as being there.`],
  'wall.owen': [`w: Are you stopping?
k: I'm a wall, son. Stopping's what I do. How've you BEEN?
w: ...Rubbish.
k: Go on, then. I've got ears.`],
  'wall.mae': [`k: I heard you every night. I liked the one with the peg in it.
m: You could have knocked.
k: I know. I'm a wall. I had one job, and it was knocking.`],
  'wall.bev': [`N: And there, on the arm of the sofa, where nobody is looking, is a small light. It is a good deal smaller than it was.
N: You did look, though.`],
  'wall.ask': [`k: You. Out there. With the eye. I can feel a draught.
k: This next bit's hers. I can stand here, and they can have it to themselves. Or I can step to one side. I'm not going far, either way.`],
  'wall.stay': [`k: Right you are. I'll leave you the hole.
t: Awwwww.`],
  'wall.go': [`k: Go on, then. But you be NICE.
c: We're back! We're BACK! Nobody say anything true till I've got focus!`],

  // ---- the letters ----
  'letters.in': [`O: I have my LETTERS. I shall read them out.
B: Mm.
O: They seem to be in a sort of order. There is one missing.`],
  'letters.e': [`N: He takes the E off FINE. It comes away in his hand. She never had a very good grip on it.
B: ...Oh.
O: What is left is FIN. I have one of those already.`],
  'letters.who': [`O: "WHO ARE YOU?"
O: The great question! I have asked it of kings! I have asked it of soup! WHO, my friends, ARE...
B: That isn't what we wrote.
O: It is all the right letters.
B: It's the FIRST word, Osgood. It's always the first word with you.`],
  'letters.x': [`O: "{word} ARE YOU?"
B: Nearly. It's only three letters. Take your time. I've got... take your time.`, `O: "{word}?" Is that Welsh?
B: No.`, `O: "{word}." It sounds like something falling off a ladder.`],
  'letters.x0': [`O: "{word} AR YOU." It is a pirate!
B: It wants an E. I know where there's one of those.`],
  'letters.how': [`O: "HOW ARE YOU."
N: Nobody moves.
O: That is a strange signature.
B: It's not a signature.
O: Then it is a question.
B: Yes.
O: It is for somebody.
N: There is a small noise.
*: drop4
N: It is a PENNY.
*: slam IT DROPS`],
  'ask.pick': [`O: I am supposed to ASK somebody this.
B: Yes, love.
O: And then what?
B: And then you stop talking. That's the difficult half.`],
  'ask.0': [`O: Universe! HOW ARE YOU?
N: The universe is expanding, and would rather not talk about it.
B: Nearer.`],
  'ask.1': [`O: You. The weather. HOW ARE YOU?
t: ...
N: Nobody has ever asked them. A man in row F takes off his glasses. It has not been a good year.
O: Bev. They are not weather.
B: No.
O: They have coats.
B: Nearer. Much nearer.`],
  'ask.2': [`O: Bev.
B: Yes?
O: HOW ARE YOU?
N: She opens her mouth to say it. But he has got it in his hand, with the end off.
B: ...
B: I'm TIRED, Osgood.
O: ...
B: I've been tired since the toll booth. I'm a little light, and it's a very big dark, and you walk so FAST. You put me down by a BIN.
O: ...
B: And you'll go after any old light there is. Any of them. And I keep thinking, I'm one. I'm right HERE. I'm one of those.
N: He does not say anything. It is agony. You can see it going up and down inside him.
B: That's it. That's all it was.
O: Thank you for telling me.
B: ...Who taught you to say that?
O: Nobody. It was what was left.`],
  'ask.what': [`O: What do I do now?
T: SOMETHING. ANYTHING. A SPEECH.`],

  // ---- and how it ends ----
  'sit.in': [`O: Then we shall not go anywhere.
B: But you'll be in the DARK. You hate it. You're a moth.
O: I shall be in the dark with YOU. It is a different dark.
*: out4
N: She goes out. She has not done that since the bill.
c: What's happening? I've got nothing! It's BLACK! I can't freeze on BLACK!
N: Shh. Do not touch anything. That is all you have to do.`],
  'sit.slip': [`N: You moved. Everybody does.`, `N: A lamp goes by. He looks at it. He puts his claw over his eyes.
O: Sorry. Sorry. I am still here.`, `N: Hands off. She has nearly dropped off.`],
  'end.sit': [`B: ...You still there?
O: Yes.
B: You didn't go after that lamp.
O: Which lamp?
N: There were three.
B: Hm. That was nice, that.
N: She comes back on by herself. It is not a very big light. It seems to be about the right size.`],
  'fix.in': [`O: I know EXACTLY what to do!
B: Oh, love. I only wanted you to...
*: rig
N: He has been up the rigging. He has unscrewed the biggest light in the studio, and he has not looked at it once. He kept his eyes shut. He fell off twice.
O: It is for YOU. It is a thousand watts. I did not even LICK it.
B: You didn't listen to a word I said.
O: I did! You said you were a little light!
N: She looks at him. She looks at the lamp. It is the wrong answer. It is quite a lot of wrong answer. He has carried it a long way.
c: That'll DO! Everyone LAUGH! And FREEZE!
O: Is it cold?
N: Hold still. Do not touch anything. This is how they end.`],
  'fix.slip': [`c: Somebody MOVED! Back in the air, everybody!`, `O: For how long do we...
c: Until the MUSIC stops! Hold it!`, `N: Hands off. They are supposed to be laughing about this for ever.`],
  'end.fix': [`c: And we're CLEAR!
N: Nobody comes down. Then everybody does.
B: It's too bright, you know.
O: I know.
B: I can't walk about with that. I'd be a lighthouse.
O: Then we shall put it down when it gets heavy. And I shall ask again.
B: ...Will you?
O: I have it written down. I have all the letters.`],
  'coda.stay': [`k: That's your lot. Mind your eye.
N: He fills in the hole. It is quite dark out here, now. Behind him, somebody is laying the table for FIVE.
c: Is that it? What do I put on the end?
O: I have three letters left over.
*: fin`],
  'coda.go': [`N: The lights come up on the seats. There are people in them. They look for their coats, and for a moment nobody can think what to say.
t: ...How are you?
t: Oh. You know. How are YOU?
N: It takes them most of the night to leave.
c: What do I put on the end?
O: I have three letters left over.
*: fin`],
  'last4': [`B: So. What did you learn, then?
O: {a}. {b}. And {c}.
B: And?
O: And what?
B: Never mind.
N: They walk. It is some time before anybody says anything.
O: Bev?
B: Mm?
O: How are you?
B: ...Better. Ask me again Thursday.`],
  'next4': [`r: If you have been affected by Osgood Flicker, please stay on the line. You are not alone. There are a lot of you.
N: Behind the set, in the dark, two rails begin to hum.
O: Bev. Somebody is laughing.
B: That's not the audience. They've gone home.
N: Next time: it is coming down the TRACK.`],

  // ---- Osgood on himself, and hints ----
  'hint4.face': [`B: See the Cue Ball first, Osgood. He wants a face off you.`, `B: CONFIDE IN the Cue Ball. That's the one that's a ball.`],
  'hint4.stash': [`B: He said it's usually under the furniture.`, `B: Try confiding in that cushion.`],
  'hint4.show': [`B: Now somebody's got to be shown it. The boy or his mum.`, `B: Pick up the night-light and use it on Farrah. If you can bear to let go of it.`],
  'hint4.lords': [`B: Go and see that wrong crowd. And remember, it's only two letters.`, `B: CONFIDE IN the wrong crowd. Then tap NO, and only NO.`],
  'hint4.sign': [`B: They'd have to go if that sign meant anything. It's got a word missing.`, `B: You've got a word. You had it off me. Put FINE on the sign.`],
  'hint4.shady': [`B: It's just him and us now. I don't like him. I don't like how much you do.`, `B: ...You're going to confide in Shady, aren't you.`],
  'hint4.up': [`B: There's somebody up those stairs. You read it on a coin.`, `B: The stairs, Osgood. Confide in the stairs and keep going.`],
  'hint4.mae': [`B: There's a person here. Start with the person.`, `B: Talk to Mae.`],
  'hint4.moral': [`B: Have a look round, then bring that moral down. And bring HER.`, `B: The moral. It's the big rock with the mug on it.`],
  'hint4.can': [`B: Ring the wall. You'd want a can and a bit of string. That LOOSE END of Mae's is string. There's cans on that shelf.`, `B: Get a can off the shelf, in the canned goods.`],
  'hint4.empty': [`B: That can's still full of laughing. Use it on somebody. It'll be awful.`],
  'hint4.tie': [`B: The LOOSE END is your string. It goes with the empty can.`, `B: Pick up the empty can, and use it on the loose end.`],
  'hint4.call': [`B: He's in the portrait. Try your cannot on that.`],
});
