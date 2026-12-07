// Foto de fundo: abrir, posicionar a figurinha com os dedos e gerar a imagem pronta.
// A foto é lida só no aparelho; nada é enviado.

const LADO_MAXIMO_DA_FOTO = 4096;  // fotos maiores são reduzidas para o celular não travar
const LADO_DA_PREVIA = 1400;
const ESCALA_DA_PREVIA = 0.4;      // a mesma usada em desenharPrevia

// null = sem foto. x e y = centro da figurinha (0 a 1);
// k = quantos pontos da foto vale cada ponto da figurinha no tamanho final.
let foto = null;
let figuraNaPrevia = null;

function reduzir(origem, largura, altura, lado) {
  const f = Math.min(1, lado / Math.max(largura, altura));
  const c = novoCanvas(Math.round(largura * f), Math.round(altura * f));
  const ctx = c.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(origem, 0, 0, c.width, c.height);
  return c;
}

async function abrirFoto(arquivo) {
  const url = URL.createObjectURL(arquivo);
  avisar("Abrindo a foto...");
  try {
    const img = new Image();
    img.src = url;
    await img.decode(); // o navegador já respeita a posição em que a foto foi tirada
    const base = reduzir(img, img.naturalWidth, img.naturalHeight, LADO_MAXIMO_DA_FOTO);
    const mini = reduzir(base, base.width, base.height, LADO_DA_PREVIA);
    soltarFoto();
    foto = { base, mini, x: 0.5, y: 0.2, k: null, giro: 0, mexida: false, reforco: true, fixas: [], tracos: [], soltos: [] };
    mostrarModoFoto();
    aoAbrirFoto();
    atualizar();
  } catch {
    avisar("Não consegui abrir essa foto. Tente outra, em JPG ou PNG.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

function soltarFoto() {
  if (!foto) return;
  selecionarSolto(null);
  pincel.ligado = false;
  el("palco").removeAttribute("data-desenho");
  foto.base.width = foto.mini.width = 0; // libera a memória do aparelho
  foto = null;
}

function tirarFoto() {
  soltarFoto();
  mostrarModoFoto();
  atualizar();
}

function mostrarModoFoto() {
  const ativa = Boolean(foto);
  el("palco").toggleAttribute("data-foto", ativa);
  el("botaoFoto").innerHTML = ativa ? `${ICONES.fechar}<span>Tirar foto</span>` : `${ICONES.camera}<span>Foto</span>`;
  el("escolherFoto").textContent = ativa ? "Trocar foto" : "Escolher foto";
  el("controlesDaFoto").hidden = !ativa;
  el("sugestoes").hidden = !ativa;
  limparSugestoes();
  el("salvar").textContent = ativa ? "Salvar foto" : "Salvar PNG";
  el("copiar").title = ativa ? "Copiar vale só para a figurinha sem foto" : "";
}

// Largura da figurinha em pontos da foto.
const larguraNaFoto = () => (figuraNaPrevia.width / ESCALA_DA_PREVIA) * foto.k;

// Desenha a linha do traço, suavizada.
function linhaSuave(ctx, p, largura, altura) {
  ctx.beginPath();
  ctx.moveTo(p[0].x * largura, p[0].y * altura);
  for (let i = 1; i < p.length - 1; i++) {
    ctx.quadraticCurveTo(p[i].x * largura, p[i].y * altura,
      ((p[i].x + p[i + 1].x) / 2) * largura, ((p[i].y + p[i + 1].y) / 2) * altura);
  }
  ctx.lineTo(p[p.length - 1].x * largura, p[p.length - 1].y * altura);
  ctx.stroke();
}

// A frase segue o traço, letra por letra, girando junto com a linha.
function textoNaLinha(ctx, t, largura, altura) {
  let pts = t.pontos.map((p) => ({ x: p.x * largura, y: p.y * altura }));
  for (let k = 0; k < 3; k++) {
    const antes = pts;
    pts = antes.map((p, i) => (i === 0 || i === antes.length - 1 ? p
      : { x: (antes[i - 1].x + p.x * 2 + antes[i + 1].x) / 4, y: (antes[i - 1].y + p.y * 2 + antes[i + 1].y) / 4 }));
  }
  const acumulado = [0];
  for (let i = 1; i < pts.length; i++) acumulado.push(acumulado[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const L = acumulado[acumulado.length - 1];
  if (L < 8) return;
  const ini = pts[0], fim = pts[pts.length - 1];
  const fechada = Math.hypot(fim.x - ini.x, fim.y - ini.y) < L * 0.12;
  if (!fechada && fim.x < ini.x) { pts.reverse(); const total = L; for (let i = 0; i < acumulado.length; i++) acumulado[i] = total - acumulado[i]; acumulado.reverse(); }
  const letras = Array.from(t.texto);
  let s = t.tam * largura;
  const medirLetras = () => { ctx.font = fonteCss(t.parte, s); return letras.map((ch) => ctx.measureText(ch).width); };
  let larg = medirLetras();
  let W = larg.reduce((a, b) => a + b, 0);
  if (W > L * 0.98) { s *= (L * 0.98) / W; larg = medirLetras(); W = larg.reduce((a, b) => a + b, 0); }
  const extra = letras.length > 1 ? Math.min((L - W) / (letras.length - 1), s * 0.3) : 0;
  let pos = (L - (W + extra * (letras.length - 1))) / 2;
  const pontoEm = (d) => {
    d = Math.max(0, Math.min(L, d));
    let i = 1;
    while (i < acumulado.length - 1 && acumulado[i] < d) i++;
    const seg = acumulado[i] - acumulado[i - 1] || 1, u = (d - acumulado[i - 1]) / seg;
    return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * u, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * u };
  };
  ctx.save();
  ctx.font = fonteCss(t.parte, s);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = t.cor;
  letras.forEach((ch, i) => {
    const meio = pos + larg[i] / 2;
    const a = pontoEm(meio - larg[i] / 2), b = pontoEm(meio + larg[i] / 2), c = pontoEm(meio);
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x));
    if (ch.trim()) ctx.fillText(ch, 0, t.comLinha ? -s * 0.28 : s * 0.3);
    ctx.restore();
    pos += larg[i] + extra;
  });
  ctx.restore();
}

// Traços feitos à mão: pontos de 0 a 1, então valem para a prévia e para a foto inteira.
function desenharTracos(ctx, largura, altura) {
  if (!foto.tracos.length) return;
  ctx.save();
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(0, 0, 0, .28)";
  ctx.shadowBlur = largura * 0.003;
  for (const t of foto.tracos) {
    const p = t.pontos;
    ctx.strokeStyle = ctx.fillStyle = t.cor;
    ctx.lineWidth = Math.max(1, t.grossura * largura);
    if (t.texto && p.length > 3) {
      if (t.comLinha) linhaSuave(ctx, p, largura, altura);
      textoNaLinha(ctx, t, largura, altura);
      continue;
    }
    ctx.beginPath();
    if (p.length === 1) {
      ctx.arc(p[0].x * largura, p[0].y * altura, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.moveTo(p[0].x * largura, p[0].y * altura);
    for (let i = 1; i < p.length - 1; i++) {
      ctx.quadraticCurveTo(p[i].x * largura, p[i].y * altura,
        ((p[i].x + p[i + 1].x) / 2) * largura, ((p[i].y + p[i + 1].y) / 2) * altura);
    }
    ctx.lineTo(p[p.length - 1].x * largura, p[p.length - 1].y * altura);
    ctx.stroke();
  }
  ctx.restore();
}

// Para ler em qualquer foto: sombra escura atrás de letra clara e luz clara atrás de letra escura.
const sombrasGuardadas = new WeakMap();
function sombraPara(figura) {
  if (!sombrasGuardadas.has(figura)) {
    const c = novoCanvas(40, 40);
    const x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(figura, 0, 0, 40, 40);
    const d = x.getImageData(0, 0, 40, 40).data;
    let soma = 0, peso = 0;
    for (let i = 0; i < d.length; i += 4) {
      soma += (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * d[i + 3];
      peso += d[i + 3];
    }
    sombrasGuardadas.set(figura, peso && soma / peso < 110 ? "rgba(255, 255, 255, .85)" : "rgba(0, 0, 0, .6)");
  }
  return sombrasGuardadas.get(figura);
}

function desenharItem(ctx, fundo, figura, w, x, y, giro, reforco = foto && foto.reforco) {
  const h = w * (figura.height / figura.width);
  ctx.save();
  ctx.imageSmoothingQuality = "high";
  ctx.translate(x * fundo.width, y * fundo.height);
  ctx.rotate((giro * Math.PI) / 180);
  if (reforco) {
    ctx.shadowColor = sombraPara(figura);
    ctx.shadowBlur = w * 0.03;
  }
  ctx.drawImage(figura, -w / 2, -h / 2, w, h);
  ctx.restore();
}

// fixas: as outras frases já colocadas na foto (cada uma com figura, largura, x, y e giro).
function desenharSobre(ctx, fundo, figura, largura, fator, fixas = []) {
  ctx.drawImage(fundo, 0, 0);
  desenharTracos(ctx, fundo.width, fundo.height);
  const enfeite = (s) => desenharItem(ctx, fundo, s.figura, s.w * fundo.width, s.x, s.y, s.giro);
  foto.soltos.filter((s) => s.atras).forEach(enfeite);
  for (const o of fixas) desenharItem(ctx, fundo, o.figura, o.largura * fator, o.x, o.y, o.giro);
  if (figura) desenharItem(ctx, fundo, figura, largura * fator, foto.x, foto.y, foto.giro);
  foto.soltos.filter((s) => !s.atras).forEach(enfeite);
}

// Linhas-guia: aparecem quando o item arrastado passa pelo meio da foto.
const guias = { x: false, y: false };
function desenharGuias(ctx, fundo) {
  if (!guias.x && !guias.y) return;
  ctx.save();
  ctx.strokeStyle = "#ff4f87";
  ctx.lineWidth = Math.max(1, fundo.width * 0.003);
  ctx.beginPath();
  if (guias.x) { ctx.moveTo(fundo.width / 2, 0); ctx.lineTo(fundo.width / 2, fundo.height); }
  if (guias.y) { ctx.moveTo(0, fundo.height / 2); ctx.lineTo(fundo.width, fundo.height / 2); }
  ctx.stroke();
  ctx.restore();
}

const fixasDaPrevia = () => foto.fixas.map((o) => ({
  figura: o.figura, largura: (o.figura.width / ESCALA_DA_PREVIA) * o.k, x: o.x, y: o.y, giro: o.giro,
}));

function comporPrevia() {
  if (!foto) return;
  const tela = el("previa");
  if (tela.width !== foto.mini.width || tela.height !== foto.mini.height) {
    tela.width = foto.mini.width;
    tela.height = foto.mini.height;
  }
  if (figuraNaPrevia && foto.k === null) ajustarAoCentro();
  desenharSobre(tela.getContext("2d"), foto.mini, figuraNaPrevia,
    figuraNaPrevia ? larguraNaFoto() : 0, foto.mini.width / foto.base.width, fixasDaPrevia());
  marcarSolto(tela.getContext("2d"), foto.mini);
  desenharGuias(tela.getContext("2d"), foto.mini);
}

function ajustarAoCentro() {
  const largura = figuraNaPrevia.width / ESCALA_DA_PREVIA;
  const altura = figuraNaPrevia.height / ESCALA_DA_PREVIA;
  foto.k = Math.min((foto.base.width * 0.8) / largura, (foto.base.height * 0.4) / altura);
  // começa no alto para não cobrir o rosto; as próximas frases vão para outros lugares
  const alturas = [0.18, 0.82, 0.5, 0.34, 0.66, 0.92];
  Object.assign(foto, { x: 0.5, giro: 0, mexida: false });
  colocarNaAltura(alturas[foto.fixas.length % alturas.length]);
  sincronizarFoto();
}

// Põe o centro da frase na altura pedida (0 a 1) sem deixar passar da borda da foto.
function colocarNaAltura(y) {
  const meia = (figuraNaPrevia.height / ESCALA_DA_PREVIA) * foto.k / foto.base.height / 2;
  foto.y = meia >= 0.47 ? 0.5 : Math.min(1 - meia - 0.03, Math.max(meia + 0.03, y));
}

// Miniatura de um modelo em cima da foto aberta.
function miniaturaNaFoto(figura) {
  const c = novoCanvas(360, 440);
  const x = c.getContext("2d");
  const f = Math.max(c.width / foto.mini.width, c.height / foto.mini.height);
  x.drawImage(foto.mini, (c.width - foto.mini.width * f) / 2, (c.height - foto.mini.height * f) / 2,
    foto.mini.width * f, foto.mini.height * f);
  if (figura) {
    const w = Math.min(c.width * 0.92, (c.height * 0.5 * figura.width) / figura.height);
    const h = w * (figura.height / figura.width);
    desenharItem(x, c, figura, w, 0.5, (h / 2 + 16) / c.height, 0, true);
  }
  return c;
}

// A foto pronta, no tamanho dela, com a figurinha desenhada na nitidez necessária.
function montarFotoPronta(op) {
  const escala = Math.min(1.6, Math.max(0.25, foto.k || 1));
  const figura = desenhar(ESTILOS[estado.estilo], op, escala);
  if (!figura && !foto.soltos.length && !foto.fixas.length) return null;
  if (foto.k === null) comporPrevia();
  const saida = novoCanvas(foto.base.width, foto.base.height);
  const finais = foto.fixas.map((o) => {
    const esc = Math.min(1.6, Math.max(0.25, o.k || 1));
    const itemOp = { ...o.item.ajustes, enfeites: [...o.item.ajustes.enfeites], emojis: [...o.item.ajustes.emojis],
      linha1: o.item.linha1.trim(), linha2: o.item.linha2.trim() };
    const fig = desenhar(ESTILOS.find((e) => e.nome === o.item.estilo), itemOp, esc);
    return { figura: fig, largura: (fig.width / esc) * o.k, x: o.x, y: o.y, giro: o.giro };
  });
  desenharSobre(saida.getContext("2d"), foto.base, figura, figura ? (figura.width / escala) * foto.k : 0, 1, finais);
  return saida;
}

// ---------- várias frases na mesma foto ----------

// O ponto (0 a 1) cai dentro desta frase? Vale para a frase que está sendo editada e para as outras.
function pontoNaFrase(ponto, item) {
  const figura = item === foto ? figuraNaPrevia : item.figura;
  if (!figura) return false;
  const largura = (figura.width / ESCALA_DA_PREVIA) * item.k;
  const w = largura, h = w * (figura.height / figura.width);
  const dx = (ponto.x - item.x) * foto.base.width, dy = (ponto.y - item.y) * foto.base.height;
  const a = (-item.giro * Math.PI) / 180;
  const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
  return Math.abs(lx) <= w / 2 && Math.abs(ly) <= h / 2;
}

const fraseNoPonto = (ponto) => {
  for (let i = foto.fixas.length - 1; i >= 0; i--) if (pontoNaFrase(ponto, foto.fixas[i])) return i;
  return -1;
};

function guardarFraseAtual() {
  foto.fixas.push({ item: itemAtual(), figura: figuraNaPrevia, x: foto.x, y: foto.y, k: foto.k, giro: foto.giro });
}

// Põe uma frase guardada para editar; a que estava sendo editada fica guardada no lugar.
function trocarDeFrase(i, guardarAtual = true) {
  if (guardarAtual && figuraNaPrevia) guardarFraseAtual();
  const [o] = foto.fixas.splice(guardarAtual && figuraNaPrevia ? (i >= foto.fixas.length - 1 ? i : i) : i, 1);
  if (!o) return;
  Object.assign(foto, { x: o.x, y: o.y, k: o.k, giro: o.giro });
  figuraNaPrevia = o.figura;
  colocarNaTela(o.item);
  mexeuNaFoto();
}

function outraFrase() {
  if (!figuraNaPrevia) { avisar("Escreva uma frase primeiro."); return; }
  guardarFraseAtual();
  foto.k = null;
  const item = foto.fixas[foto.fixas.length - 1].item;
  colocarNaTela({ ...item, linha1: "Nova frase", linha2: "" });
  mexeuNaFoto();
  avisar("Frase guardada. Escreva a nova. Toque em uma frase na foto para editar de novo.");
}

function removerFrase() {
  if (!foto.fixas.length) return;
  figuraNaPrevia = null;
  trocarDeFrase(foto.fixas.length - 1, false);
}

// ---------- desenho à mão ----------

const pincel = { ligado: false, modo: "linha", cor: "#ffffff", grossura: 0.006, tamLetra: 0.045, comLinha: true };

// ---------- controles e gestos ----------

let sincronizarFoto = () => {};

// Chamada depois de mover: redesenha e prepara de novo o arquivo para salvar.
let quadroPedido = false;
function mexeuNaFoto() {
  versao++;
  pronto = null;
  clearTimeout(esperaPng);
  esperaPng = setTimeout(() => prepararPng().catch(() => {}), 600);
  sincronizarFoto();
  if (quadroPedido) return;
  quadroPedido = true;
  requestAnimationFrame(() => { quadroPedido = false; comporPrevia(); });
}

function aumentar(fator) {
  if (!figuraNaPrevia) return;
  const atual = larguraNaFoto() / foto.base.width;
  const novo = Math.min(2.5, Math.max(0.08, atual * fator));
  foto.k *= novo / atual;
}

const limitar = (v) => Math.min(1, Math.max(0, v));
const darVolta = (graus) => ((((graus + 180) % 360) + 360) % 360) - 180;

// Converte a posição do dedo na tela para a posição na foto (0 a 1).
function pontoNaFoto(evento) {
  const tela = el("previa");
  const r = tela.getBoundingClientRect();
  const s = Math.min(r.width / tela.width, r.height / tela.height);
  return {
    x: (evento.clientX - r.left - (r.width - tela.width * s) / 2) / (tela.width * s),
    y: (evento.clientY - r.top - (r.height - tela.height * s) / 2) / (tela.height * s),
  };
}

function ligarGestos() {
  const tela = el("previa");
  const dedos = new Map();

  // distância, ângulo e meio entre os dois primeiros dedos, em pontos da foto
  const par = () => {
    const [a, b] = [...dedos.values()];
    const dx = (b.x - a.x) * foto.base.width, dy = (b.y - a.y) * foto.base.height;
    return { dist: Math.hypot(dx, dy), ang: Math.atan2(dy, dx), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };

  let traco = null;
  let bruto = null;

  // Ao soltar o dedo, o traço do modo "Frase na linha" ganha a frase e a letra do estilo atual.
  const fecharTraco = (t) => {
    if (!t.modoTexto || t.texto) return;
    const op = lerOpcoes();
    const frase = semMarcas(op.linha1 || op.linha2 || "").trim();
    if (!frase || t.pontos.length < 4) { foto.tracos.splice(foto.tracos.indexOf(t), 1); avisar("Desenhe uma linha mais longa e escreva uma frase."); mexeuNaFoto(); return; }
    const g = ESTILOS[estado.estilo].grande;
    t.texto = frase;
    t.parte = { fonte: g.fonte, peso: g.peso, reserva: g.reserva };
    t.tam = pincel.tamLetra;
    t.comLinha = pincel.comLinha;
    mexeuNaFoto();
  };

  tela.addEventListener("pointerdown", (e) => {
    if (!foto) return;
    e.preventDefault();
    try { tela.setPointerCapture(e.pointerId); } catch { /* alguns navegadores não deixam */ }
    const ponto = pontoNaFoto(e);
    if (pincel.ligado) {
      traco = { id: e.pointerId, cor: pincel.cor, grossura: pincel.grossura, pontos: [ponto], modoTexto: pincel.modo === "texto" };
      foto.tracos.push(traco);
      mexeuNaFoto();
      return;
    }
    if (dedos.size === 0) {
      const antes = soltoAtivo;
      selecionarSolto(soltoNoPonto(ponto));
      if (antes !== soltoAtivo) mexeuNaFoto();
    }
    if (dedos.size === 0 && !soltoAtivo && !pontoNaFrase(ponto, foto) ) {
      const i = fraseNoPonto(ponto);
      if (i >= 0) { trocarDeFrase(i); return; }
    }
    dedos.set(e.pointerId, ponto);
  });

  tela.addEventListener("pointermove", (e) => {
    if (traco && e.pointerId === traco.id) {
      const p = pontoNaFoto(e), ultimo = traco.pontos[traco.pontos.length - 1];
      if (Math.hypot(p.x - ultimo.x, p.y - ultimo.y) > 0.002) { traco.pontos.push(p); mexeuNaFoto(); }
      return;
    }
    if (!foto || !dedos.has(e.pointerId)) return;
    const antes = dedos.get(e.pointerId);
    const alvo = soltoAtivo || foto; // o enfeite escolhido ou a frase
    if (dedos.size === 1) {
      const agora = pontoNaFoto(e);
      // guarda a posição "solta" do dedo para o ímã do centro não prender o item
      bruto = bruto || { x: alvo.x, y: alvo.y };
      bruto.x = limitar(bruto.x + agora.x - antes.x);
      bruto.y = limitar(bruto.y + agora.y - antes.y);
      guias.x = Math.abs(bruto.x - 0.5) < 0.018;
      guias.y = Math.abs(bruto.y - 0.5) < 0.012;
      alvo.x = guias.x ? 0.5 : bruto.x;
      alvo.y = guias.y ? 0.5 : bruto.y;
      if (alvo === foto) foto.mexida = true;
      dedos.set(e.pointerId, agora);
    } else {
      const p0 = par();
      dedos.set(e.pointerId, pontoNaFoto(e));
      const p1 = par();
      if (alvo === foto) foto.mexida = true;
      alvo.x = limitar(alvo.x + p1.x - p0.x);
      alvo.y = limitar(alvo.y + p1.y - p0.y);
      if (p0.dist > 0) {
        if (alvo === foto) aumentar(p1.dist / p0.dist);
        else aumentarSolto(alvo, p1.dist / p0.dist);
      }
      alvo.giro = darVolta(alvo.giro + ((p1.ang - p0.ang) * 180) / Math.PI);
    }
    mexeuNaFoto();
  });

  for (const fim of ["pointerup", "pointercancel", "lostpointercapture"]) {
    tela.addEventListener(fim, (e) => {
      dedos.delete(e.pointerId);
      bruto = null;
      if (guias.x || guias.y) { guias.x = guias.y = false; if (foto) mexeuNaFoto(); }
      if (traco && e.pointerId === traco.id) { fecharTraco(traco); traco = null; }
    });
  }

  tela.addEventListener("wheel", (e) => {
    if (!foto) return;
    e.preventDefault();
    const fator = e.deltaY < 0 ? 1.06 : 1 / 1.06;
    if (soltoAtivo) aumentarSolto(soltoAtivo, fator);
    else aumentar(fator);
    mexeuNaFoto();
  }, { passive: false });
}

function montarFoto() {
  const entrada = el("arquivoDaFoto");
  entrada.addEventListener("change", () => {
    const arquivo = entrada.files[0];
    entrada.value = ""; // permite escolher a mesma foto de novo
    if (arquivo) abrirFoto(arquivo);
  });

  const botao = (texto, aoTocar) => {
    const b = criar("button", "chip", texto);
    b.type = "button";
    b.addEventListener("click", aoTocar);
    return b;
  };
  const escolher = botao("Escolher foto", () => entrada.click());
  escolher.id = "escolherFoto";

  const controles = criar("div", "grupo");
  controles.id = "controlesDaFoto";
  controles.hidden = true;
  const deslizar = (rotulo, min, max, ler, gravar, sufixo, pai = controles) => {
    const caixa = criar("label", "ajuste");
    const faixa = criar("input");
    const saida = criar("output");
    Object.assign(faixa, { type: "range", min, max });
    faixa.addEventListener("input", () => { gravar(Number(faixa.value)); mexeuNaFoto(); });
    caixa.append(criar("span", "", rotulo), faixa, saida);
    pai.append(caixa);
    return () => {
      const v = Math.round(ler());
      faixa.value = v;
      saida.textContent = `${v}${sufixo}`;
    };
  };
  const tamanho = deslizar("Tamanho na foto", 8, 250,
    () => (figuraNaPrevia && foto.k ? (larguraNaFoto() / foto.base.width) * 100 : 80),
    (v) => { foto.mexida = true; if (figuraNaPrevia) aumentar(v / ((larguraNaFoto() / foto.base.width) * 100)); }, "%");
  const giro = deslizar("Girar na foto", -180, 180,
    () => foto.giro, (v) => { foto.giro = v; }, "°");
  const remover = botao("Remover esta frase", () => { removerFrase(); });
  remover.hidden = true;
  const lugar = (nome, y) => botao(nome, () => {
    if (!figuraNaPrevia) { avisar("Escreva uma frase primeiro."); return; }
    foto.x = 0.5;
    foto.mexida = true;
    colocarNaAltura(y);
    mexeuNaFoto();
  });
  const reforco = botao("Sombra para ler", () => { foto.reforco = !foto.reforco; mexeuNaFoto(); });
  const lugares = criar("div", "grupo");
  const filaLugares = criar("div", "fila");
  filaLugares.append(lugar("Em cima", 0.18), lugar("No meio", 0.5), lugar("Embaixo", 0.82), reforco);
  lugares.append(criar("span", "rotulo", "Lugar da frase"), filaLugares);
  controles.prepend(lugares);
  sincronizarFoto = () => {
    if (!foto) return;
    tamanho(); giro();
    remover.hidden = !foto.fixas.length;
    reforco.classList.toggle("ativo", foto.reforco);
  };

  const fila = criar("div", "fila");
  fila.append(
    botao("Centralizar", () => { if (figuraNaPrevia) { ajustarAoCentro(); mexeuNaFoto(); } }),
    botao("Tirar foto", tirarFoto));
  controles.append(fila);

  const frases = criar("div", "grupo");
  const filaFrases = criar("div", "fila");
  filaFrases.append(botao("+ Outra frase", outraFrase), remover);
  frases.append(criar("span", "rotulo", "Várias frases na foto"), filaFrases);
  controles.append(frases);

  // desenho à mão: passe o dedo na foto, como o contorno de uma árvore
  const desenho = criar("div", "grupo");
  const alternar = (modo) => {
    if (pincel.ligado && pincel.modo === modo) pincel.ligado = false;
    else { pincel.ligado = true; pincel.modo = modo; }
    ligar.textContent = pincel.ligado && pincel.modo === "linha" ? "Parar de desenhar" : "Desenhar";
    ligarTexto.textContent = pincel.ligado && pincel.modo === "texto" ? "Parar" : "Frase na linha";
    ligar.classList.toggle("ativo", pincel.ligado && pincel.modo === "linha");
    ligarTexto.classList.toggle("ativo", pincel.ligado && pincel.modo === "texto");
    el("palco").toggleAttribute("data-desenho", pincel.ligado);
    avisar(!pincel.ligado ? "" : pincel.modo === "texto"
      ? "Passe o dedo na foto: a frase do Texto segue a linha. Pode contornar uma pessoa."
      : "Passe o dedo na foto para desenhar. Toque em Parar de desenhar para mover a frase.");
  };
  const ligar = botao("Desenhar", () => alternar("linha"));
  const ligarTexto = botao("Frase na linha", () => alternar("texto"));
  const comLinha = botao("Com a linha", () => {
    pincel.comLinha = !pincel.comLinha;
    comLinha.classList.toggle("ativo", pincel.comLinha);
  });
  comLinha.classList.add("ativo");
  const desfazerTraco = botao("Desfazer traço", () => { foto.tracos.pop(); mexeuNaFoto(); });
  const apagarTracos = botao("Apagar traços", () => { foto.tracos.length = 0; mexeuNaFoto(); });
  const filaDesenho = criar("div", "fila");
  filaDesenho.append(ligar, ligarTexto, comLinha, desfazerTraco, apagarTracos);
  const cores = criar("div", "cores");
  for (const [nome, cor] of CORES) {
    const b = criar("button", "bolinha");
    b.type = "button";
    b.style.background = cor;
    b.title = nome;
    b.setAttribute("aria-label", `Cor do traço: ${nome}`);
    b.addEventListener("click", () => {
      pincel.cor = cor;
      cores.querySelectorAll(".bolinha").forEach((o) => o.classList.toggle("ativo", o === b));
    });
    if (cor === pincel.cor) b.classList.add("ativo");
    cores.append(b);
  }
  desenho.append(criar("span", "rotulo", "Desenhar à mão"), filaDesenho, cores);
  const grossura = deslizar("Espessura do traço", 2, 30, () => pincel.grossura * 1000, (v) => { pincel.grossura = v / 1000; }, "", desenho);
  grossura();
  const letraNaLinha = deslizar("Tamanho da letra na linha", 2, 12, () => pincel.tamLetra * 100, (v) => { pincel.tamLetra = v / 100; }, "", desenho);
  letraNaLinha();
  controles.append(desenho);

  const topo = criar("div", "fila");
  topo.append(escolher);
  el("aba-foto").append(topo,
    criar("span", "rotulo", "Arraste o texto com um dedo. Com dois, aumente e gire. A foto não sai do aparelho."),
    controles);
  montarSoltos(controles);
  montarSugestoes(el("aba-foto"));

  el("botaoFoto").addEventListener("click", () => (foto ? tirarFoto() : entrada.click()));
  ligarGestos();
}
