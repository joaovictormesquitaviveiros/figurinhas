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
  const cores = criar("div", "gaveta-cores");
  cores.append(...CORES.map(([nome, cor]) => {
    const b = botaoSimples(cor === corDoSolto ? "ativo" : "", "", () => {
      corDoSolto = cor;
      [...cores.children].forEach((o) => o.classList.toggle("ativo", o === b));
      pintarDesenhos();
    });
    b.style.background = cor;
    b.setAttribute("aria-label", `Cor ${nome}`);
    return b;
  }));
  novaAba("Desenhos", cores, grade, maisOpcoes("Enfeites que acompanham o modelo", antigoDesenhos));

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
  novaAba("Palavras", palavras, criar("span", "rotulo", "Entra grande e transparente, atrás da frase."));

  antigoFundo.hidden = false;
  novaAba("Fundo", antigoFundo);

  aba.replaceChildren(abas, ...corpos);
  pintarDesenhos();
  abrir(0);
}

montarGaveta();
