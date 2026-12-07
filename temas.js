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

const PERFIS = {
  "Treino e dia a dia": { a: "#a9bd8a", b: "#d9a07a", claro: "#ffffff", escuro: "#111111",
    e: ["💪", "🔥", "⚡", "🏆", "👟", "💦"], f: ["raio", "haltere", "tracinhos", "estrelas"] },
  "Lojas e achadinhos": { a: "#e5484d", b: "#ffd84d", claro: "#ffffff", escuro: "#16161a",
    e: ["🛍️", "🏷️", "✨", "🎁", "💸", "👇"], f: ["sacola", "preco", "estrelas", "brilhos"] },
  "Café, doces e comida": { a: "#c27c4a", b: "#f2c9a0", claro: "#fff3e0", escuro: "#4a2c1a",
    e: ["☕", "🍰", "🧁", "🍓", "🥐", "🍩"], f: ["cafe", "cupcake", "coracoes", "sol"] },
  "Beleza e moda": { a: "#e8a0b4", b: "#d9a441", claro: "#fff0f3", escuro: "#5a2a3a",
    e: ["💄", "✨", "👗", "💋", "👠", "🌸"], f: ["batom", "brilhos", "coroa", "coracoes"] },
  "Unhas e cílios": { a: "#ff7eb6", b: "#b79cf2", claro: "#ffffff", escuro: "#3b1f4a",
    e: ["💅", "✨", "🦋", "💖", "🌸", "💎"], f: ["brilhos", "flor", "estrelas", "coracoes"] },
  "Maternidade": { a: "#9fd0f5", b: "#ffc4d6", claro: "#ffffff", escuro: "#4a5d78",
    e: ["🤍", "👶", "🍼", "🧸", "🌙", "⭐"], f: ["lua", "nuvem", "coracoes", "estrelas"] },
  "Casa": { a: "#8fa98a", b: "#d8c3a5", claro: "#f7f1e8", escuro: "#3b4a3a",
    e: ["🏡", "🪴", "🛋️", "🧺", "🕯️", "☕"], f: ["folha", "sol", "coracoes", "tracinhos"] },
  "Bom dia e boa noite": { a: "#ffb84d", b: "#7b6ff0", claro: "#fff9e6", escuro: "#1f2250",
    e: ["☀️", "🌙", "☕", "⭐", "🌈", "💤"], f: ["sol", "nuvem", "lua", "estrelas"] },
  "Amor e casal": { a: "#ff3d6e", b: "#ffb3c7", claro: "#fff0f4", escuro: "#6b0f2e",
    e: ["❤️", "💌", "🌹", "💕", "🥰", "💍"], f: ["amor", "coracoes", "brilhos", "flor"] },
  "Viagem e praia": { a: "#19c3d6", b: "#ff7f6e", claro: "#ffffff", escuro: "#0b3a4a",
    e: ["🌴", "🐚", "☀️", "✈️", "🧳", "🌊"], f: ["concha", "sol", "aviao", "malas"] },
  "Frases e inspiração": { a: "#d4a5ff", b: "#ffe29a", claro: "#ffffff", escuro: "#25213a",
    e: ["✨", "🌟", "🦋", "🌿", "🔥", "🕊️"], f: ["estrelas", "rabisco", "lua", "sublinhado"] },
  "Promoção e vendas": { a: "#ff2d55", b: "#ffe600", claro: "#ffffff", escuro: "#111111",
    e: ["🔥", "🚚", "💸", "👇", "❗", "🛒"], f: ["preco", "sacola", "estrelas", "raio"] },
  "Viagem (cursiva)": { a: "#f4b183", b: "#7fd1ae", claro: "#fffaf0", escuro: "#5b3a29",
    e: ["✈️", "🧳", "🌅", "🗺️", "🌍", "📸"], f: ["aviao", "malas", "sol", "estrelas"] },
  "Loja (editorial)": { a: "#b08968", b: "#e6ccb2", claro: "#f5efe6", escuro: "#2b2118",
    e: ["🤍", "✨", "🛍️", "🕊️", "🌿", "🖤"], f: ["brilhos", "estrelas", "coroa", "sublinhado"] },
  "Comida e doces": { a: "#ff6b35", b: "#ffd23f", claro: "#fff4e0", escuro: "#5a1f0a",
    e: ["🍕", "🍔", "🍦", "🍓", "🍩", "🥗"], f: ["cupcake", "cafe", "coracoes", "sol"] },
  "Editorial terra": { a: "#c1693c", b: "#a3b18a", claro: "#f2e8dc", escuro: "#3a2a20",
    e: ["🍂", "🌿", "🤎", "🕯️", "🌾", "☕"], f: ["folha", "sol", "rabisco", "tracinhos"] },
  "Premium": { a: "#d9a441", b: "#e8e8ec", claro: "#f6ecd2", escuro: "#0e0e10",
    e: ["🖤", "✨", "👑", "💎", "🥂", "🕊️"], f: ["coroa", "brilhos", "estrelas", "sublinhado"] },
  "Festa e aniversário": { a: "#ff4fd8", b: "#ffe600", claro: "#ffffff", escuro: "#2a0a4a",
    e: ["🎉", "🎂", "🥳", "🎈", "🎁", "🍾"], f: ["balaofesta", "estrelas", "brilhos", "coracoes"],
    frases: [["Parabéns!", "muita luz pra você"], ["Hoje é *dia*\nde festa", "bora comemorar"],
      ["Mais um\n*ano* de vida", "e muitas conquistas"], ["Cheguei\n*chegando*", "festa começou"],
      ["Feliz\n*aniversário*", "tudo de bom"], ["Dia de\n*bolo*", "e de gratidão"],
      ["Vem pra\n*festa*", "te espero lá"], ["Contagem\n*regressiva*", "falta pouco"]] },
  "Natal e datas": { a: "#d62828", b: "#2a9d4a", claro: "#fffaf0", escuro: "#1b3a26",
    e: ["🎄", "🎅", "⭐", "🎁", "❄️", "🔔"], f: ["pinheiro", "estrelas", "brilhos", "coracoes"],
    frases: [["Feliz\n*Natal*", "com muito amor"], ["Boas\n*Festas*", "e um ano lindo"],
      ["Ano novo,\n*vida* nova", "bora realizar"], ["Feliz\n*Páscoa*", "doce em família"],
      ["Dia das\n*Mães*", "obrigada por tudo"], ["Dia dos\n*Namorados*", "com você é melhor"],
      ["Natal em\n*família*", "o que importa"], ["Réveillon\n*dos sonhos*", "tudo de bom em 2027"]] },
  "Gamer e neon": { a: "#00f0ff", b: "#ff2bd6", claro: "#e8fffb", escuro: "#0a0a1a",
    e: ["🎮", "👾", "⚡", "🔥", "🕹️", "💥"], f: ["controle", "raio", "estrelas", "tracinhos"],
    frases: [["Game\n*on*", "partiu jogar"], ["Fase\n*nova*", "desbloqueada"],
      ["Só mais\n*uma* partida", "prometo"], ["Level\n*up*", "evoluindo todo dia"],
      ["Modo\n*foco*", "ativado"], ["Live\n*agora*", "vem pra call"],
      ["Missão\n*cumprida*", "próximo desafio"], ["Pronta pro\n*jogo*", "sem lag na vida"]] },
  "Floral e delicado": { a: "#f7a8c4", b: "#b9e0a5", claro: "#fff8fb", escuro: "#4a3a4f",
    e: ["🌸", "🌷", "🌼", "🦋", "🌿", "🪷"], f: ["flor", "folha", "coracoes", "brilhos"],
    frases: [["Flores\n*no* coração", "bom dia, florzinha"], ["Que o dia\n*floresça*", "com leveza"],
      ["Primavera\n*dentro* de mim", "e ao redor"], ["Delicada,\nmas *forte*", "como uma flor"],
      ["Jardim de\n*boas* energias", "plante o bem"], ["Pétalas e\n*poesia*", "um dia de cada vez"],
      ["Vida\n*leve*", "como o perfume das flores"], ["Meu\n*jardim*", "meu lugar feliz"]] },
};

