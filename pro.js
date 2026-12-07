// Camada "app profissional": início com vitrine, menu de baixo, busca, favoritos de modelos,
// menu da frase na foto, dicas, instalação e a última foto guardada no aparelho.

const CHAVE_GOSTEI = "figurinhas.modelos-favoritos";
const CHAVE_DICAS = "figurinhas.dicas-vistas";
const CHAVE_INSTALAR = "figurinhas.instalar-fechado";
const semAcento = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const guardados = lerGuardado(CHAVE_GOSTEI, []);
const gostei = new Set(Array.isArray(guardados) ? guardados : []);

function botaoSimples(classe, texto, aoTocar) {
  const b = criar("button", classe, texto);
  b.type = "button";
  b.addEventListener("click", aoTocar);
  return b;
}

// Desenha um modelo num canvas (com a frase da pessoa, se ela já escreveu).
function pintarVisual(destino, visual, sobreFoto) {
  const texto = lerOpcoes();
  const op = { ...ajustesDoVisual(visual), linha1: texto.linha1, linha2: texto.linha2 };
  const exemplo = visual[2] && visual[2].exemplo;
  if (exemplo && !estado.textoMexido) { op.linha1 = exemplo[0]; op.linha2 = exemplo[1] || ""; }
  if (!op.linha1 && !op.linha2) op.linha1 = "Aa";
  const figura = desenhar(ESTILOS[estiloDoVisual(visual)], op, 0.2);
  mostrarEm(destino, sobreFoto && foto ? miniaturaNaFoto(figura) : figura);
}

// Desenha um de cada vez para a tela não travar.
function pintarEmFila(tarefas, valeAinda) {
  const proximo = () => {
    if (!tarefas.length || !valeAinda()) return;
    tarefas.shift()();
    setTimeout(proximo, 0);
  };
  carregarFontes(lerOpcoes()).then(proximo);
}

// ---------- início ----------

let rodadaDoInicio = 0;
let caixaDoInicio;
let trocaDoDestaque; // relógio que troca a figurinha em destaque
let olheiro; // faz os blocos surgirem quando entram na tela
const semMovimento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Bloco do início: número romano, título e conteúdo.
function bloco(numero, titulo, classe, ...nos) {
  const s = criar("section", `bloco ${classe}`);
  const h = criar("h3");
  h.append(criar("i", "", numero), titulo);
  s.append(h, ...nos);
  return s;
}

function surgirAoRolar(blocos) {
  olheiro?.disconnect();
  if (semMovimento() || !("IntersectionObserver" in window)) return;
  olheiro = new IntersectionObserver((vistos) => {
    for (const v of vistos) if (v.isIntersecting) { v.target.classList.add("visivel"); olheiro.unobserve(v.target); }
  }, { threshold: 0.08 });
  for (const b of blocos) { b.classList.add("surgir"); olheiro.observe(b); }
}

// Faixa de palavras passando, como em site de revista (duas cópias para não ter buraco).
function faixaDePalavras() {
  const faixa = criar("div", "faixa");
  faixa.setAttribute("aria-hidden", "true");
  const trilho = criar("div");
  const palavras = TEMAS.slice(0, 4).map((t) => t.nome.replace("Pacote ", "").toLowerCase()).join("  ·  ");
  trilho.append(criar("span", "", `${palavras}  ·  `.repeat(2)), criar("span", "", `${palavras}  ·  `.repeat(2)));
  faixa.append(trilho);
  return faixa;
}

function abrirModelo(visual) {
  if (foto) tirarFoto();
  estado.textoMexido = false;
  aplicarVisual(visual);
  irPara("editor");
}

function abrirCategoria(nome) {
  if (foto) tirarFoto();
  const chip = [...document.querySelectorAll("#aba-temas > .grupo .chip")].find((c) => c.textContent === nome);
  chip?.click();
  irPara("modelos");
}

