#!/usr/bin/env node
// Rekent alle getallen in H9 onafhankelijk na. Gebruik (vanuit wiskunde-b/): node tools/h9-reken.js
// - vaste rekenopgaven en meerkeuzevragen met getallen: eigen berekening hier vs. de data
// - gen-opgaven: 300 keer; antwoord eindig, driehoek bestaat, eigen berekening uit de vraagtekst klopt, laatste stap noemt het antwoord
// - voorbeelden en figuren: kerngetallen en coördinaten
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.resolve(__dirname, "..");
const ctx = { console, Math, Date, JSON, Number, String, Array, Object, isFinite, isNaN, parseFloat, parseInt, setTimeout, clearTimeout,
  document: { getElementById: () => null, documentElement: { style: { setProperty() {} } }, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [] },
  localStorage: { getItem: () => null, setItem() {} }, location: { hash: "" }, addEventListener() {} };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ["../core.js", "vak.js", "figs-h9.js", "widgets-h9.js", "data-h9.js"]) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
const TW = ctx.TW, S = TW._S, H = TW.h9;
const hf = S.hfst.find((h) => h.id === "h9"), O = Object.fromEntries(hf.onderdelen.map((o) => [o.id, o]));
const rad = Math.PI / 180, sin = (d) => Math.sin(d * rad), cos = (d) => Math.cos(d * rad), tan = (d) => Math.tan(d * rad);
const asin = (x) => Math.asin(x) / rad, acos = (x) => Math.acos(x) / rad, atan = (x) => Math.atan(x) / rad;
const rond = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
let fout = 0, ok = 0;
const F = (m) => { fout++; console.log("✖ " + m); };
const gelijk = (a, b, tol, wat) => { if (!(Math.abs(a - b) <= tol + 1e-9)) F(`${wat}: verwacht ${b}, data ${a}`); else ok++; };
const num = (s) => Number(String(s).replace(/−/g, "-").replace(/\./g, "").replace(",", "."));
const getallen = (s) => (String(s).replace(/−/g, "-").match(/-?\d+(?:,\d+)?/g) || []).map((x) => Number(x.replace(",", ".")));

// ---------- 1. vaste rekenopgaven (eigen berekening) ----------
const vast = {
  "h9-0": { 0: rond(Math.hypot(9, 4), 2), 1: rond(acos(7 / 11), 1), 7: Math.round(acos(1.5 / 5)) },
  "h9-1": { 0: 8 * (9 / 6), 6: 2 * (12 / 3.2), 7: rond(12 - 10 * (4 / 12), 2) },
  "h9-2": { 0: rond((5 * sin(110)) / sin(35), 2), 1: rond(asin((9 * sin(80)) / 12), 1),
    6: (() => { const d = 8 / (tan(36) - tan(30)); return rond(d * tan(30), 1); })() },
  "h9-3": { 0: rond(Math.sqrt(144 + 81 - 216 * cos(110)), 2), 1: rond(acos((49 + 100 - 144) / 140), 1), 6: rond(Math.sqrt(100 + 36 - 120 * cos(110)), 2), 7: Math.sqrt(1 - 0.36) },
  "h9-4": { 5: rond(acos((40 + 32 - 40) / (2 * Math.sqrt(40) * Math.sqrt(32))), 1), 6: rond(8 + 5 + Math.sqrt(41), 2), 7: (2 * 16) / 5 },
  "h9-5": { 1: rond(Math.sqrt(169 + 100 - 260 * cos(35)), 2), 2: rond(((15 * sin(70)) / sin(75)) * sin(35), 2), 5: rond(((40 * sin(58)) / sin(50)) * sin(72), 1) }
};
// extra: de vlaggenmast ook via de sinusregel (andere route) en de stompe-hoekopgave via de terugvaltak
gelijk(rond(((8 * sin(54)) / sin(6)) * sin(30), 1), vast["h9-2"][6], 0.001, "vlaggenmast: tan-route = sinusregel-route");
for (const [id, t] of Object.entries(vast)) for (const [i, v] of Object.entries(t)) {
  const r = O[id].reken[i];
  if (!r || r.gen) { F(`${id} reken[${i}] is geen vaste opgave`); continue; }
  gelijk(r.antwoord, v, Math.max(r.tol || 0, 0.0051), `${id} reken[${i}]`);
  const laatste = getallen(r.stappen[r.stappen.length - 1].replace(/\^\{[^}]*\}/g, "")).pop();
  if (laatste != null && Math.abs(laatste - r.antwoord) > Math.max(r.tol || 0, 0.011)) F(`${id} reken[${i}]: laatste stap (${laatste}) ≠ antwoord (${r.antwoord})`); else ok++;
}

