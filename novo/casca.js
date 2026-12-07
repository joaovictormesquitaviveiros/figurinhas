// A "casca" do app novo: usa todas as funções do app antigo e muda só as telas.
// Início com os temas, editor em tela cheia com botões por cima e uma fita de modelos embaixo.

// ---------- letras: não esperar todas para começar ----------

const carregarTodasAsLetras = carregarFontes;
carregarFontes = async (op) => {
  const nomes = new Set([ESTILOS[estado.estilo].nome, op.destaqueFonte, op.fontePequena]);
  (op.modelo?.linhas || []).forEach((l) => l.s.forEach((p) => nomes.add(p.f)));
  const partes = ESTILOS.filter((e) => nomes.has(e.nome)).flatMap((e) => [e.grande, e.pequena]);
  partes.push({ fonte: "F Bagel", peso: 400 });
  const amostra = `${op.linha1 || ""}${op.linha2 || ""}` || "Aa";
  await Promise.allSettled(partes.map((p) => document.fonts.load(`${p.peso} 100px "${p.fonte}"`, amostra)));
};

// alguns modelos têm uma linha grande só: junta as duas da frase da pessoa para nada sumir
const criarMontagemBase = criarMontagem;
criarMontagem = (receita, ...resto) => {
  const campo = el("linha1");
  const original = campo.value;
  if ("cts".includes(receita[0])) campo.value = original.replace(/\n/g, " ");
  const montagem = criarMontagemBase(receita, ...resto); // lê o campo antes de esperar
  campo.value = original;
  return montagem;
};

// ---------- início: dois botões e os temas à vista ----------

clearInterval(trocaDoDestaque);
desenharInicio = () => {};

function montarInicioNovo() {
  const titulo = el("telaInicio").querySelector(".heroi h2");
  titulo.innerHTML = "<em>Figurinhas</em>";
  el("telaInicio").querySelector(".heroi p").textContent = "Escreva na sua foto ou crie só a figurinha.";
  document.querySelector(".inicio-acoes").prepend(el("inicioFoto"));
  caixaDoInicio.replaceChildren();

  caixaDoInicio.append(criar("h3", "titulo-temas", "Temas"));
  const quadros = criar("div", "temas-inicio");
  GRUPOS_DE_MODELOS.forEach(([nome, icone, categorias], i) => {
    const b = botaoSimples("assunto", "", () => {
      if (foto) tirarFoto();
      irPara("modelos");
      document.querySelectorAll("#aba-temas .assunto")[i].click();
    });
    b.innerHTML = SVG(icone);
    const total = categorias.reduce((soma, n) => soma + (TEMAS.find((t) => t.nome === n)?.visuais.length || 0), 0);
    const texto = criar("span");
    texto.append(criar("strong", "", nome), criar("small", "", `${total} modelos`));
    b.append(texto);
    quadros.append(b);
  });
  caixaDoInicio.append(quadros);
}

// ---------- fita de baixo no editor ----------

const fita = criar("div", "fita");
const fitaNomes = criar("div", "fita-nomes");
const fitaItens = criar("div", "fita-itens");
fita.append(fitaNomes, fitaItens);

let chaveDaFita = "";
let rodadaDaFita = 0;
let tipoDaFita = 0;
let numeroDaFoto = 0;

const textoDigitado = () => (estado.textoMexido ? `${el("linha1").value}|${el("linha2").value}` : "");

function botaoDaFita(rotulo, aoTocar) {
  const b = botaoSimples("fita-item", "", () => {
    fitaItens.querySelectorAll(".fita-item").forEach((o) => o.classList.toggle("ativo", o === b));
    aoTocar();
  });
  b.setAttribute("aria-label", rotulo);
  b.append(criar("canvas"));
  fitaItens.append(b);
  return b;
}

function nomeNaFita(texto, ativo, aoTocar) {
  const b = botaoSimples(ativo ? "ativo" : "", texto, aoTocar);
  fitaNomes.append(b);
}

// Com foto: os tipos e as montagens prontas.
async function fitaDeMontagens(usarPrimeira) {
  const minhaVez = ++rodadaDaFita;
  MONTAGENS_POR_FOTO.forEach(([nome], i) => nomeNaFita(nome, i === tipoDaFita, () => { tipoDaFita = i; pintarFita(true); }));
  const olhar = lerAFoto();
  const analise = analisarFoto(foto.mini);
  const receitas = MONTAGENS_POR_FOTO[tipoDaFita][1];
  const espera = criar("p", "fita-espera", "Preparando as montagens...");
  fitaItens.append(espera);
  for (let i = 0; i < receitas.length; i++) {
    const m = await criarMontagem(receitas[i], olhar, analise, i);
    if (minhaVez !== rodadaDaFita || !foto) return;
    if (!m) continue;
    espera.remove();
    const b = botaoDaFita(`Montagem ${m.linha1.replace(/\n/g, " ")}`, () => usarMontagem(m));
    miniaturaDaMontagem(b.firstChild, m);
    if (usarPrimeira) {
      usarPrimeira = false;
      b.click();
    }
    await new Promise((ok) => setTimeout(ok, 0));
  }
}

