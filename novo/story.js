// Criar story: foto na tela toda, um esfumado e o texto por cima. Salva em 1080 x 1920.
// Formatos e letras próprios do app (letras gratuitas que já estavam nele).

const STORY_L = 1080, STORY_A = 1920;

// letra = [família, peso]
const LETRAS_DE_STORY = [
  ["Do formato", null], ["Clássica", ["F Cormorant", 600]], ["Manuscrita", ["F Great Vibes", 400]], ["Forte", ["F Anton", 400]],
  ["Revista", ["F Gloock", 400]], ["Chique", ["F Yeseva", 400]], ["Alta", ["F Bebas", 400]], ["Redonda", ["F Lilita", 400]],
  ["Dançante", ["F Dancing", 700]], ["Praia", ["F Pacifico", 400]], ["Luxo", ["F Marcellus", 400]], ["Retrô", ["F Shrikhand", 400]],
];

const FORMATOS_DE_STORY = [
  { nome: "Delicado", centro: true, titulo: ["F Cormorant", 600], corpo: ["F Jost", 400], tam: 128 },
  { nome: "Destaque", titulo: ["F Anton", 400], corpo: ["F Quicksand", 500], tam: 168, maiusculas: true },
  { nome: "Legenda no alto", centro: true, alto: true, titulo: ["F Marcellus", 400], corpo: ["F Jost", 400], tam: 72, tamCorpo: 54 },
  { nome: "Chamada", centro: true, titulo: ["F Great Vibes", 400], corpo: ["F Josefin", 400], tam: 168, linha: true },
  { nome: "Lista", titulo: ["F Bebas", 400], corpo: ["F Quicksand", 500], tam: 140, lista: true },
  { nome: "Revista", titulo: ["F Gloock", 400], corpo: ["F Josefin", 400], tam: 138, linha: true },
  { nome: "Selo", titulo: ["F Lilita", 400], corpo: ["F Jost", 400], tam: 124, selo: true },
  { nome: "Cartão", centro: true, cartao: true, titulo: ["F Yeseva", 400], corpo: ["F Jost", 400], tam: 104 },
];

const CORES_DO_TEXTO = [["Preto", "#1c1a18"], ["Branco", "#ffffff"], ["Vinho", "#6d1f3a"], ["Café", "#5a3b28"], ["Rosa", "#c2477a"], ["Verde", "#2f5d4a"], ["Azul", "#233a63"], ["Dourado", "#a8802f"]];
const CORES_DO_ESFUMADO = [["Branco", "#ffffff"], ["Creme", "#f6ead9"], ["Rosado", "#f8dbe2"], ["Lilás", "#e6dcf6"], ["Menta", "#dcefe4"], ["Preto", "#0f0d0c"]];

const story = {
  foto: null, zoom: 1, px: 0.5, py: 0.5, formato: 0, letra: 0, cor: "#1c1a18", fundo: "#ffffff", forca: 95, sobe: 0, tamanho: 100,
  chamada: "", titulo: "Seu título aqui", legenda: "Escreva sua legenda", nome: localStorage.getItem("figurinhas.story-nome") || "",
};

let telaDoStory = null;
let arquivoDoStory = null;
let esperaDoStory = null;

function comAlfa(cor, alfa) {
  const n = parseInt(cor.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${alfa})`;
}

// quebra o texto em linhas que cabem na largura
function quebrar(ctx, texto, largura) {
  const linhas = [];
  for (const paragrafo of texto.split("\n")) {
    let linha = "";
    for (const palavra of paragrafo.split(/\s+/).filter(Boolean)) {
      const junta = linha ? `${linha} ${palavra}` : palavra;
      if (linha && ctx.measureText(junta).width > largura) {
        linhas.push(linha);
        linha = palavra;
      } else linha = junta;
    }
    if (linha) linhas.push(linha);
  }
  return linhas;
}

// os blocos de texto, de cima para baixo, já medidos
function blocosDoStory(ctx, f, largura) {
  const [familiaT, pesoT] = LETRAS_DE_STORY[story.letra][1] || f.titulo;
  const [familiaC, pesoC] = f.corpo;
  const k = story.tamanho / 100;
  const blocos = [];
  const bloco = (texto, familia, peso, tam, { alto = 1.2, antes = 0, espaco = 0, selo = false } = {}) => {
    if (!texto.trim()) return;
    let linhas, t = tam * k;
    for (;;) {
      ctx.font = `${peso} ${t}px "${familia}", ${EMOJIS}, sans-serif`;
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${espaco}px`;
      linhas = quebrar(ctx, texto, largura);
      // uma palavra comprida diminui a letra até caber
      if (t < 30 || linhas.every((l) => ctx.measureText(l).width <= largura)) break;
      t *= 0.92;
    }
    blocos.push({ linhas, fonte: ctx.font, tam: t, alto: t * alto, antes: blocos.length ? antes : 0, espaco, selo });
  };
  bloco(f.selo ? (story.chamada || "NOVIDADE").toUpperCase() : story.chamada, familiaC, pesoC, 42, { selo: Boolean(f.selo) });
  bloco(f.maiusculas ? story.titulo.toUpperCase() : story.titulo, familiaT, pesoT, f.tam, { alto: 1.08, antes: 22 });
  if (f.linha && (story.titulo || story.legenda)) blocos.push({ risco: true, linhas: [], alto: 0, antes: 34 });
  const legenda = f.lista ? story.legenda.split("\n").filter((l) => l.trim()).map((l) => `✓ ${l.trim()}`).join("\n") : story.legenda;
  bloco(legenda, familiaC, pesoC, f.tamCorpo || 46, { alto: 1.35, antes: 34 });
  return blocos;
}

