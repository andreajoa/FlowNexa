import { ORIGIN, UPDATED, BRAND, PRICES, LANGS } from "./site.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const UI = {
  en: { features: "Features", pricing: "Pricing", guides: "Guides", compare: "Compare", start: "Start 7-day free trial", home: "Home", faq: "Frequently asked questions", related: "Keep reading", updated: "Updated", by: "By the FlowNexa Team", ctaTitle: "Put your Instagram replies on autopilot", ctaText: "Comment-to-DM, story replies, AI answers and voice-note transcription on Meta's official API. 7 days free, cancel from your dashboard.", footer: "Instagram and Facebook automation on Meta's official API. No password sharing.", legal: "Privacy", terms: "Terms", tm: "Instagram, Facebook and Messenger are trademarks of Meta Platforms, Inc. FlowNexa is an independent product and is not affiliated with Meta or with the other brands mentioned. Competitor prices were checked on each vendor's pricing page on the date shown and can change." },
  pt: { features: "Recursos", pricing: "Preços", guides: "Guias", compare: "Comparar", start: "Testar 7 dias grátis", home: "Início", faq: "Perguntas frequentes", related: "Continue lendo", updated: "Atualizado em", by: "Pela Equipe FlowNexa", ctaTitle: "Coloque o seu Instagram para responder sozinho", ctaText: "Comentou, recebeu no Direct; respostas a stories, respostas com IA e transcrição de áudio, pela API oficial da Meta. 7 dias grátis, cancele no painel.", footer: "Automação de Instagram e Facebook pela API oficial da Meta. Sem compartilhar senha.", legal: "Privacidade", terms: "Termos", tm: "Instagram, Facebook e Messenger são marcas da Meta Platforms, Inc. O FlowNexa é um produto independente, sem vínculo com a Meta nem com as outras marcas citadas. Preços de concorrentes conferidos na página de preços de cada empresa na data indicada; podem mudar." },
  es: { features: "Funciones", pricing: "Precios", guides: "Guías", compare: "Comparar", start: "Probar 7 días gratis", home: "Inicio", faq: "Preguntas frecuentes", related: "Sigue leyendo", updated: "Actualizado el", by: "Por el Equipo FlowNexa", ctaTitle: "Pon tus respuestas de Instagram en piloto automático", ctaText: "Comentario a DM, respuestas a historias, respuestas con IA y transcripción de notas de voz con la API oficial de Meta. 7 días gratis, cancela desde tu panel.", footer: "Automatización de Instagram y Facebook con la API oficial de Meta. Sin compartir tu contraseña.", legal: "Privacidad", terms: "Términos", tm: "Instagram, Facebook y Messenger son marcas de Meta Platforms, Inc. FlowNexa es un producto independiente y no está afiliado a Meta ni a las demás marcas mencionadas. Los precios de la competencia se revisaron en la página de precios de cada empresa en la fecha indicada y pueden cambiar." },
};

