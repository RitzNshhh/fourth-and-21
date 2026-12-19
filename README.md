# 4TH & 21 — Hit 21 with Real NFL Stats

Two ways to play to **21** with real NFL stats: the daily **DAILY 21** puzzle and endless **BLACKJACK**.

**Play:** https://ritznshhh.github.io/fourth-and-21/

## 📅 DAILY 21 (default tab)

A competitive daily puzzle: the same 8 blind cards for everyone, every day.

- 8 blind mixed-stat cards from the verified 2–11 deck, each showing team, year/span, name, and a colored stat badge (Rush TDs, Rec TDs, Sacks, Team Wins, Pro Bowls). The value stays hidden as `???`.
- Tap to draft **3 Starters** and bench the other 5. Each tap flips that card to reveal its stat and updates **THE 21 LINE**.
- Get as close to **21** as you can: **exact 21 = PERFECT 21**, **22+ = Bust**.
- Every daily puzzle has at least one 3-card combo that sums to exactly 21. When the round ends, all benched cards flip and one **★ 21 COMBO** is highlighted.
- The puzzle is generated from the date (`YYYY-MM-DD`), so it changes at local midnight.
- Your result and daily streak are saved in your browser and survive a reload.
- **Share on X** opens X compose in a new tab with your result pre-filled (and silently copies it as a fallback). The secondary **Copy** button copies it for texting or group chats.
- The share text is 100% spoiler-free and position-free: it never shows which of the 8 cards you picked. It shows your equipped rank badge, your score, your streak (only if it's above 0), and a non-positional 7-pip 21-line meter (🟩 = exact 21, 🟨 = under 21, 🟥 = Bust, ⬜ = remaining):

```
🃏 4TH & 21 · Daily · Dec 19 · 🏅 PRO BOWLER
🎯 21/21 PERFECT 21! · 🔥 Streak 1
🟩🟩🟩🟩🟩🟩🟩

https://ritznshhh.github.io/fourth-and-21/
```

## 🃏 BLACKJACK (Endless)

Real Blackjack to 21 against the Defense with the mixed-stat deck.

- **Target: 21.** 21 = Blackjack. 22+ = Bust.
- Every card is dealt from one shuffled shoe mixing all 5 stats. A colored badge on every card (yours, the Defense's, and the blind Scout Pick cards) shows which stat it is.
- You get 2 face-up cards. The Defense gets 1 face-up card and 1 hidden Hole Card. Open with exactly 21 and it's a **Natural Blackjack**.
- **HIT:** pick 1 of 2 blind cards (the number is hidden, the stat badge is visible). The card you didn't pick reveals what you dodged. Hit exactly 21 and you auto-Stand.
- **STAND:** lock your hand. The Defense flips its Hole Card and draws until 17+ (18+ in Hard Mode), or busts at 22+.
- **DOUBLE (2×):** on your opening 2 cards, double your stakes for 1 final blind card, then auto-Stand.
- **Hard Mode (⚡):** the Defense stands on 18, and every win or Blackjack earns +25 bonus.
- Tracks your streak and points.

### Fair deck

The shoe holds the **180 verified era-balanced cards worth 2–11** and is shuffled with an unbiased Fisher-Yates shuffle (`Math.random()`), then dealt straight off the top to both you and the Defense. Nothing is cherry-picked. The only guard: an 11 + 11 opening pair (the only possible 2-card bust) swaps its second card with the next non-11 card in the shoe, so no opening hand ever busts.

## 🎨 Shop: two currencies (cosmetics only)

Balances are saved in your browser. Existing single-currency points carry over as 🪙 Chips.

**🪙 Chips** buy Table Themes & Card Backs only.

| Source | Chips |
| --- | --- |
| Blackjack win | +100 🪙 |
| Blackjack (21) | +150 🪙 |
| Double | 2× |
| Hard Mode win bonus | +25 🪙 |
| Daily 21: Perfect 21 | +100 🪙 |
| Daily 21: 18–20 | +75 🪙 |
| Daily 21: 17 or less, or Bust | +50 🪙 |

**🏆 Trophies** are earned only in Daily 21 and buy Rank Badges only. Blackjack never awards Trophies.

| Daily 21 result | Trophies |
| --- | --- |
| Perfect 21 | +3 🏆 |
| 18–20 | +2 🏆 |
| 17 or less, or Bust (played) | +1 🏆 |

- **Table Themes & Card Backs (🪙):** Classic Turf (free), Championship Gold (400 🪙), Midnight Velvet (500 🪙), Ice Frost (600 🪙), Crimson Casino (750 🪙), plus NFL Team Palettes for all 32 teams (300 🪙 each).
- **Rank Badges (🏆):** ROOKIE (free) → STARTER (5 🏆) → PRO BOWLER (15 🏆) → ALL-PRO (35 🏆) → HALL OF FAMER (75 🏆) → GOAT (150 🏆). Your equipped badge shows in the header and on your Daily 21 share.

## Dataset

**180 verified era-balanced 2–11 cards · All 32 teams · 5 mixed stats.** 36 cards per category, values are whole numbers from 2 to 11. Each single-season category is split 12/12/12 across 1999–2009, 2010–2019 and 2020–2025; Pro Bowls are career counts for retired legends. Every category includes all 32 teams.

| Stat | Cards |
| --- | --- |
| Single-Season Rushing TDs | 36 |
| Single-Season Receiving TDs | 36 |
| Single-Season Sacks | 36 |
| Team Regular-Season Wins | 36 |
| Career Pro Bowls | 36 |

Sources: nflverse regular-season player stats and game results (1999–2025), and Pro-Football-Reference Pro Bowl counts (via nflverse draft data), cross-checked with Wikipedia.
