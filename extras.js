// Extras: desfazer/refazer, zerar ajustes, "surpreenda-me" e "meus estilos".
// Tudo fica só neste aparelho.

const CHAVE_DOS_ESTILOS = "figurinhas.estilos";
const MAXIMO_DE_ESTILOS = 20;
const MAXIMO_DO_HISTORICO = 50;

let historico = [];
let posicaoNoHistorico = -1;
let esperaDoHistorico;
let desfazendo = false;
let ultimoSorteado = null;
let meusEstilos = [];
let redesenharEstilos = () => {};

const avisarDepois = (mensagem) => setTimeout(() => avisar(mensagem), 700);

// ---------- desfazer e refazer ----------

// Chamada a cada mudança (por aoMudar). Espera a pessoa parar de mexer e guarda um passo.
function anotarMudanca() {
  if (desfazendo) return;
  clearTimeout(esperaDoHistorico);
  esperaDoHistorico = setTimeout(gravarPasso, 600);
}

function gravarPasso() {
  clearTimeout(esperaDoHistorico);
  esperaDoHistorico = null;
  const item = itemAtual();
  if (posicaoNoHistorico >= 0 && igual(historico[posicaoNoHistorico], item)) return;
  historico = historico.slice(0, posicaoNoHistorico + 1);
  historico.push(item);
  if (historico.length > MAXIMO_DO_HISTORICO) historico.shift();
  posicaoNoHistorico = historico.length - 1;
  atualizarBotoesDoHistorico();
}

function irParaPasso(posicao) {
  if (esperaDoHistorico) gravarPasso(); // não perde o que foi feito há instantes
  const destino = posicaoNoHistorico + posicao;
  if (destino < 0 || destino >= historico.length) return;
  posicaoNoHistorico = destino;
  desfazendo = true;
  colocarNaTela(historico[destino]); // atualiza tudo e chama aoMudar na hora
  desfazendo = false;
  atualizarBotoesDoHistorico();
}

function atualizarBotoesDoHistorico() {
  const voltar = el("botaoDesfazer"), avancar = el("botaoRefazer");
  if (!voltar) return;
  voltar.disabled = posicaoNoHistorico <= 0 && !esperaDoHistorico;
  avancar.disabled = posicaoNoHistorico >= historico.length - 1;
}

// ---------- zerar e sortear ----------

function zerarAjustes() {
  estado.ajustes = { ...PADRAO, enfeites: [], emojis: [] };
  escolherEstilo(estado.estilo);
  avisarDepois("Ajustes zerados. O texto continua. Toque em ↶ para voltar.");
}

function surpreender() {
  const todos = TEMAS.flatMap((t) => t.visuais);
  let sorteado;
  do {
    sorteado = todos[Math.floor(Math.random() * todos.length)];
  } while (todos.length > 1 && sorteado === ultimoSorteado);
  ultimoSorteado = sorteado;
  aplicarVisual(sorteado);
  avisarDepois(`Sorteei o visual "${sorteado[0]}". Toque em 🎲 para outro ou em ↶ para voltar.`);
}

// ---------- meus estilos ----------

function lerEstilos() {
  const lista = lerGuardado(CHAVE_DOS_ESTILOS, []);
  if (!Array.isArray(lista)) return [];
  return lista.map((s) => {
    const item = arrumarItem({ linha1: "", linha2: "", estilo: s?.estilo, ajustes: s?.ajustes });
    return item && typeof s?.nome === "string" ? { nome: s.nome.slice(0, 40), estilo: item.estilo, ajustes: item.ajustes } : null;
  }).filter(Boolean);
}

function salvarEstiloAtual() {
  const { estilo, ajustes } = itemAtual();
  if (meusEstilos.some((s) => s.estilo === estilo && igual(s.ajustes, ajustes))) {
    avisar("Esse estilo já está guardado.");
    return;
  }
  if (meusEstilos.length >= MAXIMO_DE_ESTILOS) {
    avisar(`Cabem ${MAXIMO_DE_ESTILOS} estilos. Apague um em Meus.`);
    return;
  }
  const mesmoTipo = meusEstilos.filter((s) => s.estilo === estilo).length;
  meusEstilos = [{ nome: `${estilo} ${mesmoTipo + 1}`, estilo, ajustes }, ...meusEstilos];
  if (!guardar(CHAVE_DOS_ESTILOS, meusEstilos)) avisar("Este navegador não deixou guardar. O estilo some ao fechar.");
  else avisar("Estilo guardado em Meus > Meus estilos.");
  redesenharEstilos();
}

function usarEstilo(s) {
  estado.ajustes = { ...s.ajustes, enfeites: [...s.ajustes.enfeites], emojis: [...s.ajustes.emojis] };
  escolherEstilo(ESTILOS.findIndex((e) => e.nome === s.estilo)); // o texto continua o mesmo
}

