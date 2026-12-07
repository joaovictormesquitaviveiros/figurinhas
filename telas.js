// Acabamento das telas: categorias, fundo da prévia, prévia ao salvar e avisos.

const nomeCurto = (nome) => nome.replace("Pacote ", "");

// ---------- categorias dos modelos ----------

function montarCategorias() {
  const grupo = el("aba-temas").querySelector(":scope > .grupo");
  const chips = [...grupo.querySelectorAll(".chip")];
  // encurta só quando não fica igual a outra categoria
  chips.forEach((c, i) => {
    const curto = nomeCurto(TEMAS[i].nome);
    c.textContent = TEMAS.some((t, j) => j !== i && t.nome === curto) ? TEMAS[i].nome : curto;
  });

  const todas = botaoSimples("chip ver-todas", "", () => abrir(!grupo.classList.contains("aberta")));
  const abrir = (sim) => {
    grupo.classList.toggle("aberta", sim);
    todas.textContent = sim ? "Fechar" : `Ver todas`;
    todas.setAttribute("aria-expanded", sim);
  };
  grupo.append(todas);
  chips.forEach((c) => c.addEventListener("click", () => abrir(false)));
  abrir(false);

  // o nome no botão ficou curto: escolhe pela posição
  abrirCategoria = (nome) => {
    if (foto) tirarFoto();
    const chip = chips[TEMAS.findIndex((t) => t.nome === nome)];
    chip?.click();
    irPara("modelos");
    if (chip) chip.parentElement.scrollLeft = chip.offsetLeft - chip.parentElement.offsetLeft;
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