// Temas feitos a partir dos stickers do Pinterest: paleta, emojis, enfeites e frases próprias.
Object.assign(PERFIS, {
  "Crochê e artesanato": { a: "#d8c3a5", b: "#c9a27e", claro: "#f4efe6", escuro: "#3a3330",
    e: ["🧶", "🧵", "🤍", "🌸", "✨", "🧺"], f: ["novelo", "coracoes", "flor", "onda"],
    frases: [["um amor chamado\n*Crochê*", "com muito carinho"], ["Entre fios\ne *agulhas*", "crio sonhos"],
      ["Feito à *mão*", "com amor"], ["Encomendas\n*abertas*", "chame no direct"],
      ["Status:\n*crochetando*", "não me chame"], ["Gente que\nama *crochê*", "embolem comigo"],
      ["Peça\n*exclusiva*", "feita com amor"], ["Dia do\n*crochê*", "fio a fio"]] },
  "Fotografia": { a: "#9fd6cf", b: "#d9cbb8", claro: "#ffffff", escuro: "#16161a",
    e: ["📸", "🤍", "✨", "🕊️", "🌿", "🖤"], f: ["camera", "estrelas", "coracoes", "brilhos"],
    frases: [["Obrigada\npor *confiar*", "no meu trabalho"], ["Mais que *fotos*", "uma experiência"],
      ["Hoje é dia\nde *editar*", "bastidores"], ["Ensaio\n*externo*", "com amor"],
      ["Momentos\n*eternizados*", "pra sempre"], ["Cada *foto* é", "uma história sem palavras"],
      ["Ensaio de\n*casal*", "dia de clique"], ["Ensaio\n*gestante*", "amor em espera"]] },
  "Estudos e faculdade": { a: "#e8c15a", b: "#b9c4d6", claro: "#ffffff", escuro: "#16161a",
    e: ["📚", "✏️", "💻", "☕", "🎓", "📝"], f: ["lapis", "livro", "estrelas", "seta"],
    frases: [["Pilha de\n*conteúdo*", "para estudar"], ["Estuda &\n*surta*", "repete"],
      ["Fazendo pelo\nmeu *futuro*", "bora"], ["Semana de\n*provas*", "respira e vai"],
      ["Dia de\n*formatura*", "valeu cada noite"], ["Status:\n*estudando*", "#foco"],
      ["Mais um\n*trabalho*", "agora falta 99"], ["Bora\n*formar*", "um dia de cada vez"]] },
  "Dias da semana": { a: "#e8c15a", b: "#d9d2c5", claro: "#ffffff", escuro: "#16161a",
    e: ["🤍", "☕", "✨", "🌿", "☀️", "🌙"], f: ["sol", "coracoes", "flor", "onda"],
    frases: [["*Segunda*-feira", "bora com calma"], ["*Terça*-feira", "um passo de cada vez"],
      ["*Quarta*-feira", "metade do caminho"], ["*Quinta*-feira", "quase lá"],
      ["*Sexta*-feira", "sextou com gratidão"], ["*Sábado*", "dia de descansar"],
      ["*Domingo*", "recarregando as energias"], ["*Bom dia*", "com muito amor"]] },
  "Viagem em stickers": { a: "#f4b183", b: "#bfd8e6", claro: "#ffffff", escuro: "#16161a",
    e: ["✈️", "🧳", "🌍", "📸", "🗺️", "🌅"], f: ["malas", "aviao", "concha", "estrelas"],
    frases: [["Mala\n*pronta*", "partiu"], ["*GPS?*", "eu sigo o sol"],
      ["Alma\n*viajante*", "sem pressa de voltar"], ["O mundo\n*chama*", "e eu vou"],
      ["Arrumei as\n*malas* e fui", "sem olhar pra trás"], ["Próxima\n*parada*", "onde o coração mandar"],
      ["Céu na\n*janela*", "paz no peito"], ["Escapando\nda *rotina*", "só ida"]] },
  "Minimalista": { a: "#e8c15a", b: "#d9d9d9", claro: "#f4efe6", escuro: "#16161a",
    e: ["🤍", "✨", "☕", "🌿", "🕊️", "🖤"], f: ["bolinha", "onda", "sublinhado", "coracaoAntes"],
    frases: [["saturday.", "start ur day"], ["sunday.", "slow down"], ["good\n*vibes*", "only"], ["new\n*week*", "new me"],
      ["coffee\n*time*", "pause"], ["bom\n*dia.*", "começando bem"], ["less is\n*more*", "simples assim"],
      ["hello\n*summer*", "vem sol"]] },
  "Vitrine e entrega": { a: "#d8c3a5", b: "#e6ccb2", claro: "#ffffff", escuro: "#16161a",
    e: ["🛍️", "📦", "🤍", "✨", "🚚", "🎁"], f: ["sacola", "coracoes", "brilhos", "seta"],
    frases: [["Vitrine\n*do dia*", "novidades"], ["Saindo para\n*entrega*", "com carinho"],
      ["Spoiler:\nnovidade *chegando*", "fique de olho"], ["Cuidar de você\né *investimento*", "você merece"],
      ["Comprinhas\n*online*", "saindo daqui"], ["Pedido\n*pronto*", "embalado com amor"],
      ["Chegou\n*coleção*", "vem ver"], ["Obrigada\n*pela preferência*", "volte sempre"]] },
});

