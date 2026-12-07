// App de figurinhas de texto
// Tudo acontece no aparelho: nada é enviado para servidor.
// O desenho da figurinha fica em desenho.js.

// grande = linha principal | pequena = linha secundária
// proporcao = tamanho da pequena em relação à grande | vao = espaço entre as linhas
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

const GRUPOS = [
  ["todos", "Todas"], ["revista", "Revista"], ["balao", "Balão"], ["pincel", "Pincel"], ["retro", "Retrô"],
  ["romantica", "Cursivas"], ["elegante", "Elegantes"], ["mao", "De mão"], ["divertida", "Divertidas"],
];

const CORES = [
  ["Branco", "#ffffff"], ["Preto", "#16161a"], ["Rosa", "#f4a6b8"], ["Pink", "#ff4f9a"], ["Vermelho", "#e5484d"],
  ["Laranja", "#ff9f45"], ["Amarelo", "#ffd84d"], ["Verde", "#7bd88f"], ["Turquesa", "#4fd8c8"],
  ["Azul", "#6cb8ff"], ["Lilás", "#b79cf2"], ["Vinho", "#8a2b4d"], ["Dourado", "#d9a441"],
];

// Ajustes de partida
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

// Montagens prontas: partem do PADRAO e mudam só o que está aqui.
// O texto e o estilo de letra escolhidos continuam os mesmos.
const MONTAGENS = [
  ["Simples", {}],
  ["Assinatura", { arranjo: "encaixada", giro: -4, tam2: 105 }],
  ["Faixa", { etiqueta: "faixa", vao: 4 }],
  ["Balão", { etiqueta: "balao", corEtiqueta: "#ffffff", vao: 6 }],
  ["Fita", { etiqueta: "fita", corEtiqueta: "#b8923a", enfeites: ["brilhos"] }],
  ["Neon", { forca: 0, brilho: 70, corBrilho: "#ff5fa2" }],
  ["Contorno", { contorno: 55, forca: 40 }],
  ["Fofo", { arranjo: "encaixada", cor2: "#f4a6b8", enfeites: ["coracoes", "sublinhado"] }],
];

const EMOJIS_PRONTOS = [
  ["Treino", "💪 🏋️ 🏃 🚴 🧘 🤸 👟 🥇 🏆 🔥 ⚡ 💦 🥗 🍌 💧 ⏱️"],
  ["Café e doces", "☕ 🍰 🧁 🍩 🍪 🍫 🍓 🍒 🥐 🍞 🧀 🍕 🍔 🍷 🍹 🍦"],
  ["Beleza e moda", "💅 💄 💋 👗 👠 👜 🕶️ 💍 👒 🎀 🌸 🌷 🪞 🧴 💇 👑"],
  ["Lojas", "🛍️ 🛒 📦 🎁 🏷️ 💸 💳 💰 📲 🔗 👇 👉 ✅ ❗ 🚚 🤑"],
  ["Amor e brilho", "❤️ 🤍 🖤 💖 💕 💗 💘 💝 ✨ ⭐ 🌟 💫 🦋 🌈 ☀️ 🌙"],
  ["Carinhas", "😍 🥰 😂 🤣 😉 😎 🤩 🥳 😋 🤤 😴 🥱 😅 🙈 🙏 👏"],
  ["Casa e trabalho", "🏡 🧹 🧺 🧼 🛋️ 🪴 💻 📱 📅 📌 📝 📚 🚗 ✈️ 👶 🐶"],
].map(([nome, lista]) => [nome, lista.split(" ")]);
const MAXIMO_DE_EMOJIS = 6;
const CHAVES_DE_EMOJI = ["emojis", "emojiPos", "emojiTam", "borda", "corBorda"];

const el = (id) => document.getElementById(id);
const estado = {
  estilo: 0, grupo: "todos", ajustes: { ...PADRAO },
  categoria: 0, noTexto: false, campo: "linha2", tema: 0,
};

// Uma montagem pronta não apaga os emojis que a pessoa escolheu.
function comMontagem(i) {
  const novo = { ...PADRAO, ...MONTAGENS[i][1] };
  for (const chave of CHAVES_DE_EMOJI) novo[chave] = estado.ajustes[chave];
  return novo;
}

function lerOpcoes() {
  return {
    ...estado.ajustes,
    enfeites: [...estado.ajustes.enfeites],
    emojis: [...estado.ajustes.emojis],
    linha1: el("linha1").value.trim(),
    linha2: el("linha2").value.trim(),
  };
}

function mostrarEm(destino, figura) {
  destino.width = figura ? figura.width : 1;
  destino.height = figura ? figura.height : 1;
  if (figura) destino.getContext("2d").drawImage(figura, 0, 0);
}

// ---------- fontes ----------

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

// ---------- tela ----------

let pronto = null;      // PNG já preparado para salvar/copiar/compartilhar
let versao = 0;
let esperaCartoes, esperaPng;
let rodadaDeCartoes = 0;

function avisar(mensagem) { el("aviso").textContent = mensagem; }

function avisoDeFontes() {
  return fontesComFalha.size
    ? "Algumas fontes não foram encontradas: a prévia usa letras provisórias."
    : "";
}

// Pequeno "aparecer" na prévia quando troca o estilo ou a montagem.
function animarPrevia() {
  if (foto) return;
  const tela = el("previa");
  tela.classList.remove("trocou");
  requestAnimationFrame(() => requestAnimationFrame(() => tela.classList.add("trocou")));
}

function desenharPrevia() {
  const op = lerOpcoes();
  const figura = desenhar(ESTILOS[estado.estilo], op, 0.4);
  figuraNaPrevia = figura;
  if (foto) comporPrevia();
  else mostrarEm(el("previa"), figura);
  el("vazio").hidden = Boolean(figura || foto);
  for (const id of ["salvar", "copiar", "compartilhar"]) el(id).disabled = !(figura || (foto && foto.soltos.length));
  if (foto) el("copiar").disabled = true;
}

