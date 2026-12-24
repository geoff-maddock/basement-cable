// Every word in the game lives here, so it can be edited without touching the code.
// Each entry is a list of conversations. The game plays the next one each time, then loops.
// O Osgood, B Bev, D Dennis, M Maureen, V vending machine, H hand dryer,
// G the Grandfather Clause, A the advert announcer, T Osgood's gut, N narration.
// A line that starts with * is a stage direction: it plays an animation from game.js.
// Words in CAPITALS are usually a figure of speech you can pick up with Take.
const NAMES = { O: 'Osgood', B: 'Bev', D: 'Dennis', M: 'Maureen', V: 'Vending machine', H: 'Hand dryer', G: 'The Grandfather Clause', A: 'Announcer', T: 'Osgood\'s gut', N: '' };

const THINGS = {
  dennis: 'Dennis', feet: 'cold feet', vows: 'wedding vows', machine: 'vending machine', coin: 'refund coin',
  dryer: 'hand dryer', lamp: 'streetlight', sign: 'road sign', bin: 'litter bin', maureen: 'Maureen',
  printer: 'receipt printer', logbook: 'logbook', barrier: 'barrier', moon: 'moon', phone: 'payphone', osgood: 'Osgood', gag: 'running gag', clause: 'Grandfather Clause', road: 'road to Lower Ample'
};
const ITEMS = {
  cert: { name: 'Certificate', look: ['O: My Guide certificate. I awarded it to myself after a short interview.\nB: He nearly did not get it.'] },
  bev: { name: 'Bev', look: ['B: Do not look directly at me.\nO: I have never looked at anything else.\nB: That is the problem, medically.'] },
  feet: { name: 'Cold feet', look: ['O: A pair of cold feet, freely given.\nB: You are holding a figure of speech.\nO: And it is freezing my fingers.'] },
  vows: { name: 'Wedding vows', look: ['O: "I promise to love you in sickness, in health, and in the event of a partial refund."\nB: Long, thin and nobody read to the end. It is basically a till roll.'] },
  lighthead: { name: 'Light head', look: ['O: The streetlight was light-headed, so I took the light head.\nB: It keeps drifting upward. It wants a better job.'] },
  hotair: { name: 'Hot air', look: ['O: An armful of hot air.\nB: You brought your own from home, but sure.'] },
  herring: { name: 'Red herring', look: ['O: A red herring. Somebody wants me off the scent.\nB: Nothing about that fish is off the scent.'] },
  gag: { name: 'Running gag', look: ['N: It is still running. It is just doing it in his hand.\nB: You could gag something with that. I have a list. It has one gut on it.'] },
  ring: { name: 'A ring', look: ['O: Dennis said he would give someone a ring. It goes "ding".\nB: So it is that sort of ring.'] },
  coin: { name: 'Refund coin', look: ['O: One side says REFUND. The other side says NO REFUNDS.\nB: Finally, a balanced philosophy.'] },
  receipt: { name: 'Receipt', look: ['O: "Received: one (1) thing you would miss."\nB: On the back it says "till death do us part, or thirty days".'] }
};

