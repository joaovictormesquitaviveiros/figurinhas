// Foto mais nítida na tela: a prévia era menor que a tela do iPhone e parecia borrada.
// (A imagem salva já saía no tamanho da foto original.)

const LADO_NITIDO = 2200;

const mostrarModoFotoBase = mostrarModoFoto;
mostrarModoFoto = () => {
  if (foto) {
    const alvo = Math.min(LADO_NITIDO, Math.max(foto.base.width, foto.base.height));
    if (Math.max(foto.mini.width, foto.mini.height) < alvo) {
      foto.mini = reduzir(foto.base, foto.base.width, foto.base.height, alvo);
    }
  }
  mostrarModoFotoBase();
};