// ---------- 2. gen-opgaven: eigen berekening uit de vraagtekst ----------
const G = (q) => getallen(q);
const zelf = {
  "h9-0": {
    2: (q) => { const [, a, b] = q.match(/KL = (\d+) en LM = (\d+)/); return { v: rond(Math.hypot(+a, +b), 2) }; },
    3: (q) => { const [, s, r] = q.match(/schuine zijde (\d+) en een rechthoekszijde (\d+)/); return { v: rond(Math.sqrt(s * s - r * r), 2), ok: +r < +s }; },
    4: (q) => { const [, al, z] = q.match(/∠A = (\d+)° en \w+ = (\d+)/).map(Number);
      if (/AB = \d+\. Bereken BC/.test(q)) return { v: rond(z * sin(al), 2) };
      if (/AC = \d+\. Bereken BC/.test(q)) return { v: rond(z * tan(al), 2) };
      return { v: rond(z / cos(al), 2) }; },
    5: (q) => { const [, a, o] = q.match(/PQ = (\d+) en QR = (\d+)/).map(Number); return { v: rond(atan(o / a), 1) }; },
    6: (q) => { const [a, b] = G(q).slice(0, 2); return { v: 180 - a - b, ok: 180 - a - b > 0 }; }
  },
  "h9-1": {
    1: (q) => { const [ab, bc, de] = G(q.replace(/△\w+/g, "")); return { v: rond((bc * de) / ab, 2) }; },
    2: (q) => { const [cd, da, de] = G(q.split("CD =")[1]); return { v: rond((de * (cd + da)) / cd, 2) }; },
    3: (q) => { const [cd, de, ab] = G(q.split("CD =")[1]); return { v: rond((cd * ab) / de - cd, 2), ok: ab > de }; },
    4: (q) => { const [as, sd, ab] = G(q.split("AS =")[1]); return { v: rond((ab * sd) / as, 2) }; },
    5: (q) => { const [p, kop] = G(q); return { v: rond(kop / (p / 100), 2) }; }
  },
  "h9-2": {
    2: (q) => { const [al, be, a] = G(q); return { v: rond((a * sin(be)) / sin(al), 2), ok: al + be < 180 }; },
    3: (q) => { const [al, be, c] = G(q); return { v: rond((c * sin(al)) / sin(180 - al - be), 2), ok: al + be < 180 }; },
    4: (q) => { const [al, a, b] = G(q); const s = (b * sin(al)) / a; return { v: rond(asin(s), 1), ok: s < 1 && b < a }; },
    5: (q) => { const [ab, al, be] = G(q); return { v: Math.round((ab * sin(be)) / sin(180 - al - be)), ok: al + be < 180, tol: 0.51 }; },
    7: (q) => { const [al, a, b] = G(q); const s = (b * sin(al)) / a, B = 180 - asin(s); return { v: rond(B, 1), ok: s < 1 && al + B < 180 }; }
  },
  "h9-3": {
    2: (q) => { const [b, c, al] = G(q); return { v: rond(Math.sqrt(b * b + c * c - 2 * b * c * cos(al)), 2) }; },
    3: (q) => { const [a, b, c] = G(q); return { v: rond(acos((a * a + b * b - c * c) / (2 * a * b)), 1), ok: H.bestaat(a, b, c) }; },
    4: (q) => { const [p, qq, h] = G(q); return { v: rond(Math.sqrt(p * p + qq * qq - 2 * p * qq * cos(h)), 1) }; },
    5: (q) => { const [k, l, m] = G(q); return { v: rond(acos((l * l + m * m - k * k) / (2 * l * m)), 1), ok: H.bestaat(k, l, m) }; }
  },
  "h9-4": {
    0: (q) => { const [xa, ya, xb, yb] = G(q); return { v: rond(Math.hypot(xb - xa, yb - ya), 2) }; },
    1: (q) => { const [xa, ya, xb, yb] = G(q); return { v: rond(atan((yb - ya) / (xb - xa)), 1), ok: xb > xa && yb > ya }; },
    2: (q) => { const [x1, y1, x2, y2, x3, y3] = G(q); const opp = Math.abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)) / 2; return { v: opp, ok: opp > 0 }; },
    3: (q) => { const [, , x2, y2, x3, y3] = G(q); const v = Math.abs(Math.atan2(y3, x3) - Math.atan2(y2, x2)) / rad; return { v: rond(v, 1), ok: v > 0 && v < 180 }; },
    4: (q) => { const [, , x2, y2, x3, y3] = G(q); const opp = Math.abs(x2 * y3 - x3 * y2) / 2; const gegeven = G(q.split("oppervlakte is")[1])[0];
      return { v: rond((2 * opp) / Math.hypot(x2, y2), 2), ok: Math.abs(gegeven - opp) < 1e-9 && opp > 0 }; }
  },
  "h9-5": {
    0: (q) => {
      if (/∠C = 90°, AC = (\d+) en BC = (\d+)/.test(q)) { const [a, b] = G(q).slice(1); return { v: rond(Math.hypot(a, b), 2) }; }
      if (/∠C = 90°, ∠A/.test(q)) { const [, al, z] = G(q); return { v: rond(z * cos(al), 2) }; }
      if (/∠A = \d+°, ∠B/.test(q)) { const [al, be, a] = G(q); return { v: rond((a * sin(be)) / sin(al), 2), ok: al + be < 180 }; }
      if (/AB = \d+, AC = \d+ en ∠A/.test(q)) { const [c, b, al] = G(q); return { v: rond(Math.sqrt(b * b + c * c - 2 * b * c * cos(al)), 2) }; }
      const [a, b, c] = G(q); return { v: rond(acos((b * b + c * c - a * a) / (2 * b * c)), 1), ok: H.bestaat(a, b, c) };
    },
    3: (q) => { const [b, c, al] = G(q); const a = Math.sqrt(b * b + c * c - 2 * b * c * cos(al));
      // andere route: sinusregel met de kleinste hoek, dan hoekensom
      const be1 = acos((a * a + c * c - b * b) / (2 * a * c)), be2 = b <= a || b <= c ? asin((b * sin(al)) / a) : null;
      if (be2 != null && b < a && Math.abs(be1 - be2) > 1e-6) F(`h9-5 reken[3]: sinus- en cosinusroute verschillen bij ${q}`);
      return { v: rond(be1, 1) }; },
    4: (q) => { const [ac, bc, ad] = G(q).slice(1); const de = (bc * ad) / ac; return { v: rond(Math.hypot(ad, de), 2), ok: ad < ac }; },
    6: (q) => { const [al, be, c] = G(q); const b = (c * sin(be)) / sin(180 - al - be); return { v: rond(b * sin(al), 2), ok: al + be < 180 }; }
  }
};
for (const o of hf.onderdelen) o.reken.forEach((r, i) => {
  if (!r.gen) return;
  const z = zelf[o.id] && zelf[o.id][i];
  if (!z) { F(`${o.id} reken[${i}]: geen eigen controle in dit script`); return; }
  for (let k = 0; k < 300; k++) {
    const d = r.gen(TW.R), w = `${o.id} reken[${i}] (gen) "${d.q.slice(0, 70)}"`;
    if (typeof d.antwoord !== "number" || !isFinite(d.antwoord)) { F(`${w}: antwoord niet eindig`); break; }
    if (/NaN|undefined|Infinity/.test(d.q + d.stappen.join(" "))) { F(`${w}: NaN in tekst`); break; }
    let e; try { e = z(d.q); } catch (err) { F(`${w}: eigen controle faalt (${err.message})`); break; }
    if (e.ok === false) { F(`${w}: driehoek/situatie bestaat niet`); break; }
    const tol = Math.max(d.tol || 0, e.tol || 0, 0.0051);
    if (Math.abs(e.v - d.antwoord) > tol + 1e-9) { F(`${w}: verwacht ${e.v}, data ${d.antwoord}`); break; }
    const laatste = getallen(d.stappen[d.stappen.length - 1].replace(/\^\{[^}]*\}/g, "")).pop();
    const stapTol = Math.max(tol, 0.06);
    if (laatste == null || Math.abs(laatste - d.antwoord) > stapTol) { F(`${w}: laatste stap (${laatste}) ≠ antwoord ${d.antwoord}`); break; }
    ok++;
  }
});

