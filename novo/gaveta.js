// Gaveta de enfeites: os desenhos de verdade em quadradinhos, para a figurinha e para a foto.

const figuraDoSoltoBase = figuraDoSolto;
figuraDoSolto = (tipo, valor, cor) => {
  if (tipo !== "desenho" || valor !== "mala") return figuraDoSoltoBase(tipo, valor, cor);
  const c = novoCanvas(900, 700);
  const x = c.getContext("2d");
  x.strokeStyle = x.fillStyle = cor;
  x.lineCap = x.lineJoin = "round";
  x.lineWidth = 18;
  mala(x, 450, 350, 360);
  return recortar(c, 12);
};

const NOMES_DOS_DESENHOS = {
  coracao: "Coração", estrela: "Estrela", brilho: "Brilho", sol: "Sol", aviao: "Avião", mala: "Mala", camera: "Câmera", sacola: "Sacola",
  cafe: "Café", flor: "Flor", folha: "Folha", coroa: "Coroa", seta: "Seta", onda: "Risco ondulado", oval: "Oval", fita: "Fita adesiva",
  raio: "Raio", lua: "Lua", nuvem: "Nuvem", balaofesta: "Balão", concha: "Concha", batom: "Batom", lapis: "Lápis", livro: "Livro",
  pinheiro: "Pinheiro", gotas: "Gotinhas", risquinhos: "Risquinhos", carinhaAmor: "Carinha", liquido: "Líquido",
};

function colocarEnfeite(tipo, valor) {
  if (foto) adicionarSolto(tipo, valor);
  else adicionarNaFigurinha(tipo, valor);
}

// Conjuntos que cercam um copo ou outra coisa: [tipo, valor, para o lado, para baixo, tamanho, giro]
const AO_REDOR = [
  ["Copo", "🥤", [["desenho", "gotas", 0, -0.3, 0.24, 0], ["desenho", "risquinhos", -0.28, -0.14, 0.15, -55], ["desenho", "risquinhos", 0.28, -0.14, 0.15, 55], ["desenho", "liquido", 0, 0.3, 0.55, 0]]],
  ["Corações", "💖", [["desenho", "coracao", -0.3, -0.18, 0.13, -20], ["desenho", "coracao", 0.28, -0.24, 0.09, 15], ["desenho", "coracao", 0.32, 0.08, 0.14, 20], ["desenho", "coracao", -0.31, 0.16, 0.08, -10]]],
  ["Brilhos", "✨", [["desenho", "brilho", -0.3, -0.22, 0.17, 0], ["desenho", "brilho", 0.3, -0.12, 0.12, 20], ["desenho", "brilho", -0.28, 0.14, 0.1, -15], ["desenho", "brilho", 0.29, 0.22, 0.16, 10]]],
  ["Frutas", "🍓", [["emoji", "🍓", -0.3, -0.18, 0.15, -15], ["emoji", "🍋", 0.3, -0.2, 0.15, 15], ["emoji", "🍒", -0.3, 0.18, 0.15, 10], ["emoji", "🌿", 0.3, 0.17, 0.15, -10]]],
  ["Olha isso", "👀", [["desenho", "oval", 0, 0, 0.7, 0], ["desenho", "seta", 0.3, 0.26, 0.2, 0]]],
];

function colocarAoRedor(pecas) {
  if (foto) {
    const alto = foto.base.width / foto.base.height;
    for (const [tipo, valor, dx, dy, w, giro] of pecas) {
      foto.soltos.push({ figura: figuraDoSolto(tipo, valor, corDoSolto), tipo, valor, cor: corDoSolto, atras: false, x: 0.5 + dx, y: 0.55 + dy * alto, w, giro });
    }
    selecionarSolto(null);
    fecharFolha();
    atualizar();
  } else if (cena) {
    // na figurinha, ficam em cima e embaixo da frase, sem tampar as letras
    const frase = cena.pecas.find((p) => p.nome === "frase").figura;
    const meiaLargura = frase.width / 2 / cena.u, meiaAltura = frase.height / 2 / cena.u;
    for (const [tipo, valor, dx, dy] of pecas) {
      adicionarNaFigurinha(tipo, valor);
      const mexidas = lerMexidas(estado.ajustes);
      Object.assign(mexidas.extras[mexidas.extras.length - 1], { x: (dx / 0.32) * meiaLargura * 0.9, y: Math.sign(dy) * (meiaAltura + 0.35) + dy });
      estado.ajustes.livres = JSON.stringify(mexidas);
    }
    pecaAtiva = null;
    atualizar();
  }
  else return; // a prévia ainda não apareceu
  avisar("Arraste cada enfeite para o lugar.");
}

