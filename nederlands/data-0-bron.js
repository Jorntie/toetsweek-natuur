// Gedeeld materiaal voor de widgets: bronnen, argumentenbank, stellingen, signaalwoorden en de twee voorbeeldteksten.
// Onderwerp: fast fashion. Vraag: "Moet fast fashion strenger worden aangepakt door de overheid?"
// Alle feiten en deskundigen komen uit de aantekeningen bij tien krantenartikelen (N.BRONNEN). Er is niets bijverzonnen;
// wat in de aantekeningen onleesbaar of onzeker was, is weggelaten. Argumenten en weerleggingen zonder bron zijn redeneringen.
(function () {
  "use strict";
  const N = (TW.NED = TW.NED || {});

  // ---------- de tien bronnen ----------
  // auteur = zoals in de bronnenlijst, kort = zoals in de tekst ("Volgens Demkes (2020)" of "(Demkes, 2020)")
  // feiten: { id, t } · deskundigen: { id, naam, rol, t (wat zij zeggen of doen, als gezegde achter de naam) }
  N.BRONNEN = [
    { nr: 1, auteur: "Demkes, E.", kort: "Demkes", jaar: 2020, datum: "22 september", krant: "De Correspondent", thema: "Kleding in Nederland",
      titel: "Hoe kleding een wegwerpproduct werd",
      feiten: [
        { id: "1a", t: "Een Nederlander heeft gemiddeld 173 kledingstukken en doet er per jaar ongeveer 40 weg." },
        { id: "1b", t: "Tussen 2000 en 2014 werd er 60% meer kleding gekocht, terwijl kleding de helft minder werd gedragen." },
        { id: "1c", t: "H&M maakt een collectie in 20 weken; bij Zara gaat een kledingstuk in 25 dagen van ontwerp tot winkel." },
        { id: "1d", t: "Primark trekt klanten met lage prijzen en een hip imago en krijgt gratis reclame via vloggers en sociale media." },
        { id: "1e", t: "Gevolgen van fast fashion zijn veel water- en chemicaliëngebruik, CO2-uitstoot, textielafval en slechte arbeidsomstandigheden." }
      ],
      deskundigen: [
        { id: "1x", naam: "Irene Maldini", rol: "onderzoeker Fashion & Technology aan de Hogeschool van Amsterdam", t: "onderzocht wat er in kledingkasten hangt: gemiddeld 173 kledingstukken" },
        { id: "1y", naam: "Een onderzoeker van SOMO", rol: "onderzoeksorganisatie", t: "onderzocht de arbeidsomstandigheden in kledingfabrieken: lange werkdagen en een hoog tempo", geenNaam: true }
      ] },
    { nr: 2, auteur: "Demkes, E.", kort: "Demkes", jaar: 2018, datum: "2 februari", krant: "De Correspondent", thema: "Arbeid en uitstoot",
      titel: "Wat zijn de gevolgen van onze verslaving aan goedkope kleding?",
      feiten: [
        { id: "2a", t: "De productie is verplaatst naar lagelonenlanden zoals Bangladesh, China en India; lage lonen maken kleding goedkoop." },
        { id: "2b", t: "Polyester is een goedkope synthetische vezel, gemaakt van een fossiele grondstof." },
        { id: "2c", t: "De gemiddelde Amerikaan kocht in 1991 40 kledingstukken per jaar en in 2013 64." },
        { id: "2d", t: "Meer dan de helft van de fast fashion wordt binnen een jaar weggedaan; tussen 2000 en 2015 werd kleding 36% minder vaak gedragen." },
        { id: "2e", t: "Bij het wassen van synthetische kleding komen microvezels in zee terecht." },
        { id: "2f", t: "De kledingindustrie veroorzaakte in 2015 ongeveer 1,2 miljard ton CO2-uitstoot; recycling op grote schaal is moeilijk." }
      ],
      deskundigen: [
        { id: "2x", naam: "Business & Human Rights Resource Centre", rol: "organisatie die bedrijven en mensenrechten onderzoekt", t: "onderzocht Turkse kledingfabrieken: prijs- en tijdsdruk leidt tot uitbuiting" },
        { id: "2y", naam: "Ellen MacArthur Foundation", rol: "stichting", t: "schreef een rapport over de groei van de kledingindustrie, textielafval en vervuiling" }
      ] },
    { nr: 3, auteur: "Luyten, M.", kort: "Luyten", jaar: 2024, datum: "4 maart", krant: "De Volkskrant", thema: "Gratis retourneren",
      titel: "Online is de consument een weerloze bal in de handen van met big data en algoritmes gewapende marketeers",
      feiten: [
        { id: "3a", t: "Voor 75% van de online klanten is gratis retourneren bepalend." },
        { id: "3b", t: "De helft van de retourzendingen is kleding, en een derde wordt vernietigd." },
        { id: "3c", t: "4 tot 9% van het textiel in de EU wordt ongebruikt afval: 260.000 tot 600.000 ton." },
        { id: "3d", t: "Textielproductie veroorzaakt ongeveer 10% van de wereldwijde CO2-uitstoot." },
        { id: "3e", t: "Big data en sociale media stimuleren impulsaankopen." }
      ],
      deskundigen: [
        { id: "3x", naam: "Paul ter Heyne", rol: "filosoof", t: "beschrijft hoe marketing aanzet tot meer consumptie" }
      ] },
    { nr: 4, auteur: "Lionetti, F.", kort: "Lionetti", jaar: 2024, datum: "5 januari", krant: "", thema: "Arbeid en lonen",
      titel: "Mode-industrie groeit enorm, maar werknemers verdienen veel te weinig om van rond te komen",
      let: "De krant staat niet in je aantekeningen. Zoek die op voordat je de bron in je bronnenlijst zet.",
      feiten: [
        { id: "4a", t: "Het minimumloon van kledingarbeiders in Bangladesh ging van 85 naar 106 euro per maand; een vakbond en onderzoekers vinden een hoger bedrag nodig voor een leefbaar loon." },
        { id: "4b", t: "De wereldwijde kledingproductie is sinds 2000 verdubbeld, terwijl kleding gemiddeld 36% minder wordt gedragen." },
        { id: "4c", t: "Zara produceert 450 miljoen kledingstukken." },
        { id: "4d", t: "De kledingconsumptie stijgt tot 2030 met 63%, naar 102 miljoen ton." },
        { id: "4e", t: "Van een T-shirt van 29 euro gaat 0,18 euro naar de textielarbeiders." },
        { id: "4f", t: "93% van de grote merken betaalt geen leefbaar loon." }
      ],
      deskundigen: [
        { id: "4x", naam: "Schone Kleren Campagne", rol: "organisatie voor betere arbeidsomstandigheden in de kledingindustrie", t: "maakte een casestudy over hoe de opbrengst van kleding wordt verdeeld" },
        { id: "4y", naam: "Fashion Checker", rol: "organisatie die lonen in de kledingindustrie bijhoudt", t: "verzamelt gegevens over het betalen van een leefbaar loon" },
        { id: "4z", naam: "Fashion Revolution", rol: "organisatie achter de Fashion Transparency Index", t: "meet met de Fashion Transparency Index hoe open kledingmerken zijn" }
      ] },
    { nr: 5, auteur: "Meuleman, S.", kort: "Meuleman", jaar: 2023, datum: "28 augustus", krant: "NRC Handelsblad", thema: "Alternatieven",
      titel: "… als begin van een oplossing voor de wegwerpmaatschappij",
      let: "Het begin van de titel is in je aantekeningen niet goed leesbaar. Vul het aan uit het artikel.",
      feiten: [
        { id: "5a", t: "Een kledingstuk wordt gemiddeld 7 keer gedragen." },
        { id: "5b", t: "Volgens de Ellen MacArthur Foundation wordt elke seconde een vuilniswagen vol textiel vernietigd." },
        { id: "5c", t: "Minder dan 1% van de kleding wordt gerecycled tot nieuwe kleding." },
        { id: "5d", t: "Teruggestuurde kleding wordt vaak vernietigd, omdat verwerken duurder is dan wat de kleding nog waard is." },
        { id: "5e", t: "Alternatieven zijn swishing, ruilen, upcycling en kleding lenen; LENA is een kledingbibliotheek waar je kleding leent in plaats van koopt." }
      ],
      deskundigen: [
        { id: "5x", naam: "Ellen MacArthur Foundation", rol: "stichting", t: "levert de cijfers over textielvernietiging en hergebruik" },
        { id: "5y", naam: "Sarah Meuleman", rol: "auteur van dit artikel", t: "schrijft over kledingruil en kleding delen", zelf: true }
      ] },
    { nr: 6, auteur: "Van den Eerenbeemt, M.", kort: "Van den Eerenbeemt", jaar: 2022, datum: "13 september", krant: "De Volkskrant", thema: "Duurzaam lijken",
      titel: "Nederlands onderzoek naar groene marketing brengt … H&M op de knieën",
      let: "Eén woord in de titel is in je aantekeningen niet goed leesbaar. Vul het aan uit het artikel.",
      feiten: [
        { id: "6a", t: "Greenwashing betekent dat een bedrijf zijn producten duurzamer laat lijken dan ze zijn." },
        { id: "6b", t: "H&M stopt wereldwijd met bepaalde duurzaamheidsclaims en labels en betaalt 500.000 euro aan maatschappelijke organisaties voor verduurzaming." },
        { id: "6c", t: "Decathlon past zijn claims aan en betaalt 400.000 euro aan duurzame doelen." },
        { id: "6d", t: "De Autoriteit Consument & Markt (ACM) controleert bedrijven." }
      ],
      deskundigen: [
        { id: "6x", naam: "Autoriteit Consument & Markt (ACM)", rol: "toezichthouder", t: "onderzoekt misleidende claims en eist controleerbare informatie" }
      ] },
    { nr: 7, auteur: "Van Bekkum, D.", kort: "Van Bekkum", jaar: 2024, datum: "5 maart", krant: "De Volkskrant", thema: "Frans wetsvoorstel",
      titel: "Franse fast-fashionshopper betaalt straks 'boete' tot 10 euro per product",
      feiten: [
        { id: "7a", t: "Een Frans wetsvoorstel wil een heffing van 5 euro per fast-fashionproduct, met een maximum van 50% van de verkoopprijs." },
        { id: "7b", t: "Het voorstel is vooral gericht op ultra-fast-fashionbedrijven zoals Shein en Temu en bevat een reclameverbod." },
        { id: "7c", t: "De opbrengst van de heffing gaat naar duurzame kledingbedrijven." },
        { id: "7d", t: "De kledingindustrie is verantwoordelijk voor 10% van de mondiale CO2-uitstoot." },
        { id: "7e", t: "Een EU-plan wil wettelijke eisen stellen en beter recyclebare materialen." }
      ],
      deskundigen: [
        { id: "7x", naam: "Anne-Cécile Violland", rol: "Frans parlementariër", t: "wil de klimaatschade door de productie en distributie van kleding beperken" }
      ] },
    { nr: 8, auteur: "Sterk, A.", kort: "Sterk", jaar: 2022, datum: "7 januari", krant: "De Volkskrant", thema: "Gevolgen van bezorging",
      titel: "Veel mensen zijn zich niet bewust van de negatieve kanten aan online bestellen",
      feiten: [
        { id: "8a", t: "Een online bestelling brengt vervoer, distributiecentra, magazijnen en verpakking met zich mee." },
        { id: "8b", t: "Snelle bezorging heeft gevolgen voor het klimaat en voor de arbeid van magazijnmedewerkers en bezorgers." },
        { id: "8c", t: "Voorlichting en overheidsbeleid zijn nodig; webwinkels kunnen langzame bezorging aantrekkelijk maken." }
      ],
      deskundigen: [
        { id: "8x", naam: "Reint Jan Renes", rol: "lector psychologie aan de Hogeschool van Amsterdam", t: "legt het gedrag van online kopers uit met het begrip 'moral licensing'" }
      ] },
    { nr: 9, auteur: "Van Lonkhuyzen, L.", kort: "Van Lonkhuyzen", jaar: 2023, datum: "6 januari", krant: "NRC Handelsblad", thema: "Tweedehands",
      titel: "Tweedehands is af van het stoffige imago, maar van een kantelpunt is nog geen sprake",
      feiten: [
        { id: "9a", t: "De Europese tweedehandsmarkt (17 miljard) groeit ongeveer twee keer zo snel als de kledingindustrie." },
        { id: "9b", t: "4% van de gekochte kleding in Nederland is tweedehands." },
        { id: "9c", t: "Ongeveer de helft van de kleding gaat naar textielbakken en daarna naar de tweedehandsmarkt, naar recycling of naar vernietiging." },
        { id: "9d", t: "Er zijn vier soorten consumenten: duurzame koplopers (14%), wannabe's (40%), zuinigen (33%) en klimaatsceptici (14%)." },
        { id: "9e", t: "Prijs, gemak, toegankelijkheid en een fysieke winkel tellen; het milieu is niet de belangrijkste koopreden." },
        { id: "9f", t: "De lage kwaliteit van fast fashion maakt doorverkopen en hergebruik moeilijk." }
      ],
      deskundigen: [
        { id: "9x", naam: "Mirella Soyer", rol: "hoofddocent aan de Hogeschool Rotterdam en onderzoeker naar duurzame kleding", t: "onderzocht soorten consumenten en hun koopmotieven" },
        { id: "9y", naam: "Thijs Verheul", rol: "oprichter van United Wardrobe", t: "zegt dat prijs en gemak belangrijk zijn bij tweedehands kopen" },
        { id: "9z", naam: "De directeur van The Next Closet", rol: "verkoper van tweedehands kleding", t: "noemt fast fashion een sterke concurrent door de lage prijzen en het grote aanbod", geenNaam: true },
        { id: "9w", naam: "Kimberley van der Wal", rol: "medewerker van textielverwerker Wolkat", t: "vertelt over kwaliteit en slijtage: hoe lang kleding meegaat" }
      ] },
    { nr: 10, auteur: "Boogaard", kort: "Boogaard", jaar: 2023, datum: "6 januari", krant: "NRC Handelsblad", thema: "Repareren en recyclen",
      titel: "Een gerepareerde … voorkomt een hoop CO2",
      let: "De voorletter van de auteur en één woord in de titel zijn in je aantekeningen niet zeker. Vul ze aan uit het artikel.",
      feiten: [
        { id: "10a", t: "Reparatie verlengt de levensduur van kleding en voorkomt nieuwe aankopen en textielafval." },
        { id: "10b", t: "Het United Repair Centre repareert kleding voor merken als Patagonia en Scotch & Soda, biedt werk en bespaart gemiddeld ruim 5 kilo CO2 per kledingstuk; een reparatie kost ongeveer 35 euro." },
        { id: "10c", t: "Nudie Jeans doet in Nederland ongeveer 70 reparaties per week." },
        { id: "10d", t: "Bij uitgebreide producentenverantwoordelijkheid (UPV) betaalt de producent voor de verwerking van het afval." }
      ],
      deskundigen: [
        { id: "10x", naam: "Thami Schweichler", rol: "oprichter van het United Repair Centre", t: "zegt dat repareren helpt om overconsumptie te verminderen en kleding meer waarde geeft" },
        { id: "10y", naam: "Een klimaatpsycholoog", rol: "psycholoog", t: "legt uit waarom mensen kleding weggooien", geenNaam: true },
        { id: "10z", naam: "Managers van Patagonia en H&M", rol: "kledingmerken", t: "vertellen over reparatie bij hun merk", geenNaam: true }
      ] }
  ];
  N.bron = (nr) => N.BRONNEN.find((b) => b.nr === +nr);
  N.verwijs = (b) => `${b.kort} (${b.jaar})`;            // Volgens Demkes (2020) …
  N.verwijsHaakjes = (b) => `(${b.kort}, ${b.jaar})`;     // … (Demkes, 2020).
  N.bronLijstRegel = (b) => `${b.auteur} (${b.jaar}, ${b.datum}). ${b.titel}.${b.krant ? " " + b.krant + "." : " [krant nog opzoeken]"}`;
  // Zoek een feit of deskundige op id: { b, item, soort }
  N.item = function (id) {
    for (const b of N.BRONNEN) {
      const f = b.feiten.find((x) => x.id === id); if (f) return { b, item: f, soort: "feit" };
      const d = b.deskundigen.find((x) => x.id === id); if (d) return { b, item: d, soort: "deskundige" };
    }
    return null;
  };
  // Zo haal je een feit of deskundige netjes aan (parafrase met verwijzing tussen haakjes)
  N.aanhaal = function (id) {
    const r = N.item(id); if (!r) return "";
    if (r.soort === "feit") return r.item.t.replace(/\.$/, "") + " " + N.verwijsHaakjes(r.b) + ".";
    const d = r.item, wie = d.geenNaam ? d.naam : d.naam + ", " + d.rol + ",";
    return `${wie} ${d.t} ${N.verwijsHaakjes(r.b)}.`;
  };
  N.BRON_LET = "Controleer cijfers en namen altijd in je eigen aantekeningen of het artikel voordat je ze gebruikt.";

  // ---------- soorten argumenten ----------
  N.TYPES = {
    feiten: "feiten",
    voorbeelden: "voorbeelden",
    gezag: "gezag",
    gevolgen: "gevolgen of nut",
    vergelijking: "vergelijking",
    normen: "normen en waarden"
  };

  // ---------- argumentenbank ----------
  // kant: voor (de overheid moet strenger optreden), tegen (niet strenger), nuance (het hangt ervan af)
  // bron = bronnen waaruit het argument komt; weerBron = bronnen die je bij de weerlegging kunt gebruiken; feiten = passende feiten
  N.BANK = [
    { id: "v1", kant: "voor", kort: "Arbeiders betalen de prijs", type: "feiten", bron: [4, 2, 1], feiten: ["4e", "4f", "4a", "2a", "1y"],
      tekst: "Goedkope kleding is goedkoop omdat de mensen die haar maken heel weinig verdienen. De productie zit in lagelonenlanden en de meeste grote merken betalen geen leefbaar loon.",
      weer: "Nederlandse regels veranderen niets aan de lonen in Bangladesh: daarover beslist de regering van dat land." },
    { id: "v2", kant: "voor", kort: "Schadelijk voor klimaat en milieu", type: "feiten", bron: [3, 7, 2, 5], feiten: ["7d", "3d", "2f", "5b", "5c", "2e"],
      tekst: "De kledingindustrie stoot veel CO2 uit en zorgt voor bergen textielafval, waarvan bijna niets tot nieuwe kleding wordt gerecycled.",
      weer: "Ook zonder nieuwe regels kunnen consumenten minder kopen; daar is geen overheid voor nodig." },
    { id: "v3", kant: "voor", kort: "Bedrijven veranderen pas onder druk", type: "voorbeelden", bron: [6], feiten: ["6a", "6b", "6c", "6x"],
      tekst: "Kledingbedrijven doen zich vaak duurzamer voor dan ze zijn. H&M en Decathlon pasten hun duurzaamheidsclaims pas aan na onderzoek naar hun groene marketing.",
      weer: "Dat voorbeeld laat juist zien dat de bestaande regels en de ACM al werken. Nieuwe wetten zijn dan niet nodig." },
    { id: "v4", kant: "voor", kort: "Frankrijk laat zien dat het kan", type: "vergelijking", bron: [7], feiten: ["7a", "7b", "7c", "7x"],
      tekst: "Frankrijk heeft een wetsvoorstel gedaan voor een heffing per fast-fashionproduct en een reclameverbod. Wat daar kan, kan in Nederland ook.",
      weer: "Een voorstel is nog geen bewezen succes. Of de Franse heffing werkt, moet nog blijken." },
    { id: "v5", kant: "voor", kort: "Marketing stuurt de consument", type: "gezag", bron: [3, 1], feiten: ["3x", "3a", "3e", "1d"],
      tekst: "Kopers kiezen niet helemaal vrij. Big data, sociale media en gratis retourneren zetten hen aan tot meer en snellere aankopen.",
      weer: "Consumenten zijn volwassen. Wie een advertentie ziet, kan nog altijd zelf besluiten om niets te kopen." },
    { id: "v6", kant: "voor", kort: "De vervuiler betaalt", type: "normen", bron: [10, 7], feiten: ["10d", "7c"],
      tekst: "Wie schade veroorzaakt, hoort daarvoor te betalen. Met uitgebreide producentenverantwoordelijkheid betaalt de producent voor de verwerking van zijn afval.",
      weer: "Producenten rekenen die kosten door in hun prijzen, zodat uiteindelijk toch de consument betaalt." },
    { id: "t1", kant: "tegen", kort: "De consument is zelf verantwoordelijk", type: "normen", bron: [], weerBron: [9, 3], feiten: ["9e", "9d", "3x"],
      tekst: "Niemand wordt gedwongen om fast fashion te kopen. Het is de keuze van de consument, en de overheid hoort zich daar niet mee te bemoeien.",
      weer: "Op de consument alleen kun je niet rekenen: het milieu is voor de meeste kopers niet de belangrijkste koopreden en maar 14% is een duurzame koploper (Van Lonkhuyzen, 2023). Bovendien sturen marketing en gratis retourneren de keuze (Luyten, 2024)." },
    { id: "t2", kant: "tegen", kort: "Kleding moet betaalbaar blijven", type: "gevolgen", bron: [], weerBron: [5, 9, 10], feiten: ["5a", "5e", "10b", "9a"],
      tekst: "Als fast fashion duurder wordt, treft dat vooral mensen met een laag inkomen. Voor hen is goedkope kleding geen luxe, maar noodzaak.",
      weer: "Er zijn goedkope alternatieven: ruilen, lenen en tweedehands kopen (Meuleman, 2023; Van Lonkhuyzen, 2023). En een kledingstuk dat gemiddeld maar 7 keer wordt gedragen (Meuleman, 2023), is per keer dragen niet goedkoop." },
    { id: "t3", kant: "tegen", kort: "Werk in de productielanden", type: "gevolgen", bron: [2], weerBron: [4, 10], feiten: ["2a", "4e", "4f", "10b"],
      tekst: "De kledingproductie zit in landen als Bangladesh, China en India (Demkes, 2018). Als er minder kleding wordt gekocht, verliezen arbeiders daar hun werk.",
      weer: "Het huidige werk levert zo weinig op dat arbeiders er niet van rond kunnen komen: van een T-shirt van 29 euro gaat 0,18 euro naar hen (Lionetti, 2024). Regels kunnen juist eisen stellen aan lonen. Ook repareren levert werk op (Boogaard, 2023)." },
    { id: "t4", kant: "tegen", kort: "Buitenlandse webwinkels zijn moeilijk aan te pakken", type: "gevolgen", bron: [7], weerBron: [7, 6], feiten: ["7b", "7e", "6b"],
      tekst: "Webwinkels als Shein en Temu verkopen vanuit het buitenland. Een Nederlandse regel is bij hen moeilijk te handhaven.",
      weer: "Frankrijk richt zijn wetsvoorstel juist op zulke bedrijven en de EU werkt aan wettelijke eisen (Van Bekkum, 2024). Ook een groot internationaal bedrijf als H&M paste zijn claims wereldwijd aan (Van den Eerenbeemt, 2022)." },
    { id: "t5", kant: "tegen", kort: "De markt verandert al vanzelf", type: "feiten", bron: [9, 10], weerBron: [9, 4], feiten: ["9a", "10b", "10c", "9b", "4d"],
      tekst: "De tweedehandsmarkt groeit snel en merken laten kleding repareren. Bedrijven en consumenten veranderen dus al zonder dat de overheid ingrijpt.",
      weer: "Slechts 4% van de gekochte kleding in Nederland is tweedehands en van een kantelpunt is nog geen sprake (Van Lonkhuyzen, 2023). Tegelijk stijgt de kledingconsumptie tot 2030 met 63% (Lionetti, 2024)." },
    { id: "n1", kant: "nuance", kort: "Welke maatregel bedoel je?", type: "gevolgen", bron: [7, 8, 10], feiten: ["7a", "8c", "10d"],
      tekst: "Strenger aanpakken kan veel betekenen: een heffing, een reclameverbod, voorlichting of producenten laten betalen voor hun afval. Het antwoord hangt af van de maatregel.",
      weer: "Voorlichting alleen helpt weinig als marketing de consument tegelijk de andere kant op duwt (Luyten, 2024)." },
    { id: "n2", kant: "nuance", kort: "Vooral de snelste bedrijven", type: "voorbeelden", bron: [7, 1], feiten: ["7b", "1c"],
      tekst: "Niet alle kleding is even schadelijk. Een maatregel kan zich richten op ultra-fast-fashionbedrijven, zoals het Franse voorstel doet.",
      weer: "Ook bekende merken werken in hoog tempo: bij Zara gaat een kledingstuk in 25 dagen van ontwerp tot winkel (Demkes, 2020)." },
    { id: "n3", kant: "nuance", kort: "Nederland of Europa?", type: "vergelijking", bron: [7], feiten: ["7e", "7a"],
      tekst: "Een Europese regel geldt voor alle webwinkels die in Europa verkopen. Misschien is de EU daarom een betere plek voor regels dan Nederland alleen.",
      weer: "Europese regels maken duurt lang. Eén land kan voorgaan, zoals Frankrijk." },
    { id: "g1", kant: "nuance", kort: "Gezag: gebruik je deskundige", type: "gezag", sjabloon: true, bron: [],
      tekst: "Volgens [naam], [functie of organisatie], [bewering in je eigen woorden] ([auteur artikel], [jaar]). Kies een deskundige uit de bronnenbank.",
      weer: "Noem de deskundige én het artikel. Verzin nooit een deskundige, en vraag je af of deze persoon op dit gebied echt deskundig is." }
  ];
  N.KANTEN = { voor: "Voor strenger aanpakken", tegen: "Tegen strenger aanpakken", nuance: "Genuanceerd: het hangt ervan af" };
  N.KANT_KORT = { voor: "voor", tegen: "tegen", nuance: "genuanceerd" };

  N.STELLINGEN = [
    { t: "De overheid moet fast fashion strenger aanpakken.", kant: "voor" },
    { t: "Nederland moet net als Frankrijk een heffing invoeren op ultra-fast fashion.", kant: "voor" },
    { t: "Kledingmerken moeten zelf betalen voor de verwerking van hun textielafval.", kant: "voor" },
    { t: "Gratis retourneren van kleding moet worden verboden.", kant: "voor" },
    { t: "Niet de overheid, maar de consument moet fast fashion tegengaan.", kant: "tegen" },
    { t: "Een heffing op fast fashion treft vooral mensen met weinig geld en is daarom onrechtvaardig.", kant: "tegen" }
  ];
  N.HOOFDVRAGEN = [
    "Moet fast fashion strenger worden aangepakt door de overheid?",
    "In hoeverre moet de overheid ingrijpen in de kledingindustrie?",
    "Welke maatregelen tegen fast fashion zijn zinvol?",
    "Wie is verantwoordelijk voor de gevolgen van fast fashion: de consument, de bedrijven of de overheid?",
    "Hoe kan kleding minder schadelijk worden voor mens en milieu?"
  ];

  // ---------- signaalwoorden per verband ----------
  N.VERBANDEN = [
    { id: "opsomming", naam: "opsomming", w: ["ten eerste", "ten tweede", "ten derde", "in de eerste plaats", "in de tweede plaats", "daarnaast", "bovendien", "ook", "verder", "ten slotte", "tot slot", "niet alleen", "daar komt bij", "tevens", "eveneens"] },
    { id: "tegenstelling", naam: "tegenstelling", w: ["maar", "echter", "toch", "daarentegen", "hoewel", "terwijl", "daar staat tegenover", "daartegenover", "aan de ene kant", "aan de andere kant", "enerzijds", "anderzijds", "desondanks", "niettemin", "integendeel", "ondanks", "weliswaar"] },
    { id: "oorzaak", naam: "oorzaak-gevolg", w: ["doordat", "daardoor", "waardoor", "hierdoor", "zodat", "als gevolg van", "als gevolg daarvan", "dat komt doordat", "het gevolg is", "leidt tot", "leiden tot", "te danken aan", "te wijten aan", "met als gevolg"] },
    { id: "reden", naam: "reden", w: ["omdat", "want", "aangezien", "daarom", "immers", "om die reden", "de reden", "namelijk", "vandaar"] },
    { id: "toelichting", naam: "toelichting of voorbeeld", w: ["bijvoorbeeld", "zoals", "ter illustratie", "denk aan", "neem", "dat wil zeggen", "met andere woorden", "een voorbeeld", "onder andere"] },
    { id: "voorwaarde", naam: "voorwaarde", w: ["als", "indien", "wanneer", "mits", "tenzij", "op voorwaarde dat", "in het geval dat", "stel dat"] },
    { id: "vergelijking", naam: "vergelijking", w: ["net als", "net zoals", "net zo", "evenals", "vergeleken met", "in vergelijking met", "hetzelfde geldt voor", "op dezelfde manier", "evenzo"] },
    { id: "conclusie", naam: "conclusie", w: ["dus", "concluderend", "hieruit volgt", "daaruit blijkt", "hieruit blijkt", "dat betekent dat", "de conclusie is", "al met al"] },
    { id: "samenvatting", naam: "samenvatting", w: ["kortom", "samengevat", "samenvattend", "om kort te gaan", "alles bij elkaar"] },
    { id: "doel", naam: "doel-middel", w: ["om te", "opdat", "daartoe", "door middel van", "met behulp van", "met als doel", "daarvoor", "teneinde"] },
    { id: "tijd", naam: "tijd", w: ["eerst", "daarna", "vervolgens", "toen", "vroeger", "tegenwoordig", "later", "voordat", "nadat", "inmiddels", "ondertussen", "sinds", "zodra", "in de toekomst", "straks"] }
  ];
  N.verband = (id) => N.VERBANDEN.find((v) => v.id === id);

  // ---------- voorbeeldteksten (snijtafel) ----------
  // Modelteksten, zelf geschreven met feiten uit de tien bronnen. Schrijf je eigen tekst; neem deze niet over.
  // f = functie, k = kernzin (letterlijk uit de alinea), sig = [signaalwoord zoals het in de alinea staat, verband], arg = soort argument
  // bronnen = de nummers van de bronnen in de bronnenlijst onder de tekst
  N.TEKSTEN = [
    {
      id: "betoog", soort: "Betoog", titel: "Goedkoop voor wie?",
      over: "De schrijver verdedigt één standpunt, onderbouwt het met bronnen en wil je overtuigen.",
      bronnen: [2, 1, 4, 3, 5, 7, 6, 9],
      functies: {
        inl: "Inleiding: aanleiding en standpunt",
        arg: "Argument voor het standpunt",
        tegen: "Tegenargument met weerlegging",
        slot: "Slot: samenvatting, standpunt en oproep"
      },
      alineas: [
        { f: "inl",
          t: "Een shirt voor een paar euro, morgen bezorgd en gratis terug te sturen als het tegenvalt: kleding kopen was nog nooit zo makkelijk. Een Nederlander heeft gemiddeld 173 kledingstukken en doet er per jaar ongeveer 40 weg (Demkes, 2020). Achter dat gemak zit een rekening die we niet zelf betalen. Daarom moet de overheid fast fashion strenger aanpakken.",
          k: "Daarom moet de overheid fast fashion strenger aanpakken.",
          sig: [["Daarom", "reden"]],
          uit: "De opening is een herkenbare situatie. Daarna volgt een feit uit een bron als aanleiding, met de verwijzing tussen haakjes. De laatste zin is het standpunt: je weet nu precies wat er verdedigd wordt." },
        { f: "arg", arg: "feiten",
          t: "In de eerste plaats betalen de mensen die onze kleding maken de prijs. De productie zit in lagelonenlanden zoals Bangladesh, China en India, juist omdat lage lonen kleding goedkoop maken (Demkes, 2018). Volgens Lionetti (2024) gaat van een T-shirt van 29 euro maar 0,18 euro naar de textielarbeiders. Ook betaalt 93% van de grote merken geen leefbaar loon (Lionetti, 2024). Zolang dat zo is, is goedkope kleding alleen goedkoop voor ons.",
          k: "In de eerste plaats betalen de mensen die onze kleding maken de prijs.",
          sig: [["In de eerste plaats", "opsomming"], ["zoals", "toelichting"], ["omdat", "reden"], ["Ook", "opsomming"]],
          uit: "Een argument op basis van feiten. De kernzin staat vooraan; daarna volgen drie feiten uit twee bronnen. Let op de twee manieren van verwijzen: 'Volgens Lionetti (2024)' in de zin en '(Lionetti, 2024)' aan het eind. De laatste zin is de afronding in eigen woorden." },
        { f: "arg", arg: "feiten",
          t: "Daarnaast is fast fashion schadelijk voor het klimaat. De kledingindustrie is verantwoordelijk voor ongeveer 10% van de wereldwijde CO2-uitstoot (Luyten, 2024; Van Bekkum, 2024). Daar komt bij dat er een berg afval ontstaat. Volgens de Ellen MacArthur Foundation wordt elke seconde een vuilniswagen vol textiel vernietigd, en minder dan 1% van de kleding wordt gerecycled tot nieuwe kleding (Meuleman, 2023). Wat wij zo snel weggooien, kost de aarde dus veel.",
          k: "Daarnaast is fast fashion schadelijk voor het klimaat.",
          sig: [["Daarnaast", "opsomming"], ["Daar komt bij", "opsomming"], ["dus", "conclusie"]],
          uit: "Tweede argument, aangekondigd met 'Daarnaast'. Twee bronnen noemen hetzelfde cijfer; dan zet je ze allebei tussen de haakjes, gescheiden door een puntkomma. De Ellen MacArthur Foundation is de deskundige, het artikel van Meuleman is de bron: allebei worden ze genoemd." },
        { f: "arg", arg: "voorbeelden",
          t: "Bovendien blijkt dat kledingbedrijven pas veranderen als iemand hen controleert. Neem greenwashing: een bedrijf laat zijn producten dan duurzamer lijken dan ze zijn. Na Nederlands onderzoek naar groene marketing stopte H&M wereldwijd met bepaalde duurzaamheidsclaims en betaalde het 500.000 euro aan maatschappelijke organisaties; Decathlon paste zijn claims aan en betaalde 400.000 euro (Van den Eerenbeemt, 2022). Toezicht door de overheid werkt dus wel.",
          k: "Bovendien blijkt dat kledingbedrijven pas veranderen als iemand hen controleert.",
          sig: [["Bovendien", "opsomming"], ["Neem", "toelichting"], ["dus", "conclusie"]],
          uit: "Derde en sterkste argument, op basis van voorbeelden: echte bedrijven die zich aanpasten. Het staat bewust als laatste van de drie, want wat de lezer het laatst leest, onthoudt hij het best. Het begrip greenwashing wordt eerst kort uitgelegd." },
        { f: "tegen",
          t: "Tegenstanders vinden dat de consument zelf verantwoordelijk is: niemand wordt gedwongen om een shirt van een paar euro te kopen. Dat klopt, maar de consument kiest minder vrij dan het lijkt. Gratis retourneren is voor 75% van de online klanten bepalend, en big data en sociale media stimuleren impulsaankopen (Luyten, 2024). Bovendien is het milieu voor de meeste kopers niet de belangrijkste koopreden (Van Lonkhuyzen, 2023). Wie alles aan de consument overlaat, verliest het dus van de marketing. Frankrijk wil daarom ultra-fast-fashionbedrijven als Shein en Temu een heffing en een reclameverbod opleggen (Van Bekkum, 2024).",
          k: "Dat klopt, maar de consument kiest minder vrij dan het lijkt.",
          sig: [["maar", "tegenstelling"], ["Bovendien", "opsomming"], ["dus", "conclusie"], ["daarom", "reden"]],
          uit: "De schrijver noemt eerlijk het sterkste bezwaar ('Tegenstanders vinden'), geeft toe wat ervan klopt ('Dat klopt') en weerlegt het met feiten uit twee bronnen. De kernzin staat in het midden: het is de zin waarmee de weerlegging begint." },
        { f: "slot",
          t: "Kortom, fast fashion laat de rekening liggen bij kledingarbeiders en het klimaat, en bedrijven veranderen pas als iemand hen controleert. Daarom moet de overheid fast fashion strenger aanpakken. Nederland kan daarbij het Franse voorstel als voorbeeld nemen. Een goedkoop shirt is pas echt goedkoop als niemand anders ervoor betaalt.",
          k: "Daarom moet de overheid fast fashion strenger aanpakken.",
          sig: [["Kortom", "samenvatting"], ["Daarom", "reden"]],
          uit: "Het slot vat de drie argumenten in één zin samen ('Kortom'), herhaalt het standpunt en sluit af met een oproep en een uitsmijter die teruggrijpt op de titel. Er komt geen nieuw feit meer bij, dus ook geen nieuwe bronvermelding." }
      ]
    },
    {
      id: "beschouwing", soort: "Beschouwing", titel: "De echte prijs van een goedkoop shirt",
      over: "De schrijver onderzoekt de vraag van meerdere kanten, onderbouwt elke kant met bronnen en laat jou zelf oordelen.",
      bronnen: [10, 2, 1, 4, 7, 6, 8, 9],
      functies: {
        inl: "Inleiding: aanleiding en hoofdvraag",
        kant1: "Eerste kant: de voorstanders van strengere regels",
        kant2: "Tweede kant: de tegenstanders",
        verd: "Verdieping: verandert de markt vanzelf?",
        voorw: "Voorwaarden: welke maatregel?",
        slot: "Slot: afweging en voorzichtige conclusie"
      },
      alineas: [
        { f: "inl",
          t: "Kleding kopen gaat steeds sneller. Bij Zara gaat een kledingstuk in 25 dagen van ontwerp tot winkel, en Primark trekt klanten met lage prijzen, een hip imago en gratis reclame via vloggers en sociale media (Demkes, 2020). Tegelijk groeit de kritiek op de kledingindustrie. In Frankrijk is daarom een wetsvoorstel gedaan om fast fashion duurder te maken (Van Bekkum, 2024). Dat roept een vraag op waarover de meningen verschillen: moet fast fashion strenger worden aangepakt door de overheid?",
          k: "Dat roept een vraag op waarover de meningen verschillen: moet fast fashion strenger worden aangepakt door de overheid?",
          sig: [["daarom", "reden"]],
          uit: "De opening bestaat uit feiten uit een bron. Daarna volgt de aanleiding (het Franse wetsvoorstel) en de laatste zin is de hoofdvraag. Er staat geen mening in: de schrijver zegt zelfs dat de meningen verschillen. Zo weet je dat er meerdere kanten komen." },
        { f: "kant1", arg: "feiten",
          t: "Voorstanders van strengere regels wijzen vooral op de gevolgen voor mensen en milieu. Zij noemen de lage lonen: volgens Lionetti (2024) gaat van een T-shirt van 29 euro maar 0,18 euro naar de textielarbeiders. Daarnaast is de kledingindustrie verantwoordelijk voor 10% van de mondiale CO2-uitstoot (Van Bekkum, 2024). Volgens hen lossen bedrijven dit niet vanzelf op. Na Nederlands onderzoek naar groene marketing stopte H&M bijvoorbeeld wereldwijd met bepaalde duurzaamheidsclaims (Van den Eerenbeemt, 2022).",
          k: "Voorstanders van strengere regels wijzen vooral op de gevolgen voor mensen en milieu.",
          sig: [["Daarnaast", "opsomming"], ["bijvoorbeeld", "toelichting"]],
          uit: "De eerste kant. Let op de afstand: 'Voorstanders wijzen op', 'Zij noemen', 'Volgens hen'. De schrijver geeft het standpunt van anderen weer en onderbouwt het met feiten uit drie bronnen, zonder zelf te zeggen wie gelijk heeft." },
        { f: "kant2", arg: "gevolgen",
          t: "Daartegenover staan mensen die vinden dat de overheid zich er niet mee moet bemoeien. Volgens hen is de consument zelf verantwoordelijk: niemand wordt gedwongen om fast fashion te kopen. Ook wijzen ze op de gevolgen van strengere regels. Als kleding duurder wordt, treft dat vooral mensen met weinig geld. En omdat de productie in lagelonenlanden als Bangladesh, China en India zit (Demkes, 2018), kan minder vraag ook minder werk betekenen voor de arbeiders daar. Bovendien verkopen webwinkels als Shein en Temu vanuit het buitenland, waardoor Nederlandse regels moeilijk te handhaven zijn.",
          k: "Daartegenover staan mensen die vinden dat de overheid zich er niet mee moet bemoeien.",
          sig: [["Daartegenover", "tegenstelling"], ["Ook", "opsomming"], ["Als", "voorwaarde"], ["omdat", "reden"], ["Bovendien", "opsomming"], ["waardoor", "oorzaak"]],
          uit: "De tweede kant krijgt net zoveel ruimte als de eerste: dat hoort bij een beschouwing. De meeste argumenten zijn redeneringen over gevolgen. Alleen waar een feit uit een bron komt (de productielanden), staat er een verwijzing." },
        { f: "verd", arg: "feiten",
          t: "Daar komt bij dat de markt al in beweging is. De Europese tweedehandsmarkt groeit ongeveer twee keer zo snel als de kledingindustrie (Van Lonkhuyzen, 2023), en het United Repair Centre repareert kleding voor merken als Patagonia en Scotch & Soda (Boogaard, 2023). Toch is het nog geen grote verschuiving. Slechts 4% van de gekochte kleding in Nederland is tweedehands (Van Lonkhuyzen, 2023), en volgens Lionetti (2024) stijgt de kledingconsumptie tot 2030 zelfs met 63%.",
          k: "Daar komt bij dat de markt al in beweging is.",
          sig: [["Daar komt bij", "opsomming"], ["Toch", "tegenstelling"]],
          uit: "De schrijver gaat een laag dieper: verandert de markt misschien vanzelf? Feiten uit drie bronnen worden tegen elkaar afgewogen. 'Toch' laat zien dat het antwoord niet eenvoudig is." },
        { f: "voorw", arg: "gevolgen",
          t: "Veel hangt daarom af van de maatregel die je bedoelt. Een heffing op ultra-fast-fashionbedrijven, zoals Frankrijk voorstelt (Van Bekkum, 2024), is iets anders dan een verbod op alle goedkope kleding. Ook voorlichting is een mogelijkheid: volgens Sterk (2022) zijn veel mensen zich niet bewust van de nadelen van online bestellen, en zijn voorlichting en overheidsbeleid allebei nodig. Een andere aanpak is uitgebreide producentenverantwoordelijkheid, waarbij de producent betaalt voor de verwerking van het afval (Boogaard, 2023).",
          k: "Veel hangt daarom af van de maatregel die je bedoelt.",
          sig: [["daarom", "reden"], ["zoals", "toelichting"], ["Ook", "opsomming"]],
          uit: "Hier komt de nuance: het antwoord hangt af van de maatregel. Drie mogelijke maatregelen staan naast elkaar, elk met de bron waar het idee vandaan komt. Dit is typisch voor een beschouwing: niet 'het is zo', maar 'het hangt af van'." },
        { f: "slot",
          t: "Al met al is er geen eenvoudig antwoord op de vraag of de overheid fast fashion strenger moet aanpakken. De gevolgen voor arbeiders en klimaat zijn groot, maar strengere regels hebben ook nadelen, vooral voor mensen met weinig geld. Waarschijnlijk werkt een gerichte maatregel, zoals een heffing op de snelste bedrijven, beter dan een algemeen verbod. Zeker is dat een goedkoop shirt een prijs heeft, ook als je die niet aan de kassa betaalt.",
          k: "Al met al is er geen eenvoudig antwoord op de vraag of de overheid fast fashion strenger moet aanpakken.",
          sig: [["Al met al", "conclusie"], ["maar", "tegenstelling"], ["zoals", "toelichting"]],
          uit: "Het slot keert terug naar de hoofdvraag en weegt de kanten af. De conclusie is voorzichtig ('Waarschijnlijk', 'geen eenvoudig antwoord'). De laatste zin grijpt terug op de titel. Er komt geen nieuw feit bij." }
      ]
    }
  ];

  // ---------- alineapuzzels ----------
  // stukken staan in de goede volgorde; hint = waaraan je de plek herkent
  N.PUZZELS = [
    {
      titel: "Betoog: gratis retourneren", soort: "Zet de zes alinea's van dit korte betoog in de goede volgorde.",
      stukken: [
        ["Bijna elke webwinkel laat je kleding gratis terugsturen. Dat lijkt klantvriendelijk, maar het is schadelijk. Gratis retourneren van kleding moet daarom worden verboden.", "Inleiding: aanleiding en daarna het standpunt."],
        ["Ten eerste lokt gratis retourneren extra aankopen uit. Voor 75% van de online klanten is het bepalend (Luyten, 2024).", "'Ten eerste' kondigt het eerste argument aan."],
        ["Daarnaast wordt veel teruggestuurde kleding vernietigd, omdat verwerken duurder is dan wat de kleding nog waard is (Meuleman, 2023).", "'Daarnaast' kan alleen na een eerder argument staan."],
        ["Bovendien brengt elke zending vervoer, verpakking en werk in magazijnen met zich mee (Sterk, 2022). Bij een retour gebeurt dat twee keer.", "'Bovendien' voegt nog een argument toe: het derde."],
        ["Tegenstanders zeggen dat je kleding online niet kunt passen. Dat klopt, maar een klein bedrag voor het terugsturen zet mensen al aan het denken voordat ze bestellen.", "Tegenargument en weerlegging komen na de eigen argumenten."],
        ["Kortom, gratis retourneren kost meer dan het lijkt. Wie wil dat we bewuster kopen, schaft het af.", "'Kortom' vat samen: dit is het slot."]
      ]
    },
    {
      titel: "Beschouwing: tweedehands", soort: "Zet de vijf alinea's van deze korte beschouwing in de goede volgorde.",
      stukken: [
        ["Tweedehands kleding is af van het stoffige imago. Maar kan tweedehands de plaats van fast fashion innemen?", "Inleiding: aanleiding en daarna de hoofdvraag."],
        ["Aan de ene kant groeit de markt snel. De Europese tweedehandsmarkt groeit ongeveer twee keer zo snel als de kledingindustrie (Van Lonkhuyzen, 2023).", "'Aan de ene kant' opent de eerste kant."],
        ["Aan de andere kant is het aandeel nog klein. Slechts 4% van de gekochte kleding in Nederland is tweedehands (Van Lonkhuyzen, 2023).", "'Aan de andere kant' hoort na 'Aan de ene kant'."],
        ["Welke kant de doorslag geeft, hangt af van de kwaliteit. De lage kwaliteit van fast fashion maakt doorverkopen en hergebruik moeilijk (Van Lonkhuyzen, 2023).", "Deze alinea verwijst terug naar beide kanten ('Welke kant')."],
        ["Al met al is tweedehands een begin, maar nog geen oplossing. Zolang er vooral kleding van lage kwaliteit wordt gemaakt, blijft de markt klein.", "'Al met al' leidt de afweging in het slot in."]
      ]
    },
    {
      titel: "Eén alinea: van kernzin tot afronding", soort: "Zet de vier zinnen van deze alinea in de goede volgorde.",
      stukken: [
        ["Ten tweede is repareren een goed alternatief voor nieuw kopen.", "Kernzin: het argument in één zin, met een signaalwoord."],
        ["Reparatie verlengt namelijk de levensduur van kleding en voorkomt nieuwe aankopen en afval (Boogaard, 2023).", "Uitleg: 'namelijk' legt uit waarom de kernzin klopt."],
        ["Zo bespaart een reparatie bij het United Repair Centre gemiddeld ruim 5 kilo CO2 per kledingstuk (Boogaard, 2023).", "Bewijs: 'Zo' maakt de uitleg concreet met een feit uit de bron."],
        ["Wie een kapotte jas laat maken in plaats van een nieuwe te kopen, helpt dus het klimaat.", "Afronding: 'dus' trekt de conclusie van de alinea."]
      ]
    }
  ];
})();
