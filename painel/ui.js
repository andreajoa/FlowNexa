// Owner dashboard UI. DASH_JS is the source of `client` below (never executed inside the Worker).
const STYLE = `
:root{--bg:#f9fafc;--grid:#dfe5ee;--card:#ffffff;--ink:#0d1b2a;--ink2:#46566b;--muted:#7a889b;--line:#e3e8ef;--bar:#1f8f5f;--bar2:#9fd9bb;--accent:#0f766e;--good:#167a46;--warn:#b45309;--bad:#b42318;--chip:#eef3f8;--shadow:0 1px 2px rgba(13,27,42,.06),0 4px 14px rgba(13,27,42,.05)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#0c121a;--grid:#17212d;--card:#111a25;--ink:#e8eef5;--ink2:#b3c0cf;--muted:#8394a8;--line:#223041;--bar:#4cc38a;--bar2:#24573f;--accent:#5eead4;--good:#4ade80;--warn:#fbbf24;--bad:#f87171;--chip:#1a2533;--shadow:none}}
:root[data-theme=dark]{--bg:#0c121a;--grid:#17212d;--card:#111a25;--ink:#e8eef5;--ink2:#b3c0cf;--muted:#8394a8;--line:#223041;--bar:#4cc38a;--bar2:#24573f;--accent:#5eead4;--good:#4ade80;--warn:#fbbf24;--bad:#f87171;--chip:#1a2533;--shadow:none}
*{box-sizing:border-box}html,body{margin:0}
body{background-color:var(--bg);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:40px 40px;color:var(--ink);font:14px/1.45 Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--accent)}button,select,input{font:inherit;color:inherit}
.num{font-variant-numeric:tabular-nums}
`;

