# Questions for Miki

Questions that came up during a run. Each has a recommended answer, and the run carried on using it. Change any of them and the next run will follow.

## Run of 2026-11-30 (guided start for every game)

### Q1. The live site isn't served from `main`. Where should finished games be published?
**What I found:** `main` only had CLAUDE.md and README.md. Every game lives on the branch `claude/intelligent-lamport-sbfavc`, and the live link serves exactly that branch (checked byte for byte). So "merge to main" alone would not update the live site.

**What I'm doing (recommended):** after each finished game, merge to `main` as asked **and** fast-forward the Pages branch `claude/intelligent-lamport-sbfavc`, because the point of the instruction was "so GitHub Pages updates". From now on `main` holds everything.

**For you to do when convenient:** in GitHub, Settings > Pages, switch the source branch to `main`. After that the Pages branch isn't needed and a plain merge to `main` publishes.

### Q2. Train Switcher's Cars theme and vehicle types are finished but were never published. Publish them with the guided start?
**What I found:** the branch `claude/serene-brahmagupta-k4uwiz` has the Cars theme and the vehicle types, tested, with a note "publish once Miki says so". The live Train Switcher doesn't have them.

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
