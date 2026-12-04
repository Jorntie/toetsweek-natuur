// figs-b.js: figuren voor fotografie en film, muziek/dans/drama en het schema kunstanalyse (tweede helft).
// Alle namen beginnen met "b". Tekenhulpen staan in TW.KUAB, zodat widgets-b.js ze kan hergebruiken.
(function () {
  "use strict";
  const B = (TW.KUAB = TW.KUAB || {});

  // ---------- tekenhulpen ----------
  // poppetje: (x, y) = voeten, s = lengte
  B.pop = function (x, y, s, cls) {
    const c = cls || "s", r = s * 0.12, hy = y - s + r;
    return `<circle cx="${x}" cy="${hy}" r="${r}" class="${c}"/>` +
      `<path d="M${x} ${hy + r} L${x} ${y - s * 0.42} M${x - s * 0.2} ${y - s * 0.62} L${x} ${y - s * 0.7} L${x + s * 0.2} ${y - s * 0.62} M${x - s * 0.14} ${y} L${x} ${y - s * 0.42} L${x + s * 0.14} ${y}" class="${c}"/>`;
  };

  // compositie in een vak (x, y, w, h)
  B.compositie = function (soort, x, y, w, h) {
    const cx = x + w / 2, cy = y + h / 2;
    switch (soort) {
      case "symmetrisch":
        return `<line x1="${cx}" y1="${y + 4}" x2="${cx}" y2="${y + h - 4}" class="stip"/>` +
          `<rect x="${x + w * 0.16}" y="${y + h * 0.42}" width="${w * 0.2}" height="${h * 0.42}" class="kb-vorm"/>` +
          `<rect x="${x + w * 0.64}" y="${y + h * 0.42}" width="${w * 0.2}" height="${h * 0.42}" class="kb-vorm"/>` +
          `<circle cx="${cx}" cy="${y + h * 0.26}" r="${h * 0.12}" class="kb-vorm"/>`;
      case "asymmetrisch":
        return `<rect x="${x + w * 0.1}" y="${y + h * 0.22}" width="${w * 0.38}" height="${h * 0.64}" class="kb-vorm"/>` +
          `<circle cx="${x + w * 0.78}" cy="${y + h * 0.7}" r="${h * 0.1}" class="kb-vorm"/>` +
          `<line x1="${x + 4}" y1="${y + h * 0.88}" x2="${x + w - 4}" y2="${y + h * 0.88}" class="raster"/>`;
      case "centraal":
        return `<circle cx="${cx}" cy="${cy}" r="${h * 0.26}" class="kb-vorm"/>` +
          `<circle cx="${x + w * 0.12}" cy="${y + h * 0.2}" r="${h * 0.05}" class="kb-vorm2"/><circle cx="${x + w * 0.88}" cy="${y + h * 0.8}" r="${h * 0.05}" class="kb-vorm2"/>` +
          `<circle cx="${x + w * 0.88}" cy="${y + h * 0.2}" r="${h * 0.05}" class="kb-vorm2"/><circle cx="${x + w * 0.12}" cy="${y + h * 0.8}" r="${h * 0.05}" class="kb-vorm2"/>`;
      case "diagonaal":
        return `<line x1="${x + 6}" y1="${y + h - 6}" x2="${x + w - 6}" y2="${y + 6}" class="stip"/>` +
          [0.15, 0.38, 0.6, 0.82].map((t, i) => `<circle cx="${x + 6 + t * (w - 12)}" cy="${y + h - 6 - t * (h - 12)}" r="${h * (0.15 - i * 0.025)}" class="kb-vorm"/>`).join("");
      case "driehoek":
        return `<path d="M${cx} ${y + h * 0.1} L${x + w * 0.12} ${y + h * 0.9} L${x + w * 0.88} ${y + h * 0.9} Z" class="stip"/>` +
          `<circle cx="${cx}" cy="${y + h * 0.26}" r="${h * 0.1}" class="kb-vorm"/>` +
          `<rect x="${x + w * 0.16}" y="${y + h * 0.62}" width="${w * 0.18}" height="${h * 0.24}" class="kb-vorm"/>` +
          `<rect x="${x + w * 0.66}" y="${y + h * 0.62}" width="${w * 0.18}" height="${h * 0.24}" class="kb-vorm"/>` +
          `<rect x="${cx - w * 0.08}" y="${y + h * 0.44}" width="${w * 0.16}" height="${h * 0.42}" class="kb-vorm"/>`;
      case "horizontaal":
        return `<line x1="${x + 4}" y1="${y + h * 0.55}" x2="${x + w - 4}" y2="${y + h * 0.55}" class="s"/>` +
          `<rect x="${x + w * 0.08}" y="${y + h * 0.62}" width="${w * 0.84}" height="${h * 0.12}" class="kb-vorm"/>` +
          `<rect x="${x + w * 0.2}" y="${y + h * 0.38}" width="${w * 0.6}" height="${h * 0.1}" class="kb-vorm2"/>` +
          `<rect x="${x + w * 0.08}" y="${y + h * 0.8}" width="${w * 0.84}" height="${h * 0.08}" class="kb-vorm2"/>`;
    }
    return "";
  };

  // kadrering van een filmshot in een vak
  B.kader = function (soort, x, y, w, h) {
    const cx = x + w / 2;
    switch (soort) {
      case "totaal":
        return `<line x1="${x + 2}" y1="${y + h * 0.82}" x2="${x + w - 2}" y2="${y + h * 0.82}" class="raster"/>` +
          `<rect x="${x + w * 0.1}" y="${y + h * 0.4}" width="${w * 0.22}" height="${h * 0.42}" class="kb-vorm2"/><path d="M${x + w * 0.08} ${y + h * 0.4} L${x + w * 0.21} ${y + h * 0.26} L${x + w * 0.34} ${y + h * 0.4} Z" class="kb-vorm2"/>` +
          `<circle cx="${x + w * 0.82}" cy="${y + h * 0.48}" r="${h * 0.12}" class="kb-vorm2"/><line x1="${x + w * 0.82}" y1="${y + h * 0.6}" x2="${x + w * 0.82}" y2="${y + h * 0.82}" class="s"/>` +
          B.pop(cx, y + h * 0.82, h * 0.3, "s kb-lijn");
      case "medium": {
        const hy = y + h * 0.33, r = h * 0.17;
        return `<path d="M${cx - h * 0.5} ${y + h} L${cx - h * 0.44} ${hy + r + h * 0.12} Q${cx} ${hy + r + h * 0.02} ${cx + h * 0.44} ${hy + r + h * 0.12} L${cx + h * 0.5} ${y + h}" class="kb-vorm"/>` +
          `<circle cx="${cx}" cy="${hy}" r="${r}" class="kb-vorm"/><rect x="${cx - h * 0.06}" y="${hy + r - 1}" width="${h * 0.12}" height="${h * 0.06}" class="kb-vorm"/>`;
      }
      case "closeup": {
        const r = h * 0.34, hy = y + h * 0.46;
        return `<path d="M${cx - w * 0.42} ${y + h} Q${cx} ${y + h * 0.78} ${cx + w * 0.42} ${y + h}" class="kb-vorm"/>` +
          `<circle cx="${cx}" cy="${hy}" r="${r}" class="kb-vorm"/>` +
          `<circle cx="${cx - r * 0.38}" cy="${hy - r * 0.1}" r="${r * 0.08}" class="dot"/><circle cx="${cx + r * 0.38}" cy="${hy - r * 0.1}" r="${r * 0.08}" class="dot"/>` +
          `<path d="M${cx - r * 0.3} ${hy + r * 0.4} Q${cx} ${hy + r * 0.55} ${cx + r * 0.3} ${hy + r * 0.4}" class="s"/>`;
      }
      case "detail": {
        const cy = y + h / 2;
        return `<path d="M${x + w * 0.08} ${cy} Q${cx} ${y + h * 0.08} ${x + w * 0.92} ${cy} Q${cx} ${y + h * 0.92} ${x + w * 0.08} ${cy} Z" class="kb-vorm"/>` +
          `<circle cx="${cx}" cy="${cy}" r="${h * 0.2}" class="s"/><circle cx="${cx}" cy="${cy}" r="${h * 0.09}" class="dot"/>`;
      }
    }
    return "";
  };

  // camerastandpunt in een vak: camera links, personage rechts
  B.standpunt = function (soort, x, y, w, h) {
    const px = x + w * 0.7, voet = y + h * 0.88, s = h * 0.5;
    const camY = soort === "vogel" ? y + h * 0.12 : soort === "kikker" ? y + h * 0.84 : voet - s * 0.82;
    const doelY = soort === "vogel" ? voet - s * 0.2 : soort === "kikker" ? voet - s * 0.9 : voet - s * 0.82;
    const cx = x + w * 0.16;
    return `<line x1="${x + 2}" y1="${voet}" x2="${x + w - 2}" y2="${voet}" class="raster"/>` +
      B.pop(px, voet, s, "s kb-lijn") +
      `<line x1="${cx + 10}" y1="${camY}" x2="${px - 6}" y2="${doelY}" class="stip"/>` +
      `<rect x="${cx - 10}" y="${camY - 6}" width="16" height="12" rx="2" class="kb-cam"/><path d="M${cx + 6} ${camY - 4} L${cx + 13} ${camY - 7} L${cx + 13} ${camY + 7} L${cx + 6} ${camY + 4} Z" class="kb-cam"/>`;
  };

  // ---------- figuren: fotografie en film ----------
  TW.fig("btijdlijn", (quiz) => {
    const rijen = [
      ["1826", "Niépce maakt de eerste foto: een wazig uitzicht op zijn erf. De belichting duurt ongeveer 8 uur."],
      ["1838", "Daguerre fotografeert de Boulevard du Temple (10 minuten belichten). Voor het eerst staan er mensen op een foto."],
      ["± 1850", "Fotografie is een massamedium. Overal in Europa gaan fotostudio's open; met de draagbare camera fotograferen schilders hun onderwerp."],
      ["1861", "Nadar opent een eigen, luxe fotostudio in Parijs."],
      ["jaren 1860", "Alexandrine Tinne fotografeert in Den Haag en tijdens haar reizen."],
      ["eind 19e eeuw", "Breitner fotografeert beweging en licht in de stad en gebruikt zijn foto's bij het schilderen."],
      ["1895", "De gebroeders Lumière vertonen hun eerste films aan publiek met de cinematograaf."]
    ];
    return `<div class="kb-tijd" role="img" aria-label="Tijdlijn van de eerste foto in 1826 tot de eerste filmvertoning in 1895">${rijen
      .map((r) => `<div class="kb-tijd-rij"><span class="kb-jaar">${quiz ? "?" : r[0]}</span><span class="kb-tijd-tekst">${r[1]}</span></div>`)
      .join("")}</div>`;
  });

  TW.fig("bstraat", (quiz) => {
    const lopers = [[60, 160, 30], [250, 150, 26], [205, 118, 18], [150, 112, 15], [290, 170, 32]].map((p) => B.pop(p[0], p[1], p[2], "stip")).join("");
    return `<svg class="fig" viewBox="0 0 340 200" role="img" aria-label="Schets van een straat bij lange belichting: lopende mensen verdwijnen, een stilstaande man en een schoenpoetser blijven zichtbaar">
      <path d="M0 80 L130 92 L130 40 L0 10 Z" class="vlak"/><path d="M340 80 L210 92 L210 40 L340 10 Z" class="vlak"/>
      <path d="M0 190 L150 96 M340 190 L190 96" class="raster"/>
      ${lopers}
      ${B.pop(92, 168, 44, "s kb-lijn")}
      <path d="M104 165 l10 0 l0 -6 l-10 0" class="s"/><circle cx="122" cy="150" r="5" class="kb-vorm"/><path d="M122 155 L118 168 M122 158 L112 160 M118 168 L128 168" class="s kb-lijn"/>
      ${quiz ? "" : `<text x="10" y="194" class="k pg">stilstaande man + schoenpoetser: wel op de foto</text>
      <text x="200" y="64" class="k" text-anchor="middle">lopende mensen en koetsen:</text><text x="200" y="78" class="k" text-anchor="middle">te snel, niet zichtbaar</text>`}
    </svg>`;
  });

  TW.fig("bcinematograaf", (quiz) => `<svg class="fig" viewBox="0 0 340 214" role="img" aria-label="De cinematograaf als camera en als projector in één toestel">
    <text x="6" y="16" class="b">1 Opnemen</text>
    ${B.pop(40, 90, 46, "s kb-lijn")}
    <path d="M70 66 L126 66" class="curve4"/><path d="M120 61 L127 66 L120 71" class="curve4"/>
    <rect x="132" y="44" width="86" height="46" rx="6" class="kb-vorm"/><circle cx="132" cy="67" r="9" class="cel"/>
    <circle cx="160" cy="36" r="9" class="s"/><circle cx="190" cy="36" r="9" class="s"/>
    <path d="M218 67 l14 0 l0 12" class="s"/><circle cx="232" cy="81" r="3" class="dot"/>
    <text x="240" y="62" class="k">licht van de scène</text><text x="240" y="76" class="k">valt via de lens</text><text x="240" y="90" class="k">op de filmstrook</text>
    <text x="6" y="122" class="b">2 Projecteren</text>
    <rect x="8" y="132" width="56" height="70" class="cel"/><text x="36" y="171" class="k" text-anchor="middle">doek</text>
    <path d="M124 167 L68 140 M124 167 L68 196" class="curve4"/>
    <rect x="132" y="144" width="86" height="46" rx="6" class="kb-vorm"/><circle cx="132" cy="167" r="9" class="cel"/>
    <circle cx="250" cy="167" r="12" class="kb-lamp"/><path d="M238 167 L222 167" class="curve4"/>
    <text x="268" y="160" class="k">lamp schijnt</text><text x="268" y="174" class="k">door de film</text>
    ${quiz ? "" : `<text x="175" y="72" class="k b" text-anchor="middle">camera</text><text x="175" y="172" class="k b" text-anchor="middle">projector</text><text x="175" y="208" class="k pa" text-anchor="middle">hetzelfde toestel: de cinematograaf</text>`}
  </svg>`);

  TW.fig("bfotorollen", (quiz) => {
    const k = [
      ["Nadar", "Begint met foto's als geheugensteun voor geschilderde en getekende portretten. Opent in 1861 een luxe studio in Parijs, fotografeert vanuit een luchtballon, in catacomben en riolen, en experimenteert met kunstlicht."],
      ["Breitner", "Ziet de fotografie als bevrijding van de schilderkunst. Fotografeert zelf beweging en licht en gebruikt die foto's als inspiratie voor zijn schilderijen."],
      ["Tinne", "Leert jong fotograferen, met een groot en duur toestel en kennis van scheikunde. Legt haar reizen vast: reis- en etnografische fotografie."]
    ];
    return `<div class="kb-kaarten" role="img" aria-label="Drie fotografen en hoe zij de fotografie gebruikten">${k
      .map((r, i) => `<div class="kb-kaart kb-k${i}"><b>${quiz ? "Fotograaf " + (i + 1) : r[0]}</b><p>${r[1]}</p></div>`)
      .join("")}</div>`;
  });

  // ---------- figuren: muziek, dans en drama ----------
  TW.fig("bvierdewand", (quiz) => {
    const publiek = [70, 105, 140, 175, 210, 245, 280].map((x) => `<path d="M${x - 12} 214 Q${x} 186 ${x + 12} 214" class="kb-vorm2"/><circle cx="${x}" cy="186" r="8" class="kb-vorm2"/>`).join("");
    return `<svg class="fig" viewBox="0 0 340 220" role="img" aria-label="Toneel als kamer met drie wanden; de vierde wand tussen spelers en publiek is denkbeeldig">
      <rect x="110" y="38" width="120" height="74" class="cel"/>
      <path d="M50 8 L110 38 M290 8 L230 38 M50 150 L110 112 M290 150 L230 112" class="s"/>
      <path d="M50 150 L110 112 L230 112 L290 150 Z" class="vlak"/>
      <rect x="128" y="54" width="26" height="20" class="s"/><rect x="186" y="58" width="30" height="40" class="s"/>
      ${B.pop(150, 140, 46, "s kb-lijn")}${B.pop(200, 140, 46, "s kb-lijn")}
      <path d="M160 104 Q175 96 190 104" class="curve"/><path d="M186 99 L191 104 L184 106" class="curve"/>
      <rect x="50" y="8" width="240" height="142" class="kb-wand"/>
      ${quiz ? "" : `<text x="170" y="166" class="k pa b" text-anchor="middle">vierde wand (denkbeeldig)</text><text x="170" y="49" class="k" text-anchor="middle">echte kamer als decor</text>`}
      <text x="296" y="190" class="k">publiek</text>
      ${publiek}
    </svg>`;
  });

  TW.fig("bspectrum", () => {
    const p = [[44, "Opera", "alles", "gezongen,", "vaak tragisch"], [128, "Operette", "zang én", "gesproken", "tekst, vrolijk"], [212, "Revue", "muziek, dans,", "sketches,", "beetje plot"], [296, "Vaudeville", "losse acts,", "geen", "verhaal"]];
    return `<svg class="fig" viewBox="0 0 340 140" role="img" aria-label="Van opera via operette en revue naar vaudeville: van zwaar en tragisch naar pure amusement">
      <path d="M14 56 L326 56" class="curve"/><path d="M318 50 L327 56 L318 62" class="curve"/>
      <text x="14" y="16" class="k">zwaar, ernstig</text><text x="326" y="16" class="k" text-anchor="end">puur amusement</text>
      ${p.map((q) => `<circle cx="${q[0]}" cy="56" r="7" class="greep"/><text x="${q[0]}" y="40" class="b" text-anchor="middle">${q[1]}</text>${[2, 3, 4].map((n, j) => `<text x="${q[0]}" y="${82 + j * 14}" class="k" text-anchor="middle">${q[n]}</text>`).join("")}`).join("")}
    </svg>`;
  });

  TW.fig("bserpentine", (quiz) => `<svg class="fig" viewBox="0 0 340 230" role="img" aria-label="Schema van de serpentinedans: wapperende stof, gekleurd licht, een draaiend plateau en spiegelwanden">
    <rect x="8" y="20" width="16" height="150" class="kb-spiegel"/><rect x="316" y="20" width="16" height="150" class="kb-spiegel"/>
    <path d="M110 214 L150 120 L166 120 Z" class="kb-straal1"/><path d="M170 220 L164 124 L176 124 Z" class="kb-straal2"/><path d="M230 214 L174 120 L190 120 Z" class="kb-straal3"/>
    <path d="M170 74 C120 30 52 70 78 118 C98 156 148 146 140 112 C134 92 112 98 116 112" class="kb-stof"/>
    <path d="M170 74 C220 30 288 70 262 118 C242 156 192 146 200 112 C206 92 228 98 224 112" class="kb-stof"/>
    <circle cx="170" cy="62" r="7" class="kb-vorm"/><path d="M170 69 L170 132 M170 132 L162 158 M170 132 L178 158" class="s kb-lijn"/>
    <ellipse cx="170" cy="164" rx="64" ry="11" class="s"/><path d="M226 172 Q246 166 236 156" class="curve4"/><path d="M232 154 L237 156 L236 161" class="curve4"/>
    <circle cx="110" cy="216" r="6" class="kb-lamp"/><circle cx="170" cy="222" r="6" class="kb-lamp"/><circle cx="230" cy="216" r="6" class="kb-lamp"/>
    ${quiz ? "" : `<text x="30" y="16" class="k">spiegelwand</text><text x="310" y="16" class="k" text-anchor="end">spiegelwand</text>
    <text x="30" y="192" class="k">mouwen als stoffen</text><text x="30" y="205" class="k">vleugels</text>
    <text x="250" y="186" class="k">draaiend plateau</text><text x="250" y="216" class="k">gekleurd licht</text>`}
  </svg>`);

  // ---------- figuren: schema kunstanalyse ----------
  TW.fig("bschema", (quiz) => {
    const s = [
      ["I", "Voorstelling", "Wat zie of hoor je? Wat voor soort werk of voorstelling is het?"],
      ["II", "Inhoud", "Waar gaat het over: verhaal, thema, concept, boodschap of diepere betekenis? Bij drama (en soms dans): de 5 W's."],
      ["III", "Vormgeving", "Hoe is het vormgegeven? Elke discipline heeft eigen aspecten, bijvoorbeeld kleur en compositie, of stem en speelstijl."],
      ["IV", "Materiaal en techniek / theatervormgeving", "Beeldend: waarmee en hoe is het gemaakt? Podium en film: decor, kostuums en grime, rekwisieten, geluid."]
    ];
    return `<div class="kb-schema" role="img" aria-label="Het schema kunstanalyse in vier stappen">${s
      .map((r) => `<div class="kb-stap"><span class="kb-nr">${r[0]}</span><div><b>${quiz ? "Stap " + r[0] : r[1]}</b><p>${r[2]}</p></div></div>`)
      .join("")}</div>`;
  });

  const PANELEN = ["symmetrisch", "asymmetrisch", "centraal", "diagonaal", "driehoek", "horizontaal"];
  const PANEELNAAM = { symmetrisch: "symmetrisch", asymmetrisch: "asymmetrisch", centraal: "centraal", diagonaal: "diagonaal", driehoek: "driehoek", horizontaal: "horizontaal" };
  TW.fig("bcompositie", (quiz) => `<svg class="fig" viewBox="0 0 340 210" role="img" aria-label="Zes compositieschema's: symmetrisch, asymmetrisch, centraal, diagonaal, driehoek en horizontaal">
    ${PANELEN.map((n, i) => {
      const x = 6 + (i % 3) * 112, y = 6 + Math.floor(i / 3) * 102, w = 104, h = 72;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="cel"/>${B.compositie(n, x, y, w, h)}<text x="${x + w / 2}" y="${y + h + 16}" class="k" text-anchor="middle">${quiz ? String.fromCharCode(65 + i) : PANEELNAAM[n]}</text>`;
    }).join("")}
  </svg>`);

  TW.fig("bkaders", (quiz) => {
    const k = [["totaal", "totaalshot"], ["medium", "medium shot"], ["closeup", "close-up"], ["detail", "detail (extreme close-up)"]];
    return `<svg class="fig" viewBox="0 0 340 230" role="img" aria-label="Vier kaders: totaalshot, medium shot, close-up en detail">
      ${k.map((r, i) => {
        const x = 8 + (i % 2) * 168, y = 6 + Math.floor(i / 2) * 112, w = 156, h = 86;
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="cel"/>${B.kader(r[0], x, y, w, h)}<text x="${x + w / 2}" y="${y + h + 16}" class="k" text-anchor="middle">${quiz ? String.fromCharCode(65 + i) : r[1]}</text>`;
      }).join("")}
    </svg>`;
  });

  TW.fig("bstandpunt", (quiz) => {
    const k = [["vogel", "vogelperspectief", "klein, kwetsbaar"], ["oog", "ooghoogte", "neutraal, gelijkwaardig"], ["kikker", "kikvorsperspectief", "groot, machtig"]];
    return `<svg class="fig" viewBox="0 0 340 170" role="img" aria-label="Drie camerastandpunten: vogelperspectief, ooghoogte en kikvorsperspectief">
      ${k.map((r, i) => {
        const x = 4 + i * 112, y = 6, w = 108, h = 110;
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="cel"/>${B.standpunt(r[0], x, y, w, h)}<text x="${x + w / 2}" y="${y + h + 18}" class="k b" text-anchor="middle">${quiz ? String.fromCharCode(65 + i) : r[1]}</text>${quiz ? "" : `<text x="${x + w / 2}" y="${y + h + 33}" class="k" text-anchor="middle">${r[2]}</text>`}`;
      }).join("")}
    </svg>`;
  });

  TW.fig("bmuziek", (quiz) => {
    const rij = (i, naam, uitleg, beeld) => {
      const y = 8 + i * 50;
      return `<line x1="4" y1="${y + 46}" x2="336" y2="${y + 46}" class="raster"/><text x="6" y="${y + 18}" class="b">${quiz ? "?" : naam}</text><text x="6" y="${y + 34}" class="k">${uitleg}</text>${beeld(y)}`;
    };
    const hoogte = (y) => [0, 1, 2, 3, 4, 5, 6, 7].map((n) => `<circle cx="${156 + n * 20}" cy="${y + 40 - n * 4}" r="5" class="kb-vorm"/>`).join("") + `<text x="150" y="${y + 12}" class="k">laag</text><text x="330" y="${y + 12}" class="k" text-anchor="end">hoog</text>`;
    const duur = (y) => `<rect x="152" y="${y + 18}" width="10" height="12" class="kb-vorm"/><rect x="168" y="${y + 18}" width="10" height="12" class="kb-vorm"/><rect x="184" y="${y + 18}" width="10" height="12" class="kb-vorm"/><rect x="206" y="${y + 18}" width="120" height="12" class="kb-vorm"/><text x="152" y="${y + 12}" class="k">kort</text><text x="326" y="${y + 12}" class="k" text-anchor="end">lang</text>`;
    const tempo = (y) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<line x1="${152 + n * 9}" y1="${y + 18}" x2="${152 + n * 9}" y2="${y + 34}" class="s"/>`).join("") + [0, 1, 2, 3].map((n) => `<line x1="${250 + n * 25}" y1="${y + 18}" x2="${250 + n * 25}" y2="${y + 34}" class="s"/>`).join("") + `<text x="152" y="${y + 12}" class="k">snel</text><text x="326" y="${y + 12}" class="k" text-anchor="end">langzaam</text>`;
    const dyn = (y) => `<path d="M156 ${y + 27} L324 ${y + 17} L324 ${y + 37} Z" class="kb-vorm"/><text x="150" y="${y + 12}" class="k">zacht (piano)</text><text x="330" y="${y + 12}" class="k" text-anchor="end">hard (forte)</text>`;
    const kleur = (y) => {
      let a = `M152 ${y + 27}`; for (let n = 1; n <= 40; n++) a += ` L${152 + n * 2} ${(y + 27 - 8 * Math.sin(n / 3)).toFixed(1)}`;
      let b = `M246 ${y + 35}`; for (let n = 0; n < 8; n++) b += ` L${252 + n * 10} ${y + 18} L${256 + n * 10} ${y + 35}`;
      return `<path d="${a}" class="curve"/><path d="${b}" class="curve4"/><text x="152" y="${y + 12}" class="k">rond, zacht</text><text x="330" y="${y + 12}" class="k" text-anchor="end">scherp, schel</text>`;
    };
    return `<svg class="fig" viewBox="0 0 340 258" role="img" aria-label="De vijf aspecten van muziekvormgeving in beeld: toonhoogte, toonduur, tempo, dynamiek en klankkleur">
      ${rij(0, "Toonhoogte", "hoog of laag", hoogte)}${rij(1, "Toonduur", "kort of lang", duur)}${rij(2, "Tempo", "snel of langzaam", tempo)}${rij(3, "Dynamiek", "hard of zacht", dyn)}${rij(4, "Klankkleur", "hoe klinkt het?", kleur)}
    </svg>`;
  });

  TW.fig("bdans", (quiz) => {
    const k = [
      ["Ruimte", "Waar en hoe beweegt de danser? Niveau (hoog, midden, laag), richting, looplijnen over het podium, grote of kleine bewegingen, vormen met het lichaam en met de groep."],
      ["Tijd", "Hoe verloopt de beweging in de tijd? Snel of langzaam, ritme, versnellen en vertragen, stilstand, samen of na elkaar (canon)."],
      ["Kracht", "Met hoeveel energie? Krachtig of licht, vloeiend of hoekig, gespannen of ontspannen, soepel of stotend."]
    ];
    return `<div class="kb-kaarten" role="img" aria-label="Dansvormgeving: ruimte, tijd en kracht">${k
      .map((r, i) => `<div class="kb-kaart kb-k${i}"><b>${quiz ? "Aspect " + (i + 1) : r[0]}</b><p>${r[1]}</p></div>`)
      .join("")}</div>`;
  });
})();
