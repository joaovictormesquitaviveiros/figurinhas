// App novo, etapa 1: foto em tela cheia, montagens embaixo, arrastar, escrever e salvar.
// A frase e os enfeites são "itens": { figura, w (parte da largura da foto), x, y, giro }.

const $ = (id) => document.getElementById(id);
const CHAVE_DO_TIPO = "figurinhas.novo.tipo";

let tipo = 0;            // posição em MONTAGENS_POR_FOTO
let lista = [];          // montagens prontas do tipo escolhido
let atual = -1;          // montagem em uso
let frase = null;        // item da frase na foto
let enfeites = [];       // itens dos enfeites na foto
let texto = null;        // [grande, pequena] quando a pessoa escreve a dela
let escolhido = null;    // enfeite tocado
let rodada = 0;
let pronto = null;       // imagem já preparada: o iPhone só compartilha se for na hora
let esperaPronto, esperaAviso;

try { tipo = Math.max(0, MONTAGENS_POR_FOTO.findIndex(([n]) => n === localStorage.getItem(CHAVE_DO_TIPO))); } catch { /* sem memória no aparelho */ }

function avisar(mensagem, tempo = 3000) {
  $("aviso").textContent = mensagem;
  clearTimeout(esperaAviso);
  if (mensagem && tempo) esperaAviso = setTimeout(() => ($("aviso").textContent = ""), tempo);
}

// ---------- foto ----------

