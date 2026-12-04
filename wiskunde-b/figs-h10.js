// Figuren H10 Functies bewerken. Alle grafieken worden uit de echte functie getekend.
// TW.h10 bevat hulpfuncties die ook widgets-h10.js gebruikt (grafiek met knippad, curve die bij asymptoten onderbreekt, pijl).
(function () {
  "use strict";
  const nl = TW.nl;
  const H = (TW.h10 = TW.h10 || {});
  let teller = 0;
  const mn = (x, d) => nl(x, d).replace("-", "−");
  H.mn = mn;

  // Segmenten van een grafiek: onderbreekt waar f niet bestaat, ver buiten beeld gaat of een sprong maakt (asymptoot).
  H.segs = function (f, x0, x1, y0, y1, opt) {
    opt = opt || {};
    const span = y1 - y0, lo = y0 - span, hi = y1 + span, n = opt.n || 300, set = new Set();
    for (let i = 0; i <= n; i++) set.add(+(x0 + ((x1 - x0) * i) / n).toFixed(9));
    for (let k = Math.ceil(x0 * 4); k <= x1 * 4; k++) set.add(k / 4);
    (opt.va || []).forEach((a) => { for (let e = 1; e <= 7; e++) { set.add(a - Math.pow(10, -e)); set.add(a + Math.pow(10, -e)); } });
    const xs = [...set].filter((x) => x >= x0 - 1e-9 && x <= x1 + 1e-9).sort((a, b) => a - b);
    const segs = []; let cur = [], prev = null;
    for (const x of xs) {
      const y = f(x), ok = typeof y === "number" && isFinite(y) && y >= lo && y <= hi;
      if (!ok) { if (cur.length) segs.push(cur); cur = []; prev = null; continue; }
      if (prev != null && Math.abs(y - prev) > span) { segs.push(cur); cur = []; }
      cur.push([x, y]); prev = y;
    }
    if (cur.length) segs.push(cur);
    return segs.filter((s) => s.length > 1);
  };

  // TW.plot met knippad: P.curve(f, cls, {va:[..]}) en P.box(body, label).
  H.plot = function (o) {
    const P = TW.plot(o), id = "h10c" + ++teller;
    const xa = P.X(o.x[0]), xb = P.X(o.x[1]), ya = P.Y(o.y[1]), yb = P.Y(o.y[0]);
    P.defs = `<defs><clipPath id="${id}"><rect x="${xa.toFixed(1)}" y="${ya.toFixed(1)}" width="${(xb - xa).toFixed(1)}" height="${(yb - ya).toFixed(1)}"/></clipPath></defs>`;
    P.curve = (f, cls, opt) => H.segs(f, o.x[0], o.x[1], o.y[0], o.y[1], opt)
      .map((s) => `<path d="M${s.map((p) => P.X(p[0]).toFixed(1) + " " + P.Y(p[1]).toFixed(1)).join("L")}" class="${cls || "curve"}" fill="none" clip-path="url(#${id})"/>`).join("");
    P.vert = (a, cls) => (a >= o.x[0] && a <= o.x[1] ? P.lijn(a, o.y[0], a, o.y[1], cls || "h10-asym") : "");
    P.hor = (b, cls) => (b >= o.y[0] && b <= o.y[1] ? P.lijn(o.x[0], b, o.x[1], b, cls || "h10-asym") : "");
    P.box = (body, label) => P.svg(P.defs + body, label);
    return P;
  };

  // Pijl in grafiekcoördinaten.
  H.pijl = function (P, xa, ya, xb, yb) {
    const x1 = P.X(xa), y1 = P.Y(ya), x2 = P.X(xb), y2 = P.Y(yb), t = Math.atan2(y2 - y1, x2 - x1), L = 9;
    const p = (s) => `${(x2 - L * Math.cos(t + s)).toFixed(1)} ${(y2 - L * Math.sin(t + s)).toFixed(1)}`;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="h10-pijl"/><path d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${p(0.42)}L${p(-0.42)}Z" class="h10-pijlkop"/>`;
  };

  const log2 = (x) => Math.log(x) / Math.LN2;
  H.log2 = log2;

  // ---------- Voorkennis: zes standaardgrafieken ----------
  const STD = {
    kw: { f: (x) => x * x, t: "y = x²" },
    ku: { f: (x) => x * x * x, t: "y = x³" },
    wo: { f: (x) => (x >= 0 ? Math.sqrt(x) : NaN), t: "y = √x" },
    ge: { f: (x) => 1 / x, t: "y = 1/x", va: [0] },
    ex: { f: (x) => Math.pow(2, x), t: "y = 2ˣ" },
    lg: { f: (x) => (x > 0 ? log2(x) : NaN), t: "y = log₂(x)", va: [0] }
  };
  function paneel(i, sl, tekst) {
    const w = 100, h = 92, px = 8 + (i % 3) * 112, py = 6 + Math.floor(i / 3) * 124;
    const X = (v) => px + ((v + 3) / 6) * w, Y = (v) => py + h - ((v + 3) / 6) * h, id = "h10s" + ++teller;
    const d = STD[sl];
    const pad = H.segs(d.f, -3, 3, -3, 3, { va: d.va }).map((s) => `<path d="M${s.map((p) => X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join("L")}" class="curve" fill="none" clip-path="url(#${id})"/>`).join("");
    let r = "";
    for (let k = -2; k <= 2; k++) r += `<line x1="${X(k)}" y1="${py}" x2="${X(k)}" y2="${py + h}" class="raster"/><line x1="${px}" y1="${Y(k)}" x2="${px + w}" y2="${Y(k)}" class="raster"/>`;
    return `<clipPath id="${id}"><rect x="${px}" y="${py}" width="${w}" height="${h}"/></clipPath><rect x="${px}" y="${py}" width="${w}" height="${h}" class="h10-kader"/>${r}
      <line x1="${px}" y1="${Y(0)}" x2="${px + w}" y2="${Y(0)}" class="s"/><line x1="${X(0)}" y1="${py}" x2="${X(0)}" y2="${py + h}" class="s"/>${pad}
      <text x="${px + w / 2}" y="${py + h + 17}" text-anchor="middle" class="b">${tekst}</text>`;
  }
  // In de quiz staan de grafieken in een andere volgorde, met letters.
  H.STDQUIZ = ["ex", "ku", "lg", "wo", "ge", "kw"];
  TW.fig("h10standaard", (quiz) => {
    const volg = quiz ? H.STDQUIZ : ["kw", "ku", "wo", "ge", "ex", "lg"];
    return `<svg class="fig" viewBox="0 0 340 250" role="img" aria-label="Zes standaardgrafieken${quiz ? " met letters A tot en met F" : ""}">${volg.map((sl, i) => paneel(i, sl, quiz ? "ABCDEF"[i] : STD[sl].t)).join("")}</svg>`;
  });

  // ---------- 10.1 Translaties ----------
  TW.fig("h10translatie", () => {
    const P = H.plot({ x: [-3, 6], y: [-1, 8], xt: 1, yt: 1, xl: "x", yl: "y", h: 260 });
    return P.box(P.assen() + P.curve((x) => x * x, "h10-dun") + P.curve((x) => (x - 3) * (x - 3) + 2, "curve")
      + H.pijl(P, 0, 0, 2.85, 0) + H.pijl(P, 3, 0, 3, 1.85)
      + P.tekst(1.5, 0, "3 naar rechts", "middle", "h10-h k pb", 0, 14) + P.tekst(3, 0.6, "2 omhoog", "start", "h10-h k pb", 6, 4)
      + P.punt(0, 0, "dot", 4.5) + P.punt(3, 2, "greep", 6)
      + P.tekst(-2.4, 6.6, "y = x²", "start", "h10-h k b") + P.tekst(5.9, 7.3, "y = (x − 3)² + 2", "end", "h10-h k b pa")
      + P.tekst(3, 2, "(3, 2)", "start", "h10-h k b pa", 8, 14), "De parabool y = x kwadraat en dezelfde parabool 3 naar rechts en 2 omhoog geschoven");
  });

  TW.fig("h10hyptrans", () => {
    const P = H.plot({ x: [-4, 6], y: [-4, 5], xt: 1, yt: 1, xl: "x", yl: "y", h: 260 });
    return P.box(P.assen() + P.vert(2) + P.hor(1) + P.curve((x) => 1 / x, "h10-dun", { va: [0] }) + P.curve((x) => 1 / (x - 2) + 1, "curve", { va: [2] })
      + P.tekst(2, 4.6, "x = 2", "start", "h10-h k b pb", 4, 0) + P.tekst(5.9, 1, "y = 1", "end", "h10-h k b pb", 0, -5)
      + P.tekst(-3.9, -1.2, "y = 1/x", "start", "h10-h k b") + P.tekst(5.9, 3, "y = 1/(x − 2) + 1", "end", "h10-h k b pa"),
    "De hyperbool y = 1 gedeeld door x en de beeldgrafiek na translatie (2, 1), met asymptoten x = 2 en y = 1");
  });

  TW.fig("h10quizgraf", () => {
    const P = H.plot({ x: [-6, 2], y: [-2, 6], xt: 1, yt: 1, xl: "x", yl: "y", h: 260 });
    return P.box(P.assen() + P.curve((x) => (x + 2) * (x + 2) - 1, "curve") + P.punt(-2, -1, "greep", 5), "Een dalparabool met top in het derde kwadrant");
  });

  // ---------- 10.2 Vermenigvuldigen ----------
  TW.fig("h10vermx", () => {
    const P = H.plot({ x: [-3.5, 3.5], y: [-9, 6], xt: 1, yt: 1, xl: "x", yl: "y", h: 280, xf: (v) => (Number.isInteger(v) ? mn(v) : ""), yf: (v) => (v % 2 === 0 ? mn(v) : "") });
    return P.box(P.assen() + P.curve((x) => x * x - 4, "h10-dun") + P.curve((x) => 2 * (x * x - 4), "curve")
      + H.pijl(P, 0, -4, 0, -7.7) + H.pijl(P, 1, -3, 1, -5.7) + P.punt(1, -3, "dot", 3.5) + P.punt(1, -6, "dot", 3.5)
      + P.punt(-2, 0, "greep", 6) + P.punt(2, 0, "greep", 6) + P.tekst(2, 0, "blijft", "start", "h10-h k b pa", 7, -6)
      + P.tekst(-0.25, 5.2, "y = f(x) = x² − 4", "end", "h10-h k b") + P.tekst(3.4, -8.3, "y = 2 · f(x)", "end", "h10-h k b pa"),
    "De grafiek van x kwadraat min 4 en de beeldgrafiek na vermenigvuldigen ten opzichte van de x-as met factor 2");
  });

  TW.fig("h10vermy", () => {
    const P = H.plot({ x: [-5, 5], y: [-5, 4], xt: 1, yt: 1, xl: "x", yl: "y", h: 260 });
    return P.box(P.assen() + P.curve((x) => x * x - 4, "h10-dun") + P.curve((x) => (x / 2) * (x / 2) - 4, "curve")
      + H.pijl(P, 2, 0.6, 3.8, 0.6) + H.pijl(P, -2, 0.6, -3.8, 0.6) + P.punt(2, 0, "dot", 3.5) + P.punt(-2, 0, "dot", 3.5)
      + P.punt(4, 0, "dot", 4) + P.punt(-4, 0, "dot", 4) + P.punt(0, -4, "greep", 6) + P.tekst(0, -4, "blijft", "start", "h10-h k b pa", 8, 16)
      + P.tekst(-1.0, 3.4, "y = f(x)", "end", "h10-h k b") + P.tekst(4.9, 2.5, "y = f(½x)", "end", "h10-h k b pa"),
    "De grafiek van x kwadraat min 4 en de beeldgrafiek na vermenigvuldigen ten opzichte van de y-as met factor 2");
  });

  TW.fig("h10spiegel", () => {
    const P = H.plot({ x: [-3, 3], y: [-6, 6], xt: 1, yt: 2, xl: "x", yl: "y", h: 270 });
    return P.box(P.assen() + P.curve((x) => Math.pow(2, x), "curve") + P.curve((x) => -Math.pow(2, x), "curve4") + P.curve((x) => Math.pow(2, -x), "curve5")
      + P.tekst(2.95, 5.3, "y = 2ˣ", "end", "h10-h k b pa") + P.tekst(2.95, -5.5, "y = −2ˣ", "end", "h10-h k b pb") + P.tekst(-2.95, 5.3, "y = 2⁻ˣ", "start", "h10-h k b pg"),
    "De grafiek van 2 tot de macht x, gespiegeld in de x-as en gespiegeld in de y-as");
  });

  TW.fig("h10volgorde", () => {
    const P = H.plot({ x: [-2.5, 2.5], y: [0, 10], xt: 1, yt: 1, xl: "x", yl: "y", h: 260, xf: (v) => (Number.isInteger(v) ? mn(v) : "") });
    return P.box(P.assen() + P.curve((x) => x * x, "h10-dun") + P.curve((x) => 2 * x * x + 2, "curve") + P.curve((x) => 2 * x * x + 1, "curve4")
      + P.punt(0, 2, "dot", 4) + P.punt(0, 1, "dot", 4)
      + P.tekst(0, 2, "y = 2x² + 2", "end", "h10-h k b pa", -8, -6) + P.tekst(0, 1, "y = 2x² + 1", "start", "h10-h k b pb", 8, 14)
      + P.tekst(-2.45, 6.6, "y = x²", "start", "h10-h k b"),
    "Twee volgordes van dezelfde twee bewerkingen geven verschillende grafieken");
  });

  TW.fig("h10vermquiz", () => {
    const P = H.plot({ x: [-1, 9], y: [-6, 4], xt: 1, yt: 1, xl: "x", yl: "y", h: 260 });
    return P.box(P.assen() + P.curve((x) => (x >= 0 ? Math.sqrt(x) : NaN), "h10-dun") + P.curve((x) => (x >= 0 ? -2 * Math.sqrt(x) : NaN), "curve")
      + P.tekst(8.9, 3.3, "y = √x", "end", "h10-h k b") + P.tekst(8.9, -5.4, "g", "end", "h10-h k b pa") + P.punt(4, -4, "dot", 3.5) + P.punt(1, -2, "dot", 3.5),
    "De grafiek van wortel x en een bewerkte grafiek g");
  });

  // ---------- 10.3 Asymptoten ----------
  TW.fig("h10asymp", (quiz) => {
    const P = H.plot({ x: [-4, 6], y: [-3, 9], xt: 1, yt: 1, xl: "x", yl: "y", h: 270 });
    return P.box(P.assen() + (quiz ? "" : P.vert(1) + P.hor(3) + P.tekst(1, 8.6, "x = 1", "start", "h10-h k b pb", 4, 0) + P.tekst(5.9, 3, "y = 3", "end", "h10-h k b pb", 0, -5))
      + P.curve((x) => 3 + 2 / (x - 1), "curve", { va: [1] }) + (quiz ? "" : P.tekst(5.9, 6.2, "y = 3 + 2/(x − 1)", "end", "h10-h k b pa")),
    "Grafiek van een gebroken functie met een verticale en een horizontale asymptoot");
  });

  TW.fig("h10explog", () => {
    const P = H.plot({ x: [-4, 4], y: [-4, 4], xt: 1, yt: 1, xl: "x", yl: "y", h: 270 });
    return P.box(P.assen() + P.hor(-3) + P.vert(-2) + P.curve((x) => Math.pow(2, x) - 3, "curve") + P.curve((x) => (x > -2 ? log2(x + 2) : NaN), "curve4", { va: [-2] })
      + P.tekst(3.95, -3, "y = −3", "end", "h10-h k b pa", 0, -5) + P.tekst(-2, 3.6, "x = −2", "start", "h10-h k b pb", 4, 0)
      + P.tekst(2.6, 3.5, "y = 2ˣ − 3", "end", "h10-h k b pa") + P.tekst(3.95, 2.0, "y = log₂(x + 2)", "end", "h10-h k b pb", 0, 14),
    "Een exponentiële grafiek met horizontale asymptoot y = −3 en een logaritmische grafiek met verticale asymptoot x = −2");
  });

  // ---------- 10.5 Parameters ----------
  TW.fig("h10familie", () => {
    const P = H.plot({ x: [-1, 5], y: [-5, 9], xt: 1, yt: 1, xl: "x", yl: "y", h: 280, yf: (v) => (v % 2 === 0 ? mn(v) : "") });
    let s = P.assen();
    [0, 2, 6].forEach((p) => { s += P.curve((x) => x * x - 4 * x + p, "h10-dun") + P.tekst(4.6, 4.6 * 4.6 - 4 * 4.6 + p, "p = " + p, "end", "h10-h k", -6, 0); });
    s += P.curve((x) => x * x - 4 * x + 4, "curve") + P.tekst(4.6, 4.6 * 4.6 - 4 * 4.6 + 4, "p = 4", "end", "h10-h k b pa", -6, 0) + P.punt(2, 0, "greep", 6);
    return P.box(s + P.tekst(-0.9, -4.3, "y = x² − 4x + p", "start", "h10-h k b"), "Vier grafieken uit de familie y = x kwadraat min 4x plus p; bij p = 4 raakt de grafiek de x-as");
  });

  // ---------- 10.6 Samengestelde functies ----------
  TW.fig("h10ketting", (quiz) => {
    const box = (x, t) => `<rect x="${x}" y="40" width="72" height="44" rx="10" class="h10-schakel"/><text x="${x + 36}" y="67" text-anchor="middle" class="b">${t}</text>`;
    const pijl = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y}" class="h10-pijl"/><path d="M${x2} ${y}L${x2 - 8} ${y - 4.5}L${x2 - 8} ${y + 4.5}Z" class="h10-pijlkop"/>`;
    const getal = (x, t, c) => `<text x="${x}" y="106" text-anchor="middle" class="${c || "b"}">${t}</text>`;
    return `<svg class="fig" viewBox="0 0 340 ${quiz ? 140 : 170}" role="img" aria-label="Ketting van drie schakels: trek 3 af, neem de wortel, vermenigvuldig met 2">
      <text x="12" y="67" text-anchor="middle" class="g">x</text>${pijl(22, 40, 62)}${box(40, "x − 3")}${pijl(112, 134, 62)}${box(134, "√u")}${pijl(206, 228, 62)}${box(228, "2 · v")}${pijl(300, 318, 62)}<text x="330" y="67" text-anchor="middle" class="g">y</text>
      <text x="76" y="30" text-anchor="middle" class="k">schakel 1</text><text x="170" y="30" text-anchor="middle" class="k">schakel 2</text><text x="264" y="30" text-anchor="middle" class="k">schakel 3</text>
      ${getal(12, "7")}${getal(123, "4", "b pa")}${getal(217, "2", "b pa")}${getal(330, "4")}
      <text x="170" y="128" text-anchor="middle" class="k">getallenvoorbeeld: x = 7 geeft 7 → 4 → 2 → 4</text>
      ${quiz ? "" : `<text x="170" y="160" text-anchor="middle" class="g pa">y = 2√(x − 3)</text>`}</svg>`;
  });
})();
