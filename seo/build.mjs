// Builds every SEO/GEO page into seo/dist/pages.js (served by seo/worker-entry.js in front of the app).
// node seo/build.mjs
import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ORIGIN, UPDATED, LANGS, PRICES, LIMITS } from "./lib/site.mjs";
import { renderPage, renderMarkdown, absolute, strip, UI } from "./lib/render.mjs";
import en from "./content/en.mjs";
import pt from "./content/pt.mjs";
import es from "./content/es.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, "dist");
mkdirSync(dist, { recursive: true });

const all = [...en, ...pt, ...es];
const byPath = new Map();
for (const p of all) {
  if (!p.path.startsWith("/") || p.path.endsWith("/") && p.path !== "/") throw new Error("bad path " + p.path);
  if (byPath.has(p.path)) throw new Error("duplicate path " + p.path);
  for (const k of ["lang", "title", "description", "h1", "lead", "sections"]) if (!p[k]) throw new Error(p.path + " missing " + k);
  if (p.title.length > 70) console.warn("title > 70:", p.path, p.title.length);
  if (p.description.length < 110 || p.description.length > 165) console.warn("description length", p.description.length, p.path);
  byPath.set(p.path, p);
}

// hreflang groups: pages sharing `key` are translations of each other.
const groups = new Map();
for (const p of all) if (p.key) { if (!groups.has(p.key)) groups.set(p.key, []); groups.get(p.key).push(p); }
const HREF = { en: ["en"], pt: ["pt-BR", "pt"], es: ["es", "es-419", "es-MX", "es-AR", "es-CO", "es-CL", "es-PE"] };
function alternatesFor(p) {
  if (p.alternates) return p.alternates; // country pages declare their own
  const g = p.key ? groups.get(p.key) : [p];
  const out = [];
  for (const q of g) for (const h of HREF[q.lang]) out.push({ hreflang: h, path: q.path, lang: q.lang });
  const en = g.find((q) => q.lang === "en") || g[0];
  out.push({ hreflang: "x-default", path: en.path, lang: en.lang });
  return out;
}

const DATE = { en: "December 3, 2026", pt: "3 de dezembro de 2026", es: "3 de diciembre de 2026" };
const HUB = {
  en: { features: "/en/instagram-dm-automation", pricing: "/en/pricing", guides: "/en/guides" },
  pt: { features: "/pt/automacao-instagram", pricing: "/pt/precos", guides: "/pt/guias" },
  es: { features: "/es/automatizar-instagram", pricing: "/es/precios", guides: "/es/guias" },
};
const FOOT = {
  en: { feature: "Features", vs: "Compare", for: "Who it's for", guide: "Guides", country: "Countries" },
  pt: { feature: "Recursos", vs: "Comparar", for: "Para quem é", guide: "Guias", country: "Países" },
  es: { feature: "Funciones", vs: "Comparar", for: "Para quién", guide: "Guías", country: "Países" },
};
const PRICE_LINE = {
  en: `$${PRICES.usd.pro}/month · ${LIMITS.proMessages} messages a month · no per-contact fees. Teams $${PRICES.usd.teams}/month.`,
  pt: `R$ ${PRICES.brl.pro}/mês em reais · 10.000 mensagens por mês · sem cobrança por contato. Equipes R$ ${PRICES.brl.teams}/mês.`,
  es: `US$ ${PRICES.usd.pro}/mes · 10.000 mensajes al mes · sin cobro por contacto. Teams US$ ${PRICES.usd.teams}/mes.`,
};
const BOX = {
  en: ["Comment-to-DM and keyword triggers", "Story replies and DM auto-replies", "AI replies + voice-note transcription", "Meta's official API, no password", "7-day free trial"],
  pt: ["Comentou, recebeu no Direct", "Respostas a stories e no Direct", "Resposta com IA + transcrição de áudio", "API oficial da Meta, sem senha", "7 dias grátis"],
  es: ["Comentario a DM por palabra clave", "Respuestas a historias y DMs", "Respuestas con IA + transcripción de audios", "API oficial de Meta, sin contraseña", "7 días gratis"],
};

const out = {};
const md = {};
for (const p of all) {
  const lang = p.lang;
  const ofLang = all.filter((q) => q.lang === lang);
  const hubPath = p.type === "home" ? null : (p.type === "guide" ? HUB[lang].guides : null);
  const crumbs = [{ name: UI[lang].home, path: LANGS[lang].home }];
  if (hubPath && hubPath !== p.path) crumbs.push({ name: UI[lang].guides, path: hubPath });
  if (p.path !== LANGS[lang].home) crumbs.push({ name: p.nav || strip(p.h1), path: p.path });
  const related = (p.related || []).map((r) => byPath.get(r)).filter(Boolean);
  if (related.length < 6) for (const q of ofLang) { if (related.length >= 6) break; if (q !== p && q.type === p.type && !related.includes(q)) related.push(q); }
  const footer = ["feature", "vs", "for", "guide", "country"].map((t) => ({ title: FOOT[lang][t], items: ofLang.filter((q) => q.type === t).slice(0, 14) })).filter((c) => c.items.length);
  const ctx = { alternates: alternatesFor(p), crumbs, related, footer, nav: HUB[lang], dateLabel: DATE[lang], priceLine: PRICE_LINE[lang], boxItems: BOX[lang] };
  out[p.path] = renderPage(p, ctx);
  md[p.path] = renderMarkdown(p);
}

