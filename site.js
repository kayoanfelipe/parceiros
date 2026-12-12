/* ------------------------------------------------------------------
   AJUSTES DO SITE: só mexa neste bloco.

   Vagas: null = vaga aberta (mostra o ícone do The Group).
   Para marcar uma vaga como preenchida, troque o null por:
     { nome: "Empresa", logo: "logos/empresa.svg", link: "https://empresa.com.br", categoria: "Checkout" }
   (suba o arquivo do logo na pasta logos/; link e categoria são opcionais)
   Vaga reservada: acrescente reservado: true (mostra o logo e "Reservado").

   Preço: fica vazio de propósito. Para mostrar, preencha o texto,
   por exemplo principal: "R$ 150 mil por ano". Vazio = não aparece.

   Inglês (botão EN): precoEn, receitaEn, receitaTextoEn e pagamentoEn
   são os mesmos textos em inglês. Vazio = usa o português.
------------------------------------------------------------------- */
const AJUSTES = {
  receita: "R$ 6 bi+",
  receitaTexto: "em receita somada pelos membros do grupo",
  whatsapp: "5543996459340",
  pagamento: "",
  preco: { principal: "R$ 150 mil por ano", oficiais: "R$ 50 mil por ano", apoiadores: "R$ 15 mil por ano" },
  receitaEn: "US$ 1B+",
  receitaTextoEn: "in combined revenue from the group's members",
  pagamentoEn: "",
  precoEn: { principal: "US$ 30k per year", oficiais: "US$ 10k per year", apoiadores: "US$ 3k per year" },
  vagas: {
    principal: [{ nome: "Slash", logo: "logos/slash.svg", reservado: true }],
    oficiais: [null, null, null, null],
    apoiadores: [{ nome: "Enay Viagens", logo: "logos/enay.svg", link: "https://wa.me/5547996469430" }, null, null, null, null, null],
  },
};
/* ------------------------------------------------------------------ */

