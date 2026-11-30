# Run log

One row per overnight run. Miki fills in the verdict column so future runs learn what he liked and rejected.

| Date | Brief | Produced | Miki's verdict |
|---|---|---|---|
| 2026-11-04 | Brief 1: three mobile game prototypes | Glow Grid, Pulse, Math Sprint 60, READMEs, rating sheet, smoke test ([report](reports/2026-11-04-morning-report.md)) | _(pending)_ |
| 2026-11-11 | Five more prototypes | Math Ring, Tower Drop, Train Switcher, Merge a City, Property Tycoon, smoke test `tools/smoke-test-2.js` | _(pending)_ |
| 2026-11-18 | City Builder (Merge a City + Property Tycoon, feature switches); Train Switcher big arrows + themes; Math Ring faster ramp | City Builder + spec (`docs/city-builder-spec.md`), Train Switcher themes (trains, boats, planes), Math Ring adaptive difficulty, smoke tests `smoke-city-builder.js`, `smoke-train-switcher.js`, `smoke-math-ring.js` ([progress](runs/progress.md)). First attempt hit the usage limit; resumed and finished. | _(pending)_ |
| 2026-11-18 | Train Switcher switch controls (a young playtester couldn't work out the arrows) | Settings screen (gear on start and pause cards) with three modes: Tap the rail (default), Lever, Arrow (original); switches visibly swing, the set branch glows, first-time hint per mode on level 1, mode saved; smoke test `tools/smoke-train-controls.js` (83 checks) and a playtest table in RATING-SHEET.md ([progress](runs/progress.md)) | _(pending)_ |
| 2026-11-18 | City Hall Game: three prototypes of Faizan's political strategy game, with Miki's business-owner angle | Mayor's Desk, Contract Hustle, Street Clash (made-up city Port Halden, both sides satirised), READMEs, smoke test `tools/smoke-city-hall.js` (4 phone sizes, 428 checks), meeting questions in RATING-SHEET.md ([progress](runs/progress.md)) | _(pending)_ |
| 2026-11-30 | Guided start for every game (playtest feedback: it isn't clear what to do) | All 12 games: goal banner, first-time pop-ups, "?" guide, first-round hints with an on/off toggle, +/- feedback, end summaries, gentler starts. Street Clash: instant drag, tap-to-move, hit feedback, colours that mean something. Contract Hustle and Mayor's Desk reworked around clear numbers and decision previews. Shared kit `tools/guide-kit.html`, test `tools/smoke-guided.js`, open questions in `QUESTIONS.md` | _(pending)_ |
