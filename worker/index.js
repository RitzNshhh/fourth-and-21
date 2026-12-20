// 4TH & 21 cross-browser progress sync — Cloudflare Worker + D1 (free tier).
// Stores one small, sanitized game-state JSON per high-entropy Sync ID.
// No accounts, no cookies, no IP storage, no visitor identifiers.

const ALLOWED_ORIGIN = "https://ritznshhh.github.io";
const MAX_BODY_BYTES = 16 * 1024;
const MIN_WRITE_INTERVAL_MS = 3000; // per Sync ID abuse guard
const MAX_WRITES_PER_HOUR = 240;    // per Sync ID abuse guard
// F421- + 4 groups of 5 Crockford base32 chars = 100 bits of entropy.
const SYNC_ID_RE = /^F421-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const OWNED_RE = /^(theme|badge):[a-z0-9-]{1,24}$/;
const ID_RE = /^[a-z0-9-]{1,24}$/;

const SCHEMA = "CREATE TABLE IF NOT EXISTS saves (sync_id TEXT PRIMARY KEY, state TEXT NOT NULL, updated_at INTEGER NOT NULL, window_start INTEGER NOT NULL DEFAULT 0, writes INTEGER NOT NULL DEFAULT 0)";

let schemaReady = false;
async function ensureSchema(db) {
  if (schemaReady) return;
  await db.prepare(SCHEMA).run();
  schemaReady = true;
}

