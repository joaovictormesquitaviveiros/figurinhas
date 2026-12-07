// Enfeites soltos na foto: cada um é um desenho separado que dá para mover, aumentar, girar e apagar.

let soltoAtivo = null;
let corDoSolto = "#ffffff";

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

const DESENHOS_SOLTOS = ["coracao", "estrela", "brilho", "oval", "onda", "seta", "fita", "camera", "sol", "flor",
  "folha", "coroa", "raio", "lua", "nuvem", "balaofesta", "aviao", "concha", "cafe", "sacola", "batom", "lapis", "livro", "pinheiro"];
const DESENHOS_DE_BEBIDA = [["gotas", "Gotinhas"], ["risquinhos", "Risquinhos"], ["carinhaAmor", "Carinha"], ["liquido", "Líquido embaixo"]];
const EMOJIS_DE_BEBIDA = ["🍒", "🍓", "🍋", "🍊", "🌿", "🍉", "🍍", "🍹", "🍸", "🥂", "🍺", "🧊"];
const PALAVRAS_DE_FUNDO = ["DRINK", "GELADA", "SEXTOU", "VERÃO"];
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
  const palavra = tipo === "palavra";
  const largura = palavra ? 0.9 : tipo === "emoji" ? 0.14 : ["oval", "onda", "liquido"].includes(valor) ? 0.5 : valor === "fita" ? 0.3 : 0.2;
  // a palavra grande entra atrás da frase, no alto da foto
  const s = { figura, tipo, valor, cor: corDoSolto, atras: palavra, x: palavra ? 0.5 : 0.3 + n * 0.1, y: palavra ? 0.27 : 0.55 + n * 0.05, w: largura, giro: 0 };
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
  const gradeBebida = criar("div", "grade-soltos");
  const botaoDeDesenho = (nome, rotulo = nome) => {
    const b = botao("solto", "", `Adicionar ${rotulo}`, () => adicionarSolto("desenho", nome));
    const fig = figuraDoSolto("desenho", nome, corDoSolto);
    const mini = novoCanvas(96, 96);
    const k = Math.min(86 / fig.width, 86 / fig.height);
    mini.getContext("2d").drawImage(fig, 48 - (fig.width * k) / 2, 48 - (fig.height * k) / 2, fig.width * k, fig.height * k);
    b.append(mini);
    return b;
  };
  const botaoDeEmoji = (e) => botao("solto", e, `Adicionar ${e}`, () => adicionarSolto("emoji", e));
  const pintar = () => {
    grade.replaceChildren(...DESENHOS_SOLTOS.map((n) => botaoDeDesenho(n)), ...EMOJIS_SOLTOS.map(botaoDeEmoji));
    gradeBebida.replaceChildren(...DESENHOS_DE_BEBIDA.map(([n, r]) => botaoDeDesenho(n, r)), ...EMOJIS_DE_BEBIDA.map(botaoDeEmoji));
  };

  // caneta branca: usa o desenho à mão que já existe, com um botão fácil de parar
  const botaoDesenhar = [...pai.querySelectorAll("button")].find((b) => b.textContent === "Desenhar");
  const caneta = botao("chip ativo", "Caneta branca: contornar o copo", "Contornar com a caneta branca", () => {
    selecionarSolto(null);
    Object.assign(pincel, { cor: "#ffffff", grossura: 0.006 });
    if (!(pincel.ligado && pincel.modo === "linha")) botaoDesenhar.click();
    fecharFolha();
    avisar("Passe o dedo em volta do copo. Depois toque em Pronto.");
  });
  const barraDaCaneta = criar("div", "barra-solto");
  barraDaCaneta.id = "barraCaneta";
  barraDaCaneta.hidden = true;
  barraDaCaneta.append(
    botao("chip", "Desfazer traço", "Desfazer o último traço", () => { foto.tracos.pop(); mexeuNaFoto(); }),
    botao("chip ativo", "Pronto", "Parar de desenhar", () => { if (pincel.ligado) botaoDesenhar.click(); avisar(""); }));
  el("palco").append(barraDaCaneta);
  new MutationObserver(() => {
    barraDaCaneta.hidden = !(el("palco").hasAttribute("data-desenho") && pincel.modo === "linha");
  }).observe(el("palco"), { attributes: true, attributeFilter: ["data-desenho"] });

  const palavras = criar("div", "fila");
  palavras.append(...PALAVRAS_DE_FUNDO.map((p) => botao("chip", p, `Palavra transparente ${p}`, () => adicionarSolto("palavra", p))));
  const filaCaneta = criar("div", "fila");
  filaCaneta.append(caneta);
  const bebidas = criar("div", "grupo");
  bebidas.append(criar("span", "rotulo", "Para bebidas e copos"), filaCaneta, gradeBebida,
    criar("span", "rotulo", "Palavra grande transparente"), palavras);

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
  grupo.append(criar("span", "rotulo", "Enfeites soltos: toque para pôr na foto"), cores, bebidas,
    criar("span", "rotulo", "Outros enfeites"), grade);
  pai.prepend(grupo);
  pintar();
}
