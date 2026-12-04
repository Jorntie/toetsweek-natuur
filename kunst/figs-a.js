// figs-a.js: figuren voor de hoofdstukken context, bouw en beeld (eerste helft kunst).
// Alle namen beginnen met "a"; eigen klassen met "ka-". Schematisch getekend, geen namaak van kunstwerken.
(function () {
  "use strict";
  const T = (x, y, s, cls, anchor) => `<text x="${x}" y="${y}"${anchor ? ` text-anchor="${anchor}"` : ""}${cls ? ` class="${cls}"` : ""}>${s}</text>`;
  const svg = (vb, label, body) => `<svg class="fig ka-fig" viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;

  // ---------- Tijdlijn van de drie stromingen ----------
  TW.fig("atijdas", (quiz) => {
    const X = (j) => +(20 + (j - 1780) * (300 / 130)).toFixed(1);
    let b = "";
    // balken
    b += `<rect x="${X(1800)}" y="22" width="${X(1860) - X(1800)}" height="22" rx="6" class="ka-rom"/>`;
    b += `<rect x="${X(1840)}" y="50" width="${X(1880) - X(1840)}" height="22" rx="6" class="ka-rea"/>`;
    b += `<rect x="${X(1870)}" y="78" width="${X(1900) - X(1870)}" height="22" rx="6" class="ka-imp"/>`;
    b += T(X(1800) + 5, 37, quiz ? "A" : "Romantiek ± 1800-1860", "k b");
    b += T(X(1840) + 5, 65, quiz ? "B" : "Realisme ± 1840-1880", "k b");
    b += T(X(1900) - 5, 93, quiz ? "C" : "Impressionisme vanaf ± 1870", "k b", "end");
    // as
    b += `<line x1="${X(1780)}" y1="118" x2="${X(1910)}" y2="118" class="s"/>`;
    for (let j = 1780; j <= 1900; j += 20) b += `<line x1="${X(j)}" y1="114" x2="${X(j)}" y2="122" class="s"/>` + T(X(j), 110, j, "k", "middle");
    // gebeurtenissen
    const ev = [[1789, 140, "1789 Franse Revolutie", "start"], [1851, 156, "1851 Crystal Palace", "end"], [1863, 172, "1863 Salon des Refusés", "middle"], [1874, 188, "1874 eerste expositie impressionisten", "end"], [1889, 140, "1889 Eiffeltoren", "end"]];
    ev.forEach(([j, y, s, a]) => {
      b += `<line x1="${X(j)}" y1="118" x2="${X(j)}" y2="${y - 10}" class="stip"/><circle cx="${X(j)}" cy="118" r="3.5" class="ka-stip"/>`;
      b += T(a === "start" ? X(j) - 3 : a === "end" ? X(j) + 3 : X(j), y, s, "k", a);
    });
    return svg("0 0 340 200", "Tijdlijn van 1780 tot 1900 met romantiek, realisme en impressionisme en vijf gebeurtenissen", b);
  });

  // ---------- Romantiek tegenover realisme ----------
  TW.fig("avlucht", () => `<div class="ka-twee" role="img" aria-label="Romantiek als vlucht uit de werkelijkheid tegenover realisme als eerlijke blik op de werkelijkheid">
    <div class="ka-kol ka-k-rom"><h4>Romantiek</h4><small>± 1800-1860</small>
      <p class="ka-pijl">weg van de werkelijkheid ↗</p>
      <ul><li>natuurkrachten, storm, bergen</li><li>sprookjes, mythen, verleden</li><li>'exotische' verre culturen</li><li>gevoel en fantasie</li></ul></div>
    <div class="ka-kol ka-k-rea"><h4>Realisme</h4><small>± 1840-1880</small>
      <p class="ka-pijl">naar de werkelijkheid ↓</p>
      <ul><li>gewone mensen, arbeiders, boeren</li><li>het leven van nu</li><li>eerlijk, zonder opsmuk</li><li>vaak met kritiek op de tijd</li></ul></div>
  </div>`);

  // ---------- Van 18e eeuw naar kunst in de 19e eeuw ----------
  TW.fig("aoorzaken", () => `<div class="ka-keten" role="img" aria-label="Schema: ontwikkelingen in de 18e eeuw leiden tot veranderingen in de 19e eeuw en tot twee reacties in de kunst">
    <div class="ka-laag"><b>18e eeuw</b><span class="ka-tag">Verlichting: denk zelf na</span><span class="ka-tag">Franse Revolutie (1789)</span><span class="ka-tag">begin industriële revolutie</span></div>
    <div class="ka-neer">↓</div>
    <div class="ka-laag"><b>19e eeuw</b><span class="ka-tag">nationalisme</span><span class="ka-tag">imperialisme en kolonialisme</span><span class="ka-tag">fabrieken en verstedelijking</span><span class="ka-tag">socialisme</span><span class="ka-tag">nieuwe wetenschappen</span></div>
    <div class="ka-neer">↓</div>
    <div class="ka-laag ka-duo"><span class="ka-tag ka-t-rom">romantiek: vluchten</span><span class="ka-tag ka-t-rea">realisme: laten zien</span></div>
  </div>`);

  // ---------- Van platteland naar stad ----------
  TW.fig("astad", (quiz) => {
    let b = "";
    // platteland
    b += `<rect x="6" y="20" width="130" height="120" rx="10" class="cel"/>`;
    for (let i = 0; i < 5; i++) b += `<path d="M14 ${120 - i * 9} Q 70 ${112 - i * 9} 128 ${120 - i * 9}" class="ka-veld"/>`;
    b += `<path d="M40 72 L60 56 L80 72 Z" class="ka-dak"/><rect x="44" y="72" width="32" height="22" class="ka-muur"/>`;
    b += T(71, 38, "platteland", "b", "middle") + T(71, 154, "tot ± 1700: de meeste", "k", "middle") + T(71, 167, "mensen zijn boer", "k", "middle");
    // pijl
    b += `<path d="M144 80 L188 80" class="s"/><path d="M188 74 L198 80 L188 86 Z" class="dot"/>`;
    b += T(171, 70, "trek", "k", "middle");
    // stad
    b += `<rect x="204" y="20" width="130" height="120" rx="10" class="cel"/>`;
    b += `<rect x="214" y="76" width="44" height="54" class="ka-muur"/><path d="M214 76 L225 66 L236 76 L247 66 L258 76" class="s"/>`;
    b += `<rect x="222" y="40" width="7" height="26" class="ka-muur"/><rect x="242" y="46" width="7" height="20" class="ka-muur"/>`;
    b += `<circle cx="228" cy="34" r="5" class="ka-rook"/><circle cx="235" cy="27" r="6" class="ka-rook"/><circle cx="249" cy="40" r="4" class="ka-rook"/>`;
    for (let i = 0; i < 4; i++) b += `<rect x="${266 + i * 15}" y="${92 - (i % 2) * 6}" width="13" height="${38 + (i % 2) * 6}" class="ka-muur"/>`;
    b += T(269, 38, "stad", "b", "middle") + T(269, 154, quiz ? "?" : "fabrieksarbeid, krappe", "k", "middle") + T(269, 167, quiz ? "" : "en slechte woningen", "k", "middle");
    b += T(170, 192, "welvaart groeit, maar wordt slecht verdeeld", "k b", "middle");
    return svg("0 0 340 200", "Mensen trekken van het platteland naar de stad om in fabrieken te werken", b);
  });

  // ---------- Nieuwe wetenschappen ----------
  TW.fig("awetenschap", () => `<div class="ka-raster4" role="img" aria-label="Vier nieuwe manieren van kijken in de 19e eeuw">
    <div><i>🗂️</i><b>Verzamelingen</b><span>kunst, planten, dieren en oudheden in collecties: de wereld compleet in beeld</span></div>
    <div><i>🏛️</i><b>Kunstgeschiedenis</b><span>onderzoekt kunst uit alle tijden; de klassieke kunst geldt als 'het best'</span></div>
    <div><i>🐢</i><b>Evolutieleer</b><span>Darwin: soorten ontwikkelen zich door natuurlijke selectie</span></div>
    <div><i>🧠</i><b>Psychologie</b><span>onderzoekt gedrag, denken en gevoel van de mens</span></div>
  </div>`);

  // ---------- Dragende muur tegenover staalskelet ----------
  TW.fig("askelet", (quiz) => {
    let b = "";
    // links: dragende muur
    b += `<rect x="20" y="40" width="22" height="130" class="ka-steen"/><rect x="128" y="40" width="22" height="130" class="ka-steen"/>`;
    b += `<rect x="20" y="30" width="130" height="12" class="ka-steen"/>`;
    b += `<rect x="25" y="70" width="12" height="22" class="cel"/><rect x="133" y="70" width="12" height="22" class="cel"/>`;
    b += `<path d="M31 22 L31 180 M139 22 L139 180" class="ka-kracht"/>`;
    b += T(85, 16, "dragende muren", "b", "middle");
    b += T(85, 192, quiz ? "" : "dik, weinig ramen", "k", "middle");
    // rechts: skelet
    const x0 = 190, x1 = 320;
    for (let x = x0; x <= x1; x += 32.5) b += `<line x1="${x}" y1="40" x2="${x}" y2="170" class="ka-ijzer"/>`;
    for (let y = 40; y <= 170; y += 32.5) b += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" class="ka-ijzer"/>`;
    for (let x = x0; x < x1; x += 32.5) for (let y = 40; y < 170; y += 32.5) b += `<rect x="${x + 2}" y="${y + 2}" width="28.5" height="28.5" class="ka-glas"/>`;
    b += `<path d="M190 22 L190 180 M320 22 L320 180" class="ka-kracht"/>`;
    b += T(255, 16, "staalskelet + glas", "b", "middle");
    b += T(255, 192, quiz ? "" : "dun skelet draagt, glas vult", "k", "middle");
    b += T(170, 108, "→", "g", "middle");
    return svg("0 0 340 200", "Vergelijking: een gebouw met dragende muren en een gebouw met een staalskelet en glas", b);
  });

  // ---------- Crystal Palace, schematisch ----------
  TW.fig("apalais", (quiz) => {
    let b = "";
    const g = 10, y = 120;
    // drie lagen van de lange hal (trapsgewijs) en het gebogen dwarsschip
    b += `<rect x="10" y="${y - 30}" width="320" height="30" class="ka-glas2"/>`;
    b += `<rect x="40" y="${y - 52}" width="260" height="22" class="ka-glas2"/>`;
    b += `<rect x="70" y="${y - 70}" width="200" height="18" class="ka-glas2"/>`;
    b += `<path d="M140 ${y - 70} L140 ${y - 82} A30 30 0 0 1 200 ${y - 82} L200 ${y - 70}" class="ka-glas2"/>`;
    for (let x = 10; x <= 330; x += g) b += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 30}" class="ka-ijzer2"/>`;
    for (let x = 40; x <= 300; x += g) b += `<line x1="${x}" y1="${y - 30}" x2="${x}" y2="${y - 52}" class="ka-ijzer2"/>`;
    for (let x = 70; x <= 270; x += g) b += `<line x1="${x}" y1="${y - 52}" x2="${x}" y2="${y - 70}" class="ka-ijzer2"/>`;
    b += `<line x1="0" y1="${y}" x2="340" y2="${y}" class="s"/>`;
    b += `<path d="M10 ${y + 10} L330 ${y + 10}" class="s"/><path d="M10 ${y + 5} L10 ${y + 15} M330 ${y + 5} L330 ${y + 15}" class="s"/>`;
    b += T(170, y + 24, quiz ? "? m lang" : "± 563 meter lang", "k b", "middle");
    b += T(170, 14, "elk vakje = een standaardonderdeel uit de fabriek", "k", "middle");
    const f = quiz ? ["? gietijzeren kolommen", "? ijzeren balken", "? glazen panelen", "gebouwd in ? maanden"] : ["3.300 gietijzeren kolommen", "2.224 ijzeren balken", "± 300.000 glazen panelen", "gebouwd in ± 9 maanden"];
    b += T(10, 166, f[0], "k") + T(180, 166, f[1], "k") + T(10, 182, f[2], "k") + T(180, 182, f[3], "k");
    return svg("0 0 340 190", "Schematisch zijaanzicht van het Crystal Palace: een lange hal van glas en gietijzer opgebouwd uit gelijke vakken", b);
  });

  // ---------- Eiffeltoren schematisch ----------
  TW.fig("aeiffel", (quiz) => {
    let b = "";
    const voet = 186, top = 20; // 300 m = 166 px
    b += `<path d="M48 ${voet} Q 88 120 103 50 L 106 ${top} L 109 50 Q 124 120 164 ${voet}" class="ka-ijzer3"/>`;
    b += `<path d="M70 ${voet} Q 106 140 106 ${voet - 30} Q 106 140 142 ${voet}" class="ka-ijzer3"/>`;
    b += `<line x1="72" y1="140" x2="140" y2="140" class="ka-ijzer3"/><line x1="92" y1="96" x2="120" y2="96" class="ka-ijzer3"/>`;
    b += `<defs><clipPath id="ka-c4"><path d="M48 ${voet} Q 88 120 103 50 L 106 ${top} L 109 50 Q 124 120 164 ${voet} Z"/></clipPath></defs><g clip-path="url(#ka-c4)">`;
    for (let yy = 104; yy < 180; yy += 6) b += `<line x1="40" y1="${yy}" x2="172" y2="${yy}" class="ka-raster2"/>`;
    for (let xx = 40; xx < 180; xx += 12) b += `<line x1="${xx}" y1="186" x2="${xx + 60}" y2="96" class="ka-raster2"/><line x1="${xx + 60}" y1="186" x2="${xx}" y2="96" class="ka-raster2"/>`;
    b += `</g>`;
    // Domtoren 112 m = 62 px
    b += `<rect x="226" y="${voet - 62}" width="20" height="62" class="ka-steen"/><path d="M226 ${voet - 62} L236 ${voet - 76} L246 ${voet - 62}" class="ka-steen"/>`;
    b += `<line x1="10" y1="${voet}" x2="330" y2="${voet}" class="s"/>`;
    b += `<path d="M182 ${top} L182 ${voet}" class="stip"/><path d="M176 ${top} L188 ${top}" class="s"/>`;
    b += T(188, top + 12, quiz ? "? m" : "300 m", "b");
    b += T(236, voet - 82, "Domtoren", "k", "middle") + T(236, voet - 94, "± 112 m", "k", "middle");
    b += T(300, 132, quiz ? "" : "ijzeren vakwerk:", "k b", "middle") + T(300, 146, quiz ? "" : "licht en open,", "k", "middle") + T(300, 160, quiz ? "" : "wind waait erdoor", "k", "middle");
    return svg("0 0 340 196", "Schematische Eiffeltoren van ijzeren vakwerk naast de Domtoren van Utrecht op dezelfde schaal", b);
  });

  // ---------- Arts-and-crafts, jugendstil, industrie ----------
  TW.fig("adrieontwerp", () => `<div class="ka-drie" role="img" aria-label="Vergelijking van arts-and-crafts, jugendstil en industriële productie">
    <div class="ka-kol ka-k-ac"><h4>Arts-and-crafts</h4><small>Engeland, William Morris</small><ul><li>handwerk, ambacht centraal</li><li>natuur + middeleeuwen</li><li>socialistisch ideaal: mooi voor iedereen</li><li>in de praktijk te duur</li></ul></div>
    <div class="ka-kol ka-k-js"><h4>Jugendstil</h4><small>eind 19e eeuw, art nouveau</small><ul><li>sierlijke, vloeiende lijnen</li><li>gestileerde planten, vogels, vrouwen</li><li>vorm boven functie</li><li>kostbaar: voor rijke mensen</li></ul></div>
    <div class="ka-kol ka-k-in"><h4>Industrieel</h4><small>Crystal Palace, Thonet</small><ul><li>machine en fabriek</li><li>standaardonderdelen, massaproductie</li><li>nieuwe materialen en technieken</li><li>goedkoper, voor velen</li></ul></div>
  </div>`);

  // ---------- Kenmerken van jugendstil ----------
  TW.fig("azweep", (quiz) => {
    let b = "";
    b += `<rect x="6" y="6" width="150" height="184" rx="10" class="cel"/>`;
    // stengel met zweepslag
    b += `<path d="M40 182 C 36 130, 112 132, 92 88 C 78 58, 46 64, 58 40 C 66 26, 92 30, 88 46 C 85 56, 72 52, 76 46" class="ka-lijn"/>`;
    b += `<path d="M92 88 C 120 80, 134 104, 128 124" class="ka-lijn2"/>`;
    // blad en bloem, vlak en zonder schaduw
    b += `<path d="M66 150 C 40 140, 30 118, 38 104 C 56 112, 66 128, 66 150 Z" class="ka-blad"/>`;
    b += `<path d="M128 124 C 112 126, 106 146, 120 160 C 128 150, 140 150, 136 132 C 134 126, 130 124, 128 124 Z" class="ka-bloem"/>`;
    b += `<path d="M128 124 C 140 128, 148 142, 140 156" class="ka-lijn2"/>`;
    const k = quiz ? ["1", "2", "3", "4"] : ["zweepslaglijn", "gestileerd", "asymmetrisch", "plat"];
    const k2 = quiz ? ["", "", "", ""] : ["lang, vloeiend, met krul", "eenvoudig, wel herkenbaar", "links en rechts ongelijk", "contour + effen vlak"];
    [[30], [76], [122], [168]].forEach(([y], i) => { b += `<circle cx="172" cy="${y - 4}" r="8" class="ka-nr"/>` + T(172, y, i + 1, "k b", "middle") + T(186, y - 2, k[i], "k b") + T(186, y + 11, k2[i], "k"); });
    b += T(58, 34, "1", "k b pa") + T(36, 98, "2", "k b pa") + T(146, 120, "3", "k b pa") + T(18, 182, "4", "k b pa");
    return svg("0 0 340 196", "Eigen ontwerp van een plantmotief met de kenmerken van jugendstil", b);
  });

  // ---------- Lithografie in vier stappen ----------
  TW.fig("alitho", () => {
    let b = "";
    const vak = (x, y, n, t1, t2, inhoud) => `<rect x="${x}" y="${y}" width="162" height="88" rx="10" class="cel"/><circle cx="${x + 14}" cy="${y + 14}" r="9" class="ka-nr"/>` + T(x + 14, y + 18, n, "k b", "middle") + inhoud + T(x + 81, y + 70, t1, "k", "middle") + T(x + 81, y + 82, t2, "k", "middle");
    const steen = (x, y) => `<rect x="${x + 40}" y="${y + 24}" width="82" height="30" rx="3" class="ka-steen"/>`;
    b += vak(6, 4, 1, "tekenen met vettig krijt", "op een vlakke kalksteen", steen(6, 4) + `<path d="M58 44 C 68 32, 78 50, 90 36 C 96 30, 104 42, 110 36" class="ka-vet"/>`);
    b += vak(172, 4, 2, "steen nat maken: water blijft", "alleen op de lege plekken", steen(172, 4) + `<circle cx="222" cy="36" r="3" class="ka-water"/><circle cx="238" cy="46" r="3" class="ka-water"/><circle cx="270" cy="34" r="3" class="ka-water"/><circle cx="282" cy="47" r="3" class="ka-water"/><path d="M224 44 C 234 32, 244 50, 256 36" class="ka-vet"/>`);
    b += vak(6, 98, 3, "vette inkt hecht alleen", "aan de tekening", steen(6, 98) + `<path d="M58 138 C 68 126, 78 144, 90 130 C 96 124, 104 136, 110 130" class="ka-inkt"/><rect x="52" y="108" width="58" height="8" rx="4" class="ka-ijzer3"/>`);
    b += vak(172, 98, 4, "papier erop drukken; per", "kleur een eigen steen", `<rect x="222" y="106" width="28" height="36" class="ka-papier"/><rect x="236" y="110" width="28" height="36" class="ka-papier ka-p2"/><rect x="250" y="114" width="28" height="36" class="ka-papier ka-p3"/>`);
    return svg("0 0 340 192", "Lithografie in vier stappen: tekenen met vet, nat maken, inkten en drukken", b);
  });

  // ---------- Salon tegenover Salon des Refusés ----------
  TW.fig("asalon", () => `<div class="ka-keten" role="img" aria-label="De jury van de Salon keurt werken goed of af; in 1863 komt er een aparte Salon des Refusés">
    <div class="ka-laag"><b>Kunstenaars sturen werk in</b><span class="ka-tag">Salon van Parijs, 1863</span></div>
    <div class="ka-neer">↓ jury van de academie</div>
    <div class="ka-laag ka-duo"><span class="ka-tag ka-t-rea"><b>goedgekeurd</b><br>Salon: traditioneel, glad, verhalen uit mythe en geschiedenis</span><span class="ka-tag ka-t-rom"><b>geweigerd</b><br>Salon des Refusés, op last van Napoleon III</span></div>
    <div class="ka-neer">↓ veel discussie, spot</div>
    <div class="ka-laag"><span class="ka-tag">nu: veel 'afgekeurde' werken gelden als meesterwerk (Manet)</span></div>
  </div>`);

  // ---------- Romantiek, realisme, impressionisme vergeleken ----------
  TW.fig("adriestijl", () => `<div class="ka-matrix" role="img" aria-label="Vergelijkingsschema van romantiek, realisme en impressionisme">
    <span></span><b class="ka-h ka-h-rom">Romantiek</b><b class="ka-h ka-h-rea">Realisme</b><b class="ka-h ka-h-imp">Impressio&shy;nisme</b>
    <i>doel</i><span>gevoel, sfeer, vluchten</span><span>eerlijk laten zien</span><span>indruk van een moment</span>
    <i>onder&shy;werp</i><span>natuurgeweld, mythe, verre landen</span><span>arbeiders, boeren, gewone mensen</span><span>alledaags; licht op stad, water, land</span>
    <i>kleur</i><span>dramatisch, contrastrijk</span><span>vaak donker, aards</span><span>licht, helder, veel kleur</span>
    <i>toets</i><span>wisselt, vaak vloeiend</span><span>grof, stevig</span><span>snel, los, zichtbaar</span>
    <i>waar</i><span>atelier</span><span>atelier, naar de werkelijkheid</span><span>en plein air: buiten</span>
  </div>`);

  // ---------- Vondsten uit de fotografie ----------
  TW.fig("afoto", (quiz) => {
    let b = "";
    const kader = (x, t1, t2) => `<rect x="${x}" y="10" width="100" height="120" rx="4" class="ka-kader"/>` + (quiz ? "" : T(x + 50, 148, t1, "k b", "middle") + T(x + 50, 161, t2, "k", "middle"));
    const mens = (x, y, s) => `<circle cx="${x}" cy="${y}" r="${7 * s}" class="ka-mens"/><rect x="${x - 9 * s}" y="${y + 8 * s}" width="${18 * s}" height="${30 * s}" rx="${6 * s}" class="ka-mens"/>`;
    // 1 van bovenaf
    b += `<defs><clipPath id="ka-c1"><rect x="10" y="10" width="100" height="120"/></clipPath><clipPath id="ka-c2"><rect x="120" y="10" width="100" height="120"/></clipPath></defs>`;
    b += kader(10, "ongewoon standpunt", "hier: van boven");
    b += `<ellipse cx="60" cy="74" rx="34" ry="20" class="ka-tafel"/>`;
    [[34, 52], [86, 52], [30, 96], [90, 96], [60, 44]].forEach(([x, y]) => (b += `<circle cx="${x}" cy="${y}" r="9" class="ka-mens"/>`));
    // 2 afsnijding
    b += kader(120, "afsnijding", "rand snijdt figuur");
    b += `<g clip-path="url(#ka-c2)">${mens(122, 50, 1.6)}${mens(178, 66, 1)}${mens(212, 40, 1.3)}</g>`;
    // 3 momentopname
    b += kader(230, "spontaan", "niemand poseert");
    b += mens(256, 60, 1) + mens(300, 66, 1);
    b += `<path d="M266 82 L284 72" class="s"/><path d="M290 84 L312 98" class="s"/><path d="M248 76 L238 92" class="s"/>`;
    b += `<path d="M300 56 a6 6 0 0 1 10 -6" class="s"/>`;
    return svg("0 0 340 168", "Drie beeldvondsten uit de fotografie: ongewoon standpunt, afsnijding en een spontaan moment", b);
  });

  // ---------- Compositie van een Japanse prent (schema) ----------
  TW.fig("agolf", (quiz) => {
    let b = "";
    b += `<rect x="10" y="10" width="200" height="140" class="ka-kader"/>`;
    b += `<defs><clipPath id="ka-c3"><rect x="10" y="10" width="200" height="140"/></clipPath></defs>`;
    b += `<g clip-path="url(#ka-c3)">`;
    b += `<path d="M0 150 L0 70 C 10 20, 70 -10, 110 30 C 80 20, 60 50, 80 70 C 60 80, 40 110, 30 150 Z" class="ka-golf"/>`;
    b += `<path d="M140 150 C 150 128, 180 120, 220 126 L220 150 Z" class="ka-golf2"/>`;
    b += `<path d="M150 124 L165 104 L180 124 Z" class="ka-berg"/>`;
    b += `<path d="M60 128 L120 112" class="ka-boot"/>`;
    b += `</g>`;
    b += `<line x1="10" y1="124" x2="210" y2="124" class="stip"/>`;
    if (!quiz) {
      b += T(220, 128, "lage horizon:", "k b") + T(220, 140, "laag standpunt", "k");
      b += T(220, 24, "vorm afgesneden", "k b") + T(220, 36, "door het kader", "k");
      b += T(220, 66, "scherpe contouren,", "k b") + T(220, 78, "sierlijke lijnen", "k");
      b += T(220, 100, "weinig, heldere", "k b") + T(220, 112, "kleurvlakken", "k");
      b += `<path d="M218 22 L96 12" class="stip"/><path d="M218 64 L104 36" class="stip"/>`;
    }
    b += T(110, 166, "schema, geen kopie van een prent", "k", "middle");
    return svg("0 0 340 172", "Compositieschema van een Japanse prent: lage horizon, een grote vorm die door het kader wordt afgesneden, contourlijnen en weinig kleuren", b);
  });

  // ---------- Pointillisme ----------
  TW.fig("apunt", () => {
    let b = "";
    b += `<rect x="10" y="20" width="140" height="120" rx="8" class="cel"/>`;
    for (let r = 0; r < 9; r++) for (let c = 0; c < 10; c++) b += `<circle cx="${22 + c * 13 + (r % 2) * 6}" cy="${32 + r * 12.5}" r="4.6" class="${(r + c) % 3 === 0 ? "ka-d1" : (r + c) % 3 === 1 ? "ka-d2" : "ka-d3"}"/>`;
    b += T(80, 14, "dichtbij: losse stipjes", "k b", "middle");
    b += `<path d="M158 80 L198 80" class="s"/><path d="M198 74 L208 80 L198 86 Z" class="dot"/>`;
    b += `<rect x="240" y="50" width="70" height="60" rx="8" class="ka-mix"/>`;
    b += T(275, 14, "veraf: één kleur", "k b", "middle");
    b += T(275, 128, "de kleuren mengen", "k", "middle") + T(275, 141, "in je oog", "k", "middle");
    b += T(170, 166, "de verf wordt niet op het palet gemengd", "k", "middle");
    return svg("0 0 340 172", "Pointillisme: van dichtbij zie je stipjes in verschillende kleuren, van veraf mengen ze tot één kleur", b);
  });

  // ---------- Diepte tegenover plat ----------
  TW.fig("aplat", (quiz) => {
    let b = "";
    b += `<rect x="6" y="6" width="160" height="150" rx="10" class="cel"/><rect x="174" y="6" width="160" height="150" rx="10" class="cel"/>`;
    // diepte: kubus met schaduw en verdwijnlijnen
    b += `<path d="M50 70 L100 70 L100 120 L50 120 Z" class="ka-licht"/><path d="M50 70 L72 50 L122 50 L100 70 Z" class="ka-mid"/><path d="M100 70 L122 50 L122 100 L100 120 Z" class="ka-donker"/>`;
    b += `<path d="M100 120 L150 132 L122 100" class="ka-schaduw"/>`;
    b += `<path d="M72 50 L86 18 M122 50 L86 18" class="stip"/>`;
    // plat: zelfde vorm als effen vlak met contour
    b += `<path d="M218 70 L268 70 L268 120 L218 120 Z M218 70 L240 50 L290 50 L268 70 Z M268 70 L290 50 L290 100 L268 120 Z" class="ka-vlakplat"/>`;
    b += T(86, 146, quiz ? "A" : "diepte: licht en schaduw", "k", "middle");
    b += T(254, 146, quiz ? "B" : "plat: contour, effen vlak", "k", "middle");
    return svg("0 0 340 162", "Dezelfde vorm met diepte (licht, schaduw, perspectief) en plat (contourlijn en effen vlak)", b);
  });
})();
