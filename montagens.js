// Montagens pela foto: a pessoa diz o que é a foto e o app monta frase + enfeites em cima dela.
// Tudo no aparelho. O app não reconhece objetos: ele estima onde está o assunto pelos detalhes da imagem.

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

async function criarMontagem([letra, linha1, linha2, enfeite], olhar, analise, indiceNaTela) {
  const [nomeTema, nomeVisual] = MOLDES_DE_MONTAGEM[letra].split("/");
  const visual = TEMAS.find((t) => t.nome === nomeTema)?.visuais.find((v) => v[0] === nomeVisual);
  if (!visual) return null;
  const indice = estiloDoVisual(visual);
  const ajustes = { ...ajustesDoVisual(visual), emojis: [], enfeites: [] };
  // quem já escreveu a própria frase continua com ela
  if (estado.textoMexido && el("linha1").value.trim()) { linha1 = el("linha1").value; linha2 = el("linha2").value; }
  const op = { ...ajustes, linha1, linha2 };
  await carregarFontes(op);
  let figura = desenhar(ESTILOS[indice], op, ESCALA_DA_PREVIA);
  if (!figura || !foto) return null;

  const { width: L, height: A } = foto.base;
  const fw = Math.min(0.78, (0.24 * A * figura.width) / (figura.height * L));
  const fh = (fw * figura.height * L) / (figura.width * A);

  // a frase vai para o alto ou para baixo: o lado mais calmo e longe do assunto
  let melhor = null;
  for (const cy of [fh / 2 + 0.05, fh / 2 + 0.1, 1 - fh / 2 - 0.06]) {
    const area = medirArea(analise, 0.5, cy, fw, fh);
    const nota = area.desvio + 60 * Math.max(0, 0.3 - Math.abs(cy - olhar.cy)) * 3 + (cy > 0.5 ? 12 : 0);
    if (!melhor || nota < melhor.nota) melhor = { cy, nota, media: area.media };
  }

  // um pouco de variação: em cada segunda montagem, os enfeites pegam a cor da foto
  let corDosEnfeites = indiceNaTela % 2 ? olhar.cor : "#ffffff";
  // em foto clara, enfeite branco some: usa traço escuro
  if (medirArea(analise, olhar.cx, olhar.cy, olhar.sx * 2, olhar.sy * 2).media > 175) corDosEnfeites = "#16161a";
  if (melhor.media > 185) {
    ajustes.cor = ajustes.cor2 = "#16161a";
    figura = desenhar(ESTILOS[indice], { ...ajustes, linha1, linha2 }, ESCALA_DA_PREVIA);
  }
  return {
    indice, ajustes, linha1, linha2, figura, fw, x: 0.5, y: melhor.cy,
    k: (fw * L) / (figura.width / ESCALA_DA_PREVIA),
    soltos: enfeitesDaMontagem(enfeite, olhar, melhor.cy, corDosEnfeites),
  };
}

function miniaturaDaMontagem(destino, m) {
  const largura = 320;
  const altura = Math.round((largura * foto.mini.height) / foto.mini.width);
  destino.width = largura;
  destino.height = altura;
  const ctx = destino.getContext("2d");
  ctx.drawImage(foto.mini, 0, 0, largura, altura);
  const solto = (s) => desenharItem(ctx, destino, s.figura, s.w * largura, s.x, s.y, s.giro, true);
  m.soltos.filter((s) => s.atras).forEach(solto);
  desenharItem(ctx, destino, m.figura, m.fw * largura, m.x, m.y, 0, true);
  m.soltos.filter((s) => !s.atras).forEach(solto);
}

function usarMontagem(m) {
  if (!foto) return;
  selecionarSolto(null);
  el("linha1").value = m.linha1;
  el("linha2").value = m.linha2;
  estado.ajustes = { ...m.ajustes, enfeites: [], emojis: [] };
  Object.assign(foto, { x: m.x, y: m.y, k: m.k, giro: 0, mexida: true, reforco: true });
  foto.soltos = m.soltos.map((s) => ({ ...s }));
  escolherEstilo(m.indice);
  irPara("editor");
  setTimeout(() => { if (foto) { sincronizarFoto(); mexeuNaFoto(); } }, 300);
}

// ---------- a tela ----------

let telaDeMontagens = null;
let rodadaDeMontagens = 0;

function fecharMontagens() {
  rodadaDeMontagens++;
  telaDeMontagens?.remove();
  telaDeMontagens = null;
}

function abrirMontagens() {
  if (!foto) return;
  fecharMontagens();
  const tela = criar("div", "montagens");
  tela.setAttribute("role", "dialog");
  tela.setAttribute("aria-label", "Montagens para a sua foto");
  const caixa = criar("div");
  const topo = criar("header");
  topo.append(criar("strong", "", "O que é a sua foto?"), botaoSimples("chip", "Fechar", fecharMontagens));
  const tipos = criar("div", "tipos-de-foto");
  const aviso = criar("p", "rotulo", "Toque no tipo e veja montagens prontas em cima da foto. Nada sai do aparelho.");
  const grade = criar("div", "grade-montagens");
  let escolhido = -1, pagina = 0;
  const outras = botaoSimples("chip", "Ver outras", () => { pagina++; mostrar(); });
  outras.hidden = true;

  async function mostrar() {
    const minhaVez = ++rodadaDeMontagens;
    const receitas = MONTAGENS_POR_FOTO[escolhido][1];
    const olhar = lerAFoto();
    const analise = analisarFoto(foto.mini);
    grade.replaceChildren();
    aviso.textContent = "Montando...";
    for (let i = 0; i < 4; i++) {
      const m = await criarMontagem(receitas[(pagina * 4 + i) % receitas.length], olhar, analise, i);
      if (minhaVez !== rodadaDeMontagens || !foto) return;
      if (!m) continue;
      const b = botaoSimples("montagem", "", () => { fecharMontagens(); usarMontagem(m); });
      b.setAttribute("aria-label", `Usar a montagem ${m.linha1.replace("\n", " ")}`);
      const c = criar("canvas");
      b.append(c);
      grade.append(b);
      miniaturaDaMontagem(c, m);
    }
    aviso.textContent = "Toque na que gostar. Depois arraste os enfeites para o lugar certo.";
    outras.hidden = false;
  }

  MONTAGENS_POR_FOTO.forEach(([nome], i) => {
    const b = botaoSimples("chip", nome, () => {
      escolhido = i;
      pagina = 0;
      tipos.querySelectorAll(".chip").forEach((o) => o.classList.toggle("ativo", o === b));
      mostrar();
    });
    tipos.append(b);
  });

  caixa.append(topo, tipos, aviso, grade, outras);
  tela.append(caixa);
  document.body.append(tela);
  telaDeMontagens = tela;
}

function montarMontagens() {
  const botao = botaoSimples("chip ativo", "Ver montagens para esta foto", () => { if (foto) abrirMontagens(); });
  const fila = criar("div", "fila");
  fila.append(botao);
  el("controlesDaFoto").prepend(fila);

  // foto nova: já oferece as montagens
  const aoAbrirBase = aoAbrirFoto;
  aoAbrirFoto = () => { aoAbrirBase(); abrirMontagens(); };
  const tirarBase = tirarFoto;
  tirarFoto = () => { fecharMontagens(); tirarBase(); };
}

montarMontagens();
