# Toward the Wrong Light: file guide and tests

The game lives in `games/toward-the-wrong-light/`. It's plain HTML and JavaScript with no build step.

## What is where

| File | What it holds |
| --- | --- |
| `content.js`, `content2.js`, `content4.js`, `content5.js` | Dialogue, items and hints for episodes one to four |
| `content3.js` | Theme lyrics with their notes, and the credits |
| `scene.js`, `scene2.js`, `scene3.js`, `scene4.js` | The places and people in episodes one to four |
| `game.js`, `game2.js`, `game3.js`, `game4.js` | Puzzle rules and ways to play for episodes one to four |
| `game5.js` | The door to episode five: opens it, keeps its place, plays the theme and credits around it |
| `ep5/` | Episode five, which is in 3D and has its own engine (below) |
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
| `intro.js` | name, width, height, port, episode number: films the theme and credits |

Add any extra word to the end of the episode three or four command to try every verb on everything.
`saves.js` checks saving, `lock2.js`, `lock4.js` and `lock5.js` check that locked episodes open when they should.
