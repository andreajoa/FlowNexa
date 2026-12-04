// FlowNexa SEO/GEO layer. Main module of the production Worker: it answers the public SEO pages,
// llms.txt, sitemap and robots, improves the <head> of the two existing home pages, and hands every
// other request to the unchanged app bundle (./nexacloud-worker.js). Removing this file restores the app as-is.
import app from "./nexacloud-worker.js";
import { PAGES, MARKDOWN, FILES, OG_SOURCE } from "./pages.js";

const ORIGIN = "https://flownex.online";
const HTML = { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600, s-maxage=3600", "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin" };

const HOME_HEAD = {
  "/": {
    description: "Automação de Instagram em reais: comentou, recebeu no Direct, respostas a stories, IA e transcrição de áudio pela API oficial da Meta. 7 dias grátis, a partir de R$ 79,90/mês.",
    title: "FlowNexa | Automação de Direct no Instagram em reais (alternativa ao ManyChat)",
    og: "pt", locale: "pt_BR",
  },
  "/en": {
    description: "Instagram DM automation from $14.90/month flat: comment-to-DM, story replies, AI answers and voice-note transcription on Meta's official API. No per-contact fees. 7-day free trial.",
    title: "FlowNexa | Instagram DM Automation & Comment-to-DM from $14.90/mo",
    og: "en", locale: "en_US",
  },
};

// The six guide cards on the home pages pointed at in-page anchors; send them to real guides.
const GUIDE_LINKS = {
  "/": ["/pt/guias/organizar-direct-instagram", "/pt/guias/palavras-chave-direct-automatico", "/pt/comentou-recebeu-direct", "/pt/guias/automacao-instagram-e-segura", "/pt/para/agencias", "/pt/para/lojas-virtuais"],
  "/en": ["/en/guides/organize-instagram-dms", "/en/guides/instagram-comment-keywords", "/en/comment-to-dm", "/en/guides/is-instagram-dm-automation-safe", "/en/for/agencies", "/en/for/ecommerce-stores"],
};

// Honest wording for FAQ answers written before launch (the product is live).
const COPY_FIXES = {
  "/": [
    ["O envio real depende de permissões da Meta e de a integração estar habilitada e homologada.", "Quando alguém comenta a palavra, o FlowNexa responde o comentário e envia a mensagem no Direct pela API oficial da Meta."],
    ["O FlowNexa está sendo estruturado para permitir diferentes perfis e espaços de trabalho. Confira no painel quais opções estão efetivamente disponíveis.", "Sim. O plano Pro conecta 1 conta do Instagram e o Equipes conecta 2, cada uma com seus próprios fluxos."],
    ["A disponibilidade operacional depende da configuração do backend.", "Também dá para responder com IA e transcrever áudios recebidos no Direct."],
  ],
  "/en": [
    ["YOUR REEL BLOWS UP.</span><span class=\"viral-line\"><span class=\"viral-strip turquoise\">THOUSANDS OF COMMENTS.</span></span><span class=\"viral-line\">E <span", "YOUR REEL BLOWS UP.</span><span class=\"viral-line\"><span class=\"viral-strip turquoise\">THOUSANDS OF COMMENTS.</span></span><span class=\"viral-line\">AND <span"],
    ["Real sending depends on Meta permissions and on the integration being enabled and approved.", "When someone comments the keyword, FlowNexa replies to the comment and sends the DM through Meta's official API."],
    ["FlowNexa is built to support different profiles and workspaces. Check the dashboard for the options currently available.", "Yes. Pro connects 1 Instagram account and Teams connects 2, each with its own flows."],
    ["Availability depends on backend configuration.", "Flows can also answer with AI and transcribe voice notes sent to your DMs."],
  ],
};

function homeLd(path) {
  const lang = path === "/" ? "pt-BR" : "en";
  const offers = path === "/"
    ? [["FlowNexa Pro", "79.90", "BRL"], ["FlowNexa Equipes", "159.90", "BRL"]]
    : [["FlowNexa Pro", "14.90", "USD"], ["FlowNexa Teams", "34.90", "USD"]];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": ORIGIN + "/#org", name: "FlowNexa", alternateName: ["Flow Nexa"], url: ORIGIN + "/", logo: ORIGIN + "/assets/flownexa-icon.svg", email: "flownex@proton.me", sameAs: ["https://www.instagram.com/flownexa.app/"], description: "Instagram and Facebook DM automation software on Meta's official API. Not related to Flownex SE (engineering simulation)." },
    { "@type": "WebSite", "@id": ORIGIN + "/#site", url: ORIGIN + "/", name: "FlowNexa", inLanguage: ["pt-BR", "en", "es"], publisher: { "@id": ORIGIN + "/#org" } },
    { "@type": "SoftwareApplication", "@id": ORIGIN + "/#app", name: "FlowNexa", applicationCategory: "BusinessApplication", applicationSubCategory: "Instagram DM automation", operatingSystem: "Web", inLanguage: lang, url: ORIGIN + path,
      featureList: ["Comment-to-DM automation", "Keyword triggers", "Story reply automation", "DM auto-replies", "AI replies", "Voice message transcription", "Visual flow builder", "Facebook Messenger automation", "MCP server for Claude Code, Codex and Cursor"],
      offers: offers.map(([name, price, currency]) => ({ "@type": "Offer", name, price, priceCurrency: currency, category: "subscription", url: ORIGIN + path + "#precos" })) },
  ] }).replace(/</g, "\\u003c");
}

