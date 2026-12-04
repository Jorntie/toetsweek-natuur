#!/usr/bin/env node
// Rekent H10 na: gen-opgaven (elk 300 keer, onafhankelijk via _id/_v), vaste opgaven, meerkeuzevragen met getallen,
// herleidingen (beide vormen in punten vergelijken) en de opgaven die de widgets maken.
// Gebruik: node tools/h10-reken.js   (vanuit wiskunde-b/)
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.resolve(__dirname, "..");
const ctx = { console, Math, Date, JSON, Number, String, Array, Object, Set, isFinite, isNaN, parseFloat, parseInt,
  document: { getElementById: () => null, documentElement: { style: { setProperty() {} } }, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [] },
  localStorage: { getItem: () => null, setItem() {} }, location: { hash: "" }, addEventListener() {} };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ["../core.js", "vak.js", "figs-h10.js", "widgets-h10.js", "data-h10.js"]) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
const TW = ctx.TW, H = TW.h10, R = TW.R, S = TW._S;
const h = S.hfst.find((x) => x.id === "h10");
let fouten = 0, ok = 0;
const F = (m) => { fouten++; console.log("✖ " + m); };
const eq = (a, b, m, tol = 1e-9) => { if (Math.abs(a - b) <= tol) ok++; else F(`${m}: ${a} ≠ ${b}`); };
const waar = (c, m) => { if (c) ok++; else F(m); };
const mn = (x) => TW.nl(x).replace("-", "−");
const log2 = (x) => Math.log(x) / Math.LN2;
const norm = (t) => String(t).toLowerCase().replace(/\s+/g, "").replace(/,/g, ".").replace(/−/g, "-").replace(/[·×]/g, "*");