// ---------- 3. meerkeuze met getallen: eerste antwoord = eigen berekening ----------
const mc = [
  ["h9-0", 2, 13], ["h9-0", 3, 6], ["h9-0", 4, 65], ["h9-0", 5, 45], ["h9-0", 8, rond(10 * sin(35), 2)],
  ["h9-1", 2, 10.5], ["h9-1", 3, 12], ["h9-1", 4, 10], ["h9-1", 6, (4 * 9) / 3], ["h9-1", 7, 12 * (6 / 8)], ["h9-1", 9, 60],
  ["h9-2", 3, rond((6 * sin(75)) / sin(40), 2)], ["h9-2", 7, rond(180 - asin(0.8), 1)], ["h9-2", 9, rond(asin((8 * sin(70)) / 10), 1)],
  ["h9-3", 2, Math.sqrt(25 + 64 - 80 * cos(60))], ["h9-3", 4, rond(130 - 126 * cos(48), 2)], ["h9-3", 6, rond(acos(5 / 40), 1)], ["h9-3", 7, 1],
  ["h9-4", 0, 5], ["h9-4", 1, rond(Math.sqrt(32), 2)], ["h9-4", 2, rond(atan(2 / 5), 1)], ["h9-4", 4, 6], ["h9-4", 6, 13], ["h9-4", 7, rond(26 / Math.sqrt(40), 2)], ["h9-4", 9, rond(Math.sqrt(18), 2)]
];
for (const [id, i, v] of mc) gelijk(getallen(O[id].vragen[i].a[0])[0], v, 0.006, `${id} vraag[${i}] goed antwoord`);
// een paar afleiders moeten echt de beschreven fout zijn
const afl = [["h9-0", 8, 1, 10 * cos(35)], ["h9-0", 8, 3, 10 / sin(35)], ["h9-2", 3, 1, (6 * sin(40)) / sin(75)], ["h9-2", 3, 3, (6 * sin(65)) / sin(40)],
  ["h9-2", 9, 3, 180 - 70 - asin((8 * sin(70)) / 10)], ["h9-3", 2, 1, Math.sqrt(89)], ["h9-3", 2, 2, Math.sqrt(129)], ["h9-3", 4, 1, 4 * cos(48)],
  ["h9-3", 6, 2, acos(0.75)], ["h9-3", 6, 3, acos(27 / 48)], ["h9-3", 6, 1, acos(-5 / 40)], ["h9-4", 2, 2, asin(2 / 5)], ["h9-4", 2, 3, Math.atan(2 / 5)], ["h9-4", 7, 1, 13 / Math.sqrt(40)],
  ["h9-0", 3, 1, Math.sqrt(164)], ["h9-0", 2, 2, Math.sqrt(119)], ["h9-2", 7, 2, 180 - acos(0.8)]];
