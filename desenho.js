// Monta a figurinha em um canvas: texto, montagem, etiquetas, enfeites e efeitos.

const EMOJIS = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

const TAMANHO_BASE = 380;    // tamanho da letra grande no PNG final, em pixels
const LARGURA_MAXIMA = 2200; // texto mais largo que isso diminui sozinho

function fonteCss(parte, tamanho) {
  return `${parte.peso} ${tamanho}px "${parte.fonte}", ${EMOJIS}, ${parte.reserva}`;
}

function novoCanvas(largura, altura) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(largura));
  c.height = Math.max(1, Math.ceil(altura));
  return c;
}

// Mede uma linha pelo desenho real das letras.
// fator = ajuste de tamanho escolhido pela pessoa (1 = normal).
function medir(ctx, texto, parte, tamanho, limite, fator) {
  const larguraDe = (m) => m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  ctx.font = fonteCss(parte, tamanho);
  const largura = larguraDe(ctx.measureText(texto));
  if (largura > limite) tamanho *= limite / largura;
  tamanho *= fator;
  ctx.font = fonteCss(parte, tamanho);
  const m = ctx.measureText(texto);
  return {
    texto,
    fonte: ctx.font,
    tamanho,
    w: larguraDe(m),
    h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
    desvio: (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2,
    sobe: m.actualBoundingBoxAscent,
  };
}

// Escolhe letra escura ou branca conforme a cor do fundo da etiqueta.
function corQueContrasta(hex) {
  const n = parseInt(hex.slice(1), 16);
  const luz = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return luz > 140 ? "#1d1e22" : "#ffffff";
}

// Decide onde cada linha fica. cx = centro, topo = alto do bloco.
function posicionar(linhas, op) {
  const larguraTotal = Math.max(...linhas.map((l) => l.bw));
  for (const l of linhas) {
    if (op.alinhar === "esquerda") l.cx = l.bw / 2;
    else if (op.alinhar === "direita") l.cx = larguraTotal - l.bw / 2;
    else l.cx = larguraTotal / 2;
  }
  const [a, b] = linhas;
  a.topo = 0;
  if (!b) return;
  const ajuste = (op.vao / 100) * a.tamanho;
  if (op.arranjo === "encaixada") {
    // a segunda linha sobe até a base das letras grandes e vai para a direita
    b.topo = a.py + a.sobe + a.tamanho * 0.02 + ajuste;
    b.cx += larguraTotal * 0.16;
  } else if (op.arranjo === "acima") {
    b.topo = -(b.bh + a.estiloVao * a.tamanho + ajuste);
  } else {
    b.topo = a.bh + a.estiloVao * a.tamanho + ajuste;
  }
  b.cx += (op.desloc / 100) * larguraTotal;
}

function retanguloRedondo(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function desenharEtiqueta(ctx, tipo, cor, x, y, w, h) {
  ctx.fillStyle = cor;
  if (tipo === "faixa") {
    ctx.fillRect(x, y, w, h);
  } else if (tipo === "balao") {
    retanguloRedondo(ctx, x, y, w, h, h / 2);
    ctx.fill();
    const bico = h * 0.22;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - bico, y + 1);
    ctx.lineTo(x + w / 2, y - bico);
    ctx.lineTo(x + w / 2 + bico, y + 1);
    ctx.fill();
  } else if (tipo === "fita") {
    const ponta = h * 0.35;
    ctx.beginPath();
    ctx.moveTo(x - ponta, y);
    ctx.lineTo(x + w + ponta, y);
    ctx.lineTo(x + w + ponta * 0.35, y + h / 2);
    ctx.lineTo(x + w + ponta, y + h);
    ctx.lineTo(x - ponta, y + h);
    ctx.lineTo(x - ponta * 0.35, y + h / 2);
    ctx.closePath();
    ctx.fill();
  }
}

// ---------- enfeites (desenhos próprios) ----------

function coracao(ctx, x, y, s, giro) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(giro);
  ctx.beginPath();
  ctx.moveTo(0, s * 0.45);
  ctx.bezierCurveTo(-s * 0.75, -s * 0.05, -s * 0.4, -s * 0.65, 0, -s * 0.22);
  ctx.bezierCurveTo(s * 0.4, -s * 0.65, s * 0.75, -s * 0.05, 0, s * 0.45);
  ctx.fill();
  ctx.restore();
}