async function abrir(arquivo) {
  const url = URL.createObjectURL(arquivo);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const base = reduzir(img, img.naturalWidth, img.naturalHeight, 4096);
    const mini = reduzir(base, base.width, base.height, 1400);
    if (foto) foto.base.width = foto.mini.width = 0;
    foto = { base, mini };
    frase = null;
    enfeites = [];
    texto = null;
    escolhido = null;
    $("inicio").hidden = true;
    $("editor").hidden = false;
    $("tela").width = mini.width;
    $("tela").height = mini.height;
    pintar();
    await montar();
  } catch {
    avisar("Não consegui abrir essa foto. Tente outra, em JPG ou PNG.");
    alert("Não consegui abrir essa foto. Tente outra, em JPG ou PNG.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

// ---------- montagens ----------

// A frase desenhada no tamanho pedido, com as cores da montagem.
const desenharFrase = (m, escala) => desenhar(ESTILOS[m.indice], {
  ...m.ajustes,
  // alguns modelos têm uma linha grande só: junta as duas para nada sumir
  linha1: m.umaLinha ? m.linhas[0].replace(/\n/g, " ") : m.linhas[0],
  linha2: m.linhas[1],
}, escala);

// Baixa só as letras que esta montagem usa (baixar todas demorava demais).
async function carregarLetras(m, palavraAtras) {
  const nomes = new Set((m.ajustes.modelo?.linhas || []).flatMap((l) => l.s.map((p) => p.f)));
  const usados = ESTILOS.filter((e, i) => i === m.indice || nomes.has(e.nome));
  const partes = usados.flatMap((e) => [e.grande, e.pequena]);
  if (palavraAtras) partes.push({ fonte: "F Bagel", peso: 400 });
  const amostra = `${m.linhas[0]}${m.linhas[1]}` || "Aa";
  await Promise.allSettled(partes.map((p) => document.fonts.load(`${p.peso} 100px "${p.fonte}"`, amostra)));
}

async function criarMontagem([letra, linha1, linha2, enfeite], olhar, analise, n) {
  const [nomeTema, nomeVisual] = MOLDES_DE_MONTAGEM[letra].split("/");
  const visual = TEMAS.find((t) => t.nome === nomeTema)?.visuais.find((v) => v[0] === nomeVisual);
  if (!visual) return null;
  const m = { indice: estiloDoVisual(visual), ajustes: { ...ajustesDoVisual(visual), emojis: [], enfeites: [] }, linhas: texto || [linha1, linha2], umaLinha: "cts".includes(letra) };
  await carregarLetras(m, enfeite.startsWith("palavra"));
  let figura = desenharFrase(m, ESCALA_DA_PREVIA);
  if (!figura || !foto) return null;

  const { width: L, height: A } = foto.base;
  const w = Math.min(0.76, (0.24 * A * figura.width) / (figura.height * L));
  const alto = (w * figura.height * L) / (figura.width * A);

  // a frase vai para o lado mais calmo, longe do assunto e dos botões de cima
  let melhor = null;
  for (const y of [alto / 2 + 0.1, alto / 2 + 0.15, 1 - alto / 2 - 0.08]) {
    const area = medirArea(analise, 0.5, y, w, alto);
    const nota = area.desvio + 180 * Math.max(0, 0.3 - Math.abs(y - olhar.cy)) + (y > 0.5 ? 12 : 0);
    if (!melhor || nota < melhor.nota) melhor = { y, nota, media: area.media };
  }
  if (melhor.media > 185) {
    m.ajustes.cor = m.ajustes.cor2 = "#16161a";
    figura = desenharFrase(m, ESCALA_DA_PREVIA);
  }
  let cor = n % 2 ? olhar.cor : "#ffffff";
  if (medirArea(analise, olhar.cx, olhar.cy, olhar.sx * 2, olhar.sy * 2).media > 175) cor = "#16161a";

  m.frase = { figura, w, x: 0.5, y: melhor.y, giro: 0 };
  m.enfeites = enfeitesDaMontagem(enfeite, olhar, melhor.y, cor);
  return m;
}

// Cria as montagens do tipo escolhido, uma por vez, e já usa a primeira.
async function montar(usar = 0) {
  const minhaVez = ++rodada;
  lista = [];
  atual = -1;
  $("montagens").replaceChildren();
  const olhar = lerAFoto();
  const analise = analisarFoto(foto.mini);
  const receitas = MONTAGENS_POR_FOTO[tipo][1];
  avisar("Preparando as montagens...", 0);
  for (let i = 0; i < receitas.length; i++) {
    const m = await criarMontagem(receitas[i], olhar, analise, i);
    if (minhaVez !== rodada) return;
    if (!m) continue;
    const n = lista.push(m) - 1;
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Montagem ${m.linhas.join(" ").replace(/\n/g, " ")}`);
    b.append(miniatura(m));
    b.addEventListener("click", () => usarMontagem(n));
    $("montagens").append(b);
    if (n === usar) {
      usarMontagem(n);
      avisar("");
    }
    await new Promise((ok) => setTimeout(ok, 0));
    if (minhaVez !== rodada) return;
  }
}

function miniatura(m) {
  const c = novoCanvas(228, 324);
  const f = Math.max(c.width / foto.mini.width, c.height / foto.mini.height);
  const inteira = novoCanvas(Math.round(foto.mini.width * f), Math.round(foto.mini.height * f));
  compor(inteira.getContext("2d"), inteira, foto.mini, m.frase, m.enfeites);
  c.getContext("2d").drawImage(inteira, (c.width - inteira.width) / 2, (c.height - inteira.height) / 2);
  return c;
}

function usarMontagem(n) {
  const m = lista[n];
  if (!m) return;
  atual = n;
  frase = { ...m.frase };
  enfeites = m.enfeites.map((e) => ({ ...e }));
  escolher(null);
  [...$("montagens").children].forEach((b, i) => b.classList.toggle("ativo", i === n));
  const b = $("montagens").children[n];
  $("montagens").scrollTo({ left: b.offsetLeft - $("montagens").clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" });
  mudou();
}

// ---------- desenhar ----------

function compor(ctx, fundo, imagem, itemFrase, itens) {
  ctx.drawImage(imagem, 0, 0, fundo.width, fundo.height);
  const por = (i, figura = i.figura) => desenharItem(ctx, fundo, figura, i.w * fundo.width, i.x, i.y, i.giro, true);
  itens.filter((e) => e.atras).forEach((e) => por(e));
  if (itemFrase) por(itemFrase);
  itens.filter((e) => !e.atras).forEach((e) => por(e));
}

function pintar() {
  const tela = $("tela");
  const ctx = tela.getContext("2d");
  compor(ctx, tela, foto.mini, frase, enfeites);
  if (!escolhido) return;
  const w = escolhido.w * tela.width;
  const h = w * (escolhido.figura.height / escolhido.figura.width);
  ctx.save();
  ctx.translate(escolhido.x * tela.width, escolhido.y * tela.height);
  ctx.rotate((escolhido.giro * Math.PI) / 180);
  ctx.setLineDash([tela.width * 0.018, tela.width * 0.012]);
  ctx.lineWidth = tela.width * 0.004;
  ctx.strokeStyle = "#d8b571";
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}

function mudou() {
  pintar();
  pronto = null;
  clearTimeout(esperaPronto);
  esperaPronto = setTimeout(() => prepararImagem().catch(() => {}), 700);
}

function escolher(item) {
  escolhido = item;
  $("apagar").hidden = !item;
}

// ---------- dedos: arrastar, aumentar, girar e deslizar ----------

function pontoNaFoto(e) {
  const tela = $("tela");
  const r = tela.getBoundingClientRect();
  const s = Math.min(r.width / tela.width, r.height / tela.height);
  return {
    x: (e.clientX - r.left - (r.width - tela.width * s) / 2) / (tela.width * s),
    y: (e.clientY - r.top - (r.height - tela.height * s) / 2) / (tela.height * s),
  };
}

function itemNoPonto(p) {
  const { width: L, height: A } = $("tela");
  const dentro = (i) => {
    const a = (-i.giro * Math.PI) / 180;
    const dx = (p.x - i.x) * L, dy = (p.y - i.y) * A;
    const x = dx * Math.cos(a) - dy * Math.sin(a), y = dx * Math.sin(a) + dy * Math.cos(a);
    const w = i.w * L, h = w * (i.figura.height / i.figura.width);
    const folga = L * 0.02;
    return Math.abs(x) <= w / 2 + folga && Math.abs(y) <= h / 2 + folga;
  };
  return [...enfeites].reverse().find((e) => !e.atras && dentro(e))
    || (frase && dentro(frase) ? frase : null)
    || enfeites.find((e) => e.atras && dentro(e)) || null;
}

const dedos = new Map();
let alvo = null;
let deslize = null;

const par = () => {
  const [a, b] = [...dedos.values()];
  const { width: L, height: A } = $("tela");
  const dx = (b.x - a.x) * L, dy = (b.y - a.y) * A;
  return { dist: Math.hypot(dx, dy), ang: Math.atan2(dy, dx), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
};

$("tela").addEventListener("pointerdown", (e) => {
  if (!foto) return;
  e.preventDefault();
  try { $("tela").setPointerCapture(e.pointerId); } catch { /* alguns navegadores não deixam */ }
  const p = pontoNaFoto(e);
  if (!dedos.size) {
    alvo = itemNoPonto(p);
    escolher(alvo && alvo !== frase ? alvo : null);
    deslize = alvo ? null : { x: e.clientX, y: e.clientY };
    pintar();
  } else {
    deslize = null;
    alvo = alvo || frase;
  }
  dedos.set(e.pointerId, p);
});

$("tela").addEventListener("pointermove", (e) => {
  if (!dedos.has(e.pointerId) || !alvo) return;
  const limite = (v) => Math.min(1, Math.max(0, v));
  const antes = dedos.get(e.pointerId);
  if (dedos.size === 1) {
    const agora = pontoNaFoto(e);
    alvo.x = limite(alvo.x + agora.x - antes.x);
    alvo.y = limite(alvo.y + agora.y - antes.y);
    dedos.set(e.pointerId, agora);
  } else {
    const p0 = par();
    dedos.set(e.pointerId, pontoNaFoto(e));
    const p1 = par();
    alvo.x = limite(alvo.x + p1.x - p0.x);
    alvo.y = limite(alvo.y + p1.y - p0.y);
    if (p0.dist > 0) alvo.w = Math.min(1.5, Math.max(0.05, (alvo.w * p1.dist) / p0.dist));
    alvo.giro += ((p1.ang - p0.ang) * 180) / Math.PI;
  }
  mudou();
});

for (const fim of ["pointerup", "pointercancel"]) {
  $("tela").addEventListener(fim, (e) => {
    if (!dedos.delete(e.pointerId) || dedos.size) return;
    alvo = null;
    if (deslize && fim === "pointerup" && lista.length) {
      const dx = e.clientX - deslize.x, dy = e.clientY - deslize.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        usarMontagem((atual + (dx < 0 ? 1 : lista.length - 1)) % lista.length);
      }
    }
    deslize = null;
  });
}

// computador: rodinha do mouse aumenta ou diminui
$("tela").addEventListener("wheel", (e) => {
  const item = escolhido || frase;
  if (!item) return;
  e.preventDefault();
  item.w = Math.min(1.5, Math.max(0.05, item.w * (e.deltaY < 0 ? 1.06 : 1 / 1.06)));
  mudou();
}, { passive: false });

// ---------- salvar ----------

async function prepararImagem() {
  if (pronto) return pronto;
  const m = lista[atual];
  const saida = novoCanvas(foto.base.width, foto.base.height);
  let itemFrase = null;
  if (m && frase) {
    // a frase é desenhada de novo, na nitidez da foto inteira
    const escala = Math.min(1.6, Math.max(0.25, (frase.w * saida.width * ESCALA_DA_PREVIA) / m.frase.figura.width));
    itemFrase = { ...frase, figura: desenharFrase(m, escala) };
  }
  compor(saida.getContext("2d"), saida, foto.base, itemFrase, enfeites);
  const blob = await new Promise((ok, erro) => saida.toBlob((b) => (b ? ok(b) : erro(new Error("sem imagem"))), "image/jpeg", 0.95));
  saida.width = 0;
  pronto = new File([blob], "figurinha.jpg", { type: "image/jpeg" });
  return pronto;
}

async function salvar() {
  try {
    const arquivo = pronto || (await prepararImagem());
    if (navigator.canShare?.({ files: [arquivo] }) && matchMedia("(pointer: coarse)").matches) {
      avisar("Toque em Salvar imagem.");
      await navigator.share({ files: [arquivo] });
      return;
    }
    const url = URL.createObjectURL(arquivo);
    const a = document.createElement("a");
    a.href = url;
    a.download = arquivo.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    avisar("Imagem salva em Downloads.");
  } catch (erro) {
    if (erro.name !== "AbortError") avisar("Não consegui salvar. Toque em Salvar de novo.");
  }
}

// ---------- botões ----------

MONTAGENS_POR_FOTO.forEach(([nome], i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = nome;
  b.classList.toggle("ativo", i === tipo);
  b.addEventListener("click", () => {
    if (i === tipo) return;
    tipo = i;
    try { localStorage.setItem(CHAVE_DO_TIPO, nome); } catch { /* segue sem lembrar */ }
    [...$("tipos").children].forEach((o) => o.classList.toggle("ativo", o === b));
    montar();
  });
  $("tipos").append(b);
});

$("escolher").addEventListener("click", () => $("arquivo").click());
$("trocar").addEventListener("click", () => $("arquivo").click());
$("arquivo").addEventListener("change", () => {
  const arquivo = $("arquivo").files[0];
  $("arquivo").value = "";
  if (arquivo) abrir(arquivo);
});
$("salvar").addEventListener("click", salvar);
$("apagar").addEventListener("click", () => {
  enfeites = enfeites.filter((e) => e !== escolhido);
  escolher(null);
  mudou();
});

$("escrever").addEventListener("click", () => {
  const m = lista[atual];
  if (!m) return;
  [$("frase1").value, $("frase2").value] = m.linhas;
  $("folha").hidden = false;
  $("frase1").focus();
});
$("folha").querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  $("folha").hidden = true;
  const nova = [$("frase1").value.trim(), $("frase2").value.trim()];
  const m = lista[atual];
  if (!(nova[0] || nova[1]) || (m && nova.join("|") === m.linhas.join("|"))) return;
  texto = nova;
  montar(atual); // todas as montagens passam a usar a frase nova
});
