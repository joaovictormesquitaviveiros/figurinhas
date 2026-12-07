// Mover as coisas na figurinha sem foto: a frase e cada enfeite viram peças separadas.
// O que a pessoa mexe fica em ajustes.livres (um texto), então desfazer, favoritos e "Meus" já guardam.

PADRAO.livres = "";
favoritos = lerLista(CHAVES.favoritos);
recentes = lerLista(CHAVES.recentes);
estado.ajustes.livres = arrumarItem(lerGuardado(CHAVES.atual, null))?.ajustes.livres || "";

const desenharInteira = desenhar;
const desenharEnfeitesBase = desenharEnfeites;
let captura = null;
desenharEnfeites = (ctx, lista, cor, caixa, u) => {
  if (captura) Object.assign(captura, { caixa: { ...caixa }, u });
  desenharEnfeitesBase(ctx, lista, cor, caixa, u);
};

// Onde fica o texto no desenho original (para os enfeites caírem no mesmo lugar).
function medirCaixa(estilo, op, escala, emojis) {
  captura = {};
  desenharInteira(estilo, { ...op, enfeites: ["__medir"], emojis, giro: 0, curva: 0, forca: 0, desfoque: 0, brilho: 0 }, escala);
  const medida = captura;
  captura = null;
  return medida.caixa ? medida : null;
}

// Separa os desenhos que não se encostam: cada um vira uma peça.
function separarDesenhos(camada, passo) {
  const { width: L, height: A } = camada;
  const dados = camada.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, L, A).data;
  const colunas = Math.ceil(L / passo), linhas = Math.ceil(A / passo);
  const cheio = new Uint8Array(colunas * linhas);
  for (let y = 0; y < A; y++) {
    for (let x = 0; x < L; x++) if (dados[(y * L + x) * 4 + 3] > 20) cheio[Math.floor(y / passo) * colunas + Math.floor(x / passo)] = 1;
  }
  const pecas = [];
  for (let inicio = 0; inicio < cheio.length; inicio++) {
    if (cheio[inicio] !== 1) continue;
    const celulas = [], fila = [inicio];
    cheio[inicio] = 2;
    while (fila.length) {
      const i = fila.pop();
      const cx = i % colunas, cy = Math.floor(i / colunas);
      celulas.push([cx, cy]);
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const x = cx + dx, y = cy + dy;
          if (x < 0 || y < 0 || x >= colunas || y >= linhas || cheio[y * colunas + x] !== 1) continue;
          cheio[y * colunas + x] = 2;
          fila.push(y * colunas + x);
        }
      }
    }
    const x0 = Math.min(...celulas.map((c) => c[0])) * passo, y0 = Math.min(...celulas.map((c) => c[1])) * passo;
    const x1 = (Math.max(...celulas.map((c) => c[0])) + 1) * passo, y1 = (Math.max(...celulas.map((c) => c[1])) + 1) * passo;
    const figura = novoCanvas(x1 - x0, y1 - y0);
    const f = figura.getContext("2d");
    for (const [cx, cy] of celulas) f.drawImage(camada, cx * passo, cy * passo, passo, passo, cx * passo - x0, cy * passo - y0, passo, passo);
    pecas.push({ figura, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 });
  }
  return pecas;
}

let guardadas = { chave: "", valor: null };