// Sem foto: os modelos do tema escolhido.
async function fitaDeModelos() {
  const minhaVez = ++rodadaDaFita;
  const atual = TEMAS[estado.tema];
  const grupo = GRUPOS_DE_MODELOS.find((g) => g[2].includes(atual.nome)) || GRUPOS_DE_MODELOS[0];
  for (const nome of grupo[2]) {
    const i = TEMAS.findIndex((t) => t.nome === nome);
    if (i < 0) continue;
    nomeNaFita(APELIDOS[nome] || nome, i === estado.tema, () => { document.querySelectorAll("#aba-temas > .grupo .chip")[i].click(); pintarFita(true); });
  }
  const itens = atual.visuais.map((visual) => [visual, botaoDaFita(`Modelo ${visual[0]}`, () => aplicarVisual(visual))]);
  for (const [visual, b] of itens) {
    const exemplo = visual[2]?.exemplo || ["Aa", ""];
    await carregarFontes({ ...ajustesDoVisual(visual), linha1: exemplo[0], linha2: exemplo[1] || "" });
    if (minhaVez !== rodadaDaFita) return;
    pintarVisual(b.firstChild, visual, false);
  }
}

function pintarFita(forcar, usarPrimeira) {
  if (el("app").dataset.tela !== "editor") return;
  const chave = foto
    ? `foto:${numeroDaFoto}:${tipoDaFita}:${textoDigitado()}`
    : `modelos:${estado.tema}:${textoDigitado()}`;
  if (!forcar && chave === chaveDaFita) return;
  chaveDaFita = chave;
  fitaNomes.replaceChildren();
  fitaItens.replaceChildren();
  if (foto) fitaDeMontagens(usarPrimeira);
  else fitaDeModelos();
  fitaNomes.querySelector(".ativo")?.scrollIntoView({ block: "nearest", inline: "center" });
}

// deslizar a prévia para o lado troca de modelo ou de montagem
function ligarDeslize() {
  let inicio = null;
  const tela = el("previa");
  tela.addEventListener("pointerdown", (e) => {
    inicio = null;
    if (pincel.ligado || !e.isPrimary) return;
    if (foto) {
      const p = pontoNaFoto(e);
      if (soltoNoPonto(p) || pontoNaFrase(p, foto) || fraseNoPonto(p) >= 0) return;
    } else if (pecaNoPonto(e)) return;
    inicio = { x: e.clientX, y: e.clientY };
  }, true);
  tela.addEventListener("pointerup", (e) => {
    if (!inicio) return;
    const dx = e.clientX - inicio.x, dy = e.clientY - inicio.y;
    inicio = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const itens = [...fitaItens.querySelectorAll(".fita-item")];
    if (!itens.length) return;
    const i = itens.findIndex((b) => b.classList.contains("ativo"));
    const proximo = itens[i < 0 ? 0 : (i + (dx < 0 ? 1 : itens.length - 1)) % itens.length];
    proximo.click();
    proximo.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });
}

// ---------- editor ----------

function montarEditorNovo() {
  el("palco").append(el("barraFerramentas"));
  el("folha").before(fita);
  el("editorModelos").textContent = "‹";
  el("editorModelos").setAttribute("aria-label", "Voltar aos temas");

  // foto nova vai direto para o editor, com a primeira montagem se veio do início
  aoAbrirFoto = () => {
    const doInicio = el("app").dataset.tela !== "editor";
    numeroDaFoto++;
    irPara("editor");
    fecharFolha();
    setTimeout(() => pintarFita(true, doInicio), 60);
  };
  abrirMontagens = () => { fecharFolha(); pintarFita(true); };

  const irBase = irPara;
  irPara = (...a) => {
    irBase(...a);
    if (a[0] === "editor") setTimeout(() => pintarFita(), 80);
  };
  const tirarBase = tirarFoto;
  tirarFoto = () => { tirarBase(); setTimeout(() => pintarFita(), 80); };

  // ao fechar a gaveta de uma ferramenta, a fita volta (com a frase nova, se mudou)
  new MutationObserver(() => { if (el("folha").hidden) pintarFita(); })
    .observe(el("folha"), { attributes: true, attributeFilter: ["hidden"] });
  ligarDeslize();
}

montarInicioNovo();
montarEditorNovo();
irPara("inicio");

// o começo do app antigo espera todas as letras: aqui a prévia não fica presa nisso
agendado = false;
atualizar();
carregarTodasAsLetras(lerOpcoes()).then(() => { atualizar(); chaveDaFita = ""; pintarFita(); });