// Desenha um cartão por vez, para a digitação não travar com muitos estilos.
function desenharCartoes() {
  desenharVisuais();
  if (el("aba-estilos").hidden) return;
  const op = lerOpcoes();
  if (!op.linha1 && !op.linha2 && !op.emojis.length) op.linha1 = "Aa";
  const fila = [...document.querySelectorAll("#estilos .cartao")]
    .map((cartao, i) => ({ cartao, i }))
    .filter(({ cartao }) => !cartao.hidden);
  const minhaVez = ++rodadaDeCartoes;
  const proximo = () => {
    if (minhaVez !== rodadaDeCartoes || !fila.length) return;
    const { cartao, i } = fila.shift();
    mostrarEm(cartao.querySelector("canvas"), desenhar(ESTILOS[i], op, 0.14));
    setTimeout(proximo, 0);
  };
  proximo();
}

function filtrar(grupo) {
  estado.grupo = grupo;
  document.querySelectorAll("#filtros .chip").forEach((b) => {
    b.classList.toggle("ativo", b.dataset.grupo === grupo);
    b.setAttribute("aria-pressed", b.dataset.grupo === grupo);
  });
  document.querySelectorAll("#estilos .cartao").forEach((cartao, i) => {
    cartao.hidden = !!ESTILOS[i].oculto || (grupo !== "todos" && ESTILOS[i].grupo !== grupo);
  });
  el("estilos").scrollLeft = 0;
}

let agendado = false;
async function atualizar() {
  aoMudar();
  versao++;
  pronto = null;
  clearTimeout(esperaPng);
  clearTimeout(esperaCartoes);
  if (agendado) return;
  agendado = true;
  await carregarFontes(lerOpcoes());
  requestAnimationFrame(() => {
    agendado = false;
    desenharPrevia();
    avisar(avisoDeFontes());
    clearTimeout(esperaCartoes);
    clearTimeout(esperaPng);
    esperaCartoes = setTimeout(desenharCartoes, 120);
    // O PNG é preparado antes do toque: o iPhone só compartilha se for na hora.
    esperaPng = setTimeout(() => prepararPng().catch(() => {}), 450);
  });
}

function nomeDoArquivo(op, comFoto) {
  const limpo = semMarcas(op.linha1 || op.linha2)
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return comFoto ? `foto-${limpo || "texto"}.jpg` : `figurinha-${limpo || "texto"}.png`;
}

async function prepararPng() {
  if (pronto) return pronto;
  const minhaVersao = versao;
  const op = lerOpcoes();
  await carregarFontes(op);
  const comFoto = Boolean(foto);
  const tipo = comFoto ? "image/jpeg" : "image/png";
  const base = comFoto ? montarFotoPronta(op) : desenhar(ESTILOS[estado.estilo], op, 1);
  if (!base) throw new Error("sem texto");
  const figura = comFoto ? base : colocarNoFormato(base);
  const { width: largura, height: altura } = figura;
  const blob = await new Promise((ok, erro) =>
    figura.toBlob((b) => (b ? ok(b) : erro(new Error("falha ao gerar a imagem"))), tipo, 0.95));
  if (comFoto) figura.width = 0; // libera a memória do aparelho
  const resultado = {
    blob,
    arquivo: new File([blob], nomeDoArquivo(op, comFoto), { type: tipo }),
    largura,
    altura,
    comFoto,
  };
  if (minhaVersao === versao) pronto = resultado;
  return resultado;
}

