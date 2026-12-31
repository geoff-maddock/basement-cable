/* More to look at in the rooms that were a little bare. */
const withJune=()=>S.act>1&&S.act<4&&!!A('june');
Object.assign(DINER,{
  gum:spotL('A gumball machine','dale: "One cent, since 1951." There\'s one black one in there, and it keeps getting to the front.',async()=>{SND.clink();return turn('gum','dale: *You turn the handle.* ...Licorice.\ndot: It\'s always licorice, sugar.','dale: *You turn it again.* ...Licorice.\ndale(w): There\'s forty RED ones in there!','dale: I\'m not giving it the satisfaction.')}),
  bucket:spotL('A mop and bucket','dale: "Caution. Wet floor." It\'s bone dry. I think it\'s just the general attitude of the place.','dot: Leave the sign up, hon. It slows them down on fish night.'),
  news:spotL('A newspaper','dale: The Accord Bugle. "BINGO CANCELLED AGAIN." And underneath that, a lot smaller, "Moon seen moving."','dale: There\'s a crossword on the back. Somebody\'s put the same word in all the way across. "Lucius."'),
  clock:spotL('The clock','dale: It says nine. It said nine when I came in. I feel like I\'ve had a whole evening since then.','dot: It\'s right, sugar. It\'s Accord that\'s slow.')});
Object.assign(STORE,{
  cat:spotL('The shop cat','dale: He\'s asleep on the rock salt. The tag says "Manager."',async()=>{SND.thud();return turn('cat','dale: *You scratch him behind the ear. He opens one eye, looks at your boots, and closes it.*\nteddy(s): He likes you! He bit the last guy!','dale(s): *He\'s put one paw on your hand. You can\'t leave now. Those are the rules.*','teddy: He came with the building, Mr. Burton. My uncle says the building came with him.')}),
  stove:spotL('A potbelly stove','dale: Now that\'s heat. I could stand here till April.','dale: There\'s a kettle on. It\'s been on so long it\'s stopped whistling and just sort of sighs.'),
  sled:spotL('A sled','dale: "The Contrary Comet. No brakes." It isn\'t a warning. It\'s what they\'re selling it on.'),
  globes:spotL('Snow globes','dale: "Souvenir of Accord." It\'s this street, with the snow coming down. There\'s a truck in it.\ndale(w): ...There\'s a truck in it.',()=>turn('globe','dale: *You shake one.* Huh.\nall: *Outside, it starts snowing harder.*\ndale(w): *You put it down very gently.*','dale: I\'m not touching those again.'))});
Object.assign(TEMPLE,{
  oats:spotL("The goat's bucket",'dale: Oats. He\'s made of brass. Somebody\'s been bringing him oats every week since 1919, and somebody\'s been eating them.'),
  box:spotL('A suggestion box','dale: "Suggestions." I can see one in there. "Less kneeling. My knees. Regards, Harold."',()=>pick('sbox','dale: *You write "MORE CHAIRS" on the back of a gas receipt, and post it.*\ndale(s): That\'s called making a sale.','dale: I\'ve said my piece.')),
  robes:spotL('Ceremonial robes','dale: Five red robes, with name tapes sewn in. It\'s somebody\'s mother\'s handwriting in all of them.','dale: There\'s a cough drop in every pocket. The same brand.')});
Object.assign(SP.grave,{
  plot:spotL('An open grave','dale: Nobody in it. There\'s a ladder down, and a thermos at the bottom. That fella\'s just on his break.',()=>T(withJune()?'dale: Who\'s it for?\njune: It\'s just kept open. They like to have one ready.\ndale(w): For who?\njune: Whoever\'s been asking.':'dale: I\'m not climbing in there. I know how this goes.')),
  rules:spotL('The rules','dale: "No running. No shouting. No regrets." I\'m already doing two of those.','dale: And in pencil at the bottom, "Dogs welcome."'),
  ball:spotL('A golf ball','dale: "P. Ashworth III." Four hundred yards from the ninth hole, and it\'s gone clean through a flower pot. That fella needs lessons.')});
{const more={parka:spotL('A parka','dale: Froze stiff, and standing up on its own. For a second there I said good evening to it.','dale: The name tape says "Lenny." So this is where he left it.'),thermo:spotL('A thermometer','dale: Eleven below. And somebody\'s written "BRISK" next to it.')};Object.assign(SP.freezer,more)}
