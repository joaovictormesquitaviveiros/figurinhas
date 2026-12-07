// Caneta caprichada: ao soltar o dedo, o traço é alisado, fecha o contorno quase fechado
// e ganha pontas finas. Os pontos continuam de 0 a 1, como no app antigo.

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
  t.fechado = fechado;
}

// Traço aberto: uma forma cheia que afina nas duas pontas.
function pintarCaprichado(ctx, t, largura, altura) {
  const p = t.pontos.map((o) => ({ x: o.x * largura, y: o.y * altura }));
  const grosso = Math.max(1, t.grossura * largura) * 1.15;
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
