// Temas: cada um tem 8 visuais prontos e 8 frases para editar.
// Para trocar ou criar frases, é só mexer nas listas abaixo: ["linha grande", "linha pequena"].
// Cada visual: ["nome", "nome do estilo de letra", { ajustes }].
// Só o tema Blogueira tem os visuais escritos aqui; os outros são montados mais abaixo (PERFIS).

const TEMAS = [
  {
    nome: "Treino e dia a dia",
    frases: [
      ["Treino pago","e a preguiça perdeu"],
      ["Bora suar","só mais uma série"],
      ["Foco total","um dia de cada vez"],
      ["Missão cumprida","hoje eu fui!"],
      ["Bom dia","com o pé direito"],
      ["Rotina em dia","devagar também vale"],
      ["Partiu academia","sem desculpa hoje"],
      ["Sextou","com disposição"],
    ],
  },
  {
    nome: "Lojas e achadinhos",
    frases: [
      ["Chegou novidade","vem ver de perto"],
      ["Olha esse preço","só até domingo"],
      ["Meu xodó","testado e aprovado"],
      ["Voltou!","o queridinho está aqui"],
      ["Corre aqui","últimas unidades"],
      ["Pedido pronto","embalado com carinho"],
      ["Link na bio","é só tocar"],
      ["Promoção","da semana inteira"],
    ],
  },
  {
    nome: "Café, doces e comida",
    frases: [
      ["Cafezinho","pra começar bem"],
      ["Saiu do forno","e o cheiro tá demais"],
      ["Hora do doce","eu mereço"],
      ["Almoço de hoje","simples e gostoso"],
      ["Feito em casa","com muito capricho"],
      ["Que delícia","quer um pedaço?"],
      ["Pausa boa","volto já já"],
      ["Fim de semana","tem sobremesa"],
    ],
  },
  {
    nome: "Beleza e moda",
    frases: [
      ["Look do dia","simples e arrumadinho"],
      ["Me arrumando","vem comigo"],
      ["Autoestima","em dia"],
      ["Peça nova","amei demais"],
      ["Skincare","meu momento"],
      ["Tudo pronto","pra sair"],
      ["Menos é mais","e fica lindo"],
      ["Detalhes","que fazem diferença"],
    ],
  },
  {
    nome: "Unhas e cílios",
    frases: [
      ["Unhas feitas","semana salva"],
      ["Agenda aberta","chama pra marcar"],
      ["Antes e depois","olha a diferença"],
      ["Cílios novos","olhar de outro nível"],
      ["Cor da semana","qual você escolhe?"],
      ["Manutenção","em dia"],
      ["Resultado","ficou um sonho"],
      ["Último horário","quem vem?"],
    ],
  },
  {
    nome: "Maternidade",
    frases: [
      ["Meu mundinho","cabe num abraço"],
      ["Soneca","silêncio, por favor"],
      ["Descobertas","um dia de cada vez"],
      ["Mãe real","café frio e amor quente"],
      ["Cresceu tanto","para o tempo!"],
      ["Passeio","do nosso jeitinho"],
      ["Primeira vez","pra guardar sempre"],
      ["Hora do banho","festa garantida"],
    ],
  },
  {
    nome: "Casa",
    frases: [
      ["Lar doce lar","meu cantinho"],
      ["Faxina feita","agora eu descanso"],
      ["Casa cheirosa","a melhor sensação"],
      ["Mão na massa","hoje tem organização"],
      ["Roupa lavada","vitória do dia"],
      ["Cantinho novo","amei o resultado"],
      ["Domingo","de pijama"],
      ["Plantinhas","regadas e felizes"],
    ],
  },
  {
    nome: "Blogueira",
    visuais: [
      ["Bom dia","Bolhas",{"etiqueta":"pilula","corEtiqueta":"#ffffff","vao":8}],
      ["Praia","Pincelada",{"etiqueta":"vidro","corEtiqueta":"#ffffff","enfeites":["sol"],"vao":8}],
      ["Nosso dia","Pincel fino",{"arranjo":"acima","enfeites":["amor"],"tam2":90,"vao":10}],
      ["Pausa","Tinta",{"etiqueta":"circulo","corEtiqueta":"#ffffff","enfeites":["carinha"],"vao":12}],
      ["Cinema","Balão",{"alinhar":"esquerda","emojis":["🍿"],"emojiPos":"depois"}],
      ["Leve","Balão",{"enfeites":["carinha","coracoes"],"vao":6}],
      ["Verão","Bolhas",{"cor":"#ffd84d","cor2":"#ffffff","enfeites":["sol"],"vao":8}],
      ["Look","Pincel largo",{"etiqueta":"pilula","corEtiqueta":"#f4a6b8","enfeites":["brilhos"],"vao":8}],
      ["Neon","Bolhas",{"forca":0,"brilho":60,"corBrilho":"#ff5fa2","vao":8}],
      ["Pôr do sol","Pincelada",{"degrade":"#ffd36b,#ff5f9e","anguloDegrade":90,"vao":8}],
      ["Algodão-doce","Bolhas",{"degrade":"#ff9ecb,#9ec5ff","anguloDegrade":0,"vao":8}],
      ["Viagem","Pincel largo",{"etiqueta":"vidro","corEtiqueta":"#16161a","emojis":["✈️"],"emojiPos":"acima","vao":8}],
    ],
    frases: [
      ["Hoje eu *acordei*\nbem disposta","bora fazer acontecer"],
      ["Esse céu.\nEssa *paz*.","gratidão"],
      ["Dia de *sol*,\ncabelo ao vento","praia garantida"],
      ["Nosso *dia* 10","feliz mês da gente"],
      ["Pausa pra respirar\ne *recomeçar*","um dia de cada vez"],
      ["Sessão *cinema*\nem casa","pipoca e edredom"],
      ["Look de *hoje*\nsimples e leve","do meu jeitinho"],
      ["Sexta-feira\nchegou *chegando*","agora é só alegria"],
      ["Mala pronta,\n*bora* viajar","destino: descansar"],
      ["Domingo\nde *nada*","e tá tudo bem"],
    ],
  },
  {
    nome: "Bom dia e boa noite",
    frases: [
      ["Bom dia,\n*princesa*","o dia é seu"],
      ["Café quentinho\ne *alma* leve","bom dia"],
      ["Boa noite,\n*sonhos* lindos","descanse bem"],
      ["Segunda-feira\ncom *calma*","um passo de cada vez"],
      ["Hoje eu *agradeço*","por tudo que tenho"],
      ["Domingo é dia\nde *preguiça*","e tá tudo certo"],
      ["Sextou com\n*gosto* de festa","bora comemorar"],
      ["Acordei *grata*","e pronta pra brilhar"],
    ],
  },
  {
    nome: "Amor e casal",
    frases: [
      ["Te amo *hoje*\ne sempre","meu bem"],
      ["Meu *lugar*\nfavorito é você","com amor"],
      ["Mais um *mês*\nao seu lado","feliz mês da gente"],
      ["Saudade *demais*\nde você","volta logo"],
      ["Date *perfeito*\ncom a pessoa certa","noite especial"],
      ["Feliz *aniversário*\nde namoro","te escolheria sempre"],
      ["Você é meu\n*sempre*","e pra sempre"],
      ["Amar é *simples*\ncom você","meu coração"],
    ],
  },
  {
    nome: "Viagem e praia",
    frases: [
      ["Pé na *areia*\ne alma leve","praia é vida"],
      ["Férias *chegaram*\nfinalmente","modo descanso"],
      ["Verão em *todo*\nlugar","protetor e sorriso"],
      ["O *mar*\nme chamou","e eu fui"],
      ["Mala *pronta*\ncoração aberto","bora viajar"],
      ["Roteiro do *dia*\npraia e pôr do sol","sem pressa"],
      ["Esse *pôr do sol*\nnão tem preço","gratidão"],
      ["Nova *aventura*\ncomeçando","vem comigo"],
    ],
  },
  {
    nome: "Frases e inspiração",
    frases: [
      ["Acredite no\n*seu* tempo","tudo floresce"],
      ["Respira e *recomeça*\nde novo","você consegue"],
      ["Um dia *bom*\ncomeça com você","comece agora"],
      ["Sonhe *grande*\ne comece pequeno","hoje"],
      ["Seja a *luz*\nque você procura","brilhe"],
      ["Foco na *meta*\ne fé no caminho","sem desistir"],
      ["Tudo *passa*\ne você fica mais forte","confie"],
      ["Você é *capaz*\nde coisas lindas","acredite"],
    ],
  },
  {
    nome: "Promoção e vendas",
    frases: [
      ["*Promoção*\nsó até hoje","aproveite"],
      ["Chegou a *novidade*\nque você esperava","confira"],
      ["Últimas *unidades*\ncorre que acaba","garanta a sua"],
      ["Frete *grátis*\nem todo o site","só hoje"],
      ["Use o *cupom*\ne ganhe desconto","link na bio"],
      ["Coleção *nova*\ndisponível agora","vem ver"],
      ["Peça pelo *direct*\nentrega rápida","chama a gente"],
      ["*Black* da loja\npreços imbatíveis","só hoje"],
    ],
  },
  {
    nome: "Viagem (cursiva)",
    frases: [
      ["Bora viajar\n*sem* pressa","o mundo espera"],
      ["Malas *prontas*\ncoração aberto","destino: felicidade"],
      ["Rumo ao *destino*\nque me faz bem","vem comigo"],
      ["Férias *chegaram*\nfinalmente","modo descanso"],
      ["Diário de *viagem*\ndia 1","memórias do caminho"],
      ["Check-in *feito*\nbora aproveitar","vida boa"],
      ["Pôr do sol\nem *qualquer* lugar","gratidão"],
      ["Viajar é *colecionar*\nmomentos","sempre"],
    ],
  },
  {
    nome: "Loja (editorial)",
    frases: [
      ["*Promoção*\nimperdível","só esta semana"],
      ["Novas *peças*\nchegando","confira"],
      ["Chegou *tudo*\nque você queria","vem ver"],
      ["Coleção *nova*\ndisponível agora","peças limitadas"],
      ["Look do *dia*\nsimples e elegante","do meu jeito"],
      ["Preço *especial*\nsó hoje","garanta a sua"],
      ["Sua *sacola*\ncheia de estilo","compre agora"],
      ["*Liquida*\nde verão","descontos de verdade"],
    ],
  },
  {
    nome: "Comida e doces",
    frases: [
      ["Humm, *que* delícia\nfeito com carinho","encomende"],
      ["Café *quentinho*\ne pão na chapa","bom dia"],
      ["Bolo de *pote*\nsabor chocolate","peça o seu"],
      ["Cardápio *do dia*\nconfira","hoje tem"],
      ["Doce *tentação*\npara adoçar o dia","vem provar"],
      ["Peça já o *seu*\nentrega rápida","chama no direct"],
      ["*Delivery* aberto\naté às 22h","faça seu pedido"],
      ["Feito à *mão*\ncom amor","sabor de casa"],
    ],
  },
  {
    nome: "Editorial terra",
    frases: [
      ["O *futuro*\nchegou","e agora"],
      ["Um dia de *cada*\nvez","com calma"],
      ["Fotos *do dia*\nmemórias soltas","domingo"],
      ["Tudo *no seu*\ntempo","respire"],
      ["Há *futuros*\nmeus escondidos","além do hoje"],
      ["Cartas *de amor*\npara mim","com carinho"],
      ["Pausa *longa*\ncafé e silêncio","bom dia"],
      ["Toda marca\nnasce de um *porquê*","e o seu?"],
    ],
  },
  {
    nome: "Premium",
    frases: [
      ["Feito com *amor*","pra você"],
      ["Bom dia,\n*princesa*","o dia é seu"],
      ["Você é\n*luz*","brilhe sempre"],
      ["Hoje é\n*meu* dia","sem pressa"],
      ["Promoção\nde *hoje*","aproveite"],
      ["Sexta\n*linda*","bora comemorar"],
    ],
  },
];