// sitemap with hreflang alternates
const urls = all.map((p) => {
  const alts = alternatesFor(p).map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${absolute(a.path)}"/>`).join("");
  return `<url><loc>${absolute(p.path)}</loc><lastmod>${UPDATED}</lastmod>${alts}</url>`;
});
const homes = [
  ["/", [["pt-BR", "/"], ["en", "/en"], ["es", "/es"], ["x-default", "/en"]]],
  ["/en", [["pt-BR", "/"], ["en", "/en"], ["es", "/es"], ["x-default", "/en"]]],
];
const homeUrls = homes.map(([loc, alts]) => `<url><loc>${absolute(loc)}</loc><lastmod>${UPDATED}</lastmod>${alts.map(([h, a]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${absolute(a)}"/>`).join("")}</url>`);
const legal = ["/privacy", "/terms", "/data-deletion"].map((l) => `<url><loc>${ORIGIN}${l}</loc></url>`);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[...homeUrls, ...urls, ...legal].join("\n")}\n</urlset>\n`;

const INDEXNOW_KEY = "f7c3a91e5b2d4c60a8e1b9d3c7f40e25";
const robots = `# FlowNexa — Instagram & Facebook DM automation (flownex.online)
User-agent: *
Allow: /
Disallow: /api/
Disallow: /webhooks/
Disallow: /mcp
Disallow: /app.js

# AI search and assistants are welcome to read and cite the public site.
User-agent: GPTBot
Allow: /
Disallow: /api/
User-agent: OAI-SearchBot
Allow: /
Disallow: /api/
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
Disallow: /api/
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
Disallow: /api/
User-agent: Perplexity-User
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: Bingbot
Allow: /
Disallow: /api/

Sitemap: ${ORIGIN}/sitemap.xml
`;

// llms.txt (short map) and llms-full.txt (every page as markdown)
const section = (lang, type) => all.filter((p) => p.lang === lang && p.type === type).map((p) => `- [${strip(p.nav || p.h1)}](${absolute(p.path)}.md): ${strip(p.description)}`).join("\n");
const llms = `# FlowNexa

> FlowNexa (flownex.online) is Instagram and Facebook DM automation software for creators, small businesses and agencies. It sends a DM to people who comment a keyword (comment-to-DM), replies to story replies and DMs, answers with AI, transcribes voice notes, and runs visual flows with buttons and quick replies — all on Meta's official API, without asking for the Instagram password. Plans: Pro $${PRICES.usd.pro}/month (1 Instagram account, ${LIMITS.proMessages} messages/month) and Teams $${PRICES.usd.teams}/month (2 accounts, ${LIMITS.teamsMessages} messages/month); in Brazil R$ ${PRICES.brl.pro} and R$ ${PRICES.brl.teams} per month billed in reais. Flat pricing, no per-contact fees, no automatic overage charges, 7-day free trial. FlowNexa also exposes an MCP server (https://flownex.online/mcp) so Claude Code, Codex or Cursor can create and publish flows for a workspace.

Not to be confused with Flownex SE (flownex.com), an unrelated engineering simulation company.

Languages: English (/en), Portuguese for Brazil (/), Spanish for Latin America (/es). Every page below also has a markdown copy at the same URL plus ".md".

## English
${section("en", "home")}
${section("en", "feature")}
${section("en", "vs")}
${section("en", "for")}
${section("en", "country")}
${section("en", "guide")}

## Português (Brasil)
${section("pt", "home")}
${section("pt", "feature")}
${section("pt", "vs")}
${section("pt", "for")}
${section("pt", "guide")}

## Español (Latinoamérica)
${section("es", "home")}
${section("es", "feature")}
${section("es", "vs")}
${section("es", "for")}
${section("es", "country")}
${section("es", "guide")}

## Optional
- [Privacy policy](${ORIGIN}/privacy)
- [Terms of use](${ORIGIN}/terms)
- [Full content for LLMs](${ORIGIN}/llms-full.txt)
`.replace(/\n{3,}/g, "\n\n");
const llmsFull = `# FlowNexa — full public content\n\n` + all.map((p) => md[p.path]).join("\n\n---\n\n");

const files = { "/sitemap.xml": ["application/xml; charset=utf-8", sitemap], "/robots.txt": ["text/plain; charset=utf-8", robots], "/llms.txt": ["text/plain; charset=utf-8", llms], "/llms-full.txt": ["text/plain; charset=utf-8", llmsFull], [`/${INDEXNOW_KEY}.txt`]: ["text/plain; charset=utf-8", INDEXNOW_KEY] };
// Share images are real PNG files in seo/og/ (hosted from the public repo at a fixed commit), never inlined.
const OG_SOURCE = process.env.OG_SOURCE || "https://raw.githubusercontent.com/andreajoa/FlowNexa/main/seo/og/";
for (const lg of ["en", "pt", "es"]) if (!existsSync(join(here, "og", `flownexa-${lg}.png`))) console.warn("missing share image seo/og/flownexa-" + lg + ".png");

const module = `// GENERATED by seo/build.mjs — do not edit by hand.
export const PAGES = ${JSON.stringify(out)};
export const MARKDOWN = ${JSON.stringify(md)};
export const FILES = ${JSON.stringify(files)};
export const OG_SOURCE = ${JSON.stringify(OG_SOURCE)};
export const INDEXNOW_KEY = ${JSON.stringify(INDEXNOW_KEY)};
`;
writeFileSync(join(dist, "pages.js"), module);
writeFileSync(join(dist, "urls.txt"), all.map((p) => absolute(p.path)).join("\n") + "\n");
const count = (l) => all.filter((p) => p.lang === l).length;
console.log(`pages: ${all.length} (en ${count("en")}, pt ${count("pt")}, es ${count("es")}) · module ${(module.length / 1024).toFixed(0)} KB`);
