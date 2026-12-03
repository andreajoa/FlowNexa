import { NICHES, COUNTRIES, RIVALS } from "./data.mjs";
import { COMPETITORS, PRICES } from "../lib/site.mjs";

const li = (a) => "<ul>" + a.map((x) => `<li>${x}</li>`).join("") + "</ul>";
const flow = (a) => `<div class="flow">${a.map((x) => `<div>${x}</div>`).join("")}</div>`;
const dm = (label, text) => `<div class="dm"><b>${label}</b>${text}</div>`;
const table = (head, rows) => `<div class="table"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
export { li, flow, dm, table };

const P = {
  en: {
    forPath: (s) => `/en/for/${s}`, vsPath: (s) => `/en/vs/${s}`,
    nicheTitle: (n) => (`Instagram DM Automation for ${n} | FlowNexa`.length > 70 ? `Instagram DM Automation for ${n}` : `Instagram DM Automation for ${n} | FlowNexa`),
    nicheH1: (n) => `Instagram DM automation for ${n.toLowerCase()}`,
    nicheLead: (n) => `Reply to every comment and DM in seconds, send the right link, and keep the conversation going — built for ${n.toLowerCase()}, on Meta's official API.`,
    nicheDesc: (n, k) => `Comment-to-DM and auto-replies for ${n.toLowerCase()}: comment ${k} → instant DM with your link, AI answers. From $14.90/mo, 7-day trial.`,
    problem: "The problem", how: "A flow you can copy", sample: "Example DM", kw: "Keywords that work", tipsH: "Tips before you publish", why: "Why FlowNexa for this",
    kwText: (k) => `Ask people to comment one clear word. Good starting points: ${k.map((x) => `<strong>${x}</strong>`).join(", ")}. FlowNexa matches the keyword even when it's lowercase or inside a longer comment, and you can add several keywords to the same flow.`,
    whyList: ["Flat price: $14.90/month for 10,000 messages — no per-contact fees when a post goes viral.", "Comment-to-DM, story replies and DM auto-replies in one visual flow.", "AI replies and voice-note transcription included in the flow editor.", "Meta's official API and Meta login — you never share your Instagram password."],
    faqN: (n) => [[`Is Instagram DM automation allowed for ${n.toLowerCase()}?`, "Yes, when it runs on Meta's official Instagram API and only replies to people who commented or messaged you. FlowNexa connects through Meta login and does not use your password."], ["Do I need a Business or Creator account?", "Yes. Instagram's messaging API works with professional accounts (Business or Creator) connected through Meta login."], ["What happens if a post goes viral?", "Pro includes 10,000 outbound messages per calendar month and Teams 20,000. There are no automatic overage charges; you are never billed per contact."]],
    vsTitle: (c) => `FlowNexa vs ${c}: Pricing & Features Compared (2026)`,
    vsH1: (c) => `FlowNexa vs ${c}`,
    vsLead: (c) => `An honest side-by-side of FlowNexa and ${c} for Instagram comment-to-DM and DM automation: pricing model, features, and when each one is the better pick.`,
    vsDesc: (c) => `FlowNexa vs ${c} compared: pricing checked on Dec 3, 2026, comment-to-DM, AI replies, story replies and who should pick which. FlowNexa is flat $14.90/mo.`,
    vsAnswer: (c, m) => `FlowNexa is a flat $14.90/month (10,000 messages, no per-contact fees, AI replies and voice-note transcription included). ${c} is ${m}. Pick FlowNexa for predictable pricing and Portuguese/English support; pick ${c} for the strengths listed below.`,
    head: ["", "FlowNexa", null], rowsL: ["Pricing model", "Free option", "Paid plans", "Comment-to-DM", "Story replies & DM auto-replies", "AI replies", "Voice-note transcription", "Facebook Messenger", "MCP (Claude Code, Codex, Cursor)", "Billing currency"],
    fnx: ["Flat monthly price, no per-contact fees", "7-day free trial", `Pro $${PRICES.usd.pro}/mo (1 account, 10,000 messages) · Teams $${PRICES.usd.teams}/mo (2 accounts, 20,000)`, "Yes", "Yes", "Yes, in the flow editor", "Yes (Instagram)", "Yes", "Yes", "USD, or BRL in Brazil"],
    whereStrong: (c) => `Where ${c} is strong`, whereFnx: "Where FlowNexa is different", whenPick: "Which one should you pick?", switchH: (c) => `Switching from ${c} to FlowNexa`,
    fnxDiff: ["Flat pricing: a viral Reel doesn't change your bill.", "AI replies and voice-note transcription are steps you drop into any flow.", "Native Portuguese product and billing in reais for Brazil; English everywhere else.", "An MCP server lets Claude Code, Codex or Cursor create and validate flows for you."],
    switchSteps: (c) => [`Write down your ${c} keywords and messages.`, "Start the FlowNexa trial and connect Instagram with Meta login.", "Rebuild each flow in the visual editor (or ask Claude Code through the MCP server to draft it).", `Turn off the matching automation in ${c} before publishing in FlowNexa, so people don't get two DMs.`, "Test with a comment from a second account, then publish."],
    checked: (u) => `Competitor details checked on the vendor's pricing page (<a href="${u}" rel="nofollow noopener">source</a>) on December 3, 2026.`,
    unknown: "See their site",
  },
  pt: {
    forPath: (s) => `/pt/para/${s}`, vsPath: (s) => `/pt/vs/${s}`,
    nicheTitle: (n) => `Automação de Instagram para ${n} | FlowNexa`,
    nicheH1: (n) => `Automação de Direct no Instagram para ${n.toLowerCase()}`,
    nicheLead: (n) => `Responda cada comentário e Direct em segundos, mande o link certo e continue a conversa — feito para ${n.toLowerCase()}, pela API oficial da Meta.`,
    nicheDesc: (n, k) => `Comentou, recebeu no Direct para ${n.toLowerCase()}: comenta ${k} → link na hora, IA e respostas a stories. R$ 79,90/mês em reais, 7 dias grátis.`,
    problem: "O problema", how: "Um fluxo para copiar", sample: "Exemplo de mensagem", kw: "Palavras que funcionam", tipsH: "Dicas antes de publicar", why: "Por que o FlowNexa",
    kwText: (k) => `Peça para comentarem uma palavra clara. Bons pontos de partida: ${k.map((x) => `<strong>${x}</strong>`).join(", ")}. O FlowNexa reconhece a palavra em minúsculas ou no meio de um comentário maior, e um mesmo fluxo aceita várias palavras.`,
    whyList: ["Preço em reais: R$ 79,90/mês com 10.000 mensagens — sem cobrança por contato quando o post viraliza.", "Comentou-recebeu, respostas a stories e Direct automático no mesmo fluxo visual.", "Resposta com IA e transcrição de áudio no editor de fluxos.", "API oficial da Meta e login da Meta — você nunca passa a senha do Instagram."],
    faqN: (n) => [[`Automação de Direct é permitida para ${n.toLowerCase()}?`, "Sim, quando roda pela API oficial do Instagram e só responde quem comentou ou mandou mensagem. O FlowNexa conecta pelo login da Meta e não pede a sua senha."], ["Preciso de conta comercial ou de criador?", "Sim. A API de mensagens do Instagram funciona com contas profissionais (Empresa ou Criador de conteúdo) conectadas pelo login da Meta."], ["E se o post viralizar?", "O Pro inclui 10.000 mensagens por mês calendário e o Equipes 20.000. Não há cobrança automática de excedente nem cobrança por contato."]],
    vsTitle: (c) => `FlowNexa x ${c}: preço em reais e recursos (2026)`,
    vsH1: (c) => `FlowNexa x ${c}`,
    vsLead: (c) => `Comparação honesta entre FlowNexa e ${c} para comentou-recebeu e automação de Direct: modelo de preço, recursos e quando cada um faz mais sentido.`,
    vsDesc: (c) => `FlowNexa x ${c}: preços conferidos em 03/12/2026, comentou-recebeu, IA, stories e qual escolher. FlowNexa custa R$ 79,90/mês, cobrado em reais.`,
    vsAnswer: (c, m) => `O FlowNexa custa R$ 79,90/mês cobrado em reais (10.000 mensagens, sem cobrança por contato, com resposta por IA e transcrição de áudio). O ${c} ${m}. Escolha o FlowNexa por preço previsível em reais e produto em português; escolha o ${c} pelos pontos fortes listados abaixo.`,
    head: ["", "FlowNexa", null], rowsL: ["Modelo de preço", "Opção grátis", "Planos pagos", "Comentou, recebeu no Direct", "Respostas a stories e Direct", "Resposta com IA", "Transcrição de áudio", "Messenger do Facebook", "MCP (Claude Code, Codex, Cursor)", "Moeda da cobrança"],
    fnx: ["Preço fixo mensal, sem cobrança por contato", "7 dias grátis", `Pro R$ ${PRICES.brl.pro}/mês (1 conta, 10.000 mensagens) · Equipes R$ ${PRICES.brl.teams}/mês (2 contas, 20.000)`, "Sim", "Sim", "Sim, no editor de fluxos", "Sim (Instagram)", "Sim", "Sim", "Real (BRL), sem IOF de compra internacional"],
    whereStrong: (c) => `Onde o ${c} é forte`, whereFnx: "Onde o FlowNexa é diferente", whenPick: "Qual escolher?", switchH: (c) => `Como migrar do ${c} para o FlowNexa`,
    fnxDiff: ["Cobrança em reais: sem variação do dólar nem IOF de compra internacional no cartão.", "Preço fixo: um Reels viral não muda a sua fatura.", "Resposta com IA e transcrição de áudio são etapas que você coloca em qualquer fluxo.", "Servidor MCP: o Claude Code, o Codex ou o Cursor criam e validam fluxos para você."],
    switchSteps: (c) => [`Anote as palavras-chave e mensagens que você usa no ${c}.`, "Comece o teste do FlowNexa e conecte o Instagram pelo login da Meta.", "Monte cada fluxo no editor visual (ou peça ao Claude Code, pelo MCP, para rascunhar).", `Desligue a automação equivalente no ${c} antes de publicar no FlowNexa, para ninguém receber duas mensagens.`, "Teste com um comentário de outra conta e publique."],
    checked: (u) => `Dados do concorrente conferidos na página de preços da empresa (<a href="${u}" rel="nofollow noopener">fonte</a>) em 3 de dezembro de 2026.`,
    unknown: "Ver o site",
  },
  es: {
    forPath: (s) => `/es/para/${s}`, vsPath: (s) => `/es/vs/${s}`,
    nicheTitle: (n) => (`Automatización de Instagram para ${n} | FlowNexa`.length > 70 ? `Automatizar Instagram para ${n} | FlowNexa`.length > 70 ? `Automatizar Instagram para ${n}` : `Automatizar Instagram para ${n} | FlowNexa` : `Automatización de Instagram para ${n} | FlowNexa`),
    nicheH1: (n) => `Automatización de DMs de Instagram para ${n.toLowerCase()}`,
    nicheLead: (n) => `Responde cada comentario y DM en segundos, envía el enlace correcto y sigue la conversación — pensado para ${n.toLowerCase()}, con la API oficial de Meta.`,
    nicheDesc: (n, k) => `Comentario a DM para ${n.toLowerCase()}: comentan ${k} → DM con tu enlace al instante e IA. Desde US$ 14,90/mes, 7 días gratis.`,
    problem: "El problema", how: "Un flujo para copiar", sample: "Ejemplo de DM", kw: "Palabras clave que funcionan", tipsH: "Consejos antes de publicar", why: "Por qué FlowNexa",
    kwText: (k) => `Pide que comenten una palabra clara. Buenos puntos de partida: ${k.map((x) => `<strong>${x}</strong>`).join(", ")}. FlowNexa reconoce la palabra en minúsculas o dentro de un comentario más largo, y un flujo acepta varias palabras.`,
    whyList: ["Precio fijo: US$ 14,90/mes por 10.000 mensajes, sin cobro por contacto cuando una publicación se vuelve viral.", "Comentario a DM, respuestas a historias y DMs automáticos en el mismo flujo visual.", "Respuestas con IA y transcripción de notas de voz en el editor.", "API oficial de Meta e inicio de sesión de Meta: nunca compartes tu contraseña."],
    faqN: (n) => [[`¿Está permitido automatizar DMs para ${n.toLowerCase()}?`, "Sí, cuando funciona con la API oficial de Instagram y solo responde a quien comentó o te escribió. FlowNexa se conecta con el inicio de sesión de Meta y no pide tu contraseña."], ["¿Necesito una cuenta de empresa o de creador?", "Sí. La API de mensajería de Instagram funciona con cuentas profesionales (Empresa o Creador) conectadas con el inicio de sesión de Meta."], ["¿Qué pasa si una publicación se vuelve viral?", "Pro incluye 10.000 mensajes por mes calendario y Teams 20.000. No hay cobros automáticos por excedente ni por contacto."]],
    vsTitle: (c) => `FlowNexa vs ${c}: precios y funciones comparados (2026)`,
    vsH1: (c) => `FlowNexa vs ${c}`,
    vsLead: (c) => `Comparación honesta entre FlowNexa y ${c} para comentario a DM y automatización de mensajes: modelo de precio, funciones y cuándo conviene cada uno.`,
    vsDesc: (c) => `FlowNexa vs ${c}: precios revisados el 3/12/2026, comentario a DM, IA, historias y cuál elegir. FlowNexa cuesta US$ 14,90/mes fijo, sin cobro por contacto.`,
    vsAnswer: (c, m) => `FlowNexa cuesta US$ 14,90/mes fijo (10.000 mensajes, sin cobro por contacto, con respuestas por IA y transcripción de audios). ${c} ${m}. Elige FlowNexa por un precio predecible; elige ${c} por las fortalezas que listamos abajo.`,
    head: ["", "FlowNexa", null], rowsL: ["Modelo de precio", "Opción gratis", "Planes de pago", "Comentario a DM", "Respuestas a historias y DMs", "Respuestas con IA", "Transcripción de audios", "Facebook Messenger", "MCP (Claude Code, Codex, Cursor)", "Moneda de cobro"],
    fnx: ["Precio mensual fijo, sin cobro por contacto", "7 días gratis", `Pro US$ ${PRICES.usd.pro}/mes (1 cuenta, 10.000 mensajes) · Teams US$ ${PRICES.usd.teams}/mes (2 cuentas, 20.000)`, "Sí", "Sí", "Sí, en el editor de flujos", "Sí (Instagram)", "Sí", "Sí", "USD"],
    whereStrong: (c) => `Dónde ${c} es fuerte`, whereFnx: "Dónde FlowNexa es diferente", whenPick: "¿Cuál elegir?", switchH: (c) => `Cómo pasar de ${c} a FlowNexa`,
    fnxDiff: ["Precio fijo: un Reel viral no cambia tu factura.", "Respuestas con IA y transcripción de audios son pasos que agregas a cualquier flujo.", "Servidor MCP: Claude Code, Codex o Cursor crean y validan flujos por ti.", "Mismo flujo para Instagram y Facebook Messenger."],
    switchSteps: (c) => [`Anota las palabras clave y mensajes que usas en ${c}.`, "Empieza la prueba de FlowNexa y conecta Instagram con el inicio de sesión de Meta.", "Arma cada flujo en el editor visual (o pídele a Claude Code, vía MCP, que lo redacte).", `Apaga la automatización equivalente en ${c} antes de publicar en FlowNexa, para que nadie reciba dos DMs.`, "Prueba con un comentario desde otra cuenta y publica."],
    checked: (u) => `Datos del competidor revisados en su página de precios (<a href="${u}" rel="nofollow noopener">fuente</a>) el 3 de diciembre de 2026.`,
    unknown: "Ver su sitio",
  },
};

