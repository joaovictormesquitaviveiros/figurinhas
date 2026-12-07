// Caneta caprichada: ao soltar o dedo, o traço é alisado, fecha o contorno quase fechado
// e ganha pontas finas. Os pontos continuam de 0 a 1, como no app antigo.

// ---------- os 10 modelos ----------

const MODELOS_DE_CANETA = [
  ["media", "Média"], ["fina", "Fina"], ["grossa", "Grossa"], ["marca", "Marca-texto"], ["neon", "Neon"],
  ["pontilhada", "Pontilhada"], ["tracejada", "Tracejada"], ["dupla", "Dupla"], ["giz", "Giz"], ["coracoes", "Corações"],
];
let modeloDaCaneta = "media";
let corDaCaneta = "#ffffff";

// Pontos a distâncias iguais, para o alisamento não depender da velocidade do dedo.
function repartir(pontos, passo) {
  const saida = [pontos[0]];
  let falta = passo;
  for (let i = 1; i < pontos.length; i++) {
    let a = pontos[i - 1];
    const b = pontos[i];
    let d = Math.hypot(b.x - a.x, b.y - a.y);
    while (d >= falta) {
      a = { x: a.x + ((b.x - a.x) * falta) / d, y: a.y + ((b.y - a.y) * falta) / d };
      saida.push(a);
      d -= falta;
      falta = passo;
    }
    falta -= d;
  }
  saida.push(pontos[pontos.length - 1]);
  return saida;
}

// Cada ponto vira a média dos vizinhos (os de perto pesam mais).
function alisar(pontos, fechado) {
  const n = pontos.length, alcance = 13, sigma = 5.5;
  return pontos.map((p, i) => {
    if (!fechado && (i === 0 || i === n - 1)) return p;
    const lado = fechado ? alcance : Math.min(alcance, i, n - 1 - i);
    let x = 0, y = 0, soma = 0;
    for (let k = -lado; k <= lado; k++) {
      const q = pontos[(i + k + n) % n];
      const peso = Math.exp(-(k * k) / (2 * sigma * sigma));
      x += q.x * peso;
      y += q.y * peso;
      soma += peso;
    }
    return { x: x / soma, y: y / soma };
  });
}

function caprichar(t) {
  const L = foto.base.width, A = foto.base.height;
  let p = t.pontos.map((o) => ({ x: o.x * L, y: o.y * A }));
  const comprimento = p.reduce((soma, o, i) => (i ? soma + Math.hypot(o.x - p[i - 1].x, o.y - p[i - 1].y) : 0), 0);
  if (p.length < 3 || comprimento < L * 0.04) return;
  const passo = L * 0.007;
  p = repartir(p, passo);
  const vao = Math.hypot(p[0].x - p[p.length - 1].x, p[0].y - p[p.length - 1].y);
  const fechado = vao < L * 0.09 && comprimento > vao * 5;
  if (fechado) p = repartir([...p, p[0]], passo).slice(0, -1);
  p = alisar(alisar(p, fechado), fechado);
  t.pontos = p.map((o) => ({ x: o.x / L, y: o.y / A }));
  t.caprichado = true;
  t.modelo = t.modelo || modeloDaCaneta;
  t.fechado = fechado;
}

// Traço aberto: uma forma cheia que afina nas duas pontas.
function pintarCheio(ctx, t, largura, altura, vezes) {
  const p = t.pontos.map((o) => ({ x: o.x * largura, y: o.y * altura }));
  const grosso = Math.max(1, t.grossura * largura) * vezes;
  ctx.fillStyle = ctx.strokeStyle = t.cor;
  ctx.beginPath();
  if (t.fechado) {
    ctx.lineWidth = grosso;
    p.forEach((o, i) => (i ? ctx.lineTo(o.x, o.y) : ctx.moveTo(o.x, o.y)));
    ctx.closePath();
    ctx.stroke();
    return;
  }
  const n = p.length;
  const ponta = Math.max(1, Math.min(n * 0.3, 18));
  const meia = (i) => (grosso / 2) * (0.25 + 0.75 * Math.sin((Math.min(1, Math.min(i, n - 1 - i) / ponta) * Math.PI) / 2));
  const lados = [[], []];
  p.forEach((o, i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)];
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = (-(b.y - a.y) / d) * meia(i), ny = ((b.x - a.x) / d) * meia(i);
    lados[0].push([o.x + nx, o.y + ny]);
    lados[1].push([o.x - nx, o.y - ny]);
  });
  [...lados[0], ...lados[1].reverse()].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  for (const i of [0, n - 1]) {
    ctx.moveTo(p[i].x + meia(i), p[i].y);
    ctx.arc(p[i].x, p[i].y, meia(i), 0, Math.PI * 2);
  }
  ctx.fill("nonzero");
}

// os pontos deslocados para o lado (para a caneta dupla e o giz)
function aoLado(p, fechado, quanto) {
  const n = p.length;
  return p.map((o, i) => {
    const a = p[fechado ? (i - 1 + n) % n : Math.max(0, i - 1)], b = p[fechado ? (i + 1) % n : Math.min(n - 1, i + 1)];
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const q = typeof quanto === "function" ? quanto(i) : quanto;
    return { x: o.x - ((b.y - a.y) / d) * q, y: o.y + ((b.x - a.x) / d) * q };
  });
}

function riscar(ctx, p, fechado, grosso, tracejado = []) {
  ctx.lineWidth = grosso;
  ctx.setLineDash(tracejado);
  ctx.beginPath();
  p.forEach((o, i) => (i ? ctx.lineTo(o.x, o.y) : ctx.moveTo(o.x, o.y)));
  if (fechado) ctx.closePath();
  ctx.stroke();
}