// As peças de uma figurinha, com a posição original de cada uma (a partir do meio da frase).
function pecasDaFigurinha(estilo, op, escala) {
  const chave = JSON.stringify([estilo.nome, { ...op, livres: "" }, escala, document.fonts.status]);
  if (chave === guardadas.chave) return guardadas.valor;
  const frase = desenharInteira(estilo, { ...op, enfeites: [], emojis: [] }, escala);
  const texto = frase && medirCaixa(estilo, op, escala, []);
  const tudo = texto && medirCaixa(estilo, op, escala, op.emojis);
  if (!tudo) return null;
  const meio = { x: (texto.caixa.x0 + texto.caixa.x1) / 2, y: (texto.caixa.y0 + texto.caixa.y1) / 2 };
  const u = tudo.u;
  const pecas = [];

  if (op.enfeites.length) {
    const { x0, y0, x1, y1 } = tudo.caixa;
    const folga = u * 1.6;
    const camada = novoCanvas(Math.ceil(x1 - x0 + folga * 2), Math.ceil(y1 - y0 + folga * 2));
    const c = camada.getContext("2d");
    c.translate(folga - x0, folga - y0);
    desenharEnfeitesBase(c, op.enfeites, op.cor, tudo.caixa, u);
    separarDesenhos(camada, Math.max(2, Math.round(u * 0.07))).forEach((p, i) => pecas.push({
      nome: `d${i}`, figura: p.figura, x: p.cx + x0 - folga - meio.x, y: p.cy + y0 - folga - meio.y,
    }));
  }
  pecas.push({ nome: "frase", figura: frase, x: 0, y: 0 });

  if (op.emojis.length) {
    const tamanho = u * 0.55 * (op.emojiTam / 100);
    const borda = (op.borda / 100) * tamanho * 0.12;
    const bloco = adesivoDeEmojis(op.emojis.join(""), tamanho, borda, op.corBorda);
    const onde = posicionarEmojis(bloco, op.emojiPos, texto.caixa, texto.u);
    op.emojis.forEach((e, i) => {
      const a = adesivoDeEmojis(e, tamanho, borda, op.corBorda);
      pecas.push({ nome: `e${i}`, figura: a.canvas, x: onde.x + (bloco.w * (i + 0.5)) / op.emojis.length - meio.x, y: onde.y + bloco.h / 2 - meio.y });
    });
  }
  guardadas = { chave, valor: { pecas, u } };
  return guardadas.valor;
}

// ---------- o que a pessoa mexeu ----------

const assinaturaDosEnfeites = (op) => `${op.enfeites.join(",")};${op.emojis.join("")}`;

function lerMexidas(op) {
  try {
    const m = JSON.parse(op.livres || "{}");
    if (m.a !== undefined && m.a !== assinaturaDosEnfeites(op)) {
      const fica = { a: assinaturaDosEnfeites(op), frase: m.frase, extras: m.extras };
      for (const e of m.extras || []) fica[e.nome] = m[e.nome];
      return fica;
    }
    return m;
  } catch {
    return {};
  }
}

// ---------- enfeites que a pessoa coloca ----------

const figurasExtras = new Map();

// A figura do enfeite no tamanho certo perto da letra.
function figuraExtra(e, u, larguraDaFrase) {
  const largura = e.tipo === "palavra" ? larguraDaFrase * 1.1 : u * (e.tipo === "emoji" ? 0.7 : ["oval", "onda", "liquido"].includes(e.valor) ? 2.4 : 1);
  const chave = `${e.tipo}|${e.valor}|${e.cor}|${Math.round(largura)}`;
  if (!figurasExtras.has(chave)) {
    const grande = figuraDoSolto(e.tipo, e.valor, e.cor);
    const figura = novoCanvas(Math.round(largura), Math.max(1, Math.round((largura * grande.height) / grande.width)));
    const c = figura.getContext("2d");
    c.imageSmoothingQuality = "high";
    c.drawImage(grande, 0, 0, figura.width, figura.height);
    figurasExtras.set(chave, figura);
  }
  return figurasExtras.get(chave);
}

const LUGARES_NOVOS = [[-1.2, -1.2], [1.2, -1.2], [0, 1.4], [-1.6, 1.2], [1.6, 1.2], [0, -1.6]];