function corsHeaders(origin) {
  const h = { "Vary": "Origin", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  if (origin === ALLOWED_ORIGIN) {
    h["Access-Control-Allow-Origin"] = ALLOWED_ORIGIN;
    h["Access-Control-Allow-Methods"] = "GET, PUT, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type";
    h["Access-Control-Max-Age"] = "86400";
  }
  return h;
}

function json(status, body, origin, extra) {
  const h = Object.assign({ "Content-Type": "application/json; charset=utf-8" }, corsHeaders(origin), extra || {});
  return new Response(JSON.stringify(body), { status, headers: h });
}

function num(v, fallback, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  const f = Math.floor(n);
  return Math.min(max, Math.max(min, f));
}
function dateOrNull(v) { return typeof v === "string" && DATE_RE.test(v) ? v : null; }
function picks(arr) {
  if (!Array.isArray(arr)) return null;
  const out = [];
  arr.forEach(function (x) {
    const n = Number(x);
    if (Number.isInteger(n) && n >= 0 && n < 8 && out.indexOf(n) < 0) out.push(n);
  });
  return out.slice(0, 3);
}

// Keep only known game fields, with safe numeric coercion. Returns null if not an object.
function sanitizeState(p) {
  if (!p || typeof p !== "object" || Array.isArray(p)) return null;
  const results = {}, progress = {};
  let count = 0;
  if (p.d21Results && typeof p.d21Results === "object" && !Array.isArray(p.d21Results)) {
    Object.keys(p.d21Results).forEach(function (k) {
      if (!DATE_RE.test(k) || count >= 1500) return;
      const e = p.d21Results[k];
      const pk = e && picks(e.picks);
      if (pk && pk.length) { results[k] = { picks: pk }; count++; }
    });
  }
  if (p.d21Progress && typeof p.d21Progress === "object" && !Array.isArray(p.d21Progress)) {
    Object.keys(p.d21Progress).forEach(function (k) {
      if (!DATE_RE.test(k) || results[k]) return;
      const pk = picks(p.d21Progress[k]);
      if (pk) progress[k] = pk;
    });
  }
  const owned = ["theme:classic", "badge:rookie"];
  if (Array.isArray(p.owned)) p.owned.forEach(function (k) {
    if (typeof k === "string" && OWNED_RE.test(k) && owned.indexOf(k) < 0 && owned.length < 120) owned.push(k);
  });
  const theme = typeof p.theme === "string" && ID_RE.test(p.theme) && owned.indexOf("theme:" + p.theme) >= 0 ? p.theme : "classic";
  const badge = typeof p.badge === "string" && ID_RE.test(p.badge) && owned.indexOf("badge:" + p.badge) >= 0 ? p.badge : "rookie";
  return {
    v: 1,
    d21Streak: num(p.d21Streak, 0, 0, 100000),
    d21LastDate: dateOrNull(p.d21LastDate),
    d21Results: results,
    d21Progress: progress,
    bjStreak: num(p.bjStreak, 0, 0, 1000000),
    bjBestStreak: num(p.bjBestStreak, 0, 0, 1000000),
    bjPts: num(p.bjPts, 0, -1000000, 1000000),
    hardMode: p.hardMode === true,
    soundOn: p.soundOn !== false,
    seenHelp: p.seenHelp === true,
    seenTutorial: p.seenTutorial === true || p.seenHelp === true,
    lastBet: num(p.lastBet, 50, 1, 1000000000),
    bestChips: num(p.bestChips, 0, 0, 1000000000),
    bankrollMigrated: p.bankrollMigrated === true,
    lastDailySpinDate: dateOrNull(p.lastDailySpinDate),
    chips: num(p.chips !== undefined && p.chips !== null ? p.chips : p.bank, 500, 0, 1000000000),
    trophies: num(p.trophies, 0, 0, 1000000000),
    owned: owned,
    theme: theme,
    badge: badge,
    savedAt: num(p.savedAt, 0, 0, 9007199254740991)
  };
}

async function readBody(request) {
  const len = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(len) && len > MAX_BODY_BYTES) return { tooBig: true };
  if (!request.body) return { text: "" };
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const r = await reader.read();
    if (r.done) break;
    total += r.value.byteLength;
    if (total > MAX_BODY_BYTES) { try { await reader.cancel(); } catch (_) {} return { tooBig: true }; }
    chunks.push(r.value);
  }
  const buf = new Uint8Array(total);
  let off = 0;
  chunks.forEach(function (c) { buf.set(c, off); off += c.byteLength; });
  return { text: new TextDecoder().decode(buf) };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    const method = request.method.toUpperCase();

    if (origin && origin !== ALLOWED_ORIGIN) return json(403, { ok: false, error: "origin_not_allowed" }, origin);

    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (url.pathname === "/api/v1/health" && method === "GET") {
      return json(200, { ok: true, service: "f421-sync" }, origin);
    }

    const m = url.pathname.match(/^\/api\/v1\/save\/([^\/]+)$/);
    if (!m) return json(404, { ok: false, error: "not_found" }, origin);
    let syncId;
    try { syncId = decodeURIComponent(m[1]).toUpperCase(); } catch (_) { syncId = ""; }
    if (!SYNC_ID_RE.test(syncId)) return json(400, { ok: false, error: "invalid_sync_id" }, origin);
    if (method !== "GET" && method !== "PUT") return json(405, { ok: false, error: "method_not_allowed" }, origin, { "Allow": "GET, PUT, OPTIONS" });
    if (!env || !env.DB) return json(503, { ok: false, error: "storage_unavailable" }, origin);

    try {
      await ensureSchema(env.DB);

      if (method === "GET") {
        // Primary-key lookup only.
        const row = await env.DB.prepare("SELECT state, updated_at FROM saves WHERE sync_id = ?").bind(syncId).first();
        if (!row) return json(200, { ok: true, state: null, updatedAt: 0 }, origin); // empty save: 200 so browsers log no 404 error
        let state = null;
        try { state = JSON.parse(row.state); } catch (_) {}
        return json(200, { ok: true, state: state, updatedAt: num(row.updated_at, 0, 0, 9007199254740991) }, origin);
      }

      const body = await readBody(request);
      if (body.tooBig) return json(413, { ok: false, error: "payload_too_large" }, origin);
      let parsed;
      try { parsed = JSON.parse(body.text); } catch (_) { return json(400, { ok: false, error: "invalid_json" }, origin); }
      const incoming = sanitizeState(parsed && typeof parsed === "object" && parsed.state !== undefined ? parsed.state : parsed);
      if (!incoming) return json(400, { ok: false, error: "invalid_state" }, origin);
      const text = JSON.stringify(incoming);
      if (new TextEncoder().encode(text).byteLength > MAX_BODY_BYTES) return json(413, { ok: false, error: "payload_too_large" }, origin);

      const now = Date.now();
      const row = await env.DB.prepare("SELECT state, updated_at, window_start, writes FROM saves WHERE sync_id = ?").bind(syncId).first();
      if (row) {
        if (row.state === text) return json(200, { ok: true, unchanged: true, updatedAt: num(row.updated_at, 0, 0, 9007199254740991) }, origin);
        const last = num(row.updated_at, 0, 0, 9007199254740991);
        if (now - last < MIN_WRITE_INTERVAL_MS) {
          return json(429, { ok: false, error: "write_too_soon" }, origin, { "Retry-After": "3" });
        }
        const ws = num(row.window_start, 0, 0, 9007199254740991);
        const writes = num(row.writes, 0, 0, 1000000);
        if (now - ws < 3600000 && writes >= MAX_WRITES_PER_HOUR) {
          return json(429, { ok: false, error: "rate_limited" }, origin, { "Retry-After": "600" });
        }
        const newWs = now - ws < 3600000 ? ws : now;
        const newWrites = now - ws < 3600000 ? writes + 1 : 1;
        await env.DB.prepare("UPDATE saves SET state = ?, updated_at = ?, window_start = ?, writes = ? WHERE sync_id = ?")
          .bind(text, now, newWs, newWrites, syncId).run();
      } else {
        await env.DB.prepare("INSERT INTO saves (sync_id, state, updated_at, window_start, writes) VALUES (?, ?, ?, ?, 1)")
          .bind(syncId, text, now, now).run();
      }
      return json(200, { ok: true, updatedAt: now }, origin);
    } catch (e) {
      // Includes D1 daily-limit errors: the client keeps using localStorage (fail open).
      return json(503, { ok: false, error: "storage_error" }, origin);
    }
  }
};
