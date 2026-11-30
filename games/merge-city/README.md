# Merge a City (merge puzzle)

**File:** [`merge-city.html`](merge-city.html). Open it in any phone browser.

## Guided start
- **Goal banner** with a **?** button (one-screen guide with the building ladder and points, **Hints on/off**, **Sound on/off**).
- **First-time pop-ups** that stop the clock: how merging works (first round), running out of room (first time only 4 lots are free), the Landmark being the top of the ladder.
- **Hints in the first round:** "You could merge these two Houses" with both buildings pulsing after 4 idle seconds (`SUGGEST_AFTER`), "Only 2 free lots left: merge something now!", what went wrong when two buildings don't match, and that you can move a building to an empty lot.
- **Warm-up:** houses arrive every 3.6 seconds until you've made 3 merges (`EASY_START`), then the normal pace (2.4 seconds, speeding up).
- **End card:** how you did, what helped most, what hurt most (for example "5 Houses were still unmerged when the city filled up") and one tip.

## How to play
- **Drag** a building onto a matching one to merge them into the next level up:
  House → Apartment → Tower → Skyscraper → Landmark. (You can also tap one, then tap its match.)
- Dragging onto an empty square just moves the building.
- A new house arrives every couple of seconds (the green bar), a little faster each time.
- If a house needs to arrive and the city is full, the round ends. The goal is the tallest building.
- Points for each merge (bigger buildings are worth much more). Best score and tallest building ever are saved on the device.

## Tunable constants (top of the `<script>`)
`GRID_SIZE`, `START_HOUSES`, `SPAWN_START`, `SPAWN_SPEEDUP`, `SPAWN_MIN`, the `BUILDINGS` ladder (names and points), `DRAG_THRESHOLD`, `SOUND_ON`.

## Feedback
Matching buildings glow while you drag; merges pop with a rising tone and "+points"; a banner and confetti for each new tallest building (a "First ever" banner the first time you build one).