// Feature cells for competitors: only what their public pages state; otherwise "see their site".
const RIVAL_CELLS = {
  manychat: { comment: true, story: true, ai: "paid add-on", voice: null, messenger: true, mcp: null },
  instantdm: { comment: true, story: true, ai: "bring your own AI key", voice: null, messenger: null, mcp: "yes" },
  linkdm: { comment: true, story: null, ai: null, voice: null, messenger: true, mcp: null },
  inro: { comment: true, story: true, ai: "AI agent (credits)", voice: null, messenger: null, mcp: null },
  chatfuel: { comment: true, story: null, ai: "usage-based AI credits", voice: "yes (per message fee)", messenger: true, mcp: "Claude/ChatGPT skills" },
  superprofile: { comment: true, story: "paid plan", ai: null, voice: null, messenger: true, mcp: "yes" },
};
const YES = { en: "Yes", pt: "Sim", es: "Sí" };
const TR = {
  "paid add-on": { en: "Paid add-on", pt: "Complemento pago", es: "Complemento de pago" },
  "bring your own AI key": { en: "With your own AI key", pt: "Com sua própria chave de IA", es: "Con tu propia clave de IA" },
  "AI agent (credits)": { en: "AI agent (credits)", pt: "Agente de IA (créditos)", es: "Agente de IA (créditos)" },
  "usage-based AI credits": { en: "Usage-based AI credits", pt: "Créditos de IA por uso", es: "Créditos de IA por uso" },
  "yes (per message fee)": { en: "Yes (per-message fee)", pt: "Sim (cobrado por mensagem)", es: "Sí (cobro por mensaje)" },
  "Claude/ChatGPT skills": { en: "Claude/ChatGPT skills", pt: "Skills para Claude/ChatGPT", es: "Skills para Claude/ChatGPT" },
  "paid plan": { en: "Paid plan", pt: "Plano pago", es: "Plan de pago" },
  yes: YES,
};
const cell = (v, lang) => v === true ? YES[lang] : v ? (TR[v] ? TR[v][lang] : v) : P[lang].unknown;