// ---------- Modelos compostos (cada um com várias letras, como nos stickers do Pinterest) ----------
// Papéis das letras de cada tema: [script fino, mão, forte, serifa, legenda pequena]
const LETRAS_DO_TEMA = {
  "Treino e dia a dia": ["Pincelada", "Altinha", "Bloco", "Fórum", "Cadernão"],
  "Lojas e achadinhos": ["Floreio", "Altinha", "Moda forte", "Vitrine", "Cadernão"],
  "Café, doces e comida": ["Assinatura retrô", "Cadernão", "Balão", "Charme", "Caneta fina"],
  "Beleza e moda": ["Floreio", "Rascunho", "Estampa", "Passarela", "Caneta fina"],
  "Unhas e cílios": ["Tinta fina", "Caneta fina", "Balão", "Charme", "Cadernão"],
  "Maternidade": ["Pedra", "Cadernão", "Balão", "Charme", "Caneta fina"],
  "Casa": ["Pincelada", "Traço solto", "Capa", "Fórum", "Bilhetinho"],
  "Bom dia e boa noite": ["Floreio", "Altinha", "Sábado", "Vitrine", "Cadernão"],
  "Amor e casal": ["Floreio", "Bilhetinho", "Estampa", "Charme", "Caneta fina"],
  "Viagem e praia": ["Pincelada", "Garatuja", "Cinema", "Vitrine", "Cadernão"],
  "Frases e inspiração": ["Tinta fina", "Rascunho", "Sábado", "Vitrine", "Cadernão"],
  "Promoção e vendas": ["Pincelada", "Altinha", "Bloco", "Moda forte", "Cadernão"],
  "Viagem (cursiva)": ["Pedra", "Caneta fina", "Estampa", "Fórum", "Cadernão"],
  "Loja (editorial)": ["Floreio", "Cadernão", "Capa", "Passarela", "Caneta fina"],
  "Comida e doces": ["Assinatura retrô", "Cadernão", "Gordinha", "Charme", "Caneta fina"],
  "Editorial terra": ["Tinta fina", "Rascunho", "Estampa", "Fórum", "Cadernão"],
  "Premium": ["Floreio", "Caneta fina", "Passarela", "Vitrine", "Cadernão"],
  "Festa e aniversário": ["Pincelada", "Altinha", "Gordinha", "Teatro", "Cadernão"],
  "Natal e datas": ["Assinatura retrô", "Cadernão", "Teatro", "Capa", "Caneta fina"],
  "Gamer e neon": ["Pincelada", "Garatuja", "Bloco", "Moda forte", "Cadernão"],
  "Floral e delicado": ["Floreio", "Bilhetinho", "Balão", "Charme", "Caneta fina"],
  "Crochê e artesanato": ["Floreio", "Cadernão", "Sábado", "Vitrine", "Caneta fina"],
  "Fotografia": ["Floreio", "Altinha", "Sábado", "Passarela", "Cadernão"],
  "Estudos e faculdade": ["Garatuja", "Altinha", "Sábado", "Vitrine", "Cadernão"],
  "Dias da semana": ["Floreio", "Cadernão", "Sábado", "Vitrine", "Caneta fina"],
  "Viagem em stickers": ["Pedra", "Altinha", "Sábado", "Vitrine", "Cadernão"],
  "Minimalista": ["Floreio", "Cadernão", "Sábado", "Fórum", "Caneta fina"],
  "Vitrine e entrega": ["Floreio", "Altinha", "Passarela", "Vitrine", "Cadernão"],
};

