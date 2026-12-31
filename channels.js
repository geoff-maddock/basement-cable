/**
 * The channels, in the order they appear. To add one, add an entry here and a
 * 1200x630 cover in covers/. The first channel is on the TV when the page opens.
 *
 *   number    Unique. Games are 2 to 19, music is 20 to 39, tools are 40 to 59, events are 60 and up.
 *   kind      Two to five words under the title.
 *   blurb     One or two sentences, shown on the TV.
 *   href      Where it plays: a file in this repo, or a full URL.
 *   post      Optional. A page about it.
 *   isNew     Optional. Shows a "New" badge.
 */
const channelGroups = [
  {
    id: 'games',
    name: 'Games',
    channels: [
      {
        number: 2,
        title: 'The Mailman',
        kind: 'Point and click comedy',
        blurb:
          "Al has six letters to deliver and can't stop daydreaming. Meet the neighbors, solve their problems, and play the daydreams for a high score.",
        href: 'games/the-mailman.html',
        cover: 'covers/the-mailman.jpg',
        coverAlt:
          'The Mailman: a mail carrier with long curly brown hair and glasses waves in front of a rising sun, with a small dog and a mail truck',
        isNew: true,
      },
      {
        number: 3,
        title: 'Champions of the Realm',
        kind: 'Open-world monster sports RPG',
        blurb:
          'Found a team of monsters and take it on the road. Walk the towns, wilds and dungeons, and settle every fight as a game.',
        href: 'https://geoff-maddock.github.io/sudden-death/',
        cover: 'covers/champions-of-the-realm.jpg',
        coverAlt:
          'Champions of the Realm: a dwarf, an elf, a minotaur, a gorgon and a goblin in team jerseys stand in a town square',
        isNew: true,
      },
      {
        number: 4,
        title: 'The Run-Out Groove',
        kind: 'Point and click mystery',
        blurb:
          'A party started in 2011 and nobody has managed to leave. Explore the ILLUSIONS mixes room by room before the record runs out.',
        href: 'https://geoffreymaddock.com/games/run-out-groove.html',
        cover: 'covers/run-out-groove.jpg',
        coverAlt:
          'The Run-Out Groove: a guest in a fox mask and a very tall Usher with a flashlight in front of a giant black record',
        post: 'https://geoffreymaddock.com/blog/run-out-groove/',
      },
      {
        number: 5,
        title: 'Sudden Death',
        kind: 'Dungeon deckbuilder',
        blurb:
          'Draft three monsters, build a deck, and fight down through three acts of a sports-mad dungeon to the Commissioner of the Pit.',
        href: 'https://geoffreymaddock.com/games/sudden-death.html',
        cover: 'covers/sudden-death.jpg',
        coverAlt: 'Sudden Death: A Brimstone League Dungeon',
        post: 'https://geoffreymaddock.com/blog/sudden-death/',
      },
      {
        number: 6,
        title: 'Brimstone Diamond',
        kind: 'Monster-league baseball',
        blurb:
          'Baseball under torchlight. Pitch, swing and cast spells with goblins, witches and werewolves, for one game or a full season.',
        href: 'https://geoffreymaddock.com/games/brimstone-diamond.html',
        cover: 'covers/brimstone-diamond.jpg',
        coverAlt: 'Brimstone Diamond: Monster-League Baseball',
        post: 'https://geoffreymaddock.com/blog/brimstone-diamond/',
      },
      {
        number: 7,
        title: 'Terra Chimera',
        kind: 'Monster-splicing RPG',
        blurb: 'Catch wild chimeras, splice their parts, feed them up, and fight your way through four regional cups to the Championship.',
        href: 'https://geoffreymaddock.com/games/terra-chimera.html',
        cover: 'covers/terra-chimera.jpg',
        coverAlt: 'Terra Chimera: a pixel-art town square with houses, market stalls and a green chimera on the road',
        post: 'https://geoffreymaddock.com/blog/terra-chimera/',
      },
      {
        number: 8,
        title: 'Toward the Wrong Light',
        kind: 'Dark point and click comedy',
        blurb:
          'A guru made of spare parts and his fed-up lantern help people who were doing fine. Six episodes, with commercial breaks.',
        href: 'games/toward-the-wrong-light/index.html',
        cover: 'covers/toward-the-wrong-light.jpg',
        coverAlt:
          'Toward the Wrong Light: a purple moth-headed guru with an antler, a lobster claw and an odd pair of legs reaches for a street lamp, holding a lantern that looks fed up',
        isNew: true,
      },
      {
        number: 9,
        title: 'Final Frontier',
        kind: 'Starship story game',
        blurb:
          'Captain the starship Larkspur, one choice at a time. Fully voiced, with three difficulty levels, no timers and no way to lose.',
        href: 'games/final-frontier/index.html',
        cover: 'covers/final-frontier.jpg',
        coverAlt:
          'Final Frontier: the cream and violet starship Larkspur flies over a blue planet behind four of her officers and a rival commander with blue skin',
        isNew: true,
      },
      {
        number: 10,
        title: 'Time Quest',
        kind: 'Time travel point and click',
        blurb:
          "Somebody stole an hour, and Della is already late. Chase it through six eras, each drawn in its own style, with 24 silly ways to die.",
        href: 'games/time-quest/index.html',
        cover: 'covers/time-quest.jpg',
        coverAlt:
          'Time Quest, The Missing Hour: a red-haired clock keeper hurries along with a wrapped present in front of a giant clock, with doors to other centuries floating around it',
        isNew: true,
      },
      {
        number: 11,
        title: 'Full Count',
        kind: 'World Series thriller',
        blurb:
          'A threat goes off at the last out of Game Seven. Follow the clues, question suspects, and go undercover as a player to stop it. Needs a keyboard and mouse.',
        href: 'https://geoff-maddock.github.io/full-count/',
        cover: 'covers/full-count.jpg',
        coverAlt:
          'Full Count: an undercover agent in a cap talks into a radio at home plate of a night ballpark, with the Pittsburgh skyline and a yellow bridge behind the outfield',
        isNew: true,
      },
      {
        number: 12,
        title: 'Unreal Estate',
        kind: 'Cozy building toy',
        blurb:
          'Paint a little town in hell, a neon megacity, a living planet, a dimension that got houses wrong or a dungeon with a starship in it. The pieces join up by themselves, and there is no way to lose.',
        href: 'https://geoff-maddock.github.io/unreal-estate/',
        cover: 'covers/unreal-estate.jpg',
        coverAlt:
          'Unreal Estate: five slices of toy towns, one beside lava under a black sun, one of neon towers, one of purple mushroom houses, one of striped houses with outside stairs and one of dungeon towers among giant crystals',
        isNew: true,
      },
      {
        number: 13,
        title: 'Noise Complaint',
        kind: 'Sci-fi point and click',
        blurb:
          'Years after the city banned loud music, something is humming under Pittsburgh. Play a noise inspector on their last night shift and follow it through eleven mixes.',
        href: 'https://geoffreymaddock.com/games/noise-complaint.html',
        cover: 'covers/noise-complaint.jpg',
        coverAlt:
          'Noise Complaint: an inspector in a gold coat and a cap with two listening horns looks out over downtown Pittsburgh, with a yellow bridge, a red incline car and round listening balloons',
        post: 'https://geoffreymaddock.com/blog/noise-complaint/',
        isNew: true,
      },
      {
        number: 14,
        title: 'Unnatural Selection',
        kind: 'Creature building lab',
        blurb:
          'Build a creature out of any heads, limbs, wings and skins you like, then sew, solder, zip or slime it together. Throw the switch, watch it walk off, and print it as an old engraving.',
        href: 'https://geoff-maddock.github.io/unnatural-selection/',
        cover: 'covers/unnatural-selection.jpg',
        coverAlt:
          'Unnatural Selection: three patched-together creatures in a lab lined with specimen jars, a lion with a goat on its back, a toothy deep-sea fish dripping slime and a skull-faced stag with chrome legs',
        isNew: true,
      },
      {
        number: 15,
        title: 'The Devil Calls Bingo',
        kind: 'Isometric trucker adventure',
        blurb:
          'Four hundred folding chairs, one signature, and something under the bingo hall. Talk, brawl and drive through a snowed-in Ohio town of feuding lodges.',
        href: 'games/the-devil-calls-bingo/index.html',
        cover: 'covers/the-devil-calls-bingo.jpg',
        coverAlt:
          'The Devil Calls Bingo, in blackletter over five bingo balls, the last with horns: a grinning trucker in a red cap and a bingo caller in a green visor on a snowy street at night, with a pale man in a green hat behind them',
        isNew: true,
      },
    ],
  },
  {
    id: 'music',
    name: 'Music and visuals',
    channels: [
      {
        number: 20,
        title: 'critter.rave',
        kind: 'ASCII warehouse party',
        blurb:
          'A rave drawn entirely in text. Twelve animals, three on stage at a time, and the faster it gets the harder they dance.',
        href: 'https://geoffreymaddock.com/visualizers/critter-rave.html',
        cover: 'covers/critter-rave.jpg',
        coverAlt: 'critter.rave: animals drawn in text characters dancing on a stage',
        post: 'https://geoffreymaddock.com/blog/critter-rave/',
      },
      {
        number: 21,
        title: 'Illusions',
        kind: '24 mixes, 24 visualizers',
        blurb:
          'My ILLUSIONS mixes from the dark side, 2011 to 2026. Each one gets its own scene that moves to the music.',
        href: 'https://geoffreymaddock.com/visualizers/illusions.html',
        cover: 'covers/illusions.jpg',
        coverAlt: 'Illusions: selections on the dark side, mixed by Cutups',
        post: 'https://geoffreymaddock.com/blog/illusions/',
      },
      {
        number: 22,
        title: 'Breakcore / Hardsound',
        kind: '12 mixes, 12 visualizers',
        blurb: 'Breakcore, gabber, jungle and industrial, 2001 to 2026, with a visualizer for every mix.',
        href: 'https://geoffreymaddock.com/visualizers/breakcore-hardsound.html',
        cover: 'covers/breakcore-hardsound.jpg',
        coverAlt: 'Breakcore / Hardsound mixes by Cutups',
        post: 'https://geoffreymaddock.com/blog/breakcore-and-electro-visualizers/',
      },
      {
        number: 23,
        title: 'Electro / Techno / Italo / EBM',
        kind: '11 mixes, 11 visualizers',
        blurb: 'Electro, techno, italo, EBM and darkwave, 2004 to 2023, with a visualizer for every mix.',
        href: 'https://geoffreymaddock.com/visualizers/electro-techno-italo-ebm.html',
        cover: 'covers/electro-techno-italo-ebm.jpg',
        coverAlt: 'Electro, techno, italo and EBM mixes by Cutups',
        post: 'https://geoffreymaddock.com/blog/breakcore-and-electro-visualizers/',
      },
      {
        number: 24,
        title: 'Stackin Paper',
        kind: '8 mixes, 8 visualizers',
        blurb: 'Electro crunk, bloghouse, bassline, rave and club, 2007 to 2014, with a visualizer for every mix.',
        href: 'https://geoffreymaddock.com/visualizers/stackin-paper.html',
        cover: 'covers/stackin-paper.jpg',
        coverAlt: 'Stackin Paper mixes by Cutups',
      },
    ],
  },
  {
    id: 'make',
    name: 'Make something',
    channels: [
      {
        number: 40,
        title: 'Pulse Grid Rytm',
        kind: 'Drum machine',
        blurb: 'A 16-step drum machine with pads, scenes and performance effects. Press play and start toggling steps.',
        href: 'https://geoffreymaddock.com/drum-machine/pulse-grid-rytm.html',
        cover: 'covers/pulse-grid-rytm.jpg',
        coverAlt: 'Pulse Grid Rytm drum machine',
        post: 'https://geoffreymaddock.com/blog/pulse-grid-rytm/',
      },
      {
        number: 41,
        title: 'Plate',
        kind: 'Flyer and video maker',
        blurb:
          'Make event flyers, promo images and looping videos from a few simple parameters, then set them moving to a track.',
        href: 'https://geoffreymaddock.com/tools/plate.html',
        cover: 'covers/plate.jpg',
        coverAlt: 'Plate: a generative image and video maker',
        post: 'https://geoffreymaddock.com/blog/plate/',
      },
      {
        number: 42,
        title: 'Gradient Forms',
        kind: 'Looping visuals studio',
        blurb:
          'Pick one of 117 looping visualizers, bend it, layer it, and take it away as a video, a GIF or an animated flyer.',
        href: 'https://geoff-maddock.github.io/gradient-forms/',
        cover: 'covers/gradient-forms.jpg',
        coverAlt: 'Gradient Forms: a spiral of glowing blue and orange petals',
        post: 'https://geoffreymaddock.com/blog/gradient-forms/',
        isNew: true,
      },
    ],
  },
  {
    id: 'events',
    name: 'Events',
    channels: [
      {
        number: 60,
        title: '412DNB',
        kind: 'Drum and bass crew, since 2000',
        blurb:
          'Thirteen years of Wednesdays at a Polish bar in Bloomfield. Walk down a pole covered in flyers, open every show, and play every mix.',
        href: 'https://geoffreymaddock.com/events/412dnb/',
        cover: 'covers/412dnb-story.jpg',
        coverAlt:
          '412DNB: an MC on the mic in front of a packed crowd with their hands up, shot from below',
        isNew: true,
      },
      {
        number: 61,
        title: 'Lazercrunk',
        kind: 'Bass music party, since 2008',
        blurb:
          'Eighteen years of silly themes and serious bass. Fly through every flyer in a room full of lasers, then open any of 153 nights.',
        href: 'https://geoffreymaddock.com/events/lazercrunk/',
        cover: 'covers/lazercrunk-story.jpg',
        coverAlt:
          'Lazercrunk: the chrome and red logo over a dancing crowd and fans of laser light',
        isNew: true,
      },
      {
        number: 62,
        title: 'BxC Collective',
        kind: 'Breakcore and live hardware',
        blurb:
          'A Pittsburgh crew for breakcore and extreme electronics. All 27 shows on a glitching projection wall you can smear and break.',
        href: 'https://geoffreymaddock.com/events/bxc/',
        cover: 'covers/bxc-story.jpg',
        coverAlt:
          'BxC: a one-eyed teal B and a dripping plum C joined by sticking plasters, over stage lights',
        isNew: true,
      },
      {
        number: 63,
        title: 'ILLUSIONS: The Ritual',
        kind: 'Dark dance nights, since 2011',
        blurb:
          'The story of the occult cosmic dance ritual. Go through the tinsel curtain, then open every night from a star chart.',
        href: 'https://geoffreymaddock.com/events/illusions/',
        cover: 'covers/illusions-story.jpg',
        coverAlt:
          'ILLUSIONS: a painted face with a black triangle on its forehead between red tinsel curtains',
        isNew: true,
      },
    ],
  },
];