const ICONE = '<svg class="icon" viewBox="0 0 59 43" aria-hidden="true"><use href="#tg"></use></svg>';
const SETA_ESQ = '<svg class="icon" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 3 5.5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SETA_DIR = '<svg class="icon" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const NIVEIS = {
  principal: {
    rotulo: "Parceiro principal",
    titulo: "O nome da marca em tudo o que o grupo faz no ano",
    resumo: "Uma vaga, exclusiva por segmento. Apresenta a The House e todos os encontros mensais, e tem o destaque no podcast do The Group.",
    curto: "Apresenta a The House e todos os encontros do ano.",
    vagasTexto: "1 vaga, exclusiva por segmento",
    entregas: [
      ["Exclusividade", "Nenhuma empresa do mesmo segmento entra em nenhum nível de patrocínio do The Group."],
      ["The House", "<ul><li>“The House apresentada por” a sua marca, nas 2 edições do ano.</li><li>Logo grande e sozinho no backdrop principal.</li><li><strong>3 convites por edição.</strong></li><li>A cada edição, pode trazer uma experiência para a casa, por conta da marca.</li><li>Faz o brinde de abertura, sem palestra.</li><li>Aparece no vídeo do evento.</li></ul>"],
      ["Encontros mensais", "<ul><li>Todo encontro é “apresentado por” a sua marca: no convite, nas peças e no local.</li><li>A marca está presente com kit, brinde ou mesa, aprovados pelo The Group.</li><li>Um representante vai a até 3 encontros por ano, escolhidos junto com a gente.</li></ul>"],
      ["Podcast do The Group", "Agradecimento em destaque no encerramento de todo episódio. Aparece nos cortes."],
      ["App", "Primeiro lugar na aba de parceiros, com um benefício exclusivo para os membros."],
      ["Site", "Logo grande na home de ogrupo.com.br e no topo de /parcerias, com link. O site recebe tráfego pago todo mês."],
      ["Instagram", "<strong>Marcação em todo conteúdo de encontro e de The House.</strong> Mais 6 posts em collab por ano: 2 da The House e 4 de encontros."],
      ["3 entradas no grupo", "Para os 3 clientes que mais crescem com a sua empresa, aprovados pela nossa curadoria. Cada um entra com um press kit da marca e do The Group e fica no grupo enquanto o contrato estiver ativo."],
      ["Relatório", "Depois de cada evento: fotos, alcance e presença em número e perfil, sem nomes. Todo mês: visitas ao site e cliques no link da marca."],
    ],
  },
  oficiais: {
    rotulo: "Parceiros oficiais",
    titulo: "A sua marca na The House e nos encontros do grupo",
    resumo: "Até 4 vagas, uma por categoria. Cada oficial está nas 2 edições da The House e aparece nos encontros mensais do grupo.",
    curto: "Está na The House e aparece nos encontros do grupo.",
    vagasTexto: "Até 4 vagas, uma por categoria",
    entregas: [
      ["Exclusividade", "Só um parceiro oficial por categoria."],
      ["The House", "<ul><li>Presente nas 2 edições do ano.</li><li>Logo na parede de parceiros.</li><li><strong>3 convites por edição.</strong></li><li>A cada edição, pode trazer uma experiência para a casa com o nome da marca: o pôquer, o bar de charuto, a sinuca, o golfe. “O pôquer é da” sua marca.</li></ul>"],
      ["Encontros mensais", "A marca aparece nos encontros com brinde, item no cardápio ou na mesa, combinados com a gente e aprovados pelo The Group. Um representante vai a 1 encontro por ano, escolhido junto com a gente. Os encontros seguem apresentados pelo parceiro principal."],
      ["Podcast do The Group", "Agradecimento no encerramento, junto com os outros oficiais. Aparece nos cortes."],
      ["App", "Logo e benefício na aba de parceiros, abaixo do principal."],
      ["Site", "Logo médio em ogrupo.com.br/parcerias, com link."],
      ["Instagram", "Marcação no conteúdo da The House e dos encontros em que a marca estiver presente. 1 post em collab por ano."],
      ["Relatório", "A cada The House e nos encontros em que a marca estiver presente."],
    ],
  },
  apoiadores: {
    rotulo: "Apoiadores",
    titulo: "O produto da sua marca nas mãos dos membros",
    resumo: "Até 6 vagas. O apoiador aparece pelo produto que entrega nos encontros e na The House.",
    curto: "Aparece pelo produto que entrega nos eventos.",
    vagasTexto: "Até 6 vagas",
    entregas: [
      ["Nos eventos", "A cada encontro e The House, combinamos se a marca quer entrar com produto: charuto personalizado, caixa de vinho, brinde. O The Group define o que é entregue aos membros e o que fica exposto no evento. O produto é à parte da cota. O apoiador não aparece no backdrop."],
      ["App", "Benefício na aba de parceiros."],
      ["Site", "Logo pequeno em ogrupo.com.br/parcerias, com link."],
      ["Instagram", "Menção em story do evento em que o produto entrou."],
    ],
  },
};
const ORDEM = ["principal", "oficiais", "apoiadores"];

const REGRAS = [
  "Contrato anual. O valor de cada cota é o total do ano.",
  "A exposição vale enquanto o pagamento estiver em dia. Para estar na The House, é preciso estar em dia antes do evento.",
  "Em caso de rescisão, a vaga é reaberta para outra marca.",
  "Não fazemos parceria por link de indicação, afiliado ou comissão. A marca entra só pela cota, e qualquer comissão de venda fica com ela.",
  "Produto, brinde, ativação e experiência na The House são à parte da cota, por conta da marca, e passam pela aprovação do The Group.",
  "Sem pitch de venda nos eventos.",
  "Nenhum patrocinador tem acesso a dados ou contatos dos membros.",
  "Os resultados são medidos e entram em relatório.",
];

const BASE = [
  ["The House", "2 edições por ano."],
  ["Encontros mensais", "1 por mês, regionais, em formatos diferentes: jantar, almoço, charuto, kart, golfe."],
  ["Podcast do The Group", "Episódios e cortes."],
  ["App", "Aba de parceiros, aberta só para membros."],
  ["Site", "Home e /parcerias de ogrupo.com.br, com tráfego pago todo mês."],
  ["Instagram", "Conteúdo de todo encontro e de toda The House."],
];

const PERFIL = [
  "Infoproduto",
  "Nutra",
  "SaaS",
  "Aplicativos",
  "DTC Brands",
];