// Cada molde devolve o modelo composto. s = script, m = mão, f = forte, v = serifa, c = legenda.
// slot 1 e 2: frase principal (1ª e 2ª linha); slot 3: linha pequena.
const MOLDES = {
  "Legenda": ({ s, c }) => ({ linhas: [{ s: [{ slot: 1, f: s, z: 1.35 }] }, { dy: -0.2, s: [{ slot: 3, f: c, z: 0.3, c: 2 }] }] }),
  "Grosso e fino": ({ s, f }) => ({ linhas: [{ s: [{ slot: 1, f, z: 0.95, u: 1 }] }, { dy: -0.2, s: [{ slot: 3, f: s, z: 0.75, c: 2 }] }] }),
  "Dois pesos": ({ s, v, c }) => ({ linhas: [{ g: 0.08, s: [{ slot: 1, f: v, z: 0.7, u: 1, e: 15 }, { slot: 2, f: s, z: 1.3, c: 2 }] }, { dy: -0.1, s: [{ slot: 3, f: c, z: 0.28 }] }] }),
  "Vitrine": ({ s, v }) => ({ linhas: [{ s: [{ slot: 1, f: v, z: 1, u: 1, e: 10 }] }, { dy: -0.28, s: [{ slot: 3, f: s, z: 0.7, c: 2 }] }] }),
  "Pílula": ({ s, c }) => ({ linhas: [{ s: [{ slot: 1, f: s, z: 1.25 }] }, { dy: -0.02, s: [{ slot: 3, f: c, z: 0.26, bg: "pilula", c: "#16161a" }] }] }),
  "Letras abertas": ({ f, m }) => ({ linhas: [{ s: [{ slot: 1, f, z: 0.75, u: 1, e: 35 }] }, { dy: -0.03, s: [{ slot: 3, f: m, z: 0.45, c: 2 }] }] }),
  "À mão": ({ m, c }) => ({ linhas: [{ s: [{ slot: 1, f: m, z: 1.2 }] }, { dy: -0.1, s: [{ slot: 3, f: c, z: 0.4, c: 2 }] }] }),
  "Faixa": ({ v, s }) => ({ linhas: [{ s: [{ slot: 1, f: v, z: 0.85, u: 1, e: 15, bg: "faixa" }] }, { dy: 0.0, s: [{ slot: 3, f: s, z: 0.55 }] }] }),
  "Empilhado": ({ m, f, s }) => ({ linhas: [{ s: [{ slot: 1, f: m, z: 0.55 }] }, { dy: -0.2, s: [{ slot: 2, f, z: 1.1, u: 1 }] }, { dy: -0.2, s: [{ slot: 3, f: s, z: 0.6, c: 2 }] }] }),
  "Lado a lado": ({ s, c }) => ({ linhas: [{ g: 0.06, s: [{ slot: 1, f: s, z: 1.25 }, { slot: 3, f: c, z: 0.32, c: 2 }] }] }),
  "Revista": ({ v, s, c }) => ({ linhas: [{ s: [{ slot: 1, f: v, z: 0.9, u: 1 }] }, { dy: -0.1, s: [{ slot: 2, f: s, z: 0.85, c: 2 }] }, { s: [{ slot: 3, f: c, z: 0.22, u: 1, e: 40 }] }] }),
  "Dupla forte": ({ f, c }) => ({ linhas: [{ s: [{ slot: 1, f, z: 1.05, u: 1, c: 2 }] }, { dy: -0.2, s: [{ slot: 2, f, z: 1.05, u: 1 }] }, { dy: -0.05, s: [{ slot: 3, f: c, z: 0.3 }] }] }),
  "Minimal": ({ f, c }) => ({ linhas: [{ s: [{ slot: 1, f, z: 1.15, c: "#d9d9d9" }] }, { dy: -0.15, s: [{ slot: 3, f: c, z: 0.28, u: 1, e: 40, c: 2 }] }] }),
  "Recorte": ({ f, m }) => ({ linhas: [{ s: [{ slot: 1, f, z: 0.9 }] }, { dy: 0.08, s: [{ slot: 3, f: m, z: 0.4 }] }] }),
  "Arco": ({ v, f }) => ({ linhas: [{ g: 0.08, s: [{ slot: 1, f: v, z: 0.75 }, { slot: 2, f, z: 0.85 }] }] }),
  "Caderno": ({ m, s, c }) => ({ linhas: [{ s: [{ slot: 1, f: m, z: 1 }] }, { dy: -0.1, s: [{ slot: 2, f: s, z: 0.8, c: 2 }] }, { dy: -0.05, s: [{ slot: 3, f: c, z: 0.3 }] }] }),
  "Oval": ({ f, s }) => ({ linhas: [{ s: [{ slot: 1, f, z: 0.8, u: 1 }] }, { dy: -0.05, s: [{ slot: 3, f: s, z: 0.5 }] }] }),
};

