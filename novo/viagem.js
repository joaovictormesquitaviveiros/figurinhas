// Aba Viagem: São Miguel dos Milagres (Alagoas).
// Informações pesquisadas em guias de viagem; preços e horários mudam, por isso o app pede para confirmar antes de ir.
// Tudo fica só no aparelho (data da viagem e mala ficam no localStorage).

function montarViagem(raiz, { criarGrade }) {
  const guardar = (chave, valor) => { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch {} };
  const ler = (chave, padrao) => { try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; } catch { return padrao; } };

  // ---------- capa com contagem regressiva ----------
  const capa = criar("section", "v-capa");
  capa.innerHTML = `<small>Alagoas · Rota Ecológica dos Milagres</small>
    <h2>São Miguel<br>dos Milagres</h2><p>águas de piscina, alma de férias</p>
    <div class="v-cont"><div><b data-u="d">--</b><span>dias</span></div><div><b data-u="h">--</b><span>horas</span></div><div><b data-u="m">--</b><span>min</span></div></div>
    <label class="v-data">Data da viagem <input type="date"></label>`;
  const dataEl = capa.querySelector("input");
  dataEl.value = ler("so_viagem_data", "");
  const unidade = (u) => capa.querySelector(`[data-u=${u}]`);
  function contar() {
    const alvo = dataEl.value ? new Date(dataEl.value + "T08:00:00") : null;
    if (!alvo) { ["d", "h", "m"].forEach((u) => (unidade(u).textContent = "--")); return; }
    let falta = Math.max(0, alvo - Date.now());
    const dias = Math.floor(falta / 864e5); falta -= dias * 864e5;
    const horas = Math.floor(falta / 36e5); falta -= horas * 36e5;
    unidade("d").textContent = dias;
    unidade("h").textContent = String(horas).padStart(2, "0");
    unidade("m").textContent = String(Math.floor(falta / 6e4)).padStart(2, "0");
  }
  dataEl.addEventListener("change", () => { guardar("so_viagem_data", dataEl.value); contar(); });
  contar();
  setInterval(() => { if (raiz.offsetParent) contar(); }, 30000);

  // ---------- partes ----------
  const cartao = (titulo, html) => `<div class="v-cartao"><h3>${titulo}</h3>${html}</div>`;
  const lista = (itens) => `<ul>${itens.map(([i, t]) => `<li><em>${i}</em><span>${t}</span></li>`).join("")}</ul>`;
  const dado = (i, a, b) => `<div class="v-dado"><em>${i}</em><b>${a}</b><span>${b}</span></div>`;
  const aviso = (t) => `<p class="v-nota">${t}</p>`;

  const PARTES = {
    Resumo: () => `<div class="v-dados">
        ${dado("📍", "~100 km", "de Maceió (1h30 a 2h de carro)")}
        ${dado("☀️", "Set a Fev", "melhor época: calor e pouca chuva")}
        ${dado("🌊", "Maré baixa", "é quando abrem as piscinas")}
        ${dado("🛶", "Jangada", "sai da praia central")}</div>
      ${cartao("Como chegar", `<p>A cidade <b>não tem aeroporto</b>. Voe até <b>Maceió</b> e siga de carro (alugado ou transfer) pela AL-101 Norte; um dos guias sugere a AL-105 de dia e a AL-101 à noite, por segurança.</p>
        <p>Vindo de <b>Recife</b> são uns 3h30 a 4h, com travessia de balsa entre Japaratinga e Porto de Pedras (custava R$ 24 em 2025).</p>${aviso("As fontes divergem nas distâncias (principalmente de Recife). Confira no mapa antes de sair.")}`)}
      ${cartao("Quando ir", `<p>Entre <b>setembro e fevereiro</b> faz calor e chove pouco; outubro, novembro e dezembro são os meses mais secos. As marés mais baixas caem perto da <b>lua cheia e da lua nova</b>.</p>`)}
      ${cartao("Fontes da pesquisa", `<p class="v-fontes"><a href="https://www.melhoresdestinos.com.br/sao-miguel-dos-milagres-alagoas.html" target="_blank" rel="noopener">Melhores Destinos</a> · <a href="https://diariodonordeste.verdesmares.com.br/estilo-de-vida/viagem/sao-miguel-dos-milagres-como-ir-o-que-fazer-e-onde-ficar-1.3145443" target="_blank" rel="noopener">Diário do Nordeste</a> · <a href="https://www.viajenaviagem.com/destino/sao-miguel-dos-milagres/como-chegar/" target="_blank" rel="noopener">Viaje na Viagem</a> · <a href="https://www.seguroviagem.srv.br/blog/sao-miguel-dos-milagres/amp/" target="_blank" rel="noopener">Seguro Viagem</a> · <a href="https://www.grupodicas.com/dicas-dos-melhores-restaurantes-em-sao-miguel-dos-milagres/" target="_blank" rel="noopener">Grupo Dicas</a></p>${aviso("Preços e horários mudam. Confirme tudo antes de ir.")}`)}`,

    Passeios: () =>
      cartao("Piscinas naturais", `<p>O passeio é de <b>jangada</b>, só na <b>maré baixa</b>, quando os recifes aparecem. O condutor precisa ser autorizado pelo ICMBio. Dá para fazer <b>snorkel</b> nos recifes das praias do Toque e de São Miguel.</p>${aviso("Sem maré baixa não tem piscina: veja a tábua de marés antes de reservar.")}`) +
      cartao("Praias", lista([
        ["🥥", "<b>Praia do Toque</b> — calma, coqueiral e piscinas bem preservadas; a favorita dos casais"],
        ["🛶", "<b>São Miguel dos Milagres</b> — orla central com quiosques e saída das jangadas"],
        ["🐟", "<b>Riacho</b> — barracas com peixe frito e aipim frito"],
        ["🌴", "<b>Patacho</b> — trechos quase desertos"],
        ["👨‍👩‍👧", "<b>Barra do Camaragibe</b> — piscinas de água morna, boa para família"],
      ])) +
      cartao("Outros passeios", lista([
        ["🚲", "Bicicleta pelo litoral"],
        ["🚙", "Buggy"],
        ["🌙", "Passeio de barco à noite"],
        ["⛪", "Igreja de São Miguel Arcanjo"],
        ["🐦", "Observação de aves e trilhas em áreas preservadas"],
        ["🗺️", "Vizinhas da mesma rota: Porto de Pedras e Japaratinga"],
      ])),

    Roteiro: () =>
      cartao("Roteiro de 3 dias", `
        <div class="v-dia"><b>Dia 1</b><p>Chegada, Praia do Toque e pôr do sol.</p></div>
        <div class="v-dia"><b>Dia 2</b><p>Jangada nas piscinas na maré baixa, snorkel e almoço no Riacho.</p></div>
        <div class="v-dia"><b>Dia 3</b><p>Bicicleta pelo litoral, igreja e tapioca na praça.</p></div>`) +
      cartao("Se tiver mais um dia", `<p>Bate-volta até Porto de Pedras ou Japaratinga, ou um dia só de praia sem relógio.</p>`) +
      aviso("Só uma sugestão: ajuste ao horário da maré do dia."),

    Comer: () =>
      cartao("Para provar", lista([
        ["🦞", "Lagosta, peixe grelhado e caranguejo"],
        ["🫓", "Tapioca na praça (de R$ 18 a R$ 30, segundo um guia)"],
        ["🥥", "Pratos com mandioca, leite de coco e caju"],
      ])) +
      cartao("Sugestões dos guias", lista([
        ["🍽️", "<b>No Quintal</b> — cozinha contemporânea com frutos do mar"],
        ["🍷", "<b>Patrícia Bistrô</b> — refeição mais sofisticada"],
        ["🏖️", "<b>Recanto dos Milagres</b> e <b>Corais dos Milagres</b> — barracas do Riacho"],
        ["🦞", "<b>Companhia da Lagosta</b> — a poucos km, em Japaratinga"],
      ])) +
      aviso("São só sugestões tiradas de guias. Muitos lugares fecham no almoço ou só abrem à noite, e na alta temporada convém reservar. Ligue antes."),

    Mala: () => `<div id="v-mala"></div>`,

    Dicas: () => cartao("Antes de ir", lista([
        ["🌊", "Veja a tábua de marés e reserve a jangada para a maré baixa"],
        ["💵", "Leve dinheiro em espécie: barracas e jangadeiros nem sempre aceitam cartão"],
        ["🧴", "Protetor solar sem agredir os corais, chapéu e óculos"],
        ["🐠", "Não pise nem toque nos corais"],
        ["🌙", "À noite, prefira a rodovia AL-101"],
        ["📞", "Reserve restaurantes e pousadas com antecedência na alta temporada"],
        ["💧", "Leve água e um repelente"],
      ])),

    Figurinhas: () => `<div id="v-figs"></div>`,
  };

  // ---------- mala (marcada fica salva) ----------
  const MALA_PADRAO = [["Documentos e cartões", 0], ["Protetor solar e chapéu", 0], ["Roupas de banho (2 ou 3)", 0], ["Sapatilha de borracha para o recife", 0], ["Chinelo e saída de praia", 0], ["Óculos de sol", 0], ["Repelente", 0], ["Carregador e power bank", 0], ["Dinheiro em espécie", 0], ["Capa à prova d'água para o celular", 0]];
  let mala = ler("so_viagem_mala", MALA_PADRAO);
  function desenharMala(onde) {
    onde.replaceChildren();
    const caixa = criar("div", "v-cartao");
    const feitos = mala.filter((m) => m[1]).length;
    caixa.append(criar("h3", "", `Minha mala · ${feitos} de ${mala.length}`));
    const ul = criar("ul");
    mala.forEach((item, i) => {
      const li = criar("li");
      const marca = botaoSimples("v-marca" + (item[1] ? " ok" : ""), "", () => { item[1] = item[1] ? 0 : 1; guardar("so_viagem_mala", mala); desenharMala(onde); });
      marca.setAttribute("aria-label", item[1] ? "Desmarcar" : "Marcar");
      const texto = criar("span", item[1] ? "feito" : "", item[0]);
      const tirar = botaoSimples("v-tirar", "×", () => { mala.splice(i, 1); guardar("so_viagem_mala", mala); desenharMala(onde); });
      tirar.setAttribute("aria-label", "Tirar da lista");
      li.append(marca, texto, tirar);
      ul.append(li);
    });
    const novo = criar("form", "v-novo");
    const campo = criar("input");
    campo.placeholder = "Adicionar item"; campo.maxLength = 40; campo.setAttribute("aria-label", "Novo item da mala");
    novo.append(campo, botaoSimples("", "+", () => {}));
    novo.lastChild.type = "submit";
    novo.addEventListener("submit", (e) => { e.preventDefault(); const v = campo.value.trim(); if (!v) return; mala.push([v, 0]); guardar("so_viagem_mala", mala); desenharMala(onde); });
    caixa.append(ul, novo, botaoSimples("v-limpar", "Desmarcar tudo", () => { mala.forEach((m) => (m[1] = 0)); guardar("so_viagem_mala", mala); desenharMala(onde); }));
    onde.append(caixa);
  }

  // ---------- abas pequenas ----------
  const abas = criar("nav", "v-abas");
  const corpo = criar("div", "v-corpo");
  let gradeFigs = null;
  function abrirParte(nome) {
    [...abas.children].forEach((b) => b.classList.toggle("ativo", b.textContent === nome));
    corpo.innerHTML = PARTES[nome]();
    if (nome === "Mala") desenharMala(corpo.querySelector("#v-mala"));
    if (nome === "Figurinhas") {
      gradeFigs = criarGrade(corpo.querySelector("#v-figs"));
      gradeFigs.definir(FIGURAS.filter((f) => f.assunto === "Milagres"));
    }
    corpo.scrollTop = 0;
  }
  Object.keys(PARTES).forEach((nome) => abas.append(botaoSimples("", nome, () => abrirParte(nome))));
  raiz.append(capa, abas, corpo);
  abrirParte("Resumo");
  return { abrirParte };
}