function desenharInicio() {
  const minhaVez = ++rodadaDoInicio;
  const tarefas = [];
  const cartao = (rotulo, aoTocar, pintar) => {
    const b = botaoSimples("cartao", "", aoTocar);
    const tela = criar("canvas");
    b.append(tela, criar("span", "", rotulo));
    tarefas.push(() => pintar(tela));
    return b;
  };
  const comExemplo = (v) => ({ ...ajustesDoVisual(v), linha1: v[2].exemplo[0], linha2: v[2].exemplo[1] || "" });

  const vitrine = TEMAS.slice(0, 4).flatMap((t) => t.visuais);
  // começa na figurinha do dia e vai trocando sozinho
  let vez = Math.floor(Date.now() / 86400000) % vitrine.length;
  const destaque = botaoSimples("destaque", "", () => abrirModelo(vitrine[vez]));
  const telaDestaque = criar("canvas");
  destaque.append(telaDestaque);
  const pintarDestaque = () => {
    const v = vitrine[vez];
    destaque.setAttribute("aria-label", `Em destaque: ${v[0]}`);
    mostrarEm(telaDestaque, desenhar(ESTILOS[estiloDoVisual(v)], comExemplo(v), 0.35));
  };
  tarefas.push(pintarDestaque);
  const usar = botaoSimples("usar-este", "Usar este →", () => abrirModelo(vitrine[vez]));
  clearInterval(trocaDoDestaque);
  if (!semMovimento()) {
    trocaDoDestaque = setInterval(() => {
      if (document.hidden || el("app").dataset.tela !== "inicio") return;
      destaque.classList.add("trocando");
      setTimeout(() => {
        vez = (vez + 1) % vitrine.length;
        pintarDestaque();
        destaque.classList.remove("trocando");
      }, 350);
    }, 3800);
  }

  // seções numeradas, como num site
  const pacotes = criar("div", "lista-pacotes");
  const linha = (numero, nome, detalhe, aoTocar) => {
    const b = botaoSimples("linha-pacote", "", aoTocar);
    b.append(criar("b", "", numero), criar("strong", "", nome), criar("small", "", detalhe));
    return b;
  };
  // o primeiro pacote vira um cartão grande com amostra
  const [primeiro, ...outros] = TEMAS.slice(0, 4);
  const grande = botaoSimples("pacote-grande", "", () => abrirCategoria(primeiro.nome));
  const amostra = criar("canvas");
  const legenda = criar("span", "legenda");
  legenda.append(criar("b", "", "01"), criar("strong", "", primeiro.nome.replace("Pacote ", "")), criar("small", "", `${primeiro.visuais.length} modelos →`));
  grande.append(amostra, legenda);
  const modeloDaAmostra = primeiro.visuais[0];
  tarefas.push(() => mostrarEm(amostra, desenhar(ESTILOS[estiloDoVisual(modeloDaAmostra)], comExemplo(modeloDaAmostra), 0.3)));
  pacotes.append(
    ...outros.map((t, i) => linha(`0${i + 2}`, t.nome.replace("Pacote ", ""), `${t.visuais.length} modelos →`, () => abrirCategoria(t.nome))),
    linha("05", "Todos os modelos", `${TEMAS.length} categorias →`, () => { if (foto) tirarFoto(); irPara("modelos"); }));

  const comoFunciona = criar("div", "passos-site");
  for (const [nome, texto] of [["Escolha", "Pegue um modelo pronto ou comece pela sua foto."],
    ["Personalize", "Troque a frase, as cores e coloque enfeites."], ["Publique", "Salve a imagem e use nos seus stories."]]) {
    const caixa = criar("div");
    caixa.append(criar("strong", "", nome), criar("span", "", texto));
    comoFunciona.append(caixa);
  }

  const vistos = [];
  for (const item of [...favoritos, ...recentes]) if (!vistos.some((o) => igual(o, item))) vistos.push(item);
  const trabalhos = criar("div", "grade-inicio tres");
  trabalhos.append(...vistos.slice(0, 6).map((item) => cartao(semMarcas(item.linha1 || item.linha2) || "Emojis",
    () => { if (foto) tirarFoto(); colocarNaTela(item); irPara("editor"); },
    (tela) => mostrarEm(tela, desenhar(ESTILOS[indiceDoEstilo(item)],
      { ...item.ajustes, linha1: item.linha1.trim(), linha2: item.linha2.trim() }, 0.15)))));

  const blocos = [
    bloco("I", "Em destaque", "escuro", destaque, usar),
    bloco("II", "Pacotes", "claro", grande, pacotes),
    bloco("III", "Seus trabalhos", "creme", vistos.length ? trabalhos : criar("p", "rotulo", "O que você salvar ou favoritar aparece aqui.")),
    bloco("IV", "Como funciona", "claro", comoFunciona),
  ];
  caixaDoInicio.replaceChildren(faixaDePalavras(), ...blocos);
  surgirAoRolar(blocos);
  pintarEmFila(tarefas, () => minhaVez === rodadaDoInicio);
}