// Quais moldes cada tema usa (8 por tema) e o enfeite/efeito extra de cada um.
const EXTRAS_DO_MOLDE = {
  "Legenda": (p) => ({ enfeites: [p.f[0]] }),
  "Dois pesos": () => ({}),
  "Pílula": (p) => ({ corEtiqueta: p.claro, enfeites: [p.f[1]] }),
  "Faixa": (p) => ({ corEtiqueta: p.a }),
  "Recorte": (p) => ({ efeito: "recorte", cor: p.escuro, corContorno: p.escuro, cor2: p.escuro, forca: 0 }),
  "Arco": () => ({ curva: 100 }),
  "Oval": () => ({ enfeites: ["oval"] }),
  "Minimal": () => ({ forca: 15, desfoque: 30 }),
  "Dupla forte": () => ({ efeito: "longa" }),
  "Lado a lado": (p) => ({ enfeites: [p.f[2]] }),
  "Vitrine": (p) => ({ enfeites: [p.f[3]] }),
  "Empilhado": (p) => ({ enfeites: [p.f[1]] }),
};
const MOLDES_DO_TEMA = {
  "Treino e dia a dia": ["Dupla forte", "Grosso e fino", "Letras abertas", "Empilhado", "Recorte", "Minimal", "Faixa", "Legenda"],
  "Lojas e achadinhos": ["Vitrine", "Faixa", "Grosso e fino", "Pílula", "Revista", "Oval", "Dois pesos", "Lado a lado"],
  "Café, doces e comida": ["Legenda", "Dois pesos", "Recorte", "Pílula", "À mão", "Lado a lado", "Caderno", "Grosso e fino"],
  "Beleza e moda": ["Revista", "Vitrine", "Legenda", "Dois pesos", "Pílula", "Faixa", "Lado a lado", "Letras abertas"],
  "Unhas e cílios": ["Legenda", "Pílula", "Dois pesos", "Lado a lado", "Revista", "Vitrine", "Caderno", "Oval"],
  "Maternidade": ["Legenda", "Caderno", "Pílula", "À mão", "Recorte", "Dois pesos", "Lado a lado", "Vitrine"],
  "Casa": ["Vitrine", "Caderno", "Faixa", "À mão", "Dois pesos", "Letras abertas", "Legenda", "Revista"],
  "Bom dia e boa noite": ["Legenda", "Arco", "Dois pesos", "Pílula", "Grosso e fino", "Lado a lado", "Caderno", "Vitrine"],
  "Amor e casal": ["Legenda", "Dois pesos", "Lado a lado", "Pílula", "Caderno", "Revista", "Recorte", "Oval"],
  "Viagem e praia": ["Empilhado", "Legenda", "Recorte", "Faixa", "Grosso e fino", "Arco", "Pílula", "Dois pesos"],
  "Frases e inspiração": ["Revista", "Dois pesos", "Letras abertas", "Legenda", "Caderno", "Oval", "Minimal", "Vitrine"],
  "Promoção e vendas": ["Dupla forte", "Faixa", "Recorte", "Grosso e fino", "Oval", "Letras abertas", "Empilhado", "Pílula"],
  "Viagem (cursiva)": ["Legenda", "Dois pesos", "Pílula", "Lado a lado", "Caderno", "Vitrine", "Revista", "Arco"],
  "Loja (editorial)": ["Vitrine", "Revista", "Faixa", "Letras abertas", "Minimal", "Dois pesos", "Legenda", "Oval"],
  "Comida e doces": ["Recorte", "Grosso e fino", "Pílula", "Dois pesos", "Empilhado", "Legenda", "Faixa", "À mão"],
  "Editorial terra": ["Revista", "Caderno", "Vitrine", "Letras abertas", "Dois pesos", "Faixa", "Legenda", "Minimal"],
  "Premium": ["Vitrine", "Revista", "Letras abertas", "Legenda", "Dois pesos", "Faixa", "Minimal", "Lado a lado"],
  "Festa e aniversário": ["Recorte", "Dupla forte", "Grosso e fino", "Pílula", "Empilhado", "Legenda", "Arco", "Faixa"],
  "Natal e datas": ["Legenda", "Faixa", "Dois pesos", "Recorte", "Pílula", "Caderno", "Vitrine", "Lado a lado"],
  "Gamer e neon": ["Dupla forte", "Letras abertas", "Recorte", "Grosso e fino", "Empilhado", "Faixa", "Minimal", "Oval"],
  "Floral e delicado": ["Legenda", "Dois pesos", "Pílula", "Lado a lado", "Caderno", "Vitrine", "Revista", "Oval"],
  "Crochê e artesanato": ["Legenda", "Dois pesos", "Grosso e fino", "Pílula", "Oval", "Faixa", "Lado a lado", "Recorte"],
  "Fotografia": ["Legenda", "Dois pesos", "Faixa", "Letras abertas", "Revista", "Empilhado", "Pílula", "Oval"],
  "Estudos e faculdade": ["Empilhado", "Grosso e fino", "Faixa", "Legenda", "Caderno", "Vitrine", "À mão", "Oval"],
  "Dias da semana": ["Legenda", "Letras abertas", "Vitrine", "Dois pesos", "Grosso e fino", "Pílula", "Lado a lado", "Arco"],
  "Viagem em stickers": ["Vitrine", "Dois pesos", "Legenda", "Pílula", "Faixa", "Empilhado", "Recorte", "Grosso e fino"],
  "Minimalista": ["Minimal", "Letras abertas", "Vitrine", "Faixa", "Legenda", "Revista", "Dois pesos", "Oval"],
  "Vitrine e entrega": ["Vitrine", "Dois pesos", "Pílula", "Legenda", "Faixa", "Revista", "Lado a lado", "Oval"],
};

