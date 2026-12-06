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

// Negrito: a palavra entre asteriscos (*assim*) fica mais grossa.
const MARCA_DE_NEGRITO = /\*([^*\n]+)\*/g;

const semMarcas = (texto) => texto.replace(MARCA_DE_NEGRITO, "$1").replace(/\n/g, " ");

// Tira os asteriscos e anota onde começa e termina cada trecho em negrito.
function separarNegrito(texto) {
  const trechos = [];
  let limpo = "", fim = 0;
  for (const achado of texto.matchAll(MARCA_DE_NEGRITO)) {
    limpo += texto.slice(fim, achado.index);
    trechos.push([limpo.length, limpo.length + achado[1].length]);
    limpo += achado[1];
    fim = achado.index + achado[0].length;
  }
  return { limpo: limpo + texto.slice(fim), trechos };
}

// A frase principal vira no máximo duas linhas (o que passar disso vai para a segunda).
function linhasDaPrincipal(texto) {
  const partes = texto.split("\n").map((p) => p.trim()).filter(Boolean);
  return partes.length > 2 ? [partes[0], partes.slice(1).join(" ")] : partes;
}

// Mede uma linha pelo desenho real das letras.
// fator = ajuste de tamanho escolhido pela pessoa (1 = normal).
// Espaço entre letras: o navegador faz sozinho quando sabe (letterSpacing);
// quando não sabe, entram espaços finíssimos entre as letras.
const LETRA_NATIVA = typeof CanvasRenderingContext2D !== "undefined" && "letterSpacing" in CanvasRenderingContext2D.prototype;
const ESPACO_FINO = String.fromCharCode(0x200a);

function medir(ctx, comMarcas, parte, tamanho, limite, fator, extra = {}) {
  const separado = separarNegrito(extra.alta ? comMarcas.toUpperCase() : comMarcas);
  let texto = separado.limpo;
  let trechos = separado.trechos;
  const em = ((extra.espaco || 0) / 100) * 0.35; // fração do tamanho da letra
  if (em > 0 && !LETRA_NATIVA) {
    const passo = Math.max(1, Math.round(em / 0.1));
    trechos = trechos.map(([de, ate]) => [de * (passo + 1), ate * (passo + 1) - passo]);
    texto = Array.from(texto).join(ESPACO_FINO.repeat(passo));
  }
  const larguraDe = (m) => m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const definir = (t) => {
    ctx.font = fonteCss(parte, t);
    if (LETRA_NATIVA) ctx.letterSpacing = `${em * t}px`;
  };
  definir(tamanho);
  const largura = larguraDe(ctx.measureText(texto));
  if (largura > limite) tamanho *= limite / largura;
  tamanho *= fator;
  definir(tamanho);
  const m = ctx.measureText(texto);
  return {
    espacoPx: LETRA_NATIVA ? em * tamanho : 0,
    texto,
    trechos,
    fonte: ctx.font,
    tamanho,
    w: larguraDe(m),
    h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
    desvio: (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2,
    sobe: m.actualBoundingBoxAscent,
    desce: m.actualBoundingBoxDescent,
  };
}

// Linha com palavra de destaque em outra letra: *palavra* usa a fonte do destaque (e outro tamanho).
function medirMisto(ctx, comMarcas, normal, destaque, tamanho, limite, fator, extra, escalaD) {
  const sep = separarNegrito(extra.alta ? comMarcas.toUpperCase() : comMarcas);
  const texto = sep.limpo;
  const cortes = [0];
  for (const [de, ate] of sep.trechos) cortes.push(de, ate);
  cortes.push(texto.length);
  const pedacos = [];
  for (let i = 0; i < cortes.length - 1; i++) {
    const a = cortes[i], b = cortes[i + 1];
    if (b > a) pedacos.push({ texto: texto.slice(a, b), d: sep.trechos.some(([de, ate]) => a >= de && b <= ate) });
  }
  const medirEm = (t) => {
    let x = 0, sobe = 0, desce = 0;
    const runs = pedacos.map((p) => {
      ctx.font = fonteCss(p.d ? destaque : normal, t * (p.d ? escalaD : 1));
      if (LETRA_NATIVA) ctx.letterSpacing = "0px";
      const m = ctx.measureText(p.texto);
      const r = { texto: p.texto, fonte: ctx.font, x, w: m.width };
      x += m.width;
      sobe = Math.max(sobe, m.actualBoundingBoxAscent);
      desce = Math.max(desce, m.actualBoundingBoxDescent);
      return r;
    });
    return { runs, w: x, sobe, desce };
  };
  let r = medirEm(tamanho);
  if (r.w > limite) tamanho *= limite / r.w;
  tamanho *= fator;
  r = medirEm(tamanho);
  return { espacoPx: 0, texto, trechos: [], runs: r.runs, fonte: r.runs[0].fonte, tamanho, w: r.w, h: r.sobe + r.desce,
    desvio: 0, sobe: r.sobe, desce: r.desce };
}

// Escreve uma linha (inteira ou em pedaços de letras diferentes).
function escrever(c, l, x, y, tipo) {
  const f = tipo === "fill" ? "fillText" : "strokeText";
  if (!l.runs) { c[f](l.texto, x, y); return; }
  const alinhamento = c.textAlign;
  c.textAlign = "left";
  for (const r of l.runs) {
    c.font = r.fonte;
    c[f](r.texto, x - l.w / 2 + r.x, y);
  }
  c.textAlign = alinhamento;
  c.font = l.fonte;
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
  const grandes = linhas.filter((l) => l.numero === "1");
  const b = linhas.find((l) => l.numero === "2");
  if (!grandes.length) { b.topo = 0; return; }

  const a = grandes[0];
  const z = grandes[grandes.length - 1];
  a.topo = 0;
  if (z !== a) {
    // segunda linha da frase principal: conta a distância entre as bases das letras
    z.topo = z.temEtiqueta
      ? a.bh + a.tamanho * 0.06
      : a.py + a.sobe + a.desce * 0.6 + a.tamanho * 0.1 - z.py;
  }
  if (!b) return;
  const ajuste = (op.vao / 100) * a.tamanho;
  if (op.arranjo === "encaixada") {
    // a linha pequena sobe até a base das letras grandes e vai para a direita
    b.topo = z.topo + z.py + z.sobe + z.tamanho * 0.02 + ajuste;
    b.cx += larguraTotal * 0.16;
  } else if (op.arranjo === "acima") {
    b.topo = -(b.bh + a.estiloVao * a.tamanho + ajuste);
  } else {
    b.topo = z.topo + z.bh + z.estiloVao * z.tamanho + ajuste;
  }
  b.cx += (op.desloc / 100) * larguraTotal;
}

// Efeitos de letra: relevo 3D, sombra longa, adesivo e metais.
const METAIS = {
  ouro: ["#fff6c2", "#f7c948", "#b9801a", "#ffe58f", "#c8902c"],
  prata: ["#ffffff", "#d7dde6", "#8e99a8", "#f4f7fb", "#a9b3c1"],
  rose: ["#ffeae3", "#f6b7a6", "#c27a77", "#ffd6cc", "#d28d86"],
};

function escurecer(hex, fator) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return "#2b2030";
  const n = parseInt(hex.slice(1), 16);
  const p = (v) => Math.round(v * fator).toString(16).padStart(2, "0");
  return `#${p(n >> 16)}${p((n >> 8) & 255)}${p(n & 255)}`;
}

