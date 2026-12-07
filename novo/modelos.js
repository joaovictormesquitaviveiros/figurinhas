// Mais modelos em cima da foto: 16 novos por assunto (24 ao todo), com muitas letras e formatos,
// e o botão "Ver todos" que abre os modelos em quadros grandes.

const LETRAS_DOS_MODELOS = [
  "Altinha", "Pincelada", "Floreio", "Gordinha", "Editorial", "Assinatura", "Bloco", "Caneta", "Luxo", "Cinema",
  "Bolhão", "Romântico", "Moda forte", "Rabiscada", "Chique", "Pincel largo", "Balão", "Tinta fina", "Vintage",
  "Cadernão", "Passarela", "Neon antigo", "Charme", "Giz seco", "Bilhetinho", "Capa", "Bolhas", "Assinatura retrô",
  "Vitrine", "Garatuja", "Sábado", "Tinta", "Sombra 3D", "Elegante", "Protesto",
];

const FORMATOS_DE_MODELO = {
  simples: {},
  embaixo: { onde: "baixo" },
  faixa: { ajustes: { etiqueta: "faixa", etiquetaOnde: "2", vao: 6 }, fundo: true },
  lado: { onde: "lado", ajustes: { alinhar: "esquerda" } },
  arco: { ajustes: { curva: 34 } },
  pilula: { ajustes: { etiqueta: "pilula", etiquetaOnde: "2", vao: 8 }, fundo: true },
  inclinada: { ajustes: { arranjo: "encaixada", giro: -6 } },
  moldura: { enfeite: "moldura" },
  fita: { ajustes: { etiqueta: "fita", etiquetaOnde: "2", vao: 8 }, fundo: true, onde: "baixo" },
  contorno: { ajustes: { contorno: 45, forca: 35 } },
  oval: { ajustes: { enfeites: ["oval"] } },
};

const CORES_DOS_MODELOS = ["#ffffff", "#ffd84d", "#f4a6b8", "#ffffff", "#d9a441", "#ffffff", "#4fd8c8"];

