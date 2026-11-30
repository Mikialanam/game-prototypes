# Questions for Miki

Questions that came up during a run. Each has a recommended answer, and the run carried on using it. Change any of them and the next run will follow.

## Run of 2026-11-30 (guided start for every game)

### Q1. The live site isn't served from `main`. Where should finished games be published?
**What I found:** `main` only had CLAUDE.md and README.md. Every game lives on the branch `claude/intelligent-lamport-sbfavc`, and the live link serves exactly that branch (checked byte for byte). So "merge to main" alone would not update the live site.

**What I'm doing (recommended):** after each finished game, merge to `main` as asked **and** fast-forward the Pages branch `claude/intelligent-lamport-sbfavc`, because the point of the instruction was "so GitHub Pages updates". From now on `main` holds everything.

**For you to do when convenient:** in GitHub, Settings > Pages, switch the source branch to `main`. After that the Pages branch isn't needed and a plain merge to `main` publishes.

### Q2. Train Switcher's Cars theme and vehicle types are finished but were never published. Publish them with the guided start?
**What I found:** the branch `claude/serene-brahmagupta-k4uwiz` has the Cars theme and the vehicle types, tested, with a note "publish once Miki says so". The live Train Switcher doesn't have them.

**Done (2026-11-30):** nothing came back, so I followed the recommendation: Cars and vehicle types are merged and went live together with the Train Switcher hints. To take Cars back out, remove `cars` from `THEMES` at the top of the file.

**Recommended:** yes, build the Train Switcher hints on top of that version and publish both together. Otherwise the hint work would have to be redone on the newer file later. Train Switcher is near the end of the plan, so this happens last; tell me before then if you'd rather keep Cars back.

### Q3. Train world (the track-laying toy) is on its own branch and not on the live site. Apply the standard to it?
**What I found:** `train-world/index.html` on `claude/jolly-pasteur-tohvw5`. Its brief was "no text, no money, no score, no timers", a sandbox for a young child.

**Recommended:** leave it alone. A goal banner, hints and round summaries would go against its own brief, and it has no rounds. It stays on its branch, unpublished.

### Q4. Street Clash: should the protester also follow the finger instantly?
**What I did:** the police officer now follows your finger or mouse straight away, as asked. The protester still runs at running speed toward your finger (and now also has tap-to-move), because the police chase at 78% of your speed: if the protester teleported to the finger, nobody could ever catch you and the side would have no game left.

**Recommended:** keep it. If the protester still feels slow in a playtest, raise `PLAYER_SPEED` (top of the file) rather than making it instant.

### Q5. Street Clash: tackles now need a fast swipe. OK?
**What I did:** before, any full-speed contact was a tackle, which was most contacts. With the officer following the finger instantly that rule would tackle everyone, so now: tap a marcher or drag onto them slowly = escort, swipe fast through them (or use Charge) = tackle. The rule "gentle = escort, fast = tackle" is the same; the numbers changed (`TACKLE_SPEED`).

**Recommended:** keep it and adjust `TACKLE_SPEED` after a playtest (higher = harder to tackle by accident).

### Q6. In the 10-round games, how long should hints last?
**What I did:** in Contract Hustle and Mayor's Desk a "round" is one decision, so "hints during the first round" would be gone after one tap. Hints there last for the **first full game** and then turn off (the toggle in the "?" guide turns them back on). In the arcade games, hints last for the first level.

**Recommended:** keep it. Say if you'd rather they stop after round 3 or so.

### Q7. Contract Hustle: the first two rounds are now easier. OK?
**What I did:** round 1 only offers small one-round jobs the public likes, and the two rival firms bid high in rounds 1 and 2, so a Fair bid usually wins (before, a Fair bid in round 1 won about a quarter of the time, so a new player's first try usually failed). From round 3 everything is as before. Scores come out roughly 20 to 30 higher than before.

**Recommended:** keep it. `EASY_ROUNDS` at the top of the file switches it off.

### Q8. Mayor's Desk: "Public Opinion" now reads "Public Approval". Keep?
**What I did:** you described the previews as "budget down, approval up", so in Mayor's Desk the meter is labelled Public Approval and the credits are called your budget. Nothing else changed. Contract Hustle and Street Clash still say Public Opinion (there it's the public's view of a firm or of the police, not a mayor's approval rating).

**Recommended:** keep it. It's a one-word change either way.

### Q9. Mayor's Desk: every choice now needs two taps (preview, then Confirm). OK?
**What I did:** as asked, a choice is previewed before it's confirmed, so each decision is two taps instead of one. Previews stay on after the first term, because they're how you see what a choice does.

**Recommended:** keep it. If it feels slow after a few games, a "Skip previews" switch in the guide is a small addition.
