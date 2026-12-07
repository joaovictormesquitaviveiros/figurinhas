// Gaveta "Texto": botões − e + em cada frase e um 3º texto, que se move como um enfeite.

const ehTerceiro = (s) => s.tipo === "texto";

// O 3º texto vira um desenho com a letra pequena do estilo (a mais fácil de ler) e a cor escolhida.
const figuraDoSoltoSemTexto = figuraDoSolto;
figuraDoSolto = (tipo, valor, cor, nomeDaLetra) => {
  if (tipo !== "texto") return figuraDoSoltoSemTexto(tipo, valor, cor);
  const estilo = ESTILOS.find((e) => e.nome === nomeDaLetra) || ESTILOS[estado.estilo];
  const regua = novoCanvas(1, 1).getContext("2d");
  regua.textAlign = "center"; // medir conta a partir do meio da frase
  const l = medir(regua, valor, estilo.pequena, 200, 2200, 1);
  const folga = 40;
  const c = novoCanvas(l.w + folga * 2, l.h + folga * 2);
  const x = c.getContext("2d");
  x.font = l.fonte;
  x.textAlign = "center";
  x.fillStyle = cor;
  x.shadowColor = corQueContrasta(cor) === "#ffffff" ? "rgba(255,255,255,.7)" : "rgba(0,0,0,.55)";
  x.shadowBlur = 18;
  x.fillText(l.texto, c.width / 2 + l.desvio, folga + l.sobe);
  return recortar(c, 8);
};

// na figurinha, a letra do 3º texto tem tamanho fixo em relação à frase
const figuraExtraSemTexto = figuraExtra;
figuraExtra = (e, u, larguraDaFrase) => {
  if (e.tipo !== "texto") return figuraExtraSemTexto(e, u, larguraDaFrase);
  const chave = `texto|${e.valor}|${e.cor}|${e.letra}|${Math.round(u)}|${document.fonts.status}`;
  if (!figurasExtras.has(chave)) {
    const grande = figuraDoSolto("texto", e.valor, e.cor, e.letra);
    const k = (u * 0.5) / 200;
    const figura = novoCanvas(grande.width * k, grande.height * k);
    figura.getContext("2d").drawImage(grande, 0, 0, figura.width, figura.height);
    figurasExtras.set(chave, figura);
  }
  return figurasExtras.get(chave);
};

// o 3º texto parte sempre de baixo da frase, qualquer que seja o modelo
const montarPecasSemTexto = montarPecas;
montarPecas = (estilo, op, escala) => {
  const m = montarPecasSemTexto(estilo, op, escala);
  const t = m?.originais.find((p) => p.nome === "t3");
  if (!t) return m;
  const frase = m.originais.find((p) => p.nome === "frase");
  const desce = frase.figura.height / 2 + t.figura.height / 2 + m.u * 0.1;
  t.y += desce;
  m.pecas.find((p) => p.nome === "t3").y += desce;
  return m;
};

// ---------- guardar o 3º texto ----------

const extraTerceiro = () => (lerMexidas(estado.ajustes).extras || []).find(ehTerceiro);

function textoDoTerceiro() {
  return (foto ? foto.soltos.find(ehTerceiro) : extraTerceiro())?.valor || "";
}

function escreverTerceiro(valor) {
  const cor = estado.ajustes.cor;
  const letra = ESTILOS[estado.estilo].nome;
  if (foto) {
    const antigo = foto.soltos.find(ehTerceiro);
    if (!valor.trim()) {
      if (antigo) foto.soltos.splice(foto.soltos.indexOf(antigo), 1);
      selecionarSolto(null);
    } else {
      const figura = figuraDoSolto("texto", valor, cor, letra);
      if (antigo) Object.assign(antigo, { w: antigo.w * (figura.width / antigo.figura.width), figura, valor, cor });
      else foto.soltos.push({ figura, tipo: "texto", valor, cor, atras: false, x: 0.5, y: 0.8, giro: 0, w: Math.min(0.9, (0.065 * figura.width) / figura.height) });
    }
  } else {
    const mexidas = lerMexidas(estado.ajustes);
    const extras = (mexidas.extras || []).filter((e) => !ehTerceiro(e));
    const antigo = extraTerceiro();
    if (valor.trim()) {
      extras.push({ x: 0, y: 0, ...antigo, nome: "t3", tipo: "texto", valor, cor, letra });
      if (mexidas.t3) mexidas.t3.del = 0;
    } else delete mexidas.t3;
    Object.assign(mexidas, { a: assinaturaDosEnfeites(estado.ajustes), extras });
    estado.ajustes.livres = JSON.stringify(mexidas);
  }
  atualizar();
}

