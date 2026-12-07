// Temas minimalistas (um por assunto): branco e bege, letras finas e desenhos de traço.
// Carrega logo depois de temas.js, para entrar na lista antes de a tela ser montada.

(() => {
  const BEGE = "#d9c3a5";
  const fina = "Minimal", limpa = "Limpa", italiana = "Italiana", serifa = "Sofisticada", cursiva = "Manuscrito fino", reta = "Sereno", forte = "Sábado";
  const APAGADO = "rgba(255, 255, 255, .24)";
  const L = (s, dy = 0) => ({ dy, s: [s] });

  // ---------- traços presos a uma linha do texto ----------

  const TRACOS = {
    // risquinho curto embaixo
    risco: (c, x, y, w, h) => { c.moveTo(x + w / 2 - h * 0.45, y + h); c.lineTo(x + w / 2 + h * 0.45, y + h); },
    // linha comprida embaixo
    linha: (c, x, y, w, h) => { c.moveTo(x, y + h * 0.98); c.lineTo(x + w, y + h * 0.98); },
    // traço curvo, como feito à caneta
    curva: (c, x, y, w, h) => { c.moveTo(x + w * 0.1, y + h * 0.95); c.bezierCurveTo(x + w * 0.4, y + h * 0.82, x + w * 0.65, y + h * 1.08, x + w * 0.92, y + h * 0.84); },
    // volta fina em torno da palavra
    elipse: (c, x, y, w, h) => c.ellipse(x + w / 2, y + h / 2, w * 0.54, h * 0.52, -0.04, 0.15, Math.PI * 2.08),
    // pílula só no contorno
    aro: (c, x, y, w, h) => c.roundRect(x, y, w, h, h / 2),
  };
  const etiquetaBase = desenharEtiqueta;
  desenharEtiqueta = (ctx, tipo, cor, x, y, w, h) => {
    if (!TRACOS[tipo]) return etiquetaBase(ctx, tipo, cor, x, y, w, h);
    ctx.save();
    ctx.strokeStyle = cor;
    ctx.lineCap = "round";
    ctx.lineWidth = Math.max(1, h * (tipo === "aro" ? 0.035 : 0.025));
    ctx.beginPath();
    TRACOS[tipo](ctx, x, y, w, h);
    ctx.stroke();
    ctx.restore();
  };
  ETIQUETAS_VAZADAS.push(...Object.keys(TRACOS)); // o texto continua na própria cor

  // ---------- desenhos em volta do texto todo ----------

  const DESENHOS = {
    meioSol: (c, { x0, y0, x1 }, u) => {
      const x = (x0 + x1) / 2, y = y0 - u * 0.16;
      c.arc(x, y, u * 0.17, Math.PI, 0);
      c.moveTo(x - u * 0.36, y);
      c.lineTo(x + u * 0.36, y);
    },
    arcoFino: (c, { x0, y0, x1, y1 }, u) => {
      const e = x0 - u * 0.3, d = x1 + u * 0.3, meio = (e + d) / 2;
      const topo = y0 - u * 0.12, alto = Math.min((d - e) / 2, u * 0.7);
      c.moveTo(e, y1 + u * 0.26);
      c.lineTo(e, topo);
      c.ellipse(meio, topo, (d - e) / 2, alto, 0, Math.PI, 0);
      c.lineTo(d, y1 + u * 0.26);
      c.closePath();
    },
    coracaoFino: (c, { x0, y0, x1 }, u) => {
      const x = (x0 + x1) / 2, y = y0 - u * 0.24, s = u * 0.22;
      c.moveTo(x, y + s * 0.7);
      c.bezierCurveTo(x - s * 1.3, y - s * 0.2, x - s * 0.6, y - s * 1.1, x, y - s * 0.35);
      c.bezierCurveTo(x + s * 0.6, y - s * 1.1, x + s * 1.3, y - s * 0.2, x, y + s * 0.7);
    },
    sorriso: (c, { x0, x1, y1 }, u) => {
      const x = (x0 + x1) / 2, y = y1 + u * 0.16, r = u * 0.2;
      c.arc(x, y, r, 0.2 * Math.PI, 0.8 * Math.PI);
      for (const k of [-1, 1]) { c.moveTo(x + k * r * 0.4, y - r * 0.15); c.lineTo(x + k * r * 0.4, y + r * 0.12); }
    },
    chaveLigada: (c, { x0, x1, y1 }, u) => {
      const x = (x0 + x1) / 2, y = y1 + u * 0.14, w = u * 0.56, h = u * 0.28;
      c.roundRect(x - w / 2, y, w, h, h / 2);
      c.moveTo(x + w / 2 - h / 2 + h * 0.3, y + h / 2);
      c.arc(x + w / 2 - h / 2, y + h / 2, h * 0.3, 0, Math.PI * 2);
    },
  };
  const enfeitesBase = desenharEnfeites;
  desenharEnfeites = (ctx, lista, cor, caixa, u) => {
    enfeitesBase(ctx, lista.filter((n) => !DESENHOS[n]), cor, caixa, u);
    ctx.save();
    ctx.strokeStyle = BEGE;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = u * 0.018;
    for (const nome of lista.filter((n) => DESENHOS[n])) {
      ctx.beginPath();
      DESENHOS[nome](ctx, caixa, u);
      ctx.stroke();
    }
    ctx.restore();
  };

  // ---------- os formatos ----------
  // slot 1 e 2 = as duas linhas da frase; slot 3 = a linha pequena

  const JEITOS = {
    espacado: { linhas: [L({ slot: 1, f: fina, z: 0.55, u: 1, e: 20, bg: "risco" }, 0.17), L({ slot: 3, f: serifa, z: 0.36, c: 2 })] },
    serifa: { linhas: [L({ slot: 1, f: italiana, z: 1.15 }, 0.04), L({ slot: 3, f: limpa, z: 0.22, u: 1, e: 30, c: 2 })], enfeites: ["meioSol"] },
    arco: { linhas: [L({ slot: 1, f: italiana, z: 0.7 }, -0.06), L({ slot: 2, f: italiana, z: 0.7 }, 0.04), L({ slot: 3, f: limpa, z: 0.18, u: 1, e: 22, c: 2 })], enfeites: ["arcoFino"] },
    cursiva: { linhas: [L({ slot: 1, f: cursiva, z: 1.35, bg: "curva" }, 0.2), L({ slot: 3, f: limpa, z: 0.22, u: 1, e: 34 })] },
    etiqueta: { linhas: [L({ slot: 3, f: limpa, z: 0.28, u: 1, e: 22, bg: "aro" }, 0.1), L({ slot: 1, f: serifa, z: 0.85 }, 0.16), L({ slot: 2, f: cursiva, z: 0.55, c: 2 })] },
    data: { linhas: [L({ slot: 1, f: reta, z: 1, e: 4, bg: "linha" }, 0.24), L({ slot: 3, f: reta, z: 0.3, e: 6, c: 2 })] },
    coracao: { linhas: [L({ slot: 1, f: serifa, z: 0.75 }, -0.08), L({ slot: 3, f: cursiva, z: 0.65, c: 2 })], enfeites: ["coracaoFino"] },
    sorriso: { linhas: [L({ slot: 1, f: cursiva, z: 0.9 }, -0.12), L({ slot: 2, f: cursiva, z: 0.9 })], enfeites: ["sorriso"] },
    modo: { linhas: [L({ slot: 1, f: serifa, z: 0.75 }, 0.02), L({ slot: 3, f: limpa, z: 0.24, u: 1, e: 34, c: 2 })], enfeites: ["chaveLigada"] },
    mistura: { linhas: [L({ slot: 1, f: limpa, z: 0.3, u: 1, e: 34 }, 0.08), L({ slot: 2, f: italiana, z: 1.05 }, -0.02), L({ slot: 3, f: cursiva, z: 0.6, c: 2 })] },
    // palavra grande quase transparente com a cursiva por cima
    fundo: { linhas: [L({ slot: 1, f: forte, z: 1.3, u: 1, c: APAGADO }, -0.98), L({ slot: 3, f: cursiva, z: 1.25 })] },
    // linha leve em cima e a palavra forte embaixo
    peso: { linhas: [L({ slot: 1, f: fina, z: 0.46 }, 0.02), L({ slot: 2, f: forte, z: 0.8 }, 0.04), L({ slot: 3, f: limpa, z: 0.2, u: 1, e: 26, c: 2 })] },
    // frase pequena e a palavra final circulada
    circulada: { linhas: [L({ slot: 1, f: limpa, z: 0.32, u: 1, e: 14 }, 0.2), L({ slot: 3, f: cursiva, z: 0.9, bg: "elipse" })] },
  };

  // [nome, formato, frase (\n separa as duas linhas), linha pequena]
  const ITENS = [
    ["Bom dia", "espacado", "bom dia", "que seja leve"],
    ["Domingo", "serifa", "domingo", "sem pressa"],
    ["Boa noite", "arco", "boa\nnoite", "bons sonhos"],
    ["Sextou", "cursiva", "sextou", "enfim"],
    ["Almoço", "etiqueta", "almoço bom\nfeito com carinho", "hoje tem"],
    ["Data", "data", "07.12", "um dia de cada vez"],
    ["Meu momento", "coracao", "meu momento", "inegociável"],
    ["Só gratidão", "sorriso", "tudo que eu\nprecisava", ""],
    ["Modo descanso", "modo", "modo descanso", "ativado"],
    ["Um dia calmo", "mistura", "um\nsábado", "bem tranquilo"],
    ["Boa tarde", "espacado", "boa tarde", "respira e segue"],
    ["Segunda", "serifa", "segunda", "recomeço"],
    ["Fim de semana", "arco", "fim de\nsemana", "do meu jeito"],
    ["Gratidão", "cursiva", "gratidão", "sempre"],
    ["Café", "etiqueta", "café fresquinho\npra começar bem", "pausa"],
    ["Hora", "data", "06:30", "o dia começou"],
    ["Autocuidado", "coracao", "um tempo", "só pra mim"],
    ["Dias simples", "sorriso", "amo os dias\nsimples", ""],
    ["Modo foco", "modo", "modo foco", "ativado"],
    ["Uma pausa", "mistura", "uma\npausa", "merecida"],
    ["Rotina", "espacado", "rotina", "devagar e sempre"],
    ["Sábado", "serifa", "sábado", "dia de sol"],
    ["Em casa", "arco", "lar doce\nlar", "meu lugar"],
    ["Sem pressa", "cursiva", "sem pressa", "um passo por vez"],
    ["Treino", "etiqueta", "treino feito\nmesmo sem vontade", "hoje teve"],
    ["Ano", "data", "2027", "que venha leve"],
    ["Pequenas coisas", "coracao", "pequenas coisas", "grandes alegrias"],
    ["Dar certo", "sorriso", "fazendo\ndar certo", ""],
    ["Modo férias", "modo", "modo férias", "ativado"],
    ["Mais um dia", "mistura", "mais\num dia", "para agradecer"],
  ];

  const criarTema = (nome, itens) => TEMAS.push({
    nome,
    frases: itens.filter((it) => it[3]).map((it) => [it[2].replace(/\n/g, " "), it[3]]),
    visuais: itens.map(([rotulo, jeito, l1, l2]) => [rotulo, serifa, {
      modelo: { linhas: JEITOS[jeito].linhas }, enfeites: JEITOS[jeito].enfeites || [], exemplo: [l1, l2],
      cor: "#ffffff", cor2: BEGE, corEtiqueta: jeito === "etiqueta" || jeito === "circulada" ? "#ffffff" : BEGE,
      forca: 30, desfoque: 50, emojis: [], borda: 0,
    }]),
  });

  criarTema("Minimalista do dia", [...ITENS,
    ["Terça", "fundo", "bom dia", "terça-feira"],
    ["Café primeiro", "peso", "primeiro o\ncafé", "depois o resto"],
    ["Comece", "circulada", "comece com", "calma"],
  ]);

  criarTema("Minimalista loja", [
    ["Novidade", "serifa", "novidade", "acabou de chegar"],
    ["Pedido", "coracao", "seu pedido", "saiu com carinho"],
    ["Agenda", "etiqueta", "agenda aberta\ngaranta seu horário", "esta semana"],
    ["Reposição", "fundo", "voltou", "ao estoque"],
    ["Últimas", "peso", "últimas\nunidades", "corre"],
    ["Direct", "circulada", "peça pelo", "direct"],
    ["Oferta", "arco", "oferta\ndo dia", "só hoje"],
    ["Obrigada", "cursiva", "obrigada", "pela preferência"],
    ["Link", "espacado", "link na bio", "é só tocar"],
    ["Feito à mão", "mistura", "tudo\nfeito", "à mão"],
  ]);

  criarTema("Minimalista viagem", [
    ["Partiu", "cursiva", "partiu", "mala pronta"],
    ["Férias", "modo", "modo férias", "ativado"],
    ["Praia", "serifa", "praia", "sol e sal"],
    ["Destino", "fundo", "viagem", "novo destino"],
    ["Vista", "peso", "olha essa\nvista", "sem filtro"],
    ["Lembrança", "coracao", "um lugar", "pra voltar"],
    ["Aniversário", "etiqueta", "meu aniversário\ncom quem eu amo", "hoje é"],
    ["Natal", "arco", "feliz\nnatal", "com amor"],
    ["Ano novo", "data", "2027", "novo ciclo"],
    ["Janela", "circulada", "o mundo pela", "janela"],
  ]);

  criarTema("Minimalista amor", [
    ["Nós", "coracao", "só nós", "e mais nada"],
    ["Te amo", "cursiva", "te amo", "todos os dias"],
    ["Família", "arco", "minha\nfamília", "meu tudo"],
    ["Amor", "fundo", "amor", "da minha vida"],
    ["Juntos", "peso", "mais um dia\njuntos", "e que venham mais"],
    ["Date", "etiqueta", "jantar a dois\ndo jeito que a gente gosta", "noite de"],
    ["Mãe", "serifa", "mãe", "amor sem medida"],
    ["Meu lugar", "circulada", "meu lugar é com", "você"],
    ["Abraço", "sorriso", "aquele abraço\nde casa", ""],
    ["Data nossa", "data", "12.06", "nosso dia"],
  ]);

  criarTema("Minimalista foto", [
    ["Registro", "espacado", "registro", "de um dia bom"],
    ["Bastidores", "cursiva", "bastidores", "dessa produção"],
    ["Ensaio", "serifa", "ensaio", "novo no feed"],
    ["Clique", "fundo", "clique", "favorito"],
    ["Momento", "peso", "guardei esse\nmomento", "pra sempre"],
    ["Spoiler", "circulada", "vem aí um", "spoiler"],
    ["Photo dump", "mistura", "meu\nálbum", "da semana"],
    ["Sem filtro", "modo", "sem filtro", "ativado"],
    ["Luz", "coracao", "essa luz", "de fim de tarde"],
    ["Editando", "etiqueta", "editando fotos\njá já tem novidade", "agora"],
  ]);

  criarTema("Minimalista beleza", [
    ["Unhas", "cursiva", "unhas feitas", "autoestima em dia"],
    ["Cílios", "serifa", "cílios", "olhar marcante"],
    ["Skincare", "arco", "meu\ncuidado", "skincare"],
    ["Antes e depois", "peso", "antes e\ndepois", "arrasta pro lado"],
    ["Look", "fundo", "look", "de hoje"],
    ["Cabelo", "coracao", "cabelo novo", "alma leve"],
    ["Horário", "etiqueta", "vagas da semana\nchama no direct", "agende"],
    ["Poderosa", "circulada", "hoje eu tô", "linda"],
    ["Autocuidado", "modo", "autocuidado", "ativado"],
    ["Detalhes", "espacado", "detalhes", "que fazem diferença"],
  ]);
})();
