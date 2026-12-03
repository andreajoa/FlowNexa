// Shared, language-keyed data for niche, country and comparison pages.
// Examples are illustrations of flows a customer could build, not customer results.

export const NICHES = [
  {
    id: "coaches",
    slug: { en: "coaches", pt: "mentores-e-coaches", es: "coaches" },
    name: { en: "Coaches and consultants", pt: "Mentores e coaches", es: "Coaches y consultores" },
    pain: {
      en: "Your best leads arrive at night, as comments like “how does it work?” under a Reel. By the time you answer, they've scrolled on.",
      pt: "Os melhores leads chegam à noite, num comentário “como funciona?” embaixo do Reels. Quando você responde, a pessoa já foi embora.",
      es: "Tus mejores leads llegan de noche, como un comentario “¿cómo funciona?” bajo un Reel. Cuando respondes, ya siguieron de largo.",
    },
    keywords: { en: ["PLAN", "CALL", "GUIDE"], pt: ["MENTORIA", "VAGA", "GUIA"], es: ["PLAN", "LLAMADA", "GUIA"] },
    flow: {
      en: ["Someone comments PLAN on your Reel.", "FlowNexa replies publicly (“Sent you the details in DMs!”) so others see it works.", "The DM sends your free guide and asks: “Are you starting out or already working with clients?”", "Each answer gets its own path: the beginner path sends your low-ticket offer, the advanced path sends your booking link.", "An AI reply step answers follow-up questions using the instructions you wrote."],
      pt: ["A pessoa comenta MENTORIA no Reels.", "O FlowNexa responde o comentário (“Te mandei no Direct!”) e outras pessoas veem que funciona.", "No Direct chega o seu material gratuito e a pergunta: “Você está começando ou já atende clientes?”", "Cada resposta segue um caminho: iniciante recebe a oferta de entrada; avançado recebe o link da agenda.", "Uma etapa de resposta com IA tira dúvidas seguindo as instruções que você escreveu."],
      es: ["Alguien comenta PLAN en tu Reel.", "FlowNexa responde el comentario (“¡Te lo mandé por DM!”) y otros ven que funciona.", "Por DM llega tu guía gratuita y la pregunta: “¿Estás empezando o ya trabajas con clientes?”", "Cada respuesta tiene su camino: principiante recibe tu oferta de entrada; avanzado recibe tu enlace de agenda.", "Un paso de respuesta con IA atiende dudas siguiendo las instrucciones que escribiste."],
    },
    dm: { en: "Hi Sam! Here's the 5-step plan you asked for 👉 [link]. Quick question so I send the right next step: are you just starting, or already working with clients?", pt: "Oi, Ana! Aqui está o guia que você pediu 👉 [link]. Pra eu te mandar o próximo passo certo: você está começando ou já atende clientes?", es: "¡Hola, Sofía! Aquí tienes la guía que pediste 👉 [enlace]. Para enviarte el siguiente paso correcto: ¿estás empezando o ya trabajas con clientes?" },
    tips: {
      en: ["Use one keyword per offer so you can see which Reel produced which conversation.", "Put the booking link behind one qualifying question — it filters curiosity from intent.", "Write AI instructions with your real prices and boundaries (“never promise results”)."],
      pt: ["Use uma palavra por oferta para saber qual Reels gerou cada conversa.", "Coloque o link da agenda depois de uma pergunta de qualificação: separa curiosidade de intenção.", "Escreva nas instruções da IA seus preços reais e limites (“nunca prometa resultado”)."],
      es: ["Usa una palabra clave por oferta para saber qué Reel generó cada conversación.", "Pon el enlace de agenda después de una pregunta de calificación: separa curiosidad de intención.", "Escribe en las instrucciones de la IA tus precios reales y límites (“nunca prometas resultados”)."],
    },
  },
  {
    id: "ecommerce",
    slug: { en: "ecommerce-stores", pt: "lojas-virtuais", es: "tiendas-online" },
    name: { en: "Online stores and e-commerce brands", pt: "Lojas virtuais e marcas", es: "Tiendas online y marcas" },
    pain: {
      en: "“Price?”, “Do you ship to…?”, “Is the M still available?” — the same three questions, hundreds of times, while the post is hot.",
      pt: "“Preço?”, “Entrega pra minha cidade?”, “Tem no M?” — as mesmas três perguntas, centenas de vezes, enquanto o post está bombando.",
      es: "“¿Precio?”, “¿Envían a…?”, “¿Hay talla M?” — las mismas tres preguntas, cientos de veces, mientras la publicación está caliente.",
    },
    keywords: { en: ["PRICE", "LINK", "SIZE"], pt: ["PREÇO", "LINK", "QUERO"], es: ["PRECIO", "LINK", "TALLA"] },
    flow: {
      en: ["A customer comments PRICE on the product post.", "The public reply says “Check your DMs!” — no price war in the comments.", "The DM sends the product photo, price and the direct product link with buttons: “Shipping”, “Sizes”, “Talk to us”.", "“Shipping” and “Sizes” answer from your written policy; “Talk to us” ends the automated flow so your team takes over.", "A calendar path swaps the message automatically during a sale weekend."],
      pt: ["A cliente comenta PREÇO no post do produto.", "A resposta pública diz “Te chamei no Direct!” — sem guerra de preço nos comentários.", "No Direct vai a foto, o preço e o link direto do produto, com botões: “Frete”, “Tamanhos”, “Falar com a loja”.", "“Frete” e “Tamanhos” respondem com a sua política escrita; “Falar com a loja” encerra o fluxo automático para a equipe assumir.", "Um caminho por calendário troca a mensagem sozinho no fim de semana da promoção."],
      es: ["Una clienta comenta PRECIO en la publicación del producto.", "La respuesta pública dice “¡Te escribimos por DM!” — sin guerra de precios en los comentarios.", "Por DM va la foto, el precio y el enlace directo al producto, con botones: “Envío”, “Tallas”, “Hablar con la tienda”.", "“Envío” y “Tallas” responden con tu política escrita; “Hablar con la tienda” termina el flujo automático para que tu equipo responda.", "Un camino por calendario cambia el mensaje solo durante el fin de semana de ofertas."],
    },
    dm: { en: "Hi! The Linen Midi Dress is $68 and ships in 2 business days 👉 [product link]. Need sizing help? Tap “Sizes”.", pt: "Oi! O Vestido Midi de Linho sai por R$ 189 e é enviado em até 2 dias úteis 👉 [link do produto]. Dúvida de tamanho? Toque em “Tamanhos”.", es: "¡Hola! El Vestido Midi de Lino cuesta $1.290 MXN y sale en 2 días hábiles 👉 [enlace]. ¿Dudas de talla? Toca “Tallas”." },
    tips: {
      en: ["Always send the direct product URL, not your homepage — every extra tap loses buyers.", "Keep shipping and returns text identical to your store policy page.", "Use a separate keyword per product drop to measure which post sells."],
      pt: ["Mande sempre o link direto do produto, não a página inicial — cada toque a mais perde comprador.", "Deixe o texto de frete e troca igual ao da política da loja.", "Use uma palavra por lançamento para medir qual post vende."],
      es: ["Envía siempre el enlace directo al producto, no tu página de inicio: cada toque extra pierde compradores.", "Mantén el texto de envíos y devoluciones igual al de tu política.", "Usa una palabra clave por lanzamiento para medir qué publicación vende."],
    },
  },
  {
    id: "creators",
    slug: { en: "creators", pt: "criadores-de-conteudo", es: "creadores-de-contenido" },
    name: { en: "Creators and influencers", pt: "Criadores de conteúdo", es: "Creadores de contenido" },
    pain: {
      en: "A Reel takes off and 2,000 people ask for the link. Answering by hand is impossible — and “link in bio” loses most of them.",
      pt: "O Reels viraliza e 2.000 pessoas pedem o link. Responder na mão é impossível — e o “link na bio” perde a maioria.",
      es: "Un Reel se vuelve viral y 2.000 personas piden el enlace. Responder a mano es imposible, y el “link en la bio” pierde a la mayoría.",
    },
    keywords: { en: ["LINK", "RECIPE", "PRESET"], pt: ["LINK", "RECEITA", "QUERO"], es: ["LINK", "RECETA", "QUIERO"] },
    flow: {
      en: ["Viewers comment LINK on the Reel.", "Each one gets a public reply (“Sent! Check your DMs”) so others see it works.", "The DM delivers the link with a button, plus “Want more like this?”", "“Yes” adds them to a calendar campaign that announces your next drop.", "Story replies with the same keyword trigger the same DM."],
      pt: ["Quem assiste comenta LINK no Reels.", "Cada pessoa recebe uma resposta pública (“Enviado! Olha o Direct”) e os outros veem que funciona.", "No Direct chega o link com botão e a pergunta “Quer receber os próximos?”", "Quem toca “Sim” entra numa campanha por calendário que avisa do próximo lançamento.", "Respostas ao story com a mesma palavra disparam o mesmo Direct."],
      es: ["Tu audiencia comenta LINK en el Reel.", "Cada persona recibe una respuesta pública (“¡Enviado! Revisa tus DMs”) y los demás ven que funciona.", "Por DM llega el enlace con botón y “¿Quieres recibir los próximos?”", "Quien toca “Sí” entra en una campaña por calendario que avisa tu próximo lanzamiento.", "Las respuestas a historias con la misma palabra disparan el mismo DM."],
    },
    dm: { en: "Here it is! 🎬 The camera I used in the Reel 👉 [link]. Want me to DM you when I post the next gear list?", pt: "Aqui está! 🎬 A câmera que usei no Reels 👉 [link]. Quer que eu te avise quando sair a próxima lista?", es: "¡Aquí está! 🎬 La cámara que usé en el Reel 👉 [enlace]. ¿Quieres que te avise cuando salga la próxima lista?" },
    tips: {
      en: ["Say the keyword out loud in the video and pin a comment with it.", "Keep the public reply short and friendly.", "Ask permission before sending future campaigns — it keeps people engaged and respects Meta's rules."],
      pt: ["Fale a palavra no vídeo e fixe um comentário com ela.", "Deixe a resposta pública curta e simpática.", "Peça permissão antes de mandar campanhas futuras — mantém o engajamento e respeita as regras da Meta."],
      es: ["Di la palabra clave en el video y fija un comentario con ella.", "Mantén la respuesta pública corta y amable.", "Pide permiso antes de enviar campañas futuras: mantiene el interés y respeta las reglas de Meta."],
    },
  },
  {
    id: "affiliates",
    slug: { en: "affiliate-marketers", pt: "achadinhos-e-afiliados", es: "afiliados" },
    name: { en: "Affiliate marketers (Amazon, LTK, TikTok Shop)", pt: "Achadinhos e afiliados (Shopee, Amazon, Mercado Livre)", es: "Afiliados (Mercado Libre, Amazon, Temu)" },
    pain: {
      en: "Affiliate posts live or die on speed: the person who asked for the link wants it now, while the price is still on screen.",
      pt: "Post de achadinho vive de velocidade: quem pediu o link quer agora, enquanto o preço ainda está na tela.",
      es: "Las publicaciones de afiliados viven de la velocidad: quien pide el enlace lo quiere ya, mientras el precio está en pantalla.",
    },
    keywords: { en: ["LINK", "WANT", "DEAL"], pt: ["EU QUERO", "LINK", "ACHADINHO"], es: ["LO QUIERO", "LINK", "OFERTA"] },
    flow: {
      en: ["Followers comment WANT on the find.", "Public reply: “Sent! Check your DMs 💌”.", "The DM sends the affiliate link with a button and the disclosure line you choose.", "A second button, “More finds like this”, opens your storefront or list.", "A dated path removes expired deals automatically."],
      pt: ["Seguidores comentam EU QUERO no achadinho.", "Resposta pública: “Enviado! Olha o Direct 💌”.", "No Direct vai o link de afiliado com botão e a frase de transparência que você escolher.", "Um segundo botão, “Mais achadinhos”, abre sua vitrine ou lista.", "Um caminho por data tira sozinho as ofertas que venceram."],
      es: ["Tus seguidores comentan LO QUIERO en la oferta.", "Respuesta pública: “¡Enviado! Revisa tus DMs 💌”.", "Por DM va el enlace de afiliado con botón y la frase de transparencia que elijas.", "Un segundo botón, “Más ofertas”, abre tu vitrina o lista.", "Un camino por fecha retira solo las ofertas vencidas."],
    },
    dm: { en: "Here's the deal 👉 [link] (affiliate link — I may earn a commission). Want my full list of finds under $30?", pt: "Aqui está o achadinho 👉 [link] (link de afiliado, posso ganhar comissão). Quer a lista completa de achados até R$ 50?", es: "Aquí tienes la oferta 👉 [enlace] (enlace de afiliado, puedo ganar comisión). ¿Quieres mi lista de ofertas por menos de $500?" },
    tips: {
      en: ["Disclose affiliate links in the DM text, as the FTC and similar regulators expect.", "Use a button for the link so it's one tap.", "One keyword per product makes it easy to see what converts."],
      pt: ["Deixe claro no Direct que é link de afiliado — é o que o CONAR orienta para publicidade.", "Use botão para o link: um toque só.", "Uma palavra por produto mostra o que converte."],
      es: ["Aclara en el DM que es enlace de afiliado, como piden las normas de publicidad de tu país.", "Usa un botón para el enlace: un solo toque.", "Una palabra clave por producto muestra qué convierte."],
    },
  },
  {
    id: "agencies",
    slug: { en: "agencies", pt: "agencias", es: "agencias" },
    name: { en: "Social media agencies and freelancers", pt: "Agências e social medias", es: "Agencias y community managers" },
    pain: {
      en: "Every client wants comment-to-DM now. You need flows you can build fast, keep separate per client, and hand over without sharing passwords.",
      pt: "Todo cliente quer “comentou, recebeu” agora. Você precisa montar rápido, manter cada cliente separado e entregar sem pedir senha.",
      es: "Todos tus clientes quieren comentario a DM. Necesitas flujos rápidos, separados por cliente y sin pedir contraseñas.",
    },
    keywords: { en: ["INFO", "BOOK", "PROMO"], pt: ["INFO", "AGENDA", "PROMO"], es: ["INFO", "RESERVA", "PROMO"] },
    flow: {
      en: ["Each client has their own workspace and their own Instagram connected through Meta login.", "You build the flow once in the visual editor and duplicate the pattern for the next client.", "Calendar paths schedule each client's campaigns in advance.", "With the MCP server, Claude Code or Codex can draft and validate flows from a brief.", "You publish only after the client approves."],
      pt: ["Cada cliente tem o seu espaço e o próprio Instagram conectado pelo login da Meta.", "Você monta o fluxo no editor visual e repete o modelo no próximo cliente.", "Caminhos por calendário agendam as campanhas de cada cliente com antecedência.", "Com o servidor MCP, o Claude Code ou o Codex rascunham e validam fluxos a partir de um briefing.", "Você só publica depois da aprovação do cliente."],
      es: ["Cada cliente tiene su propio espacio y su Instagram conectado con el inicio de sesión de Meta.", "Armas el flujo en el editor visual y repites el patrón con el siguiente cliente.", "Los caminos por calendario programan las campañas de cada cliente con anticipación.", "Con el servidor MCP, Claude Code o Codex redactan y validan flujos a partir de un brief.", "Publicas solo después de que el cliente aprueba."],
    },
    dm: { en: "Hi! Thanks for asking about the spring menu 🌸 Here's the full list and booking link 👉 [link]", pt: "Oi! Que bom que você quer saber do cardápio de verão 🌸 Aqui está a lista completa e o link de reserva 👉 [link]", es: "¡Hola! Gracias por preguntar por el menú de temporada 🌸 Aquí está la lista completa y el enlace para reservar 👉 [enlace]" },
    tips: {
      en: ["Never ask clients for their Instagram password — connect through Meta login.", "Keep one workspace per client; don't mix accounts.", "Price your service per flow or per month; FlowNexa's cost is flat."],
      pt: ["Nunca peça a senha do Instagram do cliente — conecte pelo login da Meta.", "Um espaço por cliente; não misture contas.", "Cobre por fluxo ou por mês; o custo do FlowNexa é fixo."],
      es: ["Nunca pidas la contraseña de Instagram del cliente: conecta con el inicio de sesión de Meta.", "Un espacio por cliente; no mezcles cuentas.", "Cobra por flujo o por mes; el costo de FlowNexa es fijo."],
    },
  },
  {
    id: "realestate",
    slug: { en: "real-estate-agents", pt: "corretores-de-imoveis", es: "inmobiliarias" },
    name: { en: "Real estate agents", pt: "Corretores de imóveis", es: "Agentes inmobiliarios" },
    pain: {
      en: "Listing Reels attract dozens of “price?” comments. Most are browsers; a few are buyers ready to book a showing this week.",
      pt: "Reels de imóvel atrai dezenas de “valor?”. A maioria só está olhando; alguns querem visitar nesta semana.",
      es: "Los Reels de propiedades atraen decenas de “¿precio?”. La mayoría solo mira; algunos quieren visitar esta semana.",
    },
    keywords: { en: ["TOUR", "PRICE", "INFO"], pt: ["VISITA", "VALOR", "FICHA"], es: ["VISITA", "PRECIO", "FICHA"] },
    flow: {
      en: ["A viewer comments TOUR on the listing Reel.", "The DM sends the listing sheet (price, beds, location) and asks: “Buying in the next 3 months?”", "“Yes” gets your showing calendar; “Just browsing” gets your new-listings alert.", "Voice notes asking questions are transcribed so the AI reply can answer them.", "Your team checks the activity log in the dashboard."],
      pt: ["A pessoa comenta VISITA no Reels do imóvel.", "No Direct vai a ficha (valor, quartos, bairro) e a pergunta: “Pretende comprar nos próximos 3 meses?”", "“Sim” recebe a agenda de visitas; “Só olhando” recebe o aviso de novos imóveis.", "Áudios com perguntas são transcritos para a resposta com IA responder.", "Sua equipe acompanha o histórico de atividade no painel."],
      es: ["Alguien comenta VISITA en el Reel de la propiedad.", "Por DM va la ficha (precio, recámaras, zona) y la pregunta: “¿Piensas comprar en los próximos 3 meses?”", "“Sí” recibe tu agenda de visitas; “Solo miro” recibe el aviso de nuevas propiedades.", "Las notas de voz con preguntas se transcriben para que la IA responda.", "Tu equipo revisa el historial de actividad en el panel."],
    },
    dm: { en: "Thanks for your interest! 3 bed / 2 bath, $649,000 — full sheet 👉 [link]. Are you planning to buy in the next 3 months?", pt: "Obrigado pelo interesse! 3 quartos, 2 vagas, R$ 690 mil — ficha completa 👉 [link]. Pretende comprar nos próximos 3 meses?", es: "¡Gracias por tu interés! 3 recámaras, 2 baños — ficha completa 👉 [enlace]. ¿Piensas comprar en los próximos 3 meses?" },
    tips: {
      en: ["Keep listing data in the DM factual and up to date — remove sold listings with a dated path.", "Ask one qualifying question, not five.", "Follow your licensing body's advertising rules in every message."],
      pt: ["Mantenha os dados do imóvel corretos e tire os vendidos com um caminho por data.", "Faça uma pergunta de qualificação, não cinco.", "Inclua o CRECI quando a regra de publicidade do seu conselho exigir."],
      es: ["Mantén los datos de la propiedad correctos y retira las vendidas con un camino por fecha.", "Haz una pregunta de calificación, no cinco.", "Cumple las reglas de publicidad de tu colegio o asociación inmobiliaria."],
    },
  },
  {
    id: "beauty",
    slug: { en: "salons-and-beauty", pt: "saloes-e-estetica", es: "salones-y-estetica" },
    name: { en: "Salons, spas and beauty pros", pt: "Salões, estética e beleza", es: "Salones, spas y estética" },
    pain: {
      en: "You're with a client when the DMs arrive: “price for balayage?”, “any slots Saturday?”. Unanswered DMs become someone else's booking.",
      pt: "Você está atendendo quando chega no Direct: “valor da progressiva?”, “tem horário sábado?”. Direct sem resposta vira agendamento da concorrência.",
      es: "Estás atendiendo cuando llegan los DMs: “¿precio del balayage?”, “¿hay turno el sábado?”. Un DM sin respuesta es una cita para otro salón.",
    },
    keywords: { en: ["BOOK", "PRICES", "PROMO"], pt: ["AGENDAR", "VALORES", "PROMO"], es: ["TURNO", "PRECIOS", "PROMO"] },
    flow: {
      en: ["A client comments or DMs PRICES.", "The DM sends your service menu image with starting prices.", "Buttons: “Book now” (your booking link), “Before & after”, “Talk to the team”.", "Away hours: a calendar path tells people when you'll be back and still shares the booking link.", "The AI reply answers questions about aftercare using your written instructions."],
      pt: ["A cliente comenta ou manda VALORES no Direct.", "Vai a imagem da tabela de serviços com preços a partir de.", "Botões: “Agendar” (seu link de agenda), “Antes e depois”, “Falar com a equipe”.", "Fora do horário, um caminho por calendário avisa quando você volta e já manda o link da agenda.", "A resposta com IA tira dúvidas de cuidados pós-procedimento seguindo suas instruções."],
      es: ["Una clienta comenta o escribe PRECIOS.", "Se envía la imagen de tu menú de servicios con precios desde.", "Botones: “Reservar” (tu enlace de agenda), “Antes y después”, “Hablar con el equipo”.", "Fuera de horario, un camino por calendario avisa cuándo vuelves y comparte el enlace de reserva.", "La respuesta con IA atiende dudas de cuidados posteriores con tus instrucciones."],
    },
    dm: { en: "Hi love! Here's our menu 💇‍♀️ Balayage from $180. Book your spot here 👉 [link]", pt: "Oi, linda! Aqui está nossa tabela 💇‍♀️ Progressiva a partir de R$ 180. Agende aqui 👉 [link]", es: "¡Hola! Aquí está nuestro menú 💇‍♀️ Balayage desde $1.800. Reserva aquí 👉 [enlace]" },
    tips: {
      en: ["Send “from” prices — final prices depend on hair length or skin assessment.", "Put the booking link in a button.", "Let “Talk to the team” end the automated flow so a person takes over."],
      pt: ["Use preço “a partir de” — o valor final depende do comprimento ou da avaliação.", "Coloque o link da agenda em botão.", "Faça “Falar com a equipe” encerrar o fluxo automático para alguém assumir."],
      es: ["Usa precios “desde”: el final depende del largo o la evaluación.", "Pon el enlace de reserva en un botón.", "Haz que “Hablar con el equipo” termine el flujo automático para que alguien responda."],
    },
  },
  {
    id: "fitness",
    slug: { en: "fitness-trainers", pt: "personal-trainers", es: "entrenadores-personales" },
    name: { en: "Personal trainers and gyms", pt: "Personal trainers e academias", es: "Entrenadores personales y gimnasios" },
    pain: {
      en: "Your transformation posts get “how do I start?” comments every day. The people who get a quick answer are the ones who sign up.",
      pt: "Seus posts de transformação recebem “como começo?” todo dia. Quem recebe resposta rápida é quem fecha.",
      es: "Tus publicaciones de transformación reciben “¿cómo empiezo?” todos los días. Quien recibe respuesta rápida es quien se inscribe.",
    },
    keywords: { en: ["START", "PLAN", "TRIAL"], pt: ["TREINO", "PLANO", "AULA"], es: ["EMPEZAR", "PLAN", "CLASE"] },
    flow: {
      en: ["Someone comments START on your workout Reel.", "The DM sends a free 7-day starter routine.", "It asks the goal with buttons: “Lose fat”, “Build muscle”, “Get fit”.", "Each goal gets a matching program link or trial class offer.", "A calendar campaign follows up on day 3 to ask how the routine is going — only for people who opted in."],
      pt: ["A pessoa comenta TREINO no Reels.", "No Direct vai um treino inicial gratuito de 7 dias.", "Vem a pergunta do objetivo com botões: “Emagrecer”, “Ganhar massa”, “Condicionamento”.", "Cada objetivo recebe o link do programa certo ou a aula experimental.", "Uma campanha por calendário pergunta no 3º dia como está indo — só para quem aceitou receber."],
      es: ["Alguien comenta EMPEZAR en tu Reel.", "Por DM va una rutina inicial gratuita de 7 días.", "Llega la pregunta del objetivo con botones: “Bajar grasa”, “Ganar músculo”, “Ponerme en forma”.", "Cada objetivo recibe el enlace del programa o la clase de prueba.", "Una campaña por calendario pregunta el día 3 cómo va, solo a quien aceptó."],
    },
    dm: { en: "Let's go! 💪 Your free 7-day routine 👉 [link]. What's your main goal right now?", pt: "Bora! 💪 Seu treino gratuito de 7 dias 👉 [link]. Qual é o seu objetivo principal agora?", es: "¡Vamos! 💪 Tu rutina gratis de 7 días 👉 [enlace]. ¿Cuál es tu objetivo principal ahora?" },
    tips: {
      en: ["Avoid medical claims in automated messages.", "Use buttons for goals — faster than typing.", "Only send follow-ups to people who said yes."],
      pt: ["Evite promessas de saúde nas mensagens automáticas.", "Use botões para o objetivo — mais rápido que digitar.", "Só mande acompanhamento para quem disse sim."],
      es: ["Evita afirmaciones médicas en mensajes automáticos.", "Usa botones para el objetivo: más rápido que escribir.", "Envía seguimientos solo a quien dijo que sí."],
    },
  },
  {
    id: "restaurants",
    slug: { en: "restaurants-and-cafes", pt: "restaurantes-e-delivery", es: "restaurantes" },
    name: { en: "Restaurants, cafés and bakeries", pt: "Restaurantes, cafés e delivery", es: "Restaurantes, cafés y panaderías" },
    pain: {
      en: "“Are you open?”, “Do you take bookings?”, “Menu?” — during service, nobody has time to answer Instagram.",
      pt: "“Está aberto?”, “Faz entrega no meu bairro?”, “Cardápio?” — no horário de pico ninguém tem tempo de responder o Instagram.",
      es: "“¿Están abiertos?”, “¿Hacen delivery?”, “¿Menú?” — en plena hora pico nadie tiene tiempo de responder Instagram.",
    },
    keywords: { en: ["MENU", "BOOK", "HOURS"], pt: ["CARDÁPIO", "PEDIDO", "RESERVA"], es: ["MENU", "PEDIDO", "RESERVA"] },
    flow: {
      en: ["Someone sends “menu” by DM or comments MENU.", "The reply sends the menu image and opening hours.", "Buttons: “Book a table”, “Order online”, “Find us”.", "On holidays, a dated path sends the special hours.", "“Talk to us” hands the chat to staff."],
      pt: ["A pessoa manda “cardápio” no Direct ou comenta CARDÁPIO.", "Vai a imagem do cardápio e o horário de funcionamento.", "Botões: “Fazer pedido”, “Reservar mesa”, “Como chegar”.", "Em feriados, um caminho por data envia o horário especial.", "“Falar com a gente” passa a conversa para a equipe."],
      es: ["Alguien escribe “menú” por DM o comenta MENU.", "Se envía la imagen del menú y el horario.", "Botones: “Pedir”, “Reservar mesa”, “Cómo llegar”.", "En feriados, un camino por fecha envía el horario especial.", "“Hablar con nosotros” pasa el chat al personal."],
    },
    dm: { en: "Hi! Here's today's menu 🍝 We're open 12–10pm. Book a table 👉 [link]", pt: "Oi! Aqui está o cardápio 🍝 Abrimos das 11h às 23h. Peça aqui 👉 [link]", es: "¡Hola! Aquí está el menú 🍝 Abrimos de 13 a 23 h. Pide aquí 👉 [enlace]" },
    tips: {
      en: ["Keep hours in one place and update the flow on holidays with a dated path.", "Send the ordering link as a button.", "Use the same flow for Facebook Messenger."],
      pt: ["Deixe o horário num lugar só e use caminho por data em feriados.", "Mande o link de pedido em botão.", "Use o mesmo fluxo no Messenger do Facebook."],
      es: ["Mantén el horario en un solo lugar y usa caminos por fecha en feriados.", "Envía el enlace de pedidos como botón.", "Usa el mismo flujo en Facebook Messenger."],
    },
  },
  {
    id: "courses",
    slug: { en: "course-creators", pt: "infoprodutores", es: "infoproductores" },
    name: { en: "Course creators and digital products", pt: "Infoprodutores e lançamentos", es: "Infoproductores y lanzamientos" },
    pain: {
      en: "Launch week means thousands of comments in a few days. Every unanswered “how do I join?” is lost revenue you already paid ads for.",
      pt: "Semana de lançamento são milhares de comentários em poucos dias. Cada “como entro?” sem resposta é venda perdida que você já pagou em anúncio.",
      es: "La semana de lanzamiento trae miles de comentarios en pocos días. Cada “¿cómo entro?” sin respuesta es una venta perdida que ya pagaste en anuncios.",
    },
    keywords: { en: ["CLASS", "WAITLIST", "JOIN"], pt: ["AULA", "LISTA", "QUERO"], es: ["CLASE", "LISTA", "QUIERO"] },
    flow: {
      en: ["Pre-launch: comment WAITLIST to get the free class link.", "Cart open (calendar path): the same keyword now sends the checkout link.", "Cart closed: it sends the waitlist for the next cohort.", "AI reply answers “is it for beginners?” style questions from your sales-page facts.", "Story replies during the launch trigger the same flow."],
      pt: ["Pré-lançamento: comenta LISTA e recebe o link da aula gratuita.", "Carrinho aberto (caminho por calendário): a mesma palavra passa a mandar o link de compra.", "Carrinho fechado: manda a lista de espera da próxima turma.", "A resposta com IA tira dúvidas tipo “serve pra iniciante?” com os fatos da página de vendas.", "Respostas aos stories durante o lançamento disparam o mesmo fluxo."],
      es: ["Prelanzamiento: comenta LISTA y recibe el enlace de la clase gratis.", "Carrito abierto (camino por calendario): la misma palabra ahora envía el enlace de compra.", "Carrito cerrado: envía la lista de espera de la próxima edición.", "La respuesta con IA atiende dudas tipo “¿sirve para principiantes?” con los datos de tu página de ventas.", "Las respuestas a historias durante el lanzamiento disparan el mismo flujo."],
    },
    dm: { en: "You're in! 🎓 Free class link 👉 [link]. Doors open Monday — want a reminder?", pt: "Você está dentro! 🎓 Link da aula gratuita 👉 [link]. O carrinho abre segunda — quer um lembrete?", es: "¡Ya estás dentro! 🎓 Enlace de la clase gratis 👉 [enlace]. Abrimos inscripciones el lunes, ¿quieres un recordatorio?" },
    tips: {
      en: ["Schedule the cart-open and cart-close messages in advance with calendar paths.", "Feed the AI only facts from your sales page.", "Ask before sending reminders."],
      pt: ["Agende as mensagens de abertura e fechamento do carrinho com caminhos por calendário.", "Dê à IA só fatos da página de vendas.", "Pergunte antes de mandar lembretes."],
      es: ["Programa los mensajes de apertura y cierre con caminos por calendario.", "Dale a la IA solo datos de tu página de ventas.", "Pregunta antes de enviar recordatorios."],
    },
  },
];