// ---------- menu de baixo ----------

function montarMenuDeBaixo() {
  const nav = criar("nav", "nav-baixo");
  const itens = [
    ["inicio", "Início", '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', () => irPara("inicio")],
    ["modelos", "Modelos", '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>', () => { if (el("app").dataset.tela === "modelos") return; if (foto) tirarFoto(); irPara("modelos"); }],
    ["meus", "Meus", '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>', () => irPara("salvar", "meus")],
  ];
  for (const [aba, nome, desenho, aoTocar] of itens) {
    const b = botaoSimples("", "", aoTocar);
    b.dataset.aba = aba;
    b.innerHTML = SVG(desenho) + `<span>${nome}</span>`;
    nav.append(b);
  }
  el("app").append(nav);

  const irParaBase = irPara;
  irPara = (tela, aba) => {
    const meus = tela === "salvar" && aba === "meus";
    el("app").dataset.aba = meus ? "meus" : tela;
    irParaBase(tela);
    document.querySelector("#telaSalvar .barra-tela strong").textContent = meus ? "Meus trabalhos" : "Salvar";
    nav.querySelectorAll("button").forEach((b) => b.classList.toggle("ativo", b.dataset.aba === el("app").dataset.aba));
    if (tela === "inicio") desenharInicio();
    if (tela !== "editor") esconderBarraDaFrase();
  };

  // na tela "Meus", tocar num trabalho abre o editor
  el("aba-salvos").addEventListener("click", (e) => {
    if (el("app").dataset.aba === "meus" && e.target.closest(".cartao")) irPara("editor");
  });
}

// ---------- busca e favoritos de modelos ----------

const chaveDoVisual = (tema, visual) => `${tema.nome}/${visual[0]}`;

function coracaoDoModelo(chave, aoMudarGosto) {
  const s = criar("span", "gostei");
  s.innerHTML = ICONES.coracao;
  s.setAttribute("role", "button");
  s.setAttribute("aria-label", "Favoritar modelo");
  const pintar = () => {
    s.classList.toggle("ativo", gostei.has(chave));
  };
  s.addEventListener("click", (e) => {
    e.stopPropagation();
    if (gostei.has(chave)) gostei.delete(chave);
    else gostei.add(chave);
    guardar(CHAVE_GOSTEI, [...gostei]);
    pintar();
    aoMudarGosto?.();
  });
  pintar();
  return s;
}