/* Inglês (05/12/2026): mesmos níveis, entregas e regras, traduzidos. Mudou o português, mude aqui também. */
const EN = {
  NIVEIS: {
    principal: {
      rotulo: "Main partner",
      titulo: "Your brand's name on everything the group does in the year",
      resumo: "One spot, exclusive by segment. Presents The House and every monthly gathering, and gets the spotlight on The Group podcast.",
      curto: "Presents The House and every gathering of the year.",
      vagasTexto: "1 spot, exclusive by segment",
      entregas: [
        ["Exclusivity", "No company in the same segment joins any sponsorship level of The Group."],
        ["The House", "<ul><li>“The House presented by” your brand, at both editions of the year.</li><li>Large logo, alone on the main backdrop.</li><li><strong>3 invitations per edition.</strong></li><li>At each edition, you can bring an experience to the house, at the brand's expense.</li><li>Gives the opening toast, no talk.</li><li>Appears in the event video.</li></ul>"],
        ["Monthly gatherings", "<ul><li>Every gathering is “presented by” your brand: on the invitation, the materials and the venue.</li><li>The brand is present with a kit, gift or table, approved by The Group.</li><li>A representative attends up to 3 gatherings a year, chosen together with us.</li></ul>"],
        ["The Group podcast", "Featured thanks at the close of every episode. Appears in the clips."],
        ["App", "First place in the partners tab, with an exclusive benefit for members."],
        ["Website", "Large logo on the ogrupo.com.br home page and at the top of /parcerias, with a link. The site gets paid traffic every month."],
        ["Instagram", "<strong>Tagged in all gathering and The House content.</strong> Plus 6 collab posts a year: 2 from The House and 4 from gatherings."],
        ["3 seats in the group", "For the 3 clients who grow the most with your company, approved by our curation. Each one joins with a press kit from the brand and The Group and stays in the group while the contract is active."],
        ["Report", "After each event: photos, reach, and attendance in numbers and profile, without names. Every month: site visits and clicks on the brand's link."],
      ],
    },
    oficiais: {
      rotulo: "Official partners",
      titulo: "Your brand at The House and at the group's gatherings",
      resumo: "Up to 4 spots, one per category. Each official partner is at both editions of The House and appears at the group's monthly gatherings.",
      curto: "At The House and present at the group's gatherings.",
      vagasTexto: "Up to 4 spots, one per category",
      entregas: [
        ["Exclusivity", "Only one official partner per category."],
        ["The House", "<ul><li>Present at both editions of the year.</li><li>Logo on the partners wall.</li><li><strong>3 invitations per edition.</strong></li><li>At each edition, you can bring an experience to the house under the brand's name: poker, the cigar bar, pool, golf. “The poker is by” your brand.</li></ul>"],
        ["Monthly gatherings", "The brand appears at gatherings with a gift, a menu item or something on the table, agreed with us and approved by The Group. A representative attends 1 gathering a year, chosen together with us. Gatherings are still presented by the main partner."],
        ["The Group podcast", "Thanks at the close, together with the other official partners. Appears in the clips."],
        ["App", "Logo and benefit in the partners tab, below the main partner."],
        ["Website", "Medium logo at ogrupo.com.br/parcerias, with a link."],
        ["Instagram", "Tagged in content from The House and from the gatherings where the brand is present. 1 collab post a year."],
        ["Report", "After each The House and the gatherings where the brand is present."],
      ],
    },
    apoiadores: {
      rotulo: "Supporters",
      titulo: "Your brand's product in members' hands",
      resumo: "Up to 6 spots. Supporters appear through the product they deliver at gatherings and at The House.",
      curto: "Appears through the product it delivers at events.",
      vagasTexto: "Up to 6 spots",
      entregas: [
        ["At events", "For each gathering and The House, we agree whether the brand wants to take part with a product: custom cigars, a case of wine, a gift. The Group decides what is given to members and what is displayed at the event. The product is separate from the package. Supporters don't appear on the backdrop."],
        ["App", "Benefit in the partners tab."],
        ["Website", "Small logo at ogrupo.com.br/parcerias, with a link."],
        ["Instagram", "Mention in a story of the event where the product was present."],
      ],
    },
  },
  REGRAS: [
    "Annual contract. The price of each package is the total for the year.",
    "Exposure is valid while payments are up to date. To be at The House, payments must be up to date before the event.",
    "If the contract is terminated, the spot reopens for another brand.",
    "We don't do partnerships through referral links, affiliate links or commissions. The brand joins only through the package, and any sales commission stays with the brand.",
    "Products, gifts, activations and experiences at The House are separate from the package, at the brand's expense, and need The Group's approval.",
    "No sales pitches at events.",
    "No sponsor has access to members' data or contacts.",
    "Results are measured and included in a report.",
  ],
  BASE: [
    ["The House", "2 editions a year."],
    ["Monthly gatherings", "1 a month, regional, in different formats: dinner, lunch, cigars, karting, golf."],
    ["The Group podcast", "Episodes and clips."],
    ["App", "Partners tab, open to members only."],
    ["Website", "Home page and /parcerias at ogrupo.com.br, with paid traffic every month."],
    ["Instagram", "Content from every gathering and every The House."],
  ],
  PERFIL: ["Info products", "Nutra", "SaaS", "Apps", "DTC Brands"],
};
const ING = () => typeof TG_LANG !== "undefined" && TG_LANG.en();
const I = (pt, en) => (ING() ? en : pt);
const niv = (n) => (ING() ? EN.NIVEIS : NIVEIS)[n];
const preco = (n) => (ING() && AJUSTES.precoEn && AJUSTES.precoEn[n]) || AJUSTES.preco[n];
const pagamento = () => (ING() && AJUSTES.pagamentoEn) || AJUSTES.pagamento;

