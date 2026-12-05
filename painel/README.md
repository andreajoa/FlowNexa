# Painel do dono — `/dashboard`

Camada mais externa do Worker de produção `nexacloud-flownexa` (módulo principal `painel-entry.js` = `server.js`).
Ela envolve a camada SEO (`seo-entry.js`), que envolve o app (`nexacloud-worker.js`). Nada do app é alterado.

- `tracker.js` → `/fx.js`: script próprio (sem terceiros) injetado antes de `</body>` em toda página HTML.
  Grava página, origem (referrer/UTM/app do Instagram), tempo com a aba visível, rolagem e o **texto** do botão/link clicado.
  Nunca grava o que a pessoa digita. Não roda para robôs nem para o dono depois do login no painel (cookie `fx_ign`).
- `server.js`: `POST /api/fx` → tabela D1 `fx_events` (criada sozinha, aditiva). Liga o navegador (`fx_vid`) ao e-mail
  quando `/api/auth/register` ou `/api/auth/login` dão 2xx. Junta com `users`, `workspaces`, `instagram_accounts`,
  `facebook_accounts`, `flows`, `facebook_flows`, `workspace_billing`, `automation_jobs` e `early_access`.
- `ui.js`: telas (Visão geral, Ao vivo, Origens, Páginas, Onde clicaram, Lugares e aparelhos, Cadastros, Fluxos, Atividade, Lista de espera).

Senha: segredo `DASHBOARD_PASSWORD_HASH` = `pbkdf2$100000$<sal hex>$<hash hex>`. A senha nunca fica no código nem no repositório.
Sessão: cookie `fx_dash` HttpOnly assinado por HMAC, 7 dias; 8 erros por IP bloqueiam 15 min.

Cidade/estado/país vêm do `request.cf` da Cloudflare; o IP não é guardado.

Teste: `node --test painel/test/painel.test.mjs`.

Publicar: baixar `/workers/scripts/nexacloud-flownexa/content/v2`, enviar `painel-entry.js` (= `server.js`), `tracker.js`, `ui.js`
junto com os módulos que já estão no ar (`seo-entry.js`, `nexacloud-worker.js`, `pages.js`) por `PUT …/content`
com `main_module: painel-entry.js`, conferir o site e voltar ao conjunto anterior se algo falhar.