function montarGaveta() {
  const aba = el("aba-enfeites");
  const [, corpoFundo] = aba.querySelectorAll(":scope > .ferramenta-corpo");
  const [antigoDesenhos, antigoFundo, antigoEmojis] = [...aba.querySelectorAll(":scope > .ferramenta-corpo")];
  if (!corpoFundo) return;

  const abas = criar("div", "gaveta-abas");
  const corpos = [];
  const abrir = (n) => {
    [...abas.children].forEach((b, i) => b.classList.toggle("ativo", i === n));
    corpos.forEach((c, i) => { c.hidden = i !== n; });
  };
  const novaAba = (nome, ...nos) => {
    const n = corpos.length;
    abas.append(botaoSimples("", nome, () => abrir(n)));
    const corpo = criar("div", "gaveta-corpo");
    corpo.append(...nos);
    corpos.push(corpo);
  };
  // o que a gaveta antiga fazia continua aqui, recolhido
  const maisOpcoes = (titulo, no) => {
    no.hidden = false;
    const d = criar("details", "mais-opcoes");
    d.append(criar("summary", "", titulo), no);
    return d;
  };

  // desenhos, com a escolha da cor
  const grade = criar("div", "gaveta-grade");
  const pintarDesenhos = () => {
    grade.classList.toggle("fundo-claro", corDoSolto === "#16161a");
    grade.replaceChildren(...Object.entries(NOMES_DOS_DESENHOS).map(([valor, nome]) => {
      const b = botaoSimples("", "", () => colocarEnfeite("desenho", valor));
      b.setAttribute("aria-label", `Colocar ${nome}`);
      b.title = nome;
      const figura = figuraDoSolto("desenho", valor, corDoSolto);
      const mini = novoCanvas(110, 110);
      const k = Math.min(100 / figura.width, 100 / figura.height);
      mini.getContext("2d").drawImage(figura, 55 - (figura.width * k) / 2, 55 - (figura.height * k) / 2, figura.width * k, figura.height * k);
      b.append(mini);
      return b;
    }));
  };
  const filasDeCor = [];
  const escolherCor = (cor) => {
    corDoSolto = cor;
    for (const fila of filasDeCor) [...fila.children].forEach((o, i) => o.classList.toggle("ativo", CORES[i][1] === cor));
    pintarDesenhos();
  };
  const filaDeCores = () => {
    const fila = criar("div", "gaveta-cores");
    fila.append(...CORES.map(([nome, cor]) => {
      const b = botaoSimples(cor === corDoSolto ? "ativo" : "", "", () => escolherCor(cor));
      b.style.background = cor;
      b.setAttribute("aria-label", `Cor ${nome}`);
      return b;
    }));
    filasDeCor.push(fila);
    return fila;
  };
  novaAba("Desenhos", filaDeCores(), grade, maisOpcoes("Enfeites que acompanham o modelo", antigoDesenhos));

  // emojis por assunto
  const assuntos = criar("div", "gaveta-assuntos");
  const gradeEmojis = criar("div", "gaveta-grade emojis-grade");
  const mostrarEmojis = (n) => {
    [...assuntos.children].forEach((b, i) => b.classList.toggle("ativo", i === n));
    gradeEmojis.replaceChildren(...EMOJIS_PRONTOS[n][1].map((e) => botaoSimples("", e, () => colocarEnfeite("emoji", e))));
  };
  assuntos.append(...EMOJIS_PRONTOS.map(([nome], i) => botaoSimples("", nome, () => mostrarEmojis(i))));
  mostrarEmojis(0);
  novaAba("Emojis", assuntos, gradeEmojis, maisOpcoes("Emojis junto da frase e borda", antigoEmojis));

  // palavras grandes transparentes
  const palavras = criar("div", "gaveta-palavras");
  palavras.append(...PALAVRAS_DE_FUNDO.map((p) => botaoSimples("", p, () => colocarEnfeite("palavra", p))));
  const campo = criar("input");
  campo.type = "text";
  campo.maxLength = 14;
  campo.placeholder = "Escreva sua palavra";
  campo.setAttribute("aria-label", "Sua palavra");
  campo.autocomplete = "off";
  const colocarMinha = () => {
    const palavra = campo.value.trim().toUpperCase();
    if (!palavra) return campo.focus();
    campo.blur();
    colocarEnfeite("palavra", palavra);
  };
  campo.addEventListener("keydown", (e) => { if (e.key === "Enter") colocarMinha(); });
  const minha = criar("div", "gaveta-minha");
  minha.append(campo, botaoSimples("chip ativo", "Colocar", colocarMinha));
  novaAba("Palavras", minha, filaDeCores(), palavras, criar("span", "rotulo", "Entra grande e transparente, atrás da frase."));

  // conjuntos em volta de um objeto, e a caneta para contornar
  const kits = criar("div", "gaveta-palavras gaveta-kits");
  kits.append(...AO_REDOR.map(([nome, icone, pecas]) => botaoSimples("", `${icone} ${nome}`, () => colocarAoRedor(pecas))));
  const caneta = botaoSimples("chip ativo", "✏️ Caneta: contornar", () => {
    if (!foto) return avisar("A caneta funciona em cima de uma foto.");
    document.querySelector('[aria-label="Contornar com a caneta branca"]').click();
  });
  novaAba("Ao redor", filaDeCores(), kits, caneta, criar("span", "rotulo", "Os enfeites entram no meio: arraste cada um para perto do copo ou do objeto."));

  antigoFundo.hidden = false;
  novaAba("Fundo", antigoFundo);

  aba.replaceChildren(abas, ...corpos);
  pintarDesenhos();
  abrir(0);
}

montarGaveta();
