// põe cada tema minimalista em primeiro lugar no seu assunto
for (const [assunto, tema] of [
  ["Loja e vendas", "Minimalista loja"], ["Dia a dia", "Minimalista do dia"], ["Datas e viagens", "Minimalista viagem"],
  ["Amor e família", "Minimalista amor"], ["Fotografia", "Minimalista foto"], ["Beleza e estilo", "Minimalista beleza"],
]) {
  const ultimo = GRUPOS_DE_MODELOS.at(-1)[2];
  const onde = ultimo.indexOf(tema);
  if (onde >= 0) ultimo.splice(onde, 1);
  GRUPOS_DE_MODELOS.find((g) => g[0] === assunto)[2].unshift(tema);
}

// assunto novo: Casa e faxina (junta o tema "Casa" que já existia)
{
  for (const grupo of GRUPOS_DE_MODELOS) {
    for (const nome of ["Casa", "Minimalista casa"]) {
      const onde = grupo[2].indexOf(nome);
      if (onde >= 0) grupo[2].splice(onde, 1);
    }
  }
  const icone = '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>';
  GRUPOS_DE_MODELOS.push(["Casa e faxina", icone, ["Minimalista casa", "Casa"]]);

  // quadro dele na tela Modelos, igual aos outros
  const quadros = document.querySelector(".assuntos");
  const b = botaoSimples("assunto", "", () => abrirCategoria("Minimalista casa"));
  b.innerHTML = quadros.querySelector("svg").outerHTML;
  b.querySelector("svg").innerHTML = icone;
  const texto = criar("span");
  texto.append(criar("strong", "", "Casa e faxina"), criar("small"));
  b.append(texto);
  quadros.append(b);
}

// os quadros de Modelos já tinham contado antes: conta de novo
document.querySelectorAll(".assuntos .assunto small").forEach((rotulo, i) => {
  const total = GRUPOS_DE_MODELOS[i][2].reduce((soma, n) => soma + (TEMAS.find((t) => t.nome === n)?.visuais.length || 0), 0);
  rotulo.textContent = `${total} modelos`;
});

// guarda também o formato desenhado e o "começar no canto" (desfazer, favoritos e "Meus")
PADRAO.arte = "";
PADRAO.canto = false;
{
  const ultimo = arrumarItem(lerGuardado(CHAVES.atual, null))?.ajustes;
  estado.ajustes.arte = ultimo?.arte || "";
  estado.ajustes.canto = Boolean(ultimo?.canto);
}

// em cima da foto, os minimalistas começam pequenos num canto, sem cobrir o assunto
const ajustarAoCentroBase = ajustarAoCentro;
ajustarAoCentro = () => {
  const novaNaFoto = foto.k === null;
  ajustarAoCentroBase();
  if (!novaNaFoto || !estado.ajustes.canto) return;
  const largura = figuraNaPrevia.width / ESCALA_DA_PREVIA;
  const altura = figuraNaPrevia.height / ESCALA_DA_PREVIA;
  foto.k = Math.min((foto.base.width * 0.46) / largura, (foto.base.height * 0.2) / altura);
  // no alto, um pouco à esquerda (livre dos botões); as próximas vão para outros lugares
  const [x, y] = [[0.43, 0.2], [0.5, 0.82], [0.5, 0.34], [0.45, 0.66]][foto.fixas.length % 4];
  foto.x = x;
  colocarNaAltura(y);
  sincronizarFoto();
};
