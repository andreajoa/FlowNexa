// FlowNexa owner dashboard layer (/dashboard). Outermost module of the production Worker: it records
// first-party visits (/fx.js -> /api/fx -> D1 fx_events), links visitors to the e-mail used to sign up or
// log in, and serves a password-protected owner panel that joins those visits with users, workspaces,
// Instagram/Facebook accounts, flows, billing and automation activity already stored in D1.
// Everything else is handed, untouched, to the SEO layer (./seo-entry.js), which wraps the app.
// Removing this module restores the previous behaviour exactly.
import inner from "./seo-entry.js";
import { TRACKER } from "./tracker.js";
import { LOGIN_HTML, DASH_HTML, DASH_JS } from "./ui.js";

const DAY = 86400000;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|embedly|quora|pingdom|uptime|monitor|curl|wget|python|axios|node-fetch|go-http|java\//i;
const SECURE = { "x-content-type-options": "nosniff", "referrer-policy": "same-origin", "x-frame-options": "DENY", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" };
const DASH_CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'";

const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", ...SECURE, ...extra } });
const html = (body, status = 200, extra = {}) => new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8", "content-security-policy": DASH_CSP, ...SECURE, ...extra } });
const cookie = (req, name) => (req.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"))?.[1] || null;
const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
const unhex = (s) => new Uint8Array((s.match(/../g) || []).map((h) => parseInt(h, 16)));
const str = (v, n) => (v == null ? null : String(v).slice(0, n) || null);
const int = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));

