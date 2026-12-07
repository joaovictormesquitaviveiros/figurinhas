// Tela mais limpa: desfazer no alto, nada embaixo da foto, botão de centralizar e dicas.

// ---------- dicas do que colocar ----------

// [frase, linha pequena, emoji, desenho, nome do desenho]
const DICAS = {
  Bebida: [["um brinde", "a nós", "🥂", "gotas", "gotinhas"], ["geladinha", "do jeito certo", "🍋", "risquinhos", "risquinhos"], ["sextou", "e eu mereço", "🍹", "brilho", "brilho"]],
  Comida: [["que delícia", "bom apetite", "😋", "coracao", "coração"], ["feito em casa", "com carinho", "🍰", "risquinhos", "risquinhos"], ["cafezinho", "pra adoçar o dia", "☕", "brilho", "brilho"]],
  Loja: [["novidade", "acabou de chegar", "✨", "seta", "seta"], ["promoção", "só hoje", "🛍️", "oval", "oval"], ["faça seu pedido", "chama no direct", "📲", "coracao", "coração"]],
  Passeio: [["que dia lindo", "aproveitando", "🌞", "aviao", "avião"], ["memórias", "para guardar", "📷", "brilho", "brilho"], ["partiu", "sem hora pra voltar", "✈️", "onda", "risco ondulado"]],
  Selfie: [["hoje sim", "gostei de mim", "💖", "brilho", "brilho"], ["bom dia", "meu povo", "🌸", "coracao", "coração"], ["look do dia", "simples e eu", "🎀", "estrela", "estrela"]],
};
let dicaAtual = 0;

const cartaoDeDica = criar("div", "cartao-dica");
cartaoDeDica.hidden = true;

function mostrarDica() {
  const assunto = foto ? MONTAGENS_POR_FOTO[tipoDaFita][0] : "Selfie";
  const lista = DICAS[assunto];
  const [frase, pequena, emoji, desenho, nome] = lista[dicaAtual % lista.length];
  const usar = (texto, acao) => botaoSimples("chip", texto, () => { cartaoDeDica.hidden = true; acao(); });
  const topo = criar("header");
  topo.append(criar("strong", "", foto ? `Dica para ${assunto}` : "Dica"), botaoSimples("chip", "Fechar", () => { cartaoDeDica.hidden = true; }));
  const opcoes = criar("div");
  opcoes.append(
    usar(`Frase: ${frase}`, () => {
      el("linha1").value = frase;
      el("linha2").value = pequena;
      estado.textoMexido = true;
      atualizar();
    }),
    usar(`Emoji ${emoji}`, () => colocarEnfeite("emoji", emoji)),
    usar(`Enfeite: ${nome}`, () => colocarEnfeite("desenho", desenho)),
    botaoSimples("chip ativo", "Outra dica", () => { dicaAtual++; mostrarDica(); }));
  cartaoDeDica.replaceChildren(topo, opcoes, criar("small", "", "Dica: deixe a frase longe do rosto e use poucos enfeites."));
  cartaoDeDica.hidden = false;
}

// ---------- centralizar o que está escolhido ----------

function centralizar() {
  if (foto) {
    const alvo = soltoAtivo || foto;
    alvo.x = 0.5;
    alvo.giro = 0;
    if (alvo === foto) foto.mexida = true;
    mexeuNaFoto();
  } else {
    if (!cena) return;
    const nome = pecaAtiva || "frase";
    const frase = cena.pecas.find((p) => p.nome === "frase");
    mexer(nome, (p) => {
      if (nome === "frase") p.x = p.y = 0;
      else p.x = frase.x;
      p.r = 0;
    });
    terminouDeMexer();
  }
  avisar("Centralizado.");
}

// ---------- arrumar os botões ----------

function arrumarTela() {
  const salvar = el("editorSalvar");
  const botaoFundo = salvar.previousElementSibling;
  botaoFundo.classList.add("botao-fundo");
  botaoFundo.setAttribute("aria-label", "Trocar o fundo da prévia");

  const historico = criar("div", "historico");
  historico.append(el("botaoDesfazer"), el("botaoRefazer"), botaoFundo);
  salvar.before(historico);

  const redondo = (classe, simbolo, nome, aoTocar) => {
    const b = botaoSimples(`botao-lado ${classe}`, simbolo, aoTocar);
    b.setAttribute("aria-label", nome);
    b.title = nome;
    return b;
  };
  const sortear = el("botaoSurpresa");
  sortear.className = "botao-lado lado-sortear";
  sortear.querySelector("span")?.remove();

  el("palco").append(
    redondo("lado-centro", "◎", "Centralizar", centralizar),
    redondo("lado-dica", "💡", "Dica do que colocar", () => { if (cartaoDeDica.hidden) mostrarDica(); else cartaoDeDica.hidden = true; }),
    sortear,
    cartaoDeDica);
}

arrumarTela();
