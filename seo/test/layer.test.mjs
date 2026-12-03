// Tests for the SEO/GEO layer: builds the pages, then runs seo/worker-entry.js against a stub app.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, copyFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SEO = dirname(dirname(fileURLToPath(import.meta.url)));
execFileSync(process.execPath, [join(SEO, "build.mjs")], { stdio: "pipe" });
const dir = mkdtempSync(join(tmpdir(), "fnx-seo-"));
copyFileSync(join(SEO, "worker-entry.js"), join(dir, "worker-entry.js"));
copyFileSync(join(SEO, "dist", "pages.js"), join(dir, "pages.js"));

const PT_HOME = `<!doctype html><html lang="pt-BR"><head><title>FlowNexa</title><meta name="description" content="curta"><meta property="og:title" content="x"><meta property="og:description" content="x"><link rel="alternate" hreflang="x-default" href="https://flownex.online/"></head><body>
<article class="blog-marquee-card"><a href="#publicos">Ler</a></article>
<p>O envio real depende de permissões da Meta e de a integração estar habilitada e homologada.</p>
<footer><div class="footer-column"><strong>Explore</strong><a href="#guias">Guias</a><a href="#faq">FAQ</a></div></footer></body></html>`;
const EN_HOME = PT_HOME.replace('lang="pt-BR"', 'lang="en"') + `<span class="viral-line">YOUR REEL BLOWS UP.</span><span class="viral-line"><span class="viral-strip turquoise">THOUSANDS OF COMMENTS.</span></span><span class="viral-line">E <span>`;
writeFileSync(join(dir, "nexacloud-worker.js"), `
const PT = ${JSON.stringify(PT_HOME)}, EN = ${JSON.stringify(EN_HOME)};
export default {
  async fetch(req) { const p = new URL(req.url).pathname;
    if (p === "/") return new Response(PT, { headers: { "content-type": "text/html; charset=utf-8" } });
    if (p === "/en") return new Response(EN, { headers: { "content-type": "text/html; charset=utf-8" } });
    return new Response("APP:" + p, { status: p === "/app" ? 200 : 404 }); },
  async scheduled() { return "sched"; } };`);
const w = (await import(join(dir, "worker-entry.js"))).default;
const get = (p, method = "GET", host = "flownex.online") => w.fetch(new Request(`https://${host}${p}`, { method }), {}, {});

test("serves pages in three languages with hreflang", async () => {
  let t = await (await get("/en/comment-to-dm")).text();
  assert.match(t, /<h1>Instagram comment-to-DM/);
  t = await (await get("/pt/precos")).text();
  assert.ok(t.includes("R$ 79,90") && t.includes('lang="pt-BR"'));
  t = await (await get("/es/mexico")).text();
  assert.ok(t.includes('hreflang="es-MX"'));
});

test("redirects www and trailing slash", async () => {
  let r = await get("/en/comment-to-dm/");
  assert.equal(r.status, 301); assert.equal(r.headers.get("location"), "/en/comment-to-dm");
  r = await get("/en/pricing", "GET", "www.flownex.online");
  assert.equal(r.status, 301); assert.equal(r.headers.get("location"), "https://flownex.online/en/pricing");
});

test("GEO files: robots, sitemap, llms.txt, markdown copies", async () => {
  const robots = await (await get("/robots.txt")).text();
  for (const bot of ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) assert.ok(robots.includes(bot), bot);
  assert.ok(robots.includes("Disallow: /api/"));
  const sm = await (await get("/sitemap.xml")).text();
  assert.ok((sm.match(/<loc>/g) || []).length > 100 && sm.includes("xhtml:link"));
  assert.ok((await (await get("/llms.txt")).text()).includes("Flownex SE"));
  const md = await get("/en/pricing.md");
  assert.ok(md.headers.get("content-type").includes("markdown"));
});

test("home pages are patched, not replaced", async () => {
  const pt = await (await get("/")).text();
  assert.ok(pt.includes("application/ld+json") && pt.includes("/assets/og/flownexa-pt.png"));
  assert.equal((pt.match(/<title>/g) || []).length, 1);
  assert.ok(pt.includes('href="/pt/guias/organizar-direct-instagram"'));
  assert.ok(pt.includes('<strong>Explore</strong><a href="/pt/guias">Guias</a>'));
  assert.ok(!pt.includes("depende de permissões da Meta"));
  const en = await (await get("/en")).text();
  assert.ok(en.includes('class="viral-line">AND <span') && en.includes('"priceCurrency":"USD"'));
});

test("everything else goes to the app untouched", async () => {
  assert.equal(await (await get("/app")).text(), "APP:/app");
  assert.equal(await (await get("/api/health")).text(), "APP:/api/health");
  assert.equal(await (await get("/en/comment-to-dm", "POST")).text(), "APP:/en/comment-to-dm");
  assert.equal(await w.scheduled(), "sched");
});

test("no broken internal links", async () => {
  const { PAGES } = await import(join(dir, "pages.js"));
  const known = new Set([...Object.keys(PAGES), "/", "/en", "/app", "/privacy", "/terms", "/data-deletion", "/assets/flownexa-icon.svg"]);
  const bad = [];
  for (const [p, h] of Object.entries(PAGES)) for (const m of h.matchAll(/href="(\/[^"#?]*)/g)) {
    const u = m[1]; if (u.endsWith(".md") || u.startsWith("/assets/og/")) continue;
    if (!known.has(u)) bad.push(`${p} -> ${u}`);
  }
  assert.deepEqual(bad, []);
});