// ---------- schema (created once per isolate; additive, no existing table is touched) ----------
let schemaReady = null;
function ensureSchema(env) {
  if (!schemaReady) {
    schemaReady = env.DB.batch([
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS fx_events (id TEXT PRIMARY KEY, kind TEXT NOT NULL, vid TEXT, sid TEXT, path TEXT, title TEXT, ref TEXT, ref_host TEXT, channel TEXT,
        utm_source TEXT, utm_medium TEXT, utm_campaign TEXT, utm_term TEXT, utm_content TEXT, country TEXT, region TEXT, city TEXT, device TEXT, browser TEXT, os TEXT, lang TEXT, screen TEXT, tz TEXT,
        dur INTEGER NOT NULL DEFAULT 0, scroll INTEGER NOT NULL DEFAULT 0, clicks TEXT, email TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`),
      env.DB.prepare("CREATE INDEX IF NOT EXISTS fx_events_time ON fx_events(created_at)"),
    ]).catch((e) => { schemaReady = null; throw e; });
  }
  return schemaReady;
}

// ---------- visitor context ----------
function uaInfo(ua) {
  const device = /iPad|Tablet/i.test(ua) ? "Tablet" : /Mobi|Android|iPhone/i.test(ua) ? "Celular" : "Computador";
  const browser = /Instagram/i.test(ua) ? "Instagram (app)" : /FBAN|FBAV|FB_IAB/i.test(ua) ? "Facebook (app)" : /TikTok|musical_ly/i.test(ua) ? "TikTok (app)"
    : /Edg\//.test(ua) ? "Edge" : /OPR\/|Opera/.test(ua) ? "Opera" : /SamsungBrowser/.test(ua) ? "Samsung Internet" : /Firefox|FxiOS/.test(ua) ? "Firefox"
    : /Chrome|CriOS/.test(ua) ? "Chrome" : /Safari/.test(ua) ? "Safari" : "Outro";
  const os = /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS X|Macintosh/.test(ua) ? "macOS" : /CrOS/.test(ua) ? "ChromeOS" : /Linux/.test(ua) ? "Linux" : "Outro";
  return { device, browser, os };
}
const CHANNELS = [
  [/(^|\.)google\./, "Google"], [/(^|\.)bing\.com$/, "Bing"], [/duckduckgo/, "DuckDuckGo"], [/(^|\.)yahoo\./, "Yahoo"], [/yandex/, "Yandex"], [/ecosia/, "Ecosia"], [/brave\.com/, "Brave Search"],
  [/chatgpt\.com|openai\.com/, "ChatGPT"], [/perplexity/, "Perplexity"], [/gemini\.google|bard\.google/, "Gemini"], [/claude\.ai/, "Claude"], [/copilot\.microsoft/, "Copilot"],
  [/instagram\.com/, "Instagram"], [/facebook\.com|fb\.com|fb\.me/, "Facebook"], [/youtube\.com|youtu\.be/, "YouTube"], [/tiktok\.com/, "TikTok"], [/linkedin\.com|lnkd\.in/, "LinkedIn"],
  [/(^|\.)t\.co$|twitter\.com|(^|\.)x\.com$/, "X / Twitter"], [/whatsapp|wa\.me/, "WhatsApp"], [/t\.me|telegram/, "Telegram"], [/reddit\.com/, "Reddit"], [/producthunt/, "Product Hunt"],
  [/alternativeto/, "AlternativeTo"], [/g2\.com/, "G2"], [/capterra/, "Capterra"], [/mail\.|gmail|outlook|proton|novamail|brevo|resend/, "E-mail"],
];
function channelOf(refHost, utmSource, ua) {
  const src = (utmSource || "").toLowerCase();
  if (src) { for (const [re, name] of CHANNELS) if (re.test(src)) return name; if (/ig|insta/.test(src)) return "Instagram"; if (/fb|meta/.test(src)) return "Facebook"; if (/mail|newsletter/.test(src)) return "E-mail"; return "Campanha: " + src.slice(0, 40); }
  if (refHost) { for (const [re, name] of CHANNELS) if (re.test(refHost)) return name; return "Site: " + refHost.replace(/^www\./, ""); }
  if (/Instagram/i.test(ua)) return "Instagram";
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return "Facebook";
  if (/TikTok|musical_ly/i.test(ua)) return "TikTok";
  return "Direto / sem origem";
}
function geo(request) {
  const cf = request.cf || {};
  return { country: str(cf.country || request.headers.get("cf-ipcountry"), 4), region: str(cf.region, 80), city: str(cf.city, 80) };
}
const ignored = (request) => cookie(request, "fx_ign") === "1" || cookie(request, "fx_dash") != null || BOT.test(request.headers.get("user-agent") || "");

// ---------- collection endpoint ----------
const hits = new Map();
function limited(key) {
  const now = Date.now(), slot = hits.get(key);
  if (!slot || now - slot.t > 60000) { hits.set(key, { t: now, n: 1 }); if (hits.size > 5000) hits.clear(); return false; }
  return ++slot.n > 90;
}
function sameSite(request, url) {
  const origin = request.headers.get("origin");
  if (origin) return origin === url.origin;
  const ref = request.headers.get("referer");
  try { return !!ref && new URL(ref).host === url.host; } catch { return false; }
}
async function collect(request, env, url) {
  if (request.method !== "POST" || !sameSite(request, url)) return new Response(null, { status: 204 });
  if (!env.DB || ignored(request)) return new Response(null, { status: 204 });
  const text = await request.text();
  if (text.length > 24000) return new Response(null, { status: 204 });
  let b; try { b = JSON.parse(text); } catch { return new Response(null, { status: 204 }); }
  const id = String(b.id || ""), vid = String(b.vid || "");
  if (!/^[a-f0-9]{24}$/.test(id) || !/^[a-f0-9]{24}$/.test(vid) || limited(vid)) return new Response(null, { status: 204 });
  await ensureSchema(env);
  const now = Date.now();
  if (b.t === "v") {
    const ua = request.headers.get("user-agent") || "";
    let ref = str(b.ref, 400), refHost = null;
    try { if (ref) { const r = new URL(ref); refHost = r.host.toLowerCase(); ref = r.host + r.pathname; } } catch { ref = null; }
    const u = uaInfo(ua), g = geo(request), utm = (k) => str(b[k], 120);
    await env.DB.prepare(`INSERT OR IGNORE INTO fx_events (id,kind,vid,sid,path,title,ref,ref_host,channel,utm_source,utm_medium,utm_campaign,utm_term,utm_content,country,region,city,device,browser,os,lang,screen,tz,created_at,updated_at)
      VALUES (?,'view',?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(id, vid, /^[a-f0-9]{24}$/.test(b.sid || "") ? b.sid : null, str(b.path, 300) || "/", str(b.title, 160), ref, refHost,
      channelOf(refHost, b.utm_source, ua), utm("utm_source"), utm("utm_medium"), utm("utm_campaign"), utm("utm_term"), utm("utm_content"), g.country, g.region, g.city,
      u.device, u.browser, u.os, str(b.lang, 20), str(b.scr, 20), str(b.tz, 60), now, now).run();
  } else if (b.t === "e") {
    const clicks = Array.isArray(b.clicks) ? b.clicks.slice(-60).map((c) => ({ l: str(c && c.l, 80) || "", h: str(c && c.h, 160) || "", k: str(c && c.k, 12) || "", s: int(c && c.s, 86400), y: int(c && c.y, 100) })) : [];
    await env.DB.prepare("UPDATE fx_events SET dur=max(dur,?), scroll=max(scroll,?), clicks=CASE WHEN ?>0 THEN ? ELSE clicks END, updated_at=? WHERE id=? AND vid=? AND kind='view'")
      .bind(int(b.dur, 86400), int(b.scroll, 100), clicks.length, JSON.stringify(clicks), now, id, vid).run();
  }
  return new Response(null, { status: 204 });
}

// Links the browser (fx_vid cookie) to the e-mail typed at sign-up or login, only when the app accepted it.
async function recordAuth(kind, request, env, email) {
  if (!env.DB || !email || ignored(request)) return;
  await ensureSchema(env);
  const vid = (cookie(request, "fx_vid") || "").match(/^[a-f0-9]{24}$/)?.[0] || null;
  const ua = request.headers.get("user-agent") || "", u = uaInfo(ua), g = geo(request), now = Date.now();
  const id = hex(crypto.getRandomValues(new Uint8Array(12)));
  await env.DB.prepare("INSERT INTO fx_events (id,kind,vid,path,email,country,region,city,device,browser,os,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, kind, vid, kind === "register" ? "/api/auth/register" : "/api/auth/login", email, g.country, g.region, g.city, u.device, u.browser, u.os, now, now).run();
}

// ---------- HTML injection of the tracker ----------
async function withTracker(res) {
  const type = res.headers.get("content-type") || "";
  if (res.status !== 200 || !type.includes("text/html")) return res;
  const body = await res.text();
  if (!body.includes("</body>") || body.includes('src="/fx.js"')) return new Response(body, res);
  const headers = new Headers(res.headers);
  headers.delete("content-length");
  return new Response(body.replace(/<\/body>(?![\s\S]*<\/body>)/, '<script src="/fx.js" defer></script></body>'), { status: res.status, statusText: res.statusText, headers });
}

// ---------- owner authentication ----------
// DASHBOARD_PASSWORD_HASH = "pbkdf2$<iterations>$<salt hex>$<hash hex>" (Worker secret; the password itself is never stored).
async function pbkdf2(password, salt, iterations) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256));
}
function equal(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0; }
async function checkPassword(env, password) {
  const [algo, iter, salt, hash] = String(env.DASHBOARD_PASSWORD_HASH || "").split("$");
  if (algo !== "pbkdf2" || !salt || !hash || typeof password !== "string" || !password || password.length > 200) return false;
  return equal(await pbkdf2(password, unhex(salt), Number(iter) || 100000), unhex(hash));
}
async function hmacKey(env) {
  const material = new TextEncoder().encode("fx-dashboard|" + (env.DASHBOARD_PASSWORD_HASH || "") + "|" + (env.TOKEN_ENCRYPTION_KEY || env.CRON_SECRET || ""));
  return crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", material), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
async function issueSession(env) {
  const exp = String(Date.now() + 365 * DAY);
  return exp + "." + hex(await crypto.subtle.sign("HMAC", await hmacKey(env), new TextEncoder().encode(exp)));
}
async function validSession(request, env) {
  const raw = cookie(request, "fx_dash");
  if (!raw || !env.DASHBOARD_PASSWORD_HASH) return false;
  const [exp, sig] = raw.split(".");
  if (!/^\d{13}$/.test(exp || "") || !/^[a-f0-9]{64}$/.test(sig || "") || Number(exp) < Date.now()) return false;
  return crypto.subtle.verify("HMAC", await hmacKey(env), unhex(sig), new TextEncoder().encode(exp));
}
const fails = new Map();
const back = (err) => new Response(null, { status: 303, headers: { location: "/dashboard" + (err ? "?erro=" + err : ""), ...SECURE } });
async function login(request, env, url) {
  if (request.method !== "POST" || !sameSite(request, url)) return back("origem");
  const ip = request.headers.get("cf-connecting-ip") || "?";
  const f = fails.get(ip);
  if (f && f.n >= 8 && Date.now() - f.t < 15 * 60000) return back("bloqueado");
  let password = "";
  try {
    const type = request.headers.get("content-type") || "";
    password = type.includes("application/json") ? (await request.json()).password : (await request.formData()).get("password");
  } catch {}
  if (!await checkPassword(env, password)) {
    const cur = f && Date.now() - f.t < 15 * 60000 ? f : { n: 0, t: Date.now() };
    cur.n++; cur.t = Date.now(); fails.set(ip, cur);
    return back(env.DASHBOARD_PASSWORD_HASH ? "senha" : "sem-senha");
  }
  fails.delete(ip);
  const headers = new Headers({ location: "/dashboard", ...SECURE });
  headers.append("set-cookie", `fx_dash=${await issueSession(env)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=31536000`);
  headers.append("set-cookie", "fx_ign=1; Secure; SameSite=Lax; Path=/; Max-Age=31536000");
  return new Response(null, { status: 303, headers });
}
const LOGIN_ERRORS = { senha: "Senha incorreta.", bloqueado: "Muitas tentativas. Espere 15 minutos.", "sem-senha": "Painel ainda sem senha configurada.", origem: "Envie o formulário pela página do painel." };
function logout() {
  const headers = new Headers({ location: "/dashboard", ...SECURE });
  headers.append("set-cookie", "fx_dash=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0");
  return new Response(null, { status: 303, headers });
}

// ---------- dashboard data ----------
// Queries on fx_events degrade to empty results when the table cannot be read or created
// (e.g. the account hit D1's daily write limit before the first visit was recorded).
const soft = (sql, err, empty) => { if (sql.includes("fx_events")) return empty; throw err; };
const all = async (env, sql, ...args) => { try { return (await env.DB.prepare(sql).bind(...args).all()).results || []; } catch (e) { return soft(sql, e, []); } };
const one = async (env, sql, ...args) => { try { return (await env.DB.prepare(sql).bind(...args).first()) || {}; } catch (e) { return soft(sql, e, {}); } };
async function trackingState(env) {
  try { await ensureSchema(env); return null; } catch (e) {
    const msg = String(e && e.message || e);
    return /row write limit|exceeded/i.test(msg)
      ? "A conta da Cloudflare estourou hoje o limite grátis de gravações do banco (D1). Visitas novas não estão sendo gravadas e o app também não grava cadastros/logins até zerar à meia-noite UTC (21h de Brasília)."
      : "Não consegui preparar a tabela de visitas: " + msg.slice(0, 160);
  }
}
const isoToMs = "CAST(strftime('%s', REPLACE(substr(%s,1,19),'T',' ')) AS INTEGER)*1000";
const ts = (col) => isoToMs.replace("%s", col);
function ownerSets(env) {
  const list = (v) => String(v || "").split(/[\s,;]+/).map((x) => x.trim().replace(/^@/, "").toLowerCase()).filter(Boolean);
  return { ws: new Set([...list(env.BILLING_EXEMPT_WORKSPACES), ...list(env.BILLING_EXEMPT_WORKSPACES_EXTRA)]), ig: new Set(list(env.BILLING_EXEMPT_INSTAGRAM)) };
}
const BRT = -3 * 3600000; // days are cut at midnight in Brasília

async function dashboardData(env, url) {
  const warning = await trackingState(env);
  const days = Math.max(1, Math.min(365, Number(url.searchParams.get("days")) || 30));
  const now = Date.now(), since = now - days * DAY, prevSince = since - days * DAY;
  const V = "kind='view'";
  const [kpi, prev, live, perDay, channels, refs, landings, pages, countries, cities, devices, browsers, oses, langs, utms, recent, clickRows, sessionsAgg] = await Promise.all([
    one(env, `SELECT COUNT(*) views, COUNT(DISTINCT vid) visitors, COUNT(DISTINCT sid) sessions, AVG(dur) avg_dur, AVG(scroll) avg_scroll FROM fx_events WHERE ${V} AND created_at>=?`, since),
    one(env, `SELECT COUNT(*) views, COUNT(DISTINCT vid) visitors FROM fx_events WHERE ${V} AND created_at>=? AND created_at<?`, prevSince, since),
    all(env, `SELECT vid, path, city, region, country, channel, device, browser, dur, updated_at FROM fx_events WHERE ${V} AND updated_at>=? ORDER BY updated_at DESC LIMIT 50`, now - 5 * 60000),
    all(env, `SELECT CAST((created_at+?)/86400000 AS INTEGER) d, COUNT(*) views, COUNT(DISTINCT vid) visitors FROM fx_events WHERE ${V} AND created_at>=? GROUP BY d ORDER BY d`, BRT, since),
    all(env, `WITH s AS (SELECT vid, channel, ROW_NUMBER() OVER (PARTITION BY COALESCE(sid,id) ORDER BY created_at) rn FROM fx_events WHERE ${V} AND created_at>=?) SELECT COALESCE(channel,'Direto / sem origem') name, COUNT(DISTINCT vid) visitors, COUNT(*) sessions FROM s WHERE rn=1 GROUP BY name ORDER BY visitors DESC LIMIT 30`, since),
    all(env, `WITH s AS (SELECT vid, ref, ROW_NUMBER() OVER (PARTITION BY COALESCE(sid,id) ORDER BY created_at) rn FROM fx_events WHERE ${V} AND created_at>=?) SELECT ref name, COUNT(DISTINCT vid) visitors, COUNT(*) sessions FROM s WHERE rn=1 AND ref IS NOT NULL GROUP BY ref ORDER BY visitors DESC LIMIT 30`, since),
    all(env, `WITH s AS (SELECT vid, path, ROW_NUMBER() OVER (PARTITION BY COALESCE(sid,id) ORDER BY created_at) rn FROM fx_events WHERE ${V} AND created_at>=?) SELECT path name, COUNT(*) sessions, COUNT(DISTINCT vid) visitors FROM s WHERE rn=1 GROUP BY path ORDER BY sessions DESC LIMIT 30`, since),
    all(env, `SELECT path name, COUNT(*) views, COUNT(DISTINCT vid) visitors, ROUND(AVG(dur)) avg_dur, ROUND(AVG(scroll)) avg_scroll, SUM(CASE WHEN dur<10 THEN 1 ELSE 0 END) quick FROM fx_events WHERE ${V} AND created_at>=? GROUP BY path ORDER BY views DESC LIMIT 60`, since),
    all(env, `SELECT COALESCE(country,'?') name, COUNT(DISTINCT vid) visitors FROM fx_events WHERE ${V} AND created_at>=? GROUP BY name ORDER BY visitors DESC LIMIT 30`, since),
    all(env, `SELECT COALESCE(city,'?') city, COALESCE(region,'') region, COALESCE(country,'?') country, COUNT(DISTINCT vid) visitors FROM fx_events WHERE ${V} AND created_at>=? GROUP BY city, region, country ORDER BY visitors DESC LIMIT 40`, since),
    all(env, `SELECT device name, COUNT(DISTINCT vid) visitors FROM fx_events WHERE ${V} AND created_at>=? GROUP BY device ORDER BY visitors DESC`, since),
    all(env, `SELECT browser name, COUNT(DISTINCT vid) visitors FROM fx_events WHERE ${V} AND created_at>=? GROUP BY browser ORDER BY visitors DESC`, since),
    all(env, `SELECT os name, COUNT(DISTINCT vid) visitors FROM fx_events WHERE ${V} AND created_at>=? GROUP BY os ORDER BY visitors DESC`, since),
    all(env, `SELECT COALESCE(lang,'?') name, COUNT(DISTINCT vid) visitors FROM fx_events WHERE ${V} AND created_at>=? GROUP BY name ORDER BY visitors DESC LIMIT 15`, since),
    all(env, `SELECT COALESCE(utm_source,'') source, COALESCE(utm_medium,'') medium, COALESCE(utm_campaign,'') campaign, COUNT(DISTINCT vid) visitors, COUNT(*) views FROM fx_events WHERE ${V} AND created_at>=? AND (utm_source IS NOT NULL OR utm_campaign IS NOT NULL) GROUP BY source, medium, campaign ORDER BY visitors DESC LIMIT 40`, since),
    all(env, `SELECT id, kind, vid, path, channel, ref, city, region, country, device, browser, os, dur, scroll, clicks, email, created_at FROM fx_events WHERE created_at>=? ORDER BY created_at DESC LIMIT 300`, since),
    all(env, `SELECT path, clicks FROM fx_events WHERE ${V} AND created_at>=? AND clicks IS NOT NULL AND clicks<>'[]' ORDER BY created_at DESC LIMIT 3000`, since),
    one(env, `SELECT COUNT(*) sessions, SUM(CASE WHEN n=1 AND d<10 THEN 1 ELSE 0 END) bounces, AVG(n) pages, AVG(d) dur FROM (SELECT sid, COUNT(*) n, SUM(dur) d FROM fx_events WHERE ${V} AND created_at>=? AND sid IS NOT NULL GROUP BY sid)`, since),
  ]);

  // Clicks: aggregate label + target per page.
  const clickMap = new Map();
  for (const row of clickRows) {
    let list; try { list = JSON.parse(row.clicks); } catch { continue; }
    for (const c of list) {
      const key = row.path + "\u0000" + (c.l || "(sem texto)") + "\u0000" + (c.h || "");
      const cur = clickMap.get(key) || { path: row.path, label: c.l || "(sem texto)", href: c.h || "", kind: c.k || "", n: 0, y: 0, s: 0 };
      cur.n++; cur.y += c.y || 0; cur.s += c.s || 0; clickMap.set(key, cur);
    }
  }
  const clicks = [...clickMap.values()].map((c) => ({ ...c, y: Math.round(c.y / c.n), s: Math.round(c.s / c.n) })).sort((a, b) => b.n - a.n).slice(0, 150);

  // Accounts, workspaces, connections, flows, billing (existing app tables).
  const owner = ownerSets(env);
  const [users, workspaces, igAccounts, fbAccounts, igFlows, fbFlows, billing, early, sends, sendsDay, authEvents, firstTouch] = await Promise.all([
    all(env, "SELECT id, email, created_at, email_verified_at FROM users ORDER BY created_at DESC"),
    all(env, "SELECT w.id, w.name, w.owner_id, w.created_at, u.email FROM workspaces w LEFT JOIN users u ON u.id=w.owner_id"),
    all(env, "SELECT id, workspace_id, username, status, created_at FROM instagram_accounts"),
    all(env, "SELECT id, workspace_id, name, status, provider, created_at FROM facebook_accounts").catch(() => []),
    all(env, "SELECT id, workspace_id, account_id, name, trigger_type, enabled, version, created_at FROM flows ORDER BY created_at DESC"),
    all(env, "SELECT id, workspace_id, account_id, name, trigger_type, enabled, published_at, created_at FROM facebook_flows ORDER BY created_at DESC").catch(() => []),
    all(env, "SELECT workspace_id, subscription_status, stripe_price_id, current_period_end, cancel_at_period_end, updated_at FROM workspace_billing"),
    all(env, "SELECT email, company, role, locale, status, created_at, confirmed_at FROM early_access ORDER BY created_at DESC").catch(() => []),
    all(env, "SELECT workspace_id, status, COUNT(*) n, MAX(completed_at) last FROM automation_jobs WHERE completed_at>=? GROUP BY workspace_id, status", since).catch(() => []),
    all(env, "SELECT CAST((completed_at+?)/86400000 AS INTEGER) d, SUM(CASE WHEN status='accepted' THEN 1 ELSE 0 END) ok, SUM(CASE WHEN status='failed' THEN 1 ELSE 0 END) failed FROM automation_jobs WHERE completed_at>=? GROUP BY d ORDER BY d", BRT, since).catch(() => []),
    all(env, "SELECT email, vid, kind, created_at, city, region, country, device FROM fx_events WHERE kind IN ('register','login') ORDER BY created_at"),
    all(env, `SELECT vid, channel, ref, path, utm_source, utm_campaign, city, region, country, device, MIN(created_at) first_at FROM fx_events WHERE ${V} GROUP BY vid`),
  ]);

  const wsByUser = new Map(), wsById = new Map();
  for (const w of workspaces) { wsById.set(w.id, w); if (!wsByUser.has(w.owner_id)) wsByUser.set(w.owner_id, []); wsByUser.get(w.owner_id).push(w); }
  const byWs = (rows) => { const m = new Map(); for (const r of rows) { if (!m.has(r.workspace_id)) m.set(r.workspace_id, []); m.get(r.workspace_id).push(r); } return m; };
  const igBy = byWs(igAccounts), fbBy = byWs(fbAccounts), igfBy = byWs(igFlows), fbfBy = byWs(fbFlows);
  const billBy = new Map(billing.map((b) => [b.workspace_id, b]));
  const sendBy = new Map(); for (const s of sends) { const c = sendBy.get(s.workspace_id) || { ok: 0, failed: 0, other: 0, last: 0 }; c[s.status === "accepted" ? "ok" : s.status === "failed" ? "failed" : "other"] += s.n; c.last = Math.max(c.last, s.last || 0); sendBy.set(s.workspace_id, c); }
  const vidsByEmail = new Map(), authByEmail = new Map();
  for (const e of authEvents) {
    const k = (e.email || "").toLowerCase();
    if (e.vid) { if (!vidsByEmail.has(k)) vidsByEmail.set(k, new Set()); vidsByEmail.get(k).add(e.vid); }
    if (!authByEmail.has(k)) authByEmail.set(k, []); authByEmail.get(k).push(e);
  }
  const ftByVid = new Map(firstTouch.map((f) => [f.vid, f]));
  const trialDays = Number(env.BILLING_TRIAL_DAYS) || 7;

  const people = users.map((u) => {
    const ws = wsByUser.get(u.id) || [];
    const ig = ws.flatMap((w) => igBy.get(w.id) || []), fb = ws.flatMap((w) => fbBy.get(w.id) || []);
    const fi = ws.flatMap((w) => igfBy.get(w.id) || []), ff = ws.flatMap((w) => fbfBy.get(w.id) || []);
    const bills = ws.map((w) => billBy.get(w.id)).filter(Boolean);
    const paying = bills.find((b) => ["active", "trialing", "past_due"].includes(b.subscription_status));
    const isOwner = ws.some((w) => owner.ws.has(w.id.toLowerCase())) || ig.some((a) => owner.ig.has(String(a.username).toLowerCase()));
    const created = Date.parse(String(u.created_at).replace(" ", "T") + "Z") || 0;
    const vids = [...(vidsByEmail.get(String(u.email).toLowerCase()) || [])];
    const touches = vids.map((v) => ftByVid.get(v)).filter(Boolean).sort((a, b) => a.first_at - b.first_at);
    const auth = authByEmail.get(String(u.email).toLowerCase()) || [];
    const lastAuth = auth[auth.length - 1];
    const sent = ws.reduce((acc, w) => { const s = sendBy.get(w.id); if (s) { acc.ok += s.ok; acc.failed += s.failed; acc.last = Math.max(acc.last, s.last); } return acc; }, { ok: 0, failed: 0, last: 0 });
    const status = paying ? (paying.subscription_status === "trialing" ? "Teste no Stripe" : paying.subscription_status === "past_due" ? "Pagamento atrasado" : "Pagante")
      : isOwner ? "Seu perfil (isento)" : created && now - created < trialDays * DAY ? "Em teste grátis" : "Teste acabou, não pagou";
    return {
      email: u.email, created_at: created, verified: !!u.email_verified_at, owner: isOwner, status,
      plan: paying ? paying.stripe_price_id : null, period_end: paying ? paying.current_period_end : null, canceling: !!(paying && paying.cancel_at_period_end),
      workspaces: ws.map((w) => w.name), instagram: ig.map((a) => ({ username: a.username, status: a.status })), facebook: fb.map((a) => ({ name: a.name, status: a.status })),
      flows: fi.length + ff.length, flows_live: fi.filter((f) => f.enabled).length + ff.filter((f) => f.enabled).length, sent,
      first_touch: touches[0] || null, vids, last_seen: lastAuth ? lastAuth.created_at : null, logins: auth.filter((a) => a.kind === "login").length,
      city: (touches[0] && touches[0].city) || (lastAuth && lastAuth.city) || null, region: (touches[0] && touches[0].region) || (lastAuth && lastAuth.region) || null, country: (touches[0] && touches[0].country) || (lastAuth && lastAuth.country) || null,
    };
  });

  const ownerEmailOf = (wsId) => (wsById.get(wsId) || {}).email || "";
  const accName = new Map([...igAccounts.map((a) => [a.id, "@" + a.username]), ...fbAccounts.map((a) => [a.id, a.name + " (Facebook)"])]);
  const flows = [
    ...igFlows.map((f) => ({ channel: "Instagram", name: f.name, trigger: f.trigger_type, live: !!f.enabled, created_at: Date.parse(String(f.created_at).replace(" ", "T") + "Z") || 0, email: ownerEmailOf(f.workspace_id), workspace: (wsById.get(f.workspace_id) || {}).name || "", account: accName.get(f.account_id) || "" })),
    ...fbFlows.map((f) => ({ channel: "Facebook", name: f.name, trigger: f.trigger_type, live: !!f.enabled, created_at: (Number(f.created_at) || 0) * (Number(f.created_at) < 1e12 ? 1000 : 1), email: ownerEmailOf(f.workspace_id), workspace: (wsById.get(f.workspace_id) || {}).name || "", account: accName.get(f.account_id) || "" })),
  ].sort((a, b) => b.created_at - a.created_at);

  // Funnel inside the period: visitors -> pricing -> clicked to sign up -> signed up -> confirmed -> connected -> created flow -> published -> paying.
  const newPeople = people.filter((p) => p.created_at >= since && !p.owner);
  const [pricingSeen, appSeen] = await Promise.all([
    one(env, `SELECT COUNT(DISTINCT vid) n FROM fx_events WHERE ${V} AND created_at>=? AND (path LIKE '%preco%' OR path LIKE '%pricing%' OR path LIKE '%precios%' OR path LIKE '%#precos%' OR clicks LIKE '%#precos%' OR clicks LIKE '%pricing%')`, since),
    one(env, `SELECT COUNT(DISTINCT vid) n FROM fx_events WHERE ${V} AND created_at>=? AND (path LIKE '/app%' OR clicks LIKE '%"h":"/app%')`, since),
  ]);
  const funnel = [
    { step: "Visitantes", n: kpi.visitors || 0 },
    { step: "Viram preços", n: pricingSeen.n || 0 },
    { step: "Foram para o app (cadastro/login)", n: appSeen.n || 0 },
    { step: "Criaram conta", n: newPeople.length },
    { step: "Confirmaram o e-mail", n: newPeople.filter((p) => p.verified).length },
    { step: "Conectaram Instagram/Facebook", n: newPeople.filter((p) => p.instagram.length || p.facebook.length).length },
    { step: "Criaram um fluxo", n: newPeople.filter((p) => p.flows > 0).length },
    { step: "Publicaram um fluxo", n: newPeople.filter((p) => p.flows_live > 0).length },
    { step: "Pagaram", n: newPeople.filter((p) => p.status === "Pagante").length },
  ];

  const signupsPerDay = new Map();
  for (const p of people) if (p.created_at >= since) { const d = Math.floor((p.created_at + BRT) / DAY); signupsPerDay.set(d, (signupsPerDay.get(d) || 0) + 1); }
  const flowsPerDay = new Map();
  for (const f of flows) if (f.created_at >= since) { const d = Math.floor((f.created_at + BRT) / DAY); flowsPerDay.set(d, (flowsPerDay.get(d) || 0) + 1); }
  const series = [];
  const vmap = new Map(perDay.map((r) => [r.d, r])), smap = new Map(sendsDay.map((r) => [r.d, r]));
  for (let d = Math.floor((since + BRT) / DAY); d <= Math.floor((now + BRT) / DAY); d++) {
    series.push({ day: d * DAY - BRT, visitors: vmap.get(d)?.visitors || 0, views: vmap.get(d)?.views || 0, signups: signupsPerDay.get(d) || 0, flows: flowsPerDay.get(d) || 0, sent: smap.get(d)?.ok || 0, failed: smap.get(d)?.failed || 0 });
  }

  const insights = buildInsights({ kpi, sessionsAgg, pages, channels, funnel, people, clicks, devices, prev });
  return {
    generated_at: now, days, since, warning,
    kpi: {
      visitors: kpi.visitors || 0, views: kpi.views || 0, sessions: sessionsAgg.sessions || 0, avg_dur: Math.round(sessionsAgg.dur || 0), pages_per_session: Number((sessionsAgg.pages || 0).toFixed(1)),
      bounce: sessionsAgg.sessions ? Math.round((sessionsAgg.bounces || 0) / sessionsAgg.sessions * 100) : 0, avg_scroll: Math.round(kpi.avg_scroll || 0),
      prev_visitors: prev.visitors || 0, prev_views: prev.views || 0, live: new Set(live.map((l) => l.vid)).size,
      signups: newPeople.length, signups_all: people.filter((p) => !p.owner).length, users_total: people.length,
      flows_new: flows.filter((f) => f.created_at >= since).length, flows_total: flows.length, flows_live: flows.filter((f) => f.live).length,
      paying: people.filter((p) => p.status === "Pagante" && !p.owner).length, trial: people.filter((p) => p.status === "Em teste grátis").length,
      sent: sends.reduce((a, s) => a + (s.status === "accepted" ? s.n : 0), 0), failed: sends.reduce((a, s) => a + (s.status === "failed" ? s.n : 0), 0),
      tracking_since: (await one(env, "SELECT MIN(created_at) t FROM fx_events")).t || null,
    },
    series, live, channels, refs, landings, pages, countries, cities, devices, browsers, oses, langs, utms, clicks, funnel, people, flows, early,
    recent: recent.map((r) => ({ ...r, clicks: r.clicks ? JSON.parse(r.clicks).length : 0 })), insights,
  };
}

function buildInsights({ kpi, sessionsAgg, pages, channels, funnel, people, clicks, devices, prev }) {
  const out = [];
  const fmt = (s) => (s >= 60 ? Math.floor(s / 60) + " min " + (s % 60) + " s" : s + " s");
  if (!kpi.views) { out.push({ level: "info", text: "Ainda não há visitas registradas neste período. O rastreio começa a contar a partir da publicação deste painel." }); return out; }
  if (prev.visitors) { const ch = Math.round(((kpi.visitors || 0) - prev.visitors) / prev.visitors * 100); out.push({ level: ch >= 0 ? "good" : "warn", text: `Visitantes ${ch >= 0 ? "subiram" : "caíram"} ${Math.abs(ch)}% em relação ao período anterior (${prev.visitors} → ${kpi.visitors}).` }); }
  const b = sessionsAgg.sessions ? Math.round((sessionsAgg.bounces || 0) / sessionsAgg.sessions * 100) : 0;
  if (b >= 60) out.push({ level: "warn", text: `${b}% das visitas saem em menos de 10 segundos sem abrir outra página. Teste um título mais direto e o botão "Começar grátis" logo no primeiro quadro.` });
  const weak = pages.filter((p) => p.views >= 10 && p.quick / p.views >= 0.6).slice(0, 3);
  for (const p of weak) out.push({ level: "warn", text: `A página ${p.name} perde ${Math.round(p.quick / p.views * 100)}% das visitas em menos de 10 s (${p.views} visualizações). Revise o começo dela.` });
  const shallow = pages.filter((p) => p.views >= 10 && p.avg_scroll < 35).slice(0, 2);
  for (const p of shallow) out.push({ level: "info", text: `Em ${p.name} as pessoas descem só ${p.avg_scroll}% da página em média: o que está mais abaixo quase não é visto.` });
  const step = (i) => funnel[i]?.n || 0;
  if (step(0) >= 20 && step(3) === 0) out.push({ level: "warn", text: `${step(0)} visitantes e nenhum cadastro novo no período. O caminho até o cadastro precisa de atenção (veja "Onde clicaram").` });
  if (step(3) && step(4) < step(3)) out.push({ level: "warn", text: `${step(3) - step(4)} pessoa(s) criaram conta mas não confirmaram o e-mail. Confira se o e-mail de confirmação chega (spam, Resend/Brevo).` });
  if (step(4) && step(5) < step(4)) out.push({ level: "warn", text: `${step(4) - step(5)} conta(s) confirmada(s) ainda não conectaram Instagram/Facebook: é o maior ponto de abandono depois do cadastro.` });
  if (step(5) && step(6) < step(5)) out.push({ level: "info", text: `${step(5) - step(6)} conta(s) conectaram o perfil mas não criaram fluxo. Um modelo pronto ("Comentou QUERO → Direct") na primeira tela pode destravar.` });
  const expired = people.filter((p) => p.status === "Teste acabou, não pagou");
  if (expired.length) out.push({ level: "info", text: `${expired.length} conta(s) terminaram o teste de 7 dias sem pagar. Elas estão na aba Cadastros para você entender o que usaram.` });
  const topCh = channels.filter((c) => c.name !== "Direto / sem origem")[0];
  if (topCh) out.push({ level: "good", text: `Maior origem identificada: ${topCh.name} (${topCh.visitors} visitantes).` });
  const conv = new Map();
  for (const p of people) if (p.first_touch && !p.owner) conv.set(p.first_touch.channel, (conv.get(p.first_touch.channel) || 0) + 1);
  const best = [...conv.entries()].sort((a, b) => b[1] - a[1])[0];
  if (best) out.push({ level: "good", text: `Origem que mais trouxe cadastros: ${best[0]} (${best[1]}).` });
  const mob = devices.find((d) => d.name === "Celular"), tot = devices.reduce((a, d) => a + d.visitors, 0);
  if (mob && tot && mob.visitors / tot >= 0.6) out.push({ level: "info", text: `${Math.round(mob.visitors / tot * 100)}% das visitas vêm do celular: revise o site e o app no celular primeiro.` });
  const signupClicks = clicks.filter((c) => /começar|comecar|grátis|gratis|criar conta|cadastr|sign ?up|start|free trial|empezar/i.test(c.label)).reduce((a, c) => a + c.n, 0);
  if (signupClicks) out.push({ level: "info", text: `Botões de cadastro receberam ${signupClicks} clique(s) no período; compare com ${step(3)} conta(s) criada(s).` });
  out.push({ level: "info", text: `Tempo médio por visita: ${fmt(Math.round(sessionsAgg.dur || 0))}, ${Number((sessionsAgg.pages || 0).toFixed(1))} página(s) por visita.` });
  return out;
}

async function visitorDetail(env, url) {
  await trackingState(env);
  const email = String(url.searchParams.get("email") || "").toLowerCase().slice(0, 200);
  let vids = String(url.searchParams.get("vid") || "").split(",").filter((v) => /^[a-f0-9]{24}$/.test(v)).slice(0, 20);
  if (email) vids = [...new Set([...vids, ...(await all(env, "SELECT DISTINCT vid FROM fx_events WHERE lower(email)=? AND vid IS NOT NULL", email)).map((r) => r.vid)])].slice(0, 20);
  const rows = vids.length || email ? await all(env, `SELECT id, kind, vid, sid, path, title, channel, ref, utm_source, utm_campaign, city, region, country, device, browser, os, lang, dur, scroll, clicks, email, created_at FROM fx_events WHERE ${vids.length ? "vid IN (" + vids.map(() => "?").join(",") + ")" : "0"} OR (lower(email)=? AND ?<>'') ORDER BY created_at LIMIT 1000`, ...vids, email, email) : [];
  return { vids, events: rows.map((r) => ({ ...r, clicks: r.clicks ? JSON.parse(r.clicks) : [] })) };
}

// ---------- router ----------
export default {
  ...inner,
  async fetch(request, env, ctx = {}) {
    const url = new URL(request.url), path = url.pathname;
    try {
      if (path === "/fx.js" && request.method === "GET") return new Response(TRACKER, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=300", "x-content-type-options": "nosniff" } });
      if (path === "/api/fx") return await collect(request, env, url).catch(() => new Response(null, { status: 204 }));
      if (path === "/dashboard" || path === "/dashboard/" || path.startsWith("/dashboard/") || path.startsWith("/api/dashboard/")) {
        if (path === "/dashboard/login") return await login(request, env, url);
        if (path === "/dashboard/logout") return logout();
        const ok = await validSession(request, env);
        if (path === "/dashboard/app.js") return ok ? new Response(DASH_JS, { headers: { "content-type": "application/javascript; charset=utf-8", ...SECURE } }) : json({ error: "unauthorized" }, 401);
        if (path.startsWith("/api/dashboard/")) {
          if (!ok) return json({ error: "unauthorized" }, 401);
          if (!env.DB) return json({ error: "database_unavailable" }, 503);
          if (path === "/api/dashboard/data") return json(await dashboardData(env, url));
          if (path === "/api/dashboard/visitor") return json(await visitorDetail(env, url));
          return json({ error: "not_found" }, 404);
        }
        if (path !== "/dashboard" && path !== "/dashboard/") return json({ error: "not_found" }, 404);
        return html(ok ? DASH_HTML : LOGIN_HTML.replace("<!--ERR-->", LOGIN_ERRORS[url.searchParams.get("erro")] || ""));
      }
      if (request.method === "POST" && (path === "/api/auth/register" || path === "/api/auth/login")) {
        let email = "";
        try { email = String((await request.clone().json()).email || "").trim().toLowerCase().slice(0, 200); } catch {}
        const res = await inner.fetch(request, env, ctx);
        if (res.status >= 200 && res.status < 300 && email) {
          const job = recordAuth(path.endsWith("register") ? "register" : "login", request, env, email).catch(() => {});
          if (ctx.waitUntil) ctx.waitUntil(job); else await job;
        }
        return res;
      }
    } catch (err) {
      console.log("painel_layer_error " + (err && err.message));
      if (path.startsWith("/api/dashboard/")) return json({ error: "Erro ao montar o painel: " + String(err && err.message || err).slice(0, 200) }, 500);
    }
    const res = await inner.fetch(request, env, ctx);
    if (request.method === "GET" && !path.startsWith("/api/") && !path.startsWith("/webhooks/")) {
      try { return await withTracker(res); } catch { return res; }
    }
    return res;
  },
};