export const COUNTRIES = {
  en: [
    { id: "us", slug: "us", name: "the United States", short: "US", hreflang: "en-US", currency: "US dollars", price: "$14.90", spelling: "US", law: "Follow the FTC's endorsement guides when you share affiliate or sponsored links in DMs, and honor opt-outs for follow-up messages.", examples: ["a Miami med spa answering “price?” comments in English and Spanish", "an Austin coffee roaster sending its subscription link to everyone who comments BEANS", "a Denver realtor sending listing sheets to people who comment TOUR"], tz: "Calendar paths use the dates you set, so a Black Friday or Fourth of July campaign can switch on and off by itself." },
    { id: "uk", slug: "uk", name: "the United Kingdom", short: "UK", hreflang: "en-GB", currency: "US dollars (your bank converts to pounds)", price: "$14.90 (about £12, depending on the exchange rate)", spelling: "UK", law: "Under UK GDPR, only message people about things they asked for, keep opt-outs simple, and label ads and affiliate links clearly as the ASA and CMA expect.", examples: ["a Manchester hair salon sending its price list to everyone who comments PRICES", "a London bakery replying to “are you open Sunday?” DMs with its hours", "a Bristol personal trainer delivering a free plan to people who comment START"], tz: "Calendar paths make it easy to switch messages for Boxing Day sales or bank holidays." },
    { id: "canada", slug: "canada", name: "Canada", short: "Canada", hreflang: "en-CA", currency: "US dollars (your bank converts to Canadian dollars)", price: "$14.90 USD (about CA$20, depending on the exchange rate)", spelling: "CA", law: "CASL applies to commercial electronic messages: reply to what people asked for, get consent before sending promotions later, and always offer a way out.", examples: ["a Toronto boutique sending product links when shoppers comment SIZE", "a Vancouver yoga studio replying to story replies with its class schedule", "a Montreal café whose AI reply is instructed to answer in English or French, matching the customer"], tz: "Calendar paths can switch campaigns for Boxing Day, Canada Day or a long weekend automatically." },
    { id: "australia", slug: "australia", name: "Australia", short: "Australia", hreflang: "en-AU", currency: "US dollars (your bank converts to Australian dollars)", price: "$14.90 USD (about A$23, depending on the exchange rate)", spelling: "AU", law: "The Spam Act 2003 expects consent, sender identification and an easy unsubscribe for commercial messages; replies to a question someone asked are the safest kind of automation.", examples: ["a Sydney beauty clinic sending its treatment menu to people who comment PRICES", "a Melbourne café replying to “are you open?” DMs during the morning rush", "a Brisbane real estate agent sending inspection times to people who comment INSPECT"], tz: "Calendar paths work in your dates, so EOFY or Boxing Day sales start and stop on time." },
    { id: "new-zealand", slug: "new-zealand", name: "New Zealand", short: "New Zealand", hreflang: "en-NZ", currency: "US dollars (your bank converts to NZ dollars)", price: "$14.90 USD (about NZ$25, depending on the exchange rate)", spelling: "NZ", law: "The Unsolicited Electronic Messages Act 2007 and the Privacy Act 2020 point the same way: message people who asked, identify your business and make opting out easy.", examples: ["an Auckland boutique sending product links to everyone who comments LINK", "a Wellington café sharing its menu when someone DMs “menu”", "a Christchurch builder sending a quote form to people who comment QUOTE"], tz: "Calendar paths can switch on Black Friday or summer-holiday hours by date." },
  ],
  es: [
    { id: "mexico", slug: "mexico", name: "México", hreflang: "es-MX", price: "US$ 14,90 al mes (alrededor de $270 MXN según el tipo de cambio)", law: "La Ley Federal de Protección de Datos Personales en Posesión de los Particulares exige un aviso de privacidad y respetar a quien pide no recibir más mensajes.", examples: ["una tienda de ropa en Guadalajara que envía el enlace cuando comentan TALLA", "un consultorio dental en Monterrey que responde “¿precio de limpieza?” por DM", "una creadora en CDMX que manda su lista de ofertas a quien comenta LO QUIERO"], season: "Buen Fin y Hot Sale" },
    { id: "argentina", slug: "argentina", name: "Argentina", hreflang: "es-AR", price: "US$ 14,90 al mes (en pesos según la cotización de tu tarjeta)", law: "La Ley 25.326 de Protección de Datos Personales pide usar los datos solo para lo que la persona pidió y permitir darse de baja.", examples: ["una cervecería artesanal en Córdoba que responde “¿horario?” por DM", "una marca de indumentaria en Buenos Aires que envía el link de compra a quien comenta PRECIO", "un entrenador en Rosario que manda una rutina gratis a quien comenta EMPEZAR"], season: "CyberMonday y Hot Sale" },
    { id: "colombia", slug: "colombia", name: "Colombia", hreflang: "es-CO", price: "US$ 14,90 al mes (alrededor de $60.000 COP según la tasa de cambio)", law: "La Ley 1581 de 2012 (Habeas Data) exige autorización para tratar datos y permitir que la persona se retire.", examples: ["un salón de belleza en Medellín que envía su lista de precios a quien comenta PRECIOS", "una tienda de café en Bogotá que manda el enlace de suscripción", "una inmobiliaria en Cali que envía fichas a quien comenta VISITA"], season: "Black Friday y temporada de fin de año" },
    { id: "chile", slug: "chile", name: "Chile", hreflang: "es-CL", price: "US$ 14,90 al mes (alrededor de $14.000 CLP según el tipo de cambio)", law: "La Ley 19.628 sobre protección de la vida privada y la nueva ley de datos personales piden finalidad clara y derecho a oponerse.", examples: ["una pastelería en Santiago que envía el menú cuando escriben “menú”", "una tienda online en Valparaíso que manda el enlace del producto a quien comenta LINK", "un coach en Concepción que entrega su guía gratuita a quien comenta GUIA"], season: "CyberDay y Black Friday" },
    { id: "peru", slug: "peru", name: "Perú", hreflang: "es-PE", price: "US$ 14,90 al mes (alrededor de S/ 55 según el tipo de cambio)", law: "La Ley 29733 de Protección de Datos Personales exige consentimiento y facilitar la baja de comunicaciones.", examples: ["una tienda de moda en Lima que envía precios y tallas por DM", "un restaurante en Arequipa que responde “¿delivery?” con su enlace de pedidos", "una academia en Trujillo que manda su clase gratuita a quien comenta CLASE"], season: "Cyber Wow y fiestas de fin de año" },
  ],
};