function montarBusca() {
  const aba = el("aba-temas");
  const grade = aba.querySelector(".visuais");
  const linha = criar("div", "busca");
  const campo = criar("input");
  Object.assign(campo, { type: "search", placeholder: "Buscar: café, praia, loja...", autocomplete: "off" });
  campo.setAttribute("aria-label", "Buscar modelo");
  let soFavoritos = false;
  const favoritosBotao = botaoSimples("chip com-icone", "", () => {
    soFavoritos = !soFavoritos;
    favoritosBotao.classList.toggle("ativo", soFavoritos);
    procurar();
  });
  favoritosBotao.innerHTML = `${ICONES.coracao}<span>Favoritos</span>`;
  linha.append(campo, favoritosBotao);
  const achados = criar("div", "visuais achados");
  const nada = criar("p", "rotulo", "");
  nada.hidden = true;
  aba.prepend(linha);
  aba.append(nada, achados);

  const marcarGrade = () => {
    const tema = TEMAS[estado.tema];
    [...grade.children].forEach((b, i) => {
      b.querySelector(".gostei")?.remove();
      if (tema.visuais[i]) b.append(coracaoDoModelo(chaveDoVisual(tema, tema.visuais[i])));
    });
  };
  new MutationObserver(marcarGrade).observe(grade, { childList: true });
  marcarGrade();

  let rodada = 0;
  function procurar() {
    const minhaVez = ++rodada;
    const palavra = semAcento(campo.value.trim());
    const ativa = Boolean(palavra) || soFavoritos;
    aba.classList.toggle("procurando", ativa);
    nada.hidden = true;
    achados.replaceChildren();
    if (!ativa) { marcarGrade(); desenharVisuais(); return; }

    const lista = [];
    for (const tema of TEMAS) {
      for (const visual of tema.visuais) {
        const frases = visual[2]?.exemplo || tema.frases.flat();
        const onde = semAcento(`${tema.nome} ${visual[0]} ${frases.join(" ")}`.replace(/\*/g, "").replace(/\n/g, " "));
        if (palavra && !onde.includes(palavra)) continue;
        if (soFavoritos && !gostei.has(chaveDoVisual(tema, visual))) continue;
        lista.push([tema, visual]);
      }
    }
    nada.hidden = lista.length > 0;
    nada.textContent = soFavoritos && !gostei.size ? "Toque no coração de um modelo para guardar aqui." : "Nada encontrado. Tente outra palavra.";
    const tarefas = [];
    achados.classList.toggle("com-foto", Boolean(foto));
    achados.append(...lista.slice(0, 40).map(([tema, visual]) => {
      const b = botaoSimples("cartao", "", () => { aplicarVisual(visual); irPara("editor"); });
      const tela = criar("canvas");
      b.append(tela, criar("span", "", `${visual[0]} · ${tema.nome}`),
        coracaoDoModelo(chaveDoVisual(tema, visual), () => { if (soFavoritos) procurar(); }));
      tarefas.push(() => pintarVisual(tela, visual, true));
      return b;
    }));
    pintarEmFila(tarefas, () => minhaVez === rodada);
  }
  let espera;
  const agendar = () => { clearTimeout(espera); espera = setTimeout(procurar, 250); };
  campo.addEventListener("input", agendar);
  el("fraseRapida").addEventListener("input", () => { if (aba.classList.contains("procurando")) agendar(); });
}

// ---------- menu da frase na foto (toque rápido em cima dela) ----------

let barraDaFrase;
function esconderBarraDaFrase() { if (barraDaFrase) barraDaFrase.hidden = true; }

function montarBarraDaFrase() {
  barraDaFrase = criar("div", "barra-solto");
  barraDaFrase.id = "barraFrase";
  barraDaFrase.hidden = true;
  const fazer = (f) => () => { if (foto) f(); };
  barraDaFrase.append(
    botaoSimples("chip", "Editar texto", fazer(() => { esconderBarraDaFrase(); abrirFerramenta("texto"); })),
    botaoSimples("chip", "Copiar", fazer(() => {
      if (!figuraNaPrevia) return;
      guardarFraseAtual();
      foto.y = Math.min(0.95, foto.y + 0.12);
      foto.mexida = true;
      mexeuNaFoto();
    })),
    botaoSimples("chip", "Centralizar", fazer(() => { foto.x = 0.5; foto.giro = 0; foto.mexida = true; mexeuNaFoto(); })),
    botaoSimples("chip", "Apagar", fazer(() => {
      esconderBarraDaFrase();
      if (foto.fixas.length) { removerFrase(); return; }
      el("linha1").value = "";
      el("linha2").value = "";
      estado.ajustes.emojis = [];
      estado.textoMexido = true;
      atualizar();
    })),
    botaoSimples("chip ativo", "OK", esconderBarraDaFrase));
  el("palco").append(barraDaFrase);

  const tela = el("previa");
  let inicio = null;
  tela.addEventListener("pointerdown", (e) => { inicio = { x: e.clientX, y: e.clientY }; });
  tela.addEventListener("pointerup", (e) => {
    if (!foto || !inicio || pincel.ligado) return;
    const parado = Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) < 8;
    inicio = null;
    if (!parado) return;
    barraDaFrase.hidden = Boolean(soltoAtivo) || !pontoNaFrase(pontoNaFoto(e), foto);
  });
}

// ---------- última foto guardada no aparelho ----------

function banco() {
  return new Promise((ok, erro) => {
    const pedido = indexedDB.open("figurinhas", 1);
    pedido.onupgradeneeded = () => pedido.result.createObjectStore("trabalho");
    pedido.onsuccess = () => ok(pedido.result);
    pedido.onerror = () => erro(pedido.error);
  });
}

