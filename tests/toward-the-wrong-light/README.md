# Toward the Wrong Light: file guide and tests

The game lives in `games/toward-the-wrong-light/`. It's plain HTML and JavaScript with no build step.

## What is where

| File | What it holds |
| --- | --- |
| `content.js`, `content2.js`, `content4.js`, `content5.js` | Dialogue, items and hints for episodes one to four |
| `content3.js` | Theme lyrics with their notes, and the credits |
| `scene.js`, `scene2.js`, `scene3.js`, `scene4.js` | The places and people in episodes one to four |
| `game.js`, `game2.js`, `game3.js`, `game4.js` | Puzzle rules and ways to play for episodes one to four |
| `game5.js` | The door to the episodes in 3D: opens them, keeps their place, plays the theme and credits around them |
| `game6.js` | What is different about episode six at that door |
| `ep5/`, `ep6/` | Episodes five and six, which are in 3D and have their own engine (below) |
| `engine.js` | Drawing, camera, lighting, music and sound effects |
| `cast.js` | The main characters |
| `show.js` | Lettering, act cards, adverts, item pictures |
| `theme.js`, `voice-*.mp3` | The theme song, its film and the closing credits |
| `saves.js` | Menu, save slots, start over |

### Episode five, in `ep5/`

| File | What it holds |
| --- | --- |
| `words.js` | Dialogue, items, hints and ending names |
| `play.js` | Puzzle rules, the turning words, five small games, endings |
| `sets.js` | The platform, carriages, roof and engine, and the letters that say two words |
| `folk.js`, `melt.js` | The 3D characters, and the tool that shapes their bodies |
| `base.js` | Drawing, camera and sound |
| `music.js`, `look.css` | Tunes and noises; buttons and speech bubbles |
| `three.js` | The three.js library, version 0.188 (MIT licence), bundled so nothing loads from elsewhere |

Episode six uses the same engine, so a change to `base.js`, `folk.js`, `melt.js` or `music.js` reaches both episodes.

### Episode six, in `ep6/`

Only part one is here: the train, The View and the bay. Finishing it unlocks nothing further.

| File | What it holds |
| --- | --- |
| `words.js` | Dialogue, items and hints |
| `play.js` | Puzzle rules, and the button that makes the view flat so that near and far things can touch |
| `sets.js` | The cab, the terrace, the sea and the bay |
| `folk.js` | The new characters |
| `look.css` | What looks different from episode five |

In the `content` files, `X: text` is a spoken line and `*: name` plays an animation.

## Run the tests

These play the game in a headless browser, by skipping its clock forward.

    npm install
    npx playwright install chromium
    npm test

Pictures land in `out/`. To play one route:

| Test | Arguments |
| --- | --- |
| `episode1.js` | name, width, height, port |
| `episode2.js` | name, width, height, port, `high` or `low`, `bright` or `rest` |
| `episode3.js` | name, width, height, port, `bear` or `bill`, `sign` or `tear` |
| `episode4.js` | name, width, height, port, `sit` or `fix`, `stay` or `go` |
| `episode5.js` | name, width, height, port, `give` or `keep`, `point` or `off` |
| `episode6.js` | name, width, height, port, `moon` or `mug` (which one to drag first) |
| `intro.js` | name, width, height, port, episode number: films the theme and credits |

Add any extra word to the end of the episode three or four command to try every verb on everything.
`saves.js` checks saving, `lock2.js`, `lock4.js`, `lock5.js` and `lock6.js` check that locked episodes open when they should.
`lock6.js` also goes back and forth between the two episodes in 3D, which share one renderer.