const alturaDoBloco = (b) => b.antes + (b.risco ? 4 : b.linhas.length * b.alto + (b.selo ? 34 : 0));

function pintarStory() {
  if (!telaDoStory) return;
  const tela = telaDoStory.querySelector("canvas");
  const ctx = tela.getContext("2d");
  const f = FORMATOS_DE_STORY[story.formato];
  ctx.clearRect(0, 0, STORY_L, STORY_A);

  if (story.foto) {
    const k = Math.max(STORY_L / story.foto.width, STORY_A / story.foto.height) * story.zoom;
    const w = story.foto.width * k, h = story.foto.height * k;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(story.foto, (STORY_L - w) * story.px, (STORY_A - h) * story.py, w, h);
  } else {
    const g = ctx.createLinearGradient(0, 0, STORY_L, STORY_A);
    g.addColorStop(0, "#8c7b72");
    g.addColorStop(1, "#c9b3a6");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, STORY_L, STORY_A);
  }

  ctx.textBaseline = "alphabetic";
  const margem = f.cartao ? 130 : 96;
  const largura = STORY_L - margem * 2;
  const blocos = blocosDoStory(ctx, f, largura);
  const total = blocos.reduce((soma, b) => soma + alturaDoBloco(b), 0);
  const fimDeBaixo = story.nome ? 1690 : 1780;
  const topo = entre((f.alto ? 170 : fimDeBaixo - total) - story.sobe * 6, 110, STORY_A - total - 110);
  const alfa = story.forca / 100;

  if (f.cartao) {
    ctx.fillStyle = comAlfa(story.fundo, alfa);
    retanguloRedondo(ctx, 60, topo - 60, STORY_L - 120, total + 120, 44);
    ctx.fill();
  } else if (total) {
    const emCima = topo + total / 2 < STORY_A / 2;
    const cheio = emCima ? topo + total + 20 : topo - 20;
    const some = emCima ? cheio + 380 : cheio - 380;
    const g = ctx.createLinearGradient(0, some, 0, cheio);
    g.addColorStop(0, comAlfa(story.fundo, 0));
    g.addColorStop(0.55, comAlfa(story.fundo, alfa * 0.75));
    g.addColorStop(1, comAlfa(story.fundo, alfa));
    ctx.fillStyle = g;
    if (emCima) ctx.fillRect(0, 0, STORY_L, some);
    else ctx.fillRect(0, some, STORY_L, STORY_A - some);
  }

  // nome embaixo da foto quando o texto está no alto: um esfumado curto atrás dele
  if (story.nome && total && (f.cartao || topo + total / 2 < STORY_A / 2)) {
    const g = ctx.createLinearGradient(0, 1640, 0, STORY_A);
    g.addColorStop(0, comAlfa(story.fundo, 0));
    g.addColorStop(1, comAlfa(story.fundo, alfa));
    ctx.fillStyle = g;
    ctx.fillRect(0, 1640, STORY_L, STORY_A - 1640);
  }

  const x = f.centro ? STORY_L / 2 : margem;
  ctx.textAlign = f.centro ? "center" : "left";
  let y = topo;
  for (const b of blocos) {
    y += b.antes;
    ctx.fillStyle = ctx.strokeStyle = story.cor;
    if (b.risco) {
      ctx.fillRect(f.centro ? x - 150 : x, y, 300, 3);
      y += 4;
      continue;
    }
    ctx.font = b.fonte;
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${b.espaco}px`;
    if (b.selo) {
      const w = ctx.measureText(b.linhas[0]).width + 64;
      retanguloRedondo(ctx, f.centro ? x - w / 2 : x, y, w, b.alto + 24, (b.alto + 24) / 2);
      ctx.fill();
      ctx.fillStyle = corQueContrasta(story.cor);
      ctx.fillText(b.linhas[0], f.centro ? x : x + 32, y + 12 + b.alto / 2 + b.tam * 0.35);
      y += b.linhas.length * b.alto + 34;
      continue;
    }
    for (const linha of b.linhas) {
      ctx.fillText(linha, x, y + b.alto / 2 + b.tam * 0.32);
      y += b.alto;
    }
  }

  if (story.nome) {
    ctx.font = '600 30px "F Jost", sans-serif';
    ctx.textAlign = "center";
    if ("letterSpacing" in ctx) ctx.letterSpacing = "9px";
    ctx.fillStyle = story.cor;
    ctx.shadowColor = story.fundo;
    ctx.shadowBlur = 18;
    ctx.fillText(story.nome.toUpperCase(), STORY_L / 2, 1812);
    ctx.shadowBlur = 0;
  }
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

  // o arquivo fica pronto antes do toque: o iPhone só compartilha se for na hora
  arquivoDoStory = null;
  clearTimeout(esperaDoStory);
  esperaDoStory = setTimeout(() => {
    tela.toBlob((blob) => { if (blob) arquivoDoStory = new File([blob], "story.jpg", { type: "image/jpeg" }); }, "image/jpeg", 0.92);
  }, 400);
}

// carrega as letras do formato antes de pintar
async function atualizarStory() {
  const f = FORMATOS_DE_STORY[story.formato];
  const letras = [LETRAS_DE_STORY[story.letra][1] || f.titulo, f.corpo, ["F Jost", 600]];
  const amostra = `${story.chamada}${story.titulo}${story.legenda}${story.nome}NOVIDADE` || "Aa";
  await Promise.allSettled(letras.map(([familia, peso]) => document.fonts.load(`${peso} 100px "${familia}"`, amostra)));
  pintarStory();
}

function salvarStory() {
  if (!story.foto) return avisoDoStory("Escolha uma foto primeiro.");
  if (!arquivoDoStory) return avisoDoStory("Preparando... toque em Salvar de novo.");
  if (navigator.canShare?.({ files: [arquivoDoStory] })) {
    navigator.share({ files: [arquivoDoStory] }).catch(() => {});
    return;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(arquivoDoStory);
  a.download = "story.jpg";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

function avisoDoStory(texto) {
  const p = telaDoStory?.querySelector(".story-aviso");
  if (!p) return;
  p.textContent = texto;
  setTimeout(() => { if (p.textContent === texto) p.textContent = ""; }, 2500);
}

// ---------- a tela ----------

function montarStory() {
  const tela = criar("div", "story");
  tela.setAttribute("role", "dialog");
  tela.setAttribute("aria-label", "Criar story");

  const arquivo = criar("input");
  arquivo.type = "file";
  arquivo.accept = "image/*";
  arquivo.hidden = true;
  arquivo.addEventListener("change", async () => {
    const escolhido = arquivo.files[0];
    if (!escolhido) return;
    try {
      story.foto = await createImageBitmap(escolhido, { imageOrientation: "from-image" });
    } catch {
      return avisoDoStory("Não consegui abrir essa foto.");
    }
    Object.assign(story, { zoom: 1, px: 0.5, py: 0.5 });
    tela.querySelector('[data-chave="zoom"]').value = 100;
    escolher.hidden = true;
    atualizarStory();
  });

  const topo = criar("header");
  topo.append(botaoSimples("chip", "‹ Voltar", () => { tela.hidden = true; }), criar("strong", "", "Story"), botaoSimples("chip ativo", "Salvar", salvarStory));

  const palco = criar("div", "story-palco");
  const canvas = criar("canvas");
  canvas.width = STORY_L;
  canvas.height = STORY_A;
  const escolher = botaoSimples("chip ativo story-escolher", "Escolher foto", () => arquivo.click());
  palco.append(canvas, escolher, criar("p", "story-aviso"));

  // arrastar a foto com o dedo
  let antes = null;
  canvas.addEventListener("pointerdown", (e) => {
    antes = { x: e.clientX, y: e.clientY };
    try { canvas.setPointerCapture(e.pointerId); } catch { /* alguns navegadores não deixam */ }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!antes || !story.foto) return;
    const r = canvas.getBoundingClientRect();
    const k = Math.max(STORY_L / story.foto.width, STORY_A / story.foto.height) * story.zoom;
    const sobraX = story.foto.width * k - STORY_L, sobraY = story.foto.height * k - STORY_A;
    const escala = STORY_A / r.height;
    if (sobraX > 1) story.px = entre(story.px - ((e.clientX - antes.x) * escala) / sobraX, 0, 1);
    if (sobraY > 1) story.py = entre(story.py - ((e.clientY - antes.y) * escala) / sobraY, 0, 1);
    antes = { x: e.clientX, y: e.clientY };
    pintarStory();
  });
  for (const fim of ["pointerup", "pointercancel"]) canvas.addEventListener(fim, () => { antes = null; });

  const abas = criar("nav");
  const corpos = [];
  const abrir = (n) => {
    [...abas.children].forEach((b, i) => b.classList.toggle("ativo", i === n));
    corpos.forEach((c, i) => { c.hidden = i !== n; });
  };
  const aba = (nome, ...nos) => {
    const n = corpos.length;
    abas.append(botaoSimples("", nome, () => abrir(n)));
    const corpo = criar("div", "story-corpo");
    corpo.append(...nos);
    corpos.push(corpo);
  };

  const fila = (rotulo, itens, atual, aoEscolher, bolinha) => {
    const caixa = criar("div", "story-fila");
    itens.forEach(([nome, valor], i) => {
      const b = botaoSimples(bolinha ? "bolinha-story" : "chip", bolinha ? "" : nome, () => {
        aoEscolher(valor, i);
        [...caixa.children].forEach((o) => o.classList.toggle("ativo", o === b));
        atualizarStory();
      });
      if (bolinha) {
        b.style.background = valor;
        b.dataset.cor = valor;
      }
      b.setAttribute("aria-label", `${rotulo}: ${nome}`);
      if (atual(valor, i)) b.classList.add("ativo");
      caixa.append(b);
    });
    const grupo = criar("div", "story-grupo");
    grupo.append(criar("span", "rotulo", rotulo), caixa);
    return grupo;
  };

  const deslizar = (rotulo, min, max, chave, fator = 1) => {
    const l = criar("label", "story-deslizar", rotulo);
    const i = criar("input");
    i.type = "range";
    i.min = min;
    i.max = max;
    i.value = story[chave] / fator;
    i.dataset.chave = chave;
    i.addEventListener("input", () => { story[chave] = Number(i.value) * fator; pintarStory(); });
    l.append(i);
    return l;
  };

  const campo = (chave, rotulo, linhas, maximo) => {
    const c = criar(linhas > 1 ? "textarea" : "input");
    if (linhas > 1) c.rows = linhas;
    c.maxLength = maximo;
    c.value = story[chave];
    c.placeholder = rotulo;
    c.setAttribute("aria-label", rotulo);
    c.addEventListener("input", () => {
      story[chave] = c.value;
      if (chave === "nome") localStorage.setItem("figurinhas.story-nome", c.value);
      atualizarStory();
    });
    return c;
  };

  aba("Formato", fila("Formato", FORMATOS_DE_STORY.map((f) => [f.nome, f]), (_, i) => i === story.formato, (_, i) => {
    story.formato = i;
    story.sobe = 0;
    tela.querySelector('[data-chave="sobe"]').value = 0;
  }));
  aba("Texto",
    campo("chamada", "Chamada pequena (opcional)", 1, 40),
    campo("titulo", "Título", 2, 70),
    campo("legenda", "Legenda (no formato Lista, um item por linha)", 4, 220),
    campo("nome", "Seu nome ou @", 1, 30),
    deslizar("Tamanho do texto", 60, 140, "tamanho"),
    deslizar("Subir ou descer o texto", -100, 100, "sobe"));
  aba("Letra e cor",
    fila("Letra do título", LETRAS_DE_STORY, (_, i) => i === story.letra, (_, i) => { story.letra = i; }),
    fila("Cor do texto", CORES_DO_TEXTO, (v) => v === story.cor, (v) => { story.cor = v; }, true),
    fila("Cor do esfumado", CORES_DO_ESFUMADO, (v) => v === story.fundo, (v) => {
      story.fundo = v;
      // texto sempre legível: claro no esfumado preto, escuro nos claros
      if (v === "#0f0d0c") story.cor = "#ffffff";
      else if (story.cor === "#ffffff") story.cor = "#1c1a18";
      tela.querySelectorAll('[aria-label^="Cor do texto"]').forEach((b) => b.classList.toggle("ativo", b.dataset.cor === story.cor));
    }, true),
    deslizar("Força do esfumado", 0, 100, "forca"));
  aba("Foto", botaoSimples("chip ativo", "Escolher outra foto", () => arquivo.click()), deslizar("Aproximar", 100, 300, "zoom", 0.01),
    criar("span", "rotulo", "Arraste a foto com o dedo para ajustar."));

  const painel = criar("div", "story-painel");
  painel.append(abas, ...corpos);
  tela.append(topo, palco, painel, arquivo);
  document.body.append(tela);
  abrir(0);
  return tela;
}

function abrirStory() {
  if (!telaDoStory) telaDoStory = montarStory();
  telaDoStory.hidden = false;
  atualizarStory();
}

const botaoStory = botaoSimples("opcao-inicio", "", abrirStory);
botaoStory.id = "inicioStory";
botaoStory.append(criar("strong", "", "Criar story"));
document.querySelector(".inicio-acoes").append(botaoStory);
