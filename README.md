# Gym · Machine Push / Pull / Legs

A mobile-first training plan: 3 gym days a week on machines (Push, Pull, Legs), a 5-minute warm-up, and a home kettlebell circuit.
Live at <https://ra127.github.io/Gym/>. General information, not medical advice.

## How it runs

```mermaid
flowchart LR
  C["Claude (on request)<br/>edits plan.js, images"] -->|PR, Rabah merges| G["GitHub repo ra127/Gym<br/>main branch"]
  G -->|GitHub Pages| P["Static site<br/>on your phone"]
  P -->|weights, ticks, last tab| L["Browser storage<br/>(this phone only)"]
```

- It's a plain static site: HTML, CSS and JavaScript, no build step, no server, no database.
- GitHub Pages serves the `main` branch as it is. A change goes live a minute or two after it's merged.
- Nothing runs on a schedule. The plan only changes when Rabah asks Claude for a change, Claude opens a pull request, and Rabah merges it.
- The page calls no outside APIs. Everything it needs, images included, is in this repo.
- Weights, set ticks, the moderate/heavy phase and the last open tab are saved in the phone's browser (localStorage). They never leave the phone and aren't backed up.

## What lives where

| File | What it does |
|---|---|
| `index.html` | Page shell, tabs, footer and credits. Loads the three scripts below. |
| `plan.js` | The plan itself: Warm-up, Push, Pull, Legs and Kettlebell days, with every exercise, sets, reps, rest and the heavy-phase numbers. Edit this to change the plan. |
| `muscles.js` | Draws the front/back muscle map for each exercise (original SVG). |
| `app.js` | Builds the cards from `plan.js`, handles tabs, set ticks, weights and the phase toggle. |
| `style.css` | Look of the page. |
| `img/` | Two pictures per exercise (start and end position). |
| `icon.png`, `icon.svg` | Home Screen icon. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |

## Where the pictures come from

- Machine and free-weight drawings: [Everkinetic](https://github.com/everkinetic/data), CC BY-SA 4.0.
- Warm-up and kettlebell photos (`wu-*`, `kb-*`): [Free Exercise DB](https://github.com/yuhonas/free-exercise-db), public domain.
- Muscle maps: original drawings made for this site.

Keep this README up to date in the same PR whenever how the site runs changes.
