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
  // desenho pequeno centralizado em cima da frase; s = tamanho
  const noTopo = (traco) => (c, { x0, y0, x1 }, u) => {
    const s = Math.min(u, Math.max(u * 0.75, (x1 - x0) * 0.24));
    traco(c, (x0 + x1) / 2, y0 - u * 0.1 - s / 2, s);
  };
  const circulo = (c, x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, Math.PI * 2); };
  Object.assign(DESENHOS, {
    tigela: noTopo((c, x, y, s) => {
      c.moveTo(x - s * 0.55, y + s * 0.05); c.lineTo(x + s * 0.55, y + s * 0.05);
      c.bezierCurveTo(x + s * 0.5, y + s * 0.65, x - s * 0.5, y + s * 0.65, x - s * 0.55, y + s * 0.05);
      circulo(c, x - s * 0.27, y - s * 0.14, s * 0.18);
      circulo(c, x + s * 0.06, y - s * 0.24, s * 0.2);
      circulo(c, x + s * 0.34, y - s * 0.1, s * 0.14);
    }),
    sanduiche: noTopo((c, x, y, s) => {
      c.moveTo(x - s * 0.6, y + s * 0.15); c.lineTo(x, y - s * 0.45); c.lineTo(x + s * 0.6, y + s * 0.15); c.closePath();
      c.moveTo(x - s * 0.6, y + s * 0.28);
      for (let i = 0; i < 4; i++) c.quadraticCurveTo(x - s * (0.45 - i * 0.3), y + s * (i % 2 ? 0.22 : 0.4), x - s * (0.3 - i * 0.3), y + s * 0.28);
      c.roundRect(x - s * 0.6, y + s * 0.38, s * 1.2, s * 0.15, s * 0.06);
    }),
    copo: noTopo((c, x, y, s) => {
      c.moveTo(x - s * 0.34, y - s * 0.18); c.lineTo(x - s * 0.24, y + s * 0.5); c.lineTo(x + s * 0.24, y + s * 0.5); c.lineTo(x + s * 0.34, y - s * 0.18); c.closePath();
      c.moveTo(x + s * 0.06, y - s * 0.18); c.lineTo(x + s * 0.24, y - s * 0.52);
      circulo(c, x - s * 0.1, y + s * 0.12, s * 0.07);
    }),
    xicaraFina: noTopo((c, x, y, s) => {
      c.moveTo(x - s * 0.36, y); c.lineTo(x + s * 0.3, y);
      c.bezierCurveTo(x + s * 0.28, y + s * 0.6, x - s * 0.34, y + s * 0.6, x - s * 0.36, y);
      c.moveTo(x + s * 0.28, y + s * 0.08); c.bezierCurveTo(x + s * 0.58, y + s * 0.04, x + s * 0.52, y + s * 0.34, x + s * 0.22, y + s * 0.3);
      for (const d of [-0.18, 0.08]) { c.moveTo(x + s * d, y - s * 0.12); c.bezierCurveTo(x + s * (d - 0.1), y - s * 0.24, x + s * (d + 0.12), y - s * 0.3, x + s * d, y - s * 0.46); }
    }),
    casinha: noTopo((c, x, y, s) => {
      c.moveTo(x - s * 0.55, y); c.lineTo(x, y - s * 0.46); c.lineTo(x + s * 0.55, y);
      c.moveTo(x - s * 0.4, y - s * 0.1); c.lineTo(x - s * 0.4, y + s * 0.48); c.lineTo(x + s * 0.4, y + s * 0.48); c.lineTo(x + s * 0.4, y - s * 0.1);
      c.roundRect(x - s * 0.11, y + s * 0.16, s * 0.22, s * 0.32, s * 0.08);
    }),
    vassoura: noTopo((c, x, y, s) => {
      c.moveTo(x + s * 0.36, y - s * 0.55); c.lineTo(x - s * 0.04, y + s * 0.02);
      c.moveTo(x - s * 0.18, y - s * 0.08); c.lineTo(x + s * 0.1, y + s * 0.12); c.lineTo(x - s * 0.12, y + s * 0.52); c.lineTo(x - s * 0.52, y + s * 0.24); c.closePath();
      c.moveTo(x - s * 0.18, y + s * 0.16); c.lineTo(x - s * 0.32, y + s * 0.38);
    }),
    panela: noTopo((c, x, y, s) => {
      c.roundRect(x - s * 0.42, y - s * 0.02, s * 0.84, s * 0.48, [s * 0.02, s * 0.02, s * 0.18, s * 0.18]);
      c.moveTo(x - s * 0.5, y - s * 0.12); c.lineTo(x + s * 0.5, y - s * 0.12);
      circulo(c, x, y - s * 0.21, s * 0.07);
      for (const k of [-1, 1]) { c.moveTo(x + k * s * 0.42, y + s * 0.1); c.lineTo(x + k * s * 0.58, y + s * 0.1); }
    }),
    bolhas: noTopo((c, x, y, s) => {
      circulo(c, x - s * 0.2, y + s * 0.12, s * 0.28);
      circulo(c, x + s * 0.24, y - s * 0.08, s * 0.18);
      circulo(c, x + s * 0.06, y - s * 0.38, s * 0.1);
    }),
    bolsa: noTopo((c, x, y, s) => {
      c.moveTo(x - s * 0.36, y - s * 0.1); c.lineTo(x + s * 0.36, y - s * 0.1); c.lineTo(x + s * 0.46, y + s * 0.5); c.lineTo(x - s * 0.46, y + s * 0.5); c.closePath();
      c.moveTo(x - s * 0.18, y - s * 0.1); c.bezierCurveTo(x - s * 0.18, y - s * 0.52, x + s * 0.18, y - s * 0.52, x + s * 0.18, y - s * 0.1);
    }),
    anel: noTopo((c, x, y, s) => {
      circulo(c, x, y + s * 0.14, s * 0.34);
      c.moveTo(x - s * 0.12, y - s * 0.2); c.lineTo(x - s * 0.22, y - s * 0.36); c.lineTo(x - s * 0.1, y - s * 0.5); c.lineTo(x + s * 0.1, y - s * 0.5); c.lineTo(x + s * 0.22, y - s * 0.36); c.lineTo(x + s * 0.12, y - s * 0.2);
    }),
  });

  const enfeitesBase = desenharEnfeites;
  desenharEnfeites = (ctx, lista, cor, caixa, u) => {
    enfeitesBase(ctx, lista.filter((n) => !DESENHOS[n]), cor, caixa, u);
    ctx.save();
    ctx.strokeStyle = BEGE;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = u * 0.024;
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
    // desenho em cima, frase e cursiva
    mesa: { linhas: [L({ slot: 1, f: serifa, z: 0.75 }, 0.02), L({ slot: 3, f: cursiva, z: 0.6, c: 2 })] },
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
    visuais: itens.map(([rotulo, jeito, l1, l2, desenho]) => [rotulo, serifa, {
      modelo: { linhas: JEITOS[jeito].linhas }, enfeites: desenho ? [desenho] : JEITOS[jeito].enfeites || [], exemplo: [l1, l2],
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
    ["Salada de fruta", "peso", "salada de\nfrutas", "fresquinha hoje", "tigela"],
    ["Sanduíche natural", "peso", "sanduíche\nnatural", "feito na hora", "sanduiche"],
    ["Peça a salada", "mesa", "salada de fruta", "peça a sua", "tigela"],
    ["Lanche natural", "mesa", "lanche leve", "e muito saboroso", "sanduiche"],
    ["Açaí", "mesa", "açaí cremoso", "do seu jeito", "tigela"],
    ["Suco", "mesa", "suco natural", "geladinho", "copo"],
    ["Café loja", "mesa", "café passado", "agora há pouco", "xicaraFina"],
    ["Marmita", "peso", "marmita\nfitness", "peça até as 10h", "panela"],
    ["Bolo", "mesa", "bolo caseiro", "saindo do forno"],
    ["Doces", "peso", "doces\ngourmet", "sob encomenda"],
    ["Bolsas", "mesa", "bolsas novas", "vem escolher", "bolsa"],
    ["Semijoias", "mesa", "semijoias", "brilhe todos os dias", "anel"],
    ["Acessórios", "peso", "novos\nacessórios", "na vitrine"],
    ["Artesanato", "mesa", "feito à mão", "peça por peça"],
    ["Cardápio", "circulada", "confira o", "cardápio"],
    ["Aberto", "modo", "estamos abertos", "pode chamar"],
    ["Delivery", "etiqueta", "fazemos entrega\nchama no direct", "delivery"],
    ["Encomendas", "arco", "aceito\nencomendas", "agende a sua"],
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
    ["Estrada", "mesa", "pé na estrada", "sem olhar o relógio"],
    ["Hotel", "etiqueta", "check-in feito\nagora é só aproveitar", "chegamos"],
    ["Mar", "fundo", "mar", "que saudade"],
    ["Pôr do sol", "peso", "fim de\ntarde", "o mais bonito"],
    ["Campo", "mesa", "dias de roça", "paz de verdade", "casinha"],
    ["Parabéns", "cursiva", "parabéns", "muitas felicidades"],
    ["Festa", "circulada", "hoje tem", "festa"],
    ["Páscoa", "arco", "feliz\npáscoa", "com carinho"],
    ["Feriado", "modo", "modo feriado", "ativado"],
    ["Voltando", "sorriso", "voltando com\nsaudade", ""],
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
    ["Pai", "serifa", "pai", "meu exemplo"],
    ["Filhos", "mesa", "meus amores", "razão de tudo"],
    ["Casa cheia", "mesa", "casa cheia", "coração também", "casinha"],
    ["Namorados", "cursiva", "meu bem", "feliz nosso dia"],
    ["Amigas", "peso", "elas são\ndemais", "amizade de anos"],
    ["Saudade", "fundo", "saudade", "de vocês"],
    ["Bebê", "arco", "nosso\nbebê", "chegou o amor"],
    ["Pet", "circulada", "meu melhor", "amigo"],
    ["Café a dois", "mesa", "café a dois", "o melhor momento", "xicaraFina"],
    ["Aliança", "mesa", "eu disse sim", "para sempre", "anel"],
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
    ["Detalhe", "mesa", "olha o detalhe", "que lindo"],
    ["Novo post", "circulada", "tem post", "novo"],
    ["Favorita", "cursiva", "a favorita", "desse ensaio"],
    ["Aguarde", "etiqueta", "as fotos estão prontas\nem breve no feed", "aguarde"],
    ["Agenda foto", "arco", "agenda\naberta", "ensaios"],
    ["Memória", "fundo", "memória", "guardada"],
    ["Sorria", "sorriso", "sorria, vai\nvirar foto", ""],
    ["Making of", "peso", "o making\nof", "como foi feito"],
    ["Natural", "espacado", "natural", "do jeito que é"],
    ["Antes do clique", "mistura", "antes\ndo clique", "bastidores"],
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
    ["Manicure", "mesa", "esmaltação", "agende a sua"],
    ["Sobrancelha", "serifa", "design", "de sobrancelhas"],
    ["Make", "cursiva", "make pronta", "para brilhar"],
    ["Massagem", "mesa", "um respiro", "massagem relaxante"],
    ["Escova", "peso", "escova e\nhidratação", "hoje"],
    ["Perfume", "fundo", "cheirosa", "sempre"],
    ["Vaga", "circulada", "abriu uma", "vaga"],
    ["Cliente", "coracao", "cliente feliz", "meu maior prêmio"],
    ["Joias", "mesa", "no detalhe", "mora o charme", "anel"],
    ["Bolsa do look", "mesa", "para completar", "o look de hoje", "bolsa"],
  ]);

  criarTema("Minimalista casa", [
    ["Faxina", "peso", "dia de\nfaxina", "bora começar", "vassoura"],
    ["Bora faxinar", "mesa", "bora faxinar", "com música alta", "vassoura"],
    ["Arrumando", "mesa", "arrumando a casa", "um cômodo por vez", "casinha"],
    ["Casa limpa", "mesa", "casa limpa", "que paz", "bolhas"],
    ["Cheirinho", "sorriso", "cheirinho de\ncasa limpa", ""],
    ["Louça", "peso", "lavando a\nlouça", "ninguém merece", "bolhas"],
    ["Pia limpa", "modo", "pia limpa", "ativado"],
    ["Roupa", "mesa", "roupa lavada", "agora é dobrar", "bolhas"],
    ["Almoço de hoje", "peso", "almoço de\nhoje", "está servido", "panela"],
    ["Feijão", "mesa", "feijão fresquinho", "cheiro de casa", "panela"],
    ["Cozinhando", "mesa", "na cozinha", "preparando o almoço", "panela"],
    ["Hora do almoço", "etiqueta", "comida caseira\nfeita com amor", "almoço"],
    ["Café da casa", "mesa", "café coado", "antes da faxina", "xicaraFina"],
    ["Janta", "arco", "janta\nsaindo", "pode vir"],
    ["Organização", "circulada", "tudo no seu", "lugar"],
    ["Mercado", "mesa", "mercado feito", "armário cheio", "bolsa"],
    ["Meu lar", "mesa", "meu cantinho", "meu lugar", "casinha"],
    ["Antes e depois casa", "peso", "antes e\ndepois", "olha a diferença"],
    ["Plantinhas", "coracao", "plantinhas", "regadas"],
    ["Enfim", "cursiva", "enfim sentei", "missão cumprida"],
  ]);
})();
