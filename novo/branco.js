// Figurinhas brancas e minimalistas da Casa: cada formato tem a própria composição e enfeite.
// Carrega depois de minimal.js. O texto continua editável: frase (até duas linhas) + linha pequena.

(() => {
  const LETRA_PADRAO = "Sofisticada"; // com outra letra escolhida, ela vale para a frase
  const F = {
    serifa: ["F Cormorant", 600], italiana: ["F Italiana", 400], cursiva: ["F Sacramento", 400],
    limpa: ["F Jost", 400], fina: ["F Josefin", 300], mao: ["F Caveat Brush", 400], forte: ["F Archivo", 400],
  };

  // ---------- peças de desenho (num papel de 600 x 450) ----------

  function pincel(c, op, estilo) {
    const medirTexto = (texto, letra, tam, espaco) => {
      const [familia, peso] = letra;
      c.font = `${peso} ${tam}px "${familia}", ${EMOJIS}`;
      if ("letterSpacing" in c) c.letterSpacing = `${espaco}px`;
      return c.measureText(texto).width;
    };
    const p = {
      // escreve e devolve as bordas, para o enfeite ficar ao lado do texto
      t(texto, x, y, letra, tam, { espaco = 0, largo = 520, pequena = false, trocavel = true } = {}) {
        if (!texto) return { w: 0, x0: x, x1: x };
        let usada = letra;
        if (!pequena && trocavel && estilo.nome !== LETRA_PADRAO) usada = [estilo.grande.fonte, estilo.grande.peso];
        let t = tam * ((pequena ? op.tam2 : op.tam1) / 100);
        let w = medirTexto(texto, usada, t, espaco);
        if (w > largo) {
          t *= largo / w;
          w = medirTexto(texto, usada, t, espaco * (largo / w));
        }
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillStyle = pequena ? op.cor2 || op.cor : op.cor;
        c.fillText(texto, x, y);
        return { w, x0: x - w / 2, x1: x + w / 2 };
      },
      traco(desenho, grosso = 3) {
        c.save();
        c.strokeStyle = op.cor;
        c.lineWidth = grosso;
        c.lineCap = c.lineJoin = "round";
        c.beginPath();
        desenho(c);
        c.stroke();
        c.restore();
      },
      cheio(desenho) {
        c.save();
        c.fillStyle = op.cor;
        c.beginPath();
        desenho(c);
        c.fill();
        c.restore();
      },
      brilho(x, y, r) {
        p.cheio(() => {
          c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r);
          c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r);
        });
      },
      coracao(x, y, s) {
        p.cheio(() => {
          c.moveTo(x, y + s * 0.7);
          c.bezierCurveTo(x - s * 1.4, y - s * 0.2, x - s * 0.6, y - s * 1.1, x, y - s * 0.35);
          c.bezierCurveTo(x + s * 0.6, y - s * 1.1, x + s * 1.4, y - s * 0.2, x, y + s * 0.7);
        });
      },
    };
    return p;
  }

  // ---------- os 12 formatos ----------
  // a e b = as duas linhas da frase; m = linha pequena

  const ARTES = {
    forteCursiva(p, a, b, m) {
      // a palavra forte e a cursiva lado a lado, juntas no meio
      const w1 = p.t(a, -2000, 0, F.forte, 82, { largo: 210, trocavel: false }).w;
      const w2 = p.t(b, -2000, 0, F.cursiva, 138, { largo: 290 }).w;
      const ini = 300 - (w1 + 16 + w2) / 2;
      p.t(a, ini + w1 / 2, 215, F.forte, 82, { largo: 210, trocavel: false });
      p.t(b, ini + w1 + 16 + w2 / 2, 215, F.cursiva, 138, { largo: 290 });
      p.t(m, ini + w1 / 2 + 30, 322, F.limpa, 26, { espaco: 4, pequena: true });
      p.coracao(Math.min(570, ini + w1 + w2 + 22), 140, 13);
    },
    linhas(p, a, b, m) {
      const topo = p.t(a, 300, 170, F.cursiva, 72, { largo: 260 });
      p.t((b || "").toUpperCase(), 306, 242, F.fina, 76, { espaco: 14 });
      p.traco((c) => {
        c.moveTo(topo.x0 - 90, 170); c.lineTo(topo.x0 - 18, 170);
        c.moveTo(topo.x1 + 18, 170); c.lineTo(topo.x1 + 90, 170);
      });
      p.t(m, 300, 310, F.limpa, 26, { espaco: 3, pequena: true });
    },
    bolhinhas(p, a, b, m) {
      const cima = p.t(a, 285, 200, F.italiana, 92, { largo: 400 });
      p.t(b, 320, 280, F.cursiva, 80);
      const x = Math.min(545, cima.x1 + 34);
      for (const [dx, y, r] of [[0, 150, 24], [37, 112, 13], [13, 82, 7]]) p.traco((c) => c.arc(x + dx, y, r, 0, Math.PI * 2), 2.5);
      p.t(m, 300, 352, F.limpa, 24, { espaco: 4, pequena: true });
    },
    caixinha(p, a, b, m) {
      p.t(a, 290, 178, F.serifa, 66);
      const baixo = p.t(b, 270, 252, F.serifa, 82, { largo: 380 });
      const x = baixo.x1 + 24;
      p.traco((c) => c.roundRect(x, 232, 42, 42, 8));
      p.traco((c) => { c.moveTo(x + 10, 250); c.lineTo(x + 21, 264); c.lineTo(x + 54, 224); }, 5);
      p.t(m, 300, 330, F.limpa, 24, { espaco: 4, pequena: true });
    },
    casinha(p, a, b, m) {
      p.traco((c) => {
        c.moveTo(262, 120); c.lineTo(300, 86); c.lineTo(338, 120);
        c.moveTo(272, 114); c.lineTo(272, 148); c.lineTo(328, 148); c.lineTo(328, 114);
      });
      p.coracao(300, 127, 9);
      p.t([a, b].filter(Boolean).join(" "), 300, 225, F.cursiva, 100);
      p.t((m || "").toUpperCase(), 304, 322, F.limpa, 22, { espaco: 12, pequena: true });
    },
    sorriso(p, a, b, m) {
      p.t(a, 300, 150, F.limpa, 40, { espaco: 6 });
      p.t(b, 300, 228, F.forte, 74);
      p.traco((c) => c.arc(300, 268, 40, 0.5, Math.PI - 0.5), 4);
      p.t(m, 300, 355, F.limpa, 24, { espaco: 4, pequena: true });
    },
    aMao(p, a, b, m) {
      p.t(a, 300, 170, F.mao, 62);
      const baixo = p.t(b, 300, 250, F.mao, 84);
      const w = Math.max(160, baixo.w);
      p.traco((c) => { c.moveTo(300 - w / 2, 308); c.bezierCurveTo(300 - w / 6, 292, 300 + w / 5, 320, 300 + w / 2, 297); });
      p.t(m, 300, 355, F.limpa, 24, { espaco: 4, pequena: true });
    },
    fumaca(p, a, b, m) {
      for (const x of [275, 300, 325]) p.traco((c) => { c.moveTo(x, 118); c.bezierCurveTo(x - 14, 101, x + 14, 87, x, 69); }, 2.5);
      p.t(a, 300, 195, F.serifa, 112); // a Italiana faz o "f" parecer "s"
      p.t(b, 300, 288, F.cursiva, 74);
      p.t((m || "").toUpperCase(), 304, 372, F.limpa, 20, { espaco: 10, pequena: true });
    },
    espacado(p, a, b, m) {
      p.t((a || "").toUpperCase(), 308, 190, F.fina, 48, { espaco: 18 });
      p.traco((c) => { c.moveTo(255, 230); c.lineTo(345, 230); }, 2);
      p.t(b, 300, 280, F.serifa, 54);
      p.t(m, 300, 345, F.cursiva, 44, { pequena: true });
    },
    horario(p, a, b, m) {
      p.t(a, 300, 180, F.italiana, 130);
      const baixo = p.t(b, 300, 272, F.limpa, 30, { espaco: 5, largo: 400 });
      p.traco((c) => c.ellipse(300, 272, baixo.w / 2 + 34, 34, -0.03, 0.2, 6.4), 2.5);
      p.t(m, 300, 355, F.cursiva, 46, { pequena: true });
    },
    cantos(p, a, b, m) {
      const cima = p.t(a, 300, 185, F.cursiva, 70);
      const baixo = p.t(b, 300, 262, F.serifa, 80, { largo: 420 });
      const meia = Math.max(150, baixo.w / 2, cima.w / 2) + 28;
      p.traco((c) => {
        c.moveTo(300 - meia, 165); c.lineTo(300 - meia, 115); c.lineTo(360 - meia, 115);
        c.moveTo(300 + meia, 285); c.lineTo(300 + meia, 335); c.lineTo(240 + meia, 335);
      });
      p.t(m, 300, 385, F.limpa, 22, { espaco: 6, pequena: true });
    },
    brilhando(p, a, b, m) {
      const cima = p.t(a, 300, 190, F.cursiva, 104, { largo: 380 });
      const baixo = p.t((b || "").toUpperCase(), 305, 280, F.limpa, 40, { espaco: 10, largo: 400 });
      p.brilho(cima.x1 + 36, 135, 28);
      p.brilho(cima.x1 + 70, 176, 12);
      p.brilho(Math.max(30, baixo.x0 - 40), 292, 16);
      p.t(m, 300, 345, F.limpa, 24, { espaco: 4, pequena: true });
    },
  };

  // ---------- o desenho entra no lugar do desenho comum ----------

  const desenharComum = desenhar;
  desenhar = (estilo, op, escala) => {
    const arte = ARTES[op.arte];
    if (!arte) return desenharComum(estilo, op, escala);
    let [a, b] = linhasDaPrincipal(op.linha1);
    // frase numa linha só: a última palavra vai para a segunda linha
    if (a && !b && a.includes(" ")) {
      const corte = a.lastIndexOf(" ");
      [a, b] = [a.slice(0, corte), a.slice(corte + 1)];
    }
    if (!a && !op.linha2) return desenharComum(estilo, op, escala);

    const k = escala * 3.8;
    const folga = 130;
    const papel = novoCanvas(Math.ceil((600 + folga * 2) * k), Math.ceil((450 + folga * 2) * k));
    const c = papel.getContext("2d", { willReadFrequently: true });
    c.scale(k, k);
    c.translate(folga, folga);
    arte(pincel(c, op, estilo), a || "", b || "", op.linha2 || "");
    if ("letterSpacing" in c) c.letterSpacing = "0px";

    // enfeites e emojis que a pessoa liga ficam em volta do desenho
    if (op.enfeites.length || op.emojis.length) {
      const m = c.getImageData(0, 0, papel.width, papel.height).data;
      let x0 = papel.width, y0 = papel.height, x1 = 0, y1 = 0;
      for (let y = 0; y < papel.height; y += 3) {
        for (let x = 0; x < papel.width; x += 3) {
          if (m[(y * papel.width + x) * 4 + 3] > 20) {
            x0 = Math.min(x0, x); x1 = Math.max(x1, x);
            y0 = Math.min(y0, y); y1 = Math.max(y1, y);
          }
        }
      }
      // daqui em diante as medidas são em pontos da imagem, como no resto do app
      const beira = folga * k;
      c.setTransform(1, 0, 0, 1, beira, beira);
      const caixa = { x0: x0 - beira, y0: y0 - beira, x1: x1 - beira, y1: y1 - beira };
      const u = 90 * k;
      if (op.enfeites.length) desenharEnfeites(c, op.enfeites, op.cor, caixa, u);
      if (op.emojis.length) {
        const tamanho = u * 0.55 * (op.emojiTam / 100);
        const bloco = adesivoDeEmojis(op.emojis.join(""), tamanho, (op.borda / 100) * tamanho * 0.12, op.corBorda);
        const onde = posicionarEmojis(bloco, op.emojiPos, caixa, u);
        c.drawImage(bloco.canvas, onde.x - bloco.folga, onde.y - bloco.folga);
      }
    }

    let girado = papel;
    if (op.giro) {
      const r = (op.giro * Math.PI) / 180;
      const sen = Math.abs(Math.sin(r)), cos = Math.abs(Math.cos(r));
      girado = novoCanvas(Math.ceil(papel.width * cos + papel.height * sen), Math.ceil(papel.width * sen + papel.height * cos));
      const g = girado.getContext("2d");
      g.translate(girado.width / 2, girado.height / 2);
      g.rotate(r);
      g.drawImage(papel, -papel.width / 2, -papel.height / 2);
    }

    const final = novoCanvas(girado.width, girado.height);
    const f = final.getContext("2d", { willReadFrequently: true });
    if (op.forca > 0) {
      f.shadowColor = `rgba(0, 0, 0, ${op.forca / 100})`;
      f.shadowBlur = (op.desfoque / 100) * 90 * escala;
      f.shadowOffsetY = 10 * escala;
    }
    f.drawImage(girado, 0, 0);
    if (op.brilho > 0) {
      f.shadowColor = op.corBrilho;
      f.shadowBlur = (op.brilho / 100) * 110 * escala;
      f.shadowOffsetY = 0;
      f.drawImage(girado, 0, 0);
    }
    return recortar(final, Math.ceil(16 * escala));
  };

  // ---------- o tema ----------

  // [nome, formato, frase (\n separa as duas linhas), linha pequena]
  const ITENS = [
    ["Pia limpa", "forteCursiva", "pia\nlimpa", "enfim, né"],
    ["Dia de faxina", "linhas", "dia de\nfaxina", ""],
    ["Louça", "bolhinhas", "lavando\na louça", ""],
    ["Roupa", "caixinha", "roupa na\nmáquina", ""],
    ["Casa limpa", "casinha", "casa limpa", "e cheirosa"],
    ["Limpinho", "sorriso", "tudo\nlimpinho", ""],
    ["Agradece", "aMao", "hoje a casa\nagradece", ""],
    ["Feijão", "fumaca", "feijão\nfresquinho", ""],
    ["Arrumando", "espacado", "arrumando\na casa", ""],
    ["Almoço", "horario", "12:00\nhora do almoço", ""],
    ["Cantinho", "cantos", "meu\ncantinho", ""],
    ["Fogão", "brilhando", "fogão\nbrilhando", ""],
    ["Cama feita", "forteCursiva", "cama\nfeita", "bom sinal"],
    ["Bora limpar", "linhas", "bora\nlimpar", "com música"],
    ["Banheiro", "bolhinhas", "lavando\no banheiro", ""],
    ["Mercado", "caixinha", "mercado\nfeito", ""],
    ["Lar", "casinha", "lar doce lar", "meu lugar"],
    ["Cheirosa", "sorriso", "casa\ncheirosa", ""],
    ["Enfim", "aMao", "enfim\nsentei", "missão cumprida"],
    ["Café", "fumaca", "café\nfresquinho", ""],
    ["Organizando", "espacado", "organizando\ntudo", "no seu lugar"],
    ["Janta", "horario", "19:00\njanta saindo", ""],
    ["Plantinhas", "cantos", "minhas\nplantinhas", ""],
    ["Vidros", "brilhando", "vidros\nbrilhando", ""],
  ];

  TEMAS.push({
    nome: "Minimalista casa",
    frases: ITENS.map((it) => [it[2].replace(/\n/g, " "), it[3]]),
    visuais: ITENS.map(([rotulo, arte, l1, l2]) => [rotulo, LETRA_PADRAO, {
      arte, canto: true, exemplo: [l1, l2], cor: "#ffffff", cor2: "#ffffff",
      forca: 35, desfoque: 50, enfeites: [], emojis: [], borda: 0,
    }]),
  });
})();
