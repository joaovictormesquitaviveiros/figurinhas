// Story Off: nome, cores "café e creme" e a tela inicial.
// Reaproveita os botões que já existem (foto, story, figurinha, continuar) e só muda o lugar e o visual.

{
  // o app novo abre sempre claro; não grava nada, para o app antigo continuar como está
  document.documentElement.dataset.tema = "claro";

  const LOGO = 'STORY <b>off<i></i></b>';
  const marca = document.querySelector(".topo h1");
  marca.innerHTML = LOGO;
  marca.setAttribute("aria-label", "Story Off");

  const desenho = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const CAMERA = desenho('<rect x="3" y="6" width="18" height="14" rx="4"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2.5h5L16 6"/>');
  const TELINHA = desenho('<rect x="6" y="2.5" width="12" height="19" rx="3.5"/><path d="M9.5 15.5h5M10.5 18h3"/>');
  const ADESIVO = desenho('<path d="M20 12.5V8a4 4 0 00-4-4H8a4 4 0 00-4 4v8a4 4 0 004 4h4.5z"/><path d="M12.5 20c0-5 2.5-7.5 7.5-7.5"/>');
  const CADEADO = desenho('<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>');
  const MAIS = desenho('<path d="M12 5v14M5 12h14"/>');

  // ---------- ajuda (?) ----------

  function abrirAjuda() {
    const fundo = criar("div", "dicas");
    fundo.setAttribute("role", "dialog");
    fundo.setAttribute("aria-label", "Como usar");
    const caixa = criar("div");
    caixa.append(criar("strong", "", "Como usar"));
    for (const texto of [
      "Criar figurinha: só o texto, sem fundo, para colar nos stories.",
      "Na foto: escolha a foto e toque nos modelos prontos.",
      "Story: foto inteira com título e legenda.",
      "Na foto, arraste a frase. Dois dedos aumentam e giram.",
    ]) caixa.append(criar("p", "", texto));
    caixa.append(botaoSimples("chip ativo", "Entendi", () => fundo.remove()));
    fundo.append(caixa);
    fundo.addEventListener("click", (e) => { if (e.target === fundo) fundo.remove(); });
    document.body.append(fundo);
  }

  const ajuda = botaoSimples("botao-ajuda", "?", abrirAjuda);
  ajuda.setAttribute("aria-label", "Como usar");
  document.querySelector(".topo-direita").append(ajuda);

  // ---------- tela inicial ----------

  const inicio = el("telaInicio");
  const novo = criar("div", "casa-inicio");

  const hoje = new Date();
  const data = criar("p", "inicio-data", hoje.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }).replace("-feira", ""));
  const pergunta = criar("h2", "inicio-pergunta");
  pergunta.innerHTML = "O que vamos<br>postar <span>hoje?</span>";

  // a ideia muda conforme o dia da semana (domingo é 0)
  const [frase, apoio] = [
    ["domingo", "dia de descansar"], ["boa semana", "comece leve"], ["bom dia", "um passo por vez"],
    ["quarta", "metade do caminho"], ["quase lá", "quinta com café"], ["sextou", "até que enfim"], ["sábado", "aproveite"],
  ][hoje.getDay()];

  // a figurinha é o caminho mais fácil: fica com o botão grande
  const destaque = criar("div", "inicio-destaque");
  const usarFrase = botaoSimples("inicio-selo", "Ideia de hoje · usar", () => {
    estado.textoMexido = true;
    el("linha1").value = frase;
    el("linha2").value = apoio;
    if (foto) tirarFoto();
    irPara("modelos");
  });
  const botaoFigurinha = el("inicioFigurinha");
  botaoFigurinha.className = "inicio-principal";
  botaoFigurinha.innerHTML = `${ADESIVO}<span><strong>Criar figurinha</strong><small>só o texto, sem fundo</small></span>`;
  destaque.append(usarFrase, criar("em", "", frase), criar("small", "", apoio), botaoFigurinha);

  const emLinha = (botao, icone, nome, texto) => {
    botao.className = "inicio-linha";
    botao.innerHTML = `<i>${icone}</i><span><strong>${nome}</strong><small>${texto}</small></span>`;
    return botao;
  };

  const continuar = criar("div", "inicio-continuar");
  const guardada = el("fotoGuardada");
  if (guardada) continuar.append(guardada);
  el("inicioContinuar").className = "chip";
  continuar.append(el("inicioContinuar"));

  const dupla = criar("div", "inicio-dupla");
  // pega os botões antes de mudar de lugar: fora da tela o app não os acha pelo nome
  const naFoto = emLinha(el("inicioFoto"), CAMERA, "Na foto", "escrever nela");
  const story1 = emLinha(el("inicioStory"), TELINHA, "Story", "título e legenda");
  naFoto.setAttribute("aria-label", "Escrever na minha foto");
  story1.setAttribute("aria-label", "Criar story");
  dupla.append(naFoto, story1);
  novo.append(data, pergunta, destaque, dupla, continuar);

  const instalar = inicio.querySelector(".aviso-instalar");
  if (instalar) novo.append(instalar);

  // ---------- modelos para ir vendo ----------

  // um de cada assunto por vez, para aparecer de tudo
  const filas = GRUPOS_DE_MODELOS.map((g) => {
    const tema = TEMAS.findIndex((t) => t.nome === g[2][0]);
    return TEMAS[tema].visuais.map((visual) => ({ tema, visual }));
  });
  const vitrine = [];
  for (let i = 0; vitrine.length < 42; i++) filas.forEach((f) => { if (f[i]) vitrine.push(f[i]); });

  const pintarModelo = (tela, visual) => {
    const [linha1, linha2 = ""] = visual[2]?.exemplo || ["Aa"];
    const figura = desenhar(ESTILOS[estiloDoVisual(visual)], { ...ajustesDoVisual(visual), linha1, linha2 }, 0.2);
    mostrarEm(tela, figura);
  };

  const grade = criar("div", "inicio-modelos");
  const letrasProntas = carregarTodasAsLetras(lerOpcoes());
  let mostrados = 0;
  const verMais = botaoSimples("inicio-mais", "Ver mais modelos", () => mostrarModelos(8));

  function mostrarModelos(quantos) {
    const novos = vitrine.slice(mostrados, mostrados + quantos);
    mostrados += novos.length;
    for (const { tema, visual } of novos) {
      const tela = criar("canvas");
      const b = botaoSimples("", "", () => {
        if (foto) tirarFoto();
        document.querySelectorAll("#aba-temas > .grupo .chip")[tema].click();
        estado.textoMexido = false; // abre com a frase que aparece no quadrinho
        aplicarVisual(visual);
        irPara("editor");
      });
      b.setAttribute("aria-label", `Modelo ${visual[0]}`);
      b.append(tela);
      grade.append(b);
      pintarModelo(tela, visual);
      letrasProntas.then(() => pintarModelo(tela, visual)); // de novo com a letra certa
    }
    verMais.hidden = mostrados >= vitrine.length;
  }

  const titulo = criar("div", "inicio-cabeca");
  titulo.append(criar("h3", "", "Modelos"), criar("small", "", "toque para usar"));
  novo.append(titulo, grade, verMais);
  mostrarModelos(8);

  // ---------- temas em arcos ----------

  const totais = GRUPOS_DE_MODELOS.map((g) => g[2].reduce((soma, n) => soma + (TEMAS.find((t) => t.nome === n)?.visuais.length || 0), 0));
  const cabeca = criar("div", "inicio-cabeca");
  cabeca.append(criar("h3", "", "Temas"),
    botaoSimples("", `${totais.reduce((a, b) => a + b, 0)} modelos · ver todos`, () => { if (foto) tirarFoto(); irPara("modelos"); }));

  const PALAVRAS = ["loja", "meu dia", "viagem", "amor", "foto", "beleza", "lar"];
  const arcos = criar("div", "inicio-temas");
  GRUPOS_DE_MODELOS.forEach(([nome], i) => {
    const b = botaoSimples("", "", () => {
      if (foto) tirarFoto();
      irPara("modelos");
      document.querySelectorAll("#aba-temas .assunto")[i].click();
    });
    b.append(criar("i", "", PALAVRAS[i] || ""), criar("strong", "", nome.split(" e ")[0]), criar("small", "", `${totais[i]} modelos`));
    arcos.append(b);
  });

  const rodape = inicio.querySelector(":scope > p.rotulo");
  rodape.innerHTML = `${CADEADO}<span>Sua foto não sai do celular</span>`;

  novo.append(cabeca, arcos, rodape);
  inicio.replaceChildren(novo);

  // ---------- barra de baixo: + no meio e Story ----------

  const nav = document.querySelector(".nav-baixo");
  const mais = botaoSimples("nav-mais", "", () => { if (foto) tirarFoto(); irPara("modelos"); });
  mais.innerHTML = MAIS;
  mais.setAttribute("aria-label", "Criar figurinha");
  nav.querySelector('[data-aba="meus"]').before(mais);
  const story = botaoSimples("", "", () => abrirStory());
  story.innerHTML = `${TELINHA}<span>Story</span>`;
  nav.append(story);
}