function brilhinho(ctx, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r * 0.75, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r * 0.75, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

function desenharEnfeites(ctx, lista, cor, caixa, u) {
  const { x0, y0, x1, y1 } = caixa;
  const w = x1 - x0;
  ctx.fillStyle = cor;
  ctx.strokeStyle = cor;
  ctx.lineCap = "round";
  if (lista.includes("sublinhado")) {
    const y = y1 + u * 0.16;
    ctx.beginPath();
    ctx.moveTo(x0 + w * 0.08, y + u * 0.04);
    ctx.quadraticCurveTo(x0 + w * 0.5, y - u * 0.09, x1 - w * 0.06, y - u * 0.02);
    ctx.quadraticCurveTo(x0 + w * 0.5, y - u * 0.04, x0 + w * 0.08, y + u * 0.04);
    ctx.lineWidth = u * 0.014;
    ctx.lineJoin = "round";
    ctx.fill();
    ctx.stroke();
  }
  if (lista.includes("coracoes")) {
    coracao(ctx, x1 + u * 0.12, y0 + u * 0.12, u * 0.22, 0.3);
    coracao(ctx, x1 + u * 0.28, y0 - u * 0.06, u * 0.13, -0.2);
  }
  if (lista.includes("brilhos")) {
    brilhinho(ctx, x0 - u * 0.1, y0 + u * 0.02, u * 0.17);
    brilhinho(ctx, x0 + u * 0.08, y0 - u * 0.14, u * 0.08);
    brilhinho(ctx, x1 + u * 0.08, y1 - u * 0.04, u * 0.12);
  }
  if (lista.includes("tracinhos")) {
    ctx.lineWidth = u * 0.028;
    for (const angulo of [-2.95, -2.35, -1.75]) {
      const cx = x0 + u * 0.02, cy = y0 + u * 0.06;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angulo) * u * 0.12, cy + Math.sin(angulo) * u * 0.12);
      ctx.lineTo(cx + Math.cos(angulo) * u * 0.25, cy + Math.sin(angulo) * u * 0.25);
      ctx.stroke();
    }
  }
}

// ---------- emojis soltos, com borda de adesivo ----------

// Desenha os emojis em um canvas próprio. borda = espessura em pixels.
function adesivoDeEmojis(texto, tamanho, borda, corBorda) {
  const fonte = `${tamanho}px ${EMOJIS}`;
  const regua = novoCanvas(1, 1).getContext("2d");
  regua.font = fonte;
  const m = regua.measureText(texto);
  const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  const folga = borda + tamanho * 0.08;
  const puro = novoCanvas(w + folga * 2, h + folga * 2);
  const p = puro.getContext("2d");
  p.font = fonte;
  p.fillText(texto, folga + m.actualBoundingBoxLeft, folga + m.actualBoundingBoxAscent);
  if (borda <= 0) return { canvas: puro, w, h, folga };

  // silhueta na cor da borda, repetida em volta do desenho
  const silhueta = novoCanvas(puro.width, puro.height);
  const s = silhueta.getContext("2d");
  s.drawImage(puro, 0, 0);
  s.globalCompositeOperation = "source-in";
  s.fillStyle = corBorda;
  s.fillRect(0, 0, silhueta.width, silhueta.height);

  const final = novoCanvas(puro.width, puro.height);
  const f = final.getContext("2d");
  for (const raio of [borda, borda * 0.5]) {
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      f.drawImage(silhueta, Math.cos(a) * raio, Math.sin(a) * raio);
    }
  }
  f.drawImage(puro, 0, 0);
  return { canvas: final, w: w + borda * 2, h: h + borda * 2, folga: folga - borda };
}

// Coloca o bloco de emojis ao redor do texto.
function posicionarEmojis(a, onde, caixa, u) {
  const vao = u * 0.12;
  const meioX = (caixa.x0 + caixa.x1) / 2;
  const meioY = (caixa.y0 + caixa.y1) / 2;
  if (onde === "antes") return { x: caixa.x0 - vao - a.w, y: meioY - a.h / 2 };
  if (onde === "acima") return { x: meioX - a.w / 2, y: caixa.y0 - vao - a.h };
  if (onde === "abaixo") return { x: meioX - a.w / 2, y: caixa.y1 + vao };
  return { x: caixa.x1 + vao, y: meioY - a.h / 2 };
}

// ---------- figurinha ----------