function patchHome(html, path) {
  const h = HOME_HEAD[path];
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(h.title)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(h.description)}">`);
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(h.description)}">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(h.title)}">`);
  const extra = `<meta property="og:locale" content="${h.locale}"><meta property="og:image" content="${ORIGIN}/assets/og/flownexa-${h.og}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${ORIGIN}/assets/og/flownexa-${h.og}.png"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1"><link rel="alternate" hreflang="es" href="${ORIGIN}/es"><link rel="alternate" type="text/markdown" href="${path === "/" ? "/index" : "/en"}.md"><script type="application/ld+json">${homeLd(path)}</script>`;
  html = html.replace(/<link rel="alternate" hreflang="x-default" href="[^"]*">/, `<link rel="alternate" hreflang="x-default" href="${ORIGIN}/en">`);
  html = html.replace("</head>", extra + "</head>");
  for (const [from, to] of COPY_FIXES[path]) html = html.split(from).join(to);
  const targets = GUIDE_LINKS[path];
  let i = 0;
  html = html.replace(/(<article class="blog-marquee-card">[\s\S]*?<a href=")#[a-z-]+(")/g, (m, a, b) => a + targets[i++ % targets.length] + b);
  // Real links from the home footer ("Explore" column) to the hubs, so crawlers reach every new page.
  const explore = path === "/"
    ? `<strong>Explore</strong><a href="/pt/guias">Guias</a><a href="/pt/automacao-instagram">Automação de Instagram</a><a href="/pt/alternativa-ao-manychat">Alternativa ao ManyChat</a><a href="/pt/melhores-ferramentas-automacao-instagram">Melhores ferramentas</a><a href="/pt/precos">Preços em reais</a><a href="/es">Español</a>`
    : `<strong>Explore</strong><a href="/en/guides">Guides</a><a href="/en/instagram-dm-automation">Instagram DM automation</a><a href="/en/manychat-alternative">ManyChat alternative</a><a href="/en/best-instagram-dm-automation-tools">Best tools compared</a><a href="/en/pricing">Pricing</a><a href="/es">Español</a>`;
  html = html.replace(/<strong>Explore<\/strong><a href="#guias">[^<]*<\/a>/, explore);
  const partners = path === "/"
    ? `<span style="opacity:.75">Parceiros: <a href="https://app.novamail.nexaclouds.online/pt/">E-mail marketing NovaMail</a> · <a href="https://nexaclouds.online/">Hospedagem de sites NexaCloud</a></span>`
    : `<span style="opacity:.75">Partners: <a href="https://app.novamail.nexaclouds.online/">NovaMail email marketing</a> · <a href="https://nexaclouds.online/">NexaCloud web hosting</a></span>`;
  html = html.replace(/(<div class="footer-bottom">[\s\S]*?)(<a href="#topo">)/, (m, a, b) => a + partners + b);
  return html;
}

function redirect(to) { return new Response(null, { status: 301, headers: { location: to, "cache-control": "public, max-age=86400" } }); }

async function handle(request, env, ctx) {
  const url = new URL(request.url);
  const method = request.method;
  if (method !== "GET" && method !== "HEAD") return null;
  if (url.hostname === "www.flownex.online") return redirect(ORIGIN + url.pathname + url.search);
  let path = url.pathname;
  if (path.length > 1 && path.endsWith("/")) {
    const trimmed = path.replace(/\/+$/, "");
    if (PAGES[trimmed] || trimmed === "/en") return redirect(trimmed + url.search);
  }
  const body = (b) => (method === "HEAD" ? null : b);
  if (FILES[path]) { const [type, content] = FILES[path]; return new Response(body(content), { headers: { "content-type": type, "cache-control": "public, max-age=3600" } }); }
  if (PAGES[path]) return new Response(body(PAGES[path]), { headers: HTML });
  if (path.endsWith(".md")) {
    const key = path === "/index.md" ? "/" : path.slice(0, -3);
    if (MARKDOWN[key]) return new Response(body(MARKDOWN[key]), { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=3600", "x-robots-tag": "noindex" } });
  }
  if (path.startsWith("/assets/og/") && /^\/assets\/og\/flownexa-(en|pt|es)\.png$/.test(path)) {
    const res = await fetch(OG_SOURCE + path.split("/").pop(), { cf: { cacheTtl: 86400, cacheEverything: true } });
    if (!res.ok) return null;
    return new Response(body(res.body), { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
  }
  if (path === "/" || path === "/en") {
    const res = await app.fetch(request, env, ctx);
    const type = res.headers.get("content-type") || "";
    if (res.status !== 200 || !type.includes("text/html")) return res;
    try {
      const html = patchHome(await res.text(), path);
      const headers = new Headers(res.headers);
      headers.delete("content-length");
      return new Response(method === "HEAD" ? null : html, { status: 200, headers });
    } catch { return app.fetch(request, env, ctx); }
  }
  return null;
}

export default {
  ...app,
  async fetch(request, env, ctx) {
    try {
      const res = await handle(request, env, ctx);
      if (res) return res;
    } catch (err) {
      console.log("seo_layer_error " + (err && err.message));
    }
    return app.fetch(request, env, ctx);
  },
};
