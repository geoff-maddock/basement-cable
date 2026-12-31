# The Devil Calls Bingo: file guide and tests

The game is in `games/the-devil-calls-bingo/`. It is plain scripts on Phaser 4 (`js/phaser.min.js`), with no build step. In the code Jack is called `dale`, and saved games are stored under `lodgewar`. Both are left from early names, and changing the second would lose people's saves.

## What is where

| File | What it holds |
| --- | --- |
| `js/story.js` | Act One: words, puzzles, who is where |
| `js/act2.js` to `js/act5.js` | The later acts; `act5.js` has the four endings |
| `js/modes.js`, `js/modes2.js` to `js/modes5.js` | Fights and other action scenes |
| `js/drive.js` | The road scenes |
| `js/talk.js`, `js/wear.js`, `js/move.js` | Ways of talking, clothes, running and jumping |
| `js/look.js` | Close-up pictures of items and papers |
| `js/map.js` | The travel map, with fog over places Jack hasn't heard of |
| `js/aids.js` | Signs on the ways out, the notebook, and the panel of controls in each action scene (`HOW`) |
| `js/extras.js` | Extra things to look at in five of the rooms |
| `js/engine.js`, `js/ui.js`, `js/acts.js` | Rooms and walking; dialogue and the bag; what every act shares |
| `js/sound.js`, `js/fxmap.js` | Plays the 32 tunes, backgrounds and effects in `assets/music/` (credits in its LICENSE.txt), with a simple synth as the fallback |
| `js/main.js` | Loading, title, keys, menu |
| `assets/pixfaces/`, `assets/faces/` | Pixel art and 3D portraits (Menu, Portraits) |

## Run the tests

These play the game in a headless browser. They serve the repo themselves.

    npm install
    npx playwright install chromium
    npm test

| Test | What it does |
| --- | --- |
| `chain.js burn`, `keep`, `hand` or `swap` | One unbroken game from the first scene to that ending, about four minutes |
| `play.js` to `play5.js` | One act each, used by `chain.js` |
| `title.js` | Starts every act from the title page |
| `fuzz.js` | Clicks at random and reports errors and hangs |
| `look.js`, `look2.js` | Every close-up picture, and every way to open one |
| `faces.js` | The portrait setting |
| `sound.js` | Every tune, background and effect loads and can be measured; volume and picking up where a tune left off |
| `text.js` | The text sizes on three screens |
| `map.js`, `aids.js` | The fog map; the signs, notebook and shortcuts, on three screen sizes |
| `arrive.js`, `spots.js` | Jack arrives in the open, in the right place; everything in a room can be reached |
| `fights.js`, `controls.js` | Pictures of the health meters and the controls panel in each action scene |
| `pieces.js` | Every way to hand over the three pieces ends Act Two |
| `cave.js` | Plays the cave-in with real keys and mouse; `easy`, and a screen size, are optional |
| `strange.js` | Plays the snow war, the Muffler Man, the sausage dragon or the Fine Print from its story start (`snow`, `hank`, `link`, `fine`), with `keys` or `auto`; `easy`, and a screen size, are optional |
| `strange_lose.js` | Loses each of those four twice, then uses the skip button |
| `punch.js` | Each punch, the bars and the number shown agree |
| `cover.js` | Draws the channel cover |

Set `CHROME` to use a browser that is already installed. Pictures go in `out/`.
