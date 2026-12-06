// Enfeites soltos na foto: cada um é um desenho separado que dá para mover, aumentar, girar e apagar.

let soltoAtivo = null;
let corDoSolto = "#ffffff";

// Desenho num canvas grande e recortado, para ficar nítido também na foto final.
function figuraDoSolto(tipo, valor, cor) {
  if (tipo === "emoji") return adesivoDeEmojis(valor, 300, 14, "#ffffff").canvas;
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

const DESENHOS_SOLTOS = ["coracao", "estrela", "brilho", "oval", "onda", "seta", "fita", "camera", "sol", "flor",
  "folha", "coroa", "raio", "lua", "nuvem", "balaofesta", "aviao", "concha", "cafe", "sacola", "batom", "lapis", "livro", "pinheiro"];
const EMOJIS_SOLTOS = ["📌", "❤️", "✨", "🌸", "☕", "📷", "🌿", "⭐", "🔥", "🦋", "🌞", "🎀", "✈️", "🛍️", "🎉", "🤍"];

function selecionarSolto(s) {
  soltoAtivo = s;
  const barra = document.getElementById("barraSolto");
  if (barra) barra.hidden = !s;
}

function copiarSolto() {
  if (!soltoAtivo) return;
  const s = { ...soltoAtivo, x: Math.min(0.95, soltoAtivo.x + 0.07), y: Math.min(0.95, soltoAtivo.y + 0.04) };
  foto.soltos.push(s);
  selecionarSolto(s);
  atualizar();
}

// Frente: por cima de tudo. Trás: atrás da frase.
function ordemDoSolto(atras) {
  if (!soltoAtivo) return;
  foto.soltos.splice(foto.soltos.indexOf(soltoAtivo), 1);
  soltoAtivo.atras = atras;
  if (atras) foto.soltos.unshift(soltoAtivo);
  else foto.soltos.push(soltoAtivo);
  mexeuNaFoto();
}

// Qual enfeite está embaixo do dedo? (o de cima vence)
function soltoNoPonto(ponto) {
  const naFrase = pontoNaFrase(ponto, foto);
  for (let i = foto.soltos.length - 1; i >= 0; i--) {
    const s = foto.soltos[i];
    if (s.atras && naFrase && s !== soltoAtivo) continue; // a frase está por cima dele
    const w = s.w * foto.base.width, h = w * (s.figura.height / s.figura.width);
    const dx = (ponto.x - s.x) * foto.base.width, dy = (ponto.y - s.y) * foto.base.height;
    const a = (-s.giro * Math.PI) / 180;
    const folga = foto.base.width * 0.03; // desenhos finos continuam fáceis de pegar
    if (Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) <= w / 2 + folga
      && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) <= h / 2 + folga) return s;
  }
  return null;
}

const aumentarSolto = (s, fator) => { s.w = Math.min(1.5, Math.max(0.04, s.w * fator)); };

function adicionarSolto(tipo, valor) {
  if (!foto) return;
  const figura = figuraDoSolto(tipo, valor, corDoSolto);
  const n = foto.soltos.length % 5;
  const largura = tipo === "emoji" ? 0.14 : ["oval", "onda"].includes(valor) ? 0.5 : valor === "fita" ? 0.3 : 0.2;
  const s = { figura, tipo, valor, cor: corDoSolto, atras: false, x: 0.3 + n * 0.1, y: 0.55 + n * 0.05, w: largura, giro: 0 };
  foto.soltos.push(s);
  selecionarSolto(s);
  fecharFolha();
  atualizar();
  avisar("Arraste o enfeite. Com dois dedos, aumente e gire.");
}

function apagarSolto() {
  if (!soltoAtivo) return;
  foto.soltos.splice(foto.soltos.indexOf(soltoAtivo), 1);
  selecionarSolto(null);
  atualizar();
}

// Contorno tracejado em volta do enfeite escolhido (só na prévia, não sai na foto salva).
function marcarSolto(ctx, fundo) {
  if (!soltoAtivo) return;
  const s = soltoAtivo;
  const w = s.w * fundo.width, h = w * (s.figura.height / s.figura.width);
  ctx.save();
  ctx.translate(s.x * fundo.width, s.y * fundo.height);
  ctx.rotate((s.giro * Math.PI) / 180);
  ctx.setLineDash([fundo.width * 0.015, fundo.width * 0.012]);
  ctx.lineWidth = Math.max(2, fundo.width * 0.004);
  ctx.strokeStyle = "#ff7fab";
  ctx.strokeRect(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16);
  ctx.restore();
}

function montarSoltos(pai) {
  const botao = (classe, texto, nome, aoTocar) => {
    const b = criar("button", classe, texto);
    b.type = "button";
    b.setAttribute("aria-label", nome);
    b.addEventListener("click", aoTocar);
    return b;
  };

  // botões em cima da foto para o enfeite escolhido
  const barra = criar("div", "barra-solto");
  barra.id = "barraSolto";
  barra.hidden = true;
  const mudarSolto = (f) => () => { if (soltoAtivo) { f(soltoAtivo); mexeuNaFoto(); } };
  barra.append(
    botao("chip", "−", "Diminuir enfeite", mudarSolto((s) => aumentarSolto(s, 1 / 1.15))),
    botao("chip", "+", "Aumentar enfeite", mudarSolto((s) => aumentarSolto(s, 1.15))),
    botao("chip", "↻", "Girar enfeite", mudarSolto((s) => { s.giro = darVolta(s.giro + 15); })),
    botao("chip", "Copiar", "Copiar enfeite", copiarSolto),
    botao("chip", "Frente", "Trazer para a frente", () => ordemDoSolto(false)),
    botao("chip", "Trás", "Levar para trás da frase", () => ordemDoSolto(true)),
    botao("chip", "Apagar", "Apagar enfeite", apagarSolto),
    botao("chip ativo", "OK", "Soltar enfeite", () => { selecionarSolto(null); mexeuNaFoto(); }));
  el("palco").append(barra);

  const grupo = criar("div", "grupo");
  const grade = criar("div", "grade-soltos");
  const pintar = () => {
    grade.replaceChildren(
      ...DESENHOS_SOLTOS.map((nome) => {
        const b = botao("solto", "", `Adicionar ${nome}`, () => adicionarSolto("desenho", nome));
        const fig = figuraDoSolto("desenho", nome, corDoSolto);
        const mini = novoCanvas(96, 96);
        const k = Math.min(86 / fig.width, 86 / fig.height);
        mini.getContext("2d").drawImage(fig, 48 - (fig.width * k) / 2, 48 - (fig.height * k) / 2, fig.width * k, fig.height * k);
        b.append(mini);
        return b;
      }),
      ...EMOJIS_SOLTOS.map((e) => botao("solto", e, `Adicionar ${e}`, () => adicionarSolto("emoji", e))));
  };

  const cores = criar("div", "cores");
  for (const [nome, cor] of CORES) {
    const b = botao("bolinha", "", `Cor do enfeite: ${nome}`, () => {
      corDoSolto = cor;
      cores.querySelectorAll(".bolinha").forEach((o) => o.classList.toggle("ativo", o === b));
      pintar();
    });
    b.style.background = cor;
    if (cor === corDoSolto) b.classList.add("ativo");
    cores.append(b);
  }
  grupo.append(criar("span", "rotulo", "Enfeites soltos: toque para pôr na foto"), cores, grade);
  pai.prepend(grupo);
  pintar();
}
