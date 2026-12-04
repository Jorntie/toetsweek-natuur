// Deel 1: bodemkunde (aardrijkskunde-deel van "De bodem leeft").
TW.hoofdstuk({
  id: "ak", nr: "Deel 1", titel: "Bodemkunde", icoon: "🪱",
  intro: "Wat is bodem, hoe ontstaan horizonten en welke bodemtypen heeft Nederland? Toetsstof: typen bodem (vaaggrond, eerdgrond en de rest), de horizonten van een podzolgrond en het begrip duurzame landbouw.",
  onderdelen: [
    // ------------------------------------------------------------------ ak-1
    {
      id: "ak-1", nr: "1.1", titel: "Wat is bodem?",
      kern: [
        "De [[bodem]] is de bovenste laag van de aardkorst, ongeveer de bovenste 2 meter. Hier groeien wortels en leven bodemdieren, bacteriën en schimmels.",
        "De [[grondsoort]] zegt uit welk materiaal de grond bestaat: klei, silt (leem), zand, grind of veen.",
        "Bij minerale grond bepaalt de [[korrelgrootte]] welke grondsoort het is.",
        { kop: "Korrelgrootte" },
        { fig: "korrelschaal", bij: "Van klein naar groot: klei, silt, zand, grind en stenen. De grenzen liggen bij 2 µm, 50 µm, 2 mm en 63 mm." },
        { tabel: { kop: ["naam", "korrelgrootte"], rijen: [["klei (lutum)", "kleiner dan 2 µm"], ["silt (leem), ook löss", "2 tot 50 µm"], ["zand", "50 tot 2000 µm"], ["grind", "2 tot 63 mm"], ["stenen", "groter dan 63 mm"]] } },
        "Zand verdeel je nog verder: **fijn zand** 50-210 µm, **matig grof zand** 210-420 µm en **grof zand** 420-2000 µm.",
        { voorbeeld: { titel: "Welke grondsoort is een korrel van 0,3 mm?", stappen: ["Reken om naar µm: 1 mm = 1000 µm, dus 0,3 mm = 0,3 × 1000 = 300 µm.", "300 µm ligt tussen 50 en 2000 µm: dat is zand.", "300 µm ligt tussen 210 en 420 µm: matig grof zand."] } },
        { widget: "korrelzeef" },
        { kop: "Aarde, organische stof en humus" },
        "[[Aarde]] is de humeuze (humusrijke) bovenlaag van de bodem. Pas als er organische stof door het zand of de klei zit, noem je het aarde.",
        "[[Organische stof]] komt van dode planten en dieren. Het is meestal zwart en bevat veel koolstof (C). Goed afgebroken organische stof, waarin je de plantenresten niet meer herkent, heet [[humus]].",
        { tip: "Grondsoort is niet hetzelfde als bodemtype. De grondsoort is het materiaal (bijvoorbeeld zand). Het bodemtype is wat er door bodemvorming van is geworden (bijvoorbeeld een podzolgrond in zand). Daarom ziet een grondsoortenkaart van Nederland er anders uit dan een bodemkaart." },
        { let: "Löss is geen aparte korrelklasse. Het is fijn materiaal dat in de ijstijd door de wind is afgezet en dat vooral uit silt bestaat (bijvoorbeeld in Zuid-Limburg)." },
        { let: "In de les heet de klasse 2-50 µm 'silt/leem'. Preciser: silt is de korrelfractie; leem is een grondsoort die vooral uit silt bestaat met wat klei erdoor." }
      ],
      begrippen: [
        ["bodem", "De bovenste laag van de aardkorst, ongeveer de bovenste 2 meter."],
        ["grondsoort", "Het materiaal waaruit de grond bestaat, zoals klei, silt, zand, grind of veen."],
        ["korrelgrootte", "De doorsnede van de minerale korrels; bepaalt de naam van de grondsoort."],
        ["klei (lutum)", "Korrels kleiner dan 2 µm."],
        ["silt (leem)", "Korrels van 2 tot 50 µm."],
        ["löss", "Door de wind afgezet fijn materiaal uit de ijstijd; valt in de klasse silt (2-50 µm)."],
        ["zand", "Korrels van 50 tot 2000 µm (0,05 tot 2 mm)."],
        ["grind", "Korrels van 2 tot 63 mm."],
        ["stenen", "Brokken groter dan 63 mm."],
        ["µm (micrometer)", "Een duizendste millimeter: 1 mm = 1000 µm."],
        ["aarde", "De humeuze (humusrijke) bovenlaag van de bodem."],
        ["organische stof", "Stof van dode planten en dieren; meestal zwart en rijk aan koolstof."],
        ["humus", "Goed afgebroken organische stof waarin je de plantenresten niet meer herkent."]
      ],
      vragen: [
        { q: "Wat is de bodem, volgens de les?", a: ["de bovenste ongeveer 2 meter van de aardkorst", "de hele aardkorst, tot aan de mantel", "alleen de humusrijke bovenste 20 centimeter", "de laag waarin het grondwater stroomt"], u: "In de les is de bodem de bovenste laag van de aardkorst, ongeveer 2 meter dik." },
        { q: "Een korrel is 30 µm. Welke grondsoort is dat?", a: ["silt", "klei", "zand", "grind"], u: "Silt loopt van 2 tot 50 µm. 30 µm valt daartussen." },
        { q: "Een korrel is 0,5 mm. Welke grondsoort is dat?", a: ["zand", "silt", "grind", "klei"], u: "0,5 mm = 500 µm. Zand loopt van 50 tot 2000 µm (grof zand: 420-2000 µm)." },
        { q: "Bij welke korrelgrootte ligt de grens tussen klei en silt?", a: ["2 µm", "50 µm", "0,2 mm", "2 mm"], u: "Klei (lutum) is kleiner dan 2 µm; daarboven begint silt." },
        { q: "In welke klasse valt löss?", a: ["silt (2-50 µm)", "klei (kleiner dan 2 µm)", "fijn zand (50-210 µm)", "grind (2-63 mm)"], u: "Löss is fijn, door de wind afgezet materiaal en valt in de silt-klasse." },
        { q: "Wat is 'aarde' in de bodemkunde?", a: ["de humeuze bovenlaag van de bodem", "alle losse grond boven het gesteente", "verweerd gesteente zonder organische stof", "een ander woord voor de grondsoort zand"], u: "Aarde is de humusrijke bovenlaag. Zand zonder organische stof is geen aarde." },
        { q: "Een korrel van 3 mm is…", a: ["grind", "grof zand", "stenen", "silt"], u: "Zand houdt op bij 2 mm. Van 2 tot 63 mm is het grind." },
        { q: "Wat is het verschil tussen grondsoort en bodemtype?", a: ["grondsoort is het materiaal, bodemtype is het resultaat van bodemvorming", "grondsoort gaat over de bovenlaag, bodemtype over de ondergrond", "grondsoort is de Nederlandse naam, bodemtype de internationale", "er is geen verschil: het zijn twee woorden voor hetzelfde"], u: "Zand is een grondsoort; een podzolgrond is een bodemtype dat in zand kan ontstaan." },
        { q: "Een zandkorrel is 250 µm. Wat voor zand is het?", a: ["matig grof zand", "fijn zand", "grof zand", "het is geen zand maar silt"], u: "Matig grof zand loopt van 210 tot 420 µm." },
        { q: "Wat is humus?", a: ["goed afgebroken organische stof waarin je geen plantenresten meer ziet", "vers gevallen bladeren en takjes op de bodem", "de kleinste minerale korrels in de bodem", "de laag waarin ijzer is neergeslagen"], u: "Humus is ver afgebroken organische stof: donker en rijk aan koolstof." },
        { q: "Waaraan herken je organische stof in de bodem meestal?", a: ["de kleur is zwart en het bevat veel koolstof", "het is wit en bevat veel kalk", "het is roestbruin door veel ijzer", "het bestaat uit hele grote korrels"], u: "Organische stof maakt de grond donker tot zwart en bevat veel koolstof (C)." },
        { q: "Hoeveel µm is 1 mm?", a: ["1000 µm", "100 µm", "10 µm", "1 000 000 µm"], u: "Micro betekent een miljoenste meter; 1 mm is een duizendste meter. Dus 1 mm = 1000 µm." }
      ],
      reken: [
        { q: "Een korrel is 0,35 mm. Hoeveel µm is dat?", antwoord: 350, eenheid: "µm", tol: 0.5, hint: "1 mm = 1000 µm.", stappen: ["0,35 × 1000 = 350 µm", "Dat is matig grof zand (210-420 µm)."] },
        { gen: (R) => { const mm = R.kies([0.004, 0.02, 0.04, 0.08, 0.15, 0.6, 1.5]); const um = R.rond(mm * 1000, 3); const naam = um < 2 ? "klei" : um < 50 ? "silt" : um < 2000 ? "zand" : "grind"; return { q: `Een korrel is ${R.nl(mm)} mm. Hoeveel µm is dat?`, antwoord: um, eenheid: "µm", tol: 0.01, hint: "Vermenigvuldig met 1000.", stappen: [`${R.nl(mm)} × 1000 = ${R.nl(um)} µm`, `Dat is ${naam}.`] }; } },
        { q: "Hoeveel kleideeltjes van 2 µm passen er naast elkaar op 1 mm?", antwoord: 500, eenheid: "deeltjes", tol: 0.5, hint: "Reken 1 mm eerst om naar µm.", stappen: ["1 mm = 1000 µm", "1000 : 2 = 500 deeltjes"] }
      ],
      oefen: [
        { type: "sorteer", q: "Sorteer de korrels in de goede klasse.", groepen: ["klei", "silt", "zand", "grind"], items: [["1 µm", 0], ["0,001 mm", 0], ["10 µm", 1], ["0,04 mm", 1], ["löss", 1], ["100 µm", 2], ["1,2 mm", 2], ["5 mm", 3], ["40 mm", 3]], u: "Grenzen: 2 µm, 50 µm, 2 mm en 63 mm." },
        { type: "volgorde", q: "Zet van klein naar groot.", items: ["klei", "silt", "fijn zand", "grof zand", "grind", "stenen"], u: "Klei < 2 µm, silt 2-50 µm, zand 50-2000 µm, grind 2-63 mm, stenen > 63 mm." },
        { type: "invul", q: "Vul de zinnen aan.", tekst: "De bodem is de bovenste {2} meter van de aardkorst. De humeuze bovenlaag heet {aarde}. Goed afgebroken organische stof heet {humus}.", extra: ["20", "strooisel", "löss"], u: "Aarde = humeuze bovenlaag; humus = afgebroken organische stof." }
      ],
      open: [
        { q: "Leg uit wat het verschil is tussen een grondsoort en een bodemtype. Geef bij allebei een voorbeeld.", a: "Een grondsoort is het materiaal waaruit de grond bestaat, bepaald door de korrelgrootte of het soort materiaal, bijvoorbeeld zand of klei. Een bodemtype is wat er door bodemvormende processen van dat materiaal is geworden, met eigen horizonten, bijvoorbeeld een podzolgrond in dekzand.", punten: ["grondsoort = materiaal (korrelgrootte)", "voorbeeld grondsoort: zand, klei, silt of veen", "bodemtype = resultaat van bodemvorming (horizonten)", "voorbeeld bodemtype: podzolgrond, eerdgrond, vaaggrond"] },
        { q: "Een leerling zegt: 'Löss is een grondsoort met korrels tussen silt en zand in.' Klopt dat? Leg uit.", a: "Nee. Löss valt in de klasse silt (2 tot 50 µm). Het is fijn materiaal dat in de ijstijd door de wind is afgezet, bijvoorbeeld in Zuid-Limburg.", punten: ["klopt niet", "löss valt in de silt-klasse: 2-50 µm", "door de wind afgezet (ijstijd)"] }
      ],
      widgets: ["korrelzeef"]
    },

    // ------------------------------------------------------------------ ak-2
    {
      id: "ak-2", nr: "1.2", titel: "Bodemhorizonten en bodemvormende factoren",
      kern: [
        "Een [[bodemhorizont]] is een laag die ongeveer evenwijdig aan het maaiveld loopt en er anders uitziet dan de lagen erboven en eronder. Horizonten ontstaan door bodemvormende processen.",
        "Alle horizonten samen, van het maaiveld tot het moedermateriaal, vormen het [[bodemprofiel]].",
        { fig: "profiel", bij: "Een bodemprofiel met de horizonten van boven naar beneden: O, A, E, B, C en R." },
        { tabel: { kop: ["horizont", "wat is het?"], rijen: [["O", "bovenlaag van plantenresten (strooisel), vroeger A0 genoemd"], ["A", "minerale laag met organische stof die bijna helemaal is omgezet: de humusrijke bovenlaag"], ["E", "minerale laag waaruit stoffen zijn weggespoeld (ijzer, kleimineralen, organische stof), vroeger A2"], ["B", "minerale laag waarin die stoffen zijn ingespoeld"], ["C", "minerale laag die weinig of niet door bodemvorming is veranderd: het moedermateriaal"], ["R", "vast gesteente van het moedermateriaal"]] } },
        { ezel: "E = Eruit (uitspoeling), B = Binnen (inspoeling). De volgorde: eerst de klinkers O, A, E, dan het alfabet B, C, en R van rots." },
        { kop: "Uitspoeling en inspoeling" },
        "Regenwater zakt door de bodem en neemt opgeloste stoffen en hele kleine deeltjes mee. Uit de E-horizont verdwijnen zo ijzer, kleimineralen en organische stof: [[uitspoeling]].",
        "Dieper, in de B-horizont, slaan die stoffen weer neer: [[inspoeling]]. De E wordt daardoor lichter van kleur, de B donkerder of roestbruiner.",
        { kop: "Bodemvormende factoren" },
        { fig: "factoren", bij: "Welke bodem er ontstaat, hangt af van een aantal factoren tegelijk." },
        "**Klimaat**: een klimaatbeschrijving bestaat altijd uit temperatuur en neerslag. Veel neerslag zorgt voor meer uitspoeling; warmte versnelt verwering en afbraak.",
        "**Topografie (reliëf)**: de plek ten opzichte van het reliëf. Op een helling spoelt grond weg, in een laagte hoopt materiaal zich op en staat het grondwater hoger.",
        "**Organismen**: planten leveren organische stof, bodemdieren mengen de grond, bacteriën en schimmels breken af. Ook de mens vormt de bodem, bijvoorbeeld door bemesten en ploegen.",
        "**Moedermateriaal**: wat lag er oorspronkelijk? Belangrijk zijn de mineralen waaruit het bestaat, hoe vast het is (consolidatie), de [[porositeit]] en de [[doorlatendheid]].",
        { tip: "In veel boeken staat ook **tijd** als bodemvormende factor: een jonge bodem, zoals in een nieuwe polder, heeft nog bijna geen horizonten. Op de dia's heeft tijd geen eigen dia; noem hem gerust als extra." }
      ],
      begrippen: [
        ["bodemhorizont", "Laag in de grond, ongeveer evenwijdig aan het maaiveld, die er anders uitziet dan de lagen erboven en eronder."],
        ["bodemprofiel", "Alle horizonten samen, van het maaiveld tot het moedermateriaal."],
        ["maaiveld", "Het oppervlak van de grond."],
        ["O-horizont", "Bovenlaag van plantenresten (strooisel)."],
        ["A-horizont", "Humusrijke minerale bovenlaag; de organische stof is bijna helemaal omgezet."],
        ["E-horizont", "Uitspoelingslaag: ijzer, kleimineralen en organische stof zijn eruit gespoeld."],
        ["B-horizont", "Inspoelingslaag: hier slaan de uitgespoelde stoffen neer."],
        ["C-horizont", "Moedermateriaal, weinig of niet veranderd door bodemvorming."],
        ["R-horizont", "Vast gesteente onder het moedermateriaal."],
        ["uitspoeling", "Regenwater neemt stoffen mee naar beneden uit een laag (de E)."],
        ["inspoeling", "Uitgespoelde stoffen slaan dieper neer in een laag (de B)."],
        ["moedermateriaal", "Het materiaal waaruit de bodem is ontstaan."],
        ["bodemvormende factoren", "Klimaat, topografie, organismen, moedermateriaal (en tijd)."],
        ["porositeit", "Hoeveel holle ruimte (poriën) er tussen de korrels zit."],
        ["doorlatendheid", "Hoe makkelijk water door de grond zakt."]
      ],
      vragen: [
        { q: "In welke horizont vindt uitspoeling plaats?", a: ["E", "B", "C", "A"], u: "Uit de E-horizont spoelen ijzer, kleimineralen en organische stof weg." },
        { q: "Wat is de C-horizont?", a: ["het moedermateriaal, bijna niet veranderd", "de laag waarin stoffen zijn ingespoeld", "de humusrijke bovenlaag van de bodem", "vast gesteente diep onder de bodem"], u: "C is het moedermateriaal: weinig of niet veranderd door bodemvorming. Vast gesteente is R." },
        { q: "Wat is de juiste volgorde van boven naar beneden?", a: ["O, A, E, B, C, R", "A, O, B, E, C, R", "O, A, B, E, C, R", "R, C, B, E, A, O"], u: "Strooisel, humusrijke laag, uitspoeling, inspoeling, moedermateriaal, gesteente." },
        { q: "Uit welke twee factoren bestaat elke klimaatbeschrijving?", a: ["temperatuur en neerslag", "wind en luchtdruk", "neerslag en bodemtype", "zonuren en bewolking"], u: "Een klimaat beschrijf je met temperatuur en neerslag." },
        { q: "Welke horizont bestaat uit plantenresten op de bodem?", a: ["O", "A", "E", "R"], u: "De O-horizont is de strooisellaag van (half)vergane plantenresten." },
        { q: "Wat gebeurt er in de B-horizont?", a: ["stoffen van boven slaan hier neer", "stoffen spoelen hier weg naar beneden", "hier ligt het vaste gesteente", "hier komen de meeste wortels voor"], u: "In de B-horizont vindt inspoeling plaats." },
        { q: "Waarom hoort topografie bij de bodemvormende factoren?", a: ["op een helling spoelt grond weg, in een laagte hoopt het op", "hoge plekken krijgen meer zon en worden daardoor zuurder", "de topografie bepaalt welke mineralen er in het gesteente zitten", "op een kaart kun je zien welke bodem er ligt"], u: "De ligging in het reliëf bepaalt waterafvoer, grondwaterstand, erosie en ophoping." },
        { q: "Welke eigenschap van het moedermateriaal noemde de les als belangrijk?", a: ["de doorlatendheid", "de kleur van het maaiveld", "de hoeveelheid regenwormen", "de gemiddelde temperatuur"], u: "Belangrijk: mineralogische samenstelling, consolidatie, porositeit en doorlatendheid." },
        { q: "Wat is een bodemhorizont?", a: ["een laag evenwijdig aan het maaiveld die er anders uitziet dan de lagen eromheen", "de grens tussen het grondwater en de droge grond erboven", "een verticale scheur in de bodem waardoor water wegzakt", "de lijn waar de bodem overgaat in de lucht"], u: "Een horizont is een laag met eigen zichtbare kenmerken, ontstaan door bodemvorming." },
        { q: "Welk organisme hoort bij de factor 'organismen'?", a: ["de mens, die bemest en ploegt", "de regen, die stoffen meeneemt", "het gesteente, dat verweert", "de helling, waarlangs grond wegspoelt"], u: "Planten, dieren, bacteriën, schimmels en ook de mens beïnvloeden de bodem." },
        { q: "Waarom heeft een bodem in een nieuwe polder bijna geen horizonten?", a: ["er is nog weinig tijd geweest voor bodemvorming", "het regent in polders te weinig voor uitspoeling", "klei kan nooit horizonten vormen", "er leven in polders geen organismen"], u: "Bodemvorming kost tijd. Jonge bodems hebben nog een 'vaag' profiel." },
        { q: "Welk nummer in de figuur is de inspoelingslaag (B)?", a: ["4", "3", "2", "5"], u: "Van boven: 1 = O, 2 = A, 3 = E (uitspoeling), 4 = B (inspoeling), 5 = C, 6 = R.", fig: "profiel" }
      ],
      oefen: [
        { type: "volgorde", q: "Zet de horizonten in de goede volgorde, van het maaiveld naar beneden.", items: ["O: strooisel", "A: humusrijke bovenlaag", "E: uitspoeling", "B: inspoeling", "C: moedermateriaal", "R: vast gesteente"], u: "O, A, E, B, C, R." },
        { type: "koppel", q: "Koppel de horizont aan de omschrijving.", paren: [["O", "plantenresten"], ["A", "humusrijke minerale laag"], ["E", "uitspoeling"], ["B", "inspoeling"], ["C", "moedermateriaal"]], u: "E = eruit, B = binnen." },
        { type: "sorteer", q: "Bij welke bodemvormende factor hoort het voorbeeld?", groepen: ["klimaat", "topografie", "organismen", "moedermateriaal"], items: [["veel neerslag", 0], ["hoge temperatuur", 0], ["ligging op een helling", 1], ["een laagte met hoog grondwater", 1], ["regenwormen die mengen", 2], ["een boer die mest opbrengt", 2], ["dekzand of klei", 3], ["doorlatendheid van het gesteente", 3]], u: "Klimaat = temperatuur en neerslag; topografie = ligging in het reliëf." },
        { type: "invul", q: "Vul in.", tekst: "Regenwater neemt stoffen mee uit de {E}-horizont: {uitspoeling}. In de {B}-horizont slaan ze neer: {inspoeling}.", extra: ["C", "verwering", "A"], u: "E = uitspoeling, B = inspoeling." }
      ],
      open: [
        { q: "Leg uit hoe uitspoeling en inspoeling samen een E- en een B-horizont maken.", a: "Regenwater zakt door de bodem en neemt opgeloste stoffen en kleine deeltjes (zoals ijzer, organische stof en kleimineralen) mee naar beneden. De laag waaruit ze verdwijnen, wordt lichter: de E-horizont (uitspoeling). Dieper slaan de stoffen neer; daar ontstaat een donkerdere of roestbruine B-horizont (inspoeling).", punten: ["regenwater zakt naar beneden en neemt stoffen mee", "E: stoffen verdwijnen, laag wordt licht (uitspoeling)", "B: stoffen slaan neer (inspoeling)"] },
        { q: "Noem vier bodemvormende factoren en geef bij twee daarvan een voorbeeld van hun invloed.", a: "Klimaat, topografie (reliëf), organismen en moedermateriaal (en tijd). Voorbeeld klimaat: veel neerslag geeft meer uitspoeling. Voorbeeld organismen: regenwormen mengen de grond en planten leveren organische stof.", punten: ["klimaat, topografie, organismen, moedermateriaal (tijd mag als extra)", "juist voorbeeld bij een factor", "juist voorbeeld bij een tweede factor"] }
      ]
    },

    // ------------------------------------------------------------------ ak-3
    {
      id: "ak-3", nr: "1.3", titel: "Bodemtypen in Nederland",
      kern: [
        "Nederland deelt bodems in met de Nederlandse bodemclassificatie (De Bakker en Schelling). Die heeft vijf hoofdgroepen: **veengronden, podzolgronden, brikgronden, eerdgronden en vaaggronden**.",
        { fig: "bodemtypen", bij: "De vijf bodemtypen naast elkaar, schematisch." },
        { kop: "Veengrond" },
        "Een [[veengrond]] bestaat tussen 0 en 80 cm diepte voor meer dan de helft uit veen: gedeeltelijk afgebroken plantenmateriaal dat nat en zuurstofarm is gebleven. Vooral in het westen en noorden van Nederland.",
        { kop: "Podzolgrond" },
        "Een [[podzolgrond]] ligt in het dekzandgebied en heeft een duidelijk zichtbare uitspoelingslaag en inspoelingslaag. Regenwater neemt humus, ijzer en aluminium mee van de E naar de B. Dat gebeurt alleen in een koel, vochtig klimaat. Vooral in het oosten en zuiden.",
        { fig: "podzol", bij: "Podzolgrond in dekzand (haarpodzol). Leer deze horizonten van boven naar beneden benoemen en tekenen." },
        { tabel: { kop: ["horizont", "kleur", "wat gebeurt er?"], rijen: [["O", "bruin", "strooisel van heide of naalden"], ["A", "donkergrijs tot zwart", "humusrijke bovengrond"], ["E", "bleek, lichtgrijs (loodzand)", "uitspoeling van humus, ijzer en aluminium"], ["Bh", "zwartbruin", "inspoeling van humus"], ["Bs", "roestbruin", "inspoeling van ijzer en aluminium"], ["C", "geel", "dekzand: moedermateriaal"]] } },
        { widget: "podzolbouwer" },
        { let: "De dia noemt bij de podzol ook klei als stof die uitspoelt. Leer voor de toets: humus, (klei,) ijzer en aluminium. Preciser: bij een podzol gaat het vooral om humus, ijzer en aluminium; ingespoelde klei is juist het kenmerk van een brikgrond." },
        { kop: "Brikgrond" },
        "Een [[brikgrond]] heeft een dikke inspoelingshorizont (B) van minstens 15 cm waarin klei is ingespoeld: de [[briklaag]]. Vooral op löss in Zuid-Limburg en ten zuidoosten van Nijmegen.",
        { kop: "Eerdgrond" },
        "Een [[eerdgrond]] heeft een (dikke) minerale [[eerdlaag]]: donkerbruin tot zwart, met organische en minerale delen door elkaar. Meestal is die laag door de mens ontstaan: eeuwenlang is mest, vaak gemengd met heideplaggen, op de akkers gebracht. Is de eerdlaag dikker dan 50 cm, dan heet het een dikke eerdgrond; op zand is dat een [[enkeerdgrond]]. Vooral in het oosten en zuiden.",
        { let: "Eerdgrond of veengrond? In een eerdlaag herken je de plantenresten niet meer en zit veel mineraal materiaal (zand of klei). In veen herken je de plantenresten vaak nog wel." },
        { kop: "Vaaggrond" },
        "Een [[vaaggrond]] heeft geen of nauwelijks duidelijke horizonten: het profiel is 'vaag'. Meestal is het een jonge bodem waar nog weinig tijd was voor bodemvorming: jonge zeeklei in polders, rivierklei in de uiterwaarden, duinzand en stuifzand.",
        { tabel: { kop: ["bodemtype", "herken je aan", "vooral in"], rijen: [["veengrond", "0-80 cm: meer dan de helft veen", "west en noord"], ["podzolgrond", "bleke E, donkere en roestbruine B", "dekzand oost en zuid"], ["brikgrond", "B met ingespoelde klei (briklaag)", "löss: Zuid-Limburg, bij Nijmegen"], ["eerdgrond", "dikke donkere humusrijke laag, vaak door de mens", "oost en zuid (oude akkers)"], ["vaaggrond", "geen duidelijke horizonten: jong", "zeeklei, rivierklei, duinen"]] } },
        { widget: "bodemsleutel" },
        { tip: "De naam brikgrond staat niet op de dia's: daar staat alleen de beschrijving (dikke inspoelingslaag met klei, Zuid-Limburg en bij Nijmegen). Ken de naam en de beschrijving." }
      ],
      begrippen: [
        ["Nederlandse bodemclassificatie", "Indeling van bodems (De Bakker en Schelling) in veen-, podzol-, brik-, eerd- en vaaggronden."],
        ["veengrond", "Grond die tussen 0 en 80 cm diepte voor meer dan de helft uit veen bestaat."],
        ["veen", "Gedeeltelijk afgebroken plantenmateriaal dat nat en zuurstofarm is gebleven."],
        ["podzolgrond", "Bodem in dekzand met een duidelijke uitspoelings- en inspoelingslaag van humus, ijzer en aluminium."],
        ["dekzand", "Zand dat in de laatste ijstijd door de wind over Oost- en Zuid-Nederland is afgezet."],
        ["loodzand", "De bleke, grijze uitspoelingslaag (E) van een podzol."],
        ["Bh-horizont", "Inspoelingslaag van humus in een podzol; zwartbruin."],
        ["Bs-horizont", "Inspoelingslaag van ijzer en aluminium in een podzol; roestbruin."],
        ["brikgrond", "Bodem met een inspoelingslaag waarin klei is ingespoeld (briklaag), vooral op löss in Zuid-Limburg."],
        ["briklaag", "B-horizont van minstens 15 cm waarin klei is ingespoeld."],
        ["eerdgrond", "Bodem met een (dikke) minerale eerdlaag."],
        ["eerdlaag", "Donkere laag waarin organische en minerale delen door elkaar zitten; plantenresten zijn niet meer te herkennen."],
        ["enkeerdgrond", "Eerdgrond in zand met een door de mens opgebrachte eerdlaag dikker dan 50 cm."],
        ["vaaggrond", "Jonge bodem zonder of met nauwelijks duidelijke horizonten."]
      ],
      vragen: [
        { q: "Waaraan herken je een vaaggrond?", a: ["er zijn geen of nauwelijks duidelijke horizonten", "er is een bleke uitspoelingslaag boven een roestbruine laag", "de bovenste 80 cm bestaat grotendeels uit veen", "er ligt een dikke donkere laag die door de mens is opgebracht"], u: "Vaaggronden zijn jong; bodemvorming heeft nog weinig zichtbare horizonten gemaakt." },
        { q: "Waar vind je vooral vaaggronden?", a: ["in jonge zeeklei, rivierklei en duinen", "op de dekzandruggen in het oosten", "op de lössplateaus van Zuid-Limburg", "in de laagveengebieden in het westen"], u: "Jonge afzettingen hebben nog geen tijd gehad voor duidelijke horizonten." },
        { q: "Hoe is de dikke eerdlaag van een enkeerdgrond meestal ontstaan?", a: ["door eeuwenlang opbrengen van mest met heideplaggen", "door het verlanden van een meer vol plantenresten", "door klei die vanuit de A-laag naar beneden spoelt", "door afzetting van rivierklei bij overstromingen"], u: "Boeren brachten eeuwenlang mest met plaggen op hun akkers; zo groeide de eerdlaag." },
        { q: "Welke volgorde van horizonten past bij een podzolgrond?", a: ["A, E, Bh, Bs, C", "A, Bh, E, Bs, C", "A, Bs, Bh, E, C", "E, A, Bs, Bh, C"], u: "Onder de humusrijke A ligt de bleke E, dan de humus (Bh) en het ijzer (Bs), dan het dekzand (C)." },
        { q: "Waarom is de E-horizont van een podzol zo bleek?", a: ["humus en ijzer zijn eruit gespoeld", "er is extra kalk in neergeslagen", "er is wit zand op gewaaid", "de laag is uitgedroogd door de zon"], u: "Zonder humus (donker) en ijzer (roestbruin) blijven alleen kale, lichte zandkorrels over." },
        { q: "Welke laag van een podzol is roestbruin?", a: ["de Bs, door ingespoeld ijzer", "de E, door uitgespoeld ijzer", "de A, door veel humus", "de C, door het dekzand"], u: "In de Bs slaan ijzer en aluminium neer. IJzer geeft de roestkleur." },
        { q: "Onder welke omstandigheden ontstaat een podzol?", a: ["arm zand in een koel, vochtig klimaat", "kalkrijke klei in een warm, droog klimaat", "veen onder een hoge grondwaterstand", "löss op een steile, droge helling"], u: "Regenoverschot in een koel klimaat spoelt humus, ijzer en aluminium uit voedselarm zand." },
        { q: "Een bodem in Zuid-Limburg heeft een B-horizont van 30 cm waarin klei is ingespoeld. Welk bodemtype is dit?", a: ["brikgrond", "podzolgrond", "eerdgrond", "vaaggrond"], u: "Een inspoelingslaag met klei (briklaag) is het kenmerk van een brikgrond, typisch op löss." },
        { q: "Wanneer is een grond een veengrond?", a: ["als tussen 0 en 80 cm meer dan de helft veen is", "als er een dun laagje veen bovenop ligt", "als de grond donker is door veel humus", "als er veen op meer dan 2 meter diepte zit"], u: "Volgens de definitie: tussen 0 en 80 cm diepte voor meer dan de helft veen." },
        { q: "Hoe onderscheid je een eerdlaag van veen?", a: ["in een eerdlaag herken je geen plantenresten meer", "een eerdlaag is altijd lichter van kleur dan veen", "veen zit altijd onder een eerdlaag", "in een eerdlaag zit geen organische stof"], u: "In veen zijn plantenresten vaak nog herkenbaar; een eerdlaag is veraard en mengt organisch en mineraal materiaal." },
        { q: "In welk deel van Nederland liggen de meeste podzolgronden?", a: ["het oosten en zuiden", "het westen en noorden", "langs de hele kust", "in de nieuwe polders"], u: "Podzols liggen op het dekzand in het oosten en zuiden." },
        { q: "Welke stoffen spoelen volgens de les uit bij een podzol?", a: ["humus, klei, ijzer en aluminium", "kalk, zout, fosfaat en nitraat", "zand, grind, silt en klei", "zuurstof, stikstof en koolstofdioxide"], u: "Op de dia: humus, klei, ijzer en aluminium. Preciser zijn het vooral humus, ijzer en aluminium." },
        { q: "In de figuur zie je een podzolprofiel. Welk nummer is de uitspoelingslaag (E)?", a: ["3", "2", "4", "6"], u: "1 = O (strooisel), 2 = A (humusrijk), 3 = E (bleek loodzand), 4 = Bh, 5 = Bs, 6 = C (dekzand).", fig: "podzol" },
        { q: "Welke letter in de figuur is een brikgrond?", a: ["C", "B", "D", "E"], u: "A = veengrond, B = podzolgrond, C = brikgrond (dikke laag ingespoelde klei op löss), D = eerdgrond, E = vaaggrond.", fig: "bodemtypen" }
      ],
      oefen: [
        { type: "sorteer", q: "Bij welk bodemtype hoort het kenmerk?", groepen: ["veengrond", "podzolgrond", "brikgrond", "eerdgrond", "vaaggrond"], items: [["meer dan de helft veen in de bovenste 80 cm", 0], ["laagveengebied in het westen", 0], ["bleek loodzand boven een roestbruine laag", 1], ["dekzand, koel en vochtig", 1], ["ingespoelde klei, minstens 15 cm", 2], ["löss in Zuid-Limburg", 2], ["dikke donkere laag door plaggenmest", 3], ["jonge zeeklei zonder horizonten", 4], ["duinzand zonder uit- of inspoeling", 4]], u: "Veen, podzol, brik, eerd, vaag." },
        { type: "volgorde", q: "Zet de horizonten van een podzolgrond in de goede volgorde, van boven naar beneden.", items: ["strooisel (O)", "humusrijke bovengrond (A)", "bleke uitspoelingslaag (E)", "inspoeling van humus (Bh)", "inspoeling van ijzer en aluminium (Bs)", "dekzand (C)"], u: "A, E, Bh, Bs, C onder het strooisel." },
        { type: "koppel", q: "Koppel het bodemtype aan het gebied waar het veel voorkomt.", paren: [["veengrond", "laagveen in het westen"], ["podzolgrond", "dekzand in het oosten"], ["brikgrond", "löss in Zuid-Limburg"], ["vaaggrond", "jonge polder in Flevoland"]], u: "Vaaggronden zijn jong, zoals de polderklei van Flevoland." },
        { type: "invul", q: "Vul in.", tekst: "Een bodem zonder duidelijke horizonten heet een {vaaggrond}. Een bodem met een dikke donkere laag die door de mens is opgebracht, heet een {eerdgrond}. De bleke laag van een podzol heet {loodzand}.", extra: ["brikgrond", "veengrond", "dekzand"], u: "Vaag = geen horizonten; eerd = dikke humusrijke laag." }
      ],
      open: [
        { q: "Teken het profiel van een podzolgrond. Benoem de horizonten van boven naar beneden en leg uit hoe het profiel is ontstaan.", a: "Van boven naar beneden: O (strooisel), A (humusrijke bovengrond), E (bleke uitspoelingslaag, loodzand), Bh (inspoeling van humus, zwartbruin), Bs (inspoeling van ijzer en aluminium, roestbruin), C (dekzand). Ontstaan: in een koel, vochtig klimaat zakt regenwater door het arme dekzand. Het neemt humus, ijzer en aluminium mee uit de E en die slaan dieper neer in de B.", punten: ["juiste volgorde A, E, B (Bh, Bs), C", "E = uitspoeling, B = inspoeling", "humus, ijzer en aluminium spoelen mee met regenwater", "dekzand, koel en vochtig klimaat"] },
        { q: "In Flevoland vind je veel vaaggronden, op de Veluwe veel podzolgronden. Verklaar dit verschil.", a: "Flevoland is pas in de vorige eeuw drooggelegd: de zeeklei is jong en er was nog weinig tijd voor bodemvorming, dus er zijn geen duidelijke horizonten (vaaggrond). Op de Veluwe ligt al duizenden jaren arm zand in een koel, vochtig klimaat. Daar had uitspoeling en inspoeling genoeg tijd om een podzol te vormen.", punten: ["Flevoland: jonge afzetting, weinig tijd, geen horizonten", "Veluwe: arm zand en koel, vochtig klimaat", "lange tijd: uit- en inspoeling geeft podzol"] },
        { q: "Hoe verschilt een eerdgrond van een veengrond? Noem twee verschillen.", a: "Een eerdgrond heeft een minerale eerdlaag waarin organisch en mineraal materiaal door elkaar zitten en plantenresten niet meer herkenbaar zijn; een veengrond bestaat vooral uit veen waarin plantenresten vaak nog herkenbaar zijn. De eerdlaag is vaak door de mens opgebracht (mest met plaggen); veen is natuurlijk gegroeid in nat, zuurstofarm milieu.", punten: ["eerdlaag: plantenresten niet meer herkenbaar, veel mineraal materiaal", "veen: plantenresten nog herkenbaar, vooral organisch", "eerdlaag vaak door de mens; veen in nat, zuurstofarm milieu"] }
      ],
      widgets: ["podzolbouwer", "bodemsleutel"]
    },

    // ------------------------------------------------------------------ ak-4
    {
      id: "ak-4", nr: "1.4", titel: "Duurzame landbouw en duurzaam bodembeheer",
      kern: [
        "[[Duurzaam]] produceren betekent voedsel maken op zo'n manier dat de grond en de natuur in de toekomst ook nog gebruikt kunnen worden.",
        "Duurzaam gebruik van de bodem betekent: na het gebruik is de samenstelling van de bodem hetzelfde gebleven. Je put hem niet uit.",
        { kop: "Organische stof op peil houden" },
        "Een belangrijk voorbeeld: het [[organisch materiaal]] in de bodem op peil houden. In Nederland neemt de hoeveelheid organische stof in landbouwgrond af: dat is niet duurzaam.",
        { fig: "orgstof", bij: "De voorraad organische stof blijft op peil als de aanvoer even groot is als de afbraak." },
        { tabel: { kop: ["doel", "maatregel"], rijen: [["afbraak van koolstof verlagen", "minder grondbewerking (minder vaak ploegen)"], ["", "minder diepe grondbewerking"], ["aanvoer van koolstof verhogen", "gewasresten op het land achterlaten"], ["", "composteren of organische mest op het land brengen"]] } },
        "Waarom is organische stof zo belangrijk? Het is voedsel voor het bodemleven, het geeft de bodem een betere structuur zodat wortels beter groeien, het houdt water en voedingsstoffen vast en het legt koolstof vast (minder CO_{2} in de lucht).",
        { kop: "Wat is niet duurzaam?" },
        "**Te veel bemesten**: er komt meer nitraat en fosfaat in de bodem dan de planten opnemen. Dat spoelt uit naar het grondwater en het oppervlaktewater: eutrofiering (zie deel 2).",
        "**Bespuiten met gewasbeschermingsmiddelen**: gif komt in de voedselketen en dieren aan het eind van de keten gaan dood (zie deel 2).",
        { let: "Op de dia staat 'het bemesten van de grond' als niet-duurzaam, maar dezelfde les raadt compost en organische mest aan. Het probleem is te veel bemesten: meer dan het gewas kan opnemen." },
        { tip: "Andere maatregelen die bij duurzame landbouw horen (niet op de dia's, wel handig in een uitleg): vruchtwisseling (elk jaar een ander gewas), vlinderbloemigen als groenbemester, mengteelt en biologische bestrijding van plagen." },
        { tip: "Toetsvraag 'noem een maatregel en leg uit': noem altijd de maatregel én het effect. Bijvoorbeeld: gewasresten achterlaten → meer aanvoer van koolstof → organische stof blijft op peil." }
      ],
      begrippen: [
        ["duurzaam", "Voedsel produceren op een manier waardoor de grond en de natuur in de toekomst nog gebruikt kunnen worden."],
        ["duurzaam bodemgebruik", "Na gebruik is de samenstelling van de bodem hetzelfde gebleven."],
        ["duurzame landbouw", "Landbouw die de bodem, het water en de natuur niet uitput of vervuilt, zodat er ook later voedsel geproduceerd kan worden."],
        ["organisch materiaal", "Dode resten van planten en dieren in de bodem; bevat veel koolstof."],
        ["grondbewerking", "Ploegen, spitten of frezen van de grond; versnelt de afbraak van organische stof."],
        ["gewasresten", "Stengels, bladeren en wortels die na de oogst op het land blijven."],
        ["compost", "Verteerd plantaardig afval dat organische stof aan de bodem toevoegt."],
        ["organische mest", "Mest van dieren (of compost) die organische stof aanvoert, anders dan kunstmest."],
        ["overbemesting", "Meer mest geven dan de gewassen opnemen; nitraat en fosfaat spoelen uit."],
        ["gewasbeschermingsmiddel", "Middel tegen ziekten, plagen of onkruid (pesticide)."],
        ["vruchtwisseling", "Elk jaar een ander gewas op hetzelfde veld telen."]
      ],
      vragen: [
        { q: "Wat betekent duurzaam voedsel produceren, volgens de les?", a: ["zo produceren dat de grond en natuur later ook nog bruikbaar zijn", "zoveel mogelijk produceren per hectare grond", "voedsel produceren dat lang houdbaar blijft", "alleen voedsel produceren zonder machines"], u: "Duurzaam = de grond en natuur blijven in de toekomst bruikbaar." },
        { q: "Welke maatregel verlaagt de afbraaksnelheid van koolstof in de bodem?", a: ["minder diep ploegen", "gewasresten afvoeren", "extra kunstmest strooien", "de grond vaker frezen"], u: "Grondbewerking brengt lucht in de bodem en versnelt de afbraak. Minder (diep) bewerken remt dat." },
        { q: "Welke maatregel verhoogt de aanvoer van koolstof naar de bodem?", a: ["gewasresten op het land laten liggen", "minder vaak ploegen", "het land laten uitdrogen", "de akker vaker bespuiten"], u: "Gewasresten, compost en organische mest voeren organische stof (koolstof) aan." },
        { q: "Wat gebeurt er met de organische stof in veel Nederlandse landbouwgrond?", a: ["die neemt af", "die neemt sterk toe", "die blijft precies gelijk", "die verandert in veen"], u: "De dia noemt dit: de hoeveelheid organische stof neemt af, dus de productie is niet duurzaam." },
        { q: "Waarom is te veel bemesten niet duurzaam?", a: ["nitraat en fosfaat spoelen uit naar grond- en oppervlaktewater", "de planten groeien juist minder door te veel mest", "mest maakt de bodem te zuur voor alle bacteriën", "de organische stof in de bodem verdwijnt door mest"], u: "Wat de planten niet opnemen, spoelt uit en veroorzaakt eutrofiering." },
        { q: "Waarom is bespuiten met gewasbeschermingsmiddelen niet duurzaam?", a: ["gif komt in de voedselketen en doodt dieren aan het eind ervan", "de gewassen nemen het gif op en groeien daardoor slechter", "het gif verandert de korrelgrootte van de bodem", "het spuiten kost veel water uit de sloten"], u: "Gif stapelt zich op in de voedselketen (accumulatie); toppredatoren gaan dood." },
        { q: "Wat is een voordeel van veel organische stof in de bodem?", a: ["betere structuur en meer wortelgroei", "minder bodemleven en dus minder ziekten", "de bodem droogt sneller op na regen", "minder koolstof opgeslagen in de bodem"], u: "Organische stof voedt het bodemleven, verbetert de structuur en houdt water vast." },
        { q: "Wanneer is bodemgebruik duurzaam?", a: ["als de samenstelling van de bodem na gebruik gelijk is gebleven", "als de opbrengst elk jaar hoger wordt", "als er geen mest meer wordt gebruikt", "als de bodem na de oogst kaal wordt gelaten"], u: "Duurzaam gebruik = de samenstelling blijft hetzelfde; je put de bodem niet uit." },
        { q: "Een boer composteert zijn groenafval en brengt het op zijn akker. Wat is het effect?", a: ["meer aanvoer van koolstof: organische stof blijft op peil", "minder aanvoer van koolstof: de bodem wordt armer", "de afbraak van koolstof gaat juist sneller", "het grondwater raakt vol nitraat"], u: "Compost is organische stof: de aanvoer van koolstof stijgt." },
        { q: "Waarom versnelt ploegen de afbraak van organische stof?", a: ["er komt meer zuurstof bij het bodemleven", "de grond wordt kouder en natter", "ploegen doodt alle bacteriën en schimmels", "er spoelt meer kalk naar beneden"], u: "Door ploegen komt er lucht in de bodem; bacteriën en schimmels breken dan sneller af." }
      ],
      oefen: [
        { type: "sorteer", q: "Is de maatregel duurzaam of niet duurzaam voor de bodem?", groepen: ["duurzaam", "niet duurzaam"], items: [["gewasresten laten liggen", 0], ["compost opbrengen", 0], ["minder diep ploegen", 0], ["vruchtwisseling", 0], ["meer mest geven dan het gewas opneemt", 1], ["vaak en diep ploegen", 1], ["persistente bestrijdingsmiddelen spuiten", 1], ["gewasresten afvoeren", 1]], u: "Duurzaam: organische stof op peil, niet uitputten of vervuilen." },
        { type: "koppel", q: "Koppel de maatregel aan het effect.", paren: [["minder grondbewerking", "afbraak van koolstof gaat langzamer"], ["gewasresten achterlaten", "meer aanvoer van koolstof"], ["minder bemesten", "minder nitraat in het grondwater"], ["minder bespuiten", "minder gif in de voedselketen"]], u: "Maatregel en effect horen altijd samen in je antwoord." },
        { type: "invul", q: "Vul in.", tekst: "Om organisch materiaal op peil te houden, verlaag je de {afbraak} van koolstof door minder {grondbewerking}, en verhoog je de {aanvoer} door gewasresten achter te laten.", extra: ["opname", "bemesting", "uitspoeling"], u: "Twee knoppen: afbraak omlaag, aanvoer omhoog." }
      ],
      open: [
        { q: "Leg uit wat duurzame landbouw is en noem twee maatregelen waarmee een boer het organisch materiaal in de bodem op peil houdt. Leg bij elke maatregel uit hoe die werkt.", a: "Duurzame landbouw: voedsel produceren zo dat de bodem en natuur in de toekomst nog gebruikt kunnen worden (de bodem raakt niet uitgeput of vervuild). Maatregel 1: minder (diepe) grondbewerking: er komt minder lucht in de grond, dus het bodemleven breekt minder organische stof af. Maatregel 2: gewasresten achterlaten of compost/organische mest opbrengen: er komt meer koolstof bij.", punten: ["definitie: grond en natuur blijven in de toekomst bruikbaar", "maatregel die afbraak verlaagt + uitleg", "maatregel die aanvoer verhoogt + uitleg"] },
        { q: "Een boer zegt: 'Hoe meer mest ik geef, hoe beter voor mijn land.' Geef twee redenen waarom dat niet klopt.", a: "Planten nemen maar een deel van de mest op; de rest (nitraat en fosfaat) spoelt uit naar het grondwater en de sloten. Daar zorgt het voor eutrofiering: algenbloei, zuurstofgebrek en vissterfte. Ook komt er uit mest ammoniak vrij die in de natuur neerslaat (stikstofdepositie) en daar de biodiversiteit verlaagt.", punten: ["te veel: planten nemen het niet op", "nitraat/fosfaat spoelt uit naar grond- en oppervlaktewater: eutrofiering", "ammoniak: stikstofdepositie, minder biodiversiteit"] }
      ]
    }
  ]
});
