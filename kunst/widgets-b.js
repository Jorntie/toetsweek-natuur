// widgets-b.js: interactieve onderdelen voor de tweede helft (fotografie en film, muziek/dans/drama, kunstanalyse).
// Alle namen beginnen met "b", alle eigen CSS-klassen met ".kb-".
(function () {
  "use strict";
  const B = (TW.KUAB = TW.KUAB || {});
  const esc = TW.esc, shuffle = TW.shuffle;
  const OPSLAG = "twb:kunst:";

  const lees = (k, d) => { try { const r = JSON.parse(localStorage.getItem(OPSLAG + k)); return r == null ? d : r; } catch (e) { return d; } };
  const schrijf = (k, v) => { try { localStorage.setItem(OPSLAG + k, JSON.stringify(v)); } catch (e) { /* geen opslag: werkt door */ } };
  const scrollNaar = (n) => { if (!n) return; const rustig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; n.scrollIntoView({ block: "nearest", behavior: rustig ? "auto" : "smooth" }); };

  // ---------- het schema: aspecten per discipline ----------
  const THEATER = ["Decor/locatie", "Kostuums, grime, hairstyling", "Rekwisieten/attributen", "Geluid"];
  const DISC = (B.DISC = {
    beeldend: { naam: "Beeldend en architectuur", kort: "Beeldend", iii: "Beeldende vormgeving", iv: "Materiaal en techniek", a3: ["Vorm", "Ruimte", "Licht", "Kleur", "Compositie"], a4: ["Materiaal", "Techniek en hanteringswijze"] },
    drama: { naam: "Drama/theater", kort: "Drama", iii: "Spelvormgeving", iv: "Theatervormgeving", a3: ["Lichaam", "Stem", "Speelstijl", "Mise-en-scène"], a4: THEATER },
    dans: { naam: "Dans", kort: "Dans", iii: "Dansvormgeving", iv: "Theatervormgeving", a3: ["Ruimte", "Tijd", "Kracht"], a4: THEATER },
    muziek: { naam: "Muziek", kort: "Muziek", iii: "Muziekvormgeving", iv: "Theatervormgeving", a3: ["Toonhoogte", "Toonduur", "Tempo", "Dynamiek", "Klankkleur"], a4: THEATER },
    film: { naam: "Film", kort: "Film", iii: "Filmtechnische vormgeving", iv: "Theatervormgeving", a3: ["Cameravoering", "Montage", "Spelvormgeving"], a4: THEATER }
  });
  const STAP = ["I Voorstelling", "II Inhoud", "III Vormgeving", "IV Materiaal/theater"];

  // Een ronde van n vragen met voortgang en eindscore.
  // cfg: { naam, items() → lijst, teken(item, el, klaar(juist, uitlegHtml)), na(fouten, goed, n) → html, kop(el) optioneel }
  function ronde(el, api, cfg) {
    let lijst, i, goed, fouten;
    function start() { lijst = cfg.items(); i = 0; goed = 0; fouten = []; toon(); }
    function toon() {
      el.innerHTML = `${cfg.kop ? cfg.kop() : ""}<div class="kb-kop"><span>Vraag ${i + 1} van ${lijst.length}</span><span>${goed} goed</span></div>
        <div class="bar"><i style="width:${Math.round((i / lijst.length) * 100)}%"></i></div><div class="kb-item kb-in"></div><div class="kb-na"></div>`;
      if (cfg.kopKlaar) cfg.kopKlaar(el, start);
      let af = false;
      cfg.teken(lijst[i], el.querySelector(".kb-item"), (juist, uitleg) => {
        if (af) return; af = true;
        if (juist) goed++; else fouten.push(lijst[i]);
        const na = el.querySelector(".kb-na");
        na.innerHTML = `<div class="uitleg ${juist ? "ok" : "nok"}"><b>${juist ? "Goed!" : "Niet goed"}</b>${uitleg || ""}</div>
          <button class="btn primary big">${i === lijst.length - 1 ? "Bekijk resultaat" : "Volgende"}</button>`;
        const knop = na.querySelector("button");
        knop.onclick = () => { i++; if (i < lijst.length) toon(); else einde(); };
        scrollNaar(knop);
      });
    }
    function einde() {
      api.klaar();
      const n = lijst.length, best = lees("best:" + cfg.naam, 0);
      if (goed > best) schrijf("best:" + cfg.naam, goed);
      const tekst = goed === n ? "Foutloos, knap gedaan!" : goed >= n * 0.75 ? "Mooi resultaat." : goed >= n * 0.5 ? "Je bent op weg. Lees de uitleg bij je fouten en speel nog een ronde." : "Lees de uitleg bij je fouten rustig door en probeer het opnieuw.";
      el.innerHTML = `${cfg.kop ? cfg.kop() : ""}<p class="kb-score">${goed}/${n}</p><p class="kb-score-sub">${tekst}${best ? ` Je record was ${Math.min(best, n)}.` : ""}</p>
        <div class="bar"><i style="width:${Math.round((goed / n) * 100)}%"></i></div>${cfg.na ? cfg.na(fouten, goed, n) : ""}
        <button class="btn primary big kb-weer">Nog een ronde</button>`;
      if (cfg.kopKlaar) cfg.kopKlaar(el, start);
      el.querySelector(".kb-weer").onclick = start;
    }
    start();
    return { start };
  }

  // knoppen maken en afhandelen; opties = [{ t, ok, sub }]
  function knoppen(w, vraag, opties, kol, cb) {
    const box = document.createElement("div");
    box.innerHTML = `<p class="kb-vraag">${vraag}</p><div class="kb-knoppen ${kol || ""}">${opties.map((o, n) => `<button class="kb-knop" data-n="${n}">${esc(o.t)}${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</button>`).join("")}</div>`;
    w.appendChild(box);
    box.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => {
      const o = opties[+b.dataset.n];
      box.querySelectorAll("[data-n]").forEach((k) => { k.disabled = true; if (opties[+k.dataset.n].ok) k.classList.add("goed"); });
      if (!o.ok) b.classList.add("fout"); else b.classList.add("aan");
      cb(o, box);
    }));
    scrollNaar(box);
    return box;
  }

  // ======================================================================
  // 1. ANALYSE-SORTEERDER
  // ======================================================================
  // per uitspraak: [tekst, stap 0-3, aspect (bij stap 2 en 3) of "", uitleg]
  const WERKEN = [
    { id: "hoop", d: "drama", titel: "Op hoop van zegen (Heijermans, 1900)",
      werk: "Je ziet een naturalistische opvoering van het toneelstuk over een vissersfamilie in een vissersdorp. De reder stuurt een slecht schip de zee op, omdat hij vooral aan winst denkt.",
      u: [
        ["Het is een naturalistisch toneelstuk: een drama over het leven van gewone vissers.", 0, "", "Wat voor soort theater het is, hoort bij stap I: de voorstelling."],
        ["Het stuk klaagt aan dat de reder winst belangrijker vindt dan het leven van de vissers.", 1, "", "De aanklacht is de boodschap van het stuk: dat is inhoud (stap II)."],
        ["Wie: een vissersfamilie. Waar: een vissersdorp. Waarom: armoede dwingt de mannen om op een slecht schip te varen.", 1, "", "De 5 W's (wie, wat, waar, wanneer, waarom) horen bij de inhoud van een toneelstuk."],
        ["De spelers praten op gewone gesprekstoon, in de alledaagse taal van vissers.", 2, "Stem", "Hoe de spelers hun stem gebruiken (toon, volume, uitspraak) valt onder spelvormgeving: stem."],
        ["Ze negeren het publiek en praten alleen met elkaar, alsof er een vierde wand is.", 2, "Speelstijl", "Naturalistisch spelen achter een vierde wand is een speelstijl."],
        ["De gebaren zijn klein en alledaags, zoals het boeten van een net.", 2, "Lichaam", "Houding, gebaren en bewegingen van de spelers vallen onder lichaam."],
        ["De moeder staat alleen vooraan bij het raam; de rest van de familie zit achter haar aan tafel.", 2, "Mise-en-scène", "Waar de spelers staan en hoe ze zich over het podium verdelen, heet mise-en-scène."],
        ["Het toneel is een driedimensionale huiskamer met echte meubels in plaats van een geschilderd doek.", 3, "Decor/locatie", "De ruimte waarin gespeeld wordt is het decor (theatervormgeving)."],
        ["De spelers dragen versleten, eenvoudige werkkleding.", 3, "Kostuums, grime, hairstyling", "Kleding van de spelers valt onder kostuums."],
        ["Je hoort buiten de storm huilen en de golven tegen de kust slaan.", 3, "Geluid", "Geluidseffecten horen bij de theatervormgeving: geluid."]
      ] },
    { id: "serp", d: "dans", titel: "Serpentinedans (Loïe Fuller, 1891)",
      werk: "Een danseres in een wijd gewaad met mouwen die zijn verlengd tot grote stoffen vleugels. Ze laat de stof golven en draait in het licht van gekleurde lampen.",
      u: [
        ["Het is een geïmproviseerde solodans van een danseres zonder klassieke balletopleiding.", 0, "", "Wat voor soort dans je ziet, hoort bij stap I."],
        ["De dans vertelt geen verhaal: het draait om de schoonheid van bewegende stof, licht en kleur.", 1, "", "Het concept van een dans (waar gaat het om?) is inhoud."],
        ["Ze maakt grote spiraalvormen met de stof, hoog boven haar hoofd.", 2, "Ruimte", "Vormen, richting en hoogte van bewegingen horen bij ruimte."],
        ["Het draaien gaat steeds sneller en vertraagt daarna weer.", 2, "Tijd", "Snelheid, ritme, versnellen en vertragen vallen onder tijd."],
        ["De bewegingen zijn vloeiend en licht, zonder harde stoten.", 2, "Kracht", "Hoeveel energie een beweging heeft (licht, krachtig, vloeiend, stotend) is kracht."],
        ["Haar mouwen zijn verlengd tot enorme stoffen vleugels.", 3, "Kostuums, grime, hairstyling", "Het gewaad is een kostuum. Bij Fuller is het kostuum bijna de hele act."],
        ["De wanden van haar theater zijn spiegels en ze danst op een draaiend plateau.", 3, "Decor/locatie", "Spiegelwanden en een draaiend plateau horen bij het decor."],
        ["Er klinkt muziek bij de dans.", 3, "Geluid", "Bij dans valt de begeleidende muziek onder geluid (theatervormgeving)."]
      ] },
    { id: "carmen", d: "muziek", titel: "Carmen (Bizet, 1875)",
      werk: "Je luistert en kijkt naar een opvoering van de opera. Carmen werkt in een tabaksfabriek in Sevilla, verleidt een soldaat en wordt aan het eind op het toneel vermoord.",
      u: [
        ["Het is een opera: zangers, koor en orkest brengen samen een verhaal.", 0, "", "Wat voor soort muziekstuk het is, hoort bij stap I."],
        ["Een realistisch verhaal over liefde, jaloezie en een vrouw uit de lagere klasse die slecht afloopt.", 1, "", "Verhaal en thema zijn inhoud (stap II)."],
        ["De melodie van Carmens lied zakt steeds in kleine stapjes omlaag.", 2, "Toonhoogte", "Of tonen stijgen of dalen, gaat over toonhoogte."],
        ["In de begeleiding herhaalt zich steeds hetzelfde patroon van lange en korte tonen.", 2, "Toonduur", "Lange en korte tonen (het ritme) vallen onder toonduur."],
        ["Het lied heeft een rustig, wiegend dansritme, niet gehaast.", 2, "Tempo", "Hoe snel de muziek gaat, is het tempo."],
        ["Aan het slot speelt het orkest heel luid.", 2, "Dynamiek", "Hard en zacht noem je dynamiek."],
        ["Je hoort Spaans getinte instrumenten, zoals castagnetten en een tamboerijn.", 2, "Klankkleur", "Welke instrumenten je hoort en hoe ze klinken, is klankkleur."],
        ["In deze opvoering draagt Carmen een rode jurk met een bloem in het haar.", 3, "Kostuums, grime, hairstyling", "Bij een opera bespreek je de kleding bij de theatervormgeving: kostuums."],
        ["Het decor toont een plein voor de fabriek in Sevilla.", 3, "Decor/locatie", "Waar het zich afspeelt op het toneel, is het decor."]
      ] },
    { id: "trein", d: "film", titel: "Aankomst van een trein (Lumière)",
      werk: "Een korte zwart-witfilm zonder geluid van nog geen minuut. Een stoomtrein rijdt een station binnen; reizigers stappen in en uit.",
      u: [
        ["Een heel korte, stille zwart-witfilm van een trein die een station binnenrijdt.", 0, "", "Wat je ziet en wat voor soort film het is: stap I."],
        ["De film vertelt geen verhaal: de makers willen laten zien wat de nieuwe techniek kan.", 1, "", "De bedoeling van de makers is inhoud (stap II)."],
        ["De camera staat stil op het perron; de trein komt schuin op de kijker af.", 2, "Cameravoering", "Plaats en standpunt van de camera horen bij cameravoering."],
        ["Het kader blijft de hele film hetzelfde: de camera draait of beweegt niet.", 2, "Cameravoering", "Of de camera beweegt (pan, travelling) of stilstaat, valt onder cameravoering."],
        ["Er wordt niet geknipt: de hele film is één doorlopend shot.", 2, "Montage", "Montage gaat over het knippen en plakken van shots. Hier is er geen."],
        ["Door het schuine standpunt lopen de rails als een diagonaal door het beeld, wat diepte geeft.", 2, "Cameravoering", "Bij film ontstaat de compositie door kader en standpunt van de camera: cameravoering."],
        ["De film is opgenomen op een echt station, niet in een studio.", 3, "Decor/locatie", "De plek van de opname valt bij film onder theatervormgeving: decor/locatie."]
      ] },
    { id: "crystal", d: "beeldend", titel: "Crystal Palace (Paxton, 1851)",
      werk: "Het enorme tentoonstellingsgebouw voor de eerste wereldtentoonstelling in Londen. Het lijkt op een reusachtige broeikas.",
      u: [
        ["Een enorm tentoonstellingsgebouw dat eruitziet als een broeikas.", 0, "", "Wat je ziet: stap I."],
        ["Het gebouw moest laten zien hoe sterk Groot-Brittannië was als industrie- en handelsnatie.", 1, "", "De boodschap van het gebouw is inhoud (stap II)."],
        ["Het bestaat uit rechte lijnen en rechthoekige vlakken, met een gebogen dak boven het middendeel.", 2, "Vorm", "Lijnen, vlakken en de vormen van het gebouw horen bij vorm."],
        ["Binnen is één grote, open ruimte zonder dragende muren.", 2, "Ruimte", "Hoe de binnenruimte werkt (open, groot, diep) is ruimte."],
        ["Door de glazen wanden en het glazen dak valt overal daglicht naar binnen.", 2, "Licht", "Waar het licht vandaan komt en hoe het valt, is licht."],
        ["Dezelfde onderdelen herhalen zich in een regelmatig ritme over de hele gevel.", 2, "Compositie", "De ordening en herhaling van onderdelen is compositie."],
        ["Het is gebouwd van gietijzer en glas.", 3, "Materiaal", "Waarvan het gemaakt is: materiaal."],
        ["Prefab onderdelen uit de fabriek werden op de bouwplaats gemonteerd (staalskeletbouw).", 3, "Techniek en hanteringswijze", "Hoe het gemaakt is: techniek."]
      ] }
  ];

  TW.widget("banalyse", {
    titel: "Analyse-sorteerder", icoon: "🧩",
    uitleg: "Kies een werk. Bij elke uitspraak bepaal je bij welke stap van het schema ze hoort. Hoort ze bij stap III of IV, dan kies je ook het aspect.",
    maak(el, api) {
      let werk = WERKEN.find((w) => w.id === lees("analysewerk", "")) || WERKEN[0];
      const kop = () => `<div class="kb-tabs">${WERKEN.map((w) => `<button class="kb-knop ${w === werk ? "aan" : ""}" data-w="${w.id}">${esc(DISC[w.d].kort)}</button>`).join("")}</div>
        <div class="kb-werk"><b>${esc(werk.titel)}</b>${esc(werk.werk)}</div>`;
      const kopKlaar = (e, start) => e.querySelectorAll("[data-w]").forEach((b) => (b.onclick = () => { werk = WERKEN.find((w) => w.id === b.dataset.w); schrijf("analysewerk", werk.id); start(); }));
      ronde(el, api, {
        naam: "analyse", kop, kopKlaar,
        items: () => shuffle(werk.u.slice()),
        teken(it, w, klaar) {
          const ds = DISC[werk.d];
          w.innerHTML = `<div class="kb-uitspraak">${esc(it[0])}</div>`;
          const stapNaam = (n) => n === 2 ? `III ${ds.iii}` : n === 3 ? `IV ${ds.iv}` : STAP[n];
          knoppen(w, "Bij welke stap hoort dit?", [0, 1, 2, 3].map((n) => ({ t: stapNaam(n), ok: n === it[1], n })), "", (o) => {
            if (!o.ok) return klaar(false, `<p>Dit hoort bij <b>${esc(stapNaam(it[1]))}</b>${it[2] ? `, aspect <b>${esc(it[2])}</b>` : ""}. ${esc(it[3])}</p>`);
            if (it[1] < 2) return klaar(true, `<p>${esc(it[3])}</p>`);
            const lijst = it[1] === 2 ? ds.a3 : ds.a4;
            knoppen(w, "Welk aspect?", lijst.map((a) => ({ t: a, ok: a === it[2] })), lijst.length === 3 ? "kb-drie" : "", (o2) => {
              klaar(o2.ok, `<p>${o2.ok ? "" : `Het aspect is <b>${esc(it[2])}</b>. `}${esc(it[3])}</p>`);
            });
          });
        },
        na(fouten) {
          if (!fouten.length) return `<div class="model"><b>Alles op de goede plek.</b><p>Probeer nu een werk uit een andere discipline: elke discipline heeft eigen aspecten bij stap III.</p></div>`;
          const ds = DISC[werk.d], naam = (n) => n === 2 ? `III ${ds.iii}` : n === 3 ? `IV ${ds.iv}` : STAP[n];
          return `<div class="model"><b>Nog eens bekijken</b>${fouten.map((f) => `<p>${esc(f[0])}<br><b>${esc(naam(f[1]))}${f[2] ? " · " + esc(f[2]) : ""}</b></p>`).join("")}</div>`;
        }
      });
    }
  });

  // ======================================================================
  // 2. WELKE DISCIPLINE, WELK ASPECT?
  // ======================================================================
  // [uitspraak, discipline, aspect, uitleg]
  const ASPECT = [
    ["De schilder gebruikt vooral blauw en groen, waardoor het werk koel en rustig aanvoelt.", "beeldend", "Kleur", "Warme en koude kleuren en de sfeer die ze geven horen bij kleur."],
    ["De belangrijkste figuren vormen samen een driehoek, met het hoofd van de moeder bovenaan.", "beeldend", "Compositie", "Hoe de vormen in het vlak geordend zijn (hier een driehoekscompositie) is compositie."],
    ["Door lijnperspectief lijkt de straat ver de diepte in te lopen.", "beeldend", "Ruimte", "Diepte suggereren in een plat vlak (perspectief, overlapping) hoort bij ruimte."],
    ["Het licht valt fel van links, waardoor er harde slagschaduwen ontstaan.", "beeldend", "Licht", "Lichtval, schaduw en contrast tussen licht en donker horen bij licht."],
    ["De figuren zijn vereenvoudigd tot platte vlakken met een donkere contourlijn.", "beeldend", "Vorm", "Lijnen, contouren en hoe vormen zijn weergegeven (gestileerd, plat) is vorm."],
    ["Je ziet dikke, grove penseelstreken: de verf is pasteus opgebracht.", "beeldend", "Techniek en hanteringswijze", "Hoe de kunstenaar het materiaal heeft verwerkt (de toets) is hanteringswijze."],
    ["Het beeld is gegoten in brons.", "beeldend", "Materiaal", "Waarvan het werk gemaakt is, is materiaal."],
    ["De actrice fluistert haar tekst, alsof ze bang is dat iemand haar hoort.", "drama", "Stem", "Volume, toon en tempo van spreken vallen onder stem."],
    ["De acteur staat voorovergebogen met hangende schouders.", "drama", "Lichaam", "Houding en gebaren vallen onder lichaam."],
    ["De spelers overdrijven hun gebaren en spreken het publiek rechtstreeks toe.", "drama", "Speelstijl", "Overdreven of juist natuurgetrouw spelen is een speelstijl."],
    ["De twee ruziënde personages staan ver uit elkaar, elk aan een kant van het podium.", "drama", "Mise-en-scène", "De plaats van de spelers op het podium is mise-en-scène."],
    ["Het gezicht van de oude man is wit geschminkt met diepe rimpels.", "drama", "Kostuums, grime, hairstyling", "Schmink heet grime."],
    ["Het toneel is ingericht als een burgerlijke huiskamer met behang en ramen.", "drama", "Decor/locatie", "De ruimte waarin gespeeld wordt is het decor."],
    ["De hoofdpersoon houdt de hele scène een brief in haar hand.", "drama", "Rekwisieten/attributen", "Een voorwerp dat een speler gebruikt, is een rekwisiet of attribuut."],
    ["Tijdens de scène hoor je onweer en regen.", "drama", "Geluid", "Geluidseffecten vallen onder geluid."],
    ["De dansers bewegen dicht bij de grond en rollen over de vloer.", "dans", "Ruimte", "Het niveau (hoog, midden, laag) hoort bij ruimte."],
    ["De dansers maken plotselinge, stotende bewegingen.", "dans", "Kracht", "Hoeveel energie een beweging heeft, is kracht."],
    ["De bewegingen worden steeds sneller, tot alle dansers ineens stilstaan.", "dans", "Tijd", "Versnellen, vertragen en stilstand horen bij tijd."],
    ["De groep loopt in een grote cirkel over het podium.", "dans", "Ruimte", "Looplijnen en groepsvormen horen bij ruimte."],
    ["De danseres beweegt licht en zwevend, bijna zonder gewicht.", "dans", "Kracht", "Licht tegenover krachtig is een kwestie van kracht."],
    ["De dansers bewegen na elkaar: de een begint, de ander volgt een tel later.", "dans", "Tijd", "Na elkaar of tegelijk bewegen gaat over timing: tijd."],
    ["De melodie springt omhoog naar een heel hoge noot.", "muziek", "Toonhoogte", "Hoog en laag is toonhoogte."],
    ["De violen spelen lang aangehouden tonen.", "muziek", "Toonduur", "Hoe lang een toon klinkt, is toonduur."],
    ["Het stuk begint zacht en wordt steeds harder.", "muziek", "Dynamiek", "Harder worden heet crescendo: dat is dynamiek."],
    ["De muziek gaat steeds sneller.", "muziek", "Tempo", "Sneller worden heet accelerando: dat is tempo."],
    ["Je hoort de warme, donkere klank van een cello.", "muziek", "Klankkleur", "De typische klank van een instrument of stem is klankkleur."],
    ["Dezelfde melodie wordt eerst door een fluit en daarna door een trompet gespeeld.", "muziek", "Klankkleur", "Dezelfde tonen klinken anders op een ander instrument: klankkleur."],
    ["De camera filmt het gezicht van de vrouw van heel dichtbij.", "film", "Cameravoering", "Het kader (hier een close-up) hoort bij cameravoering."],
    ["De camera kijkt van onderen op naar de dictator, die daardoor machtig lijkt.", "film", "Cameravoering", "Het standpunt (kikvorsperspectief) hoort bij cameravoering."],
    ["Beelden van de rijdende trein en de wachtende vrouw worden snel na elkaar getoond.", "film", "Montage", "Shots afwisselen (parallelmontage) is montage."],
    ["Na een shot van een zonsondergang springt de film naar de volgende ochtend.", "film", "Montage", "Een sprong in de tijd ontstaat door montage."],
    ["De acteur speelt ingehouden: alleen zijn ogen verraden zijn angst.", "film", "Spelvormgeving", "Hoe acteurs spelen, valt bij film onder spelvormgeving."],
    ["De camera rijdt naast de rennende man mee.", "film", "Cameravoering", "Een camerabeweging (travelling) hoort bij cameravoering."]
  ];

  TW.widget("baspect", {
    titel: "Welke discipline, welk aspect?", icoon: "🎯",
    uitleg: "Lees de waarneming. Kies eerst de discipline en daarna het aspect uit het schema waar de uitspraak over gaat.",
    maak(el, api) {
      ronde(el, api, {
        naam: "aspect",
        items() {
          // uit elke discipline twee, aangevuld tot tien
          const per = {}; shuffle(ASPECT.slice()).forEach((x) => { (per[x[1]] = per[x[1]] || []).push(x); });
          let kies = []; Object.values(per).forEach((l) => { kies = kies.concat(l.slice(0, 2)); });
          const rest = shuffle(ASPECT.filter((x) => !kies.includes(x)));
          return shuffle(kies.concat(rest.slice(0, 10 - kies.length)));
        },
        teken(it, w, klaar) {
          w.innerHTML = `<div class="kb-uitspraak">${esc(it[0])}</div>`;
          knoppen(w, "Welke discipline?", Object.keys(DISC).map((k) => ({ t: DISC[k].kort, ok: k === it[1] })), "", (o) => {
            if (!o.ok) return klaar(false, `<p>Dit gaat over <b>${esc(DISC[it[1]].naam)}</b>, aspect <b>${esc(it[2])}</b>. ${esc(it[3])}</p>`);
            const ds = DISC[it[1]], lijst = it[1] === "beeldend" ? ds.a3.concat(ds.a4) : ds.a3.concat(THEATER);
            knoppen(w, "Welk aspect?", lijst.map((a) => ({ t: a, ok: a === it[2], sub: ds.a3.includes(a) ? "III" : "IV" })), "", (o2) => {
              klaar(o2.ok, `<p>${o2.ok ? "" : `Het aspect is <b>${esc(it[2])}</b>. `}${esc(it[3])}</p>`);
            });
          });
        },
        na(fouten) {
          if (!fouten.length) return `<div class="model"><b>Je kent de vaktermen.</b><p>Gebruik ze in je antwoorden: een examinator zoekt naar het juiste aspect én een concrete waarneming.</p></div>`;
          return `<div class="model"><b>Nog eens bekijken</b>${fouten.map((f) => `<p>${esc(f[0])}<br><b>${esc(DISC[f[1]].kort)} · ${esc(f[2])}</b></p>`).join("")}</div>`;
        }
      });
    }
  });

  // ======================================================================
  // 3. KIJK DOOR DE ZOEKER: kader, standpunt en compositie
  // ======================================================================
  const KADER = { totaal: "Totaalshot", medium: "Medium shot", closeup: "Close-up", detail: "Detail (extreme close-up)" };
  const STANDP = { vogel: "Vogelperspectief", oog: "Ooghoogte", kikker: "Kikvorsperspectief" };
  const COMP = { symmetrisch: "Symmetrisch", asymmetrisch: "Asymmetrisch", centraal: "Centraal", diagonaal: "Diagonaal", driehoek: "Driehoek", horizontaal: "Horizontaal" };
  const KADER_U = {
    totaal: "Je ziet de hele persoon met veel omgeving. Zo laat je zien waar het verhaal zich afspeelt.",
    medium: "Je ziet de persoon vanaf het middel. Goed voor gesprekken: je ziet gezicht en gebaren.",
    closeup: "Het gezicht vult het beeld. Zo komt de emotie dichtbij.",
    detail: "Eén klein onderdeel, zoals een oog of een hand, vult het hele beeld. Dat geeft nadruk of spanning."
  };
  const STANDP_U = {
    vogel: "De camera kijkt van boven naar beneden. Het personage lijkt klein, eenzaam of kwetsbaar.",
    oog: "De camera staat op ooghoogte. Dat voelt neutraal: je kijkt als gelijke naar het personage.",
    kikker: "De camera kijkt van onderen omhoog. Het personage lijkt groot, machtig of bedreigend."
  };
  const COMP_U = {
    symmetrisch: "Links en rechts zijn elkaars spiegelbeeld rond een middenas. Dat geeft rust, evenwicht en plechtigheid.",
    asymmetrisch: "De helften zijn ongelijk, maar een grote vorm wordt in evenwicht gehouden door een kleine. Dat oogt spontaner.",
    centraal: "De hoofdvorm staat in het midden en trekt alle aandacht.",
    diagonaal: "De vormen liggen langs een schuine lijn. Dat geeft beweging, diepte en dynamiek.",
    driehoek: "De vormen vormen samen een driehoek of piramide. Dat geeft stevigheid en vaak een rangorde (wie staat bovenaan?).",
    horizontaal: "Horizontale lijnen en lagen overheersen. Dat geeft rust en weidsheid."
  };
  const EFFECT = [
    ["kader", "closeup", "Je wilt dat de kijker de angst op het gezicht van de hoofdpersoon goed ziet."],
    ["kader", "totaal", "Aan het begin van de film wil je laten zien in welk dorp het verhaal zich afspeelt."],
    ["kader", "detail", "Je wilt alle aandacht op de trillende hand van de dief vestigen."],
    ["kader", "medium", "Twee personen praten met elkaar; je wilt hun gezichten én hun gebaren laten zien."],
    ["standp", "kikker", "De koning moet er machtig en indrukwekkend uitzien."],
    ["standp", "vogel", "Het kind dat verdwaald is, moet er klein en verloren uitzien."],
    ["standp", "oog", "Je wilt een neutraal gesprek laten zien, alsof de kijker ernaast zit."],
    ["comp", "symmetrisch", "Een plechtig, rustig en evenwichtig beeld, zoals een kerkgevel van voren."],
    ["comp", "diagonaal", "Een beeld vol beweging en vaart, alsof alles uit het kader schiet."],
    ["comp", "driehoek", "Een stevige groep met de belangrijkste persoon bovenaan."]
  ];

  TW.widget("bkader", {
    titel: "Kijk door de zoeker", icoon: "🎥",
    uitleg: "Bekijk het schema of lees het effect en kies het juiste kader, camerastandpunt of de juiste compositie. Bruikbaar bij film, fotografie en beeldende kunst.",
    maak(el, api) {
      const plaat = (soort, n) => {
        if (soort === "kader") return `<svg class="fig" viewBox="0 0 220 130" role="img" aria-label="Schema van een filmkader"><rect x="10" y="6" width="200" height="118" rx="4" class="cel"/>${B.kader(n, 10, 6, 200, 118)}</svg>`;
        if (soort === "standp") return `<svg class="fig" viewBox="0 0 220 140" role="img" aria-label="Schema van een camerastandpunt"><rect x="10" y="6" width="200" height="128" rx="4" class="cel"/>${B.standpunt(n, 10, 6, 200, 128)}</svg>`;
        return `<svg class="fig" viewBox="0 0 220 140" role="img" aria-label="Schema van een compositie"><rect x="10" y="6" width="200" height="128" rx="4" class="cel"/>${B.compositie(n, 10, 6, 200, 128)}</svg>`;
      };
      const NAMEN = { kader: KADER, standp: STANDP, comp: COMP }, UITLEG = { kader: KADER_U, standp: STANDP_U, comp: COMP_U };
      const VRAAG = { kader: "Welk kader is dit?", standp: "Welk camerastandpunt is dit?", comp: "Welke compositie is dit?" };
      ronde(el, api, {
        naam: "kader",
        items() {
          const beeld = shuffle(Object.keys(KADER)).slice(0, 2).map((n) => ["kader", n, ""])
            .concat(shuffle(Object.keys(STANDP)).slice(0, 2).map((n) => ["standp", n, ""]))
            .concat(shuffle(Object.keys(COMP)).slice(0, 3).map((n) => ["comp", n, ""]));
          return shuffle(beeld.concat(shuffle(EFFECT.slice()).slice(0, 3)));
        },
        teken(it, w, klaar) {
          const [soort, n, effect] = it, namen = NAMEN[soort];
          w.innerHTML = effect ? `<div class="kb-uitspraak">${esc(effect)}</div>` : `<div class="kb-plaat">${plaat(soort, n)}</div>`;
          let opties = Object.keys(namen);
          if (opties.length > 4) opties = shuffle([n].concat(shuffle(opties.filter((x) => x !== n)).slice(0, 3)));
          else opties = shuffle(opties);
          const vraag = effect ? (soort === "kader" ? "Welk kader kies je?" : soort === "standp" ? "Welk camerastandpunt kies je?" : "Welke compositie past?") : VRAAG[soort];
          knoppen(w, vraag, opties.map((x) => ({ t: namen[x], ok: x === n })), opties.length === 3 ? "kb-een" : "", (o) => {
            klaar(o.ok, `<p>${o.ok ? "" : `Het is <b>${esc(namen[n])}</b>. `}${esc(UITLEG[soort][n])}</p>`);
          });
        },
        na(fouten) {
          if (!fouten.length) return `<div class="model"><b>Scherp gekeken.</b><p>Noem in een analyse altijd ook het effect: wat doet dit kader, standpunt of deze compositie met de kijker?</p></div>`;
          return `<div class="model"><b>Nog eens bekijken</b>${fouten.map((f) => `<p><b>${esc(NAMEN[f[0]][f[1]])}</b>: ${esc(UITLEG[f[0]][f[1]])}</p>`).join("")}</div>`;
        }
      });
    }
  });

  // ======================================================================
  // 4. ROMANTISCH OF REALISTISCH THEATER?
  // ======================================================================
  // [tekst, 0 = romantisch theater/melodrama, 1 = realisme/naturalisme, uitleg]
  const THEATERITEMS = [
    ["De onschuldige held wordt op het laatste moment gered door een bovennatuurlijke verschijning.", 0, "Bovennatuurlijke redding is typisch romantisch. Victor Hugo liet dat al los."],
    ["Het stuk speelt zich af in een sprookjesachtige of verre, historische wereld.", 0, "Een vlucht naar een verre, sprookjesachtige wereld past bij de romantiek."],
    ["Grote emoties: passie, pijn en grootse dramatische scènes.", 0, "Grootsheid, passie en pijn zijn kenmerkend voor het romantische, historische theater."],
    ["Op het toneel woeden een orkaan, een brand of een vulkaanuitbarsting.", 0, "Grote theatereffecten horen bij het melodrama: spektakel staat voorop."],
    ["Echte paarden rennen op een tredmolen en lijken op het publiek af te stormen.", 0, "Dat gebeurde in de toneelversie van Ben-Hur: spektakel en special effects."],
    ["Na veel spanning en sensatie overwint het goede het kwaad.", 0, "Dat is de vaste afloop van een melodrama."],
    ["In de opera blijft een dodelijk getroffen personage nog lang doorzingen.", 0, "Onwerkelijke, bovennatuurlijke gebeurtenissen passen bij de romantische opera, zoals de Grand Opéra."],
    ["Acteurs declameren hun tekst richting de zaal, met grote, overdreven gebaren.", 0, "Voordragen naar het publiek is de oude speelstijl; het naturalisme brak daarmee."],
    ["Een vissersdorp lijdt onder een reder die alleen aan winst denkt.", 1, "Dat is Op hoop van zegen van Heijermans: naturalistisch en maatschappijkritisch."],
    ["De spelers voeren een gesprek op gewone toon met elkaar, niet met de zaal.", 1, "De realistische speelstijl: dialoog op gesprekstoon."],
    ["Er staat een denkbeeldige vierde wand tussen spelers en publiek.", 1, "De vierde wand maakt het spel geloofwaardiger: de spelers negeren het publiek."],
    ["Echte meubels en voorwerpen staan in een driedimensionaal decor.", 1, "Naturalistisch theater vervangt geschilderde doeken door echte decorstukken."],
    ["Een familiedrama laat zien hoe erfelijkheid het leven van mensen bepaalt.", 1, "Ibsen gebruikt in Spoken nieuwe wetenschappelijke ideeën over erfelijkheid."],
    ["Een fabrieksmeisje wordt aan het eind op het toneel vermoord; het publiek is geschokt.", 1, "Carmen van Bizet: een realistisch verhaal over een vrouw uit het volk."],
    ["Personages uit de lage volksklasse: armoede, drankzucht en een uitzichtloos bestaan.", 1, "Dat zijn de onderwerpen van het realisme in de opera (verismo) en het naturalisme."],
    ["De acteur haalt herinneringen uit zijn eigen leven op om verdriet echt te voelen.", 1, "De werkwijze van Stanislavski: niet spelen, maar voelen."],
    ["Het slot is somber: niemand ontsnapt aan zijn sociale klasse of zijn lot.", 1, "Naturalistische stukken zijn vaak pessimistisch."]
  ];

  TW.widget("btheater", {
    titel: "Romantisch of realistisch theater?", icoon: "🎭",
    uitleg: "Lees het kenmerk en tik in welk vak het hoort: romantisch theater en melodrama, of realisme en naturalisme.",
    maak(el, api) {
      const GROEP = ["Romantisch / melodrama", "Realisme / naturalisme"];
      let gesorteerd;
      ronde(el, api, {
        naam: "theater",
        items() {
          gesorteerd = [[], []];
          const a = shuffle(THEATERITEMS.filter((x) => x[1] === 0)).slice(0, 5), b = shuffle(THEATERITEMS.filter((x) => x[1] === 1)).slice(0, 5);
          return shuffle(a.concat(b));
        },
        teken(it, w, klaar) {
          w.innerHTML = `<div class="kb-uitspraak">${esc(it[0])}</div>`;
          knoppen(w, "Waar hoort dit bij?", GROEP.map((g, n) => ({ t: g, ok: n === it[1] })), "", (o) => {
            gesorteerd[it[1]].push(it[0]);
            klaar(o.ok, `<p>${esc(it[2])}</p>`);
            const bakken = document.createElement("div");
            bakken.className = "kb-bakken";
            bakken.innerHTML = GROEP.map((g, n) => `<div class="kb-bak"><b>${esc(g)}</b>${gesorteerd[n].map((t) => `<span class="kb-mini">${esc(t)}</span>`).join("")}</div>`).join("");
            w.appendChild(bakken);
          });
        },
        na(fouten) {
          return `<div class="model"><b>Onthoud</b><p><b>Romantisch theater en melodrama:</b> grootse emoties, verre of sprookjesachtige werelden, bovennatuurlijke gebeurtenissen en spektakel.</p><p><b>Realisme en naturalisme:</b> gewone mensen en problemen, geloofwaardig spel achter een vierde wand, echte decors, vaak een somber slot.</p>${fouten.length ? `<p>Fout gesorteerd: ${fouten.map((f) => esc(f[0])).join(" · ")}</p>` : ""}</div>`;
        }
      });
    }
  });
})();