// [frase, linha pequena, enfeite]
const FRASES_NOVAS = {
  Bebida: [
    ["tim tim", "à nossa", "brilhos"], ["geladinha", "do jeito certo", "poca"], ["drink do dia", "pode vir", "frutas:🍹,🍋"], ["sextou", "e eu mereço", "coracoes"],
    ["mais um\npor favor", "só hoje", "riscos"], ["refresco", "pra esse calor", "espirro"], ["café primeiro", "o resto depois", "frutas:☕"], ["que sabor", "aprovadíssimo", "carinha"],
    ["noite boa", "boa companhia", "brilhos"], ["bem\ngelado", "pode servir", "poca"], ["meu\nmomento", "e meu copo", ""], ["saúde", "e paz", "frutas:🥂,✨"],
    ["suco\nnatural", "feito agora", "frutas:🍊,🌿"], ["pausa boa", "ninguém me chama", "riscos"], ["fim de tarde", "do melhor jeito", ""], ["vai um\ngole?", "te espero", "carinha"],
  ],
  Comida: [
    ["hummm", "que cheirinho", "riscos"], ["fome zero", "missão cumprida", "carinha"], ["comidinha\nde casa", "com afeto", "coracoes"], ["sobremesa", "sempre cabe", "frutas:🍰,🍓"],
    ["jantar", "feito com calma", "brilhos"], ["receita nova", "deu certo", "frutas:👩‍🍳"], ["café da manhã", "caprichado", "frutas:🥐,☕"], ["pizza", "noite feliz", "frutas:🍕"],
    ["só mais um\npedaço", "juro", "carinha"], ["mesa posta", "pode chegar", ""], ["sabor\nde domingo", "em família", "coracoes"], ["lanche", "da tarde", "riscos"],
    ["bateu\na fome", "e agora?", "seta"], ["doce vida", "um pouquinho por dia", "frutas:🍩,🍫"], ["fit\nde hoje", "leve e bom", "frutas:🥗,🌿"], ["prove", "e me conte", "seta"],
  ],
  Loja: [
    ["promoção", "corre que acaba", "seta"], ["lançamento", "vem conhecer", "brilhos"], ["chegou", "do jeito que você pediu", "riscos"], ["últimas\nunidades", "garanta a sua", "seta"],
    ["faça seu\npedido", "chama no direct", "coracoes"], ["envio hoje", "para todo o Brasil", "frutas:📦"], ["queridinho", "da loja", "coracoes"], ["coleção\nnova", "já disponível", "brilhos"],
    ["desconto", "só neste fim de semana", "seta"], ["encomendas\nabertas", "reserve já", "frutas:📌"], ["aberto", "te esperamos", "brilhos"], ["feito\npra você", "com cuidado", "carinha"],
    ["kit\npresente", "pronto pra entregar", "frutas:🎁"], ["voltou", "o mais pedido", "riscos"], ["frete\ngrátis", "aproveite", "frutas:🚚"], ["antes e\ndepois", "olha isso", "seta"],
  ],
  Passeio: [
    ["partiu", "mundo afora", "frutas:✈️"], ["que vista", "sem filtro", "brilhos"], ["fim de\nsemana", "do bom", "coracoes"], ["natureza", "que recarrega", "frutas:🌿"],
    ["boa\nviagem", "volto já", "frutas:🧳,✈️"], ["por aí", "colecionando momentos", "riscos"], ["pé na\nareia", "e paz", "frutas:🐚,🌞"], ["pôr do sol", "meu preferido", "brilhos"],
    ["cidade\nlinda", "me conquistou", "coracoes"], ["rolê", "com os meus", "carinha"], ["ar puro", "mente leve", "frutas:🍃"], ["dia de\nparque", "do jeito simples", ""],
    ["lugar novo", "história nova", "riscos"], ["férias", "enfim", "palavra:FÉRIAS"], ["estrada", "e boa música", "frutas:🎶"], ["eu\nvoltaria", "mil vezes", "coracoes"],
  ],
  Selfie: [
    ["de bem", "comigo", "coracoes"], ["oi sumidos", "voltei", "carinha"], ["brilhando", "do meu jeito", "brilhos"], ["só vibe\nboa", "por aqui", "riscos"],
    ["pronta", "pra hoje", "brilhos"], ["sem filtro", "e sem pressa", ""], ["um dia\nde cada vez", "e tá tudo bem", "coracoes"], ["modo feliz", "ativado", "carinha"],
    ["amor\npróprio", "em dia", "coracoes"], ["fase boa", "que dure", "brilhos"], ["cabelo\nnovo", "gostei", "riscos"], ["simples\nassim", "eu", ""],
    ["boa noite", "até amanhã", "frutas:🌙"], ["foco", "e um sorriso", "seta"], ["make\ndo dia", "leve", "frutas:💄"], ["só hoje", "me achei linda", "carinha"],
  ],
};

// junta os novos aos que já existiam, intercalando: 1 antigo, 2 novos
MONTAGENS_POR_FOTO.forEach((tipo, i) => {
  const [nome, antigos] = tipo;
  const formatos = Object.keys(FORMATOS_DE_MODELO);
  const novos = (FRASES_NOVAS[nome] || []).map(([linha1, linha2, enfeite], j) => ({
    0: "n", linha1, linha2, enfeite,
    letra: LETRAS_DOS_MODELOS[(i * 7 + j * 2) % LETRAS_DOS_MODELOS.length],
    formato: formatos[(i * 3 + j) % formatos.length],
    cor: CORES_DOS_MODELOS[(i + j) % CORES_DOS_MODELOS.length],
  }));
  const juntos = [];
  const velhos = [...antigos];
  while (velhos.length || novos.length) juntos.push(...velhos.splice(0, 1), ...novos.splice(0, 2));
  tipo[1] = juntos;
});

const criarMontagemAntiga = criarMontagem;
criarMontagem = (receita, ...resto) => (receita[0] === "n" ? criarModeloNovo(receita, ...resto) : criarMontagemAntiga(receita, ...resto));

