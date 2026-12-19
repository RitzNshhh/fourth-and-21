// 4TH & 21 v6 — DAILY 21 (8-card start/bench puzzle) + BLACKJACK (endless mixed-stat deck)
(function () {
  "use strict";

  const RAW = window.FOURTH_AND_GOAL_DATA || {};
  const TARGET = 21;
  const STORAGE_KEY = "f421_v6_state";
  const LIVE_URL = "https://ritznshhh.github.io/fourth-and-21/";
  const DAILY_CARDS = 8, DAILY_PICKS = 3;

  const CATEGORY_META = {
    rush_td:   { name: "Rushing TDs",   shortName: "Rush TD",   unit: "TD", badge: "RUSH TDs",   badgeShort: "RUSH" },
    rec_td:    { name: "Receiving TDs", shortName: "Rec TD",    unit: "TD", badge: "REC TDs",    badgeShort: "REC" },
    sacks:     { name: "Sacks",         shortName: "Sacks",     unit: "SK", badge: "SACKS",      badgeShort: "SACKS" },
    team_wins: { name: "Team Wins",     shortName: "Team Wins", unit: "W",  badge: "TEAM WINS",  badgeShort: "WINS" },
    pro_bowls: { name: "Pro Bowls",     shortName: "Pro Bowls", unit: "PB", badge: "PRO BOWLS",  badgeShort: "PRO B" }
  };
  // v5 unified shoe: only verified cards worth 2–11 (fair, unrigged Blackjack odds).
  const SHOE_MIN = 2, SHOE_MAX = 11;
  const RESHUFFLE_AT = 15; // endless: reshuffle a fresh shoe between hands when fewer remain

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
      isTeam: isTeam,
      catId: catId,
      unit: (CATEGORY_META[catId] || {}).unit || "",
      badge: (CATEGORY_META[catId] || {}).badge || "",
      badgeShort: (CATEGORY_META[catId] || {}).badgeShort || ""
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

  // Unified mixed shoe: all 5 stat types shuffled together, values 2–11 only.
  const SHOE_CARDS = [];
  CATEGORIES.forEach(function (c) {
    c.entries.forEach(function (e) { if (e.val >= SHOE_MIN && e.val <= SHOE_MAX) SHOE_CARDS.push(e); });
  });
  const SHOE_TEAMS = {};
  SHOE_CARDS.forEach(function (c) { SHOE_TEAMS[c.team] = true; });
  const DATASET_READY = CATEGORIES.length === 5 && SHOE_CARDS.length >= 40;
  const TOTAL_ENTRIES = SHOE_CARDS.length;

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
      d21Streak: 0, d21LastDate: null, d21Results: {}, d21Progress: {},
      bjStreak: 0, bjBestStreak: 0, bjPts: 0,
      hardMode: false, soundOn: true, seenHelp: false
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      if (!p || typeof p !== "object") return def;
      const results = {}, progress = {};
      const validPicks = function (arr) {
        if (!Array.isArray(arr)) return null;
        const out = [];
        arr.forEach(function (x) { const n = Number(x); if (Number.isInteger(n) && n >= 0 && n < DAILY_CARDS && out.indexOf(n) < 0) out.push(n); });
        return out;
      };
      if (p.d21Results && typeof p.d21Results === "object") {
        Object.keys(p.d21Results).forEach(function (k) {
          const e = p.d21Results[k];
          const picks = e && validPicks(e.picks);
          if (picks && picks.length) results[k] = { picks: picks };
        });
      }
      if (p.d21Progress && typeof p.d21Progress === "object") {
        Object.keys(p.d21Progress).forEach(function (k) {
          const picks = validPicks(p.d21Progress[k]);
          if (picks) progress[k] = picks;
        });
      }
      return {
        d21Streak: safeNum(p.d21Streak, 0),
        d21LastDate: typeof p.d21LastDate === "string" ? p.d21LastDate : null,
        d21Results: results, d21Progress: progress,
        bjStreak: safeNum(p.bjStreak, 0),
        bjBestStreak: safeNum(p.bjBestStreak, 0),
        bjPts: safeNum(p.bjPts, 0),
        hardMode: !!p.hardMode,
        soundOn: p.soundOn !== false,
        seenHelp: !!p.seenHelp
      };
    } catch (_) { return def; }
  }
  function saveState(st) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {} }

  const persisted = loadState();
  let hardMode = !!persisted.hardMode;
  let soundOn = persisted.soundOn !== false;
  function defStand() { return hardMode ? 18 : 17; } // Defense stands on 17 (18 in Hard Mode)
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
    btnTabDaily: $("btn-tab-daily"), btnTabBj: $("btn-tab-bj"), btnHard: $("btn-hard"),
    dailyView: $("daily-view"), gameMain: $("game-main"),
    d21Date: $("d21-date"), d21Streak: $("d21-streak"), d21Grid: $("d21-grid"), d21Helper: $("d21-helper"),
    d21Fill: $("d21-fill"), d21Result: $("d21-result"), d21Stamp: $("d21-stamp"), d21ComboNote: $("d21-combo-note"),
    btnShareX: $("btn-share-x"), btnD21Copy: $("btn-d21-copy"), d21StreakLine: $("d21-streak-line"), d21Timer: $("d21-timer"), btnD21Bj: $("btn-d21-bj"),
    d21Intro: $("d21-intro"),
    btnSound: $("btn-sound"), btnHelp: $("btn-help"), helpModal: $("help-modal"),
    btnShop: $("btn-shop"), shopBank: $("shop-bank"), hdrTrophies: $("hdr-trophies"), shopTrophies: $("shop-trophies"), rankPill: $("rank-pill"), shopModal: $("shop-modal"),
    btnCloseShop: $("btn-close-shop"), shopBalance: $("shop-balance"), shopTabThemes: $("shop-tab-themes"),
    shopTabBadges: $("shop-tab-badges"), shopThemes: $("shop-themes"), shopBadges: $("shop-badges"),
    shopCoreGrid: $("shop-core-grid"), shopTeamGrid: $("shop-team-grid"), shopBadgeGrid: $("shop-badge-grid"), shopMsg: $("shop-msg"),
    btnCloseHelp: $("btn-close-help"), btnStartPlaying: $("btn-start-playing"),
    helpStand: $("help-stand"), scBjPts: $("sc-bj-pts"), scWinPts: $("sc-win-pts"),
    capStrip: $("cap-strip"), catPill: $("cat-pill"),
    handBadge: $("hand-badge"), streakChip: $("streak-chip"), feltTable: $("felt-table"),
    datasetNotice: $("dataset-notice"), defRuleLabel: $("def-rule-label"), defScorePill: $("def-score-pill"),
    defCards: $("def-cards"), line21Cat: $("line21-cat"), line21Helper: $("line21-helper"),
    line21Fill: $("line21-fill"), line21StandTick: $("line21-stand-tick"), line21Rule: $("line21-rule"),
    arcText: $("arc-text"), outcomeStamp: $("outcome-stamp"), doubleTag: $("double-tag"),
    playerScorePill: $("player-score-pill"), playerCards: $("player-cards"),
    scoutTray: $("scout-tray"), scoutTitle: $("scout-title"), btnCancelScout: $("btn-cancel-scout"),
    scoutCards: $("scout-cards"), actionRail: $("action-rail"), btnHit: $("btn-hit"),
    btnStand: $("btn-stand"), btnDouble: $("btn-double"), nextBar: $("next-bar"),
    btnNextHand: $("btn-next-hand"),
    footerCount: $("footer-count")
  };

  let session = null;
  let soundUnlocked = false;
  let timerInterval = null;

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
    const su = document.createElement("span"); su.className = "card-unit mono"; su.textContent = card.unit || unit;
    sw.appendChild(sv); sw.appendChild(su);

    front.appendChild(bar); front.appendChild(corner); front.appendChild(makeStatBadge(card)); front.appendChild(titleWrap); front.appendChild(sw);

    const back = document.createElement("div");
    back.className = "card-face card-back";
    const emb = document.createElement("div"); emb.className = "back-emblem"; emb.textContent = "4&21";
    const bs = document.createElement("div"); bs.className = "back-sub mono"; bs.textContent = "HOLE CARD";
    back.appendChild(emb); back.appendChild(bs);

    wrap.appendChild(front); wrap.appendChild(back);
    return wrap;
  }

  function makeStatBadge(card) {
    const b = document.createElement("div");
    b.className = "stat-badge mono stat-" + card.catId;
    const full = document.createElement("span"); full.className = "sb-full"; full.textContent = card.badge;
    const sh = document.createElement("span"); sh.className = "sb-short"; sh.textContent = card.badgeShort;
    b.appendChild(full); b.appendChild(sh);
    b.setAttribute("aria-label", card.badge);
    return b;
  }

  function applyRowCompaction(container, count) {
    container.classList.remove("compact-3", "compact-4", "compact-5");
    if (count === 3) container.classList.add("compact-3");
    else if (count === 4) container.classList.add("compact-4");
    else if (count >= 5) container.classList.add("compact-5");
  }

  function sumCards(cards) { return cards.reduce(function (s, c) { return s + c.val; }, 0); }

  // ---------- Dealing (v5: unified mixed shoe, fair Fisher-Yates, straight off the top) ----------
  // Shoe object: { cards: [...shuffled], pos: next index }. Endless Blackjack: fresh Math.random() shoe,
  // reshuffled between hands when low.
  function buildShoe(rng) {
    return { cards: shuffle(SHOE_CARDS, rng || Math.random), pos: 0 };
  }
  function drawTop(shoe) { return shoe.cards[shoe.pos++]; }
  function shoeRemaining(shoe) { return shoe.cards.length - shoe.pos; }

  // Deal one side's opening 2 cards off the top. Sole guard: an 11 + 11 opening pair (the only
  // possible 2-card bust) swaps its 2nd card with the next non-11 card further down the shoe.
  function dealOpeningPair(shoe) {
    const a = drawTop(shoe), b = drawTop(shoe);
    if (a.val + b.val > TARGET) {
      for (let k = shoe.pos; k < shoe.cards.length; k++) {
        if (shoe.cards[k].val !== SHOE_MAX) {
          const t = shoe.cards[k]; shoe.cards[k] = shoe.cards[shoe.pos - 1]; shoe.cards[shoe.pos - 1] = t;
          return [a, t];
        }
      }
    }
    return [a, b];
  }

  // Pure hand dealer shared by the UI and the Monte Carlo harness.
  function dealHandFromShoe(shoe) {
    const pCards = dealOpeningPair(shoe);
    const dCards = dealOpeningPair(shoe);
    return { playerCards: pCards, defCards: dCards };
  }

  // ---------- Settings UI ----------

  // ---------- Settings UI ----------
  function syncSettingsUI() {
    el.btnSound.textContent = soundOn ? "🔊" : "🔇";
    el.btnSound.setAttribute("aria-pressed", String(soundOn));
    el.btnSound.setAttribute("aria-label", soundOn ? "Sound on" : "Sound off");
    el.btnHard.classList.toggle("active", hardMode);
    el.btnHard.setAttribute("aria-pressed", String(hardMode));
    const st = defStand();
    el.defRuleLabel.textContent = "STANDS ON " + st;
    el.btnHard.title = "Hard Mode: Defense stands on 18, +25 bonus";
    el.arcText.textContent = "BEAT THE DEFENSE TO 21 USING REAL NFL STATS. OVER 21 BUSTS.";
    el.line21StandTick.style.left = ((st / TARGET) * 100).toFixed(2) + "%";
  }

  function updateStreakChip() {
    el.streakChip.textContent = "🔥 " + safeNum(persisted.bjStreak, 0) + " · " + fmtNum(persisted.bjPts) + "p";
    el.streakChip.title = "Blackjack streak · points (best streak " + safeNum(persisted.bjBestStreak, 0) + ")";
  }

  function showDatasetNotice() {
    el.datasetNotice.classList.remove("hidden");
    el.actionRail.classList.add("hidden");
    el.nextBar.classList.add("hidden");
  }

  // ---------- Tabs ----------
  let currentTab = "daily";
  function showTab(tab) {
    currentTab = tab === "bj" ? "bj" : "daily";
    const bj = currentTab === "bj";
    el.btnTabDaily.classList.toggle("active", !bj);
    el.btnTabDaily.setAttribute("aria-selected", String(!bj));
    el.btnTabBj.classList.toggle("active", bj);
    el.btnTabBj.setAttribute("aria-selected", String(bj));
    el.dailyView.classList.toggle("hidden", bj);
    el.gameMain.classList.toggle("hidden", !bj);
    el.btnHard.classList.toggle("hidden", !bj);
    if (bj && !session) startBlackjack();
    if (!bj) renderDaily();
  }

  // ---------- Blackjack (Endless) ----------
  function startBlackjack() {
    if (!DATASET_READY) { session = { mode: "endless", handsCompleted: [], finished: true }; showDatasetNotice(); return; }
    session = { mode: "endless", handIdx: 0, handsCompleted: [], finished: false, shoe: buildShoe(Math.random) };
    initHand();
    updateStreakChip();
  }

  function initHand() {
    if (session.mode === "endless" && shoeRemaining(session.shoe) < RESHUFFLE_AT) session.shoe = buildShoe(Math.random);
    const dealt = dealHandFromShoe(session.shoe);
    const pCards = dealt.playerCards, dCards = dealt.defCards;

    session.hand = {
      shoe: session.shoe,
      playerCards: pCards, defCards: dCards,
      holeHidden: true, doubled: false, natural: false,
      phase: "player", scoutMode: "hit", scoutOptions: [], result: null
    };

    el.capStrip.classList.remove("hidden");
    el.feltTable.classList.remove("hidden", "shake", "glow-bj", "glow-win");
    el.datasetNotice.classList.add("hidden");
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
    const pTot = sumCards(h.playerCards);
    const dVis = h.holeHidden ? h.defCards[0].val : sumCards(h.defCards);

    el.catPill.textContent = "MIXED DECK · ALL 5 STATS";
    el.handBadge.textContent = "HAND #" + (session.handIdx + 1);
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

    el.line21Cat.textContent = "ALL 5 STATS · TARGET 21";
    el.line21Helper.textContent = pTot > TARGET ? pTot + " · BUST" : pTot + " / 21 · TARGET: 21";
    el.line21Fill.className = "line21-fill";
    if (pTot > TARGET) el.line21Fill.classList.add("fill-bust");
    else if (pTot === TARGET) el.line21Fill.classList.add("fill-bj");
    el.line21Fill.style.width = Math.min(100, (pTot / TARGET) * 100).toFixed(2) + "%";

    const canAct = h.phase === "player";
    const canDraw = shoeRemaining(h.shoe) >= 2;
    el.btnHit.disabled = !canAct || !canDraw || pTot >= TARGET;
    el.btnStand.disabled = !canAct;
    el.btnDouble.disabled = !canAct || !canDraw || h.playerCards.length !== 2 || pTot >= TARGET;
  }

  // Scout options: the next 2 cards off the top of the shoe (returned to the top, in order, on cancel).
  function drawScoutOptions(h) {
    const opts = [];
    while (opts.length < 2 && shoeRemaining(h.shoe) > 0) opts.push(drawTop(h.shoe));
    return opts;
  }

  function openScoutPicker(mode) {
    const h = session && session.hand;
    if (!h || h.phase !== "player" || shoeRemaining(h.shoe) < 1) return;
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
      btn.appendChild(bar); btn.appendChild(meta); btn.appendChild(makeStatBadge(card)); btn.appendChild(nm); btn.appendChild(rev);
      btn.addEventListener("click", function () { onPickScoutCard(idx); });
      el.scoutCards.appendChild(btn);
    });

    el.scoutTray.classList.remove("hidden");
    renderMetersAndControls();
  }

  function cancelScoutPicker() {
    const h = session.hand;
    if (h.phase !== "scout") return;
    h.shoe.pos -= h.scoutOptions.length;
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
      b.querySelector(".scout-reveal").textContent = card.val + " " + card.unit;
      b.classList.add(idx === chosenIdx ? "picked" : "dodged");
    });

    const chosen = h.scoutOptions[chosenIdx];
    // Unchosen card goes back on top of the shoe (it was never on the table)
    const unchosen = h.scoutOptions.filter(function (c, idx) { return idx !== chosenIdx; });
    h.shoe.pos -= unchosen.length;
    unchosen.forEach(function (c, i) { h.shoe.cards[h.shoe.pos + i] = c; });
    h.scoutOptions = [];

    if (h.scoutMode === "double") h.doubled = true;
    h.playerCards.push(chosen);
    el.playerCards.appendChild(buildCardNode(chosen, false, true));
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
    while (sumCards(h.defCards) < standLine && shoeRemaining(h.shoe) > 0) {
      await sleep(400);
      const next = drawTop(h.shoe);
      h.defCards.push(next);
      el.defCards.appendChild(buildCardNode(next, false, true));
      applyRowCompaction(el.defCards, h.defCards.length);
      Sound.play("deal");
      renderMetersAndControls();
    }

    await sleep(200);
    resolveHand();
  }

  function resolveHand() {
    const h = session.hand;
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
      playerTotal: pTot, defTotal: dTot,
      cardsCount: h.playerCards.length, doubled: h.doubled, hard: hardMode, natural: h.natural,
      outcome: outcome, pts: pts
    };

    el.outcomeStamp.className = "outcome-stamp " + outcome;
    el.outcomeStamp.textContent = stamp;
    el.outcomeStamp.classList.remove("hidden");
    el.actionRail.classList.add("hidden");
    el.nextBar.classList.remove("hidden");
    el.btnNextHand.textContent = "DEAL NEXT HAND →";

    recordHandFinished(h.result);
    renderMetersAndControls();
  }

  function recordHandFinished(res) {
    session.handsCompleted.push(res);
    const won = res.outcome === "win" || res.outcome === "blackjack";
    if (won) {
      persisted.bjStreak = safeNum(persisted.bjStreak, 0) + 1;
      if (persisted.bjStreak > safeNum(persisted.bjBestStreak, 0)) persisted.bjBestStreak = persisted.bjStreak;
    } else if (res.outcome !== "push") {
      persisted.bjStreak = 0;
    }
    persisted.bjPts = safeNum(persisted.bjPts, 0) + safeNum(res.pts, 0);
    saveState(persisted);
    awardChips(res.pts); // Blackjack never awards Trophies
    updateStreakChip();
  }

  function onNextHand() {
    if (!session || !session.hand || session.hand.phase !== "ended") return;
    session.handIdx += 1;
    initHand();
  }

  // ---------- Share ----------
  async function copyText(text) {
    window.__LAST_SHARE_TEXT__ = text;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try { await navigator.clipboard.writeText(text); return true; } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  function openHelp() { el.helpModal.classList.remove("hidden"); }
  function closeHelp() {
    el.helpModal.classList.add("hidden");
    if (!persisted.seenHelp) { persisted.seenHelp = true; saveState(persisted); }
  }


  // ---------- DAILY 21 (8-card start/bench puzzle) ----------
  // Deterministic per local date: shuffle the verified 2–11 mixed deck with a date seed and take 8
  // distinct cards; if no 3-card combo sums to exactly 21, keep drawing the next seeded candidate.
  function perfectCombos(cards) {
    const out = [];
    for (let i = 0; i < cards.length; i++)
      for (let j = i + 1; j < cards.length; j++)
        for (let k = j + 1; k < cards.length; k++)
          if (cards[i].val + cards[j].val + cards[k].val === TARGET) out.push([i, j, k]);
    return out;
  }
  function dailyPuzzle(dateKey) {
    const rng = mulberry32(hashString("f421-v6-daily21-" + dateKey));
    for (let attempt = 0; attempt < 2000; attempt++) {
      const cards = shuffle(SHOE_CARDS, rng).slice(0, DAILY_CARDS);
      const combos = perfectCombos(cards);
      if (combos.length >= 1) return { dateKey: dateKey, cards: cards, combos: combos, attempt: attempt };
    }
    return null;
  }

  let d21 = null; // { dateKey, puzzle, picks: [idx...], done }
  let d21Timer = null;

  function d21Total(picks, cards) { return picks.reduce(function (s, i) { return s + cards[i].val; }, 0); }
  function d21Evaluate(picks, cards) {
    const total = d21Total(picks, cards);
    const bust = total > TARGET;
    const finished = bust || picks.length >= DAILY_PICKS;
    return { total: total, bust: bust, finished: finished, perfect: finished && !bust && total === TARGET };
  }

  function prevDateKey(dateKey) {
    const p = String(dateKey).split("-");
    const dt = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]) - 1);
    return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
  }

  function loadDaily() {
    const today = getTodayKey();
    if (d21 && d21.dateKey === today) return;
    const puzzle = dailyPuzzle(today);
    const saved = persisted.d21Results[today];
    let picks = [];
    if (saved) picks = saved.picks.slice();
    else if (persisted.d21Progress[today]) picks = persisted.d21Progress[today].slice();
    d21 = { dateKey: today, puzzle: puzzle, picks: picks, done: false };
    // replay validity: trim picks to the point the round would have ended
    const ok = [];
    for (let i = 0; i < picks.length; i++) {
      ok.push(picks[i]);
      if (d21Evaluate(ok, puzzle.cards).finished) break;
    }
    d21.picks = ok;
    d21.done = d21Evaluate(ok, puzzle.cards).finished;
  }

  function d21Year(card) {
    if (!card.year) return "";
    if (/^\d{4}$/.test(card.year)) return "'" + card.year.slice(-2);
    return card.year.replace("-", "–");
  }

  function buildDailyCard(card, idx) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "d21-card";
    btn.dataset.idx = String(idx);
    const inner = document.createElement("div"); inner.className = "d21-inner";
    const front = document.createElement("div"); front.className = "d21-face d21-front";
    const bar = document.createElement("div"); bar.className = "card-team-bar";
    bar.style.background = TEAM_COLORS[card.team] || "#4B92DB";
    const corner = document.createElement("div"); corner.className = "card-corner mono";
    const l = document.createElement("span"); l.className = "card-team-abbr"; l.textContent = card.team || "";
    const r = document.createElement("span"); r.textContent = d21Year(card);
    corner.appendChild(l); corner.appendChild(r);
    const nm = document.createElement("div"); nm.className = "d21-name"; nm.textContent = card.name;
    const sub = document.createElement("div"); sub.className = "card-sub mono";
    sub.textContent = card.isTeam ? "TEAM" : (card.pos || "");
    const val = document.createElement("div"); val.className = "d21-val mono"; val.textContent = "???";
    front.appendChild(bar); front.appendChild(corner); front.appendChild(makeStatBadge(card));
    front.appendChild(nm); if (sub.textContent) front.appendChild(sub); front.appendChild(val);

    const back = document.createElement("div"); back.className = "d21-face d21-back";
    const tag = document.createElement("div"); tag.className = "d21-tag mono";
    back.appendChild(bar.cloneNode(true)); back.appendChild(corner.cloneNode(true)); back.appendChild(makeStatBadge(card));
    const nm2 = document.createElement("div"); nm2.className = "d21-name"; nm2.textContent = card.name;
    back.appendChild(nm2);
    const sw = document.createElement("div"); sw.className = "card-stat-wrap";
    const sv = document.createElement("span"); sv.className = "card-stat"; sv.textContent = String(card.val);
    const su = document.createElement("span"); su.className = "card-unit mono"; su.textContent = card.unit;
    sw.appendChild(sv); sw.appendChild(su);
    back.appendChild(sw); back.appendChild(tag);

    inner.appendChild(front); inner.appendChild(back);
    btn.appendChild(inner);
    btn.addEventListener("click", function () { onDailyTap(idx); });
    return btn;
  }

  function renderDaily() {
    if (!DATASET_READY) return;
    loadDaily();
    const cards = d21.puzzle.cards;
    el.d21Date.textContent = "DAILY 21 · " + formatShortDate(d21.dateKey).toUpperCase();
    el.d21Streak.textContent = "🔥 " + safeNum(persisted.d21Streak, 0);
    if (el.d21Grid.children.length !== DAILY_CARDS || el.d21Grid.dataset.date !== d21.dateKey) {
      el.d21Grid.innerHTML = "";
      cards.forEach(function (c, i) { el.d21Grid.appendChild(buildDailyCard(c, i)); });
      el.d21Grid.dataset.date = d21.dateKey;
    }
    const ev = d21Evaluate(d21.picks, cards);
    const combo = d21.puzzle.combos[0];
    [...el.d21Grid.children].forEach(function (btn, i) {
      const picked = d21.picks.indexOf(i) >= 0;
      const revealed = picked || d21.done;
      btn.classList.toggle("revealed", revealed);
      btn.classList.toggle("starter", picked);
      btn.classList.toggle("benched", d21.done && !picked);
      btn.classList.toggle("bust-pick", picked && ev.bust);
      const inCombo = d21.done && combo.indexOf(i) >= 0;
      btn.classList.toggle("combo", inCombo);
      btn.disabled = d21.done || picked;
      const tag = btn.querySelector(".d21-tag");
      const order = d21.picks.indexOf(i);
      tag.textContent = inCombo ? "★ 21 COMBO" : picked ? (ev.bust && order === d21.picks.length - 1 ? "BUST" : "STARTER " + (order + 1)) : (d21.done ? "BENCH" : "");
      tag.className = "d21-tag mono" + (inCombo ? " tag-combo" : picked ? " tag-starter" : " tag-bench");
      btn.setAttribute("aria-label", (revealed ? card_label(cards[i]) : cards[i].name + ", hidden value") + (picked ? ", starter" : ""));
    });

    // meter
    const n = d21.picks.length;
    let helper;
    if (d21.done) helper = ev.bust ? ev.total + " · BUST" : ev.total + " / 21" + (ev.perfect ? " · PERFECT 21" : " · " + (TARGET - ev.total) + " SHORT");
    else if (n === 0) helper = "0 / 21 · PICK 3 STARTERS";
    else if (n === 1) helper = ev.total + " / 21 · PICK 2 MORE";
    else helper = ev.total + " / 21 · FINAL PICK — NEED " + (TARGET - ev.total) + " FOR 21!";
    el.d21Helper.textContent = helper;
    el.d21Fill.className = "line21-fill" + (ev.bust ? " fill-bust" : (d21.done && ev.perfect ? " fill-bj" : ""));
    el.d21Fill.style.width = Math.min(100, (ev.total / TARGET) * 100).toFixed(2) + "%";
    el.d21Intro.textContent = "DRAFT 3 OF 8 NFL CARDS. HIT 21 WITHOUT BUSTING.";

    el.d21Result.classList.toggle("hidden", !d21.done);
    document.querySelector(".d21-felt").classList.toggle("d21-done", d21.done);
    if (d21.done) {
      el.d21Stamp.className = "outcome-stamp " + (ev.bust ? "bust" : ev.perfect ? "blackjack" : "win");
      el.d21Stamp.textContent = ev.bust ? "💥 " + ev.total + " · BUST" : ev.perfect ? "🎯 21/21 · PERFECT 21!" : "🏈 " + ev.total + "/21 · " + (TARGET - ev.total) + " SHORT";
      const pickedPerfect = d21.puzzle.combos.some(function (c) { return c.every(function (i) { return d21.picks.indexOf(i) >= 0; }); });
      const nCombos = d21.puzzle.combos.length;
      el.d21ComboNote.textContent = (pickedPerfect ? "YOU FOUND A ★ 21 COMBO" : "★ 21 COMBO SHOWS THE PERFECT 21 STARTERS") + (nCombos > 1 ? " · " + nCombos + " PERFECT COMBOS TODAY" : "");
      el.d21StreakLine.textContent = "🔥 Daily Streak: " + safeNum(persisted.d21Streak, 0);
      el.btnShareX.setAttribute("href", xIntentUrl(buildDailyShareText()));
      el.btnD21Copy.textContent = "Copy";
      el.btnD21Copy.classList.remove("copied");
      updateD21Countdown();
      if (!d21Timer) d21Timer = setInterval(updateD21Countdown, 1000);
    }
  }
  function card_label(c) { return c.name + ", " + c.badge + " " + c.val; }

  function updateD21Countdown() {
    const now = new Date();
    const tmr = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const diff = Math.max(0, Math.floor((tmr - now) / 1000));
    el.d21Timer.textContent = "NEXT DAILY IN " + String(Math.floor(diff / 3600)).padStart(2, "0") + ":" +
      String(Math.floor((diff % 3600) / 60)).padStart(2, "0") + ":" + String(diff % 60).padStart(2, "0");
  }

  function onDailyTap(idx) {
    loadDaily();
    if (d21.done || d21.picks.indexOf(idx) >= 0) return;
    Sound.unlock();
    d21.picks.push(idx);
    Sound.play("deal");
    const ev = d21Evaluate(d21.picks, d21.puzzle.cards);
    if (ev.finished) {
      d21.done = true;
      const today = d21.dateKey;
      if (!persisted.d21Results[today]) {
        if (persisted.d21LastDate === prevDateKey(today)) persisted.d21Streak = safeNum(persisted.d21Streak, 0) + 1;
        else persisted.d21Streak = 1;
        persisted.d21LastDate = today;
        persisted.d21Results[today] = { picks: d21.picks.slice() };
        d21.earned = { chips: d21Chips(ev), trophies: d21Trophies(ev) };
      }
      delete persisted.d21Progress[today];
      saveState(persisted);
      if (d21.earned) { awardChips(d21.earned.chips); awardTrophies(d21.earned.trophies); d21.earned = null; }
      setTimeout(function () { Sound.play(ev.bust ? "bust" : ev.perfect ? "blackjack" : "win"); }, 350);
    } else {
      persisted.d21Progress[d21.dateKey] = d21.picks.slice();
      saveState(persisted);
    }
    renderDaily();
  }

  function buildDailyShareText() {
    const ev = d21Evaluate(d21.picks, d21.puzzle.cards);
    const streak = safeNum(persisted.d21Streak, 0);
    let meter;
    if (ev.bust) meter = "🟥".repeat(7);
    else {
      const filled = Math.min(7, Math.round((ev.total / 21) * 7));
      meter = (ev.perfect ? "🟩" : "🟨").repeat(filled) + "⬜".repeat(7 - filled);
    }
    const score = ev.bust ? "💥 " + ev.total + " BUST" : ev.perfect ? "🎯 21/21 PERFECT 21!" : "🏈 " + ev.total + "/21";
    return ["🃏 4TH & 21 · Daily · " + formatShortDate(d21.dateKey) + " · 🏅 " + badgeName(shop.badge),
      score + (streak > 0 ? " · 🔥 Streak " + streak : ""), meter, "", LIVE_URL].join("\n");
  }

  function xIntentUrl(text) { return "https://x.com/intent/tweet?text=" + encodeURIComponent(text); }

  function onShareX() {
    if (!d21 || !d21.done) return;
    const text = buildDailyShareText();
    el.btnShareX.setAttribute("href", xIntentUrl(text));
    copyText(text); // silent fallback copy; the link itself opens X compose pre-filled
  }

  async function copyDaily() {
    if (!d21 || !d21.done) return;
    const ok = await copyText(buildDailyShareText());
    el.btnD21Copy.textContent = ok ? "✓ Copied" : "Copy failed";
    el.btnD21Copy.classList.toggle("copied", ok);
    setTimeout(function () { el.btnD21Copy.textContent = "Copy"; el.btnD21Copy.classList.remove("copied"); }, 1800);
  }

  // ---------- Shop: shared points bank, themes & card backs, rank badges (cosmetics only) ----------
  const CORE_THEMES = [
    { id: "classic", name: "Classic Turf", cost: 0 },
    { id: "gold", name: "Championship Gold", cost: 400 },
    { id: "velvet", name: "Midnight Velvet", cost: 500 },
    { id: "ice", name: "Ice Frost", cost: 600 },
    { id: "crimson", name: "Crimson Casino", cost: 750 }
  ];
  const TEAM_THEME_COST = 300;
  const TEAM_THEME_IDS = Object.keys(RAW.teamColors || {}).filter(function (t) { return /^[A-Z]{2,3}$/.test(t); }).sort();
  const BADGES = [
    { id: "rookie", name: "ROOKIE", cost: 0 },
    { id: "starter", name: "STARTER", cost: 5 },
    { id: "probowler", name: "PRO BOWLER", cost: 15 },
    { id: "allpro", name: "ALL-PRO", cost: 35 },
    { id: "hof", name: "HALL OF FAMER", cost: 75 },
    { id: "goat", name: "GOAT", cost: 150 }
  ];
  function themeKey(id) { return "theme:" + id; }
  function badgeKey(id) { return "badge:" + id; }
  function isThemeId(id) { return CORE_THEMES.some(function (t) { return t.id === id; }) || (id.indexOf("team-") === 0 && TEAM_THEME_IDS.indexOf(id.slice(5)) >= 0); }
  function isBadgeId(id) { return BADGES.some(function (b) { return b.id === id; }); }
  function themeName(id) {
    const core = CORE_THEMES.find(function (t) { return t.id === id; });
    if (core) return core.name;
    const ab = id.slice(5);
    return (TEAM_NAMES[ab] || ab) + " Palette";
  }

  // Shop fields live in the same v6 state object; numeric fields coerced.
  function loadShopState() {
    const out = { chips: 0, trophies: 0, owned: ["theme:classic", "badge:rookie"], theme: "classic", badge: "rookie" };
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!p || typeof p !== "object") return out;
      // Two-currency migration: legacy single-currency "bank" becomes Chips; Trophies start at 0 unless saved.
      const legacyBank = Math.max(0, Math.floor(safeNum(p.bank, 0)));
      out.chips = p.chips === undefined || p.chips === null ? legacyBank : Math.max(0, Math.floor(safeNum(p.chips, legacyBank)));
      out.trophies = Math.max(0, Math.floor(safeNum(p.trophies, 0)));
      if (Array.isArray(p.owned)) p.owned.forEach(function (k) {
        if (typeof k === "string" && out.owned.indexOf(k) < 0 && ((k.indexOf("theme:") === 0 && isThemeId(k.slice(6))) || (k.indexOf("badge:") === 0 && isBadgeId(k.slice(6))))) out.owned.push(k);
      });
      if (typeof p.theme === "string" && isThemeId(p.theme) && out.owned.indexOf(themeKey(p.theme)) >= 0) out.theme = p.theme;
      if (typeof p.badge === "string" && isBadgeId(p.badge) && out.owned.indexOf(badgeKey(p.badge)) >= 0) out.badge = p.badge;
    } catch (_) {}
    return out;
  }
  const shop = loadShopState();
  const _saveState = saveState;
  saveState = function (st) {
    st.chips = shop.chips; st.trophies = shop.trophies; delete st.bank; st.owned = shop.owned; st.theme = shop.theme; st.badge = shop.badge;
    _saveState(st);
  };
  // Persist a migrated legacy save right away (bank -> chips, trophies 0) so the old field is gone even before the next action.
  try {
    const rawLegacy = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (rawLegacy && typeof rawLegacy === "object" && ("bank" in rawLegacy || rawLegacy.chips === undefined || rawLegacy.trophies === undefined)) {
      persisted.chips = shop.chips; persisted.trophies = shop.trophies; delete persisted.bank;
      saveState(persisted);
    }
  } catch (_) {}

  function badgeName(id) { const b = BADGES.find(function (x) { return x.id === id; }); return b ? b.name : "ROOKIE"; }

  function applyCosmetics() {
    document.documentElement.setAttribute("data-theme", shop.theme);
    el.rankPill.textContent = badgeName(shop.badge);
    el.rankPill.className = "rank-pill mono rank-" + shop.badge;
    const chips = fmtNum(shop.chips), trophies = fmtNum(shop.trophies);
    el.shopBank.textContent = chips;
    el.shopBalance.textContent = chips;
    el.hdrTrophies.textContent = trophies;
    el.shopTrophies.textContent = trophies;
    el.btnShop.setAttribute("aria-label", "Shop: " + chips + " Chips, " + trophies + " Trophies");
  }

  // Chips (coin) come from Blackjack + a Daily 21 bonus and buy Table Themes & Card Backs only.
  function awardChips(n) {
    n = Math.max(0, Math.floor(safeNum(n, 0)));
    if (!n) return;
    shop.chips += n;
    saveState(persisted);
    applyCosmetics();
  }
  // Trophies come ONLY from Daily 21 and buy Rank Badges only.
  function awardTrophies(n) {
    n = Math.max(0, Math.floor(safeNum(n, 0)));
    if (!n) return;
    shop.trophies += n;
    saveState(persisted);
    applyCosmetics();
  }

  function d21Chips(ev) {
    if (ev.bust) return 50;
    if (ev.total === 21) return 100;
    if (ev.total >= 18) return 75;
    return 50;
  }
  function d21Trophies(ev) {
    if (ev.bust) return 1;
    if (ev.total === 21) return 3;
    if (ev.total >= 18) return 2;
    return 1;
  }

  let shopSection = "themes";
  function shopMsg(text, bad) {
    el.shopMsg.textContent = text || "";
    el.shopMsg.classList.toggle("bad", !!bad);
  }

  function shopItem(opts) {
    // opts: { kind: "theme"|"badge", id, name, cost, swatchClass, owned, equipped }
    const card = document.createElement("div");
    card.className = "shop-item" + (opts.equipped ? " equipped" : "");
    card.dataset.kind = opts.kind; card.dataset.id = opts.id;
    if (opts.kind === "theme") {
      const sw = document.createElement("div");
      sw.className = "shop-swatch " + opts.swatchClass;
      const back = document.createElement("span"); back.className = "swatch-back"; back.textContent = "4&21";
      sw.appendChild(back);
      card.appendChild(sw);
    } else {
      const pill = document.createElement("span");
      pill.className = "rank-pill mono rank-" + opts.id;
      pill.textContent = opts.name;
      const wrap = document.createElement("div"); wrap.className = "shop-badge-preview";
      wrap.appendChild(pill);
      card.appendChild(wrap);
    }
    const nm = document.createElement("div"); nm.className = "shop-name"; nm.textContent = opts.kind === "theme" ? opts.name : "";
    if (opts.kind === "theme") card.appendChild(nm);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "shop-btn mono";
    btn.dataset.kind = opts.kind; btn.dataset.id = opts.id;
    if (opts.equipped) { btn.textContent = "✓ EQUIPPED"; btn.disabled = true; btn.classList.add("is-equipped"); }
    else if (opts.owned) { btn.textContent = "EQUIP"; btn.classList.add("is-owned"); }
    else {
      btn.textContent = "🔒 " + fmtNum(opts.cost) + (opts.kind === "theme" ? " 🪙" : " 🏆");
      btn.classList.add("is-locked");
      const bal = opts.kind === "theme" ? shop.chips : shop.trophies;
      if (bal < opts.cost) btn.classList.add("cant-afford");
    }
    btn.addEventListener("click", function () { onShopAction(opts.kind, opts.id); });
    card.appendChild(btn);
    return card;
  }

  function renderShop() {
    applyCosmetics();
    el.shopTabThemes.classList.toggle("active", shopSection === "themes");
    el.shopTabThemes.setAttribute("aria-selected", String(shopSection === "themes"));
    el.shopTabBadges.classList.toggle("active", shopSection === "badges");
    el.shopTabBadges.setAttribute("aria-selected", String(shopSection === "badges"));
    el.shopThemes.classList.toggle("hidden", shopSection !== "themes");
    el.shopBadges.classList.toggle("hidden", shopSection !== "badges");

    el.shopCoreGrid.innerHTML = "";
    CORE_THEMES.forEach(function (t) {
      el.shopCoreGrid.appendChild(shopItem({ kind: "theme", id: t.id, name: t.name, cost: t.cost, swatchClass: "theme-" + t.id,
        owned: shop.owned.indexOf(themeKey(t.id)) >= 0, equipped: shop.theme === t.id }));
    });
    el.shopTeamGrid.innerHTML = "";
    TEAM_THEME_IDS.forEach(function (ab) {
      const id = "team-" + ab;
      el.shopTeamGrid.appendChild(shopItem({ kind: "theme", id: id, name: ab + " · " + (TEAM_NAMES[ab] || ab), cost: TEAM_THEME_COST, swatchClass: "theme-" + id,
        owned: shop.owned.indexOf(themeKey(id)) >= 0, equipped: shop.theme === id }));
    });
    el.shopBadgeGrid.innerHTML = "";
    BADGES.forEach(function (b) {
      el.shopBadgeGrid.appendChild(shopItem({ kind: "badge", id: b.id, name: b.name, cost: b.cost,
        owned: shop.owned.indexOf(badgeKey(b.id)) >= 0, equipped: shop.badge === b.id }));
    });
  }

  function onShopAction(kind, id) {
    const key = kind === "theme" ? themeKey(id) : badgeKey(id);
    const name = kind === "theme" ? themeName(id) : badgeName(id);
    if (shop.owned.indexOf(key) < 0) {
      const cost = kind === "theme"
        ? (id.indexOf("team-") === 0 ? TEAM_THEME_COST : (CORE_THEMES.find(function (t) { return t.id === id; }) || { cost: Infinity }).cost)
        : (BADGES.find(function (b) { return b.id === id; }) || { cost: Infinity }).cost;
      if (kind === "theme") {
        if (shop.chips < cost) { shopMsg("Need " + fmtNum(cost - shop.chips) + " more 🪙 Chips for " + name + ".", true); return; }
        shop.chips -= cost;
      } else {
        if (shop.trophies < cost) { shopMsg("Need " + fmtNum(cost - shop.trophies) + " more 🏆 Trophies for " + name + ". Trophies come only from Daily 21.", true); return; }
        shop.trophies -= cost;
      }
      shop.owned.push(key);
      if (kind === "theme") shop.theme = id; else shop.badge = id;
      shopMsg("Unlocked & equipped " + name + "!");
      Sound.play("win");
    } else {
      if (kind === "theme") shop.theme = id; else shop.badge = id;
      shopMsg("Equipped " + name + ".");
      Sound.play("deal");
    }
    saveState(persisted);
    renderShop();
  }

  function openShop() { shopMsg(""); renderShop(); el.shopModal.classList.remove("hidden"); }
  function closeShop() { el.shopModal.classList.add("hidden"); }

  // ---------- Events ----------
  el.btnTabDaily.addEventListener("click", function () { showTab("daily"); });
  el.btnTabBj.addEventListener("click", function () { showTab("bj"); });
  el.btnD21Bj.addEventListener("click", function () { showTab("bj"); });
  el.btnShareX.addEventListener("click", onShareX);
  el.btnD21Copy.addEventListener("click", copyDaily);
  el.btnHit.addEventListener("click", function () { openScoutPicker("hit"); });
  el.btnStand.addEventListener("click", onStand);
  el.btnDouble.addEventListener("click", function () { openScoutPicker("double"); });
  el.btnCancelScout.addEventListener("click", cancelScoutPicker);
  el.btnNextHand.addEventListener("click", onNextHand);
  el.btnHelp.addEventListener("click", openHelp);
  el.btnShop.addEventListener("click", openShop);
  el.btnCloseShop.addEventListener("click", closeShop);
  el.shopModal.addEventListener("click", function (e) { if (e.target === el.shopModal) closeShop(); });
  el.shopTabThemes.addEventListener("click", function () { shopSection = "themes"; shopMsg(""); renderShop(); });
  el.shopTabBadges.addEventListener("click", function () { shopSection = "badges"; shopMsg(""); renderShop(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeShop(); });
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

  el.footerCount.textContent = DATASET_READY ? TOTAL_ENTRIES + " VERIFIED ERA-BALANCED 2–11 CARDS · ALL 32 TEAMS · 5 MIXED STATS" : "VERIFIED NFL DATA";

  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
    window.addEventListener(ev, function () { soundUnlocked = true; }, { once: true, capture: true });
  });

  syncSettingsUI();
  applyCosmetics();
  renderDaily();
  showTab("daily");
  if (!persisted.seenHelp) openHelp();

  // Exposed for local test harness only (no network use)
  window.__F421_V6__ = {
    dailyPuzzle: dailyPuzzle, perfectCombos: perfectCombos,
    shoeCards: SHOE_CARDS, teams: Object.keys(SHOE_TEAMS).length, ready: DATASET_READY,
    mulberry32: mulberry32, hashString: hashString, buildShoe: buildShoe, drawTop: drawTop,
    dealHandFromShoe: dealHandFromShoe, shoeRemaining: shoeRemaining, TARGET: TARGET
  };
})();
