# Toward the Wrong Light: file guide and tests

The game lives in `games/toward-the-wrong-light/`. It's plain HTML and JavaScript with no build step.

## What is where

| File | What it holds |
| --- | --- |
| `content.js`, `content2.js`, `content4.js`, `content5.js` | Dialogue, items and hints for episodes one to four |
| `content3.js` | Theme lyrics with their notes, and the credits |
| `scene.js`, `scene2.js`, `scene3.js`, `scene4.js` | The places and people in episodes one to four |
| `game.js`, `game2.js`, `game3.js`, `game4.js` | Puzzle rules and ways to play for episodes one to four |
| `engine.js` | Drawing, camera, lighting, music and sound effects |
| `cast.js` | The main characters |
| `show.js` | Lettering, act cards, adverts, item pictures |
| `theme.js`, `voice-*.mp3` | The theme song, its film and the closing credits |
| `saves.js` | Menu, save slots, start over |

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
| `intro.js` | name, width, height, port, episode number: films the theme and credits |

Add any extra word to the end of the episode three or four command to try every verb on everything.
`saves.js` checks saving, `lock2.js` and `lock4.js` check that locked episodes open when they should.
