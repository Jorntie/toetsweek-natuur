// Widgets H10 Functies bewerken: transformatie-lab, asymptoten plaatsen, parameter zoeken, ketting bouwen.
// Gebruikt TW.h10 uit figs-h10.js (grafiek met knippad en curves die bij asymptoten onderbreken).
(function () {
  "use strict";
  const H = TW.h10, nl = TW.nl, fmt = TW.fmt, R = TW.R;
  const mn = (x) => nl(x).replace("-", "−");
  const gelijk = (a, b) => Math.abs(a - b) < 1e-9;

  // Bouwt "x − 3", "x + 2" of "x".
  const binnen = (a) => (a === 0 ? "x" : a > 0 ? `x − ${nl(a)}` : `x + ${nl(-a)}`);
  const plusB = (b) => (b === 0 ? "" : b > 0 ? ` + ${nl(b)}` : ` − ${nl(-b)}`);
  const factor = (c) => (c === 1 ? "" : c === -1 ? "−" : mn(c));

  // Gedeelde terugkoppeling.
  function zetFb(fb, ok, html) { fb.className = "h10-fb " + (ok ? "ok" : "nok"); fb.innerHTML = html; }
  function teller(el, goed, doel) { el.textContent = `${Math.min(goed, doel)} van ${doel} goed`; }

  // ================================================================== 1. Transformatie-lab
  const BASIS = {
    kw: { naam: "f(x) = x^{2}", f: (x) => x * x },
    wo: { naam: "f(x) = √x", f: (x) => (x >= 0 ? Math.sqrt(x) : NaN) },
    ge: { naam: "f(x) = 1/x", f: (x) => (x === 0 ? NaN : 1 / x) },
    ex: { naam: "f(x) = 2^{x}", f: (x) => Math.pow(2, x) }
  };
  const CS = [-3, -2, -1, -0.5, 0.5, 1, 2, 3];
  function labFormule(sl, a, b, c) {
    const i = binnen(a), k = factor(c);
    if (sl === "kw") return `y = ${k}${a === 0 ? "x^{2}" : `(${i})^{2}`}${plusB(b)}`;
    if (sl === "wo") return `y = ${k}${a === 0 ? "√x" : `√(${i})`}${plusB(b)}`;
    if (sl === "ge") return `y = ${mn(c)}/${a === 0 ? "x" : `(${i})`}${plusB(b)}`;
    return `y = ${c === 1 ? "" : c === -1 ? "−" : mn(c) + " · "}2^{${i}}${plusB(b)}`;
  }
  H.labFormule = labFormule;
  const labF = (sl, a, b, c) => (x) => c * BASIS[sl].f(x - a) + b;
  // Twee grafieken zijn gelijk als ze op dezelfde plekken bestaan en daar dezelfde waarde hebben.
  H.zelfdeGrafiek = function (f, g, x0, x1) {
    for (let x = x0; x <= x1 + 1e-9; x += 0.125) {
      const u = f(x), v = g(x), du = isFinite(u), dv = isFinite(v);
      if (du !== dv) return false;
      if (du && Math.abs(u - v) > 1e-6) return false;
    }
    return true;
  };

  TW.widget("h10lab", {
    titel: "Transformatie-lab", icoon: "🎛️",
    uitleg: "Maak de oranje stippelgrafiek na met de schuiven. Met a en b verschuif je de grafiek (translatie (a, b)), met c vermenigvuldig je ten opzichte van de x-as. Lukt het drie keer, dan is het lab afgevinkt.",
    maak(el, api) {
      const DOEL = 3; let goed = 0, sl = "kw", a = 0, b = 0, ci = 5, doel = null, gelukt = false;
      const P = H.plot({ x: [-6, 6], y: [-6, 6], xt: 1, yt: 1, xl: "x", yl: "y", h: 330, xf: (v) => (v % 2 === 0 ? mn(v) : ""), yf: (v) => (v % 2 === 0 ? mn(v) : "") });
      el.innerHTML = `<div class="h10-opd"><span class="h10-lab">Opdracht · <span class="h10-tel"></span></span><p class="h10-basis"></p></div>
        <div class="h10-graf"></div>
        <p class="h10-form h10-mijn"></p>
        <label class="schuif"><span>a: naar rechts (+) of links (−)</span><output class="oa"></output><input class="sa" type="range" min="-5" max="5" step="1" value="0" aria-label="verschuiving a"></label>
        <label class="schuif"><span>b: omhoog (+) of omlaag (−)</span><output class="ob"></output><input class="sb" type="range" min="-5" max="5" step="1" value="0" aria-label="verschuiving b"></label>
        <label class="schuif"><span>c: factor t.o.v. de x-as</span><output class="oc"></output><input class="sc" type="range" min="0" max="7" step="1" value="5" aria-label="factor c"></label>
        <div class="h10-knoppen"><button class="btn primary h10-chk">Controleer</button><button class="btn h10-nw">Andere grafiek</button></div>
        <div class="h10-fb"></div>`;
      const q = (s) => el.querySelector(s), fb = q(".h10-fb");
      function teken() {
        const c = CS[ci], f0 = BASIS[sl].f, va = sl === "ge";
        q(".h10-graf").innerHTML = P.box(P.assen()
          + P.curve(f0, "h10-dun", va ? { va: [0] } : null)
          + P.curve(labF(sl, doel.a, doel.b, doel.c), "h10-doel", va ? { va: [doel.a] } : null)
          + P.curve(labF(sl, a, b, c), "curve", va ? { va: [a] } : null),
        "Basisgrafiek, oranje doelgrafiek en jouw grafiek");
        q(".oa").textContent = mn(a); q(".ob").textContent = mn(b); q(".oc").textContent = mn(c);
        q(".h10-mijn").innerHTML = "Jouw formule: <b>" + fmt(labFormule(sl, a, b, c)) + "</b>";
      }
      function nieuw() {
        sl = R.kies(["kw", "wo", "ge", "ex"]);
        do { doel = { a: R.int(-4, 4), b: R.int(-4, 4), c: R.kies(sl === "ex" ? [-1, -2, 3, 0.5] : [-2, -1, -0.5, 0.5, 2, 3]) }; }
        while ((doel.a === 0 && doel.b === 0) || (sl === "kw" && Math.abs(doel.c) >= 2 && Math.abs(doel.b) > 2));
        a = 0; b = 0; ci = 5; gelukt = false;
        q(".sa").value = 0; q(".sb").value = 0; q(".sc").value = 5;
        q(".h10-basis").innerHTML = `Basisfunctie <b>${fmt(BASIS[sl].naam)}</b> (grijs). Schuif tot jouw grafiek (blauw) precies op de oranje stippelgrafiek ligt.`;
        fb.className = "h10-fb"; fb.innerHTML = ""; q(".h10-chk").disabled = false;
        teller(q(".h10-tel"), goed, DOEL); teken();
      }
      q(".sa").oninput = (e) => { a = +e.target.value; teken(); };
      q(".sb").oninput = (e) => { b = +e.target.value; teken(); };
      q(".sc").oninput = (e) => { ci = +e.target.value; teken(); };
      q(".h10-nw").onclick = nieuw;
      q(".h10-chk").onclick = () => {
        if (gelukt) return;
        const c = CS[ci];
        if (H.zelfdeGrafiek(labF(sl, a, b, c), labF(sl, doel.a, doel.b, doel.c), -6, 6)) {
          gelukt = true; goed++; teller(q(".h10-tel"), goed, DOEL); q(".h10-chk").disabled = true;
          const vorm = `Eerst vermenigvuldig je ${fmt(BASIS[sl].naam)} t.o.v. de x-as met ${mn(c)}, daarna pas je de translatie (${mn(a)}, ${mn(b)}) toe.`;
          zetFb(fb, true, `<b>Precies goed! ✅</b> ${fmt(labFormule(sl, a, b, c))}<br>${vorm}${goed >= DOEL ? "<br>🎉 Drie keer gelukt: het lab is afgevinkt. Oefen gerust door." : ""}`);
          if (goed >= DOEL) api.klaar();
          return;
        }
        const tips = [];
        if (sl === "ex" && b !== doel.b) tips.push(`Kijk naar de horizontale asymptoot: die van de doelgrafiek ligt bij y = ${mn(doel.b)}.`);
        else if (sl !== "ex") {
          if (a !== doel.a) tips.push(sl === "kw" ? "De top ligt nog niet recht boven of onder die van de doelgrafiek: verander a." : sl === "wo" ? "Het beginpunt ligt nog niet bij de goede x: verander a." : "De verticale asymptoot staat nog niet op de goede plek: verander a.");
          if (b !== doel.b) tips.push(sl === "kw" ? "De top ligt nog op de verkeerde hoogte: verander b." : sl === "wo" ? "Het beginpunt ligt op de verkeerde hoogte: verander b." : "De horizontale asymptoot ligt op de verkeerde hoogte: verander b.");
        }
        if (c !== doel.c) tips.push(Math.sign(c) !== Math.sign(doel.c) ? "De grafiek staat nog de verkeerde kant op: c moet een ander teken hebben." : "De vorm is nog te steil of te vlak: verander c.");
        if (sl === "ex" && a !== doel.a && !tips.length) tips.push("Schuif de grafiek nog naar links of rechts: verander a.");
        if (!tips.length) tips.push("Bijna: zoek een stand waarbij de grafieken overal samenvallen.");
        zetFb(fb, false, "<b>Nog niet.</b> " + tips.join(" "));
      };
      nieuw();
    }
  });

  // ================================================================== 2. Asymptoten plaatsen
  function asymOpgave() {
    const t = R.kies(["ge", "ge", "ex", "lg"]);
    const a = R.int(-4, 4), b = R.int(-4, 4);
    if (t === "ge") {
      const c = R.kies([-3, -2, -1, 1, 2, 4]);
      const f = (x) => (x === a ? NaN : b + c / (x - a));
      return { t, f, va: a, ha: b, formule: `y = ${b === 0 ? "" : mn(b) + " + "}${mn(c)}/(${binnen(a)})`,
        stappen: [`De noemer ${binnen(a)} is 0 bij x = ${mn(a)}: daar mag je niet delen, dus de verticale asymptoot is x = ${mn(a)}.`,
          `Voor grote x wordt ${mn(c)}/(${binnen(a)}) bijna 0, dus y nadert ${mn(b)}: horizontale asymptoot y = ${mn(b)}.`] };
    }
    if (t === "ex") {
      const g = R.kies([2, 3, 0.5]), c = R.kies([1, 2, -1, -2]);
      const f = (x) => c * Math.pow(g, x) + b;
      return { t, f, va: null, ha: b, formule: `y = ${c === 1 ? "" : c === -1 ? "−" : mn(c) + " · "}${mn(g)}^{x}${plusB(b)}`,
        stappen: [`Een exponentiële functie bestaat voor alle x: geen verticale asymptoot.`,
          `${mn(g)}^{x} nadert 0 als x ${g > 1 ? "heel negatief" : "heel groot"} wordt. Dan nadert y het getal ${mn(b)}: horizontale asymptoot y = ${mn(b)}.`] };
    }
    const c = R.kies([1, 2, -1]);
    const f = (x) => (x > a ? c * H.log2(x - a) + b : NaN);
    return { t, f, va: a, ha: null, formule: `y = ${c === 1 ? "" : c === -1 ? "−" : mn(c) + " · "}log_{2}(${binnen(a)})${plusB(b)}`,
      stappen: [`In een logaritme moet een positief getal staan: ${binnen(a)} > 0, dus x > ${mn(a)}. Bij x = ${mn(a)} ligt de verticale asymptoot x = ${mn(a)}.`,
        "Een logaritme blijft (langzaam) groeien of dalen zonder grens: geen horizontale asymptoot."] };
  }
  H.asymOpgave = asymOpgave;

  TW.widget("h10asym", {
    titel: "Asymptoten plaatsen", icoon: "📏",
    uitleg: "Je ziet alleen de formule. Sleep de verticale en de horizontale stippellijn naar de plek van de asymptoten, of tik op 'geen' als er zo'n asymptoot niet is. Daarna verschijnt de grafiek. Drie keer goed is afgevinkt.",
    maak(el, api) {
      const DOEL = 3; let goed = 0, op = null, vx = 0, hy = 0, geenV = false, geenH = false, af = false;
      const P = H.plot({ x: [-6, 6], y: [-6, 6], xt: 1, yt: 1, xl: "x", yl: "y", h: 330, xf: (v) => (v % 2 === 0 ? mn(v) : ""), yf: (v) => (v % 2 === 0 ? mn(v) : "") });
      el.innerHTML = `<div class="h10-opd"><span class="h10-lab">Opdracht · <span class="h10-tel"></span></span><p class="h10-form h10-fo"></p></div>
        <div class="h10-graf"></div>
        <p class="h10-lees"></p>
        <div class="h10-knoppen"><button class="btn h10-gv" aria-pressed="false">Geen verticale</button><button class="btn h10-gh" aria-pressed="false">Geen horizontale</button></div>
        <div class="h10-knoppen"><button class="btn primary h10-chk">Controleer</button><button class="btn h10-nw">Nieuwe formule</button></div>
        <div class="h10-fb"></div><ol class="stappen h10-st"></ol>`;
      const q = (s) => el.querySelector(s), fb = q(".h10-fb");
      const lees = () => { q(".h10-lees").innerHTML = `Jouw keuze: <b>${geenV ? "geen verticale" : "x = " + mn(vx)}</b> en <b>${geenH ? "geen horizontale" : "y = " + mn(hy)}</b>`; };
      function teken() {
        const yHand = -5.2, xHand = -5.2;
        let s = P.assen();
        if (af) {
          s += (op.va != null ? P.vert(op.va, "h10-goedlijn") : "") + (op.ha != null ? P.hor(op.ha, "h10-goedlijn") : "")
            + P.curve(op.f, "curve", op.va != null ? { va: [op.va] } : null);
        }
        s += `<g class="${geenV ? "h10-uit" : ""}">${P.lijn(vx, -6, vx, 6, "h10-zet")}<circle cx="${P.X(vx).toFixed(1)}" cy="${P.Y(yHand).toFixed(1)}" r="11" class="greep h10-gv-k"/><circle cx="${P.X(vx).toFixed(1)}" cy="${P.Y(yHand).toFixed(1)}" r="23" class="h10-raak h10-gv-r"/></g>`;
        s += `<g class="${geenH ? "h10-uit" : ""}">${P.lijn(-6, hy, 6, hy, "h10-zet")}<circle cx="${P.X(xHand).toFixed(1)}" cy="${P.Y(hy).toFixed(1)}" r="11" class="greep h10-gh-k"/><circle cx="${P.X(xHand).toFixed(1)}" cy="${P.Y(hy).toFixed(1)}" r="23" class="h10-raak h10-gh-r"/></g>`;
        q(".h10-graf").innerHTML = P.box(s, af ? "Grafiek met de echte asymptoten" : "Assenstelsel met twee versleepbare stippellijnen");
        lees();
        if (af) return;
        const svg = q(".h10-graf svg");
        const lijnen = svg.querySelectorAll("line.h10-zet");
        const kv = svg.querySelector(".h10-gv-k"), kh = svg.querySelector(".h10-gh-k");
        if (!geenV) api.sleep(svg, svg.querySelector(".h10-gv-r"), (x, y, fase) => {
          vx = Math.max(-6, Math.min(6, Math.round(P.ix(x))));
          const px = P.X(vx).toFixed(1);
          lijnen[0].setAttribute("x1", px); lijnen[0].setAttribute("x2", px); kv.setAttribute("cx", px); svg.querySelector(".h10-gv-r").setAttribute("cx", px);
          lees();
        });
        if (!geenH) api.sleep(svg, svg.querySelector(".h10-gh-r"), (x, y, fase) => {
          hy = Math.max(-6, Math.min(6, Math.round(P.iy(y))));
          const py = P.Y(hy).toFixed(1);
          lijnen[1].setAttribute("y1", py); lijnen[1].setAttribute("y2", py); kh.setAttribute("cy", py); svg.querySelector(".h10-gh-r").setAttribute("cy", py);
          lees();
        });
      }
      function knoppen() {
        q(".h10-gv").classList.toggle("aan", geenV); q(".h10-gv").setAttribute("aria-pressed", geenV);
        q(".h10-gh").classList.toggle("aan", geenH); q(".h10-gh").setAttribute("aria-pressed", geenH);
      }
      function nieuw() {
        let o; do { o = asymOpgave(); } while (op && o.formule === op.formule);
        op = o; vx = 5; hy = 5; geenV = false; geenH = false; af = false;
        q(".h10-fo").innerHTML = "<b>" + fmt(op.formule) + "</b>";
        fb.className = "h10-fb"; fb.innerHTML = ""; q(".h10-st").innerHTML = ""; q(".h10-chk").disabled = false;
        teller(q(".h10-tel"), goed, DOEL); knoppen(); teken();
      }
      q(".h10-gv").onclick = () => { if (af) return; geenV = !geenV; knoppen(); teken(); };
      q(".h10-gh").onclick = () => { if (af) return; geenH = !geenH; knoppen(); teken(); };
      q(".h10-nw").onclick = nieuw;
      q(".h10-chk").onclick = () => {
        if (af) return;
        const okV = op.va == null ? geenV : !geenV && vx === op.va, okH = op.ha == null ? geenH : !geenH && hy === op.ha;
        af = true; q(".h10-chk").disabled = true;
        if (okV && okH) { goed++; teller(q(".h10-tel"), goed, DOEL); }
        const juist = `${op.va == null ? "geen verticale asymptoot" : "x = " + mn(op.va)} en ${op.ha == null ? "geen horizontale asymptoot" : "y = " + mn(op.ha)}`;
        zetFb(fb, okV && okH, okV && okH ? `<b>Goed! ✅</b> ${juist}.${goed >= DOEL ? " 🎉 Drie keer goed: afgevinkt." : ""}`
          : `<b>Nog niet.</b> ${!okV ? "De verticale klopt niet. " : ""}${!okH ? "De horizontale klopt niet. " : ""}Juist is: ${juist}. De groene lijnen in de grafiek laten het zien.`);
        q(".h10-st").innerHTML = op.stappen.map((s) => `<li>${fmt(s)}</li>`).join("");
        teken();
        if (goed >= DOEL) api.klaar();
      };
      nieuw();
    }
  });

  // ================================================================== 3. Parameter zoeken
  function paramOpgave() {
    const t = R.kies(["raak", "punt", "breuk", "snij"]);
    if (t === "raak") {
      const q0 = R.kies([1, 4, 9]), w = 2 * Math.sqrt(q0);
      return { t, vorm: (p) => `f(x) = x^{2} ${p < 0 ? "−" : "+"} ${nl(Math.abs(p))}x + ${q0}`, f: (p) => (x) => x * x + p * x + q0,
        vraag: "Kies p zo dat de grafiek de x-as raakt (precies één punt met de x-as gemeen heeft).", x: [-8, 8], y: [-4, 12],
        ok: (p) => p * p === 4 * q0, antw: `p = ${w} of p = −${w}`,
        stappen: [`Raken betekent: x^{2} + px + ${q0} = 0 heeft precies één oplossing, dus de discriminant is 0.`, `D = p^{2} − 4 · 1 · ${q0} = p^{2} − ${4 * q0} = 0`, `p^{2} = ${4 * q0}, dus p = ${w} of p = −${w}.`],
        tip: (p) => { const D = p * p - 4 * q0; return D > 0 ? "De grafiek snijdt de x-as nu twee keer (D > 0)." : "De grafiek komt nu niet aan de x-as (D < 0)."; } };
    }
    if (t === "punt") {
      const p0 = R.kies([-3, -2, 2, 3, 4, 5]), k = R.kies([-1, 1, 2]), yp = p0 * Math.pow(2, k);
      return { t, vorm: (p) => `f(x) = ${mn(p)} · 2^{x}`, f: (p) => (x) => p * Math.pow(2, x), pt: [k, yp],
        vraag: `Kies p zo dat de grafiek door het punt (${mn(k)}, ${mn(yp)}) gaat.`, x: [-4, 4], y: [Math.min(-2, yp - 3), Math.max(4, yp + 3)],
        ok: (p) => p === p0, antw: `p = ${mn(p0)}`,
        stappen: [`Vul het punt in: ${mn(yp)} = p · 2^{${mn(k)}} = p · ${mn(Math.pow(2, k))}`, `p = ${mn(yp)} / ${mn(Math.pow(2, k))} = ${mn(p0)}`],
        tip: (p) => `Met deze p is f(${mn(k)}) = ${mn(p * Math.pow(2, k))} in plaats van ${mn(yp)}.` };
    }
    if (t === "breuk") {
      const p0 = R.kies([-8, -6, -4, -2, 2, 4, 6, 8]), yp = 2 + p0 / 2;
      return { t, vorm: (p) => `f(x) = ${mn(p)}/(x − 1) + 2`, f: (p) => (x) => (x === 1 ? NaN : p / (x - 1) + 2), pt: [3, yp], va: 1,
        vraag: `Kies p zo dat de grafiek door het punt (3, ${mn(yp)}) gaat.`, x: [-6, 8], y: [-6, 10],
        ok: (p) => p === p0, antw: `p = ${mn(p0)}`,
        stappen: [`Vul x = 3 in: f(3) = p/(3 − 1) + 2 = p/2 + 2.`, `p/2 + 2 = ${mn(yp)} geeft p/2 = ${mn(yp - 2)}, dus p = ${mn(p0)}.`],
        tip: (p) => `Met deze p is f(3) = ${mn(p / 2 + 2)} in plaats van ${mn(yp)}.` };
    }
    const m = R.kies([2, 4, 6]), p0 = (m * m) / 4;
    return { t, vorm: (p) => `f(x) = x^{2} ${p < 0 ? "−" : "+"} ${nl(Math.abs(p))}`, f: (p) => (x) => x * x + p, lijn: m,
      vraag: `Kies p zo dat de grafiek de lijn y = ${m}x raakt (precies één snijpunt).`, x: [-4, 8], y: [-4, Math.max(12, (m * m) / 2 + 4)],
      ok: (p) => p === p0, antw: `p = ${p0}`,
      stappen: [`Snijden: x^{2} + p = ${m}x, dus x^{2} − ${m}x + p = 0.`, `Eén snijpunt: D = (−${m})^{2} − 4 · 1 · p = ${m * m} − 4p = 0.`, `p = ${m * m}/4 = ${p0}.`],
      tip: (p) => (m * m - 4 * p > 0 ? "Nu zijn er twee snijpunten: maak p groter." : "Nu zijn er geen snijpunten: maak p kleiner.") };
  }
  H.paramOpgave = paramOpgave;

  TW.widget("h10param", {
    titel: "Zoek de parameter", icoon: "🎚️",
    uitleg: "Een formule met parameter p hoort bij een hele familie grafieken. Schuif p tot de grafiek aan de eis voldoet, controleer en bekijk daarna hoe je het algebraïsch berekent. Drie keer goed is afgevinkt.",
    maak(el, api) {
      const DOEL = 3; let goed = 0, op = null, p = 0, af = false;
      el.innerHTML = `<div class="h10-opd"><span class="h10-lab">Opdracht · <span class="h10-tel"></span></span><p class="h10-vr"></p></div>
        <p class="h10-form h10-fo"></p><div class="h10-graf"></div>
        <label class="schuif"><span>parameter p</span><output class="op"></output><input class="sp" type="range" min="-10" max="10" step="1" value="0" aria-label="parameter p"></label>
        <div class="h10-knoppen"><button class="btn primary h10-chk">Controleer</button><button class="btn h10-nw">Nieuwe opdracht</button></div>
        <div class="h10-fb"></div><ol class="stappen h10-st"></ol>`;
      const q = (s) => el.querySelector(s), fb = q(".h10-fb");
      function teken() {
        const yt = op.y[1] - op.y[0] > 17 ? 2 : 1;
        const P = H.plot({ x: op.x, y: op.y, xt: 1, yt, xl: "x", yl: "y", h: 300, xf: (v) => (v % 2 === 0 ? mn(v) : ""), yf: (v) => (v % (2 * yt) === 0 ? mn(v) : "") });
        let s = P.assen();
        if (op.va != null) s += P.vert(op.va);
        if (op.lijn) s += P.curve((x) => op.lijn * x, "curve4");
        s += P.curve(op.f(p), "curve", op.va != null ? { va: [op.va] } : null);
        if (op.pt) s += P.punt(op.pt[0], op.pt[1], "h10-doelpunt", 7);
        q(".h10-graf").innerHTML = P.box(s, "Grafiek uit de familie bij de gekozen p");
        q(".op").textContent = mn(p);
        q(".h10-fo").innerHTML = "<b>" + fmt(op.vorm(p)) + "</b>";
      }
      function nieuw() {
        let o; do { o = paramOpgave(); } while (op && o.t === op.t);
        op = o; p = 0; af = false; q(".sp").value = 0;
        q(".h10-vr").textContent = op.vraag;
        fb.className = "h10-fb"; fb.innerHTML = ""; q(".h10-st").innerHTML = ""; q(".h10-chk").disabled = false;
        teller(q(".h10-tel"), goed, DOEL); teken();
      }
      q(".sp").oninput = (e) => { p = +e.target.value; teken(); };
      q(".h10-nw").onclick = nieuw;
      q(".h10-chk").onclick = () => {
        if (af) return;
        if (op.ok(p)) {
          af = true; goed++; teller(q(".h10-tel"), goed, DOEL); q(".h10-chk").disabled = true;
          zetFb(fb, true, `<b>Goed! ✅</b> ${fmt(op.antw)}.${goed >= DOEL ? " 🎉 Drie keer goed: afgevinkt." : ""} Zo reken je het uit:`);
          q(".h10-st").innerHTML = op.stappen.map((s) => `<li>${fmt(s)}</li>`).join("");
          if (goed >= DOEL) api.klaar();
        } else {
          zetFb(fb, false, `<b>Nog niet.</b> ${fmt(op.tip(p))} Schuif verder en probeer opnieuw.`);
        }
      };
      nieuw();
    }
  });

  // ================================================================== 4. Bouw de ketting
  // Schakels werken op een uitdrukking e (tekst) met soort k: x, atoom, macht, product, som, breuk.
  const isX = (e) => e.k === "x";
  const haak = (e) => (isX(e) ? e.s : `(${e.s})`);
  const SCHAKEL = {
    m3: { l: "u − 3", f: (u) => u - 3, s: (e) => ({ s: `${e.s} − 3`, k: "som" }) },
    m1: { l: "u − 1", f: (u) => u - 1, s: (e) => ({ s: `${e.s} − 1`, k: "som" }) },
    p1: { l: "u + 1", f: (u) => u + 1, s: (e) => ({ s: `${e.s} + 1`, k: "som" }) },
    p2: { l: "u + 2", f: (u) => u + 2, s: (e) => ({ s: `${e.s} + 2`, k: "som" }) },
    x2: { l: "2u", f: (u) => 2 * u, s: (e) => ({ s: isX(e) ? `2${e.s}` : e.k === "breuk" && e.s.startsWith("1/") ? `2/${e.s.slice(2)}` : e.k === "som" ? `2(${e.s})` : /^[0-9]/.test(e.s) ? `2 · ${e.s}` : `2${e.s}`, k: e.k === "breuk" ? "breuk" : "prod" }) },
    x3: { l: "3u", f: (u) => 3 * u, s: (e) => ({ s: isX(e) ? `3${e.s}` : e.k === "breuk" && e.s.startsWith("1/") ? `3/${e.s.slice(2)}` : e.k === "som" ? `3(${e.s})` : /^[0-9]/.test(e.s) ? `3 · ${e.s}` : `3${e.s}`, k: e.k === "breuk" ? "breuk" : "prod" }) },
    kw: { l: "u^{2}", f: (u) => u * u, s: (e) => ({ s: `${haak(e)}^{2}`, k: "macht" }) },
    ku: { l: "u^{3}", f: (u) => u * u * u, s: (e) => ({ s: `${haak(e)}^{3}`, k: "macht" }) },
    wo: { l: "√u", f: (u) => (u >= 0 ? Math.sqrt(u) : NaN), s: (e) => ({ s: isX(e) ? `√${e.s}` : `√(${e.s})`, k: "atoom" }) },
    inv: { l: "1/u", f: (u) => (u === 0 ? NaN : 1 / u), s: (e) => ({ s: `1/${haak(e)}`, k: "breuk" }) },
    ex: { l: "2^{u}", f: (u) => Math.pow(2, u), s: (e) => ({ s: e.s.includes("^{") ? `2^(${e.s})` : `2^{${e.s}}`, k: "atoom" }) },
    sin: { l: "sin(u)", f: (u) => Math.sin(u), s: (e) => ({ s: `sin(${e.s})`, k: "atoom" }) }
  };
  const KETTINGEN = [
    { k: ["m3", "wo"], extra: ["kw", "p1"] },
    { k: ["x2", "p1", "ku"], extra: ["kw", "x3"] },
    { k: ["kw", "p1", "inv"], extra: ["wo", "p2"] },
    { k: ["p2", "wo", "x3"], extra: ["x2", "kw"] },
    { k: ["x2", "sin"], extra: ["x3", "kw"] },
    { k: ["sin", "x2"], extra: ["x3", "p1"] },
    { k: ["m3", "kw", "p1"], extra: ["p2", "wo"] },
    { k: ["ex", "m3"], extra: ["x2", "m1"] },
    { k: ["m3", "ex"], extra: ["kw", "p1"] },
    { k: ["kw", "p1", "wo"], extra: ["x2", "inv"] },
    { k: ["m1", "inv", "x2"], extra: ["p1", "kw"] }
  ];
  const bouw = (ids, start) => ids.reduce((e, id) => SCHAKEL[id].s(e), start || { s: "x", k: "x" });
  const reken = (ids) => (x) => ids.reduce((u, id) => SCHAKEL[id].f(u), x);
  H.SCHAKEL = SCHAKEL; H.KETTINGEN = KETTINGEN; H.bouw = bouw; H.reken = reken;

  TW.widget("h10ketting", {
    titel: "Bouw de ketting", icoon: "⛓️",
    uitleg: "Een samengestelde functie is een ketting van schakels: de uitkomst van de ene schakel gaat de volgende in. Tik de schakels in de goede volgorde aan zodat de gevraagde formule ontstaat. Let op: er zitten schakels tussen die je niet nodig hebt. Vier kettingen goed is afgevinkt.",
    maak(el, api) {
      const DOEL = 4; let goed = 0, kt = null, keuze = [], tegels = [], af = false, vorige = -1;
      el.innerHTML = `<div class="h10-opd"><span class="h10-lab">Opdracht · <span class="h10-tel"></span></span><p>Bouw <b class="h10-doelf"></b></p></div>
        <div class="h10-ketting" aria-live="polite"></div>
        <p class="h10-form h10-nu"></p>
        <div class="h10-tegels"></div>
        <div class="h10-knoppen"><button class="btn h10-terug">↶ Laatste weg</button><button class="btn h10-nw">Nieuwe ketting</button></div>
        <div class="h10-fb"></div>`;
      const q = (s) => el.querySelector(s), fb = q(".h10-fb");
      function teken() {
        let h = `<span class="h10-x">x</span>`;
        keuze.forEach((id) => { h += `<span class="h10-pijltje">→</span><span class="h10-schakel-t">${fmt(SCHAKEL[id].l)}</span>`; });
        if (!af) h += `<span class="h10-pijltje">→</span><span class="h10-leeg">?</span>`;
        q(".h10-ketting").innerHTML = h;
        q(".h10-nu").innerHTML = keuze.length ? "Nu: <b>y = " + fmt(bouw(keuze).s) + "</b>" : "Nog geen schakels gekozen.";
        q(".h10-tegels").innerHTML = tegels.map((id, i) => `<button class="btn h10-tegel" data-i="${i}" ${af || keuze.length >= kt.k.length ? "disabled" : ""}>${fmt(SCHAKEL[id].l)}</button>`).join("");
        el.querySelectorAll(".h10-tegel").forEach((b) => (b.onclick = () => kies(tegels[+b.dataset.i])));
        q(".h10-terug").disabled = af || !keuze.length;
      }
      function kies(id) {
        if (af || keuze.length >= kt.k.length) return;
        keuze.push(id); teken();
        if (keuze.length === kt.k.length) controleer();
      }
      function controleer() {
        const zelfde = H.zelfdeGrafiek(reken(keuze), reken(kt.k), -4, 6);
        if (zelfde) {
          af = true; goed++; teller(q(".h10-tel"), goed, DOEL);
          const bin = bouw([keuze[0]]).s, rest = keuze.slice(1), buiten = bouw(rest, { s: "u", k: "x" }).s;
          const andere = bouw(keuze).s !== bouw(kt.k).s ? " Jouw ketting ziet er anders uit, maar geeft dezelfde functie." : "";
          zetFb(fb, true, `<b>Goed! ✅</b>${andere}<br>Binnenste functie: <b>u = ${fmt(bin)}</b>. Buitenste functie: <b>y = ${fmt(buiten)}</b>.${goed >= DOEL ? "<br>🎉 Vier kettingen goed: afgevinkt." : ""}`);
          teken();
          if (goed >= DOEL) api.klaar();
        } else {
          zetFb(fb, false, `<b>Nog niet.</b> Jouw ketting geeft y = ${fmt(bouw(keuze).s)}. Begin bij x: wat gebeurt er als eerste met x? Haal schakels weg met ↶ en probeer opnieuw.`);
        }
      }
      function nieuw() {
        let i; do { i = R.int(0, KETTINGEN.length - 1); } while (i === vorige); vorige = i;
        kt = KETTINGEN[i]; keuze = []; af = false;
        tegels = api.shuffle(kt.k.concat(kt.extra));
        q(".h10-doelf").innerHTML = "y = " + fmt(bouw(kt.k).s) + ` <span class="h10-meta">(${kt.k.length} schakels)</span>`;
        fb.className = "h10-fb"; fb.innerHTML = "";
        teller(q(".h10-tel"), goed, DOEL); teken();
      }
      q(".h10-terug").onclick = () => { if (af) return; keuze.pop(); fb.className = "h10-fb"; fb.innerHTML = ""; teken(); };
      q(".h10-nw").onclick = nieuw;
      nieuw();
    }
  });
})();