export const LOGIN_HTML = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Painel FlowNexa</title><style>${STYLE}
.box{max-width:380px;margin:12vh auto 0;padding:28px;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow)}
h1{font-size:20px;margin:0 0 4px}p{color:var(--ink2);margin:0 0 18px}label{display:block;font-weight:600;margin-bottom:6px}
input{width:100%;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}button{margin-top:14px;width:100%;padding:11px;border:0;border-radius:10px;background:var(--ink);color:var(--card);font-weight:700;cursor:pointer}
.err{color:var(--bad);margin-top:12px;min-height:1em}</style></head><body><main class="box"><h1>Painel do dono · FlowNexa</h1><p>Visitas, origens, cliques, cadastros e fluxos.</p>
<form method="post" action="/dashboard/login"><label for="pw">Senha</label><input id="pw" name="password" type="password" autocomplete="current-password" required autofocus><button type="submit">Entrar</button></form><div class="err"><!--ERR--></div></main></body></html>`;

export const DASH_HTML = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Painel FlowNexa</title><style>${STYLE}
.top{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--card) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.bar{max-width:1280px;margin:0 auto;padding:10px 16px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.brand{font-weight:800;font-size:16px;margin-right:auto}.brand small{font-weight:500;color:var(--muted);margin-left:6px}
.seg{display:flex;border:1px solid var(--line);border-radius:10px;overflow-x:auto;max-width:100%;scrollbar-width:none;background:var(--card)}.seg button{flex:none}.seg button{border:0;background:transparent;padding:6px 10px;cursor:pointer;color:var(--ink2)}.seg button[aria-pressed=true]{background:var(--ink);color:var(--card)}
.ghost{border:1px solid var(--line);background:var(--card);border-radius:10px;padding:6px 10px;cursor:pointer;color:var(--ink2);text-decoration:none}
.tabs{max-width:1280px;margin:0 auto;padding:0 16px;display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}.tabs button{border:0;background:transparent;padding:9px 12px;cursor:pointer;color:var(--ink2);border-bottom:2px solid transparent;white-space:nowrap}.tabs button[aria-selected=true]{color:var(--ink);border-color:var(--ink);font-weight:700}
main{max-width:1280px;margin:0 auto;padding:18px 16px 60px}
.grid{display:grid;gap:14px}.g4{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.g2{grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;box-shadow:var(--shadow);min-width:0}
.card h2{font-size:14px;margin:0 0 12px;display:flex;justify-content:space-between;gap:8px;align-items:baseline}.card h2 span{font-weight:500;color:var(--muted);font-size:12px}
.kpi .v{font-size:28px;font-weight:800;letter-spacing:-.02em}.kpi .l{color:var(--ink2);font-size:13px}.kpi .d{font-size:12px;color:var(--muted);margin-top:2px}.up{color:var(--good)}.down{color:var(--bad)}
.rows{display:flex;flex-direction:column;gap:6px}.row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;position:relative;padding:4px 6px;border-radius:6px}
.row .fill{position:absolute;inset:0 auto 0 0;background:var(--bar2);border-radius:4px;opacity:.55;pointer-events:none}.row .t{position:relative;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.row .n{position:relative;font-weight:700}
.row:hover .fill{opacity:.85}
table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:8px 8px;border-bottom:1px solid var(--line);vertical-align:top}th{color:var(--muted);font-weight:600;font-size:12px;position:sticky;top:0;background:var(--card)}
td.r,th.r{text-align:right}.scroll{overflow:auto;max-height:620px}tr.click{cursor:pointer}tr.click:hover td{background:var(--chip)}
.chip{display:inline-block;padding:1px 8px;border-radius:999px;background:var(--chip);color:var(--ink2);font-size:12px;margin:1px 2px 1px 0;white-space:nowrap}
.chip.good{color:var(--good)}.chip.warn{color:var(--warn)}.chip.bad{color:var(--bad)}
.ins{display:flex;gap:10px;padding:10px 12px;border-radius:10px;background:var(--chip);margin-bottom:8px}.ins b{flex:none}
.chart{width:100%;height:auto;display:block;overflow:visible}.chart text{fill:var(--muted);font-size:11px}.chart .gl{stroke:var(--line)}.chart rect.m{fill:var(--bar)}.chart rect.hit{fill:transparent}.chart rect.hit:hover+rect.m,.chart g:hover rect.m{opacity:.75}
#tip{position:fixed;pointer-events:none;background:var(--ink);color:var(--card);padding:6px 9px;border-radius:8px;font-size:12px;z-index:50;display:none;max-width:280px}
.muted{color:var(--muted)}.small{font-size:12px}.empty{color:var(--muted);padding:18px 4px}
.funnel .row{grid-template-columns:minmax(0,1fr) auto auto}.funnel .p{position:relative;color:var(--muted);font-size:12px;min-width:56px;text-align:right}
dialog{border:1px solid var(--line);border-radius:14px;padding:0;width:min(900px,94vw);max-height:88vh;background:var(--card);color:var(--ink)}dialog::backdrop{background:rgba(5,10,16,.5)}
.dh{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid var(--line);position:sticky;top:0;background:var(--card)}.db{padding:14px 16px;overflow:auto;max-height:calc(88vh - 60px)}
.ev{border-left:2px solid var(--line);padding:6px 0 10px 12px;margin-left:6px;position:relative}.ev:before{content:"";position:absolute;left:-6px;top:10px;width:10px;height:10px;border-radius:50%;background:var(--bar)}.ev.auth:before{background:var(--warn)}
.search{padding:6px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card);min-width:180px}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--good);margin-right:6px;animation:p 1.6s infinite}@keyframes p{50%{opacity:.35}}
@media (max-width:640px){.kpi .v{font-size:22px}.brand small{display:none}.brand{flex-basis:100%}.seg button{padding:6px 8px}.card{padding:12px}}
html{overflow-x:clip}
</style></head><body>
<header class="top"><div class="bar"><div class="brand">FlowNexa <small>painel do dono</small></div>
<div class="seg" id="range"><button data-d="1">Hoje</button><button data-d="7">7 dias</button><button data-d="30" aria-pressed="true">30 dias</button><button data-d="90">90 dias</button><button data-d="365">1 ano</button></div>
<button class="ghost" id="refresh" title="Atualizar agora">Atualizar</button><button class="ghost" id="theme" title="Claro/escuro">◐</button><a class="ghost" href="/dashboard/logout">Sair</a></div>
<nav class="tabs" id="tabs" role="tablist"></nav></header>
<main id="view"><p class="empty">Carregando…</p></main><div id="tip"></div>
<dialog id="dlg"><div class="dh"><strong id="dlgT"></strong><button class="ghost" id="dlgX">Fechar</button></div><div class="db" id="dlgB"></div></dialog>
<script src="/dashboard/app.js" defer></script></body></html>`;