const contraste = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 150 ? "#16161a" : "#ffffff";
};
const misturar = (hex, parte, base = [233, 226, 216]) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v, i) => Math.round(v * (1 - parte) + base[i] * parte));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
};
const FORTES = ["Gamer e neon", "Festa e aniversário"];

for (const [nome, p0] of Object.entries(PERFIS)) {
  const p = { ...p0 };
  if (!FORTES.includes(nome)) {
    const parte = ["Promoção e vendas", "Natal e datas"].includes(nome) ? 0.25 : 0.4;
    p.a = misturar(p.a, parte);
    p.b = misturar(p.b, parte);
  }
  let tema = TEMAS.find((t) => t.nome === nome);
  if (!tema) { tema = { nome, frases: p0.frases }; TEMAS.push(tema); }
  if (tema.visuais) continue; // Blogueira continua com os visuais feitos à mão
  const [s, m, f, v, c] = LETRAS_DO_TEMA[nome];
  const papeis = { s, m, f, v, c };
  tema.visuais = MOLDES_DO_TEMA[nome].map((molde, i) => {
    const q = i % 2 === 1 ? { ...p, a: p.b, b: p.a } : p;
    const extra = (EXTRAS_DO_MOLDE[molde] || (() => ({})))(q);
    const exemplo = tema.frases[i % tema.frases.length];
    // enfeites e emojis do tema: cada modelo ganha 1 a 3 desenhos e, na maioria, 1 ou 2 emojis
    const enfeites = [...new Set([...(extra.enfeites || []), q.f[i % 4], ...(i % 2 ? [q.f[(i + 2) % 4]] : [])])].slice(0, 3);
    const quantos = i % 3 === 2 ? 0 : (i % 2 ? 2 : 1);
    const emojis = Array.from({ length: quantos }, (_, k) => q.e[(i + k * 2) % q.e.length]);
    return [molde, s, {
      modelo: MOLDES[molde](papeis), exemplo, forca: 35, desfoque: 70,
      cor: q.claro, cor2: q.a, ...extra, enfeites,
      emojis, emojiPos: ["antes", "depois", "acima", "depois"][i % 4], emojiTam: 110, borda: 0,
    }];
  });
}