/* ---------------- montagem ---------------- */
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ROOT = document.body.dataset.root || "./";
const PAGE = document.body.dataset.page || "home";

function zap(texto) {
  return "https://wa.me/" + AJUSTES.whatsapp + "?text=" + encodeURIComponent(texto);
}
function abertas(n) {
  return AJUSTES.vagas[n].filter((v) => !v).length;
}
function contagem(n) {
  const total = AJUSTES.vagas[n].length, a = abertas(n);
  if (a === 0) return total === 1 && AJUSTES.vagas[n][0].reservado ? I("Reservada", "Reserved") : I("Todas preenchidas", "All taken");
  if (total === 1) return I("Vaga aberta", "Spot open");
  return a + I(" de ", " of ") + total + I(" abertas", " open");
}

function slot(n, v, i, destaque) {
  const href = ROOT + n + "/#vaga-" + (i + 1);
  if (!v) {
    return '<a class="slot open' + (destaque ? " hl" : "") + '" id="vaga-' + (i + 1) + '" href="' + href + '" aria-label="' + esc(niv(n).rotulo) + I(', vaga ', ', spot ') + (i + 1) + I(' aberta', ' open') + '">' +
      '<span class="mark">' + ICONE + "</span>" +
      '<span class="state"><i></i>' + I('Vaga aberta', 'Spot open') + '</span></a>';
  }
  const alvo = v.link ? ' href="' + esc(v.link) + '" target="_blank" rel="noopener"' : "";
  const tag = v.link ? "a" : "div";
  return "<" + tag + ' class="slot filled' + (v.reservado ? " reserved" : "") + '" id="vaga-' + (i + 1) + '"' + alvo + ">" +
    '<span class="logo"><img src="' + ROOT + esc(v.logo) + '" alt="' + esc(v.nome) + '"></span>' +
    '<span class="state"><i></i>' + esc(v.reservado ? I("Reservado", "Reserved") : v.categoria || I("Preenchida", "Taken")) + "</span></" + tag + ">";
}

function slots(n, destaque) {
  return '<div class="slots ' + n + '">' + AJUSTES.vagas[n].map((v, i) => slot(n, v, i, destaque === i + 1)).join("") + "</div>";
}

function regras() {
  return '<section class="rules wrap"><h2 class="label">' + I('Regras para todos os níveis', 'Rules for every level') + '</h2><ol>' +
    (ING() ? EN.REGRAS : REGRAS).map((r) => "<li>" + r + "</li>").join("") + "</ol></section>";
}

function cta(texto, sub) {
  return '<section class="cta wrap"><h2>' + I('Quer ser parceiro do The Group?', 'Want to partner with The Group?') + '</h2><p>' + sub + '</p>' +
    '<a class="btn" href="' + zap(texto) + '" target="_blank" rel="noopener">' + I('Falar com a gente', 'Talk to us') + '</a></section>';
}

