// Sugerir: olha a foto aqui no aparelho e propõe 3 visuais, a posição e a cor da letra.
// Não usa internet nem serviço pago, e a foto não sai do celular.
// O app não "entende" o que tem na foto: ele mede onde ela é mais calma e quão clara é.

// Cada assunto escolhe de quais visuais sai a sugestão: "Tema/Visual" ou "Tema/*" (todos do tema).
const ASSUNTOS = [
  ["Qualquer", ["Blogueira/*"]],
  ["Praia e céu", ["Blogueira/Praia", "Blogueira/Verão", "Blogueira/Nosso dia", "Blogueira/Pausa", "Blogueira/Leve"]],
  ["Café e comida", ["Café, doces e comida/*", "Comida e doces/*", "Blogueira/Pausa"]],
  ["Treino", ["Treino e dia a dia/*", "Gamer e neon/*"]],
  ["Artesanato e loja", ["Crochê e artesanato/*", "Vitrine e entrega/*"]],
  ["Dias e minimal", ["Dias da semana/*", "Minimalista/*"]],
  ["Estudos e fotos", ["Estudos e faculdade/*", "Fotografia/*", "Viagem em stickers/*"]],
  ["Festa", ["Festa e aniversário/*", "Natal e datas/*"]],
  ["Casal e amor", ["Blogueira/Nosso dia", "Blogueira/Cinema", "Blogueira/Neon", "Blogueira/Leve", "Amor e casal/*"]],
  ["Look e beleza", ["Beleza e moda/*", "Loja (editorial)/*", "Blogueira/Look"]],
  ["Editorial", ["Editorial terra/*"]],
  ["Viagem", ["Viagem (cursiva)/*", "Blogueira/Viagem", "Blogueira/Praia", "Blogueira/Verão", "Blogueira/Bom dia"]],
  ["Casa e família", ["Casa/*", "Maternidade/*"]],
];

const LARGURA_DA_ANALISE = 48;
const PARTE_DA_FOTO_MAXIMA = 0.72; // largura da figurinha em relação à foto
const ALTURA_MAXIMA_DA_FIGURINHA = 0.4;

let assuntoDasSugestoes = 0;
let rodadaDeSugestoes = 0;
let sugestoesAtuais = [];

function visuaisDoAssunto(indice) {
  const achados = [];
  for (const caminho of ASSUNTOS[indice][1]) {
    const [nomeTema, nomeVisual] = caminho.split("/");
    const tema = TEMAS.find((t) => t.nome === nomeTema);
    if (!tema) continue;
    for (const visual of tema.visuais) {
      if ((nomeVisual === "*" || visual[0] === nomeVisual) && !achados.includes(visual)) achados.push(visual);
    }
  }
  return achados;
}

// Claridade (0 a 255) de cada ponto de uma versão pequena da foto.
function analisarFoto(imagem) {
  const w = LARGURA_DA_ANALISE;
  const h = Math.max(8, Math.round((w * imagem.height) / imagem.width));
  const c = novoCanvas(w, h);
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(imagem, 0, 0, w, h);
  const dados = ctx.getImageData(0, 0, w, h).data;
  const luz = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    luz[i] = 0.299 * dados[i * 4] + 0.587 * dados[i * 4 + 1] + 0.114 * dados[i * 4 + 2];
  }
  return { luz, w, h };
}

// Média e variação da claridade dentro de um retângulo (medidas de 0 a 1 da foto).
function medirArea({ luz, w, h }, cx, cy, largura, altura) {
  const x0 = Math.max(0, Math.floor((cx - largura / 2) * w)), x1 = Math.min(w, Math.ceil((cx + largura / 2) * w));
  const y0 = Math.max(0, Math.floor((cy - altura / 2) * h)), y1 = Math.min(h, Math.ceil((cy + altura / 2) * h));
  let soma = 0, soma2 = 0, n = 0;
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const v = luz[y * w + x];
      soma += v;
      soma2 += v * v;
      n++;
    }
  }
  if (!n) return { media: 128, desvio: 0 };
  const media = soma / n;
  return { media, desvio: Math.sqrt(Math.max(0, soma2 / n - media * media)) };
}

const claridadeDaCor = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
};

// Se a cor da letra some em cima da foto, troca por branco ou escuro.
function corComContraste(cor, claridadeDoFundo) {
  if (!cor || Math.abs(claridadeDaCor(cor) - claridadeDoFundo) >= 85) return cor;
  return claridadeDoFundo > 128 ? "#16161a" : "#ffffff";
}