function baixar(r) {
  const url = URL.createObjectURL(r.blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = r.arquivo.name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// ---------- tamanho de saída e modo escuro ----------
const FORMATOS = [["solta", "Figurinha solta"], ["story", "Story 9:16"], ["quadrado", "Quadrado"]];
const MEDIDAS = { story: [1080, 1920], quadrado: [1080, 1080] };
let formatoDeSaida = "solta";

function colocarNoFormato(figura) {
  const medida = MEDIDAS[formatoDeSaida];
  if (!medida) return figura;
  const [w, h] = medida;
  const tela = novoCanvas(w, h);
  const k = Math.min((w * 0.8) / figura.width, (h * 0.8) / figura.height);
  const c = tela.getContext("2d");
  c.imageSmoothingQuality = "high";
  c.drawImage(figura, (w - figura.width * k) / 2, (h - figura.height * k) / 2, figura.width * k, figura.height * k);
  return tela;
}

function montarFormatos() {
  opcoes("aba-salvar", "Tamanho da figurinha", FORMATOS, (v) => formatoDeSaida === v, (v) => {
    formatoDeSaida = v;
    sincronizar.forEach((f) => f());
    versao++;
    pronto = null;
    prepararPng().catch(() => {});
  });
  const aba = el("aba-salvar");
  const grupo = aba.lastElementChild;
  aba.insertBefore(grupo, aba.firstElementChild);
  sincronizar.push(() => { grupo.hidden = Boolean(foto); }); // com foto, o tamanho é o da foto
  sincronizar.forEach((f) => f());
}

function montarModoEscuro() {
  const raiz = document.documentElement;
  const guardado = lerGuardado("figurinhas.tema", null);
  const escuro = guardado === "escuro"; // começa claro (estilo editorial); o botão do topo troca
  raiz.dataset.tema = escuro ? "escuro" : "claro";
  const direita = criar("div", "topo-direita");
  const fundos = document.querySelector(".fundos");
  const b = criar("button", "botao-tema");
  b.type = "button";
  const rotular = () => {
    const e = raiz.dataset.tema === "escuro";
    b.innerHTML = e ? ICONES.sol : ICONES.lua;
    b.setAttribute("aria-label", e ? "Usar o modo claro" : "Usar o modo escuro");
  };
  b.addEventListener("click", () => {
    raiz.dataset.tema = raiz.dataset.tema === "escuro" ? "claro" : "escuro";
    guardar("figurinhas.tema", raiz.dataset.tema);
    rotular();
  });
  rotular();
  fundos.replaceWith(direita);
  direita.append(b, fundos);
}

function soltarConfete() {
  const caixa = criar("div", "confete");
  const cores = ["#f59cb5", "#d9728f", "#a58bea", "#ffd36b", "#7bf0e0", "#ffffff"];
  for (let i = 0; i < 46; i++) {
    const p = document.createElement("i");
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = cores[i % cores.length];
    p.style.setProperty("--lado", `${(Math.random() - 0.5) * 120}px`);
    p.style.setProperty("--giro", `${360 + Math.random() * 540}deg`);
    p.style.setProperty("--tempo", `${1.1 + Math.random() * 0.9}s`);
    p.style.animationDelay = `${Math.random() * 0.25}s`;
    caixa.append(p);
  }
  el("palco").append(caixa);
  setTimeout(() => caixa.remove(), 2400);
}

el("salvar").addEventListener("click", async () => {
  try {
    const r = pronto || await prepararPng();
    baixar(r);
    registrarRecente();
    soltarConfete();
    avisar(`${r.comFoto ? "Foto salva" : "PNG salvo"} (${r.largura} × ${r.altura}). Procure em Downloads.`);
  } catch {
    avisar("Não consegui gerar a imagem. Tente de novo.");
  }
});

el("copiar").addEventListener("click", async () => {
  if (!navigator.clipboard || !window.ClipboardItem) {
    avisar("Este navegador não deixa copiar imagem. Use Salvar PNG.");
    return;
  }
  try {
    // A promessa vai direto para a área de transferência (exigência do iPhone).
    const blob = pronto ? Promise.resolve(pronto.blob) : prepararPng().then((r) => r.blob);
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    registrarRecente();
    avisar("Figurinha copiada. Agora é só colar.");
  } catch {
    avisar("Não foi possível copiar. Use Salvar PNG.");
  }
});

el("compartilhar").addEventListener("click", async () => {
  let r;
  try {
    r = pronto || await prepararPng();
    if (!navigator.canShare || !navigator.canShare({ files: [r.arquivo] })) {
      baixar(r);
      registrarRecente();
      avisar("Compartilhar não está disponível aqui, então baixei o arquivo.");
      return;
    }
    await navigator.share({ files: [r.arquivo] });
    registrarRecente();
  } catch (erro) {
    if (erro.name === "AbortError") return; // a pessoa fechou a janela
    if (!r) { avisar("Não consegui gerar a imagem. Tente de novo."); return; }
    baixar(r);
    registrarRecente();
    avisar("Não deu para compartilhar, então baixei o arquivo.");
  }
});

// ---------- controles ----------

const sincronizar = []; // funções que redesenham os controles a partir do estado

function mudar(chave, valor) {
  estado.ajustes[chave] = valor;
  sincronizar.forEach((f) => f());
  atualizar();
}

function criar(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto) e.textContent = texto;
  return e;
}

function deslizante(secao, rotulo, chave, min, max) {
  const caixa = criar("label", "ajuste");
  const entrada = criar("input");
  const saida = criar("output");
  entrada.type = "range";
  entrada.min = min;
  entrada.max = max;
  entrada.addEventListener("input", () => mudar(chave, Number(entrada.value)));
  caixa.append(criar("span", "", rotulo), entrada, saida);
  el(secao).append(caixa);
  sincronizar.push(() => { entrada.value = saida.textContent = estado.ajustes[chave]; });
}

function opcoes(secao, rotulo, itens, marcado, aoTocar) {
  const caixa = criar("div", "grupo");
  const fila = criar("div", "fila");
  caixa.setAttribute("role", "group");
  caixa.setAttribute("aria-label", rotulo);
  caixa.append(criar("span", "rotulo", rotulo), fila);
  for (const [valor, texto] of itens) {
    const b = criar("button", "chip", texto);
    b.type = "button";
    b.addEventListener("click", () => aoTocar(valor));
    fila.append(b);
    sincronizar.push(() => {
      b.classList.toggle("ativo", marcado(valor));
      b.setAttribute("aria-pressed", marcado(valor));
    });
  }
  el(secao).append(caixa);
}

function escolha(secao, rotulo, chave, itens) {
  opcoes(secao, rotulo, itens, (v) => estado.ajustes[chave] === v, (v) => mudar(chave, v));
}

function paleta(secao, rotulo, chave, semCor) {
  const caixa = criar("div", "grupo");
  const fila = criar("div", "cores");
  caixa.setAttribute("role", "group");
  caixa.setAttribute("aria-label", rotulo);
  caixa.append(criar("span", "rotulo", rotulo), fila);
  const botao = (valor, nome, texto) => {
    const b = criar("button", texto ? "chip" : "bolinha", texto);
    b.type = "button";
    if (!texto) b.style.background = valor;
    b.title = nome;
    b.setAttribute("aria-label", `${rotulo}: ${nome}`);
    b.addEventListener("click", () => mudar(chave, valor));
    fila.append(b);
    sincronizar.push(() => b.classList.toggle("ativo", estado.ajustes[chave] === valor));
  };
  if (semCor) botao("", semCor, semCor);
  CORES.forEach(([nome, cor]) => botao(cor, nome));
  const livre = criar("label", "bolinha cor-livre");
  const entrada = criar("input");
  entrada.type = "color";
  entrada.setAttribute("aria-label", `${rotulo}: outra cor`);
  entrada.addEventListener("input", () => mudar(chave, entrada.value));
  livre.append(entrada);
  fila.append(livre);
  sincronizar.push(() => {
    const atual = estado.ajustes[chave];
    livre.classList.toggle("ativo", atual !== "" && !CORES.some(([, c]) => c === atual));
    if (atual) entrada.value = atual;
  });
  el(secao).append(caixa);
}

function escreverNoTexto(emoji) {
  const campo = el(estado.campo);
  const inicio = campo.selectionStart ?? campo.value.length;
  const fim = campo.selectionEnd ?? inicio;
  if (campo.value.length - (fim - inicio) + emoji.length > campo.maxLength) {
    avisar("Essa linha está cheia. Apague algo ou escolha outra posição.");
    return;
  }
  campo.setRangeText(emoji, inicio, fim, "end");
  atualizar();
}

function tocarEmoji(emoji) {
  if (estado.noTexto) { escreverNoTexto(emoji); return; }
  if (estado.ajustes.emojis.length >= MAXIMO_DE_EMOJIS) {
    avisar(`Cabem até ${MAXIMO_DE_EMOJIS} emojis. Apague um para trocar.`);
    return;
  }
  mudar("emojis", [...estado.ajustes.emojis, emoji]);
}

function montarEmojis() {
  const grade = criar("div", "emojis");
  const mostrarCategoria = () => {
    grade.replaceChildren(...EMOJIS_PRONTOS[estado.categoria][1].map((emoji) => {
      const b = criar("button", "", emoji);
      b.type = "button";
      b.addEventListener("click", () => tocarEmoji(emoji));
      return b;
    }));
  };
  opcoes("aba-emoji", "Assunto", EMOJIS_PRONTOS.map(([nome], i) => [i, nome]),
    (i) => estado.categoria === i,
    (i) => { estado.categoria = i; mostrarCategoria(); sincronizar.forEach((f) => f()); });
  el("aba-emoji").append(grade);
  mostrarCategoria();

  opcoes("aba-emoji", "Onde colocar",
    [["antes", "Antes"], ["depois", "Depois"], ["acima", "Acima"], ["abaixo", "Abaixo"], ["texto", "Dentro do texto"]],
    (v) => (v === "texto" ? estado.noTexto : !estado.noTexto && estado.ajustes.emojiPos === v),
    (v) => {
      estado.noTexto = v === "texto";
      if (estado.noTexto) sincronizar.forEach((f) => f());
      else mudar("emojiPos", v);
    });

  const linha = criar("div", "escolhidos");
  const lista = criar("span");
  const apagar = criar("button", "chip", "Apagar último");
  const limpar = criar("button", "chip", "Limpar");
  apagar.type = limpar.type = "button";
  apagar.addEventListener("click", () => mudar("emojis", estado.ajustes.emojis.slice(0, -1)));
  limpar.addEventListener("click", () => mudar("emojis", []));
  linha.append(lista, apagar, limpar);
  el("aba-emoji").append(linha);
  sincronizar.push(() => {
    const escolhidos = estado.ajustes.emojis;
    lista.textContent = escolhidos.length ? escolhidos.join(" ") : "Nenhum emoji solto";
    apagar.disabled = limpar.disabled = !escolhidos.length;
  });

  deslizante("aba-emoji", "Tamanho do emoji", "emojiTam", 50, 250);
  deslizante("aba-emoji", "Borda de adesivo", "borda", 0, 100);
  paleta("aba-emoji", "Cor da borda", "corBorda");

  for (const id of ["linha1", "linha2"]) el(id).addEventListener("focus", () => { estado.campo = id; });
}

// ---------- temas ----------

function ajustesDoVisual([, , ajustes]) {
  const { exemplo, ...resto } = ajustes || {};
  return { ...PADRAO, ...resto };
}

const estiloDoVisual = ([, nome]) => ESTILOS.findIndex((e) => e.nome === nome);

function escolherEstilo(indice) {
  estado.estilo = indice;
  filtrar("todos");
  const cartoes = [...el("estilos").children];
  cartoes.forEach((c, i) => c.classList.toggle("ativo", i === indice));
  el("estilos").scrollLeft = cartoes[indice].offsetLeft - cartoes[0].offsetLeft;
  sincronizar.forEach((f) => f());
  animarPrevia();
  atualizar();
}

function aplicarVisual(visual) {
  const exemplo = visual[2] && visual[2].exemplo;
  if (exemplo && !estado.textoMexido) {
    el("linha1").value = exemplo[0];
    el("linha2").value = exemplo[1] || "";
  }
  estado.ajustes = ajustesDoVisual(visual);
  if (foto && !foto.mexida) foto.k = null; // cada modelo novo se ajusta de novo à foto
  escolherEstilo(estiloDoVisual(visual));
}

function usarFrase([linha1, linha2]) {
  estado.textoMexido = true;
  el("linha1").value = linha1;
  el("linha2").value = linha2;
  sincronizar.forEach((f) => f());
  atualizar();
}

let rodadaDeVisuais = 0;
function desenharVisuais() {
  const minhaVez = ++rodadaDeVisuais;
  if (el("aba-temas").hidden) return;
  const texto = lerOpcoes();
  const fila = TEMAS[estado.tema].visuais.map((visual, i) => ({ visual, i }));
  const proximo = () => {
    if (minhaVez !== rodadaDeVisuais || !fila.length) return;
    const { visual, i } = fila.shift();
    const op = { ...ajustesDoVisual(visual), linha1: texto.linha1, linha2: texto.linha2 };
    const exemplo = visual[2] && visual[2].exemplo;
    if (exemplo && !estado.textoMexido) { op.linha1 = exemplo[0]; op.linha2 = exemplo[1] || ""; }
    if (!op.linha1 && !op.linha2) op.linha1 = "Aa";
    const destino = document.querySelectorAll(".visuais canvas")[i];
    const figura = desenhar(ESTILOS[estiloDoVisual(visual)], op, foto ? 0.3 : 0.2);
    mostrarEm(destino, foto ? miniaturaNaFoto(figura) : figura);
    destino.parentElement.classList.toggle("largo", !foto && Boolean(figura) && figura.width > figura.height * 4);
    destino.closest(".visuais").classList.toggle("com-foto", Boolean(foto));
    setTimeout(proximo, 0);
  };
  proximo();
}

function montarTemas() {
  const visuais = criar("div", "visuais");
  const frases = criar("div", "frases");

  const mostrarTema = () => {
    const tema = TEMAS[estado.tema];
    visuais.replaceChildren(...tema.visuais.map((visual) => {
      const b = criar("button", "cartao");
      b.type = "button";
      b.append(criar("canvas"), criar("span", "", visual[0]));
      b.addEventListener("click", () => { aplicarVisual(visual); irPara("editor"); });
      return b;
    }));
    visuais.scrollLeft = 0;
    frases.replaceChildren(...tema.frases.map((frase) => {
      const b = criar("button", "chip", semMarcas(frase[0]));
      b.type = "button";
      b.append(criar("small", "", semMarcas(frase[1])));
      b.addEventListener("click", () => usarFrase(frase));
      return b;
    }));
  };

  opcoes("aba-temas", "Categoria", TEMAS.map((t, i) => [i, t.nome]),
    (i) => estado.tema === i,
    (i) => {
      estado.tema = i;
      mostrarTema();
      sincronizar.forEach((f) => f());
      carregarFontes(lerOpcoes()).then(desenharVisuais);
    });
  el("aba-temas").append(visuais);
  el("aba-texto").append(cartaoDeEdicao("Frases prontas", "toque para usar no seu texto", [frases], false));
  mostrarTema();
  sincronizar.push(() => {
    visuais.querySelectorAll(".cartao").forEach((b, i) => {
      const visual = TEMAS[estado.tema].visuais[i];
      b.classList.toggle("ativo", estado.estilo === estiloDoVisual(visual)
        && JSON.stringify(estado.ajustes) === JSON.stringify(ajustesDoVisual(visual)));
    });
  });
}

// Pares de cores para o degradê do texto.
const DEGRADES = [
  ["Pôr do sol", "#ffb36b,#ff5f9e"], ["Algodão-doce", "#ff9ecb,#9ec5ff"], ["Aurora", "#8ef0d0,#a58bea"],
  ["Ouro rosé", "#f9d29a,#e58aa8"], ["Oceano", "#6cb8ff,#7bf0e0"], ["Fogo", "#ffd84d,#ff5f4d"],
  ["Lavanda", "#d9c2ff,#f9a8d4"], ["Menta", "#b8f2c8,#7bc0ff"],
  ["Pêssego", "#ffd1a8,#ff8fa3"], ["Cereja", "#ff6b81,#a8325e"], ["Céu", "#a6e3ff,#c9a9ff"], ["Limão", "#f4ff7a,#6be585"],
];

function montarDegrades() {
  const caixa = criar("div", "grupo");
  const fila = criar("div", "cores");
  caixa.setAttribute("role", "group");
  caixa.setAttribute("aria-label", "Degradê no texto");
  caixa.append(criar("span", "rotulo", "Degradê no texto"), fila);
  const botao = (valor, nome, texto) => {
    const b = criar("button", texto ? "chip" : "bolinha", texto);
    b.type = "button";
    if (!texto) b.style.background = `linear-gradient(135deg, ${valor.split(",")[0]}, ${valor.split(",")[1]})`;
    b.title = nome;
    b.setAttribute("aria-label", `Degradê: ${nome}`);
    b.addEventListener("click", () => mudar("degrade", valor));
    fila.append(b);
    sincronizar.push(() => {
      b.classList.toggle("ativo", estado.ajustes.degrade === valor);
      b.setAttribute("aria-pressed", estado.ajustes.degrade === valor);
    });
  };
  botao("", "sem degradê", "Sem");
  DEGRADES.forEach(([nome, valor]) => botao(valor, nome));
  el("aba-cor").append(caixa);
  escolha("aba-cor", "Direção do degradê", "anguloDegrade", [[0, "Horizontal"], [90, "Vertical"], [45, "Diagonal"]]);
}

// Junta os controles em cartões com título (cada cartão abre e fecha).
function cartaoDeEdicao(titulo, dica, nos, aberto) {
  const c = document.createElement("details");
  c.className = "edicao";
  c.open = aberto;
  const s = criar("summary");
  s.append(criar("strong", "", titulo), criar("span", "", dica));
  const corpo = criar("div", "edicao-corpo");
  corpo.append(...nos);
  c.append(s, corpo);
  return c;
}

const ICONES_EDICAO = {
  texto: '<path d="M5 6h14M12 6v13M9 19h6"/>',
  foto: '<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
  temas: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  estilos: '<path d="M5 19L12 5l7 14"/><path d="M8 14h8"/>',
  cor: '<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>',
  montar: '<path d="M12 3v18M3 12h18"/><path d="M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
  degrade: '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
  efeito: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  sombra: '<circle cx="12" cy="9" r="5"/><ellipse cx="12" cy="19" rx="7" ry="2"/>',
  contorno: '<rect x="5" y="5" width="14" height="14" rx="4" stroke-dasharray="3 2.5"/>',
  brilho: '<circle cx="12" cy="12" r="3.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M5.6 18.4l2-2M16.4 7.6l2-2"/>',
  fundo: '<rect x="3" y="8" width="18" height="8" rx="2"/>',
  desenhos: '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
  emojis: '<circle cx="12" cy="12" r="8"/><path d="M8.5 14.5c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2"/><path d="M9 10h.01M15 10h.01"/>',
};

// Uma ferramenta por vez: botões com ícone em cima e só os controles da escolhida embaixo.
function ferramentas(secao, defs) {
  const barra = criar("div", "ferramentas");
  barra.setAttribute("role", "tablist");
  const corpos = [], botoes = [];
  const abrir = (n) => {
    botoes.forEach((b, i) => { b.classList.toggle("ativo", i === n); b.setAttribute("aria-selected", i === n); });
    corpos.forEach((c, i) => { c.hidden = i !== n; });
  };
  defs.forEach(([titulo, icone, nos], i) => {
    const b = criar("button", "ferramenta");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.innerHTML = SVG(ICONES_EDICAO[icone]) + `<span>${titulo}</span>`;
    b.addEventListener("click", () => abrir(i));
    barra.append(b);
    botoes.push(b);
    const corpo = criar("div", "ferramenta-corpo");
    corpo.append(...nos);
    corpos.push(corpo);
  });
  el(secao).append(barra, ...corpos);
  abrir(0);
}

function organizarEdicao() {
  const lista = (id) => [...el(id).children];
  const [c0, c1, c2, c3] = lista("aba-cor");
  const e = lista("aba-efeitos");
  el("aba-cor").replaceChildren(
    cartaoDeEdicao("Cor da letra", "frase e linha pequena", [c0, c1], true),
    cartaoDeEdicao("Degradê", "duas cores misturadas", [c2, c3], false));
  el("aba-efeitos").replaceChildren(e[0], e[1],
    cartaoDeEdicao("Sombra", "força e suavidade", [e[2], e[3]], false),
    cartaoDeEdicao("Contorno", "linha em volta da letra", [e[4], e[5]], false),
    cartaoDeEdicao("Brilho neon", "luz em volta da letra", [e[6], e[7]], false));
  const n = lista("aba-enfeites");
  const emojis = lista("aba-emoji");
  el("aba-enfeites").replaceChildren();
  ferramentas("aba-enfeites", [
    ["Desenhos", "desenhos", n.slice(3)], ["Fundo", "fundo", n.slice(0, 3)], ["Emojis", "emojis", emojis]]);
  el("aba-emoji").remove();
  el("aba-estilos").append(cartaoDeEdicao("Combinações, espaço e destaque", "maiúsculas, espaço, palavra de destaque", lista("aba-letra"), false));
  el("aba-letra").remove();
}

// Combinações prontas: letra grande + letra da linha pequena, como nas inspirações.
const COMBINACOES = [
  ["Pincel + serifada", "Pincelada", { fontePequena: "Gravura", espaco2: 45, maiusc2: true }],
  ["Revista", "Moda", { fontePequena: "Limpa", espaco2: 50, maiusc2: true }],
  ["Fina e elegante", "Italiana", { fontePequena: "Sereno", espaco1: 12, maiusc1: true, espaco2: 40, maiusc2: true }],
  ["Pincel + grossa", "Pincel largo", { fontePequena: "Atual", espaco2: 20, maiusc2: true }],
  ["Caneta e papel", "Caneta", { fontePequena: "Rabiscada", cor: "#ffffff" }],
  ["Capa de revista", "Capa", { fontePequena: "Gravura", espaco2: 45, maiusc2: true }],
  ["Balão e bilhete", "Balão", { fontePequena: "Bilhete" }],
  ["Retrô de cinema", "Cinema", { fontePequena: "Gravura", espaco2: 40, maiusc2: true }],
  ["Letras abertas", "Gravura", { espaco1: 30, maiusc1: true, fontePequena: "Sereno", espaco2: 30 }],
];
const LETRAS_DE_DESTAQUE = ["Floreio", "Pedra", "Tinta fina", "Altinha", "Garatuja", "Vitrine", "Sábado", "Balão",
  "Pincelada", "Assinatura retrô", "Passarela", "Capa", "Cadernão", "Rascunho"];
const LETRAS_DA_PEQUENA = ["Dançante", "Docinho", "Bilhete", "Sofisticada", "Moda", "Chique", "Suave", "Atual",
  "Limpa", "Sereno", "Gravura", "Caneta", "Rabiscada"];

function montarLetra() {
  const secao = document.createElement("section");
  secao.id = "aba-letra";
  secao.hidden = true;
  el("aba-montar").after(secao);
  opcoes("aba-letra", "Combinações prontas", COMBINACOES.map(([nome], i) => [i, nome]), () => false, (i) => {
    const [, estilo, extra] = COMBINACOES[i];
    estado.ajustes = { ...estado.ajustes, modelo: null, espaco1: 0, espaco2: 0, maiusc1: false, maiusc2: false, fontePequena: "", ...extra };
    escolherEstilo(ESTILOS.findIndex((e) => e.nome === estilo));
  });
  deslizante("aba-letra", "Espaço entre letras (grande)", "espaco1", 0, 100);
  escolha("aba-letra", "Frase grande", "maiusc1", [[false, "Normal"], [true, "MAIÚSCULAS"]]);
  deslizante("aba-letra", "Espaço entre letras (pequena)", "espaco2", 0, 100);
  escolha("aba-letra", "Linha pequena", "maiusc2", [[false, "Normal"], [true, "MAIÚSCULAS"]]);
  escolha("aba-letra", "Letra da linha pequena", "fontePequena", [["", "Padrão"], ...LETRAS_DA_PEQUENA.map((n) => [n, n])]);
  escolha("aba-letra", "Palavra entre *asteriscos* (frase grande)", "destaqueFonte",
    [["", "Negrito"], ...LETRAS_DE_DESTAQUE.map((n) => [n, n])]);
  deslizante("aba-letra", "Tamanho da palavra de destaque", "destaqueTam", 60, 220);
}

function montarControles() {
  opcoes("aba-texto", "Montagens prontas", MONTAGENS.map(([nome], i) => [i, nome]),
    (i) => JSON.stringify(estado.ajustes) === JSON.stringify(comMontagem(i)),
    (i) => {
      estado.ajustes = comMontagem(i);
      animarPrevia();
      sincronizar.forEach((f) => f());
      atualizar();
    });

  paleta("aba-cor", "Frase principal", "cor");
  paleta("aba-cor", "Linha pequena", "cor2", "Igual");
  montarDegrades();

  escolha("aba-montar", "Linha pequena", "arranjo",
    [["abaixo", "Abaixo"], ["encaixada", "Encaixada"], ["acima", "Acima"]]);
  escolha("aba-montar", "Alinhamento", "alinhar",
    [["esquerda", "Esquerda"], ["centro", "Centro"], ["direita", "Direita"]]);
  deslizante("aba-montar", "Tamanho principal", "tam1", 50, 160);
  deslizante("aba-montar", "Tamanho pequena", "tam2", 50, 200);
  deslizante("aba-montar", "Espaço", "vao", -50, 60);
  deslizante("aba-montar", "Empurrar pequena", "desloc", -50, 50);
  deslizante("aba-montar", "Girar", "giro", -30, 30);
  deslizante("aba-montar", "Curvar o texto", "curva", -100, 100);
  montarLetra();

  escolha("aba-efeitos", "Efeito na letra", "efeito", [["nenhum", "Nenhum"], ["relevo", "Relevo 3D"], ["longa", "Sombra longa"], ["adesivo", "Adesivo"], ["eco", "Eco"], ["ouro", "Ouro"], ["prata", "Prata"], ["rose", "Ouro rosé"], ["recorte", "Recorte torto"]]);
  deslizante("aba-efeitos", "Estrelinhas de brilho", "estrelas", 0, 100);
  deslizante("aba-efeitos", "Sombra: força", "forca", 0, 100);
  deslizante("aba-efeitos", "Sombra: desfoque", "desfoque", 0, 100);
  deslizante("aba-efeitos", "Contorno", "contorno", 0, 100);
  paleta("aba-efeitos", "Cor do contorno", "corContorno");
  deslizante("aba-efeitos", "Brilho", "brilho", 0, 100);
  paleta("aba-efeitos", "Cor do brilho", "corBrilho");

  escolha("aba-enfeites", "Atrás do texto", "etiqueta",
    [["nenhuma", "Nada"], ["faixa", "Faixa"], ["balao", "Balão"], ["fita", "Fita"],
     ["pilula", "Pílula"], ["vidro", "Vidro + alfinete"], ["circulo", "Círculo"], ["papel", "Papel com fita"]]);
  escolha("aba-enfeites", "Em qual linha", "etiquetaOnde",
    [["1", "Principal"], ["2", "Pequena"], ["ambas", "As duas"]]);
  paleta("aba-enfeites", "Cor do fundo", "corEtiqueta");
  opcoes("aba-enfeites", "Enfeites (pode marcar vários)",
    [["coracoes", "Corações"], ["brilhos", "Brilhos"], ["sublinhado", "Sublinhado"], ["tracinhos", "Tracinhos"],
     ["sol", "Sol"], ["carinha", "Carinha"], ["amor", "Coração com raios"],
     ["aviao", "Avião"], ["malas", "Mala"], ["estrelas", "Estrelas"], ["rabisco", "Rabisco"],
     ["cupcake", "Cupcake"], ["cafe", "Café"], ["sacola", "Sacola"], ["preco", "Preço"],
     ["oval", "Oval à mão"], ["estrelao", "Estrela grande"], ["onda", "Risco ondulado"], ["seta", "Seta"],
     ["camera", "Câmera"], ["novelo", "Novelo"], ["floreio", "Floreio com coração"], ["bolinha", "Bolinha antes"],
     ["coracaoAntes", "Coração antes"]],
    (v) => estado.ajustes.enfeites.includes(v),
    (v) => {
      const lista = estado.ajustes.enfeites;
      mudar("enfeites", lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v]);
    });

  montarEmojis();
  montarTemas();
  organizarEdicao();

  sincronizar.forEach((f) => f());

  montarNavegacao();
}