function adicionarNaFigurinha(tipo, valor) {
  if (foto || !cena) return;
  const mexidas = lerMexidas(estado.ajustes);
  const extras = mexidas.extras || [];
  const n = Math.max(0, ...extras.map((e) => Number(e.nome.slice(1)))) + 1;
  const [x, y] = tipo === "palavra" ? [0, 0] : LUGARES_NOVOS[(n - 1) % LUGARES_NOVOS.length];
  extras.push({ nome: `x${n}`, tipo, valor, cor: corDoSolto, x, y });
  Object.assign(mexidas, { a: assinaturaDosEnfeites(estado.ajustes), extras });
  estado.ajustes.livres = JSON.stringify(mexidas);
  pecaAtiva = `x${n}`;
  fecharFolha();
  atualizar();
  avisar("Arraste o enfeite para o lugar.");
}

// Posição final de cada peça: a original mais o que foi mexido (medido em "tamanhos de letra").
function montarPecas(estilo, op, escala) {
  const base = pecasDaFigurinha(estilo, op, escala);
  if (!base) return null;
  const mexidas = lerMexidas(op);
  const originais = [...base.pecas];
  const larguraDaFrase = base.pecas.find((p) => p.nome === "frase").figura.width;
  for (const e of mexidas.extras || []) {
    const peca = { nome: e.nome, figura: figuraExtra(e, base.u, larguraDaFrase), x: e.x * base.u, y: e.y * base.u, extra: true };
    if (e.tipo === "palavra") originais.unshift(peca); // fica atrás da frase
    else originais.push(peca);
  }
  const pecas = originais.map((p) => {
    const m = mexidas[p.nome] || {};
    return { ...p, x: p.x + (m.x || 0) * base.u, y: p.y + (m.y || 0) * base.u, s: m.s || 1, r: m.r || 0, apagada: Boolean(m.del) };
  });
  return { pecas, originais, u: base.u };
}

function limites(pecas) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of pecas) {
    if (p.apagada) continue;
    const a = ((p.r || 0) * Math.PI) / 180;
    const w = p.figura.width * (p.s || 1), h = p.figura.height * (p.s || 1);
    const mw = (Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a))) / 2;
    const mh = (Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a))) / 2;
    x0 = Math.min(x0, p.x - mw); x1 = Math.max(x1, p.x + mw);
    y0 = Math.min(y0, p.y - mh); y1 = Math.max(y1, p.y + mh);
  }
  return { x0, y0, x1, y1 };
}

