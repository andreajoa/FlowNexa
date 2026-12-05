// End-to-end test of the dashboard layer over an in-memory SQLite that mimics D1 (node:sqlite).
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, copyFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dir = mkdtempSync(join(tmpdir(), "painel-"));
for (const f of ["server.js", "tracker.js", "ui.js"]) copyFileSync(join(here, "..", f), join(dir, f));
writeFileSync(join(dir, "seo-entry.js"), `export default { async fetch(req) { const u = new URL(req.url);
  if (u.pathname === "/api/auth/register") return new Response(JSON.stringify({ ok: true }), { status: 202 });
  if (u.pathname === "/api/auth/login") { const b = await req.json(); return new Response("{}", { status: b.password === "ok" ? 200 : 401 }); }
  if (u.pathname === "/" || u.pathname === "/pt/precos") return new Response("<html><body><a href='/app'>Começar grátis</a></body></html>", { headers: { "content-type": "text/html; charset=utf-8" } });
  return new Response('{"error":"not_found"}', { status: 404, headers: { "content-type": "application/json" } }); }, scheduled() {} };`);
const { default: worker } = await import(join(dir, "server.js"));

const db = new DatabaseSync(":memory:");
db.exec(`CREATE TABLE users (id TEXT PRIMARY KEY, email TEXT, password_hash TEXT, created_at TEXT, email_verified_at INTEGER);
CREATE TABLE workspaces (id TEXT PRIMARY KEY, name TEXT, owner_id TEXT, created_at TEXT);
CREATE TABLE instagram_accounts (id TEXT, workspace_id TEXT, username TEXT, ig_user_id TEXT, status TEXT, created_at TEXT);
CREATE TABLE facebook_accounts (id TEXT, workspace_id TEXT, name TEXT, status TEXT, provider TEXT, created_at INTEGER);
CREATE TABLE flows (id TEXT, workspace_id TEXT, account_id TEXT, name TEXT, trigger_type TEXT, enabled INTEGER, version INTEGER, created_at TEXT);
CREATE TABLE facebook_flows (id TEXT, workspace_id TEXT, account_id TEXT, name TEXT, trigger_type TEXT, enabled INTEGER, published_at INTEGER, created_at INTEGER);
CREATE TABLE workspace_billing (workspace_id TEXT, subscription_status TEXT, stripe_price_id TEXT, current_period_end INTEGER, cancel_at_period_end INTEGER, updated_at INTEGER);
CREATE TABLE early_access (email TEXT, company TEXT, role TEXT, locale TEXT, status TEXT, created_at INTEGER, confirmed_at INTEGER);
CREATE TABLE automation_jobs (workspace_id TEXT, status TEXT, completed_at INTEGER);`);
const iso = (ms) => new Date(ms).toISOString().slice(0, 19).replace("T", " ");
const now = Date.now();
db.prepare("INSERT INTO users VALUES (?,?,?,?,?)").run("u1", "cliente@exemplo.com", "x", iso(now - 2 * 86400000), 1);
db.prepare("INSERT INTO users VALUES (?,?,?,?,?)").run("u2", "dono@exemplo.com", "x", iso(now - 40 * 86400000), 1);
db.prepare("INSERT INTO workspaces VALUES (?,?,?,?)").run("w1", "Loja", "u1", iso(now));
db.prepare("INSERT INTO workspaces VALUES (?,?,?,?)").run("w2", "Meu", "u2", iso(now));
db.prepare("INSERT INTO instagram_accounts VALUES (?,?,?,?,?,?)").run("a1", "w1", "lojinha", "1", "connected", iso(now));
db.prepare("INSERT INTO flows VALUES (?,?,?,?,?,?,?,?)").run("f1", "w1", "a1", "Comentou QUERO", "comment_keyword", 1, 1, iso(now - 86400000));
db.prepare("INSERT INTO facebook_flows VALUES (?,?,?,?,?,?,?,?)").run("f2", "w2", "b1", "Messenger", "dm_any", 0, null, Math.floor(now / 1000));
db.prepare("INSERT INTO automation_jobs VALUES (?,?,?)").run("w1", "accepted", now - 3600000);
db.prepare("INSERT INTO early_access VALUES (?,?,?,?,?,?,?)").run("espera@exemplo.com", "", "", "br", "confirmed", Math.floor(now / 1000), null);

const stmt = (sql) => {
  let args = [];
  const s = {
    bind: (...a) => { args = a.map((v) => (v === undefined ? null : v)); return s; },
    run: async () => { db.prepare(sql).run(...args); return { success: true }; },
    all: async () => ({ results: db.prepare(sql).all(...args) }),
    first: async () => db.prepare(sql).get(...args) ?? null,
  };
  return s;
};
const enc = new TextEncoder();
const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey("raw", enc.encode("senha-teste-123"), "PBKDF2", false, ["deriveBits"]);
const hash = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 }, key, 256));
const hex = (u) => Array.from(u, (b) => b.toString(16).padStart(2, "0")).join("");
const env = { DB: { prepare: stmt, batch: async (list) => { for (const s of list) await s.run(); } }, DASHBOARD_PASSWORD_HASH: `pbkdf2$100000$${hex(salt)}$${hex(hash)}`, TOKEN_ENCRYPTION_KEY: "k", BILLING_EXEMPT_WORKSPACES: "w2" };
const O = "https://flownex.online";
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Instagram 300.0";
const req = (path, init = {}) => {
  const r = new Request(O + path, { ...init, headers: { "user-agent": UA, ...(init.headers || {}) } });
  Object.defineProperty(r, "cf", { value: { country: "BR", region: "Paraíba", city: "Sumé" } });
  return r;
};
const vid = "a".repeat(24), sid = "b".repeat(24), pv = "c".repeat(24);