function tintaMetal(ctx, nome, topo, altura) {
  const g = ctx.createLinearGradient(0, topo, 0, topo + altura);
  METAIS[nome].forEach((cor, i, lista) => g.addColorStop(i / (lista.length - 1), cor));
  return g;
}

// Camadas atrás da letra (relevo, sombra longa e adesivo).
function efeitoAtras(c, op, l, x, y, cor) {
  const t = l.tamanho;
  if (op.efeito === "relevo") {
    const passos = Math.max(4, Math.round(t * 0.07));
    c.fillStyle = escurecer(cor, 0.55);
    for (let i = passos; i >= 1; i--) escrever(c, l, x + i * 0.9, y + i * 0.9, "fill");
  } else if (op.efeito === "longa") {
    const passos = Math.round(t * 0.5);
    c.fillStyle = "rgba(60, 20, 60, 0.28)";
    for (let i = passos; i >= 1; i--) escrever(c, l, x + i, y + i, "fill");
  } else if (op.efeito === "eco" && l.numero === "1") {
    c.strokeStyle = cor;
    c.lineWidth = Math.max(1.5, t * 0.022);
    c.lineJoin = "round";
    [[1, 0.55], [2, 0.28]].forEach(([i, alfa]) => {
      c.globalAlpha = alfa;
      escrever(c, l, x, y - i * t * 0.72, "stroke");
    });
    c.globalAlpha = 1;
  } else if (op.efeito === "adesivo") {
    c.lineJoin = "round";
    c.strokeStyle = op.corContorno;
    c.lineWidth = t * 0.3;
    escrever(c, l, x, y, "stroke");
    c.strokeStyle = "#ffffff";
    c.lineWidth = t * 0.22;
    escrever(c, l, x, y, "stroke");
  } else if (op.efeito === "recorte") {
    // contorno torto e grosso, como um adesivo recortado à tesoura
    c.lineJoin = "round";
    for (const [cor2, grossura] of [[op.corContorno, 0.34], ["#ffffff", 0.26]]) {
      c.strokeStyle = cor2;
      c.lineWidth = t * grossura;
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4 + 0.3;
        const r = t * 0.045 * (1 + 0.6 * Math.sin(k * 2.3));
        escrever(c, l, x + Math.cos(a) * r, y + Math.sin(a) * r, "stroke");
      }
    }
  }
}

// Curva o desenho inteiro como um arco: o meio sobe (valor positivo) ou desce (negativo).
function curvar(origem, curva, u) {
  const w = origem.width, h = origem.height;
  const flecha = (curva / 100) * u * 0.9;
  const saida = novoCanvas(w, h + Math.abs(flecha));
  const c = saida.getContext("2d");
  const base = flecha > 0 ? flecha : 0;
  for (let x = 0; x < w; x++) {
    const t = (x - w / 2) / (w / 2);
    c.drawImage(origem, x, 0, 1, h, x, base - flecha * (1 - t * t), 1, h);
  }
  return saida;
}

