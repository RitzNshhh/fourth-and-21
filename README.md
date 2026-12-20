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
- The share text is 100% spoiler-free: it never shows which of the 8 cards you picked. It shows your equipped rank badge, your score, your streak (only if it's above 0), and the game link:

```
🃏 4TH & 21 · Daily · Dec 19 · 🏅 PRO BOWLER
🎯 21/21 PERFECT 21! · 🔥 Streak 1

https://ritznshhh.github.io/fourth-and-21/
```

## 🃏 BLACKJACK (Endless)

Real Blackjack to 21 against the Defense with the mixed-stat deck.

- **Target: 21.** 21 = Blackjack. 22+ = Bust.
- Every card is dealt from one shuffled shoe mixing all 5 stats. A colored badge on every card (yours, the Defense's, and the blind Scout Pick cards) shows which stat it is.
- You get 2 face-up cards. The Defense gets 1 face-up card and 1 hidden Hole Card. Open with exactly 21 and it's a **Natural Blackjack**.
- **HIT:** pick 1 of 2 blind cards (the number is hidden, the stat badge is visible). The card you didn't pick reveals what you dodged. Hit exactly 21 and you auto-Stand.
- **STAND:** lock your hand. The Defense flips its Hole Card and draws until 17+ (18+ in Hard Mode), or busts at 22+.
- **DOUBLE (2×):** on your opening 2 cards, double your bet for 1 final blind card, then auto-Stand. Only available if your Chips cover the extra bet.
- **Hard Mode (⚡):** the Defense stands on 18, and winning profits get a +25% bonus (HARD +25%).
- Tracks your win streak and **Best Bankroll**.

### 🪙 Chip betting

- Pick a bet with the chip pills **25 · 50 · 100 · 250 · ALL IN**, then tap **DEAL**. Your last bet is remembered, so the next deal is still one tap. Pills above your balance are disabled.
- The bet is taken from your Chips when you deal, and the table shows it (for example `BET 100 🪙`, or `BET 200 🪙 (2×)` after a Double).
- **Win:** +1× bet profit. **Natural or 2-card+ Blackjack (21):** 3:2, +1.5× bet (rounded). **Push:** bet returned. **Loss or Bust:** you lose the bet.
- **Double** doubles the bet, so you win double or lose double.
- **Hard Mode:** winning profits ×1.25 (rounded), for example +125 🪙 on a 100 win or +188 🪙 on a 100 Blackjack.
- New players start with **500 🪙**. If you drop below 25 🪙 between hands, a **FREE REBUY +250 🪙** button appears so you can keep playing.
- If you reload in the middle of a hand, the hand isn't resumed and your bet is refunded.
- Betting uses 🪙 Chips only. 🏆 Trophies never change in Blackjack.

## 🎰 Daily Bonus Spin

- One free spin per day. On a very first visit, How to Play opens, and closing it opens today's spin if it is unused. On later visits, today's spin opens on page load if it is still unused; once used, nothing opens. The **🎰 SPIN** button in the Blackjack status line and the Shop header opens it too. Closing it with **LATER** keeps today's spin available.
- Three reels spin and stop left to right. Prizes are Chips only: +100, +150, +250, +400, +500, or a rare **+1,000 🪙 JACKPOT**. It never awards 🏆 Trophies.

### Fair deck

The shoe holds the **180 verified era-balanced cards worth 2–11** and is shuffled with an unbiased Fisher-Yates shuffle (`Math.random()`), then dealt straight off the top to both you and the Defense. Nothing is cherry-picked. The only guard: an 11 + 11 opening pair (the only possible 2-card bust) swaps its second card with the next non-11 card in the shoe, so no opening hand ever busts.

## 🎨 Shop: two currencies (cosmetics only)

Balances are saved in your browser. Existing single-currency points carry over as 🪙 Chips.

**🪙 Chips** buy Table Themes & Card Backs only.

| Source | Chips |
| --- | --- |
| Starting bankroll (new players) | 500 🪙 |
| Blackjack win | +1× bet profit (bet returned) |
| Blackjack (21) | 3:2, +1.5× bet profit |
| Blackjack push | 0 (bet returned) |
| Blackjack loss or Bust | −1× bet |
| Double | bet doubled |
| Hard Mode | winning profits +25% |
| Free rebuy (below 25 🪙) | +250 🪙 |
| Daily Bonus Spin | +100 to +1,000 🪙, once per day |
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

## Credits

Built by [@RitzNshhh](https://x.com/RitzNshhh) · Follow on X.

## Sync Progress Across Browsers

Open **? How to Play** and use **Sync Progress** at the bottom.

- **Copy Transfer Link**: open the copied link in the other browser (for example Safari instead of the X app browser). Progress is imported and merged automatically.
- **Copy Save Code** + **Import Save Code**: paste the code in the other browser instead of using the link.
- Merging keeps Daily 21 results from both browsers, keeps every unlocked theme and badge, and keeps the best streaks and best bankroll. Progress is never erased by an import.
- Everything stays on the device: the Transfer Link carries the save in the part of the URL after `#`, which browsers never send to a server.

### Optional automatic cloud sync (not active yet)

The `worker/` folder and `.github/workflows/deploy-sync-worker.yml` (only on the default branch) hold a free Cloudflare Worker + D1 backend for automatic sync across browsers. It stays off while `SYNC_API_URL` in `app.js` is empty. To turn it on: deploy the Worker with the workflow, set `SYNC_API_URL` to the Worker URL, and add `connect-src 'self' https://<worker>.workers.dev;` to the Content-Security-Policy in `index.html`.