test("injects the tracker into HTML and serves it", async () => {
  const res = await worker.fetch(req("/"), env, {});
  assert.match(await res.text(), /<script src="\/fx\.js" defer><\/script><\/body>/);
  const js = await worker.fetch(req("/fx.js"), env, {});
  assert.equal(js.status, 200);
  new Function(await js.text());
  assert.equal((await worker.fetch(req("/api/nada"), env, {})).status, 404);
});

test("records a view, its time/scroll/clicks, and links the sign-up e-mail", async () => {
  const post = (b, h = {}) => worker.fetch(req("/api/fx", { method: "POST", body: JSON.stringify(b), headers: { origin: O, "content-type": "application/json", ...h } }), env, {});
  assert.equal((await post({ t: "v", id: pv, vid, sid, path: "/pt/precos", title: "Preços", ref: "", lang: "pt-BR", scr: "390x844" })).status, 204);
  await post({ t: "e", id: pv, vid, dur: 42, scroll: 80, clicks: [{ l: "Começar grátis", h: "/app", k: "a", s: 30, y: 70 }] });
  await post({ t: "v", id: "d".repeat(24), vid, sid, path: "/x" }, { origin: "https://evil.example" });
  const row = db.prepare("SELECT * FROM fx_events WHERE id=?").get(pv);
  assert.equal(row.channel, "Instagram");
  assert.equal(row.city, "Sumé");
  assert.equal(row.dur, 42);
  assert.equal(row.device, "Celular");
  assert.equal(db.prepare("SELECT COUNT(*) n FROM fx_events WHERE path='/x'").get().n, 0, "cross-origin rejected");
  const reg = await worker.fetch(req("/api/auth/register", { method: "POST", body: JSON.stringify({ email: "Cliente@Exemplo.com", password: "p" }), headers: { origin: O, "content-type": "application/json", cookie: "fx_vid=" + vid } }), env, {});
  assert.equal(reg.status, 202);
  assert.equal(db.prepare("SELECT vid FROM fx_events WHERE kind='register'").get().vid, vid);
  const bad = await worker.fetch(req("/api/auth/login", { method: "POST", body: JSON.stringify({ email: "x@y.z", password: "no" }), headers: { origin: O, "content-type": "application/json" } }), env, {});
  assert.equal(bad.status, 401);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM fx_events WHERE kind='login'").get().n, 0);
});

test("dashboard is locked, the password unlocks it, and the data joins everything", async () => {
  assert.match(await (await worker.fetch(req("/dashboard"), env, {})).text(), /type="password"/);
  assert.equal((await worker.fetch(req("/api/dashboard/data"), env, {})).status, 401);
  assert.equal((await worker.fetch(req("/dashboard/app.js"), env, {})).status, 401);
  const wrong = await worker.fetch(req("/dashboard/login", { method: "POST", body: new URLSearchParams({ password: "errada" }), headers: { origin: O } }), env, {});
  assert.equal(wrong.headers.get("location"), "/dashboard?erro=senha");
  const ok = await worker.fetch(req("/dashboard/login", { method: "POST", body: new URLSearchParams({ password: "senha-teste-123" }), headers: { origin: O } }), env, {});
  assert.equal(ok.status, 303);
  const c = ok.headers.getSetCookie().map((x) => x.split(";")[0]).join("; ");
  assert.match(await (await worker.fetch(req("/dashboard", { headers: { cookie: c } }), env, {})).text(), /dashboard\/app\.js/);
  assert.equal((await worker.fetch(req("/dashboard/app.js", { headers: { cookie: c } }), env, {})).status, 200);
  const r = await worker.fetch(req("/api/dashboard/data?days=30", { headers: { cookie: c } }), env, {});
  const d = await r.json();
  assert.equal(r.status, 200, JSON.stringify(d));
  assert.equal(d.kpi.visitors, 1);
  assert.equal(d.kpi.signups, 1);
  assert.equal(d.kpi.flows_total, 2);
  assert.equal(d.kpi.sent, 1);
  const p = d.people.find((x) => x.email === "cliente@exemplo.com");
  assert.equal(p.first_touch.channel, "Instagram");
  assert.equal(p.city, "Sumé");
  assert.equal(p.flows_live, 1);
  assert.equal(p.status, "Em teste grátis");
  assert.equal(d.people.find((x) => x.email === "dono@exemplo.com").owner, true);
  assert.equal(d.clicks[0].label, "Começar grátis");
  assert.equal(d.early.length, 1);
  assert.equal(d.funnel[3].n, 1);
  assert.ok(d.insights.length > 0);
  const v = await (await worker.fetch(req("/api/dashboard/visitor?email=cliente%40exemplo.com", { headers: { cookie: c } }), env, {})).json();
  assert.equal(v.events.length, 2);
  const before = db.prepare("SELECT COUNT(*) n FROM fx_events").get().n;
  await worker.fetch(req("/api/fx", { method: "POST", body: JSON.stringify({ t: "v", id: "e".repeat(24), vid, sid, path: "/" }), headers: { origin: O, cookie: c } }), env, {});
  assert.equal(db.prepare("SELECT COUNT(*) n FROM fx_events").get().n, before, "owner's own visits are not tracked");
});
