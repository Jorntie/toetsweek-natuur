// Interactieve onderdelen voor NLT "De bodem leeft". Elk widget heeft een opdracht met terugkoppeling en roept api.klaar() aan.
(function () {
  "use strict";
  const N = TW.NLT, fmt = TW.fmt, esc = TW.esc, shuffle = TW.shuffle, nl = TW.nl;
  const f = N.f, kl = (x) => Math.max(0, Math.min(1, x));
  const verminderd = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const schud = (e) => { if (!e) return; e.classList.remove("schud"); void e.offsetWidth; e.classList.add("schud"); };

  // Opdrachtenreeks: { t, test: () => true | "hint", goed } of { t, opties: [goed, fout, ...], goed, fout }
  function missies(box, api, lijst, slot) {
    let i = 0;
    const teken = () => {
      if (i >= lijst.length) { box.innerHTML = `<div class="opdr"><b>Alle opdrachten gedaan</b><p>${fmt(slot)}</p></div>`; api.klaar(); return; }
      const m = lijst[i];
      const knoppen = m.opties ? `<div class="opties">${shuffle(m.opties.map((o, j) => [o, j])).map(([o, j]) => `<button class="btn" data-j="${j}">${fmt(o)}</button>`).join("")}</div>` : `<button class="btn primary" data-c="1">Controleer</button>`;
      box.innerHTML = `<div class="opdr"><b>Opdracht ${i + 1} van ${lijst.length}</b><p>${fmt(m.t)}</p>${knoppen}<div class="fbk" aria-live="polite"></div></div>`;
      const fb = box.querySelector(".fbk");
      const goed = () => {
        fb.className = "fbk ok"; fb.innerHTML = "✓ " + fmt(m.goed) + `<div class="rij"><button class="btn" data-v="1">Volgende opdracht</button></div>`;
        fb.querySelector("[data-v]").onclick = () => { i++; teken(); };
      };
      if (m.opties) box.querySelectorAll("[data-j]").forEach((b) => (b.onclick = () => {
        if (+b.dataset.j === 0) { b.classList.add("goed"); box.querySelectorAll("[data-j]").forEach((x) => (x.disabled = true)); goed(); }
        else { b.classList.add("fout"); b.disabled = true; fb.className = "fbk nok"; fb.innerHTML = fmt(m.fout || "Nog niet. Kijk nog eens goed en probeer een ander antwoord."); }
      }));
      else box.querySelector("[data-c]").onclick = () => {
        const r = m.test();
        if (r === true) { box.querySelector("[data-c]").remove(); goed(); }
        else { fb.className = "fbk nok"; fb.innerHTML = fmt(r); }
      };
    };
    teken();
  }
  N.missies = missies;

  // ================= 1. Korrelzeef =================
  const KLASSEN = [["klei", "< 2 µm"], ["silt", "2-50 µm"], ["zand", "50-2000 µm"], ["grind", "2-63 mm"], ["stenen", "> 63 mm"]];
  const klasseVan = (um) => (um < 2 ? 0 : um < 50 ? 1 : um < 2000 ? 2 : um < 63000 ? 3 : 4);
  const zandSoort = (um) => (um < 210 ? "fijn zand" : um < 420 ? "matig grof zand" : "grof zand");
  // [waarde zoals getoond, waarde in µm]
  const KORRELS = [["0,5 µm", 0.5], ["1 µm", 1], ["1,5 µm", 1.5], ["0,001 mm", 1], ["4 µm", 4], ["20 µm", 20], ["40 µm", 40], ["0,03 mm", 30],
    ["60 µm", 60], ["150 µm", 150], ["300 µm", 300], ["800 µm", 800], ["0,3 mm", 300], ["1,5 mm", 1500], ["0,1 mm", 100],
    ["2500 µm", 2500], ["5 mm", 5000], ["20 mm", 20000], ["4 cm", 40000], ["8 cm", 80000], ["25 cm", 250000]];
  TW.widget("korrelzeef", {
    titel: "Korrelzeef: welke grondsoort?", icoon: "⚖️",
    uitleg: "Je krijgt steeds een korrel met een grootte. Tik in welke klasse hij hoort. Let op de eenheid: 1 mm = 1000 µm. Haal 8 van de 10 goed.",
    maak(el, api) {
      let rij, n, goed;
      const start = () => { rij = shuffle(KORRELS).slice(0, 10); n = 0; goed = 0; vraag(); };
      el.innerHTML = `<div id="kz"></div>`;
      const box = el.querySelector("#kz");
      const vraag = () => {
        if (n >= rij.length) {
          const ok = goed >= 8;
          box.innerHTML = `<div class="uit"><span class="groot">${goed} van 10 goed</span><p>${ok ? "Sterk! Je kent de korrelgroottes." : "Nog niet 8 goed. Kijk nog eens naar de grenzen: 2 µm, 50 µm, 2 mm en 63 mm."}</p></div><div class="rij"><button class="btn primary" id="opnieuw">Nieuwe ronde</button></div>`;
          if (ok) api.klaar();
          box.querySelector("#opnieuw").onclick = start; return;
        }
        const [tekst, um] = rij[n];
        const r = f(Math.max(2, Math.min(40, 3 + Math.log10(um + 1) * 6.5)));
        box.innerHTML = `<p class="stand">Korrel ${n + 1} van 10 · ${goed} goed</p>
          <div class="korrel"><svg class="fig" viewBox="0 0 340 90" role="img" aria-label="Korrel"><circle cx="170" cy="45" r="${r}" class="hc rand"/></svg><span class="groot">${esc(tekst)}</span><span class="klein">(korrel niet op schaal)</span></div>
          <div class="bakken">${KLASSEN.map((k, i) => `<button class="btn" data-i="${i}">${k[0]}<small>${k[1]}</small></button>`).join("")}</div>
          <div class="fbk" aria-live="polite"></div>`;
        const fb = box.querySelector(".fbk"), juist = klasseVan(um);
        box.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => {
          box.querySelectorAll("[data-i]").forEach((x) => (x.disabled = true));
          const ok = +b.dataset.i === juist;
          if (ok) goed++;
          b.classList.add(ok ? "goed" : "fout"); box.querySelector(`[data-i="${juist}"]`).classList.add("goed");
          const omrek = /mm|cm/.test(tekst) ? ` (${nl(um)} µm)` : "";
          fb.className = "fbk " + (ok ? "ok" : "nok");
          fb.innerHTML = `${ok ? "✓ Goed." : "✗ Niet goed."} ${esc(tekst)}${omrek} hoort bij <b>${KLASSEN[juist][0]}</b> (${KLASSEN[juist][1]})${juist === 2 ? ": " + zandSoort(um) : ""}.${juist === 1 && um > 2 ? " Löss is ook silt." : ""}<div class="rij"><button class="btn" id="vd">Volgende</button></div>`;
          fb.querySelector("#vd").onclick = () => { n++; vraag(); };
        }));
      };
      start();
    }
  });

  // ================= 2. Bouw het podzolprofiel =================
  TW.widget("podzolbouwer", {
    titel: "Bouw een podzolprofiel", icoon: "🧱",
    uitleg: "Stap 1: tik de lagen in de goede volgorde, van het maaiveld naar beneden. Stap 2: tik in je profiel de laag die gevraagd wordt.",
    maak(el, api) {
      const L = N.podzolLagen();
      const tegels = L.map((l, i) => ({ i, cls: l.cls, n: ["dunne laag strooisel van heide en naalden", "donkere, humusrijke bovengrond", "bleke, grijze zandlaag: hier is alles uitgespoeld", "zwartbruine laag: hier is humus ingespoeld", "roestbruine laag: hier zijn ijzer en aluminium ingespoeld", "geel dekzand, bijna niet veranderd"][i] }));
      let gebouwd = [], fase = 1, vr = 0;
      const VRAGEN = [
        { t: "Tik op de **uitspoelingslaag** (E).", i: 2, u: "In de E-horizont zijn humus, ijzer en aluminium weggespoeld. Daardoor is het zand bleek (loodzand)." },
        { t: "Tik op de laag waarin **ijzer en aluminium** zijn ingespoeld.", i: 4, u: "Dat is de Bs-horizont: het ijzer geeft de roestbruine kleur." },
        { t: "Tik op de laag waarin **humus** is ingespoeld.", i: 3, u: "Dat is de Bh-horizont: donker, bijna zwart, direct onder de E." },
        { t: "Tik op het **moedermateriaal** (C).", i: 5, u: "De C-horizont is het dekzand waaruit de bodem is ontstaan; het is bijna niet veranderd." }
      ];
      el.innerHTML = `<div id="pf"></div><div id="ond"></div>`;
      const pf = el.querySelector("#pf"), ond = el.querySelector("#ond");
      const tekenProfiel = (labels) => {
        let s = N.gras(30, 110, 22), y = 22;
        const sch = 1.35;
        gebouwd.forEach((i) => {
          const l = L[i], h = l.h * sch;
          s += `<rect x="30" y="${f(y)}" width="110" height="${f(h)}" class="${l.cls} rand${fase === 2 ? " tik" : ""}" data-l="${i}"/>`;
          if (l.korrel) s += `<g pointer-events="none">${N.korrels(30, y, 110, h, Math.round(h / 2.2), 1.1, l.korrel)}</g>`;
          if (labels && labels.includes(i)) s += N.t(148, y + h / 2 + 4, ["O: strooisel", "A: humusrijke bovengrond", "E: uitspoeling (loodzand)", "Bh: humus ingespoeld", "Bs: ijzer en aluminium ingespoeld", "C: dekzand (moedermateriaal)"][i], "start", "kk b");
          y += h;
        });
        if (!gebouwd.length) s += N.t(85, 70, "nog leeg", "middle", "k m");
        pf.innerHTML = N.svg(340, 292, "Jouw podzolprofiel", s);
      };
      const stap1 = () => {
        tekenProfiel(gebouwd);
        const rest = shuffle(tegels.filter((t) => !gebouwd.includes(t.i)));
        ond.innerHTML = `<p class="stand">Stap 1 · laag ${gebouwd.length + 1} van 6: welke laag komt nu?</p>
          <div class="lagen">${rest.map((t) => `<button class="btn laag" data-t="${t.i}"><i style="background:var(--h-${t.cls.slice(1)})"></i>${esc(t.n)}</button>`).join("")}</div><div class="fbk" aria-live="polite"></div>`;
        const fb = ond.querySelector(".fbk");
        ond.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => {
          const i = +b.dataset.t;
          if (i === gebouwd.length) {
            gebouwd.push(i);
            if (gebouwd.length === 6) { fase = 2; stap2(); } else stap1();
          } else {
            schud(b); fb.className = "fbk nok";
            fb.textContent = ["Begin bovenaan: wat ligt er direct onder de planten?", "Onder het strooisel ligt de donkere bovengrond met veel humus.", "Onder de humusrijke bovengrond ligt de laag waar alles uit is gespoeld.", "Direct onder de uitspoelingslaag slaat eerst de humus neer.", "Onder de humus slaat het ijzer neer: roestbruin.", "Het moedermateriaal ligt onderaan."][gebouwd.length];
          }
        }));
      };
      const stap2 = () => {
        const v = VRAGEN[vr];
        tekenProfiel(VRAGEN.slice(0, vr).map((x) => x.i).concat([0, 1]));
        ond.innerHTML = `<div class="opdr"><b>Stap 2 · vraag ${vr + 1} van 4</b><p>${fmt(v.t)}</p><div class="fbk" aria-live="polite"></div></div>`;
        const fb = ond.querySelector(".fbk");
        pf.querySelectorAll("[data-l]").forEach((r) => (r.onclick = () => {
          const i = +r.dataset.l;
          if (i === v.i) {
            r.classList.add("goedrand"); fb.className = "fbk ok"; fb.innerHTML = "✓ " + fmt(v.u) + `<div class="rij"><button class="btn" id="vd">${vr < 3 ? "Volgende" : "Klaar"}</button></div>`;
            pf.querySelectorAll("[data-l]").forEach((x) => (x.onclick = null));
            fb.querySelector("#vd").onclick = () => { vr++; vr < 4 ? stap2() : eind(); };
          } else { r.classList.add("foutrand"); fb.className = "fbk nok"; fb.textContent = "Dat is de " + L[i].k + "-horizont. Probeer het nog eens."; }
        }));
      };
      const eind = () => {
        fase = 3; tekenProfiel([0, 1, 2, 3, 4, 5]); api.klaar();
        ond.innerHTML = `<div class="uit"><b>Profiel af.</b> Van boven naar beneden: O, A, E, Bh, Bs, C. Regenwater zakt door het zand en neemt humus, ijzer en aluminium mee uit de E naar de B. Kun je dit profiel nu zelf tekenen op papier?</div><div class="rij"><button class="btn" id="nw">Opnieuw bouwen</button></div>`;
        ond.querySelector("#nw").onclick = () => { gebouwd = []; fase = 1; vr = 0; stap1(); };
      };
      stap1();
    }
  });

  // ================= 3. Bodemsleutel =================
  const SLEUTEL = [
    { q: "Bestaat de grond tussen 0 en 80 cm diepte voor meer dan de helft uit veen?", t: "veengrond" },
    { q: "Is er een bleke uitspoelingslaag met daaronder een inspoelingslaag met humus en ijzer?", t: "podzolgrond" },
    { q: "Is er een inspoelingslaag waarin klei is ingespoeld (briklaag)?", t: "brikgrond" },
    { q: "Is er een dikke, donkere, humusrijke bovenlaag (eerdlaag)?", t: "eerdgrond" }
  ];
  const GEVALLEN = [
    { t: "Een weiland in het westen van het land. Tot 80 cm diep vind je vooral bruinzwart, zompig materiaal waarin je nog stengels en blaadjes herkent.", a: [1], typ: 0 },
    { t: "Een heideveld op dekzand in Drenthe. Onder een dunne donkere laag ligt bleek grijs zand, daaronder een zwartbruine en een roestbruine laag en dan geel zand.", a: [0, 1], typ: 1 },
    { t: "Een akker op een plateau in Zuid-Limburg, op löss. Op ongeveer 40 cm diepte ligt een bruine laag waarin klei zit die van boven is ingespoeld.", a: [0, 0, 1], typ: 2 },
    { t: "Een oude akker (es) naast een dorp op de zandgronden. Eeuwenlang is mest met heideplaggen opgebracht: de donkere, humusrijke bovenlaag is 70 cm dik. Daaronder geel zand.", a: [0, 0, 0, 1], typ: 3 },
    { t: "Een jonge polder in Flevoland, pas in de vorige eeuw drooggelegd. Onder een dun bouwvoortje zie je alleen laagjes zeeklei, zonder uit- of inspoeling.", a: [0, 0, 0, 0], typ: 4 },
    { t: "Een duin langs de kust. Onder een paar centimeter iets donkerder zand zit alleen kalkrijk duinzand, zonder lagen van uit- of inspoeling.", a: [0, 0, 0, 0], typ: 4 }
  ];
  const TYPEN = ["veengrond", "podzolgrond", "brikgrond", "eerdgrond", "vaaggrond"];
  const UITLEG = [
    "Veengronden vind je vooral in het westen en noorden, in laagveengebieden.",
    "Podzolgronden liggen op arm dekzand in het oosten en zuiden. Koel en vochtig klimaat: regenwater spoelt humus, ijzer en aluminium naar beneden.",
    "Brikgronden vind je vooral op löss in Zuid-Limburg en bij Nijmegen. De naam staat niet op de dia's; de dia beschrijft alleen de klei-inspoeling.",
    "Eerdgronden met zo'n dikke eerdlaag (meer dan 50 cm) heten enkeerdgronden: de laag is door de mens opgebracht.",
    "Vaaggronden zijn jong: er is nog geen tijd geweest voor duidelijke horizonten. Denk aan jonge zee- en rivierklei, duinen en stuifzand."
  ];
  TW.widget("bodemsleutel", {
    titel: "Determineer het bodemtype", icoon: "🔎",
    uitleg: "Lees de beschrijving en loop de sleutel af: beantwoord elke vraag met ja of nee. Bij 'ja' heb je het bodemtype; bij 'nee' ga je door. Past niets, dan is het een vaaggrond.",
    maak(el, api) {
      let gi = 0, stap = 0, foutDitGeval = false, eersteKeer = 0;
      const volgorde = shuffle(GEVALLEN);
      el.innerHTML = `<div id="bs"></div>`;
      const box = el.querySelector("#bs");
      const teken = () => {
        const g = volgorde[gi];
        const pad = SLEUTEL.slice(0, stap).map((s, i) => `<li class="ok">${esc(s.q)} <b>nee</b></li>`).join("");
        box.innerHTML = `<p class="stand">Geval ${gi + 1} van ${volgorde.length}</p><div class="card">${esc(g.t)}</div>
          <ol class="pad">${pad}</ol>
          <div class="opdr"><b>Vraag ${stap + 1}</b><p>${esc(SLEUTEL[stap].q)}</p><div class="vraagja"><button class="btn" data-a="1">Ja</button><button class="btn" data-a="0">Nee</button></div><div class="fbk" aria-live="polite"></div></div>`;
        const fb = box.querySelector(".fbk");
        box.querySelectorAll("[data-a]").forEach((b) => (b.onclick = () => {
          const juist = (g.a[stap] || 0) === +b.dataset.a;
          if (!juist) { foutDitGeval = true; schud(b); fb.className = "fbk nok"; fb.textContent = +b.dataset.a ? "Lees de beschrijving nog eens: staat dit kenmerk er echt in?" : "Kijk nog eens: de beschrijving noemt precies dit kenmerk."; return; }
          if (+b.dataset.a === 1) return uitkomst(stap);
          stap++;
          if (stap >= SLEUTEL.length) return uitkomst(4);
          teken();
        }));
      };
      const uitkomst = (typ) => {
        if (!foutDitGeval) eersteKeer++;
        box.querySelector(".opdr").innerHTML = `<b>Uitkomst</b><p class="groot">${TYPEN[typ]}</p><p>${esc(UITLEG[typ])}</p><div class="rij"><button class="btn primary" id="vd">${gi < volgorde.length - 1 ? "Volgend geval" : "Afronden"}</button></div>`;
        box.querySelector("#vd").onclick = () => {
          gi++; stap = 0; foutDitGeval = false;
          if (gi < volgorde.length) return teken();
          api.klaar();
          box.innerHTML = `<div class="uit"><span class="groot">${eersteKeer} van ${volgorde.length} in één keer goed</span><p>De volgorde van de sleutel is ook de volgorde van de Nederlandse bodemclassificatie: veen, podzol, brik, eerd en als laatste vaag (de rest).</p></div><div class="rij"><button class="btn" id="nw">Opnieuw</button></div>`;
          box.querySelector("#nw").onclick = () => { gi = 0; eersteKeer = 0; volgorde.splice(0, volgorde.length, ...shuffle(GEVALLEN)); teken(); };
        };
      };
      teken();
    }
  });

  // ================= 4. Voedselketenbouwer =================
  const KETENS = [
    { titel: "Weiland", o: ["gras", "engerling", "mol", "buizerd"], af: ["schimmel", "regen"], afU: { schimmel: "Een schimmel is een reducent: die breekt dode resten af en hoort niet in deze keten.", regen: "Regen is een abiotische factor, geen organisme." } },
    { titel: "Moestuin", o: ["koolplant", "rups", "koolmees", "sperwer"], af: ["bacterie", "zonlicht"], afU: { bacterie: "Bacteriën in de bodem zijn reducenten, geen schakel in deze keten.", zonlicht: "Zonlicht is energie voor de plant, maar het is geen organisme." } },
    { titel: "Sloot", o: ["algen", "watervlo", "stekelbaars", "reiger"], af: ["nitraat", "dode bladeren"], afU: { nitraat: "Nitraat is een voedingsstof (abiotisch), geen organisme.", "dode bladeren": "Dode bladeren zijn voedsel voor reducenten, maar horen niet in deze keten." } }
  ];
  const NIVEAU = ["producent", "consument 1e orde", "consument 2e orde", "consument 3e orde"];
  TW.widget("voedselketen", {
    titel: "Maak een voedselketen", icoon: "🔗",
    uitleg: "Tik de organismen in de goede volgorde: begin bij de producent. De pijl betekent 'wordt gegeten door': hij wijst in de richting van de energiestroom. Pas op voor dingen die er niet in horen.",
    maak(el, api) {
      let k = 0, keten = [];
      el.innerHTML = `<div id="vk"></div>`;
      const box = el.querySelector("#vk");
      const teken = () => {
        const K = KETENS[k];
        const chips = shuffle(K.o.concat(K.af));
        box.innerHTML = `<p class="stand">Keten ${k + 1} van ${KETENS.length}: ${esc(K.titel)}</p>
          <div class="keten" id="kt"></div>
          <div class="chips">${chips.map((c) => `<button class="btn" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
          <div class="rij"><button class="btn" id="wis">Opnieuw</button></div><div class="fbk" aria-live="polite"></div>`;
        const kt = box.querySelector("#kt"), fb = box.querySelector(".fbk");
        const toon = () => { kt.innerHTML = keten.length ? keten.map((c) => `<span>${esc(c)}</span>`).join('<span class="pl">→</span>') : '<span class="leeg">tik de eerste schakel: de producent</span>'; };
        toon();
        box.querySelector("#wis").onclick = () => { keten = []; teken(); };
        box.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => {
          const c = b.dataset.c;
          if (K.af.includes(c)) { schud(b); b.classList.add("fout"); b.disabled = true; fb.className = "fbk nok"; fb.textContent = K.afU[c]; return; }
          if (c !== K.o[keten.length]) { schud(b); fb.className = "fbk nok"; fb.textContent = keten.length === 0 ? "Een keten begint bij de producent: het organisme dat met fotosynthese zijn eigen voedsel maakt." : "Wie eet " + keten[keten.length - 1] + "? Kies het organisme dat dát eet."; return; }
          keten.push(c); b.disabled = true; b.classList.add("goed"); fb.textContent = ""; toon();
          if (keten.length === K.o.length) vraagNiveau();
        }));
      };
      const vraagNiveau = () => {
        const K = KETENS[k], n = 1 + Math.floor(Math.random() * 3);
        const fb = box.querySelector(".fbk");
        box.querySelectorAll(".chips .btn").forEach((b) => (b.disabled = true));
        fb.className = "fbk ok"; fb.innerHTML = `✓ Keten klopt. Welk organisme is de <b>${NIVEAU[n]}</b>?<div class="chips" id="nv">${K.o.map((c, i) => `<button class="btn" data-i="${i}">${esc(c)}</button>`).join("")}</div><div id="nvf"></div>`;
        fb.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => {
          const nvf = fb.querySelector("#nvf");
          if (+b.dataset.i === n) {
            b.classList.add("goed");
            nvf.innerHTML = `${esc(K.o[n])} is de ${NIVEAU[n]}: tel vanaf de producent. ${k < KETENS.length - 1 ? "" : "Dode resten van alle schakels gaan naar de reducenten (bacteriën en schimmels)."}<div class="rij"><button class="btn primary" id="vd">${k < KETENS.length - 1 ? "Volgende keten" : "Afronden"}</button></div>`;
            nvf.querySelector("#vd").onclick = () => { k++; keten = []; if (k < KETENS.length) teken(); else eind(); };
          } else { b.classList.add("fout"); nvf.innerHTML = `<span style="color:var(--bad)">${esc(K.o[+b.dataset.i])} is de ${NIVEAU[+b.dataset.i]}. Probeer opnieuw.</span>`; }
        }));
      };
      const eind = () => {
        api.klaar();
        box.innerHTML = `<div class="uit"><b>Alle ketens af.</b> Onthoud: de pijl wijst van wat gegeten wordt naar de eter. Bij een voedselweb zijn meerdere ketens met elkaar verbonden. Bacteriën en schimmels (reducenten) breken van elke schakel de dode resten af tot mineralen voor de planten.</div><div class="rij"><button class="btn" id="nw">Opnieuw</button></div>`;
        box.querySelector("#nw").onclick = () => { k = 0; keten = []; teken(); };
      };
      teken();
    }
  });

  // ================= 5. Accumulatie van gif =================
  TW.widget("accumulatie", {
    titel: "Gif in de voedselketen", icoon: "☠️",
    uitleg: "Een boer spuit tegen rupsen. Kies of het middel persistent is (wordt niet of heel langzaam afgebroken) of snel afbreekbaar, en hoeveel er wordt gespoten. Elke eter eet veel prooien. Kijk hoeveel gif er in elk dier komt.",
    maak(el, api) {
      let pers = true, dosis = 1;
      const SOORT = ["plant", "rups", "koolmees", "sperwer"], GRENS = 300;
      el.innerHTML = `<div class="keuze" id="ks"><button class="btn aan" data-p="1">persistent</button><button class="btn" data-p="0">snel afbreekbaar</button></div>
        <label class="schuif"><span>Hoeveel er wordt gespoten</span><output id="od"></output><input id="d" type="range" min="1" max="5" step="1" value="1"></label>
        <div id="g"></div><p class="klein">Model met een voorbeeldfactor 10 per schakel; echte factoren verschillen per stof en per dier.</p><div id="op"></div>`;
      const conc = () => SOORT.map((_, i) => dosis * (pers ? Math.pow(10, i) : Math.pow(0.4, i)));
      const teken = () => {
        const c = conc();
        el.querySelector("#od").textContent = ["", "weinig", "iets meer", "gemiddeld", "veel", "heel veel"][dosis];
        let s = N.t(8, 14, "gif in het lichaam (schaal ×10 per streep)", "start", "k b");
        const X = (v) => 96 + Math.max(0, Math.log10(Math.max(v, 0.01)) + 1) * 46;
        for (let e = -1; e <= 4; e++) s += `<line x1="${f(X(Math.pow(10, e)))}" y1="22" x2="${f(X(Math.pow(10, e)))}" y2="196" class="raster"/>`;
        s += `<line x1="${f(X(GRENS))}" y1="20" x2="${f(X(GRENS))}" y2="198" class="stip" style="stroke:var(--bad)"/>` + N.t(X(GRENS) - 3, 206, "schadelijk", "end", "kk pr");
        SOORT.forEach((n, i) => {
          const y = 166 - i * 44, w = X(c[i]) - 96, mis = c[i] >= GRENS;
          s += N.box(6, y, 82, 30, n, mis ? "r" : i ? "a" : "g", "k b");
          s += `<rect x="96" y="${y + 7}" width="${f(Math.max(2, w))}" height="16" rx="4" class="${mis ? "rood" : "oranje"}"/>`;
          if (i < 3) s += N.pijl(47, y - 1, 47, y - 13, "c-t", 6);
          if (mis) s += N.t(Math.min(332, 102 + w), y + 20, "✗", "start", "b pr");
        });
        el.querySelector("#g").innerHTML = N.svg(340, 212, "Concentratie gif per schakel", s);
      };
      el.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => { pers = b.dataset.p === "1"; el.querySelectorAll("[data-p]").forEach((x) => x.classList.toggle("aan", x === b)); teken(); }));
      el.querySelector("#d").oninput = (e) => { dosis = +e.target.value; teken(); };
      teken();
      missies(el.querySelector("#op"), api, [
        { t: "Kies **persistent** en spuit **weinig**. Welk dier krijgt als eerste schade?", opties: ["de sperwer, aan het eind van de keten", "de rups, die eet het gespoten blad", "de plant, die wordt bespoten", "alle dieren evenveel"], goed: "Zelfs bij weinig gif komt de sperwer boven de schadegrens: het gif hoopt zich op (accumulatie).", fout: "Kijk naar de balken: wie zit boven de rode stippellijn?" },
        { t: "Zet het middel op **snel afbreekbaar** en spuit **veel**. Controleer of de sperwer nu veilig is.", test: () => (!pers && dosis >= 4 ? true : "Kies 'snel afbreekbaar' en zet de schuif op veel of heel veel."), goed: "Een middel dat snel wordt afgebroken, stapelt zich niet op in de keten. Daarom zijn persistente middelen zoals DDT verboden." },
        { t: "Waarom is de concentratie bij de toppredator het hoogst?", opties: ["hij eet veel prooien en het gif wordt niet afgebroken of uitgescheiden, maar opgeslagen", "hij is het grootst, dus er past meer gif in zijn lichaam", "hij eet zelf ook van de gespoten planten", "roofdieren breken gif langzamer af omdat ze minder bewegen"], goed: "Elke schakel eet veel prooien. Een persistent gif blijft in het lichaam (vaak in vet), dus de concentratie neemt per schakel toe." }
      ], "Accumulatie: een persistent gif hoopt zich op in de voedselketen; de hoogste concentratie zit bij de toppredator. Daardoor kunnen dieren aan het eind van de keten sterven of zich slechter voortplanten.");
    }
  });

  // ================= 6. Eutrofiering in een sloot =================
  N.eutroRun = (mest, buf) => {
    const Nv = mest * (buf ? 0.45 : 1), K = Math.min(1, 0.06 + Nv * 0.1);
    let A = 0.05, P = 1, D = 0, O = 1, F = 1;
    const weken = [];
    for (let w = 1; w <= 12; w++) {
      const P0 = P;
      A = kl(A + 0.9 * A * (K - A)); const L = 1 - 0.85 * A; P = kl(P + (L - 0.5) * 0.5);
      D = D * 0.6 + Math.max(0, A - 0.45) * 0.5 + Math.max(0, P0 - P) * 0.8; O = kl(1 - 1.4 * D);
      if (O < 0.3) F = kl(F - 0.4);
      weken.push({ A, L, P, D, O, F });
    }
    return weken;
  };
  TW.widget("eutrofiering", {
    titel: "Sloot naast een akker: eutrofiering", icoon: "🐟",
    uitleg: "Stel in hoeveel mest de boer gebruikt en of er een bufferstrook (onbemeste rand) langs de sloot ligt. Speel dan een zomer af en volg wat er in de sloot gebeurt.",
    maak(el, api) {
      let mest = 3, buf = false, week = 0, run = null, laatst = null, timer = null;
      el.innerHTML = `<label class="schuif"><span>Mest op de akker</span><output id="om"></output><input id="m" type="range" min="0" max="10" step="1" value="3"></label>
        <div class="keuze"><button class="btn" id="bf">bufferstrook: uit</button><button class="btn primary" id="sp">▶ Speel de zomer af</button></div>
        <div id="g"></div>
        <div class="meters"><div class="meter groen"><span>algen</span><i><b id="ma"></b></i><span id="ta"></span></div>
        <div class="meter"><span>licht onder water</span><i><b id="ml"></b></i><span id="tl"></span></div>
        <div class="meter groen"><span>waterplanten</span><i><b id="mp"></b></i><span id="tp"></span></div>
        <div class="meter rood"><span>zuurstof (O₂)</span><i><b id="mo"></b></i><span id="to"></span></div>
        <div class="meter oranje"><span>vissen</span><i><b id="mf"></b></i><span id="tf"></span></div></div>
        <div class="uit" id="uit"></div><div id="op"></div>`;
      const $ = (s) => el.querySelector(s);
      const pct = (x) => Math.round(x * 100) + "%";
      const teken = () => {
        const w = run && week ? run[week - 1] : { A: 0.05, L: 0.96, P: 1, D: 0, O: 1, F: 1 };
        $("#om").textContent = ["geen", "heel weinig", "weinig", "weinig", "gemiddeld", "gemiddeld", "veel", "veel", "heel veel", "heel veel", "extreem veel"][mest] + ` (${mest})`;
        $("#bf").textContent = "bufferstrook: " + (buf ? "aan" : "uit"); $("#bf").classList.toggle("aan", buf);
        let s = `<rect x="0" y="0" width="340" height="40" class="lucht"/><rect x="0" y="30" width="${buf ? 60 : 90}" height="16" class="plantl"/>${buf ? `<rect x="60" y="30" width="30" height="16" class="plant"/>` + N.t(75, 26, "buffer", "middle", "kk b") : ""}`;
        s += N.t(6, 24, "akker", "start", "kk b");
        s += `<rect x="90" y="40" width="250" height="110" class="water"/><rect x="90" y="140" width="250" height="10" class="hc"/>`;
        if (week && mest) for (let i = 0; i < Math.min(12, mest * (buf ? 0.6 : 1.4)); i++) s += `<circle cx="${70 + (i * 17) % 40}" cy="${44 + (i * 7) % 14}" r="2" class="oranje"/>`;
        s += `<rect x="90" y="40" width="250" height="${f(4 + w.A * 26)}" class="alg" opacity="${f(0.3 + w.A * 0.7)}"/>`;
        for (let i = 0; i < 8; i++) { const x = 104 + i * 30, h = 10 + w.P * 50; s += `<path d="M${x} 140 q${w.P > 0.5 ? -4 : 8} -${f(h / 2)} ${w.P > 0.5 ? 0 : 12} -${f(h)}" stroke="${w.P > 0.4 ? "var(--plant)" : "var(--h-o)"}" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
        const vis = Math.round(w.F * 4);
        for (let i = 0; i < 4; i++) { const x = 140 + i * 48, y = 92 + (i % 2) * 22; s += i < vis ? `<path d="M${x} ${y} q10 -7 20 0 q-10 7 -20 0 l-6 -5 v10 Z" class="oranje"/>` : week ? `<path d="M${x} 48 q10 7 20 0 q-10 -7 -20 0 l-6 5 v-10 Z" class="oranje" opacity=".55"/>` : ""; }
        s += N.t(336, 170, week ? `week ${week} van 12` : "begin van de zomer", "end", "k b");
        $("#g").innerHTML = N.svg(340, 176, "Sloot met algen, waterplanten en vissen", s);
        [["a", w.A], ["l", w.L], ["p", w.P], ["o", w.O], ["f", w.F]].forEach(([k, x]) => { $("#m" + k).style.width = pct(x); $("#t" + k).textContent = pct(x); });
        let u = "Druk op afspelen.";
        if (week) {
          if (w.F < 0.05) u = "<b>Vissterfte.</b> Veel algen → weinig licht → waterplanten sterven → bacteriën breken de dode resten af en gebruiken daarbij zuurstof → vissen stikken.";
          else if (w.O < 0.5) u = "<b>Zuurstof daalt.</b> Bacteriën breken veel dode algen en planten af en verbruiken daarbij zuurstof.";
          else if (w.P < 0.8) u = "<b>Waterplanten sterven</b> door lichtgebrek onder de algenlaag.";
          else if (w.A > 0.5) u = "<b>Algenbloei.</b> Door de extra nitraat en fosfaat groeien algen heel snel.";
          else u = week === 12 ? "<b>De sloot blijft gezond.</b> Er komen weinig voedingsstoffen in het water." : "Er komen voedingsstoffen in het water. Algen groeien.";
        }
        $("#uit").innerHTML = u;
      };
      const speel = () => {
        clearInterval(timer); run = N.eutroRun(mest, buf); week = 0;
        if (verminderd()) { week = 12; teken(); laatst = { mest, buf, F: run[11].F }; return; }
        timer = setInterval(() => { week++; teken(); if (week >= 12) { clearInterval(timer); laatst = { mest, buf, F: run[11].F }; } }, 450);
      };
      const reset = () => { clearInterval(timer); run = null; week = 0; laatst = null; teken(); };
      $("#m").oninput = (e) => { mest = +e.target.value; reset(); };
      $("#bf").onclick = () => { buf = !buf; reset(); };
      $("#sp").onclick = speel;
      api.opruimen(() => clearInterval(timer));
      teken();
      missies($("#op"), api, [
        { t: "Zet de mest op **heel veel** (8 of meer), zonder bufferstrook, en speel de zomer af. Controleer daarna.", test: () => (laatst && laatst.mest >= 8 && !laatst.buf ? (laatst.F < 0.05 ? true : "Speel de zomer helemaal af.") : "Zet de mest op 8 of hoger, bufferstrook uit, en speel de zomer af tot week 12."), goed: "De vissen sterven. Dat komt niet door de mest zelf, maar door zuurstofgebrek: afbraak van dode algen en planten kost zuurstof." },
        { t: "Wat is de **grootste** hoeveelheid mest (zonder bufferstrook) waarbij de vissen de zomer nog overleven? Speel af en controleer.", test: () => (!laatst || laatst.buf ? "Speel een zomer af zonder bufferstrook." : laatst.F < 0.05 ? "De vissen gingen dood. Probeer minder mest." : laatst.mest < 7 ? "De vissen overleven, maar het kan met nog iets meer mest. Probeer hoger." : true), goed: "Bij 7 overleven ze nog net; bij 8 gaat het mis. Een ecosysteem kan een beetje extra voeding hebben, maar te veel slaat om." },
        { t: "Zet de mest op **10** en leg een **bufferstrook** aan. Overleven de vissen nu? Speel af en controleer.", test: () => (laatst && laatst.mest === 10 && laatst.buf ? true : "Mest op 10, bufferstrook aan, en speel de zomer af."), goed: "Een onbemeste strook langs de sloot vangt een deel van de mest op voordat het water erin spoelt. Nog beter is minder mest gebruiken." }
      ], "Eutrofiering: te veel voedingsstoffen (nitraat en fosfaat) → algenbloei → minder licht → waterplanten sterven → afbraak door bacteriën kost zuurstof → vissterfte. Oplossingen: minder bemesten, mest beter verdelen in de tijd, bufferstroken.");
    }
  });

  // ================= 7. Jong of oud bos =================
  TW.widget("bosco2", {
    titel: "Jong bos of oud bos: wie legt CO₂ vast?", icoon: "🌳",
    uitleg: "Schuif met de leeftijd van een bos. De groene balk is de CO₂-opname door fotosynthese, de rode de afgifte door dissimilatie van de bomen en afbraak van dode resten door het bodemleven. Netto vastleggen = opname min afgifte.",
    maak(el, api) {
      let jaar = 10;
      const op = N.bos.op, af = N.bos.af, net = (x) => op(x) - af(x);
      let piek = 0; for (let x = 0; x <= 150; x++) if (net(x) > net(piek)) piek = x;
      const voorraad = (x) => { let s = 0; for (let t = 0; t < x; t++) s += net(t); return s; };
      const vmax = voorraad(150);
      el.innerHTML = `<div id="g"></div><label class="schuif"><span>Leeftijd van het bos</span><output id="oj"></output><input id="j" type="range" min="0" max="150" step="1" value="10"></label>
        <div class="meters"><div class="meter groen"><span>opname</span><i><b id="mo"></b></i><span id="to"></span></div>
        <div class="meter rood"><span>afgifte</span><i><b id="ma"></b></i><span id="ta"></span></div>
        <div class="meter"><span>netto vastleggen</span><i><b id="mn"></b></i><span id="tn"></span></div>
        <div class="meter oranje"><span>koolstof opgeslagen</span><i><b id="mv"></b></i><span id="tv"></span></div></div>
        <p class="klein">Schematisch model: geen echte meetwaarden, alleen de vorm klopt.</p><div id="op"></div>`;
      const $ = (s) => el.querySelector(s);
      const pc = (x) => Math.round(x * 100);
      const teken = () => {
        $("#oj").textContent = jaar + " jaar";
        const g = Math.min(1, 0.15 + op(jaar) * 0.9), hoogte = 20 + g * 120;
        let s = `<rect x="0" y="0" width="340" height="170" class="lucht"/><rect x="0" y="160" width="340" height="20" class="ha"/>`;
        [70, 170, 270].forEach((x, i) => {
          const h = hoogte * (i === 1 ? 1 : 0.85);
          s += `<rect x="${x - 4 - g * 3}" y="${f(160 - h * 0.45)}" width="${f(8 + g * 6)}" height="${f(h * 0.45)}" class="stam"/><ellipse cx="${x}" cy="${f(160 - h * 0.6)}" rx="${f(12 + g * 30)}" ry="${f(h * 0.33)}" class="plant"/>`;
        });
        if (jaar > 60) s += N.korrels(10, 162, 320, 16, Math.round(jaar / 6), 2, "ho");
        s += N.pijl(36, 20, 36, 60, "c-g dik", 8) + N.t(44, 24, "CO₂ in", "start", "k b pg");
        s += N.pijl(304, 60 + (1 - af(jaar)) * 20, 304, 18, "c-r", 7) + N.t(298, 22, "CO₂ uit", "end", "k b pr");
        $("#g").innerHTML = N.svg(340, 180, "Bos van " + jaar + " jaar", s);
        [["o", op(jaar)], ["a", af(jaar)], ["n", net(jaar) / net(piek)], ["v", voorraad(jaar) / vmax]].forEach(([k, x]) => { $("#m" + k).style.width = pc(kl(x)) + "%"; $("#t" + k).textContent = pc(kl(x)); });
      };
      $("#j").oninput = (e) => { jaar = +e.target.value; teken(); };
      teken();
      missies($("#op"), api, [
        { t: "Zoek de leeftijd waarbij het bos **netto het meeste CO₂** per jaar vastlegt (netto-balk op zijn langst).", test: () => (Math.abs(jaar - piek) <= 6 ? true : jaar < piek ? "Nog niet: het bos groeit nog harder. Schuif iets verder." : "Te oud: de afgifte haalt de opname in. Schuif terug."), goed: "Een jong, hard groeiend bos legt netto het meest vast: veel fotosynthese, terwijl er nog weinig dood hout en strooisel is om af te breken." },
        { t: "Schuif naar een **oud bos** van 140 jaar of ouder. Kijk naar de netto-balk en controleer.", test: () => (jaar >= 140 ? true : "Schuif naar 140 jaar of ouder."), goed: "In een volgroeid bos zijn opname en afgifte ongeveer in evenwicht: netto legt het bijna niets meer vast. Maar kijk naar de oranje balk: er zit wel heel veel koolstof opgeslagen." },
        { t: "Wat is de beste conclusie?", opties: ["jonge bomen planten legt het meeste CO₂ extra vast, maar oud bos kappen laat juist veel CO₂ vrij", "oud bos kun je beter kappen, want het neemt geen CO₂ meer op", "oude bomen nemen meer CO₂ op, want ze hebben meer bladeren", "jong en oud bos leggen netto evenveel CO₂ vast"], goed: "Jong bos: groei = koolstof vastleggen in hout. Oud bos: evenwicht, maar wel een grote voorraad die bij kappen en verbranden weer CO₂ wordt.", fout: "Kijk naar het verschil tussen de netto-balk en de oranje voorraad-balk." }
      ], "Jonge, groeiende bomen leggen netto meer CO₂ vast dan oude bomen. In een volgroeid bos is de opname door fotosynthese ongeveer gelijk aan de afgifte door dissimilatie en afbraak. Een oud bos houdt wel veel koolstof vast: niet kappen.");
    }
  });
})();
