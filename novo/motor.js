// Motor do app novo: partes copiadas do app atual (letras, desenho dos enfeites e montagens).
// As telas ficam em novo.js.

const ESCALA_DA_PREVIA = 0.4;
const LARGURA_DA_ANALISE = 48;
let foto = null;

const ESTILOS = [
  { nome: "Altinha", grupo: "mao",
    grande: { fonte: "F Just Another", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Covered", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.04 },
  { nome: "Garatuja", grupo: "mao",
    grande: { fonte: "F Sedgwick", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Just Another", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.05 },
  { nome: "Cadernão", grupo: "mao",
    grande: { fonte: "F Gaegu", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Covered", peso: 400, reserva: "sans-serif" },
    proporcao: 0.45, vao: 0.06 },
  { nome: "Caneta fina", grupo: "mao",
    grande: { fonte: "F Nanum Pen", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Gaegu", peso: 400, reserva: "sans-serif" },
    proporcao: 0.45, vao: 0.05 },
  { nome: "Rascunho", grupo: "mao",
    grande: { fonte: "F Covered", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Just Another", peso: 400, reserva: "sans-serif" },
    proporcao: 0.45, vao: 0.05 },
  { nome: "Traço solto", grupo: "mao",
    grande: { fonte: "F Mansalva", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Gaegu", peso: 400, reserva: "sans-serif" },
    proporcao: 0.42, vao: 0.06 },
  { nome: "Bilhetinho", grupo: "mao",
    grande: { fonte: "F Zeyada", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Gaegu", peso: 400, reserva: "sans-serif" },
    proporcao: 0.45, vao: 0.05 },
  { nome: "Floreio", grupo: "romantica",
    grande: { fonte: "F Herr Von", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Gilda", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.02 },
  { nome: "Tinta fina", grupo: "romantica",
    grande: { fonte: "F Mea Culpa", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Gilda", peso: 400, reserva: "sans-serif" },
    proporcao: 0.42, vao: 0.04 },
  { nome: "Pedra", grupo: "romantica",
    grande: { fonte: "F Birthstone", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Gilda", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.04 },
  { nome: "Vitrine", grupo: "elegante",
    grande: { fonte: "F Gilda", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Herr Von", peso: 400, reserva: "sans-serif" },
    proporcao: 0.5, vao: 0.04 },
  { nome: "Fórum", grupo: "elegante",
    grande: { fonte: "F Forum", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Herr Von", peso: 400, reserva: "sans-serif" },
    proporcao: 0.5, vao: 0.05 },
  { nome: "Sábado", grupo: "revista",
    grande: { fonte: "F Archivo", peso: 400, reserva: "sans-serif" },
    pequena: { fonte: "F Just Another", peso: 400, reserva: "sans-serif" },
    proporcao: 0.35, vao: 0.08 },
  { nome: "Capa", grupo: "revista",
    grande: { fonte: "F Fraunces I", peso: 600, reserva: "serif" },
    pequena: { fonte: "F DM Serif I", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.06 },
  { nome: "Editorial", grupo: "revista",
    grande: { fonte: "F Playfair I", peso: 700, reserva: "serif" },
    pequena: { fonte: "F Jost", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.07 },
  { nome: "Passarela", grupo: "revista",
    grande: { fonte: "F Bodoni I", peso: 700, reserva: "serif" },
    pequena: { fonte: "F Cormorant", peso: 600, reserva: "sans-serif" },
    proporcao: 0.32, vao: 0.06 },
  { nome: "Charme", grupo: "revista",
    grande: { fonte: "F DM Serif I", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Yellowtail", peso: 400, reserva: "sans-serif" },
    proporcao: 0.5, vao: 0.05 },
  { nome: "Estampa", grupo: "revista",
    grande: { fonte: "F Gloock", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Fraunces I", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.07 },
  { nome: "Moda forte", grupo: "revista",
    grande: { fonte: "F Rozha", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Playfair I", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.07 },
  { nome: "Teatro", grupo: "revista",
    grande: { fonte: "F Limelight", peso: 400, reserva: "serif" },
    pequena: { fonte: "F DM Serif I", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.08 },
  { nome: "Balão", grupo: "balao",
    grande: { fonte: "F Bagel", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Caveat Brush", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.06 },
  { nome: "Gordinha", grupo: "balao",
    grande: { fonte: "F Chango", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Bagel", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.08 },
  { nome: "Bolhão", grupo: "balao",
    grande: { fonte: "F Modak", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Bagel", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.02 },
  { nome: "Bolhas", grupo: "balao",
    grande: { fonte: "F Rubik Bubbles", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Bagel", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.08 },
  { nome: "Bloco", grupo: "balao",
    grande: { fonte: "F Gasoek", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Caveat Brush", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.08 },
  { nome: "Pincelada", grupo: "pincel",
    grande: { fonte: "F Kaushan", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Caveat Brush", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.07 },
  { nome: "Pincel largo", grupo: "pincel",
    grande: { fonte: "F Caveat Brush", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Kaushan", peso: 400, reserva: "sans-serif" },
    proporcao: 0.45, vao: 0.05 },
  { nome: "Tinta", grupo: "pincel",
    grande: { fonte: "F Yuji Boku", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Nanum Brush", peso: 400, reserva: "sans-serif" },
    proporcao: 0.45, vao: 0.06 },
  { nome: "Pincel fino", grupo: "pincel",
    grande: { fonte: "F Nanum Brush", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Yuji Boku", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.04 },
  { nome: "Giz seco", grupo: "pincel",
    grande: { fonte: "F Rock Salt", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Caveat Brush", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.1 },
  { nome: "Cinema", grupo: "retro",
    grande: { fonte: "F Fascinate", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Gloock", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
  { nome: "Neon antigo", grupo: "retro",
    grande: { fonte: "F Monoton", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Bagel", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.1 },
  { nome: "Sombra 3D", grupo: "retro",
    grande: { fonte: "F Bungee Shade", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Limelight", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
  { nome: "Assinatura retrô", grupo: "retro",
    grande: { fonte: "F Yellowtail", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Fraunces I", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.06 },
  { nome: "Manuscrito fino", oculto: true, grupo: "romantica",
    grande: { fonte: "F Sacramento", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Montserrat", peso: 500, reserva: "sans-serif" },
    proporcao: 0.30, vao: 0.08 },
  { nome: "Caligrafia", oculto: true, grupo: "romantica",
    grande: { fonte: "F Great Vibes", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Playfair", peso: 600, reserva: "serif" },
    proporcao: 0.31, vao: 0.07 },
  { nome: "Pincel", oculto: true, grupo: "mao",
    grande: { fonte: "F Satisfy", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Caveat", peso: 700, reserva: "cursive" },
    proporcao: 0.46, vao: 0.07 },
  { nome: "Marcador", oculto: true, grupo: "mao",
    grande: { fonte: "F Permanent Marker", peso: 400, reserva: "fantasy" },
    pequena: { fonte: "F Kalam", peso: 400, reserva: "cursive" },
    proporcao: 0.40, vao: 0.12 },
  { nome: "Retrô", oculto: true, grupo: "divertida",
    grande: { fonte: "F Lobster", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 600, reserva: "sans-serif" },
    proporcao: 0.32, vao: 0.10 },
  { nome: "Moderno", oculto: true, grupo: "forte",
    grande: { fonte: "F Montserrat", peso: 800, reserva: "sans-serif" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.38, vao: 0.14 },
  { nome: "Assinatura", grupo: "romantica",
    grande: { fonte: "F Mrs Saint", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Gochi", peso: 400, reserva: "cursive" },
    proporcao: 0.36, vao: 0.05 },
  { nome: "Romântico", grupo: "romantica",
    grande: { fonte: "F Alex Brush", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F DM Serif", peso: 400, reserva: "serif" },
    proporcao: 0.31, vao: 0.08 },
  { nome: "Elegante", grupo: "elegante",
    grande: { fonte: "F Allura", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Marcellus", peso: 400, reserva: "serif" },
    proporcao: 0.31, vao: 0.08 },
  { nome: "Delicado", oculto: true, grupo: "romantica",
    grande: { fonte: "F Parisienne", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.30, vao: 0.09 },
  { nome: "Caderno", grupo: "mao",
    grande: { fonte: "F Gloria", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Nothing", peso: 400, reserva: "cursive" },
    proporcao: 0.55, vao: 0.12 },
  { nome: "Impacto", oculto: true, grupo: "forte",
    grande: { fonte: "F Anton", peso: 400, reserva: "sans-serif" },
    pequena: { fonte: "F Sacramento", peso: 400, reserva: "cursive" },
    proporcao: 0.62, vao: 0.06 },
  { nome: "Título", oculto: true, grupo: "forte",
    grande: { fonte: "F Bebas", peso: 400, reserva: "sans-serif" },
    pequena: { fonte: "F Allura", peso: 400, reserva: "cursive" },
    proporcao: 0.60, vao: 0.06 },
  { nome: "Fofinho", oculto: true, grupo: "fofa",
    grande: { fonte: "F Fredoka", peso: 600, reserva: "sans-serif" },
    pequena: { fonte: "F Caveat", peso: 700, reserva: "cursive" },
    proporcao: 0.50, vao: 0.08 },
  { nome: "Vintage", grupo: "divertida",
    grande: { fonte: "F Shrikhand", peso: 400, reserva: "fantasy" },
    pequena: { fonte: "F Poppins", peso: 600, reserva: "sans-serif" },
    proporcao: 0.32, vao: 0.12 },
  { nome: "Revista", grupo: "elegante",
    grande: { fonte: "F Abril", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Alex Brush", peso: 400, reserva: "cursive" },
    proporcao: 0.55, vao: 0.06 },
  { nome: "Clássico", grupo: "elegante",
    grande: { fonte: "F DM Serif", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Parisienne", peso: 400, reserva: "cursive" },
    proporcao: 0.52, vao: 0.07 },
  { nome: "Luxo", grupo: "elegante",
    grande: { fonte: "F Marcellus", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Mrs Saint", peso: 400, reserva: "cursive" },
    proporcao: 0.70, vao: 0.05 },
  { nome: "Amiguinha", oculto: true, grupo: "fofa",
    grande: { fonte: "F Delius", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.10 },
  { nome: "Praiana", oculto: true, grupo: "fofa",
    grande: { fonte: "F Chelsea", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.30, vao: 0.08 },
  { nome: "Redondinha", oculto: true, grupo: "fofa",
    grande: { fonte: "F Patrick", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.40, vao: 0.08 },
  { nome: "Fininha", oculto: true, grupo: "romantica",
    grande: { fonte: "F Belle Aurore", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.30, vao: 0.08 },
  { nome: "Dançante", oculto: true, grupo: "romantica",
    grande: { fonte: "F Dancing", peso: 700, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.08 },
  { nome: "Docinho", oculto: true, grupo: "romantica",
    grande: { fonte: "F Cookie", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.32, vao: 0.06 },
  { nome: "Bilhete", grupo: "mao",
    grande: { fonte: "F Marck", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.08 },
  { nome: "Sofisticada", grupo: "elegante",
    grande: { fonte: "F Cormorant", peso: 600, reserva: "serif" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
  { nome: "Moda", grupo: "elegante",
    grande: { fonte: "F Bodoni", peso: 700, reserva: "serif" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.28, vao: 0.08 },
  { nome: "Chique", grupo: "elegante",
    grande: { fonte: "F Yeseva", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.28, vao: 0.08 },
  { nome: "Suave", oculto: true, grupo: "fofa",
    grande: { fonte: "F Quicksand", peso: 700, reserva: "sans-serif" },
    pequena: { fonte: "F Quicksand", peso: 500, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.08 },
  { nome: "Cartaz", oculto: true, grupo: "forte",
    grande: { fonte: "F Lilita", peso: 400, reserva: "sans-serif" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
  { nome: "Surf", oculto: true, grupo: "divertida",
    grande: { fonte: "F Pacifico", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.28, vao: 0.08 },
  { nome: "Atual", oculto: true, grupo: "minimal",
    grande: { fonte: "F Gabarito", peso: 800, reserva: "sans-serif" },
    pequena: { fonte: "F Gabarito", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
  { nome: "Gibi", oculto: true, grupo: "divertida",
    grande: { fonte: "F Bangers", peso: 400, reserva: "fantasy" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
  { nome: "Minimal", oculto: true, grupo: "minimal",
    grande: { fonte: "F Josefin", peso: 300, reserva: "sans-serif" },
    pequena: { fonte: "F Josefin", peso: 400, reserva: "sans-serif" },
    proporcao: 0.34, vao: 0.1 },
  { nome: "Rabisco", grupo: "mao",
    grande: { fonte: "F Amatic", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.04 },
  { nome: "Protesto", grupo: "divertida",
    grande: { fonte: "F Protest", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
  { nome: "Italiana", grupo: "elegante",
    grande: { fonte: "F Italiana", peso: 400, reserva: "serif" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
  { nome: "Gravura", grupo: "elegante",
    grande: { fonte: "F Cinzel", peso: 600, reserva: "serif" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.28, vao: 0.08 },
  { nome: "Sereno", oculto: true, grupo: "minimal",
    grande: { fonte: "F Tenor", peso: 400, reserva: "sans-serif" },
    pequena: { fonte: "F Tenor", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
  { nome: "Limpa", oculto: true, grupo: "minimal",
    grande: { fonte: "F Jost", peso: 400, reserva: "sans-serif" },
    pequena: { fonte: "F Jost", peso: 400, reserva: "sans-serif" },
    proporcao: 0.32, vao: 0.08 },
  { nome: "Rabiscada", grupo: "mao",
    grande: { fonte: "F Reenie", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.4, vao: 0.04 },
  { nome: "Caneta", grupo: "mao",
    grande: { fonte: "F Homemade", peso: 400, reserva: "cursive" },
    pequena: { fonte: "F Poppins", peso: 400, reserva: "sans-serif" },
    proporcao: 0.3, vao: 0.08 },
];

const PADRAO = {
  cor: "#ffffff", cor2: "",
  arranjo: "abaixo", alinhar: "centro", tam1: 100, tam2: 100, vao: 0, desloc: 0, giro: 0,
  forca: 55, desfoque: 45, contorno: 0, corContorno: "#16161a", brilho: 0, corBrilho: "#f4a6b8",
  etiqueta: "nenhuma", etiquetaOnde: "2", corEtiqueta: "#f4a6b8",
  enfeites: [],
  emojis: [], emojiPos: "depois", emojiTam: 100, borda: 40, corBorda: "#ffffff", destaqueFonte: "", destaqueTam: 130, modelo: null,
  degrade: "", anguloDegrade: 90, efeito: "nenhum", estrelas: 0,
  espaco1: 0, espaco2: 0, maiusc1: false, maiusc2: false, fontePequena: "", curva: 0,
};

const fontesComFalha = new Set();

async function carregarFontes(op) {
  const amostra = `${op.linha1}${op.linha2}` || "Aa";
  const partes = ESTILOS.flatMap((e) => [e.grande, e.pequena]);
  await Promise.all(partes.map(async (p) => {
    try {
      const achadas = await document.fonts.load(`${p.peso} 100px "${p.fonte}"`, amostra);
      if (!achadas.length && /[a-z]/i.test(amostra)) fontesComFalha.add(p.fonte);
    } catch {
      fontesComFalha.add(p.fonte);
    }
  }));
}

function ajustesDoVisual([, , ajustes]) {
  const { exemplo, ...resto } = ajustes || {};
  return { ...PADRAO, ...resto };
}

const estiloDoVisual = ([, nome]) => ESTILOS.findIndex((e) => e.nome === nome);

function reduzir(origem, largura, altura, lado) {
  const f = Math.min(1, lado / Math.max(largura, altura));
  const c = novoCanvas(Math.round(largura * f), Math.round(altura * f));
  const ctx = c.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(origem, 0, 0, c.width, c.height);
  return c;
}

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

// ---------- enfeites de bebida ----------

// gota de contorno apontando para fora (cx, cy = parte redonda)
function gotaDeTraco(x, cx, cy, r, angulo) {
  x.save();
  x.translate(cx, cy);
  x.rotate(angulo);
  x.beginPath();
  x.moveTo(0, -r * 2.3);
  x.bezierCurveTo(r * 0.35, -r * 1.3, r, -r * 0.65, r, 0);
  x.arc(0, 0, r, 0, Math.PI);
  x.bezierCurveTo(-r, -r * 0.65, -r * 0.35, -r * 1.3, 0, -r * 2.3);
  x.stroke();
  x.restore();
}

function palavraDeFundo(palavra, cor) {
  const c = novoCanvas(1800, 460);
  const x = c.getContext("2d");
  x.font = '340px "F Bagel", sans-serif';
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = cor;
  x.globalAlpha = 0.38; // transparente, para a foto aparecer por trás
  x.fillText(palavra, 900, 240, 1740);
  return recortar(c, 8);
}

// Desenho num canvas grande e recortado, para ficar nítido também na foto final.
function figuraDoSolto(tipo, valor, cor) {
  if (tipo === "emoji") return adesivoDeEmojis(valor, 300, 14, "#ffffff").canvas;
  if (tipo === "palavra") return palavraDeFundo(valor, cor);
  const c = novoCanvas(900, 700);
  const x = c.getContext("2d");
  x.strokeStyle = x.fillStyle = cor;
  x.lineCap = x.lineJoin = "round";
  x.lineWidth = 18;
  x.translate(450, 350);
  const DESENHOS = {
    coracao: () => coracao(x, 0, 0, 300, 0),
    estrela: () => estrelaAMao(x, 0, 0, 200, -0.2),
    brilho: () => { brilhinho(x, -50, 30, 180); brilhinho(x, 130, -130, 80); },
    sol: () => solDeTraco(x, 0, 0, 150),
    camera: () => cameraDeTraco(x, 0, 0, 380),
    aviao: () => aviaoDePapel(x, 0, 0, 330),
    cafe: () => xicara(x, 0, 0, 330),
    sacola: () => sacola(x, 0, 0, 330),
    oval: () => ovalAMao(x, -260, -110, 260, 110, 220),
    onda: () => riscoOndulado(x, -350, 350, 0, 400),
    seta: () => setaCurva(x, 200, 120, 520),
    gotas: () => { gotaDeTraco(x, -130, 90, 62, -0.65); gotaDeTraco(x, 20, 10, 74, 0.05); gotaDeTraco(x, 170, 110, 58, 0.7); },
    risquinhos: () => {
      for (const [x0, y0, x1, y1] of [[-150, 100, -210, -30], [0, 60, 0, -130], [150, 100, 210, -30]]) {
        x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke();
      }
    },
    carinhaAmor: () => {
      coracao(x, -120, -90, 120, -0.12);
      coracao(x, 120, -90, 120, 0.12);
      x.beginPath(); x.moveTo(-190, 50); x.bezierCurveTo(-100, 230, 100, 230, 190, 50); x.stroke();
    },
    liquido: () => {
      x.lineWidth = 11;
      x.beginPath();
      x.moveTo(-300, 0);
      x.bezierCurveTo(-330, -60, -170, -70, -130, -35);
      x.bezierCurveTo(-60, -95, 120, -85, 150, -40);
      x.bezierCurveTo(230, -80, 370, -30, 310, 20);
      x.bezierCurveTo(380, 60, 220, 105, 150, 62);
      x.bezierCurveTo(120, 125, -60, 130, -90, 70);
      x.bezierCurveTo(-170, 120, -340, 70, -300, 0);
      x.stroke();
      x.beginPath(); x.ellipse(235, 120, 55, 18, 0.1, 0, Math.PI * 2); x.stroke();
      x.beginPath(); x.moveTo(-190, 20); x.quadraticCurveTo(0, 55, 190, 15); x.stroke();
    },
    fita: () => {
      x.globalAlpha = 0.78;
      x.beginPath();
      x.moveTo(-330, -75);
      x.lineTo(330, -75);
      for (let i = 1; i <= 6; i++) x.lineTo(i % 2 ? 300 : 330, -75 + i * 25);
      x.lineTo(-330, 75);
      for (let i = 1; i <= 6; i++) x.lineTo(i % 2 ? -300 : -330, 75 - i * 25);
      x.fill();
    },
  };
  if (DESENHOS[valor]) DESENHOS[valor]();
  else RABISCOS[valor](x, 360);
  return recortar(c, 12);
}

// letras: qual modelo empresta o desenho da frase
const MOLDES_DE_MONTAGEM = {
  b: "Drinks e bebidas/Gelada", f: "Drinks e bebidas/Favorito", a: "Drinks e bebidas/Tardezinha",
  c: "Pacote Dias/A rotina", t: "Pacote Fotografia/Obrigada", s: "Pacote Loja/Vitrine",
};

// [letra, frase, linha pequena, enfeites]
const MONTAGENS_POR_FOTO = [
  ["Bebida", [
    ["b", "um drink\nlindo", "e gostoso ♥", "espirro"],
    ["f", "meu drink\nfavorito", "do fim de tarde", "palavra:DRINK"],
    ["a", "tardezinha\nque eu mereço", "", "frutas:🍋,🍓,🌿"],
    ["b", "cerveja\ngelada", "geladinha ♥", "poca"],
    ["f", "um brinde\nà vida", "saúde ♥", "carinha"],
    ["b", "hora do\ndrink", "eu mereço", "palavra:SEXTOU"],
    ["a", "happy hour\ncom as amigas", "", "frutas:🥂,🍒"],
    ["b", "só pra\nrefrescar", "bem geladinho", "poca"],
  ]],
  ["Comida", [
    ["b", "que\ndelícia", "bom apetite ♥", "carinha"],
    ["f", "meu prato\nfavorito", "sem pressa", "riscos"],
    ["a", "hoje eu\nme permito", "", "frutas:🍓,🍫"],
    ["c", "cafezinho", "pra adoçar o dia", "frutas:☕"],
    ["b", "feito com\namor", "e muito sabor", "coracoes"],
    ["t", "partiu comer", "que a fome chegou", "riscos"],
    ["s", "almoço", "de domingo", "brilhos"],
    ["f", "só um\ndocinho", "porque mereço", "coracoes"],
  ]],
  ["Loja", [
    ["c", "novidade", "acabou de chegar", "brilhos"],
    ["b", "chegou\nreposição", "corre aqui", "seta"],
    ["s", "vitrine", "do dia", "brilhos"],
    ["f", "feito\nà mão", "com carinho", "coracoes"],
    ["t", "pedido pronto", "embalado com amor", "carinha"],
    ["a", "últimas\npeças", "chama no direct", "seta"],
    ["b", "oferta\ndo dia", "só hoje", "riscos"],
    ["f", "obrigada\npela compra", "volte sempre", "coracoes"],
  ]],
  ["Passeio", [
    ["b", "que dia\nlindo", "aproveitando ♥", "frutas:🌞"],
    ["c", "passeando", "sem hora pra voltar", "coracoes"],
    ["a", "dias que\na gente ama", "", "frutas:🌿,🌸"],
    ["f", "meu lugar\nfavorito", "aqui e agora", "carinha"],
    ["s", "verão", "do meu jeito", "palavra:VERÃO"],
    ["t", "bora viver", "o resto espera", "riscos"],
    ["b", "partiu\npraia", "sol e sal", "frutas:🌊,🐚"],
    ["c", "memórias", "para guardar", "brilhos"],
  ]],
  ["Selfie", [
    ["c", "hoje sim", "gostei de mim", "brilhos"],
    ["b", "bom\ndia", "meu povo ♥", "frutas:🌞"],
    ["f", "look\ndo dia", "simples e eu", "riscos"],
    ["a", "sendo feliz\ndo meu jeito", "", "coracoes"],
    ["s", "essência", "que se vê", "brilhos"],
    ["t", "me deixa", "que hoje eu tô bem", "carinha"],
    ["b", "sexta\nfeira", "cheguei", "palavra:SEXTOU"],
    ["c", "gratidão", "por mais um dia", "coracoes"],
  ]],
];

// ---------- olhar a foto ----------

const entre = (v, min, max) => Math.min(max, Math.max(min, v));

// Onde há mais detalhe (provável assunto) e qual a cor viva que mais aparece.
function lerAFoto() {
  const w = 60, h = Math.max(20, Math.round((w * foto.mini.height) / foto.mini.width));
  const c = novoCanvas(w, h);
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(foto.mini, 0, 0, w, h);
  const d = ctx.getImageData(0, 0, w, h).data;
  const luz = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };

  const pontos = [];
  const cores = new Map();
  for (let y = 0; y < h - 1; y++) {
    for (let x = 0; x < w - 1; x++) {
      const l = luz(x, y);
      const detalhe = Math.abs(l - luz(x + 1, y)) + Math.abs(l - luz(x, y + 1));
      // o meio da foto conta mais: é onde costuma estar o copo ou o produto
      const centro = 1 - 0.7 * Math.hypot(x / w - 0.5, y / h - 0.55);
      if (detalhe > 12) pontos.push([x / w, y / h, detalhe * centro]);
      const i = (y * w + x) * 4;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const forte = Math.max(r, g, b) - Math.min(r, g, b);
      if (forte > 60) {
        const chave = `${r >> 6}-${g >> 6}-${b >> 6}`;
        const o = cores.get(chave) || [0, 0, 0, 0];
        cores.set(chave, [o[0] + r * forte, o[1] + g * forte, o[2] + b * forte, o[3] + forte]);
      }
    }
  }

  const total = pontos.reduce((a, p) => a + p[2], 0);
  let cx = 0.5, cy = 0.55, sx = 0.22, sy = 0.16;
  if (total > 0) {
    cx = pontos.reduce((a, p) => a + p[0] * p[2], 0) / total;
    cy = pontos.reduce((a, p) => a + p[1] * p[2], 0) / total;
    sx = entre(1.3 * Math.sqrt(pontos.reduce((a, p) => a + (p[0] - cx) ** 2 * p[2], 0) / total), 0.18, 0.34);
    sy = entre(1.3 * Math.sqrt(pontos.reduce((a, p) => a + (p[1] - cy) ** 2 * p[2], 0) / total), 0.1, 0.24);
  }

  let cor = "#ffd84d";
  const maior = [...cores.values()].sort((a, b) => b[3] - a[3])[0];
  if (maior) {
    // clareia para aparecer bem como enfeite
    cor = "#" + [0, 1, 2].map((i) => Math.round((maior[i] / maior[3]) * 0.55 + 255 * 0.45).toString(16).padStart(2, "0")).join("");
  }
  return { cx, cy, sx, sy, cor };
}

// ---------- montar ----------

function enfeitesDaMontagem(nome, olhar, yDaFrase, cor) {
  const { cx, cy, sx, sy } = olhar;
  const [tipo, valores = ""] = nome.split(":");
  const solto = (t, valor, x, y, w, giro = 0, atras = false) => {
    const tinta = t === "emoji" ? "#ffffff" : cor;
    return { tipo: t, valor, cor: tinta, x: entre(x, 0.08, 0.92), y: entre(y, 0.05, 0.95), w, giro, atras, figura: figuraDoSolto(t, valor, tinta) };
  };
  const esq = cx - sx, dir = cx + sx, alto = cy - sy * 0.85, baixo = cy + sy * 1.15;
  switch (tipo) {
    case "espirro": return [solto("desenho", "gotas", dir, alto, 0.2, 18), solto("desenho", "risquinhos", esq, alto, 0.14, -30)];
    case "poca": return [solto("desenho", "liquido", cx, baixo, Math.min(0.7, sx * 2.1)), solto("desenho", "gotas", dir, alto, 0.17, 20)];
    case "riscos": return [solto("desenho", "risquinhos", esq, alto, 0.17, -35), solto("desenho", "risquinhos", dir, alto, 0.17, 35)];
    case "carinha": return [solto("desenho", "carinhaAmor", dir, alto - 0.04, 0.17, 10), solto("desenho", "risquinhos", esq, alto, 0.13, -30)];
    case "coracoes": return [solto("desenho", "coracao", dir, alto, 0.12, 14), solto("desenho", "coracao", esq, cy + sy * 0.4, 0.08, -16)];
    case "brilhos": return [solto("desenho", "brilho", dir, alto, 0.17), solto("desenho", "brilho", esq, cy + sy * 0.6, 0.12, 20)];
    case "seta": return [solto("desenho", "seta", esq, alto - 0.02, 0.2, 0), solto("desenho", "brilho", dir, cy, 0.13)];
    case "frutas": {
      const lugares = [[esq, alto, -14], [dir, alto + 0.03, 14], [dir, cy + sy * 0.7, -8]];
      return valores.split(",").map((e, i) => solto("emoji", e, lugares[i][0], lugares[i][1], 0.14, lugares[i][2]));
    }
    case "palavra": return [solto("palavra", valores, 0.5, yDaFrase + 0.07, 0.92, 0, true), solto("desenho", "risquinhos", dir, alto, 0.15, 30)];
    default: return [];
  }
}