// Estrelinhas e pontinhos de brilho em cima das letras.
function estrelinhas(camada, quantidade, u) {
  const c = camada.getContext("2d");
  const { width: w, height: h } = camada;
  const dados = c.getImageData(0, 0, w, h).data;
  let semente = 7;
  const sorteio = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
  const total = Math.round(quantidade / 6);
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.shadowColor = "rgba(255,255,255,.9)";
  c.shadowBlur = u * 0.12;
  c.fillStyle = "#ffffff";
  for (let i = 0, tentativas = 0; i < total && tentativas < total * 40; tentativas++) {
    const x = Math.floor(sorteio() * w), y = Math.floor(sorteio() * h);
    if (dados[(y * w + x) * 4 + 3] < 200) continue;
    i++;
    const r = u * (0.05 + sorteio() * 0.12);
    if (i % 3 === 0) {
      c.beginPath();
      c.arc(x, y, r * 0.3, 0, Math.PI * 2);
      c.fill();
      continue;
    }
    c.beginPath();
    c.moveTo(x, y - r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.quadraticCurveTo(x, y, x, y + r);
    c.quadraticCurveTo(x, y, x - r, y);
    c.quadraticCurveTo(x, y, x, y - r);
    c.fill();
  }
  c.restore();
}

// Degradê no texto: "#cor1,#cor2" na direção do ângulo (0 = da esquerda para a direita, 90 = de cima para baixo).
const DEGRADE_VALIDO = /^#[0-9a-f]{6},#[0-9a-f]{6}$/i;

function criarDegrade(ctx, texto, caixa, graus) {
  if (!DEGRADE_VALIDO.test(texto)) return null;
  const [cor1, cor2] = texto.split(",");
  const a = (graus * Math.PI) / 180;
  const cx = (caixa.x0 + caixa.x1) / 2, cy = (caixa.y0 + caixa.y1) / 2;
  const raio = ((caixa.x1 - caixa.x0) / 2) * Math.abs(Math.cos(a)) + ((caixa.y1 - caixa.y0) / 2) * Math.abs(Math.sin(a));
  const g = ctx.createLinearGradient(cx - Math.cos(a) * raio, cy - Math.sin(a) * raio, cx + Math.cos(a) * raio, cy + Math.sin(a) * raio);
  g.addColorStop(0, cor1);
  g.addColorStop(1, cor2);
  return g;
}

// Engrossa só os trechos marcados, recortando a própria linha para não mudar o formato das letras.
function engrossar(ctx, l, x, y, cor) {
  const inicio = x - ctx.measureText(l.texto).width / 2;
  const largura = (ate) => ctx.measureText(l.texto.slice(0, ate)).width;
  const grossura = l.tamanho * 0.045;
  ctx.save();
  ctx.beginPath();
  for (const [de, ate] of l.trechos) {
    const e = de === 0 ? l.tamanho : grossura / 2;
    const d = ate === l.texto.length ? l.tamanho : grossura / 2;
    const x0 = inicio + largura(de) - e;
    ctx.rect(x0, y - l.tamanho * 2, inicio + largura(ate) + d - x0, l.tamanho * 3);
  }
  ctx.clip();
  ctx.strokeStyle = cor;
  ctx.lineWidth = grossura;
  ctx.strokeText(l.texto, x, y);
  ctx.fillText(l.texto, x, y);
  ctx.restore();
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

// Etiquetas que não pedem letra com contraste: o texto mantém a cor escolhida.
const ETIQUETAS_VAZADAS = ["vidro", "circulo"];

// Volta de caneta em volta do texto: não fecha direito, como se fosse feita à mão.
function circuloAMao(ctx, cor, x, y, w, h) {
  const cx = x + w / 2, cy = y + h / 2;
  const rx = (w / 2) * 1.04, ry = (h / 2) * 1.08;
  ctx.save();
  ctx.strokeStyle = cor;
  ctx.lineWidth = Math.max(2, h * 0.055);
  ctx.lineCap = "round";
  ctx.beginPath();
  const inicio = -2.6, voltas = Math.PI * 2 * 1.07;
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    const a = inicio + voltas * t;
    const folga = 1 - 0.035 * t + 0.015 * Math.sin(t * 9);
    const px = cx + Math.cos(a) * rx * folga, py = cy + Math.sin(a) * ry * folga;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

// Alfinete de localização, só o contorno.
function alfinete(ctx, x, y, s, cor, grossura) {
  ctx.save();
  ctx.strokeStyle = cor;
  ctx.lineWidth = grossura;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.55);
  ctx.bezierCurveTo(x - s * 0.62, y - s * 0.02, x - s * 0.48, y - s * 0.55, x, y - s * 0.55);
  ctx.bezierCurveTo(x + s * 0.48, y - s * 0.55, x + s * 0.62, y - s * 0.02, x, y + s * 0.55);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y - s * 0.14, s * 0.15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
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
  } else if (tipo === "pilula") {
    retanguloRedondo(ctx, x, y, w, h, h / 2);
    ctx.fill();
  } else if (tipo === "vidro") {
    ctx.save();
    ctx.globalAlpha = 0.32;
    retanguloRedondo(ctx, x, y, w, h, h * 0.3);
    ctx.fill();
    ctx.restore();
  } else if (tipo === "circulo") {
    circuloAMao(ctx, cor, x, y, w, h);
  } else if (tipo === "papel") {
    retanguloRedondo(ctx, x, y, w, h, h * 0.06);
    ctx.fill();
    ctx.save();
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = "#e2cfa6";
    ctx.translate(x + w / 2, y);
    ctx.rotate(-0.05);
    ctx.fillRect(-w * 0.09, -h * 0.16, w * 0.18, h * 0.3);
    ctx.restore();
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

function caminhoDoCoracao(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.45);
  ctx.bezierCurveTo(-s * 0.75, -s * 0.05, -s * 0.4, -s * 0.65, 0, -s * 0.22);
  ctx.bezierCurveTo(s * 0.4, -s * 0.65, s * 0.75, -s * 0.05, 0, s * 0.45);
}

// Sol de traço: um arco quase fechado e raios em cima.
function solDeTraco(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * 0.75, Math.PI * 2.1);
  ctx.stroke();
  for (let i = 0; i <= 5; i++) {
    const a = Math.PI + (Math.PI * i) / 5;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 1.4);
    ctx.lineTo(x + Math.cos(a) * r * (i % 2 ? 1.75 : 1.9), y + Math.sin(a) * r * (i % 2 ? 1.75 : 1.9));
    ctx.stroke();
  }
}

