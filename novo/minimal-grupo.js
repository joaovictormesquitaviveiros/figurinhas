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

// os quadros de Modelos já tinham contado antes: conta de novo
document.querySelectorAll(".assuntos .assunto small").forEach((rotulo, i) => {
  const total = GRUPOS_DE_MODELOS[i][2].reduce((soma, n) => soma + (TEMAS.find((t) => t.nome === n)?.visuais.length || 0), 0);
  rotulo.textContent = `${total} modelos`;
});
