# Time Quest: file guide and tests

The game is one file, `games/time-quest/index.html`, built from `games/time-quest/src/`. Change the files in `src/`, then run `games/time-quest/build.sh` (it needs Node, to check the syntax). Don't edit `index.html` by hand.

## What is where

| File | What it holds |
| --- | --- |
| `00-head.html` | The page, its share tags and styles |
| `01-base.js`, `04-engine.js` | Drawing helpers, saves; scenes, walking, talking, items, the rewind |
| `02-audio.js` | Tunes and sound effects |
| `03-people.js` | The characters |
| `04-light.js`, `05-detail.js` | Light, camera and depth; extra detail and title cards |
| `05-art-*.js`, `05-home.js` | The places |
| `06-items.js` | Pictures and descriptions of items |
| `07-story.js` | Dialogue and puzzles in town and in the six eras |
| `07-z-day.js` | The opening: 2003, Della's apartment, the town at sunset, the evening before |
| `08-games.js` | The small games |
| `09-finale.js` | Chet, the party and the endings |
| `10-title.js` | Title screen, notebook, menu, saving and loading |

## Run the tests

These play the game in a headless browser by stepping its clock.

    npm install
    npx playwright install chromium
    npm test

| Test | What it does |
| --- | --- |
| `routes.js` | Plays start to finish: `A`, `B`, `Acon` or `Achase` |
| `deaths.js`, `games.js` | Finds the deaths; plays the small games well, badly and not at all |
| `day.js`, `fuzz.js` | Random clicks in the opening, and in the rest of the game. Takes a number as the seed |
| `resume.js` | Reloads saves from all over the game. Takes a seed |
| `open.js`, `after.js`, `scenes.js` | Pictures of the opening, of the ending, and of the scenes you name, in `out/` |
| `cover.js` | Draws the cover |
