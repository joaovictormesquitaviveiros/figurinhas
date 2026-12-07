// Favoritos, últimos textos e "continuar de onde parou".
// Tudo fica guardado só neste aparelho (localStorage). A última foto fica guardada à parte (pro.js).

const CHAVES = {
  atual: "figurinhas.atual",
  favoritos: "figurinhas.favoritos",
  recentes: "figurinhas.recentes",
};
const MAXIMO_DE_FAVORITOS = 30;
const MAXIMO_DE_RECENTES = 10;

function lerGuardado(chave, reserva) {
  try {
    return JSON.parse(localStorage.getItem(chave)) ?? reserva;
  } catch {
    return reserva; // dado estragado ou armazenamento bloqueado
  }
}

function guardar(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
}

// Deixa um item guardado no formato atual, ignorando o que não fizer sentido.
// Assim, ajustes criados em versões futuras não quebram o que já foi salvo.
function arrumarItem(item) {
  if (!item || typeof item.linha1 !== "string" || typeof item.linha2 !== "string") return null;
  const ajustes = {};
  for (const [chave, padrao] of Object.entries(PADRAO)) {
    const v = item.ajustes?.[chave];
    if (Array.isArray(padrao)) ajustes[chave] = Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
    else ajustes[chave] = typeof v === typeof padrao ? v : padrao;
  }
  const estilo = ESTILOS.some((e) => e.nome === item.estilo) ? item.estilo : ESTILOS[0].nome;
  return { linha1: item.linha1, linha2: item.linha2, estilo, ajustes };
}

function lerLista(chave) {
  const lista = lerGuardado(chave, []);
  return Array.isArray(lista) ? lista.map(arrumarItem).filter(Boolean) : [];
}

function itemAtual() {
  return arrumarItem({
    linha1: el("linha1").value,
    linha2: el("linha2").value,
    estilo: ESTILOS[estado.estilo].nome,
    ajustes: estado.ajustes,
  });
}

const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const temConteudo = (i) => Boolean(i.linha1.trim() || i.linha2.trim() || i.ajustes.emojis.length);
const indiceDoEstilo = (item) => ESTILOS.findIndex((e) => e.nome === item.estilo);

function colocarNaTela(item) {
  estado.textoMexido = true;
  el("linha1").value = item.linha1;
  el("linha2").value = item.linha2;
  estado.ajustes = { ...item.ajustes };
  escolherEstilo(indiceDoEstilo(item));
}

let favoritos = [];
let recentes = [];
let esperaGuardar;
let redesenharSalvos = () => {};

function atualizarCoracao() {
  const marcado = favoritos.some((f) => igual(f, itemAtual()));
  const b = el("botaoFavorito");
  b.innerHTML = `${ICONES.coracao}<span>${marcado ? "Favorito" : "Favoritar"}</span>`;
  b.setAttribute("aria-pressed", marcado);
  b.classList.toggle("ativo", marcado);
  b.disabled = !temConteudo(itemAtual());
}

const guardarAtual = () => guardar(CHAVES.atual, itemAtual());

// Chamada a cada mudança na figurinha.
function aoMudar() {
  atualizarCoracao();
  anotarMudanca(); // histórico de desfazer (extras.js)
  clearTimeout(esperaGuardar);
  esperaGuardar = setTimeout(guardarAtual, 400);
}

function alternarFavorito() {
  const item = itemAtual();
  if (!temConteudo(item)) return;
  const sem = favoritos.filter((f) => !igual(f, item));
  if (sem.length < favoritos.length) {
    favoritos = sem;
    avisar("Tirado dos favoritos.");
  } else if (favoritos.length >= MAXIMO_DE_FAVORITOS) {
    avisar(`Cabem ${MAXIMO_DE_FAVORITOS} favoritos. Apague um em Meus.`);
    return;
  } else {
    favoritos = [item, ...favoritos];
    avisar("Guardado nos favoritos (aba Meus).");
  }
  if (!guardar(CHAVES.favoritos, favoritos)) avisar("Este navegador não deixou guardar. Os favoritos somem ao fechar.");
  atualizarCoracao();
  redesenharSalvos();
}

