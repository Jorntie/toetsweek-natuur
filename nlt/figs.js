// Figuren voor NLT "De bodem leeft" (inline SVG). TW.fig(naam, (quiz) => svg); quiz = true: laat weg wat het antwoord verklapt.
// Hulpfuncties staan in TW.NLT, zodat widgets.js ze ook kan gebruiken.
(function () {
  "use strict";
  const esc = TW.esc;
  const N = (TW.NLT = TW.NLT || {});
  const f = (n) => Math.round(n * 10) / 10;
  N.f = f;
  N.svg = (w, h, label, body) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
  N.t = (x, y, s, anker, cls) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${anker || "start"}" class="${cls || ""}">${esc(s)}</text>`;
  // meerdere regels: scheid met \n
  N.tt = (x, y, s, anker, cls, dy) => String(s).split("\n").map((r, i) => N.t(x, y + i * (dy || 12), r, anker, cls)).join("");
  N.pijl = (x1, y1, x2, y2, cls, kop) => {
    kop = kop || 7;
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - kop * Math.cos(a), by = y2 - kop * Math.sin(a);
    const px = Math.sin(a) * kop * 0.55, py = -Math.cos(a) * kop * 0.55;
    return `<g class="pijl ${cls || "c-t"}"><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}"/><polygon points="${f(x2)},${f(y2)} ${f(bx + px)},${f(by + py)} ${f(bx - px)},${f(by - py)}"/></g>`;
  };
  // gebogen pijl via een controlepunt (cx, cy)
  N.boog = (x1, y1, cx, cy, x2, y2, cls, kop) => {
    kop = kop || 7;
    const a = Math.atan2(y2 - cy, x2 - cx), bx = x2 - kop * Math.cos(a), by = y2 - kop * Math.sin(a);
    const px = Math.sin(a) * kop * 0.55, py = -Math.cos(a) * kop * 0.55;
    return `<g class="pijl ${cls || "c-t"}"><path d="M${f(x1)} ${f(y1)} Q${f(cx)} ${f(cy)} ${f(bx)} ${f(by)}"/><polygon points="${f(x2)},${f(y2)} ${f(bx + px)},${f(by + py)} ${f(bx - px)},${f(by - py)}"/></g>`;
  };
  N.nr = (x, y, n) => `<circle cx="${f(x)}" cy="${f(y)}" r="9" class="nrc"/><text x="${f(x)}" y="${f(y + 4)}" text-anchor="middle" class="nrt">${esc(n)}</text>`;
  // kader met tekst in het midden (meerdere regels met \n)
  N.box = (x, y, w, h, tekst, cls, tcls) => {
    const r = String(tekst).split("\n"), dy = 12, y0 = y + h / 2 - ((r.length - 1) * dy) / 2 + 4;
    return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="7" class="kader ${cls || ""}"/>` + N.tt(x + w / 2, y0, tekst, "middle", tcls || "k b", dy);
  };
  // korrels (stipjes) in een vlak, vaste "willekeur" zodat de figuur niet verspringt
  N.korrels = (x, y, w, h, n, r, cls) => {
    let s = "", z = 7;
    const rnd = () => { z = (z * 9301 + 49297) % 233280; return z / 233280; };
    for (let i = 0; i < n; i++) s += `<circle cx="${f(x + 2 + rnd() * (w - 4))}" cy="${f(y + 2 + rnd() * (h - 4))}" r="${r}" class="${cls || "grijs"}" opacity=".7"/>`;
    return s;
  };
  // een bodemprofiel als kolom: lagen = [{ h, cls, extra }]
  N.kolom = (x, y, w, lagen) => {
    let s = "", yy = y;
    lagen.forEach((l) => {
      s += `<rect x="${f(x)}" y="${f(yy)}" width="${f(w)}" height="${f(l.h)}" class="${l.cls}"/>`;
      if (l.korrel) s += N.korrels(x, yy, w, l.h, Math.round((w * l.h) / 140), 1.1, l.korrel);
      if (l.streep) for (let i = 6; i < l.h; i += 7) s += `<path d="M${f(x + 3)} ${f(yy + i)} q${f(w / 4)} -2 ${f(w / 2)} 0 t${f(w / 2 - 6)} 0" class="rand" fill="none" opacity=".5"/>`;
      if (l.vezel) for (let i = 5; i < l.h; i += 9) s += `<path d="M${f(x + 4 + (i % 13))} ${f(yy + i)} l${f(w / 3)} 3 M${f(x + w / 2)} ${f(yy + i + 4)} l${f(w / 3)} -2" stroke="var(--h-o)" stroke-width="1.4" opacity=".8"/>`;
      l.y = yy; yy += l.h;
    });
    s += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(yy - y)}" fill="none" class="rand"/>`;
    return s;
  };
  N.gras = (x, w, y) => { let s = ""; for (let i = x + 3; i < x + w - 2; i += 6) s += `<path d="M${i} ${y} l-2 -7 M${i} ${y} l2 -8" stroke="var(--plant)" stroke-width="1.6" stroke-linecap="round"/>`; return s; };

  // ================= Deel 1: bodemkunde =================

  // korrelgrootteschaal
  TW.fig("korrelschaal", (quiz) => {
    const namen = ["klei (lutum)", "silt (leem)", "zand", "grind", "stenen"], letters = ["A", "B", "C", "D", "E"];
    const grens = ["2 µm", "50 µm", "2 mm", "63 mm"], rr = [1.2, 2.6, 5, 10, 17];
    let s = "";
    for (let i = 0; i < 5; i++) {
      const x = 8 + i * 65;
      s += `<rect x="${x}" y="40" width="63" height="62" rx="6" class="${["klei", "loss", "zand", "hr", "hr"][i]}" opacity="${i > 2 ? 0.8 : 1}"/>`;
      if (i < 2) s += N.korrels(x, 42, 63, 58, i ? 26 : 60, rr[i], "korrel");
      else if (i === 2) s += [[18, 60], [40, 74], [24, 86], [50, 54], [46, 92]].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="${rr[2]}" class="korrel rand"/>`).join("");
      else s += `<circle cx="${x + 31}" cy="71" r="${rr[i]}" class="korrel rand"/>`;
      s += quiz ? N.nr(x + 31, 24, letters[i]) : N.t(x + 31, 30, namen[i], "middle", "k b");
    }
    for (let i = 0; i < 4; i++) {
      const x = 8 + (i + 1) * 65 - 1;
      s += `<line x1="${x}" y1="104" x2="${x}" y2="118" class="s"/>` + N.t(x, 130, grens[i], "middle", "k b");
    }
    s += N.t(8, 130, "klein", "start", "k m") + N.t(332, 130, "groot", "end", "k m");
    s += N.tt(138 + 32, 150, "zand: fijn 50-210 µm\nmatig grof 210-420 µm\ngrof 420-2000 µm", "middle", "kk m", 11);
    s += N.t(8, 184, "1 mm = 1000 µm · korrels niet op schaal", "start", "kk m");
    return N.svg(340, 190, "Korrelgrootteschaal van klei tot stenen", s);
  });

  // algemeen bodemprofiel O A E B C R
  TW.fig("profiel", (quiz) => {
    const lagen = [
      { h: 16, cls: "ho", l: "O", u: "strooisel: plantenresten" },
      { h: 38, cls: "ha", l: "A", u: "donker, humusrijk (aarde)" },
      { h: 30, cls: "he", korrel: "grijs", l: "E", u: "uitspoeling: stoffen zakken weg" },
      { h: 42, cls: "hbs", l: "B", u: "inspoeling: stoffen hopen op" },
      { h: 46, cls: "hc", korrel: "grijs", l: "C", u: "moedermateriaal" },
      { h: 34, cls: "hr", l: "R", u: "vast gesteente" }
    ];
    let s = N.gras(30, 90, 22) + N.kolom(30, 22, 90, lagen);
    lagen.forEach((l, i) => {
      const ym = l.y + l.h / 2;
      s += `<line x1="122" y1="${f(ym)}" x2="138" y2="${f(ym)}" class="s" opacity=".5"/>`;
      s += quiz ? N.nr(152, ym, i + 1) : N.t(142, ym + 4, l.l, "start", "g") + N.t(160, ym + 4, l.u, "start", "k");
    });
    if (!quiz) s += N.t(124, 18, "← maaiveld", "start", "kk m");
    return N.svg(340, 236, "Bodemprofiel met de horizonten O, A, E, B, C en R", s);
  });

  // podzolprofiel (haarpodzol in dekzand)
  N.podzolLagen = () => [
    { h: 10, cls: "ho", k: "O", n: "strooisel (heide, naalden)" },
    { h: 30, cls: "ha", korrel: "grijs", k: "A", n: "humusrijke bovengrond" },
    { h: 40, cls: "he", korrel: "grijs", k: "E", n: "uitspoelingslaag: loodzand,\nbleek want humus en ijzer weg" },
    { h: 28, cls: "hbh", k: "Bh", n: "inspoeling van humus\n(donker, bijna zwart)" },
    { h: 34, cls: "hbs", korrel: "grijs", k: "Bs", n: "inspoeling van ijzer en\naluminium (roestbruin)" },
    { h: 64, cls: "hc", korrel: "grijs", k: "C", n: "dekzand: moedermateriaal" }
  ];
  TW.fig("podzol", (quiz) => {
    const lagen = N.podzolLagen();
    let s = N.gras(24, 96, 22) + N.kolom(24, 22, 96, lagen);
    // regenwater zakt: stoffen uit E naar B
    if (!quiz) {
      [44, 72, 100].forEach((x, i) => { s += `<g class="zak z${i + 1}"><circle cx="${x}" cy="${lagen[2].y + 10}" r="2.6" class="ijzer"/><circle cx="${x + 7}" cy="${lagen[2].y + 4}" r="2.6" class="humus"/></g>`; });
      s += N.pijl(12, lagen[1].y + 4, 12, lagen[4].y + 20, "c-w", 7) + N.t(4, 10, "regenwater ↓", "start", "kk m");
    }
    lagen.forEach((l, i) => {
      const ym = l.y + l.h / 2;
      s += `<line x1="122" y1="${f(ym)}" x2="134" y2="${f(ym)}" class="s" opacity=".5"/>`;
      if (quiz) s += N.nr(146, ym, i + 1);
      else s += N.t(138, ym + 4, l.k, "start", "b") + N.tt(160, ym + (l.n.includes("\n") ? -1 : 4), l.n, "start", "k", 11);
    });
    if (!quiz) s += `<path d="M330 ${lagen[3].y + 1} q4 0 4 4 v${lagen[3].h + lagen[4].h - 10} q0 4 -4 4" class="s" opacity=".6"/>`;
    return N.svg(340, 240, "Profiel van een podzolgrond in dekzand", s);
  });

  // vijf hoofdklassen naast elkaar
  TW.fig("bodemtypen", (quiz) => {
    const h = 140, y = 22, w = 56;
    const typen = [
      { n: "veengrond", k: "veel\nveen", l: [{ h: 18, cls: "eerd" }, { h: h - 18, cls: "veen", vezel: 1 }] },
      { n: "podzolgrond", k: "uit- en\ninspoeling", l: [{ h: 22, cls: "ha" }, { h: 26, cls: "he", korrel: "grijs" }, { h: 12, cls: "hbh" }, { h: 20, cls: "hbs" }, { h: h - 80, cls: "hc", korrel: "grijs" }] },
      { n: "brikgrond", k: "klei\ningespoeld", l: [{ h: 22, cls: "ha" }, { h: 12, cls: "loss" }, { h: 50, cls: "brik" }, { h: h - 84, cls: "loss" }] },
      { n: "eerdgrond", k: "dikke\nhumuslaag", l: [{ h: 70, cls: "eerd", korrel: "grijs" }, { h: h - 70, cls: "hc", korrel: "grijs" }] },
      { n: "vaaggrond", k: "geen\nhorizonten", l: [{ h: 8, cls: "ha" }, { h: h - 8, cls: "klei", streep: 1 }] }
    ];
    let s = "";
    typen.forEach((t, i) => {
      const x = 8 + i * 66;
      s += N.gras(x, w, y) + N.kolom(x, y, w, t.l);
      if (quiz) s += N.nr(x + w / 2, y + h + 18, String.fromCharCode(65 + i));
      else s += N.t(x + w / 2, y + h + 15, t.n, "middle", "kk b") + N.tt(x + w / 2, y + h + 27, t.k, "middle", "kk m", 10);
    });
    return N.svg(340, 212, "Vijf bodemtypen van Nederland naast elkaar", s);
  });

  // bodemvormende factoren
  TW.fig("factoren", () => {
    let s = `<circle cx="170" cy="104" r="34" class="ha"/>` + N.t(170, 108, "bodem", "middle", "b wit");
    const f5 = [
      [8, 8, "klimaat\ntemperatuur, neerslag"], [196, 8, "reliëf (topografie)\nhoog, laag, helling"],
      [8, 162, "organismen\nplanten, dieren, mens"], [196, 162, "moedermateriaal\nwaar is het uit ontstaan?"],
      [8, 86, "tijd\nhoe lang al?"]
    ];
    f5.forEach(([x, y, t], i) => {
      const w = i === 4 ? 92 : 136;
      s += N.box(x, y, w, 36, t, i === 4 ? "o" : "a", "k");
      const cx = x + w / 2, cy = y + 18, a = Math.atan2(104 - cy, 170 - cx);
      s += N.pijl(i === 4 ? x + w : cx, i === 4 ? cy : (y < 50 ? y + 36 : y), 170 - 38 * Math.cos(a), 104 - 38 * Math.sin(a), "c-a", 7);
    });
    s += N.tt(332, 100, "tijd staat niet\nop de dia's, maar\nhoort er wel bij", "end", "kk m", 11);
    return N.svg(340, 204, "De bodemvormende factoren", s);
  });

  // organische stof op peil houden: aanvoer en afbraak
  TW.fig("orgstof", (quiz) => {
    let s = `<path d="M90 80 L100 186 L240 186 L250 80" class="kader"/><path d="M95 128 L99 182 L241 182 L245 128 Z" class="ha"/>`;
    s += N.t(170, 160, "organische stof", "middle", "b wit") + N.t(170, 174, "in de bodem", "middle", "k wit");
    s += N.t(20, 14, "aanvoer van koolstof ↑", "start", "k b pg");
    [["gewasresten", 22], ["compost", 40], ["organische mest", 58]].forEach(([t, y], i) => { s += N.t(96, y + 12, t, "end", "k"); s += N.pijl(100, y + 8, 166 - i * 20, 124, "c-g", 7); });
    s += N.t(330, 14, "afbraak van koolstof ↓", "end", "k b pr");
    s += N.pijl(220, 120, 290, 50, "c-r dik", 9) + N.t(296, 44, "CO₂", "start", "b pr");
    s += N.tt(332, 74, "bodemleven breekt af;\nploegen versnelt dat", "end", "kk", 11);
    if (!quiz) s += N.t(170, 204, "duurzaam: aanvoer minstens even groot als afbraak", "middle", "k b");
    return N.svg(340, 212, "Organische stof in de bodem: aanvoer en afbraak", s);
  });

  // ================= Deel 2: biologie =================

  // rhizosfeer
  TW.fig("rhizosfeer", () => {
    let s = `<rect x="0" y="0" width="340" height="22" class="lucht"/><rect x="0" y="22" width="340" height="188" class="hc" opacity=".55"/>` + N.gras(130, 80, 22);
    const wortel = "M170 22 C170 70 168 110 172 190 M170 70 C150 90 130 100 112 140 M171 100 C190 120 210 130 228 170 M169 140 C155 160 145 170 138 196";
    s += `<path d="${wortel}" stroke="var(--accent-soft)" stroke-width="24" fill="none" stroke-linecap="round" opacity=".9"/>`;
    s += `<path d="${wortel}" class="wortel" stroke-width="4"/>`;
    s += N.korrels(120, 60, 110, 130, 34, 1.8, "groen");
    s += N.t(8, 40, "rhizosfeer = laagje rond de wortels", "start", "k b");
    s += N.tt(8, 70, "wortelexudaten:\nsuikers en zuren =\nvoedsel voor bacteriën\nen schimmels", "start", "kk", 11);
    s += N.pijl(84, 98, 128, 112, "c-g", 6);
    s += N.tt(332, 70, "opname van NO₃⁻\nof NH₄⁺ → afgifte\nvan OH⁻ of H⁺:\npH verandert", "end", "kk", 11);
    s += N.pijl(268, 110, 214, 128, "c-a", 6);
    s += N.tt(8, 168, "water stroomt naar de wortel\nen neemt voedingsstoffen mee", "start", "kk", 11);
    s += N.tt(332, 180, "groene stipjes:\nbacteriën", "end", "kk pg", 11);
    return N.svg(340, 210, "De rhizosfeer rond plantenwortels", s);
  });

  // voedselketen met reducenten
  TW.fig("voedselketen", (quiz) => {
    const o = ["gras", "engerling", "mol", "buizerd"], r = ["producent", "consument\n1e orde", "consument\n2e orde", "consument\n3e orde"];
    let s = "";
    o.forEach((n, i) => {
      const x = 6 + i * 84;
      s += N.box(x, 20, 70, 34, n, i ? "a" : "g", "b");
      if (i < 3) s += N.pijl(x + 71, 37, x + 83, 37, "c-t", 7);
      if (!quiz) s += N.tt(x + 35, 70, r[i], "middle", "kk m", 11);
      s += N.pijl(x + 35, 96, 150 + i * 13, 140, "c-m fijn stippel", 6);
    });
    s += N.box(100, 142, 140, 34, "reducenten\nbacteriën, schimmels", "o", "k b");
    s += N.boog(100, 160, 30, 150, 34, 58, "c-o", 7);
    s += N.t(4, 196, "voedingsstoffen terug naar de plant", "start", "kk m");
    s += N.t(336, 128, "dode resten, poep", "end", "kk m");
    if (!quiz) s += N.t(336, 196, "pijl = 'wordt gegeten door'", "end", "kk b");
    return N.svg(340, 204, "Voedselketen in en op de bodem met reducenten", s);
  });

  // voedselweb van de bodem
  TW.fig("voedselweb", () => {
    const n = {
      buiz: [40, 6, 72, "buizerd"], sper: [226, 6, 70, "sperwer"],
      mol: [8, 62, 60, "mol"], muis: [96, 62, 72, "veldmuis"], merel: [226, 62, 60, "merel"],
      eng: [8, 118, 64, "engerling"], worm: [180, 118, 80, "regenworm"],
      gras: [8, 176, 72, "planten"], dood: [110, 176, 80, "dode resten"], red: [226, 176, 106, "schimmels,\nbacteriën"]
    };
    const c = (k, kant) => { const [x, y, w] = n[k]; return kant === "o" ? [x + w / 2, y + 26] : kant === "b" ? [x + w / 2, y] : kant === "l" ? [x, y + 13] : [x + w, y + 13]; };
    let s = "";
    const p = (a, ka, b, kb, cls) => { const [x1, y1] = c(a, ka), [x2, y2] = c(b, kb); s += N.pijl(x1, y1, x2, y2, cls || "c-t", 6); };
    p("gras", "b", "eng", "o"); p("gras", "b", "muis", "o"); p("dood", "b", "worm", "o"); p("dood", "r", "red", "l", "c-o");
    p("gras", "r", "dood", "l", "c-m stippel");
    p("eng", "b", "mol", "o"); p("worm", "l", "mol", "o"); p("worm", "b", "merel", "o");
    p("mol", "b", "buiz", "o"); p("muis", "b", "buiz", "o"); p("merel", "b", "sper", "o");
    Object.entries(n).forEach(([k, [x, y, w, t]]) => { s += N.box(x, y, w, 26, t, k === "gras" ? "g" : k === "red" ? "o" : k === "dood" ? "" : "a", "k b"); });
    s += N.t(170, 16, "pijl = energie gaat", "middle", "kk m") + N.t(170, 27, "naar de eter", "middle", "kk m");
    return N.svg(340, 206, "Voedselweb van de bodem", s);
  });

  // accumulatie in de voedselketen
  TW.fig("accumulatie", (quiz) => {
    const rij = [["plant (gespoten)", 2, "g"], ["rups", 6, "a"], ["koolmees", 18, "a"], ["sperwer", 54, "r"]];
    let s = "";
    rij.forEach(([t, n, cls], i) => {
      const y = 166 - i * 46;
      s += N.box(8, y, 110, 34, t, cls, "k b");
      if (i < 3) s += N.pijl(63, y - 1, 63, y - 11, "c-t", 6);
      const w = 6 + n * 3.6;
      s += `<rect x="128" y="${y + 9}" width="${f(w)}" height="16" rx="4" class="rood" opacity="${0.35 + i * 0.2}"/>`;
      if (!quiz && i === 3) s += N.t(134, y + 21, "hoogste concentratie", "start", "kk b wit");
      if (!quiz && i === 0) s += N.t(134 + w, y + 21, "beetje gif", "start", "kk b");
    });
    s += N.t(128, 22, "concentratie gif in het lichaam →", "start", "k b");
    s += N.tt(8, 220, "Elke eter eet veel prooien. Een persistent gif wordt\nniet afgebroken of uitgescheiden, maar opgeslagen.", "start", "kk", 11);
    s += N.t(8, 248, "balken zijn een voorbeeld, geen echte meting", "start", "kk m");
    return N.svg(340, 254, "Accumulatie van een persistent gif in de voedselketen", s);
  });

  // monocultuur tegenover mengteelt
  TW.fig("monocultuur", (quiz) => {
    let s = "";
    const veld = (x0, meng) => {
      let p = `<rect x="${x0}" y="30" width="160" height="120" rx="8" class="hc" opacity=".6"/>`;
      for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) {
        const x = x0 + 14 + k * 22, y = 46 + r * 22, soort = meng ? (r + k) % 3 : 0;
        p += soort === 0 ? `<circle cx="${x}" cy="${y}" r="6" class="plant"/>` : soort === 1 ? `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" class="plantl"/>` : `<path d="M${x} ${y - 7} L${x + 6} ${y + 5} L${x - 6} ${y + 5} Z" class="oranje"/>`;
      }
      return p;
    };
    s += veld(6, false) + veld(174, true);
    // plaaginsecten (rode stipjes) en natuurlijke vijanden (blauw)
    s += N.korrels(10, 34, 152, 112, 40, 2.4, "rood");
    s += N.korrels(178, 34, 152, 112, 6, 2.4, "rood") + N.korrels(178, 34, 152, 112, 5, 3, "waterd");
    s += quiz ? N.nr(86, 16, 1) + N.nr(254, 16, 2) : N.t(86, 20, "monocultuur", "middle", "b") + N.t(254, 20, "mengteelt", "middle", "b");
    s += `<circle cx="14" cy="166" r="3" class="rood"/>` + N.t(22, 170, "plaaginsect", "start", "kk") + `<circle cx="100" cy="166" r="3" class="waterd"/>` + N.t(108, 170, "natuurlijke vijand (bijv. sluipwesp)", "start", "kk");
    if (!quiz) s += N.t(170, 190, "veel van hetzelfde voedsel = makkelijk voor een plaag", "middle", "k b");
    return N.svg(340, 198, "Monocultuur en mengteelt met plaaginsecten", s);
  });

  // eutrofiering in vijf stappen
  N.eutroPaneel = (x, y, stap) => {
    let s = `<rect x="${x}" y="${y}" width="104" height="70" rx="6" class="lucht"/><rect x="${x}" y="${y + 24}" width="104" height="46" rx="0" class="water"/>`;
    s += `<rect x="${x}" y="${y + 64}" width="104" height="6" class="hc"/>`;
    if (stap === 1) { s += `<rect x="${x}" y="${y + 14}" width="34" height="10" class="plant"/>` + N.pijl(x + 30, y + 22, x + 52, y + 40, "c-o", 6) + N.korrels(x + 40, y + 34, 60, 26, 10, 1.8, "oranje"); }
    if (stap >= 2) s += `<rect x="${x}" y="${y + 24}" width="104" height="${stap === 2 ? 6 : 9}" class="alg"/>` + N.korrels(x, y + 30, 104, 10, stap === 2 ? 8 : 14, 1.6, "alg");
    for (let i = 0; i < 4; i++) { const px = x + 14 + i * 24; s += `<path d="M${px} ${y + 64} q${stap >= 3 ? 6 : -4} -10 ${stap >= 3 ? 8 : 0} -${stap >= 3 ? 12 : 26}" stroke="${stap >= 3 ? "var(--h-o)" : "var(--plant)"}" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
    if (stap <= 3) s += `<path d="M${x + 60} ${y + 46} q8 -6 16 0 q-8 6 -16 0 l-5 -4 v8 Z" class="oranje"/>`;
    if (stap === 4) s += N.korrels(x + 4, y + 52, 96, 12, 18, 1.4, "ho") + `<path d="M${x + 60} ${y + 42} q8 -6 16 0 q-8 6 -16 0 l-5 -4 v8 Z" class="oranje"/>`;
    if (stap === 5) s += `<path d="M${x + 52} ${y + 30} q8 4 16 0 q-8 -4 -16 0 l-5 4 v-8 Z" class="oranje" transform="rotate(180 ${x + 60} ${y + 30})"/>`;
    if (stap >= 4) s += `<rect x="${x + 86}" y="${y + 30}" width="10" height="30" rx="3" class="kaart rand"/><rect x="${x + 87}" y="${y + (stap === 4 ? 48 : 56)}" width="8" height="${stap === 4 ? 11 : 3}" class="rood"/>` + N.t(x + 91, y + 28, "O₂", "middle", "kk b");
    return s;
  };
  TW.fig("eutrofiering", (quiz) => {
    const t = ["mest: nitraat en\nfosfaat in het water", "algen groeien hard:\nalgenbloei", "minder licht onder\nwater: planten sterven", "bacteriën breken dode\nresten af: O₂ daalt", "zuurstofgebrek:\nvissen sterven"];
    const pos = [[6, 8], [118, 8], [230, 8], [62, 122], [174, 122]];
    let s = "";
    pos.forEach(([x, y], i) => {
      s += N.eutroPaneel(x, y, i + 1) + N.nr(x + 10, y + 10, i + 1);
      if (!quiz) s += N.tt(x + 52, y + 84, t[i], "middle", "kk", 11);
    });
    return N.svg(340, 240, "Eutrofiering in vijf stappen", s);
  });

  // stikstofkringloop
  TW.fig("stikstof", (quiz) => {
    let s = "";
    s += N.box(120, 4, 100, 28, "N₂ in de lucht", "", "k b");
    s += N.box(10, 74, 90, 30, "plant\n(eiwitten)", "g", "k b");
    s += N.box(236, 74, 96, 30, "NH₃ (ammoniak)\nin de lucht", "r", "k b");
    s += N.box(10, 150, 90, 30, "dier (vee)", "a", "k b");
    s += N.box(124, 150, 92, 30, "mest en\ndode resten", "", "k b");
    s += N.box(236, 150, 96, 30, "natuur: te veel\nN, verzuring", "r", "k b");
    s += N.box(124, 226, 92, 28, "NH₄⁺ (ammonium)", "", "k b");
    s += N.box(10, 226, 90, 28, "NO₃⁻ (nitraat)", "", "k b");
    s += N.box(236, 226, 96, 28, "grondwater\nen sloten", "r", "k b");
    s += N.pijl(120, 22, 70, 72, "c-g", 7);
    s += N.pijl(55, 106, 55, 148, "c-t", 7);
    s += N.pijl(100, 165, 122, 165, "c-t", 7);
    s += N.boog(100, 96, 140, 120, 150, 148, "c-m stippel", 6);
    s += N.pijl(170, 182, 170, 224, "c-o", 7);
    s += N.pijl(122, 240, 102, 240, "c-o", 7);
    s += N.boog(30, 224, 4, 170, 26, 106, "c-g", 7);
    s += N.pijl(208, 148, 262, 106, "c-r", 7);
    s += N.pijl(284, 106, 284, 148, "c-r", 7);
    s += N.boog(60, 256, 160, 280, 250, 256, "c-r", 7);
    if (!quiz) {
      s += N.tt(98, 44, "stikstofbinding\n(Rhizobium)", "end", "kk h", 11);
      s += N.t(60, 132, "eten", "start", "kk h");
      s += N.t(176, 206, "afbraak (reducenten)", "start", "kk h");
      s += N.t(112, 220, "nitrificatie", "middle", "kk h");
      s += N.t(4, 196, "opname", "start", "kk h");
      s += N.t(208, 118, "vervluchtiging", "middle", "kk h");
      s += N.t(290, 132, "depositie", "start", "kk h");
      s += N.t(160, 280, "uitspoeling", "middle", "kk h");
      s += N.t(336, 50, "uit stal en mest", "end", "kk m");
    }
    return N.svg(340, 286, "Stikstofkringloop met ammoniak en nitraat", s);
  });

  // koolstofkringloop met de bodem
  TW.fig("koolstof", (quiz) => {
    let s = "";
    s += N.box(110, 4, 120, 30, "CO₂ in de lucht", "a", "b");
    s += N.box(8, 90, 84, 30, "plant", "g", "k b");
    s += N.box(128, 90, 84, 30, "dier", "", "k b");
    s += N.box(30, 180, 150, 34, "organische stof in de\nbodem (humus)", "o", "k b");
    s += N.box(222, 180, 114, 34, "fossiele brandstof\n(kolen, olie, gas)", "r", "k b");
    s += N.boog(110, 22, 40, 30, 40, 88, "c-g dik", 8);
    s += N.pijl(92, 105, 126, 105, "c-t", 7);
    s += N.pijl(40, 122, 70, 178, "c-t", 7);
    s += N.pijl(170, 122, 130, 178, "c-t", 7);
    s += N.boog(180, 186, 260, 120, 200, 36, "c-r", 7);
    s += N.pijl(170, 88, 170, 36, "c-m", 6);
    s += N.pijl(300, 178, 226, 36, "c-r dik", 8);
    s += `<path d="M180 210 Q202 226 222 210" class="stip"/>`;
    if (!quiz) {
      s += N.t(30, 50, "fotosynthese", "start", "kk b pg");
      s += N.t(96, 100, "eten", "start", "kk");
      s += N.tt(12, 150, "afsterven,\nstrooisel", "start", "kk", 11);
      s += N.tt(226, 146, "afbraak\nbodemleven", "start", "kk pr", 11);
      s += N.tt(176, 64, "dissimilatie", "start", "kk m", 11);
      s += N.tt(338, 100, "verbranding:\nextra CO₂", "end", "kk b pr", 11);
      s += N.t(202, 232, "miljoenen jaren", "middle", "kk m");
    }
    return N.svg(340, 238, "Koolstofkringloop met de bodem", s);
  });

  // jong en oud bos: opname en afgifte van CO2
  N.bos = { op: (x) => 1 - Math.exp(-x / 14), af: (x) => 1 - Math.exp(-x / 38) };
  TW.fig("bosco2", (quiz) => {
    const P = TW.plot({ x: [0, 150], y: [0, 1.1], xl: "leeftijd van het bos →", yl: "CO₂ per jaar", geenGetallen: true, h: 220, ml: 24 });
    const pts = []; for (let x = 0; x <= 150; x += 2) pts.push([x, N.bos.op(x)]);
    const terug = []; for (let x = 150; x >= 0; x -= 2) terug.push([x, N.bos.af(x)]);
    let s = P.assen() + P.vlak(pts.concat(terug), "vlak3") + P.fn(N.bos.op, "curve5") + P.fn(N.bos.af, "curve2");
    s += P.tekst(100, 1.06, "opname (fotosynthese)", "middle", "k b pg");
    s += P.tekst(98, 0.74, "afgifte (dissimilatie en afbraak)", "middle", "k b pr");
    if (!quiz) {
      s += P.tekst(24, 0.38, "netto", "middle", "k b") + P.tekst(24, 0.3, "opname", "middle", "k b");
      s += P.tekst(24, 0.09, "jong bos", "middle", "kk m") + P.tekst(128, 0.09, "oud bos: evenwicht", "middle", "kk m");
    }
    return P.svg(s, "Opname en afgifte van CO2 door een bos naarmate het ouder wordt");
  });

  // broeikaseffect natuurlijk en versterkt
  TW.fig("broeikas", (quiz) => {
    const paneel = (x0, dik, titel) => {
      let p = `<rect x="${x0}" y="10" width="160" height="150" rx="6" class="lucht"/><rect x="${x0}" y="140" width="160" height="20" class="plant"/>`;
      p += `<rect x="${x0}" y="40" width="160" height="${dik}" fill="var(--muted)" opacity=".45"/>`;
      p += N.pijl(x0 + 20, 14, x0 + 50, 136, "c-z dik", 8);
      p += N.pijl(x0 + 80, 138, x0 + 96, 42 + dik, "c-o", 7);
      p += N.boog(x0 + 96, 40 + dik, x0 + 110, 60 + dik, x0 + 116, 136, "c-o", 7);
      if (dik < 20) p += N.pijl(x0 + 128, 136, x0 + 150, 14, "c-o fijn", 6);
      p += N.t(x0 + 80, 176, titel, "middle", "k b");
      return p;
    };
    let s = paneel(4, 10, "natuurlijk broeikaseffect") + paneel(176, 28, "versterkt: meer CO₂, CH₄");
    if (!quiz) s += N.t(84, 36, "broeikasgassen", "middle", "kk m h") + N.t(256, 36, "dikkere 'deken'", "middle", "kk m h");
    return N.svg(340, 184, "Natuurlijk en versterkt broeikaseffect", s);
  });

  // kringloop van biomassa tegenover fossiele brandstof
  TW.fig("biomassa", (quiz) => {
    let s = "";
    s += `<circle cx="86" cy="100" r="54" fill="none" class="s" stroke-dasharray="3 3" opacity=".5"/>`;
    s += N.box(46, 20, 80, 26, "CO₂ in lucht", "a", "k b") + N.box(4, 84, 64, 34, "boom\ngroeit", "g", "k b") + N.box(104, 88, 68, 26, "hout\nverbranden", "o", "k b") + N.box(46, 150, 80, 26, "houtpellets", "", "k b");
    s += N.boog(46, 36, 20, 50, 30, 86, "c-g", 7) + N.boog(36, 116, 36, 150, 46, 160, "c-t", 7) + N.boog(126, 160, 146, 150, 140, 116, "c-t", 7) + N.boog(140, 86, 150, 50, 126, 36, "c-r", 7);
    s += N.box(214, 20, 118, 26, "CO₂ in lucht", "a", "k b") + N.box(214, 150, 118, 26, "kolen, olie, gas", "r", "k b");
    s += N.pijl(273, 148, 273, 48, "c-r dik", 9);
    if (!quiz) {
      s += N.tt(86, 196, "korte kringloop: CO₂ is\nkort geleden vastgelegd;\nterugwinnen: tientallen jaren", "middle", "kk b", 11);
      s += N.tt(273, 196, "lange kringloop:\nkoolstof lag miljoenen\njaren opgeslagen", "middle", "kk b", 11);
      s += N.tt(266, 92, "verbranden:\nextra CO₂ erbij", "end", "kk pr", 11);
      
    }
    return N.svg(340, 234, "Kringloop van biomassa en van fossiele brandstof", s);
  });

  // gevolgen van te veel veeteelt
  TW.fig("veeteelt", (quiz) => {
    let s = N.box(116, 92, 108, 40, "veel vee op\nweinig grond", "a", "b");
    const g = [
      [4, 6, "mest → ammoniak (NH₃)\n→ stikstofdepositie", "r"], [192, 6, "boeren van koeien →\nmethaan (CH₄)", "r"],
      [4, 178, "mestoverschot → nitraat\nin grond- en slootwater", "r"], [192, 178, "veevoer (soja) → land\nen bos elders nodig", "r"],
      [4, 92, "eutrofiering", "o"], [252, 92, "broeikas-\neffect", "o"]
    ];
    g.forEach(([x, y, t, c], i) => {
      const w = i >= 4 ? (i === 4 ? 92 : 84) : 144, h = i >= 4 ? 40 : 38;
      s += N.box(x, y, w, h, t, c, "k");
    });
    s += N.pijl(140, 90, 100, 46, "c-r", 7) + N.pijl(200, 90, 240, 46, "c-r", 7) + N.pijl(140, 134, 100, 176, "c-r", 7) + N.pijl(200, 134, 240, 176, "c-r", 7);
    s += N.pijl(50, 176, 50, 134, "c-o", 6) + N.pijl(290, 46, 290, 90, "c-o", 6);
    if (!quiz) s += N.t(170, 236, "en: verlies van biodiversiteit in natuur en weiland", "middle", "kk b");
    return N.svg(340, 242, "Gevolgen van te veel veeteelt", s);
  });
})();