// ---------- telas e ferramentas ----------

// Quatro telas: início, modelos, editor e salvar. No editor, uma ferramenta abre por vez.
const TELAS = { inicio: "telaInicio", modelos: "telaModelos", editor: "telaEditor", salvar: "telaSalvar" };
const FERRAMENTAS_DO_EDITOR = [
  ["texto", "Texto", "texto", ["aba-texto"]],
  ["letra", "Letra", "estilos", ["aba-estilos"]],
  ["cor", "Cor", "cor", ["aba-cor"]],
  ["efeitos", "Efeitos", "efeito", ["aba-efeitos"]],
  ["enfeites", "Enfeites", "desenhos", ["aba-enfeites"]],
  ["posicao", "Posição", "montar", ["aba-montar"]],
  ["foto", "Foto", "foto", ["aba-foto"]],
];
let ferramentaAberta = null;

function irPara(tela) {
  for (const [nome, id] of Object.entries(TELAS)) el(id).hidden = nome !== tela;
  el("app").dataset.tela = tela;
  if (tela !== "editor") fecharFolha();
  window.scrollTo(0, 0);
  if (tela === "modelos") {
    el("fraseRapida").value = estado.textoMexido ? el("linha1").value.replace(/\n/g, " ") : "";
    carregarFontes(lerOpcoes()).then(desenharVisuais);
  }
  if (tela === "editor") atualizar();
  if (tela === "salvar") redesenharSalvos();
}