function pintarCaprichado(ctx, t, largura, altura) {
  const modelo = t.modelo || "media";
  const cheios = { fina: 0.55, media: 1.15, grossa: 2.8 };
  ctx.save();
  if (cheios[modelo]) {
    pintarCheio(ctx, t, largura, altura, cheios[modelo]);
    ctx.restore();
    return;
  }
  const p = t.pontos.map((o) => ({ x: o.x * largura, y: o.y * altura }));
  const w = Math.max(1, t.grossura * largura);
  ctx.strokeStyle = ctx.fillStyle = t.cor;
  if (modelo === "marca") {
    ctx.globalAlpha = 0.45;
    ctx.shadowColor = "transparent";
    riscar(ctx, p, t.fechado, w * 5);
  } else if (modelo === "neon") {
    ctx.shadowColor = t.cor;
    ctx.shadowBlur = w * 5;
    riscar(ctx, p, t.fechado, w * 2);
    riscar(ctx, p, t.fechado, w * 2);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#ffffff";
    riscar(ctx, p, t.fechado, w * 0.7);
  } else if (modelo === "pontilhada") {
    riscar(ctx, p, t.fechado, w * 1.6, [0.1, w * 3]);
  } else if (modelo === "tracejada") {
    riscar(ctx, p, t.fechado, w * 1.1, [w * 3, w * 2.6]);
  } else if (modelo === "dupla") {
    for (const lado of [-1, 1]) riscar(ctx, aoLado(p, t.fechado, lado * w * 1.1), t.fechado, w * 0.6);
  } else if (modelo === "giz") {
    ctx.globalAlpha = 0.6;
    ctx.lineCap = "butt";
    [-1.1, -0.4, 0.3, 1].forEach((lado, n) => riscar(ctx,
      aoLado(p, t.fechado, (i) => (lado + Math.sin(i * (1.7 + n)) * 0.35) * w), t.fechado, w * 0.65,
      [w * (1.6 + n * 0.3), w * 0.35, w * 0.6, w * 0.25]));
  } else if (modelo === "coracoes") {
    const passo = w * 4.6;
    let andado = passo;
    p.forEach((o, i) => {
      if (i) andado += Math.hypot(o.x - p[i - 1].x, o.y - p[i - 1].y);
      if (andado < passo) return;
      andado = 0;
      coracao(ctx, o.x, o.y, w * 3.8, Math.sin(i) * 0.25);
    });
  }
  ctx.restore();
}

const desenharTracosBase = desenharTracos;
desenharTracos = (ctx, largura, altura) => {
  const todos = foto.tracos;
  foto.tracos = todos.filter((t) => !t.caprichado);
  desenharTracosBase(ctx, largura, altura);
  foto.tracos = todos;
  ctx.save();
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(0, 0, 0, .28)";
  ctx.shadowBlur = largura * 0.003;
  for (const t of todos) if (t.caprichado) pintarCaprichado(ctx, t, largura, altura);
  ctx.restore();
};

// depois que o dedo sai da tela, capricha o traço que acabou de ser feito
for (const fim of ["pointerup", "pointercancel"]) {
  el("previa").addEventListener(fim, () => {
    const t = foto?.tracos[foto.tracos.length - 1];
    if (!pincel.ligado || !t || t.modoTexto || t.caprichado) return;
    caprichar(t);
    mexeuNaFoto();
  });
}

// ---------- escolher o modelo e a cor, em cima da foto ----------

function montarPainelDaCaneta() {
  const barra = el("barraCaneta");
  const modelos = criar("div", "caneta-modelos");
  const cores = criar("div", "gaveta-cores");
  const acoes = criar("div", "caneta-acoes");
  acoes.append(...barra.children);

  // amostra de cada modelo, desenhada pela própria caneta
  const onda = [...Array(60)].map((_, i) => ({ x: 0.1 + (i / 59) * 0.8, y: 0.5 + Math.sin((i / 59) * Math.PI * 2) * 0.2 }));
  const amostra = (canvas, modelo) => {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = ctx.lineJoin = "round";
    pintarCaprichado(ctx, { modelo, cor: corDaCaneta, grossura: 0.026, pontos: onda }, canvas.width, canvas.height);
  };
  const pintarAmostras = () => {
    modelos.classList.toggle("fundo-claro", corDaCaneta === "#16161a");
    [...modelos.children].forEach((b, i) => {
      b.classList.toggle("ativo", MODELOS_DE_CANETA[i][0] === modeloDaCaneta);
      amostra(b.firstChild, MODELOS_DE_CANETA[i][0]);
    });
    [...cores.children].forEach((b, i) => b.classList.toggle("ativo", CORES[i][1] === corDaCaneta));
  };

  modelos.append(...MODELOS_DE_CANETA.map(([modelo, nome]) => {
    const b = botaoSimples("", "", () => { modeloDaCaneta = modelo; pintarAmostras(); });
    b.setAttribute("aria-label", `Caneta ${nome}`);
    const c = criar("canvas");
    c.width = 120;
    c.height = 56;
    b.append(c, criar("small", "", nome));
    return b;
  }));
  cores.append(...CORES.map(([nome, cor]) => {
    const b = botaoSimples("", "", () => { corDaCaneta = pincel.cor = cor; pintarAmostras(); });
    b.style.background = cor;
    b.setAttribute("aria-label", `Cor da caneta: ${nome}`);
    return b;
  }));

  barra.append(modelos, cores, acoes);
  new MutationObserver(() => {
    if (barra.hidden) return;
    pincel.cor = corDaCaneta;
    avisar("");
    pintarAmostras();
  }).observe(barra, { attributes: true, attributeFilter: ["hidden"] });
  pintarAmostras();
}

montarPainelDaCaneta();
