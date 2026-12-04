// H11 Differentiëren: interactieve onderdelen. Hulpfuncties uit figs-h11.js (TW.h11).
(function () {
  "use strict";
  const nl = TW.nl, R = TW.R, fmt = TW.fmt;
  const H = TW.h11, mn = H.mn, pol = H.pol;
  const r2 = (x) => mn(R.rond(x, 2));
  const lees = (s) => {
    s = String(s).trim().replace(/\s/g, "").replace(/−/g, "-").replace(",", ".");
    if (s === "") return null;
    const x = Number(s); return isNaN(x) ? null : x;
  };
  // Lijn y = a·x + b, geknipt tot het venster van P (x0..x1, y0..y1).
  function lijnIn(P, a, b, xr, yr, cls, attrs) {
    let xa = xr[0], xb = xr[1];
    if (Math.abs(a) > 1e-9) {
      const xs = [(yr[0] - b) / a, (yr[1] - b) / a].sort((p, q) => p - q);
      xa = Math.max(xa, xs[0]); xb = Math.min(xb, xs[1]);
    }
    if (xb <= xa) return `<line class="${cls}" ${attrs || ""}/>`;
    return `<line x1="${P.X(xa).toFixed(1)}" y1="${P.Y(a * xa + b).toFixed(1)}" x2="${P.X(xb).toFixed(1)}" y2="${P.Y(a * xb + b).toFixed(1)}" class="${cls}" ${attrs || ""}/>`;
  }
  function zetLijn(el, P, a, b, xr, yr) {
    let xa = xr[0], xb = xr[1];
    if (Math.abs(a) > 1e-9) { const xs = [(yr[0] - b) / a, (yr[1] - b) / a].sort((p, q) => p - q); xa = Math.max(xa, xs[0]); xb = Math.min(xb, xs[1]); }
    if (xb <= xa) { el.setAttribute("x1", 0); el.setAttribute("x2", 0); el.setAttribute("y1", 0); el.setAttribute("y2", 0); return; }
    el.setAttribute("x1", P.X(xa).toFixed(1)); el.setAttribute("y1", P.Y(a * xa + b).toFixed(1));
    el.setAttribute("x2", P.X(xb).toFixed(1)); el.setAttribute("y2", P.Y(a * xb + b).toFixed(1));
  }
  const mooi = (x) => { const k = Math.pow(10, Math.floor(Math.log10(x))), m = x / k; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * k; };
  const teller = (n, doel) => `<span class="h11-tel">${n} van ${doel} goed</span>`;

  // ------------------------------------------------------------------ 1. Raaklijn en helling (sleepbaar punt)
  const FUNS = [
    { t: "f(x) = x^{2} − 4x + 5", f: (x) => x * x - 4 * x + 5, d: (x) => 2 * x - 4, dt: "f'(x) = 2x − 4", x: [0, 5], y: [0, 10], xt: 1, yt: 2, dx: [0, 5], doel: [0.5, 1, 1.5, 2, 3, 3.5, 4, 4.5] },
    { t: "f(x) = 0,5x^{3} − 3x^{2} + 4x + 2", f: (x) => 0.5 * x ** 3 - 3 * x * x + 4 * x + 2, d: (x) => 1.5 * x * x - 6 * x + 4, dt: "f'(x) = 1,5x^{2} − 6x + 4", x: [0, 5], y: [-1, 10], xt: 1, yt: 1, dx: [0, 5], doel: [0, 1, 2, 4] },
    { t: "f(x) = 2√x", f: (x) => 2 * Math.sqrt(x), d: (x) => 1 / Math.sqrt(x), dt: "f'(x) = 1/√x", x: [0, 9], y: [0, 7], xt: 1, yt: 1, dx: [0.2, 9], doel: [0.25, 1, 4, 6.25] },
    { t: "f(x) = 8/x", f: (x) => 8 / x, d: (x) => -8 / (x * x), dt: "f'(x) = −8/x^{2}", x: [0, 8], y: [0, 12], xt: 1, yt: 2, dx: [0.7, 8], doel: [1, 2, 4] }
  ];
  H.FUNS = FUNS; // voor tools/h11-reken.js
  TW.widget("h11raaklijn", {
    titel: "Raaklijn en helling", icoon: "📐",
    uitleg: "Sleep over de grafiek (of gebruik de schuif). Je ziet live de raaklijn, de helling f'(x) en de vergelijking van de raaklijn. Doe daarna de opdracht: zet het punt waar de helling een bepaalde waarde heeft.",
    maak(el, api) {
      let F, P, x, s, oplos = [], goed = 0, pogingen = 0; const doel = 3;
      el.innerHTML = `<div class="h11-formule"></div><div class="h11-graf"></div>
        <label class="schuif"><span>x van het punt</span><output class="ox"></output><input class="sx" type="range" step="0.01"></label>
        <div class="uit h11-lees"></div>
        <div class="h11-opd"><span class="h11-lab">Opdracht · <span class="tl"></span></span><p class="h11-vr"></p>
        <button class="btn primary big h11-chk">Controleer</button><div class="h11-fb"></div><div class="h11-na"></div></div>`;
      const q = (k) => el.querySelector(k);
      function lees2() {
        const a = F.d(x), y = F.f(x), b = y - a * x;
        q(".ox").textContent = nl(R.rond(x, 2));
        q(".h11-lees").innerHTML = `x = <b>${r2(x)}</b> · f(x) = <b>${r2(y)}</b><br>helling f'(x) = <b class="h11-groot">${r2(a)}</b><br>raaklijn: <b>${fmt(H.lijn(R.rond(a, 2), R.rond(b, 2)))}</b>`;
        return { a, y, b };
      }
      function zet(nx) {
        x = Math.max(F.dx[0], Math.min(F.dx[1], R.rond(nx, 2)));
        const { a, y, b } = lees2();
        const g = q(".h11-greep"); g.setAttribute("cx", P.X(x).toFixed(1)); g.setAttribute("cy", P.Y(y).toFixed(1));
        zetLijn(q(".h11-rl"), P, a, b, F.x, F.y);
        q(".sx").value = x;
      }
      function teken() {
        P = api.plot({ x: F.x, y: F.y, xt: F.xt, yt: F.yt, xl: "x", yl: "y", h: 250 });
        q(".h11-graf").innerHTML = P.svg(P.assen() + P.fn(F.f, "curve", 240) + lijnIn(P, 0, 0, F.x, F.y, "curve4 h11-rl")
          + P.punt(x, F.f(x), "greep h11-greep", 10)
          + `<rect x="${P.X(F.x[0])}" y="${P.Y(F.y[1])}" width="${(P.X(F.x[1]) - P.X(F.x[0])).toFixed(1)}" height="${(P.Y(F.y[0]) - P.Y(F.y[1])).toFixed(1)}" fill="transparent" class="h11-vang"/>`,
          "Grafiek met een sleepbaar punt en de raaklijn in dat punt");
        q(".h11-formule").innerHTML = fmt(F.t);
        const sx = q(".sx"); sx.min = F.dx[0]; sx.max = F.dx[1];
        const svg = q(".h11-graf svg");
        api.sleep(svg, q(".h11-vang"), (px) => zet(P.ix(px)));
        zet(x);
      }
      q(".sx").oninput = (e) => zet(+e.target.value);
      function opdracht() {
        const vorige = F; let x0;
        do { F = R.kies(FUNS); x0 = R.kies(F.doel); } while (F === vorige && FUNS.length > 1 && Math.random() < 0.6);
        s = R.rond(F.d(x0), 6);
        // alle oplossingen van f'(x) = s in het sleepbereik (raster + verfijnen)
        oplos = []; const N = 4000, g = (t) => F.d(t) - s;
        for (let i = 0; i <= N; i++) {
          const t = F.dx[0] + ((F.dx[1] - F.dx[0]) * i) / N;
          if (Math.abs(g(t)) < 1e-9 || (i < N && g(t) * g(t + (F.dx[1] - F.dx[0]) / N) < 0)) oplos.push(t);
        }
        if (!oplos.some((t) => Math.abs(t - x0) < 0.01)) oplos.push(x0);
        oplos = oplos.filter((t, i, a) => i === 0 || t - a[i - 1] > 0.01);
        x = R.rond((F.dx[0] + F.dx[1]) / 2 + (x0 < (F.dx[0] + F.dx[1]) / 2 ? 1 : -1) * (F.dx[1] - F.dx[0]) / 4, 1);
        pogingen = 0; teken();
        q(".tl").innerHTML = teller(goed, doel);
        q(".h11-vr").innerHTML = `Zet het punt op de plek waar de helling van de grafiek <b>${mn(s)}</b> is.`;
        q(".h11-fb").className = "h11-fb"; q(".h11-fb").textContent = ""; q(".h11-na").innerHTML = "";
        q(".h11-chk").style.display = "";
      }
      q(".h11-chk").onclick = () => {
        const a = F.d(x), fb = q(".h11-fb");
        const ok = Math.abs(a - s) <= Math.max(0.05, 0.03 * Math.abs(s)) || oplos.some((t) => Math.abs(t - x) <= 0.08);
        pogingen++;
        const uitleg = `Algebraïsch: ${fmt(F.dt)}. Los ${fmt(F.dt.replace(/^f'\(x\) = /, "") + " = " + mn(s))} op: x = ${oplos.map((t) => nl(R.rond(t, 2))).join(" of x = ")}.`;
        if (ok) {
          goed++; fb.className = "h11-fb ok";
          fb.innerHTML = `<b>Goed!</b> Bij x = ${r2(x)} is de helling ${r2(a)}. ${uitleg}`;
          q(".tl").innerHTML = teller(goed, doel); q(".h11-chk").style.display = "none";
          q(".h11-na").innerHTML = `${goed >= doel ? `<div class="h11-fb ok">${doel} keer goed: dit onderdeel is afgevinkt. Oefen gerust verder.</div>` : ""}<button class="btn primary big h11-nw">Nieuwe opdracht</button>`;
          q(".h11-nw").onclick = opdracht;
          if (goed >= doel) api.klaar();
        } else {
          fb.className = "h11-fb nok";
          const tip = a > s ? "De helling is hier te groot: zoek een plek waar de grafiek minder steil omhoog (of steiler omlaag) gaat." : "De helling is hier te klein: zoek een plek waar de grafiek steiler omhoog (of minder steil omlaag) gaat.";
          fb.innerHTML = `<b>Nog niet.</b> Hier is de helling ${r2(a)}. ${tip}${pogingen >= 2 ? `<br>${uitleg}` : ""}`;
        }
      };
      opdracht();
    }
  });

  // ------------------------------------------------------------------ 2. Kettingregel-stappenbouwer
  const lin = (a, b) => pol([[a, 1], [b, 0]]);
  const kw = (b) => pol([[1, 2], [b, 0]]);
  const macht = (basis, n) => (n === 1 ? `(${basis})` : `(${basis})^{${n}}`);
  const coef = (c) => (c === 1 ? "" : c === -1 ? "−" : mn(c));
  const pw = (b, e) => (e === 1 ? b : `${b}^{${e}}`);
  function kettingOpgave() {
    const type = R.kies(["lin", "lin", "wortel", "breuk", "kwad"]);
    for (;;) {
      if (type === "lin") {
        const a = R.kies([2, 3, 4, 5, -2, -3]), b = R.kies([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), n = R.kies([3, 4, 5]), p = R.kies([0, 1, -1]);
        const v = lin(a, b), w = Math.abs(a * n * Math.pow(a * p + b, n - 1));
        if (w > 5000 || a * p + b === 0) continue;
        return {
          f: `f(x) = ${macht(v, n)}`, x: (t) => Math.pow(a * t + b, n), p,
          stap: [
            { vr: "Wat is de binnenste functie v?", op: [`v = ${v}`, `v = x^{${n}}`, `v = ${pol([[a, 1]])}`], fout: ["Dit is de buitenste bewerking (tot de macht " + n + "), niet wat er binnen de haakjes staat.", "De hele uitdrukking binnen de haakjes is de binnenste functie, dus ook " + mn(b) + "."] },
            { vr: "Wat is de afgeleide van de buitenste functie y = v^{" + n + "} naar v?", op: [`${n}v^{${n - 1}}`, `${n}v^{${n}}`, `v^{${n - 1}}`], fout: ["De exponent moet 1 lager worden.", "De oude exponent " + n + " komt als factor naar voren."] },
            { vr: "Wat is de afgeleide van de binnenste functie v = " + v + "?", op: [mn(a), "1", `${pol([[a, 1]])}`], fout: ["De afgeleide van " + pol([[a, 1]]) + " is " + mn(a) + ", niet 1.", "De afgeleide van " + pol([[a, 1]]) + " is het getal " + mn(a) + "; de x valt weg."] },
            { vr: "Dus f'(x) =", op: [`${coef(n * a)}${macht(v, n - 1)}`, `${n}${macht(v, n - 1)}`, `${coef(n * a)}${macht(v, n)}`, `${coef(n * a)}x${macht(v, n - 1)}`], fout: ["Je bent de binnenste afgeleide " + mn(a) + " vergeten.", "De exponent moet 1 lager worden.", "De afgeleide van " + v + " is " + mn(a) + ", zonder x."] }
          ],
          getal: n * a * Math.pow(a * p + b, n - 1),
          stappen: [`f'(x) = ${n} · ${mn(a)} · ${macht(v, n - 1)} = ${coef(n * a)}${macht(v, n - 1)}`, `f'(${mn(p)}) = ${mn(n * a)} · (${mn(a * p + b)})^{${n - 1}} = ${mn(n * a * Math.pow(a * p + b, n - 1))}`]
        };
      }
      if (type === "wortel") {
        const a = R.kies([2, 4, 6, 8]), sq = R.int(1, 5), p = R.int(0, 3), b = sq * sq - a * p;
        if (b === 0 || Math.abs(b) > 20) continue;
        const v = lin(a, b), h = a / 2;
        return {
          f: `f(x) = √(${v})`, x: (t) => Math.sqrt(a * t + b), p,
          stap: [
            { vr: "Wat is de binnenste functie v?", op: [`v = ${v}`, "v = √x", `v = ${pol([[a, 1]])}`], fout: ["√ is de buitenste bewerking. Wat staat er onder het wortelteken?", "Alles onder het wortelteken hoort bij v, dus ook " + mn(b) + "."] },
            { vr: "Wat is de afgeleide van de buitenste functie y = √v = v^{0,5} naar v?", op: ["1/(2√v)", "0,5√v", "1/√v", "2√v"], fout: ["De exponent 0,5 moet 1 lager worden: v^{−0,5}, dat is 1/√v, met factor 0,5.", "De factor 0,5 ontbreekt: 0,5v^{−0,5} = 1/(2√v).", "Exponent naar voren (0,5) en 1 lager (−0,5): 0,5v^{−0,5} = 1/(2√v)."] },
            { vr: "Wat is de afgeleide van de binnenste functie v = " + v + "?", op: [mn(a), "1", `${pol([[a, 1]])}`], fout: ["De afgeleide van " + pol([[a, 1]]) + " is " + mn(a) + ".", "De x valt weg: de afgeleide is " + mn(a) + "."] },
            { vr: "Dus f'(x) =", op: [`${h === 1 ? "1" : nl(h)}/√(${v})`, `1/(2√(${v}))`, `${nl(a)}/√(${v})`, `${coef(h)}√(${v})`], fout: ["Je bent de binnenste afgeleide " + a + " vergeten.", "Je bent de 2 uit 1/(2√v) vergeten: " + a + "/(2√v) = " + nl(h) + "/√v.", "De wortel moet in de noemer: de exponent wordt −0,5."] }
          ],
          getal: h / sq, tol: 0.006,
          stappen: [`f'(x) = 1/(2√(${v})) · ${a} = ${nl(h)}/√(${v})`, `f'(${p}) = ${nl(h)}/√${sq * sq} = ${nl(h)}/${sq} = ${nl(R.rond(h / sq, 4))}`]
        };
      }
      if (type === "breuk") {
        const c = R.int(1, 6), b = R.int(1, 5), p = R.kies([1, 2, -1]), val = -2 * c * p / Math.pow(p * p + b, 2);
        if (Math.abs(val) < 0.1) continue;
        const v = kw(b);
        return {
          f: `f(x) = ${c}/(${v})`, x: (t) => c / (t * t + b), p,
          stap: [
            { vr: "Wat is de binnenste functie v?", op: [`v = ${v}`, `v = ${c}/x`, "v = x^{2}"], fout: ["De breuk " + c + "/… is de buitenste bewerking. Wat staat er in de noemer?", "De hele noemer is v, dus ook + " + b + "."] },
            { vr: `Schrijf y = ${c}/v = ${c}v^{−1}. Wat is dy/dv?`, op: [`−${c}/v^{2}`, `${c}/v^{2}`, `−${c}/v`, `${coef(c)}v^{−2}`], fout: ["Let op het teken: −1 komt als factor naar voren.", "De exponent −1 wordt −2, dus v^{2} in de noemer.", "Exponent naar voren geeft een minteken: " + c + " · −1 = −" + c + "."] },
            { vr: "Wat is de afgeleide van de binnenste functie v = " + v + "?", op: ["2x", "x^{2}", "2x + " + b, "2"], fout: ["Dat is v zelf zonder getal, niet de afgeleide.", "Het getal " + b + " valt weg bij differentiëren.", "De afgeleide van x^{2} is 2x, niet 2."] },
            { vr: "Dus f'(x) =", op: [`−${2 * c}x/(${v})^{2}`, `−${c}/(${v})^{2}`, `−${2 * c}x/(${v})`, `${2 * c}x/(${v})^{2}`], fout: ["Je bent de binnenste afgeleide 2x vergeten.", "De noemer moet gekwadrateerd: v^{−2}.", "Het minteken uit de exponent −1 ontbreekt."] }
          ],
          getal: val, tol: 0.006,
          stappen: [`f'(x) = −${c}/(${v})^{2} · 2x = −${2 * c}x/(${v})^{2}`, `f'(${mn(p)}) = −${2 * c} · ${mn(p)} / ${p * p + b}^{2} = ${mn(R.rond(val, 4))}`]
        };
      }
      // kwad: (x² + b)^n
      const b = R.kies([-4, -3, -2, -1, 1, 2, 3, 4]), n = R.kies([2, 3]), p = R.kies([1, 2, -1]), val = 2 * n * p * Math.pow(p * p + b, n - 1);
      if (Math.abs(val) > 2000) continue;
      const v = kw(b);
      return {
        f: `f(x) = ${macht(v, n)}`, x: (t) => Math.pow(t * t + b, n), p,
        stap: [
          { vr: "Wat is de binnenste functie v?", op: [`v = ${v}`, "v = x^{2}", `v = ${macht(v, n)}`], fout: ["Alles binnen de haakjes hoort bij v, dus ook " + mn(b) + ".", "Dat is de hele functie. De binnenste functie is alleen wat binnen de haakjes staat."] },
          { vr: `Wat is dy/dv van y = v^{${n}}?`, op: [`${n}${pw("v", n - 1)}`, `${n}v^{${n}}`, pw("v", n - 1)], fout: ["De exponent moet 1 lager.", "De exponent " + n + " komt als factor naar voren."] },
          { vr: "Wat is de afgeleide van de binnenste functie v = " + v + "?", op: ["2x", "x^{2}", "2x " + H.pm(b)], fout: ["Dat is de functie zelf, niet de afgeleide.", "Het losse getal valt weg bij differentiëren."] },
          { vr: "Dus f'(x) =", op: [`${2 * n}x${macht(v, n - 1)}`, `${n}${macht(v, n - 1)}`, `${n}${pw("(2x)", n - 1)}`, `${2 * n}x${macht(v, n)}`], fout: ["Je bent de binnenste afgeleide 2x vergeten.", "Je moet niet eerst binnen differentiëren en dan de macht nemen: het is buitenste afgeleide (met v erin) keer 2x.", "De exponent moet 1 lager."] }
        ],
        getal: val,
        stappen: [`f'(x) = ${n}${macht(v, n - 1)} · 2x = ${2 * n}x${macht(v, n - 1)}`, `f'(${mn(p)}) = ${2 * n} · ${mn(p)} · ${pw("(" + mn(p * p + b) + ")", n - 1)} = ${mn(val)}`]
      };
    }
  }
  TW.kettingOpgave = kettingOpgave; // voor tools/h11-reken.js
  TW.widget("h11ketting", {
    titel: "Kettingregel stap voor stap", icoon: "⛓️",
    uitleg: "Bouw de afgeleide in vier stappen op: binnenste functie, afgeleide van de buitenste, afgeleide van de binnenste, en samen vermenigvuldigen. Reken daarna de helling in één punt uit. Drie functies goed is afgevinkt.",
    maak(el, api) {
      let O, stap, goed = 0; const doel = 3;
      el.innerHTML = `<div class="h11-opd"><span class="h11-lab">Functie · <span class="tl"></span></span><div class="h11-formule h11-f"></div><div class="h11-stappen"></div></div>`;
      const q = (k) => el.querySelector(k);
      function nieuw() {
        O = kettingOpgave(); stap = 0;
        q(".tl").innerHTML = teller(goed, doel);
        q(".h11-f").innerHTML = fmt(O.f);
        q(".h11-stappen").innerHTML = "";
        toonStap();
      }
      function toonStap() {
        const box = document.createElement("div"); box.className = "h11-stap";
        if (stap < O.stap.length) {
          const S = O.stap[stap], ops = api.shuffle(S.op.map((t, i) => ({ t, i })));
          box.innerHTML = `<p class="h11-vr"><b>Stap ${stap + 1}.</b> ${fmt(S.vr)}</p><div class="h11-kz">${ops.map((o) => `<button class="btn" data-i="${o.i}">${fmt(o.t)}</button>`).join("")}</div><div class="h11-fb"></div>`;
          q(".h11-stappen").appendChild(box);
          const fb = box.querySelector(".h11-fb");
          box.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => {
            const i = +b.dataset.i;
            if (i === 0) {
              box.querySelectorAll("[data-i]").forEach((k) => (k.disabled = true)); b.classList.add("good");
              fb.className = "h11-fb ok"; fb.innerHTML = "<b>Goed.</b>";
              stap++; toonStap();
            } else {
              b.classList.add("bad"); b.disabled = true;
              fb.className = "h11-fb nok"; fb.innerHTML = `<b>Nog niet.</b> ${fmt(S.fout[i - 1] || "Probeer een ander antwoord.")}`;
            }
          }));
        } else {
          box.innerHTML = `<p class="h11-vr"><b>Stap 5.</b> Bereken f'(${mn(O.p)}).${O.tol ? " Rond af op twee decimalen." : ""}</p>
            <div class="h11-veld"><input inputmode="decimal" autocomplete="off" placeholder="…" aria-label="f'(${mn(O.p)})"><button class="btn primary h11-chk">Controleer</button></div><div class="h11-fb"></div><div class="h11-na"></div>`;
          q(".h11-stappen").appendChild(box);
          const inp = box.querySelector("input"), fb = box.querySelector(".h11-fb"); let pog = 0;
          box.querySelector(".h11-chk").onclick = () => {
            const w = lees(inp.value);
            if (w == null) { fb.className = "h11-fb nok"; fb.textContent = "Vul een getal in (met een komma of punt)."; return; }
            const tol = O.tol || Math.max(0.005, Math.abs(O.getal) * 0.01);
            const ok = Math.abs(w - O.getal) <= tol + 1e-9; pog++;
            if (!ok && pog < 2) { fb.className = "h11-fb nok"; fb.innerHTML = "<b>Nog niet.</b> Vul x = " + mn(O.p) + " in de afgeleide in, niet in f(x). Probeer het nog een keer."; return; }
            inp.disabled = true; box.querySelector(".h11-chk").remove();
            if (ok) goed++;
            q(".tl").innerHTML = teller(goed, doel);
            fb.className = "h11-fb " + (ok ? "ok" : "nok");
            fb.innerHTML = (ok ? "<b>Goed!</b>" : `<b>Helaas.</b> Het antwoord is ${mn(R.rond(O.getal, 4))}.`) + `<ol class="h11-uitw">${O.stappen.map((s) => `<li>${fmt(s)}</li>`).join("")}</ol>`;
            box.querySelector(".h11-na").innerHTML = `${goed >= doel ? `<div class="h11-fb ok">${doel} functies goed: afgevinkt. Ga gerust door.</div>` : ""}<button class="btn primary big h11-nw">Nieuwe functie</button>`;
            box.querySelector(".h11-nw").onclick = nieuw;
            if (goed >= doel) api.klaar();
          };
        }
      }
      nieuw();
    }
  });

  // ------------------------------------------------------------------ 3. Welke f' hoort bij f (en andersom)?
  function welkeOpgave() {
    const k = R.kies([1, -1]);
    let fA, dA;
    if (Math.random() < 0.7) {
      const p = R.int(0, 2), q = R.int(p + 2, 4);
      dA = (x) => k * (x - p) * (x - q);
      fA = (x) => k * (x ** 3 / 3 - (p + q) * x * x / 2 + p * q * x);
      return { f: fA, d: dA, toppen: [p, q] };
    }
    const p = R.int(1, 3);
    dA = (x) => k * (x - p); fA = (x) => k * (x - p) * (x - p) / 2;
    return { f: fA, d: dA, toppen: [p] };
  }
  const bereik = (g) => {
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i <= 60; i++) { const y = g(-1 + i / 10); lo = Math.min(lo, y); hi = Math.max(hi, y); }
    const sp = Math.max(hi - lo, 1e-6);
    return [Math.min(lo - 0.08 * sp, -0.12 * sp), Math.max(hi + 0.08 * sp, 0.12 * sp)];
  };
  function mini(api, g, groot, extra) {
    const y = bereik(g);
    const P = api.plot(groot ? { x: [-1, 5], y, xt: 1, yt: (y[1] - y[0]) / 4, yf: () => "", h: 190, ml: 18 }
      : { x: [-1, 5], y, xt: 1, yt: (y[1] - y[0]) / 4, yf: () => "", w: 160, h: 112, ml: 8, mr: 6, mt: 6, mb: 20 });
    return P.svg(P.assen() + P.fn(g, groot ? "curve" : "curve4", 120) + (extra ? extra(P, y) : ""), "grafiek");
  }
  TW.widget("h11welkeaf", {
    titel: "Welke hellinggrafiek hoort erbij?", icoon: "🔍",
    uitleg: "Je ziet één grafiek en vier kandidaten. Kies de juiste: soms zoek je de grafiek van f' bij f, soms de grafiek van f bij f'. Let op waar f stijgt, daalt en een top heeft. Vier keer goed is afgevinkt.",
    maak(el, api) {
      let goed = 0; const doel = 4;
      el.innerHTML = `<div class="h11-opd"><span class="h11-lab">Opdracht · <span class="tl"></span></span><p class="h11-vr"></p><div class="h11-hoofd"></div><div class="h11-opties"></div><div class="h11-fb"></div><div class="h11-na"></div></div>`;
      const q = (k) => el.querySelector(k);
      function nieuw() {
        const O = welkeOpgave(), omg = Math.random() < 0.35, sh = R.kies([1, -1]);
        const toon = omg ? O.d : O.f;
        const kand = omg
          ? [{ g: O.f, w: "goed" }, { g: (x) => -O.f(x), w: "teken" }, { g: (x) => O.f(x - sh), w: "schuif" }, { g: O.d, w: "zelf" }]
          : [{ g: O.d, w: "goed" }, { g: (x) => -O.d(x), w: "teken" }, { g: (x) => O.d(x - sh), w: "schuif" }, { g: O.f, w: "zelf" }];
        const FB = omg ? {
          teken: "Deze grafiek daalt waar f' positief is. Waar f' boven de x-as ligt, moet f stijgen.",
          schuif: "De toppen van deze grafiek liggen niet recht boven de nulpunten van f'. Een top van f hoort bij een nulpunt van f' met tekenwisseling.",
          zelf: "Dit is de grafiek van f' zelf. De grafiek van f heeft een andere vorm: waar f' een nulpunt heeft, heeft f een top."
        } : {
          teken: "Deze grafiek ligt boven de x-as waar f daalt. Het teken is precies omgedraaid.",
          schuif: "De nulpunten van deze grafiek liggen niet recht onder de toppen van f.",
          zelf: "Dit is de grafiek van f zelf. f' is de hellinggrafiek: die heeft bij een top van f een nulpunt."
        };
        q(".tl").innerHTML = teller(goed, doel);
        q(".h11-vr").innerHTML = omg ? "Hieronder staat de grafiek van <b>f'</b>. Welke grafiek kan de grafiek van <b>f</b> zijn?" : "Hieronder staat de grafiek van <b>f</b>. Welke grafiek is de grafiek van <b>f'</b>?";
        q(".h11-hoofd").innerHTML = mini(api, toon, true);
        const lijst = api.shuffle(kand);
        q(".h11-opties").innerHTML = lijst.map((c, i) => `<button class="h11-optie" data-i="${i}" aria-label="Kandidaat ${"ABCD"[i]}"><span class="h11-letter">${"ABCD"[i]}</span>${mini(api, c.g, false)}</button>`).join("");
        q(".h11-fb").className = "h11-fb"; q(".h11-fb").textContent = ""; q(".h11-na").innerHTML = "";
        let eerste = true;
        q(".h11-opties").querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => {
          const c = lijst[+b.dataset.i], fb = q(".h11-fb");
          if (c.w === "goed") {
            q(".h11-opties").querySelectorAll("[data-i]").forEach((k) => (k.disabled = true)); b.classList.add("goed");
            if (eerste) goed++;
            q(".tl").innerHTML = teller(goed, doel);
            const t = O.toppen.map((v) => nl(v)).join(" en x = ");
            fb.className = "h11-fb ok";
            fb.innerHTML = `<b>${eerste ? "Goed!" : "Gevonden."}</b> f heeft een top bij x = ${t}; daar is f' gelijk aan 0 en wisselt f' van teken. Waar f stijgt, ligt f' boven de x-as.${eerste ? "" : " (Telt niet mee: niet in één keer goed.)"}`;
            q(".h11-hoofd").innerHTML = mini(api, toon, true, (P, y) => O.toppen.map((v) => P.lijn(v, y[0], v, y[1], "stip")).join(""));
            q(".h11-na").innerHTML = `${goed >= doel ? `<div class="h11-fb ok">${doel} keer in één keer goed: afgevinkt.</div>` : ""}<button class="btn primary big h11-nw">Volgende</button>`;
            q(".h11-nw").onclick = nieuw;
            if (goed >= doel) api.klaar();
          } else {
            eerste = false; b.classList.add("fout"); b.disabled = true;
            fb.className = "h11-fb nok"; fb.innerHTML = `<b>Nog niet.</b> ${FB[c.w]}`;
          }
        }));
      }
      nieuw();
    }
  });

  // ------------------------------------------------------------------ 4. Optimaliseren: doos of hek
  TW.widget("h11optimaal", {
    titel: "Zoek het maximum", icoon: "📦",
    uitleg: "Schuif x en kijk hoe de inhoud of oppervlakte verandert. Zoek eerst met de schuif waar het maximum ligt. Bereken het daarna exact met de afgeleide en vul je antwoord in.",
    maak(el, api) {
      let C, x, goed = 0; const doel = 2;
      el.innerHTML = `<div class="h11-formule h11-cf"></div><div class="h11-teken"></div><div class="h11-graf"></div>
        <label class="schuif"><span>x</span><output class="ox"></output><input class="sx" type="range" step="0.1"></label><div class="uit h11-lees"></div>
        <div class="h11-opd"><span class="h11-lab">Opdracht · <span class="tl"></span></span><p class="h11-vr"></p>
        <label class="h11-veld"><span class="l1"></span><input data-i="0" inputmode="decimal" autocomplete="off" placeholder="…"></label>
        <label class="h11-veld"><span class="l2"></span><input data-i="1" inputmode="decimal" autocomplete="off" placeholder="…"></label>
        <button class="btn primary big h11-chk">Controleer</button><div class="h11-fb"></div><div class="h11-na"></div></div>`;
      const q = (k) => el.querySelector(k);
      function plaatje() {
        if (C.soort === "doos") {
          const z = 130, c = (x / C.a) * z, x0 = 20, y0 = 8;
          const hk = (px, py) => `<rect x="${(px).toFixed(1)}" y="${(py).toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}" class="vlak2"/>`;
          return `<svg class="fig" viewBox="0 0 340 150" role="img" aria-label="Karton met geknipte hoeken van x bij x"><rect x="${x0}" y="${y0}" width="${z}" height="${z}" class="cel"/>${hk(x0, y0)}${hk(x0 + z - c, y0)}${hk(x0, y0 + z - c)}${hk(x0 + z - c, y0 + z - c)}<rect x="${(x0 + c).toFixed(1)}" y="${(y0 + c).toFixed(1)}" width="${Math.max(0, z - 2 * c).toFixed(1)}" height="${Math.max(0, z - 2 * c).toFixed(1)}" class="stip"/>
            <text x="175" y="40" class="k">karton ${C.a} bij ${C.a} cm</text><text x="175" y="62" class="k">hoekjes x = ${nl(x)} cm</text><text x="175" y="84" class="k">bodem ${nl(R.rond(C.a - 2 * x, 1))} bij ${nl(R.rond(C.a - 2 * x, 1))} cm</text><text x="175" y="106" class="k">hoogte ${nl(x)} cm</text></svg>`;
        }
        const L = C.a, w = 220, sc = w / (L / 2), hx = x * sc * 0.5, bx = (L - 2 * x) * sc * 0.5;
        const x0 = 170 - bx / 2;
        return `<svg class="fig" viewBox="0 0 340 150" role="img" aria-label="Rechthoek tegen een muur met hek van ${L} meter"><line x1="20" y1="20" x2="320" y2="20" class="s" style="stroke-width:5"/><text x="170" y="14" text-anchor="middle" class="k b">muur</text>
          <rect x="${x0.toFixed(1)}" y="20" width="${bx.toFixed(1)}" height="${hx.toFixed(1)}" class="vlak"/><path d="M${x0.toFixed(1)} 20 L${x0.toFixed(1)} ${(20 + hx).toFixed(1)} L${(x0 + bx).toFixed(1)} ${(20 + hx).toFixed(1)} L${(x0 + bx).toFixed(1)} 20" class="curve4"/>
          <text x="${(x0 - 6).toFixed(1)}" y="${(20 + hx / 2 + 4).toFixed(1)}" text-anchor="end" class="k b">x</text><text x="170" y="${(20 + hx + 15).toFixed(1)}" text-anchor="middle" class="k b">${nl(R.rond(L - 2 * x, 1))} m</text></svg>`;
      }
      function teken() {
        const yt = mooi(C.mx / 4), ymax = Math.ceil((C.mx * 1.1) / yt) * yt;
        const P = api.plot({ x: [0, C.a / 2], y: [0, ymax], xt: mooi(C.a / 2 / 7), yt, xl: "x", yl: C.soort === "doos" ? "V (cm³)" : "A (m²)", h: 210, ml: 46, mt: 26 });
        q(".h11-graf").innerHTML = P.svg(P.assen() + P.fn(C.f, "curve", 160) + P.lijn(x, 0, x, C.f(x), "stip") + P.punt(x, C.f(x), "greep", 7), "Grafiek van de inhoud of oppervlakte als functie van x");
        q(".h11-teken").innerHTML = plaatje();
        q(".ox").textContent = nl(x);
        q(".h11-lees").innerHTML = `${C.soort === "doos" ? "inhoud V" : "oppervlakte A"} = <b class="h11-groot">${nl(R.rond(C.f(x), 1))}</b> ${C.soort === "doos" ? "cm³" : "m²"}`;
      }
      q(".sx").oninput = (e) => { x = R.rond(+e.target.value, 1); teken(); };
      function nieuw() {
        if (Math.random() < 0.55) {
          const a = R.kies([12, 18, 24, 30, 36]);
          C = { soort: "doos", a, f: (t) => t * (a - 2 * t) ** 2, xo: a / 6, mx: (2 * a ** 3) / 27, ymax: Math.ceil(((2 * a ** 3) / 27) * 1.15 / 10) * 10 };
          q(".h11-cf").innerHTML = fmt(`V = x(${a} − 2x)^{2} = ${pol([[4, 3], [-4 * a, 2], [a * a, 1]])}`);
          q(".h11-vr").innerHTML = `Uit een vierkant karton van ${a} bij ${a} cm knip je in elke hoek een vierkantje van x bij x cm en vouw je een open doos. Bereken <b>exact</b> voor welke x de inhoud maximaal is en hoe groot die maximale inhoud is.`;
          q(".l1").textContent = "x (cm)"; q(".l2").textContent = "maximale inhoud (cm³)";
          C.stappen = [`V = x(${a} − 2x)^{2} = ${pol([[4, 3], [-4 * a, 2], [a * a, 1]])} (haakjes uitwerken, dan kun je per term differentiëren)`,
            `V' = ${pol([[12, 2], [-8 * a, 1], [a * a, 0]])} = 0`, `Delen door 4: ${pol([[3, 2], [-2 * a, 1], [a * a / 4, 0]])} = 0, dus (x − ${a / 2})(3x − ${a / 2}) = 0`,
            `x = ${a / 2} (dan is de bodem 0: inhoud 0, minimum) of x = ${nl(a / 6)}`, `V(${nl(a / 6)}) = ${nl(a / 6)} · ${nl(a - a / 3)}^{2} = ${nl((2 * a ** 3) / 27)} cm³; de grafiek laat zien dat dit een maximum is.`];
        } else {
          const L = R.kies([20, 40, 60, 80, 100, 120]);
          C = { soort: "hek", a: L, f: (t) => t * (L - 2 * t), xo: L / 4, mx: L * L / 8, ymax: Math.ceil((L * L / 8) * 1.15 / 10) * 10 };
          q(".h11-cf").innerHTML = fmt(`A = x(${L} − 2x) = ${pol([[-2, 2], [L, 1]])}`);
          q(".h11-vr").innerHTML = `Met ${L} meter hek zet je tegen een lange muur een rechthoekig stuk grond af (drie zijden hek). Bereken <b>exact</b> voor welke x de oppervlakte maximaal is en hoe groot die is.`;
          q(".l1").textContent = "x (m)"; q(".l2").textContent = "maximale oppervlakte (m²)";
          C.stappen = [`A = x(${L} − 2x) = ${pol([[-2, 2], [L, 1]])}`, `A' = ${pol([[-4, 1], [L, 0]])} = 0, dus x = ${nl(L / 4)}`,
            `De grafiek is een bergparabool, dus dit is een maximum.`, `A(${nl(L / 4)}) = ${nl(L / 4)} · ${nl(L / 2)} = ${nl(L * L / 8)} m²`];
        }
        x = R.rond(C.a / 12, 1); const sx = q(".sx"); sx.min = 0; sx.max = C.a / 2; sx.value = x;
        q(".tl").innerHTML = teller(goed, doel);
        el.querySelectorAll("input[data-i]").forEach((i) => { i.value = ""; i.disabled = false; i.classList.remove("goed", "fout"); });
        q(".h11-fb").className = "h11-fb"; q(".h11-fb").textContent = ""; q(".h11-na").innerHTML = ""; q(".h11-chk").style.display = "";
        teken();
      }
      q(".h11-chk").onclick = () => {
        const inv = [...el.querySelectorAll("input[data-i]")], w = inv.map((i) => lees(i.value)), fb = q(".h11-fb");
        if (w.some((v) => v == null)) { fb.className = "h11-fb nok"; fb.textContent = "Vul eerst beide vakjes in."; return; }
        const ok = [Math.abs(w[0] - C.xo) <= 0.051, Math.abs(w[1] - C.mx) <= Math.max(0.5, C.mx * 0.005)];
        inv.forEach((i, k) => { i.classList.add(ok[k] ? "goed" : "fout"); i.disabled = true; });
        const alles = ok[0] && ok[1]; if (alles) goed++;
        q(".tl").innerHTML = teller(goed, doel); q(".h11-chk").style.display = "none";
        fb.className = "h11-fb " + (alles ? "ok" : "nok");
        fb.innerHTML = (alles ? "<b>Goed!</b>" : `<b>Nog niet.</b> x = ${nl(C.xo)} en maximum ${nl(C.mx)}.`) + `<ol class="h11-uitw">${C.stappen.map((s) => `<li>${fmt(s)}</li>`).join("")}</ol>`;
        x = C.xo; q(".sx").value = x; teken();
        q(".h11-na").innerHTML = `${goed >= doel ? `<div class="h11-fb ok">${doel} keer goed: afgevinkt.</div>` : ""}<button class="btn primary big h11-nw">Nieuwe opgave</button>`;
        q(".h11-nw").onclick = nieuw;
        if (goed >= doel) api.klaar();
      };
      nieuw();
    }
  });
})();
