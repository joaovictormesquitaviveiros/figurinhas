// A tela simples do Story Off: escolher a figurinha, trocar o texto e a cor, copiar ou salvar.
// Usa os modelos que o app já tinha (função desenhar) e as 36 novas de figuras.js.

{
  document.body.classList.add("modo-simples");

  // ---------- o que existe ----------

  // [nome curto, desenho da bolinha, assunto das figuras novas, assunto dos modelos antigos]
  const ASSUNTOS = [
    ["Dia a dia", "☀️", "Dia a dia", "Dia a dia"],
    ["Loja", "🛍️", "Loja", "Loja e vendas"],
    ["Casa", "🏠", "Casa", "Casa e faxina"],
    ["Amor", "🤍", "Amor", "Amor e família"],
    ["Viagem", "✈️", "Viagem", "Datas e viagens"],
    ["Beleza", "✨", "Beleza", "Beleza e estilo"],
    ["Foto", "📷", "Fotografia", "Fotografia"],
  ];

  const antigo = (visual) => {
    const [linha1, linha2 = ""] = visual[2]?.exemplo || ["Aa"];
    return {
      nome: visual[0],
      textos: [linha1, linha2],
      pintar: ([a, b], cor, escala) => {
        const base = ajustesDoVisual(visual);
        const op = { ...base, enfeites: [...base.enfeites], emojis: [...base.emojis], linha1: a.trim(), linha2: b.trim() };
        if (cor) Object.assign(op, { cor, cor2: "", degrade: "" });
        // os modelos antigos usam outra medida: 0,4 deles equivale a 1 aqui
        return desenhar(ESTILOS[estiloDoVisual(visual)], op, escala * 0.4);
      },
    };
  };

  const doAssunto = (i) => {
    const [, , novo, grupo] = ASSUNTOS[i];
    const temas = GRUPOS_DE_MODELOS.find((g) => g[0] === grupo)[2];
    return [
      ...FIGURAS.filter((f) => f.assunto === novo),
      ...temas.flatMap((nome) => (TEMAS.find((t) => t.nome === nome)?.visuais || []).map(antigo)),
    ];
  };

  // "Novas" mistura as figuras novas
  const CIRCULOS = [["Novas", "🆕", () => FIGURAS], ...ASSUNTOS.map(([nome, desenho], i) => [nome, desenho, () => doAssunto(i)])];

  // tudo junto (para busca, favoritos e "Meus")
  let todas = null;
  const todasAsFiguras = () => {
    if (!todas) {
      const mapa = new Map();
      [...FIGURAS, ...ASSUNTOS.flatMap((_, i) => doAssunto(i))].forEach((f) => { f.id ||= f.nome; if (!mapa.has(f.id)) mapa.set(f.id, f); });
      todas = [...mapa.values()];
    }
    return todas;
  };
  const semAcento = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const guardar = (chave, valor) => { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch {} };
  const ler = (chave, padrao) => { try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; } catch { return padrao; } };

  // ---------- recortar o que sobra em volta ----------

  function recortar(figura, folga) {
    const { width: w, height: h } = figura;
    const pontos = figura.getContext("2d").getImageData(0, 0, w, h).data;
    let x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (pontos[(y * w + x) * 4 + 3] < 12) continue;
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
    if (x1 < x0) return null;
    const saida = novoCanvas(x1 - x0 + 1 + folga * 2, y1 - y0 + 1 + folga * 2);
    saida.getContext("2d").drawImage(figura, folga - x0, folga - y0);
    return saida;
  }

  // ---------- a tela principal: 4 abas embaixo ----------

  const tela = criar("div", "simples");
  const topo = criar("header", "s-topo");
  const marca = criar("h1");
  marca.innerHTML = "STORY <b>off<i></i></b>";
  const legenda = criar("p", "", "Toque em uma figurinha");
  topo.append(marca, legenda);

  const letras = carregarTodasAsLetras(lerOpcoes()).then(() => document.fonts.ready);

  function desenharMiniatura(canvas, item) {
    const figura = item.pintar(item.textos, "", 0.7);
    const cortada = figura && recortar(figura, 4);
    if (cortada) mostrarEm(canvas, cortada);
  }

  // uma grade de 2 colunas com "Ver mais", usada em várias abas
  function criarGrade(onde) {
    const grade = criar("div", "s-grade");
    const vazio = criar("p", "s-vazio");
    const mais = botaoSimples("s-mais", "Ver mais", () => encher());
    onde.append(grade, vazio, mais);
    let itens = [], mostrados = 0, rodada = 0;
    async function encher() {
      const minhaVez = rodada;
      const lote = itens.slice(mostrados, mostrados + 12);
      mostrados += lote.length;
      mais.hidden = mostrados >= itens.length;
      const quadros = lote.map((item) => {
        const b = botaoSimples("s-quadro", "", () => (item.abrir ? item.abrir() : abrirEditor(item)));
        b.setAttribute("aria-label", item.nome);
        b.append(criar("canvas"));
        grade.append(b);
        return [b.firstChild, item];
      });
      await letras;
      for (const [canvas, item] of quadros) {
        if (minhaVez !== rodada) return;
        desenharMiniatura(canvas, item);
        await new Promise((ok) => setTimeout(ok, 0)); // um por vez, para não travar
      }
    }
    return {
      definir(novos, textoVazio = "") {
        rodada++;
        mostrados = 0;
        itens = novos;
        grade.replaceChildren();
        vazio.textContent = novos.length ? "" : textoVazio;
        encher();
      },
    };
  }

  const painel = (classe) => { const d = criar("div", "s-painel " + classe); d.hidden = true; return d; };

  // --- aba Figurinhas ---
  const pFig = painel("p-fig");
  const busca = criar("input", "s-busca");
  busca.type = "search"; busca.placeholder = "Buscar figurinha"; busca.setAttribute("aria-label", "Buscar figurinha"); busca.autocomplete = "off";
  const circulos = criar("nav", "s-circulos");
  const ondeGrade = criar("div");
  pFig.append(busca, circulos, ondeGrade);
  const gradeFig = criarGrade(ondeGrade);
  let assuntoAtual = 0;

  function escolherAssunto(i) {
    assuntoAtual = i;
    busca.value = "";
    [...circulos.children].forEach((c, k) => c.classList.toggle("ativo", k === i));
    gradeFig.definir(CIRCULOS[i][2]());
    pFig.scrollTop = 0;
  }
  CIRCULOS.forEach(([nome, desenho], i) => {
    const b = botaoSimples("", "", () => escolherAssunto(i));
    b.append(criar("i", "", desenho), criar("span", "", nome));
    circulos.append(b);
  });
  let esperaBusca;
  busca.addEventListener("input", () => {
    clearTimeout(esperaBusca);
    esperaBusca = setTimeout(() => {
      const q = semAcento(busca.value.trim());
      if (!q) return escolherAssunto(assuntoAtual);
      [...circulos.children].forEach((c) => c.classList.remove("ativo"));
      gradeFig.definir(todasAsFiguras().filter((f) => semAcento(f.nome + " " + f.textos.join(" ")).includes(q)), "Nenhuma figurinha com esse nome.");
    }, 250);
  });

  // --- aba Viagem ---
  const pViagem = painel("p-viagem");
  montarViagem(pViagem, { criarGrade });

  // --- aba Favoritas ---
  const pFav = painel("p-fav");
  const gradeFav = criarGrade(pFav);
  const favoritos = () => ler("so_favoritas", []);
  const atualizarFavoritas = () => {
    const ids = favoritos();
    const mapa = new Map(todasAsFiguras().map((f) => [f.id, f]));
    gradeFav.definir(ids.map((id) => mapa.get(id)).filter(Boolean), "Toque no coração dentro de uma figurinha para guardar aqui.");
  };

  // --- aba Meus (as que você já salvou ou copiou) ---
  const pMeus = painel("p-meus");
  const gradeMeus = criarGrade(pMeus);
  const atualizarMeus = () => {
    const mapa = new Map(todasAsFiguras().map((f) => [f.id, f]));
    const feitos = ler("so_meus", []).map(({ id, textos: tx, cor: co }) => {
      const base = mapa.get(id);
      return base && { nome: base.nome, textos: tx, pintar: (_v, _c, e) => base.pintar(tx, co, e), abrir: () => abrirEditor(base, tx, co) };
    }).filter(Boolean);
    gradeMeus.definir(feitos, "As figurinhas que você copiar ou salvar ficam aqui.");
  };
  function guardarMeu(item, tx, co) {
    const resto = ler("so_meus", []).filter((m) => !(m.id === item.id && m.textos.join("|") === tx.join("|") && m.cor === co));
    guardar("so_meus", [{ id: item.id, textos: tx, cor: co }, ...resto].slice(0, 30));
  }

  // --- barra de baixo ---
  const ABAS = [
    ["Figurinhas", "✦", pFig, "Toque em uma figurinha", () => {}],
    ["Viagem", "🌴", pViagem, "Rumo a Milagres", () => {}],
    ["Favoritas", "♡", pFav, "As suas preferidas", atualizarFavoritas],
    ["Meus", "▣", pMeus, "As que você já fez", atualizarMeus],
  ];
  const barra = criar("nav", "s-barra");
  const corpo = criar("div", "s-corpo");
  corpo.append(...ABAS.map((a) => a[2]));
  function irParaAba(i) {
    ABAS.forEach(([, , p], k) => { p.hidden = k !== i; });
    [...barra.children].forEach((b, k) => b.classList.toggle("ativo", k === i));
    legenda.textContent = ABAS[i][3];
    ABAS[i][4]();
  }
  ABAS.forEach(([nome, icone], i) => {
    const b = botaoSimples("", "", () => irParaAba(i));
    b.append(criar("i", "", icone), criar("span", "", nome));
    barra.append(b);
  });
  tela.append(topo, corpo, barra);
  document.body.append(tela);

  // ---------- editar uma figurinha ----------

  const CORES = [["", "Original"], ["#ffffff", "Branco"], ["#16161a", "Preto"], ["#6f4a36", "Café"], ["#f3c9c4", "Rosa"], ["#e8d5b7", "Bege"], ["#d9636b", "Vermelho"], ["#8a9a6b", "Verde"]];

  const editor = criar("div", "s-editor");
  editor.hidden = true;
  editor.setAttribute("role", "dialog");
  editor.setAttribute("aria-label", "Editar figurinha");

  const cabeca = criar("header");
  const titulo = criar("strong");
  const coracao = botaoSimples("s-coracao", "♡", () => alternarFavorita());
  coracao.setAttribute("aria-label", "Favoritar");
  cabeca.append(botaoSimples("s-voltar", "‹", () => { editor.hidden = true; if (!pFav.hidden) atualizarFavoritas(); if (!pMeus.hidden) atualizarMeus(); }), titulo, coracao);
  const palco = criar("div", "s-palco");
  const previa = criar("canvas");
  const aviso = criar("p", "s-aviso");
  aviso.setAttribute("role", "status");
  palco.append(previa, aviso);
  const campos = criar("div", "s-campos");
  const cores = criar("div", "s-cores");
  const acoes = criar("div", "s-acoes");
  acoes.append(botaoSimples("s-copiar", "Copiar", copiar), botaoSimples("s-salvar", "Salvar", salvar));
  editor.append(cabeca, palco, campos, cores, acoes);
  document.body.append(editor);

  let atual = null, textos = [], cor = "", arquivo = null, espera, tempoDoAviso;

  function avisarAqui(mensagem) {
    aviso.textContent = mensagem;
    clearTimeout(tempoDoAviso);
    tempoDoAviso = setTimeout(() => { aviso.textContent = ""; }, 5000);
  }

  // a imagem final fica pronta antes do toque: o iPhone só deixa salvar e copiar na hora
  function prepararArquivo() {
    arquivo = null;
    clearTimeout(espera);
    const item = atual;
    espera = setTimeout(() => {
      const figura = item.pintar(textos, cor, 3);
      const cortada = figura && recortar(figura, 24);
      cortada?.toBlob((blob) => { if (blob && item === atual) arquivo = new File([blob], "figurinha.png", { type: "image/png" }); }, "image/png");
    }, 350);
  }

  function atualizarPrevia() {
    const figura = atual.pintar(textos, cor, 1.6);
    const cortada = figura && recortar(figura, 12);
    previa.hidden = !cortada;
    if (cortada) mostrarEm(previa, cortada);
    palco.classList.toggle("claro", cor === "#16161a" || cor === "#6f4a36");
    prepararArquivo();
  }

  function marcarCoracao() {
    const ligado = favoritos().includes(atual.id);
    coracao.textContent = ligado ? "♥" : "♡";
    coracao.classList.toggle("ligado", ligado);
    coracao.setAttribute("aria-pressed", ligado);
  }
  function alternarFavorita() {
    const ids = favoritos();
    guardar("so_favoritas", ids.includes(atual.id) ? ids.filter((id) => id !== atual.id) : [atual.id, ...ids]);
    marcarCoracao();
  }

  function abrirEditor(item, textosSalvos, corSalva = "") {
    item.id ||= item.nome;
    atual = item;
    textos = [...(textosSalvos || item.textos)];
    cor = corSalva;
    titulo.textContent = item.nome;
    campos.replaceChildren(...textos.map((texto, i) => {
      const campo = criar("input");
      campo.type = "text";
      campo.value = texto;
      campo.maxLength = 40;
      campo.autocomplete = "off";
      campo.placeholder = i ? "linha opcional" : "sua frase";
      campo.setAttribute("aria-label", `Texto ${i + 1}`);
      campo.addEventListener("input", () => { textos[i] = campo.value; atualizarPrevia(); });
      return campo;
    }));
    marcarCor();
    marcarCoracao();
    editor.hidden = false;
    campos.scrollTop = 0;
    atualizarPrevia();
  }

  const marcarCor = () => [...cores.children].forEach((b, i) => b.classList.toggle("ativo", CORES[i][0] === cor));

  for (const [valor, nome] of CORES) {
    const b = botaoSimples(valor ? "" : "original", "", () => { cor = valor; marcarCor(); atualizarPrevia(); });
    b.setAttribute("aria-label", nome);
    if (valor) b.style.background = valor;
    cores.append(b);
  }

  function salvar() {
    if (!arquivo) return avisarAqui("Preparando... toque em Salvar de novo.");
    guardarMeu(atual, textos, cor);
    if (navigator.canShare?.({ files: [arquivo] })) {
      navigator.share({ files: [arquivo] }).catch(() => {});
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(arquivo);
    a.download = arquivo.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  async function copiar() {
    if (!arquivo) return avisarAqui("Preparando... toque em Copiar de novo.");
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": arquivo })]);
      guardarMeu(atual, textos, cor);
      avisarAqui("Copiada! Abra o story no Instagram e cole.");
    } catch {
      avisarAqui("Não deu para copiar. Toque em Salvar.");
    }
  }

  escolherAssunto(0);
  irParaAba(0);
}