// ---------- Pacotes de frases (estilo dos pacotes do Pinterest: branco + 1 cor de destaque) ----------
// Cada figurinha do pacote tem a própria frase e o próprio desenho.
// Letras: sans = forte, cur = cursiva fina, ser = serifa, fina = maiúsculas finas, leg = legenda.
(() => {
  const sans = "Sábado", cur = "Floreio", ser = "Vitrine", fina = "Fórum", leg = "Caneta fina";
  const L = (s, dy) => (dy === undefined ? { s } : { dy, s });
  const JEITOS = {
    // palavra forte + legenda
    titulo: [L([{ slot: 1, f: sans, z: 1.05 }]), L([{ slot: 3, f: sans, z: 0.34 }], -0.1)],
    // frase forte + linha na faixa colorida
    faixa: [L([{ slot: 1, f: sans, z: 0.7 }]), L([{ slot: 3, f: sans, z: 0.42, bg: "faixa" }], -0.04)],
    // forte em cima, cursiva na faixa embaixo
    marcada: [L([{ slot: 1, f: sans, z: 0.7 }]), L([{ slot: 3, f: cur, z: 0.9, bg: "faixa" }], 0.02)],
    // uma cursiva grande
    cursiva: [L([{ slot: 1, f: cur, z: 1.5 }]), L([{ slot: 3, f: leg, z: 0.34, c: 2 }], -0.16)],
    // serifa em maiúsculas + cursiva por cima
    serifa: [L([{ slot: 1, f: ser, z: 1, u: 1, e: 8 }]), L([{ slot: 3, f: cur, z: 0.8 }], -0.3)],
    // forte minúscula + cursiva deslocada
    dupla: [L([{ slot: 1, f: sans, z: 0.95 }]), { dy: -0.28, x: 0.35, s: [{ slot: 3, f: cur, z: 0.85 }] }],
    // maiúsculas finas + cursiva pequena
    finas: [L([{ slot: 1, f: fina, z: 0.95, u: 1, e: 6 }]), { dy: -0.3, x: 0.5, s: [{ slot: 3, f: cur, z: 0.6, c: 2 }] }],
    // palavra repetida com a cursiva no meio
    repetida: [L([{ slot: 1, f: sans, z: 1, u: 1 }]), L([{ slot: 3, f: cur, z: 0.7, bg: "faixa" }], -0.12), L([{ slot: 1, f: sans, z: 1, u: 1 }], -0.1)],
    // frase em três tamanhos, calma
    recado: [L([{ slot: 1, f: sans, z: 0.55 }]), L([{ slot: 2, f: sans, z: 0.55, c: 2 }], -0.08), L([{ slot: 3, f: ser, z: 0.55 }], -0.06)],
    // começo em maiúsculas finas e a palavra final circulada
    circulo: [L([{ slot: 1, f: fina, z: 0.65, u: 1, e: 6 }]), L([{ slot: 3, f: fina, z: 0.85, u: 1, bg: "circulo" }], 0.2)],
    // lista de dias com o dia de hoje circulado
    semana: (antes, depois) => [L([{ t: antes, f: fina, z: 0.38 }]), L([{ slot: 1, f: fina, z: 0.6, bg: "circulo" }], 0.02), L([{ t: depois, f: fina, z: 0.38 }], 0.02)],
  };

  // [nome, jeito, frase grande, linha pequena, desenhos, emojis]
  const PACOTES = [
    ["Pacote Fotografia", "#3d9aa0", [
      ["Obrigada", "titulo", "obrigada", "por confiar no meu trabalho!", ["camera"]],
      ["Imagem fala", "faixa", "uma imagem fala", "o que palavras não dizem", ["camera"]],
      ["Experiência", "marcada", "mais que fotos", "uma experiência", ["camera"]],
      ["Bastidores", "cursiva", "bastidores", "dessa produção", ["camera"]],
      ["Editar", "repetida", "editar", "hoje é dia de", []],
      ["Ensaio casal", "serifa", "ensaio", "de casal", ["coracaoAntes"]],
      ["Momentos", "serifa", "momentos", "eternizados", []],
      ["O tempo", "recado", "o tempo passa\nmas a fotografia", "faz ele voltar", ["sublinhado"]],
      ["Cada foto", "faixa", "cada foto é", "uma história sem legenda", ["camera"]],
      ["Ensaio externo", "dupla", "ensaio", "externo", ["coracoes"]],
      ["Ensaio gestante", "dupla", "ensaio", "gestante", ["camera"]],
      ["Pré-wedding", "dupla", "ensaio", "pré wedding", ["coracoes"]],
    ]],
    ["Pacote Dias", "#c9a27e", [
      ["Segunda", "semana:domingo:terça", "segunda", "", []],
      ["Sexta", "semana:quinta:sábado", "sexta", "", []],
      ["Novo dia", "finas", "um novo dia", "esperando por você", []],
      ["Segunda de foco", "finas", "segunda-feira", "hora de começar", ["sublinhado"]],
      ["Começar o dia", "circulo", "comece o dia com", "gratidão", []],
      ["A rotina", "cursiva", "a rotina", "começou. bom dia!", ["coracoes"]],
      ["Deus é bom", "finas", "que lindo dia", "Deus é bom", []],
      ["Bom dia", "dupla", "bom dia", "meu povo", ["sol"]],
      ["Sextou", "cursiva", "sextou", "com calma e café", [], ["☕"]],
      ["Sábado", "serifa", "sábado", "do meu jeito", ["coracoes"]],
      ["Domingo", "serifa", "domingo", "de descanso", ["sol"]],
      ["Faz sol", "faixa", "faz um sol", "e a gente aproveita", ["sol"]],
    ]],
    ["Pacote Loja", "#b9737f", [
      ["Novidade", "cursiva", "novidade", "acabou de chegar", ["brilhos"]],
      ["Chegou", "marcada", "o que você pediu", "chegou", []],
      ["Vitrine", "serifa", "vitrine", "do dia", []],
      ["Pedido", "titulo", "pedido pronto", "embalado com carinho", ["sacola"]],
      ["Obrigada loja", "dupla", "obrigada", "pela preferência", ["coracoes"]],
      ["Entrega", "faixa", "saiu para entrega", "fica de olho no portão", ["seta"]],
      ["Últimas", "repetida", "últimas", "corre que são as", []],
      ["Promo", "serifa", "oferta", "só hoje", ["preco"]],
      ["Feito à mão", "dupla", "feito", "à mão com amor", ["coracoes"]],
      ["Agenda aberta", "finas", "agenda aberta", "garanta seu horário", ["sublinhado"]],
      ["Peça já", "circulo", "chama no direct e", "peça já", []],
      ["Reposição", "faixa", "voltou ao estoque", "aquele que esgotou", ["brilhos"]],
    ]],
    ["Pacote Bastidores", "#8a9a7b", [
      ["Por trás", "marcada", "por trás de tudo", "tem dedicação", []],
      ["Trabalhando", "titulo", "trabalhando", "já volto com novidades", ["sublinhado"]],
      ["Processo", "serifa", "o processo", "também é bonito", []],
      ["Mão na massa", "dupla", "mão", "na massa", ["tracinhos"]],
      ["Organizando", "cursiva", "organizando", "tudo no seu lugar", ["brilhos"]],
      ["Meu dia", "finas", "um pouco", "do meu dia", []],
      ["Foco", "repetida", "foco", "hoje é só", []],
      ["Pausa", "faixa", "pausa rápida", "para um cafezinho", [], ["☕"]],
      ["Spoiler", "circulo", "vem coisa boa por", "aí", ["brilhos"]],
      ["Com amor", "recado", "cada detalhe\nfeito com", "muito amor", ["coracoes"]],
    ]],
  ];

  const novos = PACOTES.map(([nome, destaque, itens]) => ({
    nome,
    frases: itens.filter((it) => it[3]).map((it) => [it[2].replace(/\n/g, " "), it[3]]),
    visuais: itens.map(([rotulo, jeito, l1, l2, enfeites, emojis = []]) => {
      const [tipo, antes, depois] = jeito.split(":");
      const linhas = tipo === "semana" ? JEITOS.semana(antes, depois) : JEITOS[tipo];
      return [rotulo, cur, {
        modelo: { linhas }, exemplo: [l1, l2], cor: "#ffffff", cor2: destaque,
        corEtiqueta: tipo === "circulo" || tipo === "semana" ? "#ffffff" : destaque,
        forca: 30, desfoque: 60, enfeites, emojis, emojiPos: "depois", emojiTam: 100, borda: 0,
      }];
    }),
  }));
  TEMAS.unshift(...novos);
})();