export function comparisonTable(lang, ids) {
  const p = P[lang];
  const head = [lang === "en" ? "" : "", "FlowNexa", ...ids.map((i) => COMPETITORS[i].name)];
  const rows = p.rowsL.map((label, r) => {
    const vals = ids.map((id) => {
      const c = COMPETITORS[id], f = RIVAL_CELLS[id];
      const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
      return [cap(c.model[lang]), c.free[lang], c.paid[lang], cell(f.comment, lang), cell(f.story, lang), cell(f.ai, lang), cell(f.voice, lang), cell(f.messenger, lang), cell(f.mcp, lang), c.currency][r];
    });
    return [`<strong>${label}</strong>`, p.fnx[r], ...vals];
  });
  return table(head, rows);
}

export function nichePages(lang) {
  const p = P[lang];
  return NICHES.map((n) => {
    const name = n.name[lang];
    return {
      lang, type: "for", key: "for-" + n.id, path: p.forPath(n.slug[lang]), nav: name,
      title: p.nicheTitle(name.split(" (")[0]), description: p.nicheDesc(name.split(" (")[0], n.keywords[lang][0]),
      kicker: lang === "en" ? "Who it's for" : lang === "pt" ? "Para quem é" : "Para quién",
      h1: p.nicheH1(name), lead: p.nicheLead(name.split(" (")[0]),
      sections: [
        { h2: p.problem, html: `<p>${n.pain[lang]}</p>` },
        { h2: p.how, html: flow(n.flow[lang]) },
        { h2: p.sample, html: dm("Direct · FlowNexa", n.dm[lang]) },
        { h2: p.kw, html: `<p>${p.kwText(n.keywords[lang])}</p>` },
        { h2: p.tipsH, html: li(n.tips[lang]) },
        { h2: p.why, html: li(p.whyList) },
      ],
      faq: p.faqN(name.split(" (")[0]),
    };
  });
}

