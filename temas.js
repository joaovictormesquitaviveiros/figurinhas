// Temas: cada um tem 6 visuais prontos e 8 frases para editar.
// Para trocar ou criar frases, é só mexer nas listas abaixo: ["linha grande", "linha pequena"].
// Cada visual: ["nome", "nome do estilo de letra", { ajustes }].

const TEMAS = [
  {
    nome: "Treino e dia a dia",
    visuais: [
      ["Suor", "Caligrafia", { arranjo: "encaixada", vao: 14, giro: -4 }],
      ["Impacto", "Impacto", { cor2: "#ffd84d", emojis: ["💪"] }],
      ["Faixa", "Título", { etiqueta: "faixa", corEtiqueta: "#ffd84d", emojis: ["🔥"], emojiPos: "acima" }],
      ["Marcador", "Marcador", { contorno: 50, emojis: ["⚡"], emojiPos: "antes" }],
      ["Neon", "Moderno", { forca: 0, brilho: 60, corBrilho: "#7bd88f" }],
      ["Leve", "Manuscrito fino", { enfeites: ["sublinhado"] }],
    ],
    frases: [
      ["Treino pago", "e a preguiça perdeu"], ["Bora suar", "só mais uma série"],
      ["Foco total", "um dia de cada vez"], ["Missão cumprida", "hoje eu fui!"],
      ["Bom dia", "com o pé direito"], ["Rotina em dia", "devagar também vale"],
      ["Partiu academia", "sem desculpa hoje"], ["Sextou", "com disposição"],
    ],
  },
  {
    nome: "Lojas e achadinhos",
    visuais: [
      ["Etiqueta", "Moderno", { etiqueta: "fita", corEtiqueta: "#e5484d", emojis: ["🛍️"], emojiPos: "acima" }],
      ["Oferta", "Impacto", { cor: "#ffd84d", cor2: "#ffffff", contorno: 60 }],
      ["Balão", "Fofinho", { etiqueta: "balao", corEtiqueta: "#ffffff", vao: 6 }],
      ["Novidade", "Retrô", { cor2: "#f4a6b8", enfeites: ["tracinhos"] }],
      ["Selo", "Título", { etiqueta: "faixa", etiquetaOnde: "ambas", corEtiqueta: "#16161a", vao: 4 }],
      ["Charme", "Revista", { arranjo: "encaixada", vao: 14, emojis: ["✨"] }],
    ],
    frases: [
      ["Chegou novidade", "vem ver de perto"], ["Olha esse preço", "só até domingo"],
      ["Meu xodó", "testado e aprovado"], ["Voltou!", "o queridinho está aqui"],
      ["Corre aqui", "últimas unidades"], ["Pedido pronto", "embalado com carinho"],
      ["Link na bio", "é só tocar"], ["Promoção", "da semana inteira"],
    ],
  },
  {
    nome: "Café, doces e comida",
    visuais: [
      ["Quentinho", "Vintage", { cor: "#ffe9c7" }],
      ["Receita", "Pincel", { enfeites: ["coracoes"], emojis: ["☕"] }],
      ["Cardápio", "Clássico", { etiqueta: "fita", corEtiqueta: "#b8923a", vao: 4 }],
      ["Docinho", "Fofinho", { cor: "#f4a6b8", cor2: "#ffffff", contorno: 55, corContorno: "#5a2d1e" }],
      ["Caseiro", "Romântico", { arranjo: "encaixada", vao: 14, cor: "#ffe9c7" }],
      ["Balão", "Retrô", { etiqueta: "balao", corEtiqueta: "#ffe9c7", vao: 6, emojis: ["🍰"], emojiPos: "acima" }],
    ],
    frases: [
      ["Cafezinho", "pra começar bem"], ["Saiu do forno", "e o cheiro tá demais"],
      ["Hora do doce", "eu mereço"], ["Almoço de hoje", "simples e gostoso"],
      ["Feito em casa", "com muito capricho"], ["Que delícia", "quer um pedaço?"],
      ["Pausa boa", "volto já já"], ["Fim de semana", "tem sobremesa"],
    ],
  },
  {
    nome: "Beleza e moda",
    visuais: [
      ["Glam", "Elegante", { enfeites: ["brilhos"] }],
      ["Rosinha", "Delicado", { etiqueta: "faixa", corEtiqueta: "#f4a6b8", vao: 4 }],
      ["Capa", "Revista", { arranjo: "encaixada", vao: 14, cor2: "#f4a6b8" }],
      ["Neon", "Romântico", { forca: 0, brilho: 65, corBrilho: "#ff5fa2" }],
      ["Chique", "Clássico", { vao: 4, emojis: ["💄"] }],
      ["Autógrafo", "Assinatura", { arranjo: "encaixada", vao: 14, giro: -5, tam2: 110 }],
    ],
    frases: [
      ["Look do dia", "simples e arrumadinho"], ["Me arrumando", "vem comigo"],
      ["Autoestima", "em dia"], ["Peça nova", "amei demais"],
      ["Skincare", "meu momento"], ["Tudo pronto", "pra sair"],
      ["Menos é mais", "e fica lindo"], ["Detalhes", "que fazem diferença"],
    ],
  },
  {
    nome: "Unhas e cílios",
    visuais: [
      ["Delicado", "Delicado", { enfeites: ["coracoes"] }],
      ["Agenda", "Luxo", { etiqueta: "balao", corEtiqueta: "#ffffff", vao: 8 }],
      ["Brilho", "Caligrafia", { enfeites: ["brilhos"], emojis: ["💅"] }],
      ["Fita", "Elegante", { etiqueta: "fita", corEtiqueta: "#f4a6b8", vao: 4 }],
      ["Rosa", "Manuscrito fino", { cor: "#f4a6b8", arranjo: "encaixada" }],
      ["Contraste", "Título", { cor: "#16161a", contorno: 60, corContorno: "#ffffff" }],
    ],
    frases: [
      ["Unhas feitas", "semana salva"], ["Agenda aberta", "chama pra marcar"],
      ["Antes e depois", "olha a diferença"], ["Cílios novos", "olhar de outro nível"],
      ["Cor da semana", "qual você escolhe?"], ["Manutenção", "em dia"],
      ["Resultado", "ficou um sonho"], ["Último horário", "quem vem?"],
    ],
  },
  {
    nome: "Maternidade",
    visuais: [
      ["Carinho", "Fofinho", { cor2: "#f4a6b8", enfeites: ["coracoes"] }],
      ["Diário", "Caderno", { enfeites: ["sublinhado"] }],
      ["Nuvem", "Delicado", { etiqueta: "balao", corEtiqueta: "#cfe6ff", vao: 8 }],
      ["Azulzinho", "Pincel", { cor: "#cfe6ff", emojis: ["🤍"], emojiPos: "acima" }],
      ["Memória", "Romântico", { arranjo: "encaixada", vao: 14 }],
      ["Festinha", "Retrô", { cor: "#ffd84d", cor2: "#ffffff", enfeites: ["brilhos", "tracinhos"] }],
    ],
    frases: [
      ["Meu mundinho", "cabe num abraço"], ["Soneca", "silêncio, por favor"],
      ["Descobertas", "um dia de cada vez"], ["Mãe real", "café frio e amor quente"],
      ["Cresceu tanto", "para o tempo!"], ["Passeio", "do nosso jeitinho"],
      ["Primeira vez", "pra guardar sempre"], ["Hora do banho", "festa garantida"],
    ],
  },
  {
    nome: "Casa",
    visuais: [
      ["Aconchego", "Elegante", { emojis: ["🏡"], emojiPos: "acima" }],
      ["Recado", "Caderno", { etiqueta: "faixa", etiquetaOnde: "ambas", corEtiqueta: "#ffe9c7", vao: 4 }],
      ["Limpinho", "Moderno", { enfeites: ["brilhos"] }],
      ["Verde", "Pincel", { cor: "#7bd88f", cor2: "#ffffff" }],
      ["Revista", "Revista", { etiqueta: "faixa", corEtiqueta: "#ffffff", vao: 4 }],
      ["Leve", "Manuscrito fino", { enfeites: ["sublinhado", "coracoes"] }],
    ],
    frases: [
      ["Lar doce lar", "meu cantinho"], ["Faxina feita", "agora eu descanso"],
      ["Casa cheirosa", "a melhor sensação"], ["Mão na massa", "hoje tem organização"],
      ["Roupa lavada", "vitória do dia"], ["Cantinho novo", "amei o resultado"],
      ["Domingo", "de pijama"], ["Plantinhas", "regadas e felizes"],
    ],
  },
  {
    // Estilo "blogueira": letra de mão e desenhinhos. Nas frases, \n quebra a linha e *palavra* fica em negrito.
    nome: "Blogueira",
    visuais: [
      ["Bom dia", "Amiguinha", { etiqueta: "pilula", corEtiqueta: "#ffffff", vao: 8 }],
      ["Praia", "Praiana", { etiqueta: "vidro", corEtiqueta: "#ffffff", enfeites: ["sol"], vao: 8 }],
      ["Nosso dia", "Fininha", { arranjo: "acima", enfeites: ["amor"], tam2: 90, vao: 10 }],
      ["Pausa", "Fininha", { etiqueta: "circulo", corEtiqueta: "#ffffff", enfeites: ["carinha"], vao: 12 }],
      ["Cinema", "Redondinha", { alinhar: "esquerda", emojis: ["🍿"], emojiPos: "depois" }],
      ["Leve", "Amiguinha", { enfeites: ["carinha", "coracoes"], vao: 6 }],
      ["Verão", "Praiana", { cor: "#ffd84d", cor2: "#ffffff", enfeites: ["sol"], vao: 8 }],
      ["Look", "Redondinha", { etiqueta: "pilula", corEtiqueta: "#f4a6b8", enfeites: ["brilhos"], vao: 8 }],
      ["Neon", "Amiguinha", { forca: 0, brilho: 60, corBrilho: "#ff5fa2", vao: 8 }],
      ["Pôr do sol", "Praiana", { degrade: "#ffd36b,#ff5f9e", anguloDegrade: 90, vao: 8 }],
      ["Algodão-doce", "Amiguinha", { degrade: "#ff9ecb,#9ec5ff", anguloDegrade: 0, vao: 8 }],
      ["Viagem", "Redondinha", { etiqueta: "vidro", corEtiqueta: "#16161a", emojis: ["✈️"], emojiPos: "acima", vao: 8 }],
    ],
    frases: [
      ["Hoje eu *acordei*\nbem disposta", "bora fazer acontecer"], ["Esse céu.\nEssa *paz*.", "gratidão"],
      ["Dia de *sol*,\ncabelo ao vento", "praia garantida"], ["Nosso *dia* 10", "feliz mês da gente"],
      ["Pausa pra respirar\ne *recomeçar*", "um dia de cada vez"], ["Sessão *cinema*\nem casa", "pipoca e edredom"],
      ["Look de *hoje*\nsimples e leve", "do meu jeitinho"], ["Sexta-feira\nchegou *chegando*", "agora é só alegria"],
      ["Mala pronta,\n*bora* viajar", "destino: descansar"], ["Domingo\nde *nada*", "e tá tudo bem"],
    ],
  },
  {
    // Para abrir e fechar o dia nos stories.
    nome: "Bom dia e boa noite",
    visuais: [
      ["Bom dia", "Dançante", { cor: "#ffd84d", cor2: "#ffffff", enfeites: ["sol"], vao: 8 }],
      ["Café da manhã", "Docinho", { etiqueta: "pilula", corEtiqueta: "#ffffff", emojis: ["☕"], vao: 8 }],
      ["Raio de sol", "Surf", { degrade: "#ffd36b,#ff8fa3", anguloDegrade: 90 }],
      ["Segunda", "Cartaz", { efeito: "relevo", cor: "#ffd84d" }],
      ["Boa noite", "Sofisticada", { cor: "#e8d9ff", brilho: 50, corBrilho: "#a58bea", enfeites: ["brilhos"], emojis: ["🌙"], emojiPos: "acima" }],
      ["Lua", "Minimal", { cor: "#ffffff", enfeites: ["brilhos"], vao: 10 }],
      ["Domingo", "Bilhete", { etiqueta: "vidro", corEtiqueta: "#ffffff", vao: 8 }],
      ["Sextou", "Gibi", { efeito: "adesivo", corContorno: "#ff4f9a", cor: "#ff4f9a" }],
      ["Acordei", "Suave", { degrade: "#a6e3ff,#c9a9ff", anguloDegrade: 0 }],
      ["Gratidão", "Docinho", { arranjo: "acima", enfeites: ["coracoes"], cor: "#f4a6b8" }],
    ],
    frases: [
      ["Bom dia,\n*princesa*", "o dia é seu"], ["Café quentinho\ne *alma* leve", "bom dia"],
      ["Boa noite,\n*sonhos* lindos", "descanse bem"], ["Segunda-feira\ncom *calma*", "um passo de cada vez"],
      ["Hoje eu *agradeço*", "por tudo que tenho"], ["Domingo é dia\nde *preguiça*", "e tá tudo certo"],
      ["Sextou com\n*gosto* de festa", "bora comemorar"], ["Acordei *grata*", "e pronta pra brilhar"],
    ],
  },
  {
    // Declarações, saudade e datas especiais.
    nome: "Amor e casal",
    visuais: [
      ["Te amo", "Dançante", { cor: "#ff4f9a", enfeites: ["coracoes"], brilho: 40, corBrilho: "#ff4f9a" }],
      ["Meu amor", "Docinho", { efeito: "rose", estrelas: 35 }],
      ["Namorada", "Sofisticada", { etiqueta: "balao", corEtiqueta: "#ffffff", vao: 6 }],
      ["Casal", "Moda", { cor: "#ffffff", enfeites: ["amor"], vao: 10 }],
      ["Saudade", "Fininha", { cor: "#f4a6b8", enfeites: ["sublinhado"] }],
      ["Date", "Bilhete", { etiqueta: "fita", corEtiqueta: "#f06292", vao: 6 }],
      ["Aniversário", "Chique", { efeito: "ouro", estrelas: 50 }],
      ["Coração", "Suave", { degrade: "#ffb3c7,#ff5f9e", anguloDegrade: 90, emojis: ["❤️"], emojiPos: "depois" }],
      ["Neon amor", "Cartaz", { forca: 0, brilho: 85, corBrilho: "#ff3d8b", cor: "#ffe0ee" }],
      ["Pra sempre", "Docinho", { efeito: "longa", cor: "#ffffff", enfeites: ["coracoes"] }],
    ],
    frases: [
      ["Te amo *hoje*\ne sempre", "meu bem"], ["Meu *lugar*\nfavorito é você", "com amor"],
      ["Mais um *mês*\nao seu lado", "feliz mês da gente"], ["Saudade *demais*\nde você", "volta logo"],
      ["Date *perfeito*\ncom a pessoa certa", "noite especial"], ["Feliz *aniversário*\nde namoro", "te escolheria sempre"],
      ["Você é meu\n*sempre*", "e pra sempre"], ["Amar é *simples*\ncom você", "meu coração"],
    ],
  },
  {
    // Férias, passeios e pôr do sol.
    nome: "Viagem e praia",
    visuais: [
      ["Praia", "Surf", { cor: "#ffffff", etiqueta: "pilula", corEtiqueta: "#4fd8c8", vao: 8 }],
      ["Férias", "Cartaz", { efeito: "adesivo", corContorno: "#ff9f45", cor: "#ff9f45" }],
      ["Verão", "Praiana", { degrade: "#ffd84d,#ff6b81", anguloDegrade: 45, enfeites: ["sol"], vao: 8 }],
      ["Mar", "Atual", { degrade: "#6cb8ff,#7bf0e0", anguloDegrade: 90 }],
      ["Mala", "Gibi", { etiqueta: "faixa", corEtiqueta: "#ffd84d", emojis: ["🧳"], emojiPos: "antes" }],
      ["Roteiro", "Minimal", { etiqueta: "vidro", corEtiqueta: "#16161a", enfeites: ["tracinhos"], vao: 8 }],
      ["Pôr do sol", "Dançante", { degrade: "#ffd36b,#ff5f9e", anguloDegrade: 90, brilho: 30, corBrilho: "#ff8fa3" }],
      ["Aventura", "Protesto", { efeito: "longa", cor: "#ffffff" }],
      ["Viajando", "Bilhete", { emojis: ["✈️"], emojiPos: "acima", cor: "#ffffff" }],
      ["Ilha", "Rabisco", { cor: "#ffd84d", enfeites: ["sol"], tam1: 115 }],
    ],
    frases: [
      ["Pé na *areia*\ne alma leve", "praia é vida"], ["Férias *chegaram*\nfinalmente", "modo descanso"],
      ["Verão em *todo*\nlugar", "protetor e sorriso"], ["O *mar*\nme chamou", "e eu fui"],
      ["Mala *pronta*\ncoração aberto", "bora viajar"], ["Roteiro do *dia*\npraia e pôr do sol", "sem pressa"],
      ["Esse *pôr do sol*\nnão tem preço", "gratidão"], ["Nova *aventura*\ncomeçando", "vem comigo"],
    ],
  },
  {
    // Palavras para motivar e inspirar.
    nome: "Frases e inspiração",
    visuais: [
      ["Foco", "Atual", { efeito: "relevo", cor: "#ffffff" }],
      ["Acredite", "Sofisticada", { cor: "#ffffff", efeito: "prata", estrelas: 30 }],
      ["Recomeço", "Minimal", { cor: "#ffffff", enfeites: ["sublinhado"], vao: 10 }],
      ["Gratidão", "Docinho", { cor: "#f9d29a", brilho: 35, corBrilho: "#f9d29a" }],
      ["Respira", "Rabisco", { cor: "#ffffff", tam1: 120 }],
      ["Mindset", "Moda", { etiqueta: "faixa", corEtiqueta: "#16161a", vao: 6 }],
      ["Sonhe", "Dançante", { degrade: "#d9c2ff,#f9a8d4", anguloDegrade: 0 }],
      ["Força", "Cartaz", { efeito: "ouro", estrelas: 35 }],
      ["Hoje", "Bilhete", { etiqueta: "balao", corEtiqueta: "#ffffff", vao: 6 }],
      ["Leve", "Suave", { cor: "#b8f2c8", enfeites: ["brilhos"] }],
    ],
    frases: [
      ["Acredite no\n*seu* tempo", "tudo floresce"], ["Respira e *recomeça*\nde novo", "você consegue"],
      ["Um dia *bom*\ncomeça com você", "comece agora"], ["Sonhe *grande*\ne comece pequeno", "hoje"],
      ["Seja a *luz*\nque você procura", "brilhe"], ["Foco na *meta*\ne fé no caminho", "sem desistir"],
      ["Tudo *passa*\ne você fica mais forte", "confie"], ["Você é *capaz*\nde coisas lindas", "acredite"],
    ],
  },
  {
    // Para divulgar produtos, ofertas e novidades.
    nome: "Promoção e vendas",
    visuais: [
      ["Promoção", "Cartaz", { etiqueta: "faixa", corEtiqueta: "#ff4f9a", emojis: ["🔥"], emojiPos: "acima" }],
      ["Oferta", "Gibi", { efeito: "adesivo", corContorno: "#e5484d", cor: "#e5484d" }],
      ["Lançamento", "Moda", { efeito: "ouro", estrelas: 45 }],
      ["Novidade", "Atual", { etiqueta: "pilula", corEtiqueta: "#a58bea", cor2: "#ffffff", vao: 8 }],
      ["Só hoje", "Protesto", { efeito: "longa", cor: "#ffd84d" }],
      ["Frete grátis", "Suave", { etiqueta: "balao", corEtiqueta: "#4fd8c8", emojis: ["🚚"], emojiPos: "depois", vao: 6 }],
      ["Últimas", "Cartaz", { efeito: "relevo", cor: "#ff4f9a" }],
      ["Chegou", "Chique", { etiqueta: "fita", corEtiqueta: "#b8923a", enfeites: ["brilhos"], vao: 6 }],
      ["Peça já", "Minimal", { etiqueta: "circulo", corEtiqueta: "#ffffff", emojis: ["👇"], emojiPos: "depois", vao: 10 }],
      ["Cupom", "Surf", { degrade: "#ffd36b,#ff5f9e", anguloDegrade: 90 }],
    ],
    frases: [
      ["*Promoção*\nsó até hoje", "aproveite"], ["Chegou a *novidade*\nque você esperava", "confira"],
      ["Últimas *unidades*\ncorre que acaba", "garanta a sua"], ["Frete *grátis*\nem todo o site", "só hoje"],
      ["Use o *cupom*\ne ganhe desconto", "link na bio"], ["Coleção *nova*\ndisponível agora", "vem ver"],
      ["Peça pelo *direct*\nentrega rápida", "chama a gente"], ["*Black* da loja\npreços imbatíveis", "só hoje"],
    ],
  },
  {
    // Letra fina em branco e desenhos de viagem, para pôr sobre a foto.
    nome: "Viagem (cursiva)",
    visuais: [
      ["Bora viajar", "Caneta", { cor: "#ffffff", enfeites: ["aviao"], fontePequena: "Rabiscada" }],
      ["Malas prontas", "Dançante", { cor: "#ffffff", fontePequena: "Gravura", espaco2: 45, maiusc2: true, enfeites: ["malas"] }],
      ["Rumo ao destino", "Docinho", { cor: "#ffffff", curva: 30, enfeites: ["estrelas"] }],
      ["Férias", "Italiana", { cor: "#ffffff", maiusc1: true, espaco1: 20, fontePequena: "Sereno", espaco2: 30, maiusc2: true }],
      ["Papel", "Rabiscada", { etiqueta: "papel", corEtiqueta: "#ffffff", etiquetaOnde: "ambas", cor: "#3b2a33", enfeites: ["aviao"], vao: 6 }],
      ["Diário", "Bilhete", { etiqueta: "vidro", corEtiqueta: "#ffffff", cor: "#ffffff", vao: 8 }],
      ["Sol e mar", "Surf", { degrade: "#ffd36b,#ff8fa3", anguloDegrade: 90, curva: -35 }],
      ["Check-in", "Limpa", { efeito: "eco", cor: "#ffffff" }],
    ],
    frases: [
      ["Bora viajar\n*sem* pressa", "o mundo espera"], ["Malas *prontas*\ncoração aberto", "destino: felicidade"],
      ["Rumo ao *destino*\nque me faz bem", "vem comigo"], ["Férias *chegaram*\nfinalmente", "modo descanso"],
      ["Diário de *viagem*\ndia 1", "memórias do caminho"], ["Check-in *feito*\nbora aproveitar", "vida boa"],
      ["Pôr do sol\nem *qualquer* lugar", "gratidão"], ["Viajar é *colecionar*\nmomentos", "sempre"],
    ],
  },
  {
    // Promoção, novidades e looks em letras elegantes.
    nome: "Loja (editorial)",
    visuais: [
      ["Promoção", "Cartaz", { efeito: "eco", cor: "#ffffff" }],
      ["Novidades", "Gravura", { espaco1: 25, maiusc1: true, fontePequena: "Dançante", cor: "#f2e8dc" }],
      ["Chegou", "Dançante", { fontePequena: "Atual", maiusc2: true, espaco2: 25, cor: "#ffd1e8" }],
      ["Coleção", "Italiana", { fontePequena: "Limpa", maiusc2: true, espaco2: 50, cor: "#ffffff", enfeites: ["estrelas"] }],
      ["Look", "Moda", { efeito: "ouro", estrelas: 30, fontePequena: "Sereno", espaco2: 35, maiusc2: true }],
      ["Preço", "Caneta", { etiqueta: "papel", enfeites: ["preco"], corEtiqueta: "#ffffff", cor: "#3b2a33", etiquetaOnde: "1", vao: 6 }],
      ["Sacola", "Atual", { enfeites: ["sacola"], etiqueta: "pilula", corEtiqueta: "#ff4f9a", vao: 8 }],
      ["Liquida", "Gibi", { efeito: "adesivo", corContorno: "#ff4f9a", cor: "#ff4f9a" }],
    ],
    frases: [
      ["*Promoção*\nimperdível", "só esta semana"], ["Novas *peças*\nchegando", "confira"],
      ["Chegou *tudo*\nque você queria", "vem ver"], ["Coleção *nova*\ndisponível agora", "peças limitadas"],
      ["Look do *dia*\nsimples e elegante", "do meu jeito"], ["Preço *especial*\nsó hoje", "garanta a sua"],
      ["Sua *sacola*\ncheia de estilo", "compre agora"], ["*Liquida*\nde verão", "descontos de verdade"],
    ],
  },
  {
    // Cursivas finas e tons de chocolate para confeitaria e restaurante.
    nome: "Comida e doces",
    visuais: [
      ["Humm", "Docinho", { cor: "#ffffff", enfeites: ["coracoes", "cupcake"] }],
      ["Café", "Caneta", { enfeites: ["cafe"], cor: "#f2e8dc", fontePequena: "Rabiscada" }],
      ["Chocolate", "Dançante", { cor: "#5b3a29", efeito: "adesivo", corContorno: "#5b3a29" }],
      ["Cardápio", "Italiana", { maiusc1: true, espaco1: 15, fontePequena: "Sereno", espaco2: 30, maiusc2: true, cor: "#f2e8dc" }],
      ["Fresquinho", "Suave", { degrade: "#ffd1a8,#ff8fa3", anguloDegrade: 90, enfeites: ["cupcake"] }],
      ["Peça já", "Cartaz", { etiqueta: "faixa", corEtiqueta: "#8a5a3c", cor: "#f2e8dc", vao: 6 }],
      ["Delivery", "Limpa", { etiqueta: "vidro", corEtiqueta: "#ffffff", cor: "#ffffff", maiusc1: true, espaco1: 20, vao: 8 }],
      ["Doce", "Docinho", { efeito: "rose", estrelas: 30 }],
    ],
    frases: [
      ["Humm, *que* delícia\nfeito com carinho", "encomende"], ["Café *quentinho*\ne pão na chapa", "bom dia"],
      ["Bolo de *pote*\nsabor chocolate", "peça o seu"], ["Cardápio *do dia*\nconfira", "hoje tem"],
      ["Doce *tentação*\npara adoçar o dia", "vem provar"], ["Peça já o *seu*\nentrega rápida", "chama no direct"],
      ["*Delivery* aberto\naté às 22h", "faça seu pedido"], ["Feito à *mão*\ncom amor", "sabor de casa"],
    ],
  },
  {
    // Tons de bege, marrom e creme, com letras de revista.
    nome: "Editorial terra",
    visuais: [
      ["Terra", "Sofisticada", { cor: "#e6d3b3" }],
      ["Café com leite", "Gravura", { cor: "#c9a27a", maiusc1: true, espaco1: 20 }],
      ["Bege", "Italiana", { cor: "#f2e8dc", fontePequena: "Limpa", maiusc2: true, espaco2: 40 }],
      ["Marrom", "Moda", { cor: "#5b3a29", efeito: "adesivo", corContorno: "#e6d3b3" }],
      ["Cinema", "Chique", { cor: "#e6d3b3", enfeites: ["estrelas"] }],
      ["Fotos do dia", "Minimal", { etiqueta: "papel", corEtiqueta: "#f2e8dc", cor: "#5b3a29", etiquetaOnde: "ambas", vao: 6 }],
      ["Cartas", "Caneta", { cor: "#f2e8dc", curva: 25 }],
      ["Areia", "Dançante", { degrade: "#e6d3b3,#c9a27a", anguloDegrade: 90 }],
    ],
    frases: [
      ["O *futuro*\nchegou", "e agora"], ["Um dia de *cada*\nvez", "com calma"],
      ["Fotos *do dia*\nmemórias soltas", "domingo"], ["Tudo *no seu*\ntempo", "respire"],
      ["Há *futuros*\nmeus escondidos", "além do hoje"], ["Cartas *de amor*\npara mim", "com carinho"],
      ["Pausa *longa*\ncafé e silêncio", "bom dia"], ["Toda marca\nnasce de um *porquê*", "e o seu?"],
    ],
  },
  {
    // Efeitos de loja: metal, relevo, adesivo e brilho.
    nome: "Premium",
    visuais: [
      ["Ouro", "Luxo", { efeito: "ouro", estrelas: 40, forca: 60 }],
      ["Prata", "Moderno", { efeito: "prata", estrelas: 30 }],
      ["Ouro rosé", "Romântico", { efeito: "rose", estrelas: 45 }],
      ["Relevo 3D", "Impacto", { efeito: "relevo", cor: "#ffd84d" }],
      ["Adesivo", "Fofinho", { efeito: "adesivo", corContorno: "#f06292", cor: "#f06292" }],
      ["Sombra longa", "Título", { efeito: "longa", cor: "#ffffff" }],
      ["Glitter", "Praiana", { estrelas: 80, degrade: "#ff9ecb,#a58bea", anguloDegrade: 45, brilho: 40, corBrilho: "#ff9ecb" }],
      ["Neon duplo", "Amiguinha", { forca: 0, brilho: 85, corBrilho: "#7bf0e0", cor: "#e9fffb", efeito: "adesivo", corContorno: "#7bf0e0" }],
    ],
    frases: [
      ["Feito com *amor*", "pra você"], ["Bom dia,\n*princesa*", "o dia é seu"],
      ["Você é\n*luz*", "brilhe sempre"], ["Hoje é\n*meu* dia", "sem pressa"],
      ["Promoção\nde *hoje*", "aproveite"], ["Sexta\n*linda*", "bora comemorar"],
    ],
  },
];

