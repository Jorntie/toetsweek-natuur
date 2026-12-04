// H9 Afstanden en hoeken: figuren en een gedeelde tekenhulp (TW.h9) die ook door widgets-h9.js en data-h9.js wordt gebruikt.
// Alle driehoeken worden op schaal getekend uit coördinaten die uit de gegeven getallen zijn berekend.
(function () {
  "use strict";
  const nl = TW.nl, R = TW.R, esc = TW.esc;
  const RAD = Math.PI / 180, DEG = 180 / Math.PI;

  // ---------- rekenhulp (graden) ----------
  const sin = (d) => Math.sin(d * RAD), cos = (d) => Math.cos(d * RAD), tan = (d) => Math.tan(d * RAD);
  const asin = (x) => Math.asin(x) * DEG, acos = (x) => Math.acos(x) * DEG, atan = (x) => Math.atan(x) * DEG;
  const afst = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
  // hoek bij V tussen VP en VQ, in graden
  const hoekBij = (V, P, Q) => {
    const ux = P[0] - V[0], uy = P[1] - V[1], vx = Q[0] - V[0], vy = Q[1] - V[1];
    return acos(Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy)))));
  };
  // driehoek uit drie zijden (a tegenover A, enz.): A = (0,0), B = (c,0), C erboven
  function uitZijden(a, b, c) {
    const al = acos((b * b + c * c - a * a) / (2 * b * c));
    return { A: [0, 0], B: [c, 0], C: [b * cos(al), b * sin(al)] };
  }
  // driehoek uit twee hoeken en de zijde c = AB
  function uitHoeken(alfa, beta, c) {
    const gam = 180 - alfa - beta, b = (c * sin(beta)) / sin(gam);
    return { A: [0, 0], B: [c, 0], C: [b * cos(alfa), b * sin(alfa)] };
  }
  const bestaat = (a, b, c) => a > 0 && b > 0 && c > 0 && a + b > c + 1e-9 && a + c > b + 1e-9 && b + c > a + 1e-9;
  const lerp = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  // getal met vast aantal decimalen, Nederlandse notatie, minteken als −
  const n = (x, d) => nl(R.rond(x, d == null ? 2 : d), d == null ? 2 : d).replace("-", "−");
  const g = (x, d) => nl(R.rond(x, d == null ? 2 : d)).replace("-", "−"); // zonder overbodige nullen

  // ---------- tekenhulp ----------
  // o = { p: {A:[x,y],...} (wiskundige coördinaten, y omhoog), veel: [["A","B","C"]], vul: ["vlak"], lijnen: [[P,Q,cls]],
  //       zijden: [[P,Q,tekst,cls,kant]], hoeken: [[V,P,Q,tekst,cls]], recht: [[V,P,Q]], namen: true|[..], geenNaam: [..],
  //       teksten: [[x,y,tekst,cls,anker]] (in pixels), w, h, m, label }
  function teken(o) {
    const w = o.w || 340, h = o.h || 200, m = o.m == null ? 30 : o.m, P = o.p, keys = Object.keys(P);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    keys.forEach((k) => { x0 = Math.min(x0, P[k][0]); x1 = Math.max(x1, P[k][0]); y0 = Math.min(y0, P[k][1]); y1 = Math.max(y1, P[k][1]); });
    const s = Math.min((w - 2 * m) / (x1 - x0 || 1), (h - 2 * m) / (y1 - y0 || 1));
    const ox = (w - s * (x1 - x0)) / 2, oy = (h - s * (y1 - y0)) / 2;
    const S = {};
    // o.px: coördinaten zijn al schermpixels (y omlaag), niet schalen
    keys.forEach((k) => (S[k] = o.px ? P[k].slice() : [ox + (P[k][0] - x0) * s, h - oy - (P[k][1] - y0) * s]));
    const f = (v) => v.toFixed(1);
    const veel = o.veel || [];
    const mid = veel.length ? [...new Set(veel.flat())] : keys;
    const c = [mid.reduce((t, k) => t + S[k][0], 0) / mid.length, mid.reduce((t, k) => t + S[k][1], 0) / mid.length];
    let b = "";
    veel.forEach((pg, i) => {
      const d = "M" + pg.map((k) => f(S[k][0]) + " " + f(S[k][1])).join("L") + "Z";
      const vul = (o.vul && o.vul[i]) || (i === 0 ? "vlak" : "");
      if (vul) b += `<path d="${d}" class="${vul}"/>`;
    });
    (o.recht || []).forEach(([V, A, B]) => {
      const u = eenh(S[V], S[A]), v = eenh(S[V], S[B]), q = 9;
      b += `<path d="M${f(S[V][0] + q * u[0])} ${f(S[V][1] + q * u[1])}L${f(S[V][0] + q * (u[0] + v[0]))} ${f(S[V][1] + q * (u[1] + v[1]))}L${f(S[V][0] + q * v[0])} ${f(S[V][1] + q * v[1])}" class="s" style="stroke-width:1"/>`;
    });
    (o.hoeken || []).forEach(([V, A, B, t, cls, r0, d0]) => {
      const u = eenh(S[V], S[A]), v = eenh(S[V], S[B]), r = r0 || 17;
      const kruis = u[0] * v[1] - u[1] * v[0];
      b += `<path d="M${f(S[V][0] + r * u[0])} ${f(S[V][1] + r * u[1])}A${r} ${r} 0 0 ${kruis > 0 ? 1 : 0} ${f(S[V][0] + r * v[0])} ${f(S[V][1] + r * v[1])}" class="${cls || "curve"}" style="stroke-width:1.8"/>`;
      if (t) {
        const bis = eenh([0, 0], [u[0] + v[0], u[1] + v[1]]), hk = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) * DEG;
        const d = d0 || (hk < 30 ? 44 : hk < 50 ? 36 : 30);
        b += `<text x="${f(S[V][0] + d * bis[0])}" y="${f(S[V][1] + d * bis[1] + 4)}" text-anchor="middle" class="k b ${t === "?" ? "pr" : "pa"}">${esc(t)}</text>`;
      }
    });
    veel.forEach((pg) => {
      b += `<path d="M${pg.map((k) => f(S[k][0]) + " " + f(S[k][1])).join("L")}Z" class="s" style="stroke-linejoin:round"/>`;
    });
    (o.lijnen || []).forEach(([A, B, cls]) => {
      b += `<line x1="${f(S[A][0])}" y1="${f(S[A][1])}" x2="${f(S[B][0])}" y2="${f(S[B][1])}" class="${cls || "s"}"/>`;
    });
    (o.zijden || []).forEach(([A, B, t, cls, kant]) => {
      const M = [(S[A][0] + S[B][0]) / 2, (S[A][1] + S[B][1]) / 2], u = eenh(S[A], S[B]);
      // naar buiten: weg van het midden van de veelhoek waar deze zijde bij hoort (anders van de hele figuur)
      const pg = veel.find((v) => v.includes(A) && v.includes(B)), cz = pg ? [pg.reduce((t, k) => t + S[k][0], 0) / pg.length, pg.reduce((t, k) => t + S[k][1], 0) / pg.length] : c;
      let nn = [-u[1], u[0]];
      if (nn[0] * (M[0] - cz[0]) + nn[1] * (M[1] - cz[1]) < 0) nn = [-nn[0], -nn[1]];
      if (kant === -1) nn = [-nn[0], -nn[1]];
      const d = 7 + Math.abs(nn[0]) * 3.3 * String(t).length + Math.abs(nn[1]) * 6;
      b += `<text x="${f(M[0] + d * nn[0])}" y="${f(M[1] + d * nn[1] + 4)}" text-anchor="middle" class="${cls || (t === "?" ? "b pr" : "b")}">${esc(t)}</text>`;
    });
    keys.forEach((k) => {
      if (o.namen === false || (o.geenNaam || []).includes(k) || /^_/.test(k)) return;
      const u = (o.naam && o.naam[k]) || (S[k][0] === c[0] && S[k][1] === c[1] ? [0, -1] : eenh(c, S[k]));
      b += `<circle cx="${f(S[k][0])}" cy="${f(S[k][1])}" r="2.6" class="dot"/>`;
      const na = o.naamAfst || 13;
      b += `<text x="${f(S[k][0] + na * u[0])}" y="${f(S[k][1] + na * u[1] + 4)}" text-anchor="middle" class="b">${esc(k)}</text>`;
    });
    (o.teksten || []).forEach(([x, y, t, cls, anker]) => (b += `<text x="${x}" y="${y}" text-anchor="${anker || "start"}" class="${cls || "k"}">${esc(t)}</text>`));
    if (o.kaal) return b; // alleen de inhoud, zonder <svg>
    return `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.label || "driehoek")}">${o.voor || ""}${b}</svg>`;
  }
  function eenh(P, Q) { const dx = Q[0] - P[0], dy = Q[1] - P[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; }

  // roosterfiguur: punten met gehele coördinaten op een rooster
  function rooster(o) {
    const P = TW.plot({ x: o.x, y: o.y, xt: 1, yt: 1, w: o.w || 340, h: o.h || 240, ml: 30, mb: 28, mt: 12, mr: 12 });
    return P;
  }

  TW.h9 = { sin, cos, tan, asin, acos, atan, afst, hoekBij, uitZijden, uitHoeken, bestaat, lerp, n, g, teken, rooster, RAD, DEG };

  // =====================================================================================
  // Voorkennis
  TW.fig("h90soscastoa", () => teken({
    p: { A: [0, 0], B: [4, 0], C: [4, 3] }, veel: [["A", "B", "C"]], recht: [["B", "A", "C"]], hoeken: [["A", "B", "C", "α"]],
    zijden: [["A", "C", "schuine zijde", "k b pa"], ["B", "C", "overstaande", "k b pb"], ["A", "B", "aanliggende", "k b"]], w: 340, h: 190,
    label: "Rechthoekige driehoek met hoek alfa bij A: de schuine zijde AC, de overstaande zijde BC en de aanliggende zijde AB"
  }));
  TW.fig("h90vb", (quiz) => teken({
    p: { A: [0, 0], B: [6, 0], C: [6, 4] }, veel: [["A", "B", "C"]], recht: [["B", "A", "C"]], hoeken: [["A", "B", "C", quiz ? "?" : "33,7°"]],
    zijden: [["A", "B", "6"], ["B", "C", "4"], ["A", "C", quiz ? "?" : "≈ 7,21"]], h: 180,
    label: "Rechthoekige driehoek ABC met hoek B recht, AB = 6 en BC = 4"
  }));
  TW.fig("h90fz", () => {
    // twee evenwijdige lijnen en een snijlijn die 72° met de lijnen maakt
    const L1 = 62, L2 = 142, x2 = 150, dx = (L2 - L1) / Math.tan(72 * RAD), p1 = [x2 + dx, L1], p2 = [x2, L2];
    const boog = (P, a0, a1, cls) => { // schermhoeken in graden, met de klok mee van a0 naar a1
      const r = 18, f = (v) => v.toFixed(1);
      return `<path d="M${f(P[0] + r * Math.cos(a0 * RAD))} ${f(P[1] + r * Math.sin(a0 * RAD))}A${r} ${r} 0 0 1 ${f(P[0] + r * Math.cos(a1 * RAD))} ${f(P[1] + r * Math.sin(a1 * RAD))}" class="${cls}" style="stroke-width:2.4"/>`;
    };
    const t = 60 / Math.tan(72 * RAD);
    let b = `<line x1="20" y1="${L1}" x2="320" y2="${L1}" class="s"/><line x1="20" y1="${L2}" x2="320" y2="${L2}" class="s"/>`;
    b += `<line x1="${(p1[0] + t * 0.8).toFixed(1)}" y1="${L1 - 48}" x2="${(p2[0] - t * 0.7).toFixed(1)}" y2="${L2 + 42}" class="s"/>`;
    b += boog(p1, -72, 0, "curve") + boog(p2, -72, 0, "curve") + boog(p1, 108, 180, "curve4");
    b += `<text x="${p1[0] + 26}" y="${L1 - 8}" class="k b pa">72°</text><text x="${p2[0] + 26}" y="${L2 - 8}" class="k b pa">72°</text>`;
    b += `<text x="${p1[0] - 24}" y="${L1 + 22}" class="k b pb" text-anchor="end">72°</text>`;
    b += `<text x="310" y="${L1 - 6}" class="k" text-anchor="end">l</text><text x="310" y="${L2 - 6}" class="k" text-anchor="end">m</text>`;
    b += `<text x="20" y="200" class="k">F-hoeken: de twee <tspan class="pa">blauwe</tspan> bogen</text><text x="20" y="215" class="k">Z-hoeken: <tspan class="pb">oranje</tspan> en de onderste <tspan class="pa">blauwe</tspan> boog</text>`;
    return `<svg class="fig" viewBox="0 0 340 222" role="img" aria-label="Twee evenwijdige lijnen l en m met een snijlijn: F-hoeken en Z-hoeken zijn allemaal 72 graden">${b}</svg>`;
  });

  // =====================================================================================
  // 9.1 Gelijkvormigheid
  TW.fig("h91paar", () => {
    const T1 = uitZijden(3, 2.5, 4), T2 = uitZijden(4.5, 3.75, 6), dx = 5.2;
    const p = { A: T1.A, B: T1.B, C: T1.C, D: [T2.A[0] + dx, 0], E: [T2.B[0] + dx, 0], F: [T2.C[0] + dx, T2.C[1]] };
    return teken({
      p, veel: [["A", "B", "C"], ["D", "E", "F"]], vul: ["vlak", "vlak3"], m: 22, h: 190,
      hoeken: [["A", "B", "C", "", "curve"], ["D", "E", "F", "", "curve"], ["B", "C", "A", "", "curve4"], ["E", "F", "D", "", "curve4"]],
      zijden: [["A", "B", "4"], ["B", "C", "3"], ["A", "C", "2,5"], ["D", "E", "6"], ["E", "F", "4,5"], ["D", "F", "3,75"]],
      label: "Driehoek ABC met zijden 4, 3 en 2,5 en de vergroting DEF met zijden 6, 4,5 en 3,75"
    });
  });
  function snavel(CD, DA, DE, CE, lab) {
    const t = CD / (CD + DA), CA = CD + DA, CB = CE / t, AB = DE / t;
    const T = uitZijden(CB, CA, AB), D = lerp(T.C, T.A, t), E = lerp(T.C, T.B, t);
    return { p: { A: T.A, B: T.B, C: T.C, D, E }, CA, CB, AB };
  }
  TW.fig("h91snavel", (quiz) => {
    const s = snavel(4, 6, 5, 3.5);
    return teken({
      p: s.p, veel: [["A", "B", "C"], ["D", "E", "C"]], vul: ["vlak", "vlak3"], h: 220,
      hoeken: [["D", "C", "E", "", "curve"], ["A", "C", "B", "", "curve"], ["E", "C", "D", "", "curve4"], ["B", "C", "A", "", "curve4"]],
      zijden: [["C", "D", "4"], ["D", "A", "6"], ["D", "E", "5", "b", -1], ["C", "E", "3,5"], ["A", "B", quiz ? "?" : "12,5"], ["E", "B", quiz ? "?" : "5,25"]],
      label: "Snavelfiguur: driehoek ABC met DE evenwijdig aan AB, CD = 4, DA = 6, DE = 5 en CE = 3,5"
    });
  });
  TW.fig("h91snavelq", () => {
    const s = snavel(3, 6, 4, 3.5);
    return teken({
      p: s.p, veel: [["A", "B", "C"], ["D", "E", "C"]], vul: ["vlak", "vlak3"], h: 220,
      hoeken: [["D", "C", "E", "", "curve"], ["A", "C", "B", "", "curve"]],
      zijden: [["C", "D", "3"], ["D", "A", "6"], ["D", "E", "4", "b", -1], ["A", "B", "?"]],
      teksten: [[10, 16, "DE // AB", "k b"]],
      label: "Snavelfiguur met DE evenwijdig aan AB, CD = 3, DA = 6 en DE = 4; AB is gevraagd"
    });
  });
  function zand(AS, SD, AB, BS) {
    const T = uitZijden(BS, AS, AB); // A=(0,0), B=(AB,0), C-positie = S
    const S0 = T.C, k = SD / AS;
    const D = [S0[0] + (S0[0] - T.A[0]) * k, S0[1] + (S0[1] - T.A[1]) * k], C = [S0[0] + (S0[0] - T.B[0]) * k, S0[1] + (S0[1] - T.B[1]) * k];
    const fl = (P) => [P[0], -P[1]];
    return { A: fl(T.A), B: fl(T.B), S: fl(S0), C: fl(C), D: fl(D) };
  }
  TW.fig("h91zandloper", (quiz) => {
    const p = zand(6, 4, 9, 7);
    return teken({
      p, veel: [["A", "B", "S"], ["D", "C", "S"]], vul: ["vlak", "vlak3"], h: 220,
      hoeken: [["A", "B", "S", "", "curve"], ["D", "C", "S", "", "curve"], ["S", "A", "B", "", "curve4", 14], ["S", "D", "C", "", "curve4", 14]],
      zijden: [["A", "S", "6"], ["S", "D", "4"], ["A", "B", "9"], ["C", "D", quiz ? "?" : "6"]], naam: { S: [-1, 0] },
      label: "Zandloperfiguur: AB evenwijdig aan CD, AD en BC snijden elkaar in S, AS = 6, SD = 4 en AB = 9"
    });
  });
  TW.fig("h91zandq", () => {
    const p = zand(8, 6, 12, 9);
    return teken({
      p, veel: [["A", "B", "S"], ["D", "C", "S"]], vul: ["vlak", "vlak3"], h: 220,
      hoeken: [["A", "B", "S", "", "curve"], ["D", "C", "S", "", "curve"]],
      zijden: [["A", "S", "8"], ["S", "D", "6"], ["A", "B", "12"], ["C", "D", "?"]], naam: { S: [-1, 0] },
      teksten: [[10, 16, "AB // CD", "k b"]],
      label: "Zandloperfiguur met AB evenwijdig aan CD, AS = 8, SD = 6 en AB = 12; CD is gevraagd"
    });
  });
  TW.fig("h91scheef", (quiz) => {
    const T = uitZijden(12, 10, 15), k = 4 / 12; // △ABC ~ △EDC met factor CD/CB
    const D = lerp(T.C, T.A, 4 / 10), E = lerp(T.C, T.B, (10 * k) / 12);
    return teken({
      p: { A: T.A, B: T.B, C: T.C, D, E }, veel: [["A", "B", "C"], ["D", "E", "C"]], vul: ["vlak", "vlak3"], h: 220,
      hoeken: [["D", "C", "E", "", "curve4"], ["B", "C", "A", "", "curve4"]],
      zijden: [["C", "D", "4"], ["D", "A", "6"], ["A", "B", "15"], ["E", "B", quiz ? "?" : "8,67"]],
      teksten: [[8, 16, "BC = 12, ∠CDE = ∠B", "k b"]],
      label: "Driehoek ABC met AB = 15, AC = 10, BC = 12; D op AC met CD = 4, E op BC met hoek CDE gelijk aan hoek B"
    });
  });

  // =====================================================================================
  // 9.2 Sinusregel
  const abc = { A: [0, 0], B: [6, 0], C: [2, 3.6] };
  TW.fig("h92abc", () => teken({
    p: abc, veel: [["A", "B", "C"]], h: 190,
    hoeken: [["A", "B", "C", "α"], ["B", "C", "A", "β"], ["C", "A", "B", "γ"]],
    zijden: [["B", "C", "a", "b pa"], ["A", "C", "b", "b pa"], ["A", "B", "c", "b pa"]],
    label: "Driehoek ABC: zijde a ligt tegenover hoek alfa bij A, b tegenover beta bij B, c tegenover gamma bij C"
  }));
  TW.fig("h92hoogte", () => teken({
    p: Object.assign({ D: [2, 0] }, abc), veel: [["A", "B", "C"]], h: 190, recht: [["D", "B", "C"]],
    lijnen: [["C", "D", "curve2"]], hoeken: [["A", "B", "C", "α"], ["B", "C", "A", "β"]],
    zijden: [["B", "C", "a", "b pa"], ["A", "C", "b", "b pa"], ["C", "D", "h", "b pr", -1]],
    label: "Driehoek ABC met hoogtelijn CD = h loodrecht op AB"
  }));
  TW.fig("h92vbl", (quiz) => teken({
    p: uitHoeken(50, 70, (8 * sin(60)) / sin(50)), veel: [["A", "B", "C"]], h: 190,
    hoeken: [["A", "B", "C", "50°"], ["B", "C", "A", "70°"]],
    zijden: [["B", "C", "8"], ["A", "C", quiz ? "?" : "9,81"]],
    label: "Driehoek ABC met alfa = 50 graden, beta = 70 graden en a = 8"
  }));
  TW.fig("h92vbh", (quiz) => {
    // PQR met ∠P = 40°, p = QR = 9, q = PR = 7  → ∠Q ≈ 30,0°
    const Q = asin((7 * sin(40)) / 9), Rh = 180 - 40 - Q, r = (9 * sin(Rh)) / sin(40);
    const T = uitZijden(9, 7, r);
    return teken({
      p: { P: T.A, Q: T.B, R: T.C }, veel: [["P", "Q", "R"]], h: 180,
      hoeken: [["P", "Q", "R", "40°"], ["Q", "R", "P", quiz ? "?" : "30,0°"]],
      zijden: [["Q", "R", "9"], ["P", "R", "7"]],
      label: "Driehoek PQR met hoek P = 40 graden, QR = 9 en PR = 7"
    });
  });
  TW.fig("h92q4", () => teken({
    p: uitHoeken(40, 75, (6 * sin(65)) / sin(40)), veel: [["A", "B", "C"]], h: 190,
    hoeken: [["A", "B", "C", "40°"], ["B", "C", "A", "75°"]], zijden: [["B", "C", "6"], ["A", "C", "?"]],
    label: "Driehoek ABC met hoek A = 40 graden, hoek B = 75 graden en BC = 6; AC is gevraagd"
  }));
  TW.fig("h92q10", () => {
    const gam = asin((8 * sin(70)) / 10), bet = 180 - 70 - gam;
    return teken({
      p: uitHoeken(70, bet, 8), veel: [["A", "B", "C"]], h: 190,
      hoeken: [["A", "B", "C", "70°"], ["C", "A", "B", "?"]], zijden: [["B", "C", "10"], ["A", "B", "8"]],
      label: "Driehoek ABC met hoek A = 70 graden, BC = 10 en AB = 8; hoek C is gevraagd"
    });
  });
  TW.fig("h92vlag", (quiz) => {
    const d = 8 / (tan(36) - tan(30)), H = d * tan(30);
    return teken({
      p: { P: [0, 0], G: [d, 0], F: [d, H], T: [d, H + 8], _g1: [d + 18, 0], _g2: [d + 18, H] }, h: 200, m: 24,
      voor: "", veel: [["G", "_g1", "_g2", "F"]], vul: ["vlak3"],
      lijnen: [["P", "G", "s"], ["P", "F", "stip"], ["P", "T", "stip"], ["G", "T", "s"], ["F", "T", "curve2"]],
      hoeken: [["P", "G", "F", "30°", "curve", 34, 54], ["P", "G", "T", "36°", "curve4", 80, 104]],
      zijden: [["F", "T", "8 m", "k b", -1], ["_g1", "_g2", quiz ? "?" : "≈ 31,0 m", "b pr", -1]],
      naam: { F: [-1, 0.3], T: [-1, 0], G: [0, 1] },
      label: "Gebouw met een vlaggenmast van 8 meter; vanaf P zie je de voet van de mast onder 30 graden en de top onder 36 graden"
    });
  });

  // =====================================================================================
  // 9.3 Cosinusregel
  const zhz = (b, c, al) => Math.sqrt(b * b + c * c - 2 * b * c * cos(al));
  TW.fig("h93sas", (quiz) => teken({
    p: uitZijden(zhz(7, 9, 48), 7, 9), veel: [["A", "B", "C"]], h: 190,
    hoeken: [["A", "B", "C", "48°"]], zijden: [["A", "C", "7"], ["A", "B", "9"], ["B", "C", quiz ? "?" : "≈ 6,76"]],
    label: "Driehoek ABC met AC = 7, AB = 9 en ingesloten hoek A = 48 graden"
  }));
  TW.fig("h93zzz", (quiz) => teken({
    p: uitZijden(6, 9, 11), veel: [["A", "B", "C"]], h: 190,
    hoeken: [["C", "A", "B", quiz ? "?" : "92,1°"]], zijden: [["B", "C", "6"], ["A", "C", "9"], ["A", "B", "11"]],
    label: "Driehoek ABC met BC = 6, AC = 9 en AB = 11"
  }));
  TW.fig("h93q3", () => teken({
    p: uitZijden(zhz(5, 8, 60), 5, 8), veel: [["A", "B", "C"]], h: 180,
    hoeken: [["A", "B", "C", "60°"]], zijden: [["A", "C", "5"], ["A", "B", "8"], ["B", "C", "?"]],
    label: "Driehoek ABC met AC = 5, AB = 8 en hoek A = 60 graden; BC is gevraagd"
  }));
  TW.fig("h93eenheid", () => teken({
    p: { A: [0, 0], B: [cos(37), 0], C: [cos(37), sin(37)] }, veel: [["A", "B", "C"]], recht: [["B", "A", "C"]], h: 180,
    hoeken: [["A", "B", "C", "α"]], zijden: [["A", "C", "1", "b pa"], ["B", "C", "sin(α)", "k b"], ["A", "B", "cos(α)", "k b"]],
    label: "Rechthoekige driehoek met schuine zijde 1: de rechthoekszijden zijn sin(alfa) en cos(alfa)"
  }));
  TW.fig("h93para", (quiz) => {
    const D = [6 * cos(70), 6 * sin(70)];
    return teken({
      p: { A: [0, 0], B: [10, 0], C: [10 + D[0], D[1]], D }, veel: [["A", "B", "C", "D"]], h: 180,
      lijnen: [["A", "C", "stip"]], hoeken: [["A", "B", "D", "70°"]],
      zijden: [["A", "B", "10"], ["A", "D", "6"], ["A", "C", quiz ? "?" : "≈ 13,31", "b pr", -1]],
      label: "Parallellogram ABCD met AB = 10, AD = 6 en hoek A = 70 graden; de diagonaal AC is gestippeld"
    });
  });

  // =====================================================================================
  // 9.4 Meetkunde in een rooster
  TW.fig("h94afstand", (quiz) => {
    const P = TW.plot({ x: [0, 6], y: [0, 5], xt: 1, yt: 1, w: 340, h: 230, ml: 30, mb: 28 });
    return P.svg(P.assen() + P.lijn(1, 1, 5, 1, "curve4") + P.lijn(5, 1, 5, 4, "curve4") + P.lijn(1, 1, 5, 4, "curve")
      + P.punt(1, 1, "dot", 4.5) + P.punt(5, 4, "dot", 4.5) + P.tekst(1, 1, "A(1, 1)", "end", "k b", -6, 14) + P.tekst(5, 4, "B(5, 4)", "start", "k b", 6, -4)
      + P.tekst(3, 1, "Δx = 4", "middle", "k b pb", 0, 16) + P.tekst(5, 2.5, "Δy = 3", "start", "k b pb", 6, 0)
      + P.tekst(2.8, 2.7, quiz ? "AB = ?" : "AB = 5", "end", "k b pa", -4, 0), "Rooster met A(1,1) en B(5,4); Δx = 4 en Δy = 3");
  });
  TW.fig("h94hoek", (quiz) => {
    const P = TW.plot({ x: [0, 7], y: [0, 6], xt: 1, yt: 1, w: 340, h: 250, ml: 30, mb: 28 });
    return P.svg(P.assen() + P.vlak([[0, 0], [6, 2], [2, 5]], "vlak") + P.pad([[0, 0], [6, 0], [6, 5], [0, 5], [0, 0]], "stip")
      + P.pad([[0, 0], [6, 2], [2, 5], [0, 0]], "s") + [[0, 0, "A", -16, -8], [6, 2, "B", 10, 4], [2, 5, "C", 0, -8]].map(([x, y, t, dx, dy]) => P.punt(x, y, "dot", 4) + P.tekst(x, y, t, "middle", "b", dx, dy)).join("")
      + (quiz ? "" : P.tekst(2.7, 2.5, "opp = 13", "middle", "k b pa")), "Driehoek A(0,0), B(6,2), C(2,5) in een rooster met een omsluitende rechthoek van 6 bij 5");
  });

  // =====================================================================================
  // 9.5 Een aanpak kiezen
  TW.fig("h95schema", () => {
    const box = (x, y, w, h, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" class="cel"/>` + t.split("|").map((r, i, a) => `<text x="${x + w / 2}" y="${y + h / 2 + 4 + (i - (a.length - 1) / 2) * 14}" text-anchor="middle" class="k b">${esc(r)}</text>`).join("");
    const pijl = (x1, y1, x2, y2, t, tx, ty) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="s" marker-end="url(#h9pijl)"/>` + (t ? `<text x="${tx}" y="${ty}" class="k b ${t === "ja" ? "pg" : "pr"}" text-anchor="middle">${t}</text>` : "");
    let b = `<defs><marker id="h9pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
    b += box(6, 6, 222, 40, "Twee driehoeken met gelijke|hoeken of evenwijdige lijnen?");
    b += pijl(228, 26, 250, 26, "") + `<text x="254" y="18" class="k b pg">ja:</text><text x="254" y="31" class="k b">gelijk-</text><text x="254" y="44" class="k b">vormigheid</text>`;
    b += pijl(117, 46, 117, 66, "nee", 134, 60);
    b += box(42, 68, 150, 32, "Rechte hoek?");
    b += pijl(80, 100, 70, 126, "ja", 62, 116) + pijl(160, 100, 255, 126, "nee", 222, 108);
    b += box(4, 128, 132, 40, "Alleen zijden?|→ Pythagoras");
    b += box(4, 176, 132, 40, "Een hoek erbij?|→ sos-cas-toa");
    b += box(184, 128, 152, 40, "Zijde + overstaande|hoek bekend?");
    b += pijl(228, 168, 218, 196, "ja", 212, 186) + pijl(296, 168, 304, 196, "nee", 318, 186);
    b += box(176, 198, 82, 34, "sinusregel") + box(264, 198, 72, 34, "cosinus-|regel");
    b += `<text x="4" y="252" class="k">Twee hoeken bekend? Reken eerst de derde uit (180°).</text>`;
    return `<svg class="fig" viewBox="0 0 340 260" role="img" aria-label="Beslisschema: gelijkvormigheid, Pythagoras, sos-cas-toa, sinusregel of cosinusregel">${b}</svg>`;
  });
  TW.fig("h95vierhoek", (quiz) => {
    const A = [0, 0], B = [6, 0], C = [6, 8], rich = Math.atan2(A[1] - C[1], A[0] - C[0]) - 50 * RAD;
    const D = [C[0] + 7 * Math.cos(rich), C[1] + 7 * Math.sin(rich)];
    return teken({
      p: { A, B, C, D }, veel: [["A", "B", "C"], ["A", "C", "D"]], vul: ["vlak", "vlak3"], h: 230, recht: [["B", "A", "C"]],
      hoeken: [["C", "A", "D", "50°", "curve4", 22]],
      zijden: [["A", "B", "6"], ["B", "C", "8"], ["C", "D", "7"], ["A", "D", "?"], ["A", "C", quiz ? "" : "10", "b pa", -1]],
      label: "Vierhoek ABCD met diagonaal AC; hoek B recht, AB = 6, BC = 8, CD = 7 en hoek ACD = 50 graden"
    });
  });
  TW.fig("h95rivier", (quiz) => {
    const T = uitHoeken(72, 58, 40), F = [T.C[0], 0];
    return teken({
      p: { A: T.A, B: T.B, C: T.C, F }, veel: [["A", "B", "C"]], h: 210, recht: [["F", "B", "C"]], geenNaam: ["F"],
      lijnen: [["C", "F", "curve2"]], hoeken: [["A", "B", "C", "72°"], ["B", "C", "A", "58°"]],
      zijden: [["A", "B", "40 m"], ["C", "F", quiz ? "?" : "≈ 42,1", "b pr", -1]],
      label: "Driehoek met AB = 40 meter langs de oever, hoek A = 72 graden, hoek B = 58 graden; boom C aan de overkant"
    });
  });
})();
