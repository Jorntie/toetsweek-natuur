// widgets-a.js: interactieve onderdelen voor context, bouw en beeld (eerste helft kunst).
// Namen beginnen met "a"; eigen klassen met "ka-".
(function () {
  "use strict";

  // ======================================================================
  // TIJDLIJN 1780-1910: plaats gebeurtenissen en werken op het goede jaar
  // ======================================================================
  const GEBEURT = [
    [1789, "Begin van de Franse Revolutie", "Burgers eisen gelijkheid en accepteren het gezag van koning en kerk niet meer zomaar."],
    [1830, "Prins Diponegoro onderwerpt zich aan de Nederlanders (het moment dat Pieneman schildert)", "Op 28 maart 1830 eindigt de Java-oorlog. Pieneman schildert het tafereel kort daarna, vanuit Nederlands standpunt."],
    [1831, "Hokusai maakt 'Onder de golf van Kanagawa' (ongeveer)", "De prent ontstaat rond 1830-1832, toen Japan nog bijna afgesloten was. Europeanen leren zulke prenten pas na 1854 goed kennen."],
    [1848, "Karl Marx en Friedrich Engels publiceren het Communistisch Manifest", "Het manifest roept de arbeiders op zich te verenigen. Het idee van Marx wordt later marxisme genoemd."],
    [1849, "Courbet schildert 'Een begrafenis in Ornans' (1849-1850)", "Een gewone dorpsbegrafenis op een doek van bijna 7 meter breed: het realisme maakt gewone mensen belangrijk."],
    [1851, "Eerste wereldtentoonstelling in het Crystal Palace in Londen", "Prins Albert neemt het initiatief; Paxton bouwt de hal van gietijzer en glas."],
    [1854, "Japan opent zich na eeuwen voor handel met de buitenwereld", "Daarna komen Japanse prenten naar Europa, onder meer via de wereldtentoonstellingen."],
    [1859, "Darwin publiceert zijn boek over het ontstaan van soorten", "Hierin legt hij de evolutieleer uit: soorten ontwikkelen zich door natuurlijke selectie."],
    [1863, "Salon des Refusés met 'Le déjeuner sur l'herbe' van Manet", "Napoleon III laat de geweigerde werken apart tonen. Manets schilderij is het grote schandaal."],
    [1872, "Monet schildert 'Impressie, opkomende zon' in Le Havre", "De titel van dit doek levert later de spotnaam 'impressionisten' op."],
    [1877, "Monet schildert een reeks doeken van station Saint-Lazare", "Niet de treinen zijn het onderwerp, maar hoe rook, stoom en zonlicht de kleuren veranderen."],
    [1883, "Koloniale tentoonstelling in Amsterdam met nagebouwde dorpen", "Mensen uit Indië en Suriname worden tentoongesteld: een voorbeeld van westers superioriteitsdenken."],
    [1887, "Van Gogh schildert zijn versies van Japanse prenten", "Onder andere 'Bloeiende pruimenboomgaard' en 'Brug in de regen' naar Hiroshige: japonisme."],
    [1889, "Wereldtentoonstelling in Parijs met de Eiffeltoren", "Frankrijk viert honderd jaar Franse Revolutie; de toren van 300 meter toont wat staal kan."],
    [1890, "De Forth Bridge in Schotland wordt geopend", "Een stalen spoorbrug: symbool van de nieuwe technische vormgeving."],
    [1891, "Gauguin vertrekt naar Tahiti", "Hij zoekt een 'oorspronkelijk' leven, ver van de industriële samenleving."],
    [1894, "Toorop maakt zijn affiche voor de Delftsche Slaolie", "Door dit affiche heet de Nederlandse jugendstil ook wel 'slaoliestijl'."],
    [1900, "Toorop schildert het portret van Marie Jeanette de Lange in stipjes", "Een alledaags moment (ze leest) in de techniek van het pointillisme."]
  ];
  const J0 = 1780, J1 = 1910, X = (j) => 20 + (j - J0) * (300 / (J1 - J0));

  TW.widget("atijdlijn", {
    titel: "Tijdlijn 1780-1910", icoon: "📅",
    uitleg: "Sleep de knop over de tijdlijn (of tik erop) naar het jaar van de gebeurtenis. Met de knoppen eronder stel je precies in. Binnen 3 jaar telt als goed. Haal er minstens 5 van de 8.",
    maak(el, api) {
      el.classList.add("ka-w");
      let rij, i, jaar, goed, geplaatst, fase;
      function nieuwe() { rij = api.shuffle(GEBEURT.slice()).slice(0, 8); i = 0; goed = 0; geplaatst = []; start(); }
      function start() { jaar = 1845; fase = "kies"; teken(); }
      function svgTekst() {
        let b = `<line x1="${X(J0)}" y1="96" x2="${X(J1)}" y2="96" class="s"/>`;
        for (let j = J0; j <= J1; j += 10) b += `<line x1="${X(j)}" y1="${j % 20 === 0 ? 90 : 93}" x2="${X(j)}" y2="${j % 20 === 0 ? 102 : 99}" class="s"/>` + (j % 20 === 0 ? `<text x="${X(j)}" y="118" text-anchor="middle" class="k">${j}</text>` : "");
        geplaatst.forEach((g, n) => { b += `<circle cx="${X(g.j)}" cy="${78 - (n % 3) * 9}" r="4" class="${g.ok ? "ka-tl-ok" : "ka-tl-nok"}"/>`; });
        if (fase === "uitslag") {
          const e = rij[i];
          b += `<line x1="${X(e[0])}" y1="40" x2="${X(e[0])}" y2="96" class="ka-tl-lijn"/><text x="${Math.min(300, Math.max(40, X(e[0])))}" y="34" text-anchor="middle" class="b pg">${e[0]}</text>`;
        }
        b += `<g class="ka-tl-greep"><line x1="${X(jaar)}" y1="54" x2="${X(jaar)}" y2="96" class="s"/><circle cx="${X(jaar)}" cy="96" r="13" class="greep"/><text x="${Math.min(312, Math.max(28, X(jaar)))}" y="${fase === "uitslag" ? 140 : 48}" text-anchor="middle" class="g">${jaar}</text></g>`;
        return `<svg class="fig" viewBox="0 0 340 146" role="img" aria-label="Tijdlijn van 1780 tot 1910 met een sleepbare knop op ${jaar}">${b}</svg>`;
      }
      function teken(fb) {
        if (i >= rij.length) return einde();
        const e = rij[i];
        el.innerHTML = `<div class="ka-stand"><span>Gebeurtenis ${i + 1} van ${rij.length}</span><span>${goed} goed</span></div>
          <div class="ka-kaart"><b>${api.esc(e[1])}</b></div>
          <div class="ka-tl">${svgTekst()}</div>
          ${fase === "kies" ? `<div class="ka-fijn"><button class="btn" data-d="-10">−10</button><button class="btn" data-d="-1">−1</button><button class="btn" data-d="1">+1</button><button class="btn" data-d="10">+10</button></div>
          <button class="btn primary big" id="ka-plaats">Plaats op ${jaar}</button>` : `<div class="fb">${fb}</div><button class="btn primary big" id="ka-volg">${i < rij.length - 1 ? "Volgende" : "Uitslag"}</button>`}`;
        const svg = el.querySelector("svg");
        if (fase === "kies") {
          TW.sleep(svg, svg, (x) => {
            const n = Math.round(J0 + ((x - 20) * (J1 - J0)) / 300);
            const nj = Math.max(J0, Math.min(J1, n));
            if (nj !== jaar) { jaar = nj; zet(); }
          });
          el.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { jaar = Math.max(J0, Math.min(J1, jaar + +b.dataset.d)); zet(); }));
          el.querySelector("#ka-plaats").onclick = plaats;
        } else el.querySelector("#ka-volg").onclick = () => { i++; start(); };
      }
      // alleen attributen bijwerken tijdens slepen (het svg-element blijft hetzelfde)
      function zet() {
        const g = el.querySelector(".ka-tl-greep");
        if (g) {
          const [l, c, t] = g.children;
          l.setAttribute("x1", X(jaar)); l.setAttribute("x2", X(jaar)); c.setAttribute("cx", X(jaar));
          t.setAttribute("x", Math.min(312, Math.max(28, X(jaar)))); t.textContent = jaar;
        }
        const k = el.querySelector("#ka-plaats"); if (k) k.textContent = `Plaats op ${jaar}`;
      }
      function plaats() {
        const e = rij[i], d = Math.abs(jaar - e[0]), ok = d <= 3;
        if (ok) goed++;
        geplaatst.push({ j: e[0], ok });
        fase = "uitslag";
        const kop = d === 0 ? `<span class="ka-ok">Precies goed!</span>` : ok ? `<span class="ka-ok">Goed, ${d} jaar ernaast.</span>` : `<span class="ka-nok">Het was ${e[0]}, jij zat ${d} jaar ${jaar < e[0] ? "te vroeg" : "te laat"}.</span>`;
        teken(`${kop} ${api.esc(e[2])}`);
      }
      function einde() {
        const gehaald = goed >= 5;
        if (gehaald) api.klaar();
        el.innerHTML = `<div class="ka-tl">${(() => { fase = "eind"; return svgTekst().replace(/<g class="ka-tl-greep">[\s\S]*?<\/g>/, ""); })()}</div>
          <p class="groot">${goed} van de ${rij.length} goed</p>
          <p>${gehaald ? `<span class="ka-ok">Opdracht gehaald.</span> Groene stippen staan goed, rode niet.` : `<span class="ka-nok">Nog niet genoeg goed.</span> Kijk nog eens naar de figuur met de tijdlijn in het hoofdstuk en probeer een nieuwe ronde.`}</p>
          <ol class="ka-lijst">${rij.map((e, n) => `<li><b>${e[0]}</b> ${api.esc(e[1])} ${geplaatst[n].ok ? "✅" : "❌"}</li>`).join("")}</ol>
          <button class="btn primary big" id="ka-opnieuw">Nieuwe ronde</button>`;
        el.querySelector("#ka-opnieuw").onclick = nieuwe;
      }
      nieuwe();
    }
  });

  // ======================================================================
  // WELKE STROMING? beschrijvingen van werken herkennen
  // ======================================================================
  const STROM = ["Romantiek", "Realisme", "Impressionisme", "Jugendstil"];
  const WERKEN = [
    ["Een eenzame wandelaar staat op een rots en kijkt uit over een zee van mist. Bergtoppen verdwijnen in de nevel. De {sfeer en het gevoel} zijn belangrijker dan precieze details; de natuur is {groots en geheimzinnig}.", 0, "Overweldigende natuur en een gevoel van verlangen: een romantische vlucht uit het gewone leven."],
    ["Een zeilschip wordt verzwolgen door een {enorme storm}. Lucht en water kolken in {dramatische contrasten} van licht en donker; de mens is nietig tegenover de natuurkrachten.", 0, "Natuurkrachten en drama in plaats van het dagelijks leven: kenmerkend voor de romantiek."],
    ["Een ridder rijdt naar een {sprookjesachtig kasteel} op een berg. Alles is verzonnen en droomachtig, het verhaal speelt zich af in de {middeleeuwen}.", 0, "Sprookjes, mythen en een geïdealiseerd verleden: de romantiek ontsnapt aan de eigen tijd."],
    ["Een kleurrijke markt in een {ver, 'exotisch' land}, zoals de schilder zich dat {voorstelt}: vreemde kostuums, felle zon en spanning.", 0, "'Exotische' culturen zoals de westerse kunstenaar ze zich inbeeldt: een romantisch onderwerp."],
    ["Tientallen {dorpelingen op ware grootte} staan rond een open graf. Niemand poseert heldhaftig. Het doek is {bijna 7 meter breed}, een formaat dat tot dan toe voor belangrijke historiestukken was.", 1, "Courbet, 'Een begrafenis in Ornans': gewone mensen op een groot formaat, zonder opsmuk."],
    ["Twee mannen kloppen stenen langs een weg. Hun kleren zijn {versleten}, je ziet vooral {zwaar werk}. De kleuren zijn {donker en aards}, de verf is grof aangebracht.", 1, "Het harde bestaan van arbeiders, in donkere kleuren en grove streken: realisme."],
    ["Boerinnen bukken zich over een {kaal geoogst veld} om de laatste aren op te rapen. Ze zijn {niet mooier gemaakt} dan ze zijn; het werk is eentonig en zwaar.", 1, "Het echte plattelandsleven, eerlijk en zonder idealisering: realisme."],
    ["Arbeiders in een {rokerige fabriekshal}, bezweet en moe. De schilder laat {het vuil en de vermoeidheid} zien en maakt niets mooier dan het is.", 1, "Het eigentijdse leven van arbeiders, eerlijk en vaak met kritiek op de omstandigheden: realisme."],
    ["Een haven in de {vroege ochtend}: een oranje zon boven blauwgrijs water. {Losse, snelle streken}, bijna geen details. Het gaat om de {indruk van het moment}.", 2, "Monet, 'Impressie, opkomende zon': de titel gaf het impressionisme zijn naam."],
    ["Een stationshal vol {rook en stoom}. Het zonlicht valt erdoorheen en {kleurt alles blauw, paars en geel}. De treinen zelf zijn nauwelijks te herkennen.", 2, "Monet, station Saint-Lazare (1877): het onderwerp is het licht en de kleur, niet het gebouw."],
    ["Mensen dansen en praten op een zonnig terras. {Vlekken zonlicht} vallen door de bladeren. Iemand aan de rand is {half afgesneden}, alsof het een momentopname is.", 2, "Licht en kleur, een alledaags moment en een afsnijding zoals in een foto: impressionisme."],
    ["Dezelfde hooiberg, geschilderd in de ochtend, de middag en bij zonsondergang: {elke keer andere kleuren}. De schilder werkt {buiten, en plein air}, en moet snel zijn.", 2, "Veranderend licht, snel en buiten geschilderd: impressionisme."],
    ["Een affiche met een slanke vrouw met {lang golvend haar}, omringd door {gestileerde bloemen} en sierlijke lijnen. De kleuren zijn {vlak}, zonder diepte.", 3, "Zo werkte Alfons Mucha: affiches in jugendstil met natuurmotieven en vloeiende lijnen."],
    ["Een trappenhuis met ijzeren leuningen die {krullen als plantenranken}. Ook lampen, tegels en deurknoppen zijn {in dezelfde stijl} ontworpen door dezelfde architect.", 3, "Organische ijzeren vormen en totaalkunst: jugendstil, zoals in het Hortahuis in Brussel."],
    ["Een stoel lijkt {gegroeid} in plaats van in elkaar gezet: {geen zichtbare constructie}, overal sierlijke bogen. Mooi, maar niet erg praktisch en {erg duur}.", 3, "Vorm boven functie, natuur als voorbeeld en kostbaar handwerk: jugendstil."]
  ];

  TW.widget("astroming", {
    titel: "Welke stroming?", icoon: "🖼️",
    uitleg: "Je leest een beschrijving van een werk: wat is er te zien (voorstelling) en hoe is het gemaakt (vormgeving)? Kies de stroming. Na je keuze zie je welke woorden de doorslag geven. Haal 11 van de 15.",
    maak(el, api) {
      el.classList.add("ka-w");
      let rij, i, goed, fout, gekozen;
      const tekst = (t, toon) => api.esc(t).replace(/\{(.+?)\}/g, (m, s) => (toon ? `<span class="ka-aanw">${s}</span>` : s));
      function nieuwe() { rij = api.shuffle(WERKEN.slice()); i = 0; goed = 0; fout = []; gekozen = null; teken(); }
      function teken() {
        if (i >= rij.length) return einde();
        const w = rij[i], af = gekozen !== null;
        el.innerHTML = `<div class="ka-stand"><span>Werk ${i + 1} van ${rij.length}</span><span>${goed} goed</span></div>
          <div class="ka-werk"><small>Beschrijving</small>${tekst(w[0], af)}</div>
          <div class="ka-opties">${STROM.map((s, n) => `<button class="btn ${af ? (n === w[1] ? "goed" : n === gekozen ? "fout" : "") : ""}" data-s="${n}" ${af ? "disabled" : ""}>${s}</button>`).join("")}</div>
          ${af ? `<div class="fb">${gekozen === w[1] ? `<span class="ka-ok">Goed!</span>` : `<span class="ka-nok">Het is ${STROM[w[1]].toLowerCase()}.</span>`} ${api.esc(w[2])}</div><button class="btn primary big" id="ka-volg">${i < rij.length - 1 ? "Volgende" : "Uitslag"}</button>` : ""}`;
        if (!af) el.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => { gekozen = +b.dataset.s; if (gekozen === w[1]) goed++; else fout.push(w); teken(); }));
        else el.querySelector("#ka-volg").onclick = () => { i++; gekozen = null; teken(); };
      }
      function einde() {
        const ok = goed >= 11;
        if (ok) api.klaar();
        el.innerHTML = `<p class="groot">${goed} van de ${rij.length} goed</p>
          <p>${ok ? `<span class="ka-ok">Opdracht gehaald.</span>` : `<span class="ka-nok">Nog niet genoeg.</span> Kijk naar het vergelijkingsschema en probeer opnieuw.`}</p>
          ${fout.length ? `<h4>Deze gingen mis</h4>${fout.map((w) => `<div class="ka-werk"><small>${STROM[w[1]]}</small>${tekst(w[0], true)}</div>`).join("")}` : ""}
          <button class="btn primary big" id="ka-opnieuw">Opnieuw</button>`;
        el.querySelector("#ka-opnieuw").onclick = nieuwe;
      }
      nieuwe();
    }
  });

  // ======================================================================
  // STOELENLAB: ontwerp een stoel in de juiste stijl
  // ======================================================================
  const EIG = [
    { k: "p", kop: "Hoe wordt hij gemaakt?", o: ["met de hand, in een werkplaats", "machinaal, in een fabriek"] },
    { k: "v", kop: "Welke vorm?", o: ["recht en stevig", "vloeiend, alsof hij gegroeid is", "gebogen hout in lussen"] },
    { k: "o", kop: "Welke versiering?", o: ["bloemen en motieven uit natuur en middeleeuwen", "gestileerde ranken en zweepslaglijnen", "geen: de vorm zelf is mooi"] },
    { k: "d", kop: "Voor wie?", o: ["bedoeld voor iedereen (maar duur)", "rijke opdrachtgevers", "veel mensen: betaalbaar"] }
  ];
  const OPDR = [
    { t: "Ontwerp een stoel voor de werkplaats van William Morris (arts-and-crafts).", doel: { p: 0, v: 0, o: 0, d: 0 },
      w: { p: "Arts-and-crafts wil juist het ambacht terug: de makers blijven de baas over de machine.", v: "Eenvoudige, stevige vormen waarin je ziet hoe het meubel gemaakt is.", o: "De inspiratie komt uit de natuur en de middeleeuwen.", d: "Het socialistische ideaal: mooie dingen voor iedereen. In de praktijk was handwerk te duur voor arbeiders." } },
    { t: "Ontwerp een stoel voor een rijk herenhuis in jugendstil in Brussel.", doel: { p: 0, v: 1, o: 1, d: 1 },
      w: { p: "Jugendstil is ambachtelijk: de meubels worden met de hand gemaakt.", v: "Meubels lijken gegroeid, zonder zichtbare constructie.", o: "Sierlijk gestileerde planten en vloeiende zweepslaglijnen.", d: "Kostbare materialen en handwerk: een stijl voor rijke mensen." } },
    { t: "Ontwerp een stoel die Thonet in een fabriek in grote aantallen kan maken.", doel: { p: 1, v: 2, o: 2, d: 2 },
      w: { p: "Thonet onderzoekt juist hoe je industrieel mooie meubels maakt.", v: "Hout wordt gestoomd en gebogen tot sierlijke lussen.", o: "Geen losse versiering: de gebogen vorm is zelf het sieraad en dat scheelt werk.", d: "Door massaproductie goedkoper: er worden miljoenen verkocht." } }
  ];
  function stoel(c) {
    const v = c.v, o = c.o;
    let b = "";
    if (v === null || v === undefined) {
      b += `<path d="M80 22 L80 170 M160 22 L160 170 M80 26 L160 26 M80 96 L160 96 M60 118 L60 176 M180 118 L180 176" class="stip"/><path d="M70 104 L170 104 L184 118 L56 118 Z" class="stip"/>`;
      b += `<text x="120" y="64" text-anchor="middle">kies een vorm</text>`;
    } else if (v === 0) {
      b += `<path d="M80 20 L80 166 M160 20 L160 166 M80 26 L160 26 M80 96 L160 96 M100 26 L100 96 M120 26 L120 96 M140 26 L140 96" class="ka-hout"/>`;
      b += `<path d="M70 104 L170 104 L184 118 L56 118 Z" class="ka-zit"/><path d="M60 118 L60 178 M180 118 L180 178 M60 150 L180 150" class="ka-hout"/>`;
    } else if (v === 1) {
      b += `<path d="M86 104 C 70 70, 72 30, 98 22 C 112 17, 128 17, 142 22 C 168 30, 170 70, 154 104" class="ka-hout"/>`;
      b += `<path d="M120 104 C 104 82, 138 62, 120 34" class="ka-hout"/>`;
      b += `<path d="M70 104 C 100 97, 140 97, 170 104 L184 118 C 140 125, 100 125, 56 118 Z" class="ka-zit"/>`;
      b += `<path d="M62 120 C 54 142, 74 156, 58 178 M178 120 C 186 142, 166 156, 182 178" class="ka-hout"/>`;
    } else {
      b += `<path d="M88 106 C 76 60, 84 20, 120 20 C 156 20, 164 60, 152 106" class="ka-hout"/>`;
      b += `<path d="M99 100 C 92 70, 98 44, 120 44 C 142 44, 148 70, 141 100" class="ka-hout"/>`;
      b += `<ellipse cx="120" cy="111" rx="62" ry="10" class="ka-zit"/>`;
      b += `<path d="M68 118 L58 178 M172 118 L182 178 M98 120 L102 170 M142 120 L138 170" class="ka-hout"/><ellipse cx="120" cy="150" rx="50" ry="6" class="ka-hout"/>`;
    }
    if (o === 0) [[106, 52], [134, 52], [106, 78], [134, 78]].forEach(([x, y]) => {
      b += `<circle cx="${x}" cy="${y}" r="4" class="ka-ornv"/>` + [[0, -7], [7, 0], [0, 7], [-7, 0]].map(([dx, dy]) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="3" ry="3" class="ka-ornv"/>`).join("");
    });
    if (o === 1) {
      b += `<path d="M100 96 C 94 72, 130 74, 118 52 C 110 38, 134 30, 136 44 C 137 52, 128 52, 128 46" class="ka-orn"/>`;
      b += `<path d="M118 70 C 132 66, 146 76, 142 90" class="ka-orn"/><ellipse cx="143" cy="91" rx="5" ry="8" class="ka-ornv"/>`;
      if (v !== 2) b += `<path d="M58 160 C 46 156, 46 144, 56 144" class="ka-orn"/><path d="M182 168 C 196 164, 194 150, 184 152" class="ka-orn"/>`;
    }
    const pTxt = c.p === 0 ? "🔨 handwerk" : c.p === 1 ? "⚙️ fabriek" : "";
    const dTxt = c.d === 0 ? "ideaal: voor iedereen" : c.d === 1 ? "€€€ voor rijken" : c.d === 2 ? "€ voor velen" : "";
    b += `<text x="8" y="196">${pTxt}</text><text x="232" y="196" text-anchor="end">${dTxt}</text>`;
    return `<svg class="ka-stoel" viewBox="0 0 240 202" role="img" aria-label="Schets van de stoel die je ontwerpt">${b}</svg>`;
  }

  TW.widget("astoel", {
    titel: "Stoelenlab", icoon: "🪑",
    uitleg: "Drie opdrachtgevers, drie stijlen. Kies voor elke opdracht de eigenschappen van de stoel en controleer. De schets verandert mee. Maak alle drie de opdrachten goed.",
    maak(el, api) {
      el.classList.add("ka-w");
      let n = 0, c, mis, af, gedaan = [false, false, false], pogingen;
      function start() { c = { p: null, v: null, o: null, d: null }; mis = {}; af = false; pogingen = 0; teken(); }
      function teken(fb) {
        const O = OPDR[n];
        el.innerHTML = `<div class="keuze">${OPDR.map((x, k) => `<button class="btn ${k === n ? "aan" : ""}" data-n="${k}">${gedaan[k] ? "✅" : ""} Opdracht ${k + 1}</button>`).join("")}</div>
          <div class="ka-kaart"><b>${api.esc(O.t)}</b></div>
          ${stoel(c)}
          ${EIG.map((e) => `<div class="ka-rij"><b>${e.kop} ${mis[e.k] === true ? `<span class="ka-nok">✗</span>` : mis[e.k] === false ? `<span class="ka-ok">✓</span>` : ""}</b>
            <div class="keuze">${e.o.map((t, k) => `<button class="btn ${c[e.k] === k ? "aan" : ""}" data-k="${e.k}" data-v="${k}" ${af ? "disabled" : ""}>${t}</button>`).join("")}</div>
            ${af ? `<p class="meta">${api.esc(O.w[e.k])}</p>` : ""}</div>`).join("")}
          <div class="fb">${fb || ""}</div>
          ${af ? `<button class="btn primary big" id="ka-volg">${gedaan.every(Boolean) ? "Alle drie klaar: nog eens" : "Volgende opdracht"}</button>` : `<button class="btn primary big" id="ka-chk">Controleer</button>`}`;
        el.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => { n = +b.dataset.n; start(); }));
        el.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { c[b.dataset.k] = +b.dataset.v; delete mis[b.dataset.k]; teken(); }));
        const chk = el.querySelector("#ka-chk");
        if (chk) chk.onclick = () => {
          if (EIG.some((e) => c[e.k] === null)) return teken(`<span class="ka-nok">Kies eerst bij elke vraag iets.</span>`);
          pogingen++;
          EIG.forEach((e) => (mis[e.k] = c[e.k] !== O.doel[e.k]));
          const fout = EIG.filter((e) => mis[e.k]).length;
          if (!fout) {
            af = true; gedaan[n] = true;
            if (gedaan.every(Boolean)) api.klaar();
            teken(`<span class="ka-ok">Goed ontworpen!</span> Onder elke keuze staat waarom.`);
          } else teken(`<span class="ka-nok">${fout} ${fout === 1 ? "keuze past" : "keuzes passen"} nog niet</span> (rood kruisje). ${pogingen >= 2 ? "Tip: kijk naar het vergelijkingsschema van de drie ontwerpstijlen." : "Pas aan en controleer opnieuw."}`);
        };
        const volg = el.querySelector("#ka-volg");
        if (volg) volg.onclick = () => { const k = gedaan.indexOf(false); n = k === -1 ? (n + 1) % 3 : k; start(); };
      }
      start();
    }
  });
})();