// Estilos básicos saíram da galeria: os modelos antigos usam letras mais diferentes.
const SUBSTITUTOS = {
  "Moderno": ["Bloco", "Estampa"], "Retrô": ["Cinema", "Sombra 3D"], "Impacto": ["Gordinha", "Bloco"],
  "Título": ["Estampa", "Moda forte"], "Surf": ["Pincelada", "Pincel largo"], "Suave": ["Balão", "Bolhas"],
  "Atual": ["Capa", "Editorial"], "Minimal": ["Charme", "Passarela"], "Limpa": ["Editorial", "Capa"],
  "Sereno": ["Passarela", "Charme"], "Cartaz": ["Moda forte", "Teatro"], "Gibi": ["Bolhão", "Gordinha"],
  "Pincel": ["Pincel largo", "Pincelada"], "Delicado": ["Assinatura retrô", "Pincel fino"],
  "Dançante": ["Pincelada", "Assinatura retrô"], "Caligrafia": ["Assinatura retrô", "Pincel fino"],
  "Fofinho": ["Balão", "Bolhas"], "Amiguinha": ["Bolhas", "Balão"], "Redondinha": ["Balão", "Pincel largo"],
  "Praiana": ["Bolhas", "Pincelada"], "Marcador": ["Giz seco", "Pincel largo"],
  "Manuscrito fino": ["Pincel fino", "Assinatura retrô"], "Fininha": ["Pincel fino", "Tinta"],
  "Docinho": ["Assinatura retrô", "Pincelada"],
};
let contadorDeSubstitutos = 0;
const trocarEstilo = (nome) => SUBSTITUTOS[nome] ? SUBSTITUTOS[nome][contadorDeSubstitutos++ % 2] : nome;
for (const tema of TEMAS) for (const v of tema.visuais) v[1] = trocarEstilo(v[1]);