// Formule in app-notatie → JS-functie van x (voor lab, ketting en tekstantwoorden).
function toJS(s) {
  let t = s.replace(/^\s*y\s*=\s*/, "").replace(/−/g, "-").replace(/·/g, "*").replace(/,/g, ".").replace(/\s+/g, "");
  t = t.replace(/log_\{2\}\(/g, "LB(").replace(/log_\{3\}\(/g, "LC(").replace(/log\(/g, "LD(");
  for (let i = 0; i < 5; i++) t = t.replace(/\^\{([^{}]*)\}/g, "**($1)");
  t = t.replace(/\^\(/g, "**(").replace(/\^(\d+)/g, "**$1").replace(/²/g, "**2").replace(/³/g, "**3");
  t = t.replace(/√\(/g, "Q(").replace(/√x/g, "Q(x)").replace(/√u/g, "Q(u)").replace(/sin\(/g, "S(");
  t = t.replace(/(\d)([xuQLS(])/g, "$1*$2").replace(/\)([x\d(QLS])/g, ")*$1").replace(/x\(/g, "x*(");
  t = t.replace(/(^|\()-/g, "$10-");
  // eslint-disable-next-line no-new-func
  return new Function("x", "const Q=(v)=>v>=0?Math.sqrt(v):NaN,S=Math.sin,LB=(v)=>v>0?Math.log(v)/Math.LN2:NaN,LC=(v)=>v>0?Math.log(v)/Math.log(3):NaN,LD=(v)=>v>0?Math.log10(v):NaN;return " + t + ";");
}
const zelfde = (f, g, xs, m) => { for (const x of xs) { const a = f(x), b = g(x); if (isFinite(a) !== isFinite(b) || (isFinite(a) && Math.abs(a - b) > 1e-7 * Math.max(1, Math.abs(a)))) return F(`${m}: verschil bij x = ${x}: ${a} vs ${b}`); } ok++; };
const XS = [-3.7, -2.2, -1.3, -0.4, 0.3, 0.9, 1.6, 2.5, 3.3, 4.8, 6.1, 9.2];

// ---------- 1. gen-opgaven ----------
const CHECK = {
  wortelgrens: (v) => v.c / v.b,
  macht: null, // tekst, apart
  negmacht: (v) => Math.pow(2, -v.k),
  logop: (v) => Math.pow(2, v.k),
  top: (v) => { const f = (x) => (x - v.a - v.p) ** 2 + v.q + v.b; let bx = 0, by = Infinity; for (let x = -20; x <= 20; x += 0.25) if (f(x) < by) { by = f(x); bx = x; } return v.welke === "x" ? bx : by; },
  hypasym: null, puntbeeld: (v) => (v.welke === "x" ? v.p + v.a : v.q + v.b), transl: null,
  wortdom: (v) => (v.welke === "dom" ? v.a : v.b),
  verm: (v) => (v.soort === "xas" ? v.c * v.q : v.soort === "yas" ? v.c * v.p : v.p / v.k),
  nulpunt: (v) => { const g = (x) => (x / v.c) ** 2 - v.n * v.n; for (let x = 0.001; x < 50; x += 0.0005) if (g(x) * g(x + 0.0005) <= 0) return Math.round((x + 0.00025) * 1000) / 1000; return NaN; },
  asymverm: (v) => v.c * (Math.pow(2, -60) + v.b),
  volgorde: (v) => (v.eerstSchuif ? v.c * (0 + v.b) : v.c * 0 + v.b),
  breukha: (v) => (v.p * 1e9 + v.q) / (v.k * 1e9 + v.m),
  hyperbool: (v) => { const x = 7.3; return ((v.p * x + v.q) / (x - v.r) - v.p) * (x - v.r); },
  vrijwortel: (v) => { const f = (x) => v.a * Math.sqrt(x - v.b) + v.d - v.Y; let lo = v.b, hi = v.b + 100; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < 0) lo = m; else hi = m; } return Math.round(lo * 1e6) / 1e6; }, vrijexp: (v) => log2(v.Y / v.k),
  wortexp: (v) => { const x = 2.7, w = v.deel ? x ** v.m / Math.sqrt(x) : x ** v.m * Math.sqrt(x); return Math.log(w) / Math.log(x); },
  pwortel: (v) => (v.Y - v.d) / v.k, raakx: (v) => (v.b * v.b) / 4, raaklijn: (v) => (v.m * v.m) / 4,
  pexp: (v) => v.Y / Math.pow(v.g, v.k), pbreuk: (v) => (v.Y - 2) * (v.a - 1),
  fg: (v) => { const f = (x) => v.a * x + v.b, g = v.gt === "wo" ? Math.sqrt : (x) => x * x; return v.wat === "fg" ? f(g(v.k)) : g(f(v.k)); },
  domwortel: (v) => v.p / v.q,
  expketting: (v) => { const f = (x) => 2 ** x, g = (x) => x - v.c; return v.wat === "fg" ? f(g(v.k)) : g(f(v.k)); }
};
let nGen = 0;
h.onderdelen.forEach((o) => (o.reken || []).forEach((r, i) => {
  if (!r.gen) return; nGen++;
  for (let n = 0; n < 300; n++) {
    const d = r.gen(R), w = `${o.id} reken[${i}] (${d._id})`, v = d._v;
    const tekst = (d.stappen || []).join(" ");
    if (/NaN|undefined|Infinity/.test(d.q + tekst)) { F(`${w}: NaN/undefined in tekst`); break; }
    if (typeof d.antwoord === "number") {
      if (!isFinite(d.antwoord)) { F(`${w}: antwoord niet eindig`); break; }
      const c = CHECK[d._id];
      if (c) { const e = c(v); const tol = d.tol != null ? d.tol : Math.max(Math.abs(d.antwoord) * 0.01, 0.005); if (Math.abs(e - d.antwoord) > Math.min(tol, 1e-6 + (d.tol || 0))) { F(`${w}: antwoord ${d.antwoord}, onafhankelijk ${e} (${JSON.stringify(v)})`); break; } }
      else { F(`${w}: geen onafhankelijke controle`); break; }
      const toon = [mn(d.antwoord), TW.nl(d.antwoord, 2), TW.nl(d.antwoord)];
      if (!toon.some((t) => tekst.includes(t))) { F(`${w}: antwoord ${d.antwoord} komt niet voor in de stappen: ${tekst}`); break; }
    } else {
      const lijst = [].concat(d.antwoord);
      if (!lijst.length || lijst.some((s) => typeof s !== "string" || !s.trim())) { F(`${w}: leeg tekstantwoord`); break; }
      // onafhankelijk: tekstantwoorden per soort
      if (d._id === "macht") { const f = toJS(lijst[0]), g = (x) => (v.a * x ** v.p) ** v.m; zelfde(f, g, XS, w); }
      else if (d._id === "negexp") { lijst.forEach((s) => zelfde(toJS(s.replace("^-", "^(-").replace(/\^\(-(\d)$/, "^(-$1)")), (x) => v.A / (v.B * x ** v.n), XS.filter((x) => x !== 0), w + " " + s)); }
      else if (d._id === "hypasym") waar(norm(lijst[0]) === (v.vert ? `x=${v.a}` : `y=${v.b}`), `${w}: ${lijst[0]}`);
      else if (d._id === "transl") waar(norm(lijst[0]) === norm(`(${v.a},${v.b})`), `${w}: ${lijst[0]}`);
      else if (d._id === "gebrasym") { const f = (x) => v.c / (x - v.a) + v.b; waar(norm(lijst[0]) === (v.vert ? `x=${v.a}` : `y=${v.b}`) && (v.vert ? Math.abs(f(v.a + 1e-9)) > 1e6 : Math.abs(f(1e9) - v.b) < 1e-6), `${w}: ${lijst[0]}`); }
      else if (d._id === "expasym") { const f = (x) => v.c * v.g ** (x - v.a) + v.b; waar(norm(lijst[0]) === `y=${v.b}` && Math.abs(f(-80) - v.b) < 1e-6, `${w}: ${lijst[0]}`); }
      else if (d._id === "logasym") { const f = (x) => v.c * Math.log(x - v.a) / Math.log(v.g) + v.b; waar(norm(lijst[0]) === `x=${v.a}` && Math.abs(f(v.a + 1e-12)) > 5 && isNaN(f(v.a - 0.1)), `${w}: ${lijst[0]}`); }
      else if (d._id === "bereik") { const f = (x) => v.c * 2 ** x + v.b, boven = [-30, 0, 5].every((x) => f(x) > v.b); waar(norm(lijst[0]) === (boven ? `y>${v.b}` : `y<${v.b}`), `${w}: ${lijst[0]}`); }
      else { F(`${w}: geen controle voor tekstantwoord`); break; }
    }
  }
}));
console.log(`gen-opgaven: ${nGen} stuks, elk 300 keer gegenereerd`);

// ---------- 2. vaste rekenopgaven ----------
const vast = (id, i) => h.onderdelen.find((o) => o.id === id).reken[i];
eq(vast("h10-0", 1).antwoord, 0 + 3, "kleinste waarde x²+3");
zelfde(toJS(vast("h10-0", 0).antwoord[0]), (x) => x ** 5 * x ** -2, XS.filter((x) => x), "x^5·x^-2");
vast("h10-1", 5).antwoord.forEach((s) => zelfde(toJS(s), (x) => 2 ** (x - -2) + 1, XS, "translatie 2^x: " + s));
{ const g = (x) => (x + 3) ** 2 - 4; eq(g(vast("h10-1", 6).antwoord), 0, "nulpunt (x+3)²−4"); waar(g(-5) === 0 && -1 > -5, "grootste nulpunt"); }
eq(vast("h10-2", 4).antwoord, -3 * Math.sqrt(4), "spiegel 3√x");
vast("h10-2", 5).antwoord.forEach((s) => zelfde(toJS(s.replace("⅛", "(1/8)").replace("½", "(1/2)").replace("1/8x", "(1/8)x").replace("1/2x", "(1/2)x")), (x) => (x / 2) ** 3, XS, "x³ t.o.v. y-as: " + s));
{ const s = vast("h10-3", 5).antwoord[0]; waar(norm(s) === "y=-4" && Math.abs(3 * 2 ** -80 - 4 - -4) < 1e-9, "asymptoot 3·2^x − 4"); }
vast("h10-4", 5).antwoord.forEach((s) => zelfde(toJS(s), (x) => (x * x - 9) / (x - 3), XS, "(x²−9)/(x−3): " + s));
{ const p = vast("h10-5", 5).antwoord; eq(16 - 4 * p * 1, 0, "D van px²+4x+1"); }
vast("h10-6", 3).antwoord.forEach((s) => zelfde(toJS(s), (x) => (x - 5) ** 2, XS, "f(g(x)) (x−5)²: " + s));
vast("h10-6", 4).antwoord.forEach((s) => zelfde(toJS(s.replace(/^u=/, "").replace(/^u = /, "")), (x) => 4 * x + 1, XS, "binnenste 4x+1: " + s));
eq((vast("h10-6", 5).antwoord) ** 2 + 1, 10, "x²+1 = 10");

// ---------- 3. meerkeuzevragen en voorbeelden met getallen ----------
// Voorkennis
eq(Math.log(9) / Math.log(3), 2, "log3(9) = 2");
// 10.1
zelfde((x) => x * x - 6 * x + 11, (x) => (x - 3) ** 2 + 2, XS, "topvorm x²−6x+11");
{ const f = (x) => (x === 1 ? 4 : NaN), g = (x) => f(x - 2) + 3; eq(g(3), 7, "punt (1,4) → (3,7)"); }
{ const g = (x) => (x + 2) ** 2 - 1; eq(g(-2), -1, "quizgraf top"); eq(g(0), 3, "quizgraf y-as"); }
zelfde((x) => Math.sqrt(x + 4) - 5, (x) => Math.sqrt(x - -4) + -5, XS, "voorbeeld √(x+4)−5");
// 10.2
{ const f = (x) => (x === 6 ? -1 : NaN); eq(f(3 * 2), -1, "f(3x) door (2,−1)"); }
eq(-2 * Math.sqrt(4), -4, "vermquiz (4,−4)"); eq(-2 * Math.sqrt(1), -2, "vermquiz (1,−2)");
zelfde((x) => 2 * (1 / x + 4), (x) => 2 / x + 8, XS, "2(1/x+4)");
zelfde((x) => Math.sqrt(x / (1 / 3)), (x) => Math.sqrt(3 * x), XS, "√x t.o.v. y-as ⅓");
zelfde((x) => 2 * (x * x + 1), (x) => 2 * x * x + 2, XS, "volgorde-figuur");
zelfde((x) => 3 * Math.sqrt(x - 2) - 1, (x) => 3 * Math.sqrt(x - 2) + -1, XS, "voorbeeld 3√(x−2)−1");
// 10.3
eq((6 * 1e9 - 1) / (2 * 1e9 + 4), 3, "HA (6x−1)/(2x+4)", 1e-6);
eq((2 * 1e9 + 1) / (1e9 - 3), 2, "HA (2x+1)/(x−3)", 1e-6); eq(2 * 3 + 1, 7, "teller bij x=3");
eq(4 - 2 ** -60, 4, "4 − 2^−x", 1e-9);
{ const f = (x) => 3 + 2 / (x - 1); waar(f(1.001) > 3 && f(50) > 3 && f(0.9) < 3, "asymp-figuur: tak rechts boven y=3"); }
{ const g = (x) => -3 * 2 ** (x + 1) + 5; waar([-30, 0, 4].every((x) => g(x) < 5) && Math.abs(g(-80) - 5) < 1e-9, "voorbeeld −3·2^(x+1)+5"); }
{ const f = (x) => 3 / x + 2; waar(Math.abs(f(1e9) - 2) < 1e-6, "1/x t.o.v. y-as 3 en 2 omhoog"); }
// 10.4
zelfde((x) => (2 * x + 7) / (x + 3), (x) => 2 + 1 / (x + 3), XS, "(2x+7)/(x+3)");
zelfde((x) => (3 * x - 5) / (x - 2), (x) => 3 + 1 / (x - 2), XS, "(3x−5)/(x−2)");
zelfde((x) => (4 * x + 3) / (x + 1), (x) => 4 - 1 / (x + 1), XS, "open 10.4");
zelfde((x) => (x - 1) * (x + 5), (x) => (x + 2) ** 2 - 9, XS, "topvorm (x−1)(x+5)");
zelfde((x) => 8 * 2 ** x, (x) => 2 ** (x + 3), XS, "8·2^x");
zelfde((x) => 6 / (2 * Math.sqrt(x)), (x) => 3 * x ** -0.5, XS.filter((x) => x > 0), "6/(2√x)");
zelfde((x) => 4 / Math.sqrt(x), (x) => 4 * x ** -0.5, XS.filter((x) => x > 0), "4/√x");
zelfde((x) => x * x * Math.sqrt(x), (x) => x ** 2.5, XS.filter((x) => x > 0), "x²√x");
zelfde((x) => Math.cbrt(x * x), (x) => Math.abs(x) ** (2 / 3), XS, "derdemachtswortel x²");
{ const x = (y) => ((y - 3) / 2) ** 2 + 1; [3, 5, 7.4].forEach((y) => eq(2 * Math.sqrt(x(y) - 1) + 3, y, "vrijmaken 2√(x−1)+3")); }
{ const x = (y) => Math.log(y / 5) / Math.LN2; [5, 12, 40].forEach((y) => eq(5 * 2 ** x(y), y, "vrijmaken 5·2^x", 1e-9)); }
{ const x = (y) => log2(y - 4) + 1; [5, 6, 12].forEach((y) => eq(4 + 2 ** (x(y) - 1), y, "vrijmaken 4+2^(x−1)", 1e-9)); }
eq(Math.sqrt(4 * 16), 2 * Math.sqrt(16), "√(4x) = 2√x"); waar(Math.sqrt(16 + 9) !== Math.sqrt(16) + 3, "√(x+9) ≠ √x+3");
// sorteer 10.4: klopt / klopt niet
zelfde((x) => Math.sqrt(9 * x), (x) => 3 * Math.sqrt(x), XS, "√(9x)"); zelfde((x) => (x + 4) / 2, (x) => 0.5 * x + 2, XS, "(x+4)/2");
waar(Math.abs(3 ** 1.3 * 3 ** 1.3 - 9 ** (2 * 1.3)) > 1, "3^x·3^x ≠ 9^2x"); waar(Math.abs((2 * 1.5) ** 3 - 2 * 1.5 ** 3) > 1, "(2x)³ ≠ 2x³");
// 10.5
eq(40 / 2 ** 3, 5, "p·2^x door (3,40)"); eq((11 - 3) / 2, 4, "px+3 door (2,11)"); eq(36 / 4, 9, "raakt x-as p=9");
eq(4 - 12, -8, "D x²−2x+3"); eq(12 / log2(8), 4, "p·log2 door (8,12)"); eq((14 - 2) / Math.sqrt(9), 4, "voorbeeld p√x+2 door (9,14)");
eq(16 - 4 * 4, 0, "raken y=x²+p aan y=4x"); eq(2 * 2 + 4, 8, "raakpunt (2,8) ligt op y = x²+4"); eq(4 * 2, 8, "raakpunt (2,8) op y = 4x");
{ const p = 4; zelfde((x) => x * x - 4 * x + p, (x) => (x - 2) ** 2, XS, "familie p=4 raakt"); }
// 10.6
eq(2 * Math.sqrt(9) - 1, 5, "f(g(9))"); eq(Math.sqrt(2 * 9 - 1), Math.sqrt(17), "g(f(9))");
eq(Math.sqrt(17), 4.1231056, "√17 ≈ 4,12", 1e-6); eq(2 * Math.sqrt(7 - 3), 4, "ketting x=7");
zelfde((x) => Math.sqrt(x) ** 2 + 1, (x) => x + 1, XS.filter((x) => x >= 0), "f(g(x)) = x + 1");

// ---------- 4. widgets ----------
// Lab: formuletekst moet bij de functie horen.
const BAS = { kw: (x) => x * x, wo: (x) => (x >= 0 ? Math.sqrt(x) : NaN), ge: (x) => 1 / x, ex: (x) => 2 ** x };
let nLab = 0;
for (const sl of Object.keys(BAS)) for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) for (const c of [-3, -2, -1, -0.5, 0.5, 1, 2, 3]) {
  const s = H.labFormule(sl, a, b, c); nLab++;
  zelfde(toJS(s), (x) => c * BAS[sl](x - a) + b, XS.filter((x) => x !== a), `lab ${s}`);
}
console.log(`lab-formules: ${nLab} gecontroleerd`);
// Asymptoten-widget
for (let n = 0; n < 400; n++) {
  const o = H.asymOpgave(), f = toJS(o.formule);
  zelfde(f, o.f, XS.filter((x) => x !== o.va), "asym formule " + o.formule);
  if (o.va != null) waar(Math.abs(o.f(o.va + 1e-9)) > 10 || (o.t === "lg" && Math.abs(o.f(o.va + 1e-12)) > 10), "asym VA " + o.formule); else waar(XS.every((x) => isFinite(o.f(x))), "asym geen VA " + o.formule);
  if (o.ha != null) waar(Math.min(Math.abs(o.f(1e7) - o.ha), Math.abs(o.f(-1e7) - o.ha)) < 1e-5, "asym HA " + o.formule);
  else waar(Math.abs(o.f(1e8)) > 20, "asym geen HA " + o.formule);
}
// Parameter-widget: de goedgekeurde p moet echt aan de eis voldoen, andere p niet.
for (let n = 0; n < 400; n++) {
  const o = H.paramOpgave(), goed = [];
  for (let p = -10; p <= 10; p++) if (o.ok(p)) goed.push(p);
  waar(goed.length >= 1, `param ${o.t}: geen p in bereik`);
  goed.forEach((p) => {
    const f = o.f(p);
    if (o.t === "raak") { let m = Infinity; for (let x = -20; x <= 20; x += 0.001) m = Math.min(m, f(x)); waar(Math.abs(m) < 1e-5, `param raak p=${p}`); }
    if (o.t === "punt" || o.t === "breuk") eq(f(o.pt[0]), o.pt[1], `param ${o.t} p=${p}`);
    if (o.t === "snij") { let m = Infinity; for (let x = -20; x <= 20; x += 0.001) m = Math.min(m, f(x) - o.lijn * x); waar(Math.abs(m) < 1e-5, `param snij p=${p}`); }
    zelfde(toJS(o.vorm(p).replace(/^f\(x\)\s*=\s*/, "")), f, XS.filter((x) => x !== 1), `param vorm ${o.vorm(p)}`);
  });
  if (o.pt) waar(o.pt[1] >= o.y[0] && o.pt[1] <= o.y[1], `param punt in beeld ${o.pt}`);
  if (o.t === "snij") { const m = o.lijn; waar((m * m) / 2 <= o.y[1], "param snij raakpunt in beeld"); }
}
// Ketting-widget: tekst van de ketting moet bij de berekening horen; geen twee kettingen met dezelfde formule.
const gezien = new Set();
H.KETTINGEN.forEach((k) => {
  const s = H.bouw(k.k).s; zelfde(toJS(s), H.reken(k.k), XS, "ketting " + s);
  waar(!gezien.has(s), "dubbele ketting " + s); gezien.add(s);
  waar(k.extra.every((e) => !k.k.includes(e)), "afleider zit in ketting " + s);
});
// alle combinaties van 2 en 3 schakels: tekst klopt met berekening
const ids = Object.keys(H.SCHAKEL);
for (const a of ids) for (const b of ids) { const s = H.bouw([a, b]).s; if (!s.includes("^(")) zelfde(toJS(s), H.reken([a, b]), XS, "combi " + s); }

console.log(`\n${ok} controles goed, ${fouten} fout(en)`);
process.exit(fouten ? 1 : 0);
