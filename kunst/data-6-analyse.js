// data-6-analyse.js: het "Schema kunstanalyse kort" (KUA 4H/5H), toegepast op werken uit de 19e eeuw.
TW.hoofdstuk({
  id: "analyse", nr: "6", titel: "Kunstanalyse", icoon: "🔍",
  intro: "Eén schema voor elke discipline: I voorstelling, II inhoud, III vormgeving en IV materiaal en techniek of theatervormgeving. Leer de vaktermen per discipline en oefen met werken uit de romantiek en het realisme.",
  onderdelen: [
    // =====================================================================
    {
      id: "analyse-1", nr: "6.1", titel: "Het schema in vier stappen",
      kern: [
        "Met het **schema kunstanalyse** bekijk je elk kunstwerk in **vier vaste stappen**. Die stappen zijn voor elke discipline gelijk; alleen de aspecten bij stap III en IV verschillen.",
        { fig: "bschema", bij: "Het schema kunstanalyse: vier stappen, voor elke discipline." },
        { kop: "I Voorstelling" },
        "**Wat is er te zien en/of te horen?** Bij podiumkunsten en film vraag je ook: **wat voor soort** drama, dans, muziek of film is het? Je beschrijft alleen wat je waarneemt, nog zonder uitleg.",
        { kop: "II Inhoud" },
        "**Waar gaat het werk over?** Wat is het **verhaal**, het **thema**, het **concept**? Wat is de **boodschap** of **(diepere) betekenis**?",
        "Bij drama, en soms bij dans, gebruik je de [[5 W's]]: **wie, wat, waar, wanneer en waarom**.",
        { kop: "III Vormgeving en IV Materiaal / theatervormgeving" },
        { tabel: { kop: ["Discipline", "III Vormgeving", "IV"], rijen: [
          ["Beeldend, architectuur, vormgeving", "vorm, ruimte, licht, kleur, compositie", "materiaal; techniek en hanteringswijze"],
          ["Drama/theater", "spelvormgeving: lichaam, stem, speelstijl, mise-en-scène", "theatervormgeving: decor/locatie; kostuums, grime, hairstyling; rekwisieten/attributen; geluid"],
          ["Dans", "dansvormgeving: ruimte, tijd, kracht", "theatervormgeving (zie drama)"],
          ["Muziek", "muziekvormgeving: toonhoogte, toonduur, tempo, dynamiek, klankkleur", "theatervormgeving (zie drama)"],
          ["Film", "filmtechnische vormgeving: cameravoering, montage, spelvormgeving", "theatervormgeving (zie drama)"]
        ] } },
        { ezel: "Theatervormgeving = alles wat de toeschouwer ziet en hoort, behalve de spelers zelf: DKRG (Decor, Kostuums, Rekwisieten, Geluid)." },
        { tip: "Stap I en III/IV zijn beschrijven: wat neem je waar? Stap II is interpreteren: wat betekent het? Een goede analyse verbindt die twee: dít zie je, en dát is het effect op de inhoud." },
        { let: "Bij beeldende kunst heet stap IV materiaal en techniek. Bij drama, dans, muziek en film heet stap IV theatervormgeving." },
        { widget: "banalyse" }
      ],
      begrippen: [
        ["Schema kunstanalyse", "Vast stappenplan in vier stappen om elk kunstwerk te analyseren: voorstelling, inhoud, vormgeving, materiaal/theatervormgeving."],
        ["Discipline", "Soort kunst: beeldend (met architectuur en vormgeving), drama, dans, muziek of film."],
        ["Voorstelling (stap I)", "Wat is er te zien of te horen? Wat voor soort werk is het?"],
        ["Inhoud (stap II)", "Waar gaat het werk over: verhaal, thema, concept, boodschap of diepere betekenis."],
        ["Thema", "Het onderwerp in algemene termen, bijvoorbeeld armoede, liefde of de nieuwe techniek."],
        ["Concept", "Het idee achter een werk, ook als er geen verhaal is (bijvoorbeeld: de schoonheid van bewegend licht)."],
        ["Boodschap", "Wat de maker de toeschouwer wil vertellen of laten voelen."],
        ["5 W's", "Wie, wat, waar, wanneer, waarom: vragen naar de inhoud van een toneelstuk (en soms een dans)."],
        ["Vormgeving (stap III)", "Hoe het werk is vormgegeven; per discipline andere aspecten."],
        ["Materiaal en techniek (stap IV, beeldend)", "Waarvan het werk gemaakt is en hoe het materiaal verwerkt is."],
        ["Theatervormgeving (stap IV, podium en film)", "Decor/locatie; kostuums, grime, hairstyling; rekwisieten/attributen; geluid."],
        ["Aspect", "Eén onderdeel van de vormgeving dat je bespreekt, zoals kleur, stem of montage."],
        ["Waarnemen", "Beschrijven wat je ziet en hoort, zonder er meteen een oordeel of uitleg aan te geven."],
        ["Interpreteren", "Uitleggen wat iets betekent of welk effect het heeft."]
      ],
      vragen: [
        { q: "Welke vraag hoort bij stap I, voorstelling?", a: ["Wat is er te zien en/of te horen?", "Wat is de diepere betekenis?", "Welk materiaal is gebruikt?", "Hoe is het licht verdeeld?"], u: "Stap I beschrijft wat je ziet of hoort, en wat voor soort werk het is.", fig: "bschema" },
        { q: "Wat bespreek je bij stap II, inhoud?", a: ["Verhaal, thema, concept en boodschap", "Kostuums, decor en rekwisieten", "Kleur, licht en compositie", "Toonhoogte, tempo en dynamiek"], u: "Inhoud gaat over waar het werk over gaat en wat het betekent." },
        { q: "Bij welke disciplines gebruik je de 5 W's?", a: ["Bij drama, en soms bij dans", "Alleen bij beeldende kunst", "Bij muziek en architectuur", "Alleen bij film"], u: "Wie, wat, waar, wanneer, waarom: bij drama altijd, bij dans soms." },
        { q: "Welke aspecten horen bij de spelvormgeving van drama?", a: ["Lichaam, stem, speelstijl, mise-en-scène", "Ruimte, tijd, kracht", "Cameravoering, montage, spelvormgeving", "Vorm, ruimte, licht, kleur, compositie"], u: "Spelvormgeving is stap III bij drama." },
        { q: "Welke aspecten horen bij de dansvormgeving?", a: ["Ruimte, tijd, kracht", "Lichaam, stem, speelstijl", "Toonhoogte, toonduur, tempo", "Vorm, licht, compositie"], u: "Dansvormgeving: ruimte, tijd en kracht." },
        { q: "Hoe heet stap IV bij beeldende kunst?", a: ["Materiaal en techniek", "Theatervormgeving", "Beeldende vormgeving", "Spelvormgeving"], u: "Bij beeldend en architectuur gaat stap IV over materiaal en techniek en hanteringswijze." },
        { q: "Wat hoort NIET bij theatervormgeving?", a: ["Stem", "Decor", "Rekwisieten", "Geluid"], u: "Stem is spelvormgeving (stap III). Decor, kostuums, rekwisieten en geluid zijn theatervormgeving." },
        { q: "Welke aspecten horen bij de filmtechnische vormgeving?", a: ["Cameravoering, montage, spelvormgeving", "Decor, kostuums, rekwisieten", "Ruimte, tijd, kracht", "Toonhoogte, dynamiek, klankkleur"], u: "Film heeft eigen aspecten bij stap III; de theatervormgeving neem je over van drama." },
        { q: "'Het werk laat zien dat de nieuwe techniek de mens overweldigt.' Bij welke stap hoort deze zin?", a: ["Stap II: inhoud", "Stap I: voorstelling", "Stap III: vormgeving", "Stap IV: materiaal en techniek"], u: "Dit is een interpretatie van de betekenis: inhoud." },
        { q: "Welk aspect hoort bij muziekvormgeving?", a: ["Klankkleur", "Kracht", "Mise-en-scène", "Montage"], u: "Muziekvormgeving: toonhoogte, toonduur, tempo, dynamiek en klankkleur." }
      ],
      oefen: [
        { type: "volgorde", q: "Zet de stappen van het schema in de goede volgorde.", items: ["Voorstelling: wat zie of hoor je?", "Inhoud: waar gaat het over?", "Vormgeving: hoe is het vormgegeven?", "Materiaal en techniek of theatervormgeving"], u: "I, II, III, IV." },
        { type: "koppel", q: "Koppel de discipline aan haar aspecten bij stap III.", paren: [["Beeldend", "vorm, ruimte, licht, kleur, compositie"], ["Drama", "lichaam, stem, speelstijl, mise-en-scène"], ["Dans", "ruimte, tijd, kracht"], ["Muziek", "toonhoogte, toonduur, tempo, dynamiek, klankkleur"], ["Film", "cameravoering, montage, spelvormgeving"]], u: "Leer deze vijf rijtjes uit je hoofd." },
        { type: "sorteer", q: "Spelvormgeving (III) of theatervormgeving (IV)?", groepen: ["Spelvormgeving", "Theatervormgeving"], items: [["lichaam", 0], ["stem", 0], ["speelstijl", 0], ["mise-en-scène", 0], ["decor/locatie", 1], ["kostuums, grime, hairstyling", 1], ["rekwisieten/attributen", 1], ["geluid", 1]], u: "Spelvormgeving gaat over de spelers; theatervormgeving over alles eromheen." }
      ],
      open: [
        { q: "Noem de vier stappen van het schema kunstanalyse en geef bij elke stap in een paar woorden aan waar het om gaat.", a: "I Voorstelling: wat is er te zien en/of te horen, en wat voor soort werk is het. II Inhoud: waar gaat het over, wat is het verhaal, thema, concept of de boodschap. III Vormgeving: hoe het is vormgegeven, met per discipline eigen aspecten. IV Materiaal en techniek (beeldend) of theatervormgeving (decor, kostuums, rekwisieten, geluid) bij podiumkunsten en film.", punten: ["I voorstelling: wat zie/hoor je", "II inhoud: verhaal/thema/boodschap", "III vormgeving: aspecten per discipline", "IV materiaal en techniek of theatervormgeving"] }
      ],
      widgets: ["banalyse", "baspect"]
    },
    // =====================================================================
    {
      id: "analyse-2", nr: "6.2", titel: "Beeldend en architectuur",
      kern: [
        "Bij beeldende kunst, architectuur en vormgeving bespreek je bij stap III **vorm, ruimte, licht, kleur en compositie**, en bij stap IV **materiaal en techniek**.",
        { tabel: { kop: ["Aspect", "Waar let je op?", "Vaktermen"], rijen: [
          ["Vorm", "lijnen, contouren, vlakken en volumes", "contourlijn, geometrisch of organisch, gestileerd, naturalistisch, abstract"],
          ["Ruimte", "diepte in een plat vlak; echte ruimte bij beelden en gebouwen", "lijnperspectief, overlapping, verkleining, open of gesloten ruimte"],
          ["Licht", "waar het licht vandaan komt en hoe het valt", "lichtbron, lichtval, slagschaduw, contrast licht-donker"],
          ["Kleur", "welke kleuren, en welk effect", "warm of koud, primair, complementair contrast, fel of gebroken"],
          ["Compositie", "hoe alles in het beeld geordend is", "symmetrisch, asymmetrisch, centraal, diagonaal, driehoek, horizontaal, herhaling, afsnijding"],
          ["Materiaal", "waarvan het gemaakt is", "olieverf, doek, brons, gietijzer, glas, papier"],
          ["Techniek en hanteringswijze", "hoe het materiaal verwerkt is", "toets (grof, pasteus, glad, schetsmatig), lithografie, prefab"]
        ] } },
        { kop: "Compositie" },
        { fig: "bcompositie", bij: "Zes veelvoorkomende composities. Bij elke compositie hoort een effect." },
        "Een **symmetrische** compositie geeft rust en evenwicht. Een **diagonale** compositie geeft beweging en diepte. Een **driehoekscompositie** geeft stevigheid. Bij **afsnijding** valt een deel van een figuur buiten de rand, zoals bij een snelle foto.",
        { kop: "Kleur en licht" },
        "**Warme kleuren** (rood, oranje, geel) komen naar voren en voelen levendig. **Koude kleuren** (blauw, groen) wijken terug en voelen rustig of kil. **Complementaire kleuren** (rood-groen, blauw-oranje, geel-paars) naast elkaar geven een sterk contrast.",
        "Bij licht beschrijf je de **lichtbron** en de **lichtval**: van links, van achteren (tegenlicht), hard met slagschaduwen of zacht en egaal.",
        { voorbeeld: { titel: "De golf van Hokusai, via het schema", stappen: [
          "I Voorstelling: een Japanse kleurenhoutsnede met een enorme, omkrullende golf boven kleine bootjes.",
          "II Inhoud: de overweldigende kracht van de natuur tegenover de kleine mens.",
          "III Compositie: het lage standpunt en de golf die brutaal door het kader wordt afgesneden maken het beeld dynamisch.",
          "III Vorm en kleur: scherpe contourlijnen in een sierlijke tekenstijl; spaarzame maar heldere kleuren.",
          "IV Materiaal en techniek: kleurenhoutsnede, een druktechniek waarmee je meer afdrukken kunt maken."
        ] } },
        { voorbeeld: { titel: "Crystal Palace (1851), via het schema", stappen: [
          "I Voorstelling: een enorm tentoonstellingsgebouw dat eruitziet als een broeikas.",
          "II Inhoud: het laat zien hoe sterk het Britse Rijk is als industrie- en handelsnatie.",
          "III Ruimte en licht: één grote open ruimte zonder dragende muren; door het glas valt overal daglicht binnen.",
          "III Compositie: steeds dezelfde onderdelen in een regelmatig ritme.",
          "IV Materiaal en techniek: gietijzer en glas, prefab onderdelen die op de bouwplaats worden gemonteerd (staalskeletbouw)."
        ] } },
        { widget: "bkader" },
        { tip: "Bij Monets schilderijen van station Saint-Lazare (1877) bespreek je vooral licht en kleur: het gaat hem niet om het station, maar om hoe rook, stoom en zonlicht de kleuren veranderen." }
      ],
      begrippen: [
        ["Vorm", "Lijnen, contouren, vlakken en volumes van een werk."],
        ["Contourlijn", "Omtreklijn van een vorm, zoals de scherpe lijnen in Japanse prenten."],
        ["Gestileerd", "Vereenvoudigd in vorm of detail, maar nog herkenbaar."],
        ["Ruimte", "Hoe diepte wordt gesuggereerd in een plat vlak, of hoe een beeld of gebouw de echte ruimte gebruikt."],
        ["Lijnperspectief", "Lijnen die naar een verdwijnpunt lopen, zodat diepte ontstaat."],
        ["Licht", "Lichtbron, lichtval, schaduw en contrast tussen licht en donker."],
        ["Warme en koude kleuren", "Warm: rood, oranje, geel (levendig, dichtbij). Koud: blauw, groen (rustig, afstand)."],
        ["Complementair contrast", "Twee kleuren die tegenover elkaar liggen in de kleurencirkel, zoals rood en groen; samen geven ze veel contrast."],
        ["Compositie", "De ordening van vormen, kleuren en lijnen in het beeld."],
        ["Symmetrische compositie", "Links en rechts zijn elkaars spiegelbeeld; geeft rust en evenwicht."],
        ["Diagonale compositie", "Vormen langs een schuine lijn; geeft beweging en diepte."],
        ["Driehoekscompositie", "Vormen samen in een driehoek of piramide; geeft stevigheid en rangorde."],
        ["Afsnijding", "Een figuur wordt door de rand van het beeld doorgesneden; geeft de indruk van een momentopname."],
        ["Hanteringswijze", "De manier waarop het materiaal is verwerkt, zoals een grove of gladde toets."],
        ["Toets", "De zichtbare penseelstreek, bijvoorbeeld grof, pasteus (dik) of glad."]
      ],
      vragen: [
        { q: "Welk effect heeft een symmetrische compositie meestal?", a: ["Rust, evenwicht en plechtigheid", "Beweging, vaart en onrust", "Diepte door een verdwijnpunt", "Spontaniteit, als een momentopname"], u: "Links en rechts zijn elkaars spiegelbeeld: dat oogt rustig en evenwichtig.", fig: "bcompositie" },
        { q: "Welke compositie geeft vooral beweging en dynamiek?", a: ["Diagonaal", "Symmetrisch", "Horizontaal", "Centraal"], u: "Vormen langs een schuine lijn geven beweging en diepte." },
        { q: "Bij Hokusai's golf wordt de zee 'brutaal afgesneden door het kader'. Bij welk aspect hoort dat?", a: ["Compositie", "Materiaal", "Kleur", "Licht"], u: "Hoe het beeld door het kader wordt begrensd en geordend, is compositie." },
        { q: "Welke kleuren noem je warm?", a: ["Rood, oranje en geel", "Blauw, groen en paars", "Zwart, wit en grijs", "Blauw, oranje en wit"], u: "Warme kleuren komen naar voren en voelen levendig." },
        { q: "Wat is een complementair contrast?", a: ["Twee tegenover elkaar liggende kleuren naast elkaar, zoals rood en groen", "Een kleur naast een lichtere en donkere versie van dezelfde kleur", "Een overgang van warme naar koude kleuren in de lucht", "Het verschil tussen een glanzende en een matte verflaag"], u: "Complementaire kleuren versterken elkaar: rood-groen, blauw-oranje, geel-paars." },
        { q: "'De verf is dik en grof opgebracht.' Welk aspect bespreek je dan?", a: ["Techniek en hanteringswijze", "Compositie", "Ruimte", "Vorm"], u: "De manier waarop het materiaal is verwerkt (de toets) valt onder techniek en hanteringswijze (stap IV)." },
        { q: "Hoe kun je diepte suggereren in een plat schilderij?", a: ["Met lijnperspectief, overlapping en verkleining", "Met complementaire kleuren en een gouden lijst", "Met een symmetrische compositie en dikke verf", "Door het doek heel groot te maken"], u: "Lijnperspectief, overlapping en verkleining zijn middelen voor ruimte." },
        { q: "Wat bespreek je bij het Crystal Palace onder materiaal en techniek?", a: ["Gietijzer en glas, prefab onderdelen en staalskeletbouw", "De grote open ruimte en het binnenvallende daglicht", "De boodschap over de macht van het Britse Rijk", "Het regelmatige ritme van steeds dezelfde onderdelen"], u: "Waarvan en hoe het gebouwd is: materiaal en techniek. Ruimte en licht horen bij stap III." },
        { q: "Bij Monets station Saint-Lazare gaat het om rook, stoom en zonlicht. Welke aspecten bespreek je vooral?", a: ["Licht en kleur", "Materiaal en ruimte", "Vorm en compositie", "Techniek en materiaal"], u: "Monet wil laten zien hoe rook, stoom en zonlicht de kleuren beïnvloeden." },
        { q: "Wat betekent gestileerd?", a: ["Vereenvoudigd in vorm of detail, maar nog herkenbaar", "Helemaal abstract, zonder herkenbare vormen", "Zo natuurgetrouw mogelijk, als een foto", "In een oude, historische stijl nagemaakt"], u: "Gestileerd: eenvoudiger gemaakt, maar je ziet nog wat het voorstelt (zoals de planten in jugendstil)." }
      ],
      oefen: [
        { type: "koppel", q: "Koppel de compositie aan het effect.", paren: [["Symmetrisch", "rust en evenwicht"], ["Diagonaal", "beweging en diepte"], ["Driehoek", "stevigheid en rangorde"], ["Afsnijding", "indruk van een momentopname"], ["Centraal", "alle aandacht op het midden"]], u: "Noem in een analyse altijd het effect van de compositie." },
        { type: "sorteer", q: "Bij welk aspect hoort deze waarneming?", groepen: ["Kleur", "Licht", "Compositie", "Materiaal en techniek"], items: [["veel blauw en groen, een koele sfeer", 0], ["rood naast groen, een fel contrast", 0], ["fel licht van links met harde schaduwen", 1], ["tegenlicht: de figuren zijn silhouetten", 1], ["de figuren staan in een driehoek", 2], ["een figuur wordt door de rand afgesneden", 2], ["gegoten in brons", 3], ["grove, pasteuze penseelstreken", 3]], u: "Koppel elke waarneming aan het juiste aspect." },
        { type: "invul", q: "Vul de juiste vaktermen in.", tekst: "Rood, oranje en geel zijn {warme} kleuren. Lijnen naar een verdwijnpunt heten {lijnperspectief}. Een zichtbare, dikke penseelstreek noem je een {pasteuze} toets. Vormen langs een schuine lijn vormen een {diagonale} compositie.", extra: ["koude", "symmetrische", "gladde", "kleurperspectief"], u: "Vaktermen voor beeldende vormgeving." }
      ],
      open: [
        { q: "Bekijk de beschrijving van Onder de golf van Kanagawa van Hokusai: een laag standpunt, een kolkende zee die brutaal door het kader wordt afgesneden, scherpe contourlijnen en spaarzame, heldere kleuren. Noem twee aspecten van de beeldende vormgeving en leg uit hoe ze bijdragen aan de inhoud (de kracht van de natuur).", a: "Compositie: door het lage standpunt en de golf die door het kader wordt afgesneden, lijkt de golf enorm en over je heen te komen. Het beeld is dynamisch, wat de kracht van de natuur versterkt. Vorm: de scherpe, sierlijke contourlijnen maken de klauwachtige golfkam duidelijk zichtbaar. Kleur: de spaarzame maar heldere kleuren maken het beeld krachtig en helder.", punten: ["aspect 1 genoemd + concrete waarneming (bijv. compositie: laag standpunt/afsnijding)", "aspect 2 genoemd + concrete waarneming (bijv. vorm: contourlijnen, of kleur)", "verband met de inhoud: dynamiek/overweldigende kracht van de natuur"] },
        { q: "Leg uit waarom je bij een gebouw als het Crystal Palace zowel ruimte als licht kunt bespreken.", a: "Door de staalskeletbouw zijn dragende muren niet nodig. Daardoor ontstaat binnen één grote, open ruimte (ruimte). Omdat de wanden en het dak van glas zijn, valt overal daglicht naar binnen (licht). Zo ondersteunen ruimte en licht het idee van een groots, modern gebouw.", punten: ["ruimte: grote open ruimte zonder dragende muren", "licht: glas laat overal daglicht binnen", "verband met modern/industrieel karakter"] }
      ],
      widgets: ["bkader"]
    },
    // =====================================================================
    {
      id: "analyse-3", nr: "6.3", titel: "Drama en dans",
      kern: [
        "Bij **drama** bespreek je bij stap III de [[spelvormgeving]]: wat doen de spelers? Bij stap IV de [[theatervormgeving]]: wat is er om de spelers heen?",
        { tabel: { kop: ["Spelvormgeving", "Waar let je op?"], rijen: [
          ["Lichaam", "houding, gebaren, mimiek (gezichtsuitdrukking), bewegingen"],
          ["Stem", "volume, toonhoogte, spreektempo, articulatie, intonatie, accent of dialect"],
          ["Speelstijl", "realistisch of naturalistisch, gestileerd, overdreven of melodramatisch, met of zonder vierde wand"],
          ["Mise-en-scène", "waar de spelers op het toneel staan, hoe ze bewegen, afstand en opstelling ten opzichte van elkaar"]
        ] } },
        { tabel: { kop: ["Theatervormgeving", "Waar let je op?"], rijen: [
          ["Decor/locatie", "realistisch en driedimensionaal, of geschilderd, sober, abstract; de plek van de voorstelling"],
          ["Kostuums, grime, hairstyling", "kleding, schmink en kapsel: tijd, stand en karakter van het personage"],
          ["Rekwisieten/attributen", "voorwerpen die spelers gebruiken of die iets zeggen over het personage"],
          ["Geluid", "muziek, geluidseffecten, versterking"]
        ] } },
        { let: "Licht staat niet als apart aspect in het schema. Wil je de belichting noemen, bespreek die dan bij de theatervormgeving, samen met het decor." },
        { voorbeeld: { titel: "Melodrama tegenover naturalisme", stappen: [
          "Speelstijl: in het melodrama declameren spelers naar de zaal met grote gebaren; in het naturalisme spreken ze op gesprekstoon met elkaar, achter een vierde wand.",
          "Decor: het melodrama gebruikt overdadige decors en effecten (orkanen, branden, paarden op een tredmolen); het naturalisme een driedimensionale, levensechte kamer met echte voorwerpen.",
          "Effect: het melodrama wil overweldigen; het naturalisme wil dat je gelooft dat je naar het echte leven kijkt."
        ] } },
        { kop: "Dans: ruimte, tijd en kracht" },
        { fig: "bdans", bij: "De drie aspecten van dansvormgeving." },
        "Bij **dans** vraag je bij stap I ook **wat voor soort dans** het is, zoals ballet, volksdans, een improvisatie of een showdans. Bij stap II gebruik je soms de 5 W's: niet elke dans vertelt een verhaal.",
        { voorbeeld: { titel: "De serpentinedans van Loïe Fuller", stappen: [
          "I Voorstelling: een geïmproviseerde solodans uit het circus en de nachtclub; een danseres laat enorme stoffen vleugels golven.",
          "II Inhoud: geen verhaal; het concept is de schoonheid van bewegende stof, licht en kleur.",
          "III Ruimte: grote spiraalvormen met de stof, hoog boven het hoofd. Kracht: vloeiende, lichte bewegingen.",
          "IV Kostuum: mouwen verlengd tot stoffen vleugels. Decor: spiegelwanden en een draaiend plateau, met gekleurd elektrisch licht."
        ] } },
        { voorbeeld: { titel: "De cancan", stappen: [
          "I Voorstelling: een groepsdans in een revuetheater of nachtclub, zoals de Moulin Rouge.",
          "III Kracht: energiek en levendig. Ruimte: veel benen hoog omhoog. Tijd: een snel tempo.",
          "Effect: voor die tijd pikant, gericht op amusement."
        ] } },
        { widget: "banalyse" }
      ],
      begrippen: [
        ["Spelvormgeving", "Stap III bij drama: lichaam, stem, speelstijl en mise-en-scène."],
        ["Lichaam", "Houding, gebaren, mimiek en bewegingen van een speler."],
        ["Mimiek", "Gezichtsuitdrukking van een speler."],
        ["Stem", "Volume, toonhoogte, tempo, articulatie en intonatie van het spreken."],
        ["Speelstijl", "De manier van spelen, bijvoorbeeld naturalistisch, gestileerd of melodramatisch."],
        ["Mise-en-scène", "De plaatsing en bewegingen van de spelers op het toneel."],
        ["Theatervormgeving", "Stap IV bij podiumkunsten en film: decor/locatie; kostuums, grime, hairstyling; rekwisieten/attributen; geluid."],
        ["Decor", "De ingerichte speelruimte op het toneel."],
        ["Grime", "Schmink waarmee een speler een personage krijgt, bijvoorbeeld ouder of zieker."],
        ["Rekwisiet", "Voorwerp dat een speler op het toneel gebruikt, zoals een brief of een glas."],
        ["Attribuut", "Voorwerp dat iets zegt over een personage, zoals een kroon of een zweep."],
        ["Dansvormgeving", "Stap III bij dans: ruimte, tijd en kracht."],
        ["Ruimte (dans)", "Niveau, richting, looplijnen en vormen van de bewegingen."],
        ["Tijd (dans)", "Tempo, ritme, versnellen, vertragen en stilstand."],
        ["Kracht (dans)", "De energie van een beweging: krachtig of licht, vloeiend of stotend."]
      ],
      vragen: [
        { q: "Bij welk aspect hoort: 'de twee spelers staan ver uit elkaar aan weerszijden van het podium'?", a: ["Mise-en-scène", "Speelstijl", "Decor/locatie", "Lichaam"], u: "Plaatsing en afstand van spelers op het toneel is mise-en-scène." },
        { q: "Bij welk aspect hoort mimiek?", a: ["Lichaam", "Stem", "Kostuums, grime, hairstyling", "Rekwisieten/attributen"], u: "Mimiek (gezichtsuitdrukking) hoort bij het lichaam van de speler." },
        { q: "'De actrice praat zacht en hakkelend.' Welk aspect is dat?", a: ["Stem", "Speelstijl", "Geluid", "Lichaam"], u: "Volume en spreektempo vallen onder stem. Geluid (theatervormgeving) gaat over muziek en effecten." },
        { q: "Spelers spreken op gesprekstoon met elkaar en negeren de zaal. Welk aspect beschrijf je?", a: ["Speelstijl", "Mise-en-scène", "Decor/locatie", "Rekwisieten/attributen"], u: "Naturalistisch spelen achter een vierde wand is een speelstijl." },
        { q: "Wat valt onder kostuums, grime en hairstyling?", a: ["Een speler die met schmink ouder is gemaakt", "Een speler die een brief in zijn hand houdt", "Een speler die voorovergebogen loopt", "Een speler die vooraan op het toneel staat"], u: "Schmink is grime. De brief is een rekwisiet, de houding is lichaam, de plek is mise-en-scène." },
        { q: "Wat is het verschil tussen spelvormgeving en theatervormgeving?", a: ["Spelvormgeving gaat over de spelers, theatervormgeving over alles eromheen", "Spelvormgeving gaat over het decor, theatervormgeving over de stem", "Spelvormgeving hoort bij film, theatervormgeving alleen bij toneel", "Er is geen verschil: het zijn twee namen voor hetzelfde"], u: "III: wat doen de spelers? IV: decor, kostuums, rekwisieten en geluid." },
        { q: "Welk aspect van dansvormgeving beschrijf je met 'dicht bij de grond, laag niveau'?", a: ["Ruimte", "Tijd", "Kracht", "Mise-en-scène"], u: "Het niveau van bewegen hoort bij ruimte.", fig: "bdans" },
        { q: "'De dansers bewegen plotseling en stotend.' Welk aspect is dat?", a: ["Kracht", "Tijd", "Ruimte", "Lichaam"], u: "De energie van de beweging (stotend, vloeiend) is kracht." },
        { q: "Waarom gebruik je de 5 W's bij dans maar 'soms'?", a: ["Niet elke dans vertelt een verhaal", "Dans heeft nooit een thema of boodschap", "Bij dans mag je niet interpreteren", "De 5 W's zijn alleen voor film bedoeld"], u: "Een abstracte dans, zoals de serpentinedans, heeft geen wie-wat-waar-verhaal maar wel een concept." },
        { q: "De wanden van Fullers theater zijn spiegels. Waar bespreek je dat?", a: ["Bij de theatervormgeving: decor", "Bij de dansvormgeving: ruimte", "Bij de inhoud: concept", "Bij de voorstelling: soort dans"], u: "Spiegelwanden en het draaiende plateau horen bij het decor (stap IV)." }
      ],
      oefen: [
        { type: "sorteer", q: "Spelvormgeving of theatervormgeving?", groepen: ["Spelvormgeving (III)", "Theatervormgeving (IV)"], items: [["een speler met hangende schouders", 0], ["een fluisterende stem", 0], ["spelen achter een vierde wand", 0], ["de spelers staan in een kring", 0], ["een echte huiskamer met behang", 1], ["versleten werkkleding", 1], ["een olielamp op tafel", 1], ["het geluid van storm en golven", 1]], u: "Spelers zelf of alles eromheen?" },
        { type: "koppel", q: "Koppel de danswaarneming aan het aspect.", paren: [["laag bij de grond rollen", "ruimte"], ["steeds sneller, dan stilstand", "tijd"], ["licht en zwevend", "kracht"], ["looplijn in een grote cirkel", "ruimte (looplijnen)"]], u: "Dansvormgeving: ruimte, tijd, kracht." },
        { type: "invul", q: "Vul de juiste vaktermen in.", tekst: "De plaatsing van spelers op het toneel heet {mise-en-scène}. Schmink heet {grime}. Een voorwerp dat een speler gebruikt is een {rekwisiet}. Bij dans let je op ruimte, tijd en {kracht}.", extra: ["decor", "mimiek", "speelstijl", "tempo"], u: "Vaktermen voor drama en dans." }
      ],
      open: [
        { q: "Je ziet een opvoering van Op hoop van zegen: spelers praten op gesprekstoon met elkaar, het decor is een echte vissershuiskamer met echte voorwerpen en de spelers dragen versleten werkkleding. Noem twee aspecten van de vormgeving en leg uit hoe ze bijdragen aan de inhoud.", a: "Speelstijl (spelvormgeving): de spelers spelen naturalistisch, op gesprekstoon en met elkaar achter een vierde wand. Daardoor lijkt het alsof je naar het echte leven van een vissersfamilie kijkt, wat het leed geloofwaardig maakt. Decor (theatervormgeving): een driedimensionale huiskamer met echte voorwerpen laat zien hoe arm en eenvoudig de vissers leven. Ook de versleten werkkleding (kostuums) toont hun armoede, wat de aanklacht tegen de winstzucht van de reder versterkt.", punten: ["aspect 1 + waarneming (bijv. speelstijl: gesprekstoon/vierde wand)", "aspect 2 + waarneming (bijv. decor of kostuums)", "verband met inhoud: geloofwaardig/levensecht leed van arme vissers, aanklacht"] },
        { q: "Analyseer de dansvormgeving van de serpentinedans van Loïe Fuller aan de hand van twee aspecten.", a: "Ruimte: Fuller maakt grote spiraalvormen met de stof, hoog boven haar hoofd; de stof vult de ruimte om haar heen. Kracht: haar bewegingen zijn vloeiend en licht, zonder harde stoten, zodat de stof sierlijk golft. Daardoor lijkt de danseres een levende, bewegende vorm, net als de vloeiende lijnen van de art nouveau.", punten: ["ruimte: grote spiraalvormen, hoog", "kracht: vloeiend en licht (of tijd: draaien, tempo)", "verband: sierlijke, vloeiende vormen (art nouveau)"] }
      ],
      widgets: ["banalyse"]
    },
    // =====================================================================
    {
      id: "analyse-4", nr: "6.4", titel: "Muziek",
      kern: [
        "Bij **muziek** vraag je bij stap I: wat is er te horen en/of te zien, en **wat voor soort muziek(stuk)** is het (bijvoorbeeld een opera, operette of dansmuziek)? Bij stap III bespreek je de [[muziekvormgeving]] in vijf aspecten.",
        { fig: "bmuziek", bij: "De vijf aspecten van muziekvormgeving in beeld." },
        { tabel: { kop: ["Aspect", "Vraag", "Vaktermen"], rijen: [
          ["Toonhoogte", "hoog of laag?", "melodie stijgt of daalt, in kleine stappen of grote sprongen; hoge of lage stem (sopraan, bas)"],
          ["Toonduur", "lang of kort?", "lange en korte tonen, ritme, aangehouden tonen"],
          ["Tempo", "snel of langzaam?", "allegro (snel), andante (gaande), adagio (langzaam), accelerando (sneller worden), ritardando (langzamer worden)"],
          ["Dynamiek", "hard of zacht?", "forte (f, hard), piano (p, zacht), crescendo (harder worden), decrescendo (zachter worden)"],
          ["Klankkleur", "hoe klinkt het?", "welke instrumenten of stemmen, warm, helder, schel, dof; de bezetting"]
        ] } },
        { ezel: "Tempo en dynamiek niet verwarren: tempo gaat over de klok (snel of langzaam), dynamiek over de volumeknop (hard of zacht)." },
        { let: "Ritme valt onder toonduur: het patroon van lange en korte tonen. Tempo is de snelheid waarmee dat patroon gespeeld wordt." },
        "Bij muziek op het toneel, zoals opera en operette, bespreek je bij stap IV ook de **theatervormgeving**: decor, kostuums, rekwisieten en geluid.",
        { voorbeeld: { titel: "Carmen van Bizet (1875)", stappen: [
          "I Voorstelling: een opera met zangers, koor en orkest.",
          "II Inhoud: een verleidelijke vrouw uit een fabriek in Sevilla die aan het eind wordt vermoord; een realistisch verhaal over liefde en jaloezie.",
          "III Toonhoogte: de melodie van Carmens bekende lied zakt in kleine stapjes omlaag. Toonduur: de begeleiding herhaalt een vast patroon van lange en korte tonen. Klankkleur: Spaans getinte instrumenten zoals castagnetten en een tamboerijn.",
          "IV Theatervormgeving: een decor van een plein bij de fabriek in Sevilla."
        ] } },
        { voorbeeld: { titel: "Cancan uit Orpheus in de onderwereld (1858)", stappen: [
          "Tempo: heel snel en opzwepend.",
          "Dynamiek: overwegend hard (forte).",
          "Effect: de muziek past bij de energieke, pikante dans met de benen hoog."
        ] } },
        { widget: "baspect" }
      ],
      begrippen: [
        ["Muziekvormgeving", "Stap III bij muziek: toonhoogte, toonduur, tempo, dynamiek en klankkleur."],
        ["Toonhoogte", "Hoe hoog of laag een toon klinkt."],
        ["Melodie", "Een reeks tonen na elkaar die samen een herkenbaar wijsje vormen."],
        ["Toonduur", "Hoe lang een toon klinkt; samen vormen lange en korte tonen het ritme."],
        ["Ritme", "Patroon van lange en korte tonen."],
        ["Tempo", "De snelheid van de muziek."],
        ["Allegro / adagio", "Allegro: snel. Adagio: langzaam."],
        ["Accelerando / ritardando", "Accelerando: steeds sneller. Ritardando: steeds langzamer."],
        ["Dynamiek", "Hoe hard of zacht de muziek klinkt."],
        ["Forte / piano", "Forte (f): hard. Piano (p): zacht."],
        ["Crescendo / decrescendo", "Crescendo: geleidelijk harder. Decrescendo: geleidelijk zachter."],
        ["Klankkleur", "De eigen klank van een instrument of stem, waardoor een fluit anders klinkt dan een trompet."],
        ["Bezetting", "Welke instrumenten en stemmen er meespelen."]
      ],
      vragen: [
        { q: "Welk aspect beschrijf je met 'de muziek wordt steeds harder'?", a: ["Dynamiek", "Tempo", "Toonhoogte", "Toonduur"], u: "Harder worden (crescendo) is dynamiek." },
        { q: "Welk aspect beschrijf je met 'de muziek wordt steeds sneller'?", a: ["Tempo", "Dynamiek", "Toonduur", "Klankkleur"], u: "Sneller worden (accelerando) is tempo." },
        { q: "Wat betekent piano in de muziek?", a: ["Zacht", "Hard", "Langzaam", "Snel"], u: "Piano (p) betekent zacht, forte (f) betekent hard." },
        { q: "Dezelfde melodie klinkt eerst op een viool en daarna op een trompet. Wat verandert er?", a: ["De klankkleur", "De toonhoogte", "Het tempo", "De toonduur"], u: "Een ander instrument geeft een andere klank: klankkleur." },
        { q: "Waar hoort ritme bij in het schema?", a: ["Toonduur", "Tempo", "Dynamiek", "Klankkleur"], u: "Ritme is een patroon van lange en korte tonen: toonduur." },
        { q: "Wat is een crescendo?", a: ["Geleidelijk harder worden", "Geleidelijk sneller worden", "Geleidelijk hoger worden", "Geleidelijk zachter worden"], u: "Crescendo: harder worden. Decrescendo: zachter worden." },
        { q: "Wat is adagio?", a: ["Een langzaam tempo", "Een snel tempo", "Een hard volume", "Een hoge stem"], u: "Adagio is langzaam, allegro is snel." },
        { q: "De melodie springt omhoog naar een heel hoge noot. Welk aspect?", a: ["Toonhoogte", "Dynamiek", "Toonduur", "Tempo"], u: "Hoog en laag is toonhoogte.", fig: "bmuziek" },
        { q: "Wat bespreek je bij een opera bij stap IV?", a: ["Decor, kostuums, rekwisieten en geluid", "Toonhoogte, toonduur en tempo", "Het verhaal en de boodschap", "Het soort muziekstuk"], u: "Bij muziek op het toneel is stap IV de theatervormgeving." },
        { q: "Bij Carmen hoor je castagnetten en een tamboerijn. Wat is het effect, en welk aspect is het?", a: ["Klankkleur: het geeft een Spaanse sfeer", "Dynamiek: het maakt de muziek zachter", "Tempo: het maakt de muziek langzamer", "Toonhoogte: het maakt de melodie lager"], u: "De instrumenten bepalen de klankkleur; die verwijst naar Spanje, waar het verhaal speelt." }
      ],
      oefen: [
        { type: "koppel", q: "Koppel de vakterm aan de betekenis.", paren: [["Forte", "hard"], ["Piano", "zacht"], ["Allegro", "snel"], ["Adagio", "langzaam"], ["Crescendo", "geleidelijk harder"], ["Accelerando", "geleidelijk sneller"]], u: "Italiaanse termen voor tempo en dynamiek." },
        { type: "sorteer", q: "Bij welk aspect hoort deze waarneming?", groepen: ["Toonhoogte", "Toonduur", "Tempo", "Dynamiek", "Klankkleur"], items: [["een dalende melodie", 0], ["een hoge sopraanstem", 0], ["lang aangehouden tonen", 1], ["een kort-kort-lang ritme", 1], ["een opzwepend snel stuk", 2], ["steeds langzamer aan het slot", 2], ["fluisterzacht begin", 3], ["een luid slotakkoord", 3], ["de warme klank van een cello", 4], ["het schelle geluid van een trompet", 4]], u: "Vijf aspecten van muziekvormgeving." },
        { type: "invul", q: "Vul de juiste aspecten in.", tekst: "Hoog of laag is {toonhoogte}. Hard of zacht is {dynamiek}. Snel of langzaam is {tempo}. Lang of kort is {toonduur}. Hoe een instrument klinkt is {klankkleur}.", extra: ["ritme", "volume", "melodie"], u: "De vijf aspecten op een rij." }
      ],
      open: [
        { q: "Je luistert naar de cancan uit Orpheus in de onderwereld: heel snel, overwegend hard en met veel blazers en slagwerk. Noem twee aspecten van de muziekvormgeving en leg uit hoe ze passen bij de dans.", a: "Tempo: de muziek is heel snel en opzwepend; dat past bij de energieke, levendige bewegingen van de cancan. Dynamiek: de muziek is overwegend hard (forte), wat de uitbundige, pikante sfeer versterkt. Klankkleur: blazers en slagwerk klinken helder en feestelijk.", punten: ["aspect 1 + waarneming (bijv. tempo: snel)", "aspect 2 + waarneming (bijv. dynamiek: hard, of klankkleur)", "verband met de energieke, uitbundige dans"] }
      ],
      widgets: ["baspect"]
    },
    // =====================================================================
    {
      id: "analyse-5", nr: "6.5", titel: "Film",
      kern: [
        "Bij **film** bespreek je bij stap III de **filmtechnische vormgeving**: [[cameravoering]], [[montage]] en spelvormgeving. Bij stap IV de theatervormgeving, net als bij drama.",
        { kop: "Cameravoering: kader" },
        { fig: "bkaders", bij: "Hoe dichterbij de camera, hoe meer nadruk op emotie of detail." },
        "Het [[kader]] (de kadrering) bepaalt wat binnen de rand van het beeld valt. Een **totaalshot** laat de omgeving zien, een **medium shot** een persoon vanaf het middel, een **close-up** het gezicht en een **detail** één klein onderdeel.",
        { kop: "Cameravoering: standpunt en beweging" },
        { fig: "bstandpunt", bij: "Het camerastandpunt bepaalt hoe je naar een personage kijkt." },
        "Het **camerastandpunt** is de hoogte van waaruit de camera kijkt: **vogelperspectief** (van boven), **ooghoogte** of **kikvorsperspectief** (van onderen).",
        "De camera kan ook **bewegen**: een **pan** (de camera draait op zijn plek), een **travelling** (de camera rijdt mee) of een **zoom** (het beeld komt dichterbij zonder dat de camera beweegt). Een camera die stilstaat heet **statisch**.",
        { kop: "Montage en spel" },
        "**Montage** is het knippen en aan elkaar plakken van shots. Snelle montage geeft spanning en tempo; bij **parallelmontage** wissel je twee gebeurtenissen af die tegelijk plaatsvinden; een **flashback** springt terug in de tijd.",
        "Bij **spelvormgeving** kijk je, net als bij drama, naar lichaam, stem en speelstijl. Omdat de camera dichtbij kan komen, spelen filmacteurs vaak **kleiner en ingehouden**.",
        { voorbeeld: { titel: "Aankomst van een trein (Lumière)", stappen: [
          "I Voorstelling: een korte, stille zwart-witfilm van een trein die een station binnenrijdt.",
          "II Inhoud: geen verhaal; de makers laten zien wat de nieuwe techniek kan.",
          "III Cameravoering: een statische camera op het perron; de trein komt schuin (diagonaal) op de kijker af en wordt steeds groter. Montage: geen, het is één shot.",
          "IV Locatie: een echt station, geen studio. Geluid: geen, het is een stille film.",
          "Effect: het lijkt alsof de trein de zaal in rijdt, wat het publiek overweldigt."
        ] } },
        { widget: "bkader" }
      ],
      begrippen: [
        ["Filmtechnische vormgeving", "Stap III bij film: cameravoering, montage en spelvormgeving."],
        ["Cameravoering", "Alles wat met de camera gebeurt: kader, standpunt en beweging."],
        ["Kader", "Wat er binnen de rand van het beeld valt (de kadrering)."],
        ["Totaalshot", "Wijd beeld met de hele persoon en veel omgeving; laat zien waar iets zich afspeelt."],
        ["Medium shot", "Een persoon vanaf het middel; goed voor gesprekken."],
        ["Close-up", "Het gezicht vult het beeld; emotie komt dichtbij."],
        ["Detail (extreme close-up)", "Eén klein onderdeel vult het beeld, zoals een oog of hand."],
        ["Vogelperspectief", "De camera kijkt van boven; het personage lijkt klein of kwetsbaar."],
        ["Kikvorsperspectief", "De camera kijkt van onderen; het personage lijkt groot of machtig."],
        ["Pan", "De camera draait op zijn plek horizontaal mee."],
        ["Travelling", "De camera rijdt of beweegt mee met het onderwerp."],
        ["Zoom", "Het beeld wordt groter of kleiner door de lens, zonder dat de camera zich verplaatst."],
        ["Montage", "Het knippen en aan elkaar plakken van shots."],
        ["Parallelmontage", "Twee gebeurtenissen die tegelijk plaatsvinden worden afgewisseld."],
        ["Flashback", "Een sprong terug in de tijd in een film."]
      ],
      vragen: [
        { q: "Welk kader kies je om de emotie op een gezicht te laten zien?", a: ["Close-up", "Totaalshot", "Medium shot", "Vogelperspectief"], u: "In een close-up vult het gezicht het beeld.", fig: "bkaders" },
        { q: "Wat laat een totaalshot vooral zien?", a: ["Waar het verhaal zich afspeelt", "Hoe het personage zich voelt", "Een klein, belangrijk voorwerp", "Wat het personage denkt"], u: "Een totaalshot toont de hele persoon met veel omgeving." },
        { q: "De camera kijkt van onderen naar een personage. Welk effect heeft dat meestal?", a: ["Het personage lijkt groot en machtig", "Het personage lijkt klein en kwetsbaar", "Het beeld voelt neutraal en gewoon", "Het beeld springt terug in de tijd"], u: "Kikvorsperspectief maakt een personage groot of bedreigend.", fig: "bstandpunt" },
        { q: "Wat is een pan?", a: ["De camera draait op zijn plek horizontaal mee", "De camera rijdt op rails naast de acteur", "Twee shots worden tegelijk getoond", "Het beeld springt terug in de tijd"], u: "Bij een pan draait de camera, bij een travelling verplaatst hij zich." },
        { q: "Wat is montage?", a: ["Het knippen en aan elkaar plakken van shots", "Het opbouwen van het decor op de set", "Het plaatsen van de camera op een statief", "Het aanbrengen van grime bij acteurs"], u: "Montage hoort bij de filmtechnische vormgeving (stap III)." },
        { q: "Twee gebeurtenissen die tegelijk plaatsvinden worden steeds afgewisseld. Hoe heet dat?", a: ["Parallelmontage", "Flashback", "Travelling", "Totaalshot"], u: "Parallelmontage bouwt vaak spanning op." },
        { q: "Waarom spelen filmacteurs vaak kleiner dan toneelspelers?", a: ["De camera kan heel dichtbij komen, dus kleine uitdrukkingen zijn al zichtbaar", "Op een filmset is minder ruimte om grote gebaren te maken", "Filmacteurs mogen van de regisseur hun stem niet gebruiken", "In films zit het publiek dichter bij het doek dan in een theater"], u: "In een close-up is een kleine blik al veelzeggend." },
        { q: "Wat is kenmerkend voor de cameravoering in Aankomst van een trein?", a: ["Een statische camera; de trein komt schuin op de kijker af", "Een rijdende camera op de locomotief", "Snel afwisselende close-ups van reizigers", "Een vogelperspectief vanuit een luchtballon"], u: "Eén vast standpunt op het perron, de trein komt diagonaal naderbij." },
        { q: "Waar bespreek je bij film de locatie van de opname?", a: ["Bij de theatervormgeving: decor/locatie", "Bij de cameravoering: kader", "Bij de montage", "Bij de inhoud: de 5 W's"], u: "Film neemt de theatervormgeving over van drama: decor/locatie, kostuums, rekwisieten, geluid." },
        { q: "Welk aspect is een flashback?", a: ["Montage", "Cameravoering", "Spelvormgeving", "Geluid"], u: "Een sprong in de tijd ontstaat door shots in een bepaalde volgorde te monteren." }
      ],
      oefen: [
        { type: "volgorde", q: "Zet de kaders van ver naar dichtbij.", items: ["Totaalshot", "Medium shot", "Close-up", "Detail (extreme close-up)"], u: "Hoe dichterbij, hoe meer nadruk op emotie of detail." },
        { type: "koppel", q: "Koppel het camerastandpunt of de beweging aan het effect of de betekenis.", paren: [["Vogelperspectief", "personage lijkt klein en kwetsbaar"], ["Kikvorsperspectief", "personage lijkt machtig"], ["Ooghoogte", "neutraal, als gelijke"], ["Travelling", "camera beweegt mee"], ["Pan", "camera draait op zijn plek"]], u: "Cameravoering en effect." },
        { type: "sorteer", q: "Cameravoering of montage?", groepen: ["Cameravoering", "Montage"], items: [["een close-up van een hand", 0], ["de camera kijkt van boven", 0], ["de camera rijdt mee", 0], ["snel afwisselende shots", 1], ["een sprong terug in de tijd", 1], ["twee gebeurtenissen afgewisseld", 1]], u: "Cameravoering: wat de camera doet bij het opnemen. Montage: hoe de shots achteraf aan elkaar worden gezet." }
      ],
      open: [
        { q: "Analyseer de filmtechnische vormgeving van Aankomst van een trein van de gebroeders Lumière. Noem twee aspecten en leg uit waarom het publiek zo onder de indruk was.", a: "Cameravoering: de camera staat stil op het perron en kijkt schuin langs het spoor. De trein komt diagonaal op de kijker af en wordt steeds groter in beeld. Montage: er is geen montage; de film is één doorlopend shot, zodat je het binnenrijden zonder onderbreking meemaakt. Daardoor leek het voor het publiek, dat nog nooit bewegende beelden had gezien, alsof de trein de zaal in reed.", punten: ["cameravoering: statische camera, schuin standpunt, trein komt op je af", "montage: geen, één shot", "effect: overweldigend, alsof de trein de zaal in rijdt"] }
      ],
      widgets: ["bkader"]
    },
    // =====================================================================
    {
      id: "analyse-6", nr: "6.6", titel: "Een analyse schrijven",
      kern: [
        "Een typische toetsvraag is: **noem twee aspecten van de vormgeving en leg uit hoe ze bijdragen aan de inhoud**. Je scoort pas punten als je drie dingen combineert.",
        { voorbeeld: { titel: "De formule voor één aspect", stappen: [
          "1 Noem het aspect met de vakterm uit het schema (bijvoorbeeld: kleur, speelstijl, cameravoering).",
          "2 Beschrijf concreet wat je ziet of hoort (bijvoorbeeld: donkere, aardse kleuren).",
          "3 Leg het effect uit en verbind het met de inhoud (bijvoorbeeld: dat versterkt het harde, sombere leven van de arbeiders)."
        ] } },
        { ezel: "Aspect, waarneming, effect: A-W-E. Zonder effect is je antwoord maar half." },
        { kop: "Goed en minder goed" },
        { tabel: { kop: ["Antwoord", "Waarom?"], rijen: [
          ["'Het schilderij heeft mooie kleuren.'", "Te vaag: geen vakterm, geen concrete waarneming, geen effect."],
          ["'Kleur: er zijn veel donkere kleuren gebruikt.'", "Aspect en waarneming, maar het effect ontbreekt."],
          ["'Kleur: de donkere, aardse kleuren maken het werk somber; dat past bij het zware leven van de arbeiders dat de realist wil tonen.'", "Volledig: aspect, waarneming en verband met de inhoud."]
        ] } },
        { let: "Haal stap II en III niet door elkaar. 'Het gaat over armoede' is inhoud; 'de spelers dragen versleten kleding' is vormgeving (kostuums). Het verband tussen die twee is je uitleg." },
        { kop: "Uitgewerkt voorbeeld" },
        { voorbeeld: { titel: "Realisme in de schilderkunst: Courbet", stappen: [
          "Vraag: noem twee aspecten van de vormgeving van een realistisch schilderij van Courbet en leg uit hoe ze passen bij het realisme.",
          "Aspect 1, techniek en hanteringswijze: Courbet schildert met een ruige techniek en grove penseelstreken. Dat past bij het realisme, omdat hij het leven zonder opsmuk wil laten zien.",
          "Aspect 2, kleur: realisten schilderen het harde bestaan vaak in donkere kleuren. Dat maakt het werk ernstig en eerlijk in plaats van mooi en lieflijk.",
          "Extra: door een gewone dorpsbegrafenis zo groot te schilderen (7 meter breed) laat hij zien dat gewone mensen belangrijk zijn."
        ] } },
        { tip: "Kies aspecten waar je echt iets over kunt zeggen. Bij Monet: licht en kleur. Bij een naturalistisch toneelstuk: speelstijl en decor. Bij een vroege film: cameravoering en montage." },
        { fig: "bschema", bij: "Gebruik de vakterm uit het schema als begin van je antwoord." },
        { widget: "baspect" }
      ],
      begrippen: [
        ["Aspect", "Onderdeel van de vormgeving uit het schema, zoals kleur, speelstijl of montage."],
        ["Waarneming", "Concrete beschrijving van wat je ziet of hoort in het werk."],
        ["Effect", "Wat een keuze in de vormgeving doet met de kijker of luisteraar."],
        ["Verband met de inhoud", "Uitleg hoe de vormgeving het thema of de boodschap versterkt."],
        ["A-W-E", "Ezelsbruggetje: Aspect, Waarneming, Effect."],
        ["Vakterm", "Woord met een vaste betekenis in het vak, zoals compositie, mise-en-scène of dynamiek."],
        ["Concreet", "Precies en aanwijsbaar: 'donkere bruintinten' in plaats van 'mooie kleuren'."],
        ["Toetsvraag vormgeving-inhoud", "'Noem twee aspecten van de vormgeving en leg uit hoe ze bijdragen aan de inhoud.'"]
      ],
      vragen: [
        { q: "Welk antwoord is het meest volledig?", a: ["Licht: het tegenlicht maakt de figuren donker en geheimzinnig, wat de dreiging versterkt", "Licht: er is in dit schilderij heel veel licht en ook veel schaduw te zien", "Het licht is echt heel mooi gedaan en past goed bij het hele schilderij", "Er is gebruikgemaakt van licht, kleur, vorm, ruimte en compositie"], u: "Aspect (licht), waarneming (tegenlicht, donkere figuren) en effect op de inhoud (dreiging)." },
        { q: "Wat ontbreekt er in: 'Speelstijl: de spelers praten op gesprekstoon'?", a: ["Het effect of het verband met de inhoud", "Het aspect uit het schema", "Een concrete waarneming", "Niets, het antwoord is compleet"], u: "Aspect en waarneming staan er, maar niet wat het doet: bijvoorbeeld dat het spel geloofwaardig en levensecht wordt." },
        { q: "Waarom is 'het werk heeft mooie kleuren' een zwak antwoord?", a: ["Het is een oordeel zonder concrete waarneming en zonder effect", "Kleur hoort niet bij het schema kunstanalyse", "Je mag in een analyse nooit over kleur schrijven", "Het antwoord is te lang en te gedetailleerd"], u: "'Mooi' is een oordeel. Beschrijf welke kleuren je ziet en wat ze doen." },
        { q: "'De film gaat over de kracht van de nieuwe techniek.' Bij welke stap hoort dat?", a: ["Inhoud", "Vormgeving", "Voorstelling", "Theatervormgeving"], u: "Waar het over gaat is inhoud (stap II)." },
        { q: "Welke twee aspecten passen het best bij een analyse van een naturalistisch toneelstuk?", a: ["Speelstijl en decor", "Montage en cameravoering", "Toonhoogte en klankkleur", "Ruimte en kracht"], u: "Naturalisme valt op door de speelstijl (gesprekstoon, vierde wand) en het levensechte decor." },
        { q: "Welke twee aspecten passen het best bij Monets station Saint-Lazare?", a: ["Licht en kleur", "Stem en lichaam", "Montage en spelvormgeving", "Tempo en dynamiek"], u: "Monet schildert hoe rook, stoom en zonlicht de kleuren veranderen." },
        { q: "Welke zin verbindt vormgeving met inhoud?", a: ["De versleten kostuums tonen de armoede die de schrijver wil aanklagen", "De spelers dragen versleten kostuums van grove stof", "Het stuk gaat over armoede in een vissersdorp", "Het stuk is in 1900 voor het eerst opgevoerd"], u: "Alleen deze zin legt een verband: kostuums (vormgeving) laten armoede zien (inhoud)." },
        { q: "Wat betekent de A in het ezelsbruggetje A-W-E?", a: ["Aspect", "Antwoord", "Analyse", "Artiest"], u: "Aspect, Waarneming, Effect." }
      ],
      oefen: [
        { type: "volgorde", q: "Zet de delen van een goed antwoord in de goede volgorde.", items: ["Noem het aspect: compositie", "Beschrijf wat je ziet: de figuren staan langs een diagonaal", "Leg het effect uit: dat geeft beweging", "Verbind met de inhoud: het past bij de onrust van het verhaal"], u: "Aspect, waarneming, effect, inhoud." },
        { type: "sorteer", q: "Is dit een volledig antwoord (aspect, waarneming én effect) of niet?", groepen: ["Volledig", "Onvolledig"], items: [["Kleur: de koude blauwtinten maken het werk kil en eenzaam.", 0], ["Dynamiek: het slot is fortissimo, wat de climax extra dramatisch maakt.", 0], ["Cameravoering: een close-up van het gezicht laat de angst van dichtbij voelen.", 0], ["Het decor is heel mooi.", 1], ["Montage: er zijn veel shots.", 1], ["Het stuk gaat over armoede.", 1]], u: "Volledig = aspect + concrete waarneming + effect." },
        { type: "invul", q: "Maak het antwoord af met de juiste woorden.", tekst: "{Speelstijl}: de spelers praten op gesprekstoon met elkaar en negeren het publiek. Daardoor lijkt het {echte} leven, wat het lijden van de vissers {geloofwaardig} maakt.", extra: ["Mise-en-scène", "spektakel", "overdreven"], u: "Aspect, waarneming, effect." }
      ],
      open: [
        { q: "Kies een werk uit de 19e eeuw dat je kent uit de les (een schilderij, gebouw, toneelstuk, opera, dans of film). Noem twee aspecten van de vormgeving en leg uit hoe ze bijdragen aan de inhoud.", a: "Voorbeeld met Op hoop van zegen: Speelstijl: de spelers spreken op gesprekstoon met elkaar en negeren het publiek, achter een vierde wand. Daardoor lijkt het echte leven en wordt het lijden van de vissers geloofwaardig. Decor: een driedimensionale vissershuiskamer met echte voorwerpen laat zien hoe arm de familie is. Dat versterkt de aanklacht tegen de reder die alleen aan winst denkt.", punten: ["werk genoemd", "aspect 1 met vakterm + concrete waarneming + effect", "aspect 2 met vakterm + concrete waarneming + effect", "verband met de inhoud/boodschap"] },
        { q: "Leg uit waarom het antwoord 'De film is mooi gemaakt, want er zit veel beweging in' bij een toetsvraag over vormgeving weinig punten oplevert, en verbeter het voor Aankomst van een trein.", a: "Het antwoord noemt geen aspect uit het schema, beschrijft niet concreet wat je ziet en legt geen verband met de inhoud; 'mooi' is een oordeel. Verbeterd: Cameravoering: de camera staat stil op het perron en de trein komt schuin op de kijker af, waardoor hij steeds groter wordt. Dat maakt de film overweldigend en laat zien wat de nieuwe techniek kan.", punten: ["geen vakterm/aspect, niet concreet, geen effect", "verbeterd met aspect (cameravoering) + waarneming", "effect/verband met inhoud"] }
      ],
      widgets: ["baspect"]
    }
  ]
});
