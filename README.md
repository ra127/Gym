# Gym · Machine Push / Pull / Legs

A mobile-first, 3-day-a-week beginner training plan built on gym machines, plus a 5-minute warm-up and a home kettlebell circuit. Each exercise shows a live 3D model doing the move (turn it, slow it down, and compare the right form with common mistakes), a map of the muscles it works, and short set-up and how-to steps.

## How it runs

```
GitHub repo ra127/Gym (main) ──► GitHub Pages ──► https://ra127.github.io/Gym/  (phone browser)

index.html   page shell, Guide tab
plan.js      the plan: days, exercises, sets/reps, text, and m3d = which 3D move to show
app.js       draws the tabs and exercise cards, saves weights/ticks in the phone's localStorage
muscles.js   front/back muscle map (original SVG)
3d/viewer.js puts a 3D view into each card when it scrolls near the screen (max a few at once)
3d/player.js the TalktoFit web player, three.js bundled in (built once, no build step on Pages)
3d/data/     only the motion clips, bodies and machines this plan uses (male body)
img/         drawings/photos, shown only for warm-up moves with no 3D version
```

- No server, no scheduled jobs, no APIs: everything is static files served by GitHub Pages.
- Claude edits these files on a branch, opens a pull request and merges it; Pages republishes in about a minute.
- To change an exercise: edit `plan.js`. To show a different 3D move, set `m3d` to an id from the TalktoFit [catalog](https://github.com/cihataykas/talktofit-3d-exercises/blob/main/data/catalog.json) and copy that move's files into `3d/data/` (its clip, rig and equipment; see their `docs/FORMAT.md`).
- `3d/player.js` is built from `web/src/player` of TalktoFit 3D Exercises (commit bb23e63) with Vite in library mode.

## Credits

- 3D bodies, moves and player: [TalktoFit 3D Exercises](https://github.com/cihataykas/talktofit-3d-exercises), MIT (`3d/LICENSE-talktofit.txt`).
- 3D gym machines: [gym3d](https://github.com/devteamdrew/gym3d), MIT (`3d/data/equipment/gym3d-LICENSE.txt`).
- Drawings: [Everkinetic](https://github.com/everkinetic/data), CC BY-SA 4.0. Warm-up photos: [Free Exercise DB](https://github.com/yuhonas/free-exercise-db), public domain.

General information, not medical advice.