const LINES = {
  intro: ['N: Exit 0. The only exit before the exits start.\nO: Bev, do you feel it? Something is guiding me.\nB: You are three animals in a vest. Something is always guiding you.\nT: LEFT. NO. SOUP.\nO: My gut agrees. Beyond that barrier lies Lower Ample, a town in need.\nB: Of what?\nO: Of me, Bev. They have not said so. That is how I know.'],

  'dennis.talk': ['O: Friend, I sense you are at a crossroads.\nD: It\'s a car park.\nO: Every car park is a crossroads that gave up.\nB: Don\'t write that down. He\'ll want it on a mug.\nD: I was meant to get married today. I got cold feet.\n*: feet\nN: A pair of COLD FEET lands on the kerb. Nobody is comfortable with this.\nT: DIBS.'],
  'dennis.look': ['D: She was perfect. The venue was perfect. There was a swan.\nB: What happened to the swan?\nD: It said "I do".', 'D: Do you think I made a mistake?\nO: A mistake is just a decision wearing its shoes on the wrong hands.\nB: He means yes.', 'D: The tuxedo is due back at nine.\nO: Aren\'t we all.'],
  'dennis.help': ['O: Marriage is simply two people agreeing on a thermostat. Tell me, who here has offered you warmth?\n*: dryerOn\nN: In the washroom, the hand dryer switches on.\nB: No.\nD: It does come on whenever I\'m near.\nB: It does that for everyone, Dennis.\nO: And yet he is the one who stayed for the full cycle.\n*: elope\nN: Dennis runs inside, dropping eleven feet of handwritten VOWS.\nB: Forty-two seconds. A personal best.\nO: You\'re keeping count of the souls I\'ve helped?\nB: I\'m keeping count of something.\nN: On the far hill, an eye opens. It was probably always there.'],
  'dennis.wed': ['D: We\'re taking it slowly. Three minutes at a time.\nH: WHOOOOOSH.\nD: He\'s full of HOT AIR, but it\'s good hot air. I ought to give him A RING.', 'D: His family is very supportive. They\'re mostly in hotels.', 'D: We had our first argument. It was about paper towels.'],
  'dennis.help2': ['O: How is married life?\nD: Warm. Loud. I have no moisture left in my body.\nO: Another soul, thoroughly dried.\nB: I\'m putting that in the ledger exactly as you said it.'],
  'dennis.take': ['O: Come with me, friend.\nD: Is there room?\nB: There is not.', 'B: You cannot collect people.\nO: I collected you.\nB: You shoplifted me.'],
  'dennis.use': ['O: I would never use a person.\nB: He asks first. It\'s worse.'],

  'feet.look': ['O: They are so very cold.\nB: They are so very separate.'],
  'feet.take': ['O: I shall carry this burden for you.\nD: Oh. Actually, that\'s much better.\nB: You\'ve taken a man\'s doubt and put it in your pocket.\nO: It is numbing my hip.'],
  'feet.use': ['O: I put my own feet beside them, for company.\nN: They shuffle away slightly.'],
  'feet.help': ['O: Little feet, be not afraid.\nN: The feet get colder. Frost forms on the kerb.\nB: You gave the anxiety anxiety.'],

  'vows.look': ['B: Eleven feet, single spaced. There\'s a footnote about the swan.'],
  'vows.take': ['O: Words of eternal devotion, abandoned on tarmac.\nB: Handy width, though.'],
  'vows.use': ['O: I do.\nB: You don\'t.'],
  'vows.help': ['O: I shall improve them. "Dearly beloved, consider the moth."\nB: Every time. Every single time, the moth.'],

  'machine.look': ['V: PLEASE. I AM SO WARM.\nO: It is feverish.\nB: Its fan is broken. There\'s a coin stuck in it, too.', 'V: ALL MY CHOCOLATE HAS BECOME ONE CHOCOLATE.\nO: Unity.\nB: Overheating.', 'N: The display reads SOLD OUT, EMOTIONALLY.'],
  'machine.look2': ['V: I FEEL WONDERFUL. I FEEL LIKE A FRIDGE. ONE DAY I COULD BE A FRIDGE MAGNATE.\nB: You would need some sort of certificate.', 'V: B4 IS CRISPS. B5 IS ALSO CRISPS. I CONTAIN MULTIPLE CRISPS.'],
  'machine.take': ['O: I cannot lift it.\nV: MANY HAVE SAID SO. IT HURTS EACH TIME.'],
  'machine.use': ['O: I press B4.\nV: B4 WHAT?\nO: Before I knew myself.\nB: I hate it here.', 'N: He presses every button. A light comes on that has never come on before. It goes off again.'],
  'machine.help': ['O: You give and give. When did someone last put something into you?\nV: TUESDAY. FORTY PENCE.\nO: I mean love.\nV: OH NO.\n*: go\nN: The vending machine begins to weep orange soda.\nB: It was only hot before.'],
  'machine.help2': ['O: Let it out, friend.\nV: IT IS MOSTLY OUT.', 'O: What would your inner fridge say?\nV: HMMMMMMMMMMM.\nB: That\'s the compressor.'],
  'feet>machine': ['O: Take these cold feet, and be at peace.\nT: THOSE WERE GOING TO BE OURS.\n*: frost\nN: He slides them into the slot. Frost blooms across the glass.\nV: OH. OH, THAT IS LOVELY. I NO LONGER WISH TO COMMIT TO ANYTHING.\n*: coin\nN: Clunk. A REFUND COIN drops into the tray.\nB: You fixed something. On purpose. I need a moment.'],

  'coin.look': ['B: A coin in the tray. Take it before he finds a meaning in it.'],
  'coin.take': ['O: The universe provides.\nB: That was a machine. I watched it.'],
  'coin.use': ['O: I would need to be holding it.\nB: He\'s right. Note the time.'],
  'coin.help': ['O: Be free, little coin.\nN: The coin does not move. It is a coin.'],

  'dryer.look': ['T: IT BREATHES OUT BUT NEVER IN.\nB: Do not make this frightening.', 'H: ...\nO: He is shy.\nB: He is a hand dryer.', 'N: A sticker reads: SHAKE HANDS, THEN PLACE UNDER WARMTH. Someone has written "same" beneath it.'],
  'dryer.look2': ['H: WHOOOOSH.\nD: He\'s in a good mood today.'],
  'dryer.take': ['O: He is bolted to the wall.\nB: And yet he has a better social life than you.'],
  'dryer.use': ['*: blast\nO: My wings! I am magnificent!\nT: I SWALLOWED A MOTH. WAS THAT US?\nB: You are inside out.'],
  'dryer.help': ['O: Friend, you roar at everyone who reaches for you. Why?\nH: WHOOOOSH.\nO: He says it is all he knows.\nN: The dryer\'s setting has moved from WARM to YEARNING.'],

  'lamp.look': ['O: The Light.\nB: A light.\nO: It hums my name.\nB: It hums sixty hertz.', 'O: I have been burned by 41 lamps, Bev.\nB: Forty-two if you count me.\nO: You were an accident.\nB: So is everything you do.'],
  'lamp.take': ['O: I reach for it with my whole being.\nB: Your whole being is about two metres short.'],
  'lamp.use': ['N: He leans on the lamp post in a mysterious way. No one is present to find it mysterious.'],
  'lamp.help': ['O: You have shone alone for so long. Let me hold you.\n*: bonk\nN: Bonk.\n*: go\nN: The streetlight begins to flicker. It feels LIGHT-HEADED.\nB: Forty-two.'],
  'lamp.help2': ['O: One more try.\n*: bonk\nN: Bonk.\nB: That\'s not help. That\'s just your evening.'],

  'sign.look': ['O: "Exit 0. Lower Ample, 3 miles." Zero. The number of the infinite.\nB: That\'s eight, on its side.\nO: Then we must lie down.'],
  'sign.look2': ['O: It points upward now.\nB: You have sent an entire motorway to heaven.'],
  'sign.take': ['B: Put the motorway down.'],
  'sign.use': ['O: I follow the arrow with my eyes. Then with my heart.\nB: Try the feet, eventually.'],
  'sign.help': ['O: Poor sign. Always telling others where to go. Where do YOU want to go?\n*: go\nN: The sign creaks round and points straight up.\nB: Someone will follow that, you know.\nO: I hope so.'],

  'bin.look': ['O: So many things let go of.\nB: Eleven leaflets. All yours. You were here before?\nO: I would remember.\nB: Would you.'],
  'bin.take': ['O: I take a leaflet. "Lost? I can help. O. Flicker."\nB: Put it back. It\'s evidence.'],
  'bin.use': ['O: I place my doubts in the bin.\nB: That was a sandwich.'],
  'bin.help': ['O: You need not hold on to all this.\n*: go\nN: He tips the bin over. Now it is everyone\'s.\nB: Community outreach.'],
  'bin.help2': ['O: Still holding on?\nB: It\'s on its side, Osgood. It\'s holding nothing.'],

  'maureen.talk': ['M: Toll.\nO: We come seeking passage and, if I may, inner...\nM: Toll is one thing you\'d miss.\nO: Miss?\nM: Not money. People don\'t miss money, they only wonder where it went.\nB: And if someone wanted the thing back?\nM: Coin and a receipt. Printer\'s out of paper, though. Has been since the romance went out of the job.'],
  'maureen.look': ['M: One thing you\'d miss. Coin and receipt to get it back. I don\'t make the rules, I just enjoy them.', 'O: Do you ever wonder what lies beyond the barrier?\nM: I live there.', 'M: Man paid with his sense of smell once. Never came back for it. It\'s in the drawer.'],
  'maureen.look2': ['M: I miss the old barrier. It went up like it meant it.', 'M: I miss the sea. I never liked the sea. What have you done to me?', 'M: I miss Tuesday. Not any particular one.'],
  'maureen.take': ['O: Come away from all this.\nM: I finish at six.'],
  'maureen.use': ['M: Hands off the glass.'],
  'maureen.help': ['O: You take what others would miss. But what do you miss, Maureen?\nM: Nothing. That\'s why they gave me the job.\nO: Look deeper.\nM: ...\n*: go\nM: My sister. Soup. The sea. Oh no. There\'s loads.\nB: She was the one stable person at this exit.'],
  'maureen.help2': ['O: What else do you miss?\nM: About ten minutes ago.'],
  'cert>maureen': ['M: Would you miss this?\nO: Deeply.\nM: You\'ve got a stack of them in your vest.\nB: It\'s spelled two different ways on that one.', 'M: Still no.'],
  'feet>maureen': ['M: Those are somebody else\'s doubts. I can\'t take second-hand.'],
  'vows>maureen': ['M: Not yours to miss. Decent paper, though. Better than what the printer never has.'],
  'coin.early': ['M: That buys something back. You\'ve not given me anything yet.'],
  'receipt.early': ['M: Lovely receipt. Now all you need is a regret.'],
  'bev>maureen.no': ['O: There is one thing I would miss.\nB: Osgood. Look at me. Not without a way back.\nM: Coin and receipt, love.\nB: Coin AND receipt. Then we\'ll talk.'],
  'bev>maureen': ['O: There is one thing I would miss.\nB: You have the coin?\nO: Yes.\nB: You have the receipt?\nO: I have the receipt.\nB: You will remember to come back for me.\nO: Bev. I have never forgotten anything important.\nB: What\'s my surname?\nM: That\'ll do nicely.\n*: drawer\nN: Maureen puts Bev in the drawer. The world goes out.'],

  'printer.look': ['N: The receipt printer blinks NO PAPER. It wants something long, thin and wordy.'],
  'printer.look2': ['B: It\'s printing on wedding vows. That receipt is technically a marriage.'],
  'printer.take': ['M: That stays on the counter.'],
  'printer.use': ['N: It whirrs, hungrily, at nothing.'],
  'printer.help': ['O: You have so much to say and nothing to say it on. I too was once blocked.\nN: The printer prints a very small, blank sob.'],
  'vows>printer': ['O: Let these vows be read at last.\n*: print\nN: The printer swallows eleven feet of devotion and hums.\nM: Well. The romance is back.\nN: A valid RECEIPT curls out.'],
  'receipt.look': ['B: One valid receipt. Take it.'],
  'receipt.take': ['O: Proof!\nB: Of purchase.\nO: Of purpose.'],

  'logbook.look': ['O: "Flicker, O., and lantern. Paid in full." Dated tomorrow.\nM: You came through already. Or you will.\nO: Bev, this looks like your handwriting.\nB: I\'m a lantern. I don\'t have hands.\nO: And yet there is a small scorch mark by the signature.\nB: Look, a vending machine.', 'O: About that logbook, Bev.\nB: About that vending machine, Osgood.'],
  'logbook.take': ['M: That stays on the counter as well.'],
  'logbook.use': ['O: I sign it.\nM: You\'ve signed the coffee rota.'],
  'logbook.help': ['O: I shall add an uplifting thought to each entry.\nM: That is a legal document.\nO: Not any more.'],

  'barrier.look': ['O: What is a barrier but a door lying down?\nB: A barrier.'],
  'barrier.take': ['O: It will not come.\nB: That\'s its whole thing.'],
  'barrier.use': ['O: I push. It pushes back. We respect each other.'],
  'barrier.help': ['O: You are allowed to be open.\n*: go\nN: The barrier considers this, and lowers another inch.\nB: You\'ve made it defensive.'],
  'barrier.up': ['O: See how it rises!\nB: She pressed a button.'],

  'moon.look': ['O: The oldest lamp of all.\nB: That one\'s a reflection. You\'d be hugging a rock.', 'O: Does the moon follow us, Bev?\nB: Something does.'],
  'moon.take': ['O: One day.\nB: Please pick a different day.'],
  'moon.use': ['O: I use the moon to feel small.\nB: You could use a mirror from further away.'],
  'moon.help': ['O: Moon! You are enough!\n*: go\nN: The moon edges behind a cloud.\nB: You\'ve embarrassed the moon.'],

  'road.look': ['O: Lower Ample. Three miles, and one barrier.'],
  'road.no': ['M: Toll.\nO: But the road calls.\nM: It can leave a message.'],
  'road.help': ['O: Road, you are always being walked on.\nN: The road says nothing. It is professional.'],

  'dark.any': ['O: Hello? I cannot find it. I cannot find anything.', 'O: Usually someone says something here.\nT: I COULD.\nO: Please do not.', 'T: ASK ME WHERE THE CLAW CAME FROM.\nO: It was given to me.\nT: WAS IT.', 'N: There is only the one light now, and it is not Bev\'s.\nO: You are still there, though. Aren\'t you?', 'O: If I follow you, will you take me to Maureen?'],
  'dark.bev': ['N: Nobody answers.', 'N: The space where a sigh would go.', 'O: She would say "coin and receipt". In that voice.'],
  'dark.first': ['O: Bev?\nN: Nothing.\nT: SHE IS GONE. NOW IT IS JUST US. AND ALL OF THEM.\nO: All of whom?\nT: DO NOT COUNT THE EYES.'],
  'refund.coin': ['M: That\'s the coin. And the receipt?'],
  'refund.receipt': ['M: That\'s the receipt. And the coin?'],
  'refund.done': ['M: Coin. Receipt. One lantern, slightly judgemental.\n*: refund\nB: Eleven seconds.\nO: It felt like a year. My gut told me things.\nT: I TOLD HIM THINGS.\nB: You talked to it, didn\'t you? In the dark.\nO: To what?\nB: Nothing. Nobody. Look, the barrier.\n*: lift\nN: The barrier lifts. The road to Lower Ample is open.'],
  'refund.memory': ['M: By the way. I watched all that with the {item} and the {target}.\nO: And?\nM: I miss not having seen it.'],
  'osgood.look': ['O: One claw. One flamingo leg. One elephant foot. A tail I am told about.\nB: And where did it all come from?\nO: People give so much of themselves, Bev.\nB: I have the receipts.', 'O: They say the body is a temple.\nB: Yours is a car boot sale.', 'T: I REMEMBER THE LOBSTER.\nO: He insisted I have it.\nT: HE INSISTED VERY LOUDLY.'],
  'osgood.take': ['O: I take myself seriously.\nB: Somebody should.', 'O: I have already taken quite a lot of myself. From others.'],
  'osgood.use': ['O: I shall look deep within.\n*: within\nN: Within, there is a smaller Osgood, looking deep within.\nO: And within him?\nB: A smaller lantern, who is also tired.\nT: I AM IN ALL OF THEM.\n*: without\nN: They come back up. One of them may have come up in the wrong order.\nB: You were taller going in.', 'O: I use my gut.\nT: TURN BACK.\nO: It says onward!'],
  'osgood.help': ['O: Who helps the helper?\nN: He hugs himself. One of him pinches.\nB: That is the claw. It has never liked you.', 'T: I REQUIRE A CRISP.\nO: You see? Self-care.'],
  'phone.look': ['O: Somewhere, somebody is waiting for my call.\nB: They have changed their number. All of them did. On the same day.'],
  'phone.take': ['O: I shall hold the line.\nN: He holds the line. It is a cord. It holds him back.'],
  'phone.use': ['*: ring\nO: Hello?\nA: Congratulations! You have been selected!\nO: For what?\nA: We were hoping you would know.', '*: ring\nO: Osgood Flicker, Guide.\nN: The sound of his own voice, saying it first.\nB: Hang up. Slowly.', '*: ring\nT: IT IS FOR ME.\nN: A low conversation follows. There is laughter. It is not about you.'],
  'phone.help': ['O: You carry so many voices and none of them are yours.\nN: The dial tone drops into a minor key.\nB: You gave it an inner life. That is the cruellest thing you have done today.'],

  end: ['O: Onward, Bev. A town awaits its healing.\nB: I\'ll write ahead.\nO: What?\nB: I said mind your heads.\nT: BOTH.'],

  glance: ['O: Bev, there is a light. It moves when I am still.\nB: Look, a barrier.'],

  wrong: ['O: I hold the {item} up to the {target}.\nB: And?\nO: They have met.', 'O: {Item}, meet {target}.\nN: No spark. Not even professionally.', 'B: The {item}. On the {target}. Talk me through it.\nO: I felt a pull.\nB: That was wind.', 'O: Perhaps if I turn the {item} upside down.\nN: The {target} remains exactly as it was.', 'N: Somewhere, a better idea is being had by someone else.'],
  'bev>*': ['B: Do not point me at the {target}.', 'B: I am a lantern, not a skeleton key.', 'N: Bev illuminates the {target}. It was already visible.'],
  'cert>*': ['O: As you can see, I am certified.\nN: The {target} is not in a position to check.', 'O: I present my credentials to the {target}.\nB: It\'s spelled "certifficate".'],
  'feet>dennis': ['D: No thanks. I feel lighter without them.\nB: He is standing on two perfectly good feet and I refuse to ask.'],
  'vows>dennis': ['D: Keep them. I\'m writing new ones. They\'re mostly "whoosh".'],
  'feet>dryer': ['N: The feet warm up, get ideas, and go cold again.'],
  'coin>machine': ['V: YOU ARE RETURNING THE REFUND? THIS HAS NEVER HAPPENED. I DO NOT HAVE A FACE FOR THIS.\nN: It hands the coin back, moved.'],
  mix: ['O: Together, they are more than the sum of their parts.\nB: They are exactly the sum of their parts. I can see both parts.', 'O: They do not combine.\nB: Take the hint. Any hint.'],

  // ---- subplot 1: the streetlight and the moon ----
  'lamp.phrase': ['O: The poor thing is light-headed. I shall relieve it.\nN: He takes the LIGHT HEAD. It bobs in his claw like a balloon with opinions.\n*: peel lighthead'],
  'lighthead>moon': ['O: Moon! You are far too heavy up there. Try being light-headed.\nN: The moon accepts. It wobbles, and comes loose. It seems to like your light.\n*: moon\nN: It settles on the lamp post and puts on a hard hat.\nB: It already has a job. It does the tides.\nO: And now it does this as well.\nB: Osgood. Do not say it.\nO: It is moonlighting.\n*: slam MOONLIGHTING\nN: SUBPLOT TIED OFF. Somewhere, a beach is very confused.'],
  'moon.done': ['N: The moon is on nights. It has always been on nights, but now there is a rota.', 'O: How is the second job?\nB: It says it is going through a phase.'],
  'lamp.done': ['O: The Light and the moon, together at last.\nB: You have never been in more danger.'],

  // ---- subplot 2: Dennis and the dryer ----
  'dryer.phrase': ['O: May I borrow some of this?\nH: WHOOOOSH.\n*: blow\nN: He gathers an armful of HOT AIR. It is surprisingly easy to carry. He has had practice.\n*: peel hotair'],
  'hotair.no': ['D: I\'d love to be swept off my feet. But they\'re still over there on the kerb.\nB: You will have to do something about the feet first.'],
  'hotair>dennis': ['O: Breathe in, friend.\nD: Oh! Oh, he makes me feel ten feet tall.\nB: You have no feet. Osgood took them.\nD: Then I\'ve been swept clean off them!\n*: float\nN: Dennis rises gently through the washroom skylight, held only by his bow tie.\n*: slam SWEPT OFF HIS FEET\nB: He is a balloon now. That is legally binding.\nH: WHOOOOSH.\nN: SUBPLOT TIED OFF, with ribbon, to the roof.'],
  'dennis.float': ['D: Marriage has its ups!\nB: And its?\nD: Just the ups so far.', 'D: I can see her house from here. She kept the swan.', 'O: How do you feel?\nD: Light. Tethered. It\'s everything they said.'],
  'dennis.phrase': ['D: I promised him a ring, but he hasn\'t got fingers. You have it.\nN: Osgood takes A RING. It goes "ding".\n*: ding\n*: peel ring'],

  // ---- subplot 3: the vending machine ----
  'cert.no': ['V: A CERTIFICATE? I CANNOT READ IT. MY EYES ARE MELTING.\nB: Cool it down first. Then ruin its life.'],
  'cert>machine': ['O: You said you wished to be a fridge magnate. I hereby certify it.\nV: IT IS SPELLED MAGNET.\nB: Oh no.\n*: magnet\nN: The litter bin flies across the forecourt and sticks to its side. CLANG.\nV: I AM A FRIDGE MAGNATE. I HAVE ACQUIRED A SUBSIDIARY.\n*: slam FRIDGE MAGNATE\nO: He has such a magnetic personality.\nB: I am made of tin, Osgood. Step back. Step BACK.\nN: SUBPLOT TIED OFF. Shares in crisps rise sharply.'],
  'machine.look3': ['V: I AM VERY BUSY. I AM IN TALKS WITH A FILING CABINET.\nB: Merger?\nV: IT IS MOSTLY ATTRACTION.', 'V: I STARTED WITH NOTHING. THEN EVERYTHING STUCK.', 'V: PEOPLE SAY I HAVE GONE COLD.\nB: You have. It was a whole thing.'],
  'machine.help3': ['O: Remember where you came from.\nV: A FACTORY IN SWINDON. I HAVE SINCE BOUGHT IT.'],

  // ---- subplot 4: Maureen ----
  'ring.no': ['M: A ring? What for? I don\'t miss company. I don\'t miss anything.\nB: Give him a minute. He\'ll help you with that.'],
  'ring>maureen': ['O: Maureen, you miss so many things. You are surely the greatest Miss at this exit.\nM: Miss what?\nB: Miss Take. Miss Giving. Miss Demeanour.\n*: sash\nN: A sash falls out of the ceiling. It has been waiting there for years.\nO: And this is for you.\n*: ding\nN: DING. Osgood gives her a ring.\nM: A Miss, with a ring. So now I\'m a Missus. Who did I marry?\nB: The job.\n*: bell\nN: The booth sprouts a bell. DONG.\nO: What does it do?\nM: What do you think, love? It\'s a toll booth. It tolls.\n*: slam THE TOLL BOOTH TOLLS\nN: SUBPLOT TIED OFF.'],
  'maureen.done': ['M: I\'m wedded to my work. We\'re thinking of getting a smaller booth.', 'O: For whom does it toll, Maureen?\nM: Cars, mostly. Vans are extra.', 'M: I used to take tolls. Now it\'s taken its toll on me. Nice to have it mutual.'],
  'bev>maureen.subs': ['O: There is one thing I would miss.\nM: Hold on. How many subplots have you got open out there?\nB: How many should we have?\nM: Two tied off, minimum. Otherwise nobody feels anything when I take the lantern.\nB: She\'s right. It\'s basic structure.'],

  // ---- subplot 5: the brown rings ----
  'clue.1': ['N: There is a brown ring on it.\nO: A mark, Bev. Someone has left me a mark.\nB: Someone has left a mug on it.'],
  'clue.2': ['N: The same brown ring.\nO: Twice is a pattern. This goes back to my birth.\nB: Does it?\nO: And where there is a ring, there is a ringleader.\nT: SOUP.\nO: Not now.'],
  'clue.3': ['N: The same brown ring, a third time.\nO: It goes all the way up. It goes all the way round!\nB: That is rings for you.\nN: Tucked behind it, somebody has left A RED HERRING.\n*: peel herring\nT: SOUP.\nO: My gut says we are close.'],
  'clue.4': ['N: Another ring.\nO: They know that I know.\nB: I know that you don\'t.'],
  'clue.5': ['O: Five rings. If you join them up, they make a shape.\nB: What shape?\nO: A larger ring.'],
  'herring.no': ['M: What\'s the fish for? I\'m not hungry. I don\'t miss anything.\nB: Not yet. He hasn\'t helped you.'],
  'herring>maureen': ['O: The trail of rings ends at this booth. You are the ringleader, Maureen.\nM: That\'s my soup mug, love. I put it down. I pick it up.\nO: On the moon?\nM: It was a long shift.\nO: Then how do you explain this fish?\n*: soup\nN: She drops it in her soup. She had missed soup so much.\nM: Ooh. It needed body.\nB: The plot, Osgood. Look at the plot.\n*: slam THE PLOT THICKENS\nT: SOUP. I SAID SOUP. I SAID IT AT THE START.\nB: It did, you know. First scene.\nO: So the rings were never about me.\nN: SUBPLOT TIED OFF, and left to simmer.\nN: There is a small brown ring on the ticket tied to his antler. Nobody mentions it.'],
  'herring>osgood': ['T: SOUP FIRST. THEN FISH. IN THAT ORDER.\nB: Your stomach is giving stage directions.'],
  'herring>*': ['N: The red herring leads to the {target}, and then nowhere. It is very good at its job.', 'O: The {target} is hiding something.\nB: You\'re hiding a fish.'],

  // ---- subplot 6: the running gag ----
  'gag.1': ['N: A joke runs past. It has been running for years.\nO: Did you see that, Bev?\nB: It\'s a RUNNING GAG. Leave it. It gets funnier.'],
  'gag.2': ['N: A joke runs past. It has been running for years.\nO: Did you see that, Bev?\nB: Same as last time. That is how they work.'],
  'gag.3': ['N: A joke runs past. It has been running for...\nO: Got you.\nN: Osgood takes THE RUNNING GAG. It kicks.\nB: Third time. Textbook.\n*: peel gag'],
  'gag>osgood': ['O: Quiet, gut. I must think.\n*: gag\nN: He ties the gag over his gut. It is quiet in there for the first time since the lobster.\nO: Oh.\nO: I have been frightened of silence, and calling it a calling.\nB: ...What?\nO: People want listening to. Not fixing. We should apologise to Dennis.\nN: On the far hill, every eye closes, relieved.\nB: I don\'t like this. Put it back.\nO: I could retrain. Something in drainage.\nB: Osgood. Look at me. Say the thing about the moth.\n*: swallow\nN: The gut swallows the gag whole.\nT: HA. HA HA. OH. I GET IT NOW.\n*: slam A GUT LAUGH\nO: What was I saying?\nB: Nothing. Thank goodness.\nN: SUBPLOT TIED OFF. He was well for eleven seconds.'],
  'gag>*': ['O: I gag the {target}.\nB: It was already saying nothing to you.'],

  // ---- the Grandfather Clause, if you order him ----
  'clause.look': ['G: I was here before the rules, so they don\'t apply to me.\nO: Which rules?\nG: Gravity. Bedtimes.', 'N: He is a framed contract with a moustache and slippers. The small print is wearing a cardigan.', 'G: In my day, this was all small print.'],
  'clause.take': ['G: I\'m non-transferable, sonny.'],
  'clause.use': ['O: I invoke you.\nG: Not before my nap.'],
  'clause.help': ['O: Grandfather, tell me of the old days.\nG: Hereinafter, there was a war.\nN: He is now telling everyone.'],

  // ---- acts and commercial breaks ----
  'act1': ['N: Tonight\'s episode: FOR WHOM THE TOLL BOOTHS.\nB: Who are you talking to?\nO: I thought that was you.'],
  'break1': ['O: And that, Bev, is when I realised the true meaning of...'],
  'ad1': ['A: Are you tired of rules that apply to you?\nA: Then you need THE GRANDFATHER CLAUSE. He\'s a legally binding grandfather!\nA: Parking fine? "I was here before the car park." Speed limit? "I was here before speed."\nA: He cannot be cancelled. We have tried.\nA: Comes with moustache, slippers, and one opinion about the metric system.'],
  'ad1.a': ['A: Your grandfather has been dispatched. He left before you ordered. He insists on it.'],
  'ad1.b': ['A: You have changed the channel.\nA: This is also our channel. Your grandfather has been dispatched.'],
  'act2': ['O: ...soup.\nB: That took you three minutes?\nN: Something has arrived beneath the road sign. It is wearing slippers. It says it is your grandfather.\nT: IT IS NOT.'],
  'break2': ['O: Bev, I have just worked out who has been...'],
  'ad2': ['A: Do you suffer from having no side effects?\nA: Ask your doctor about SIDEFEX. It does not treat anything. It is all sides.\nA: Side effects may include coleslaw, chips, and a small green salad.\nA: Do not take Sidefex if you are the main character. Do not take sides.\nA: Studies show that four out of five dentists are five dentists.'],
  'ad2.a': ['A: Thank you for swallowing that. You may now experience italics.'],
  'ad2.b': ['A: You have refused all side effects. Refusal is a side effect. You may now experience italics.'],
  'act3': ['O: ...eating my leaflets. I feel strange, Bev. I feel slanted.\nB: You are in italics. We all are.\nO: How do we stop?\nB: We are emphasised now. We just have to live with it.\nN: Maureen looks up. It feels like a third act.'],
  'next': ['A: Next time: one streetlight goes out in Lower Ample, and a moth goes in with a plan. A light comedy.'],

  'hint.moon': ['B: That streetlight took quite a knock. How does it feel, do you think?', 'B: Help the lamp until it\'s light-headed. Then take what it\'s got.', 'B: Help the streetlight, take the light head, use it on the moon. I can\'t believe I said that.'],
  'hint.dennis': ['B: True love should sweep a man off his feet. You already have the feet.', 'B: That dryer is full of something. So are you, but his is warmer.', 'B: Take hot air from the hand dryer and use it on Dennis.'],
  'hint.machine': ['B: The vending machine has ambitions. Have you talked to it lately?', 'B: It wants to be a fridge magnate. You own exactly one qualification.', 'B: Use your certificate on the vending machine.'],
  'hint.maureen': ['B: Maureen used to miss nothing. You could fix that, in your way.', 'B: If she misses enough, she\'s a Miss. And Dennis has a ring going spare.', 'B: Help Maureen, take a ring from Dennis, use it on Maureen.'],

  'ad1.play': ['A: Is a rule applying to you RIGHT NOW? Stamp it! Click every sign before it gets away!'],
  'ad1.good': ['A: {n} rules, gone! You are now exempt from gravity, whistling, and most of Tuesday.'],
  'ad1.bad': ['A: Only {n}. The rest of the rules have been informed. They know where you live.'],
  'ad2.play': ['A: Catch the sides! Avoid the mains! Do not make eye contact with the steak!'],
  'ad2.good': ['A: {n} sides and hardly a main. You are clinically a buffet.'],
  'ad2.bad': ['A: Too many mains. You are now somebody else\'s problem. {n} sides, though.'],
  'hint.more': ['B: Or stay a while. There are still subplots here you haven\'t ruined. Look for brown rings, and for anything that runs.'],
  'hint.talk': ['B: There\'s a man in a tuxedo crying on a kerb. I\'m sure it\'s nothing.', 'B: People say things. Sometimes you can pick up what they put down.', 'B: Talk to Dennis. He\'s the one in the tuxedo.'],
  'hint.feet': ['B: I notice there are spare feet on the ground. Just a normal evening.', 'B: You take everything else that isn\'t yours.', 'B: Take the cold feet.'],
  'hint.cool': ['B: My batteries are chilly. What on earth have you got in that pocket?', 'B: Something here is far too hot, and it won\'t stop shouting about it.', 'B: Use the cold feet on the vending machine.'],
  'hint.coin': ['B: Clunk, it went. I heard a clunk.', 'B: Check the tray.', 'B: Take the refund coin from the vending machine.'],
  'hint.help': ['B: Dennis still has hope in his eyes. You usually sort that out.', 'B: Go on. Do the thing. Help him. I\'ll get the ledger.', 'B: Use Help on Dennis.'],
  'hint.vows': ['B: He dropped something. Eleven feet of something.', 'B: It\'s litter if you leave it.', 'B: Take the wedding vows.'],
  'hint.print': ['B: A printer with no paper, and you with a very long love letter.', 'B: It wants something long, thin and wordy. Not you.', 'B: Use the wedding vows on the receipt printer.'],
  'hint.receipt': ['B: It\'s sticking out of the printer. Like a tongue.', 'B: You\'ll want proof of purchase.', 'B: Take the receipt.'],
  'hint.pay': ['B: She wants something you\'d miss. Don\'t look at me.', 'B: You are looking at me.', 'B: Fine. Use me on Maureen. You have the coin and the receipt. Come back for me.']
};