// ---------- Visuais com identidade própria ----------
// Cada tema tem paleta (a, b, claro, escuro), letras, emojis e enfeites próprios.
// Os visuais de cada tema são montados com "receitas" (neon, faixa, metal...), uma diferente em cada visual.
const contraste = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum > 150 ? "#16161a" : "#ffffff";
};

const RECEITAS = {
  "Clara": (p) => ({ cor: p.claro, cor2: p.claro, forca: 30, desfoque: 60 }),
  "Sombra suave": (p) => ({ cor: p.claro, cor2: p.a, forca: 35, desfoque: 70 }),
  "Tom sobre tom": (p) => ({ cor: p.a, cor2: p.claro, forca: 25, desfoque: 60 }),
  "Cartão": (p) => ({ etiqueta: "pilula", corEtiqueta: p.claro, cor: p.claro, cor2: p.escuro, vao: 8 }),
  "Neon": (p) => ({ cor: p.claro, cor2: p.a, forca: 0, brilho: 75, corBrilho: p.a }),
  "Faixa": (p, e) => ({ etiqueta: "faixa", corEtiqueta: p.a, cor2: contraste(p.a), vao: 4, emojis: [e[0]], emojiPos: "acima" }),
  "Adesivo": (p) => ({ efeito: "adesivo", cor: p.escuro, corContorno: p.claro, cor2: p.claro }),
  "Degradê": (p) => ({ degrade: p.a + "," + p.b, anguloDegrade: 90, cor2: p.claro }),
  "Degradê diagonal": (p, e) => ({ degrade: p.b + "," + p.a, anguloDegrade: 45, estrelas: 50, emojis: [e[1]], emojiPos: "depois" }),
  "Ouro": (p) => ({ efeito: "ouro", enfeites: ["brilhos"], cor2: "#f7e7b0" }),
  "Prata": (p) => ({ efeito: "prata", cor2: "#e6ebf2" }),
  "Ouro rosé": (p) => ({ efeito: "rose", enfeites: ["brilhos"], cor2: "#ffd6cc" }),
  "Balão": (p, e) => ({ etiqueta: "balao", corEtiqueta: p.claro, cor2: p.escuro, vao: 6, emojis: [e[1]], emojiPos: "depois" }),
  "Relevo": (p) => ({ efeito: "relevo", cor: p.a, cor2: p.claro }),
  "Sombra longa": (p) => ({ efeito: "longa", cor: p.claro, cor2: p.a }),
  "Enfeitada": (p, e, f) => ({ enfeites: [f[0], f[1]], cor2: p.a }),
  "Contorno": (p) => ({ contorno: 55, forca: 40, cor: p.a, corContorno: p.escuro, cor2: p.claro }),
  "Encaixada": (p, e) => ({ arranjo: "encaixada", vao: 14, giro: -4, cor2: p.a, emojis: [e[2]], emojiPos: "antes" }),
  "Vidro": (p, e) => ({ etiqueta: "vidro", corEtiqueta: "#16161a", cor2: p.claro, emojis: [e[3]], emojiPos: "acima", vao: 8 }),
  "Pílula": (p) => ({ etiqueta: "pilula", corEtiqueta: p.b, cor2: contraste(p.b), vao: 8 }),
  "Fita": (p, e) => ({ etiqueta: "fita", corEtiqueta: p.a, cor2: contraste(p.a), emojis: [e[4]], emojiPos: "acima" }),
  "Círculo": (p) => ({ etiqueta: "circulo", corEtiqueta: p.a, cor2: p.claro, vao: 10 }),
  "Estrelas": (p) => ({ estrelas: 70, degrade: p.a + "," + p.claro, brilho: 35, corBrilho: p.a, cor2: p.claro }),
  "À esquerda": (p, e, f) => ({ alinhar: "esquerda", cor: p.claro, cor2: p.a, tam2: 110, enfeites: [f[2]] }),
  "Emojis": (p, e) => ({ emojis: [e[0], e[2]], emojiPos: "antes", cor2: p.a }),
  "Giro": (p, e, f) => ({ giro: -6, cor: p.b, cor2: p.claro, enfeites: [f[3]], emojis: [e[5]], emojiPos: "depois" }),
};