export function vsPages(lang) {
  const p = P[lang];
  return Object.keys(RIVALS).map((id) => {
    const c = COMPETITORS[id], r = RIVALS[id];
    const name = c.name;
    const modelPhrase = lang === "en" ? `${c.model.en} (${c.paid.en})` : lang === "pt" ? `${c.model.pt} (${c.paid.pt})` : `${c.model.es} (${c.paid.es})`;
    return {
      lang, type: "vs", key: "vs-" + id, path: p.vsPath(id), nav: `FlowNexa vs ${name}`.replace("vs", lang === "pt" ? "x" : "vs"),
      title: p.vsTitle(name), description: p.vsDesc(name), kicker: lang === "pt" ? "Comparação" : lang === "es" ? "Comparación" : "Comparison",
      h1: p.vsH1(name), lead: p.vsLead(name), answer: p.vsAnswer(name, modelPhrase),
      sections: [
        { h2: lang === "en" ? "Side-by-side" : lang === "pt" ? "Lado a lado" : "Lado a lado", html: comparisonTable(lang, [id]) + `<p style="font-size:14px;color:#57526a">${p.checked(c.url)} ${c.note ? c.note[lang] : ""}</p>` },
        { h2: p.whereStrong(name), html: `<p>${r.strong[lang]}</p>` },
        { h2: p.whereFnx, html: li(p.fnxDiff) },
        { h2: p.whenPick, html: `<p>${r.pick[lang]} ${lang === "en" ? "Choose FlowNexa if you want a flat, predictable bill, AI replies and voice-note transcription in the same flow, and the option to let Claude Code or Codex build flows through MCP." : lang === "pt" ? "Escolha o FlowNexa se quiser fatura fixa em reais, IA e transcrição de áudio no mesmo fluxo e a opção de deixar o Claude Code ou o Codex montarem fluxos pelo MCP." : "Elige FlowNexa si quieres una factura fija y predecible, IA y transcripción de audios en el mismo flujo, y la opción de que Claude Code o Codex armen flujos vía MCP."}</p>` },
        { h2: p.switchH(name), html: flow(p.switchSteps(name)) },
      ],
      faq: vsFaq(lang, name, id),
      related: [],
    };
  });
}