async function noBanco(modo, acao) {
  const db = await banco();
  try {
    return await new Promise((ok, erro) => {
      const tx = db.transaction("trabalho", modo);
      const pedido = acao(tx.objectStore("trabalho"));
      tx.oncomplete = () => ok(pedido?.result);
      tx.onerror = tx.onabort = () => erro(tx.error);
    });
  } finally {
    db.close();
  }
}

let fotoGuardada = null; // qual foto (canvas) já foi para o banco
let esperaDaFoto;

// Os dados são copiados na hora; assim, tirar a foto logo depois não perde o último ajuste.
async function guardarTrabalhoComFoto() {
  clearTimeout(esperaDaFoto);
  esperaDaFoto = null;
  if (!foto) return;
  const base = foto.base;
  const trabalho = {
    item: itemAtual(), x: foto.x, y: foto.y, k: foto.k, giro: foto.giro, mexida: foto.mexida, reforco: foto.reforco,
    tracos: structuredClone(foto.tracos),
    soltos: foto.soltos.map(({ tipo, valor, cor, x, y, w, giro, atras }) => ({ tipo, valor, cor, x, y, w, giro, atras })),
    fixas: foto.fixas.map(({ item, x, y, k, giro }) => ({ item, x, y, k, giro })),
  };
  try {
    if (fotoGuardada !== base) {
      // copia a imagem antes de esperar: tirar a foto zera o canvas original
      const copia = reduzir(base, base.width, base.height, LADO_MAXIMO_DA_FOTO);
      const imagem = await new Promise((ok) => copia.toBlob(ok, "image/jpeg", 0.92));
      if (!imagem) return;
      await noBanco("readwrite", (loja) => { loja.put(imagem, "foto"); return loja.put(trabalho, "estado"); });
      fotoGuardada = base;
    } else {
      await noBanco("readwrite", (loja) => loja.put(trabalho, "estado"));
    }
  } catch { /* navegação privada ou sem espaço: o app continua funcionando */ }
}

function agendarFoto() {
  if (!foto) return;
  clearTimeout(esperaDaFoto);
  esperaDaFoto = setTimeout(guardarTrabalhoComFoto, 900);
}

async function reabrirFoto() {
  try {
    const imagem = await noBanco("readonly", (loja) => loja.get("foto"));
    const t = await noBanco("readonly", (loja) => loja.get("estado"));
    if (!imagem || !t) return;
    const url = URL.createObjectURL(imagem);
    const img = new Image();
    img.src = url;
    await img.decode();
    URL.revokeObjectURL(url);
    const base = reduzir(img, img.naturalWidth, img.naturalHeight, LADO_MAXIMO_DA_FOTO);
    await carregarFontes(lerOpcoes());
    soltarFoto();
    const item = arrumarItem(t.item);
    if (item) colocarNaTela(item);
    foto = {
      base, mini: reduzir(base, base.width, base.height, LADO_DA_PREVIA),
      x: t.x, y: t.y, k: t.k, giro: t.giro, mexida: t.mexida, reforco: t.reforco, tracos: t.tracos || [],
      soltos: (t.soltos || []).map((s) => ({ ...s, figura: figuraDoSolto(s.tipo, s.valor, s.cor) })),
      fixas: [],
    };
    fotoGuardada = base;
    mostrarModoFoto();
    for (const f of t.fixas || []) {
      const outro = arrumarItem(f.item);
      if (!outro) continue;
      const figura = desenhar(ESTILOS[indiceDoEstilo(outro)],
        { ...outro.ajustes, linha1: outro.linha1.trim(), linha2: outro.linha2.trim() }, ESCALA_DA_PREVIA);
      if (figura) foto.fixas.push({ item: outro, figura, x: f.x, y: f.y, k: f.k, giro: f.giro });
    }
    irPara("editor");
  } catch {
    avisar("Não consegui reabrir a foto guardada.");
  }
}