// Carinha piscando: dois olhinhos fechados e um sorriso.
function carinha(ctx, x, y, s) {
  ctx.beginPath();
  ctx.arc(x, y, s * 0.5, Math.PI * 0.2, Math.PI * 0.8);
  ctx.stroke();
  for (const lado of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(x + lado * s * 0.27, y - s * 0.12, s * 0.11, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
}

// Coração de traço com três raios em cima.
function amorComRaios(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  caminhoDoCoracao(ctx, s);
  ctx.stroke();
  for (const a of [-2.55, -Math.PI / 2, -0.59]) {
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * s * 0.78, -s * 0.12 + Math.sin(a) * s * 0.78);
    ctx.lineTo(Math.cos(a) * s * 1.02, -s * 0.12 + Math.sin(a) * s * 1.02);
    ctx.stroke();
  }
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

function aviaoDePapel(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.35);
  ctx.beginPath();
  ctx.moveTo(-s * 0.6, -s * 0.25); ctx.lineTo(s * 0.7, 0); ctx.lineTo(-s * 0.6, s * 0.28); ctx.lineTo(-s * 0.3, 0);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-s * 0.3, 0); ctx.lineTo(s * 0.7, 0);
  ctx.stroke();
  ctx.restore();
  // trilha pontilhada com um laço
  ctx.save();
  ctx.setLineDash([s * 0.04, s * 0.14]);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.7, y + s * 0.3);
  ctx.bezierCurveTo(x - s * 1.5, y + s * 0.8, x - s * 1.9, y - s * 0.5, x - s * 1.2, y - s * 0.2);
  ctx.bezierCurveTo(x - s * 0.6, y + s * 0.1, x - s * 1.3, y + s * 1.3, x - s * 2.6, y + s * 1.1);
  ctx.stroke();
  ctx.restore();
}

function mala(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.08);
  retanguloRedondo(ctx, -s * 0.5, -s * 0.38, s, s * 0.76, s * 0.14);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-s * 0.18, -s * 0.38); ctx.lineTo(-s * 0.18, -s * 0.55); ctx.lineTo(s * 0.18, -s * 0.55); ctx.lineTo(s * 0.18, -s * 0.38);
  ctx.stroke();
  for (const dx of [-0.2, 0.2]) {
    ctx.beginPath();
    ctx.moveTo(s * dx, -s * 0.3); ctx.lineTo(s * dx, s * 0.3);
    ctx.stroke();
  }
  ctx.restore();
}

function estrelaAMao(ctx, x, y, r, giro) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(giro);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r * (1 + (i === 4 ? 0.07 : 0));
    if (i) ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    else ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function rabiscoDeLaco(ctx, x0, x1, y, u) {
  const w = x1 - x0;
  ctx.beginPath();
  ctx.moveTo(x0 + w * 0.1, y);
  ctx.bezierCurveTo(x0 + w * 0.3, y + u * 0.12, x0 + w * 0.45, y - u * 0.1, x0 + w * 0.6, y + u * 0.02);
  ctx.bezierCurveTo(x0 + w * 0.7, y + u * 0.08, x0 + w * 0.72, y - u * 0.2, x0 + w * 0.66, y - u * 0.2);
  ctx.bezierCurveTo(x0 + w * 0.6, y - u * 0.2, x0 + w * 0.64, y + u * 0.1, x0 + w * 0.78, y + u * 0.04);
  ctx.bezierCurveTo(x0 + w * 0.85, y + u * 0.01, x0 + w * 0.9, y - u * 0.02, x0 + w * 0.92, y - u * 0.06);
  ctx.stroke();
}

function cupcake(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-s * 0.32, 0); ctx.lineTo(-s * 0.24, s * 0.45); ctx.lineTo(s * 0.24, s * 0.45); ctx.lineTo(s * 0.32, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-s * 0.36, 0);
  ctx.bezierCurveTo(-s * 0.4, -s * 0.3, -s * 0.15, -s * 0.28, -s * 0.12, -s * 0.4);
  ctx.bezierCurveTo(-s * 0.05, -s * 0.6, s * 0.1, -s * 0.55, s * 0.1, -s * 0.4);
  ctx.bezierCurveTo(s * 0.2, -s * 0.3, s * 0.42, -s * 0.3, s * 0.36, 0);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(s * 0.02, -s * 0.66, s * 0.07, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function xicara(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-s * 0.4, -s * 0.15); ctx.lineTo(-s * 0.34, s * 0.3);
  ctx.quadraticCurveTo(-s * 0.3, s * 0.42, -s * 0.15, s * 0.42);
  ctx.lineTo(s * 0.15, s * 0.42);
  ctx.quadraticCurveTo(s * 0.3, s * 0.42, s * 0.34, s * 0.3);
  ctx.lineTo(s * 0.4, -s * 0.15);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(s * 0.45, s * 0.08, s * 0.16, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  for (const dx of [-0.15, 0.1]) {
    ctx.beginPath();
    ctx.moveTo(s * dx, -s * 0.28);
    ctx.bezierCurveTo(s * (dx - 0.1), -s * 0.4, s * (dx + 0.1), -s * 0.5, s * dx, -s * 0.62);
    ctx.stroke();
  }
  ctx.restore();
}

function sacola(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-s * 0.38, -s * 0.2); ctx.lineTo(s * 0.38, -s * 0.2); ctx.lineTo(s * 0.44, s * 0.45); ctx.lineTo(-s * 0.44, s * 0.45);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -s * 0.2, s * 0.2, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function etiquetaDePreco(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.4);
  ctx.beginPath();
  ctx.moveTo(-s * 0.5, 0); ctx.lineTo(-s * 0.25, -s * 0.3); ctx.lineTo(s * 0.5, -s * 0.3); ctx.lineTo(s * 0.5, s * 0.3); ctx.lineTo(-s * 0.25, s * 0.3);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-s * 0.24, 0, s * 0.06, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// Volta de caneta grande em volta de todo o texto (oval à mão, sem fechar direito).
function ovalAMao(ctx, x0, y0, x1, y1, u) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const rx = (x1 - x0) / 2 + u * 0.22, ry = (y1 - y0) / 2 + u * 0.16;
  ctx.beginPath();
  const inicio = -2.2, voltas = Math.PI * 2 * 1.06;
  for (let i = 0; i <= 90; i++) {
    const t = i / 90, a = inicio + voltas * t;
    const folga = 1 + 0.04 * t + 0.012 * Math.sin(t * 11);
    const px = cx + Math.cos(a) * rx * folga, py = cy + Math.sin(a) * ry * folga;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
}

function riscoOndulado(ctx, x0, x1, y, u) {
  const ondas = Math.max(3, Math.round((x1 - x0) / (u * 0.3)));
  ctx.beginPath();
  for (let i = 0; i <= ondas * 12; i++) {
    const t = i / (ondas * 12);
    const px = x0 + (x1 - x0) * t, py = y + Math.sin(t * ondas * Math.PI * 2) * u * 0.035;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
}

function setaCurva(ctx, x, y, u) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + u * 0.1, y - u * 0.3, x - u * 0.2, y - u * 0.45, x - u * 0.45, y - u * 0.4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - u * 0.34, y - u * 0.5);
  ctx.lineTo(x - u * 0.46, y - u * 0.4);
  ctx.lineTo(x - u * 0.33, y - u * 0.3);
  ctx.stroke();
}