function montarMeusEstilos() {
  meusEstilos = lerEstilos();
  const botao = criar("button", "chip", "+ Salvar o estilo atual");
  botao.type = "button";
  botao.addEventListener("click", salvarEstiloAtual);
  const vazio = criar("p", "rotulo", "Guarde a aparência (letra, cores, efeitos) para usar com outra frase.");
  const lista = criar("div", "visuais");
  const secao = criar("div", "grupo");
  secao.append(criar("span", "rotulo", "Meus estilos"), vazio, lista, botao);
  const aba = el("aba-salvos");
  aba.insertBefore(secao, aba.lastElementChild);

  let rodada = 0;
  redesenharEstilos = () => {
    const minhaVez = ++rodada;
    if (aba.hidden) return;
    vazio.hidden = meusEstilos.length > 0;
    lista.hidden = !meusEstilos.length;
    const fila = [];
    lista.replaceChildren(...meusEstilos.map((s) => {
      const caixa = criar("div", "salvo");
      const b = criar("button", "cartao");
      b.type = "button";
      const tela = criar("canvas");
      b.append(tela, criar("span", "", s.nome));
      b.addEventListener("click", () => usarEstilo(s));
      caixa.append(b, botaoDeApagar("Apagar", "Apagar mesmo?", () => {
        meusEstilos = meusEstilos.filter((x) => x !== s);
        guardar(CHAVE_DOS_ESTILOS, meusEstilos);
        redesenharEstilos();
      }));
      fila.push({ tela, s });
      return caixa;
    }));
    const proximo = () => {
      if (minhaVez !== rodada || !fila.length) return;
      const { tela, s } = fila.shift();
      const texto = lerOpcoes();
      const op = { ...s.ajustes, linha1: texto.linha1, linha2: texto.linha2 };
      if (!op.linha1 && !op.linha2) op.linha1 = "Aa";
      mostrarEm(tela, desenhar(ESTILOS.find((e) => e.nome === s.estilo), op, 0.12));
      setTimeout(proximo, 0);
    };
    carregarFontes(lerOpcoes()).then(proximo);
  };

  // a aba Salvos já chama redesenharSalvos: junta o desenho dos estilos nela
  const original = redesenharSalvos;
  redesenharSalvos = () => { original(); redesenharEstilos(); };
}

// ---------- botões na tela ----------

const SVG = (caminhos) => `<svg viewBox="0 0 24 24" aria-hidden="true">${caminhos}</svg>`;
const ICONES = {
  coracao: SVG('<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>'),
  camera: SVG('<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>'),
  fechar: SVG('<path d="M6 6l12 12M18 6L6 18"/>'),
  fundo: SVG('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 010 16z" fill="currentColor"/>'),
  lua: SVG('<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>'),
  sol: SVG('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.5 1.5M16.9 16.9l1.5 1.5M5.6 18.4l1.5-1.5M16.9 7.1l1.5-1.5"/>'),
  voltar: SVG('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>'),
  avancar: SVG('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/>'),
  dado: SVG('<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r="1" fill="currentColor" stroke="none"/>'),
};

function botaoNaPrevia(id, icone, rotulo, aoTocar, texto) {
  const b = criar("button", "botao-previa");
  b.type = "button";
  b.id = id;
  b.innerHTML = icone + (texto ? `<span>${texto}</span>` : "");
  b.setAttribute("aria-label", rotulo);
  b.title = rotulo;
  b.addEventListener("click", aoTocar);
  return b;
}

function montarExtras() {
  const barra = criar("div", "barra-previa");
  const esquerda = criar("div", "grupo-previa");
  esquerda.append(
    botaoNaPrevia("botaoDesfazer", ICONES.voltar, "Desfazer", () => irParaPasso(-1)),
    botaoNaPrevia("botaoRefazer", ICONES.avancar, "Refazer", () => irParaPasso(1)));
  barra.append(esquerda, botaoNaPrevia("botaoSurpresa", ICONES.dado, "Surpreenda-me: sorteia um visual", surpreender, "Surpreenda-me"));
  el("palco").append(barra);
  atualizarBotoesDoHistorico();

  const zerar = criar("button", "chip", "Zerar ajustes");
  zerar.type = "button";
  zerar.addEventListener("click", zerarAjustes);
  const fila = criar("div", "fila");
  fila.append(zerar);
  const grupo = criar("div", "grupo");
  grupo.append(criar("span", "rotulo", "Recomeçar o visual"), fila);
  el("aba-texto").append(grupo);

  montarMeusEstilos();

  // Ctrl+Z e Ctrl+Y fora dos campos de texto
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const tecla = e.key.toLowerCase();
    if (tecla === "z") { e.preventDefault(); irParaPasso(e.shiftKey ? 1 : -1); }
    else if (tecla === "y") { e.preventDefault(); irParaPasso(1); }
  });
}
