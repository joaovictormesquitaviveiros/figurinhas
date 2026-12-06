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
    foto = { base, mini, x: 0.5, y: 0.45, k: null, giro: 0, fixas: [], tracos: [] };
    mostrarModoFoto();
    document.querySelector('[data-aba="foto"]').click();
    atualizar();
  } catch {
    avisar("Não consegui abrir essa foto. Tente outra, em JPG ou PNG.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

function soltarFoto() {
  if (!foto) return;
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
  el("botaoFoto").textContent = ativa ? "✕ Tirar foto" : "📷 Foto";
  el("escolherFoto").textContent = ativa ? "Trocar foto" : "Escolher foto";
  el("controlesDaFoto").hidden = !ativa;
  el("sugestoes").hidden = !ativa;
  limparSugestoes();
  el("salvar").textContent = ativa ? "Salvar foto" : "Salvar PNG";
  el("copiar").title = ativa ? "Copiar vale só para a figurinha sem foto" : "";
}

// Largura da figurinha em pontos da foto.
const larguraNaFoto = () => (figuraNaPrevia.width / ESCALA_DA_PREVIA) * foto.k;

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

function desenharItem(ctx, fundo, figura, w, x, y, giro) {
  const h = w * (figura.height / figura.width);
  ctx.save();
  ctx.imageSmoothingQuality = "high";
  ctx.translate(x * fundo.width, y * fundo.height);
  ctx.rotate((giro * Math.PI) / 180);
  ctx.drawImage(figura, -w / 2, -h / 2, w, h);
  ctx.restore();
}

// fixas: as outras frases já colocadas na foto (cada uma com figura, largura, x, y e giro).
function desenharSobre(ctx, fundo, figura, largura, fator, fixas = []) {
  ctx.drawImage(fundo, 0, 0);
  desenharTracos(ctx, fundo.width, fundo.height);
  for (const o of fixas) desenharItem(ctx, fundo, o.figura, o.largura * fator, o.x, o.y, o.giro);
  if (figura) desenharItem(ctx, fundo, figura, largura * fator, foto.x, foto.y, foto.giro);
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
}

function ajustarAoCentro() {
  const largura = figuraNaPrevia.width / ESCALA_DA_PREVIA;
  const altura = figuraNaPrevia.height / ESCALA_DA_PREVIA;
  foto.k = Math.min((foto.base.width * 0.8) / largura, (foto.base.height * 0.4) / altura);
  const alturas = [0.45, 0.72, 0.2, 0.58, 0.33, 0.85];
  Object.assign(foto, { x: 0.5, y: alturas[foto.fixas.length % alturas.length], giro: 0 });
  sincronizarFoto();
}

// A foto pronta, no tamanho dela, com a figurinha desenhada na nitidez necessária.
function montarFotoPronta(op) {
  const escala = Math.min(1.6, Math.max(0.25, foto.k || 1));
  const figura = desenhar(ESTILOS[estado.estilo], op, escala);
  if (!figura) return null;
  if (foto.k === null) comporPrevia();
  const saida = novoCanvas(foto.base.width, foto.base.height);
  const finais = foto.fixas.map((o) => {
    const esc = Math.min(1.6, Math.max(0.25, o.k || 1));
    const itemOp = { ...o.item.ajustes, enfeites: [...o.item.ajustes.enfeites], emojis: [...o.item.ajustes.emojis],
      linha1: o.item.linha1.trim(), linha2: o.item.linha2.trim() };
    const fig = desenhar(ESTILOS.find((e) => e.nome === o.item.estilo), itemOp, esc);
    return { figura: fig, largura: (fig.width / esc) * o.k, x: o.x, y: o.y, giro: o.giro };
  });
  desenharSobre(saida.getContext("2d"), foto.base, figura, (figura.width / escala) * foto.k, 1, finais);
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

const pincel = { ligado: false, cor: "#ffffff", grossura: 0.006 };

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

  tela.addEventListener("pointerdown", (e) => {
    if (!foto) return;
    e.preventDefault();
    try { tela.setPointerCapture(e.pointerId); } catch { /* alguns navegadores não deixam */ }
    const ponto = pontoNaFoto(e);
    if (pincel.ligado) {
      traco = { id: e.pointerId, cor: pincel.cor, grossura: pincel.grossura, pontos: [ponto] };
      foto.tracos.push(traco);
      mexeuNaFoto();
      return;
    }
    if (dedos.size === 0 && !pontoNaFrase(ponto, foto) ) {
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
    if (dedos.size === 1) {
      const agora = pontoNaFoto(e);
      foto.x = limitar(foto.x + agora.x - antes.x);
      foto.y = limitar(foto.y + agora.y - antes.y);
      dedos.set(e.pointerId, agora);
    } else {
      const p0 = par();
      dedos.set(e.pointerId, pontoNaFoto(e));
      const p1 = par();
      foto.x = limitar(foto.x + p1.x - p0.x);
      foto.y = limitar(foto.y + p1.y - p0.y);
      if (p0.dist > 0) aumentar(p1.dist / p0.dist);
      foto.giro = darVolta(foto.giro + ((p1.ang - p0.ang) * 180) / Math.PI);
    }
    mexeuNaFoto();
  });

  for (const fim of ["pointerup", "pointercancel", "lostpointercapture"]) {
    tela.addEventListener(fim, (e) => {
      dedos.delete(e.pointerId);
      if (traco && e.pointerId === traco.id) traco = null;
    });
  }

  tela.addEventListener("wheel", (e) => {
    if (!foto) return;
    e.preventDefault();
    aumentar(e.deltaY < 0 ? 1.06 : 1 / 1.06);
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
    (v) => { if (figuraNaPrevia) aumentar(v / ((larguraNaFoto() / foto.base.width) * 100)); }, "%");
  const giro = deslizar("Girar na foto", -180, 180,
    () => foto.giro, (v) => { foto.giro = v; }, "°");
  const remover = botao("Remover esta frase", () => { removerFrase(); });
  remover.hidden = true;
  sincronizarFoto = () => { if (foto) { tamanho(); giro(); remover.hidden = !foto.fixas.length; } };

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
  const ligar = botao("Desenhar", () => {
    pincel.ligado = !pincel.ligado;
    ligar.textContent = pincel.ligado ? "Parar de desenhar" : "Desenhar";
    ligar.classList.toggle("ativo", pincel.ligado);
    el("palco").toggleAttribute("data-desenho", pincel.ligado);
    avisar(pincel.ligado ? "Passe o dedo na foto para desenhar. Toque em Parar de desenhar para mover a frase." : "");
  });
  const desfazerTraco = botao("Desfazer traço", () => { foto.tracos.pop(); mexeuNaFoto(); });
  const apagarTracos = botao("Apagar traços", () => { foto.tracos.length = 0; mexeuNaFoto(); });
  const filaDesenho = criar("div", "fila");
  filaDesenho.append(ligar, desfazerTraco, apagarTracos);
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
  controles.append(desenho);

  const topo = criar("div", "fila");
  topo.append(escolher);
  el("aba-foto").append(topo,
    criar("span", "rotulo", "Arraste o texto com um dedo. Com dois, aumente e gire. A foto não sai do aparelho."),
    controles);
  montarSugestoes(el("aba-foto"));

  el("botaoFoto").addEventListener("click", () => (foto ? tirarFoto() : entrada.click()));
  ligarGestos();
}