async function montarSugestao(visual, analise, ocupados) {
  const op = { ...ajustesDoVisual(visual), ...textoDaTela() };
  const indice = estiloDoVisual(visual);
  await carregarFontes(op);
  const figura = desenhar(ESTILOS[indice], op, ESCALA_DA_PREVIA);
  if (!figura) return null;

  const { width: larguraFoto, height: alturaFoto } = foto.base;
  const aspecto = figura.height / figura.width;
  const fw = Math.min(PARTE_DA_FOTO_MAXIMA, (ALTURA_MAXIMA_DA_FIGURINHA * alturaFoto) / (aspecto * larguraFoto));
  const fh = (fw * aspecto * larguraFoto) / alturaFoto;

  // procura o trecho mais calmo (pouca variação), de preferência perto do meio
  let melhor = null;
  for (let cy = fh / 2; cy <= 1 - fh / 2 + 0.001; cy += 0.04) {
    if (ocupados.some((o) => Math.abs(o - cy) < 0.1)) continue;
    const area = medirArea(analise, 0.5, cy, fw, fh);
    const nota = area.desvio + 40 * Math.abs(cy - 0.45);
    if (!melhor || nota < melhor.nota) melhor = { cy, nota, media: area.media };
  }
  if (!melhor) {
    const cy = Math.min(1 - fh / 2, Math.max(fh / 2, 0.5));
    melhor = { cy, media: medirArea(analise, 0.5, cy, fw, fh).media };
  }

  const ajustes = {
    ...op,
    cor: corComContraste(op.cor, melhor.media),
    cor2: corComContraste(op.cor2, melhor.media),
  };
  for (const chave of ["linha1", "linha2"]) delete ajustes[chave];
  return {
    visual, indice, ajustes, figura,
    x: 0.5, y: melhor.cy, fw,
    k: (fw * larguraFoto) / (figura.width / ESCALA_DA_PREVIA),
  };
}

function textoDaTela() {
  const { linha1, linha2 } = lerOpcoes();
  return { linha1, linha2 };
}

// Miniatura: a foto com a figurinha no lugar sugerido.
function desenharMiniatura(destino, s) {
  const largura = 220;
  const mini = foto.mini;
  const altura = Math.round((largura * mini.height) / mini.width);
  destino.width = largura;
  destino.height = altura;
  const ctx = destino.getContext("2d");
  ctx.drawImage(mini, 0, 0, largura, altura);
  const w = s.fw * largura, h = w * (s.figura.height / s.figura.width);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(s.figura, s.x * largura - w / 2, s.y * altura - h / 2, w, h);
}

function usarSugestao(s) {
  if (!foto) return;
  Object.assign(foto, { x: s.x, y: s.y, k: s.k, giro: 0 });
  estado.ajustes = { ...s.ajustes, enfeites: [...s.ajustes.enfeites], emojis: [...s.ajustes.emojis] };
  escolherEstilo(s.indice);
  setTimeout(() => { sincronizarFoto(); mexeuNaFoto(); }, 300);
}

async function gerarSugestoes(lista, aviso) {
  if (!foto) return;
  const texto = textoDaTela();
  if (!texto.linha1 && !texto.linha2) {
    aviso.textContent = "Escreva um texto primeiro (aba Texto).";
    return;
  }
  const visuais = visuaisDoAssunto(assuntoDasSugestoes);
  const analise = analisarFoto(foto.mini);
  const inicio = rodadaDeSugestoes * 3;
  rodadaDeSugestoes++;
  aviso.textContent = "Olhando a foto...";

  const ocupados = [];
  sugestoesAtuais = [];
  for (let i = 0; i < Math.min(3, visuais.length); i++) {
    const s = await montarSugestao(visuais[(inicio + i) % visuais.length], analise, ocupados);
    if (!s) continue;
    ocupados.push(s.y);
    sugestoesAtuais.push(s);
  }
  lista.replaceChildren(...sugestoesAtuais.map((s) => {
    const b = criar("button", "cartao");
    b.type = "button";
    const tela = criar("canvas");
    b.append(tela, criar("span", "", s.visual[0]));
    desenharMiniatura(tela, s);
    b.addEventListener("click", () => usarSugestao(s));
    return b;
  }));
  aviso.textContent = sugestoesAtuais.length
    ? "Toque em uma sugestão. Depois dá para mexer em tudo. Toque em Sugerir de novo para ver outras."
    : "Não consegui montar sugestões com esse texto.";
}

function limparSugestoes() {
  rodadaDeSugestoes = 0;
  sugestoesAtuais = [];
  const lista = document.querySelector("#sugestoes .visuais");
  if (lista) lista.replaceChildren();
}

function montarSugestoes(pai) {
  const caixa = criar("div", "grupo");
  caixa.id = "sugestoes";
  caixa.hidden = true;

  const aviso = criar("span", "rotulo", "O app olha a foto neste aparelho e sugere visual, posição e cor da letra.");
  const lista = criar("div", "visuais");
  const botao = criar("button", "chip", "✨ Sugerir");
  botao.type = "button";
  botao.addEventListener("click", async () => {
    botao.disabled = true;
    try { await gerarSugestoes(lista, aviso); } finally { botao.disabled = false; }
    botao.textContent = "✨ Outras sugestões";
  });

  opcoes("aba-foto", "Assunto da foto", ASSUNTOS.map(([nome], i) => [i, nome]),
    (i) => assuntoDasSugestoes === i,
    (i) => { assuntoDasSugestoes = i; rodadaDeSugestoes = 0; botao.textContent = "✨ Sugerir"; sincronizar.forEach((f) => f()); });
  // "opcoes" já colocou o grupo no fim da aba: move para dentro da caixa
  const grupoDeAssunto = pai.lastElementChild;
  const fila = criar("div", "fila");
  fila.append(botao);
  caixa.append(grupoDeAssunto, fila, aviso, lista);
  pai.append(caixa);
  sincronizar.forEach((f) => f());
}
