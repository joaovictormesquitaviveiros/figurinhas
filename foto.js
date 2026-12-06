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
    foto = { base, mini, x: 0.5, y: 0.45, k: null, giro: 0 };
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

function desenharSobre(ctx, fundo, figura, largura, fator) {
  ctx.drawImage(fundo, 0, 0);
  if (!figura) return;
  const w = largura * fator;
  const h = w * (figura.height / figura.width);
  ctx.save();
  ctx.imageSmoothingQuality = "high";
  ctx.translate(foto.x * fundo.width, foto.y * fundo.height);
  ctx.rotate((foto.giro * Math.PI) / 180);
  ctx.drawImage(figura, -w / 2, -h / 2, w, h);
  ctx.restore();
}

function comporPrevia() {
  if (!foto) return;
  const tela = el("previa");
  if (tela.width !== foto.mini.width || tela.height !== foto.mini.height) {
    tela.width = foto.mini.width;
    tela.height = foto.mini.height;
  }
  if (figuraNaPrevia && foto.k === null) ajustarAoCentro();
  desenharSobre(tela.getContext("2d"), foto.mini, figuraNaPrevia,
    figuraNaPrevia ? larguraNaFoto() : 0, foto.mini.width / foto.base.width);
}

function ajustarAoCentro() {
  const largura = figuraNaPrevia.width / ESCALA_DA_PREVIA;
  const altura = figuraNaPrevia.height / ESCALA_DA_PREVIA;
  foto.k = Math.min((foto.base.width * 0.8) / largura, (foto.base.height * 0.4) / altura);
  Object.assign(foto, { x: 0.5, y: 0.45, giro: 0 });
  sincronizarFoto();
}

// A foto pronta, no tamanho dela, com a figurinha desenhada na nitidez necessária.
function montarFotoPronta(op) {
  const escala = Math.min(1.6, Math.max(0.25, foto.k || 1));
  const figura = desenhar(ESTILOS[estado.estilo], op, escala);
  if (!figura) return null;
  if (foto.k === null) comporPrevia();
  const saida = novoCanvas(foto.base.width, foto.base.height);
  desenharSobre(saida.getContext("2d"), foto.base, figura, (figura.width / escala) * foto.k, 1);
  return saida;
}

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

  tela.addEventListener("pointerdown", (e) => {
    if (!foto) return;
    e.preventDefault();
    try { tela.setPointerCapture(e.pointerId); } catch { /* alguns navegadores não deixam */ }
    dedos.set(e.pointerId, pontoNaFoto(e));
  });

  tela.addEventListener("pointermove", (e) => {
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
    tela.addEventListener(fim, (e) => dedos.delete(e.pointerId));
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
  const deslizar = (rotulo, min, max, ler, gravar, sufixo) => {
    const caixa = criar("label", "ajuste");
    const faixa = criar("input");
    const saida = criar("output");
    Object.assign(faixa, { type: "range", min, max });
    faixa.addEventListener("input", () => { gravar(Number(faixa.value)); mexeuNaFoto(); });
    caixa.append(criar("span", "", rotulo), faixa, saida);
    controles.append(caixa);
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
  sincronizarFoto = () => { if (foto) { tamanho(); giro(); } };

  const fila = criar("div", "fila");
  fila.append(
    botao("Centralizar", () => { if (figuraNaPrevia) { ajustarAoCentro(); mexeuNaFoto(); } }),
    botao("Tirar foto", tirarFoto));
  controles.append(fila);

  const topo = criar("div", "fila");
  topo.append(escolher);
  el("aba-foto").append(topo,
    criar("span", "rotulo", "Arraste o texto com um dedo. Com dois, aumente e gire. A foto não sai do aparelho."),
    controles);
  montarSugestoes(el("aba-foto"));

  el("botaoFoto").addEventListener("click", () => (foto ? tirarFoto() : entrada.click()));
  ligarGestos();
}
