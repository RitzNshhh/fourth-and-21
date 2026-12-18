// 4TH & GOAL v3 — NFL Stat-Cap Blackjack Engine
(function () {
  "use strict";

  const DATA = window.FOURTH_AND_GOAL_DATA;
  const STORAGE_KEY = "fourth_and_goal_v3";
  const LIVE_URL = "https://ritznshhh.github.io/fourth-and-goal-nfl/";

  function safeNum(v, fallback) {
    const n = Number(v);
    return Number.isFinite(n) ? n : (fallback || 0);
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function formatShortDate(dateKey) {
    const p = dateKey.split("-");
    const d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function fmtNum(n) {
    return safeNum(n, 0).toLocaleString("en-US");
  }

  function shortYear(y) {
    return "'" + String(y).slice(-2);
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function loadState() {
    const def = {
      dailyStreak: 0, lastDailyDate: null, dailyCompleted: {},
      endlessStreak: 0, endlessBestStreak: 0, endlessPts: 0,
      hardMode: false, soundOn: true, seenHelp: false
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return def;
      const cleanDaily = {};
      if (parsed.dailyCompleted && typeof parsed.dailyCompleted === "object") {
        Object.keys(parsed.dailyCompleted).forEach(function (k) {
          const entry = parsed.dailyCompleted[k];
          if (entry && Array.isArray(entry.hands)) {
            cleanDaily[k] = {
              hands: entry.hands.map(function (h) {
                return {
                  catId: String(h.catId || ""),
                  shortName: String(h.shortName || ""),
                  playerTotal: safeNum(h.playerTotal, 0),
                  defTotal: safeNum(h.defTotal, 0),
                  target: safeNum(h.target, 1),
                  playerPct: safeNum(h.playerPct, 0),
                  defPct: safeNum(h.defPct, 0),
                  cardsCount: safeNum(h.cardsCount, 2),
                  doubled: !!h.doubled,
                  hard: !!h.hard,
                  outcome: String(h.outcome || "loss"),
                  pts: safeNum(h.pts, 0)
                };
              })
            };
          }
        });
      }
      return {
        dailyStreak: safeNum(parsed.dailyStreak, 0),
        lastDailyDate: typeof parsed.lastDailyDate === "string" ? parsed.lastDailyDate : null,
        dailyCompleted: cleanDaily,
        endlessStreak: safeNum(parsed.endlessStreak, 0),
        endlessBestStreak: safeNum(parsed.endlessBestStreak, 0),
        endlessPts: safeNum(parsed.endlessPts, 0),
        hardMode: !!parsed.hardMode,
        soundOn: parsed.soundOn !== false,
        seenHelp: !!parsed.seenHelp
      };
    } catch (_) {
      return def;
    }
  }

  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  const persisted = loadState();
  let hardMode = !!persisted.hardMode;
  let soundOn = persisted.soundOn !== false;

  function bjPct() { return hardMode ? 97 : 95; }
  function defStandPct() { return hardMode ? 82 : 78; }
  function hardBonus() { return hardMode ? 25 : 0; }

  const Sound = (function () {
    let ctx = null;
    function ac() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") ctx.resume().catch(function () {});
      return ctx;
    }
    function tone(freq, start, dur, type, gain, glideTo) {
      const c = ac();
      if (!c) return;
      const t0 = c.currentTime + start;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(freq, t0);
      if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain || 0.14, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.02);
    }
    function play(kind) {
      if (!soundOn) return;
      try {
        if (kind === "deal") {
          tone(520, 0, 0.055, "triangle", 0.12, 240);
          tone(980, 0.02, 0.04, "sine", 0.06, 620);
        } else if (kind === "win") {
          tone(2200, 0, 0.07, "sine", 0.09);
          tone(587.33, 0.05, 0.14, "triangle", 0.15);
          tone(880, 0.14, 0.24, "triangle", 0.16);
        } else if (kind === "blackjack") {
          [349.23, 440, 523.25, 698.46, 880].forEach(function (f, i) {
            tone(f, i * 0.045, 0.85, "sawtooth", 0.06);
          });
        } else if (kind === "bust" || kind === "loss") {
          tone(196, 0, 0.45, "square", 0.1, 110);
          tone(185, 0, 0.45, "sawtooth", 0.07, 98);
        } else if (kind === "push") {
          tone(440, 0, 0.12, "sine", 0.11);
          tone(440, 0.15, 0.14, "sine", 0.11);
        }
      } catch (_) {}
    }
    return { play: play, unlock: ac };
  })();

  const $ = function (id) { return document.getElementById(id); };
  const el = {
    btnDaily: $("btn-mode-daily"),
    btnEndless: $("btn-mode-endless"),
    btnHard: $("btn-hard"),
    btnSound: $("btn-sound"),
    btnHelp: $("btn-help"),
    helpModal: $("help-modal"),
    btnCloseHelp: $("btn-close-help"),
    btnStartPlaying: $("btn-start-playing"),
    helpStandPct: $("help-stand-pct"),
    scBjRange: $("sc-bj-range"),
    scBjPts: $("sc-bj-pts"),
    scWinPts: $("sc-win-pts"),
    catFilterBar: $("cat-filter-bar"),
    capStrip: $("cap-strip"),
    catPill: $("cat-pill"),
    handBadge: $("hand-badge"),
    streakChip: $("streak-chip"),
    capReadout: $("cap-readout"),
    feltTable: $("felt-table"),
    defRuleLabel: $("def-rule-label"),
    defScorePill: $("def-score-pill"),
    defCards: $("def-cards"),
    line21Helper: $("line21-helper"),
    line21Bj: $("line21-bj"),
    line21Fill: $("line21-fill"),
    line21DefTick: $("line21-def-tick"),
    tickStand: $("tick-stand"),
    tickBj: $("tick-bj"),
    arcText: $("arc-text"),
    outcomeStamp: $("outcome-stamp"),
    doubleTag: $("double-tag"),
    playerScorePill: $("player-score-pill"),
    playerCards: $("player-cards"),
    scoutTray: $("scout-tray"),
    scoutTitle: $("scout-title"),
    btnCancelScout: $("btn-cancel-scout"),
    scoutCards: $("scout-cards"),
    actionRail: $("action-rail"),
    btnHit: $("btn-hit"),
    btnStand: $("btn-stand"),
    btnDouble: $("btn-double"),
    nextBar: $("next-bar"),
    btnNextHand: $("btn-next-hand"),
    summaryCard: $("summary-card"),
    summaryKicker: $("summary-kicker"),
    summaryScore: $("summary-score"),
    summarySub: $("summary-sub"),
    summaryHands: $("summary-hands"),
    btnShare: $("btn-share"),
    btnPlayEndless: $("btn-play-endless"),
    nextDailyTimer: $("next-daily-timer")
  };

  let session = null;
  let timerInterval = null;
  let endlessCatFilter = "all";

  function getDailyCategories(dateKey) {
    const rng = mulberry32(hashString("4th-and-goal-v3-daily-" + dateKey));
    return shuffle(DATA.categories, rng).slice(0, 3);
  }

  function sumCards(cards) {
    return cards.reduce(function (s, c) { return s + safeNum(c.val, 0); }, 0);
  }

  function buildCardNode(card, hidden, animate) {
    const wrap = document.createElement("div");
    wrap.className = "bj-card" + (hidden ? " is-hidden" : "") + (animate ? " deal-in" : "");

    const front = document.createElement("div");
    front.className = "card-face card-front";

    const bar = document.createElement("div");
    bar.className = "card-team-bar";
    bar.style.background = DATA.teamColors[card.team] || "#4B92DB";

    const corner = document.createElement("div");
    corner.className = "card-corner mono";
    const abbr = document.createElement("span");
    abbr.className = "card-team-abbr";
    abbr.textContent = card.team;
    const yr = document.createElement("span");
    yr.textContent = shortYear(card.year);
    corner.appendChild(abbr);
    corner.appendChild(yr);

    const pname = document.createElement("div");
    pname.className = "card-player";
    pname.textContent = card.name;

    const swrap = document.createElement("div");
    swrap.className = "card-stat-wrap";
    const sval = document.createElement("span");
    sval.className = "card-stat";
    sval.textContent = fmtNum(card.val);
    const sunit = document.createElement("span");
    sunit.className = "card-unit mono";
    sunit.textContent = session.hand.cat.unit.toUpperCase();
    swrap.appendChild(sval);
    swrap.appendChild(sunit);

    front.appendChild(bar);
    front.appendChild(corner);
    front.appendChild(pname);
    front.appendChild(swrap);

    const back = document.createElement("div");
    back.className = "card-face card-back";
    const emb = document.createElement("div");
    emb.className = "back-emblem";
    emb.textContent = "4G";
    const bsub = document.createElement("div");
    bsub.className = "back-sub mono";
    bsub.textContent = "HOLE CARD";
    back.appendChild(emb);
    back.appendChild(bsub);

    wrap.appendChild(front);
    wrap.appendChild(back);
    return wrap;
  }

  function applyRowCompaction(container, count) {
    container.classList.remove("compact-3", "compact-4", "compact-5");
    if (count === 3) container.classList.add("compact-3");
    else if (count === 4) container.classList.add("compact-4");
    else if (count >= 5) container.classList.add("compact-5");
  }

  function syncSettingsUI() {
    el.btnSound.textContent = soundOn ? "🔊" : "🔇";
    el.btnSound.setAttribute("aria-pressed", String(soundOn));
    el.btnSound.setAttribute("aria-label", soundOn ? "Sound on" : "Sound off");

    el.btnHard.classList.toggle("active", hardMode);
    el.btnHard.setAttribute("aria-pressed", String(hardMode));

    const st = defStandPct();
    const bj = bjPct();
    el.defRuleLabel.textContent = "STANDS " + st + "%";
    el.tickStand.textContent = "DEF " + st + "%";
    el.tickBj.textContent = bj + "% BJ";
    el.arcText.textContent = "DEFENSE STANDS ON " + st + "% · HIT OR STAND · OVER CAP = BUST";
    el.line21Bj.style.left = bj + "%";
    el.line21Bj.style.width = (100 - bj) + "%";

    el.helpStandPct.textContent = st + "%";
    el.scBjRange.textContent = bj + "–100%";
    el.scBjPts.textContent = "+" + (150 + hardBonus());
    el.scWinPts.textContent = "+" + (100 + hardBonus());
  }

  function updateStreakChip() {
    if (session && session.mode === "endless") {
      el.streakChip.textContent = "🔥 " + safeNum(persisted.endlessStreak, 0) + " · " + fmtNum(persisted.endlessPts) + "p";
    } else {
      el.streakChip.textContent = "🔥 " + safeNum(persisted.dailyStreak, 0);
    }
  }

  function startMode(mode) {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }

    el.btnDaily.classList.toggle("active", mode === "daily");
    el.btnDaily.setAttribute("aria-selected", String(mode === "daily"));
    el.btnEndless.classList.toggle("active", mode === "endless");
    el.btnEndless.setAttribute("aria-selected", String(mode === "endless"));
    el.catFilterBar.classList.toggle("hidden", mode !== "endless");

    const todayKey = getTodayKey();

    if (mode === "daily") {
      const saved = persisted.dailyCompleted[todayKey];
      if (saved && saved.hands && saved.hands.length === 3) {
        session = { mode: "daily", dateKey: todayKey, handsCompleted: saved.hands, finished: true };
        renderSummary();
        updateStreakChip();
        return;
      }

      session = {
        mode: "daily", dateKey: todayKey,
        categories: getDailyCategories(todayKey),
        handIdx: 0, handsCompleted: [], finished: false
      };
      initHand();
    } else {
      session = {
        mode: "endless",
        rng: mulberry32((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0),
        lastCatId: null, handIdx: 0, handsCompleted: [], finished: false
      };
      initHand();
    }
    updateStreakChip();
  }

  function pickEndlessCategory() {
    if (endlessCatFilter !== "all") {
      const exact = DATA.categories.find(function (c) { return c.id === endlessCatFilter; });
      if (exact) return exact;
    }
    const pool = DATA.categories.filter(function (c) { return c.id !== session.lastCatId; });
    const chosen = pool[Math.floor(session.rng() * pool.length)];
    session.lastCatId = chosen.id;
    return chosen;
  }

  function initHand() {
    const cat = session.mode === "daily" ? session.categories[session.handIdx] : pickEndlessCategory();
    const rng = session.mode === "daily"
      ? mulberry32(hashString("hand-v3-" + session.dateKey + "-" + session.handIdx + "-" + cat.id))
      : session.rng;

    const deck = shuffle(cat.players, rng);
    const pCards = [deck.shift(), deck.shift()];
    const dCards = [deck.shift(), deck.shift()];

    session.hand = {
      cat: cat, rng: rng, deck: deck,
      playerCards: pCards, defCards: dCards,
      holeHidden: true, doubled: false,
      phase: "player", scoutMode: "hit", scoutOptions: [], result: null
    };

    el.summaryCard.classList.add("hidden");
    el.capStrip.classList.remove("hidden");
    el.feltTable.classList.remove("hidden", "shake", "glow-bj", "glow-win");
    el.outcomeStamp.classList.add("hidden");
    el.scoutTray.classList.add("hidden");
    el.nextBar.classList.add("hidden");
    el.actionRail.classList.remove("hidden");

    el.defCards.innerHTML = "";
    el.defCards.appendChild(buildCardNode(dCards[0], false, true));
    el.defCards.appendChild(buildCardNode(dCards[1], true, true));
    applyRowCompaction(el.defCards, 2);

    el.playerCards.innerHTML = "";
    el.playerCards.appendChild(buildCardNode(pCards[0], false, true));
    el.playerCards.appendChild(buildCardNode(pCards[1], false, true));
    applyRowCompaction(el.playerCards, 2);

    renderMetersAndControls();
  }

  function renderMetersAndControls() {
    const h = session.hand;
    const cat = h.cat;
    const pTot = sumCards(h.playerCards);
    const pPct = (pTot / cat.target) * 100;
    const rem = cat.target - pTot;

    const dVis = h.holeHidden ? h.defCards[0].val : sumCards(h.defCards);
    const dPct = (dVis / cat.target) * 100;

    el.catPill.textContent = cat.name.toUpperCase();
    el.handBadge.textContent = session.mode === "daily" ? "HAND " + (session.handIdx + 1) + "/3" : "HAND #" + (session.handIdx + 1);
    el.capReadout.textContent = "CAP " + fmtNum(cat.target);
    el.doubleTag.classList.toggle("hidden", !h.doubled);

    el.defScorePill.className = "score-pill mono";
    if (h.holeHidden) {
      el.defScorePill.textContent = fmtNum(dVis) + " + ?";
    } else {
      el.defScorePill.textContent = fmtNum(dVis) + " (" + dPct.toFixed(0) + "%)";
      if (dVis > cat.target) el.defScorePill.classList.add("state-bust");
      else if (dPct >= bjPct()) el.defScorePill.classList.add("state-bj");
    }

    el.playerScorePill.className = "score-pill player-pill mono";
    if (pTot > cat.target) {
      el.playerScorePill.textContent = fmtNum(pTot) + " · BUST";
      el.playerScorePill.classList.add("state-bust");
    } else {
      el.playerScorePill.textContent = fmtNum(pTot) + " / " + fmtNum(cat.target) + " · " + fmtNum(rem) + " left";
      if (pPct >= bjPct()) el.playerScorePill.classList.add("state-bj");
      else if (pPct >= 78) el.playerScorePill.classList.add("state-good");
    }

    el.line21Helper.textContent = pTot > cat.target
      ? "+" + fmtNum(pTot - cat.target) + " OVER CAP"
      : fmtNum(pTot) + " / " + fmtNum(cat.target) + " (" + pPct.toFixed(1) + "%)";

    el.line21Fill.className = "line21-fill";
    if (pTot > cat.target) el.line21Fill.classList.add("fill-bust");
    else if (pPct >= bjPct()) el.line21Fill.classList.add("fill-bj");
    el.line21Fill.style.width = Math.min(100, pPct).toFixed(2) + "%";
    el.line21DefTick.style.left = Math.min(99, dPct).toFixed(2) + "%";

    const canAct = h.phase === "player";
    const canDraw = h.deck.length >= 2;
    el.btnHit.disabled = !canAct || !canDraw || pTot >= cat.target;
    el.btnStand.disabled = !canAct;
    el.btnDouble.disabled = !canAct || !canDraw || h.playerCards.length !== 2 || pTot >= cat.target;
  }

  function openScoutPicker(mode) {
    const h = session.hand;
    if (h.phase !== "player" || h.deck.length < 2) return;
    Sound.unlock();

    h.phase = "scout";
    h.scoutMode = mode;
    h.scoutOptions = [h.deck.shift(), h.deck.shift()];

    el.scoutTitle.textContent = mode === "double"
      ? "DOUBLE DOWN (2×) · PICK YOUR FINAL CARD"
      : "SCOUT PICK · TAP 1 BLIND CARD";
    el.btnCancelScout.classList.remove("hidden");
    el.scoutCards.innerHTML = "";

    h.scoutOptions.forEach(function (card, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scout-btn";

      const bar = document.createElement("div");
      bar.className = "scout-bar";
      bar.style.background = DATA.teamColors[card.team] || "#4B92DB";

      const meta = document.createElement("div");
      meta.className = "scout-meta mono";
      const tm = document.createElement("span");
      tm.textContent = card.team + " · " + card.pos;
      const yr = document.createElement("span");
      yr.textContent = String(card.year);
      meta.appendChild(tm);
      meta.appendChild(yr);

      const nm = document.createElement("div");
      nm.className = "scout-name";
      nm.textContent = card.name;

      const rev = document.createElement("div");
      rev.className = "scout-reveal mono";
      rev.textContent = "???";

      btn.appendChild(bar);
      btn.appendChild(meta);
      btn.appendChild(nm);
      btn.appendChild(rev);

      btn.addEventListener("click", function () { onPickScoutCard(idx); });
      el.scoutCards.appendChild(btn);
    });

    el.scoutTray.classList.remove("hidden");
    renderMetersAndControls();
  }

  function cancelScoutPicker() {
    const h = session.hand;
    if (h.phase !== "scout") return;
    h.deck.unshift(h.scoutOptions[0], h.scoutOptions[1]);
    h.scoutOptions = [];
    h.phase = "player";
    el.scoutTray.classList.add("hidden");
    renderMetersAndControls();
  }

  async function onPickScoutCard(chosenIdx) {
    const h = session.hand;
    if (h.phase !== "scout") return;

    h.phase = "dealer";
    el.btnCancelScout.classList.add("hidden");

    const btns = el.scoutCards.querySelectorAll(".scout-btn");
    btns.forEach(function (b, idx) {
      b.disabled = true;
      const card = h.scoutOptions[idx];
      const rev = b.querySelector(".scout-reveal");
      rev.textContent = fmtNum(card.val) + " " + h.cat.unit;
      if (idx === chosenIdx) b.classList.add("picked");
      else b.classList.add("dodged");
    });

    const chosen = h.scoutOptions[chosenIdx];
    if (h.scoutMode === "double") h.doubled = true;

    h.playerCards.push(chosen);
    el.playerCards.appendChild(buildCardNode(chosen, false, true));
    applyRowCompaction(el.playerCards, h.playerCards.length);
    Sound.play("deal");
    renderMetersAndControls();

    await sleep(900);
    el.scoutTray.classList.add("hidden");

    const pTot = sumCards(h.playerCards);
    if (pTot > h.cat.target) {
      h.holeHidden = false;
      const holeNode = el.defCards.children[1];
      if (holeNode) holeNode.classList.remove("is-hidden");
      resolveHand();
      return;
    }

    if (h.scoutMode === "double" || pTot === h.cat.target) {
      await runDefenseTurn();
    } else {
      h.phase = "player";
      renderMetersAndControls();
    }
  }

  async function onStand() {
    const h = session.hand;
    if (h.phase !== "player") return;
    Sound.unlock();
    h.phase = "dealer";
    renderMetersAndControls();
    await runDefenseTurn();
  }

  async function runDefenseTurn() {
    const h = session.hand;
    h.phase = "dealer";
    renderMetersAndControls();

    await sleep(250);
    h.holeHidden = false;
    const holeNode = el.defCards.children[1];
    if (holeNode) holeNode.classList.remove("is-hidden");
    Sound.play("deal");
    renderMetersAndControls();

    const standLine = (defStandPct() / 100) * h.cat.target;
    while (sumCards(h.defCards) < standLine && h.deck.length > 0) {
      await sleep(400);
      const nextCard = h.deck.shift();
      h.defCards.push(nextCard);
      el.defCards.appendChild(buildCardNode(nextCard, false, true));
      applyRowCompaction(el.defCards, h.defCards.length);
      Sound.play("deal");
      renderMetersAndControls();
    }

    await sleep(200);
    resolveHand();
  }

  function resolveHand() {
    const h = session.hand;
    const cat = h.cat;
    const pTot = sumCards(h.playerCards);
    const dTot = sumCards(h.defCards);
    const pPct = (pTot / cat.target) * 100;
    const dPct = (dTot / cat.target) * 100;
    const pBJ = pTot <= cat.target && pPct >= bjPct();
    const dBJ = dTot <= cat.target && dPct >= bjPct();
    const mult = h.doubled ? 2 : 1;

    let outcome = "loss";
    let pts = 0;
    let stampText = "";

    if (pTot > cat.target) {
      outcome = "bust";
      pts = 0;
      stampText = "BUST · +" + fmtNum(pTot - cat.target) + " OVER · 0 PTS";
      el.feltTable.classList.remove("shake");
      void el.feltTable.offsetWidth;
      el.feltTable.classList.add("shake");
      Sound.play("bust");
    } else if (dTot > cat.target) {
      outcome = pBJ ? "blackjack" : "win";
      pts = (pBJ ? 150 : 100) * mult + hardBonus();
      stampText = (pBJ ? "BLACKJACK! · " : "DEFENSE BUSTS! · ") + "+" + pts + " PTS";
      el.feltTable.classList.add(pBJ ? "glow-bj" : "glow-win");
      Sound.play(pBJ ? "blackjack" : "win");
    } else if (pBJ && !dBJ) {
      outcome = "blackjack";
      pts = 150 * mult + hardBonus();
      stampText = "BLACKJACK! (" + pPct.toFixed(1) + "%) · +" + pts + " PTS";
      el.feltTable.classList.add("glow-bj");
      Sound.play("blackjack");
    } else if (!pBJ && dBJ) {
      outcome = "loss";
      pts = 0;
      stampText = "DEFENSE BLACKJACK · 0 PTS";
      Sound.play("loss");
    } else if (pTot > dTot) {
      outcome = pBJ ? "blackjack" : "win";
      pts = (pBJ ? 150 : 100) * mult + hardBonus();
      stampText = (pBJ ? "BLACKJACK WIN! · " : "YOU WIN! · ") + "+" + pts + " PTS";
      el.feltTable.classList.add(pBJ ? "glow-bj" : "glow-win");
      Sound.play(pBJ ? "blackjack" : "win");
    } else if (pTot === dTot) {
      outcome = "push";
      pts = 0;
      stampText = "PUSH (TIE) · 0 PTS";
      Sound.play("push");
    } else {
      outcome = "loss";
      pts = 0;
      stampText = "DEFENSE WINS · 0 PTS";
      Sound.play("loss");
    }

    h.phase = "ended";
    h.result = {
      catId: cat.id, shortName: cat.shortName,
      playerTotal: pTot, defTotal: dTot, target: cat.target,
      playerPct: pPct, defPct: dPct,
      cardsCount: h.playerCards.length, doubled: h.doubled,
      hard: hardMode, outcome: outcome, pts: pts
    };

    el.outcomeStamp.className = "outcome-stamp " + outcome;
    el.outcomeStamp.textContent = stampText;
    el.outcomeStamp.classList.remove("hidden");

    el.actionRail.classList.add("hidden");
    el.nextBar.classList.remove("hidden");
    el.btnNextHand.textContent = session.mode === "daily"
      ? (session.handIdx < 2 ? "NEXT HAND →" : "VIEW FINAL SCOREBOARD →")
      : "DEAL NEXT HAND →";

    recordHandFinished(h.result);
    renderMetersAndControls();
  }

  function recordHandFinished(res) {
    session.handsCompleted.push(res);

    if (session.mode === "daily") {
      if (session.handsCompleted.length === 3) {
        const today = session.dateKey;
        const p = today.split("-");
        const dt = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]) - 1);
        const yest = dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
        if (persisted.lastDailyDate === yest) persisted.dailyStreak = safeNum(persisted.dailyStreak, 0) + 1;
        else if (persisted.lastDailyDate !== today) persisted.dailyStreak = 1;
        persisted.lastDailyDate = today;
        persisted.dailyCompleted[today] = { hands: session.handsCompleted };
        saveState(persisted);
      }
    } else {
      const won = res.outcome === "win" || res.outcome === "blackjack";
      if (won) {
        persisted.endlessStreak = safeNum(persisted.endlessStreak, 0) + 1;
        if (persisted.endlessStreak > safeNum(persisted.endlessBestStreak, 0)) {
          persisted.endlessBestStreak = persisted.endlessStreak;
        }
      } else if (res.outcome !== "push") {
        persisted.endlessStreak = 0;
      }
      persisted.endlessPts = safeNum(persisted.endlessPts, 0) + safeNum(res.pts, 0);
      saveState(persisted);
    }
    updateStreakChip();
  }

  function onNextHand() {
    if (!session.hand || session.hand.phase !== "ended") return;
    if (session.mode === "daily") {
      if (session.handIdx < 2) { session.handIdx += 1; initHand(); }
      else { session.finished = true; renderSummary(); }
    } else {
      session.handIdx += 1;
      initHand();
    }
  }

  function outcomeIcon(outcome) {
    if (outcome === "blackjack") return "🏆";
    if (outcome === "win") return "✅";
    if (outcome === "push") return "🤝";
    return "💥";
  }

  function handCardsEmoji(h) {
    const n = Math.max(2, safeNum(h.cardsCount, 2));
    if (h.doubled) return "🃏".repeat(Math.max(2, n - 1)) + "⚡";
    return "🃏".repeat(n);
  }

  function buildShareText() {
    const hands = session.handsCompleted || [];
    const wins = hands.filter(function (x) { return x.outcome === "win" || x.outcome === "blackjack"; }).length;
    const totalPts = hands.reduce(function (s, x) { return s + safeNum(x.pts, 0); }, 0);
    const anyHard = hands.some(function (x) { return x.hard; });

    const lines = [
      "🃏 4TH & GOAL · " + formatShortDate(session.dateKey || getTodayKey()),
      "🏆 " + wins + "/" + hands.length + " Hands · +" + fmtNum(totalPts) + " pts · 🔥 Streak " + safeNum(persisted.dailyStreak, 1) + (anyHard ? " · ⚡ HARD" : ""),
      ""
    ];

    hands.forEach(function (h, i) {
      const cat = String(h.shortName || "").padEnd(8, " ");
      const pStr = h.outcome === "bust" ? "BUST" : Math.round(safeNum(h.playerPct, 0)) + "%";
      const dStr = h.defTotal > h.target ? "BUST" : Math.round(safeNum(h.defPct, 0)) + "%";
      const dbl = h.doubled ? " (2×)" : "";
      lines.push("H" + (i + 1) + " " + cat + " " + handCardsEmoji(h) + " " + pStr + " vs DEF " + dStr + " " + outcomeIcon(h.outcome) + dbl);
    });

    lines.push("", "Play: " + LIVE_URL);
    return lines.join("\n");
  }

  function renderSummary() {
    el.capStrip.classList.add("hidden");
    el.feltTable.classList.add("hidden");
    el.actionRail.classList.add("hidden");
    el.nextBar.classList.add("hidden");
    el.summaryCard.classList.remove("hidden");

    el.btnShare.textContent = "SHARE SCORE FOR X";
    el.btnShare.classList.remove("copied");

    const hands = session.handsCompleted || [];
    const wins = hands.filter(function (x) { return x.outcome === "win" || x.outcome === "blackjack"; }).length;
    const totalPts = hands.reduce(function (s, x) { return s + safeNum(x.pts, 0); }, 0);
    const anyHard = hands.some(function (x) { return x.hard; });

    el.summaryKicker.textContent = "DAILY 3-HAND FINAL · " + formatShortDate(session.dateKey).toUpperCase() + (anyHard ? " · ⚡ HARD" : "");
    el.summaryScore.textContent = wins + "/3 HANDS · +" + fmtNum(totalPts) + " PTS";
    el.summarySub.textContent = "🔥 Daily Streak: " + safeNum(persisted.dailyStreak, 1);

    el.summaryHands.innerHTML = "";
    hands.forEach(function (h, i) {
      const row = document.createElement("div");
      row.className = "sum-row";

      const left = document.createElement("div");
      left.className = "sum-left";
      const catEl = document.createElement("span");
      catEl.className = "sum-cat";
      catEl.textContent = "H" + (i + 1) + " · " + h.shortName + (h.doubled ? " (2×)" : "");
      const cardsEl = document.createElement("span");
      cardsEl.className = "sum-cards mono";
      cardsEl.textContent = handCardsEmoji(h) + " " + fmtNum(h.playerTotal) + " vs DEF " + fmtNum(h.defTotal);
      left.appendChild(catEl);
      left.appendChild(cardsEl);

      const right = document.createElement("div");
      right.className = "sum-right mono";
      const resEl = document.createElement("div");
      resEl.className = "sum-res";
      const pStr = h.outcome === "bust" ? "BUST" : Math.round(safeNum(h.playerPct, 0)) + "%";
      resEl.textContent = pStr + " " + outcomeIcon(h.outcome);
      const ptsEl = document.createElement("div");
      ptsEl.className = "sum-pts";
      ptsEl.textContent = "+" + safeNum(h.pts, 0) + " pts";
      right.appendChild(resEl);
      right.appendChild(ptsEl);

      row.appendChild(left);
      row.appendChild(right);
      el.summaryHands.appendChild(row);
    });

    el.nextDailyTimer.classList.remove("hidden");
    updateCountdown();
    timerInterval = setInterval(updateCountdown, 1000);
  }

  function updateCountdown() {
    const now = new Date();
    const tmr = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const diff = Math.max(0, Math.floor((tmr - now) / 1000));
    const hh = String(Math.floor(diff / 3600)).padStart(2, "0");
    const mm = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const ss = String(diff % 60).padStart(2, "0");
    el.nextDailyTimer.textContent = "NEXT DAILY IN " + hh + ":" + mm + ":" + ss;
  }

  async function copyShare() {
    const text = buildShareText();
    window.__LAST_SHARE_TEXT__ = text;
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {}
    }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta);
    }
    el.btnShare.textContent = ok ? "✓ COPIED — PASTE ON X" : "COPIED!";
    el.btnShare.classList.add("copied");
    setTimeout(function () {
      el.btnShare.textContent = "SHARE SCORE FOR X";
      el.btnShare.classList.remove("copied");
    }, 2000);
  }

  function openHelp() { el.helpModal.classList.remove("hidden"); }
  function closeHelp() {
    el.helpModal.classList.add("hidden");
    if (!persisted.seenHelp) { persisted.seenHelp = true; saveState(persisted); }
  }

  el.btnDaily.addEventListener("click", function () { startMode("daily"); });
  el.btnEndless.addEventListener("click", function () { startMode("endless"); });
  el.btnHit.addEventListener("click", function () { openScoutPicker("hit"); });
  el.btnStand.addEventListener("click", onStand);
  el.btnDouble.addEventListener("click", function () { openScoutPicker("double"); });
  el.btnCancelScout.addEventListener("click", cancelScoutPicker);
  el.btnNextHand.addEventListener("click", onNextHand);
  el.btnShare.addEventListener("click", copyShare);
  el.btnPlayEndless.addEventListener("click", function () { startMode("endless"); });
  el.btnHelp.addEventListener("click", openHelp);
  el.btnCloseHelp.addEventListener("click", closeHelp);
  el.btnStartPlaying.addEventListener("click", closeHelp);
  el.helpModal.addEventListener("click", function (e) { if (e.target === el.helpModal) closeHelp(); });

  el.btnSound.addEventListener("click", function () {
    soundOn = !soundOn;
    persisted.soundOn = soundOn;
    saveState(persisted);
    syncSettingsUI();
    if (soundOn) Sound.play("deal");
  });

  el.btnHard.addEventListener("click", function () {
    hardMode = !hardMode;
    persisted.hardMode = hardMode;
    saveState(persisted);
    syncSettingsUI();
    if (session && session.hand && !session.finished) renderMetersAndControls();
  });

  el.catFilterBar.querySelectorAll(".filter-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      endlessCatFilter = chip.getAttribute("data-cat") || "all";
      el.catFilterBar.querySelectorAll(".filter-chip").forEach(function (c) {
        c.classList.toggle("active", c === chip);
      });
      if (session && session.mode === "endless") initHand();
    });
  });

  syncSettingsUI();
  startMode("daily");
  if (!persisted.seenHelp) openHelp();
})();