// Honest positioning for comparison pages: where each competitor is genuinely strong.
export const RIVALS = {
  manychat: {
    strong: { en: "The most established tool, with a huge template library, many integrations and WhatsApp/TikTok support.", pt: "A ferramenta mais conhecida, com muitos modelos, integrações e suporte a WhatsApp e TikTok.", es: "La herramienta más conocida, con muchas plantillas, integraciones y soporte para WhatsApp y TikTok." },
    pick: { en: "Choose ManyChat if you need WhatsApp or TikTok in the same tool, or a large agency ecosystem.", pt: "Escolha o ManyChat se precisar de WhatsApp ou TikTok na mesma ferramenta, ou de um grande ecossistema de agências.", es: "Elige ManyChat si necesitas WhatsApp o TikTok en la misma herramienta, o un gran ecosistema de agencias." },
  },
  instantdm: {
    strong: { en: "Low flat price, a free plan, many languages and TikTok automation.", pt: "Preço fixo baixo, plano grátis, vários idiomas e automação de TikTok.", es: "Precio fijo bajo, plan gratis, varios idiomas y automatización de TikTok." },
    pick: { en: "Choose InstantDM if the lowest monthly price or a free plan matters most.", pt: "Escolha o InstantDM se o menor preço mensal ou um plano grátis for o mais importante.", es: "Elige InstantDM si lo más importante es el precio mensual más bajo o un plan gratis." },
  },
  linkdm: {
    strong: { en: "A generous free plan (1,000 DMs a month) and a simple setup focused on creators.", pt: "Plano grátis generoso (1.000 DMs por mês) e configuração simples, focada em criadores.", es: "Plan gratis generoso (1.000 DMs al mes) y configuración simple, enfocada en creadores." },
    pick: { en: "Choose LinkDM if you only need link delivery and want to start free.", pt: "Escolha o LinkDM se você só precisa entregar links e quer começar de graça.", es: "Elige LinkDM si solo necesitas entregar enlaces y quieres empezar gratis." },
  },
  inro: {
    strong: { en: "Instagram-only focus, an AI agent, a CRM and many free tools.", pt: "Foco só em Instagram, agente de IA, CRM e muitas ferramentas grátis.", es: "Enfoque solo en Instagram, agente de IA, CRM y muchas herramientas gratis." },
    pick: { en: "Choose Inrō if you want a built-in CRM and are comfortable with contact-based pricing in euros.", pt: "Escolha o Inrō se quiser CRM embutido e aceitar preço por contato em euros.", es: "Elige Inrō si quieres un CRM integrado y aceptas precios por contacto en euros." },
  },
  chatfuel: {
    strong: { en: "AI agents across WhatsApp, Instagram and Facebook, with ready-made skills for ChatGPT and Claude.", pt: "Agentes de IA para WhatsApp, Instagram e Facebook, com habilidades prontas para ChatGPT e Claude.", es: "Agentes de IA para WhatsApp, Instagram y Facebook, con habilidades listas para ChatGPT y Claude." },
    pick: { en: "Choose Chatfuel if WhatsApp sales are your main channel.", pt: "Escolha o Chatfuel se o WhatsApp for o seu canal principal de vendas.", es: "Elige Chatfuel si WhatsApp es tu canal principal de ventas." },
  },
  superprofile: {
    strong: { en: "Free AutoDMs on Reels and posts inside a wider creator toolkit (link-in-bio, digital products).", pt: "AutoDMs grátis em Reels e posts dentro de um kit para criadores (link na bio, produtos digitais).", es: "AutoDMs gratis en Reels y publicaciones dentro de un kit para creadores (link en bio, productos digitales)." },
    pick: { en: "Choose SuperProfile if you also want its link-in-bio store and only need basic comment-to-DM.", pt: "Escolha o SuperProfile se também quiser a loja de link na bio e só precisar do básico.", es: "Elige SuperProfile si también quieres su tienda de link en bio y solo necesitas lo básico." },
  },
};