function tamanhoDoTerceiro(fator) {
  if (foto) {
    const s = foto.soltos.find(ehTerceiro);
    if (!s) return;
    aumentarSolto(s, fator);
  } else {
    if (!extraTerceiro()) return;
    const mexidas = lerMexidas(estado.ajustes);
    const m = mexidas.t3 || { x: 0, y: 0, s: 1, r: 0, del: 0 };
    mexidas.t3 = { ...m, s: Math.min(4, Math.max(0.25, m.s * fator)) };
    estado.ajustes.livres = JSON.stringify(mexidas);
  }
  atualizar();
}

// trocar de modelo ou de montagem não apaga o 3º texto
const aplicarVisualSemTexto = aplicarVisual;
aplicarVisual = (visual) => {
  const antes = !foto && extraTerceiro();
  const m = antes && lerMexidas(estado.ajustes).t3;
  aplicarVisualSemTexto(visual);
  if (!antes) return;
  estado.ajustes.livres = JSON.stringify({ a: assinaturaDosEnfeites(estado.ajustes), extras: [antes], t3: m || undefined });
  atualizar();
};
const usarMontagemSemTexto = usarMontagem;
usarMontagem = (montagem) => {
  const antes = foto?.soltos.find(ehTerceiro);
  usarMontagemSemTexto(montagem);
  if (antes) foto.soltos.push(antes);
};

// ---------- a gaveta ----------

function montarTextos() {
  const aba = el("aba-texto");

  const linhaCom = (campo, nome, menos, mais) => {
    const linha = criar("div", "linha-texto");
    const a = botaoSimples("chip", "−", menos);
    const b = botaoSimples("chip", "+", mais);
    a.setAttribute("aria-label", `Diminuir ${nome}`);
    b.setAttribute("aria-label", `Aumentar ${nome}`);
    campo.before(linha);
    linha.append(campo, a, b);
    return linha;
  };
  const mudarTamanho = (chave, passo, maximo) => () => {
    estado.ajustes[chave] = Math.min(maximo, Math.max(50, estado.ajustes[chave] + passo));
    sincronizar.forEach((f) => f());
    atualizar();
    avisar(`Tamanho: ${estado.ajustes[chave]}%`);
  };
  linhaCom(el("linha1"), "a frase principal", mudarTamanho("tam1", -10, 160), mudarTamanho("tam1", 10, 160));
  linhaCom(el("linha2"), "a linha pequena", mudarTamanho("tam2", -15, 200), mudarTamanho("tam2", 15, 200));

  const campo = criar("input");
  campo.type = "text";
  campo.id = "linha3";
  campo.maxLength = 60;
  campo.placeholder = "3º texto";
  campo.autocomplete = "off";
  campo.setAttribute("aria-label", "Terceiro texto");
  campo.addEventListener("input", () => escreverTerceiro(campo.value));
  el("linha2").parentElement.after(campo);
  const terceira = linhaCom(campo, "o 3º texto", () => tamanhoDoTerceiro(1 / 1.15), () => tamanhoDoTerceiro(1.15));

  const novo = botaoSimples("chip novo-texto", "+ Adicionar texto", () => {
    terceira.hidden = false;
    novo.hidden = true;
    campo.focus();
  });
  terceira.after(novo);

  const acertar = () => {
    if (aba.hidden) return;
    campo.value = textoDoTerceiro();
    terceira.hidden = !campo.value;
    novo.hidden = Boolean(campo.value);
  };
  new MutationObserver(acertar).observe(aba, { attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(acertar).observe(el("folha"), { attributes: true, attributeFilter: ["hidden"] });
  terceira.hidden = true;
}

montarTextos();
