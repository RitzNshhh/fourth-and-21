// 4TH & 21 v4 — Literal-21 NFL Blackjack Engine
(function () {
  "use strict";

  const RAW = window.FOURTH_AND_GOAL_DATA || {};
  const TARGET = 21;
  const STORAGE_KEY = "fag_v4_state";
  const LIVE_URL = "https://ritznshhh.github.io/fourth-and-21/";
  const DAILY_HANDS = 3;

  const CATEGORY_META = {
    rush_td:   { name: "Rushing TDs",   shortName: "Rush TD",   unit: "TD" },
    rec_td:    { name: "Receiving TDs", shortName: "Rec TD",    unit: "TD" },
    sacks:     { name: "Sacks",         shortName: "Sacks",     unit: "SK" },
    team_wins: { name: "Team Wins",     shortName: "Team Wins", unit: "W" },
    pro_bowls: { name: "Pro Bowls",     shortName: "Pro Bowls", unit: "PB" }
  };

  function safeNum(v, fallback) {
    const n = Number(v);
    return Number.isFinite(n) ? n : (fallback || 0);
  }

  // ---------- Dataset normalization ----------
  const TEAM_COLORS = RAW.teamColors || {};
    const TEAM_NAMES = Object.assign({
    ARI: "Arizona Cardinals", ATL: "Atlanta Falcons", BAL: "Baltimore Ravens", BUF: "Buffalo Bills",
    CAR: "Carolina Panthers", CHI: "Chicago Bears", CIN: "Cincinnati Bengals", CLE: "Cleveland Browns",
    DAL: "Dallas Cowboys", DEN: "Denver Broncos", DET: "Detroit Lions", GB: "Green Bay Packers",
    HOU: "Houston Texans", IND: "Indianapolis Colts", JAX: "Jacksonville Jaguars", KC: "Kansas City Chiefs",
    LAC: "Los Angeles Chargers", LAR: "Los Angeles Rams", LV: "Las Vegas Raiders", MIA: "Miami Dolphins",
    MIN: "Minnesota Vikings", NE: "New England Patriots", NO: "New Orleans Saints", NYG: "New York Giants",
    NYJ: "New York Jets", PHI: "Philadelphia Eagles", PIT: "Pittsburgh Steelers", SD: "San Diego Chargers",
    SEA: "Seattle Seahawks", SF: "San Francisco 49ers", STL: "St. Louis Rams", TB: "Tampa Bay Buccaneers",
    TEN: "Tennessee Titans", WAS: "Washington", WSH: "Washington Commanders", OAK: "Oakland Raiders"
  }, RAW.teamNames || {});

  function normEntry(e, catId, idx) {
    if (!e || typeof e !== "object") return null;
    const val = Number(e.val);
    if (!Number.isInteger(val) || val < 1 || val > TARGET) return null;
    const team = String(e.team || "").toUpperCase();
    const pos = e.pos == null ? "" : String(e.pos).toUpperCase();
    const isTeam = catId === "team_wins" || pos === "TEAM";
    const name = String(e.name || (isTeam ? (TEAM_NAMES[team] || team) : "")).trim();
    if (!name) return null;
    const year = e.year == null ? "" : String(e.year).trim();
    return {
      key: catId + "|" + idx + "|" + name + "|" + team + "|" + year,
      name: name, pos: pos, team: team, year: year, val: val,
      note: e.note ? String(e.note) : "",
      isTeam: isTeam
    };
  }

  const CATEGORIES = (Array.isArray(RAW.categories) ? RAW.categories : [])
    .filter(function (c) { return c && CATEGORY_META[c.id]; })
    .map(function (c) {
      const meta = CATEGORY_META[c.id];
      const list = Array.isArray(c.entries) ? c.entries : (Array.isArray(c.players) ? c.players : []);
      const entries = list.map(function (e, i) { return normEntry(e, c.id, i); }).filter(Boolean);
      return {
        id: c.id,
        // Display labels stay short so the pills, cards, and share block fit on mobile.
        name: meta.name,
        shortName: meta.shortName,
        unit: meta.unit,
        dataName: c.name || meta.name,
        entries: entries
      };
    })
    .filter(function (c) { return c.entries.length >= 10; });

  const DATASET_READY = CATEGORIES.length > 0;
  const TOTAL_ENTRIES = CATEGORIES.reduce(function (s, c) { return s + c.entries.length; }, 0);

  // ---------- RNG ----------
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
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ---------- Dates ----------
  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function formatShortDate(dateKey) {
    const p = String(dateKey).split("-");
    const d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }
  function fmtNum(n) { return safeNum(n, 0).toLocaleString("en-US"); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // ---------- Persistence (numeric fields coerced) ----------
  function loadState() {
    const def = {
      dailyStreak: 0, lastDailyDate: null, dailyCompleted: {},
      endlessStreak: 0, endlessBestStreak: 0, endlessPts: 0,
      hardMode: false, soundOn: true, seenHelp: false
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      if (!p || typeof p !== "object") return def;
      const clean = {};
      if (p.dailyCompleted && typeof p.dailyCompleted === "object") {
        Object.keys(p.dailyCompleted).forEach(function (k) {
          const entry = p.dailyCompleted[k];
          if (entry && Array.isArray(entry.hands)) {
            clean[k] = { hands: entry.hands.map(cleanHand) };
          }
        });
      }
      return {
        dailyStreak: safeNum(p.dailyStreak, 0),
        lastDailyDate: typeof p.lastDailyDate === "string" ? p.lastDailyDate : null,
        dailyCompleted: clean,
        endlessStreak: safeNum(p.endlessStreak, 0),
        endlessBestStreak: safeNum(p.endlessBestStreak, 0),
        endlessPts: safeNum(p.endlessPts, 0),
        hardMode: !!p.hardMode,
        soundOn: p.soundOn !== false,
        seenHelp: !!p.seenHelp
      };
    } catch (_) { return def; }
  }
  function cleanHand(h) {
    h = h || {};
    return {
      catId: String(h.catId || ""),
      shortName: String(h.shortName || ""),
      playerTotal: safeNum(h.playerTotal, 0),
      defTotal: safeNum(h.defTotal, 0),
      cardsCount: safeNum(h.cardsCount, 2),
      doubled: !!h.doubled,
      hard: !!h.hard,
      natural: !!h.natural,
      outcome: String(h.outcome || "loss"),
      pts: safeNum(h.pts, 0)
    };
  }
  function saveState(st) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {} }

  const persisted = loadState();
  let hardMode = !!persisted.hardMode;
  let soundOn = persisted.soundOn !== false;
  function defStand() { return hardMode ? 18 : 17; }
  function hardBonus() { return hardMode ? 25 : 0; }

  // ---------- Sound ----------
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
      const c = ac(); if (!c) return;
      const t0 = c.currentTime + start;
      const o = c.createOscillator(), g = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(freq, t0);
      if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain || 0.14, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    }
    function play(kind) {
      if (!soundOn) return;
      try {
        if (kind === "deal") { tone(520, 0, 0.055, "triangle", 0.12, 240); tone(980, 0.02, 0.04, "sine", 0.06, 620); }
        else if (kind === "win") { tone(2200, 0, 0.07, "sine", 0.09); tone(587.33, 0.05, 0.14, "triangle", 0.15); tone(880, 0.14, 0.24, "triangle", 0.16); }
        else if (kind === "blackjack") { [349.23, 440, 523.25, 698.46, 880].forEach(function (f, i) { tone(f, i * 0.045, 0.85, "sawtooth", 0.06); }); }
        else if (kind === "bust" || kind === "loss") { tone(196, 0, 0.45, "square", 0.1, 110); tone(185, 0, 0.45, "sawtooth", 0.07, 98); }
        else if (kind === "push") { tone(440, 0, 0.12, "sine", 0.11); tone(440, 0.15, 0.14, "sine", 0.11); }
      } catch (_) {}
    }
    return { play: play, unlock: ac };
  })();

  // ---------- DOM ----------
  const $ = function (id) { return document.getElementById(id); };
  const el = {
    btnDaily: $("btn-mode-daily"), btnEndless: $("btn-mode-endless"), btnHard: $("btn-hard"),
    btnSound: $("btn-sound"), btnHelp: $("btn-help"), helpModal: $("help-modal"),
    btnCloseHelp: $("btn-close-help"), btnStartPlaying: $("btn-start-playing"),
    helpStand: $("help-stand"), scBjPts: $("sc-bj-pts"), scWinPts: $("sc-win-pts"),
    catFilterBar: $("cat-filter-bar"), capStrip: $("cap-strip"), catPill: $("cat-pill"),
    handBadge: $("hand-badge"), streakChip: $("streak-chip"), feltTable: $("felt-table"),
    datasetNotice: $("dataset-notice"), defRuleLabel: $("def-rule-label"), defScorePill: $("def-score-pill"),
    defCards: $("def-cards"), line21Cat: $("line21-cat"), line21Helper: $("line21-helper"),
    line21Fill: $("line21-fill"), line21StandTick: $("line21-stand-tick"), line21Rule: $("line21-rule"),
    arcText: $("arc-text"), outcomeStamp: $("outcome-stamp"), doubleTag: $("double-tag"),
    playerScorePill: $("player-score-pill"), playerCards: $("player-cards"),
    scoutTray: $("scout-tray"), scoutTitle: $("scout-title"), btnCancelScout: $("btn-cancel-scout"),
    scoutCards: $("scout-cards"), actionRail: $("action-rail"), btnHit: $("btn-hit"),
    btnStand: $("btn-stand"), btnDouble: $("btn-double"), nextBar: $("next-bar"),
    btnNextHand: $("btn-next-hand"), summaryCard: $("summary-card"), summaryKicker: $("summary-kicker"),
    summaryScore: $("summary-score"), summarySub: $("summary-sub"), summaryHands: $("summary-hands"),
    btnShare: $("btn-share"), btnPlayEndless: $("btn-play-endless"), nextDailyTimer: $("next-daily-timer"),
    footerCount: $("footer-count")
  };

  let session = null;
  let soundUnlocked = false;
  let timerInterval = null;
  let endlessCatFilter = "all";

  // ---------- Card display helpers ----------
  function cardCornerLeft(c) { return c.team || ""; }
  function cardCornerRight(c) {
    if (!c.year) return "";
    if (/^\d{4}$/.test(c.year)) return "'" + c.year.slice(-2);
    return c.year.replace("-", "–");
  }
  function cardTitle(c) { return c.name; }
  function cardSub(c) {
    if (c.isTeam) return "";
    return c.pos || "";
  }
  function scoutMetaLeft(c) {
    if (c.isTeam) return c.team || "TEAM";
    return [c.team, c.pos].filter(Boolean).join(" · ");
  }

  function buildCardNode(card, hidden, animate, unit) {
    const wrap = document.createElement("div");
    wrap.className = "bj-card" + (hidden ? " is-hidden" : "") + (animate ? " deal-in" : "");
    wrap.dataset.key = card.key;

    const front = document.createElement("div");
    front.className = "card-face card-front";
    const bar = document.createElement("div");
    bar.className = "card-team-bar";
    bar.style.background = TEAM_COLORS[card.team] || "#4B92DB";

    const corner = document.createElement("div");
    corner.className = "card-corner mono";
    const l = document.createElement("span"); l.className = "card-team-abbr"; l.textContent = cardCornerLeft(card);
    const r = document.createElement("span"); r.textContent = cardCornerRight(card);
    corner.appendChild(l); corner.appendChild(r);
    const span = /^(\d{4})[–-](\d{4})$/.exec(card.year || "");
    if (span) {
      r.classList.add("yr-full");
      const rs = document.createElement("span");
      rs.className = "yr-short";
      rs.textContent = "'" + span[1].slice(-2) + "–'" + span[2].slice(-2);
      corner.appendChild(rs);
    }

    const titleWrap = document.createElement("div");
    const pname = document.createElement("div");
    pname.className = "card-player";
    pname.textContent = cardTitle(card);
    titleWrap.appendChild(pname);
    const sub = cardSub(card);
    if (sub) {
      const s = document.createElement("div");
      s.className = "card-sub mono";
      s.textContent = sub;
      titleWrap.appendChild(s);
    }

    const sw = document.createElement("div");
    sw.className = "card-stat-wrap";
    const sv = document.createElement("span"); sv.className = "card-stat"; sv.textContent = String(card.val);
    const su = document.createElement("span"); su.className = "card-unit mono"; su.textContent = unit;
    sw.appendChild(sv); sw.appendChild(su);

    front.appendChild(bar); front.appendChild(corner); front.appendChild(titleWrap); front.appendChild(sw);

    const back = document.createElement("div");
    back.className = "card-face card-back";
    const emb = document.createElement("div"); emb.className = "back-emblem"; emb.textContent = "4&21";
    const bs = document.createElement("div"); bs.className = "back-sub mono"; bs.textContent = "HOLE CARD";
    back.appendChild(emb); back.appendChild(bs);

    wrap.appendChild(front); wrap.appendChild(back);
    return wrap;
  }

  function applyRowCompaction(container, count) {
    container.classList.remove("compact-3", "compact-4", "compact-5");
    if (count === 3) container.classList.add("compact-3");
    else if (count === 4) container.classList.add("compact-4");
    else if (count >= 5) container.classList.add("compact-5");
  }

  function sumCards(cards) { return cards.reduce(function (s, c) { return s + c.val; }, 0); }

  // ---------- Dealing ----------
  // Opening 2-card deal: never busts; ~90% sums 10-19, ~10% sums 20-21.
  function dealOpening(pool, rng) {
    const windowPairs = [], highPairs = [], anyPairs = [];
    for (let i = 0; i < pool.length; i++) {
      for (let j = i + 1; j < pool.length; j++) {
        const s = pool[i].val + pool[j].val;
        if (s > TARGET) continue;
        const pair = [pool[i], pool[j]];
        anyPairs.push(pair);
        if (s >= 10 && s <= 19) windowPairs.push(pair);
        else if (s >= 20) highPairs.push(pair);
      }
    }
    const wantHigh = rng() < 0.10;
    let pick = null;
    if (wantHigh && highPairs.length) pick = highPairs[Math.floor(rng() * highPairs.length)];
    else if (windowPairs.length) pick = windowPairs[Math.floor(rng() * windowPairs.length)];
    else if (highPairs.length) pick = highPairs[Math.floor(rng() * highPairs.length)];
    else if (anyPairs.length) pick = anyPairs[Math.floor(rng() * anyPairs.length)];
    return pick ? shuffle(pick, rng) : null;
  }

  function removeFromPool(pool, cards) {
    const keys = {};
    cards.forEach(function (c) { keys[c.key] = true; });
    return pool.filter(function (c) { return !keys[c.key]; });
  }

  function getDailyCategories(dateKey) {
    const rng = mulberry32(hashString("fag-v4-daily-" + dateKey));
    return shuffle(CATEGORIES, rng).slice(0, Math.min(DAILY_HANDS, CATEGORIES.length));
  }

  // ---------- Settings UI ----------
  function syncSettingsUI() {
    el.btnSound.textContent = soundOn ? "🔊" : "🔇";
    el.btnSound.setAttribute("aria-pressed", String(soundOn));
    el.btnSound.setAttribute("aria-label", soundOn ? "Sound on" : "Sound off");
    el.btnHard.classList.toggle("active", hardMode);
    el.btnHard.setAttribute("aria-pressed", String(hardMode));
    const st = defStand();
    el.defRuleLabel.textContent = "STANDS ON " + st;
    el.arcText.textContent = "DEFENSE STANDS ON " + st + " · HIT OR STAND · 22+ = BUST";
    el.line21StandTick.style.left = ((st / TARGET) * 100).toFixed(2) + "%";
    el.helpStand.textContent = String(st);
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

  function showDatasetNotice() {
    el.datasetNotice.classList.remove("hidden");
    el.actionRail.classList.add("hidden");
    el.nextBar.classList.add("hidden");
    el.summaryCard.classList.add("hidden");
  }

  // ---------- Modes ----------
  function startMode(mode) {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    el.btnDaily.classList.toggle("active", mode === "daily");
    el.btnDaily.setAttribute("aria-selected", String(mode === "daily"));
    el.btnEndless.classList.toggle("active", mode === "endless");
    el.btnEndless.setAttribute("aria-selected", String(mode === "endless"));
    el.catFilterBar.classList.toggle("hidden", mode !== "endless");

    if (!DATASET_READY) { session = { mode: mode, handsCompleted: [], finished: true }; showDatasetNotice(); return; }

    const todayKey = getTodayKey();
    if (mode === "daily") {
      const saved = persisted.dailyCompleted[todayKey];
      if (saved && saved.hands && saved.hands.length === DAILY_HANDS) {
        session = { mode: "daily", dateKey: todayKey, handsCompleted: saved.hands, finished: true };
        renderSummary();
        updateStreakChip();
        return;
      }
      session = { mode: "daily", dateKey: todayKey, categories: getDailyCategories(todayKey), handIdx: 0, handsCompleted: [], finished: false };
    } else {
      session = { mode: "endless", rng: mulberry32((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0), lastCatId: null, handIdx: 0, handsCompleted: [], finished: false };
    }
    initHand();
    updateStreakChip();
  }

  function pickEndlessCategory() {
    if (endlessCatFilter !== "all") {
      const exact = CATEGORIES.find(function (c) { return c.id === endlessCatFilter; });
      if (exact) return exact;
    }
    const pool = CATEGORIES.filter(function (c) { return c.id !== session.lastCatId; });
    const chosen = (pool.length ? pool : CATEGORIES)[Math.floor(session.rng() * (pool.length ? pool.length : CATEGORIES.length))];
    session.lastCatId = chosen.id;
    return chosen;
  }

  function initHand() {
    const cat = session.mode === "daily" ? session.categories[session.handIdx % session.categories.length] : pickEndlessCategory();
    const rng = session.mode === "daily"
      ? mulberry32(hashString("fag-v4-hand-" + session.dateKey + "-" + session.handIdx + "-" + cat.id))
      : session.rng;

    let pool = shuffle(cat.entries, rng);
    const pCards = dealOpening(pool, rng);
    pool = removeFromPool(pool, pCards);
    const dCards = dealOpening(pool, rng);
    pool = removeFromPool(pool, dCards);

    session.hand = {
      cat: cat, rng: rng, pool: pool,
      playerCards: pCards, defCards: dCards,
      holeHidden: true, doubled: false, natural: false,
      phase: "player", scoutMode: "hit", scoutOptions: [], result: null
    };

    el.summaryCard.classList.add("hidden");
    el.capStrip.classList.remove("hidden");
    el.feltTable.classList.remove("hidden", "shake", "glow-bj", "glow-win");
    el.datasetNotice.classList.add("hidden");
    el.outcomeStamp.classList.add("hidden");
    el.scoutTray.classList.add("hidden");
    el.nextBar.classList.add("hidden");
    el.actionRail.classList.remove("hidden");

    el.defCards.innerHTML = "";
    el.defCards.appendChild(buildCardNode(dCards[0], false, true, cat.unit));
    el.defCards.appendChild(buildCardNode(dCards[1], true, true, cat.unit));
    applyRowCompaction(el.defCards, 2);

    el.playerCards.innerHTML = "";
    el.playerCards.appendChild(buildCardNode(pCards[0], false, true, cat.unit));
    el.playerCards.appendChild(buildCardNode(pCards[1], false, true, cat.unit));
    applyRowCompaction(el.playerCards, 2);
    if (soundUnlocked) Sound.play("deal");

    renderMetersAndControls();

    // Natural Blackjack on the opening deal
    if (sumCards(pCards) === TARGET) {
      session.hand.natural = true;
      session.hand.phase = "dealer";
      renderMetersAndControls();
      resolveNatural();
    }
  }

  async function resolveNatural() {
    const h = session.hand;
    await sleep(350);
    h.holeHidden = false;
    const holeNode = el.defCards.children[1];
    if (holeNode) holeNode.classList.remove("is-hidden");
    Sound.play("deal");
    renderMetersAndControls();
    await sleep(450);
    resolveHand();
  }

  function renderMetersAndControls() {
    const h = session.hand;
    const cat = h.cat;
    const pTot = sumCards(h.playerCards);
    const dVis = h.holeHidden ? h.defCards[0].val : sumCards(h.defCards);

    el.catPill.textContent = cat.name.toUpperCase();
    el.handBadge.textContent = session.mode === "daily"
      ? "HAND " + (session.handIdx + 1) + "/" + DAILY_HANDS
      : "HAND #" + (session.handIdx + 1);
    el.doubleTag.classList.toggle("hidden", !h.doubled);

    el.defScorePill.className = "score-pill mono";
    if (h.holeHidden) {
      el.defScorePill.textContent = dVis + " + ?";
    } else {
      el.defScorePill.textContent = String(dVis);
      if (dVis > TARGET) el.defScorePill.classList.add("state-bust");
      else if (dVis === TARGET) el.defScorePill.classList.add("state-bj");
    }

    el.playerScorePill.className = "score-pill player-pill mono";
    if (pTot > TARGET) {
      el.playerScorePill.textContent = pTot + " · BUST";
      el.playerScorePill.classList.add("state-bust");
    } else if (pTot === TARGET) {
      el.playerScorePill.textContent = "21 / 21 · BLACKJACK";
      el.playerScorePill.classList.add("state-bj");
    } else {
      el.playerScorePill.textContent = pTot + " / 21 · " + (TARGET - pTot) + " to 21";
      if (pTot >= 17) el.playerScorePill.classList.add("state-good");
    }

    el.line21Cat.textContent = cat.name.toUpperCase();
    el.line21Helper.textContent = pTot > TARGET ? pTot + " · BUST" : pTot + " / 21 · TARGET: 21";
    el.line21Fill.className = "line21-fill";
    if (pTot > TARGET) el.line21Fill.classList.add("fill-bust");
    else if (pTot === TARGET) el.line21Fill.classList.add("fill-bj");
    el.line21Fill.style.width = Math.min(100, (pTot / TARGET) * 100).toFixed(2) + "%";

    const canAct = h.phase === "player";
    const canDraw = h.pool.length >= 1;
    el.btnHit.disabled = !canAct || !canDraw || pTot >= TARGET;
    el.btnStand.disabled = !canAct;
    el.btnDouble.disabled = !canAct || !canDraw || h.playerCards.length !== 2 || pTot >= TARGET;
  }

  // Scout options: 2 distinct pool cards not already on the table.
  function drawScoutOptions(h) {
    const opts = [];
    while (opts.length < 2 && h.pool.length > 0) {
      const idx = Math.floor(h.rng() * h.pool.length);
      opts.push(h.pool.splice(idx, 1)[0]);
    }
    return opts;
  }

  function openScoutPicker(mode) {
    const h = session && session.hand;
    if (!h || h.phase !== "player" || h.pool.length < 1) return;
    Sound.unlock();
    h.phase = "scout";
    h.scoutMode = mode;
    h.scoutOptions = drawScoutOptions(h);

    el.scoutTitle.textContent = mode === "double" ? "DOUBLE DOWN (2×) · PICK YOUR FINAL CARD" : "SCOUT PICK · TAP 1 BLIND CARD";
    el.btnCancelScout.classList.toggle("hidden", h.scoutOptions.length < 2);
    el.scoutCards.innerHTML = "";

    h.scoutOptions.forEach(function (card, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scout-btn";
      const bar = document.createElement("div"); bar.className = "scout-bar";
      bar.style.background = TEAM_COLORS[card.team] || "#4B92DB";
      const meta = document.createElement("div"); meta.className = "scout-meta mono";
      const ml = document.createElement("span"); ml.textContent = scoutMetaLeft(card);
      const mr = document.createElement("span"); mr.textContent = card.year ? card.year.replace("-", "–") : "";
      meta.appendChild(ml); meta.appendChild(mr);
      const nm = document.createElement("div"); nm.className = "scout-name"; nm.textContent = card.name;
      const rev = document.createElement("div"); rev.className = "scout-reveal mono"; rev.textContent = "???";
      btn.appendChild(bar); btn.appendChild(meta); btn.appendChild(nm); btn.appendChild(rev);
      btn.addEventListener("click", function () { onPickScoutCard(idx); });
      el.scoutCards.appendChild(btn);
    });

    el.scoutTray.classList.remove("hidden");
    renderMetersAndControls();
  }

  function cancelScoutPicker() {
    const h = session.hand;
    if (h.phase !== "scout") return;
    h.pool = h.pool.concat(h.scoutOptions);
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
      b.querySelector(".scout-reveal").textContent = card.val + " " + h.cat.unit;
      b.classList.add(idx === chosenIdx ? "picked" : "dodged");
    });

    const chosen = h.scoutOptions[chosenIdx];
    // Unchosen card returns to the pool (it was never on the table)
    h.scoutOptions.forEach(function (c, idx) { if (idx !== chosenIdx) h.pool.push(c); });
    h.scoutOptions = [];

    if (h.scoutMode === "double") h.doubled = true;
    h.playerCards.push(chosen);
    el.playerCards.appendChild(buildCardNode(chosen, false, true, h.cat.unit));
    applyRowCompaction(el.playerCards, h.playerCards.length);
    Sound.play("deal");
    renderMetersAndControls();

    await sleep(btns.length > 1 ? 900 : 500);
    el.scoutTray.classList.add("hidden");

    const pTot = sumCards(h.playerCards);
    if (pTot > TARGET) {
      h.holeHidden = false;
      const holeNode = el.defCards.children[1];
      if (holeNode) holeNode.classList.remove("is-hidden");
      renderMetersAndControls();
      resolveHand();
      return;
    }
    if (h.scoutMode === "double" || pTot === TARGET) {
      await runDefenseTurn();
    } else {
      h.phase = "player";
      renderMetersAndControls();
    }
  }

  async function onStand() {
    const h = session && session.hand;
    if (!h || h.phase !== "player") return;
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

    const standLine = defStand();
    while (sumCards(h.defCards) < standLine && h.pool.length > 0) {
      await sleep(400);
      const idx = Math.floor(h.rng() * h.pool.length);
      const next = h.pool.splice(idx, 1)[0];
      h.defCards.push(next);
      el.defCards.appendChild(buildCardNode(next, false, true, h.cat.unit));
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
    const pBJ = pTot === TARGET;
    const dBJ = dTot === TARGET;
    const mult = h.doubled ? 2 : 1;

    let outcome = "loss", pts = 0, stamp = "", sound = "loss";

    if (pTot > TARGET) {
      outcome = "bust"; stamp = "BUST · " + pTot + " · 0 PTS"; sound = "bust";
      el.feltTable.classList.remove("shake"); void el.feltTable.offsetWidth; el.feltTable.classList.add("shake");
    } else if (h.natural) {
      if (dBJ) { outcome = "push"; stamp = "BOTH NATURAL 21 · PUSH"; sound = "push"; }
      else { outcome = "blackjack"; pts = 150 + hardBonus(); stamp = "NATURAL BLACKJACK! · +" + pts + " PTS"; sound = "blackjack"; el.feltTable.classList.add("glow-bj"); }
    } else if (pBJ && dBJ) {
      outcome = "push"; stamp = "BOTH HIT 21 · PUSH"; sound = "push";
    } else if (pBJ) {
      outcome = "blackjack"; pts = 150 * mult + hardBonus(); stamp = "BLACKJACK! 21 · +" + pts + " PTS"; sound = "blackjack"; el.feltTable.classList.add("glow-bj");
    } else if (dTot > TARGET) {
      outcome = "win"; pts = 100 * mult + hardBonus(); stamp = "DEFENSE BUSTS! · +" + pts + " PTS"; sound = "win"; el.feltTable.classList.add("glow-win");
    } else if (dBJ) {
      outcome = "loss"; stamp = "DEFENSE BLACKJACK · 0 PTS";
    } else if (pTot > dTot) {
      outcome = "win"; pts = 100 * mult + hardBonus(); stamp = "YOU WIN! " + pTot + " vs " + dTot + " · +" + pts + " PTS"; sound = "win"; el.feltTable.classList.add("glow-win");
    } else if (pTot === dTot) {
      outcome = "push"; stamp = "PUSH · " + pTot + " = " + dTot; sound = "push";
    } else {
      outcome = "loss"; stamp = "DEFENSE WINS · " + dTot + " vs " + pTot;
    }
    Sound.play(sound);

    h.phase = "ended";
    h.result = {
      catId: cat.id, shortName: cat.shortName,
      playerTotal: pTot, defTotal: dTot,
      cardsCount: h.playerCards.length, doubled: h.doubled, hard: hardMode, natural: h.natural,
      outcome: outcome, pts: pts
    };

    el.outcomeStamp.className = "outcome-stamp " + outcome;
    el.outcomeStamp.textContent = stamp;
    el.outcomeStamp.classList.remove("hidden");
    el.actionRail.classList.add("hidden");
    el.nextBar.classList.remove("hidden");
    el.btnNextHand.textContent = session.mode === "daily"
      ? (session.handIdx < DAILY_HANDS - 1 ? "NEXT HAND →" : "VIEW FINAL SCOREBOARD →")
      : "DEAL NEXT HAND →";

    recordHandFinished(h.result);
    renderMetersAndControls();
  }

  function recordHandFinished(res) {
    session.handsCompleted.push(res);
    if (session.mode === "daily") {
      if (session.handsCompleted.length === DAILY_HANDS) {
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
        if (persisted.endlessStreak > safeNum(persisted.endlessBestStreak, 0)) persisted.endlessBestStreak = persisted.endlessStreak;
      } else if (res.outcome !== "push") {
        persisted.endlessStreak = 0;
      }
      persisted.endlessPts = safeNum(persisted.endlessPts, 0) + safeNum(res.pts, 0);
      saveState(persisted);
    }
    updateStreakChip();
  }

  function onNextHand() {
    if (!session || !session.hand || session.hand.phase !== "ended") return;
    if (session.mode === "daily") {
      if (session.handIdx < DAILY_HANDS - 1) { session.handIdx += 1; initHand(); }
      else { session.finished = true; renderSummary(); }
    } else {
      session.handIdx += 1;
      initHand();
    }
  }

  // ---------- Share ----------
  function outcomeTag(o) {
    if (o === "blackjack") return "⭐ BJ";
    if (o === "win") return "✅";
    if (o === "push") return "🤝";
    if (o === "bust") return "💥";
    return "❌";
  }
  function handCardsEmoji(h) {
    const n = Math.max(2, safeNum(h.cardsCount, 2));
    if (h.doubled) return "🃏".repeat(Math.max(2, n - 1)) + "⚡";
    return "🃏".repeat(n);
  }
  function isWin(h) { return h.outcome === "win" || h.outcome === "blackjack"; }

  function buildShareText() {
    const hands = session.handsCompleted || [];
    const wins = hands.filter(isWin).length;
    const pts = hands.reduce(function (s, x) { return s + safeNum(x.pts, 0); }, 0);
    const anyHard = hands.some(function (x) { return x.hard; });
    const daily = session.mode === "daily";
    const streak = daily ? safeNum(persisted.dailyStreak, 1) : safeNum(persisted.endlessBestStreak, 0);

    const lines = [
      "🃏 4TH & 21 · " + formatShortDate(session.dateKey || getTodayKey()) + (daily ? "" : " · Endless"),
      "🏆 " + wins + "/" + hands.length + " Hands · +" + fmtNum(pts) + " pts · 🔥 " + (daily ? "Streak " : "Best ") + streak + (anyHard ? " · ⚡ HARD" : ""),
      ""
    ];
    hands.forEach(function (h, i) {
      const cat = String(h.shortName || "").padEnd(9, " ");
      let score;
      if (h.outcome === "bust") score = h.playerTotal + " BUST 💥";
      else score = h.playerTotal + " vs DEF " + (h.defTotal > TARGET ? h.defTotal + " BUST" : h.defTotal) + " " + outcomeTag(h.outcome);
      lines.push("H" + (i + 1) + " " + cat + " " + handCardsEmoji(h) + " " + score + (h.doubled ? " (2×)" : ""));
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
    const wins = hands.filter(isWin).length;
    const pts = hands.reduce(function (s, x) { return s + safeNum(x.pts, 0); }, 0);
    const anyHard = hands.some(function (x) { return x.hard; });

    el.summaryKicker.textContent = "DAILY 3-HAND FINAL · " + formatShortDate(session.dateKey).toUpperCase() + (anyHard ? " · ⚡ HARD" : "");
    el.summaryScore.textContent = wins + "/" + DAILY_HANDS + " HANDS · +" + fmtNum(pts) + " PTS";
    el.summarySub.textContent = "🔥 Daily Streak: " + safeNum(persisted.dailyStreak, 1);

    el.summaryHands.innerHTML = "";
    hands.forEach(function (h, i) {
      const row = document.createElement("div"); row.className = "sum-row";
      const left = document.createElement("div"); left.className = "sum-left";
      const c = document.createElement("span"); c.className = "sum-cat";
      c.textContent = "H" + (i + 1) + " · " + h.shortName + (h.doubled ? " (2×)" : "");
      const cards = document.createElement("span"); cards.className = "sum-cards mono";
      cards.textContent = handCardsEmoji(h) + " " + h.playerTotal + " vs DEF " + h.defTotal;
      left.appendChild(c); left.appendChild(cards);
      const right = document.createElement("div"); right.className = "sum-right mono";
      const r = document.createElement("div"); r.className = "sum-res";
      r.textContent = (h.outcome === "bust" ? "BUST" : String(h.playerTotal)) + " " + outcomeTag(h.outcome);
      const p = document.createElement("div"); p.className = "sum-pts"; p.textContent = "+" + safeNum(h.pts, 0) + " pts";
      right.appendChild(r); right.appendChild(p);
      row.appendChild(left); row.appendChild(right);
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
    el.nextDailyTimer.textContent = "NEXT DAILY IN " + String(Math.floor(diff / 3600)).padStart(2, "0") + ":" +
      String(Math.floor((diff % 3600) / 60)).padStart(2, "0") + ":" + String(diff % 60).padStart(2, "0");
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
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta);
    }
    el.btnShare.textContent = ok ? "✓ COPIED — PASTE ON X" : "COPIED!";
    el.btnShare.classList.add("copied");
    setTimeout(function () { el.btnShare.textContent = "SHARE SCORE FOR X"; el.btnShare.classList.remove("copied"); }, 2000);
  }

  function openHelp() { el.helpModal.classList.remove("hidden"); }
  function closeHelp() {
    el.helpModal.classList.add("hidden");
    if (!persisted.seenHelp) { persisted.seenHelp = true; saveState(persisted); }
  }

  // ---------- Events ----------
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
    soundOn = !soundOn; persisted.soundOn = soundOn; saveState(persisted);
    syncSettingsUI();
    if (soundOn) Sound.play("deal");
  });
  el.btnHard.addEventListener("click", function () {
    hardMode = !hardMode; persisted.hardMode = hardMode; saveState(persisted);
    syncSettingsUI();
    if (session && session.hand && !session.finished) renderMetersAndControls();
  });
  el.catFilterBar.querySelectorAll(".filter-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      endlessCatFilter = chip.getAttribute("data-cat") || "all";
      el.catFilterBar.querySelectorAll(".filter-chip").forEach(function (c) { c.classList.toggle("active", c === chip); });
      if (session && session.mode === "endless" && DATASET_READY) { session.handIdx += 1; initHand(); }
    });
  });

  el.footerCount.textContent = DATASET_READY ? TOTAL_ENTRIES + " VERIFIED NFL STAT CARDS" : "VERIFIED NFL DATA";

  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
    window.addEventListener(ev, function () { soundUnlocked = true; }, { once: true, capture: true });
  });

  syncSettingsUI();
  startMode("daily");
  if (!persisted.seenHelp) openHelp();

  // Exposed for local test harness only (no network use)
  window.__FAG_V4__ = { categories: CATEGORIES, ready: DATASET_READY };
})();
