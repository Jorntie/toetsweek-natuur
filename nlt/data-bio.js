// Deel 2: bodem, landbouw en klimaat (biologie-deel van "De bodem leeft").
TW.hoofdstuk({
  id: "bio", nr: "Deel 2", titel: "Bodem, landbouw en klimaat", icoon: "🌍",
  intro: "Het bodemecosysteem, voedselketens en biodiversiteit, pesticiden en monocultuur, het stikstofprobleem en te veel veeteelt, en de rol van de bodem bij het versterkt broeikaseffect.",
  onderdelen: [
    // ------------------------------------------------------------------ bio-1
    {
      id: "bio-1", nr: "2.1", titel: "De gezonde bodem en het bodemecosysteem",
      kern: [
        "Een gezonde bodem heeft vijf functies: **makkelijke wortelgroei**, **opslag van organisch materiaal**, een **goed waterregulerend vermogen**, **afbraak van verontreinigende stoffen** en een **hoge biodiversiteit**.",
        "Een gezonde bodem bestaat onder andere uit ronde kruimels, kleine en grote poriën, water, lucht, humus, schimmels, bacteriën, wormen en insecten.",
        "Een [[ecosysteem]] is het geheel van biotische en abiotische factoren in een gebied.",
        { tabel: { kop: ["biotische factoren (levend)", "abiotische factoren (niet levend)"], rijen: [["planten en wortels", "water en lucht in de poriën"], ["regenwormen, insecten, mijten", "temperatuur"], ["bacteriën en schimmels", "zuurgraad (pH)"], ["de mens", "mineralen en korrelgrootte"]] } },
        { kop: "Bacteriën en schimmels" },
        "Bacteriën en schimmels zijn [[reducenten]]: ze leven van dode plantendelen en zetten die om in anorganische stoffen (mineralen). Levende planten kunnen die weer opnemen.",
        "**Schimmels** leven beter in een zure bodem (lage pH). **Bacteriën** leven beter in een neutrale bodem (pH = 7).",
        { kop: "Rhizosfeer" },
        { fig: "rhizosfeer", bij: "Rond de wortels leven veel meer organismen dan verderop in de bodem." },
        "De [[rhizosfeer]] is het dunne laagje bodem rond de plantenwortels. Daar is de biodiversiteit hoog, omdat wortels [[wortelexudaten]] uitscheiden (voedsel voor bacteriën en schimmels), omdat ze voedingsstoffen en water opnemen, en omdat veel wortels veel voedsel geven.",
        "Neemt een wortel stikstof op als NO_{3}^{-}, dan scheidt hij OH^{-} uit; neemt hij NH_{4}^{+} op, dan scheidt hij H^{+} uit. Zo verandert de pH rond de wortel.",
        { kop: "Bodemdieren" },
        "Bodemdieren zoals regenwormen, pissebedden en springstaarten **bevorderen de afbraak van de strooisellaag** (planten krijgen sneller voedingsstoffen), **mengen de bodem** en zorgen dat bodemdeeltjes **samenklonteren tot aggregaten**: de structuur wordt beter.",
        { kop: "Symbiose" },
        "[[Symbiose]] is het langdurig samenleven van twee verschillende soorten.",
        { tabel: { kop: ["vorm", "teken", "voorbeeld"], rijen: [["parasitisme", "+ / −", "een aaltje dat in plantenwortels leeft en de plant schaadt"], ["mutualisme", "+ / +", "mycorrhizaschimmel en plant; Rhizobium en vlinderbloemige"], ["commensalisme", "+ / 0", "een bacterie die leeft van wortelexudaten zonder de plant te helpen of te schaden"]] } },
        "**Mycorrhiza**: de plant levert suiker aan de schimmel, de schimmel levert anorganische stoffen (en water) aan de plant. **Vlinderbloemigen** (klaver, erwt, boon) met de **Rhizobium**-bacterie in wortelknolletjes: de plant levert suiker, de bacterie levert stikstof.",
        "[[Stikstoffixatie]] is het omzetten van stikstofgas (N_{2}) uit de lucht in een stof die planten kunnen gebruiken (NO_{3}^{-} of NH_{4}^{+}).",
        { let: "In de les: Rhizobium zet N_{2} om in nitraat (NO_{3}^{-}). Preciser: Rhizobium maakt van N_{2} ammoniak/ammonium (NH_{3}/NH_{4}^{+}), dat de plant gebruikt. De les noemt ook mycorrhiza bij stikstoffixatie (dood materiaal omzetten in ammonium). Preciser: dat is geen fixatie, want er komt geen N_{2} aan te pas; mycorrhiza helpt vooral bij het opnemen van water, fosfaat en stikstof." }
      ],
      begrippen: [
        ["ecosysteem", "Het geheel van biotische en abiotische factoren in een gebied."],
        ["biotische factor", "Invloed vanuit de levende natuur, bijvoorbeeld planten, dieren, bacteriën."],
        ["abiotische factor", "Invloed vanuit de niet-levende natuur, bijvoorbeeld temperatuur, water, pH."],
        ["reducenten", "Bacteriën en schimmels die dode resten afbreken tot anorganische stoffen."],
        ["rhizosfeer", "Het laagje bodem rond de plantenwortels, met een hoge biodiversiteit."],
        ["wortelexudaten", "Stoffen die wortels uitscheiden (zoals suikers en zuren); voedsel voor bodemorganismen."],
        ["aggregaten", "Kruimels van samengeklonterde bodemdeeltjes; geven een goede bodemstructuur."],
        ["strooisellaag", "Laag dode bladeren en plantenresten op de bodem."],
        ["symbiose", "Langdurig samenleven van twee verschillende soorten organismen."],
        ["parasitisme", "Symbiose waarbij de ene soort voordeel heeft en de andere nadeel (+/−)."],
        ["mutualisme", "Symbiose waarbij beide soorten voordeel hebben (+/+)."],
        ["commensalisme", "Symbiose waarbij de ene soort voordeel heeft en de andere er niets van merkt (+/0)."],
        ["mycorrhiza", "Samenleving van een schimmel met plantenwortels: suiker naar de schimmel, anorganische stoffen en water naar de plant."],
        ["vlinderbloemigen", "Plantenfamilie (klaver, erwt, boon) met Rhizobium-bacteriën in wortelknolletjes."],
        ["stikstoffixatie", "Omzetten van stikstofgas (N_{2}) in een stof die planten kunnen gebruiken."]
      ],
      vragen: [
        { q: "Wat is een ecosysteem?", a: ["het geheel van biotische en abiotische factoren in een gebied", "alle dieren die in een bepaald gebied samenleven", "de voedselketen van producent tot toppredator", "alle planten van één soort in een gebied"], u: "Een ecosysteem omvat zowel het levende (biotisch) als het niet-levende (abiotisch)." },
        { q: "Welke organismen leven het best in een zure bodem?", a: ["schimmels", "bacteriën", "regenwormen", "vlinderbloemigen"], u: "Schimmels doen het beter bij lage pH, bacteriën bij een neutrale bodem (pH 7)." },
        { q: "Wat doen reducenten?", a: ["dode resten omzetten in anorganische stoffen voor planten", "met zonlicht hun eigen voedsel maken", "levende planten aanvreten en zo de groei remmen", "stikstofgas uit de lucht in de grond pompen"], u: "Reducenten (bacteriën en schimmels) breken dood materiaal af tot mineralen." },
        { q: "Wat zijn wortelexudaten?", a: ["stoffen die wortels uitscheiden en die voedsel zijn voor bodemleven", "dode stukjes wortel die in de bodem achterblijven", "knolletjes aan de wortel waarin bacteriën leven", "de fijnste haarwortels waarmee een plant water opneemt"], u: "Exudaten zijn uitgescheiden stoffen, zoals suikers; daardoor leeft er veel rond de wortel." },
        { q: "Een wortel neemt stikstof op als NH_{4}^{+}. Wat gebeurt er met de pH rond de wortel?", a: ["die daalt, want de wortel scheidt H^{+} uit", "die stijgt, want de wortel scheidt OH^{-} uit", "die blijft gelijk, want er wordt niets uitgescheiden", "die stijgt, want NH_{4}^{+} verdwijnt uit de bodem"], u: "Voor een positief ion dat de wortel opneemt, geeft hij H^{+} af: de bodem rond de wortel wordt zuurder." },
        { q: "Welke vorm van symbiose is mycorrhiza?", a: ["mutualisme", "parasitisme", "commensalisme", "predatie"], u: "Plant en schimmel hebben er allebei voordeel van (+/+)." },
        { q: "Wat levert de plant aan de Rhizobium-bacterie?", a: ["suiker", "stikstof", "water", "zuurstof"], u: "De plant levert suiker (energie); de bacterie levert stikstof." },
        { q: "Wat is stikstoffixatie?", a: ["N_{2} uit de lucht omzetten in een stof die planten kunnen opnemen", "nitraat uit de bodem omzetten in stikstofgas", "stikstof vasthouden in de bladeren van een plant", "mest omzetten in ammoniakgas dat wegwaait"], u: "Fixatie = het 'vastleggen' van stikstofgas in bruikbare stikstofverbindingen." },
        { q: "Welke functie hebben bodemdieren NIET volgens de les?", a: ["met fotosynthese suiker maken voor de planten", "de afbraak van de strooisellaag versnellen", "de bodem mengen", "het samenklonteren van bodemdeeltjes bevorderen"], u: "Bodemdieren breken af, mengen en maken aggregaten. Fotosynthese doen alleen planten (en algen)." },
        { q: "Commensalisme betekent…", a: ["de ene soort heeft voordeel, de andere merkt er niets van", "beide soorten hebben voordeel van het samenleven", "de ene soort heeft voordeel, de andere nadeel", "beide soorten hebben nadeel van het samenleven"], u: "Commensalisme: +/0." },
        { q: "Welke is een functie van een gezonde bodem, volgens de les?", a: ["een goed waterregulerend vermogen", "zo min mogelijk organisch materiaal", "een zo laag mogelijke biodiversiteit", "een harde, dichte structuur zonder poriën"], u: "Gezonde bodem: wortelgroei, opslag organisch materiaal, waterregulatie, afbraak van verontreiniging, hoge biodiversiteit." },
        { q: "Waarom groeit klaver goed op stikstofarme grond?", a: ["Rhizobium in de wortelknolletjes levert stikstof", "klaver heeft helemaal geen stikstof nodig", "klaver neemt stikstof op via de bladeren", "mycorrhiza maakt stikstof uit zonlicht"], u: "Klaver is een vlinderbloemige: de bacteriën in de knolletjes binden stikstof uit de lucht." }
      ],
      oefen: [
        { type: "koppel", q: "Koppel de vorm van symbiose aan het teken.", paren: [["mutualisme", "+ / +"], ["parasitisme", "+ / −"], ["commensalisme", "+ / 0"]], u: "Mutualisme: allebei winst." },
        { type: "sorteer", q: "Biotisch of abiotisch?", groepen: ["biotisch", "abiotisch"], items: [["regenworm", 0], ["schimmeldraden", 0], ["plantenwortel", 0], ["bacterie", 0], ["zuurgraad", 1], ["regenwater", 1], ["temperatuur", 1], ["zandkorrels", 1]], u: "Biotisch = levend of van levende oorsprong." },
        { type: "invul", q: "Vul in.", tekst: "Bij mycorrhiza levert de plant {suiker} aan de schimmel en de schimmel levert {anorganische stoffen} aan de plant. Bij vlinderbloemigen levert de {Rhizobium}-bacterie stikstof.", extra: ["zuurstof", "eiwit", "mycorrhiza"], u: "Allebei mutualisme." },
        { type: "sorteer", q: "Schimmels of bacteriën: wie doet het beter?", groepen: ["schimmels", "bacteriën"], items: [["zure bodem (lage pH)", 0], ["heidegrond", 0], ["neutrale bodem (pH 7)", 1], ["kalkrijke akker", 1]], u: "Schimmels: zuur. Bacteriën: neutraal." }
      ],
      open: [
        { q: "Leg uit waarom de samenleving van een vlinderbloemige plant en Rhizobium mutualisme is.", a: "Bij mutualisme hebben beide soorten voordeel. De plant levert suiker aan de bacterie (energie). De bacterie zet stikstofgas uit de lucht om in een stikstofverbinding die de plant kan gebruiken (stikstoffixatie). Beide winnen dus.", punten: ["mutualisme = beide voordeel (+/+)", "plant levert suiker aan de bacterie", "bacterie levert stikstof (fixatie van N_{2}) aan de plant"] },
        { q: "Noem drie functies van bodemdieren en leg bij één ervan uit waarom die goed is voor planten.", a: "Ze versnellen de afbraak van de strooisellaag, ze mengen de bodem en ze zorgen voor aggregaten (kruimels). Uitleg: door snellere afbraak komen voedingsstoffen sneller beschikbaar voor de planten. (Of: aggregaten geven een betere structuur met poriën, zodat wortels en water er beter doorheen kunnen.)", punten: ["afbraak strooisel versnellen", "bodem mengen", "aggregaten / betere structuur", "juiste uitleg van het voordeel voor planten"] }
      ]
    },

    // ------------------------------------------------------------------ bio-2
    {
      id: "bio-2", nr: "2.2", titel: "Voedselketen, voedselweb en biodiversiteit",
      kern: [
        "In een [[voedselketen]] dienen organismen als voedsel voor elkaar: ze hebben direct invloed op elkaar.",
        "Een keten begint altijd bij een [[producent]]: een plant (of alg) die met fotosynthese zijn eigen voedsel maakt. Daarna komen de consumenten: [[consument 1e orde]] (planteneter), consument 2e orde, enzovoort.",
        "De pijl betekent **'wordt gegeten door'**. Hij wijst van het voedsel naar de eter: in de richting van de energiestroom.",
        { fig: "voedselketen", bij: "Een voedselketen in en op de bodem. De reducenten breken de dode resten van alle schakels af." },
        { voorbeeld: { titel: "Een voedselketen maken uit een tekst", stappen: ["Zoek de producent: wie maakt met fotosynthese zijn eigen voedsel? (gras)", "Zoek wie de producent eet: consument 1e orde (engerling eet graswortels).", "Zoek wie die eet: consument 2e orde (mol eet engerlingen), enzovoort.", "Teken pijlen van het voedsel naar de eter: gras → engerling → mol → buizerd."] } },
        { let: "Pijl de verkeerde kant op is de meest gemaakte fout. Niet 'mol eet engerling' als mol → engerling, maar engerling → mol." },
        "[[Reducenten]] (bacteriën en schimmels) breken van alle schakels de dode resten en uitwerpselen af tot mineralen. Die nemen planten weer op: de kringloop is rond.",
        { kop: "Voedselweb" },
        "Een [[voedselweb]] bestaat uit meerdere voedselketens die met elkaar verbonden zijn. Organismen hebben daardoor ook **indirect** invloed op elkaar.",
        { fig: "voedselweb", bij: "Een voedselweb van de bodem. Verdwijnen de regenwormen, dan krijgen mol en merel minder voedsel, en daardoor indirect ook buizerd en sperwer." },
        { widget: "voedselketen" },
        { kop: "Biodiversiteit" },
        "[[Biodiversiteit]] is het aantal soorten dat (van nature) in een gebied voorkomt.",
        "Een hoge biodiversiteit is belangrijk: het **ecosysteem houdt gemakkelijker stand** als de omstandigheden veranderen (valt één soort weg, dan nemen andere het over), en **plagen ontstaan minder snel** omdat er veel concurrentie is tussen soorten en er veel natuurlijke vijanden zijn.",
        "[[Exoten]] zijn soorten die door de mens in een gebied terecht zijn gekomen waar ze van nature niet voorkomen. Zonder natuurlijke vijanden kunnen ze een plaag vormen. Inheemse soorten verdwijnen, de biodiversiteit neemt af en het ecosysteem kan instorten. Voorbeeld: de Japanse duizendknoop verdringt inheemse planten.",
        { tip: "Biodiversiteit gaat eigenlijk over meer dan het aantal soorten: ook over variatie binnen een soort (erfelijke verschillen) en het aantal verschillende ecosystemen. Voor de toets: het aantal soorten in een gebied." }
      ],
      begrippen: [
        ["voedselketen", "Reeks organismen die elkaar als voedsel dienen; ze hebben direct invloed op elkaar."],
        ["voedselweb", "Meerdere voedselketens die met elkaar verbonden zijn; organismen hebben ook indirect invloed op elkaar."],
        ["producent", "Organisme dat met fotosynthese zijn eigen voedsel maakt: planten en algen."],
        ["consument 1e orde", "Eet producenten: planteneter (herbivoor)."],
        ["consument 2e orde", "Eet consumenten van de 1e orde (vleeseter)."],
        ["toppredator", "Dier aan het eind van de voedselketen dat zelf (bijna) niet wordt gegeten."],
        ["reducent", "Bacterie of schimmel die dode resten afbreekt tot mineralen."],
        ["pijl in een voedselketen", "Betekent 'wordt gegeten door'; wijst in de richting van de energiestroom."],
        ["biodiversiteit", "Het aantal soorten dat (van nature) in een gebied voorkomt."],
        ["exoot", "Soort die door de mens in een gebied is gekomen waar hij van nature niet voorkomt."],
        ["natuurlijke vijand", "Organisme dat een plaagsoort eet of doodt, zoals een sluipwesp of lieveheersbeestje."],
        ["concurrentie", "Strijd tussen organismen om dezelfde voedingsstoffen, ruimte of licht."]
      ],
      vragen: [
        { q: "Waar begint een voedselketen altijd?", a: ["bij een producent", "bij een reducent", "bij een planteneter", "bij de toppredator"], u: "De producent maakt met fotosynthese het voedsel waar de hele keten van leeft." },
        { q: "Wat betekent een pijl in een voedselketen?", a: ["'wordt gegeten door'", "'eet'", "'is groter dan'", "'leeft samen met'"], u: "De pijl wijst van het voedsel naar de eter, in de richting van de energiestroom." },
        { q: "Welke voedselketen is goed getekend?", a: ["gras → engerling → mol → buizerd", "buizerd → mol → engerling → gras", "engerling → gras → mol → buizerd", "gras → mol → engerling → buizerd"], u: "De pijlen wijzen naar de eter: begin bij de producent (gras)." },
        { q: "In de keten koolplant → rups → koolmees → sperwer is de koolmees…", a: ["consument 2e orde", "consument 1e orde", "consument 3e orde", "producent"], u: "Tel vanaf de producent: rups is 1e orde, koolmees 2e orde, sperwer 3e orde." },
        { q: "Wat is het verschil tussen een voedselketen en een voedselweb?", a: ["een web bestaat uit meerdere verbonden ketens", "een web bevat geen producenten", "een keten heeft altijd meer soorten dan een web", "een web gaat alleen over waterdieren"], u: "Een voedselweb verbindt meerdere ketens; daardoor hebben organismen ook indirect invloed op elkaar." },
        { q: "Wat is biodiversiteit, volgens de les?", a: ["het aantal soorten in een gebied", "het aantal dieren van één soort", "de totale massa van alle planten", "het aantal voedselketens in een gebied"], u: "Biodiversiteit = het aantal soorten dat van nature in een gebied voorkomt." },
        { q: "Waarom ontstaan plagen minder snel bij een hoge biodiversiteit?", a: ["er is veel concurrentie en er zijn veel natuurlijke vijanden", "er is meer voedsel voor de plaagsoort", "planten groeien dan langzamer", "er komen dan minder reducenten voor"], u: "Veel soorten betekent veel concurrenten en vijanden die een plaagsoort klein houden." },
        { q: "Waarom zijn exoten gevaarlijk voor een ecosysteem?", a: ["ze kunnen een plaag vormen en inheemse soorten verdringen", "ze brengen altijd ziekten mee die mensen besmetten", "ze eten alleen planten die al aan het uitsterven zijn", "ze verhogen de biodiversiteit te snel"], u: "Zonder natuurlijke vijanden kan een exoot zich explosief vermeerderen; de biodiversiteit neemt af." },
        { q: "In een voedselweb verdwijnen alle regenwormen. Wat gebeurt er waarschijnlijk met de buizerd, die mollen eet?", a: ["die krijgt minder voedsel, want mollen eten regenwormen", "die krijgt meer voedsel, want er zijn minder concurrenten", "er verandert niets, want buizerds eten geen regenwormen", "die gaat zelf regenwormen eten"], u: "Indirecte invloed: minder wormen → minder mollen → minder voedsel voor de buizerd." },
        { q: "Welke rol hebben bacteriën en schimmels in een voedselketen?", a: ["ze breken dode resten van alle schakels af", "ze zijn altijd consument van de 1e orde", "ze zijn de producenten in de bodem", "ze zijn de toppredatoren van de bodem"], u: "Reducenten breken dood materiaal af en maken mineralen vrij voor planten." },
        { q: "Waarom houdt een ecosysteem met veel soorten beter stand bij veranderingen?", a: ["als één soort wegvalt, nemen andere zijn rol over", "veranderingen komen in zo'n ecosysteem niet voor", "alle soorten eten daar hetzelfde voedsel", "er zijn daar geen roofdieren"], u: "Veel soorten = veel reserve: voedselrelaties blijven bestaan als er één soort verdwijnt." }
      ],
      oefen: [
        { type: "volgorde", q: "Zet de voedselketen in de goede volgorde (begin bij de producent).", items: ["algen", "watervlo", "stekelbaars", "reiger"], u: "Algen zijn de producent in de sloot." },
        { type: "sorteer", q: "Producent, consument of reducent?", groepen: ["producent", "consument", "reducent"], items: [["gras", 0], ["klaver", 0], ["algen", 0], ["mol", 1], ["engerling", 1], ["buizerd", 1], ["schimmel", 2], ["bodembacterie", 2]], u: "Producent: fotosynthese. Reducent: breekt dood materiaal af." },
        { type: "koppel", q: "Koppel het begrip aan de omschrijving.", paren: [["biodiversiteit", "aantal soorten in een gebied"], ["exoot", "soort die er van nature niet voorkomt"], ["voedselweb", "verbonden voedselketens"], ["toppredator", "eind van de voedselketen"]], u: "Leer deze begrippen precies." },
        { type: "invul", q: "Vul in.", tekst: "In een voedselketen wijst de pijl naar de {eter}. De eerste schakel is altijd een {producent}. Dode resten worden afgebroken door {reducenten}.", extra: ["prooi", "consument", "exoten"], u: "Pijl = 'wordt gegeten door'." }
      ],
      open: [
        { q: "In een weiland eten engerlingen de wortels van gras. Mollen eten engerlingen en regenwormen. Regenwormen eten dode bladeren. Buizerds eten mollen. Maak een voedselketen van vier schakels en geef aan welk organisme consument 2e orde is.", a: "gras → engerling → mol → buizerd. De mol is consument 2e orde (gras is producent, engerling consument 1e orde, buizerd consument 3e orde).", punten: ["begint bij de producent (gras)", "pijlen wijzen naar de eter", "juiste volgorde van vier schakels", "mol = consument 2e orde"] },
        { q: "Leg uit waarom een akker met een hoge biodiversiteit minder last heeft van plagen dan een akker met weinig soorten.", a: "Bij een hoge biodiversiteit leven er veel soorten die met een plaagsoort concurreren om voedsel en ruimte, en er zijn veel natuurlijke vijanden (zoals sluipwespen en lieveheersbeestjes) die de plaagsoort eten. Daardoor kan één soort zich niet explosief vermeerderen.", punten: ["veel concurrentie tussen soorten", "veel natuurlijke vijanden", "plaagsoort kan zich niet explosief vermeerderen"] }
      ],
      widgets: ["voedselketen"]
    },

    // ------------------------------------------------------------------ bio-3
    {
      id: "bio-3", nr: "2.3", titel: "Pesticiden, monocultuur en accumulatie",
      kern: [
        "[[Pesticiden]] (bestrijdingsmiddelen, gewasbeschermingsmiddelen) zijn stoffen die boeren gebruiken tegen insecten (insecticiden), onkruid (herbiciden) en schimmels (fungiciden).",
        { kop: "Monocultuur en plaagvorming" },
        "Bij [[monocultuur]] staat er op een groot oppervlak maar één gewas. Voor een soort die van dat gewas leeft, is dat een enorme voorraad voedsel.",
        { fig: "monocultuur", bij: "In een monocultuur kan een plaaginsect zich snel uitbreiden; in een mengteelt zijn er minder geschikte planten en meer natuurlijke vijanden." },
        "[[Plaagvorming]]: één soort vermeerdert zich explosief en richt veel schade aan. In een monocultuur gebeurt dat makkelijk: veel voedsel, weinig natuurlijke vijanden en weinig concurrentie (lage biodiversiteit). De boer gaat dan meer spuiten.",
        { kop: "Persistent en accumulatie" },
        "Een [[persistent]] gif wordt niet of heel langzaam afgebroken. Het blijft lang in de bodem, het water en de organismen. Bekend voorbeeld: het insecticide DDT, nu verboden.",
        "[[Accumulatie]]: een persistent gif hoopt zich op in de voedselketen. Elke schakel eet veel prooien en het gif wordt niet afgebroken of uitgescheiden, maar opgeslagen (vaak in vet). Daardoor stijgt de concentratie per schakel; de **hoogste concentratie zit bij de toppredator**.",
        { fig: "accumulatie", bij: "Accumulatie: hoe verder in de keten, hoe hoger de concentratie gif." },
        { widget: "accumulatie" },
        "Gevolgen: dieren aan het eind van de keten gaan dood of planten zich slechter voort. Door DDT kregen roofvogels zulke dunne eierschalen dat de eieren braken. Ook nuttige insecten, zoals bijen en natuurlijke vijanden van de plaag, gaan dood.",
        "Een plaag kan ook [[resistent]] worden: de paar insecten die toevallig ongevoelig zijn voor het gif overleven en planten zich voort. Na een aantal generaties werkt het middel niet meer.",
        { kop: "Alternatieven" },
        { tabel: { kop: ["maatregel", "hoe werkt het?"], rijen: [["biologische bestrijding", "natuurlijke vijanden inzetten, zoals sluipwespen of lieveheersbeestjes"], ["wisselteelt (vruchtwisseling)", "elk jaar een ander gewas: plagen en ziekten in de bodem kunnen zich niet ophopen"], ["mengteelt of strokenteelt", "verschillende gewassen door elkaar: plaag vindt minder makkelijk zijn voedsel"], ["bloemrijke akkerranden", "plek voor natuurlijke vijanden: hogere biodiversiteit"], ["afbreekbare middelen, gericht spuiten", "geen accumulatie in de voedselketen"]] } },
        { tip: "Persistent ≠ giftig. Persistent zegt alleen dat een stof lang blijft bestaan. Een persistent én giftig middel is het gevaarlijkst, omdat het kan accumuleren." }
      ],
      begrippen: [
        ["pesticide", "Bestrijdingsmiddel tegen plagen, onkruid of ziekten (gewasbeschermingsmiddel)."],
        ["insecticide", "Middel tegen insecten."],
        ["herbicide", "Middel tegen onkruid."],
        ["fungicide", "Middel tegen schimmels."],
        ["monocultuur", "Teelt van één gewas op een groot oppervlak."],
        ["plaagvorming", "Eén soort vermeerdert zich explosief en richt veel schade aan."],
        ["persistent", "Niet of heel langzaam afbreekbaar; blijft lang in het milieu."],
        ["accumulatie", "Ophoping van een stof in de voedselketen: hoe verder in de keten, hoe hoger de concentratie."],
        ["DDT", "Persistent insecticide dat in roofvogels accumuleerde (dunne eierschalen); nu verboden."],
        ["resistentie", "Een plaag is ongevoelig geworden voor een bestrijdingsmiddel door natuurlijke selectie."],
        ["biologische bestrijding", "Een plaag bestrijden met natuurlijke vijanden."],
        ["wisselteelt", "Elk jaar een ander gewas op hetzelfde veld (vruchtwisseling)."],
        ["mengteelt", "Verschillende gewassen door elkaar op één veld."]
      ],
      vragen: [
        { q: "Wat betekent persistent?", a: ["niet of heel langzaam afbreekbaar", "heel giftig, ook in kleine hoeveelheden", "goed oplosbaar in water", "alleen schadelijk voor insecten"], u: "Persistent = blijft lang bestaan, wordt nauwelijks afgebroken." },
        { q: "Waar is de concentratie van een persistent gif het hoogst?", a: ["bij de toppredator", "bij de producent", "bij de planteneters", "in de bodem rond de akker"], u: "Door accumulatie stijgt de concentratie per schakel; de toppredator heeft de hoogste." },
        { q: "Waarom stijgt de concentratie gif per schakel?", a: ["elke eter eet veel prooien en het gif wordt opgeslagen", "dieren verderop in de keten maken zelf extra gif aan", "roofdieren eten ook van de gespoten planten", "grote dieren nemen gif op uit de lucht"], u: "Veel prooien eten + niet afbreken of uitscheiden = ophoping." },
        { q: "Waarom ontstaan plagen makkelijk in een monocultuur?", a: ["veel voedsel voor één soort en weinig natuurlijke vijanden", "de grond is in een monocultuur altijd te nat", "monoculturen worden nooit bespoten", "er groeien juist te veel verschillende planten"], u: "Eén gewas = eindeloos voedsel voor de plaag; lage biodiversiteit = weinig vijanden." },
        { q: "Hoe wordt een plaaginsect resistent tegen een gif?", a: ["toevallig ongevoelige insecten overleven en planten zich voort", "elk insect went langzaam aan het gif tijdens zijn leven", "het gif verandert zelf in een onschadelijke stof", "de boer spuit steeds minder, dus het gif werkt minder"], u: "Natuurlijke selectie: de ongevoelige insecten blijven over en geven die eigenschap door." },
        { q: "Wat is biologische bestrijding?", a: ["een plaag bestrijden met natuurlijke vijanden", "een plaag bestrijden met biologisch afbreekbaar gif", "het gewas vervangen door een biologisch ras", "alleen spuiten op biologische boerderijen"], u: "Bijvoorbeeld sluipwespen tegen luizen of rupsen." },
        { q: "Welke maatregel verlaagt de kans op plagen in de bodem doordat ziekten zich niet ophopen?", a: ["wisselteelt", "monocultuur", "diep ploegen", "meer kunstmest"], u: "Door elk jaar een ander gewas te telen, vinden plagen die op één gewas leven geen voedsel meer." },
        { q: "Wat gebeurde er met roofvogels door DDT?", a: ["hun eierschalen werden zo dun dat eieren braken", "ze kregen meer jongen door extra voedsel", "ze werden resistent en kregen er geen last van", "ze gingen alleen nog planten eten"], u: "DDT accumuleerde in roofvogels en verstoorde de kalkafzetting in de eierschaal." },
        { q: "Waarom kan een plaag na bespuiten juist erger terugkomen?", a: ["ook de natuurlijke vijanden van de plaag zijn gedood", "het gif is voedsel voor de plaag", "gespoten planten groeien sneller en trekken meer insecten", "het gif maakt de plaag groter en sterker"], u: "Als de vijanden weg zijn, kan de plaag zich bij terugkomst ongeremd vermeerderen." },
        { q: "Welk middel is het gevaarlijkst voor een toppredator?", a: ["giftig en persistent", "giftig en snel afbreekbaar", "niet giftig en persistent", "niet giftig en snel afbreekbaar"], u: "Alleen een stof die lang blijft bestaan kan accumuleren; als die ook giftig is, is de schade het grootst." },
        { q: "Een herbicide is een middel tegen…", a: ["onkruid", "insecten", "schimmels", "bacteriën"], u: "Herba = kruid. Insecticide: insecten; fungicide: schimmels." }
      ],
      oefen: [
        { type: "volgorde", q: "Zet de stappen van de 'spuitcirkel' in de goede volgorde.", items: ["boer teelt één gewas op een groot veld", "een plaaginsect vermeerdert zich snel", "de boer spuit een insecticide", "ook natuurlijke vijanden gaan dood", "de plaag komt terug, de boer spuit nog meer"], u: "Monocultuur → plaag → spuiten → vijanden weg → nog meer plaag." },
        { type: "koppel", q: "Koppel het begrip aan de omschrijving.", paren: [["persistent", "wordt nauwelijks afgebroken"], ["accumulatie", "ophoping in de voedselketen"], ["monocultuur", "één gewas op een groot veld"], ["resistentie", "plaag ongevoelig voor gif"], ["plaagvorming", "één soort vermeerdert zich explosief"]], u: "Deze vijf begrippen staan letterlijk in de toetsstof." },
        { type: "sorteer", q: "Vergroot of verkleint de maatregel de kans op een plaag?", groepen: ["kans op plaag groter", "kans op plaag kleiner"], items: [["grote monocultuur", 0], ["natuurlijke vijanden doodspuiten", 0], ["elk jaar hetzelfde gewas", 0], ["wisselteelt", 1], ["mengteelt", 1], ["sluipwespen uitzetten", 1], ["bloemrijke akkerrand", 1]], u: "Hoge biodiversiteit en natuurlijke vijanden verkleinen de kans." }
      ],
      open: [
        { q: "Leg met de begrippen persistent en accumulatie uit waarom een bespoten akker gevaarlijk kan zijn voor een sperwer, die zelf nooit van de gewassen eet.", a: "Het gif is persistent: het wordt niet of nauwelijks afgebroken. Rupsen eten het bespoten blad en krijgen gif binnen. Een koolmees eet veel rupsen, een sperwer eet veel koolmezen. Omdat het gif niet wordt afgebroken of uitgescheiden maar wordt opgeslagen, stijgt de concentratie per schakel (accumulatie). De sperwer als toppredator krijgt de hoogste concentratie en kan doodgaan of zich slechter voortplanten.", punten: ["persistent: niet afgebroken", "gif gaat via de voedselketen: plant → rups → koolmees → sperwer", "elke schakel eet veel prooien: concentratie stijgt (accumulatie)", "toppredator heeft de hoogste concentratie: schade"] },
        { q: "Noem twee nadelen van monocultuur en twee alternatieven om plagen te voorkomen zonder (veel) gif.", a: "Nadelen: een plaag krijgt veel voedsel en kan zich snel uitbreiden (plaagvorming); de biodiversiteit is laag, dus weinig natuurlijke vijanden; er wordt daardoor meer gespoten. Alternatieven: biologische bestrijding met natuurlijke vijanden, wisselteelt, mengteelt of bloemrijke akkerranden.", punten: ["nadeel 1: veel voedsel voor één plaagsoort / plaagvorming", "nadeel 2: lage biodiversiteit, weinig natuurlijke vijanden (of: meer spuiten)", "twee juiste alternatieven"] }
      ],
      widgets: ["accumulatie"]
    },

    // ------------------------------------------------------------------ bio-4
    {
      id: "bio-4", nr: "2.4", titel: "Het stikstofprobleem en te veel veeteelt",
      kern: [
        "Planten hebben stikstof (N) nodig om eiwitten te maken. Ze nemen het op als [[nitraat]] (NO_{3}^{-}) of [[ammonium]] (NH_{4}^{+}). Stikstofgas (N_{2}) uit de lucht kunnen ze niet gebruiken, behalve via stikstoffixatie.",
        "Een boer [[bemest]] zijn land om stikstof (en fosfaat) aan te vullen: met dierlijke mest of kunstmest.",
        { fig: "stikstof", bij: "Stikstofkringloop in het kort. Rood: waar het misgaat bij te veel mest." },
        { kop: "Ammoniak: stikstof via de lucht" },
        "Uit mest in de stal en op het land ontsnapt [[ammoniak]] (NH_{3}), een gas. Het waait weg en slaat elders neer: [[stikstofdepositie]].",
        "In de natuur maakt die stikstof de bodem voedselrijker (vermesting) en zuurder (verzuring). Snelgroeiende soorten zoals gras, brandnetel en braam verdringen planten van voedselarme grond, zoals heide. De biodiversiteit neemt af.",
        { kop: "Nitraat: stikstof via het water" },
        "Bij [[overbemesting]] krijgt het land meer stikstof dan de planten opnemen. Nitraat lost goed op in water en spoelt uit naar het grondwater (waar drinkwater van wordt gemaakt) en naar sloten en meren. Samen met fosfaat zorgt het daar voor eutrofiering.",
        { kop: "Eutrofiering stap voor stap" },
        { fig: "eutrofiering", bij: "Eutrofiering: van te veel voedingsstoffen naar vissterfte." },
        { voorbeeld: { titel: "Eutrofiering", stappen: ["Nitraat en fosfaat uit mest komen in het water.", "Algen groeien explosief: algenbloei.", "De algenlaag houdt licht tegen: waterplanten onder water sterven.", "Bacteriën breken de dode algen en planten af en verbruiken daarbij veel zuurstof.", "Zuurstofgebrek: vissen en andere waterdieren sterven."] } },
        { widget: "eutrofiering" },
        { kop: "Te veel veeteelt" },
        { fig: "veeteelt", bij: "Gevolgen van te veel vee op te weinig grond." },
        { tabel: { kop: ["gevolg", "oplossing"], rijen: [["mestoverschot: meer mest dan het land nodig heeft", "minder vee; mest verwerken of exporteren"], ["ammoniak → stikstofdepositie op de natuur", "emissiearme stallen, mest in de grond brengen (injecteren), minder eiwit in het voer"], ["nitraat in grond- en oppervlaktewater", "minder bemesten, op het goede moment bemesten, bufferstroken langs sloten"], ["methaan (CH_{4}) uit de pens van koeien: broeikaseffect", "minder vee, ander voer"], ["veel land (ook in het buitenland, bijv. soja) nodig voor veevoer", "kringlooplandbouw: voer van eigen land, minder vlees en zuivel eten"]] } },
        { let: "Op de dia staat 'scheten en boeren' als bron van methaan. Preciser: het meeste methaan van koeien komt vrij bij het boeren (uit de pens), veel minder via scheten." },
        { tip: "NO_{3}^{-} of NH_{3}? Nitraat (NO_{3}^{-}) gaat via het **water** (uitspoeling, eutrofiering). Ammoniak (NH_{3}) gaat via de **lucht** (depositie op de natuur)." }
      ],
      begrippen: [
        ["stikstof (N)", "Element dat planten nodig hebben voor eiwitten; in de lucht als N_{2}-gas."],
        ["nitraat (NO_{3}^{-})", "Stikstofverbinding die planten opnemen; lost goed op en spoelt uit naar het water."],
        ["ammonium (NH_{4}^{+})", "Stikstofverbinding in de bodem die planten kunnen opnemen."],
        ["ammoniak (NH_{3})", "Gas dat uit mest ontsnapt en elders neerslaat."],
        ["bemesting", "Voedingsstoffen (vooral stikstof, fosfaat, kalium) aan de bodem toevoegen met mest of kunstmest."],
        ["overbemesting", "Meer mest geven dan de planten opnemen."],
        ["stikstofdepositie", "Neerslaan van stikstofverbindingen (zoals ammoniak) uit de lucht op bodem en natuur."],
        ["vermesting", "De bodem of het water wordt te voedselrijk."],
        ["verzuring", "De bodem wordt zuurder, onder andere door stikstofdepositie."],
        ["eutrofiering", "Te veel voedingsstoffen in het water, met algenbloei, zuurstofgebrek en vissterfte als gevolg."],
        ["algenbloei", "Explosieve groei van algen in voedselrijk water."],
        ["mestoverschot", "Er wordt meer mest geproduceerd dan het land kan gebruiken."],
        ["methaan (CH_{4})", "Sterk broeikasgas dat koeien vooral uitboeren."],
        ["bufferstrook", "Onbemeste strook langs een sloot die uitspoeling van mest naar het water vermindert."],
        ["kringlooplandbouw", "Landbouw waarin voer, mest en grondstoffen zoveel mogelijk binnen het eigen bedrijf of de regio rondgaan."]
      ],
      vragen: [
        { q: "Welke stikstofverbinding spoelt vooral uit naar het grondwater?", a: ["nitraat (NO_{3}^{-})", "ammoniak (NH_{3})", "stikstofgas (N_{2})", "methaan (CH_{4})"], u: "Nitraat lost goed op in water en zakt mee met het regenwater." },
        { q: "Hoe komt ammoniak uit mest in een natuurgebied terecht?", a: ["het ontsnapt als gas, waait weg en slaat neer", "het spoelt via het grondwater naar de natuur", "boeren brengen het als kunstmest op de heide", "het wordt door regenwormen naar de natuur gebracht"], u: "NH_{3} is een gas: het gaat via de lucht en slaat neer als stikstofdepositie." },
        { q: "Wat is de eerste stap van eutrofiering na het instromen van nitraat en fosfaat?", a: ["algenbloei", "vissterfte", "zuurstofgebrek", "afsterven van waterplanten"], u: "Eerst groeien de algen explosief door de extra voedingsstoffen." },
        { q: "Waarom sterven vissen bij eutrofiering?", a: ["bacteriën gebruiken veel zuurstof bij het afbreken van dode resten", "nitraat is direct giftig voor alle vissen", "de algen eten de vissen op", "het water wordt te warm door de algen"], u: "De afbraak van dode algen en planten kost zuurstof; er blijft te weinig over voor de vissen." },
        { q: "Waarom sterven waterplanten bij eutrofiering?", a: ["de algenlaag houdt het licht tegen", "de waterplanten krijgen te veel nitraat", "vissen eten alle waterplanten op", "het water wordt te zout"], u: "Zonder licht kunnen waterplanten geen fotosynthese doen." },
        { q: "Wat is een gevolg van stikstofdepositie op de heide?", a: ["gras verdringt de heideplanten", "de heide groeit beter en bloeit langer", "de bodem wordt kalkrijker", "er komen meer zeldzame plantensoorten"], u: "Extra stikstof bevoordeelt snelgroeiende soorten; soorten van voedselarme grond verdwijnen." },
        { q: "Welk gas uit de veeteelt draagt vooral bij aan het broeikaseffect?", a: ["methaan (CH_{4})", "ammoniak (NH_{3})", "zuurstof (O_{2})", "stikstofgas (N_{2})"], u: "Koeien boeren methaan uit; dat is een sterk broeikasgas." },
        { q: "Wat is een mestoverschot?", a: ["er is meer mest dan het land kan gebruiken", "de mest is te droog om uit te rijden", "er is te weinig mest voor alle akkers", "mest bevat te veel organische stof"], u: "Bij veel vee op weinig grond blijft er mest over." },
        { q: "Welke maatregel vermindert vooral de uitstoot van ammoniak?", a: ["mest in de grond injecteren in plaats van bovenop uitrijden", "een bufferstrook langs de sloot aanleggen", "meer kunstmest in plaats van dierlijke mest", "het land vaker ploegen"], u: "Mest in de grond brengen voorkomt dat ammoniak in de lucht ontsnapt." },
        { q: "Waarom leidt veel veeteelt in Nederland ook tot problemen in andere landen?", a: ["er is veel land nodig voor veevoer, zoals soja", "Nederlandse koeien worden in het buitenland geslacht", "mest wordt in buitenlandse rivieren geloosd", "methaan blijft alleen boven het buitenland hangen"], u: "Voor veevoer wordt elders land gebruikt, soms ten koste van natuur en bos." },
        { q: "In welke vorm nemen planten stikstof op?", a: ["als nitraat of ammonium", "als stikstofgas uit de lucht", "als ammoniakgas via de bladeren", "als eiwit uit de bodem"], u: "Planten nemen NO_{3}^{-} en NH_{4}^{+} op met hun wortels." },
        { q: "Wat doet een bufferstrook langs een sloot?", a: ["minder mest spoelt het water in", "er komt minder ammoniak in de lucht", "koeien boeren minder methaan uit", "de sloot wordt dieper en schoner"], u: "Op de onbemeste strook wordt geen mest gebruikt en neemt begroeiing voedingsstoffen op." }
      ],
      oefen: [
        { type: "volgorde", q: "Zet de stappen van eutrofiering in de goede volgorde.", items: ["nitraat en fosfaat komen in het water", "algen groeien explosief", "minder licht onder water: waterplanten sterven", "bacteriën breken dode resten af en verbruiken zuurstof", "vissen sterven door zuurstofgebrek"], u: "Voeding → algen → licht → afbraak (zuurstof) → vissterfte." },
        { type: "sorteer", q: "Gaat het om ammoniak (NH_{3}) of nitraat (NO_{3}^{-})?", groepen: ["ammoniak (NH_{3})", "nitraat (NO_{3}^{-})"], items: [["een gas dat uit mest ontsnapt", 0], ["stikstofdepositie op de heide", 0], ["emissiearme stal helpt", 0], ["spoelt uit naar het grondwater", 1], ["lost goed op in water", 1], ["zorgt voor algenbloei in sloten", 1]], u: "NH_{3} = lucht; NO_{3}^{-} = water." },
        { type: "koppel", q: "Koppel het probleem aan een oplossing.", paren: [["ammoniak uit de stal", "emissiearme stalvloer"], ["nitraat in de sloot", "bufferstrook"], ["methaan van koeien", "minder vee houden"], ["veel land voor veevoer", "kringlooplandbouw"]], u: "Elk probleem vraagt een eigen oplossing." },
        { type: "invul", q: "Vul in.", tekst: "Uit mest ontsnapt het gas {ammoniak}, dat in de natuur neerslaat: {stikstofdepositie}. Door overbemesting spoelt {nitraat} uit naar het water, wat leidt tot {eutrofiering}.", extra: ["methaan", "fotosynthese", "accumulatie"], u: "NH_{3} via de lucht, NO_{3}^{-} via het water." }
      ],
      open: [
        { q: "Beschrijf stap voor stap hoe overbemesting van een akker kan leiden tot vissterfte in een nabijgelegen sloot.", a: "De planten nemen niet alle mest op. Nitraat (en fosfaat) spoelt met regenwater uit naar de sloot. Daar groeien algen explosief (algenbloei). De algenlaag houdt licht tegen, waardoor waterplanten afsterven. Bacteriën breken de dode algen en planten af en verbruiken daarbij veel zuurstof. Door zuurstofgebrek sterven de vissen.", punten: ["nitraat/fosfaat spoelt uit naar het water", "algenbloei", "minder licht: waterplanten sterven", "afbraak door bacteriën kost zuurstof", "zuurstofgebrek: vissterfte"] },
        { q: "Noem drie gevolgen van te veel veeteelt en geef bij elk gevolg een oplossing.", a: "1. Ammoniak uit mest slaat neer in de natuur (stikstofdepositie, minder biodiversiteit): emissiearme stallen of mest injecteren. 2. Mestoverschot en nitraat in het grondwater en de sloten (eutrofiering): minder bemesten of bufferstroken. 3. Methaan uit koeien versterkt het broeikaseffect: minder vee. (Ook goed: veel land nodig voor veevoer → kringlooplandbouw of minder vlees eten.)", punten: ["gevolg + passende oplossing (1)", "gevolg + passende oplossing (2)", "gevolg + passende oplossing (3)"] },
        { q: "Leg uit wat het verschil is tussen het probleem van NH_{3} en het probleem van NO_{3}^{-}.", a: "NH_{3} (ammoniak) is een gas dat uit mest ontsnapt en via de lucht in natuurgebieden neerslaat: stikstofdepositie, waardoor de bodem voedselrijker en zuurder wordt en soorten van voedselarme grond verdwijnen. NO_{3}^{-} (nitraat) is opgelost in water: bij overbemesting spoelt het uit naar grond- en oppervlaktewater en veroorzaakt het eutrofiering.", punten: ["NH_{3}: gas, via de lucht, stikstofdepositie op de natuur", "gevolg: vermesting/verzuring, minder biodiversiteit", "NO_{3}^{-}: opgelost, spoelt uit naar het water", "gevolg: eutrofiering / vervuild grondwater"] }
      ],
      widgets: ["eutrofiering"]
    },

    // ------------------------------------------------------------------ bio-5
    {
      id: "bio-5", nr: "2.5", titel: "Koolstof, klimaat en de bodem",
      kern: [
        "Planten halen koolstof uit de lucht met [[fotosynthese]]:",
        { formule: "6 CO_{2} + 6 H_{2}O + licht → C_{6}H_{12}O_{6} + 6 O_{2}" },
        "Zo komt koolstof in de bodem: planten (of delen ervan) sterven af en worden organische stof in de bodem. Dat is voedsel voor het bodemleven, geeft een betere structuur en dus meer wortelgroei. Ook composteren en bemesten voegen organische stof toe.",
        "Bij de afbraak van organische stof door het bodemleven (dissimilatie) komt CO_{2} vrij. Wordt er meer organisch materiaal aangevoerd dan afgebroken, dan sla je CO_{2} op in de bodem.",
        { fig: "koolstof", bij: "Koolstofkringloop met de bodem. De bodem is een grote opslagplaats van koolstof." },
        { kop: "Het versterkt broeikaseffect" },
        "Broeikasgassen zoals CO_{2} en methaan houden warmte vast in de atmosfeer. Het [[versterkt broeikaseffect]] is de toename van onder andere CO_{2} in de atmosfeer, waardoor er meer warmte wordt vastgehouden en de temperatuur op aarde stijgt.",
        { fig: "broeikas", bij: "Meer broeikasgassen werken als een dikkere deken: er ontsnapt minder warmte naar de ruimte." },
        "**Oorzaken**: verbranden van fossiele brandstoffen (meer CO_{2}), veeteelt (meer methaan, CH_{4}), verlies van organische stof uit landbouwgrond en ontbossing (meer CO_{2}).",
        "**Gevolgen**: de temperatuur stijgt, de zeespiegel stijgt (landijs smelt en warmer water zet uit), meer extreem weer (hittegolven, droogte, hevige buien), planten en dieren moeten verhuizen of sterven uit.",
        "**Oplossingen**: duurzame energie (zon, wind) en energie besparen, minder vee en minder vlees eten, CO_{2} vastleggen in de bodem en in bos, internationale afspraken zoals het Kyoto-akkoord.",
        { kop: "De bodem als opslagplaats van CO_{2}" },
        "In Nederland verdwijnt veel organische stof uit de landbouwgrond: dat levert extra CO_{2} op. Maar omdat er zoveel landbouwgrond is, kun je er ook veel CO_{2} in vasthouden, door de maatregelen uit onderdeel 1.4 (minder ploegen, gewasresten, compost).",
        "In het [[Kyoto-akkoord]] heeft onder andere Nederland afgesproken de uitstoot van CO_{2} te verminderen.",
        { kop: "Biomassa verbranden: duurzaam of niet?" },
        { fig: "biomassa", bij: "Biomassa zit in een korte kringloop, fossiele brandstof in een lange." },
        { tabel: { kop: ["argumenten voor", "argumenten tegen"], rijen: [["korte kringloop: de CO_{2} is pas kort geleden door de plant vastgelegd", "bij verbranden komt de CO_{2} meteen vrij"], ["vervangt fossiele brandstof", "het duurt tientallen jaren voordat nieuwe bomen die CO_{2} weer hebben opgenomen"], ["hernieuwbaar als er opnieuw wordt aangeplant", "kap van bos: minder biodiversiteit en minder opgeslagen koolstof"], ["reststromen (snoeihout, afval) worden nuttig gebruikt", "oogsten, drogen en vervoeren (soms uit het buitenland) kost fossiele energie"]] } },
        { kop: "Jonge of oude bomen?" },
        { fig: "bosco2", bij: "Een jong, groeiend bos neemt veel meer CO_{2} op dan het afgeeft. In een oud bos zijn opname en afgifte ongeveer in evenwicht." },
        "Jonge bomen planten is een betere oplossing tegen CO_{2} dan oude bomen laten staan **als het gaat om extra vastleggen**: een groeiende boom legt koolstof vast in nieuw hout (biomassa). In een volgroeid bos zijn de opname door fotosynthese en de afgifte door dissimilatie en afbraak van dood hout en strooisel ongeveer in evenwicht.",
        { widget: "bosco2" },
        { let: "Kanttekening: een oud bos legt netto weinig extra vast, maar hóúdt wel heel veel koolstof opgeslagen. Kap je het, dan komt die koolstof vrij. Preciser dan de les: grote oude bomen groeien per boom nog steeds; het evenwicht geldt voor het bos als geheel." }
      ],
      begrippen: [
        ["fotosynthese", "Planten maken met licht glucose en zuurstof uit CO_{2} en water."],
        ["dissimilatie", "Verbranding van glucose in cellen om energie vrij te maken; daarbij komt CO_{2} vrij."],
        ["broeikasgas", "Gas dat warmte vasthoudt in de atmosfeer, zoals CO_{2} en methaan (CH_{4})."],
        ["versterkt broeikaseffect", "Toename van onder andere CO_{2} in de atmosfeer, waardoor meer warmte wordt vastgehouden en de temperatuur stijgt."],
        ["fossiele brandstof", "Kolen, olie en gas: koolstof die miljoenen jaren geleden is vastgelegd."],
        ["koolstofopslag in de bodem", "Meer organisch materiaal aanvoeren dan afbreken, zodat koolstof in de bodem blijft."],
        ["Kyoto-akkoord", "Verdrag waarin onder andere Nederland afsprak de uitstoot van CO_{2} te verminderen."],
        ["biomassa", "Materiaal van (recent) levende organismen, zoals hout en plantenresten."],
        ["korte koolstofkringloop", "Koolstof die kort geleden door planten is vastgelegd en bij verbranden of afbraak weer vrijkomt."],
        ["lange koolstofkringloop", "Koolstof die miljoenen jaren in de bodem lag (fossiel) en bij verbranden extra in de lucht komt."],
        ["netto opname", "Opname door fotosynthese min afgifte door dissimilatie en afbraak."],
        ["bodemademhaling", "De hoeveelheid CO_{2} die uit de bodem komt; zegt iets over de hoeveelheid bodemleven."]
      ],
      vragen: [
        { q: "Wat is het versterkt broeikaseffect?", a: ["de toename van onder andere CO_{2}, waardoor de temperatuur stijgt", "het gat in de ozonlaag waardoor meer zonlicht binnenkomt", "het natuurlijke vasthouden van warmte door de atmosfeer", "de afkoeling van de aarde door meer wolken"], u: "Versterkt = er komen extra broeikasgassen bij bovenop het natuurlijke broeikaseffect." },
        { q: "Welke twee oorzaken van het versterkt broeikaseffect noemde de les?", a: ["fossiele brandstoffen (CO_{2}) en veeteelt (CH_{4})", "zonnepanelen (CO_{2}) en windmolens (CH_{4})", "kunstmest (O_{2}) en bomen planten (CO_{2})", "vulkanen (N_{2}) en oceanen (H_{2}O)"], u: "Verbranding van fossiele brandstoffen geeft CO_{2}; veeteelt geeft methaan." },
        { q: "Wanneer slaat de bodem netto CO_{2} op?", a: ["als er meer organisch materiaal wordt aangevoerd dan afgebroken", "als er meer organisch materiaal wordt afgebroken dan aangevoerd", "als de bodem vaak en diep wordt geploegd", "als er geen planten meer op groeien"], u: "Aanvoer groter dan afbraak: de voorraad koolstof in de bodem groeit." },
        { q: "Waarom komt er CO_{2} vrij bij de afbraak van organische stof?", a: ["het bodemleven verbrandt de koolstofverbindingen (dissimilatie)", "de organische stof doet in de bodem aan fotosynthese", "de organische stof verandert in fossiele brandstof", "er ontstaat ammoniak, dat in CO_{2} verandert"], u: "Bacteriën, schimmels en bodemdieren dissimileren: daarbij komt CO_{2} vrij." },
        { q: "Waarom groeit een jong bos netto sneller in koolstof dan een oud bos?", a: ["de bomen groeien hard en de afgifte is nog klein", "jonge bladeren doen helemaal geen dissimilatie", "in een jong bos leven meer bodemdieren", "oude bomen doen geen fotosynthese meer"], u: "Groei = vastleggen. In een jong bos is er nog weinig dood hout en strooisel om af te breken." },
        { q: "Wat geldt voor een volgroeid, oud bos?", a: ["opname en afgifte van CO_{2} zijn ongeveer in evenwicht", "het neemt veel meer CO_{2} op dan een jong bos", "het geeft veel meer CO_{2} af dan het opneemt", "het bevat bijna geen koolstof meer"], u: "Netto legt het weinig extra vast, maar het houdt wel een grote voorraad koolstof vast." },
        { q: "Welk argument pleit VOOR het verbranden van biomassa?", a: ["de CO_{2} is pas kort geleden door de plant vastgelegd", "bij verbranden komt er geen CO_{2} vrij", "biomassa verbranden levert meer zuurstof op", "er is geen transport voor nodig"], u: "Biomassa zit in een korte kringloop; fossiele brandstof voegt koolstof toe die miljoenen jaren lag opgeslagen." },
        { q: "Welk argument pleit TEGEN het verbranden van hout als 'duurzame' brandstof?", a: ["het duurt tientallen jaren voordat nieuwe bomen de CO_{2} weer opnemen", "hout bevat geen koolstof, dus het levert weinig energie", "bij het verbranden van hout komt methaan vrij", "nieuwe bomen nemen helemaal geen CO_{2} op"], u: "De CO_{2} komt in één keer vrij; terugwinnen door nieuwe bomen duurt lang." },
        { q: "Wat is een gevolg van het versterkt broeikaseffect?", a: ["de zeespiegel stijgt", "de ozonlaag wordt dikker", "het wordt overal kouder", "er komt meer zuurstof in de lucht"], u: "Landijs smelt en warm water zet uit: de zeespiegel stijgt." },
        { q: "Wat spraken landen af in het Kyoto-akkoord?", a: ["de uitstoot van CO_{2} verminderen", "meer fossiele brandstoffen gebruiken", "alle bossen beschermen tegen kap", "minder kunstmest gebruiken"], u: "Kyoto: afspraken om de CO_{2}-uitstoot te verminderen." },
        { q: "Welke maatregel helpt om CO_{2} in landbouwgrond vast te leggen?", a: ["gewasresten achterlaten en minder ploegen", "vaker en dieper ploegen", "de grond laten droogvallen", "organische stof van het land afvoeren"], u: "Meer aanvoer en minder afbraak van organische stof: koolstof blijft in de bodem." },
        { q: "Bij fotosynthese ontstaan…", a: ["glucose en zuurstof", "CO_{2} en water", "ammoniak en zuurstof", "glucose en CO_{2}"], u: "CO_{2} + water + licht → glucose + zuurstof." }
      ],
      oefen: [
        { type: "sorteer", q: "Argument voor of tegen biomassa verbranden als duurzame energie?", groepen: ["voor", "tegen"], items: [["korte kringloop", 0], ["vervangt kolen en gas", 0], ["snoeiafval nuttig gebruiken", 0], ["CO_{2} komt meteen vrij", 1], ["nieuwe bomen hebben tientallen jaren nodig", 1], ["kap van bos verlaagt biodiversiteit", 1], ["transport kost brandstof", 1]], u: "Biomassa is alleen duurzaam onder voorwaarden: herplant, reststromen, weinig transport." },
        { type: "sorteer", q: "Oorzaak, gevolg of oplossing van het versterkt broeikaseffect?", groepen: ["oorzaak", "gevolg", "oplossing"], items: [["kolen en gas verbranden", 0], ["veel vee (methaan)", 0], ["zeespiegelstijging", 1], ["meer hittegolven", 1], ["windenergie", 2], ["organische stof in de bodem verhogen", 2], ["jonge bomen planten", 2]], u: "Denk in drie kolommen: oorzaak, gevolg, oplossing." },
        { type: "invul", q: "Vul in.", tekst: "Bij fotosynthese neemt een plant {CO2} op. Bij de afbraak van organische stof door het bodemleven komt die weer vrij. In een oud bos zijn opname en afgifte in {evenwicht}; een {jong} bos legt netto meer vast.", extra: ["O2", "oud", "accumulatie"], u: "Groei = netto vastleggen." }
      ],
      open: [
        { q: "Waarom is het planten van jonge bomen een betere oplossing tegen het versterkt broeikaseffect dan oude bomen laten staan? Geef ook een kanttekening.", a: "Jonge bomen groeien hard: ze nemen met fotosynthese veel CO_{2} op en leggen die vast in nieuw hout (biomassa), terwijl er nog weinig CO_{2} vrijkomt door dissimilatie en afbraak. In een volgroeid bos zijn opname en afgifte ongeveer in evenwicht, dus netto legt het weinig extra vast. Kanttekening: een oud bos houdt wel een grote hoeveelheid koolstof vast; kappen of verbranden zou die CO_{2} vrijmaken.", punten: ["jonge bomen groeien: CO_{2} vastgelegd in biomassa", "oud bos: opname ≈ afgifte (dissimilatie, afbraak)", "kanttekening: oud bos bevat veel opgeslagen koolstof, kappen maakt CO_{2} vrij"] },
        { q: "Is het verbranden van biomassa duurzaam? Geef een argument voor en een argument tegen, en een conclusie.", a: "Voor: het hout zit in een korte kringloop; de CO_{2} is kort geleden door de boom vastgelegd en komt bij verbranden weer vrij, en het vervangt fossiele brandstof. Tegen: bij verbranden komt de CO_{2} meteen vrij, terwijl het tientallen jaren duurt voordat nieuwe bomen die weer hebben opgenomen; ook kosten kap en transport energie en verdwijnt er bos (biodiversiteit). Conclusie: alleen min of meer duurzaam als het om reststromen gaat en er opnieuw wordt aangeplant.", punten: ["argument voor (korte kringloop / vervangt fossiel)", "argument tegen (CO_{2} meteen vrij, tientallen jaren terugwinnen, kap, transport)", "onderbouwde conclusie"] },
        { q: "Leg uit hoe landbouwgrond kan helpen om het versterkt broeikaseffect te verminderen.", a: "Planten leggen met fotosynthese CO_{2} vast. Als hun resten in de bodem komen (gewasresten, compost, organische mest) en de afbraak wordt geremd (minder en minder diep ploegen), wordt er meer organisch materiaal aangevoerd dan afgebroken. Dan blijft er koolstof in de bodem en minder CO_{2} in de lucht. Nederland heeft veel landbouwgrond, dus er kan veel worden vastgelegd.", punten: ["fotosynthese legt CO_{2} vast", "aanvoer organische stof verhogen (gewasresten, compost)", "afbraak verlagen (minder grondbewerking)", "aanvoer > afbraak: koolstof opgeslagen in de bodem"] }
      ],
      widgets: ["bosco2"]
    }
  ]
});