// Devolve um canvas sem fundo, recortado no tamanho do desenho.
// escala 1 = tamanho final; valores menores deixam a prévia mais rápida.
function desenhar(estilo, op, escala) {
  const regua = novoCanvas(1, 1).getContext("2d");
  regua.textAlign = "center";
  const base = TAMANHO_BASE * escala;
  const limite = LARGURA_MAXIMA * escala;
  const linhas = [];
  if (op.linha1) {
    const l = medir(regua, op.linha1, estilo.grande, base, limite, op.tam1 / 100);
    linhas.push({ ...l, numero: "1", cor: op.cor });
  }
  if (op.linha2) {
    const l = medir(regua, op.linha2, estilo.pequena, base * estilo.proporcao, limite, op.tam2 / 100);
    linhas.push({ ...l, numero: "2", cor: op.cor2 || op.cor });
  }
  if (!linhas.length && !op.emojis.length) return null;

  for (const l of linhas) {
    l.temEtiqueta = op.etiqueta !== "nenhuma" && (op.etiquetaOnde === "ambas" || op.etiquetaOnde === l.numero
      || linhas.length === 1);
    l.px = l.temEtiqueta ? l.tamanho * 0.32 : 0;
    l.py = l.temEtiqueta ? l.tamanho * 0.2 : 0;
    l.bw = l.w + l.px * 2;
    l.bh = l.h + l.py * 2;
    l.estiloVao = estilo.vao;
  }
  if (linhas.length) posicionar(linhas, op);

  let caixa = {
    x0: Math.min(...linhas.map((l) => l.cx - l.bw / 2)),
    x1: Math.max(...linhas.map((l) => l.cx + l.bw / 2)),
    y0: Math.min(...linhas.map((l) => l.topo)),
    y1: Math.max(...linhas.map((l) => l.topo + l.bh)),
  };
  const u = linhas.length ? linhas[0].tamanho : base;
  let adesivo = null;
  if (op.emojis.length) {
    const tamanho = u * (linhas.length ? 0.55 : 1) * (op.emojiTam / 100);
    adesivo = adesivoDeEmojis(op.emojis.join(""), tamanho, (op.borda / 100) * tamanho * 0.12, op.corBorda);
    if (!linhas.length) {
      caixa = { x0: 0, y0: 0, x1: adesivo.w, y1: adesivo.h };
      Object.assign(adesivo, { x: 0, y: 0 });
    } else {
      Object.assign(adesivo, posicionarEmojis(adesivo, op.emojiPos, caixa, u));
      caixa = {
        x0: Math.min(caixa.x0, adesivo.x), y0: Math.min(caixa.y0, adesivo.y),
        x1: Math.max(caixa.x1, adesivo.x + adesivo.w), y1: Math.max(caixa.y1, adesivo.y + adesivo.h),
      };
    }
  }
  const margem = Math.max(base, u) * 0.6;
  const camada = novoCanvas(caixa.x1 - caixa.x0 + margem * 2, caixa.y1 - caixa.y0 + margem * 2);
  const c = camada.getContext("2d");
  c.translate(margem - caixa.x0, margem - caixa.y0);

  // 1) etiquetas, enfeites e texto
  for (const l of linhas) {
    if (l.temEtiqueta) desenharEtiqueta(c, op.etiqueta, op.corEtiqueta, l.cx - l.bw / 2, l.topo, l.bw, l.bh);
  }
  if (op.enfeites.length) desenharEnfeites(c, op.enfeites, op.cor, caixa, u);
  c.textAlign = "center";
  c.lineJoin = "round";
  for (const l of linhas) {
    const x = l.cx + l.desvio;
    const y = l.topo + l.py + l.sobe;
    c.font = l.fonte;
    if (op.contorno > 0 && !l.temEtiqueta) {
      c.strokeStyle = op.corContorno;
      c.lineWidth = (op.contorno / 100) * l.tamanho * 0.2;
      c.strokeText(l.texto, x, y);
    }
    c.fillStyle = l.temEtiqueta ? corQueContrasta(op.corEtiqueta) : l.cor;
    c.fillText(l.texto, x, y);
  }

  if (adesivo) c.drawImage(adesivo.canvas, adesivo.x - adesivo.folga, adesivo.y - adesivo.folga);

  // 2) rotação (antes dos efeitos, para a sombra continuar caindo para baixo)
  let girada = camada;
  if (op.giro) {
    const a = (op.giro * Math.PI) / 180;
    const sen = Math.abs(Math.sin(a)), cos = Math.abs(Math.cos(a));
    girada = novoCanvas(camada.width * cos + camada.height * sen, camada.width * sen + camada.height * cos);
    const g = girada.getContext("2d");
    g.translate(girada.width / 2, girada.height / 2);
    g.rotate(a);
    g.drawImage(camada, -camada.width / 2, -camada.height / 2);
  }

  // 3) sombra e brilho
  const borrao = (op.desfoque / 100) * 90 * escala;
  const queda = 14 * escala;
  const luz = (op.brilho / 100) * 110 * escala;
  const folga = Math.max(borrao, luz) * 1.5 + queda;
  const final = novoCanvas(girada.width + folga * 2, girada.height + folga * 2);
  const f = final.getContext("2d", { willReadFrequently: true });
  if (op.forca > 0) {
    f.shadowColor = `rgba(0, 0, 0, ${op.forca / 100})`;
    f.shadowBlur = borrao;
    f.shadowOffsetY = queda;
  }
  f.drawImage(girada, folga, folga);
  if (luz > 0) {
    f.shadowColor = op.corBrilho;
    f.shadowBlur = luz;
    f.shadowOffsetY = 0;
    f.drawImage(girada, folga, folga);
    f.shadowBlur = luz * 0.4;
    f.drawImage(girada, folga, folga);
  }

  return recortar(final, Math.ceil(16 * escala));
}

// Tira as sobras transparentes em volta do desenho.
function recortar(canvas, folga) {
  const { width: w, height: h } = canvas;
  const dados = canvas.getContext("2d").getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (dados[(y * w + x) * 4 + 3] > 2) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) return null;
  const saida = novoCanvas(x1 - x0 + 1 + folga * 2, y1 - y0 + 1 + folga * 2);
  saida.getContext("2d").drawImage(canvas, x0, y0, x1 - x0 + 1, y1 - y0 + 1,
    folga, folga, x1 - x0 + 1, y1 - y0 + 1);
  return saida;
}