for (const [id, i, j, v] of afl) gelijk(getallen(O[id].vragen[i].a[j])[0], rond(v, 2), 0.051, `${id} vraag[${i}] afleider ${j}`);
// 9.2 vraag 7: alleen de eerste optie heeft een tegenoverliggend paar en de hoek is uniek
{ const s = (7 * sin(50)) / 9; if (!(s < 1 && 180 - asin(s) + 50 > 180)) F("h9-2 vraag[6]: hoek C niet uniek"); else ok++; }

// ---------- 4. voorbeelden in de kern ----------
const vb = [
  ["h9-0 voorbeeld AC", Math.sqrt(52), 7.21, 0.005], ["h9-0 voorbeeld ∠A", atan(4 / 6), 33.7, 0.05],
  ["h9-1 snavel AB", 5 * (10 / 4), 12.5, 0], ["h9-1 snavel EB", 3.5 * 2.5 - 3.5, 5.25, 0],
  ["h9-2 voorbeeld b", (8 * sin(70)) / sin(50), 9.81, 0.005], ["h9-2 voorbeeld ∠Q", asin((7 * sin(40)) / 9), 30.0, 0.05],
  ["h9-3 voorbeeld a", Math.sqrt(130 - 126 * cos(48)), 6.76, 0.005], ["h9-3 voorbeeld γ", acos(-4 / 108), 92.1, 0.05],
  ["h9-4 voorbeeld AB", Math.sqrt(52), 7.21, 0.005], ["h9-4 voorbeeld hoek", atan(4 / 6), 33.7, 0.05],
  ["h9-4 ∠A route 2", atan(5 / 2) - atan(2 / 6), 49.8, 0.05], ["h9-4 ∠A route 1", acos(44 / (2 * Math.sqrt(40) * Math.sqrt(29))), 49.8, 0.05],
  ["h9-4 oppervlakte", Math.abs(6 * 5 - 2 * 2) / 2, 13, 0], ["h9-4 afstand C tot AB", 26 / Math.sqrt(40), 4.11, 0.005],
  ["h9-5 vierhoek AD", Math.sqrt(149 - 140 * cos(50)), 7.68, 0.005], ["h9-5 hoogte CD", ((12 * sin(60)) / sin(80)) * sin(40), 6.78, 0.005],
  ["h9-0 sin(30 rad)", Math.sin(30), -0.988, 0.0005], ["h9-0 open 6-8-10", 36 + 64, 100, 0],
  ["h9-2 open ∠B stomp", 180 - asin(0.75), 131.4, 0.05], ["h9-2 open ∠B scherp", asin(0.75), 48.6, 0.05]
];
for (const [w, a, b, t] of vb) gelijk(rond(a, 4), b, t + 1e-9, w);