function home() {
  let h = '<section class="hero wrap"><p class="eyebrow">' + I('Cotas de patrocínio', 'Sponsorship packages') + '</p><h1>The Partners</h1>' +
    '<p class="lead muted">' + I('Três níveis de parceria com o grupo, por contrato anual. Clique numa vaga aberta para ver tudo o que aquele nível recebe.', 'Three levels of partnership with the group, under an annual contract. Click an open spot to see everything that level receives.') + '</p></section>';

  h += '<section class="wrap"><div class="audience"><p class="big">' + esc(I(AJUSTES.receita, AJUSTES.receitaEn || AJUSTES.receita)) + '</p><p class="big-sub">' + esc(I(AJUSTES.receitaTexto, AJUSTES.receitaTextoEn || AJUSTES.receitaTexto)) + '</p>' +
    '<p class="aud-label">' + I('Donos das operações que escalam com resposta direta', 'Owners of the direct response businesses that scale') + '</p>' +
    '<ul class="chips">' + (ING() ? EN.PERFIL : PERFIL).map((p) => "<li>" + p + "</li>").join("") + "</ul></div></section>";

  ORDEM.forEach((n, k) => {
    const N = niv(n);
    h += (k ? '<div class="wrap"><hr class="sep"></div>' : "") +
      '<section class="tier wrap" id="' + n + '"><h2 class="label">' + N.rotulo + "</h2>" +
      '<p class="desc">' + N.curto + "</p>" +
      (preco(n) ? '<p class="price"><b>' + esc(preco(n)) + "</b></p>" + (pagamento() ? '<p class="pay">' + esc(pagamento()) + "</p>" : "") : "") +
      '<p class="count">' + N.vagasTexto + " &middot; " + contagem(n) + "</p>" +
      slots(n) +
      '<a class="more" href="' + ROOT + n + '/">' + (ING() ? "See what " + (n === "principal" ? "the main partner receives" : n === "oficiais" ? "official partners receive" : "supporters receive") : "Ver o que " + (n === "principal" ? "o parceiro principal recebe" : n === "oficiais" ? "os oficiais recebem" : "os apoiadores recebem")) + " " + SETA_DIR + "</a></section>";
  });

  h += '<div class="wrap"><hr class="sep"></div><section class="base wrap"><h2 class="label">' + I('O que o The Group entrega no ano', 'What The Group delivers in the year') + '</h2>' +
    '<p class="desc lead muted" style="text-align:center;margin-top:12px">' + I('Todas as cotas são montadas em cima destas frentes.', 'Every package is built on these fronts.') + '</p>' +
    '<div class="base-grid">' + (ING() ? EN.BASE : BASE).map((b) => "<div><h3>" + b[0] + "</h3><p>" + b[1] + "</p></div>").join("") + "</div></section>";

  h += '<div class="wrap"><hr class="sep"></div>' + regras();
  h += '<div class="wrap"><hr class="sep"></div>' + cta(I("Olá! Tenho interesse em uma cota de patrocínio do The Group.", "Hi! I'm interested in a sponsorship package from The Group."), I("A gente conversa e monta a cota com você.", "We'll talk and put the package together with you."));
  return h;
}

function nivel(n) {
  const N = niv(n);
  const m = location.hash.match(/vaga-(\d+)/);
  const destaque = m ? +m[1] : 0;
  const total = AJUSTES.vagas[n].length, a = abertas(n);
  let status = total === 1 && AJUSTES.vagas[n][0] && AJUSTES.vagas[n][0].reservado ? I("<b>Vaga reservada.</b>", "<b>Spot reserved.</b>")
    : a === 0 ? I("Todas as vagas deste nível estão preenchidas.", "All spots at this level are taken.")
    : total === 1 ? I("<b>Vaga aberta.</b>", "<b>Spot open.</b>")
    : "<b>" + a + I(" de ", " of ") + total + I(" vagas abertas.</b>", " spots open.</b>") + (a < total ? I(" As vagas com logo já estão preenchidas.", " Spots with a logo are already taken.") : "");
  const pr = preco(n);

  let h = '<section class="hero wrap"><p class="eyebrow">' + N.rotulo + "</p><h1>" + N.titulo + "</h1>" +
    '<p class="lead muted">' + N.resumo + "</p>" +
    (pr ? '<p class="price"><b>' + esc(pr) + "</b></p>" + (pagamento() ? '<p class="pay">' + esc(pagamento()) + "</p>" : "") : "") +
    slots(n, destaque) + '<p class="status">' + status + "</p></section>";

  h += '<section class="gets wrap"><h2 class="label left">' + I('O que este nível recebe', 'What this level receives') + '</h2><dl>' +
    N.entregas.map((e) => '<div class="row"><dt>' + e[0] + "</dt><dd>" + e[1] + "</dd></div>").join("") + "</dl></section>";

  h += '<section class="compare wrap"><h2 class="label left">' + I('Os três níveis', 'The three levels') + '</h2><div class="compare-grid">' +
    ORDEM.map((o) => '<a href="' + ROOT + o + '/" class="' + (o === n ? "here" : "") + '"><p class="t">' + niv(o).rotulo + '</p><p class="s">' + niv(o).curto + '</p><p class="o">' + (preco(o) ? esc(preco(o)) + " &middot; " : "") + contagem(o) + "</p></a>").join("") +
    "</div></section>";

  h += regras();
  h += '<div class="wrap"><hr class="sep"></div>' + cta(ING() ? "Hi! I'm interested in the " + N.rotulo.toLowerCase() + " package from The Group." : "Olá! Tenho interesse na cota de " + N.rotulo.toLowerCase() + " do The Group.", I("Conte para a gente sobre a sua marca.", "Tell us about your brand."));
  return h;
}