function pintarPecas(ctx, pecas, op, cx, cy, k) {
  for (const p of pecas) {
    if (p.apagada) continue;
    const w = p.figura.width * p.s * k, h = p.figura.height * p.s * k;
    ctx.save();
    ctx.translate(cx + p.x * k, cy + p.y * k);
    ctx.rotate((p.r * Math.PI) / 180);
    ctx.imageSmoothingQuality = "high";
    if (p.nome !== "frase" && op.forca > 0) {
      ctx.shadowColor = `rgba(0, 0, 0, ${op.forca / 100})`;
      ctx.shadowBlur = w * 0.04;
    }
    ctx.drawImage(p.figura, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
}

// Imagem recortada, para salvar, copiar e para as miniaturas de "Meus".
desenhar = (estilo, op, escala) => {
  if (foto || !(op.livres || escala === 1)) return desenharInteira(estilo, op, escala);
  const m = montarPecas(estilo, op, escala);
  if (!m) return desenharInteira(estilo, op, escala);
  const l = limites(m.pecas);
  if (!Number.isFinite(l.x0)) return null;
  const folga = m.u * 0.2;
  const tela = novoCanvas(Math.ceil(l.x1 - l.x0 + folga * 2), Math.ceil(l.y1 - l.y0 + folga * 2));
  pintarPecas(tela.getContext("2d"), m.pecas, op, folga - l.x0, folga - l.y0, 1);
  return recortar(tela, Math.ceil(16 * escala));
};

// ---------- a prévia: um "palco" parado, para as coisas não pularem ao arrastar ----------

let cena = null;       // peças e medidas do que está na tela
let pecaAtiva = null;  // nome da peça tocada

const desenharPreviaBase = desenharPrevia;
desenharPrevia = () => {
  const tela = el("previa");
  const op = lerOpcoes();
  const m = !foto && montarPecas(ESTILOS[estado.estilo], op, ESCALA_DA_PREVIA);
  if (!m) {
    cena = null;
    barraDaPeca.hidden = true;
    desenharPreviaBase();
    return;
  }
  const r = tela.getBoundingClientRect();
  tela.width = 900;
  tela.height = r.width > 0 ? Math.round((900 * r.height) / r.width) : 1100;
  const l = limites(m.originais.filter((p) => !p.extra).map((p) => ({ ...p, s: 1, r: 0 })));
  const k = Math.min((tela.width * 0.92) / (l.x1 - l.x0), (tela.height * 0.7) / (l.y1 - l.y0));
  cena = { ...m, op, k, cx: tela.width / 2 - ((l.x0 + l.x1) / 2) * k, cy: tela.height / 2 - ((l.y0 + l.y1) / 2) * k };
  pintarCena();
  figuraNaPrevia = m.pecas.find((p) => p.nome === "frase").figura;
  el("vazio").hidden = true;
  for (const id of ["salvar", "copiar", "compartilhar"]) el(id).disabled = false;
};

function pintarCena() {
  const tela = el("previa");
  const ctx = tela.getContext("2d");
  ctx.clearRect(0, 0, tela.width, tela.height);
  pintarPecas(ctx, cena.pecas, cena.op, cena.cx, cena.cy, cena.k);
  const p = cena.pecas.find((o) => o.nome === pecaAtiva && !o.apagada);
  barraDaPeca.hidden = !p || el("app").dataset.tela !== "editor";
  if (!p) return;
  apagarPeca.hidden = p.nome === "frase";
  if (el("app").dataset.tela !== "editor") return;
  const w = p.figura.width * p.s * cena.k, h = p.figura.height * p.s * cena.k;
  ctx.save();
  ctx.translate(cena.cx + p.x * cena.k, cena.cy + p.y * cena.k);
  ctx.rotate((p.r * Math.PI) / 180);
  ctx.setLineDash([14, 10]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#d8b571";
  ctx.strokeRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12);
  ctx.restore();
}

// Aplica uma mudança na peça e guarda.
function mexer(nome, mudanca) {
  if (!cena) return;
  const p = cena.pecas.find((o) => o.nome === nome);
  const original = cena.originais.find((o) => o.nome === nome);
  if (!p || !original) return;
  mudanca(p);
  p.s = Math.min(4, Math.max(0.25, p.s));
  const mexidas = lerMexidas(estado.ajustes);
  const dois = (v) => Math.round(v * 1000) / 1000;
  mexidas.a = assinaturaDosEnfeites(estado.ajustes);
  mexidas[nome] = { x: dois((p.x - original.x) / cena.u), y: dois((p.y - original.y) / cena.u), s: dois(p.s), r: dois(p.r), del: p.apagada ? 1 : 0 };
  estado.ajustes.livres = JSON.stringify(mexidas);
  cena.op.livres = estado.ajustes.livres;
  pintarCena();
}

// depois de soltar o dedo: guarda no histórico e prepara o PNG
const terminouDeMexer = () => atualizar();

// ---------- dedos ----------

function pontoNaCena(e) {
  const tela = el("previa");
  const r = tela.getBoundingClientRect();
  const s = Math.min(r.width / tela.width, r.height / tela.height);
  return {
    x: ((e.clientX - r.left - (r.width - tela.width * s) / 2) / s - cena.cx) / cena.k,
    y: ((e.clientY - r.top - (r.height - tela.height * s) / 2) / s - cena.cy) / cena.k,
  };
}

// A peça embaixo do dedo; entre várias, a menor (para o oval não esconder a frase).
function pecaNoPonto(e) {
  if (foto || !cena) return null;
  const ponto = pontoNaCena(e);
  const folga = 18 / cena.k;
  const achadas = cena.pecas.filter((p) => {
    if (p.apagada) return false;
    const a = (-p.r * Math.PI) / 180;
    const dx = ponto.x - p.x, dy = ponto.y - p.y;
    return Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) <= (p.figura.width * p.s) / 2 + folga
      && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) <= (p.figura.height * p.s) / 2 + folga;
  });
  achadas.sort((a, b) => a.figura.width * a.figura.height * a.s ** 2 - b.figura.width * b.figura.height * b.s ** 2);
  return achadas[0]?.nome || null;
}

