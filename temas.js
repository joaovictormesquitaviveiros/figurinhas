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
