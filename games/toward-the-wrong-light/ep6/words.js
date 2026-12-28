/* Episode six, "Depth of character", part one: every word in it.
   "X: text" is a spoken line and "*: name" is a stage direction from CUE in play.js.
   O Osgood, B Bev, T Osgood's gut, N the narrator, V Colonel Overview, F Miss Facevalue */
export const NAMES = { O: 'Osgood', B: 'Bev', T: 'Osgood\'s gut', N: 'Narrator', V: 'Colonel Overview', F: 'Miss Facevalue' };
export const ITEMS = {
  bev: { name: 'Bev', look: [`B: Yes?\nO: Nothing. I was only checking.`, `B: I'm a lantern, love. I haven't changed.`] },
  tin: { name: 'Flattery', look: [`N: The tin says FLATTERY. "Gets you everywhere."\nB: Press Flatter. It's the purple one.`] },
};
export const SPOTS = { osgood: 'Osgood', small: 'the small driver', box: 'what he said', lever: 'the lever', fire: 'the fire', cord: 'the whistle', light: 'the front window', colonel: 'Colonel Overview', miss: 'Miss Facevalue', tin: 'the thing between them', moon: 'the moon', mug: 'the mug', house: 'the lighthouse', table: 'the table', scope: 'the telescope', bell: 'the bell', parasol: 'the parasol', bench: 'the bench', sea: 'the sea', boat: 'the mug', coffee: 'the coffee', vanish: 'the buoy', tiny: 'the lighthouse' };