/* Quebra de linha: nunca deixa uma palavra sozinha na última linha,
   nem separa "R$" do valor, número da palavra seguinte ou palavra de uma letra. */
function semViuva(raiz) {
  raiz.querySelectorAll("h1, h2, h3, p, li, dt, dd").forEach((el) => {
    if (el.querySelector("p, li")) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nos = [];
    while (w.nextNode()) nos.push(w.currentNode);
    nos.forEach((n) => {
      let t = n.nodeValue.replace(/(US|R)\$ /g, "$1$\u00a0").replace(/(\d) (?=\S)/g, "$1\u00a0");
      for (let k = 0; k < 2; k++) t = t.replace(/(^|[\s\u00a0])(\S) (?=\S)/g, "$1$2\u00a0");
      n.nodeValue = t;
    });
    let fim = true;
    for (let i = nos.length - 1; i >= 0; i--) {
      let t = nos[i].nodeValue;
      if (fim) { t = t.replace(/\s+$/, ""); if (!t) continue; fim = false; }
      const k = t.lastIndexOf(" ");
      if (k >= 0) {
        if (k === 0 && i === 0) return;
        nos[i].nodeValue = nos[i].nodeValue.slice(0, k) + "\u00a0" + nos[i].nodeValue.slice(k + 1);
        return;
      }
    }
  });
}

/* Equilibra frases curtas em qualquer navegador: estreita a caixa até o menor
   tamanho que mantém o mesmo número de linhas, para as linhas ficarem parecidas. */
const EQUILIBRAR = "h1, .pay, .aud-label, .lead, .desc, .big-sub, .price, .count, .status, .cta h2, .cta p, .compare .s, .base-grid p";
function equilibrar() {
  document.querySelectorAll(EQUILIBRAR).forEach((el) => {
    el.style.maxWidth = "";
    const altura = el.getBoundingClientRect().height;
    const linha = parseFloat(getComputedStyle(el).lineHeight) || 20;
    if (altura < linha * 1.6) return;
    let hi = el.getBoundingClientRect().width, lo = hi / 3;
    while (hi - lo > 2) {
      const meio = (hi + lo) / 2;
      el.style.maxWidth = meio + "px";
      if (el.getBoundingClientRect().height > altura + 1) lo = meio; else hi = meio;
    }
    el.style.maxWidth = Math.ceil(hi) + 1 + "px";
    if (getComputedStyle(el).textAlign === "center") { el.style.marginLeft = "auto"; el.style.marginRight = "auto"; }
  });
}
let esperaEq;
window.addEventListener("resize", () => { clearTimeout(esperaEq); esperaEq = setTimeout(equilibrar, 120); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(equilibrar);

function montar() {
  $("#app").innerHTML = PAGE === "home" ? home() : nivel(PAGE);
  semViuva($("#app"));
  equilibrar();
}
montar();
$("#ano").textContent = new Date().getFullYear();
semViuva(document.querySelector("footer"));
function titulo() {
  document.title = PAGE !== "home" ? niv(PAGE).rotulo + I(" · Parceiros · The Group", " · Partners · The Group") : I("Parceiros · The Group", "Partners · The Group");
}
titulo();
if (PAGE !== "home") window.addEventListener("hashchange", montar);
/* Pílula PT | EN: o link "Todas as cotas" do topo vai pelo dicionário; o resto é montado de novo no idioma escolhido. */
if (typeof TG_LANG !== "undefined") TG_LANG.inicia({ "Todas as cotas": "All packages" }, () => { montar(); titulo(); });
