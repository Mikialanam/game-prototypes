# Tower Drop (stacking)

**File:** [`tower-drop.html`](tower-drop.html). Open it in any phone browser.

## Guided start
- **Goal banner** with a **?** button (one-screen guide, **Hints on/off**, **Sound on/off**).
- **First-time pop-ups** that pause the swing: tap to drop (first game), perfect drops and the combo that grows the block back (first perfect), overhang being cut (first cut).
- **Feedback on every cut:** "✂ −38 · a bit early" (or "a bit late") under the score, so you can see what the tap cost and which way you were off. Perfect combos that widen the block say "wider!".
- **First-game cue:** for the first 4 floors (`CUE_FLOORS`) a green "TAP!" shows while the block is lined up. Gone after the first game or with Hints off.
- **Warm-up:** the first 3 floors swing at 70% speed (`EASY_FLOORS`, `EASY_SPEED`), then the normal speed curve.
- **End card:** how you did, what helped most, what hurt most, and a tip based on whether you tend to tap early or late.

## How to play
- A block swings across the top of the screen. **Tap** anywhere to drop it onto the tower.
- Any part that hangs over the edge is **cut off** and falls away, so the next block is smaller.
- Land within a few pixels of perfect and it snaps into place: **PERFECT**. Chain perfects for a combo; from 3 in a row the block grows back a little each time.
- Miss the tower completely and it's over. Score = floors built. Best is saved on the device.

## Tunable constants (top of the `<script>`)
`START_WIDTH`, `BLOCK_HEIGHT`, `SWING_SPEED`, `SPEED_UP`, `MAX_SPEED`, `PERFECT_TOLERANCE`, `COMBO_REGROW_AT`, `REGROW_PX`, `DROP_GRAVITY`, `HOVER_GAP`, `TOWER_SCREEN_Y`, `SOUND_ON`.

## Feedback
Falling cut-off pieces, gold sparks and a rising tone on perfects, screen shake on a miss, confetti on a new best.