export const LINES = {
  // ---- the engine ----
  'cab.in': [`N: Last time, somebody took the small driver's hat.
O: He is still ASLEEP, Bev.
B: Look at his head. You can see where it was.
N: It could have been anybody. The train went on into the night.
B: Who's driving?
O: ...I had assumed that was being dealt with.
*: lurch
N: Nobody was driving. Nobody was worried about it.
B: I'm worried about it.
N: Nobody was VERY worried about it.
*: boxdown
B: Osgood. That's still there.
O: What is?
B: What he said. It normally goes away.`],
  'small.look': [`N: He was fast asleep. There was a flat bit all the way round his head, about the size of a hat.\nB: Somebody took it off him while he was sleeping. What sort of person does that?\nN: It was hard to say.`, `O: He looks smaller without it.\nB: It was mostly hat.`],
  'small.take': [`B: Leave him. He's not slept for years.`], 'small.help': [`O: Dream BIG, little one!\nN: He dreamed of something slightly larger than usual.`],
  'box.look': [`O: "Somebody has taken his hat."\nB: That's from the end of last week.\nN: It was only a caption. There was no need to look into it.\nB: ...Look INTO it?`, `B: It's paper. It's thick, though. You can't see through it.\nO: Not from HERE.`],
  'box.take': [`N: It was not for taking. It was only for reading.\nB: It's on a bit of string, Osgood. Who puts a voice on a bit of string?`], 'box.help': [`O: You are doing very well. You are extremely LEGIBLE.\nN: Thank you.\nB: Who said that?\nN: Nobody said anything.`],
  'bev>box': [`B: That's it. Hold me up behind it. If there's something in there, I'll show it up.
*: shine
O: There is a HAT in it!
B: There is, isn't there.
N: It was a trick of the light.
B: I AM the light, love. I don't do tricks.
N: At that moment, the train stopped.
*: halt
B: Nobody touched anything!
N: Nobody touched anything. And everybody got off.
*: getoff`],
  'lever.look': [`N: The lever said STOP. The train had not been reading it.`], 'lever.take': [`O: I would only make it worse.\nB: That's the most sensible thing you've ever said.`], 'lever.help': [`O: You have done your best.\nN: It had not. It was a lever.`],
  'fire.look': [`N: The fire was low. It was thinking about going out.`], 'fire.take': [`B: No.`], 'fire.help': [`O: You are a very warm person.\nN: The fire went a bit pink.`],
  'cord.look': [`N: The whistle cord. The label says FOR ATTENTION.`], 'cord.take': [`*: toot\nN: Somebody, somewhere, looked round.\nB: There he goes again. "Somebody."`], 'cord.help': [`O: You are allowed to be LOUD.\n*: toot`],
  'light.look': [`O: I can see something, Bev! It is flat and shiny and it goes on for ever!\nB: That's the sea. We're running out of railway.`], 'light.take': [`N: He could not take the window. It was holding the outside out.`], 'light.help': [`O: You must be very tired of being looked through.`],

  // ---- the view ----
  'view.in': [`N: They had arrived at a view. It was a long way off, which is where views are kept.
O: BEV. The MOON.
B: I can see it. It's miles away.
O: But it is right THERE.
N: A small parasol opened over the lantern.
*: parasol
B: Who did that?
N: Nobody. It just opened.
*: wink
B: Did you see that? That lighthouse went off and on again. There's somebody IN there.
N: There was nobody in the lighthouse.
B: And I bet he's wearing a hat.`],
  'osgood.look': [`O: I have looked at myself from every ANGLE.\nB: And?\nO: There is one I would like to go back to.`, `O: I am very DEEP, Bev.\nB: You're about eighteen inches.`, `T: I AM ON THE INSIDE. I GET NO VIEW AT ALL.`],
  'osgood.take': [`O: I will take myself SERIOUSLY.\nB: Somebody's got to go first.`, `N: He took himself to one side. It was the left one.`], 'osgood.help': [`O: I am here for you, Osgood.\nO: Thank you, Osgood.\nB: Don't encourage him.`, `O: I believe in ME.\nT: I HAVE SEEN THE EVIDENCE.`],
  'colonel.look': [`N: He was standing on a very high point of view. He had not come down from it in years.\nV: From up HERE, sir, one sees the WHOLE thing! Look! LOOK!\n*: above\nV: It is a CIRCLE! Any fool can see that!\nF: Well, I can't.\n*: back`, `V: One gets a sense of PERSPECTIVE up here! And a nest!`], 'miss.look': [`N: She was standing on a very plain point of view.\nF: I take things at face value. Look for yourself.\n*: beside\nF: Four corners. That's a SQUARE.\nV: Poppycock!\n*: back`, `F: What you see is what you get.\nN: She turned to say this, and for a moment there was hardly any of her.`],
  'colonel.look2': [`V: It's a SQUARE, sir! I've always SAID so!`], 'miss.look2': [`F: It's a circle. I'd have said if anybody had asked.`], 'colonel.take': [`V: I shall NOT come down, sir! I have a POSITION!`], 'miss.take': [`F: You can take me as you find me.\nO: I found you here.\nF: Then leave me here.`],
  'swap': [`O: My friends! You must each see it from the OTHER's point of view!
B: ...That's actually not bad.
O: I will HELP them.
B: Oh, no.
*: swap
V: Good HEAVENS. It's a SQUARE!
F: It's a CIRCLE! It's been a circle all this time!
V: You SAID it was a SQUARE!
F: And YOU said it was a CIRCLE!
B: Well. They're happy.
N: Neither of them looked at the thing itself again that evening.`], 'swap.after': [`B: You've helped them enough. Look, nobody's watching the tin.`],
  'tin.look': [`N: It stood between them. They had been discussing it since Easter.\nV: CIRCLE!\nF: Square.\nO: It is a TIN.\nV: Nobody ASKED you, sir!\nF: You haven't even got a point of view.`], 'tin.look2': [`O: Nobody is looking at it any more, Bev.\nB: Then have it. Quick.`], 'tin.take0': [`V: UNHAND it, sir! We haven't AGREED what it is!\nF: It's the only thing we've got in common.\nB: They'll not let go of it while they can both see it like that.`], 'tin.help': [`O: Do not let them put you in a BOX.\nB: It's a tin.`],
  'tin.take': [`*: gettin\nN: On the lid, it said FLATTERY. Under that, it said "Gets you everywhere."\nO: EVERYWHERE, Bev!\nB: Well, go on, then. You want to get to that moon. Say something nice to the view.`],
  'moon.look': [`O: Look at her, Bev. Fast asleep.\nB: She's got no idea about you.`], 'moon.take': [`O: I cannot REACH!\nB: No. It's a quarter of a million miles.\nO: It is only my arm that is wrong. The moon is FINE.`], 'moon.take2': [`B: That's what the Flatter button's for. Flatter the view, and then drag her where you want her.`], 'moon.help': [`O: You do not have to follow me EVERYWHERE, you know.\nN: The moon had always been told it only looked that way.`], 'moon.got': [`O: I am going to sit next to her for ever.\nB: You've a hat to find.`],
  'mug.look': [`N: Somebody had left half a mug of coffee.\nB: How do you know it was somebody?\nN: ...It was a figure of speech.`], 'mug.take': [`O: It is only a small mug.\nB: From here it is.`], 'mug.help': [`O: Do you want to talk about being half empty?`],
  'house.look': [`N: There was nobody in the lighthouse.\nB: Then who's drawing the curtains?`], 'house.take': [`O: It is too far away!\nB: That's what we need a boat for.`], 'house.help': [`O: SHINE, my friend!\nN: The lighthouse went off, so as not to be noticed.`],
  'table.look': [`B: Table for two. There's a card on it. "Reserved."\nO: Who for?\nB: The moon, the way you're going.`], 'table.take': [`N: It was one of those tables that wobbles. It would rather not be moved.`], 'table.help': [`O: Everybody leans on you. Who do YOU lean on?\nN: One leg was a bit short. It had never liked to say.`],
  'scope.look': [`N: He looked through the telescope. The lighthouse was much closer. He put out his hand, and it was not.\nO: It is a very DISAPPOINTING machine.`], 'scope.take': [`N: It was bolted down. People get carried away with a view.`], 'scope.help': [`O: You must try to see what is right in FRONT of you.`],
  'bell.look': [`N: A small brass bell, for ringing at high tide.\nB: It's not high tide.\nN: No. It would have rung.`], 'bell.take': [`B: Leave it. That's for the tide.`], 'bell.help': [`O: You will get your moment.\nN: It would, as it happens.\nB: What's that supposed to mean?`],
  'parasol.look': [`O: It opened all by ITSELF.\nB: Things don't, though, do they?`], 'parasol.take': [`B: Leave it. I like it. Nobody's ever put anything over me before.`], 'parasol.help': [`O: You are a very SUPPORTIVE object.`],
  'bench.look': [`N: A bench. There was a small plaque. "In memory of sitting here."`], 'bench.take': [`N: It was far too heavy to move. Remember that.\nB: Why?\nN: No reason.`], 'bench.help': [`O: You are always THERE for people.\nN: It was. Mostly it was there.`],
  'sea.look': [`O: It is a long way DOWN, Bev.\nB: Tide's out.\nO: Out WHERE?\nB: You'd have to ask the moon.`], 'sea.look2': [`N: The sea had come right up to the terrace. It had never been this close to a scone.`], 'sea.take': [`O: I will take SOME of it.\nB: It'll only go flat.`], 'sea.help': [`O: You are very DEEP.\nN: It said nothing. It had heard that before.`],

  // ---- flattering it ----
  'flat.first': [`O: You are a BEAUTIFUL view. You have lovely HILLS. I could look at you all day.
*: flat
N: The view was very flattered.
B: It's gone FLAT, Osgood. Look at it. Nothing's further away than anything else.
O: Then I can reach EVERYTHING!
B: Even the music's gone flat.
N: He was not supposed to be able to do that.`],
  'moon.near': [`*: tide
O: I HAVE her, Bev! She was never far away! She was only SMALL, a long way off!
B: Osgood. What does the moon do?
O: She SHINES!
B: What else?
N: The sea came up to see where the moon had gone.
*: ring
B: That. She does that.
O: Who rang the bell?
N: Nobody.`],
  'moon.sea': [`N: The moon bobbed about, and went back up where it was.\n*: moonback\nB: Put her somewhere we can keep an eye on her. There's a table.`],
  'mug.sea0': [`B: That's a mug you could sail in. I never thought I'd say that.\nO: Then let us SAIL!\nB: It's forty feet down there. We need the sea up HERE.`], 'mug.sea': [`*: dock\nN: The mug came in on the tide. It had cooled down a bit.\nB: That's a mug you could sail in. I never thought I'd say that.`], 'mug.land': [`B: That's a mug on the floor, love.\nO: It was a FAILED EXPERIMENT.\nB: It wants to be out on the water. It'd be a lot bigger, out there.`],
  'house.near': [`O: I have brought it to US!\nB: It's the right distance and the wrong size.\nO: HELLO IN THERE!\nN: Nobody was in. And the lighthouse was a long way off again.\n*: houseback\nB: Did you see that? He SAID it, and it went.`], 'house.sea': [`N: The lighthouse went back to where it was. It was very attached to its rock.\n*: houseback`],
  'flat.nothing': [`N: Nothing had been moved. Everything went back to being as deep as it was.`], 'flat.sky': [`B: There's nothing there but sky. Put it down ON something.`],
  'boat.look': [`O: It is a fine VESSEL.\nB: It's got "World's Best Grandad" on it.\nO: Then we are in good HANDS.`], 'boat.help': [`O: I name this ship... Mug.`],
  'boat.take': [`O: All ABOARD!
N: But it was too far to step.
*: benchmove
N: And then a bench came along.
B: ...That was too heavy to move. You SAID.
O: What a THOUGHTFUL bench.
*: sail`],

  // ---- the bay ----
  'bay.in': [`N: They sailed for hours.
B: It's been four minutes.
O: I can SEE it, Bev! It is getting...
B: It's not getting any bigger.
O: It is exactly the size it WAS!
N: It was a very long way. They might as well go home.
B: He's really not keen, is he?`],
  'house.look3': [`O: It is the size of my THUMB.\nB: Which thumb?\nO: ...I would have to check.`], 'house.take3': [`O: I am PADDLING, Bev!\nB: You're stirring. That's coffee.\nO: It never gets any CLOSER!\nB: Then stop trying to get closer. Flatter it.`], 'house.help3': [`O: Come to US! Do not be SHY!\nN: It was a lighthouse. It was not shy. It just had nothing to say.`],
  'coffee.look': [`N: It was lukewarm, and up to his knees.`], 'coffee.take': [`T: I WILL BE UP ALL NIGHT.`], 'coffee.help': [`O: You are STRONG.\nB: It's instant.`], 'vanish.look': [`N: A buoy. The sign on it says VANISHING POINT.\nB: What happens there?\nN: Nobody has ever come back and said.`], 'vanish.take': [`O: I will just...\nB: Don't. You'll vanish.`], 'vanish.help': [`O: I SEE you, my friend.\nN: That was the nicest thing anybody had ever said to it.`],
  'bay.flat': [`O: You are the finest lighthouse I have ever been unable to reach.\n*: flat\nB: Right. It's not far away now. It's just there. Put us next to it.`], 'bay.miss': [`B: It's got to be TOUCHING us. Drag the lighthouse to the mug, or drag us to the lighthouse.`], 'bay.moved': [`B: We've moved. We've not got to it, though. It has to be touching.`],
  'giant': [`*: giant
O: Bev. We are ENORMOUS.
B: Or it's tiny.
O: I prefer mine.
N: There was STILL nobody in the lighthouse.
B: You'd say that, wouldn't you?`],
  'tiny.look': [`O: There is a very small door.\n*: knock\nN: There was no answer.\nB: That WAS an answer.`, `B: That top bit looks loose. It's like a biscuit tin.`], 'tiny.help': [`O: Do not be FRIGHTENED! I am only LARGE!`],
  'tiny.take': [`N: The top did not come off.
*: lid
O: It comes OFF!
N: ...There was nobody inside.
B: There's a hat.
O: It is sitting on a DOT.
B: That's not a dot. That's a full stop.
N: ...
B: It's HIM, Osgood. It's the one who does the talking.
O: The VOICE? I thought that was my THOUGHTS.
B: No, love. There'd be less of it.
N: Somebody took the hat. That was true. It was the truest thing I ever said.
B: You took it off a sleeping child.
N: I wanted to be somebody. I thought it would help to have something to put a hat on.
O: My poor friend! Let me HELP you!
B: Osgood, wait...
N: And then the view went flat.
*: hisflat`],
  'his.in': [`O: I did not say anything NICE!
B: No. HE did it. Say something deep. Quick.`],
  'his.1': [`O: The sea is only RAIN that has settled down!\nN: It was not deep enough.\nB: Deeper!`],
  'his.2': [`O: If you are not yourself... who is LOOKING AFTER you?
N: ...
N: That was quite deep.
B: Go on, then. Let us out.
N: It was not deep enough.
B: Osgood. He's not telling us what happens. It happens because he SAYS it.
O: Then what does he say NEXT?
N: He turned the page.
*: page`],

  // ---- hints ----
  'hint.a': [`B: He said SOMEBODY took it, and what he said is still hanging there. LOOK at it.`, `B: It's only paper. Pick me up, down there with your things, and use me on it.`], 'hint.a2': [`B: There's something behind that paper. Pick me up, and hold me against it.`],
  'hint.b': [`B: They'll never let go of that tin while they each think they're right. HELP them see the other side.`, `B: Press Help, then the Colonel. I can't believe I'm saying that.`], 'hint.b2': [`B: Nobody's watching that tin now. TAKE it.`],
  'hint.c': [`B: You want the moon, don't you? FLATTER the view. Then drag her down to the table.`], 'hint.c2': [`B: We need something to sail in. That mug would be a lot bigger if it was out at sea. Press FLATTER, then drag it out there.`], 'hint.d': [`B: There's our boat. TAKE it.`],
  'hint.f': [`B: Drag things about. Whatever you put down ends up as far away as the thing it's touching.\nB: Then say something deep, and it all goes back to normal. More or less.`],
  'hint.e': [`B: We'll never get there by sailing. FLATTER it.`], 'hint.e2': [`B: Drag the lighthouse over to us, so it's touching the mug. Then say something deep.`], 'hint.g': [`B: That top's loose. TAKE the lighthouse.`],
};
export const FLATTER = [`O: You are looking very WELL.`, `O: I have seen other views. They were nothing.`, `O: Have you done something with your HORIZON?`, `O: You do not look a DAY over the sea.`, `O: What a remarkable sense of SPACE you have.`];
export const DEEP = [`O: A door is only a wall that has been asked nicely.`, `O: Every ladder is two ladders. It depends on your mood.`, `O: You cannot be late for somewhere you have never heard of.`, `O: If you are in a chair, what is the chair in?`, `O: The future is only the past, seen from behind.`, `O: Nobody has ever met the inside of a potato.`];
export const GENERIC = { look: [`O: Fascinating.\nB: You're not looking at it.`], take: [`O: I would not know where to put it.`, `B: Leave it.`], help: [`O: You are doing very WELL.\nN: It had been fine until then.`], use: [`B: No. Try something else.`, `N: Nothing happened. I should know.`, `O: They do not seem to get on.`] };
