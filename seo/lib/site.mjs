// FlowNexa — facts shared by every SEO/GEO page.
// Only verifiable product facts live here. Check the live product before changing a claim.
export const ORIGIN = "https://flownex.online";
export const UPDATED = "2026-12-03";

export const BRAND = {
  name: "FlowNexa",
  domain: "flownex.online",
  instagram: "https://www.instagram.com/flownexa.app/",
  email: "flownex@proton.me",
  logo: ORIGIN + "/assets/flownexa-icon.svg",
};

// Prices as shown on flownex.online (USD on /en, BRL on /). Monthly, founder pricing.
export const PRICES = {
  usd: { pro: "14.90", teams: "34.90", symbol: "$", code: "USD" },
  brl: { pro: "79,90", teams: "159,90", symbol: "R$", code: "BRL" },
};

export const LIMITS = { proAccounts: 1, teamsAccounts: 2, proMessages: "10,000", teamsMessages: "20,000", trialDays: 7 };

// Competitor facts — each one checked on the vendor's own page on 2026-12-03.
export const COMPETITORS = {
  manychat: {
    name: "ManyChat",
    url: "https://manychat.com/pricing",
    model: { en: "priced by active contacts", pt: "cobra por contatos ativos", es: "cobra por contactos activos" },
    free: { en: "Free plan up to 25 active contacts a month", pt: "Plano grátis até 25 contatos ativos por mês", es: "Plan gratis hasta 25 contactos activos al mes" },
    paid: { en: "Pro at $39/month billed monthly ($29/month billed yearly) for 2,500 active contacts, then extra per contact", pt: "Pro a US$ 39/mês no mensal (US$ 29/mês no anual) para 2.500 contatos ativos, com cobrança extra por contato acima disso", es: "Pro a US$ 39/mes mensual (US$ 29/mes anual) para 2.500 contactos activos, con cargo extra por contacto adicional" },
    currency: "USD",
    note: { en: "Pricing model changed on March 2, 2026; legacy accounts may still show older prices.", pt: "O modelo de preços mudou em 2 de março de 2026; contas antigas podem ver valores anteriores.", es: "El modelo de precios cambió el 2 de marzo de 2026; las cuentas antiguas pueden ver precios anteriores." },
  },
  instantdm: {
    name: "InstantDM", url: "https://instantdm.com/pricing",
    model: { en: "flat monthly plans", pt: "planos mensais fixos", es: "planes mensuales fijos" },
    free: { en: "Free plan available", pt: "Tem plano grátis", es: "Tiene plan gratis" },
    paid: { en: "Legend Pro at $9.99/month; Trendsetter at $24.99/month", pt: "Legend Pro a US$ 9,99/mês; Trendsetter a US$ 24,99/mês", es: "Legend Pro a US$ 9,99/mes; Trendsetter a US$ 24,99/mes" },
    currency: "USD",
  },
  linkdm: {
    name: "LinkDM", url: "https://www.linkdm.com/pricing",
    model: { en: "tiers by DMs and accounts", pt: "faixas por DMs e contas", es: "niveles por DMs y cuentas" },
    free: { en: "Free: 1 Instagram account, up to 1,000 DMs a month", pt: "Grátis: 1 conta do Instagram, até 1.000 DMs por mês", es: "Gratis: 1 cuenta de Instagram, hasta 1.000 DMs al mes" },
    paid: { en: "$19/month for up to 3 accounts and 25,000 DMs; $99/month for up to 10 accounts", pt: "US$ 19/mês para até 3 contas e 25.000 DMs; US$ 99/mês para até 10 contas", es: "US$ 19/mes para hasta 3 cuentas y 25.000 DMs; US$ 99/mes para hasta 10 cuentas" },
    currency: "USD",
  },
  inro: {
    name: "Inrō", url: "https://www.inro.social/pricing",
    model: { en: "priced by active contacts", pt: "cobra por contatos ativos", es: "cobra por contactos activos" },
    free: { en: "Free plan: 100 active contacts a month", pt: "Plano grátis: 100 contatos ativos por mês", es: "Plan gratis: 100 contactos activos al mes" },
    paid: { en: "Pro from €12.99/month (500+ active contacts), 14-day trial", pt: "Pro a partir de € 12,99/mês (500+ contatos ativos), teste de 14 dias", es: "Pro desde 12,99 €/mes (500+ contactos activos), prueba de 14 días" },
    currency: "EUR",
  },
  chatfuel: {
    name: "Chatfuel", url: "https://chatfuel.com/pricing",
    model: { en: "plan plus AI usage credits", pt: "plano mais créditos de uso de IA", es: "plan más créditos de uso de IA" },
    free: { en: "Free trial", pt: "Teste grátis", es: "Prueba gratis" },
    paid: { en: "Business from $18/month billed yearly ($216/year) with $20 of AI usage a month; usage beyond that is extra", pt: "Business a partir de US$ 18/mês no anual (US$ 216/ano) com US$ 20 de uso de IA por mês; acima disso é cobrado à parte", es: "Business desde US$ 18/mes anual (US$ 216/año) con US$ 20 de uso de IA al mes; lo adicional se cobra aparte" },
    currency: "USD",
  },
  superprofile: {
    name: "SuperProfile", url: "https://superprofile.bio/pricing",
    model: { en: "free tier plus paid plan", pt: "plano grátis mais plano pago", es: "plan gratis más plan de pago" },
    free: { en: "Free AutoDMs on Reels and posts", pt: "AutoDMs grátis em Reels e posts", es: "AutoDMs gratis en Reels y publicaciones" },
    paid: { en: "$29/month (first month $4.99) adds Stories, DMs and Lives", pt: "US$ 29/mês (primeiro mês US$ 4,99) inclui Stories, DMs e Lives", es: "US$ 29/mes (primer mes US$ 4,99) agrega Stories, DMs y Lives" },
    currency: "USD",
  },
};

export const LANGS = {
  en: { html: "en", label: "English", home: "/en", app: "/app?lang=en#signup", og: "en_US" },
  pt: { html: "pt-BR", label: "Português", home: "/", app: "/app#signup", og: "pt_BR" },
  es: { html: "es", label: "Español", home: "/es", app: "/app?lang=en#signup", og: "es_419" },
};
