// H9 Afstanden en hoeken: interactieve onderdelen. Gebruikt de reken- en tekenhulp TW.h9 uit figs-h9.js.
(function () {
  "use strict";
  const H = TW.h9, nl = TW.nl, R = TW.R, fmt = TW.fmt;
  const { sin, cos, tan, asin, acos, atan, n, g } = H;
  const klem = (v, a, b) => Math.max(a, Math.min(b, v));
  const wt = (k) => (Number.isInteger(Math.sqrt(k)) ? String(Math.sqrt(k)) : "√" + k); // wortel netjes
  const lees = (s) => {
    s = String(s).trim().replace(/\s|°/g, "").replace(/−/g, "-").replace(",", ".");
    if (s === "") return null;
    const x = Number(s); return isNaN(x) ? null : x;
  };

  // Opdrachtblok: opgave met invoervelden, controle, uitwerking en een nieuwe opgave.
  // gen() → { html, fig, velden: [{ label, antwoord, tol, eenheid, toon }], stappen }
  function taak(el, api, gen, opt) {
    opt = opt || {};
    const doel = opt.doel || 3; let goed = 0;
    function nieuw() {
      const d = gen();
      el.innerHTML = `<div class="h9-taak"><span class="h9-lab">${opt.kop || "Opdracht"} · <span class="h9-tel">${goed} van ${doel} goed</span></span>
        ${d.fig ? `<div class="h9-tfig">${d.fig}</div>` : ""}<div>${d.html}</div>
        ${d.velden.map((v, i) => `<label class="h9-veld"><span>${fmt(v.label)}</span><span class="h9-vin"><input data-i="${i}" inputmode="decimal" autocomplete="off" placeholder="…" aria-label="${api.esc(v.label)}">${v.eenheid ? `<em>${v.eenheid}</em>` : ""}</span></label>`).join("")}
        <button class="btn primary big h9-chk">Controleer</button><div class="h9-fb" role="status"></div><div class="h9-na"></div></div>`;
      const fb = el.querySelector(".h9-fb");
      el.querySelector(".h9-chk").onclick = () => {
        const inv = [...el.querySelectorAll("input[data-i]")];
        if (inv.some((i) => lees(i.value) == null)) { fb.className = "h9-fb nok"; fb.textContent = "Vul eerst alles in (een getal, met komma of punt)."; return; }
        let alles = true; const mis = [];
        d.velden.forEach((v, i) => {
          const ok = Math.abs(lees(inv[i].value) - v.antwoord) <= v.tol + 1e-9;
          inv[i].classList.add(ok ? "h9-ok" : "h9-nok"); inv[i].disabled = true;
          if (!ok) { alles = false; mis.push(`${fmt(v.label)}: <b>${v.toon || nl(v.antwoord)}</b>`); }
        });
        if (alles) goed++;
        el.querySelector(".h9-tel").textContent = `${goed} van ${doel} goed`;
        fb.className = "h9-fb " + (alles ? "ok" : "nok");
        fb.innerHTML = alles ? "<b>Goed!</b> ✅" : `<b>Nog niet goed.</b> ${mis.join(" · ")}`;
        el.querySelector(".h9-chk").remove();
        el.querySelector(".h9-na").innerHTML = `<ol class="h9-stap">${d.stappen.map((s) => `<li>${fmt(s)}</li>`).join("")}</ol>
          ${goed >= doel ? `<div class="h9-fb ok">🎉 ${doel} opgaven goed: dit onderdeel is afgevinkt. Oefenen mag altijd door.</div>` : ""}
          <button class="btn big h9-nw">Nieuwe opgave</button>`;
        if (goed >= doel) { api.klaar(); if (opt.klaar) opt.klaar(); }
        el.querySelector(".h9-nw").onclick = nieuw;
      };
    }
    nieuw();
  }
  H.taak = taak; H.lees = lees;

  // ===================================================================================== sos-cas-toa
  TW.widget("h9soscastoa", {
    titel: "Overstaand, aanliggend of schuin?", icoon: "📏",
    uitleg: "Tik op de gevraagde zijde. Daarna zie je de namen van alle zijden en de verhoudingen sin, cos en tan. Met de schuif verander je de vorm: de namen hangen af van de hoek waar je vanuit kijkt, niet van de vorm.",
    maak(el, api) {
      let al = 35, vraag = null, goed = 0, klaarGemeld = false, timer = null;
      const DOEL = 6, sc = 24, O = [56, 236];
      el.innerHTML = `<div class="h9-taak"><span class="h9-lab">Tikopdracht · <span class="h9-tel">0 van ${DOEL}</span></span><p class="h9-vr"></p>
        <div class="h9-g"></div><div class="h9-fb" role="status"></div><div class="uit h9-ratio"></div></div>
        <label class="schuif"><span>Vorm: ∠A</span><output></output><input type="range" min="20" max="70" step="1" value="35" aria-label="hoek A"></label>`;
      const q = (s) => el.querySelector(s);
      api.opruimen(() => clearTimeout(timer));
      const pts = () => { const c = 10 * cos(al), s = 10 * sin(al); return { A: [O[0], O[1]], C: [O[0] + c * sc, O[1]], B: [O[0] + c * sc, O[1] - s * sc] }; };
      const rollen = (v) => v === "A" ? { BC: "overstaande", AC: "aanliggende", AB: "schuine" } : { AC: "overstaande", BC: "aanliggende", AB: "schuine" };
      let gekleurd = {};
      function teken() {
        const p = pts(), v = vraag.v, rol = rollen(v), toon = vraag.klaar, hk = v === "A" ? al : 90 - al;
        const zij = [["A", "B"], ["B", "C"], ["A", "C"]];
        let b = H.teken({ px: true, kaal: true, p, veel: [["A", "B", "C"]], recht: [["C", "A", "B"]],
          hoeken: [v === "A" ? ["A", "B", "C", hk + "°"] : ["B", "A", "C", hk + "°"]],
          zijden: toon ? zij.map(([x, y]) => [x, y, rol[x + y], "k b " + (rol[x + y] === "schuine" ? "pa" : rol[x + y] === "overstaande" ? "pb" : "")]) : [] });
        zij.forEach(([x, y]) => {
          const k = x + y, cls = gekleurd[k] ? " " + gekleurd[k] : "";
          b += `<line x1="${p[x][0].toFixed(1)}" y1="${p[x][1].toFixed(1)}" x2="${p[y][0].toFixed(1)}" y2="${p[y][1].toFixed(1)}" class="h9-zij${cls}"/>`;
          b += `<line x1="${p[x][0].toFixed(1)}" y1="${p[x][1].toFixed(1)}" x2="${p[y][0].toFixed(1)}" y2="${p[y][1].toFixed(1)}" class="h9-hit" data-z="${k}" role="button" tabindex="0" aria-label="zijde ${k}"/>`;
        });
        q(".h9-g").innerHTML = `<svg class="fig" viewBox="0 0 340 262" role="img" aria-label="Rechthoekige driehoek ABC met rechte hoek bij C">${b}</svg>`;
        q("output").textContent = al + "°";
        if (toon) {
          const s = 10 * sin(al), c = 10 * cos(al), ov = v === "A" ? s : c, aa = v === "A" ? c : s, no = v === "A" ? "BC" : "AC", na = v === "A" ? "AC" : "BC";
          q(".h9-ratio").innerHTML = fmt(`Vanuit ∠${v} (${hk}°): AB = 10, ${no} = ${n(ov)}, ${na} = ${n(aa)}\nsin(${hk}°) = ${no} / AB = ${n(ov / 10, 3)}\ncos(${hk}°) = ${na} / AB = ${n(aa / 10, 3)}\ntan(${hk}°) = ${no} / ${na} = ${n(ov / aa, 3)}`);
          q(".h9-ratio").hidden = false;
        } else q(".h9-ratio").hidden = true;
        el.querySelectorAll(".h9-hit").forEach((ln) => {
          ln.onclick = () => tik(ln.dataset.z);
          ln.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tik(ln.dataset.z); } };
        });
      }
      function nieuweVraag() {
        let v, rol;
        do { v = R.kies(["A", "B"]); rol = R.kies(["overstaande", "aanliggende", "schuine", "overstaande", "aanliggende"]); } while (vraag && v === vraag.v && rol === vraag.rol);
        const goedZ = Object.entries(rollen(v)).find(([, r]) => r === rol)[0];
        vraag = { v, rol, goedZ, klaar: false }; gekleurd = {};
        q(".h9-vr").innerHTML = `Tik op de <b>${rol} zijde</b> van <b>∠${v}</b>.`;
        q(".h9-fb").className = "h9-fb"; q(".h9-fb").innerHTML = "";
        teken();
      }
      function tik(z) {
        if (vraag.klaar) return;
        const fb = q(".h9-fb");
        if (z === vraag.goedZ) {
          gekleurd[z] = "h9-goed"; vraag.klaar = true; goed++;
          fb.className = "h9-fb ok"; fb.innerHTML = `<b>Goed!</b> ${z} is de ${vraag.rol} zijde van ∠${vraag.v}.` + (goed >= DOEL ? " 🎉 Afgevinkt." : "") + ` <button class="btn klein h9-vv">Volgende</button>`;
          q(".h9-tel").textContent = `${goed} van ${DOEL}`;
          if (goed >= DOEL && !klaarGemeld) { klaarGemeld = true; api.klaar(); }
          teken();
          q(".h9-vv").onclick = nieuweVraag;
        } else {
          gekleurd[z] = "h9-fout";
          const rol = rollen(vraag.v)[z];
          fb.className = "h9-fb nok"; fb.innerHTML = `<b>Nee</b>, ${z} is vanuit ∠${vraag.v} de ${rol} zijde. ${rol === "schuine" ? "De schuine zijde ligt tegenover de rechte hoek." : rol === "aanliggende" ? "De aanliggende zijde zit vast aan de hoek." : "De overstaande zijde raakt de hoek niet."} Probeer nog eens.`;
          teken();
        }
      }
      q("input[type=range]").oninput = (e) => { al = +e.target.value; teken(); };
      nieuweVraag();
    }
  });

  // ===================================================================================== gelijkvormigheid
  TW.widget("h9vergroot", {
    titel: "Snavel en zandloper", icoon: "🔍",
    uitleg: "Schuif het lijnstuk DE en kijk hoe de verhoudingstabel meeverandert: de factor is in elke kolom hetzelfde. Maak daarna de opdrachten.",
    maak(el, api) {
      let vorm = "snavel", t = 0.4;
      const CA = 10, CB = 8, AB = 12;
      el.innerHTML = `<div class="keuze" role="group" aria-label="Figuur"><button class="btn aan" data-f="snavel">snavel</button><button class="btn" data-f="zand">zandloper</button></div>
        <div class="h9-g"></div>
        <label class="schuif"><span class="h9-fl">Factor △CDE → △CAB</span><output></output><input type="range" min="20" max="85" step="1" value="40" aria-label="plaats van DE"></label>
        <div class="h9-tab"></div><div class="h9-opd"></div>`;
      const q = (s) => el.querySelector(s);
      function teken() {
        let fig, rij1, rij2, kop;
        if (vorm === "snavel") {
          const T = H.uitZijden(CB, CA, AB), D = H.lerp(T.C, T.A, t), E = H.lerp(T.C, T.B, t);
          fig = H.teken({ p: { A: T.A, B: T.B, C: T.C, D, E }, veel: [["A", "B", "C"], ["D", "E", "C"]], vul: ["vlak", "vlak3"], h: 210,
            hoeken: [["D", "C", "E", "", "curve"], ["A", "C", "B", "", "curve"]],
            zijden: [["C", "D", g(CA * t, 2)], ["D", "E", g(AB * t, 2), "b", -1], ["A", "B", "12"], ["D", "A", g(CA * (1 - t), 2)], ["C", "E", g(CB * t, 2)]],
            label: "Snavelfiguur met DE evenwijdig aan AB" });
          kop = ["", "CD / CA", "CE / CB", "DE / AB"]; rij1 = ["△CDE", g(CA * t, 2), g(CB * t, 2), g(AB * t, 2)]; rij2 = ["△CAB", "10", "8", "12"];
        } else {
          const k = t / (1 - t + 0.0001) > 3 ? 3 : t / (1 - t);
          const T = H.uitZijden(CB, CA, AB), S0 = T.C, D = [S0[0] + (S0[0] - T.A[0]) * k, S0[1] + (S0[1] - T.A[1]) * k], C = [S0[0] + (S0[0] - T.B[0]) * k, S0[1] + (S0[1] - T.B[1]) * k];
          const fl = (P) => [P[0], -P[1]];
          fig = H.teken({ p: { A: fl(T.A), B: fl(T.B), S: fl(S0), C: fl(C), D: fl(D) }, veel: [["A", "B", "S"], ["D", "C", "S"]], vul: ["vlak", "vlak3"], h: 220,
            hoeken: [["A", "B", "S", "", "curve"], ["D", "C", "S", "", "curve"]],
            zijden: [["A", "S", "10"], ["S", "D", g(CA * k, 2)], ["A", "B", "12"], ["C", "D", g(AB * k, 2)]], label: "Zandloperfiguur met AB evenwijdig aan CD" });
          kop = ["", "SA / SD", "SB / SC", "AB / DC"]; rij1 = ["△SAB", "10", "8", "12"]; rij2 = ["△SDC", g(CA * k, 2), g(CB * k, 2), g(AB * k, 2)];
          q("output").textContent = "× " + g(k, 2);
        }
        if (vorm === "snavel") q("output").textContent = "× " + g(1 / t, 2);
        q(".h9-g").innerHTML = fig;
        q(".h9-fl").textContent = vorm === "snavel" ? "Factor △CDE → △CAB" : "Factor △SAB → △SDC";
        q(".h9-tab").innerHTML = `<table class="tabel h9-vt"><tr>${kop.map((x) => `<th>${x}</th>`).join("")}</tr><tr>${rij1.map((x) => `<td>${x}</td>`).join("")}</tr><tr>${rij2.map((x) => `<td>${x}</td>`).join("")}</tr></table>
          <p class="meta">${vorm === "snavel" ? "△CDE ~ △CAB: deel een getal uit de onderste rij door het getal erboven en je krijgt steeds dezelfde factor." : "△SAB ~ △SDC: A hoort bij D en B bij C (Z-hoeken). Elke kolom heeft dezelfde factor."}</p>`;
      }
      el.querySelectorAll("[data-f]").forEach((bt) => (bt.onclick = () => { vorm = bt.dataset.f; el.querySelectorAll("[data-f]").forEach((k) => k.classList.toggle("aan", k === bt)); teken(); }));
      q("input[type=range]").oninput = (e) => { t = +e.target.value / 100; teken(); };
      teken();
      taak(q(".h9-opd"), api, () => {
        if (R.int(0, 1) === 0) {
          const cd = R.int(2, 6), da = R.int(2, 8), de = R.int(2, 7), ce = R.rond(R.int(30, 70) / 10, 1);
          if (!H.bestaat(cd, de, ce)) return snavelOpg(3, 5, 4, 3.5);
          return snavelOpg(cd, da, de, ce);
        }
        const as = R.int(4, 10), sd = R.int(2, 9), ab = R.int(4, 12), bs = R.int(4, 10);
        if (as === sd || !H.bestaat(as, bs, ab) || ab >= as + bs - 1 || Math.abs(as - bs) >= ab - 1) return zandOpg(6, 4, 9, 7);
        return zandOpg(as, sd, ab, bs);
      }, { kop: "Opdracht" });
      function snavelOpg(cd, da, de, ce) {
        const ca = cd + da, k = ca / cd, ab = de * k, t2 = cd / ca;
        const T = H.uitZijden(ce * k, ca, ab), D = H.lerp(T.C, T.A, t2), E = H.lerp(T.C, T.B, t2);
        return {
          fig: H.teken({ p: { A: T.A, B: T.B, C: T.C, D, E }, veel: [["A", "B", "C"], ["D", "E", "C"]], vul: ["vlak", "vlak3"], h: 190,
            zijden: [["C", "D", g(cd)], ["D", "A", g(da)], ["D", "E", g(de), "b", -1], ["A", "B", "?"]], teksten: [[8, 16, "DE // AB", "k b"]], label: "Snavelfiguur met DE evenwijdig aan AB" }),
          html: `<p>DE // AB, CD = ${g(cd)}, DA = ${g(da)} en DE = ${g(de)}. Geef de factor van △CDE naar △CAB en bereken AB (2 decimalen).</p>`,
          velden: [{ label: "factor", antwoord: R.rond(k, 2), tol: 0.011, toon: n(k) }, { label: "AB", antwoord: R.rond(ab, 2), tol: 0.011, toon: n(ab) }],
          stappen: [`△CDE ~ △CAB (∠C gemeen en F-hoeken).`, `CA = ${g(cd)} + ${g(da)} = ${g(ca)}, dus factor = ${g(ca)} / ${g(cd)} ≈ ${n(k)}`, `AB = ${g(de)} · ${g(ca)} / ${g(cd)} ≈ ${n(ab)}`]
        };
      }
      function zandOpg(as, sd, ab, bs) {
        const k = sd / as, cd = ab * k;
        const T = H.uitZijden(bs, as, ab), S0 = T.C, D = [S0[0] + (S0[0] - T.A[0]) * k, S0[1] + (S0[1] - T.A[1]) * k], C = [S0[0] + (S0[0] - T.B[0]) * k, S0[1] + (S0[1] - T.B[1]) * k];
        const fl = (P) => [P[0], -P[1]];
        return {
          fig: H.teken({ p: { A: fl(T.A), B: fl(T.B), S: fl(S0), C: fl(C), D: fl(D) }, veel: [["A", "B", "S"], ["D", "C", "S"]], vul: ["vlak", "vlak3"], h: 190,
            zijden: [["A", "S", g(as)], ["S", "D", g(sd)], ["A", "B", g(ab)], ["C", "D", "?"]], teksten: [[8, 16, "AB // CD", "k b"]], label: "Zandloperfiguur met AB evenwijdig aan CD" }),
          html: `<p>AB // CD, AS = ${g(as)}, SD = ${g(sd)} en AB = ${g(ab)}. Geef de factor van △SAB naar △SDC en bereken CD (2 decimalen).</p>`,
          velden: [{ label: "factor", antwoord: R.rond(k, 2), tol: 0.011, toon: n(k) }, { label: "CD", antwoord: R.rond(cd, 2), tol: 0.011, toon: n(cd) }],
          stappen: [`△SAB ~ △SDC (overstaande hoeken bij S en Z-hoeken); AS hoort bij DS.`, `factor = SD / AS = ${g(sd)} / ${g(as)} ≈ ${n(k)}`, `CD = ${g(ab)} · ${g(sd)} / ${g(as)} ≈ ${n(cd)}`]
        };
      }
    }
  });

  // ===================================================================================== sleepbare driehoek
  // opgave voor de sleepdriehoek (los van de DOM, zodat tools/h9-reken.js hem kan narekenen)
  H.driehoekOpg = function (R) {
    let al, be, c, a, b, ga;
    do { al = R.int(30, 100); be = R.int(25, 150 - al); ga = 180 - al - be; c = R.int(5, 10); a = (c * sin(al)) / sin(ga); b = (c * sin(be)) / sin(ga); } while (Math.max(a, b, c) > 10.5 || Math.min(a, b) < 3);
    let soort = R.int(0, 3);
    const A1 = R.rond(a, 1), B1 = R.rond(b, 1), C1 = c, uit = (opg) => ({ al, be, ga, a, b, c, soort, opg });
    if (soort === 0) {
      const x = (A1 * sin(be)) / sin(al);
      return uit({ html: `<p>In de driehoek hierboven is α = ${al}°, β = ${be}° en a = ${g(A1)}. Bereken b in 2 decimalen.</p>`, velden: [{ label: "b", antwoord: R.rond(x, 2), tol: 0.011, toon: n(x) }],
        stappen: ["a en α vormen een paar: sinusregel.", `b / sin(${be}°) = ${g(A1)} / sin(${al}°)`, `b = ${g(A1)} · sin(${be}°) / sin(${al}°) ≈ ${n(x)}`] });
    }
    if (soort === 1) {
      const x = Math.sqrt(A1 * A1 + B1 * B1 - 2 * A1 * B1 * cos(ga));
      return uit({ html: `<p>In de driehoek hierboven is a = ${g(A1)}, b = ${g(B1)} en γ = ${ga}°. Bereken c in 2 decimalen.</p>`, velden: [{ label: "c", antwoord: R.rond(x, 2), tol: 0.011, toon: n(x) }],
        stappen: ["Twee zijden met de ingesloten hoek: cosinusregel.", `c^{2} = ${g(A1)}^{2} + ${g(B1)}^{2} − 2 · ${g(A1)} · ${g(B1)} · cos(${ga}°) ≈ ${n(x * x)}`, `c ≈ ${n(x)}`] });
    }
    if (soort === 2) {
      const A2 = R.rond(a, 1), B2 = R.rond(b, 1), C2 = c, cg = (A2 * A2 + B2 * B2 - C2 * C2) / (2 * A2 * B2), x = acos(cg);
      return uit({ html: `<p>In de driehoek hierboven is a = ${g(A2)}, b = ${g(B2)} en c = ${g(C2)}. Bereken γ in 1 decimaal.</p>`, velden: [{ label: "γ", antwoord: R.rond(x, 1), tol: 0.11, eenheid: "°", toon: n(x, 1) + "°" }],
        stappen: ["Drie zijden: cosinusregel.", `cos(γ) = (${g(A2)}^{2} + ${g(B2)}^{2} − ${g(C2)}^{2}) / (2 · ${g(A2)} · ${g(B2)}) ≈ ${n(cg, 4)}`, `γ ≈ ${n(x, 1)}°`] });
    }
    // hoek met de sinusregel: vraag de kleinste van α, β (zeker scherp) met c en γ als paar
    const kleinA = a < b, zij = kleinA ? A1 : B1, naam = kleinA ? "a" : "b", hk = kleinA ? "α" : "β", s = (zij * sin(ga)) / C1, x = asin(Math.min(1, s));
    if (s > 0.995) return H.driehoekOpg(R);
    return uit({ html: `<p>In de driehoek hierboven is c = ${g(C1)}, γ = ${ga}° en ${naam} = ${g(zij)}. Bereken ${hk} in 1 decimaal.</p>`, velden: [{ label: hk, antwoord: R.rond(x, 1), tol: 0.11, eenheid: "°", toon: n(x, 1) + "°" }],
      stappen: ["c en γ vormen een paar: sinusregel.", `sin(${hk}) = ${g(zij)} · sin(${ga}°) / ${g(C1)} ≈ ${n(s, 4)}`, `${hk} ≈ ${n(x, 1)}° (${hk} is de kleinste van α en β, dus scherp)`] });
  };

  TW.widget("h9driehoek", {
    titel: "Sleepdriehoek: sinus- en cosinusregel live", icoon: "🔺",
    uitleg: "Sleep de hoekpunten A, B en C. De app rekent de zijden, de hoeken en beide regels steeds opnieuw uit: a / sin(α), b / sin(β) en c / sin(γ) blijven gelijk. Doe daarna de drie opdrachten.",
    maak(el, api) {
      const SC = 28; // 28 pixels = 1 lengte-eenheid
      let P = { A: [50, 200], B: [300, 200], C: [130, 50] }, stap = 0, toets = null, goedT = 0;
      el.innerHTML = `<div class="h9-g"><svg class="fig h9-sleep" viewBox="0 0 340 240" role="img" aria-label="Sleepbare driehoek ABC"><g class="h9-laag"></g>
        ${["A", "B", "C"].map((k) => `<circle r="22" class="h9-greephit" data-k="${k}"/><circle r="9" class="greep" data-g="${k}"/>`).join("")}</svg></div>
        <div class="h9-opd"></div><div class="uit h9-lees"></div>`;
      const svg = el.querySelector("svg"), laag = el.querySelector(".h9-laag"), q = (s) => el.querySelector(s);
      function maten() {
        const a = H.afst(P.B, P.C) / SC, b = H.afst(P.A, P.C) / SC, c = H.afst(P.A, P.B) / SC;
        return { a, b, c, al: H.hoekBij(P.A, P.B, P.C), be: H.hoekBij(P.B, P.A, P.C), ga: H.hoekBij(P.C, P.A, P.B) };
      }
      function teken() {
        const m = maten(), verberg = toets && !toets.klaar;
        laag.innerHTML = H.teken({ px: true, kaal: true, p: P, veel: [["A", "B", "C"]], namen: true, naamAfst: 21,
          hoeken: [["A", "B", "C", "α"], ["B", "A", "C", "β"], ["C", "A", "B", "γ"]],
          zijden: [["B", "C", verberg ? "a" : "a = " + g(m.a, 1), "k b pa"], ["A", "C", verberg ? "b" : "b = " + g(m.b, 1), "k b pa"], ["A", "B", verberg ? "c" : "c = " + g(m.c, 1), "k b pa"]] });
        ["A", "B", "C"].forEach((k) => {
          el.querySelectorAll(`[data-k="${k}"],[data-g="${k}"]`).forEach((c) => { c.setAttribute("cx", P[k][0]); c.setAttribute("cy", P[k][1]); });
        });
        if (verberg) { q(".h9-lees").innerHTML = "<p class=\"meta\">Tijdens de toets zijn de metingen verborgen. Gebruik de gegevens in de opdracht.</p>"; return; }
        const kw = (x) => x * x, rhs = kw(m.a) + kw(m.b) - 2 * m.a * m.b * cos(m.ga);
        q(".h9-lees").innerHTML = `<table class="tabel h9-vt"><tr><th></th><th>A</th><th>B</th><th>C</th></tr>
          <tr><td>hoek</td><td>α = ${g(m.al, 1)}°</td><td>β = ${g(m.be, 1)}°</td><td>γ = ${g(m.ga, 1)}°</td></tr>
          <tr><td>zijde ertegenover</td><td>a = ${n(m.a, 2)}</td><td>b = ${n(m.b, 2)}</td><td>c = ${n(m.c, 2)}</td></tr>
          <tr><td>zijde / sin</td><td><b>${n(m.a / sin(m.al))}</b></td><td><b>${n(m.b / sin(m.be))}</b></td><td><b>${n(m.c / sin(m.ga))}</b></td></tr></table>
          <p class="h9-cos">${fmt(`Cosinusregel voor c: c^{2} = ${n(kw(m.c))}  en  a^{2} + b^{2} − 2ab · cos(γ) = ${n(kw(m.a) + kw(m.b))} ${cos(m.ga) < 0 ? "+" : "−"} ${n(Math.abs(2 * m.a * m.b * cos(m.ga)))} = ${n(rhs)}`)}</p>
          <p class="meta">${m.ga > 90.5 ? "γ is stomp: cos(γ) is negatief, dus c^{2} is groter dan a^{2} + b^{2}." : m.ga < 89.5 ? "γ is scherp: cos(γ) is positief, dus c^{2} is kleiner dan a^{2} + b^{2}." : "γ is (bijna) 90°: cos(γ) ≈ 0 en de cosinusregel is Pythagoras."}`.replace(/\^\{2\}/g, "²") + "</p>";
      }
      // slepen
      ["A", "B", "C"].forEach((k) => {
        const hit = el.querySelector(`[data-k="${k}"]`);
        TW.sleep(svg, hit, (x, y, fase) => {
          if (toets && !toets.klaar) return;
          const oud = P[k];
          P[k] = [klem(x, 16, 324), klem(y, 16, 224)];
          const opp = Math.abs((P.B[0] - P.A[0]) * (P.C[1] - P.A[1]) - (P.C[0] - P.A[0]) * (P.B[1] - P.A[1])) / 2;
          const m = maten();
          if (opp < 900 || Math.min(m.a, m.b, m.c) < 1.6) P[k] = oud; // geen platte of piepkleine driehoek
          teken();
          if (fase === "eind") controleer();
        });
      });
      const OPD = [
        { t: "Opdracht 1 van 3: sleep C zo dat <b>γ stomp</b> is (groter dan 90°). Kijk wat er met de cosinusregel gebeurt.", ok: (m) => m.ga > 92 },
        { t: "Opdracht 2 van 3: maak <b>γ zo goed mogelijk 90°</b> (tussen 89° en 91°). Dan blijft van de cosinusregel Pythagoras over.", ok: (m) => Math.abs(m.ga - 90) <= 1 }
      ];
      function toonOpd() {
        const o = q(".h9-opd");
        if (stap < OPD.length) { o.innerHTML = `<div class="h9-taak"><span class="h9-lab">Opdracht</span><p>${OPD[stap].t}</p><div class="h9-fb" role="status"></div></div>`; return; }
        o.innerHTML = `<div class="h9-taak"><span class="h9-lab">Opdracht 3 van 3</span><p>Nu zelf rekenen: de driehoek ligt even vast en de metingen zijn verborgen. Haal 2 opgaven goed.</p><div class="h9-toets"></div></div>`;
        taak(o.querySelector(".h9-toets"), api, toetsOpg, { kop: "Zelf rekenen", doel: 2, klaar: () => { if (toets) toets.klaar = true; teken(); } });
      }
      let wacht = false;
      function controleer() {
        if (stap >= OPD.length || wacht) return;
        const m = maten(), fb = q(".h9-fb");
        if (OPD[stap].ok(m)) {
          fb.className = "h9-fb ok";
          fb.innerHTML = stap === 0 ? `<b>Goed!</b> γ = ${g(m.ga, 1)}°: cos(γ) is negatief, dus −2ab · cos(γ) is positief en c wordt langer dan bij een rechte hoek.` : `<b>Goed!</b> γ = ${g(m.ga, 1)}°: cos(γ) ≈ 0, dus c² ≈ a² + b².`;
          stap++; wacht = true;
          const t = setTimeout(() => { wacht = false; toonOpd(); }, 1800); api.opruimen(() => clearTimeout(t));
        } else if (stap === 1) {
          fb.className = "h9-fb nok"; fb.innerHTML = `γ is nu ${g(m.ga, 1)}°. ${m.ga > 90 ? "Iets kleiner maken." : "Iets groter maken."}`;
        }
      }
      // toetsopgave: zet een willekeurige driehoek neer en vraag één onbekende
      function toetsOpg() {
        const d = H.driehoekOpg(R), { al, b, c } = d;
        // plaats in pixels: A links, B rechts
        const Cx = b * cos(al), Cy = b * sin(al), w = Math.max(c, Cx) - Math.min(0, Cx), x0 = 170 - (w * SC) / 2 - Math.min(0, Cx) * SC, y0 = 120 + (Cy * SC) / 2;
        P = { A: [x0, y0], B: [x0 + c * SC, y0], C: [x0 + Cx * SC, y0 - Cy * SC] };
        toets = { klaar: false }; teken();
        return d.opg;
      }
      teken(); toonOpd();
    }
  });

  // ===================================================================================== rooster
  TW.widget("h9rooster", {
    titel: "Punten in een rooster", icoon: "🔲",
    uitleg: "Sleep A, B en C over het rooster; ze springen naar roosterpunten. Je ziet Δx en Δy van AB, de lengtes en ∠A. Doe daarna de opdrachten.",
    maak(el, api) {
      const Pl = api.plot({ x: [0, 8], y: [0, 6], xt: 1, yt: 1, w: 340, h: 270, ml: 30, mb: 28, mt: 12, mr: 14 });
      let Q = { A: [1, 1], B: [6, 2], C: [2, 5] }, stap = 0, toetsLoopt = false;
      el.innerHTML = `<div class="h9-g"><svg class="fig h9-sleep" viewBox="0 0 340 270" role="img" aria-label="Rooster met de punten A, B en C">${Pl.assen()}<g class="h9-laag"></g>
        ${["A", "B", "C"].map((k) => `<circle r="22" class="h9-greephit" data-k="${k}"/><circle r="8" class="greep" data-g="${k}"/>`).join("")}</svg></div>
        <div class="h9-opd"></div><div class="uit h9-lees"></div>`;
      const svg = el.querySelector("svg"), laag = el.querySelector(".h9-laag"), q = (s) => el.querySelector(s);
      const L = (P, R2) => Math.hypot(R2[0] - P[0], R2[1] - P[1]);
      const hoekA = () => H.hoekBij(Q.A, Q.B, Q.C);
      function teken() {
        const { A, B, C } = Q;
        let b = Pl.vlak([A, B, C], "vlak") + Pl.pad([A, B, C, A], "s");
        b += Pl.lijn(A[0], A[1], B[0], A[1], "curve4") + Pl.lijn(B[0], A[1], B[0], B[1], "curve4");
        if (B[0] !== A[0]) b += Pl.tekst((A[0] + B[0]) / 2, A[1], "Δx = " + String(B[0] - A[0]).replace("-", "−"), "middle", "k b pb", 0, A[1] <= B[1] && A[1] > 0 ? 13 : -5);
        if (B[1] !== A[1]) { const rechts = B[0] >= A[0] ? B[0] <= 6 : B[0] < 2; b += Pl.tekst(B[0], (A[1] + B[1]) / 2, "Δy = " + String(B[1] - A[1]).replace("-", "−"), rechts ? "start" : "end", "k b pb", rechts ? 5 : -5, 4); }
        ["A", "B", "C"].forEach((k) => (b += Pl.tekst(Q[k][0], Q[k][1], `${k}(${Q[k][0]}, ${Q[k][1]})`, Q[k][0] >= 7 ? "end" : Q[k][0] <= 0 ? "start" : "middle", "k b", Q[k][0] >= 7 ? 8 : Q[k][0] <= 0 ? -8 : 0, Q[k][1] >= 6 ? 22 : -13)));
        laag.innerHTML = b;
        ["A", "B", "C"].forEach((k) => el.querySelectorAll(`[data-k="${k}"],[data-g="${k}"]`).forEach((c) => { c.setAttribute("cx", Pl.X(Q[k][0])); c.setAttribute("cy", Pl.Y(Q[k][1])); }));
        if (toetsLoopt) { q(".h9-lees").innerHTML = `<p class="meta">De metingen zijn verborgen tijdens het zelf rekenen.</p>`; return; }
        const dx = B[0] - A[0], dy = B[1] - A[1];
        q(".h9-lees").innerHTML = fmt(`AB = √(${dx}^{2} + ${dy}^{2}) = √${dx * dx + dy * dy} ≈ ${n(L(A, B))}\nAC ≈ ${n(L(A, C))} · BC ≈ ${n(L(B, C))}\n∠A ≈ ${n(hoekA(), 1)}°`).replace(/-/g, "−");
      }
      ["A", "B", "C"].forEach((k) => {
        const hit = el.querySelector(`[data-k="${k}"]`);
        TW.sleep(svg, hit, (x, y, fase) => {
          if (toetsLoopt) return;
          const nw = [klem(Math.round(Pl.ix(x)), 0, 8), klem(Math.round(Pl.iy(y)), 0, 6)], oud = Q[k];
          Q[k] = nw;
          const opp = Math.abs((Q.B[0] - Q.A[0]) * (Q.C[1] - Q.A[1]) - (Q.C[0] - Q.A[0]) * (Q.B[1] - Q.A[1]));
          if (opp === 0) Q[k] = oud;
          teken();
          if (fase === "eind") controleer();
        });
      });
      const OPD = [
        { t: "Opdracht 1 van 3: sleep B zo dat <b>AB precies 5</b> is, terwijl AB niet horizontaal of verticaal loopt.", ok: () => { const dx = Q.B[0] - Q.A[0], dy = Q.B[1] - Q.A[1]; return dx !== 0 && dy !== 0 && dx * dx + dy * dy === 25; },
          goed: () => `Goed! Δx = ${Math.abs(Q.B[0] - Q.A[0])} en Δy = ${Math.abs(Q.B[1] - Q.A[1])}: √(9 + 16) = 5.` },
        { t: "Opdracht 2 van 3: maak <b>∠A precies 90°</b>, terwijl AB en AC allebei schuin lopen.", ok: () => { const u = [Q.B[0] - Q.A[0], Q.B[1] - Q.A[1]], v = [Q.C[0] - Q.A[0], Q.C[1] - Q.A[1]]; return u[0] * v[0] + u[1] * v[1] === 0 && u[0] && u[1] && v[0] && v[1]; },
          goed: () => { const u = [Q.B[0] - Q.A[0], Q.B[1] - Q.A[1]], v = [Q.C[0] - Q.A[0], Q.C[1] - Q.A[1]]; const st = (w) => `${Math.abs(w[0])} naar ${w[0] > 0 ? "rechts" : "links"} en ${Math.abs(w[1])} ${w[1] > 0 ? "omhoog" : "omlaag"}`; return `Goed! AB gaat ${st(u)}, AC gaat ${st(v)}. Het trapje van AC is het trapje van AB, een kwartslag gedraaid.`; } }
      ];
      function toonOpd() {
        const o = q(".h9-opd");
        if (stap < OPD.length) { o.innerHTML = `<div class="h9-taak"><span class="h9-lab">Opdracht</span><p>${OPD[stap].t}</p><div class="h9-fb" role="status"></div></div>`; return; }
        o.innerHTML = `<div class="h9-taak"><span class="h9-lab">Opdracht 3 van 3</span><p>Nu zelf rekenen met de punten in het rooster. Haal 2 opgaven goed.</p><div class="h9-toets"></div></div>`;
        toetsLoopt = true;
        taak(o.querySelector(".h9-toets"), api, opgave, { kop: "Zelf rekenen", doel: 2, klaar: () => { toetsLoopt = false; teken(); } });
      }
      let wacht = false;
      function controleer() {
        if (stap >= OPD.length || wacht) return;
        if (OPD[stap].ok()) {
          const fb = q(".h9-fb"); fb.className = "h9-fb ok"; fb.innerHTML = "<b>" + OPD[stap].goed() + "</b>";
          stap++; wacht = true; const t = setTimeout(() => { wacht = false; toonOpd(); }, 2000); api.opruimen(() => clearTimeout(t));
        }
      }
      function opgave() {
        let A, B, C, opp;
        do { A = [R.int(0, 3), R.int(0, 2)]; B = [R.int(4, 8), R.int(0, 4)]; C = [R.int(0, 6), R.int(3, 6)];
          opp = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2; } while (opp < 4 || B[1] === A[1] || C[0] === A[0]);
        Q = { A, B, C }; teken();
        const dx = B[0] - A[0], dy = B[1] - A[1], ab = Math.hypot(dx, dy), ac2 = (C[0] - A[0]) ** 2 + (C[1] - A[1]) ** 2, bc2 = (C[0] - B[0]) ** 2 + (C[1] - B[1]) ** 2;
        const cA = (dx * dx + dy * dy + ac2 - bc2) / (2 * ab * Math.sqrt(ac2)), hA = acos(cA);
        return {
          html: `<p>Gebruik de punten in het rooster: A(${A}), B(${B}) en C(${C}). Bereken AB in 2 decimalen en ∠A in 1 decimaal.</p>`.replace(/,(\d)/g, ", $1"),
          velden: [{ label: "AB", antwoord: R.rond(ab, 2), tol: 0.011, toon: n(ab) }, { label: "∠A", antwoord: R.rond(hA, 1), tol: 0.11, eenheid: "°", toon: n(hA, 1) + "°" }],
          stappen: [`AB: Δx = ${dx}, Δy = ${dy}, AB = √${dx * dx + dy * dy} ≈ ${n(ab)}`.replace(/-/g, "−"), `AC = ${wt(ac2)} en BC = ${wt(bc2)} (Pythagoras met de trapjes).`, `cos(∠A) = (${dx * dx + dy * dy} + ${ac2} − ${bc2}) / (2 · √${dx * dx + dy * dy} · √${ac2}) ≈ ${n(cA, 4)}`, `∠A ≈ ${n(hA, 1)}° (of: splits ∠A in hoeken met de horizontaal via tan)`]
        };
      }
      teken(); toonOpd();
    }
  });

  // ===================================================================================== welke regel?
  const REGELS = ["Gelijkvormigheid", "Pythagoras", "sos-cas-toa", "Sinusregel", "Cosinusregel"];
  // maakt een situatie: { soort, fig, tekst, waarom, uitkomst }
  function situatie() {
    const s = R.int(0, 5);
    if (s === 5) {
      const cd = R.int(2, 5), da = R.int(2, 6), de = R.int(3, 6), ce = R.rond(R.int(25, 55) / 10, 1);
      const ca = cd + da, k = ca / cd, t = cd / ca, ab = de * k;
      if (!H.bestaat(cd, de, ce)) return situatie();
      const T = H.uitZijden(ce * k, ca, ab), D = H.lerp(T.C, T.A, t), E = H.lerp(T.C, T.B, t);
      return { goed: 0, fig: H.teken({ p: { A: T.A, B: T.B, C: T.C, D, E }, veel: [["A", "B", "C"], ["D", "E", "C"]], vul: ["vlak", ""], h: 190,
        zijden: [["C", "D", g(cd)], ["D", "A", g(da)], ["D", "E", g(de), "b", -1], ["A", "B", "?"]], teksten: [[8, 16, "DE // AB", "k b"]], label: "Snavelfiguur" }),
        tekst: "DE is evenwijdig aan AB. Gezocht: AB.", waarom: `Evenwijdige lijnen: △CDE ~ △CAB. Factor ${g(ca)} / ${g(cd)}, dus AB = ${g(de)} · ${g(ca)} / ${g(cd)} ≈ ${n(ab)}.` };
    }
    if (s === 1 || s === 2) {
      const al = R.int(25, 65), sch = R.int(6, 14), P = { A: [0, 0], C: [sch * cos(al), 0], B: [sch * cos(al), sch * sin(al)] };
      const o = sch * sin(al), aa = sch * cos(al);
      if (s === 1) {
        const v = R.int(0, 1);
        if (v === 0) return { goed: 1, fig: H.teken({ p: P, veel: [["A", "B", "C"]], recht: [["C", "A", "B"]], h: 180, zijden: [["A", "C", g(R.rond(aa, 1))], ["B", "C", g(R.rond(o, 1))], ["A", "B", "?"]], label: "Rechthoekige driehoek" }),
          tekst: "Gezocht: de schuine zijde AB.", waarom: `Rechte hoek en alleen zijden: Pythagoras. AB = √(${g(R.rond(aa, 1))}^{2} + ${g(R.rond(o, 1))}^{2}) ≈ ${n(Math.hypot(R.rond(aa, 1), R.rond(o, 1)))}.` };
        return { goed: 1, fig: H.teken({ p: P, veel: [["A", "B", "C"]], recht: [["C", "A", "B"]], h: 180, zijden: [["A", "C", "?"], ["A", "B", g(sch)], ["B", "C", g(R.rond(o, 1))]], label: "Rechthoekige driehoek" }),
          tekst: "Gezocht: AC.", waarom: `Rechte hoek, twee zijden bekend en een zijde gezocht: Pythagoras. AC = √(${g(sch)}^{2} − ${g(R.rond(o, 1))}^{2}) ≈ ${n(Math.sqrt(sch * sch - R.rond(o, 1) ** 2))}.` };
      }
      const v = R.int(0, 1);
      if (v === 0) return { goed: 2, fig: H.teken({ p: P, veel: [["A", "B", "C"]], recht: [["C", "A", "B"]], h: 180, hoeken: [["A", "B", "C", al + "°"]], zijden: [["A", "B", g(sch)], ["B", "C", "?"]], label: "Rechthoekige driehoek" }),
        tekst: "Gezocht: BC.", waarom: `Rechte hoek en een hoek doet mee: sos-cas-toa. BC is overstaand, AB schuin: BC = ${g(sch)} · sin(${al}°) ≈ ${n(o)}.` };
      return { goed: 2, fig: H.teken({ p: P, veel: [["A", "B", "C"]], recht: [["C", "A", "B"]], h: 180, hoeken: [["A", "B", "C", "?"]], zijden: [["A", "C", g(R.rond(aa, 1))], ["A", "B", g(sch)]], label: "Rechthoekige driehoek" }),
        tekst: "Gezocht: ∠A.", waarom: `Rechte hoek en een hoek gezocht: sos-cas-toa. cos(∠A) = ${g(R.rond(aa, 1))} / ${g(sch)}, dus ∠A ≈ ${n(acos(R.rond(aa, 1) / sch), 1)}°.` };
    }
    // scheve driehoek
    let al, be, ga, c;
    do { al = R.int(35, 95); be = R.int(30, 145 - al); ga = 180 - al - be; } while (Math.abs(al - 90) < 6 || Math.abs(be - 90) < 6 || Math.abs(ga - 90) < 6);
    c = R.int(6, 12);
    const a = (c * sin(al)) / sin(ga), b = (c * sin(be)) / sin(ga), P = H.uitHoeken(al, be, c), A1 = g(R.rond(a, 1)), B1 = g(R.rond(b, 1));
    const fig = (o) => H.teken(Object.assign({ p: P, veel: [["A", "B", "C"]], h: 190, label: "Driehoek zonder rechte hoek" }, o));
    if (s === 3) {
      if (R.int(0, 1) === 0) return { goed: 3, fig: fig({ hoeken: [["A", "B", "C", al + "°"], ["B", "A", "C", be + "°"]], zijden: [["B", "C", A1], ["A", "C", "?"]] }),
        tekst: "Gezocht: AC.", waarom: `BC ligt tegenover ∠A: een paar. Sinusregel: AC = ${A1} · sin(${be}°) / sin(${al}°) ≈ ${n((R.rond(a, 1) * sin(be)) / sin(al))}.` };
      // hoek met sinusregel: paar (c, γ) en de kortste andere zijde
      const kleinA = a < b, z = kleinA ? A1 : B1, hk = kleinA ? "A" : "B";
      return { goed: 3, fig: fig({ hoeken: [["C", "A", "B", ga + "°"], kleinA ? ["A", "B", "C", "?"] : ["B", "A", "C", "?"]], zijden: [["A", "B", g(c)], kleinA ? ["B", "C", z] : ["A", "C", z]] }),
        tekst: `Gezocht: ∠${hk}.`, waarom: `AB ligt tegenover ∠C: een paar. Sinusregel: sin(∠${hk}) = ${z} · sin(${ga}°) / ${g(c)}, dus ∠${hk} ≈ ${n(asin((+z.replace(",", ".") * sin(ga)) / c), 1)}°.` };
    }
    if (s === 4) {
      if (R.int(0, 1) === 0) {
        const x = Math.sqrt(R.rond(b, 1) ** 2 + c * c - 2 * R.rond(b, 1) * c * cos(al));
        return { goed: 4, fig: fig({ hoeken: [["A", "B", "C", al + "°"]], zijden: [["A", "C", B1], ["A", "B", g(c)], ["B", "C", "?"]] }),
          tekst: "Gezocht: BC.", waarom: `Twee zijden met de ingesloten hoek, geen paar: cosinusregel. BC^{2} = ${B1}^{2} + ${g(c)}^{2} − 2 · ${B1} · ${g(c)} · cos(${al}°), BC ≈ ${n(x)}.` };
      }
      const a1 = R.rond(a, 1), b1 = R.rond(b, 1), cg = (a1 * a1 + b1 * b1 - c * c) / (2 * a1 * b1);
      return { goed: 4, fig: fig({ hoeken: [["C", "A", "B", "?"]], zijden: [["B", "C", A1], ["A", "C", B1], ["A", "B", g(c)]] }),
        tekst: "Gezocht: ∠C.", waarom: `Drie zijden: cosinusregel. cos(∠C) = (${A1}^{2} + ${B1}^{2} − ${g(c)}^{2}) / (2 · ${A1} · ${B1}), ∠C ≈ ${n(acos(cg), 1)}°.` };
    }
    // s === 0: twee hoeken + niet-tegenoverliggende zijde: eerst hoekensom, dan sinusregel
    return { goed: 3, fig: fig({ hoeken: [["A", "B", "C", al + "°"], ["B", "A", "C", be + "°"]], zijden: [["A", "B", g(c)], ["B", "C", "?"]] }),
      tekst: "Gezocht: BC.", waarom: `Eerst ∠C = 180° − ${al}° − ${be}° = ${ga}°. Dan ligt AB tegenover ∠C: sinusregel. BC = ${g(c)} · sin(${al}°) / sin(${ga}°) ≈ ${n(a)}.` };
  }
  H.situatie = situatie;

  TW.widget("h9kies", {
    titel: "Welke regel kies je?", icoon: "🧭",
    uitleg: "Je krijgt steeds een driehoek met gegevens en een vraagteken. Kies de aanpak waarmee je het snelst en zeker goed uitkomt. Haal er 8 goed.",
    maak(el, api) {
      const DOEL = 8; let goed = 0, reeks = 0, gehad = false;
      el.innerHTML = `<div class="h9-taak"><span class="h9-lab">Trainer · <span class="h9-tel">0 van ${DOEL} goed</span> · <span class="h9-reeks"></span></span>
        <div class="h9-tfig"></div><p class="h9-vr"></p><div class="h9-kz">${REGELS.map((r, i) => `<button class="btn" data-r="${i}">${r}</button>`).join("")}</div>
        <div class="h9-fb" role="status"></div><button class="btn primary big h9-nw" hidden>Volgende</button></div>`;
      const q = (s) => el.querySelector(s), kn = [...el.querySelectorAll("[data-r]")];
      let sit, beantwoord;
      function nieuw() {
        sit = situatie(); beantwoord = false;
        q(".h9-tfig").innerHTML = sit.fig; q(".h9-vr").innerHTML = fmt(sit.tekst);
        kn.forEach((b) => { b.disabled = false; b.classList.remove("h9-bgoed", "h9-bfout"); });
        q(".h9-fb").className = "h9-fb"; q(".h9-fb").innerHTML = ""; q(".h9-nw").hidden = true;
      }
      kn.forEach((b) => (b.onclick = () => {
        if (beantwoord) return;
        const i = +b.dataset.r, fb = q(".h9-fb");
        if (i === sit.goed) {
          beantwoord = true; goed++; reeks++;
          kn.forEach((k) => (k.disabled = true)); b.classList.add("h9-bgoed");
          fb.className = "h9-fb ok"; fb.innerHTML = `<b>Goed: ${REGELS[i]}.</b> ${fmt(sit.waarom)}` + (goed >= DOEL && !gehad ? " 🎉 Afgevinkt!" : "");
          if (goed >= DOEL && !gehad) { gehad = true; api.klaar(); }
          q(".h9-nw").hidden = false;
        } else {
          reeks = 0; b.classList.add("h9-bfout"); b.disabled = true;
          const hint = [
            "Gelijkvormigheid heb je nodig bij twee driehoeken met gelijke hoeken of evenwijdige lijnen.",
            "Pythagoras werkt alleen in een rechthoekige driehoek en alleen met zijden.",
            "sos-cas-toa werkt alleen in een rechthoekige driehoek.",
            "Voor de sinusregel heb je een zijde met de hoek ertegenover nodig (eventueel na de hoekensom).",
            "De cosinusregel kan wel, maar is hier niet nodig of niet direct bruikbaar. Is er een rechte hoek of een paar?"
          ][i];
          fb.className = "h9-fb nok"; fb.innerHTML = `<b>Niet de beste keuze.</b> ${hint} Probeer opnieuw.`;
        }
        q(".h9-tel").textContent = `${goed} van ${DOEL} goed`;
        q(".h9-reeks").textContent = reeks >= 2 ? `reeks ${reeks} 🔥` : "";
      }));
      q(".h9-nw").onclick = nieuw;
      nieuw();
    }
  });
})();
