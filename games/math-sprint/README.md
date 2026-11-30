# Math Sprint 60 (trivia / math sprint)

**File:** [`math-sprint.html`](math-sprint.html). Open it in any phone browser. There's nothing to install.

## Guided start
- **Goal banner** with a **?** button (one-screen guide and **Hints on/off**). The game has no sound.
- **First-time pop-up** that holds the clock at 60: +10 per right answer, 5 in a row doubles it, a wrong answer costs 3 seconds and the run.
- **Feedback:** "+10" (or "+20" on a multiplier) pops at the score, "−3s" at the clock, and after a wrong answer the right one flashes green and yours red.
- **Hints on the first sprint:** "3 in a row. Two more and your points double", "5 in a row: ×2!", "Wrong: −3s and the run of 4 is gone. It was 14", and "15 seconds left".
- **End card:** how you did, what helped most (bonus points from multipliers), what hurt most (seconds and multipliers lost to wrong answers) and one tip.
- The start was already gentle (single-digit sums first), so difficulty is unchanged.

## How to play
- You have 60 seconds. Tap the right answer out of 4 big buttons.
- Each right answer is worth 10 points × your multiplier. Every 5 in a row adds ×1.
- A wrong answer costs **3 seconds** and resets your combo.
- Questions get harder as you go: + and − first, then ×, then ÷, then two-digit sums.
- **Today's question sequence is the same for everyone**, so scores are directly comparable.

## What makes it addictive
- **Fixed 60 seconds:** short, with a clear end, and easy to fit into a spare minute.
- **Same questions all day:** your second try is faster because you've seen them. Beating "today's best" feels attainable.
- **The combo multiplier rewards care over speed.** One slip costs a lot, which keeps you tense.
- **Built-in brag stats:** score, accuracy and best run.

## Come-back hook
A daily play streak, today's best and the all-time best are all saved in `localStorage`. The questions change every day.

## Monetisation placeholders
- A banner ad slot at the bottom, labelled. There is no ad network.
- 🏆 A prize pool screen showing a demo daily leaderboard with $10 / $5 / $1. It's clearly marked DEMO, with no payment code.

## If picked, what comes next
1. Add trivia packs (general knowledge, sport, local topics) next to maths. Same engine, different question source.
2. Make one ranked attempt per day count for the leaderboard, with unlimited practice. This fits the prize format and limits answer-memorising.
3. Add a rewarded ad for "+10 seconds", or for a second ranked attempt.
4. Add friend leagues or office leagues, where a short code shares a private leaderboard.
5. Note: a skill-based prize game is legally different from games of chance in many places. Confirm with the lawyer before anything real.