// ---------- 5. figuren: coördinaten kloppen met de getallen ----------
const Z = H.uitZijden(6, 9, 11);
gelijk(H.afst(Z.B, Z.C), 6, 1e-9, "uitZijden a"); gelijk(H.afst(Z.A, Z.C), 9, 1e-9, "uitZijden b"); gelijk(H.afst(Z.A, Z.B), 11, 1e-9, "uitZijden c");
const U = H.uitHoeken(72, 58, 40);
gelijk(H.hoekBij(U.A, U.B, U.C), 72, 1e-9, "uitHoeken α"); gelijk(H.hoekBij(U.B, U.A, U.C), 58, 1e-9, "uitHoeken β"); gelijk(U.C[1], rond(((40 * sin(58)) / sin(50)) * sin(72), 6), 1e-5, "rivier: hoogte in figuur");
{ // vierhoek
  const A = [0, 0], C = [6, 8], rich = Math.atan2(-8, -6) - 50 * rad, D = [6 + 7 * Math.cos(rich), 8 + 7 * Math.sin(rich)];
  gelijk(H.afst(A, D), Math.sqrt(149 - 140 * cos(50)), 1e-9, "vierhoek: AD in figuur");
  gelijk(H.hoekBij(C, A, D), 50, 1e-9, "vierhoek: ∠ACD in figuur");
  const kant = (P) => (C[0] - A[0]) * (P[1] - A[1]) - (C[1] - A[1]) * (P[0] - A[0]);
  if (kant([6, 0]) * kant(D) >= 0) F("vierhoek: D ligt aan dezelfde kant van AC als B"); else ok++;
}
{ // snavel 9.1: CD = 4, DA = 6, DE = 5, CE = 3,5
  const t = 0.4, T = H.uitZijden(3.5 / t, 10, 5 / t), D = H.lerp(T.C, T.A, t), E = H.lerp(T.C, T.B, t);
  gelijk(H.afst(T.C, D), 4, 1e-9, "snavel CD"); gelijk(H.afst(D, T.A), 6, 1e-9, "snavel DA"); gelijk(H.afst(D, E), 5, 1e-9, "snavel DE"); gelijk(H.afst(T.C, E), 3.5, 1e-9, "snavel CE");
}
{ // scheve snavel: CE = 10/3 en ∠CDE = ∠B
  const T = H.uitZijden(12, 10, 15), D = H.lerp(T.C, T.A, 0.4), E = H.lerp(T.C, T.B, (10 / 3) / 12);
  gelijk(H.hoekBij(D, T.C, E), H.hoekBij(T.B, T.A, T.C), 1e-9, "scheef: ∠CDE = ∠B");
  gelijk(H.afst(E, T.B), 12 - 10 / 3, 1e-9, "scheef: EB");
}
{ // vlaggenmast: hoeken in de figuur
  const d = 8 / (tan(36) - tan(30)), Hh = d * tan(30);
  gelijk(atan(Hh / d), 30, 1e-9, "vlag: hoek voet"); gelijk(atan((Hh + 8) / d), 36, 1e-9, "vlag: hoek top");
}
// alle figuren: geen NaN, beide modi
for (const [naam, f] of Object.entries(S.figs)) if (/^h9/.test(naam)) for (const qz of [false, true]) { const s = f(qz); if (/NaN|undefined|Infinity/.test(s)) F(`figuur ${naam}: NaN`); else ok++; }

