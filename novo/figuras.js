// 48 figurinhas (36 gerais + 12 de São Miguel dos Milagres) com enfeites, desenhadas em 400 x 300. Fundo sempre transparente.
// Cada uma: [nome, assunto, textos que dá para trocar, desenho].
// P = cor escolhida; C = cor que se lê em cima dela.

const FIGURAS = (() => {
  const ESCURO = "#33241c", CLARO = "#fffdf9", ROSE = "#f3c9c4", AREIA = "#d9c3a5", TERRA = "#c79a86", VERMELHO = "#d9636b";
  const F = { s: '"F Cormorant"', c: '"F Sacramento"', l: '"F Jost"', f: '"F Archivo"', m: '"F Caveat Brush"' };

  function ajudantes(x, P, C) {
    // o texto diminui sozinho quando a frase é maior que o espaço
    const t = (txt, cx, cy, tam, fam = "l", op = {}) => {
      if (!txt) return;
      x.save();
      x.textAlign = op.alinha || "center";
      x.textBaseline = "middle";
      x.letterSpacing = `${op.esp || 0}px`;
      const max = op.max || 366;
      const letra = (n) => { x.font = `${op.peso || 400} ${n}px ${F[fam]}`; };
      letra(tam);
      const larg = x.measureText(txt).width;
      if (larg > max) letra((tam * max) / larg);
      x.globalAlpha = op.alfa ?? 1;
      x.fillStyle = op.cor || P;
      x.fillText(txt, cx, cy);
      x.restore();
    };
    const caixa = (px, py, w, h, cor = P, r = h / 2) => { x.fillStyle = cor; x.beginPath(); x.roundRect(px, py, w, h, r); x.fill(); };
    const bola = (cx, cy, r, cor = P) => { x.fillStyle = cor; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
    const furo = (cx, cy, r) => { x.save(); x.globalCompositeOperation = "destination-out"; bola(cx, cy, r, "#000"); x.restore(); };
    const risco = (d, w = 4, cor = P, traco) => { x.save(); x.strokeStyle = cor; x.lineWidth = w; x.lineCap = x.lineJoin = "round"; if (traco) x.setLineDash(traco); x.stroke(new Path2D(d)); x.restore(); };
    const forma = (d, cor = P) => { x.fillStyle = cor; x.fill(new Path2D(d)); };
    const contorno = (px, py, w, h, r, esp = 3, cor = P) => { x.save(); x.strokeStyle = cor; x.lineWidth = esp; x.beginPath(); x.roundRect(px, py, w, h, r); x.stroke(); x.restore(); };
    const coracao = (cx, cy, s, cor = P, vazio) => {
      x.save(); x.translate(cx, cy); x.scale(s / 24, s / 24);
      const d = "M0 9C-4 6-11 1-11-4a5.5 5.5 0 0111-3 5.5 5.5 0 0111 3c0 5-7 10-11 13z";
      if (vazio) risco(d, 1.4, cor); else forma(d, cor);
      x.restore();
    };
    const estrela = (cx, cy, r, cor = P) => { x.fillStyle = cor; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, d = i % 2 ? r * 0.45 : r; x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } x.fill(); };
    const brilho = (cx, cy, s, cor = P) => forma(`M${cx} ${cy - s}q${s * 0.15} ${s * 0.85} ${s} ${s}q${-s * 0.85} ${s * 0.15} ${-s} ${s}q${-s * 0.15} ${-s * 0.85} ${-s} ${-s}q${s * 0.85} ${-s * 0.15} ${s} ${-s}z`, cor);
    const girar = (cx, cy, a, fn) => { x.save(); x.translate(cx, cy); x.rotate(a); fn(); x.restore(); };
    return { x, P, C, t, caixa, bola, furo, risco, forma, contorno, coracao, estrela, brilho, girar };
  }

  const hoje = new Date();
  const MES = hoje.toLocaleDateString("pt-BR", { month: "long" }).toUpperCase();
  const DIA = String(hoje.getDate()).padStart(2, "0");

  const lista = [
    ["Chave ligada", "Dia a dia", ["hoje é dia de", "folga"], ({ t, caixa, bola, C }, [a, b]) => {
      t(a, 200, 105, 48, "c"); caixa(62, 140, 276, 66);
      t(b, 160, 175, 34, "l", { cor: C, peso: 600, esp: 2, max: 160 });
      caixa(250, 152, 72, 42, TERRA); bola(301, 173, 17, CLARO);
    }],
    ["Palavra com etiqueta", "Casa", ["CASA", "organizada", "enfim, né"], ({ t, caixa, girar }, [a, b, c]) => {
      t(a, 200, 150, 118, "f");
      girar(200, 158, -0.07, () => { caixa(-118, -23, 236, 46, ROSE, 6); t(b, 0, 1, 31, "l", { cor: ESCURO, peso: 500, max: 218 }); });
      t(c, 200, 235, 36, "c");
    }],
    ["Selo redondo", "Dia a dia", ["BOM DIA", "com café", "☕"], ({ x, t, bola, P, C }, [a, b, c]) => {
      const texto = `${a} • `.repeat(Math.max(2, Math.round(30 / (a.length + 3))));
      x.save(); x.font = `500 22px ${F.l}`; x.fillStyle = P; x.textAlign = "center"; x.textBaseline = "middle";
      [...texto].forEach((letra, i) => { x.save(); x.translate(200, 150); x.rotate((i / [...texto].length) * Math.PI * 2); x.fillText(letra, 0, -112); x.restore(); });
      x.restore();
      bola(200, 150, 82); t(c, 200, 134, 54, "l", { cor: C, max: 110 }); t(b, 200, 188, 34, "c", { cor: C, max: 136 });
    }],
    ["Dia com coração", "Dia a dia", ["bom dia", "segunda", "QUE VENHA LEVE"], ({ t, caixa, bola, coracao, P, C }, [a, b, c]) => {
      t(a, 128, 100, 42, "c", { max: 220 }); caixa(52, 122, 296, 72); t(b, 168, 160, 36, "l", { cor: C, max: 200 });
      bola(310, 158, 29, C); coracao(310, 159, 28, P); t(c, 200, 224, 17, "l", { esp: 5 });
    }],
    ["Notificação", "Loja", ["chegou novidade", "128", "37", "CORRE VER"], ({ t, caixa, forma, coracao, C }, [a, b, c, d]) => {
      t(a, 200, 80, 52, "c"); caixa(80, 120, 240, 78, undefined, 26); forma("M182 196l18 24 18-24z");
      coracao(118, 158, 34, VERMELHO); t(b, 162, 160, 28, "l", { cor: C, peso: 600, max: 50 });
      t("💬", 220, 159, 30); t(c, 266, 160, 28, "l", { cor: C, peso: 600, max: 50 }); t(d, 200, 252, 18, "l", { esp: 6 });
    }],
    ["Palavra ao fundo", "Beleza", ["SKIN", "CARE", "meu momento"], ({ t, coracao }, [a, b, c]) => {
      t(a, 200, 110, 112, "f", { alfa: 0.28 }); t(b, 200, 200, 112, "f", { alfa: 0.28 });
      t(c, 200, 160, 66, "c", { max: 300 }); coracao(350, 120, 24, ROSE);
    }],
    ["Lista marcada", "Dia a dia", ["meu domingo", "acordar tarde", "café na cama", "série", "não fazer nada"], ({ t, risco, contorno }, [a, ...itens]) => {
      t(a, 200, 56, 56, "c");
      itens.forEach((item, i) => {
        if (!item) return;
        const y = 110 + i * 47;
        contorno(82, y - 16, 32, 32, 8, 2.5);
        if (i < 3) risco(`M89 ${y}l8 8 15-18`, 4, ROSE);
        t(item, 132, y + 1, 27, "l", { alinha: "left", max: 230 });
      });
    }],
    ["Seta à mão", "Loja", ["olha isso", "ARRASTA PRA CIMA"], ({ t, risco }, [a, b]) => {
      t(a, 180, 100, 76, "m", { max: 320 });
      risco("M285 125C340 150 340 215 275 222C235 226 232 190 262 190C292 192 285 245 215 252", 5);
      risco("M232 236L212 253L237 262", 5); t(b, 150, 160, 18, "l", { esp: 3, max: 250 });
    }],
    ["Coração por trás", "Amor", ["só", "nós dois"], ({ t, coracao, risco }, [a, b]) => {
      coracao(200, 150, 250, ROSE, true); t(a, 200, 105, 46, "s", { max: 160 }); t(b, 200, 158, 72, "c", { max: 230 });
      risco("M150 195c30 10 75 8 105-6", 3);
    }],
    ["Semana marcada", "Dia a dia", ["treino", "DA SEMANA"], ({ t, bola, risco, C }, [a, b]) => {
      t(a, 200, 90, 96, "c"); t(b, 200, 152, 22, "l", { esp: 8 });
      "STQQSSD".split("").forEach((d, i) => {
        const cx = 68 + i * 44;
        if (i < 4) { bola(cx, 215, 18); risco(`M${cx - 7} 215l5 6 10-12`, 3.5, C); }
        else risco(`M${cx - 18} 215a18 18 0 1036 0a18 18 0 10-36 0`, 2.5);
        t(d, cx, 255, 17);
      });
    }],
    ["Tocando agora", "Dia a dia", ["play na", "SEXTA"], ({ t, caixa, bola, forma, x, P, C }, [a, b]) => {
      t(a, 200, 80, 52, "c"); t(b, 200, 138, 72, "f");
      x.save(); x.globalAlpha = 0.4; caixa(60, 190, 280, 6); x.restore();
      caixa(60, 190, 170, 6); bola(230, 193, 9);
      bola(200, 248, 28); forma("M191 234l24 14-24 14z", C);
      forma("M116 248l18-11v22z"); forma("M284 248l-18-11v22z"); void P;
    }],
    ["Carinha e brilhos", "Dia a dia", ["feliz", "NO SIMPLES"], ({ t, risco, bola, brilho }, [a, b]) => {
      t(a, 200, 95, 90, "c"); t(b, 200, 165, 40, "l", { peso: 600, esp: 3, max: 340 });
      bola(184, 218, 5); bola(216, 218, 5); risco("M172 237q28 24 56 0", 5);
      brilho(72, 90, 20, ROSE); brilho(330, 120, 14, ROSE); brilho(90, 225, 12, ROSE);
    }],

    // ---------- loja ----------
    ["Etiqueta de preço", "Loja", ["promoção", "50% OFF", "SÓ ESTA SEMANA"], ({ t, forma, furo, risco, girar, C }, [a, b, c]) => {
      t(a, 200, 70, 62, "c");
      girar(200, 185, -0.07, () => {
        forma("M-130 -48H88l46 48-46 48H-130a10 10 0 01-10-10v-76a10 10 0 0110-10z");
        furo(104, 0, 9); t(b, -30, 2, 40, "f", { cor: C, max: 196 });
      });
      risco("M328 173c30-18 34-56 4-62", 2.5); t(c, 200, 268, 17, "l", { esp: 6 });
    }],
    ["Ingresso VIP", "Loja", ["você é", "VIP", "CUPOM", "PRIMEIRA COMPRA"], ({ t, forma, risco, girar, C }, [a, b, c, d]) => {
      forma("M50 75h300v52a23 23 0 000 46v52H50v-52a23 23 0 000-46z");
      risco("M275 90v120", 2.5, C, [5, 9]);
      t(a, 165, 112, 38, "c", { cor: C, max: 180 }); t(b, 165, 168, 68, "f", { cor: C, max: 180 });
      girar(307, 150, -Math.PI / 2, () => t(c, 0, 0, 17, "l", { cor: C, esp: 4, peso: 600, max: 120 }));
      t(d, 200, 264, 16, "l", { esp: 6 });
    }],
    ["Avaliação", "Loja", ["amei tudo", "CLIENTE FELIZ,", "loja feliz"], ({ t, estrela }, [a, b, c]) => {
      for (let i = 0; i < 5; i++) estrela(112 + i * 44, 76, 19, AREIA);
      t(a, 200, 148, 80, "c"); t(b, 200, 213, 20, "l", { esp: 5 }); t(c, 200, 252, 38, "s");
    }],
    ["Faixa de novidade", "Loja", ["chegou", "NOVIDADE", "CORRE PRA VER"], ({ t, forma, C }, [a, b, c]) => {
      t(a, 200, 82, 72, "c");
      forma("M34 130h60v70H34l22-35z", AREIA); forma("M366 130h-60v70h60l-22-35z", AREIA); forma("M70 118h260v70H70z");
      t(b, 200, 155, 38, "f", { cor: C, max: 236 }); t(c, 200, 235, 18, "l", { esp: 6 });
    }],
    ["Barra de busca", "Loja", ["procurando o quê?", "bolo no pote", "pedir agora"], ({ t, contorno, caixa, risco, C }, [a, b, c]) => {
      t(a, 200, 86, 48, "c"); caixa(50, 125, 300, 64);
      risco("M86 150a11 11 0 1022 0a11 11 0 10-22 0M105 160l10 10", 3.5, C);
      t(`${b}|`, 128, 158, 28, "l", { cor: C, alinha: "left", max: 205 });
      contorno(100, 212, 200, 44, 22, 2.5); t(c, 200, 235, 21, "l", { max: 180 });
    }],
    ["Recibo", "Loja", ["seu pedido", "1x carinho", "1x capricho", "1x sabor", "TOTAL: AMOR"], ({ t, forma, risco, coracao, C }, [a, b, c, d, e]) => {
      let caminho = "M105 36h190v214"; for (let i = 0; i < 9.5; i++) caminho += "l-10 13-10-13"; forma(`${caminho}z`);
      t(a, 200, 72, 40, "c", { cor: C, max: 170 });
      risco("M125 100h150M125 188h150", 2, C, [3, 7]);
      [b, c, d].forEach((l, i) => t(l, 200, 122 + i * 24, 19, "l", { cor: C, max: 170 }));
      t(e, 188, 214, 19, "l", { cor: C, peso: 700, max: 140 }); coracao(278, 213, 16, VERMELHO);
    }],

    // ---------- dia a dia ----------
    ["Sol nascendo", "Dia a dia", ["bom dia", "SOL LÁ FORA"], ({ t, forma, risco }, [a, b]) => {
      forma("M140 140a60 60 0 01120 0z", AREIA);
      risco("M200 55v-25M147 77l-16-19M253 77l16-19M120 118l-25-8M280 118l25-8M80 140h240", 4, AREIA);
      t(a, 200, 196, 84, "c"); t(b, 200, 256, 18, "l", { esp: 7 });
    }],
    ["Bateria", "Dia a dia", ["recarregando", "NÃO PERTURBE"], ({ t, contorno, caixa }, [a, b]) => {
      t(a, 200, 82, 64, "c"); contorno(110, 125, 168, 74, 18, 5); caixa(284, 148, 12, 28, undefined, 4);
      caixa(122, 137, 32, 50, undefined, 8); caixa(160, 137, 32, 50, undefined, 8); t(b, 200, 240, 19, "l", { esp: 6 });
    }],
    ["Carregando", "Dia a dia", ["sexta-feira", "carregando... 85%"], ({ t, contorno, caixa }, [a, b]) => {
      t(a, 200, 92, 74, "c"); contorno(60, 138, 280, 34, 17, 3); caixa(67, 145, 232, 20); t(b, 200, 215, 28, "s");
    }],
    ["Calendário", "Dia a dia", [MES, DIA, "hoje promete"], ({ t, caixa, risco, C }, [a, b, c]) => {
      caixa(125, 40, 150, 160, undefined, 16); caixa(125, 40, 150, 46, TERRA, [16, 16, 0, 0]);
      risco("M160 28v24M240 28v24", 6);
      t(a, 200, 66, 18, "l", { cor: CLARO, esp: 3, peso: 600, max: 132 });
      t(b, 200, 146, 80, "s", { cor: C, max: 132 }); t(c, 200, 248, 58, "c");
    }],
    ["Relógio", "Dia a dia", ["hora do", "CAFÉ", "pausa merecida"], ({ t, risco, bola }, [a, b, c]) => {
      risco("M42 150a68 68 0 10136 0a68 68 0 10-136 0", 5); risco("M110 150v-42M110 150l30 18", 6); bola(110, 150, 7);
      t(a, 276, 112, 46, "c", { max: 180 }); t(b, 276, 170, 54, "f", { max: 180 }); t(c, 276, 218, 22, "s", { max: 180 });
    }],
    ["Marca-texto", "Dia a dia", ["hoje eu só quero", "paz", "e um cochilo"], ({ t, girar, caixa, risco }, [a, b, c]) => {
      t(a, 200, 84, 34, "s");
      girar(200, 148, -0.03, () => caixa(-120, -30, 240, 62, "rgba(243,201,196,.9)", 6));
      t(b, 200, 145, 88, "c", { cor: ESCURO, max: 220 }); t(c, 200, 216, 34, "s");
      risco("M126 245c45 14 105 12 150-4", 3.5);
    }],

    // ---------- casa ----------
    ["Bilhete com fita", "Casa", ["lembrete", "lavar a louça", "dobrar roupa", "não surtar"], ({ t, caixa, girar }, [a, ...itens]) => {
      girar(200, 155, 0.04, () => {
        caixa(-130, -100, 260, 205, "#f6ead9", 4); caixa(-52, -118, 104, 32, "rgba(199,154,134,.9)", 2);
        t(a, 0, -52, 46, "c", { cor: ESCURO, max: 230 });
        itens.forEach((l, i) => l && t(`• ${l}`, -92, -2 + i * 36, 25, "m", { cor: ESCURO, alinha: "left", max: 205 }));
      });
    }],
    ["Bolhas de sabão", "Casa", ["faxina", "COM MÚSICA ALTA"], ({ t, risco, bola }, [a, b]) => {
      [[70, 62, 30], [118, 40, 15], [325, 60, 24], [348, 246, 30], [300, 262, 14], [62, 240, 20]].forEach(([cx, cy, r]) => {
        risco(`M${cx - r} ${cy}a${r} ${r} 0 10${r * 2} 0a${r} ${r} 0 10${-r * 2} 0`, 2.5); bola(cx - r * 0.35, cy - r * 0.4, r * 0.16);
      });
      t(a, 200, 132, 92, "c"); t(b, 200, 200, 19, "l", { esp: 4 });
    }],
    ["Casinha", "Casa", ["lar doce", "LAR"], ({ t, risco, coracao }, [a, b]) => {
      risco("M128 118l72-64 72 64M145 106v76h110v-76", 5); coracao(200, 140, 42, ROSE);
      t(a, 200, 222, 58, "c"); t(b, 200, 266, 24, "l", { esp: 14 });
    }],
    ["Panela no fogo", "Casa", ["almoço", "SAINDO AGORA"], ({ t, risco, forma }, [a, b]) => {
      risco("M160 62c-14-14 14-20 0-36M200 62c-14-14 14-20 0-36M240 62c-14-14 14-20 0-36", 3.5);
      forma("M125 90h150v50a26 26 0 01-26 26h-98a26 26 0 01-26-26z"); risco("M112 82h176M105 108h20M275 108h20", 6);
      t(a, 200, 214, 70, "c"); t(b, 200, 264, 18, "l", { esp: 6 });
    }],

    // ---------- amor ----------
    ["Conversa", "Amor", ["cadê você?", "pensando em ti", "saudade"], ({ t, caixa, forma, C }, [a, b, c]) => {
      caixa(45, 55, 220, 64, undefined, 28); forma("M62 108l-18 28 40-16z"); t(a, 155, 88, 30, "l", { cor: C, max: 190 });
      caixa(135, 140, 220, 64, ROSE, 28); forma("M338 193l18 28-40-16z", ROSE); t(b, 245, 173, 27, "l", { cor: ESCURO, max: 194 });
      t(c, 200, 262, 54, "c");
    }],
    ["Carta", "Amor", ["pra você", "COM TODO MEU AMOR"], ({ t, caixa, risco, coracao, C }, [a, b]) => {
      caixa(100, 45, 200, 128, undefined, 12);
      risco("M104 52l96 72 96-72M104 168l66-62M296 168l-66-62", 2.5, C); coracao(200, 126, 40, VERMELHO);
      t(a, 200, 220, 66, "c"); t(b, 200, 268, 15, "l", { esp: 5 });
    }],
    ["Linha de coração", "Amor", ["meu lugar", "FAVORITO"], ({ t, risco }, [a, b]) => {
      t(a, 200, 76, 66, "c"); t(b, 200, 132, 34, "s", { esp: 12 });
      risco("M30 210h90c25 0 40-15 55-35c12-18 38-8 25 15c13-23 37-33 50-15c18 28-35 60-75 78c30-30 50-43 90-43h105", 3.5);
    }],
    ["Duas iniciais", "Amor", ["A", "J", "DESDE SEMPRE"], ({ t, risco, brilho }, [a, b, c]) => {
      risco("M60 150a80 80 0 10160 0a80 80 0 10-160 0", 2.5); risco("M180 150a80 80 0 10160 0a80 80 0 10-160 0", 2.5);
      t(a, 128, 153, 84, "s", { max: 100 }); t(b, 272, 153, 84, "s", { max: 100 }); t("&", 200, 150, 56, "c", { cor: ROSE });
      t(c, 200, 270, 17, "l", { esp: 7 }); brilho(200, 45, 18, ROSE);
    }],

    // ---------- viagem, foto e beleza ----------
    ["Rota de avião", "Viagem", ["partiu", "SEM DATA PRA VOLTAR"], ({ t, risco, forma, girar, bola }, [a, b]) => {
      risco("M55 105C120 20 200 160 310 62", 3, undefined, [4, 11]); bola(55, 105, 9);
      girar(322, 54, 0.75, () => forma("M0-28c5 0 6 9 6 15l24 17v7L6 3l-1 15 8 7v5L0 27l-13 3v-5l8-7-1-15-24 8V4l24-17c0-6 1-15 6-15z"));
      t(a, 200, 178, 90, "c"); t(b, 200, 245, 17, "l", { esp: 5 });
    }],
    ["Selo de correio", "Viagem", ["de férias", "☀️", "BRASIL"], ({ t, caixa, furo, C }, [a, b, c]) => {
      caixa(110, 40, 180, 220, undefined, 2);
      for (let i = 0; i <= 9; i++) { furo(110 + i * 20, 40, 7); furo(110 + i * 20, 260, 7); }
      for (let i = 1; i < 11; i++) { furo(110, 40 + i * 20, 7); furo(290, 40 + i * 20, 7); }
      t(a, 200, 100, 42, "c", { cor: C, max: 150 }); t(b, 200, 163, 58, "l", { max: 120 }); t(c, 200, 226, 22, "s", { cor: C, esp: 8, max: 150 });
    }],
    ["Foco da câmera", "Fotografia", ["bastidores", "DO ENSAIO"], ({ t, risco, bola }, [a, b]) => {
      risco("M60 90V55h40M340 90V55h-40M60 210v35h40M340 210v35h-40", 5);
      bola(94, 82, 8, "#e06a62"); t("REC", 128, 83, 20, "l", { esp: 3, peso: 600 });
      t(a, 200, 152, 72, "c", { max: 270 }); t(b, 200, 208, 20, "l", { esp: 8, max: 270 });
    }],
    ["Espelho", "Beleza", ["pronta", "PRO ROLÊ"], ({ t, risco, brilho }, [a, b]) => {
      risco("M118 92a60 68 0 10120 0a60 68 0 10-120 0M178 160v34M150 196h56", 5); risco("M148 77c6-16 18-26 32-28", 3);
      brilho(272, 52, 20, ROSE); brilho(300, 98, 11, ROSE); brilho(96, 130, 14, ROSE);
      t(a, 200, 238, 68, "c"); t(b, 200, 282, 16, "l", { esp: 7 });
    }],
    // ---------- São Miguel dos Milagres (aba Viagem) ----------
    ["Milagres em letras", "Milagres", ["São Miguel", "DOS MILAGRES", "ALAGOAS"], ({ t, risco }, [a, b, c]) => {
      t(a, 200, 98, 104, "c"); t(b, 200, 168, 34, "l", { esp: 7, peso: 500 });
      risco("M70 205q20-14 40 0t40 0t40 0t40 0t40 0t40 0", 3); t(c, 200, 248, 20, "l", { esp: 9 });
    }],
    ["Maré baixa", "Milagres", ["MARÉ BAIXA", "piscinas abertas"], ({ t, risco }, [a, b]) => {
      t(a, 200, 92, 54, "l", { peso: 600, esp: 6 });
      risco("M60 150q20-14 40 0t40 0t40 0t40 0t40 0t40 0", 3); risco("M60 176q20-14 40 0t40 0t40 0t40 0t40 0t40 0", 3);
      t(b, 200, 238, 62, "c");
    }],
    ["Faltam dias", "Milagres", ["faltam", "42", "para o paraíso"], ({ t, caixa, C }, [a, b, c]) => {
      t(a, 200, 44, 20, "l", { esp: 8 }); caixa(90, 66, 220, 120, undefined, 28); t(b, 200, 128, 96, "f", { cor: C, max: 180 }); t(c, 200, 238, 56, "c");
    }],
    ["Pé na areia", "Milagres", ["pé na areia", "SEM PRESSA"], ({ t, risco, bola }, [a, b]) => {
      t(a, 200, 108, 100, "c"); risco("M70 178q20-14 40 0t40 0t40 0t40 0t40 0t40 0", 3);
      bola(150, 228, 6); bola(172, 214, 4); bola(190, 232, 6); bola(212, 218, 4); bola(236, 232, 6);
      t(b, 200, 272, 19, "l", { esp: 8 });
    }],
    ["Jangada", "Milagres", ["bora de jangada", "PISCINAS NATURAIS"], ({ t, forma, risco }, [a, b]) => {
      forma("M104 160h192l-28 32H132z"); risco("M200 42V160", 5);
      forma("M208 48l74 106h-74z"); forma("M192 74l-52 80h52z");
      risco("M60 214q20-14 40 0t40 0t40 0t40 0t40 0t40 0t40 0", 3);
      t(a, 200, 252, 52, "c"); t(b, 200, 290, 15, "l", { esp: 7 });
    }],
    ["Cartão-postal", "Milagres", ["Saudações de", "MILAGRES", "ALAGOAS · BRASIL"], ({ t, risco, contorno }, [a, b, c]) => {
      contorno(36, 48, 328, 204, 14, 4); risco("M222 80V222", 2, undefined, [3, 8]);
      contorno(252, 70, 76, 86, 4, 3); t("☀️", 290, 114, 34);
      risco("M246 182h84M246 202h84M246 222h56", 3);
      t(a, 128, 100, 44, "c", { max: 160 }); t(b, 128, 150, 32, "f", { max: 160 }); t(c, 128, 204, 14, "l", { esp: 3, max: 160 });
    }],
    ["Coqueiral", "Milagres", ["coqueiral", "PRAIA DO TOQUE"], ({ t, risco, bola }, [a, b]) => {
      risco("M104 258C112 196 112 128 148 76", 9);
      ["M148 80q-42-46-98-14", "M148 80q-4-52-66-56", "M148 80q48-46 100-12", "M148 80q12-46 74-44", "M148 80q-24 30-72 28"].forEach((d) => risco(d, 6));
      bola(142, 92, 8); bola(158, 96, 8);
      t(a, 288, 150, 64, "c", { max: 170 }); t(b, 288, 205, 16, "l", { esp: 5, max: 170 });
    }],
    ["Pôr do sol", "Milagres", ["pôr do sol", "SÃO MIGUEL DOS MILAGRES"], ({ x, t, risco, P }, [a, b]) => {
      x.fillStyle = P; x.beginPath(); x.arc(200, 150, 62, Math.PI, 0); x.fill();
      risco("M200 52V70M122 76l12 12M278 76l-12 12M96 120h18M286 120h18", 4);
      risco("M70 172q20-14 40 0t40 0t40 0t40 0t40 0t40 0", 3); risco("M96 196q20-14 40 0t40 0t40 0t40 0", 3);
      t(a, 200, 246, 60, "c"); t(b, 200, 286, 14, "l", { esp: 4 });
    }],
    ["Água de piscina", "Milagres", ["água de piscina", "PISCINAS NATURAIS"], ({ t, risco, brilho }, [a, b]) => {
      risco("M60 150a140 80 0 10280 0a140 80 0 10-280 0", 5);
      t(a, 200, 138, 54, "c", { max: 220 }); t(b, 200, 186, 15, "l", { esp: 6, max: 220 });
      brilho(330, 58, 16); brilho(76, 230, 12);
    }],
    ["Faixa Alagoas", "Milagres", ["ALAGOAS", "meu paraíso"], ({ t, caixa, forma, estrela, C }, [a, b]) => {
      forma("M52 118l-32 34 32 34z"); forma("M348 118l32 34-32 34z"); caixa(46, 104, 308, 96, undefined, 4);
      t(a, 200, 152, 52, "l", { cor: C, peso: 600, esp: 10, max: 224 }); t(b, 200, 244, 54, "c");
      estrela(70, 152, 8, C); estrela(330, 152, 8, C);
    }],
    ["Mala pronta", "Milagres", ["mala pronta", "protetor solar", "chapéu", "chinelo"], ({ t, risco, contorno }, [a, b, c, d]) => {
      t(a, 200, 52, 60, "c");
      [[b, 112], [c, 168], [d, 224]].forEach(([txt, y]) => { contorno(78, y - 15, 30, 30, 8, 3); risco(`M85 ${y}l8 9 14-17`, 4); t(txt, 126, y, 32, "l", { alinha: "left", max: 200 }); });
    }],
    ["Cartão de embarque", "Milagres", ["MACEIÓ → MILAGRES", "bora?", "VOO"], ({ t, caixa, furo, risco, C }, [a, b, c]) => {
      caixa(34, 76, 332, 156, undefined, 18); furo(34, 154, 15); furo(366, 154, 15); risco("M284 90V218", 3, C, [4, 9]);
      t(a, 156, 112, 22, "l", { cor: C, peso: 600, esp: 2, max: 220 }); t(b, 156, 176, 70, "c", { cor: C, max: 220 });
      t(c, 326, 154, 28, "f", { cor: C, max: 64 });
    }],
  ];

  // desenha em um canvas novo (escala 1 = 440 x 340, com folga em volta)
  function pintar(indice, textos, cor, escala) {
    const [, , , desenho] = lista[indice];
    const tela = novoCanvas(440 * escala, 340 * escala);
    const x = tela.getContext("2d");
    x.scale(escala, escala);
    x.translate(20, 20);
    const P = cor || CLARO;
    desenho(ajudantes(x, P, corQueContrasta(P) === "#ffffff" ? CLARO : ESCURO), textos);
    return tela;
  }

  return lista.map(([nome, assunto, textos], i) => ({ nome, assunto, textos, pintar: (v, cor, escala) => pintar(i, v, cor, escala) }));
})();