function abrirFerramenta(id) {
  if (ferramentaAberta === id) { fecharFolha(); return; }
  const def = FERRAMENTAS_DO_EDITOR.find((f) => f[0] === id);
  ferramentaAberta = id;
  for (const f of FERRAMENTAS_DO_EDITOR) for (const s of f[3]) el(s).hidden = f[0] !== id;
  el("folhaTitulo").textContent = def[1];
  el("folha").hidden = false;
  el("painel").scrollTop = 0;
  document.querySelectorAll("#barraFerramentas .ferramenta").forEach((b) => {
    b.classList.toggle("ativo", b.dataset.ferramenta === id);
    b.setAttribute("aria-selected", b.dataset.ferramenta === id);
  });
  sincronizar.forEach((f) => f());
  desenharCartoes();
}

function fecharFolha() {
  ferramentaAberta = null;
  el("folha").hidden = true;
  document.querySelectorAll("#barraFerramentas .ferramenta").forEach((b) => {
    b.classList.remove("ativo");
    b.setAttribute("aria-selected", "false");
  });
}

// Chamada quando uma foto é aberta: vai escolher o modelo ou abre a aba da foto.
function aoAbrirFoto() {
  if (el("app").dataset.tela === "inicio") irPara("modelos");
  else { irPara("editor"); abrirFerramenta("foto"); }
}

