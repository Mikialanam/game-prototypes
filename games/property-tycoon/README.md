# Property Tycoon (idle)

**File:** [`property-tycoon.html`](property-tycoon.html). Open it in any phone browser.

## Guided start
- **Goal banner** (stays at the top with the coin counter) with a **?** button: one-screen guide, **Hints on/off**, **Sound on/off**.
- **First-time pop-ups** that pause the rent: buy your first property, the yellow rent bar, upgrades (when you can first afford one), the next property, and being one level from a ×2 milestone.
- **⭐ Best value right now** marks the purchase that adds the most rent per coin, while hints are on. It goes away after your third property (`REPORT_FROM`); turn Hints on in the guide to bring it back.
- **Buttons you can't afford yet say how long to wait** ("Buy · 🪙 400 · in 3m 20s"), always.
- **Feedback:** the cost pops off the coin counter when you buy.
- **Progress report** when you buy each new property from the third on: how you did, which property earned most, how long coins sat unspent while the best deal was affordable, and one tip. The game has no rounds, so this stands in for the end-of-round summary.
- The start was already gentle (50 coins buys the first flat), so pacing is unchanged.

## How to play
- You start with 🪙 50: **Buy** the Studio flat. Each property pays **rent automatically** every few seconds (the gold bar).
- Spend rent on the next property (it unlocks one at a time) or **Upgrade** what you own for more rent.
- Levels 10, 25 and 50 double that property's rent.
- Close the page and come back: a **Welcome back** screen shows what your properties earned while you were away (up to 8 hours).
- Progress, and lifetime earnings (the "best score"), are saved on the device. "Reset progress" at the bottom starts over.

## Tunable constants (top of the `<script>`)
`START_MONEY`, the `PROPERTIES` table (price, rent, cycle seconds), `UPGRADE_COST_MULT`, `UPGRADE_COST_GROWTH`, `RENT_PER_LEVEL`, `MILESTONES`, `OFFLINE_RATE`, `OFFLINE_CAP_HOURS`, `OFFLINE_MIN_SECONDS`, `SAVE_EVERY_SECONDS`, `SOUND_ON`.

## Feedback
"+rent" pops on each payout, banner and confetti for every new property and rent-doubling milestone, a coin shower when you collect away earnings.
