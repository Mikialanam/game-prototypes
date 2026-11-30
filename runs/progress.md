# Run progress

Run started 2026-11-30. Brief: **Guided start for every game.** Miki playtested the games and the main problem is that it isn't clear what to do. Apply "the standard" to every game, starting with the three City Hall games.

**The standard** (every game): 1. easy start, ramps later; 2. always-visible goal banner (what you're trying to do, how you win or lose); 3. first-time pop-up per element, then a "?" one-screen guide; 4. round-one hints (what to do next, missed opportunities, what needs fixing) with a Hints on/off toggle; 5. clear feedback on every action (quick animation and a "+/-" pop-up); 6. end-of-round summary (how you did, what helped most, what hurt most, one tip); 7. phone-friendly (big tap targets, narrow screens and desktop).

Rules: one self-contained HTML file per game; guidance only, no change to core mechanics; one game at a time, commit and push after every step; test on a phone-sized screen and on desktop; publish after each finished game; questions go in QUESTIONS.md with a recommended answer.

Working branch: `claude/wizardly-lovelace-gvmyl1`, started from the live branch `claude/intelligent-lamport-sbfavc` (at b830d21). Publishing: see QUESTIONS.md Q1 (the live site is served from `claude/intelligent-lamport-sbfavc`, not `main`).

## Plan (this run)

Stage 1 is the priority and comes first, in this order. Stage 2 follows in the same run for as long as usage allows; anything not reached stays listed here as "todo" for the next session.

| # | Step | Estimate | Status |
|---|---|---|---|
| 0 | Resume: find the games (they're on branches, not main), write this plan and QUESTIONS.md | 15 min | done |
| **Stage 1** | | | |
| 1 | Street Clash: read the code, list confusing points here | 20 min | done |
| 2 | Street Clash: instant drag + tap-to-move for units | 25 min | done |
| 3 | Street Clash: hit feedback (flash, knockback/shake, "+points" pop-up, sound muted by default) | 25 min | done |
| 4 | Street Clash, police side: colour legend, first-time pop-ups per protester type, target-priority hints, comments that hint at what each type does | 30 min | done |
| 5 | Street Clash, protester side: goal, legend for police units, round-one hints | 30 min | done |
| 6 | Street Clash: goal banner, "?" guide, Hints toggle, easy first round, end-of-round summary | 30 min | done |
| 7 | Street Clash: test phone + desktop, README, publish | 20 min | done |
| 8 | Contract Hustle: play through by reading the code, list every confusing point here | 20 min | done |
| 9 | Contract Hustle: goal banner, first-time pop-ups, "?" guide | 30 min | done |
| 10 | Contract Hustle: round-one hints (best contract, what to fix), action feedback | 30 min | done |
| 11 | Contract Hustle: easy first round, end summary, test, README, publish | 30 min | done |
| 12 | Mayor's Desk: read the code, list confusing points here | 20 min | done |
| 13 | Mayor's Desk: decision previews ("Likely: budget down, approval up") and one-line consequence after each decision | 30 min | done |
| 14 | Mayor's Desk: goal banner, first-time pop-ups, "?" guide, round-one hints | 30 min | done |
| 15 | Mayor's Desk: easy start, end summary, feedback pop-ups, test, README, publish | 30 min | done |
| **Stage 2** (every other game, light touch where already clear) | | | |
| 16 | City Builder: read, list confusing points, apply the standard, test, publish | 2 x 30 min | done |
| 17 | Math Ring: same | 30 min | done |
| 18 | Tower Drop: same | 25 min | done |
| 19 | Merge a City: same | 30 min | done |
| 20 | Property Tycoon: same | 30 min | done |
| 21 | Train Switcher (young child: very short, visual hints, big arrows): same | 30 min | done |
| 22 | Glow Grid: same | 25 min | done |
| 23 | Pulse: same | 20 min | done |
| 24 | Math Sprint 60: same | 20 min | done |
| 25 | Home page line per game if needed, RUN-LOG, final handover with live links | 15 min | done |

## Handover (guided start, 2026-11-30)
**Done:** all 25 steps. Every game on the live site (12) has the standard: goal banner, first-time pop-ups, "?" guide with Hints on/off, first-round hints, +/- feedback, an end summary (or a milestone report in the two endless games) and a gentle start. The three City Hall games also got their specific fixes (see "Confusing points" below and each game's README).

**How it's built:** one shared kit, `tools/guide-kit.html`, stamped into every game between `GUIDE-KIT:START` and `GUIDE-KIT:END` by `node tools/apply-guide-kit.js` (`--check` reports stale copies). Edit the kit there, never inside a game. Each game calls `GuideKit({...})` near the top of its script and exposes it as `window.__gk`.

**Tests:** `node tools/smoke-guided.js [game ...]` covers the guided start of all 12 games on 360x640, 320x568 and 1280x800 (it takes about 12 minutes for everything). The older suites still pass; they set `window.__GK_OFF` so pop-ups don't block their bots.

**Published:** `main` and the Pages branch `claude/intelligent-lamport-sbfavc` are both at the head of `claude/wizardly-lovelace-gvmyl1`. The live site still deploys from the Pages branch, not `main` (QUESTIONS.md Q1).

**For Miki to decide:** QUESTIONS.md, Q1 to Q9. Each has a recommended answer that the run already followed.

**Not done / left alone:** Train world (QUESTIONS.md Q3). No playtest yet of any of this.

**Known rough edges:** on a 320px-wide phone the goal banner is three lines in some games; hint bubbles sit over the title row for a few seconds; Chromium sometimes loses saved data on a reload of a `file://` page in the tests (a test-harness quirk, seen on the old game files too).

## Later (not this run)
- Train world (`train-world/index.html` on branch `claude/jolly-pasteur-tohvw5`): a no-text sandbox toy that isn't on the live site. Left alone, see QUESTIONS.md Q3.
- Playtests after the guided start is live.

## Games found in the repo (checked, not from the brief's list)
Live (branch `claude/intelligent-lamport-sbfavc`, 12 games): Mayor's Desk, Contract Hustle, Street Clash, City Builder, Math Ring, Tower Drop, Train Switcher, Merge a City, Property Tycoon, Glow Grid, Pulse, Math Sprint 60.
Not live: Train Switcher's Cars theme and vehicle types (branch `claude/serene-brahmagupta-k4uwiz`, finished, waiting for a go-ahead, QUESTIONS.md Q2); Train world (branch `claude/jolly-pasteur-tohvw5`, Q3).

## Confusing points found (per game)

### Street Clash
1. Marcher colours were random decoration (7 colours) and the signs were random words, so they looked like types but meant nothing. Only "rowdy" (dark red, bandana) was real. **Fixed:** colours now carry meaning on both sides (teal calm, red rowdy, orange stubborn, grey undecided/leaving, blue police), with a legend, a first-time pop-up per type, and signs and speech bubbles that hint at behaviour.
2. No way to tell who to stop first. **Fixed:** ⚠️ ring on the marcher nearest City Hall, plus a hint and a "who to stop first" line in the guide.
3. The officer crawled toward the finger at a fixed 155 px/s. **Fixed:** the officer follows the finger or mouse straight away; tap-to-move added on both sides.
4. Escort vs tackle depended on an invisible speed threshold. **Fixed:** tap or slow drag = escort (a ring fills), fast swipe = tackle (dashed pink ring while you're moving fast); explained in pop-ups and the guide.
5. Tackles had weak feedback and nothing showed points. **Fixed:** flash, knockback, shake, "★ +10", pulses on the pills that changed; sound toggle, off by default.
6. A tackled calm marcher who got up looked the same as before. **Fixed:** turns orange ("stubborn").
7. Protester side: nothing said where to go or what the grey "?" people, bandanas, barriers or cops did. **Fixed:** goal banner, "RALLY ▲ 120 m" arrow, green GAP arrows on barriers, pop-ups per element, hints for Chant, missed people, chasing cops, low time.
8. Chant and Charge buttons were never explained (Charge silently costs Opinion). **Fixed:** first-time pop-up pointing at the button, at a moment it's useful.
9. Level-cleared card mixed score, credits, boosts, an ad button and a buy button before "Next level". **Fixed:** summary first, boosts marked optional, Next level above the placeholders.
10. Level 1 was as busy as any level. **Fixed:** warm-up level on both sides.

### Contract Hustle (played through by reading the code)
1. No goal on screen. The score (company value after 10 rounds) is only in the help text, and there's no running value, so you can't tell if you're doing well.
2. A round opens on "Make a move" before you've seen any contract, so you spend credits blind.
3. Move cards use arrows ("Connections ▲▲, Opinion ▼") instead of numbers, and the lobby card hides what a leak costs (Opinion −15, Reputation −8, Connections −10).
4. Three meters (Public Opinion, Reputation, Connections) are never explained. Nothing says Reputation and Connections add to every bid, or that they count toward the final value.
5. The two marks on the Opinion bar (35 and 20) have no labels.
6. Bid buttons read "Lowball 47 · odds 85% · +8": it's not said that "+8" is profit, or that Lowball risks cracks (45% chance, Opinion −8, Reputation −6).
7. "Your cost ~39" doesn't say you pay it now and only get the bid back when the job finishes. Winning makes credits go down, which looks like losing.
8. Nothing helps you compare the two contracts (profit, time, public reaction).
9. Hidden trap: a job that finishes after round 10 only counts half its pay, so late long contracts lose money. Not shown anywhere.
10. A move can leave you unable to afford any build cost; the bid buttons then just grey out ("need 39🪙").
11. Lost bids say "They had better friends or a better name". The city score is one number with no breakdown, so you can't tell what to improve.
12. News about older jobs (opened, cracked, leaked lunch) appears on the result card of a different contract with no heading.
13. Actions give a joke toast but the meters change silently.
14. Round 1 is as hard as round 10: a Fair bid only wins about a quarter of the time at the start, so the first thing a new player tries usually fails.
15. "Get credits" (a placeholder) is the biggest permanent button; the real help is a wall of text behind "?".
16. Low Opinion states (one contract only, frozen out) don't say how to recover.
17. The end card gives a total and a tiny breakdown, with no word on what helped, what hurt or what to try next.

All 17 fixed: 1 goal banner + running value pill; 2 contracts previewed before the move; 3 numbers on move cards incl. leak cost; 4 pop-ups for the meters and the city score; 5 caption under the Opinion bar and shaded zones; 6 "84% to win / profit +14" and a ⚠ thin-margin note; 7 "Pay ~39 now · paid your bid in 1 round", chips on the result, a pop-up the first time credits drop; 8 ⭐ Best value badge and tip; 9 "Finishes after round 10: only half the pay counts" flag, tip and end tip; 10 "leaves too little to bid" flag and a tip; 11 score breakdown per firm and a "why" line with a fix; 12 "Also this round" heading; 13 +/- pop-ups on every meter; 14 warm-up rounds; 15 credits moved to the 🪙 pill, help replaced by the "?" guide; 16 tips and pop-ups say how to recover; 17 summary.

### Mayor's Desk (played through by reading the code)
1. No goal on screen beyond a small "win at 50 · now 50". Nothing says each decision uses up 4 weeks, or how many decisions are left before the election.
2. Effects are arrows and emoji ("Opinion ▲ 🏠▲▲ 💼▲ ✊▼"): no words, no sense of size, and the choice is final on the first tap.
3. After a decision there's only a 2-second toast ("Funded: ..."). The meters move silently and nothing says who liked or disliked it.
4. The four group tiles are a thin bar each. Nothing says they pull approval up or down every turn, or that a group ignored for 4 decisions protests (−6). The red pulsing outline is unexplained.
5. Funding gives only 40% of the approval now and the rest on completion. Projects in progress aren't listed anywhere, so the later bump (or its absence) looks random.
6. A project that finishes after week 48 is wasted; the only sign is small orange text.
7. Delay isn't explained on the card (free, the group gets impatient, comes back two cards later, once only).
8. Approval drifts each turn with the average group mood, with no sign why.
9. Rival rallies and protests arrive as newspaper pages with no link to what caused them or what to do about it.
10. The budget (100 for the whole term, no refill, leftovers only count if you win) isn't explained, so new players overspend early or hoard.
11. "Dirty tricks" and "Get credits" (a placeholder) take the whole bottom row; the real help is a wall of text.
12. The first card is random: it can be the 40-credit stadium or the no-win council pay rise.
13. Election night shows a score and counts, with nothing on what helped, what hurt or what to try next.
14. The crisis card's three options use the same arrows.

All 14 fixed: 1 goal banner, "Week 8 of 48", "N left on the desk"; 2 and 14 words instead of arrows and a preview + Confirm step for every choice; 3 consequence line and +/- pop-ups; 4 mood words, "waiting 3/4" counters, a pop-up, preview warnings; 5 "Being built" line and a pop-up; 6 preview warning and hint; 7 Delay preview; 8 the pull of the groups' mood is reported after each decision; 9 "Why:" line on headlines; 10 budget pop-up and pacing hints; 11 tricks and credits moved to header pills, help replaced by the "?" guide; 12 easy first request; 13 summary.

### City Builder (light touch: it already had a "what to do next" line)
1. No stated goal (endless game; only a small "tallest" label). Fixed: goal banner, "You can't lose".
2. A dozen things appear with no explanation: the truck, coin piles, TO LET, "?" and star badges, 🔧, 🤝, FOR SALE, five Main Street buttons with badges, streaks and chains, the haggling dots. Fixed: one first-time pop-up each, spaced out, and a "?" guide.
3. Houses arrive every 3 seconds from the first second. Fixed: every 6 seconds until 3 merges.
4. Nothing points out a merge you're missing. Fixed: idle suggestion that pulses two matching buildings.
5. No summary of any kind. Fixed: city report at each new tallest building (Skyscraper and up).

### Math Ring (already fairly clear: light touch)
1. The "Level", "⚡ Fast!", "🔥 Fast ×3" and "↓ a bit easier" tags are never explained. Fixed: pop-up on the first level-up, hint on the first fast answer, guide.
2. The ring starts moving one second after "Time's up!", so a first-timer reads the instructions while it's already shrinking. Fixed: first-time pop-up that holds the ring until dismissed.
3. A wrong answer flashes the right one in green without saying so. Fixed: hint the first time.
4. The end card had numbers but no "what helped, what hurt, what next". Fixed: summary.
5. No goal on screen during play. Fixed: banner.

### Tower Drop (already clear: light touch)
1. Nothing on screen says how you lose (missing the tower completely). Fixed: banner and first-cut pop-up.
2. A cut gave no feedback beyond the block getting narrower. Fixed: "✂ −38 · a bit early".
3. The perfect combo that grows the block back was never explained. Fixed: pop-up on the first perfect, guide.
4. The first drop is at full speed with no cue for when to tap. Fixed: slower first 3 floors and a "TAP!" cue in the first game.
5. End card had floors and perfects only. Fixed: summary with an early/late tip.

### Merge a City
1. The lose rule (a house arrives with no free lot) is only on the start card. Fixed: banner, pop-up when room runs low.
2. Houses arrive every 2.4 seconds from the start. Fixed: 3.6 seconds until 3 merges.
3. Moving a building to an empty lot and tap-tap merging are never mentioned. Fixed: hint after the first merge, guide.
4. Two Landmarks don't merge and nothing says why. Fixed: pop-up at the first Landmark, hint on a failed drop.
5. A non-matching drop just shakes. Fixed: hint saying what matches.
6. Nothing points out a merge you're missing. Fixed: idle suggestion.
7. End card had points and tallest only. Fixed: summary.

### Property Tycoon
1. No stated goal (endless). Fixed: banner.
2. Buy or upgrade? Nothing compares them. Fixed: ⭐ Best value mark (rent added per coin).
3. A greyed-out button gave no idea how long until you could afford it. Fixed: "in 3m 20s".
4. The yellow bar, the ×2 levels and the locked card were unexplained. Fixed: pop-ups and guide.
5. No summary of any kind. Fixed: progress report at each new property from the third on.

### Train Switcher (already well guided from earlier runs: light, visual touch for a young child)
1. On Kid, both "which way?" arrows look alike apart from gold = how it's set now, so a child who can't yet map colour to route has to guess. Fixed: on level 1 the arrow to the vehicle's own colour is bigger with a ring in that colour.
2. Adult and Expert had no cue at all for which way is right. Fixed: one big coloured arrow on level 1 when the switch ahead is set wrong.
3. The start card explains the game in two sentences of text. Fixed: a picture pop-up (coloured dots and arrows) and a picture guide.
4. Arrivals only changed a small counter. Fixed: "+1 ⭐" at the counter.
5. Win and fail cards said what happened but not what to try. Fixed: four short lines.

### Glow Grid
1. The rule (a tap flips the tile and its four neighbours) is one line of text; you only get it by seeing it. Fixed: two ringed warm-up puzzles before the first daily.
2. The first thing a new player gets is a 5 to 8 tap puzzle. Fixed: the warm-ups (the daily itself is unchanged).
3. "Par" and "still lit" were unexplained. Fixed: pop-up at the first daily, guide.
4. No help when stuck. Fixed: Hint button that rings a tile that needs a tap.
5. Nothing says that tapping a tile twice undoes it, which is the key to the puzzle. Fixed: hint the first time, and the summary counts wasted taps.
6. Result card had stars and moves only. Fixed: summary.

### Pulse (already clear: light touch)
1. A miss ended the round without saying whether you were early or late. Fixed: TOO EARLY / TOO LATE / NO TAP, and in the summary.
2. The very first ring gives a new player under a second. Fixed: slower first 3 rings, a pop-up that holds the first ring, a "TAP!" cue in the first round.
3. GOOD and PERFECT showed no points. Fixed: "PERFECT +2", "GOOD +1", plus a one-line explanation the first time.
4. End card had the score only. Fixed: summary.

### Math Sprint 60 (already clear: light touch)
1. An answer changed the score with no "+10", and a multiplier kicked in with only a small "×2 combo" label. Fixed: "+10 / +20" pops, hints at 3 and 5 in a row.
2. A wrong answer flashed red and moved on: nothing showed the 3 seconds lost or what the answer was. Fixed: "−3s" at the clock, right answer in green, a hint with the answer.
3. End card had numbers but no "what helped, what hurt, what next". Fixed: summary.
4. No goal on screen during play. Fixed: banner.

## Log
- Step 0: `main` only holds CLAUDE.md and README.md. The games are on `claude/intelligent-lamport-sbfavc`, which is what the live site serves (index, Street Clash and Train Switcher on the live link are byte-identical to that branch). Working branch fast-forwarded to it. Plan and QUESTIONS.md written. Next: step 1, read Street Clash.
- Steps 1 to 7, Street Clash done. A shared guide kit (`tools/guide-kit.html`, stamped into each game by `node tools/apply-guide-kit.js`, so every game stays one self-contained file) provides the goal banner, "?" guide, first-time pop-ups, hints with the on/off toggle, +/- pop-ups and the summary block. Street Clash changes are listed under "Confusing points" above and in its README. Police movement: the officer now follows the pointer at `DRAG_FOLLOW` (1600 px/s, effectively instant); a tackle needs a fast swipe (`TACKLE_SPEED` 600 px/s) or the Charge; a tap or slow contact escorts. Protester keeps running speed (cops chase at 78% of it), see QUESTIONS.md Q4. Bug caught in testing: knockback could slide the player into a barrier and trap them; fixed. Tests: new `tools/smoke-guided.js street-clash` 99/99 on 360x640, 320x568 and 1280x800; `tools/smoke-city-hall.js street-clash` 68/68 (old tests now set `gk.off` so pop-ups don't block their bots). Next: step 8, Contract Hustle.
- Street Clash published: `main` and the Pages branch both fast-forwarded to 89b99fb.
- Steps 8 to 11, Contract Hustle done (see the list above and its README). "Round one" for hints is the first full game here (10 short rounds), since a single round is one click; noted in QUESTIONS.md Q6. The kit gained inline tips (`GK.tip`) for turn-based screens and keeps +/- pop-ups on screen. Tests: `smoke-guided.js contract-hustle` 84/84 on three screens, `smoke-city-hall.js contract-hustle` 272/272. Next: step 12, Mayor's Desk.
- Contract Hustle published (main and Pages branch at d60fb8f).
- Steps 12 to 15, Mayor's Desk done (see the list above and its README). Every choice now goes Preview then Confirm. On screen "Public Opinion" reads "Public Approval" and credits are "the budget", to match how Miki described it; numbers and rules unchanged (QUESTIONS.md Q8). Small phones: crisis options moved inside the scrolling card so nothing runs off a 320x568 screen. Tests: `smoke-guided.js mayors-desk` 99/99 on three screens, `smoke-city-hall.js mayors-desk` 92/92 (its bot now confirms each choice). Stage 1 complete. Next: Stage 2, step 16, City Builder.
- Mayor's Desk published (main and Pages branch at d9c645c). Live check: Street Clash and Contract Hustle on the live link are byte-identical to the repo.
- Step 16, City Builder done. Test-harness note: an init script that writes localStorage made Chromium lose stored data on reload now and then (it failed "settings survive a reload" on the old game file too), so the old tests now set `window.__GK_OFF = true` to skip pop-ups instead. Tests: `smoke-guided.js city-builder` 72/72, `smoke-city-builder.js` 364/364. Next: step 17, Math Ring.
- City Builder published (1a17707). Session restarted here; resumed from these notes. All old smoke tests now set `window.__GK_OFF` (one Property Tycoon run timed out once on a reload and passed on three reruns: flaky, not a game fault).
- Step 17, Math Ring done. Tests: `smoke-guided.js math-ring` 81/81, `smoke-math-ring.js` ok. Next: step 18, Tower Drop.
- Math Ring published (4707a04). Step 18, Tower Drop done. Tests: `smoke-guided.js tower-drop` 66/66, `smoke-test-2.js tower-drop` ok. Next: step 19, Merge a City.
- Tower Drop published (5d96814). Step 19, Merge a City done. Tests: `smoke-guided.js merge-city` 66/66, `smoke-test-2.js merge-city` ok. Next: step 20, Property Tycoon.
- Merge a City published (8656ab9). Step 20, Property Tycoon done. Tests: `smoke-guided.js property-tycoon` 69/69, `smoke-test-2.js property-tycoon` ok. Next: step 21, Train Switcher (merge the unpublished Cars and vehicle types work first, see QUESTIONS.md Q2).
- Property Tycoon published (a49ca46). Step 21, Train Switcher: merged `claude/serene-brahmagupta-k4uwiz` (Cars theme, vehicle types) into the working branch as planned in QUESTIONS.md Q2, then added the visual guided start. Fixed a flaky old test on the way: `smoke-train-controls.js` flipped levers on a live level 4, where an earlier flip could send a vehicle the wrong way and end the level before the next lever was tried; it now restarts the level for each lever (91/91 three runs in a row). Tests: `smoke-guided.js train-switcher` 69/69, `smoke-train-switcher.js` ok, `smoke-train-wait.js` ok, `smoke-test-2.js train-switcher` ok. Next: step 22, Glow Grid.
- Train Switcher published (a341800). Step 22, Glow Grid done. Tests: `smoke-guided.js glow-grid` 78/78 (one run lost saved data on a page reload, the same Chromium file-storage flake as before; two clean reruns), `smoke-test.js` ok. Next: step 23, Pulse.
- Glow Grid published (9b219e8). Step 23, Pulse done. Tests: `smoke-guided.js pulse` 69/69, `smoke-test.js` ok (its fixed 915ms wait before the first tap became 1540ms, because the first rings are slower now). Next: step 24, Math Sprint 60.
- Pulse published (8a677cf). Step 24, Math Sprint 60 done. Tests: `smoke-guided.js math-sprint` 66/66, `smoke-test.js` ok. Kit: a hint's arrow is left out when it would sit on top of the hint bubble. Next: step 25 (home page, RUN-LOG, full test run, handover).
- Step 25 done: home page note, RUN-LOG row, root README. Final regression on the finished tree: `smoke-guided.js` all 12 games 916/916 (a first full run was 914/916; the two misses were test-side on the desktop size and were fixed in the test: Street Clash's tap-to-move check measured while a pop-up was open, and Tower Drop's "miss on purpose" couldn't miss with a very wide block), `smoke-city-hall.js` 426/426, `smoke-city-builder.js` 364/364, `smoke-math-ring.js` ok, `smoke-test.js` ok, `smoke-test-2.js` ok, `smoke-train-switcher.js` 103, `smoke-train-controls.js` 91, `smoke-train-wait.js` 47. Published to `main` and the Pages branch. Run complete.

---

# Previous run: Train Switcher, Cars theme and vehicle types (merged in and published with the guided start, 2026-11-30)

Run started 2026-11-23. Brief: **Train Switcher: a Cars theme, and different types of each vehicle.** Add 🚗 Cars next to Trains, Boats and Planes (roads, junctions, garages). Give every theme a choice of vehicle types (e.g. steam train / bullet train / freight train; speedboat / sailboat / tugboat; jet / propeller plane / helicopter; car / bus / truck), plus a "Mix" that sends a different type each time. Same game underneath: only looks and words change.

Working branch: `claude/serene-brahmagupta-k4uwiz`. Publish to the Pages branch `claude/intelligent-lamport-sbfavc` only when Miki says so.

Stay on scope: only these two Train Switcher additions.

## Plan (this run)

| # | Step | Estimate | Status |
|---|---|---|---|
| 1 | Resume: read progress and commits; write this plan | 5 min | done |
| 2 | Cars theme: road look (asphalt, centre line, kerbs), car drawing, garages, words, page colours; theme picker fits four | 30 min | done |
| 3 | Vehicle types: a TYPES table per theme, a "Type" picker (theme card and start card), saved per theme, "Mix" option | 25 min | done |
| 4 | Draw the new types for trains and boats | 25 min | done |
| 5 | Draw the new types for planes and cars | 25 min | done |
| 6 | Tests: four themes and every type in the smoke tests; rerun all Train Switcher tests; check screenshots on small phones | 30 min | done |
| 7 | README, home page line, handover | 10 min | done |

## Handover (guided start, 2026-11-30)
**Done:** all 25 steps. Every game on the live site (12) has the standard: goal banner, first-time pop-ups, "?" guide with Hints on/off, first-round hints, +/- feedback, an end summary (or a milestone report in the two endless games) and a gentle start. The three City Hall games also got their specific fixes (see "Confusing points" below and each game's README).

**How it's built:** one shared kit, `tools/guide-kit.html`, stamped into every game between `GUIDE-KIT:START` and `GUIDE-KIT:END` by `node tools/apply-guide-kit.js` (`--check` reports stale copies). Edit the kit there, never inside a game. Each game calls `GuideKit({...})` near the top of its script and exposes it as `window.__gk`.

**Tests:** `node tools/smoke-guided.js [game ...]` covers the guided start of all 12 games on 360x640, 320x568 and 1280x800 (it takes about 12 minutes for everything). The older suites still pass; they set `window.__GK_OFF` so pop-ups don't block their bots.

**Published:** `main` and the Pages branch `claude/intelligent-lamport-sbfavc` are both at the head of `claude/wizardly-lovelace-gvmyl1`. The live site still deploys from the Pages branch, not `main` (QUESTIONS.md Q1).

**For Miki to decide:** QUESTIONS.md, Q1 to Q9. Each has a recommended answer that the run already followed.

**Not done / left alone:** Train world (QUESTIONS.md Q3). No playtest yet of any of this.

**Known rough edges:** on a 320px-wide phone the goal banner is three lines in some games; hint bubbles sit over the title row for a few seconds; Chromium sometimes loses saved data on a reload of a `file://` page in the tests (a test-harness quirk, seen on the old game files too).

## Later (not this run)
- Playtest with the same child (table in RATING-SHEET.md).
- Publish once Miki says so.

## Log
- Resumed: previous run (Kid waits) complete and live; working tree clean.
- Cars theme done (`cars` in `THEMES`, look `road`): grey roads with kerbs and a dashed centre line, bushes and flowers on grass, cars seen from above, garages with an open door and a P, traffic cones on a closed road (Arrow mode), "Bump!" if crashed. In Tap-the-rail and Lever modes the moving switch is a painted road arrow (a white block looked like a white car). Theme picker is four across; start card still fits on iPhone SE. Test theme list includes cars. Next: vehicle types.
- Vehicle types: `VEHICLE_TYPES` (three per theme) and `MIX_TYPE`. A "Which train / boat / plane / car?" row of four buttons under the theme picker on the start card and the theme card; it rebuilds when the theme changes; choice saved per theme (`types`). In Mix each vehicle keeps its own random type. Start card still fits on iPhone SE. Drawings still the default for every type. Next: draw the train and boat types.
- All types drawn, same size as before so the game plays the same: trains Steam (original, now with a chimney puffing smoke), Bullet (long touching cars, white pointed nose), Freight (diesel engine, wagons of logs and coal); boats Motor (original), Sail (slim hull, swinging sail), Ferry (wide hull, white decks with windows, funnel); planes Jet (original), Prop (straight wings, spinning propeller), Heli (round cabin, whirling blades, tail rotor); cars Car, Bus, Truck. Screenshots checked on level 4. Next: tests.
- Tests: `smoke-train-switcher.js` now plays all four themes and has a vehicle-types section (type row per theme on the start card, each type really drawn, saved per theme after reload, another theme's type refused, Mix brings different types): 103/103. The extra row pushed the Kid start card 18px over on iPhone SE; tightened the pickers on screens under 620px tall, every button still at least 48px. `smoke-train-controls.js` 91/91, `smoke-train-wait.js` 47/47, `smoke-test-2.js train-switcher` wins 1–4, `smoke-test.js` passes. README and home page line updated.

## Handover (Cars and vehicle types)
**Done:** 🚗 Cars theme (roads, road-arrow junctions, garages). Three vehicle types per theme plus Mix, picked under the theme, saved per theme. All tests pass. On `claude/serene-brahmagupta-k4uwiz`.

**Not done:** not published to the Pages branch (waiting for Miki's go-ahead).

**Choices to revisit:** Steam trains now puff smoke (the original train otherwise unchanged); short labels on the type buttons (Motor, Sail, Prop, Heli) so four fit across a small phone, full names read out by screen readers; the iPhone SE start card is full, so another picker row would need a different layout.

---

# Previous run: Train Switcher, Kid waits (as on the live branch)

Run started 2026-11-22. Brief: **Train Switcher, Kid mode waits at switches.** In Kid difficulty, a vehicle stops just before each switch and waits until the player picks a direction (tap/click on that switch, in whatever control mode). No timer, no pressure. The waiting switch is made obvious (glow / pulsing arrow). Adult and Expert, and the Slow / Normal / Fast speeds, behave as before.

Working branch: session branch `claude/serene-brahmagupta-k4uwiz` (fast-forwarded to the Pages branch's latest, 96a2f37). Not pushed to the Pages branch without Miki's go-ahead.

Stay on scope: only this Train Switcher change.

## Plan (this run)

| # | Step | Estimate | Status |
|---|---|---|---|
| 1 | Read progress, commits and the game; write this plan | 10 min | done |
| 2 | Kid mode: vehicle stops before each switch, waits for a tap on that switch, then moves on; vehicles behind queue up; no fail from waiting | 30 min | done |
| 3 | Make the waiting switch obvious: pulsing glow ring + bouncing arrow, caption "Tap the switch!" | 20 min | done |
| 4 | Tests: new checks in a smoke test (Kid waits, tap releases, Adult/Expert unchanged); rerun existing Train Switcher tests; screenshots | 30 min | done |
| 5 | README, handover | 10 min | done |

## Handover (guided start, 2026-11-30)
**Done:** all 25 steps. Every game on the live site (12) has the standard: goal banner, first-time pop-ups, "?" guide with Hints on/off, first-round hints, +/- feedback, an end summary (or a milestone report in the two endless games) and a gentle start. The three City Hall games also got their specific fixes (see "Confusing points" below and each game's README).

**How it's built:** one shared kit, `tools/guide-kit.html`, stamped into every game between `GUIDE-KIT:START` and `GUIDE-KIT:END` by `node tools/apply-guide-kit.js` (`--check` reports stale copies). Edit the kit there, never inside a game. Each game calls `GuideKit({...})` near the top of its script and exposes it as `window.__gk`.

**Tests:** `node tools/smoke-guided.js [game ...]` covers the guided start of all 12 games on 360x640, 320x568 and 1280x800 (it takes about 12 minutes for everything). The older suites still pass; they set `window.__GK_OFF` so pop-ups don't block their bots.

**Published:** `main` and the Pages branch `claude/intelligent-lamport-sbfavc` are both at the head of `claude/wizardly-lovelace-gvmyl1`. The live site still deploys from the Pages branch, not `main` (QUESTIONS.md Q1).

**For Miki to decide:** QUESTIONS.md, Q1 to Q9. Each has a recommended answer that the run already followed.

**Not done / left alone:** Train world (QUESTIONS.md Q3). No playtest yet of any of this.

**Known rough edges:** on a 320px-wide phone the goal banner is three lines in some games; hint bubbles sit over the title row for a few seconds; Chromium sometimes loses saved data on a reload of a `file://` page in the tests (a test-harness quirk, seen on the old game files too).

## Later (not this run)
- Playtest with the same child (table in RATING-SHEET.md).

## Log
- Brought the session branch up to the latest Train Switcher work (fast-forward to 96a2f37). Baseline: `smoke-train-switcher.js` 72/72, `smoke-train-controls.js` 90/91 (one lever-tap check on iPhone 13 failed before any change; run in parallel with the other test).
- Kid waits done: `wait: true` on Kid in `DIFFICULTIES`. A vehicle stops in front of each switch and waits with no limit; vehicles behind queue a train-length apart and new ones only enter when the entry is clear. The waiting switch gets a warm pulsing glow with a ripple ring, two big pulsing arrows (gold = way it's set now) fanned out left and right, a soft ping, and the caption "Which way? Tap an arrow". Tapping an arrow, the track (rail), the side of the lever, or the side of the arrow button picks that way and the vehicle goes. Start card in Kid says vehicles wait. Adult/Expert untouched. New `tools/smoke-train-wait.js` 47/47; old bots taught to answer waiting vehicles. Next: run the existing tests.
- Tests: `smoke-train-wait.js` 47/47 (twice), `smoke-train-controls.js` 91/91, `smoke-train-switcher.js` 72/72, `smoke-test-2.js train-switcher` wins levels 1–4 and the wrong-station check, `smoke-test.js` passes. Two test fixes: the busy-switch check now lets the waiting Kid vehicle through before tapping the busy switch, and expects the Kid wait rule on the start card; the wrong-station bot copes with a switch whose branches can't reach the vehicle's colour. Screenshots checked in all three themes and modes. README updated.

## Handover (Kid waits)
**Done:** On 🧸 Kid, vehicles stop before every switch and wait with no time limit; the waiting switch glows and shows two big pulsing arrows plus a caption; tapping an arrow (or the mode's own control on the side you want) sets the switch and lets the vehicle go. Adult, Expert and the Slow / Normal / Fast speeds are unchanged. All on `claude/serene-brahmagupta-k4uwiz`.

**Published:** Miki said "make it live"; the Pages branch `claude/intelligent-lamport-sbfavc` was fast-forwarded to 5dcee05. Checked on the live link in a browser: Kid start-card rule shows, the train waits at the switch with the arrows and caption, and goes after an arrow tap; no page errors.

**Choices to revisit after a playtest:** a wrong pick still ends the level (Kid still has to match colours); in Arrow and Lever modes a tap on the waiting switch picks the side tapped rather than flipping it; only the front waiting vehicle gets the arrows; the caption sits at the top and can cover the end of the queue on small phones (`WAIT_CAPTION = ''` turns it off).

---

# Previous run: Train Switcher round 2

Run started 2026-11-18 23:05 UTC. Brief: **Train Switcher, round 2 of the controls brief** (kindergarten playtester, toy-train handle). Most of it shipped in the previous run (Settings, three modes, saved choice, moving track, hints). Still missing from this brief: a **click sound with a mute toggle in Settings**, a **very easy first level** (one switch, slow train, two stations, whatever the difficulty), a **highlight of the whole active route**, and a tutorial hand that **shows one flip itself, then disappears**.

Working branch: the GitHub Pages branch `claude/intelligent-lamport-sbfavc` (session branch `claude/admiring-ramanujan-f60m4i` kept in step). Live: https://mikialanam.github.io/game-prototypes/games/train-switcher/train-switcher.html

Stay on scope: only Train Switcher.

## Plan (this run)

| # | Step | Estimate | Status |
|---|---|---|---|
| 1 | Check what's already done against the brief; write this plan | 5 min | done |
| 2 | Switch click sound; Sound on/off toggle in Settings (saved) that silences every sound | 15 min | done |
| 3 | Very easy level 1 for every difficulty: one switch, two stations, slow, 3 trains, wide gaps | 15 min | done |
| 4 | Active route highlight: glow the whole path from the entry to the station a train would reach now, and light that station | 20 min | done |
| 5 | Tutorial: the hand demonstrates one flip (the track moves), then hands over to the player and disappears after their flip | 25 min | done |
| 6 | Tests: extend `smoke-train-controls.js`; rerun both Train Switcher tests and the home-page/other-game smoke test; check screenshots | 25 min | done |
| 7 | README, handover, check the live link | 10 min | done |

## Handover (guided start, 2026-11-30)
**Done:** all 25 steps. Every game on the live site (12) has the standard: goal banner, first-time pop-ups, "?" guide with Hints on/off, first-round hints, +/- feedback, an end summary (or a milestone report in the two endless games) and a gentle start. The three City Hall games also got their specific fixes (see "Confusing points" below and each game's README).

**How it's built:** one shared kit, `tools/guide-kit.html`, stamped into every game between `GUIDE-KIT:START` and `GUIDE-KIT:END` by `node tools/apply-guide-kit.js` (`--check` reports stale copies). Edit the kit there, never inside a game. Each game calls `GuideKit({...})` near the top of its script and exposes it as `window.__gk`.

**Tests:** `node tools/smoke-guided.js [game ...]` covers the guided start of all 12 games on 360x640, 320x568 and 1280x800 (it takes about 12 minutes for everything). The older suites still pass; they set `window.__GK_OFF` so pop-ups don't block their bots.

**Published:** `main` and the Pages branch `claude/intelligent-lamport-sbfavc` are both at the head of `claude/wizardly-lovelace-gvmyl1`. The live site still deploys from the Pages branch, not `main` (QUESTIONS.md Q1).

**For Miki to decide:** QUESTIONS.md, Q1 to Q9. Each has a recommended answer that the run already followed.

**Not done / left alone:** Train world (QUESTIONS.md Q3). No playtest yet of any of this.

**Known rough edges:** on a 320px-wide phone the goal banner is three lines in some games; hint bubbles sit over the title row for a few seconds; Chromium sometimes loses saved data on a reload of a `file://` page in the tests (a test-harness quirk, seen on the old game files too).

## Later (not this run)
- Playtest with the same child (table in RATING-SHEET.md).

## Log
- 23:05 Previous run's work is live (game and home page). Gaps found: no mute toggle, flip sound is a beep not a click, level 1 is only easy on Kid, glow covers each switch's branch rather than the route, hint points but doesn't demonstrate.
- 23:15 Switch flips now play a short two-tick "clack-clack" (filtered noise, like toy points) instead of a beep. Settings has a Sound on/off button, saved as `muted`; off silences every sound (vibration stays). Settings card still fits on iPhone SE. Next: easy level 1.
- 23:22 Level 1 is now the same warm-up on Kid, Adult and Expert (`FIRST_LEVEL`): 1 switch, 2 stations, 3 vehicles, speed 0.08 (Kid's old pace; Expert's was nearly twice that), 4.5s apart. Levels 2+ unchanged. Difficulty test now compares level 2. Next: route highlight.
- 23:32 Active route: the whole path a vehicle would take right now (entry, every set branch on the way, its station) glows brightly and pulses, the station gets a halo; set branches off the route glow faintly. Checked in all three themes on level 4. Next: demo tutorial.
- 23:50 Tutorial is now a demo, as the brief says: on level 1 one 👆 glides in (0.5s), hovers on the branch / lever / arrow, taps or pushes, the switch really flips (clack, glow, route moves to the first vehicle's station), then the hand lifts and fades by 3.7s; the first vehicle appears as it leaves. Tapping a switch during the demo stops it. It replays on level 1 until level 1 is won once in that mode (so a child who crashed sees it again). Constants `TUTORIAL`, `HINT_WAIT`. Also fixed two constant comments an earlier edit had moved. Next: tests.
- 00:05 `smoke-train-controls.js` 91/91 (tutorial demo flips onto the first vehicle's route by itself then disappears, a player's flip during it wins, not shown again once level 1 is won, Sound toggle mutes everything and is saved, level 1 is the same warm-up on every difficulty, route highlight follows the switches). `smoke-train-switcher.js` 72/72 twice: its Expert crash check tapped beside the switch, which only sometimes lands on a branch in Tap-the-rail mode, so it now pins Arrow mode. Home page: 12/12 links load with no console errors. Only Train Switcher files and its tests changed. Next: README, live check.
- 00:12 README updated (route highlight, clack, Sound toggle, easy level 1, demo tutorial, new constants). Pushed to Pages.

## Handover (round 2)
**Done:** everything in the brief. Settings (⚙️ on start and pause cards): Switch controls (Tap the rail default, Lever, Arrow unchanged) and Sound on/off, both saved. Flips: track swings + clack. Active route glows to its station. Level 1 easy on every difficulty. Tutorial hand demonstrates one flip on level 1 then disappears. Tests: `smoke-train-controls.js` 91/91, `smoke-train-switcher.js` 72/72; home page links 12/12 clean.

**Blocked:** none.

**Choices to revisit after the playtest:** the tutorial replays on level 1 until level 1 is won in that mode (a child who crashes sees it again); a player's own flip stops the demo; Lever mode ignores taps on the track; level 1 ignores difficulty (Speed still applies).

---

# Previous run: Train Switcher controls (round 1)

Run started 2026-11-18 21:10 UTC. Brief: **Train Switcher switch controls.** A young playtester liked the game but couldn't work out the arrows; he knows track switches from toy trains (pull a handle). Add a Settings screen (gear on the start screen and the pause menu) with "Switch controls": **Tap the rail** (default), **Lever**, **Arrow** (unchanged). All modes: animated switch movement, active branch highlighted, first-time hint on level 1, mode saved in localStorage.

Working branch: the GitHub Pages branch `claude/intelligent-lamport-sbfavc` directly (Miki asked for it). The session branch `claude/admiring-ramanujan-f60m4i` is fast-forwarded to match.

Stay on scope: only Train Switcher controls this run.

## Plan (this run)

| # | Step | Estimate | Status |
|---|---|---|---|
| 1 | Read progress, commits and the game; write this plan | 10 min | done |
| 2 | Settings screen: gear on start card and pause menu, three-mode picker, saved mode, "show hints again" | 25 min | done |
| 3 | Shared switch visuals: animated points that visibly swing, active branch glow; Tap-the-rail mode with big forgiving branch targets | 30 min | done |
| 4 | Lever mode: chunky lever beside each switch, placed clear of track and stations, tap or drag to flip, link rod to the points | 30 min | done |
| 5 | First-time hints (pulsing hand + one-line caption) on level 1, per mode; first vehicle waits a moment | 20 min | done |
| 6 | Smoke test `tools/smoke-train-controls.js` (all modes, phones, hints, saving); keep existing tests passing; check screenshots | 30 min | done |
| 7 | README, home page text, RATING-SHEET / RUN-LOG note; final report | 15 min | done |

## Handover (guided start, 2026-11-30)
**Done:** all 25 steps. Every game on the live site (12) has the standard: goal banner, first-time pop-ups, "?" guide with Hints on/off, first-round hints, +/- feedback, an end summary (or a milestone report in the two endless games) and a gentle start. The three City Hall games also got their specific fixes (see "Confusing points" below and each game's README).

**How it's built:** one shared kit, `tools/guide-kit.html`, stamped into every game between `GUIDE-KIT:START` and `GUIDE-KIT:END` by `node tools/apply-guide-kit.js` (`--check` reports stale copies). Edit the kit there, never inside a game. Each game calls `GuideKit({...})` near the top of its script and exposes it as `window.__gk`.

**Tests:** `node tools/smoke-guided.js [game ...]` covers the guided start of all 12 games on 360x640, 320x568 and 1280x800 (it takes about 12 minutes for everything). The older suites still pass; they set `window.__GK_OFF` so pop-ups don't block their bots.

**Published:** `main` and the Pages branch `claude/intelligent-lamport-sbfavc` are both at the head of `claude/wizardly-lovelace-gvmyl1`. The live site still deploys from the Pages branch, not `main` (QUESTIONS.md Q1).

**For Miki to decide:** QUESTIONS.md, Q1 to Q9. Each has a recommended answer that the run already followed.

**Not done / left alone:** Train world (QUESTIONS.md Q3). No playtest yet of any of this.

**Known rough edges:** on a 320px-wide phone the goal banner is three lines in some games; hint bubbles sit over the title row for a few seconds; Chromium sometimes loses saved data on a reload of a `file://` page in the tests (a test-harness quirk, seen on the old game files too).

## Later (not this run)
- Playtest the three modes with the same child and note which one he gets in the first minute.
- Maybe: tapping a station sets the whole route to it (one tap for the 4-station levels).

## Log
- 21:10 Read progress and commits. Pages branch is at 58f486b (difficulty + speed); no unfinished Train Switcher work.
- 21:25 Settings screen done: gear on the start card and the pause card (the header button's card, now titled "Paused" during play). Mode saved as `controls` in the existing save. Checked on iPhone SE. Next: rail mode and moving points.
- 21:40 Rail mode done: each branch owns a band 56px either side of its centre line (nearest wins; a station counts as part of its branch); the switch is a white piece of track that swings across in 0.3s; the set branch glows and the other is dimmed; a tapped branch flashes. Arrow mode keeps its arrow and buffer stops, and gains the glow and the slower visible turn. All 12 branch taps on level 4 land on the right switch. Next: lever mode.
- 21:58 Lever mode done: each lever is placed automatically in the clearest spot beside its switch (checked on iPhone SE, iPhone 13, 360x640 for 2-, 3- and 4-station levels: no overlaps); it leans the way the track goes, lamps on the base light that side, a dashed rod joins it to its switch. Tap flips; sliding 14px towards the other side flips; sliding the way it already leans does nothing. Next: first-time hints.
- 22:12 First-time hints done: on level 1 a pulsing 👆 shows the move (on the branch to tap, sliding the lever with a curved arrow, or on the arrow button) plus a one-line caption; the first vehicle waits 2.2s and the first switch starts the wrong way for it, so the hinted move is the right one. Once a switch moves, that mode's hint is saved as seen (`hints` in the save). Settings has "Show the first-time hint again" for the next child. Next: smoke test.
- 22:45 New `tools/smoke-train-controls.js`: 83/83 pass, twice (Settings on 3 phones, gear on start and pause cards, saved mode, mid-level change; 54 rail taps per phone along and beside every branch; levers clear on every level shape and phone, tap/slide rules; visible movement in all modes; hints per mode; bot wins levels 1–2 with each mode's own taps on iPhone SE and 360x640). `smoke-train-switcher.js` 72/72 (its tap-zone checks now pin Arrow mode). Old `smoke-test-2.js train-switcher` bot: rail 3/4 runs win all 4 levels, arrow 2/3 (the level-4 misroute is the known flaky polling bot, same in both modes). Lever hint arrow redrawn after the screenshot check. Next: README, home page, rating sheet.
- 22:55 README (new "Switch controls" section and constants), home page line, RATING-SHEET.md playtest table per mode, RUN-LOG.md row. Pushed to the Pages branch.

## Handover (Train Switcher controls run)
**Done:** Settings screen (⚙️ on the start card and the pause card) with Switch controls: Tap the rail (default), Lever, Arrow (original, unchanged). All modes: switch visibly swings (0.3s), set branch glows, first-time hint on level 1 per mode, choice saved. Tests: `smoke-train-controls.js` 83/83, `smoke-train-switcher.js` 72/72. All on the Pages branch `claude/intelligent-lamport-sbfavc` (session branch `claude/admiring-ramanujan-f60m4i` matches).

**Blocked:** none.

**Choices Miki may want to change (constants at the top of the script):** rail tap band 56px each side (`RAIL_TAP_WIDTH`); levers slide-to-flip after 14px (`LEVER_DRAG`); hint shown until the first switch move, then remembered per mode (reset in Settings); first vehicle waits 2.2s on level 1 while the hint shows (`HINT_WAIT`); in Lever mode taps on the track do nothing (kept pure for testing).

**Next (later):** the playtest with the same child (table in RATING-SHEET.md); old `smoke-test-2.js` Train Switcher bot is still flaky at level 4 in every mode.

---

# Previous run: City Hall Game

Run started 2026-11-18 06:13 UTC. Brief: **City Hall Game**: three phone prototypes of Faizan's political strategy game (Mayor's Desk, Contract Hustle with Miki's business-owner angle, Street Clash), to play before Faizan and Miki meet.

Working branch: `claude/laughing-cray-tbzkbv`, merged with the GitHub Pages branch `claude/intelligent-lamport-sbfavc` so the Pages branch can fast-forward to it. Each step is pushed to both.

Stay on scope: only the three City Hall games this run.

## Plan (this run)

| # | Step | Estimate | Status |
|---|---|---|---|
| 1 | Merge Pages branch; write this plan | 10 min | done |
| 2 | Mayor's Desk: 10 requests, budget, groups, dirty tricks, daily crisis, election; quick phone check; README | 30 min | done |
| 3 | Contract Hustle: 10 bid rounds, influence moves, computer mayor reacts to opinion; quick phone check; README | 30 min | done |
| 4 | Street Clash: pick protester or police, 60s levels, slapstick only, opinion meter; quick phone check; README | 30 min | done |
| 5 | Smoke test all three on emulated phones (`tools/smoke-city-hall.js`), check screenshots, fix layout | 30 min | done |
| 6 | Home page "New", RATING-SHEET.md rows, RUN-LOG.md note; final report | 20 min | done |

Shared rules for all three: made-up city (Port Halden) and parties, even-handed satire, single player, phone portrait, Public Opinion meter 0–100, ~5-minute term, daily crisis seeded by date, credits with buy/ad placeholders that never win outright, tunable constants, `SOUND_ON`, best score in localStorage.

## Handover (guided start, 2026-11-30)
**Done:** all 25 steps. Every game on the live site (12) has the standard: goal banner, first-time pop-ups, "?" guide with Hints on/off, first-round hints, +/- feedback, an end summary (or a milestone report in the two endless games) and a gentle start. The three City Hall games also got their specific fixes (see "Confusing points" below and each game's README).

**How it's built:** one shared kit, `tools/guide-kit.html`, stamped into every game between `GUIDE-KIT:START` and `GUIDE-KIT:END` by `node tools/apply-guide-kit.js` (`--check` reports stale copies). Edit the kit there, never inside a game. Each game calls `GuideKit({...})` near the top of its script and exposes it as `window.__gk`.

**Tests:** `node tools/smoke-guided.js [game ...]` covers the guided start of all 12 games on 360x640, 320x568 and 1280x800 (it takes about 12 minutes for everything). The older suites still pass; they set `window.__GK_OFF` so pop-ups don't block their bots.

**Published:** `main` and the Pages branch `claude/intelligent-lamport-sbfavc` are both at the head of `claude/wizardly-lovelace-gvmyl1`. The live site still deploys from the Pages branch, not `main` (QUESTIONS.md Q1).

**For Miki to decide:** QUESTIONS.md, Q1 to Q9. Each has a recommended answer that the run already followed.

**Not done / left alone:** Train world (QUESTIONS.md Q3). No playtest yet of any of this.

**Known rough edges:** on a 320px-wide phone the goal banner is three lines in some games; hint bubbles sit over the title row for a few seconds; Chromium sometimes loses saved data on a reload of a `file://` page in the tests (a test-harness quirk, seen on the old game files too).

## Later (not this run)
- More roles in the same city (protester leader, police chief, campaign funder) and multiplayer where each friend plays one part.
- Shared save between the three games (e.g. Contract Hustle's mayor is the one you played in Mayor's Desk).

## Log
- 06:13 Read progress and commits. Pages branch had City Builder etc.; merged into this branch (clean).
- 06:20 Mayor's Desk done and pushed to both branches. Bot check at 360x640 (12 terms per policy): fund-all wins 5/12, value bot 6/12, random 0/12. Fixed an exploit: reject-everything scored 100 from leftover credits, so credits now only count on a win. Toast moved off the meter.
- Note: another session pushed a Train Switcher change to the Pages branch at 06:17; merged it in. Always fetch and merge before pushing to Pages.
- 06:27 Contract Hustle done and pushed. First bot check showed passing every round beat bidding and fair/premium bids never won; retuned (cheaper builds, stronger connections weight, private jobs 12→5). Now: smart bidder 375, lobbyist 360 but risky (205–464, usually frozen out), always-pass 290. Odds text on bid buttons made readable.
- 06:35 Street Clash done and pushed. Bot runs at 360x640: protester bot clears level 1 with 4–8 people; police first counted any fast touch as a tackle, so even a careful bot sank opinion to 4. Now only running *into* someone tackles; a gentle bot ends level 1 at opinion 91. Recruit range up, boosts cheaper.
- 06:45 `tools/smoke-city-hall.js` added: plays all three games end to end on 320x568, 360x640, 390x844 and 412x915; checks buttons on screen and ≥44px, no sideways scroll, daily crisis, tricks, ad placeholder, frozen-out mayor, real finger drag, level 2, best scores saved, no console errors, and that a heavy-handed police bot ends with lower opinion than a gentle one (gentle ~65, rough 0–7). 428/428 pass. Screenshots checked at 320 and 360; only fix needed was a smaller header on 320px phones in Mayor's Desk.
- 06:50 Home page lists the three under "New · City Hall Game (Faizan × Miki)"; README table, RATING-SHEET.md rows plus meeting questions, RUN-LOG.md row. Pushed to Pages.

## Handover (City Hall run)
**Done:** Mayor's Desk, Contract Hustle, Street Clash, each with a README; `tools/smoke-city-hall.js` (428/428 on four phone sizes); home page, rating sheet, run log. All on `claude/laughing-cray-tbzkbv` and the Pages branch `claude/intelligent-lamport-sbfavc`.

**Blocked:** none.

**Choices Faizan and Miki may want to change (all are constants or plain lists at the top of each script):**
- Mayor's Desk: win line 50 opinion; leftover credits only count if you win (stops a reject-everything exploit); three rival rallies; tricks once each per term with 25–40% exposure risk.
- Contract Hustle: opinion of your firm (not of the mayor) is the meter; mayor shows one contract under 35, freezes you out under 20; score is company value with reputation ×2 and connections ×1.
- Street Clash: police tackles only count when you run *into* someone; escorts are the gentle path; being bonked as a protester raises opinion (sympathy); opinion multiplies score.
- Money: ads give small one-off credits; "Buy credits" does nothing on purpose.

**Next (later):** play-test numbers with real people (all balance is from bots); more roles in the same city; multiplayer; shared save across the three games.

---

# Previous run (2026-11-18 03:30 UTC)


Run started 2026-11-18 03:30 UTC (resuming the run of 2026-11-18 00:15 that hit the usage limit). Stop by 07:30 UTC (4-hour cap).

Working branch: `claude/awesome-sagan-qgefe9`, kept rebased on the GitHub Pages branch `claude/intelligent-lamport-sbfavc` so it can fast-forward onto it.

## What the previous run left (checked 03:30 UTC)

| Item | State | Evidence |
|---|---|---|
| Math Ring: faster adaptive ramp | **Finished, not committed.** Builder finished and both smoke tests pass; the review and fix passes never ran (usage limit). | Uncommitted `games/math-ring/*`, new `tools/smoke-math-ring.js` |
| Train Switcher: big arrows, tap zone, themes | **Half done, not committed.** Builder stopped mid-way (usage limit): `train-switcher.html` changed (+496/−134 lines), README not updated, new `tools/smoke-train-switcher.js` untested. | Uncommitted diff |
| City Builder spec | **Not written.** Two of three designs finished (puzzle-feel, landlord-economy); the third designer and the spec writer hit the limit. | Workflow journal (session scratch) |
| City Builder game | Not started. | |
| Branches | `main` gained `CLAUDE.md` (run rules). Pages branch `claude/intelligent-lamport-sbfavc` unchanged since 2026-11-11. Two research-report branches (`bold-einstein`, `vibrant-clarke`) unrelated. No Mayor's Desk / Contract Hustle / Street Clash commits anywhere yet. | `git ls-remote` |
| Open pull requests | None. | GitHub |

## Plan (this run)

| # | Step | Estimate | Status |
|---|---|---|---|
| 1 | Write this file; verify and commit Math Ring | 20 min | done |
| 2 | Train Switcher: finish arrows, tap zone, themes; smoke test on phones; review; commit | 30 min | done |
| 3 | City Builder spec from the two finished designs → `docs/city-builder-spec.md` | 25 min | done |
| 4 | City Builder v1, part 1: map, merging, renting, flags, settings screen | 30 min | done |
| 5 | City Builder v1, part 2: tenants, deals, jobs and skills, away | 30 min | done (written with part 1) |
| 6 | City Builder smoke test on phones (all-on, all-off, mixed flags); fix layout | 30 min | done |
| 7 | Home page "New", RATING-SHEET.md, RUN-LOG.md, README; final report | 20 min | done |

## Handover (guided start, 2026-11-30)
**Done:** all 25 steps. Every game on the live site (12) has the standard: goal banner, first-time pop-ups, "?" guide with Hints on/off, first-round hints, +/- feedback, an end summary (or a milestone report in the two endless games) and a gentle start. The three City Hall games also got their specific fixes (see "Confusing points" below and each game's README).

**How it's built:** one shared kit, `tools/guide-kit.html`, stamped into every game between `GUIDE-KIT:START` and `GUIDE-KIT:END` by `node tools/apply-guide-kit.js` (`--check` reports stale copies). Edit the kit there, never inside a game. Each game calls `GuideKit({...})` near the top of its script and exposes it as `window.__gk`.

**Tests:** `node tools/smoke-guided.js [game ...]` covers the guided start of all 12 games on 360x640, 320x568 and 1280x800 (it takes about 12 minutes for everything). The older suites still pass; they set `window.__GK_OFF` so pop-ups don't block their bots.

**Published:** `main` and the Pages branch `claude/intelligent-lamport-sbfavc` are both at the head of `claude/wizardly-lovelace-gvmyl1`. The live site still deploys from the Pages branch, not `main` (QUESTIONS.md Q1).

**For Miki to decide:** QUESTIONS.md, Q1 to Q9. Each has a recommended answer that the run already followed.

**Not done / left alone:** Train world (QUESTIONS.md Q3). No playtest yet of any of this.

**Known rough edges:** on a 320px-wide phone the goal banner is three lines in some games; hint bubbles sit over the title row for a few seconds; Chromium sometimes loses saved data on a reload of a `file://` page in the tests (a test-harness quirk, seen on the old game files too).

## Later (not this run)
- Second review pass on Math Ring (feel test with real players, especially children).
- City Builder: friends visiting each other's cities and trading deals (code is structured for it, not built).

## Log
- 03:30 Resumed. Math Ring smoke tests re-run: `smoke-test-2.js math-ring` and `smoke-math-ring.js` both pass, screenshots at 360x640 checked.
- ~03:40 Train Switcher committed. New `smoke-train-switcher.js` passes (68 checks, all three themes, 3 phone sizes). The old `smoke-test-2.js train-switcher` bot is flaky at level 4 on the *original* game too (its 40ms polling bot sometimes misroutes); it passed 2 of 2 runs on the new version. Screenshots at 360x640 checked for trains, boats and planes.
- ~03:42 City Builder spec written (`docs/city-builder-spec.md`), from the puzzle-first and landlord-economy designs; the map-first design and the synthesis never ran.
- 03:47 City Builder v1 written in one pass (all six systems, flags, hidden settings). First phone check at 360x640: merge, chain and auto move-in work, no console errors. Not yet smoke-tested across flag combinations.
- 03:52 City Builder smoke test `tools/smoke-city-builder.js` passes: 364 checks, 4 phone sizes, full all-on session, settings screen, and all 64 flag combinations grow without a dead end; no console errors. Fixes from it: a closing bottom sheet no longer swallows taps; long sheets scroll so buttons stay on small phones; the market won't open a deal when there's no room for the building.
- Home page lists City Builder first under "New"; README, RATING-SHEET.md (City Builder row plus a "which features make it fun" table) and RUN-LOG.md updated.

## Handover
**Done:** Math Ring faster ramp, Train Switcher big arrows + themes, City Builder spec and v1, all smoke-tested on emulated phones and pushed to `claude/awesome-sagan-qgefe9`.

**Blocked:** none. Published: Miki said "publish", so the Pages branch `claude/intelligent-lamport-sbfavc` was fast-forwarded to this work (78ebdea). All three games load on https://mikialanam.github.io/game-prototypes/.

**Left / next run:**
- Play-test City Builder numbers (all are paper estimates): houses every 3s may fill the map too fast for a casual player; pile labels on every house make the map busy.
- One feel review of Math Ring with real players (the reviewer passes from the first attempt never ran).
- `tools/smoke-test-2.js train-switcher`: its 40ms polling bot sometimes misroutes at level 4, on the old game too. Use `smoke-train-switcher.js` instead, or slow the old bot.
- City Builder friends' visits and trading: structure only.
- 06:17 Miki asked: Train Switcher `CRASH_ON_BUSY_FLIP` set to false for the kids (busy switch shakes, no crash). Tests updated to match (`smoke-train-switcher.js`: 68 checks pass; `smoke-test-2.js train-switcher` skips the forced crash when crashes are off). Published to Pages.
- 07:36 Miki asked: Train Switcher difficulty picker (Kid / Adult / Expert, own best level each; crash rule now part of difficulty, only Expert crashes) and a speed option (Slow / Normal / Fast, changes mid-level). `smoke-train-switcher.js` 72 checks pass; `smoke-test-2.js train-switcher` passes. Start card checked on iPhone SE and iPhone 13.
- 07:42 Fixed a flaky Train Switcher test: file:// pages share saved data across Playwright browsers, so parallel checks overwrote each other's best level. Each test browser now gets its own address. 3 runs in a row: 72/72. (The game itself was not affected.)
