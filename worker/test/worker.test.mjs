import worker from "../index.js";

function mockDB() {
  const rows = new Map();
  return {
    rows,
    prepare(sql) {
      let args = [];
      const stmt = {
        bind(...a) { args = a; return stmt; },
        async run() {
          if (/^CREATE TABLE/.test(sql)) return {};
          if (/^INSERT INTO saves/.test(sql)) { rows.set(args[0], { state: args[1], updated_at: args[2], window_start: args[3], writes: 1 }); return {}; }
          if (/^UPDATE saves/.test(sql)) { const r = rows.get(args[4]); Object.assign(r, { state: args[0], updated_at: args[1], window_start: args[2], writes: args[3] }); return {}; }
          throw new Error("unexpected run " + sql);
        },
        async first() {
          if (!/WHERE sync_id = \?$/.test(sql)) throw new Error("not PK lookup: " + sql);
          return rows.get(args[0]) || null;
        }
      };
      return stmt;
    }
  };
}
const ORIGIN = "https://ritznshhh.github.io";
const ID = "F421-ABCDE-FGHJK-MNPQR-STVWX";
const env = { DB: mockDB() };
let fails = 0;
function check(name, cond, extra) { console.log((cond ? "PASS " : "FAIL ") + name + (extra !== undefined ? " " + extra : "")); if (!cond) fails++; }
async function call(method, path, opts = {}) {
  const headers = Object.assign({}, opts.origin === null ? {} : { Origin: opts.origin || ORIGIN }, opts.headers || {});
  const res = await worker.fetch(new Request("https://f421-sync.example.workers.dev" + path, { method, headers, body: opts.body }), opts.env || env);
  let body = null; try { body = await res.json(); } catch (_) {}
  return { status: res.status, body, headers: res.headers };
}
const state = { d21Streak: "3", d21LastDate: "2026-12-19", d21Results: { "2026-12-19": { picks: [0, 2, 5] }, "bad": { picks: [1] } }, chips: "1234.9", trophies: "7", owned: ["theme:gold", "badge:starter", "evil:<x>"], theme: "gold", badge: "starter", bestChips: "2000", junk: "drop me" };

let r = await call("GET", "/api/v1/health");
check("health 200", r.status === 200 && r.body.ok);
check("health CORS header", r.headers.get("access-control-allow-origin") === ORIGIN);

r = await call("OPTIONS", "/api/v1/save/" + ID);
check("preflight 204", r.status === 204 && r.headers.get("access-control-allow-methods").includes("PUT"));

r = await call("GET", "/api/v1/save/" + ID, { origin: "https://evil.example" });
check("foreign origin 403", r.status === 403 && !r.headers.get("access-control-allow-origin"));
r = await call("OPTIONS", "/api/v1/save/" + ID, { origin: "https://evil.example" });
check("foreign preflight 403", r.status === 403);

r = await call("GET", "/api/v1/save/" + ID);
check("GET missing 200 with null state", r.status === 200 && r.body.state === null, r.status);

r = await call("PUT", "/api/v1/save/" + ID, { body: JSON.stringify({ state }), headers: { "Content-Type": "application/json" } });
check("PUT 200", r.status === 200 && r.body.ok, r.status);

r = await call("GET", "/api/v1/save/" + ID.toLowerCase());
check("GET 200 lowercase id normalized", r.status === 200 && r.body.state.chips === 1234, JSON.stringify(r.body && r.body.state && r.body.state.chips));
check("sanitized: junk dropped", r.body.state && r.body.state.junk === undefined);
check("sanitized: bad date key dropped", r.body.state && !r.body.state.d21Results.bad && r.body.state.d21Results["2026-12-19"]);
check("sanitized: bad owned dropped", r.body.state && r.body.state.owned.indexOf("evil:<x>") < 0 && r.body.state.owned.indexOf("theme:gold") >= 0);
check("sanitized: streak coerced", r.body.state && r.body.state.d21Streak === 3);

r = await call("PUT", "/api/v1/save/" + ID, { body: JSON.stringify(state) });
check("identical PUT unchanged (no write)", r.status === 200 && r.body.unchanged === true);

r = await call("PUT", "/api/v1/save/" + ID, { body: JSON.stringify(Object.assign({}, state, { chips: 1300 })) });
check("rapid second write 429", r.status === 429, r.status);

for (const bad of ["F421-SHORT", "abc", "F421-ABCDE-FGHJK-MNPQR-STVW!", "F421-IIIII-FGHJK-MNPQR-STVWX", "../../etc"]) {
  r = await call("GET", "/api/v1/save/" + encodeURIComponent(bad));
  check("invalid id rejected: " + bad, r.status === 400 || r.status === 404, r.status);
}

r = await call("PUT", "/api/v1/save/F421-ZZZZZ-ZZZZZ-ZZZZZ-ZZZZZ", { body: "x".repeat(17 * 1024) });
check("oversized payload 413", r.status === 413, r.status);
r = await call("PUT", "/api/v1/save/F421-ZZZZZ-ZZZZZ-ZZZZZ-ZZZZZ", { body: "{not json" });
check("invalid JSON 400", r.status === 400, r.status);
r = await call("PUT", "/api/v1/save/F421-ZZZZZ-ZZZZZ-ZZZZZ-ZZZZZ", { body: "[1,2]" });
check("non-object state 400", r.status === 400, r.status);
r = await call("DELETE", "/api/v1/save/" + ID);
check("DELETE 405", r.status === 405, r.status);
r = await call("GET", "/api/v1/other");
check("unknown route 404", r.status === 404, r.status);

const broken = { DB: { prepare() { return { bind() { return this; }, async run() { throw new Error("limit"); }, async first() { throw new Error("limit"); } }; } } };
r = await call("GET", "/api/v1/save/" + ID, { env: broken });
check("D1 error -> 503 clean", r.status === 503, r.status);

console.log(fails ? fails + " FAILED" : "ALL PASSED");
process.exit(fails ? 1 : 0);