const LEDGER = {
  dennis: ['Dennis', 'Engaged to a hand dryer'], machine: ['Vending machine', 'Now weeps orange soda'],
  maureen: ['Maureen', 'Misses soup, the sea, her sister'], lamp: ['Streetlight', 'Concussed'],
  sign: ['Road sign', 'Directs traffic to heaven'], bin: ['Litter bin', 'Shared with the community'],
  feet: ['Cold feet', 'Colder'], vows: ['Wedding vows', 'Now mention moths'], dryer: ['Hand dryer', 'Set to YEARNING'],
  logbook: ['Logbook', 'No longer legal'], printer: ['Printer', 'Sobbed'], barrier: ['Barrier', 'Defensive'],
  moon: ['Moon', 'Embarrassed'], clause: ['The Grandfather Clause', 'Telling everyone about the war'], road: ['Road', 'No comment'], phone: ['Payphone', 'Has an inner life'], osgood: ['Osgood', 'Pinched'], coin: ['Coin', 'Unmoved']
};

const SUBPLOTS = {
  soup: ['The brown rings', 'The plot thickened'], gut: ['Osgood\'s gut', 'Gets the joke now'],
  moon: ['The streetlight', 'The moon is moonlighting'], dennis: ['Dennis', 'Swept off his feet'],
  machine: ['The vending machine', 'Fridge magnate'], maureen: ['Maureen', 'From Miss to Missus']
};
const ADS = { 1: ['Order now', 'Change the channel'], 2: ['Take one', 'Take none'] };
