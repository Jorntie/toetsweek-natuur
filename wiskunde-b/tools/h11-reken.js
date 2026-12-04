#!/usr/bin/env node
// Rekent H11 (Differentiëren) na. Gebruik vanuit wiskunde-b/: node tools/h11-reken.js
// - elke rekenopgave: antwoord eindig, numeriek gecontroleerd via _t (differentiequotiënt h = 1e-6), antwoord in de stappen
// - elke gen-opgave 300 keer
// - kettingregel-widget 1000 keer: f'(p) numeriek, opties per stap verschillend
// - formules uit meerkeuzevragen, voorbeelden en figuren numeriek
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.resolve(__dirname, "..");
const ctx = { console, Math, Date, JSON, Number, String, Array, Object, isFinite, isNaN, parseFloat, parseInt, setTimeout, clearTimeout,
  document: { getElementById: () => null, documentElement: { style: { setProperty() {} } }, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [] },
  localStorage: { getItem: () => null, setItem() {} }, location: { hash: "" }, addEventListener() {}, requestAnimationFrame() {} };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ["../core.js", "vak.js", "figs-h11.js", "widgets-h11.js", "data-h11.js"]) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
const TW = ctx.TW, R = TW.R, H = TW.h11;
const fouten = []; let n = 0;
const F = (m) => { if (fouten.length < 60) fouten.push(m); };
const afg = (f, x) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
const dicht = (a, b, t) => Math.abs(a - b) <= (t || 1e-4) * Math.max(1, Math.abs(b));
const vormen = (x) => { const s = new Set(); for (let d = 0; d <= 4; d++) { s.add(H.mn(R.rond(x, d))); s.add(TW.nl(R.rond(x, d))); s.add(String(R.rond(x, d)).replace("-", "−")); } return [...s]; };
const LELIJK = [/\+ −/, /− −/, /\+ \+/, /(^|[^0-9,])1x/, /\^\{1\}/, /\^\{0\}/, /--/, /NaN|undefined|Infinity/, / \+ -/, /\(\+/];

function controleer(d, waar) {
  n++;
  const a = d.antwoord;
  if (typeof a !== "number" || !isFinite(a)) return F(`${waar}: antwoord niet eindig (${a})`);
  for (const t of [d.q].concat(d.stappen || [])) for (const re of LELIJK) if (re.test(t)) F(`${waar}: rare notatie ${re} in "${t}"`);
  const st = (d.stappen || []).join(" ");
  if (!vormen(a).some((v) => st.includes(v))) F(`${waar}: antwoord ${a} staat niet in de stappen: ${st.slice(-90)}`);
  const t = d._t;
  if (!t) return F(`${waar}: geen _t-controle`);
  let goed;
  if (t.afg) goed = dicht(a, afg(t.afg, t.x));
  else if (t.dq) goed = dicht(a, (t.dq(t.b) - t.dq(t.a)) / (t.b - t.a));
  else if (t.expo) goed = [2, 3, 5].every((x) => dicht(Math.pow(x, a), t.expo(x), 1e-9));
  else if (t.nul) goed = Math.abs(t.nul(a)) < 1e-6;
  else if (t.rlb) goed = dicht(a, t.rlb(t.x) - afg(t.rlb, t.x) * t.x);
  else if (t.waarde) goed = dicht(a, t.waarde(t.x)) && (!t.extra || Math.abs(t.extra(t.x)) < 1e-9);
  else if (t.ext) goed = Math.abs(afg(t.ext, t.x)) < 1e-5 && dicht(a, t.ext(t.x));
  else if (t.xext) goed = Math.abs(afg(t.xext, a)) < 1e-5 && (!t.extra || t.extra(a) > 0);
  else if (t.xint) { const s = afg(t.xint, t.x); goed = dicht(a, t.x - t.xint(t.x) / s); }
  else return F(`${waar}: onbekende _t`);
  if (!goed) F(`${waar}: numerieke controle faalt (antwoord ${a}) bij "${d.q}"`);
  // de afgerond gevraagde opgaven: het afgeronde antwoord moet binnen de tolerantie vallen
  if (/twee decimalen/.test(d.q) && Math.abs(R.rond(a, 2) - a) > (d.tol || 0) + 1e-9) F(`${waar}: afgerond antwoord valt buiten tol`);
}

const S = TW._S, h = S.hfst.find((x) => x.id === "h11");
h.onderdelen.forEach((o) => (o.reken || []).forEach((r, i) => {
  const w = `${o.id} reken[${i}]`;
  if (typeof r.gen === "function") { for (let k = 0; k < 300; k++) controleer(r.gen(R), w + " gen"); } else controleer(r, w);
}));

// ---------- kettingregel-widget ----------
let nk = 0;
for (let k = 0; k < 1000; k++) {
  const O = TW.kettingOpgave(); nk++;
  if (!dicht(O.getal, afg(O.x, O.p), 1e-4)) F(`ketting: f'(${O.p}) = ${O.getal} klopt niet voor ${O.f}`);
  O.stap.forEach((s, i) => { if (new Set(s.op).size !== s.op.length) F(`ketting ${O.f} stap ${i + 1}: dubbele opties ${s.op.join(" | ")}`); if (s.fout.length < s.op.length - 1) F(`ketting ${O.f} stap ${i + 1}: uitleg ontbreekt`); });
  const alles = [O.f].concat(O.stappen, ...O.stap.map((s) => s.op.concat(s.fout, [s.vr])));
  for (const t of alles) for (const re of LELIJK) if (re.test(t)) F(`ketting: rare notatie ${re} in "${t}"`);
  if (!vormen(O.getal).some((v) => O.stappen.join(" ").includes(v))) F(`ketting ${O.f}: getal ${O.getal} niet in de stappen`);
}
// ---------- raaklijn-widget: f' hoort bij f; doelen in het bereik ----------
H.FUNS.forEach((Fu, i) => {
  for (let x = Fu.dx[0] + 0.05; x < Fu.dx[1]; x += 0.37) if (!dicht(Fu.d(x), afg(Fu.f, x), 1e-5)) F(`raaklijn-widget functie ${i}: d klopt niet bij x = ${x}`);
  Fu.doel.forEach((x) => { if (x < Fu.dx[0] || x > Fu.dx[1]) F(`raaklijn-widget functie ${i}: doel ${x} buiten bereik`); });
});

// ---------- formules uit meerkeuzevragen, voorbeelden, tabellen en figuren: [naam, f, f' (goede antwoord), punten] ----------
const sq = (x) => x * x, rt = Math.sqrt;
const PAREN = [
  ["x^5", (x) => x ** 5, (x) => 5 * x ** 4], ["3x^4", (x) => 3 * x ** 4, (x) => 12 * x ** 3],
  ["−2x³+4x²−x+9", (x) => -2 * x ** 3 + 4 * x * x - x + 9, (x) => -6 * x * x + 8 * x - 1], ["7x−2", (x) => 7 * x - 2, () => 7],
  ["vb 2x³−5x²+7x−4", (x) => 2 * x ** 3 - 5 * x * x + 7 * x - 4, (x) => 6 * x * x - 10 * x + 7],
  ["1/x", (x) => 1 / x, (x) => -1 / sq(x)], ["3/x²", (x) => 3 / sq(x), (x) => -6 / x ** 3], ["√x", rt, (x) => 1 / (2 * rt(x))], ["x√x", (x) => x * rt(x), (x) => 1.5 * rt(x)],
  ["1/√x", (x) => 1 / rt(x), (x) => -1 / (2 * x * rt(x))], ["4/x²+6√x", (x) => 4 / sq(x) + 6 * rt(x), (x) => -8 / x ** 3 + 3 / rt(x)],
  ["4/x", (x) => 4 / x, (x) => -4 / sq(x)], ["1/x³", (x) => 1 / x ** 3, (x) => -3 / x ** 4], ["5/x", (x) => 5 / x, (x) => -5 / sq(x)],
  ["(x²+4)/x", (x) => (x * x + 4) / x, (x) => 1 - 4 / sq(x)], ["2x^-4", (x) => 2 * x ** -4, (x) => -8 * x ** -5], ["1/(2x²)", (x) => 1 / (2 * x * x), (x) => -1 / x ** 3],
  ["(x²+1)/x", (x) => (x * x + 1) / x, (x) => 1 - 1 / sq(x)], ["5/x³", (x) => 5 / x ** 3, (x) => -15 / x ** 4], ["4√x", (x) => 4 * rt(x), (x) => 2 / rt(x)],
  ["(3x+1)^4", (x) => (3 * x + 1) ** 4, (x) => 12 * (3 * x + 1) ** 3], ["√(2x−5)", (x) => rt(2 * x - 5), (x) => 1 / rt(2 * x - 5)], ["1/(x²+1)", (x) => 1 / (x * x + 1), (x) => -2 * x / sq(x * x + 1)],
  ["(2x+5)³", (x) => (2 * x + 5) ** 3, (x) => 6 * (2 * x + 5) ** 2], ["√(4x+1)", (x) => rt(4 * x + 1), (x) => 2 / rt(4 * x + 1)], ["1/(3x−2)", (x) => 1 / (3 * x - 2), (x) => -3 / sq(3 * x - 2)],
  ["(x²+1)³", (x) => (x * x + 1) ** 3, (x) => 6 * x * (x * x + 1) ** 2], ["(5−x)^4", (x) => (5 - x) ** 4, (x) => -4 * (5 - x) ** 3], ["2(4x−1)^-2", (x) => 2 * (4 * x - 1) ** -2, (x) => -16 * (4 * x - 1) ** -3],
  ["√(6x+1)", (x) => rt(6 * x + 1), (x) => 3 / rt(6 * x + 1)], ["(2x+3)²", (x) => (2 * x + 3) ** 2, (x) => 8 * x + 12],
  ["x³−3x", (x) => x ** 3 - 3 * x, (x) => 3 * x * x - 3], ["x³−6x²+9x+1", (x) => x ** 3 - 6 * x * x + 9 * x + 1, (x) => 3 * x * x - 12 * x + 9],
  ["V doos 24", (x) => x * (24 - 2 * x) ** 2, (x) => 12 * x * x - 192 * x + 576], ["x+4/x", (x) => x + 4 / x, (x) => 1 - 4 / sq(x)], ["2x+50/x", (x) => 2 * x + 50 / x, (x) => 2 - 50 / sq(x)],
  ["x³+3x−2", (x) => x ** 3 + 3 * x - 2, (x) => 3 * x * x + 3], ["−x³+3x", (x) => -(x ** 3) + 3 * x, (x) => -3 * x * x + 3], ["0,25x²+1", (x) => 0.25 * x * x + 1, (x) => 0.5 * x]
];
PAREN.forEach(([nm, f, d]) => [0.7, 1.3, 2.6, 3.4, 4.2].forEach((x) => { const e = afg(f, x); if (isFinite(e) && !dicht(d(x), e, 1e-5)) F(`formule ${nm}: f' klopt niet bij x = ${x} (${d(x)} vs ${e})`); }));
// losse getallen uit voorbeelden en vragen
const G = [
  ["vb f'(2) = 11", 6 * 4 - 20 + 7, 11], ["dq x² op [1,3]", (9 - 1) / 2, 4], ["f'(4) vb 11.1", -8 / 64 + 3 / 2, 1.375], ["√x f'(4)", 1 / (2 * rt(4)), 0.25],
  ["(2x−1)^5 f'(1)", 10 * 1 ** 4, 10], ["1/(x²+1) f'(1)", -2 / 4, -0.5], ["√(2x−5) f'(3)", 1 / rt(1), 1], ["(3x+1)^4 f'(0)", 12, 12 * 1 ** 3],
  ["x² raaklijn b", 9 - 6 * 3, -9], ["x²+2x helling 4", (4 - 2) / 2, 1], ["1/x raaklijn b", 1 - (-1) * 1, 2], ["√x raaklijn b", 2 - 0.25 * 4, 1],
  ["vb evenwijdig b", (9 - 12 + 1) - 2 * 3, -8], ["koorde AB", (0.25 * 25 + 1 - 2) / 3, 1.75], ["4/x raaklijn b", 2 - (-1) * 2, 4],
  ["raaklijn snijdt ook bij −4", (-4) ** 3 - 3 * -4 - (9 * -4 - 16), 0], ["x²−6x+2 top", 6 / 2, 3], ["x³−12x top", rt(12 / 3), 2], ["−x²+4x+1 ext", -4 + 8 + 1, 5],
  ["doos max", 4 * 16 ** 2, 1024], ["x+4/x min", 2 + 4 / 2, 4], ["hek 40", 10 * (40 - 20), 200], ["moestuin", 2 * 5 + 50 / 5, 20], ["A helling punt h11punten", 3 * 0 - 0 + 9, 9],
  ["D helling", 3 * 3.5 ** 2 - 12 * 3.5 + 9, 3.75], ["C helling", 3 * 4 - 24 + 9, -3], ["lijn 4x−4 raakt x²", 4 * 2 - 4, 4], ["x+1/x min", 1 + 1, 2]
];
G.forEach(([nm, a, b]) => { if (!dicht(a, b, 1e-9)) F(`getal ${nm}: ${a} ≠ ${b}`); });

console.log(`H11 nagerekend: ${n} rekenopgaven (gen elk 300×), ${nk} kettingregel-opgaven, ${PAREN.length} formules, ${G.length} losse getallen.`);
fouten.forEach((m) => console.log("✖  " + m));
console.log(fouten.length ? `\n${fouten.length} fout(en)${fouten.length >= 60 ? " (eerste 60)" : ""}` : "Alles klopt ✔");
process.exit(fouten.length ? 1 : 0);