function cameraDeTraco(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  retanguloRedondo(ctx, -s * 0.5, -s * 0.28, s, s * 0.62, s * 0.12);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, s * 0.03, s * 0.19, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-s * 0.2, -s * 0.28); ctx.lineTo(-s * 0.12, -s * 0.42); ctx.lineTo(s * 0.12, -s * 0.42); ctx.lineTo(s * 0.2, -s * 0.28);
  ctx.stroke();
  ctx.restore();
}

function novelo(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
  ctx.stroke();
  for (const [a, b] of [[-0.3, 0.2], [0.1, 0.35], [-0.1, -0.3]]) {
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.42, s * (0.18 + Math.abs(a) * 0.3), a * 3, 0, Math.PI * 2 * (0.5 + b));
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(s * 0.3, s * 0.3);
  ctx.bezierCurveTo(s * 0.6, s * 0.55, s * 0.8, s * 0.3, s * 1.0, s * 0.5);
  ctx.stroke();
  ctx.restore();
}

function floreioComCoracao(ctx, x0, x1, y, u) {
  const w = x1 - x0;
  ctx.beginPath();
  ctx.moveTo(x0 + w * 0.02, y + u * 0.02);
  ctx.bezierCurveTo(x0 + w * 0.2, y + u * 0.2, x0 + w * 0.35, y - u * 0.12, x0 + w * 0.5, y + u * 0.04);
  ctx.bezierCurveTo(x0 + w * 0.62, y + u * 0.16, x0 + w * 0.7, y - u * 0.02, x0 + w * 0.82, y);
  ctx.bezierCurveTo(x0 + w * 0.9, y + u * 0.02, x0 + w * 0.94, y + u * 0.1, x0 + w * 0.9, y + u * 0.14);
  ctx.stroke();
  coracao(ctx, x0 + w * 0.97, y - u * 0.03, u * 0.12, 0.2);
}