// letras: 8 estilos | receitas: 8 receitas | e: emojis | f: enfeites
const PERFIS = {
  "Treino e dia a dia": { a: "#a9bd8a", b: "#d9a07a", claro: "#ffffff", escuro: "#111111",
    letras: ["Sábado", "Altinha", "Garatuja", "Gordinha", "Estampa", "Protesto", "Giz seco", "Bloco"],
    receitas: ["Neon", "Faixa", "Relevo", "Contorno", "Sombra longa", "Adesivo", "Círculo", "Degradê diagonal"],
    e: ["💪", "🔥", "⚡", "🏆", "👟", "💦"], f: ["tracinhos", "brilhos", "sublinhado", "estrelas"] },
  "Lojas e achadinhos": { a: "#e5484d", b: "#ffd84d", claro: "#ffffff", escuro: "#16161a",
    letras: ["Vitrine", "Sábado", "Capa", "Floreio", "Fórum", "Editorial", "Balão", "Charme"],
    receitas: ["Fita", "Balão", "Faixa", "Adesivo", "Pílula", "Vidro", "Enfeitada", "À esquerda"],
    e: ["🛍️", "🏷️", "✨", "🎁", "💸", "👇"], f: ["sacola", "preco", "estrelas", "tracinhos"] },
  "Café, doces e comida": { a: "#c27c4a", b: "#f2c9a0", claro: "#fff3e0", escuro: "#4a2c1a",
    letras: ["Cadernão", "Assinatura retrô", "Balão", "Pincelada", "Bilhetinho", "Charme", "Vintage", "Caneta fina"],
    receitas: ["Balão", "Enfeitada", "Adesivo", "Degradê", "Pílula", "Giro", "Sombra longa", "Encaixada"],
    e: ["☕", "🍰", "🧁", "🍓", "🥐", "🍩"], f: ["cafe", "cupcake", "coracoes", "sol"] },
  "Beleza e moda": { a: "#e8a0b4", b: "#d9a441", claro: "#fff0f3", escuro: "#5a2a3a",
    letras: ["Passarela", "Floreio", "Charme", "Vitrine", "Tinta fina", "Luxo", "Italiana", "Pedra"],
    receitas: ["Ouro rosé", "Encaixada", "Degradê", "Vidro", "Ouro", "Estrelas", "Enfeitada", "Neon"],
    e: ["💄", "✨", "👗", "💋", "👠", "🌸"], f: ["brilhos", "coracoes", "estrelas", "sublinhado"] },
  "Unhas e cílios": { a: "#ff7eb6", b: "#b79cf2", claro: "#ffffff", escuro: "#3b1f4a",
    letras: ["Tinta fina", "Pedra", "Floreio", "Pincel fino", "Assinatura", "Romântico", "Passarela", "Charme"],
    receitas: ["Estrelas", "Degradê diagonal", "Ouro rosé", "Neon", "Balão", "Prata", "Encaixada", "Pílula"],
    e: ["💅", "✨", "🦋", "💖", "🌸", "💎"], f: ["brilhos", "estrelas", "coracoes", "rabisco"] },
  "Maternidade": { a: "#9fd0f5", b: "#ffc4d6", claro: "#ffffff", escuro: "#4a5d78",
    letras: ["Caneta fina", "Pedra", "Cadernão", "Bolhas", "Rascunho", "Romântico", "Balão", "Tinta"],
    receitas: ["Pílula", "Degradê", "Balão", "Enfeitada", "Estrelas", "Giro", "Adesivo", "Encaixada"],
    e: ["🤍", "👶", "🍼", "🧸", "🌙", "⭐"], f: ["coracoes", "estrelas", "sol", "carinha"] },
  "Casa": { a: "#8fa98a", b: "#d8c3a5", claro: "#f7f1e8", escuro: "#3b4a3a",
    letras: ["Fórum", "Capa", "Caderno", "Gravura", "Traço solto", "Bilhete", "Vitrine", "Bilhetinho"],
    receitas: ["Vidro", "À esquerda", "Pílula", "Enfeitada", "Adesivo", "Contorno", "Fita", "Círculo"],
    e: ["🏡", "🪴", "🛋️", "🧺", "🕯️", "☕"], f: ["sublinhado", "tracinhos", "sol", "coracoes"] },
  "Bom dia e boa noite": { a: "#ffb84d", b: "#7b6ff0", claro: "#fff9e6", escuro: "#1f2250",
    letras: ["Floreio", "Altinha", "Pedra", "Pincelada", "Tinta fina", "Cadernão", "Assinatura retrô", "Rascunho"],
    receitas: ["Degradê", "Neon", "Pílula", "Estrelas", "Enfeitada", "Balão", "Giro", "Sombra longa"],
    e: ["☀️", "🌙", "☕", "⭐", "🌈", "💤"], f: ["sol", "estrelas", "brilhos", "coracoes"] },
  "Amor e casal": { a: "#ff3d6e", b: "#ffb3c7", claro: "#fff0f4", escuro: "#6b0f2e",
    letras: ["Floreio", "Assinatura", "Pedra", "Tinta fina", "Romântico", "Charme", "Bilhetinho", "Caneta"],
    receitas: ["Neon", "Degradê", "Relevo", "Encaixada", "Estrelas", "Balão", "Enfeitada", "Giro"],
    e: ["❤️", "💌", "🌹", "💕", "🥰", "💍"], f: ["amor", "coracoes", "brilhos", "sublinhado"] },
  "Viagem e praia": { a: "#19c3d6", b: "#ff7f6e", claro: "#ffffff", escuro: "#0b3a4a",
    letras: ["Altinha", "Pincelada", "Garatuja", "Sábado", "Rascunho", "Cinema", "Traço solto", "Pincel largo"],
    receitas: ["Faixa", "Degradê", "Adesivo", "Vidro", "Sombra longa", "Giro", "Enfeitada", "Pílula"],
    e: ["🌴", "🐚", "☀️", "✈️", "🧳", "🌊"], f: ["aviao", "malas", "sol", "tracinhos"] },
  "Frases e inspiração": { a: "#d4a5ff", b: "#ffe29a", claro: "#ffffff", escuro: "#25213a",
    letras: ["Vitrine", "Rascunho", "Tinta fina", "Caneta fina", "Sábado", "Floreio", "Gravura", "Traço solto"],
    receitas: ["À esquerda", "Contorno", "Degradê", "Neon", "Sombra longa", "Encaixada", "Prata", "Enfeitada"],
    e: ["✨", "🌟", "🦋", "🌿", "🔥", "🕊️"], f: ["sublinhado", "rabisco", "estrelas", "tracinhos"] },
  "Promoção e vendas": { a: "#ff2d55", b: "#ffe600", claro: "#ffffff", escuro: "#111111",
    letras: ["Bloco", "Gordinha", "Moda forte", "Bolhão", "Sombra 3D", "Teatro", "Neon antigo", "Cinema"],
    receitas: ["Faixa", "Sombra longa", "Adesivo", "Círculo", "Fita", "Contorno", "Relevo", "Pílula"],
    e: ["🔥", "🚚", "💸", "👇", "❗", "🛒"], f: ["preco", "sacola", "estrelas", "tracinhos"] },
  "Viagem (cursiva)": { a: "#f4b183", b: "#7fd1ae", claro: "#fffaf0", escuro: "#5b3a29",
    letras: ["Floreio", "Pedra", "Assinatura retrô", "Tinta fina", "Caneta fina", "Italiana", "Pincel fino", "Romântico"],
    receitas: ["Enfeitada", "Giro", "Vidro", "Degradê", "Encaixada", "Ouro rosé", "Pílula", "Balão"],
    e: ["✈️", "🧳", "🌅", "🗺️", "🌍", "📸"], f: ["aviao", "malas", "estrelas", "rabisco"] },
  "Loja (editorial)": { a: "#b08968", b: "#e6ccb2", claro: "#f5efe6", escuro: "#2b2118",
    letras: ["Vitrine", "Fórum", "Sábado", "Gravura", "Italiana", "Estampa", "Passarela", "Sofisticada"],
    receitas: ["À esquerda", "Vidro", "Prata", "Fita", "Contorno", "Círculo", "Ouro", "Pílula"],
    e: ["🤍", "✨", "🛍️", "🕊️", "🌿", "🖤"], f: ["sublinhado", "tracinhos", "brilhos", "estrelas"] },
  "Comida e doces": { a: "#ff6b35", b: "#ffd23f", claro: "#fff4e0", escuro: "#5a1f0a",
    letras: ["Balão", "Cadernão", "Gordinha", "Cinema", "Vintage", "Pincel largo", "Assinatura retrô", "Altinha"],
    receitas: ["Balão", "Faixa", "Adesivo", "Sombra longa", "Pílula", "Contorno", "Enfeitada", "Fita"],
    e: ["🍕", "🍔", "🍦", "🍓", "🍩", "🥗"], f: ["cupcake", "cafe", "coracoes", "tracinhos"] },
  "Editorial terra": { a: "#c1693c", b: "#a3b18a", claro: "#f2e8dc", escuro: "#3a2a20",
    letras: ["Fórum", "Sábado", "Gravura", "Caderno", "Vitrine", "Rascunho", "Traço solto", "Tinta"],
    receitas: ["À esquerda", "Contorno", "Pílula", "Vidro", "Degradê", "Enfeitada", "Fita", "Círculo"],
    e: ["🍂", "🌿", "🤎", "🕯️", "🌾", "☕"], f: ["sublinhado", "rabisco", "sol", "tracinhos"] },
  "Premium": { a: "#d9a441", b: "#e8e8ec", claro: "#f6ecd2", escuro: "#0e0e10",
    letras: ["Vitrine", "Luxo", "Passarela", "Gravura", "Italiana", "Floreio", "Fórum", "Sofisticada"],
    receitas: ["Ouro", "Prata", "Ouro rosé", "Vidro", "Encaixada", "Contorno", "Relevo", "À esquerda"],
    e: ["🖤", "✨", "👑", "💎", "🥂", "🕊️"], f: ["brilhos", "estrelas", "sublinhado", "tracinhos"] },
  "Festa e aniversário": { a: "#ff4fd8", b: "#ffe600", claro: "#ffffff", escuro: "#2a0a4a",
    letras: ["Balão", "Bolhão", "Neon antigo", "Cinema", "Bolhas", "Gordinha", "Teatro", "Sombra 3D"],
    receitas: ["Neon", "Degradê diagonal", "Balão", "Estrelas", "Adesivo", "Faixa", "Giro", "Sombra longa"],
    e: ["🎉", "🎂", "🥳", "🎈", "🎁", "🍾"], f: ["estrelas", "brilhos", "coracoes", "tracinhos"],
    frases: [["Parabéns!", "muita luz pra você"], ["Hoje é *dia*\nde festa", "bora comemorar"],
      ["Mais um\n*ano* de vida", "e muitas conquistas"], ["Cheguei\n*chegando*", "festa começou"],
      ["Feliz\n*aniversário*", "tudo de bom"], ["Dia de\n*bolo*", "e de gratidão"],
      ["Vem pra\n*festa*", "te espero lá"], ["Contagem\n*regressiva*", "falta pouco"]] },
  "Natal e datas": { a: "#d62828", b: "#2a9d4a", claro: "#fffaf0", escuro: "#1b3a26",
    letras: ["Assinatura retrô", "Pincelada", "Teatro", "Capa", "Balão", "Caneta", "Estampa", "Luxo"],
    receitas: ["Faixa", "Ouro", "Balão", "Enfeitada", "Degradê", "Fita", "Vidro", "Giro"],
    e: ["🎄", "🎅", "⭐", "🎁", "❄️", "🔔"], f: ["estrelas", "brilhos", "coracoes", "sol"],
    frases: [["Feliz\n*Natal*", "com muito amor"], ["Boas\n*Festas*", "e um ano lindo"],
      ["Ano novo,\n*vida* nova", "bora realizar"], ["Feliz\n*Páscoa*", "doce em família"],
      ["Dia das\n*Mães*", "obrigada por tudo"], ["Dia dos\n*Namorados*", "com você é melhor"],
      ["Natal em\n*família*", "o que importa"], ["Réveillon\n*dos sonhos*", "tudo de bom em 2027"]] },
  "Gamer e neon": { a: "#00f0ff", b: "#ff2bd6", claro: "#e8fffb", escuro: "#0a0a1a",
    letras: ["Bloco", "Neon antigo", "Sombra 3D", "Gordinha", "Bolhas", "Protesto", "Moda forte", "Cinema"],
    receitas: ["Neon", "Contorno", "Degradê diagonal", "Sombra longa", "Faixa", "Adesivo", "Relevo", "Estrelas"],
    e: ["🎮", "👾", "⚡", "🔥", "🕹️", "💥"], f: ["tracinhos", "estrelas", "brilhos", "rabisco"],
    frases: [["Game\n*on*", "partiu jogar"], ["Fase\n*nova*", "desbloqueada"],
      ["Só mais\n*uma* partida", "prometo"], ["Level\n*up*", "evoluindo todo dia"],
      ["Modo\n*foco*", "ativado"], ["Live\n*agora*", "vem pra call"],
      ["Missão\n*cumprida*", "próximo desafio"], ["Pronta pro\n*jogo*", "sem lag na vida"]] },
  "Floral e delicado": { a: "#f7a8c4", b: "#b9e0a5", claro: "#fff8fb", escuro: "#4a3a4f",
    letras: ["Floreio", "Pedra", "Pincel fino", "Tinta fina", "Assinatura", "Romântico", "Caneta fina", "Bolhas"],
    receitas: ["Pílula", "Degradê", "Encaixada", "Enfeitada", "Estrelas", "Vidro", "Giro", "Balão"],
    e: ["🌸", "🌷", "🌼", "🦋", "🌿", "🪷"], f: ["coracoes", "brilhos", "rabisco", "sol"],
    frases: [["Flores\n*no* coração", "bom dia, florzinha"], ["Que o dia\n*floresça*", "com leveza"],
      ["Primavera\n*dentro* de mim", "e ao redor"], ["Delicada,\nmas *forte*", "como uma flor"],
      ["Jardim de\n*boas* energias", "plante o bem"], ["Pétalas e\n*poesia*", "um dia de cada vez"],
      ["Vida\n*leve*", "como o perfume das flores"], ["Meu\n*jardim*", "meu lugar feliz"]] },
};