function client() {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const nf = new Intl.NumberFormat("pt-BR");
  const n = (v) => nf.format(v || 0);
  const dur = (s) => { s = Math.round(s || 0); return s >= 3600 ? Math.floor(s / 3600) + " h " + Math.floor(s % 3600 / 60) + " min" : s >= 60 ? Math.floor(s / 60) + " min " + (s % 60) + " s" : s + " s"; };
  const when = (ms) => ms ? new Date(ms).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" }) : "—";
  const ago = (ms) => { const s = Math.round((Date.now() - ms) / 1000); return s < 60 ? "agora" : s < 3600 ? Math.floor(s / 60) + " min atrás" : s < 86400 ? Math.floor(s / 3600) + " h atrás" : Math.floor(s / 86400) + " d atrás"; };
  const place = (o) => [o.city, o.region, o.country].filter((x) => x && x !== "?").join(", ") || "—";
  const flag = (cc) => cc && /^[A-Z]{2}$/.test(cc) ? String.fromCodePoint(...[...cc].map((c) => 127397 + c.charCodeAt(0))) + " " : "";
  const TRIG = { comment_keyword: "Comentário com palavra", comment_any: "Qualquer comentário", dm_keyword: "Direct com palavra", dm_any: "Qualquer Direct", story_reply: "Resposta a story", story_mention: "Menção em story", conversation: "Conversa (nós)" };
  const TABS = [["geral", "Visão geral"], ["vivo", "Ao vivo"], ["origens", "Origens"], ["paginas", "Páginas"], ["cliques", "Onde clicaram"], ["lugares", "Lugares e aparelhos"], ["cadastros", "Cadastros"], ["fluxos", "Fluxos criados"], ["atividade", "Atividade"], ["espera", "Lista de espera"]];
  let days = 30, tab = "geral", data = null, timer = null;
  try { days = Number(localStorage.getItem("fx_days")) || 30; tab = localStorage.getItem("fx_tab") || "geral"; const th = localStorage.getItem("fx_theme"); if (th) document.documentElement.dataset.theme = th; } catch {}
  if (!TABS.some((t) => t[0] === tab)) tab = "geral";

  const tip = $("#tip");
  document.addEventListener("mousemove", (e) => { const t = e.target.closest && e.target.closest("[data-tip]"); if (!t) { tip.style.display = "none"; return; } tip.innerHTML = t.getAttribute("data-tip"); tip.style.display = "block"; const w = tip.offsetWidth; tip.style.left = Math.min(innerWidth - w - 8, e.clientX + 12) + "px"; tip.style.top = (e.clientY + 14) + "px"; });

  $("#tabs").innerHTML = TABS.map(([k, l]) => `<button role="tab" data-t="${k}" aria-selected="${k === tab}">${l}</button>`).join("");
  $("#tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; tab = b.dataset.t; try { localStorage.setItem("fx_tab", tab); } catch {} for (const x of $("#tabs").children) x.setAttribute("aria-selected", x === b); render(); schedule(); });
  for (const b of $("#range").children) b.setAttribute("aria-pressed", Number(b.dataset.d) === days);
  $("#range").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; days = Number(b.dataset.d); try { localStorage.setItem("fx_days", days); } catch {} for (const x of $("#range").children) x.setAttribute("aria-pressed", x === b); load(); });
  $("#refresh").onclick = () => load();
  $("#theme").onclick = () => { const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); const nx = cur === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = nx; try { localStorage.setItem("fx_theme", nx); } catch {} };
  $("#dlgX").onclick = () => $("#dlg").close();

  async function load() {
    try {
      const r = await fetch("/api/dashboard/data?days=" + days, { credentials: "same-origin" });
      if (r.status === 401) { location.reload(); return; }
      const j = await r.json(); if (!r.ok) throw new Error(j.error || r.status);
      data = j; render();
    } catch (err) { $("#view").innerHTML = `<div class="card"><b>Não consegui carregar o painel.</b><p class="muted">${esc(err.message)}</p></div>`; }
  }
  function schedule() { clearInterval(timer); timer = setInterval(load, tab === "vivo" ? 15000 : 60000); }

  // ---------- building blocks ----------
  const card = (title, body, note = "") => `<section class="card"><h2>${title}${note ? `<span>${note}</span>` : ""}</h2>${body}</section>`;
  const empty = (t = "Sem dados neste período.") => `<p class="empty">${t}</p>`;
  function list(rows, label, value, opts = {}) {
    if (!rows || !rows.length) return empty();
    const max = Math.max(...rows.map((r) => r[value] || 0), 1);
    return `<div class="rows">${rows.slice(0, opts.limit || 12).map((r) => `<div class="row" data-tip="${esc(r[label])}: <b>${n(r[value])}</b> ${opts.unit || "visitantes"}${opts.extra ? " · " + esc(opts.extra(r)) : ""}"><div class="fill" style="width:${(r[value] || 0) / max * 100}%"></div><div class="t">${opts.fmt ? opts.fmt(r) : esc(r[label])}</div><div class="n num">${n(r[value])}</div></div>`).join("")}</div>`;
  }
  function bars(series, key, unit, h = 150) {
    if (!series.length) return empty();
    const W = 720, H = h, pl = 30, pb = 20, pt = 8, max = Math.max(...series.map((s) => s[key]), 1);
    const step = (W - pl) / series.length, bw = Math.max(1, Math.min(28, step - 2));
    const ticks = [0, Math.ceil(max / 2), max].filter((v, i, a) => a.indexOf(v) === i);
    const y = (v) => H - pb - (v / max) * (H - pb - pt);
    const lab = (s) => new Date(s.day).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit" });
    const every = Math.ceil(series.length / 10);
    let g = ticks.map((t) => `<line class="gl" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text x="${pl - 6}" y="${y(t) + 4}" text-anchor="end">${n(t)}</text>`).join("");
    g += series.map((s, i) => { const x = pl + i * step + (step - bw) / 2, v = s[key], top = y(v), hh = Math.max(0, H - pb - top);
      return `<g data-tip="${lab(s)}: <b>${n(v)}</b> ${unit}"><rect class="hit" x="${pl + i * step}" y="${pt}" width="${step}" height="${H - pb - pt}"/>${v ? `<rect class="m" x="${x}" y="${top}" width="${bw}" height="${hh}" rx="${Math.min(3, bw / 2)}"/>` : ""}${i % every === 0 ? `<text x="${x + bw / 2}" y="${H - 5}" text-anchor="middle">${lab(s)}</text>` : ""}</g>`; }).join("");
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${unit} por dia">${g}</svg>`;
  }
  const table = (cols, rows, opts = {}) => rows && rows.length ? `<div class="scroll"><table><thead><tr>${cols.map((c) => `<th class="${c.r ? "r" : ""}">${c.h}</th>`).join("")}</tr></thead><tbody>${rows.map((r, i) => `<tr${opts.click ? ` class="click" data-i="${i}"` : ""}>${cols.map((c) => `<td class="${c.r ? "r num" : ""}">${c.f(r)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : empty(opts.empty);
  const kpi = (l, v, d = "") => `<div class="card kpi"><div class="l">${l}</div><div class="v num">${v}</div>${d ? `<div class="d">${d}</div>` : ""}</div>`;
  const delta = (cur, prev) => { if (!prev) return "sem período anterior para comparar"; const p = Math.round((cur - prev) / prev * 100); return `<span class="${p >= 0 ? "up" : "down"}">${p >= 0 ? "▲" : "▼"} ${Math.abs(p)}%</span> vs período anterior`; };
  const statusChip = (s) => `<span class="chip ${s === "Pagante" ? "good" : s === "Teste acabou, não pagou" || s === "Pagamento atrasado" ? "bad" : s === "Em teste grátis" ? "warn" : ""}">${esc(s)}</span>`;

  // ---------- views ----------
  const V = {};
  V.geral = (d) => {
    const k = d.kpi;
    const since = k.tracking_since ? `Rastreio de visitas ativo desde ${when(k.tracking_since)}.` : "O rastreio de visitas começa agora; cadastros e fluxos já trazem todo o histórico.";
    return (d.warning ? `<div class="ins" style="border:1px solid var(--warn)"><b>⚠️</b><div>${esc(d.warning)}</div></div>` : "") + `<p class="muted small">${since} Período: ${d.days === 1 ? "hoje (últimas 24 h)" : "últimos " + d.days + " dias"} · atualizado ${when(d.generated_at)}.</p>
    <div class="grid g4">${kpi("Visitantes únicos", n(k.visitors), delta(k.visitors, k.prev_visitors))}${kpi("Páginas vistas", n(k.views), delta(k.views, k.prev_views))}${kpi("Tempo médio por visita", dur(k.avg_dur), k.pages_per_session + " página(s) por visita")}${kpi("Saída rápida", k.bounce + "%", "1 página e menos de 10 s")}
    ${kpi("Novos cadastros", n(k.signups), n(k.signups_all) + " clientes no total (sem seus perfis)")}${kpi("Fluxos criados", n(k.flows_new), n(k.flows_live) + " publicados de " + n(k.flows_total))}${kpi("Pagantes", n(k.paying), n(k.trial) + " em teste grátis agora")}${kpi("Mensagens enviadas pelos fluxos", n(k.sent), k.failed ? `<span class="down">${n(k.failed)} falharam</span>` : "nenhuma falha")}</div>
    <div class="grid g2" style="margin-top:14px">${card("O que fazer agora", d.insights.map((i) => `<div class="ins"><b>${i.level === "warn" ? "⚠️" : i.level === "good" ? "✅" : "💡"}</b><div>${esc(i.text)}</div></div>`).join("") || empty())}
    ${card("Funil do período", funnel(d.funnel), "cada etapa vs a anterior")}</div>
    <div class="grid g2" style="margin-top:14px">${card("Visitantes por dia", bars(d.series, "visitors", "visitantes"))}${card("Cadastros por dia", bars(d.series, "signups", "cadastros", 110))}
    ${card("Fluxos criados por dia", bars(d.series, "flows", "fluxos", 110))}${card("Mensagens enviadas pelos fluxos por dia", bars(d.series, "sent", "mensagens", 110))}</div>
    <div class="grid g2" style="margin-top:14px">${card("De onde vieram", list(d.channels, "name", "visitors"))}${card("Páginas mais vistas", list(d.pages, "name", "views", { unit: "visualizações" }))}</div>`;
  };
  function funnel(f) {
    const max = Math.max(f[0] ? f[0].n : 0, 1);
    return `<div class="rows funnel">${f.map((s, i) => { const prev = i ? f[i - 1].n : 0, pct = i && prev && s.n <= prev ? Math.round(s.n / prev * 100) + "%" : ""; return `<div class="row" data-tip="${esc(s.step)}: <b>${n(s.n)}</b>${pct ? " · " + pct + " da etapa anterior" : ""}"><div class="fill" style="width:${Math.min(100, s.n / max * 100)}%"></div><div class="t">${esc(s.step)}</div><div class="n num">${n(s.n)}</div><div class="p">${pct}</div></div>`; }).join("")}</div><p class="muted small">Cadastros e etapas seguintes contam só contas novas no período, sem os seus próprios perfis.</p>`;
  }
  V.vivo = (d) => card(`<span><span class="dot"></span>${n(d.kpi.live)} pessoa(s) no site agora</span>`, table([
    { h: "Página", f: (r) => esc(r.path) }, { h: "Lugar", f: (r) => flag(r.country) + esc(place(r)) }, { h: "Origem", f: (r) => esc(r.channel) }, { h: "Aparelho", f: (r) => esc(r.device + " · " + r.browser) },
    { h: "Tempo", r: 1, f: (r) => dur(r.dur) }, { h: "Visto", r: 1, f: (r) => ago(r.updated_at) }], d.live, { click: true, empty: "Ninguém nos últimos 5 minutos." }), "últimos 5 min · atualiza a cada 15 s");
  V.origens = (d) => `<div class="grid g2">${card("Canais", list(d.channels, "name", "visitors", { limit: 30, extra: (r) => n(r.sessions) + " visitas" }), "visitantes por origem da visita")}${card("Sites que mandaram visitas", list(d.refs, "name", "visitors", { limit: 30 }))}
  ${card("Páginas de entrada", list(d.landings, "name", "sessions", { unit: "visitas", limit: 30 }), "primeira página da visita")}${card("Campanhas (UTM)", table([{ h: "Fonte", f: (r) => esc(r.source || "—") }, { h: "Meio", f: (r) => esc(r.medium || "—") }, { h: "Campanha", f: (r) => esc(r.campaign || "—") }, { h: "Visitantes", r: 1, f: (r) => n(r.visitors) }], d.utms, { empty: "Nenhum link com utm_ neste período. Use ?utm_source=instagram&utm_campaign=nome nos links da bio e dos anúncios." }))}</div>`;
  V.paginas = (d) => card("Todas as páginas", table([{ h: "Página", f: (r) => `<a href="${esc(r.name)}" target="_blank" rel="noopener">${esc(r.name)}</a>` }, { h: "Visualizações", r: 1, f: (r) => n(r.views) }, { h: "Visitantes", r: 1, f: (r) => n(r.visitors) },
    { h: "Tempo médio", r: 1, f: (r) => dur(r.avg_dur) }, { h: "Rolagem média", r: 1, f: (r) => (r.avg_scroll || 0) + "%" }, { h: "Saem em <10 s", r: 1, f: (r) => r.views ? Math.round(r.quick / r.views * 100) + "%" : "—" }], d.pages), "tempo e rolagem medidos com a aba visível");
  V.cliques = (d) => {
    const q = (V.cliques.q || "").toLowerCase();
    const rows = d.clicks.filter((c) => !q || (c.path + " " + c.label + " " + c.href).toLowerCase().includes(q));
    return card("Onde clicaram", `<input class="search" id="cq" placeholder="Filtrar por página ou botão" value="${esc(V.cliques.q || "")}"> <span class="muted small">Só o texto do botão/link é guardado — nunca o que a pessoa digita.</span><div style="height:10px"></div>` + table([
      { h: "Página", f: (r) => esc(r.path) }, { h: "Botão / link", f: (r) => `<b>${esc(r.label)}</b>` }, { h: "Leva para", f: (r) => esc(r.href || "—") }, { h: "Cliques", r: 1, f: (r) => n(r.n) },
      { h: "Altura na página", r: 1, f: (r) => r.y + "%" }, { h: "Após", r: 1, f: (r) => dur(r.s) }], rows.slice(0, 150)), "mais clicados primeiro");
  };
  V.lugares = (d) => `<div class="grid g2">${card("Países", list(d.countries, "name", "visitors", { fmt: (r) => flag(r.name) + esc(r.name), limit: 20 }))}${card("Cidades", list(d.cities.map((c) => ({ ...c, name: place(c) })), "name", "visitors", { fmt: (r) => flag(r.country) + esc(r.name), limit: 25 }))}
  ${card("Aparelho", list(d.devices, "name", "visitors"))}${card("Navegador / app", list(d.browsers, "name", "visitors"))}${card("Sistema", list(d.oses, "name", "visitors"))}${card("Idioma do navegador", list(d.langs, "name", "visitors"))}</div>`;
  V.cadastros = (d) => {
    const ppl = d.people.filter((p) => V.cadastros.own || !p.owner);
    const csv = `<button class="ghost" id="csv">Baixar CSV</button> <label class="small muted"><input type="checkbox" id="own" ${V.cadastros.own ? "checked" : ""}> mostrar meus perfis (isentos)</label>`;
    return card(`Cadastros (${n(ppl.length)})`, csv + `<div style="height:10px"></div>` + table([
      { h: "E-mail", f: (p) => `<b>${esc(p.email)}</b>${p.owner ? ' <span class="chip">seu</span>' : ""}<div class="small muted">${when(p.created_at)}${p.verified ? "" : ' · <span class="down">e-mail não confirmado</span>'}</div>` },
      { h: "Situação", f: (p) => statusChip(p.status) + (p.canceling ? ' <span class="chip bad">cancelando</span>' : "") },
      { h: "Veio de", f: (p) => p.first_touch ? esc(p.first_touch.channel) + `<div class="small muted">entrou por ${esc(p.first_touch.path)}</div>` : '<span class="muted">antes do rastreio</span>' },
      { h: "Lugar", f: (p) => flag(p.country) + esc(place(p)) },
      { h: "Perfis conectados", f: (p) => [...p.instagram.map((a) => `<span class="chip">@${esc(a.username)}</span>`), ...p.facebook.map((a) => `<span class="chip">FB ${esc(a.name)}</span>`)].join("") || '<span class="muted">nenhum</span>' },
      { h: "Fluxos", r: 1, f: (p) => `${n(p.flows)}<div class="small muted">${n(p.flows_live)} no ar</div>` },
      { h: "Mensagens", r: 1, f: (p) => n(p.sent.ok) + (p.sent.failed ? `<div class="small down">${n(p.sent.failed)} falhas</div>` : "") },
    ], ppl, { click: true, empty: "Nenhum cadastro ainda." }), "clique numa linha para ver a jornada");
  };
  V.fluxos = (d) => card(`Fluxos criados (${n(d.flows.length)})`, table([
    { h: "Fluxo", f: (f) => `<b>${esc(f.name)}</b><div class="small muted">${esc(TRIG[f.trigger] || f.trigger)}</div>` }, { h: "Canal", f: (f) => esc(f.channel) + `<div class="small muted">${esc(f.account)}</div>` },
    { h: "Situação", f: (f) => f.live ? '<span class="chip good">publicado</span>' : '<span class="chip">rascunho</span>' }, { h: "Dono", f: (f) => esc(f.email) + `<div class="small muted">${esc(f.workspace)}</div>` }, { h: "Criado", r: 1, f: (f) => when(f.created_at) }], d.flows), "todo o histórico");
  V.atividade = (d) => card("Últimos acontecimentos", table([
    { h: "Quando", f: (r) => when(r.created_at) }, { h: "O quê", f: (r) => r.kind === "register" ? `<span class="chip warn">cadastro</span> ${esc(r.email)}` : r.kind === "login" ? `<span class="chip">login</span> ${esc(r.email)}` : esc(r.path) },
    { h: "Origem", f: (r) => esc(r.channel || "—") }, { h: "Lugar", f: (r) => flag(r.country) + esc(place(r)) }, { h: "Aparelho", f: (r) => esc([r.device, r.browser].filter(Boolean).join(" · ")) },
    { h: "Tempo", r: 1, f: (r) => r.kind === "view" ? dur(r.dur) : "" }, { h: "Cliques", r: 1, f: (r) => r.kind === "view" ? n(r.clicks) : "" }], d.recent, { click: true }), "até 300 eventos · clique para ver o visitante");
  V.espera = (d) => card(`Lista de espera / acesso antecipado (${n(d.early.length)})`, table([
    { h: "E-mail", f: (r) => esc(r.email) }, { h: "Empresa", f: (r) => esc(r.company || "—") }, { h: "Função", f: (r) => esc(r.role || "—") }, { h: "Idioma", f: (r) => esc(r.locale || "—") },
    { h: "Situação", f: (r) => esc(r.status) }, { h: "Entrou", r: 1, f: (r) => when((r.created_at || 0) * (r.created_at < 1e12 ? 1000 : 1)) }], d.early));

  function render() {
    if (!data) return;
    $("#view").innerHTML = V[tab](data);
    const cq = $("#cq"); if (cq) { cq.oninput = () => { V.cliques.q = cq.value; const pos = cq.selectionStart; render(); const c2 = $("#cq"); c2.focus(); c2.setSelectionRange(pos, pos); }; }
    const own = $("#own"); if (own) own.onchange = () => { V.cadastros.own = own.checked; render(); };
    const csvB = $("#csv"); if (csvB) csvB.onclick = () => downloadCsv();
    $("#view").querySelectorAll("tr.click").forEach((tr) => tr.onclick = () => {
      const i = Number(tr.dataset.i);
      if (tab === "cadastros") { const p = data.people.filter((x) => V.cadastros.own || !x.owner)[i]; openJourney("Jornada de " + p.email, "email=" + encodeURIComponent(p.email), p); }
      else if (tab === "vivo") { const r = data.live[i]; openJourney("Visitante " + place(r), "vid=" + r.vid); }
      else if (tab === "atividade") { const r = data.recent[i]; openJourney(r.email ? "Jornada de " + r.email : "Visitante " + place(r), r.email ? "email=" + encodeURIComponent(r.email) : "vid=" + r.vid); }
    });
  }
  function downloadCsv() {
    const rows = [["email", "cadastro", "confirmado", "situacao", "origem", "pagina_entrada", "cidade", "estado", "pais", "instagram", "facebook", "fluxos", "fluxos_no_ar", "mensagens_enviadas"]];
    for (const p of data.people.filter((x) => V.cadastros.own || !x.owner)) rows.push([p.email, new Date(p.created_at).toISOString(), p.verified ? "sim" : "nao", p.status, p.first_touch ? p.first_touch.channel : "", p.first_touch ? p.first_touch.path : "", p.city || "", p.region || "", p.country || "", p.instagram.map((a) => "@" + a.username).join(" "), p.facebook.map((a) => a.name).join(" "), p.flows, p.flows_live, p.sent.ok]);
    const text = rows.map((r) => r.map((c) => '"' + String(c == null ? "" : c).replace(/"/g, '""') + '"').join(",")).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + text], { type: "text/csv;charset=utf-8" })); a.download = "flownexa-cadastros-" + new Date().toISOString().slice(0, 10) + ".csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  async function openJourney(title, qs, person) {
    $("#dlgT").textContent = title; $("#dlgB").innerHTML = '<p class="empty">Carregando…</p>'; $("#dlg").showModal();
    try {
      const r = await fetch("/api/dashboard/visitor?" + qs, { credentials: "same-origin" }); const j = await r.json(); if (!r.ok) throw new Error(j.error || r.status);
      const ev = j.events;
      const views = ev.filter((e) => e.kind === "view"), total = views.reduce((a, e) => a + (e.dur || 0), 0), sessions = new Set(views.map((e) => e.sid)).size;
      let head = `<div class="grid g4" style="margin-bottom:14px">${kpi("Páginas vistas", n(views.length))}${kpi("Visitas", n(sessions))}${kpi("Tempo total", dur(total))}${kpi("Cliques", n(views.reduce((a, e) => a + e.clicks.length, 0)))}</div>`;
      if (person) head += `<p class="small">${statusChip(person.status)} Conta criada em ${when(person.created_at)} · ${person.verified ? "e-mail confirmado" : '<span class="down">e-mail não confirmado</span>'} · ${n(person.flows)} fluxo(s), ${n(person.flows_live)} no ar · ${n(person.sent.ok)} mensagens enviadas</p>`;
      if (!ev.length) { $("#dlgB").innerHTML = head + empty(person ? "Essa pessoa se cadastrou antes do rastreio começar (ou em outro aparelho sem visita registrada)." : "Sem eventos."); return; }
      $("#dlgB").innerHTML = head + ev.map((e) => e.kind === "view"
        ? `<div class="ev"><b>${esc(e.path)}</b> <span class="muted small">${when(e.created_at)} · ${dur(e.dur)} · rolou ${e.scroll || 0}%</span><div class="small muted">${esc(e.channel || "")}${e.ref ? " · " + esc(e.ref) : ""}${e.utm_campaign ? " · campanha " + esc(e.utm_campaign) : ""} · ${flag(e.country)}${esc(place(e))} · ${esc([e.device, e.browser, e.os].filter(Boolean).join(" · "))}</div>${e.clicks.length ? `<div style="margin-top:4px">${e.clicks.map((c) => `<span class="chip" data-tip="após ${dur(c.s)} · ${c.y}% da página${c.h ? " · " + esc(c.h) : ""}">🖱 ${esc(c.l || c.h || c.k)}</span>`).join("")}</div>` : ""}</div>`
        : `<div class="ev auth"><b>${e.kind === "register" ? "Cadastro enviado" : "Login"}</b> <span class="muted small">${when(e.created_at)} · ${esc(e.email || "")} · ${flag(e.country)}${esc(place(e))}</span></div>`).join("");
    } catch (err) { $("#dlgB").innerHTML = `<p class="down">${esc(err.message)}</p>`; }
  }
  load(); schedule();
}

export const DASH_JS = "(" + client.toString() + ")();";
