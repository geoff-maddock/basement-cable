/* the theme song and the closing credits: words only */
/* one line per bar. Each syllable: text ~ note ~ first sound ~ vowels ~ last sound ~ length in eighths. A leading - joins it to the word before. */
const SONG = [
  { bar: 2, at: -1, s: 'A~57 light~62 went~62 on~65 a~64 mile~62 a~61 -way,~57' },
  { bar: 3, at: -1, s: 'and~57 some~62 -thing~64 in~65 him~67 stirred.~69~3' },
  { bar: 4, at: -1, s: "He's~69 most~70 -ly~69 moth~67 and~65 part~67 buf~65 -fet,~64" },
  { bar: 5, at: -1, s: "and~64 one~65 leg's~64 off~62 a~61 bird.~62~3" },
  { bar: 6, at: -1, s: "He'll~57 help~62 you~62 if~65 you're~64 do~62 -ing~61 well,~57" },
  { bar: 7, at: -1, s: "he'll~57 help~62 un~64 -til~65 you're~67 not.~69~3" },
  { bar: 8, at: -1, s: 'His~69 lan~70 -tern~69 sighs,~67 and~70 you~69 can~67 tell~65' },
  { bar: 9, at: -1, s: "she's~65 all~64 the~67 sense~64 he's~62 got.~64~3" },
  { bar: 10, at: -1, big: 1, s: 'To~60 -ward~65~2 the~67~1 wrong~70.7~2 light!~72~3' },
  { bar: 11, at: -1, big: 1, s: 'To~65 -ward~70~2 the~69~1 wrong~68.6~2 light!~69~2' },
  { bar: 12, at: -1, big: 1, s: 'An~65 un~67 -sung~67 he~69 -ro~67 of~65 the~64 night!~67~1' },
  { bar: 14, at: 0, big: 1, end: 1, s: 'To~65~1 -ward~70~3 the~69~1 wrong~67.6~3 light!~72~8' },
];
const SHOWWORDS = {
  open: ['A programme about helping', 'Viewer discretion is around here somewhere'],
  sung: 'You are singing him.', gut: 'WHERE', stop: 'Written by nobody you can blame',
  ep: { 1: 'Episode one: Exit 0', 2: 'Episode two: Many hands' },
};
/* the closing credits: role, then name */
const CREDITS = {
  1: [['Osgood Flicker', 'Himself, and several others'], ['Bev', 'Light relief'], ['One leg', 'On loan from an elephant'], ['The other leg', 'See bird'], ['Dennis', 'Cold feet'], ['Maureen', 'Till the end'], ['Vending machine', 'Did it for the change'], ['Hand dryer', 'Blew the audition'], ['The moon', 'Going through a phase'], ["Osgood's gut", 'Went with itself']],
  2: [['Osgood Flicker', 'Himself, and several others'], ['Bev', 'Light relief'], ['The Light', 'Was out of work'], ['Nell', 'Second hand'], ['Stool pigeon', 'Would not stop talking'], ['Town clock', 'Worked around itself'], ['Mayor May Nott', 'Both of them'], ['The hands', 'Hand picked'], ['Moths', 'Ate the wardrobe'], ["Osgood's gut", 'Went with itself']],
  crew: [['Directed by', 'You. We saw where you clicked.'], ['Written by', 'Hand, on a wall'], ['Lighting', 'Wrong'], ['Sound', 'Unsound'], ['Theme sung by', 'A machine, from a chest it does not have'], ['Make-up', 'All of it'], ['Hair', "Somebody else's"], ['Stunts', 'Mostly for attention'], ['Casting', 'A long shadow'], ['Editing', 'This credit was cut'], ['Catering', 'The gut got there first'], ['Best boy', 'Still being decided'], ['Continuity', 'To be continued']],
  small: ['No moths were harmed. Several were encouraged.', 'Any resemblance to a person, living or spare, is where we got the parts.', 'Bev appears under contract. Nobody has shown her the contract.'],
  promo: { 1: ['Coming up', 'Many hands', 'Now with hands'], 2: ['Coming up', 'Nothing', 'It is still being written'] },
  stop: 'People are reading that.', last: ['IS IT OVER', 'SOUP'],
};