// ---------- desenhos pequenos por tema (contorno, como rabisco) ----------
const RABISCOS = {
  raio: (c, s) => { c.beginPath(); c.moveTo(s * 0.1, -s * 0.5); c.lineTo(-s * 0.25, s * 0.05); c.lineTo(0, s * 0.05); c.lineTo(-s * 0.1, s * 0.5); c.lineTo(s * 0.28, -s * 0.1); c.lineTo(s * 0.02, -s * 0.1); c.closePath(); c.stroke(); },
  haltere: (c, s) => { c.beginPath(); c.moveTo(-s * 0.3, 0); c.lineTo(s * 0.3, 0); c.stroke(); for (const k of [-1, 1]) { retanguloRedondo(c, k * s * 0.4 - s * 0.07, -s * 0.28, s * 0.14, s * 0.56, s * 0.04); c.stroke(); retanguloRedondo(c, k * s * 0.27 - s * 0.05, -s * 0.18, s * 0.1, s * 0.36, s * 0.03); c.stroke(); } },
  flor: (c, s) => { for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5 - Math.PI / 2; c.beginPath(); c.arc(Math.cos(a) * s * 0.24, Math.sin(a) * s * 0.24, s * 0.17, 0, Math.PI * 2); c.stroke(); } c.beginPath(); c.arc(0, 0, s * 0.09, 0, Math.PI * 2); c.stroke(); },
  folha: (c, s) => { c.beginPath(); c.moveTo(-s * 0.4, s * 0.4); c.bezierCurveTo(-s * 0.5, -s * 0.2, s * 0.1, -s * 0.5, s * 0.4, -s * 0.4); c.bezierCurveTo(s * 0.5, s * 0.1, -s * 0.1, s * 0.5, -s * 0.4, s * 0.4); c.stroke(); c.beginPath(); c.moveTo(-s * 0.4, s * 0.4); c.lineTo(s * 0.2, -s * 0.2); c.stroke(); },
  balaofesta: (c, s) => { c.beginPath(); c.ellipse(0, -s * 0.12, s * 0.28, s * 0.36, 0, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(0, s * 0.24); c.lineTo(-s * 0.05, s * 0.32); c.lineTo(s * 0.05, s * 0.32); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(0, s * 0.32); c.bezierCurveTo(s * 0.12, s * 0.42, -s * 0.12, s * 0.52, 0, s * 0.62); c.stroke(); },
  lapis: (c, s) => { c.save(); c.rotate(-0.7); c.beginPath(); c.moveTo(-s * 0.5, -s * 0.09); c.lineTo(s * 0.3, -s * 0.09); c.lineTo(s * 0.5, 0); c.lineTo(s * 0.3, s * 0.09); c.lineTo(-s * 0.5, s * 0.09); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(s * 0.3, -s * 0.09); c.lineTo(s * 0.3, s * 0.09); c.stroke(); c.restore(); },
  livro: (c, s) => { c.beginPath(); c.moveTo(0, -s * 0.25); c.quadraticCurveTo(-s * 0.25, -s * 0.38, -s * 0.5, -s * 0.28); c.lineTo(-s * 0.5, s * 0.3); c.quadraticCurveTo(-s * 0.25, s * 0.2, 0, s * 0.33); c.quadraticCurveTo(s * 0.25, s * 0.2, s * 0.5, s * 0.3); c.lineTo(s * 0.5, -s * 0.28); c.quadraticCurveTo(s * 0.25, -s * 0.38, 0, -s * 0.25); c.lineTo(0, s * 0.33); c.stroke(); },
  concha: (c, s) => { c.beginPath(); c.moveTo(0, s * 0.4); c.bezierCurveTo(-s * 0.6, s * 0.1, -s * 0.4, -s * 0.45, 0, -s * 0.4); c.bezierCurveTo(s * 0.4, -s * 0.45, s * 0.6, s * 0.1, 0, s * 0.4); c.stroke(); for (const x of [-0.25, 0, 0.25]) { c.beginPath(); c.moveTo(0, s * 0.4); c.lineTo(s * x * 1.2, -s * 0.38); c.stroke(); } },
  pinheiro: (c, s) => { c.beginPath(); c.moveTo(0, -s * 0.5); c.lineTo(-s * 0.22, -s * 0.15); c.lineTo(-s * 0.1, -s * 0.15); c.lineTo(-s * 0.32, s * 0.2); c.lineTo(-s * 0.12, s * 0.2); c.lineTo(-s * 0.4, s * 0.45); c.lineTo(s * 0.4, s * 0.45); c.lineTo(s * 0.12, s * 0.2); c.lineTo(s * 0.32, s * 0.2); c.lineTo(s * 0.1, -s * 0.15); c.lineTo(s * 0.22, -s * 0.15); c.closePath(); c.stroke(); },
  controle: (c, s) => { retanguloRedondo(c, -s * 0.5, -s * 0.25, s, s * 0.5, s * 0.2); c.stroke(); c.beginPath(); c.moveTo(-s * 0.3, -s * 0.1); c.lineTo(-s * 0.3, s * 0.1); c.moveTo(-s * 0.4, 0); c.lineTo(-s * 0.2, 0); c.stroke(); for (const [x, y] of [[0.25, -0.06], [0.35, 0.06]]) { c.beginPath(); c.arc(s * x, s * y, s * 0.045, 0, Math.PI * 2); c.stroke(); } },
  coroa: (c, s) => { c.beginPath(); c.moveTo(-s * 0.45, s * 0.3); c.lineTo(-s * 0.5, -s * 0.25); c.lineTo(-s * 0.22, 0); c.lineTo(0, -s * 0.35); c.lineTo(s * 0.22, 0); c.lineTo(s * 0.5, -s * 0.25); c.lineTo(s * 0.45, s * 0.3); c.closePath(); c.stroke(); },
  batom: (c, s) => { retanguloRedondo(c, -s * 0.16, s * 0.0, s * 0.32, s * 0.45, s * 0.04); c.stroke(); retanguloRedondo(c, -s * 0.13, -s * 0.12, s * 0.26, s * 0.12, s * 0.02); c.stroke(); c.beginPath(); c.moveTo(-s * 0.11, -s * 0.12); c.lineTo(-s * 0.11, -s * 0.4); c.lineTo(s * 0.11, -s * 0.5); c.lineTo(s * 0.11, -s * 0.12); c.stroke(); },
  lua: (c, s) => { c.beginPath(); c.arc(0, 0, s * 0.4, -Math.PI * 0.35, Math.PI * 1.35); c.bezierCurveTo(s * 0.1, s * 0.3, s * 0.1, -s * 0.3, s * 0.28, -s * 0.28); c.stroke(); },
  nuvem: (c, s) => { c.beginPath(); c.moveTo(-s * 0.4, s * 0.2); c.bezierCurveTo(-s * 0.6, s * 0.2, -s * 0.55, -s * 0.15, -s * 0.3, -s * 0.12); c.bezierCurveTo(-s * 0.3, -s * 0.45, s * 0.15, -s * 0.5, s * 0.2, -s * 0.15); c.bezierCurveTo(s * 0.5, -s * 0.2, s * 0.6, s * 0.2, s * 0.35, s * 0.2); c.closePath(); c.stroke(); },
};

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
  ctx.lineJoin = "round";
  ctx.lineWidth = u * 0.03;
  if (lista.includes("sol")) solDeTraco(ctx, x1 + u * 0.36, y0 + u * 0.04, u * 0.21);
  if (lista.includes("carinha")) carinha(ctx, x0 - u * 0.26, y0 + u * 0.14, u * 0.33);
  if (lista.includes("amor")) amorComRaios(ctx, (x0 + x1) / 2, y1 + u * 0.46, u * 0.36);
  if (lista.includes("coracoes")) {
    coracao(ctx, x1 + u * 0.12, y0 + u * 0.12, u * 0.22, 0.3);
    coracao(ctx, x1 + u * 0.28, y0 - u * 0.06, u * 0.13, -0.2);
  }
  if (lista.includes("brilhos")) {
    brilhinho(ctx, x0 - u * 0.1, y0 + u * 0.02, u * 0.17);
    brilhinho(ctx, x0 + u * 0.08, y0 - u * 0.14, u * 0.08);
    brilhinho(ctx, x1 + u * 0.08, y1 - u * 0.04, u * 0.12);
  }
  ctx.lineWidth = u * 0.032;
  if (lista.includes("aviao")) aviaoDePapel(ctx, x1 + u * 0.4, y0 - u * 0.1, u * 0.42);
  if (lista.includes("malas")) mala(ctx, x0 - u * 0.4, y1 - u * 0.04, u * 0.46);
  if (lista.includes("estrelas")) {
    estrelaAMao(ctx, x0 - u * 0.2, y0 - u * 0.1, u * 0.15, -0.2);
    estrelaAMao(ctx, x1 + u * 0.12, y1 + u * 0.06, u * 0.1, 0.3);
    estrelaAMao(ctx, x0 + w * 0.45, y0 - u * 0.2, u * 0.07, 0.1);
  }
  if (lista.includes("rabisco")) rabiscoDeLaco(ctx, x0, x1, y1 + u * 0.2, u);
  ctx.lineWidth = u * 0.026;
  const meio = y0 + (y1 - y0) * 0.38;
  if (lista.includes("oval")) ovalAMao(ctx, x0, y0, x1, y1, u);
  if (lista.includes("estrelao")) estrelaAMao(ctx, x0 + u * 0.1, y0 - u * 0.02, u * 0.42, -0.25);
  if (lista.includes("onda")) riscoOndulado(ctx, x0 + w * 0.12, x1 - w * 0.12, y1 + u * 0.2, u);
  if (lista.includes("seta")) setaCurva(ctx, x1 - w * 0.05, y1 + u * 0.55, u);
  if (lista.includes("camera")) cameraDeTraco(ctx, x0 - u * 0.36, meio, u * 0.4);
  if (lista.includes("novelo")) novelo(ctx, x0 - u * 0.5, meio, u * 0.6);
  if (lista.includes("floreio")) floreioComCoracao(ctx, x0, x1, y1 + u * 0.2, u);
  // desenhos por tema: o 1º vai no alto à direita, o 2º embaixo à esquerda, o 3º no alto à esquerda
  const lugares = [[x1 + u * 0.46, y0 + u * 0.02], [x0 - u * 0.44, y1 - u * 0.05], [x0 - u * 0.38, y0 - u * 0.18]];
  let n = 0;
  for (const nome of lista) {
    if (!RABISCOS[nome] || n > 2) continue;
    const [px, py] = lugares[n++];
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(n === 1 ? 0.12 : n === 2 ? -0.15 : 0.1);
    ctx.lineWidth = u * 0.045;
    RABISCOS[nome](ctx, u * 0.62);
    ctx.restore();
  }
  if (lista.includes("bolinha")) { ctx.beginPath(); ctx.arc(x0 - u * 0.12, meio, u * 0.045, 0, Math.PI * 2); ctx.stroke(); }
  if (lista.includes("coracaoAntes")) coracao(ctx, x0 - u * 0.14, meio, u * 0.1, 0);
  if (lista.includes("cupcake")) cupcake(ctx, x1 + u * 0.42, y1 - u * 0.14, u * 0.4);
  if (lista.includes("cafe")) xicara(ctx, x1 + u * 0.42, y1 - u * 0.18, u * 0.4);
  if (lista.includes("sacola")) sacola(ctx, x0 - u * 0.4, y1 - u * 0.1, u * 0.42);
  if (lista.includes("preco")) etiquetaDePreco(ctx, x1 + u * 0.4, y0 + u * 0.08, u * 0.4);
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
// ---------- modelos compostos: várias letras na mesma figurinha ----------
// modelo = { linhas: [ { s: [peças], dy, x } ] }. Cada peça: { slot: 1|2|3 ou t: "texto fixo", f: "estilo da letra",
// z: tamanho, c: 1 (cor) | 2 (cor2) | "#hex", u: maiúsculas, e: espaço, y: deslocamento, bg: "pilula"... }.
// slot 1 e 2 = as duas linhas da frase principal; slot 3 = linha pequena.
function linhasDoModelo(op, regua, base, limite) {
  const principais = linhasDaPrincipal(op.linha1);
  const slots = { 1: principais[0] || "", 2: principais[1] || "", 3: op.linha2 || "" };
  const saida = [];
  let topo = 0;
  for (const linha of op.modelo.linhas) {
    const pecas = [];
    for (const p of linha.s) {
      const texto = p.t !== undefined ? p.t : slots[p.slot];
      if (!texto) continue;
      const estilo = ESTILOS.find((e) => e.nome === p.f) || ESTILOS[0];
      const fatorTam = p.slot === 3 ? op.tam2 / 100 : op.tam1 / 100;
      const l = medir(regua, texto, estilo.grande, base * (p.z || 1) * fatorTam, limite, 1, { espaco: p.e || 0, alta: !!p.u });
      l.numero = p.slot === 3 || p.t !== undefined ? "2" : "1";
      l.cor = p.c === 2 ? (op.cor2 || op.cor) : (typeof p.c === "string" ? p.c : op.cor);
      l.icone = 0;
      l.px = l.py = 0;
      if (p.bg) {
        l.temEtiqueta = true;
        l.etiquetaTipo = p.bg;
        l.px = l.tamanho * 0.34;
        l.py = l.tamanho * 0.2;
      }
      l.bw = l.w + l.px * 2;
      l.bh = l.h + l.py * 2;
      l.dy = (p.y || 0) * base;
      pecas.push(l);
    }
    if (!pecas.length) continue;
    const vao = base * (linha.g === undefined ? 0.1 : linha.g);
    const largura = pecas.reduce((a, l) => a + l.bw, 0) + vao * (pecas.length - 1);
    const sobe = Math.max(...pecas.map((l) => l.sobe)), desce = Math.max(...pecas.map((l) => l.desce));
    let x = -largura / 2 + (linha.x || 0) * base;
    for (const l of pecas) {
      l.cx = x + l.bw / 2;
      l.topo = topo + (sobe - l.sobe) - l.py + l.dy;
      x += l.bw + vao;
      saida.push(l);
    }
    topo += sobe + desce + base * 0.06 + (linha.dy || 0) * base;
  }
  return saida;
}