function ligarDedosDaFigurinha() {
  const tela = el("previa");
  const dedos = new Map();
  let andou = false;
  const par = () => {
    const [a, b] = [...dedos.values()];
    return { dist: Math.hypot(b.x - a.x, b.y - a.y), ang: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };
  tela.addEventListener("pointerdown", (e) => {
    if (foto || !cena) return;
    if (!dedos.size) {
      const nome = pecaNoPonto(e);
      pecaAtiva = nome;
      andou = false;
      pintarCena();
      if (!nome) return;
    }
    e.preventDefault();
    try { tela.setPointerCapture(e.pointerId); } catch { /* alguns navegadores não deixam */ }
    dedos.set(e.pointerId, pontoNaCena(e));
  });
  tela.addEventListener("pointermove", (e) => {
    if (foto || !cena || !dedos.has(e.pointerId) || !pecaAtiva) return;
    const antes = dedos.get(e.pointerId);
    if (dedos.size === 1) {
      const agora = pontoNaCena(e);
      dedos.set(e.pointerId, agora);
      mexer(pecaAtiva, (p) => { p.x += agora.x - antes.x; p.y += agora.y - antes.y; });
    } else {
      const p0 = par();
      dedos.set(e.pointerId, pontoNaCena(e));
      const p1 = par();
      mexer(pecaAtiva, (p) => {
        p.x += p1.x - p0.x;
        p.y += p1.y - p0.y;
        if (p0.dist > 0) p.s *= p1.dist / p0.dist;
        p.r += ((p1.ang - p0.ang) * 180) / Math.PI;
      });
    }
    andou = true;
  });
  for (const fim of ["pointerup", "pointercancel"]) {
    tela.addEventListener(fim, (e) => {
      if (!dedos.delete(e.pointerId) || dedos.size) return;
      if (andou) terminouDeMexer();
      andou = false;
    });
  }
  tela.addEventListener("wheel", (e) => {
    if (foto || !cena || !pecaAtiva) return;
    e.preventDefault();
    mexer(pecaAtiva, (p) => { p.s *= e.deltaY < 0 ? 1.06 : 1 / 1.06; });
    terminouDeMexer();
  }, { passive: false });
}

// ---------- botões da peça tocada ----------

const barraDaPeca = criar("div", "barra-peca");
barraDaPeca.hidden = true;
const acaoDaPeca = (texto, mudanca) => botaoSimples("chip", texto, () => { mexer(pecaAtiva, mudanca); terminouDeMexer(); });
const apagarPeca = acaoDaPeca("Apagar", (p) => { p.apagada = true; });
barraDaPeca.append(
  acaoDaPeca("Menor", (p) => { p.s /= 1.15; }),
  acaoDaPeca("Maior", (p) => { p.s *= 1.15; }),
  acaoDaPeca("Girar", (p) => { p.r += 15; }),
  apagarPeca,
  botaoSimples("chip ativo", "OK", () => { pecaAtiva = null; pintarCena(); }));
el("palco").append(barraDaPeca);

ligarDedosDaFigurinha();

// a gaveta aberta muda o tamanho do palco: redesenha para não esticar
new ResizeObserver(() => { if (!foto && cena) desenharPrevia(); }).observe(el("previa"));