// ---------- Drinks e bebidas (letra gordinha branca + letrinha à mão) ----------
// Fica no fim da lista: o início usa os 4 primeiros pacotes.
(() => {
  const gorda = "Balão", redonda = "Fofinho", mao = "Cadernão", alta = "Rabisco";
  const L = (s, dy = 0) => ({ dy, s });
  const JEITOS = {
    // palavrinha em cima, palavra enorme, recado embaixo
    bolha: [L([{ slot: 1, f: mao, z: 0.36, u: 1 }], -0.04), L([{ slot: 2, f: gorda, z: 1.35 }], -0.04), L([{ slot: 3, f: mao, z: 0.36, u: 1 }])],
    // duas linhas altas, escritas à mão
    alta: [L([{ slot: 1, f: alta, z: 0.95, u: 1, e: 4 }], 0.08), L([{ slot: 2, f: alta, z: 0.95, u: 1, e: 4 }]), L([{ slot: 3, f: mao, z: 0.34 }])],
    // duas linhas redondas e uma fininha
    favorito: [L([{ slot: 1, f: redonda, z: 0.6 }], -0.12), L([{ slot: 2, f: gorda, z: 0.95 }], -0.02), L([{ slot: 3, f: mao, z: 0.38 }])],
  };
  // [nome, jeito, frase (duas linhas), linha pequena, desenhos, emojis, onde ficam os emojis]
  const ITENS = [
    ["Gelada", "bolha", "cerveja\ngelada", "geladinha ♥", [], ["🍒"], "acima"],
    ["Drink lindo", "bolha", "um drink\nlindo", "e gostoso ♥", ["carinha"], [], "depois"],
    ["Tardezinha", "alta", "tardezinha\nque eu mereço", "", ["tracinhos"], ["🍋", "🍓", "🌿"], "acima"],
    ["Favorito", "favorito", "meu drink\nfavorito", "gin ♥ tônica", ["carinha"], [], "depois"],
    ["Hora do drink", "bolha", "hora do\ndrink", "eu mereço", ["brilhos"], ["🍹"], "depois"],
    ["Suco", "bolha", "suco\nnatural", "geladinho ♥", [], ["🍊"], "acima"],
    ["Happy hour", "alta", "happy hour\ncom as amigas", "", ["coracoes"], ["🥂"], "acima"],
    ["Café gelado", "favorito", "café\ngelado", "pra animar o dia", ["tracinhos"], ["☕"], "depois"],
    ["Brinde", "favorito", "um brinde\nà vida", "saúde ♥", ["brilhos"], ["🥂"], "acima"],
    ["Refrescar", "alta", "só para\nrefrescar", "", ["sol"], ["🍉"], "acima"],
  ];
  TEMAS.push({
    nome: "Drinks e bebidas",
    frases: ITENS.map((it) => [it[2].replace(/\n/g, " "), it[3]]),
    visuais: ITENS.map(([rotulo, jeito, l1, l2, enfeites, emojis, emojiPos]) => [rotulo, redonda, {
      modelo: { linhas: JEITOS[jeito] }, exemplo: [l1, l2], cor: "#ffffff", cor2: "#ffffff",
      forca: 40, desfoque: 60, enfeites, emojis, emojiPos, emojiTam: 105, borda: 0,
    }]),
  });
})();