function montarNavegacao() {
  const barra = el("barraFerramentas");
  for (const [id, nome, icone] of FERRAMENTAS_DO_EDITOR) {
    const b = criar("button", "ferramenta");
    b.type = "button";
    b.dataset.ferramenta = id;
    b.setAttribute("role", "tab");
    b.innerHTML = SVG(ICONES_EDICAO[icone]) + `<span>${nome}</span>`;
    b.addEventListener("click", () => abrirFerramenta(id));
    barra.append(b);
  }
  el("folhaFechar").addEventListener("click", fecharFolha);

  el("inicioFigurinha").addEventListener("click", () => { if (foto) tirarFoto(); irPara("modelos"); });
  el("inicioFoto").addEventListener("click", () => el("arquivoDaFoto").click());
  el("modelosVoltar").addEventListener("click", () => irPara("inicio"));
  el("modelosPular").addEventListener("click", () => irPara("editor"));
  el("editorModelos").addEventListener("click", () => irPara("modelos"));
  el("editorSalvar").addEventListener("click", () => irPara("salvar"));
  el("salvarVoltar").addEventListener("click", () => irPara("editor"));
  el("inicioContinuar").addEventListener("click", () => irPara("editor"));

  el("fraseRapida").addEventListener("input", () => {
    estado.textoMexido = true;
    el("linha1").value = el("fraseRapida").value;
    atualizar();
  });
  const ultimo = arrumarItem(lerGuardado(CHAVES.atual, null));
  el("inicioContinuar").hidden = !(ultimo && temConteudo(ultimo));
  for (const id of ["aba-texto", "aba-estilos", "aba-cor", "aba-efeitos", "aba-enfeites", "aba-montar", "aba-foto"]) el(id).hidden = true;
}

