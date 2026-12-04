// H11 Differentiëren: figuren (inline SVG) en gedeelde hulpfuncties (TW.h11).
// Elke grafiek wordt met TW.plot uit de echte functie getekend; raaklijnen komen uit de echte afgeleide.
(function () {
  "use strict";
  const nl = TW.nl, R = TW.R;

  // ---------- hulpfuncties (ook gebruikt in widgets-h11.js en data-h11.js) ----------
  const mn = (x, d) => nl(x + 0, d).replace("-", "−"); // + 0 maakt van −0 gewoon 0
  // pol([[coëf, exponent], ...]) → "2x^{3} − 6x^{2} + 4x + 1" (fmt-opmaak, ook negatieve en gebroken exponenten)
  function pol(terms, v) {
    v = v || "x"; let s = "";
    terms.forEach(([c, n]) => {
      c = R.rond(c, 9);
      if (c === 0) return;
      const neg = c < 0, a = Math.abs(c);
      let t;
      if (n === 0) t = nl(a);
      else {
        const macht = n === 1 ? v : `${v}^{${mn(n)}}`;
        t = (a === 1 ? "" : nl(a)) + macht;
      }
      s += s ? (neg ? " − " : " + ") + t : (neg ? "−" : "") + t;
    });
    return s || "0";
  }
  // lijn(a, b) → "y = 9x − 16"
  const lijn = (a, b) => "y = " + pol([[a, 1], [b, 0]]);
  // plus/min-teken met getal: "+ 3" of "− 3"
  const pm = (b) => (b < 0 ? "− " : "+ ") + nl(Math.abs(b));
  // numerieke afgeleide (controle)
  const afg = (f, x, h) => { h = h || 1e-6; return (f(x + h) - f(x - h)) / (2 * h); };
  TW.h11 = { mn, pol, lijn, pm, afg };

  const pijl = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), k = 7;
    const p1 = [x2 - k * Math.cos(a - 0.45), y2 - k * Math.sin(a - 0.45)], p2 = [x2 - k * Math.cos(a + 0.45), y2 - k * Math.sin(a + 0.45)];
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="s"/><path d="M${x2} ${y2}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" class="dot"/>`;
  };

  // ---------- Voorkennis: differentiequotiënt en raaklijn ----------
  TW.fig("h11helling", (quiz) => {
    const f = (x) => 0.25 * x * x + 1, P = TW.plot({ x: [0, 6], y: [0, 10], xt: 1, yt: 2, xl: "x", yl: "y", h: 230 });
    // koorde door A(2, 2) en B(5, 7,25): helling 1,75; raaklijn in A: f'(2) = 0,5 · 2 = 1, dus y = x
    const m = (f(5) - f(2)) / 3;
    return P.svg(P.assen() + P.fn(f, "curve", 160)
      + P.fn((x) => f(2) + m * (x - 2), "curve4") + P.fn((x) => f(2) + 1 * (x - 2), "curve5")
      + P.lijn(2, f(2), 5, f(2), "stip") + P.lijn(5, f(2), 5, f(5), "stip")
      + P.punt(2, f(2), "dot", 5) + P.punt(5, f(5), "dot", 5)
      + P.tekst(2, f(2), "A", "end", "b", -6, 14) + P.tekst(5, f(5), "B", "end", "b", -6, -4)
      + P.tekst(3.5, f(2), "Δx = 3", "middle", "k", 0, 13) + P.tekst(5, 4.6, "Δy = 5,25", "start", "k", 5, 0)
      + (quiz ? "" : P.tekst(0.2, 9.4, "koorde AB: helling 5,25 / 3 = 1,75", "start", "k b pb") + P.tekst(0.2, 8.5, "raaklijn in A: helling f'(2) = 1", "start", "k b pg"))
      + P.tekst(5.9, 0.6, "f(x) = 0,25x² + 1", "end", "k b pa"),
      "Grafiek van f(x) = 0,25x² + 1 met de koorde door A en B en de raaklijn in A");
  });

  // ---------- 11.1: machtsfuncties ----------
  TW.fig("h11hyperbool", (quiz) => {
    const f = (x) => 4 / x, P = TW.plot({ x: [0, 6], y: [0, 6], xt: 1, yt: 1, xl: "x", yl: "y", h: 230 });
    // f'(x) = −4/x², f'(2) = −1, raaklijn y = −x + 4
    return P.svg(P.assen() + P.fn(f, "curve", 200) + P.fn((x) => -x + 4, "curve4") + P.punt(2, 2, "dot", 5)
      + P.lijn(2, 2, 3, 2, "stip") + P.lijn(3, 2, 3, 1, "stip") + P.tekst(2.5, 2, "1", "middle", "k", 0, -5) + P.tekst(3, 1.5, "−1", "end", "k", -4, 4)
      + P.tekst(5.9, 1.1, "f(x) = 4/x", "end", "k b pa") + (quiz ? "" : P.tekst(0.3, 4.6, "raaklijn y = −x + 4", "start", "k b pb", 18, 0)),
      "Grafiek van f(x) = 4/x met de raaklijn in het punt (2, 2)");
  });
  TW.fig("h11wortel", (quiz) => {
    const f = (x) => Math.sqrt(x), P = TW.plot({ x: [0, 9], y: [0, 4], xt: 1, yt: 1, xl: "x", yl: "y", h: 210 });
    // f'(x) = 1/(2√x), f'(4) = 0,25, raaklijn y = 0,25x + 1
    return P.svg(P.assen() + P.fn(f, "curve", 200) + P.fn((x) => 0.25 * x + 1, "curve4") + P.punt(4, 2, "dot", 5)
      + P.tekst(8.9, 2.3, "f(x) = √x", "end", "k b pa") + (quiz ? "" : P.tekst(0.2, 3.7, "raaklijn in (4, 2): y = 0,25x + 1", "start", "k b pb")),
      "Grafiek van f(x) = wortel x met de raaklijn in het punt (4, 2)");
  });

  // ---------- 11.2: schakeldiagram kettingregel ----------
  TW.fig("h11schakel", (quiz) => {
    const box = (x, w, t1, t2) => `<rect x="${x}" y="28" width="${w}" height="52" rx="10" class="cel"/><text x="${x + w / 2}" y="50" text-anchor="middle" class="b">${t1}</text><text x="${x + w / 2}" y="68" text-anchor="middle" class="k">${t2}</text>`;
    return `<svg class="fig" viewBox="0 0 340 170" role="img" aria-label="Schakeldiagram: x gaat via v = 3x + 1 naar y = v tot de vierde">
      <text x="22" y="59" text-anchor="middle" class="g">x</text>${pijl(34, 54, 64, 54)}
      ${box(66, 104, "v = 3x + 1", "binnenste functie")}${pijl(172, 54, 202, 54)}
      ${box(204, 104, "y = v⁴", "buitenste functie")}
      <text x="118" y="100" text-anchor="middle" class="k b pg">dv/dx = 3</text><text x="256" y="100" text-anchor="middle" class="k b pb">dy/dv = 4v³</text>
      <text x="170" y="132" text-anchor="middle" class="b">dy/dx = dy/dv · dv/dx = 4v³ · 3</text>
      ${quiz ? "" : `<text x="170" y="156" text-anchor="middle" class="b pa">f'(x) = 12(3x + 1)³</text>`}</svg>`;
  });

  // ---------- 11.3: raaklijn ----------
  TW.fig("h11raaklijn", (quiz) => {
    const f = (x) => x * x * x - 3 * x, P = TW.plot({ x: [-1, 3], y: [-4, 12], xt: 1, yt: 2, xl: "x", yl: "y", h: 240 });
    // f(2) = 2, f'(x) = 3x² − 3, f'(2) = 9, raaklijn y = 9x − 16
    return P.svg(P.assen() + P.fn(f, "curve", 160) + P.fn((x) => 9 * x - 16, "curve4") + P.punt(2, 2, "dot", 5)
      + P.tekst(2, 2, "A(2, 2)", "end", "k b", -8, 4)
      + (quiz ? "" : P.lijn(2, 2, 3, 2, "stip") + P.lijn(3, 2, 3, 11, "stip") + P.tekst(2.5, 2, "1", "middle", "k", 0, 13) + P.tekst(3, 6.5, "9", "end", "k b", -4, 0)
        + P.tekst(2.15, 10.6, "y = 9x − 16", "end", "k b pb"))
      + P.tekst(-0.9, 10.6, "f(x) = x³ − 3x", "start", "k b pa"),
      "Grafiek van f(x) = x³ − 3x met de raaklijn in A(2, 2)");
  });

  // ---------- 11.4: toppen ----------
  const f4 = (x) => x * x * x - 6 * x * x + 9 * x + 1, d4 = (x) => 3 * x * x - 12 * x + 9;
  TW.fig("h11toppen", (quiz) => {
    const P = TW.plot({ x: [-0.5, 4.5], y: [-2, 7], xt: 1, yt: 1, xl: "x", yl: "y", h: 230 });
    return P.svg(P.assen() + P.fn(f4, "curve", 200) + P.lijn(0.4, 5, 1.6, 5, "curve5") + P.lijn(2.4, 1, 3.6, 1, "curve5")
      + P.punt(1, 5, "dot", 5) + P.punt(3, 1, "dot", 5)
      + P.tekst(1, 5, quiz ? "top" : "max (1, 5)", "middle", "k b pa", 0, -9) + P.tekst(3, 1, quiz ? "top" : "min (3, 1)", "middle", "k b pa", 0, 17)
      + P.tekst(4.4, -1.4, "f(x) = x³ − 6x² + 9x + 1", "end", "k b"),
      "Grafiek van f(x) = x³ − 6x² + 9x + 1 met een maximum en een minimum, waar de raaklijn horizontaal is");
  });
  TW.fig("h11doos", (quiz) => {
    const x0 = 16, y0 = 16, z = 150, c = 28;
    const hoek = (x, y) => `<rect x="${x}" y="${y}" width="${c}" height="${c}" class="vlak2"/>`;
    return `<svg class="fig" viewBox="0 0 340 200" role="img" aria-label="Vierkant karton van 24 bij 24 cm waaruit in elke hoek een vierkantje van x bij x is geknipt, en de open doos die je ervan vouwt">
      <rect x="${x0}" y="${y0}" width="${z}" height="${z}" class="cel"/>
      ${hoek(x0, y0)}${hoek(x0 + z - c, y0)}${hoek(x0, y0 + z - c)}${hoek(x0 + z - c, y0 + z - c)}
      <rect x="${x0 + c}" y="${y0 + c}" width="${z - 2 * c}" height="${z - 2 * c}" class="stip"/>
      <text x="${x0 + c / 2}" y="${y0 + c / 2 + 4}" text-anchor="middle" class="k b">x</text><text x="${x0 + z - c / 2}" y="${y0 + c / 2 + 4}" text-anchor="middle" class="k b">x</text>
      <text x="${x0 + z / 2}" y="${y0 + z + 16}" text-anchor="middle" class="k">24 cm</text>
      <text x="${x0 + z / 2}" y="${y0 + z / 2 + 4}" text-anchor="middle" class="k">${quiz ? "bodem" : "24 − 2x"}</text>
      <path d="M200 120 L290 120 L290 160 L200 160 Z" class="cel"/><path d="M200 120 L230 96 L320 96 L290 120 Z" class="cel"/><path d="M290 120 L320 96 L320 136 L290 160 Z" class="cel"/>
      <path d="M200 120 L230 96 L320 96 L290 120 Z" class="vlak"/>
      <text x="245" y="178" text-anchor="middle" class="k">24 − 2x</text><text x="196" y="144" text-anchor="end" class="k b">x</text>
      <text x="260" y="80" text-anchor="middle" class="k b pa">V = x(24 − 2x)²</text></svg>`;
  });

  // ---------- 11.5: f en f' ----------
  TW.fig("h11fenf", (quiz) => {
    const P1 = TW.plot({ x: [-0.5, 4.5], y: [-2, 7], xt: 1, yt: 2, yl: "f", h: 170, mb: 24 });
    const P2 = TW.plot({ x: [-0.5, 4.5], y: [-4, 16], xt: 1, yt: 4, xl: "x", yl: "f'", h: 180 });
    const st = (P, y0, y1) => P.lijn(1, y0, 1, y1, "stip") + P.lijn(3, y0, 3, y1, "stip");
    const b1 = P1.assen() + st(P1, -2, 7) + P1.fn(f4, "curve", 200) + P1.punt(1, 5, "dot", 4.5) + P1.punt(3, 1, "dot", 4.5)
      + (quiz ? "" : P1.tekst(1, 5, "max", "middle", "k b", 0, -8) + P1.tekst(3, 1, "min", "middle", "k b", 0, 28) + P1.tekst(-0.1, 4.6, "stijgt", "middle", "k pg") + P1.tekst(2, 4.6, "daalt", "middle", "k pr") + P1.tekst(4.1, 2.4, "stijgt", "middle", "k pg"));
    const b2 = P2.assen() + st(P2, -4, 16) + P2.fn(d4, "curve4", 200) + P2.punt(1, 0, "dot", 4.5) + P2.punt(3, 0, "dot", 4.5) + P2.punt(2, -3, "dot", 4)
      + (quiz ? "" : P2.tekst(0.1, 9, "+", "middle", "g pg") + P2.tekst(2, 2.2, "−", "middle", "g pr") + P2.tekst(3.9, 9, "+", "middle", "g pg") + P2.tekst(2, -3, "steilst dalend", "start", "k", 8, 4));
    return `<svg class="fig" viewBox="0 0 340 350" role="img" aria-label="Boven de grafiek van f(x) = x³ − 6x² + 9x + 1, onder de grafiek van f'(x) = 3x² − 12x + 9; de toppen van f liggen recht boven de nulpunten van f'">${b1}<g transform="translate(0,170)">${b2}</g></svg>`;
  });
  TW.fig("h11vormen", (quiz) => {
    const vak = (i, naam, sub, f) => {
      const x0 = 8 + (i % 2) * 166, y0 = 6 + Math.floor(i / 2) * 112; let d = "";
      for (let k = 0; k <= 40; k++) { const t = k / 40; d += (k ? "L" : "M") + (x0 + 14 + t * 128).toFixed(1) + " " + (y0 + 70 - f(t) * 58).toFixed(1); }
      return `<rect x="${x0}" y="${y0}" width="158" height="106" rx="8" class="cel"/><path d="${d}" class="curve"/>`
        + `<text x="${x0 + 79}" y="${y0 + 86}" text-anchor="middle" class="k b">${naam}</text>` + (quiz ? "" : `<text x="${x0 + 79}" y="${y0 + 100}" text-anchor="middle" class="k">${sub}</text>`);
    };
    return `<svg class="fig" viewBox="0 0 340 232" role="img" aria-label="Vier vormen: toenemend stijgend, afnemend stijgend, toenemend dalend en afnemend dalend">`
      + vak(0, "toenemend stijgend", "f' > 0 en f' wordt groter", (t) => t * t)
      + vak(1, "afnemend stijgend", "f' > 0 en f' wordt kleiner", (t) => Math.sqrt(t))
      + vak(2, "toenemend dalend", "f' < 0 en f' wordt kleiner", (t) => 1 - t * t)
      + vak(3, "afnemend dalend", "f' < 0 en f' wordt groter", (t) => (1 - t) * (1 - t)) + "</svg>";
  });
  TW.fig("h11punten", (quiz) => {
    const P = TW.plot({ x: [-0.5, 4.5], y: [-2, 7], xt: 1, yt: 1, xl: "x", yl: "y", h: 230 });
    const pt = [["A", 0], ["B", 1], ["C", 2], ["D", 3.5]];
    return P.svg(P.assen() + P.fn(f4, "curve", 200) + pt.map(([n, x]) => P.punt(x, f4(x), "dot", 5) + P.tekst(x, f4(x), n, "start", "b", 7, -6)).join("")
      + P.tekst(4.4, -1.4, "grafiek van f", "end", "k b pa"), "Grafiek van f met de punten A, B, C en D");
  });
})();