const CSS = `:root{--ink:#111015;--muted:#57526a;--bg:#faf8fd;--card:#fff;--line:#e6e2ec;--brand:#7c3ee9;--brand2:#9752ef;--teal:#64cfc8;--deep:#1a1036}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.65;font-size:17px}
a{color:var(--brand)}a:hover{color:var(--deep)}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
header.top{position:sticky;top:0;z-index:5;background:rgba(250,248,253,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.top .wrap{display:flex;align-items:center;gap:18px;height:64px}
.logo{display:flex;align-items:center;gap:9px;font-weight:800;color:var(--ink);text-decoration:none;font-size:19px;letter-spacing:-.02em}.logo img{width:30px;height:30px}
nav.main{display:flex;gap:18px;margin-left:auto;align-items:center}nav.main a{color:var(--ink);text-decoration:none;font-size:15px;font-weight:500}
.btn{display:inline-block;background:linear-gradient(135deg,var(--brand2),var(--brand));color:#fff!important;text-decoration:none;font-weight:700;padding:11px 18px;border-radius:999px;font-size:15px;box-shadow:0 8px 24px rgba(124,62,233,.25)}
.langs{font-size:13px;display:flex;gap:8px}.langs a{color:var(--muted);text-decoration:none}.langs a[aria-current]{color:var(--ink);font-weight:700}
.crumbs{font-size:14px;color:var(--muted);margin:26px 0 0}.crumbs a{color:var(--muted)}
.hero{padding:22px 0 8px}.kicker{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--brand);background:#f1e8fd;border-radius:999px;padding:5px 12px}
h1{font-size:clamp(32px,5vw,52px);line-height:1.08;letter-spacing:-.035em;margin:16px 0 14px;max-width:860px}
.lead{font-size:20px;color:var(--muted);max-width:780px;margin:0 0 22px}
.answer{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:14px;padding:18px 20px;max-width:860px;margin:0 0 30px}
.answer strong{display:block;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
.meta{font-size:14px;color:var(--muted);margin-bottom:26px}
.grid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:44px;align-items:start}
article h2{font-size:28px;letter-spacing:-.02em;line-height:1.2;margin:40px 0 12px}article h3{font-size:20px;margin:26px 0 8px}
article p,article li{max-width:760px}article ul,article ol{padding-left:22px}
.table{overflow-x:auto;margin:18px 0;border:1px solid var(--line);border-radius:12px;background:#fff}
table{border-collapse:collapse;width:100%;font-size:15px;min-width:560px}th,td{text-align:left;padding:11px 13px;border-bottom:1px solid var(--line);vertical-align:top}th{background:#f6f2fb;font-weight:700}tr:last-child td{border-bottom:0}
.flow{display:grid;gap:10px;margin:18px 0;counter-reset:s}.flow div{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px 12px 48px;position:relative}.flow div:before{counter-increment:s;content:counter(s);position:absolute;left:14px;top:12px;width:24px;height:24px;border-radius:50%;background:var(--deep);color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center}
.dm{background:#fff;border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin:14px 0;max-width:560px;font-size:15px}.dm b{display:block;font-size:12px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}
.faq details{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin:10px 0;max-width:820px}.faq summary{font-weight:700;cursor:pointer}
aside.side{position:sticky;top:84px}.box{background:var(--deep);color:#fff;border-radius:18px;padding:22px}.box h3{margin:0 0 8px;font-size:20px;line-height:1.25}.box p{color:#d9d2ea;font-size:15px;margin:0 0 16px}
.box ul{list-style:none;padding:0;margin:0 0 16px;font-size:14px;color:#ece6f7}.box li{padding:3px 0}.box li:before{content:"✓ ";color:var(--teal);font-weight:800}
.links{margin-top:18px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:18px}.links h4{margin:0 0 8px;font-size:15px}.links a{display:block;font-size:14px;padding:4px 0;text-decoration:none}
.cta{background:linear-gradient(135deg,var(--deep),#2b1760);color:#fff;border-radius:22px;padding:34px;margin:48px 0}.cta h2{margin:0 0 8px;color:#fff}.cta p{color:#d9d2ea;max-width:640px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;margin:18px 0}.cards a{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px;text-decoration:none;color:var(--ink)}.cards a b{display:block;margin-bottom:4px}.cards a span{font-size:14px;color:var(--muted)}
footer.foot{border-top:1px solid var(--line);margin-top:60px;padding:34px 0 50px;font-size:14px;color:var(--muted)}.foot .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:22px}.foot a{display:block;color:var(--muted);text-decoration:none;padding:2px 0}.foot h5{color:var(--ink);margin:0 0 6px;font-size:14px}
.tm{font-size:12px;margin-top:22px;max-width:900px}
@media(max-width:900px){.grid{grid-template-columns:1fr}aside.side{position:static}nav.main a.hide-m{display:none}}
@media(max-width:560px){body{font-size:16px}.lead{font-size:18px}nav.main{gap:10px}.btn{padding:9px 14px;font-size:14px}.langs{display:none}.cta{padding:24px}}`;

// Discreet ecosystem links (same owner): NovaMail email marketing and NexaCloud web hosting.
const PARTNERS = {
  en: 'Partners: <a style="display:inline" href="https://app.novamail.nexaclouds.online/">NovaMail email marketing</a> · <a style="display:inline" href="https://nexaclouds.online/">NexaCloud web hosting</a>',
  pt: 'Parceiros: <a style="display:inline" href="https://app.novamail.nexaclouds.online/pt/">E-mail marketing NovaMail</a> · <a style="display:inline" href="https://nexaclouds.online/">Hospedagem de sites NexaCloud</a>',
  es: 'Socios: <a style="display:inline" href="https://app.novamail.nexaclouds.online/">Email marketing NovaMail</a> · <a style="display:inline" href="https://nexaclouds.online/">Hosting web NexaCloud</a>',
};
export function absolute(path) { return ORIGIN + (path === "/" ? "/" : path); }