function montarTela() {
  montarFoto();
  montarControles();
  montarSalvos();
  montarExtras();
  montarFormatos();
  montarModoEscuro();

  ESTILOS.forEach((estilo, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cartao" + (i === estado.estilo ? " ativo" : "");
    const nome = document.createElement("span");
    nome.textContent = estilo.nome;
    b.append(document.createElement("canvas"), nome);
    b.addEventListener("click", () => {
      estado.estilo = i;
      estado.ajustes.modelo = null;
      document.querySelectorAll("#estilos .cartao").forEach((c) => c.classList.toggle("ativo", c === b));
      sincronizar.forEach((f) => f());
      animarPrevia();
      atualizar();
    });
    el("estilos").append(b);
  });

  for (const [grupo, nome] of GRUPOS) {
    const b = criar("button", "chip", nome);
    b.type = "button";
    b.dataset.grupo = grupo;
    b.addEventListener("click", () => { filtrar(grupo); desenharCartoes(); });
    el("filtros").append(b);
  }
  filtrar(estado.grupo);

  // a frase principal aceita uma quebra só (duas linhas)
  el("linha1").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && el("linha1").value.includes("\n")) e.preventDefault();
  });
  el("botaoNegrito").addEventListener("click", () => {
    const t = el("linha1");
    const a = t.selectionStart, b = t.selectionEnd;
    const sel = t.value.slice(a, b);
    if (!sel.trim()) { avisar("Selecione uma palavra da frase e toque em Negrito."); return; }
    t.value = t.value.slice(0, a) + (sel.includes("*")
      ? sel.replaceAll("*", "")
      : sel.split("\n").map((p) => (p.trim() ? p.replace(/^(\s*)(.*?)(\s*)$/, "$1*$2*$3") : p)).join("\n")) + t.value.slice(b);
    t.focus();
    atualizar();
  });
  el("botaoQuebra").addEventListener("click", () => {
    const t = el("linha1");
    if (t.value.includes("\n")) { avisar("A frase já tem duas linhas."); return; }
    const a = t.selectionStart;
    t.value = t.value.slice(0, a) + "\n" + t.value.slice(a);
    t.focus();
    t.setSelectionRange(a + 1, a + 1);
    atualizar();
  });
  el("linha1").addEventListener("input", () => { estado.textoMexido = true; atualizar(); });
  el("linha2").addEventListener("input", () => { estado.textoMexido = true; atualizar(); });

  document.querySelectorAll("[data-fundo]").forEach((b) => {
    b.addEventListener("click", () => {
      el("palco").className = `palco ${b.dataset.fundo}`; // a foto, se houver, continua por cima
      document.querySelectorAll("[data-fundo]").forEach((o) => o.classList.toggle("ativo", o === b));
    });
  });
}

montarTela();
continuarDeOndeParou();
estado.textoMexido = false; // o texto guardado não conta: os modelos mostram as próprias frases
atualizar();
setTimeout(() => el("abertura")?.remove(), 950);