function vsFaq(lang, name, id) {
  const c = COMPETITORS[id];
  if (lang === "en") return [[`Is FlowNexa cheaper than ${name}?`, `It depends on your volume. FlowNexa is a flat $14.90/month for 10,000 messages. ${name}: ${c.paid.en}. ${c.free.en}.`], [`Can I use FlowNexa and ${name} at the same time?`, "Technically yes, but don't run both on the same keyword or post, or people will receive two DMs."], ["Does FlowNexa need my Instagram password?", "No. You connect through Meta's official login and can disconnect at any time."]];
  if (lang === "pt") return [[`O FlowNexa é mais barato que o ${name}?`, `Depende do volume. O FlowNexa custa R$ 79,90/mês fixo, cobrado em reais, com 10.000 mensagens. ${name}: ${c.paid.pt}. ${c.free.pt}.`], [`Posso usar FlowNexa e ${name} ao mesmo tempo?`, "Tecnicamente sim, mas não use os dois na mesma palavra ou no mesmo post, senão a pessoa recebe duas mensagens."], ["O FlowNexa pede a senha do Instagram?", "Não. A conexão é pelo login oficial da Meta e você pode desconectar quando quiser."]];
  return [[`¿FlowNexa es más barato que ${name}?`, `Depende de tu volumen. FlowNexa cuesta US$ 14,90/mes fijo por 10.000 mensajes. ${name}: ${c.paid.es}. ${c.free.es}.`], [`¿Puedo usar FlowNexa y ${name} a la vez?`, "Técnicamente sí, pero no uses ambos en la misma palabra clave o publicación, o la persona recibirá dos DMs."], ["¿FlowNexa pide mi contraseña de Instagram?", "No. Te conectas con el inicio de sesión oficial de Meta y puedes desconectar cuando quieras."]];
}