function jsonld(page, ctx) {
  const ui = UI[page.lang];
  const url = absolute(page.path);
  const graph = [
    { "@type": "Organization", "@id": ORIGIN + "/#org", name: BRAND.name, alternateName: ["Flow Nexa", "FlowNexa Instagram automation"], url: ORIGIN + "/", logo: BRAND.logo, email: BRAND.email, sameAs: [BRAND.instagram], description: "FlowNexa is Instagram and Facebook DM automation software (comment-to-DM, story replies, AI replies) built on Meta's official API. Not related to Flownex SE, the engineering simulation company." },
    { "@type": "WebSite", "@id": ORIGIN + "/#site", url: ORIGIN + "/", name: BRAND.name, inLanguage: ["pt-BR", "en", "es"], publisher: { "@id": ORIGIN + "/#org" } },
    { "@type": "SoftwareApplication", "@id": ORIGIN + "/#app", name: "FlowNexa", applicationCategory: "BusinessApplication", applicationSubCategory: "Instagram DM automation", operatingSystem: "Web", url: ORIGIN + "/", publisher: { "@id": ORIGIN + "/#org" },
      featureList: ["Comment-to-DM automation", "Keyword triggers", "Instagram story reply automation", "Instagram DM auto-replies", "AI replies", "Voice message transcription", "Visual flow builder", "Quick replies and buttons", "Calendar-based campaigns", "Facebook Messenger and comment automation", "MCP server for Claude Code, Codex and Cursor"],
      offers: [
        { "@type": "Offer", name: "FlowNexa Pro", price: PRICES.usd.pro, priceCurrency: "USD", url: ORIGIN + "/en#precos", category: "subscription" },
        { "@type": "Offer", name: "FlowNexa Teams", price: PRICES.usd.teams, priceCurrency: "USD", url: ORIGIN + "/en#precos", category: "subscription" },
        { "@type": "Offer", name: "FlowNexa Pro (Brasil)", price: PRICES.brl.pro.replace(",", "."), priceCurrency: "BRL", url: ORIGIN + "/#precos", category: "subscription" },
        { "@type": "Offer", name: "FlowNexa Equipes (Brasil)", price: PRICES.brl.teams.replace(",", "."), priceCurrency: "BRL", url: ORIGIN + "/#precos", category: "subscription" },
      ] },
    { "@type": page.type === "guide" ? "Article" : "WebPage", "@id": url + "#page", url, name: page.title, headline: page.h1, description: page.description, inLanguage: LANGS[page.lang].html, isPartOf: { "@id": ORIGIN + "/#site" }, about: { "@id": ORIGIN + "/#app" }, dateModified: UPDATED, datePublished: page.published || UPDATED, author: { "@id": ORIGIN + "/#org" }, publisher: { "@id": ORIGIN + "/#org" }, image: ORIGIN + "/assets/og/flownexa-" + page.lang + ".png" },
    { "@type": "BreadcrumbList", itemListElement: ctx.crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absolute(c.path) })) },
  ];
  if (page.faq && page.faq.length) graph.push({ "@type": "FAQPage", mainEntity: page.faq.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export function renderPage(page, ctx) {
  const ui = UI[page.lang];
  const L = LANGS[page.lang];
  const url = absolute(page.path);
  const alts = ctx.alternates || [];
  const hreflang = alts.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${absolute(a.path)}">`).join("");
  const langLinks = Object.keys(LANGS).map((lg) => {
    const alt = alts.find((a) => a.lang === lg);
    const href = alt ? alt.path : LANGS[lg].home;
    return `<a href="${href}" hreflang="${LANGS[lg].html}"${lg === page.lang ? ' aria-current="true"' : ""}>${LANGS[lg].label}</a>`;
  }).join("");
  const crumbs = ctx.crumbs.map((c, i) => i === ctx.crumbs.length - 1 ? `<span>${esc(c.name)}</span>` : `<a href="${c.path}">${esc(c.name)}</a>`).join(" › ");
  const sections = page.sections.map((s) => `<h2 id="${s.id || ""}">${s.h2}</h2>${s.html}`).join("");
  const faq = page.faq && page.faq.length ? `<h2 id="faq">${ui.faq}</h2><div class="faq">${page.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>` : "";
  const related = (ctx.related || []).map((r) => `<a href="${r.path}">${esc(r.nav || r.h1)}</a>`).join("");
  const nav = ctx.nav;
  const footCols = ctx.footer.map((col) => `<div><h5>${esc(col.title)}</h5>${col.items.map((p) => `<a href="${p.path}">${esc(p.nav || p.h1)}</a>`).join("")}</div>`).join("");
  return `<!doctype html><html lang="${L.html}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1"><link rel="canonical" href="${url}">${hreflang}<meta property="og:type" content="${page.type === "guide" ? "article" : "website"}"><meta property="og:site_name" content="FlowNexa"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:locale" content="${L.og}"><meta property="og:image" content="${ORIGIN}/assets/og/flownexa-${page.lang}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(page.title)}"><meta name="twitter:description" content="${esc(page.description)}"><meta name="twitter:image" content="${ORIGIN}/assets/og/flownexa-${page.lang}.png"><meta name="theme-color" content="#1a1036"><link rel="icon" type="image/svg+xml" href="/assets/flownexa-icon.svg"><link rel="alternate" type="text/markdown" href="${page.path === "/" ? "/index" : page.path}.md" title="Markdown"><script type="application/ld+json">${jsonld(page, ctx)}</script><style>${CSS}</style></head><body>
<header class="top"><div class="wrap"><a class="logo" href="${L.home}"><img src="/assets/flownexa-icon.svg" alt="" width="30" height="30">FlowNexa</a><nav class="main" aria-label="Main"><a class="hide-m" href="${nav.features}">${ui.features}</a><a class="hide-m" href="${nav.pricing}">${ui.pricing}</a><a class="hide-m" href="${nav.guides}">${ui.guides}</a><span class="langs">${langLinks}</span><a class="btn" href="${L.app}">${ui.start}</a></nav></div></header>
<main class="wrap"><p class="crumbs">${crumbs}</p><div class="hero">${page.kicker ? `<span class="kicker">${esc(page.kicker)}</span>` : ""}<h1>${page.h1}</h1><p class="lead">${page.lead}</p></div>
<div class="grid"><article>${page.answer ? `<div class="answer"><strong>${page.lang === "pt" ? "Resposta curta" : page.lang === "es" ? "Respuesta corta" : "Short answer"}</strong>${page.answer}</div>` : ""}<p class="meta">${ui.by} · ${ui.updated} <time datetime="${UPDATED}">${ctx.dateLabel}</time></p>${sections}${faq}
<section class="cta"><h2>${ui.ctaTitle}</h2><p>${ui.ctaText}</p><a class="btn" href="${L.app}">${ui.start}</a></section></article>
<aside class="side"><div class="box"><h3>FlowNexa Pro</h3><p>${ctx.priceLine}</p><ul>${ctx.boxItems.map((i) => `<li>${i}</li>`).join("")}</ul><a class="btn" href="${L.app}">${ui.start}</a></div>${related ? `<div class="links"><h4>${ui.related}</h4>${related}</div>` : ""}</aside></div></main>
<footer class="foot"><div class="wrap"><div class="cols">${footCols}<div><h5>FlowNexa</h5><a href="${L.home}">${ui.home}</a><a href="/privacy">${ui.legal}</a><a href="/terms">${ui.terms}</a><a href="mailto:${BRAND.email}">${BRAND.email}</a><a href="${BRAND.instagram}" rel="noopener">Instagram @flownexa.app</a></div></div><p class="tm">${ui.footer} ${ui.tm}</p><p class="tm">© 2026 FlowNexa · flownex.online</p><p class="tm">${PARTNERS[page.lang]}</p></div></footer></body></html>`;
}

export function renderMarkdown(page) {
  const md = (h) => String(h)
    .replace(/<h3[^>]*>(.*?)<\/h3>/g, "\n### $1\n")
    .replace(/<li>(.*?)<\/li>/g, "- $1\n")
    .replace(/<tr>(.*?)<\/tr>/g, (m, r) => "| " + r.replace(/<t[hd][^>]*>(.*?)<\/t[hd]>/g, "$1 | ") + "\n")
    .replace(/<div class="flow">|<\/div>/g, "\n").replace(/<div>/g, "1. ")
    .replace(/<a href="([^"]+)"[^>]*>(.*?)<\/a>/g, (m, href, t) => `[${t}](${href.startsWith("http") ? href : ORIGIN + href})`)
    .replace(/<(strong|b)>(.*?)<\/\1>/g, "**$2**")
    .replace(/<p[^>]*>/g, "\n").replace(/<\/p>/g, "\n").replace(/<br\s*\/?>/g, "\n")
    .replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, "\n\n").trim();
  let out = `# ${strip(page.h1)}\n\n> ${strip(page.description)}\n\nSource: ${absolute(page.path)} · FlowNexa (flownex.online) · Updated ${UPDATED}\n\n`;
  if (page.answer) out += `**${strip(page.answer)}**\n\n`;
  out += md(page.lead) + "\n\n";
  for (const s of page.sections) out += `## ${strip(s.h2)}\n\n${md(s.html)}\n\n`;
  if (page.faq && page.faq.length) out += "## FAQ\n\n" + page.faq.map(([q, a]) => `### ${strip(q)}\n\n${md(a)}`).join("\n\n") + "\n";
  return out;
}

export { UI, esc, strip };