// Visual calmo: neon, brilho e cores fortes só em Gamer e Festa; nos outros, cores suaves e sombra leve.
const FORTES = ["Gamer e neon", "Festa e aniversário"];
const CALMA = { "Neon": "Clara", "Relevo": "Tom sobre tom", "Contorno": "Sombra suave", "Sombra longa": "Sombra suave",
  "Adesivo": "Cartão", "Estrelas": "Clara", "Degradê diagonal": "Degradê", "Ouro": "Ouro rosé" };
const misturar = (hex, parte, base = [233, 226, 216]) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v, i) => Math.round(v * (1 - parte) + base[i] * parte));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
};
for (const [nome, p0] of Object.entries(PERFIS)) {
  const p = { ...p0 };
  if (!FORTES.includes(nome)) {
    const parte = ["Promoção e vendas", "Natal e datas"].includes(nome) ? 0.25 : 0.45;
    p.a = misturar(p.a, parte);
    p.b = misturar(p.b, parte);
    const usadas = [];
    p.receitas = p.receitas.map((r) => {
      let n = CALMA[r] || r;
      if (usadas.includes(n)) n = ["Clara", "Cartão", "Sombra suave", "Tom sobre tom", "Encaixada", "Pílula"].find((x) => !usadas.includes(x) && !p.receitas.includes(x)) || n;
      usadas.push(n);
      return n;
    });
  }
  let tema = TEMAS.find((t) => t.nome === nome);
  if (!tema) { tema = { nome, frases: p0.frases }; TEMAS.push(tema); }
  if (tema.visuais) continue; // Blogueira continua com os visuais feitos à mão
  // nos visuais de posição ímpar as duas cores da paleta trocam de lugar (mais variedade)
  tema.visuais = p.receitas.map((r, i) => {
    const q = i % 2 === 1 ? { ...p, a: p.b, b: p.a } : p;
    return [r, p.letras[i], RECEITAS[r](q, p.e.slice(i % 3).concat(p.e), p.f.slice(i % 2).concat(p.f))];
  });
}