function desenhar(estilo, op, escala) {
  const regua = novoCanvas(1, 1).getContext("2d");
  regua.textAlign = "center";
  const base = TAMANHO_BASE * escala;
  const limite = LARGURA_MAXIMA * escala;
  const linhas = [];
  const principais = linhasDaPrincipal(op.linha1);
  if (op.modelo && op.modelo.linhas) {
    linhas.push(...linhasDoModelo(op, regua, base, limite));
  } else if (principais.length) {
    const extraG = { espaco: op.espaco1, alta: op.maiusc1 };
    const estiloD = op.destaqueFonte ? ESTILOS.find((e) => e.nome === op.destaqueFonte) : null;
    const medirPrincipal = (texto, tamanho, fator) => (estiloD && texto.includes("*")
      ? medirMisto(regua, texto, estilo.grande, estiloD.grande, tamanho, limite, fator, extraG, (op.destaqueTam || 100) / 100)
      : medir(regua, texto, estilo.grande, tamanho, limite, fator, extraG));
    let medidas = principais.map((t) => medirPrincipal(t, base, 1));
    // as duas linhas ficam com o mesmo tamanho de letra
    const comum = Math.min(...medidas.map((m) => m.tamanho));
    medidas = principais.map((t) => medirPrincipal(t, comum, op.tam1 / 100));
    for (const l of medidas) linhas.push({ ...l, numero: "1", cor: op.cor });
  }
  if (op.linha2 && !(op.modelo && op.modelo.linhas)) {
    const outra = op.fontePequena ? ESTILOS.find((e) => e.nome === op.fontePequena) : null;
    const l = medir(regua, op.linha2, outra ? outra.grande : estilo.pequena, base * estilo.proporcao, limite, op.tam2 / 100,
      { espaco: op.espaco2, alta: op.maiusc2 });
    linhas.push({ ...l, numero: "2", cor: op.cor2 || op.cor });
  }
  if (!linhas.length && !op.emojis.length) return null;

  const soUmCampo = new Set(linhas.map((l) => l.numero)).size === 1;
  const composto = Boolean(op.modelo && op.modelo.linhas);
  for (const l of composto ? [] : linhas) {
    l.temEtiqueta = op.etiqueta !== "nenhuma" && (op.etiquetaOnde === "ambas" || op.etiquetaOnde === l.numero
      || soUmCampo);
    l.px = l.temEtiqueta ? l.tamanho * 0.32 : 0;
    l.py = l.temEtiqueta ? l.tamanho * 0.2 : 0;
    l.icone = 0;
    if (l.temEtiqueta && op.etiqueta === "circulo") {
      l.px = l.tamanho * 0.62;
      l.py = l.tamanho * 0.36;
    } else if (l.temEtiqueta && op.etiqueta === "vidro") {
      l.icone = l.tamanho * 0.8; // espaço do alfinete
    }
    l.bw = l.w + l.px * 2 + l.icone;
    l.bh = l.h + l.py * 2;
    l.estiloVao = estilo.vao;
  }
  if (linhas.length && !composto) posicionar(linhas, op);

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
  const margem = Math.max(base, u) * (op.efeito === "eco" ? 1.6 : op.enfeites.length ? 1 : 0.6);
  const camada = novoCanvas(caixa.x1 - caixa.x0 + margem * 2, caixa.y1 - caixa.y0 + margem * 2);
  const c = camada.getContext("2d");
  c.translate(margem - caixa.x0, margem - caixa.y0);

  // 1) etiquetas, enfeites e texto
  for (const l of linhas) {
    if (l.temEtiqueta) desenharEtiqueta(c, l.etiquetaTipo || op.etiqueta, op.corEtiqueta, l.cx - l.bw / 2, l.topo, l.bw, l.bh);
  }
  if (op.enfeites.length) desenharEnfeites(c, op.enfeites, op.cor, caixa, u);
  c.textAlign = "center";
  c.lineJoin = "round";
  const degrade = op.degrade ? criarDegrade(c, op.degrade, caixa, op.anguloDegrade) : null;
  for (const l of linhas) {
    const x = l.cx + l.desvio + l.icone / 2 + l.espacoPx / 2;
    const y = l.topo + l.py + l.sobe;
    c.font = l.fonte;
    if (LETRA_NATIVA) c.letterSpacing = `${l.espacoPx}px`;
    if (op.contorno > 0 && !l.temEtiqueta) {
      c.strokeStyle = op.corContorno;
      c.lineWidth = (op.contorno / 100) * l.tamanho * 0.2;
      escrever(c, l, x, y, "stroke");
    }
    const vazada = l.temEtiqueta && ETIQUETAS_VAZADAS.includes(l.etiquetaTipo || op.etiqueta);
    const cor = l.temEtiqueta && !vazada ? corQueContrasta(op.corEtiqueta) : l.cor;
    const comDegrade = degrade && !(l.temEtiqueta && !vazada) && (l.numero === "1" || !op.cor2);
    let tinta = comDegrade ? degrade : cor;
    const comEfeito = !l.temEtiqueta || vazada;
    if (comEfeito && METAIS[op.efeito]) tinta = tintaMetal(c, op.efeito, y - l.tamanho * 0.85, l.tamanho * 1.05);
    if (comEfeito) efeitoAtras(c, op, l, x, y, comDegrade ? op.degrade.split(",")[0] : cor);
    c.fillStyle = tinta;
    escrever(c, l, x, y, "fill");
    if (l.trechos.length) engrossar(c, l, x, y, tinta);
    if (comEfeito && METAIS[op.efeito]) {
      c.strokeStyle = "rgba(90, 50, 10, .35)";
      c.lineWidth = Math.max(1, l.tamanho * 0.012);
      escrever(c, l, x, y, "stroke");
    }
    if (l.icone) alfinete(c, l.cx - l.bw / 2 + l.px + l.icone * 0.38, l.topo + l.py + l.sobe * 0.5, l.tamanho * 0.62, cor, l.tamanho * 0.045);
  }

  if (op.estrelas > 0) estrelinhas(camada, op.estrelas, u);
  if (adesivo) c.drawImage(adesivo.canvas, adesivo.x - adesivo.folga, adesivo.y - adesivo.folga);

  // 2) rotação (antes dos efeitos, para a sombra continuar caindo para baixo)
  const plana = op.curva ? curvar(camada, op.curva, u) : camada;
  let girada = plana;
  if (op.giro) {
    const a = (op.giro * Math.PI) / 180;
    const sen = Math.abs(Math.sin(a)), cos = Math.abs(Math.cos(a));
    girada = novoCanvas(plana.width * cos + plana.height * sen, plana.width * sen + plana.height * cos);
    const g = girada.getContext("2d");
    g.translate(girada.width / 2, girada.height / 2);
    g.rotate(a);
    g.drawImage(plana, -plana.width / 2, -plana.height / 2);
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