// Entra na lista quando a pessoa salva, copia ou compartilha.
function registrarRecente() {
  const item = itemAtual();
  if (!temConteudo(item)) return;
  recentes = [item, ...recentes.filter((r) => !igual(r, item))].slice(0, MAXIMO_DE_RECENTES);
  guardar(CHAVES.recentes, recentes);
  redesenharSalvos();
}

// Botão que pede um segundo toque antes de apagar.
function botaoDeApagar(texto, confirmacao, apagar) {
  const b = criar("button", "chip apagar", texto);
  b.type = "button";
  let espera;
  b.addEventListener("click", () => {
    if (b.dataset.certeza) { apagar(); return; }
    b.dataset.certeza = "sim";
    b.textContent = confirmacao;
    espera = setTimeout(() => { delete b.dataset.certeza; b.textContent = texto; }, 3000);
  });
  return b;
}

function montarSalvos() {
  favoritos = lerLista(CHAVES.favoritos);
  recentes = lerLista(CHAVES.recentes);

  const listaFavoritos = criar("div", "visuais");
  const listaRecentes = criar("div", "visuais");
  const semFavoritos = criar("p", "rotulo", "Nenhum ainda. Toque em Favoritar, no canto da prévia.");
  const semRecentes = criar("p", "rotulo", "Aparecem aqui os textos que você salvar, copiar ou compartilhar.");
  const limpar = criar("div", "fila");
  el("aba-salvos").append(
    criar("span", "rotulo", "Favoritos"), semFavoritos, listaFavoritos,
    criar("span", "rotulo", "Últimos textos"), semRecentes, listaRecentes, limpar,
    criar("p", "rotulo", "Ficam só neste aparelho. Limpar os dados do navegador apaga tudo."));

  let rodada = 0;
  redesenharSalvos = () => {
    const minhaVez = ++rodada;
    if (el("aba-salvos").hidden) return;
    semFavoritos.hidden = favoritos.length > 0;
    semRecentes.hidden = recentes.length > 0;

    const fila = [];
    listaFavoritos.hidden = !favoritos.length;
    listaFavoritos.replaceChildren(...favoritos.map((item) => {
      const caixa = criar("div", "salvo");
      const b = criar("button", "cartao");
      b.type = "button";
      const tela = criar("canvas");
      b.append(tela, criar("span", "", semMarcas(item.linha1 || item.linha2) || "Emojis"));
      b.addEventListener("click", () => colocarNaTela(item));
      caixa.append(b, botaoDeApagar("Apagar", "Apagar mesmo?", () => {
        favoritos = favoritos.filter((f) => f !== item);
        guardar(CHAVES.favoritos, favoritos);
        atualizarCoracao();
        redesenharSalvos();
      }));
      fila.push({ tela, item });
      return caixa;
    }));

    // em galeria, com o desenho de cada um
    listaRecentes.hidden = !recentes.length;
    listaRecentes.replaceChildren(...recentes.map((item) => {
      const b = criar("button", "cartao");
      b.type = "button";
      const tela = criar("canvas");
      b.append(tela, criar("span", "", semMarcas(item.linha1 || item.linha2) || "Emojis"));
      b.addEventListener("click", () => colocarNaTela(item));
      fila.push({ tela, item });
      return b;
    }));
    limpar.replaceChildren();
    if (recentes.length) {
      limpar.append(botaoDeApagar("Limpar últimos", "Limpar mesmo?", () => {
        recentes = [];
        guardar(CHAVES.recentes, recentes);
        redesenharSalvos();
      }));
    }

    const proximo = () => {
      if (minhaVez !== rodada || !fila.length) return;
      const { tela, item } = fila.shift();
      const op = { ...item.ajustes, linha1: item.linha1.trim(), linha2: item.linha2.trim() };
      mostrarEm(tela, desenhar(ESTILOS[indiceDoEstilo(item)], op, 0.12));
      setTimeout(proximo, 0);
    };
    carregarFontes(lerOpcoes()).then(proximo);
  };

  el("botaoFavorito").addEventListener("click", alternarFavorito);
  window.addEventListener("pagehide", guardarAtual);
  document.addEventListener("visibilitychange", () => { if (document.hidden) guardarAtual(); });
}

// Reabre o último trabalho, se houver.
function continuarDeOndeParou() {
  const item = arrumarItem(lerGuardado(CHAVES.atual, null));
  if (item) colocarNaTela(item);
}