export function countryPages(lang) {
  if (lang === "en") return COUNTRIES.en.map((c) => ({
    lang, type: "country", key: null, path: `/en/${c.slug}`, nav: `Instagram DM automation in ${c.short}`,
    alternates: [{ hreflang: c.hreflang, path: `/en/${c.slug}`, lang: "en" }, { hreflang: "x-default", path: `/en/${c.slug}`, lang: "en" }],
    title: `Instagram DM Automation in ${c.short === "US" ? "the US" : c.short === "UK" ? "the UK" : c.short} | FlowNexa`,
    description: `Instagram comment-to-DM and auto-replies for businesses in ${c.name}: Meta's official API, AI replies, ${c.price.split(" (")[0]}/month flat. 7-day free trial.`.slice(0, 165),
    kicker: c.short, h1: `Instagram DM automation for businesses in ${c.name}`,
    lead: `Reply to every comment and DM automatically, send links and prices in seconds, and stay on the right side of Instagram's rules — for small businesses, creators and agencies in ${c.name}.`,
    answer: `FlowNexa automates Instagram comment-to-DM, story replies and DM auto-replies on Meta's official API for ${c.price} a month, billed in ${c.currency}, with a 7-day free trial.`,
    sections: [
      { h2: `What ${c.short === "US" || c.short === "UK" ? "businesses in the " + c.short : "businesses in " + c.short} use it for`, html: `<p>A few flows you could build this week:</p>` + li(c.examples.map((e) => e[0].toUpperCase() + e.slice(1) + ".")) },
      { h2: "Pricing in your currency", html: `<p>FlowNexa Pro is ${c.price}. Teams (2 Instagram accounts, 20,000 messages) is $34.90 USD a month. There are no per-contact fees and no automatic overage charges, so a viral post doesn't change your bill.</p>` },
      { h2: "Rules worth knowing", html: `<p>${c.law} FlowNexa only messages people who commented on your post, replied to your story or sent you a DM, inside the messaging window Instagram allows.</p><p style="font-size:14px;color:#57526a">This is general information, not legal advice.</p>` },
      { h2: "Seasonal campaigns without staying up late", html: `<p>${c.tz}</p>` },
      { h2: "How to start", html: flow(["Start the 7-day trial at flownex.online.", "Connect your Instagram professional account with Meta login.", "Pick a template (comment-to-DM, story reply or DM auto-reply) and edit the messages.", "Comment from a second account to test, then publish."]) },
    ],
    faq: [["Does FlowNexa work with my Instagram account?", "It works with Instagram professional accounts (Business or Creator) connected through Meta login."], [`Can I pay in my local currency?`, `Plans are billed in ${c.currency}. Your card issuer handles the conversion.`], ["Is there a free plan?", "There is a 7-day free trial on every plan. You can cancel from your dashboard before day 8 and you won't be charged."]],
    related: ["/en/instagram-dm-automation", "/en/comment-to-dm", "/en/pricing", "/en/manychat-alternative", "/en/best-instagram-dm-automation-tools"],
  }));
  if (lang === "es") return COUNTRIES.es.map((c) => ({
    lang, type: "country", key: null, path: `/es/${c.slug}`, nav: `Automatizar Instagram en ${c.name}`,
    alternates: [{ hreflang: c.hreflang, path: `/es/${c.slug}`, lang: "es" }, { hreflang: "x-default", path: `/es/${c.slug}`, lang: "es" }],
    title: `Automatizar Instagram en ${c.name}: DMs y comentarios | FlowNexa`,
    description: `Respuestas automáticas y comentario a DM para negocios en ${c.name}, con la API oficial de Meta e IA. ${c.price.split(" (")[0]}. Prueba 7 días gratis.`.slice(0, 165),
    kicker: c.name, h1: `Automatización de Instagram para negocios en ${c.name}`,
    lead: `Responde cada comentario y DM automáticamente, envía enlaces y precios en segundos y cumple las reglas de Instagram — para pymes, creadores y agencias de ${c.name}.`,
    answer: `FlowNexa automatiza comentario a DM, respuestas a historias y DMs con la API oficial de Meta por ${c.price}, con 7 días de prueba gratis.`,
    sections: [
      { h2: `Ejemplos en ${c.name}`, html: `<p>Algunos flujos que podrías armar esta semana:</p>` + li(c.examples.map((e) => e[0].toUpperCase() + e.slice(1) + ".")) },
      { h2: "Precio y moneda", html: `<p>FlowNexa Pro cuesta ${c.price}. Teams (2 cuentas, 20.000 mensajes) cuesta US$ 34,90 al mes. No hay cobro por contacto ni cargos automáticos por excedente, así que una publicación viral no cambia tu factura. El panel está en inglés y portugués; estas guías están en español.</p>` },
      { h2: "Reglas que conviene conocer", html: `<p>${c.law} FlowNexa solo escribe a quien comentó tu publicación, respondió tu historia o te envió un DM, dentro de la ventana de mensajes que permite Instagram.</p><p style="font-size:14px;color:#57526a">Información general, no asesoría legal.</p>` },
      { h2: `Campañas de ${c.season}`, html: `<p>Con los caminos por calendario, el mensaje cambia solo en las fechas que elijas: activas la oferta de ${c.season} el día que empieza y se apaga cuando termina.</p>` },
      { h2: "Cómo empezar", html: flow(["Empieza la prueba de 7 días en flownex.online.", "Conecta tu cuenta profesional de Instagram con el inicio de sesión de Meta.", "Elige una plantilla (comentario a DM, respuesta a historia o DM automático) y edita los mensajes.", "Comenta desde otra cuenta para probar y publica."]) },
    ],
    faq: [["¿Funciona con mi cuenta de Instagram?", "Funciona con cuentas profesionales (Empresa o Creador) conectadas con el inicio de sesión de Meta."], ["¿Puedo pagar en moneda local?", "Los planes se cobran en dólares (USD); tu banco hace la conversión."], ["¿Hay plan gratis?", "Hay 7 días de prueba gratis en todos los planes. Puedes cancelar desde tu panel antes del día 8 y no se cobra nada."]],
    related: ["/es/automatizar-instagram", "/es/comentario-a-dm", "/es/precios", "/es/alternativa-a-manychat", "/es/respuestas-automaticas-instagram"],
  }));
  return [];
}