function montarFotoGuardada() {
  const fila = criar("div", "fila");
  fila.style.justifyContent = "center";
  fila.id = "fotoGuardada";
  const continuar = botaoSimples("chip", "Continuar a última foto", reabrirFoto);
  const apagar = botaoDeApagar("Apagar foto guardada", "Apagar mesmo?", async () => {
    await noBanco("readwrite", (loja) => loja.clear()).catch(() => {});
    fotoGuardada = null;
    fila.hidden = true;
  });
  fila.append(continuar, apagar);
  fila.hidden = true;
  caixaDoInicio.before(fila);
  const conferir = () => noBanco("readonly", (loja) => loja.count("estado"))
    .then((n) => { fila.hidden = !n; }).catch(() => {});

  const mexeuBase = mexeuNaFoto;
  mexeuNaFoto = () => { mexeuBase(); agendarFoto(); };
  const atualizarBase = atualizar;
  atualizar = (...a) => { agendarFoto(); return atualizarBase(...a); };
  const tirarBase = tirarFoto;
  tirarFoto = () => {
    esconderBarraDaFrase();
    if (esperaDaFoto) guardarTrabalhoComFoto(); // não perde o último ajuste
    tirarBase();
    setTimeout(conferir, 800);
  };
  const irBase = irPara;
  irPara = (...a) => { irBase(...a); if (a[0] === "inicio") conferir(); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) guardarTrabalhoComFoto(); });
}

// ---------- dicas, instalar e abrir sem internet ----------

function mostrarDicas() {
  if (lerGuardado(CHAVE_DICAS, false)) return;
  const passos = [
    ["1. Escolha um modelo", "Toque em um pacote ou busque uma palavra. O coração guarda os preferidos."],
    ["2. Toque para editar", "Na foto, arraste a frase. Um toque nela abre Editar, Copiar e Apagar."],
    ["3. Enfeite e salve", "Em Foto > Enfeites soltos há desenhos e emojis. Depois toque em Salvar."],
  ];
  let i = 0;
  const fundo = criar("div", "dicas");
  fundo.setAttribute("role", "dialog");
  const caixa = criar("div");
  const titulo = criar("strong");
  const texto = criar("p");
  const fechar = () => { guardar(CHAVE_DICAS, true); fundo.remove(); };
  const seguir = botaoSimples("chip ativo", "", () => { if (++i >= passos.length) fechar(); else mostrar(); });
  const mostrar = () => {
    [titulo.textContent, texto.textContent] = passos[i];
    seguir.textContent = i === passos.length - 1 ? "Começar" : "Próxima";
  };
  const fila = criar("div", "fila");
  fila.append(botaoSimples("chip", "Pular", fechar), seguir);
  caixa.append(titulo, texto, fila);
  fundo.append(caixa);
  document.body.append(fundo);
  mostrar();
}

function montarInstalar() {
  const iphone = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const instalado = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  if (!iphone || instalado || lerGuardado(CHAVE_INSTALAR, false)) return;
  const aviso = criar("div", "aviso-instalar");
  aviso.append(criar("span", "", "Para usar como app: toque em Compartilhar e em Adicionar à Tela de Início."),
    botaoSimples("chip", "Fechar", () => { guardar(CHAVE_INSTALAR, true); aviso.remove(); }));
  caixaDoInicio.before(aviso);
}

function montarPro() {
  const inicio = el("telaInicio");
  const titulo = inicio.querySelector("h2");
  titulo.innerHTML = "Frases que contam <em>a sua história</em>";
  const heroi = criar("div", "heroi");
  titulo.before(heroi);
  heroi.append(titulo, criar("p", "", "Crie figurinhas e escreva nas suas fotos."));
  const acoes = criar("div", "inicio-acoes");
  heroi.after(acoes);
  acoes.append(el("inicioFigurinha"), el("inicioFoto"));
  el("inicioFigurinha").querySelector("strong").textContent = "Criar figurinha";
  el("inicioFoto").querySelector("strong").textContent = "Usar uma foto";
  caixaDoInicio = criar("div", "secao");
  caixaDoInicio.style.gap = "22px";
  const rodape = inicio.querySelector(":scope > p.rotulo");
  rodape.textContent = "Sua foto fica só no seu aparelho. Nada é enviado.";
  rodape.before(caixaDoInicio);

  montarMenuDeBaixo();
  montarBusca();
  montarBarraDaFrase();
  montarFotoGuardada();
  montarInstalar();
  irPara("inicio");
  mostrarDicas();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
}

montarPro();
