// Acabamento das telas: categorias, fundo da prévia, prévia ao salvar e avisos.

// ---------- assuntos dos modelos ----------

// [nome, cor de fundo, cor da letra, ícone, categorias]
const GRUPOS_DE_MODELOS = [
  ["Loja e vendas", "#a4432a", "#ffffff", '<path d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 016 0"/>',
    ["Pacote Loja", "Lojas e achadinhos", "Promoção e vendas", "Loja (editorial)", "Vitrine e entrega", "Premium"]],
  ["Dia a dia", "#e9c48f", "#412402", '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.5 1.5M16.9 16.9l1.5 1.5M5.6 18.4l1.5-1.5M16.9 7.1l1.5-1.5"/>',
    ["Pacote Dias", "Dias da semana", "Bom dia e boa noite", "Frases e inspiração", "Café, doces e comida", "Comida e doces", "Treino e dia a dia", "Casa", "Estudos e faculdade"]],
  ["Datas e viagens", "#5f6f54", "#ffffff", '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M9 4v4M15 4v4"/>',
    ["Festa e aniversário", "Natal e datas", "Viagem e praia", "Viagem (cursiva)", "Viagem em stickers"]],
  ["Amor e família", "#e8c3bb", "#4a1b0c", '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
    ["Amor e casal", "Maternidade", "Floral e delicado"]],
  ["Fotografia", "#3f5c66", "#ffffff", '<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
    ["Pacote Fotografia", "Pacote Bastidores", "Fotografia", "Blogueira"]],
  ["Beleza e estilo", "#2b2420", "#ffffff", '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    ["Beleza e moda", "Unhas e cílios", "Crochê e artesanato", "Minimalista", "Editorial terra", "Gamer e neon"]],
];

// nomes que confundiam (havia "Pacote Fotografia" e "Fotografia")
const APELIDOS = { "Pacote Fotografia": "Frases de foto", "Pacote Dias": "Frases do dia", "Pacote Loja": "Frases de loja", "Pacote Bastidores": "Bastidores", "Fotografia": "Mais fotografia" };

function montarCategorias() {
  const tela = el("telaModelos");
  const aba = el("aba-temas");
  const grupo = aba.querySelector(":scope > .grupo");
  const chips = [...grupo.querySelectorAll(".chip")];
  const titulo = tela.querySelector(".barra-tela strong");
  const indice = (nome) => TEMAS.findIndex((t) => t.nome === nome);

  chips.forEach((c, i) => {
    c.textContent = APELIDOS[TEMAS[i].nome] || TEMAS[i].nome;
    c.append(criar("small", "", String(TEMAS[i].visuais.length)));
  });
  // categoria nova que ninguém listou vai para o último assunto
  const listadas = GRUPOS_DE_MODELOS.flatMap((a) => a[4]);
  GRUPOS_DE_MODELOS.at(-1)[4].push(...TEMAS.map((t) => t.nome).filter((n) => !listadas.includes(n)));

  const mostrarAssuntos = () => {
    tela.dataset.vista = "assuntos";
    titulo.textContent = "O que vamos criar?";
  };

  const mostrarLista = (assunto, nomeDaCategoria) => {
    const [nome, , , , categorias] = assunto;
    const busca = aba.querySelector(".busca input");
    if (busca.value) { busca.value = ""; busca.dispatchEvent(new Event("input")); }
    tela.dataset.vista = "lista";
    titulo.textContent = nome;
    chips.forEach((c, i) => {
      const onde = categorias.indexOf(TEMAS[i].nome);
      c.hidden = onde < 0;
      c.style.order = onde;
    });
    const chip = chips[indice(nomeDaCategoria || categorias[0])];
    chip.click();
    grupo.querySelector(".fila").scrollLeft = 0;
    el("telaModelos").querySelector(".painel").scrollTop = 0;
  };

  const quadros = criar("div", "assuntos");
  for (const assunto of GRUPOS_DE_MODELOS) {
    const [nome, fundo, letra, icone, categorias] = assunto;
    const b = botaoSimples("assunto", "", () => mostrarLista(assunto));
    b.style.background = fundo;
    b.style.color = letra;
    b.innerHTML = SVG(icone);
    const total = categorias.reduce((soma, n) => soma + (TEMAS[indice(n)]?.visuais.length || 0), 0);
    const texto = criar("span");
    texto.append(criar("strong", "", nome), criar("small", "", `${total} modelos`));
    b.append(texto);
    quadros.append(b);
  }
  aba.querySelector(".busca").after(quadros);

  const voltar = botaoSimples("chip voltar-assuntos", "‹", mostrarAssuntos);
  voltar.setAttribute("aria-label", "Voltar para os assuntos");
  titulo.before(voltar);

  // vindo do início ou do menu, começa nos assuntos; vindo do editor, fica onde estava
  const irBase = irPara;
  irPara = (destino, extra) => {
    const antes = el("app").dataset.tela;
    irBase(destino, extra);
    if (destino !== "modelos") return;
    tela.toggleAttribute("data-com-foto", Boolean(foto));
    if (antes !== "editor") mostrarAssuntos();
  };
  document.querySelector('.nav-baixo [data-aba="modelos"]').addEventListener("click", mostrarAssuntos);
  mostrarAssuntos();

  abrirCategoria = (nome) => {
    if (foto) tirarFoto();
    irPara("modelos");
    mostrarLista(GRUPOS_DE_MODELOS.find((a) => a[4].includes(nome)), nome);
  };
}

// ---------- fundo da prévia: um botão só, que troca a cada toque ----------

function montarFundo() {
  const opcoesDeFundo = [...document.querySelectorAll("[data-fundo]")];
  const botao = botaoSimples("chip com-icone", "", () => {
    const i = opcoesDeFundo.findIndex((o) => o.classList.contains("ativo"));
    opcoesDeFundo[(i + 1) % opcoesDeFundo.length].click();
    rotular();
  });
  const rotular = () => {
    const ativo = opcoesDeFundo.find((o) => o.classList.contains("ativo"));
    botao.innerHTML = ICONES.fundo + `<span>Fundo: ${ativo.textContent.toLowerCase()}</span>`;
  };
  rotular();
  el("editorSalvar").before(botao);
  document.querySelector(".fundos").hidden = true;
}

// ---------- tela Salvar: mostra a figurinha grande ----------

function montarPreviaDeSalvar() {
  const quadro = criar("div", "quadro-salvar");
  const tela = criar("canvas");
  tela.setAttribute("aria-label", "Como vai ficar");
  quadro.append(tela);
  el("aba-salvar").prepend(quadro);

  const pintar = () => {
    const previa = el("previa");
    const fundo = ["claro", "quadriculado"].find((f) => el("palco").classList.contains(f)) || "";
    quadro.className = `quadro-salvar ${fundo}`;
    quadro.hidden = !(figuraNaPrevia || foto);
    if (!quadro.hidden && previa.width > 1) mostrarEm(tela, foto ? previa : colocarNoFormato(previa));
  };
  el("aba-salvar").addEventListener("click", (e) => { if (e.target.closest(".chip")) setTimeout(pintar, 0); });

  const irBase = irPara;
  irPara = (destino, aba) => {
    if (destino === "salvar" && aba !== "meus" && foto) { selecionarSolto(null); comporPrevia(); }
    irBase(destino, aba);
    if (destino === "salvar" && aba !== "meus") { pintar(); setTimeout(pintar, 350); }
  };
}

// ---------- aviso visível na tela Salvar ----------

function montarSelo() {
  let selo, espera;
  const avisarBase = avisar;
  avisar = (mensagem) => {
    avisarBase(mensagem);
    if (!mensagem || el("app").dataset.tela !== "salvar") return;
    selo?.remove();
    selo = criar("div", "selo");
    selo.setAttribute("role", "status");
    selo.append(criar("b", "", mensagem.startsWith("Não") ? "!" : "✓"), criar("span", "", mensagem));
    document.body.append(selo);
    clearTimeout(espera);
    espera = setTimeout(() => selo.remove(), 4000);
  };
}

// ---------- "Meus" vazio: convite para começar ----------

function montarConvite() {
  const caixa = criar("div", "comecar");
  caixa.append(botaoSimples("chip ativo", "Criar minha primeira figurinha", () => irPara("modelos")));
  el("aba-salvos").prepend(caixa);
  const base = redesenharSalvos;
  redesenharSalvos = () => {
    caixa.hidden = favoritos.length > 0 || recentes.length > 0;
    base();
  };
}

montarCategorias();
montarFundo();
montarPreviaDeSalvar();
montarSelo();
montarConvite();