// ---------- 6. widget-generator 'welke regel' ----------
for (let k = 0; k < 1500; k++) {
  const s = H.situatie();
  if (/NaN|undefined|Infinity/.test(s.fig + s.waarom + s.tekst) || !(s.goed >= 0 && s.goed <= 4)) { F(`situatie: ${s.tekst} ${s.waarom}`); break; }
  // het getal in de uitleg is eindig en de figuur bevat een vraagteken
  if (!/\?/.test(s.fig)) { F(`situatie zonder vraagteken: ${s.tekst}`); break; }
  ok++;
}
// ---------- 7. widget-opgave sleepdriehoek ----------
for (let k = 0; k < 2000; k++) {
  const d = H.driehoekOpg(TW.R), o = d.opg, v = o.velden[0], t = o.html.replace(/<[^>]+>/g, ""), x = getallen(t);
  if (!isFinite(v.antwoord) || /NaN|undefined/.test(t + o.stappen.join(""))) { F(`driehoekOpg: ${t}`); break; }
  let e;
  if (d.soort === 0) e = rond((x[2] * sin(x[1])) / sin(x[0]), 2);
  else if (d.soort === 1) e = rond(Math.sqrt(x[0] ** 2 + x[1] ** 2 - 2 * x[0] * x[1] * cos(x[2])), 2);
  else if (d.soort === 2) { if (!H.bestaat(x[0], x[1], x[2])) { F(`driehoekOpg: geen driehoek ${t}`); break; } e = rond(acos((x[0] ** 2 + x[1] ** 2 - x[2] ** 2) / (2 * x[0] * x[1])), 1); }
  else e = rond(asin((x[2] * sin(x[1])) / x[0]), 1);
  if (Math.abs(e - v.antwoord) > 1e-9) { F(`driehoekOpg soort ${d.soort}: verwacht ${e}, widget ${v.antwoord} (${t})`); break; }
  ok++;
}
console.log(`\nH9 nagerekend: ${ok} controles goed, ${fout} fout(en).`);
process.exit(fout ? 1 : 0);