async function criarModeloNovo(receita, olhar, analise) {
  const indice = Math.max(0, ESTILOS.findIndex((e) => e.nome === receita.letra));
  const formato = FORMATOS_DE_MODELO[receita.formato];
  let { linha1, linha2 } = receita;
  if (estado.textoMexido && el("linha1").value.trim()) { linha1 = el("linha1").value; linha2 = el("linha2").value; }
  const ajustes = { ...PADRAO, enfeites: [], emojis: [], tam2: 122, ...formato.ajustes };
  if (formato.fundo) ajustes.corEtiqueta = receita.cor;
  else ajustes.cor2 = receita.cor;

  const { width: L, height: A } = foto.base;
  const lado = formato.onde === "lado";
  const montar = () => desenhar(ESTILOS[indice], { ...ajustes, linha1, linha2 }, ESCALA_DA_PREVIA);
  await carregarFontes({ ...ajustes, linha1, linha2, estiloDoModelo: receita.letra });
  const parte = ESTILOS[indice];
  await Promise.allSettled([parte.grande, parte.pequena].map((p) => document.fonts.load(`${p.peso} 100px "${p.fonte}"`, linha1 + linha2)));
  let figura = montar();
  if (!figura || !foto) return null;

  const fw = Math.min(lado ? 0.56 : 0.78, (0.22 * A * figura.width) / (figura.height * L));
  const fh = (fw * figura.height * L) / (figura.width * A);
  const alto = fh / 2 + 0.07, baixo = 1 - fh / 2 - 0.07;
  let y = formato.onde === "baixo" ? baixo : alto;
  // sem lugar marcado: o lado mais calmo e longe do assunto
  if (!formato.onde && Math.abs(baixo - olhar.cy) > Math.abs(alto - olhar.cy) + 0.12) y = baixo;
  const x = lado ? fw / 2 + 0.06 : 0.5;

  const claro = medirArea(analise, x, y, fw, fh).media > 185;
  if (claro && !formato.fundo && receita.formato !== "contorno") {
    ajustes.cor = ajustes.cor2 = "#16161a";
    figura = montar();
  }
  const tinta = medirArea(analise, olhar.cx, olhar.cy, olhar.sx * 2, olhar.sy * 2).media > 175 ? "#16161a" : receita.cor;
  let soltos = enfeitesDaMontagem(receita.enfeite || formato.enfeite || "", olhar, y, tinta);
  if (formato.enfeite === "moldura" && !receita.enfeite.startsWith("frutas")) {
    // quatro brilhos nos cantos da frase
    const figuraDoCanto = figuraDoSolto("desenho", "brilho", tinta);
    soltos = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy], n) => ({
      tipo: "desenho", valor: "brilho", cor: tinta, figura: figuraDoCanto, atras: false, giro: dx * 12,
      x: entre(x + dx * (fw / 2 + 0.03), 0.07, 0.93), y: entre(y + dy * (fh / 2), 0.04, 0.96), w: n % 3 ? 0.08 : 0.12,
    }));
  }
  return { indice, ajustes, linha1, linha2, figura, fw, x, y, k: (fw * L) / (figura.width / ESCALA_DA_PREVIA), soltos };
}

// ---------- ver todos ----------

function abrirVerTodos() {
  const tela = criar("div", "ver-todos-tela");
  tela.setAttribute("role", "dialog");
  tela.setAttribute("aria-label", "Todos os modelos");
  const topo = criar("header");
  const grade = criar("div", "ver-todos-grade");
  let vigia = null;
  const fechar = () => { vigia.disconnect(); tela.remove(); };
  topo.append(criar("strong", "", "Escolha um modelo"), botaoSimples("chip ativo", "Fechar", fechar));

  const copiar = () => {
    const itens = [...fitaItens.querySelectorAll(".fita-item")];
    itens.slice(grade.children.length).forEach((item) => {
      const b = botaoSimples("", "", () => { fechar(); item.click(); item.scrollIntoView({ block: "nearest", inline: "center" }); });
      b.setAttribute("aria-label", item.getAttribute("aria-label"));
      const c = criar("canvas");
      const origem = item.querySelector("canvas");
      const pintar = () => { c.width = origem.width; c.height = origem.height; c.getContext("2d").drawImage(origem, 0, 0); };
      pintar();
      setTimeout(pintar, 900); // as miniaturas sem foto terminam depois das letras chegarem
      b.append(c);
      grade.append(b);
    });
  };
  copiar();
  vigia = new MutationObserver(() => setTimeout(copiar, 50));
  vigia.observe(fitaItens, { childList: true });
  tela.append(topo, grade);
  document.body.append(tela);
}

const botaoVerTodos = botaoSimples("ver-todos", "▦ Ver todos", abrirVerTodos);
const pintarFitaBase = pintarFita;
pintarFita = (...a) => {
  pintarFitaBase(...a);
  if (fitaItens.firstChild !== botaoVerTodos) fitaItens.prepend(botaoVerTodos);
};
