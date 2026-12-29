/* Episode six, "Depth of character", in 3D. The door in game5.js opens it.
   It first came out as part one only. Anybody who finished that has "part-one" in their list of endings: it is not one of the four, and it lets them go straight to part two. */
KEYS[6] = 'wrong-light-depth-of-character'; SHOWWORDS.ep[6] = 'Episode six: Depth of character';
CREDITS[6] = [['Osgood Flicker', 'Nobody'], ['Bev', 'The point of light'], ['The Narrator', 'Somebody'], ['Colonel Overview', 'Himself, from above'], ['Miss Facevalue', 'As found'], ['The Moon', 'Was asleep for all of it'], ['Hairline', 'Has gone back'], ['Dot', 'Comes and goes'], ['Deadline', 'Has been met'], ['Headline', 'Is out now'], ['Punchline', 'Came at the end'], ['The bench', 'Came along'], ['Walter Wells', 'Was not broken'], ['The small driver', 'Has his hat'], ['The small bird', 'You']];
CREDITS.promo[6] = ['Coming up', 'Behind you', 'It is still being written'];
EP3D[6] = { play: './ep6/play.js', css: ['ep5/look.css', 'ep6/look.css'], count: () => ends6(SHOW), more: { halfway: () => !!SHOW.ends6?.includes('part-one') && !ends6(SHOW) } };