// ---------- Temas no estilo dos stickers do Pinterest (feitos à mão, cores calmas) ----------
const BR = "#ffffff", CR = "#f4efe6", ESC = "#16161a", AM = "#e8c15a";
const SUAVE = { forca: 35, desfoque: 70 };
TEMAS.push(
  { nome: "Crochê e artesanato",
    visuais: [
      ["Novelo", "Vitrine", { ...SUAVE, enfeites: ["novelo"], destaqueFonte: "Floreio", destaqueTam: 230 }],
      ["Entre fios", "Cadernão", { ...SUAVE, enfeites: ["onda"], cor: CR, cor2: CR }],
      ["Feito à mão", "Sábado", { ...SUAVE, destaqueFonte: "Pedra", destaqueTam: 180, enfeites: ["coracaoAntes"] }],
      ["Cartão", "Altinha", { etiqueta: "pilula", corEtiqueta: BR, cor2: "#3a3330", emojis: ["🧶"], emojiPos: "antes" }],
      ["Oval", "Tinta fina", { ...SUAVE, enfeites: ["oval"] }],
      ["Encomendas", "Estampa", { etiqueta: "faixa", corEtiqueta: "#d8c3a5", cor2: "#3a3330" }],
      ["Floreio", "Floreio", { ...SUAVE, enfeites: ["floreio"], cor: CR, cor2: CR }],
      ["Recorte", "Balão", { efeito: "recorte", cor: "#8a6f5a", corContorno: "#6b5646", cor2: BR, emojis: ["🧵"], emojiPos: "depois" }],
    ],
    frases: [
      ["um amor chamado\n*Crochê*", "com muito carinho"], ["Entre fios\ne *agulhas*", "crio sonhos"],
      ["Feito à *mão*", "com amor"], ["Encomendas\n*abertas*", "chame no direct"],
      ["Status:\n*crochetando*", "não me chame"], ["Gente que\nama *crochê*", "embolem comigo"],
      ["Peça\n*exclusiva*", "feita com amor"], ["Dia do\n*crochê*", "fio a fio"],
    ] },
  { nome: "Fotografia",
    visuais: [
      ["Obrigada", "Cadernão", { ...SUAVE, enfeites: ["camera"] }],
      ["Bastidores", "Floreio", { ...SUAVE, cor2: "#9fd6cf", tam2: 110 }],
      ["Editar", "Sábado", { etiqueta: "faixa", corEtiqueta: BR, cor2: ESC }],
      ["Ensaio", "Vitrine", { ...SUAVE, alinhar: "esquerda", enfeites: ["coracaoAntes"], espaco1: 20, maiusc1: true }],
      ["Momentos", "Passarela", { ...SUAVE, maiusc1: true, espaco1: 30, tam1: 80, cor: CR, cor2: CR }],
      ["Clique", "Altinha", { ...SUAVE, enfeites: ["estrelao"] }],
      ["Verde", "Tinta fina", { ...SUAVE, destaqueFonte: "Sábado", destaqueTam: 100, cor2: "#9fd6cf" }],
      ["Moldura", "Capa", { ...SUAVE, enfeites: ["oval"] }],
    ],
    frases: [
      ["Obrigada\npor *confiar*", "no meu trabalho"], ["Mais que *fotos*", "uma experiência"],
      ["Hoje é dia\nde *editar*", "bastidores"], ["Ensaio\n*externo*", "com amor"],
      ["Momentos\n*eternizados*", "pra sempre"], ["Cada *foto* é", "uma história sem palavras"],
      ["Ensaio de\n*casal*", "dia de clique"], ["Ensaio\n*gestante*", "amor em espera"],
    ] },
  { nome: "Estudos e faculdade",
    visuais: [
      ["Surta", "Altinha", { ...SUAVE, destaqueFonte: "Garatuja", destaqueTam: 150 }],
      ["Pilha", "Sábado", { ...SUAVE, destaqueFonte: "Floreio", destaqueTam: 230 }],
      ["Nicho", "Cadernão", { etiqueta: "faixa", corEtiqueta: BR, cor2: ESC }],
      ["Formatura", "Pedra", { ...SUAVE, enfeites: ["coracaoAntes"] }],
      ["Provas", "Garatuja", { ...SUAVE, enfeites: ["onda"] }],
      ["Estudante", "Vitrine", { ...SUAVE, maiusc1: true, espaco1: 15, cor: CR, cor2: CR }],
      ["Foco", "Altinha", { ...SUAVE, enfeites: ["seta"] }],
      ["Caderno", "Cadernão", { ...SUAVE, enfeites: ["bolinha"] }],
    ],
    frases: [
      ["Pilha de\n*conteúdo*", "para estudar"], ["Estuda &\n*surta*", "repete"],
      ["Fazendo pelo\nmeu *futuro*", "bora"], ["Semana de\n*provas*", "respira e vai"],
      ["Dia de\n*formatura*", "valeu cada noite"], ["Status:\n*estudando*", "#foco"],
      ["Mais um\n*trabalho*", "agora falta 99"], ["Bora\n*formar*", "um dia de cada vez"],
    ] },
  { nome: "Dias da semana",
    visuais: [
      ["Segunda", "Floreio", { ...SUAVE, cor2: BR, enfeites: ["bolinha"] }],
      ["Terça", "Cadernão", { ...SUAVE, maiusc1: true, espaco1: 25, cor2: BR }],
      ["Quarta", "Vitrine", { ...SUAVE, maiusc1: true, espaco1: 30, cor2: BR, enfeites: ["onda"] }],
      ["Quinta", "Tinta fina", { ...SUAVE, enfeites: ["coracaoAntes"] }],
      ["Sexta", "Sábado", { ...SUAVE, destaqueFonte: "Pedra", destaqueTam: 180 }],
      ["Sábado", "Altinha", { etiqueta: "pilula", corEtiqueta: AM, cor2: ESC }],
      ["Domingo", "Pedra", { ...SUAVE, cor: CR, cor2: CR }],
      ["Bom dia", "Floreio", { ...SUAVE, enfeites: ["floreio"] }],
    ],
    frases: [
      ["*Segunda*-feira", "bora com calma"], ["*Terça*-feira", "um passo de cada vez"],
      ["*Quarta*-feira", "metade do caminho"], ["*Quinta*-feira", "quase lá"],
      ["*Sexta*-feira", "sextou com gratidão"], ["*Sábado*", "dia de descansar"],
      ["*Domingo*", "recarregando as energias"], ["*Bom dia*", "com muito amor"],
    ] },
  { nome: "Viagem em stickers",
    visuais: [
      ["Mala pronta", "Vitrine", { ...SUAVE, enfeites: ["malas"] }],
      ["GPS", "Altinha", { ...SUAVE, destaqueFonte: "Pedra", destaqueTam: 160 }],
      ["Alma", "Pedra", { ...SUAVE, enfeites: ["aviao"] }],
      ["O mundo chama", "Sábado", { etiqueta: "pilula", corEtiqueta: BR, cor2: ESC }],
      ["Tópico", "Cadernão", { etiqueta: "faixa", corEtiqueta: BR, cor2: ESC }],
      ["Próxima parada", "Tinta fina", { ...SUAVE, enfeites: ["seta"] }],
      ["Janela", "Garatuja", { ...SUAVE, enfeites: ["estrelao"], cor: CR }],
      ["Escapando", "Floreio", { ...SUAVE, enfeites: ["onda"], destaqueFonte: "Sábado", destaqueTam: 100 }],
    ],
    frases: [
      ["Mala\n*pronta*", "partiu"], ["*GPS?*", "eu sigo o sol"],
      ["Alma\n*viajante*", "sem pressa de voltar"], ["O mundo\n*chama*", "e eu vou"],
      ["Arrumei as\n*malas* e fui", "sem olhar pra trás"], ["Próxima\n*parada*", "onde o coração mandar"],
      ["Céu na\n*janela*", "paz no peito"], ["Escapando\nda *rotina*", "só ida"],
    ] },
  { nome: "Minimalista",
    visuais: [
      ["Cinza", "Sábado", { cor: "#d9d9d9", cor2: AM, forca: 20, desfoque: 40, espaco2: 40, maiusc2: true, tam2: 90 }],
      ["Branco", "Vitrine", { ...SUAVE, maiusc1: true, espaco1: 40, tam1: 85, cor2: BR, espaco2: 60, maiusc2: true }],
      ["Fórum", "Fórum", { ...SUAVE, maiusc1: true, espaco1: 20, cor2: BR }],
      ["Preto", "Sábado", { cor: ESC, cor2: ESC, forca: 0 }],
      ["Pontinho", "Capa", { ...SUAVE, cor: CR, cor2: AM }],
      ["Linha", "Vitrine", { ...SUAVE, enfeites: ["sublinhado"] }],
      ["Esquerda", "Editorial", { ...SUAVE, alinhar: "esquerda", cor2: AM }],
      ["Quadro", "Fórum", { etiqueta: "faixa", corEtiqueta: CR, cor2: ESC }],
    ],
    frases: [
      ["saturday.", "start ur day"], ["sunday.", "slow down"], ["good\n*vibes*", "only"], ["new\n*week*", "new me"],
      ["coffee\n*time*", "pause"], ["bom\n*dia.*", "começando bem"], ["less is\n*more*", "simples assim"],
      ["hello\n*summer*", "vem sol"],
    ] },
  { nome: "Vitrine e entrega",
    visuais: [
      ["Vitrine", "Vitrine", { ...SUAVE, maiusc1: true, espaco1: 10, cor2: BR, fontePequena: "Floreio" }],
      ["Entrega", "Passarela", { ...SUAVE, destaqueFonte: "Floreio", destaqueTam: 230 }],
      ["Investimento", "Fórum", { ...SUAVE, enfeites: ["coracaoAntes"], fontePequena: "Tinta fina" }],
      ["Spoiler", "Altinha", { ...SUAVE, enfeites: ["seta"] }],
      ["Pedido", "Cadernão", { etiqueta: "pilula", corEtiqueta: BR, cor2: ESC, enfeites: ["bolinha"] }],
      ["Novidade", "Capa", { ...SUAVE, cor: CR, enfeites: ["floreio"] }],
      ["Preço", "Sábado", { etiqueta: "vidro", corEtiqueta: ESC, cor2: BR, emojis: ["🛍️"], emojiPos: "acima" }],
      ["Oval", "Tinta fina", { ...SUAVE, enfeites: ["oval"] }],
    ],
    frases: [
      ["Vitrine\n*do dia*", "novidades"], ["Saindo para\n*entrega*", "com carinho"],
      ["Spoiler:\nnovidade *chegando*", "fique de olho"], ["Cuidar de você\né *investimento*", "você merece"],
      ["Comprinhas\n*online*", "saindo daqui"], ["Pedido\n*pronto*", "embalado com amor"],
      ["Chegou\n*coleção*", "vem ver"], ["Obrigada\n*pela preferência*", "volte sempre"],
    ] },
);
