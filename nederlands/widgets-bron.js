// Interactieve onderdelen, deel 4: gedocumenteerd schrijven (bronnenbank met aantekeningen voor de toets, bronnenquiz en de feitkiezer voor het schrijfplan).
(function () {
  "use strict";
  const N = TW.NED, h = N.h, esc = TW.esc, shuffle = TW.shuffle;

  // ---------- gekozen feiten per argument (gedeeld met het schrijfplan) ----------
  // opslag "feitkeus": { [argument-id]: [feit- of deskundige-id, ...] }
  N.feitKeus = (argId) => (h.lees("feitkeus", {})[argId] || []).filter((id) => N.item(id));
  N.zetFeitKeus = (argId, lijst) => { const k = h.lees("feitkeus", {}); k[argId] = lijst; h.schrijf("feitkeus", k); };
  const alleItems = (b) => b.feiten.map((f) => f.id).concat(b.deskundigen.map((d) => d.id));
  const itemTekst = (id) => { const r = N.item(id); return r.soort === "feit" ? r.item.t : `${r.item.naam} (${r.item.rol}): ${r.item.t}`; };

  // Feitkiezer: lijst met voorgestelde feiten, plus elke andere bron. onWijzig wordt na elke keuze aangeroepen.
  N.feitKiezer = function (el, argId, voorstel, onWijzig) {
    let open = 0;
    function teken() {
      const keus = N.feitKeus(argId), b = open ? N.bron(open) : null;
      const knop = (id) => { const r = N.item(id), aan = keus.includes(id);
        return `<button class="nl-feit ${aan ? "aan" : ""} ${r.soort === "deskundige" ? "desk" : ""}" data-f="${id}" aria-pressed="${aan}"><span>${r.soort === "deskundige" ? "👤 " : ""}${esc(itemTekst(id))}</span><em>${esc(N.verwijsHaakjes(r.b))} ${aan ? "✓" : "+"}</em></button>`; };
      el.innerHTML = `${voorstel && voorstel.length ? `<p class="meta">Past goed bij dit argument:</p>${voorstel.filter((id) => N.item(id)).map(knop).join("")}` : ""}
        <p class="meta">Ander feit of andere deskundige? Kies een bron:</p>
        <div class="nl-bronnrs">${N.BRONNEN.map((x) => `<button class="btn ${open === x.nr ? "aan" : ""}" data-b="${x.nr}" aria-label="Bron ${x.nr}: ${esc(N.verwijs(x))}">${x.nr}</button>`).join("")}</div>
        ${b ? `<p class="meta"><b>Bron ${b.nr}</b> · ${esc(N.verwijs(b))} · ${esc(b.thema)}</p>${alleItems(b).map(knop).join("")}` : ""}
        ${keus.length ? `<div class="uit"><span class="meta">Zo haal je het aan (in je eigen woorden mag ook)</span>${keus.map((id) => `<p>${esc(N.aanhaal(id))}</p>`).join("")}</div>` : ""}`;
      el.querySelectorAll("[data-f]").forEach((k) => (k.onclick = () => {
        const id = k.dataset.f, l = N.feitKeus(argId);
        N.zetFeitKeus(argId, l.includes(id) ? l.filter((x) => x !== id) : l.concat(id)); teken(); if (onWijzig) onWijzig();
      }));
      el.querySelectorAll("[data-b]").forEach((k) => (k.onclick = () => { open = open === +k.dataset.b ? 0 : +k.dataset.b; teken(); }));
    }
    teken();
  };

  // ======================================================================
  // BRONNENBANK
  // ======================================================================
  TW.widget("bronnenbank", {
    titel: "Bronnenbank", icoon: "📚",
    uitleg: "De tien artikelen uit je aantekeningen, met feiten en deskundigen. Bekijk per bron hoe je iets netjes aanhaalt, kies feiten bij een argument en maak je aantekeningen voor de toets: daar heb je de artikelen niet bij je.",
    maak(el, api) {
      let tab = h.lees("bb:tab", "bronnen"), thema = "alle", argId = h.lees("bb:arg", "v1");
      const open = new Set(), toon = new Set();
      function kader() {
        el.innerHTML = `<div class="note let"><b>Let op</b> ${esc(N.BRON_LET)}</div>
          <div class="keuze">${[["bronnen", "Bronnen"], ["argument", "Bij een argument"], ["aant", "Aantekeningen"], ["lijst", "Bronnenlijst"]].map((t) => `<button class="btn ${tab === t[0] ? "aan" : ""}" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div><div class="nl-lijf"></div>`;
        el.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => { tab = b.dataset.tab; h.schrijf("bb:tab", tab); kader(); }));
        ({ bronnen, argument, aant, lijst })[tab](el.querySelector(".nl-lijf"));
      }

      function bronnen(w) {
        const themas = N.BRONNEN.map((b) => b.thema);
        const lijst = N.BRONNEN.filter((b) => thema === "alle" || b.thema === thema);
        w.innerHTML = `<label class="nl-veld"><span>Thema</span><select id="nl-thema"><option value="alle">Alle tien de bronnen</option>${themas.map((t) => `<option ${t === thema ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>
          ${lijst.map((b) => `<div class="nl-bronkaart ${open.has(b.nr) ? "open" : ""}">
            <button class="nl-argtitel" data-o="${b.nr}" aria-expanded="${open.has(b.nr)}"><span class="nl-kant">bron ${b.nr} · ${esc(b.thema)}</span><b>${esc(N.verwijs(b))}</b><small>${esc(b.titel)}</small></button>
            ${open.has(b.nr) ? `<div class="nl-arglijf">
              <p class="meta">${esc(N.bronLijstRegel(b))}</p>
              ${b.let ? `<p class="nl-bronlet">⚠️ ${esc(b.let)}</p>` : ""}
              <p><b>Feiten</b></p>${b.feiten.map((f) => regel(f.id, f.t)).join("")}
              <p><b>Deskundigen</b></p>${b.deskundigen.map((d) => regel(d.id, `${d.naam} (${d.rol}): ${d.t}${d.geenNaam ? ". De naam staat niet duidelijk in je aantekeningen: noem hem alleen als je hem in het artikel terugvindt." : ""}${d.zelf ? ". Let op: zij is ook de schrijver van het artikel." : ""}`)).join("")}
            </div>` : ""}</div>`).join("")}`;
        w.querySelector("#nl-thema").onchange = (e) => { thema = e.target.value; bronnen(w); };
        w.querySelectorAll("[data-o]").forEach((b) => (b.onclick = () => { const n = +b.dataset.o; if (open.has(n)) open.delete(n); else open.add(n); if (open.size >= 3) api.klaar(); bronnen(w); }));
        w.querySelectorAll("[data-z]").forEach((b) => (b.onclick = () => { const id = b.dataset.z; if (toon.has(id)) toon.delete(id); else toon.add(id); bronnen(w); }));
      }
      function regel(id, tekst) {
        return `<div class="nl-bronregel"><p>${esc(tekst)}</p><button class="btn klein" data-z="${id}" aria-expanded="${toon.has(id)}">${toon.has(id) ? "Verberg" : "Zo haal je het aan"}</button>
          ${toon.has(id) ? `<p class="nl-aanhaal">${esc(N.aanhaal(id))}</p>` : ""}</div>`;
      }

      function argument(w) {
        const plan = N.leesPlan ? N.leesPlan() : { args: [] };
        const eigen = (plan.args || []).filter((a) => a.eigen && a.tekst);
        const opties = N.BANK.filter((a) => !a.sjabloon).map((a) => [a.id, `${N.KANT_KORT[a.kant]}: ${a.kort}`]).concat(eigen.map((a) => [a.id, "Uit mijn plan: " + a.tekst.slice(0, 40)]));
        if (!opties.some((o) => o[0] === argId)) argId = "v1";
        const a = N.BANK.find((x) => x.id === argId) || eigen.find((x) => x.id === argId);
        const voorstel = a && a.feiten ? a.feiten : [];
        w.innerHTML = `<label class="nl-veld"><span>Welk argument wil je onderbouwen?</span><select id="nl-arg">${opties.map((o) => `<option value="${o[0]}" ${o[0] === argId ? "selected" : ""}>${esc(o[1])}</option>`).join("")}</select></label>
          <div class="uit"><span class="meta">Het argument</span><br>${esc(a ? a.tekst : "")}</div>
          ${a && a.kant === "tegen" ? `<p class="meta">Dit is een tegenargument. Kies feiten waarmee je het weerlegt.</p>` : ""}
          <div id="nl-kiezer"></div>
          <p class="meta">Je keuzes verschijnen ook in je schrijfplan bij dit argument.</p>`;
        w.querySelector("#nl-arg").onchange = (e) => { argId = e.target.value; h.schrijf("bb:arg", argId); argument(w); };
        N.feitKiezer(w.querySelector("#nl-kiezer"), argId, voorstel, () => { const k = h.lees("feitkeus", {}); if (Object.values(k).flat().length >= 3) api.klaar(); });
      }

      // Aantekeningen: wat je hebt gekozen, per bron bij elkaar. Op de toets heb je alleen dit bij je.
      function aant(w) {
        let overhoor = false; const zien = new Set();
        function teken() {
          const ids = [...new Set(Object.values(h.lees("feitkeus", {})).flat())].filter((id) => N.item(id));
          const rij = N.BRONNEN.filter((b) => ids.some((id) => N.item(id).b.nr === b.nr)).sort((a, b) => a.auteur.localeCompare(b.auteur, "nl") || a.jaar - b.jaar);
          const kop = (b) => `${b.kort} ${b.jaar}${b.krant ? ", " + b.krant : ""}`;
          if (!ids.length) {
            w.innerHTML = `<p>Op de toets heb je de artikelen niet bij je, alleen een paar aantekeningen. Kies eerst welke feiten je wilt gebruiken: dan staan ze hier per bron bij elkaar.</p><button class="btn big" id="nl-naar">Kies feiten bij een argument</button>`;
            w.querySelector("#nl-naar").onclick = () => { tab = "argument"; h.schrijf("bb:tab", tab); kader(); };
            return;
          }
          w.innerHTML = `<p class="meta">Op de toets heb je de artikelen niet bij je, alleen een paar aantekeningen. Dit heb je gekozen: ${ids.length} ${ids.length === 1 ? "punt" : "punten"} uit ${rij.length} ${rij.length === 1 ? "bron" : "bronnen"}.</p>
            ${ids.length > 8 ? `<div class="note let"><b>Let op</b> Dat is veel voor een paar aantekeningen. Houd per argument het sterkste feit over.</div>` : ""}
            <div class="keuze"><button class="btn ${!overhoor ? "aan" : ""}" data-oh="0">Lezen</button><button class="btn ${overhoor ? "aan" : ""}" data-oh="1">Overhoor mezelf</button></div>
            ${overhoor ? `<p class="meta">Uit welke bron komt het feit? Bedenk auteur en jaar en tik dan op de regel.</p>${ids.map((id) => `<button class="nl-feit ${zien.has(id) ? "aan" : ""}" data-zie="${id}" aria-expanded="${zien.has(id)}"><span>${esc(itemTekst(id))}</span><em>${zien.has(id) ? esc(N.verwijsHaakjes(N.item(id).b)) : "Welke auteur, welk jaar?"}</em></button>`).join("")}`
              : `<div class="nl-bronlijst nl-aant">${rij.map((b) => `<b>${esc(kop(b))}</b>${ids.filter((id) => N.item(id).b.nr === b.nr).map((id) => `<p>${esc(itemTekst(id))}</p>`).join("")}`).join("")}</div>
            <button class="btn big" id="nl-kop">Kopieer aantekeningen</button>
            <div class="note tip"><b>Tip</b> Neem dit met de hand over, zo kort als het kan: auteur, jaar, het getal of de naam en een paar steekwoorden. Bijvoorbeeld: Demkes 2020: 173 kledingstukken, 40 per jaar weg. De zin maak je op de toets zelf.</div>`}
            <p class="meta">Andere feiten? Pas je keuze aan bij 'Bij een argument' of in je schrijfplan.</p>`;
          w.querySelectorAll("[data-oh]").forEach((b) => (b.onclick = () => { overhoor = b.dataset.oh === "1"; zien.clear(); teken(); }));
          w.querySelectorAll("[data-zie]").forEach((b) => (b.onclick = () => { const id = b.dataset.zie; if (zien.has(id)) zien.delete(id); else zien.add(id); teken(); }));
          const k = w.querySelector("#nl-kop");
          if (k) k.onclick = (e) => h.kopieer("Aantekeningen\n" + rij.map((b) => kop(b) + "\n" + ids.filter((id) => N.item(id).b.nr === b.nr).map((id) => "- " + itemTekst(id)).join("\n")).join("\n"), e.target);
        }
        teken();
      }

      function lijst(w) {
        const k = h.lees("feitkeus", {}), gebruikt = new Set(Object.values(k).flat().map((id) => N.item(id)).filter(Boolean).map((r) => r.b.nr));
        let alleen = gebruikt.size > 0;
        function teken() {
          const rij = N.BRONNEN.filter((b) => !alleen || gebruikt.has(b.nr)).slice().sort((a, b) => a.auteur.localeCompare(b.auteur, "nl") || a.jaar - b.jaar);
          w.innerHTML = `<p class="meta">Een bronnenlijst staat onder je tekst, op alfabet van de achternaam van de auteur. Per bron: auteur, jaar en datum, titel, krant.</p>
            ${gebruikt.size ? `<div class="keuze"><button class="btn ${alleen ? "aan" : ""}" data-a="1">Bronnen die ik gebruik (${gebruikt.size})</button><button class="btn ${!alleen ? "aan" : ""}" data-a="0">Alle tien</button></div>` : `<p class="meta">Kies bij 'Bij een argument' feiten, dan zie je hier alleen de bronnen die je gebruikt.</p>`}
            <div class="nl-bronlijst"><b>Bronnen</b>${rij.map((b) => `<p>${esc(N.bronLijstRegel(b))}</p>`).join("")}</div>
            <button class="btn big" id="nl-kop">Kopieer bronnenlijst</button>
            <div class="note tip"><b>Tip</b> Twee artikelen van dezelfde auteur? Zet het oudste eerst. In de tekst houd je ze uit elkaar met het jaartal: Demkes (2018) en Demkes (2020).</div>`;
          w.querySelectorAll("[data-a]").forEach((b) => (b.onclick = () => { alleen = b.dataset.a === "1"; teken(); }));
          w.querySelector("#nl-kop").onclick = (e) => h.kopieer("Bronnen\n" + rij.map(N.bronLijstRegel).join("\n"), e.target);
        }
        teken();
      }
      kader();
    }
  });

  // ======================================================================
  // BRONNENQUIZ: welke bron hoort bij dit feit of deze deskundige?
  // ======================================================================
  // Feiten die in twee bronnen staan: die bronnen zijn dan geen afleider.
  const DUBBEL = { "3d": [7], "7d": [3], "2d": [4], "4b": [2], "2y": [5], "5x": [2], "5b": [2] };
  function vragen() {
    const items = N.BRONNEN.flatMap((b) => alleItems(b).map((id) => ({ id, b })));
    return shuffle(items).slice(0, 10).map((it, n) => ({ ...it, soort: n % 3 === 2 ? "verwijs" : "bron" }));
  }
  TW.widget("bronquiz", {
    titel: "Welke bron?", icoon: "🔎",
    uitleg: "Tien vragen: uit welk artikel komt dit feit of deze deskundige, en hoe verwijs je er goed naar? Zo leer je je bronnen kennen voor de toets.",
    maak(el, api) {
      h.ronde(el, api, {
        naam: "bronquiz", items: vragen,
        teken(it, w, klaar) {
          const r = N.item(it.id), mijd = [it.b.nr].concat(DUBBEL[it.id] || []);
          const wat = r.soort === "feit" ? `<p class="meta">Feit</p><p class="nl-spzin">${esc(r.item.t)}</p>` : `<p class="meta">Deskundige</p><p class="nl-spzin">${esc(r.item.naam)} (${esc(r.item.rol)}) ${esc(r.item.t)}.</p>`;
          let opties, goed;
          if (it.soort === "bron") {
            const af = shuffle(N.BRONNEN.filter((b) => !mijd.includes(b.nr))).slice(0, 3);
            opties = shuffle([it.b].concat(af)).map((b) => [String(b.nr), `${N.verwijs(b)}: ${b.titel}`]);
            goed = String(it.b.nr);
          } else {
            const b = it.b, desk = b.deskundigen.find((d) => !d.geenNaam && !d.zelf);
            const fout = [`(${b.kort}, ${b.jaar + (b.jaar === 2024 ? -1 : 1)})`, b.krant ? `(${b.krant}, ${b.jaar})` : `(${b.kort}, ${b.datum})`, desk ? `(${desk.naam.replace(/ \(.*\)$/, "")}, ${b.jaar})` : `(${b.titel.split(" ").slice(0, 3).join(" ")}, ${b.jaar})`];
            opties = shuffle([N.verwijsHaakjes(b)].concat(fout)).map((o) => [o, o]);
            goed = N.verwijsHaakjes(b);
          }
          w.innerHTML = `${wat}<p class="vraag">${it.soort === "bron" ? (r.soort === "feit" ? "Uit welk artikel komt dit feit?" : "In welk artikel komt deze deskundige aan het woord?") : `Dit komt uit bron ${it.b.nr}. Welke verwijzing tussen haakjes is goed?`}</p>
            <div class="nl-vr1">${opties.map((o) => `<button class="opt" data-k="${esc(o[0])}">${esc(o[1])}</button>`).join("")}</div>`;
          w.querySelectorAll("[data-k]").forEach((k) => (k.onclick = () => {
            const juist = k.dataset.k === goed;
            w.querySelectorAll("[data-k]").forEach((x) => { x.disabled = true; if (x.dataset.k === goed) x.classList.add("goed"); });
            if (!juist) k.classList.add("fout");
            const uitleg = it.soort === "bron"
              ? `<p>Dit staat in bron ${it.b.nr}: ${esc(N.bronLijstRegel(it.b))}</p><p class="nl-aanhaal">${esc(N.aanhaal(it.id))}</p>`
              : `<p>Tussen de haakjes komen de achternaam van de <b>auteur</b> van het artikel en het <b>jaar</b>. Niet de krant, niet de datum en niet de deskundige: die noem je in de zin zelf.</p><p class="nl-aanhaal">${esc(N.aanhaal(it.id))}</p>`;
            klaar(juist, uitleg);
          }));
        }
      });
    }
  });
})();
