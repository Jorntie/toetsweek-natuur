// H9 Afstanden en hoeken (Moderne Wiskunde 12e editie, havo B deel 2). Eigen oefenstof; rekenhulp staat in figs-h9.js (TW.h9).
(function () {
  "use strict";
  const H = TW.h9, n = H.n, g = H.g, sin = H.sin, cos = H.cos, tan = H.tan, asin = H.asin, acos = H.acos, atan = H.atan;
  const kw = (x) => x * x;

  TW.hoofdstuk({
    id: "h9", nr: "H9", titel: "Afstanden en hoeken", icoon: "📐",
    intro: "Lengtes en hoeken berekenen in elke driehoek: met gelijkvormigheid, de sinusregel, de cosinusregel en in een rooster. Rekenmachine op graden (DEG).",
    onderdelen: [
      // =================================================================================== Voorkennis
      {
        id: "h9-0", nr: "Vk", titel: "Voorkennis: Pythagoras en sos-cas-toa",
        kern: [
          "In een rechthoekige driehoek geldt de [[stelling van Pythagoras]]: rechthoekszijde^{2} + rechthoekszijde^{2} = schuine zijde^{2}.",
          "Met **sos-cas-toa** reken je in een rechthoekige driehoek met een hoek: sinus, cosinus en tangens zijn verhoudingen van twee zijden.",
          "De drie hoeken van elke driehoek zijn samen **180°**.",
          { fig: "h90soscastoa", bij: "Welke zijde overstaand of aanliggend is, hangt af van de hoek waar je naar kijkt. De schuine zijde ligt altijd tegenover de rechte hoek." },
          { formule: "sin(α) = overstaande / schuine\ncos(α) = aanliggende / schuine\ntan(α) = overstaande / aanliggende" },
          { ezel: "SOS CAS TOA: Sinus is Overstaande gedeeld door Schuine, Cosinus is Aanliggende gedeeld door Schuine, Tangens is Overstaande gedeeld door Aanliggende." },
          { kop: "Een hoek terugrekenen" },
          "Ken je twee zijden en zoek je een hoek, dan gebruik je de omgekeerde knop: sin^{-1}, cos^{-1} of tan^{-1} (vaak shift + sin, cos of tan).",
          { voorbeeld: { titel: "Zijde en hoek in een rechthoekige driehoek", stappen: [
            "In △ABC is ∠B = 90°, AB = 6 en BC = 4. Gevraagd: AC (2 decimalen) en ∠A (1 decimaal).",
            "Pythagoras: AC^{2} = 6^{2} + 4^{2} = 36 + 16 = 52, dus AC = √52 ≈ 7,21.",
            "Vanuit A is BC overstaand en AB aanliggend: tan(∠A) = 4/6.",
            "∠A = tan^{-1}(4/6) ≈ 33,7°."
          ] } },
          { fig: "h90vb", bij: "De driehoek uit het voorbeeld, op schaal." },
          { kop: "Hoeken bij evenwijdige lijnen" },
          "Snijdt een lijn twee evenwijdige lijnen, dan zijn [[F-hoeken]] gelijk en zijn [[Z-hoeken]] gelijk. [[Overstaande hoeken]] bij een snijpunt zijn ook gelijk.",
          { fig: "h90fz", bij: "F-hoeken liggen aan dezelfde kant van de snijlijn, Z-hoeken liggen schuin tegenover elkaar." },
          { let: "Staat je rekenmachine op radialen (RAD), dan krijg je onzin: sin(30) geeft dan ongeveer −0,988 in plaats van 0,5. Controleer dat er DEG of D in beeld staat." },
          { tip: "Rond pas aan het eind af. Reken tussendoor verder met het onafgeronde getal uit je rekenmachine (Ans), anders kan je laatste decimaal net verkeerd uitvallen." },
          { widget: "h9soscastoa" }
        ],
        begrippen: [
          ["Rechthoekszijde", "Een van de twee zijden die de rechte hoek insluiten."],
          ["Schuine zijde", "De zijde tegenover de rechte hoek; altijd de langste zijde van een rechthoekige driehoek."],
          ["Overstaande zijde", "De zijde die tegenover de hoek ligt waar je mee rekent."],
          ["Aanliggende zijde", "De rechthoekszijde die aan de hoek vastzit waar je mee rekent (niet de schuine zijde)."],
          ["Stelling van Pythagoras", "In een rechthoekige driehoek: a^{2} + b^{2} = c^{2}, met c de schuine zijde."],
          ["Sinus", "sin(α) = overstaande zijde / schuine zijde."],
          ["Cosinus", "cos(α) = aanliggende zijde / schuine zijde."],
          ["Tangens", "tan(α) = overstaande zijde / aanliggende zijde."],
          ["sin^{-1}, cos^{-1}, tan^{-1}", "De omgekeerde knoppen: bij een gegeven verhouding vind je de hoek."],
          ["Hoekensom", "De drie hoeken van een driehoek zijn samen 180°."],
          ["F-hoeken", "Gelijke hoeken bij een lijn die twee evenwijdige lijnen snijdt, aan dezelfde kant (overeenkomstige hoeken)."],
          ["Z-hoeken", "Gelijke hoeken bij een lijn die twee evenwijdige lijnen snijdt, schuin tegenover elkaar (verwisselende hoeken)."],
          ["Overstaande hoeken", "De twee hoeken die tegenover elkaar liggen bij het snijpunt van twee lijnen; ze zijn gelijk."]
        ],
        vragen: [
          { q: "In △ABC is ∠C = 90°. Welke zijde is de schuine zijde?", a: ["AB", "AC", "BC", "Dat hangt af van ∠A"], u: "De schuine zijde ligt tegenover de rechte hoek. Tegenover C ligt AB." },
          { q: "In △PQR is ∠Q = 90°. Wat is sin(∠P)?", a: ["QR / PR", "PQ / PR", "QR / PQ", "PR / QR"], u: "Vanuit P is QR overstaand en PR de schuine zijde (tegenover Q). PQ/PR is cos(∠P) en QR/PQ is tan(∠P)." },
          { q: "In △ABC is ∠B = 90°, AB = 5 en BC = 12. Hoe lang is AC?", a: ["13", "17", "10,9", "7"], u: "AC^{2} = 25 + 144 = 169, dus AC = 13. Optellen geeft 17 (fout) en 12^{2} − 5^{2} = 119 geeft √119 ≈ 10,9: dan behandel je AC als rechthoekszijde." },
          { q: "Een rechthoekige driehoek heeft een rechthoekszijde van 8 en een schuine zijde van 10. Hoe lang is de andere rechthoekszijde?", a: ["6", "12,8", "2", "18"], u: "10^{2} − 8^{2} = 100 − 64 = 36, dus 6. Bij 12,8 tel je de kwadraten op (√164), maar de schuine zijde is al de langste." },
          { q: "Twee hoeken van een driehoek zijn 47° en 68°. Hoe groot is de derde hoek?", a: ["65°", "75°", "115°", "245°"], u: "180° − 47° − 68° = 65°. 115° is de som van de twee gegeven hoeken." },
          { q: "Voor een scherpe hoek α geldt tan(α) = 1. Hoe groot is α?", a: ["45°", "1°", "90°", "0,79°"], u: "tan^{-1}(1) = 45°: overstaande en aanliggende zijde zijn even lang. 0,79 krijg je als je rekenmachine op radialen staat." },
          { q: "Je rekenmachine geeft sin(30) = −0,988. Wat is er aan de hand?", a: ["Hij staat op radialen", "Je moest sin^{-1} gebruiken", "sin(30) is altijd negatief", "Je typte 30 en sin omgekeerd"], u: "sin(30°) = 0,5. De uitkomst −0,988 hoort bij 30 radialen. Zet de rekenmachine op DEG." },
          { q: "Een lijn snijdt twee evenwijdige lijnen. Een van de hoeken is 72°. Hoe groot is de Z-hoek die erbij hoort?", a: ["72°", "108°", "18°", "144°"], u: "Z-hoeken zijn gelijk. 108° is de nevenhoek (samen 180°), 18° de aanvulling tot 90°." },
          { q: "In △ABC is ∠C = 90°, ∠A = 35° en AB = 10. Hoe lang is BC (2 decimalen)?", a: ["5,74", "8,19", "7,00", "17,43"], u: "BC is overstaand bij A en AB is schuin: BC = 10 · sin(35°) ≈ 5,74. 8,19 is 10 · cos(35°) (dat is AC) en 17,43 is 10 / sin(35°)." },
          { q: "Welke zijde gebruik je niet als je met tan(∠A) rekent in een rechthoekige driehoek?", a: ["De schuine zijde", "De overstaande zijde", "De aanliggende zijde", "Je gebruikt ze alle drie"], u: "tan = overstaande / aanliggende. De schuine zijde komt er niet in voor." }
        ],
        reken: [
          { q: "In △ABC is ∠C = 90°, AC = 9 en BC = 4. Bereken AB in 2 decimalen.", antwoord: 9.85, tol: 0.006, hint: "AB is de schuine zijde.", stappen: ["AB^{2} = 9^{2} + 4^{2} = 81 + 16 = 97", "AB = √97 ≈ 9,85"] },
          { q: "In △ABC is ∠B = 90°, AB = 7 en AC = 11. Bereken ∠A in 1 decimaal.", antwoord: 50.5, eenheid: "°", tol: 0.06, hint: "AB ligt aan A vast, AC is de schuine zijde.", stappen: ["Vanuit A: AB is aanliggend, AC is schuin, dus cos.", "cos(∠A) = 7/11", "∠A = cos^{-1}(7/11) ≈ 50,5°"] },
          { gen: (R) => {
            const a = R.int(3, 15), b = R.int(3, 15), c = Math.sqrt(a * a + b * b);
            return { q: `In △KLM is ∠L = 90°, KL = ${a} en LM = ${b}. Bereken KM in 2 decimalen.`, antwoord: R.rond(c, 2), tol: 0.006,
              stappen: [`KM is de schuine zijde (tegenover ∠L).`, `KM^{2} = ${a}^{2} + ${b}^{2} = ${a * a} + ${b * b} = ${a * a + b * b}`, `KM = √${a * a + b * b} ≈ ${n(c)}`] };
          } },
          { gen: (R) => {
            const s = R.int(8, 20), r = R.int(2, s - 1), x = Math.sqrt(s * s - r * r);
            return { q: `Een rechthoekige driehoek heeft schuine zijde ${s} en een rechthoekszijde ${r}. Bereken de andere rechthoekszijde in 2 decimalen.`, antwoord: R.rond(x, 2), tol: 0.006,
              stappen: [`x^{2} + ${r}^{2} = ${s}^{2}`, `x^{2} = ${s * s} − ${r * r} = ${s * s - r * r}`, `x = √${s * s - r * r} ≈ ${n(x)}`] };
          } },
          { gen: (R) => {
            const al = R.int(20, 70), z = R.int(5, 20), soort = R.int(0, 2);
            if (soort === 0) {
              const x = z * sin(al);
              return { q: `In △ABC is ∠C = 90°, ∠A = ${al}° en AB = ${z}. Bereken BC in 2 decimalen.`, antwoord: R.rond(x, 2), tol: 0.006,
                stappen: ["Vanuit A: BC is overstaand en AB is schuin, dus sin.", `sin(${al}°) = BC / ${z}`, `BC = ${z} · sin(${al}°) ≈ ${n(x)}`] };
            }
            if (soort === 1) {
              const x = z * tan(al);
              return { q: `In △ABC is ∠C = 90°, ∠A = ${al}° en AC = ${z}. Bereken BC in 2 decimalen.`, antwoord: R.rond(x, 2), tol: 0.006,
                stappen: ["Vanuit A: BC is overstaand en AC is aanliggend, dus tan.", `tan(${al}°) = BC / ${z}`, `BC = ${z} · tan(${al}°) ≈ ${n(x)}`] };
            }
            const x = z / cos(al);
            return { q: `In △ABC is ∠C = 90°, ∠A = ${al}° en AC = ${z}. Bereken AB in 2 decimalen.`, antwoord: R.rond(x, 2), tol: 0.006,
              stappen: ["Vanuit A: AC is aanliggend en AB is schuin, dus cos.", `cos(${al}°) = ${z} / AB`, `AB = ${z} / cos(${al}°) ≈ ${n(x)}`] };
          } },
          { gen: (R) => {
            const o = R.int(2, 12), a = R.int(2, 12), hk = atan(o / a);
            return { q: `In △PQR is ∠Q = 90°, PQ = ${a} en QR = ${o}. Bereken ∠P in 1 decimaal.`, antwoord: R.rond(hk, 1), eenheid: "°", tol: 0.06,
              stappen: ["Vanuit P: QR is overstaand, PQ is aanliggend, dus tan.", `tan(∠P) = ${o}/${a}`, `∠P = tan^{-1}(${o}/${a}) ≈ ${n(hk, 1)}°`] };
          } },
          { gen: (R) => {
            const a = R.int(25, 85), b = R.int(25, 150 - a);
            return { q: `In △ABC is ∠A = ${a}° en ∠B = ${b}°. Hoe groot is ∠C?`, antwoord: 180 - a - b, eenheid: "°", tol: 0.01,
              stappen: [`De hoeken zijn samen 180°.`, `∠C = 180° − ${a}° − ${b}° = ${180 - a - b}°`] };
          } },
          { q: "Een ladder van 5 m staat tegen een verticale muur. De voet staat 1,5 m van de muur. Welke hoek maakt de ladder met de grond? Rond af op hele graden.", antwoord: 73, eenheid: "°", tol: 0.01, hint: "De ladder is de schuine zijde; de afstand tot de muur ligt aan de hoek met de grond.", stappen: ["cos(hoek) = aanliggend / schuin = 1,5 / 5 = 0,3", "hoek = cos^{-1}(0,3) ≈ 72,5°, afgerond 73°"] }
        ],
        oefen: [
          { type: "sorteer", q: "In △ABC is ∠C = 90°. Bij welke verhouding van ∠A hoort elke breuk?", groepen: ["sin(∠A)", "cos(∠A)", "tan(∠A)"], items: [["BC / AB", 0], ["AC / AB", 1], ["BC / AC", 2], ["overstaande / schuine", 0], ["aanliggende / schuine", 1], ["overstaande / aanliggende", 2]], u: "Vanuit A is BC overstaand, AC aanliggend en AB de schuine zijde." },
          { type: "volgorde", q: "Zet de stappen op volgorde om een hoek te berekenen in een rechthoekige driehoek.", items: ["Zoek de rechte hoek en de schuine zijde", "Bepaal welke bekende zijden overstaand en aanliggend zijn bij de gezochte hoek", "Kies sin, cos of tan", "Schrijf de verhouding op, bijvoorbeeld tan(α) = 4/6", "Gebruik tan^{-1} en rond af"], u: "Eerst benoemen, dan pas kiezen en rekenen." },
          { type: "invul", q: "Vul aan.", tekst: "Bij twee evenwijdige lijnen en een snijlijn zijn {F-hoeken} en {Z-hoeken} gelijk. Bij een snijpunt van twee lijnen zijn {overstaande} hoeken gelijk. De hoeken van een driehoek zijn samen {180°}.", extra: ["nevenhoeken", "360°", "90°"], u: "Nevenhoeken zijn samen 180°, ze zijn niet gelijk." }
        ],
        open: [
          { q: "Leg uit hoe je zonder je rekenmachine kunt nagaan of een driehoek met zijden 6, 8 en 10 rechthoekig is, en waar dan de rechte hoek ligt.", a: "Kijk of de twee kortste zijden samen in het kwadraat het kwadraat van de langste geven: 6^{2} + 8^{2} = 36 + 64 = 100 = 10^{2}. Dat klopt, dus de driehoek is rechthoekig (omgekeerde Pythagoras). De rechte hoek ligt tegenover de langste zijde van 10.", punten: ["kwadraten van de twee kortste zijden optellen", "vergelijken met het kwadraat van de langste zijde", "rechte hoek tegenover de langste zijde"] }
        ],
        widgets: ["h9soscastoa"]
      },

      // =================================================================================== 9.1
      {
        id: "h9-1", nr: "9.1", titel: "Gelijkvormigheid",
        kern: [
          "Twee figuren zijn [[gelijkvormig]] als de ene een vergroting of verkleining van de andere is: de hoeken blijven gelijk en alle lengtes gaan met dezelfde [[vergrotingsfactor]] keer.",
          "Twee driehoeken zijn gelijkvormig als hun hoeken paarsgewijs gelijk zijn. Twee paar gelijke hoeken is genoeg: het derde paar volgt uit de hoekensom.",
          "Ze zijn ook gelijkvormig als de verhouding tussen overeenkomstige zijden voor alle drie de paren hetzelfde is.",
          { fig: "h91paar", bij: "△DEF is een vergroting van △ABC met factor 1,5: 4 · 1,5 = 6, 3 · 1,5 = 4,5 en 2,5 · 1,5 = 3,75. Gelijke hoeken hebben dezelfde kleur boog." },
          { kop: "De notatie △ABC ~ △DEF" },
          "De volgorde van de letters vertelt welke hoekpunten bij elkaar horen: A hoort bij D, B bij E en C bij F. Dus AB hoort bij DE, BC bij EF en AC bij DF.",
          { formule: "vergrotingsfactor = lengte in de nieuwe driehoek / overeenkomstige lengte in de oude driehoek" },
          "Een factor groter dan 1 is een vergroting, tussen 0 en 1 een verkleining. Een kopieerapparaat op 80% verkleint met factor 0,8.",
          { kop: "Snavel en zandloper" },
          "In een [[snavelfiguur]] loopt een lijnstuk DE evenwijdig aan zijde AB (kort genoteerd: DE // AB). De kleine driehoek en de grote driehoek hebben hoek C gemeen en twee paar F-hoeken.",
          "In een [[zandloperfiguur]] kruisen twee lijnstukken elkaar in S tussen twee evenwijdige lijnen. De twee driehoeken hebben overstaande hoeken bij S en twee paar Z-hoeken.",
          { fig: "h91snavel", bij: "Snavel: △CDE ~ △CAB. Let op: bij de grote driehoek hoort de hele zijde CA = 4 + 6 = 10." },
          { fig: "h91zandloper", bij: "Zandloper: △SAB ~ △SDC (A hoort bij D en B bij C, door de Z-hoeken). Factor 4/6, dus CD = 9 · 4/6 = 6." },
          { voorbeeld: { titel: "Rekenen in een snavelfiguur met een verhoudingstabel", stappen: [
            "Gegeven (zie de snavelfiguur): DE // AB, CD = 4, DA = 6, DE = 5 en CE = 3,5. Gevraagd: AB en EB.",
            "∠C hoort bij beide driehoeken en ∠CDE = ∠CAB (F-hoeken), dus △CDE ~ △CAB.",
            "Zet overeenkomstige zijden onder elkaar: CD = 4 hoort bij CA = 10, DE = 5 bij AB, CE = 3,5 bij CB.",
            "Factor van klein naar groot: 10 / 4 = 2,5.",
            "AB = 5 · 2,5 = 12,5 en CB = 3,5 · 2,5 = 8,75.",
            "EB = CB − CE = 8,75 − 3,5 = 5,25."
          ] } },
          { tabel: { kop: ["", "zijde 1", "zijde 2", "zijde 3"], rijen: [["△CDE", "CD = 4", "DE = 5", "CE = 3,5"], ["△CAB", "CA = 10", "AB = 12,5", "CB = 8,75"]] } },
          { let: "Bij een snavel zet je de hele zijde in de tabel: CA = CD + DA, niet alleen DA. Met DA = 6 krijg je een verkeerde factor." },
          { tip: "Niet elke figuur met twee driehoeken is een gewone snavel. Ligt de gelijke hoek 'gekanteld' (∠CDE = ∠B in plaats van ∠A), dan hoort D bij B: schrijf de gelijkvormigheid dan heel precies op, bijvoorbeeld △ABC ~ △EDC." },
          { widget: "h9vergroot" }
        ],
        begrippen: [
          ["Gelijkvormig", "Twee figuren zijn gelijkvormig als de ene een vergroting of verkleining is van de andere: gelijke hoeken, zijden in dezelfde verhouding."],
          ["Vergrotingsfactor", "Het getal waarmee je elke lengte vermenigvuldigt om van de ene figuur naar de andere te gaan."],
          ["Verkleining", "Een vergroting met een factor tussen 0 en 1."],
          ["Overeenkomstige hoeken", "Hoeken die bij elkaar horen in twee gelijkvormige figuren; ze zijn even groot."],
          ["Overeenkomstige zijden", "Zijden die bij elkaar horen in twee gelijkvormige figuren; ze liggen tegenover overeenkomstige hoeken."],
          ["△ABC ~ △DEF", "Notatie voor gelijkvormig; de volgorde geeft aan dat A bij D, B bij E en C bij F hoort."],
          ["Verhoudingstabel", "Tabel met de zijden van de ene driehoek boven de overeenkomstige zijden van de andere."],
          ["Snavelfiguur", "Driehoek met een lijnstuk evenwijdig aan één zijde; de kleine en de grote driehoek zijn gelijkvormig."],
          ["Zandloperfiguur", "Twee lijnstukken die elkaar snijden tussen twee evenwijdige lijnen; de twee driehoeken zijn gelijkvormig."],
          ["Congruent", "Gelijkvormig met factor 1: precies even groot."],
          ["Hoek-hoek", "Twee paar gelijke hoeken is genoeg om gelijkvormigheid van driehoeken aan te tonen."]
        ],
        vragen: [
          { q: "Gegeven is △ABC ~ △PQR. Welke zijde hoort bij QR?", a: ["BC", "AB", "AC", "PR"], u: "Q hoort bij B en R bij C, dus QR hoort bij BC." },
          { q: "Gegeven is △KLM ~ △STU. Welke hoek is even groot als ∠U?", a: ["∠M", "∠K", "∠L", "∠S"], u: "De derde letter hoort bij de derde letter: U bij M." },
          { q: "Een driehoek met zijden 4, 6 en 7 wordt vergroot met factor 1,5. Hoe lang wordt de langste zijde?", a: ["10,5", "8,5", "4,67", "9"], u: "7 · 1,5 = 10,5. Bij 8,5 tel je 1,5 op in plaats van te vermenigvuldigen, 9 is 6 · 1,5." },
          { q: "Een kopieerapparaat staat op 80%. Hoe lang wordt een lijnstuk van 15 cm op de kopie?", a: ["12 cm", "18,75 cm", "3 cm", "15 cm"], u: "15 · 0,8 = 12 cm. 18,75 krijg je als je deelt door 0,8; 3 cm is 20% van 15." },
          { q: "Op een kopie op 80% is een zijde 8 cm. Hoe lang was die zijde op het origineel?", a: ["10 cm", "6,4 cm", "7,2 cm", "9,6 cm"], u: "Origineel · 0,8 = 8, dus origineel = 8 / 0,8 = 10 cm. 6,4 = 8 · 0,8 is de omgekeerde richting." },
          { q: "Wat weet je zeker van twee gelijkvormige driehoeken?", a: ["De hoeken zijn paarsgewijs gelijk", "De zijden zijn paarsgewijs gelijk", "De oppervlaktes zijn gelijk", "Ze hebben een zijde gemeen"], u: "Gelijkvormig betekent gelijke hoeken en zijden in dezelfde verhouding; de zijden zelf zijn alleen gelijk bij factor 1." },
          { q: "In de figuur is DE // AB, CD = 3, DA = 6 en DE = 4. Hoe lang is AB?", a: ["12", "8", "13", "10"], fig: "h91snavelq", u: "CA = 3 + 6 = 9, factor 9/3 = 3, dus AB = 4 · 3 = 12. Bij 8 gebruik je DA = 6 in plaats van CA = 9 (factor 2)." },
          { q: "In de figuur is AB // CD, AS = 8, SD = 6 en AB = 12. Hoe lang is CD?", a: ["9", "16", "10", "6"], fig: "h91zandq", u: "△SAB ~ △SDC met factor SD/SA = 6/8 = 0,75, dus CD = 12 · 0,75 = 9. Bij 16 draai je de factor om." },
          { q: "Waarom zijn de twee driehoeken in een zandloperfiguur gelijkvormig?", a: ["Overstaande hoeken bij S en Z-hoeken", "Een gemeenschappelijke hoek en F-hoeken", "Alle zijden zijn even lang", "Evenwijdige zijden maken hoeken van 90°"], u: "Bij S liggen overstaande hoeken; door de evenwijdige lijnen zijn er Z-hoeken. Een gemeenschappelijke hoek met F-hoeken hoort bij de snavel." },
          { q: "Gegeven is △ABC ~ △EDC met ∠A = 50° en ∠ACB = 70°. Hoe groot is ∠D?", a: ["60°", "50°", "70°", "120°"], u: "D staat op de plek van B, dus ∠D = ∠B = 180° − 50° − 70° = 60°." }
        ],
        reken: [
          { q: "Gegeven is △ABC ~ △DEF met AB = 6, BC = 8, AC = 9 en DE = 9. Bereken EF.", antwoord: 12, tol: 0.01, hint: "AB hoort bij DE, BC hoort bij EF.", stappen: ["Factor van ABC naar DEF: DE / AB = 9 / 6 = 1,5", "EF = BC · 1,5 = 8 · 1,5 = 12"] },
          { gen: (R) => {
            const k = R.kies([1.5, 2, 2.5, 0.5, 3, 1.2]), ab = R.int(3, 12), bc = R.int(3, 12), de = R.rond(ab * k, 2);
            return { q: `Gegeven is △ABC ~ △DEF met AB = ${g(ab)}, BC = ${g(bc)} en DE = ${g(de)}. Bereken EF.`, antwoord: R.rond(bc * k, 2), tol: 0.006,
              stappen: [`AB hoort bij DE en BC bij EF.`, `Factor: ${g(de)} / ${g(ab)} = ${g(k)}`, `EF = ${g(bc)} · ${g(k)} = ${g(bc * k)}`] };
          } },
          { gen: (R) => {
            const cd = R.int(2, 8), da = R.int(2, 10), de = R.int(3, 9), ca = cd + da, ab = (de * ca) / cd;
            return { q: `In △ABC ligt D op AC en E op BC, met DE // AB. CD = ${cd}, DA = ${da} en DE = ${de}. Bereken AB in 2 decimalen.`, antwoord: R.rond(ab, 2), tol: 0.006,
              stappen: [`Snavel: △CDE ~ △CAB (∠C gemeen en F-hoeken).`, `CA = CD + DA = ${cd} + ${da} = ${ca}`, `Factor: CA / CD = ${ca} / ${cd} ≈ ${g(ca / cd, 4)}`, `AB = ${de} · ${ca} / ${cd} ≈ ${n(ab)}`] };
          } },
          { gen: (R) => {
            const cd = R.int(2, 9), k = R.kies([1.5, 2, 2.5, 3, 4]), de = R.int(2, 8), ab = de * k, ca = cd * k;
            return { q: `In △ABC ligt D op AC en E op BC, met DE // AB. CD = ${cd}, DE = ${de} en AB = ${g(ab)}. Bereken DA.`, antwoord: R.rond(ca - cd, 2), tol: 0.006,
              stappen: [`Snavel: △CDE ~ △CAB.`, `Factor: AB / DE = ${g(ab)} / ${de} = ${g(k)}`, `CA = ${cd} · ${g(k)} = ${g(ca)}`, `DA = CA − CD = ${g(ca)} − ${cd} = ${g(ca - cd)}`] };
          } },
          { gen: (R) => {
            const as = R.int(4, 12), sd = R.int(2, 10), ab = R.int(4, 14), cd = (ab * sd) / as;
            return { q: `De lijnstukken AD en BC snijden elkaar in S, en AB // CD (zandloper). AS = ${as}, SD = ${sd} en AB = ${ab}. Bereken CD in 2 decimalen.`, antwoord: R.rond(cd, 2), tol: 0.006,
              stappen: [`Zandloper: △SAB ~ △SDC (overstaande hoeken bij S en Z-hoeken).`, `AS hoort bij DS, AB hoort bij DC.`, `Factor: SD / AS = ${sd} / ${as}`, `CD = ${ab} · ${sd} / ${as} ≈ ${n(cd)}`] };
          } },
          { gen: (R) => {
            const p = R.kies([50, 60, 64, 70, 75, 80, 125, 140, 150]), kop = R.int(4, 20), org = kop / (p / 100);
            return { q: `Een driehoek wordt gekopieerd op ${p}%. Op de kopie is een zijde ${kop} cm. Hoe lang was die zijde op het origineel? Rond af op 2 decimalen.`, antwoord: R.rond(org, 2), eenheid: "cm", tol: 0.006,
              stappen: [`${p}% betekent factor ${g(p / 100)} van origineel naar kopie.`, `origineel · ${g(p / 100)} = ${kop}`, `origineel = ${kop} / ${g(p / 100)} ≈ ${n(org)} cm`] };
          } },
          { q: "Een paal van 2 m werpt een schaduw van 3,2 m. Op hetzelfde moment werpt een boom een schaduw van 12 m. Hoe hoog is de boom?", antwoord: 7.5, eenheid: "m", tol: 0.01, hint: "De zonnestralen lopen evenwijdig: paal en boom met hun schaduw vormen gelijkvormige driehoeken.", stappen: ["Factor van paal naar boom: 12 / 3,2 = 3,75", "Hoogte boom = 2 · 3,75 = 7,5 m"] },
          { q: "In △ABC is AB = 15, AC = 10 en BC = 12. Punt D ligt op AC met CD = 4 en punt E ligt op BC zo dat ∠CDE = ∠B. Bereken EB in 2 decimalen.", antwoord: 8.67, tol: 0.006, fig: "h91scheef", hint: "∠C is gemeen en ∠CDE = ∠B, dus D hoort bij B: △ABC ~ △EDC.", stappen: ["△ABC ~ △EDC: A hoort bij E, B bij D, C bij C.", "CD hoort bij CB: factor = 4 / 12 = 1/3", "CE hoort bij CA: CE = 10 · 1/3 ≈ 3,333", "EB = 12 − 3,333 ≈ 8,67"] }
        ],
        oefen: [
          { type: "koppel", q: "Gegeven is △PQR ~ △KLM. Koppel wat bij elkaar hoort.", paren: [["PQ", "KL"], ["QR", "LM"], ["PR", "KM"], ["∠P", "∠K"], ["∠R", "∠M"]], u: "Lees de letters op volgorde: P–K, Q–L, R–M." },
          { type: "invul", q: "Vul aan voor de snavelfiguur met DE // AB.", tekst: "∠C hoort bij {beide} driehoeken en ∠CDE = ∠CAB zijn {F-hoeken}. Dus △CDE ~ △{CAB}. In de tabel zet je onder CD de hele zijde {CA}.", extra: ["Z-hoeken", "DA", "ABC"], u: "Bij een snavel heb je F-hoeken; bij een zandloper Z-hoeken. De volgorde van de letters moet kloppen: D hoort bij A." },
          { type: "volgorde", q: "Zet de aanpak bij een gelijkvormigheidsopgave op volgorde.", items: ["Zoek twee paar gelijke hoeken (gemeen, F, Z of overstaand)", "Schrijf de gelijkvormigheid op met de letters in de goede volgorde", "Zet de overeenkomstige zijden in een verhoudingstabel", "Bereken de factor in een kolom waar beide lengtes bekend zijn", "Vermenigvuldig of deel om de gevraagde zijde te vinden"], u: "De letters goed zetten voorkomt dat je verkeerde zijden aan elkaar koppelt." }
        ],
        open: [
          { q: "In △ABC ligt D op AC en E op BC met DE // AB. Leg uit waarom △CDE ~ △CAB.", a: "∠C komt in beide driehoeken voor. Omdat DE evenwijdig is aan AB, zijn ∠CDE en ∠CAB F-hoeken en dus gelijk (net als ∠CED en ∠CBA). Twee paar gelijke hoeken is genoeg, dus de driehoeken zijn gelijkvormig, met D bij A en E bij B.", punten: ["∠C gemeen", "F-hoeken door DE // AB", "twee paar gelijke hoeken is genoeg"] }
        ],
        widgets: ["h9vergroot"]
      },

      // =================================================================================== 9.2
      {
        id: "h9-2", nr: "9.2", titel: "Sinusregel",
        kern: [
          "In elke driehoek, ook zonder rechte hoek, geldt de [[sinusregel]].",
          { formule: "a / sin(α) = b / sin(β) = c / sin(γ)" },
          "Afspraak: zijde a ligt tegenover hoekpunt A (met hoek α), b tegenover B (β) en c tegenover C (γ).",
          { fig: "h92abc", bij: "Een kleine letter ligt steeds tegenover de hoofdletter: a = BC, b = AC, c = AB." },
          { kop: "Waarom klopt dit?" },
          { voorbeeld: { titel: "Afleiding met de hoogtelijn", stappen: [
            "Teken de hoogtelijn CD = h. Die verdeelt △ABC in twee rechthoekige driehoeken.",
            "In △ADC: sin(α) = h / b, dus h = b · sin(α).",
            "In △BDC: sin(β) = h / a, dus h = a · sin(β).",
            "Dus b · sin(α) = a · sin(β). Deel beide kanten door sin(α) · sin(β): a / sin(α) = b / sin(β).",
            "Met de hoogtelijn uit A vind je op dezelfde manier b / sin(β) = c / sin(γ)."
          ] } },
          { fig: "h92hoogte", bij: "De hoogtelijn h hoort bij beide rechthoekige driehoeken: daardoor kun je de twee uitdrukkingen gelijkstellen." },
          { kop: "Wanneer gebruik je de sinusregel?" },
          "Je hebt een [[tegenoverliggend paar]] nodig: een zijde én de hoek die er tegenover ligt. Daarnaast heb je nog één gegeven nodig: een hoek of een zijde.",
          { voorbeeld: { titel: "Een zijde berekenen", stappen: [
            "In △ABC is α = 50°, β = 70° en a = 8. Bereken b in 2 decimalen.",
            "a en α vormen een tegenoverliggend paar, en b ligt tegenover β.",
            "b / sin(70°) = 8 / sin(50°)",
            "b = 8 · sin(70°) / sin(50°) ≈ 9,81"
          ] } },
          { fig: "h92vbl", bij: "De driehoek uit het voorbeeld." },
          { voorbeeld: { titel: "Een hoek berekenen", stappen: [
            "In △PQR is ∠P = 40°, QR = 9 en PR = 7. Bereken ∠Q in 1 decimaal.",
            "QR ligt tegenover P en PR tegenover Q.",
            "sin(∠Q) / 7 = sin(40°) / 9, dus sin(∠Q) = 7 · sin(40°) / 9 ≈ 0,49995",
            "∠Q = sin^{-1}(0,49995) ≈ 30,0°"
          ] } },
          { let: "sin^{-1} geeft altijd een hoek onder 90°. Maar sin(30°) = sin(150°). Kan de gezochte hoek stomp zijn, dan is 180° min je uitkomst ook een kandidaat. Ligt de hoek tegenover een kortere zijde dan het bekende paar, dan is hij zeker scherp." },
          { let: "Ken je alleen drie zijden, of twee zijden met de hoek ertussen, dan heb je geen tegenoverliggend paar en werkt de sinusregel niet. Dan gebruik je de cosinusregel (9.3)." },
          { tip: "Zet de onbekende linksboven in de breuk: b / sin(70°) = 8 / sin(50°). Dan hoef je alleen nog met sin(70°) te vermenigvuldigen." },
          { widget: "h9driehoek" }
        ],
        begrippen: [
          ["Sinusregel", "In elke driehoek: a / sin(α) = b / sin(β) = c / sin(γ)."],
          ["Zijde a", "De zijde tegenover hoekpunt A en hoek α (dus a = BC)."],
          ["Tegenoverliggend paar", "Een zijde en de hoek die er tegenover ligt; nodig voor de sinusregel."],
          ["Hoogtelijn", "Lijnstuk vanuit een hoekpunt loodrecht op de overstaande zijde (of het verlengde daarvan)."],
          ["Scherpe hoek", "Een hoek kleiner dan 90°."],
          ["Stompe hoek", "Een hoek tussen 90° en 180°."],
          ["sin(α) = sin(180° − α)", "Een hoek en zijn aanvulling tot 180° hebben dezelfde sinus; daarom geeft sin^{-1} soms niet de enige mogelijkheid."],
          ["Ingesloten hoek", "De hoek tussen twee gegeven zijden; ligt níet tegenover een van die zijden."],
          ["Kruislings vermenigvuldigen", "Uit p / q = r / s volgt p · s = q · r; handig om de onbekende vrij te maken."],
          ["Hoekensom", "Ken je twee hoeken, dan is de derde 180° min die twee."]
        ],
        vragen: [
          { q: "Welke formule is de sinusregel?", a: ["a / sin(α) = b / sin(β)", "a / sin(β) = b / sin(α)", "a · sin(α) = b · sin(β)", "a^{2} = b^{2} + c^{2} − 2bc · cos(α)"], u: "Elke zijde wordt gedeeld door de sinus van de hoek die er tegenover ligt. De laatste is de cosinusregel." },
          { q: "In △ABC ligt zijde b tegenover ...", a: ["hoek B", "hoek A", "hoek C", "zijde a"], u: "Kleine letter tegenover de hoofdletter: b = AC ligt tegenover B." },
          { q: "Wanneer kun je de sinusregel gebruiken?", a: ["Zijde + overstaande hoek en nog iets", "Alleen als je drie zijden kent", "Twee zijden en de ingesloten hoek", "Alleen in een rechthoekige driehoek"], u: "Je hebt een tegenoverliggend paar nodig plus één extra gegeven. Bij drie zijden of zijde-hoek-zijde gebruik je de cosinusregel." },
          { q: "In de figuur is ∠A = 40°, ∠B = 75° en BC = 6. Hoe lang is AC (2 decimalen)?", fig: "h92q4", a: ["9,02", "3,99", "11,25", "8,46"], u: "AC / sin(75°) = 6 / sin(40°), dus AC = 6 · sin(75°) / sin(40°) ≈ 9,02. 3,99 is de breuk omgedraaid, 11,25 is 6 · 75/40 zonder sinus en 8,46 gebruikt ∠C = 65°." },
          { q: "In △ABC ken je ∠A = 50°, ∠B = 60° en c = 10. Wat doe je eerst?", a: ["∠C berekenen met de hoekensom", "Pythagoras toepassen", "De cosinusregel gebruiken", "sin^{-1}(10) uitrekenen"], u: "c ligt tegenover ∠C. Met ∠C = 70° heb je een tegenoverliggend paar en kun je de sinusregel gebruiken." },
          { q: "Hoogtelijn CD = h staat loodrecht op AB. Wat geldt in △ADC?", a: ["h = b · sin(α)", "h = a · sin(α)", "h = b · cos(α)", "h = b / sin(α)"], u: "In △ADC is AC = b de schuine zijde en h overstaand bij α: sin(α) = h / b." },
          { q: "Bij welke driehoek kun je ∠C direct met de sinusregel berekenen?", a: ["BC = 9, AB = 7, ∠A = 50°", "AB = 8, AC = 6, ∠A = 56°", "AB = 8, BC = 5, AC = 7", "AB = 8, BC = 6, ∠B = 56°"], u: "Alleen bij de eerste ken je een paar: BC ligt tegenover ∠A. AB ligt tegenover ∠C, dus sin(∠C) = 7 · sin(50°) / 9. De andere drie zijn zijde-hoek-zijde of drie zijden: cosinusregel." },
          { q: "Je weet dat sin(∠Q) = 0,8 en dat ∠Q stomp is. Hoe groot is ∠Q (1 decimaal)?", a: ["126,9°", "53,1°", "143,1°", "36,9°"], u: "sin^{-1}(0,8) ≈ 53,1°, maar die is scherp. De stompe hoek met dezelfde sinus is 180° − 53,1° = 126,9°. 143,1° hoort bij cos^{-1}(0,8)." },
          { q: "Waarom is a / sin(α) even groot als b / sin(β)?", a: ["Omdat h = b · sin(α) = a · sin(β)", "Omdat a = b in elke driehoek", "Omdat sin(α) + sin(β) = 1", "Omdat α + β + γ = 180°"], u: "De hoogtelijn h kun je op twee manieren schrijven. Gelijkstellen en delen geeft de sinusregel." },
          { q: "In de figuur is ∠A = 70°, BC = 10 en AB = 8. Hoe groot is ∠C (1 decimaal)?", fig: "h92q10", a: ["48,7°", "131,3°", "56,0°", "61,3°"], u: "sin(∠C) = 8 · sin(70°) / 10 ≈ 0,752, dus ∠C ≈ 48,7°. 131,3° kan niet: samen met 70° is dat meer dan 180°. 61,3° is ∠B." }
        ],
        reken: [
          { q: "In △KLM is ∠K = 35°, ∠L = 110° en LM = 5. Bereken KM in 2 decimalen.", antwoord: 8.19, tol: 0.006, hint: "LM ligt tegenover ∠K, KM ligt tegenover ∠L.", stappen: ["LM = 5 en ∠K = 35° vormen een paar; KM ligt tegenover ∠L.", "KM / sin(110°) = 5 / sin(35°)", "KM = 5 · sin(110°) / sin(35°) ≈ 8,19"] },
          { q: "In △ABC is a = 12, α = 80° en b = 9. Bereken β in 1 decimaal.", antwoord: 47.6, eenheid: "°", tol: 0.06, hint: "sin(β) / b = sin(α) / a", stappen: ["sin(β) / 9 = sin(80°) / 12", "sin(β) = 9 · sin(80°) / 12 ≈ 0,7386", "β = sin^{-1}(0,7386) ≈ 47,6° (stomp kan niet: b < a, dus β < α)"] },
          { gen: (R) => {
            const al = R.int(25, 80), be = R.int(25, 150 - al), a = R.int(4, 15), b = (a * sin(be)) / sin(al);
            return { q: `In △ABC is ∠A = ${al}°, ∠B = ${be}° en BC = ${a}. Bereken AC in 2 decimalen.`, antwoord: R.rond(b, 2), tol: 0.006,
              stappen: [`BC = a ligt tegenover ∠A; AC = b ligt tegenover ∠B.`, `AC / sin(${be}°) = ${a} / sin(${al}°)`, `AC = ${a} · sin(${be}°) / sin(${al}°) ≈ ${n(b)}`] };
          } },
          { gen: (R) => {
            const al = R.int(25, 80), be = R.int(25, 150 - al), ga = 180 - al - be, c = R.int(5, 20), a = (c * sin(al)) / sin(ga);
            return { q: `In △ABC is ∠A = ${al}°, ∠B = ${be}° en AB = ${c}. Bereken BC in 2 decimalen.`, antwoord: R.rond(a, 2), tol: 0.006,
              stappen: [`AB ligt tegenover ∠C, dus eerst ∠C: 180° − ${al}° − ${be}° = ${ga}°.`, `BC / sin(${al}°) = ${c} / sin(${ga}°)`, `BC = ${c} · sin(${al}°) / sin(${ga}°) ≈ ${n(a)}`] };
          } },
          { gen: (R) => {
            const al = R.int(30, 110), a = R.int(8, 16), b = R.int(3, a - 1), sb = (b * sin(al)) / a, be = asin(sb);
            return { q: `In △PQR is ∠P = ${al}°, QR = ${a} en PR = ${b}. Bereken ∠Q in 1 decimaal.`, antwoord: R.rond(be, 1), eenheid: "°", tol: 0.06,
              stappen: [`QR ligt tegenover ∠P en PR tegenover ∠Q.`, `sin(∠Q) / ${b} = sin(${al}°) / ${a}`, `sin(∠Q) = ${b} · sin(${al}°) / ${a} ≈ ${n(sb, 4)}`, `∠Q = sin^{-1}(${n(sb, 4)}) ≈ ${n(be, 1)}° (PR < QR, dus ∠Q is kleiner dan ∠P en scherp)`] };
          } },
          { gen: (R) => {
            const ab = R.kies([200, 250, 300, 400, 500, 600]), al = R.int(35, 80), be = R.int(35, 80), ga = 180 - al - be, ac = (ab * sin(be)) / sin(ga);
            return { q: `Twee waarnemers staan in A en B, ${ab} m uit elkaar. Ze zien een luchtballon C. Gemeten wordt ∠CAB = ${al}° en ∠CBA = ${be}°. Bereken de afstand AC in hele meters.`, antwoord: Math.round(ac), eenheid: "m", tol: 0.51,
              stappen: [`∠ACB = 180° − ${al}° − ${be}° = ${ga}°`, `AB ligt tegenover ∠C, AC ligt tegenover ∠B.`, `AC / sin(${be}°) = ${ab} / sin(${ga}°)`, `AC = ${ab} · sin(${be}°) / sin(${ga}°) ≈ ${n(ac, 1)}, dus ${Math.round(ac)} m`] };
          } },
          { q: "Op een gebouw staat een vlaggenmast van 8 m. Vanaf punt P op straat zie je de voet van de mast onder een hoek van 30° met de grond en de top onder 36°. Bereken de hoogte van het gebouw in 1 decimaal.", antwoord: 31.0, eenheid: "m", tol: 0.06, fig: "h92vlag", hint: "Kijk naar △PFT met F de voet en T de top van de mast. Welke hoeken ken je daarin?", stappen: ["In △PFT is ∠FPT = 36° − 30° = 6°.", "De mast staat verticaal, dus ∠PTF = 90° − 36° = 54°.", "Sinusregel: PF / sin(54°) = 8 / sin(6°), dus PF ≈ 61,92 m.", "Hoogte gebouw = PF · sin(30°) ≈ 30,96, afgerond 31,0 m."] },
          { gen: (R) => {
            const al = R.int(25, 50), a = R.int(5, 10), b = R.int(a + 1, a + 6), sb = (b * sin(al)) / a;
            if (sb >= 0.97) return { q: `In △ABC is ∠A = 30°, BC = 6, AC = 9 en ∠B is stomp. Bereken ∠B in 1 decimaal.`, antwoord: 131.4, eenheid: "°", tol: 0.06,
              stappen: ["sin(∠B) / 9 = sin(30°) / 6", "sin(∠B) = 9 · 0,5 / 6 = 0,75", "sin^{-1}(0,75) ≈ 48,6°, maar ∠B is stomp.", "∠B = 180° − 48,6° ≈ 131,4°"] };
            const b0 = asin(sb);
            return { q: `In △ABC is ∠A = ${al}°, BC = ${a}, AC = ${b} en ∠B is stomp. Bereken ∠B in 1 decimaal.`, antwoord: R.rond(180 - b0, 1), eenheid: "°", tol: 0.06,
              stappen: [`sin(∠B) / ${b} = sin(${al}°) / ${a}`, `sin(∠B) = ${b} · sin(${al}°) / ${a} ≈ ${n(sb, 4)}`, `sin^{-1}(${n(sb, 4)}) ≈ ${n(b0, 1)}°, maar ∠B is stomp.`, `∠B = 180° − ${n(b0, 1)}° ≈ ${n(180 - b0, 1)}°`] };
          } }
        ],
        oefen: [
          { type: "sorteer", q: "Kun je met deze gegevens in △ABC direct de sinusregel gebruiken?", groepen: ["Ja, sinusregel", "Nee, iets anders"], items: [["∠A, ∠B en BC", 0], ["a, α en b", 0], ["∠B, ∠C en AB", 0], ["a, b en c", 1], ["b, c en α", 1], ["AB, BC en ∠B", 1]], u: "Ja als er een zijde met de overstaande hoek bekend is (of na de hoekensom). ∠B en ∠C geven ∠A, en AB = c ligt tegenover ∠C. Bij zijde-hoek-zijde en drie zijden: cosinusregel." },
          { type: "volgorde", q: "Zet de stappen op volgorde om met de sinusregel een hoek te berekenen.", items: ["Zoek het bekende tegenoverliggende paar", "Zet de zijde tegenover de gezochte hoek erbij", "Schrijf sin(gezocht) / zijde = sin(bekend) / zijde", "Maak sin(gezocht) vrij en reken het uit", "Gebruik sin^{-1} en controleer of de hoek stomp kan zijn"], u: "De laatste controle voorkomt dat je een stompe hoek mist." },
          { type: "invul", q: "Vul de afleiding aan (hoogtelijn CD = h).", tekst: "In △ADC is h = {b} · sin(α). In △BDC is h = {a} · sin(β). Dus b · sin(α) = a · sin(β), en na delen: a / sin(α) = b / {sin(β)}.", extra: ["c", "cos(β)", "sin(γ)"], u: "Beide rechthoekige driehoeken hebben de hoogtelijn als overstaande zijde." }
        ],
        open: [
          { q: "Leid de sinusregel a / sin(α) = b / sin(β) af met behulp van de hoogtelijn uit C.", a: "Teken hoogtelijn CD = h op AB. In de rechthoekige △ADC geldt sin(α) = h / b, dus h = b · sin(α). In de rechthoekige △BDC geldt sin(β) = h / a, dus h = a · sin(β). Beide zijn h, dus b · sin(α) = a · sin(β). Delen door sin(α) · sin(β) geeft a / sin(α) = b / sin(β).", punten: ["hoogtelijn verdeelt in twee rechthoekige driehoeken", "h = b · sin(α) en h = a · sin(β)", "gelijkstellen en delen"] },
          { q: "In △ABC ken je ∠A = 30°, BC = 6 en AC = 9. Leg uit waarom er twee driehoeken mogelijk zijn en bereken beide waarden van ∠B.", a: "sin(∠B) = 9 · sin(30°) / 6 = 0,75. Dat geeft ∠B ≈ 48,6° of ∠B ≈ 180° − 48,6° = 131,4°. Beide kunnen: 30° + 131,4° = 161,4° is nog kleiner dan 180°, dus er blijft een positieve ∠C over. BC = 6 is korter dan AC = 9, dus B kan aan twee kanten op de lijn liggen.", punten: ["sin(∠B) = 0,75", "48,6° en 131,4°", "controle met de hoekensom: beide kleiner dan 180°"] }
        ],
        widgets: ["h9driehoek"]
      },

      // =================================================================================== 9.3
      {
        id: "h9-3", nr: "9.3", titel: "Cosinusregel",
        kern: [
          "Ken je geen tegenoverliggend paar, dan gebruik je de [[cosinusregel]]. Er zijn drie vormen, één voor elke zijde.",
          { formule: "a^{2} = b^{2} + c^{2} − 2bc · cos(α)\nb^{2} = a^{2} + c^{2} − 2ac · cos(β)\nc^{2} = a^{2} + b^{2} − 2ab · cos(γ)" },
          "Links staat het kwadraat van de zijde tegenover de hoek die rechts in de cosinus staat. Die hoek is de [[ingesloten hoek]] van de twee andere zijden.",
          { kop: "Een lengte berekenen (twee zijden en de ingesloten hoek)" },
          { voorbeeld: { titel: "Lengte", stappen: [
            "In △ABC is AC = 7, AB = 9 en ∠A = 48°. Bereken BC in 2 decimalen.",
            "BC = a ligt tegenover ∠A: a^{2} = 7^{2} + 9^{2} − 2 · 7 · 9 · cos(48°)",
            "a^{2} = 130 − 126 · cos(48°) ≈ 130 − 84,31 = 45,69",
            "a = √45,69 ≈ 6,76"
          ] } },
          { fig: "h93sas", bij: "Twee zijden met de hoek ertussen: precies de situatie waarin de sinusregel niets oplevert." },
          { kop: "Een hoek berekenen (drie zijden)" },
          { voorbeeld: { titel: "Hoek", stappen: [
            "In △ABC is BC = 6, AC = 9 en AB = 11. Bereken ∠C in 1 decimaal.",
            "AB = c ligt tegenover ∠C: 11^{2} = 6^{2} + 9^{2} − 2 · 6 · 9 · cos(γ)",
            "121 = 117 − 108 · cos(γ), dus 108 · cos(γ) = −4",
            "cos(γ) = −4 / 108 ≈ −0,0370",
            "γ = cos^{-1}(−0,0370) ≈ 92,1° (negatieve cosinus: stompe hoek)"
          ] } },
          { fig: "h93zzz", bij: "De hoek tegenover de langste zijde is net iets meer dan 90°." },
          { let: "Reken 2bc · cos(α) eerst helemaal uit en trek het daarna af. Een veelgemaakte fout is (b^{2} + c^{2} − 2bc) · cos(α)." },
          { kop: "Pythagoras zit erin" },
          "Is α = 90°, dan is cos(α) = 0 en blijft a^{2} = b^{2} + c^{2} over. De cosinusregel is dus Pythagoras met een correctieterm. Bij een stompe hoek is cos(α) negatief en wordt a juist langer.",
          "Anders dan bij sin^{-1} geeft cos^{-1} vanzelf een stompe hoek als de cosinus negatief is. Bij een hoek uit drie zijden hoef je dus niet te twijfelen.",
          { kop: "sin^{2}(α) + cos^{2}(α) = 1" },
          { fig: "h93eenheid", bij: "Schuine zijde 1: dan is de overstaande zijde sin(α) en de aanliggende cos(α). Pythagoras geeft sin^{2}(α) + cos^{2}(α) = 1^{2}." },
          { tip: "Ken je alle drie de zijden en wil je alle hoeken? Reken eerst de grootste hoek (tegenover de langste zijde) met de cosinusregel. De andere twee zijn dan zeker scherp, en dan mag de sinusregel zonder twijfel." },
          { widget: "h9driehoek" }
        ],
        begrippen: [
          ["Cosinusregel", "a^{2} = b^{2} + c^{2} − 2bc · cos(α); werkt in elke driehoek."],
          ["Ingesloten hoek", "De hoek tussen twee zijden; in de cosinusregel de hoek tegenover de zijde links."],
          ["Zijde-hoek-zijde", "Twee zijden en de ingesloten hoek bekend: met de cosinusregel vind je de derde zijde."],
          ["Zijde-zijde-zijde", "Drie zijden bekend: met de cosinusregel vind je elke hoek."],
          ["cos^{-1}", "Geeft de hoek bij een cosinus; een negatieve cosinus geeft een stompe hoek."],
          ["Correctieterm", "Het stuk −2bc · cos(α): nul bij 90°, positief bij een stompe hoek, negatief bij een scherpe."],
          ["sin^{2}(α) + cos^{2}(α) = 1", "Geldt voor elke hoek; volgt uit Pythagoras in een driehoek met schuine zijde 1."],
          ["Grootste hoek", "Ligt tegenover de langste zijde; reken die met de cosinusregel om twijfel over stomp of scherp te vermijden."],
          ["Kwadraat", "Een getal maal zichzelf; in de cosinusregel staan de zijden in het kwadraat."],
          ["Diagonaal", "Lijnstuk tussen twee niet-naast-elkaar liggende hoekpunten; in een parallellogram vaak te vinden met de cosinusregel."]
        ],
        vragen: [
          { q: "Welke vorm van de cosinusregel is goed?", a: ["c^{2} = a^{2} + b^{2} − 2ab · cos(γ)", "c^{2} = a^{2} + b^{2} − 2ab · cos(α)", "c^{2} = a^{2} + b^{2} + 2ab · cos(γ)", "c = a + b − 2ab · cos(γ)"], u: "Links c^{2}, rechts de hoek tegenover c (dat is γ) met een minteken, en alles in het kwadraat." },
          { q: "Wanneer gebruik je de cosinusregel om een zijde te berekenen?", a: ["Twee zijden met de hoek ertussen", "Twee hoeken en één zijde", "Een zijde en de hoek ertegenover", "Alleen de drie hoeken"], u: "Zijde-hoek-zijde: de bekende hoek ligt tussen de twee bekende zijden. Bij de andere situaties heb je een paar (sinusregel) of is de grootte niet vast." },
          { q: "In de figuur is AC = 5, AB = 8 en ∠A = 60°. Hoe lang is BC?", fig: "h93q3", a: ["7", "9,43", "11,36", "3"], u: "BC^{2} = 25 + 64 − 80 · cos(60°) = 89 − 40 = 49, dus BC = 7. 9,43 = √89 (correctieterm vergeten), 11,36 = √129 (plus in plaats van min)." },
          { q: "Uit de cosinusregel volgt cos(α) = −0,25. Wat betekent dat?", a: ["α is een stompe hoek", "α is negatief", "Zo'n driehoek bestaat niet", "α is kleiner dan 45°"], u: "Een negatieve cosinus hoort bij een hoek tussen 90° en 180°: cos^{-1}(−0,25) ≈ 104,5°." },
          { q: "Je hebt a^{2} = 130 − 126 · cos(48°). Wat is a^{2} (2 decimalen)?", a: ["45,69", "2,68", "214,31", "84,31"], u: "126 · cos(48°) ≈ 84,31, en 130 − 84,31 = 45,69. 2,68 is (130 − 126) · cos(48°): eerst aftrekken is fout." },
          { q: "Een driehoek heeft zijden 6, 9 en 11. Waar ligt de grootste hoek?", a: ["Tegenover de zijde van 11", "Tegenover de zijde van 6", "Tegenover de zijde van 9", "Dat weet je pas na rekenen"], u: "De grootste hoek ligt altijd tegenover de langste zijde." },
          { q: "Een driehoek heeft zijden 4, 5 en 6. Hoe groot is de hoek tegenover de zijde van 6 (1 decimaal)?", a: ["82,8°", "97,2°", "41,4°", "55,8°"], u: "cos = (16 + 25 − 36) / (2 · 4 · 5) = 5/40 = 0,125, dus 82,8°. 41,4° en 55,8° zijn de hoeken tegenover 4 en 5; 97,2° krijg je met een tekenfout." },
          { q: "Wat is sin^{2}(37°) + cos^{2}(37°)?", a: ["1", "1,40", "0", "Dat hangt van de hoek af"], u: "sin^{2}(α) + cos^{2}(α) = 1 voor elke hoek. 1,40 is sin(37°) + cos(37°) zonder kwadraten." },
          { q: "Waarom staat in de formule voor a^{2} juist cos(α)?", a: ["α ligt tussen b en c, tegenover a", "α ligt naast zijde a", "α is altijd de grootste hoek", "Dat is toeval; elke hoek mag"], u: "α is de ingesloten hoek van b en c, en ligt dus tegenover a." },
          { q: "Je kent drie zijden en wilt alle hoeken. Wat is de handigste eerste stap?", a: ["De grootste hoek met de cosinusregel", "De kleinste hoek met de sinusregel", "Een willekeurige hoek met Pythagoras", "Geen: dat kan niet met drie zijden"], u: "De grootste hoek kan stomp zijn; cos^{-1} geeft dat vanzelf goed. Daarna zijn de andere twee scherp." }
        ],
        reken: [
          { q: "In △PQR is PQ = 12, PR = 9 en ∠P = 110°. Bereken QR in 2 decimalen.", antwoord: 17.29, tol: 0.006, hint: "QR ligt tegenover ∠P.", stappen: ["QR^{2} = 12^{2} + 9^{2} − 2 · 12 · 9 · cos(110°)", "QR^{2} = 225 − 216 · cos(110°) ≈ 225 + 73,88 = 298,88", "QR = √298,88 ≈ 17,29"] },
          { q: "Een driehoek heeft zijden 7, 10 en 12. Bereken de grootste hoek in 1 decimaal.", antwoord: 88.0, eenheid: "°", tol: 0.06, hint: "De grootste hoek ligt tegenover 12.", stappen: ["12^{2} = 7^{2} + 10^{2} − 2 · 7 · 10 · cos(γ)", "144 = 149 − 140 · cos(γ), dus cos(γ) = 5 / 140 ≈ 0,0357", "γ = cos^{-1}(0,0357) ≈ 88,0°"] },
          { gen: (R) => {
            const b = R.int(3, 15), c = R.int(3, 15), al = R.int(25, 150), a2 = b * b + c * c - 2 * b * c * cos(al), a = Math.sqrt(a2);
            return { q: `In △ABC is AC = ${b}, AB = ${c} en ∠A = ${al}°. Bereken BC in 2 decimalen.`, antwoord: R.rond(a, 2), tol: 0.006,
              stappen: [`BC ligt tegenover ∠A: BC^{2} = ${b}^{2} + ${c}^{2} − 2 · ${b} · ${c} · cos(${al}°)`, `BC^{2} = ${b * b + c * c} − ${2 * b * c} · cos(${al}°) ≈ ${n(a2)}`, `BC = √${n(a2)} ≈ ${n(a)}`] };
          } },
          { gen: (R) => {
            let a, b, c;
            do { a = R.int(3, 14); b = R.int(3, 14); c = R.int(3, 14); } while (!H.bestaat(a, b, c) || a + b - c < 1 || a + c - b < 1 || b + c - a < 1);
            const cg = (a * a + b * b - c * c) / (2 * a * b), ga = acos(cg);
            return { q: `In △ABC is BC = ${a}, AC = ${b} en AB = ${c}. Bereken ∠C in 1 decimaal.`, antwoord: R.rond(ga, 1), eenheid: "°", tol: 0.06,
              stappen: [`AB ligt tegenover ∠C: ${c}^{2} = ${a}^{2} + ${b}^{2} − 2 · ${a} · ${b} · cos(∠C)`, `${c * c} = ${a * a + b * b} − ${2 * a * b} · cos(∠C)`, `cos(∠C) = ${a * a + b * b - c * c} / ${2 * a * b} ≈ ${n(cg, 4)}`, `∠C = cos^{-1}(${n(cg, 4)}) ≈ ${n(ga, 1)}°`] };
          } },
          { gen: (R) => {
            const p = R.int(5, 25), q = R.int(5, 25), h = R.int(30, 140), d2 = p * p + q * q - 2 * p * q * cos(h), d = Math.sqrt(d2);
            return { q: `Twee schepen vertrekken tegelijk uit een haven. Het ene vaart ${p} km in een rechte lijn, het andere ${q} km. De hoek tussen hun koersen is ${h}°. Hoe ver liggen ze dan uit elkaar? Rond af op 1 decimaal.`, antwoord: R.rond(d, 1), eenheid: "km", tol: 0.06,
              stappen: [`De haven en de twee schepen vormen een driehoek met zijden ${p} en ${q} en ingesloten hoek ${h}°.`, `d^{2} = ${p}^{2} + ${q}^{2} − 2 · ${p} · ${q} · cos(${h}°) ≈ ${n(d2)}`, `d = √${n(d2)} ≈ ${n(d, 1)} km`] };
          } },
          { gen: (R) => {
            let k, l, m;
            do { k = R.int(4, 15); l = R.int(4, 15); m = R.int(4, 15); } while (!H.bestaat(k, l, m) || k + l - m < 1 || k + m - l < 1 || l + m - k < 1);
            const cK = (l * l + m * m - k * k) / (2 * l * m), K = acos(cK);
            return { q: `In △KLM is LM = ${k}, KM = ${l} en KL = ${m}. Bereken ∠K in 1 decimaal.`, antwoord: R.rond(K, 1), eenheid: "°", tol: 0.06,
              stappen: [`LM ligt tegenover ∠K; ∠K ligt tussen KM en KL.`, `${k}^{2} = ${l}^{2} + ${m}^{2} − 2 · ${l} · ${m} · cos(∠K)`, `cos(∠K) = (${l * l} + ${m * m} − ${k * k}) / ${2 * l * m} ≈ ${n(cK, 4)}`, `∠K = cos^{-1}(${n(cK, 4)}) ≈ ${n(K, 1)}°`] };
          } },
          { q: "Een parallellogram ABCD heeft AB = 10, AD = 6 en ∠A = 70°. Bereken de lengte van diagonaal AC in 2 decimalen.", antwoord: 13.31, tol: 0.006, fig: "h93para", hint: "In △ABC is BC = AD = 6 en ∠B = 180° − 70°.", stappen: ["In een parallellogram is ∠B = 180° − 70° = 110° en BC = 6.", "AC^{2} = 10^{2} + 6^{2} − 2 · 10 · 6 · cos(110°) ≈ 136 + 41,04 = 177,04", "AC = √177,04 ≈ 13,31"] },
          { q: "Voor een scherpe hoek α geldt sin(α) = 0,6. Bereken cos(α) exact (zonder sin^{-1}).", antwoord: 0.8, tol: 0.001, hint: "Gebruik sin^{2}(α) + cos^{2}(α) = 1.", stappen: ["cos^{2}(α) = 1 − 0,6^{2} = 1 − 0,36 = 0,64", "α is scherp, dus cos(α) is positief: cos(α) = √0,64 = 0,8"] }
        ],
        oefen: [
          { type: "koppel", q: "Koppel de gegevens aan de regel die je als eerste gebruikt.", paren: [["Drie zijden, hoek gevraagd", "cosinusregel (hoek)"], ["Twee zijden + ingesloten hoek", "cosinusregel (zijde)"], ["Zijde + overstaande hoek + nog een hoek", "sinusregel"], ["Rechthoekig, twee zijden, derde gevraagd", "Pythagoras"]], u: "Kijk of er een tegenoverliggend paar is en of er een rechte hoek is." },
          { type: "invul", q: "Vul de cosinusregel voor zijde b aan.", tekst: "b^{2} = {a^{2}} + c^{2} − 2 · a · {c} · cos({β})", extra: ["b^{2}", "α", "γ", "b"], u: "Links b^{2}, rechts de twee andere zijden en de hoek tegenover b: β." },
          { type: "volgorde", q: "Zet de stappen op volgorde om met drie zijden een hoek te berekenen.", items: ["Zoek de zijde tegenover de gezochte hoek", "Vul de cosinusregel in met die zijde links", "Werk de kwadraten uit", "Maak cos(hoek) vrij", "Gebruik cos^{-1}"], u: "De zijde tegenover de gezochte hoek staat links in de formule." }
        ],
        open: [
          { q: "Laat zien dat de cosinusregel overgaat in de stelling van Pythagoras als α = 90°. Wat betekent het voor a als α groter is dan 90°?", a: "Bij α = 90° is cos(α) = 0, dus 2bc · cos(α) = 0 en blijft a^{2} = b^{2} + c^{2} over: Pythagoras. Bij een stompe hoek is cos(α) negatief; dan trek je een negatief getal af, dus a^{2} wordt groter dan b^{2} + c^{2} en a is langer dan bij een rechte hoek.", punten: ["cos(90°) = 0", "a^{2} = b^{2} + c^{2} blijft over", "stomp: cos negatief, a langer"] }
        ],
        widgets: ["h9driehoek"]
      },

      // =================================================================================== 9.4
      {
        id: "h9-4", nr: "9.4", titel: "Meetkunde in een rooster",
        kern: [
          "Punten in een rooster geef je aan met coördinaten (x, y). De verschillen Δx en Δy vormen de rechthoekszijden van een rechthoekige driehoek, dus kun je Pythagoras gebruiken.",
          { formule: "AB = √((x_{B} − x_{A})^{2} + (y_{B} − y_{A})^{2})" },
          { fig: "h94afstand", bij: "Van A(1, 1) naar B(5, 4): Δx = 4 en Δy = 3, dus AB = √(16 + 9) = 5." },
          "De hoek die AB maakt met een horizontale lijn vind je met tan: tan(hoek) = Δy / Δx.",
          "Het midden M van AB vind je door de coördinaten te middelen: M = ((x_{A} + x_{B}) / 2, (y_{A} + y_{B}) / 2).",
          { voorbeeld: { titel: "Afstand en hellingshoek", stappen: [
            "Gegeven A(−2, 1) en B(4, 5). Bereken AB in 2 decimalen en de hoek met de horizontaal in 1 decimaal.",
            "Δx = 4 − (−2) = 6 en Δy = 5 − 1 = 4.",
            "AB = √(6^{2} + 4^{2}) = √52 ≈ 7,21",
            "tan(hoek) = 4 / 6, dus hoek = tan^{-1}(4/6) ≈ 33,7°"
          ] } },
          { kop: "Een hoek in een roosterdriehoek" },
          "Je hebt twee routes: (1) bereken met Pythagoras alle drie de zijden en gebruik daarna de cosinusregel; (2) splits de hoek met een horizontale of verticale hulplijn in stukken die je met tan uitrekent.",
          { voorbeeld: { titel: "∠A in △ABC met A(0, 0), B(6, 2) en C(2, 5)", stappen: [
            "Route 2: AB maakt met de x-as een hoek tan^{-1}(2/6) ≈ 18,43°; AC maakt tan^{-1}(5/2) ≈ 68,20°.",
            "∠A = 68,20° − 18,43° ≈ 49,8°.",
            "Controle met route 1: AB = √40, AC = √29, BC = √(4^{2} + 3^{2}) = 5.",
            "cos(∠A) = (40 + 29 − 25) / (2 · √40 · √29) ≈ 0,6459, dus ∠A ≈ 49,8°."
          ] } },
          { fig: "h94hoek", bij: "De driehoek uit het voorbeeld, met de omsluitende rechthoek gestippeld." },
          { kop: "Oppervlakte en afstand tot een lijn" },
          "Oppervlakte van een roosterdriehoek: teken er een rechthoek omheen en trek de rechthoekige driehoeken in de hoeken ervan af. Hier: 6 · 5 − 6 − 6 − 5 = 13.",
          "De [[afstand van een punt tot een lijn]] is de lengte van de loodlijn, de kortste verbinding. Ken je de oppervlakte, dan volgt die afstand uit oppervlakte = ½ · basis · hoogte. Afstand van C tot lijn AB: 2 · 13 / √40 ≈ 4,11.",
          { let: "Een schuin lijnstuk kun je niet in hokjes tellen: het lijnstuk van (0, 0) naar (3, 3) is niet 3 maar √18 ≈ 4,24 lang." },
          { tip: "Teken bij elk schuin lijnstuk het kleine trapje van Δx en Δy. Dan zie je meteen welke zijde overstaand en welke aanliggend is." },
          { widget: "h9rooster" }
        ],
        begrippen: [
          ["Coördinaten", "Het getallenpaar (x, y) dat de plaats van een punt in een rooster aangeeft."],
          ["Δx en Δy", "Het horizontale en het verticale verschil tussen twee punten."],
          ["Afstand tussen twee punten", "√(Δx^{2} + Δy^{2}): Pythagoras met Δx en Δy als rechthoekszijden."],
          ["Hellingshoek", "De hoek tussen een lijnstuk en de horizontaal: tan(hoek) = Δy / Δx."],
          ["Midden van een lijnstuk", "Het punt met de gemiddelde x- en y-coördinaat van de eindpunten."],
          ["Loodlijn", "Lijn die een andere lijn onder 90° snijdt."],
          ["Afstand van een punt tot een lijn", "De lengte van het loodlijnstuk van het punt naar de lijn."],
          ["Omsluitende rechthoek", "Rechthoek langs de roosterlijnen om een figuur heen; handig om een oppervlakte te berekenen."],
          ["Oppervlakte driehoek", "½ · basis · hoogte, waarbij de hoogte loodrecht op de basis staat."],
          ["Hulplijn", "Extra lijn (vaak horizontaal of verticaal) waardoor rechthoekige driehoeken ontstaan."]
        ],
        vragen: [
          { q: "Hoe groot is de afstand tussen (1, 2) en (4, 6)?", a: ["5", "7", "√7", "25"], u: "Δx = 3 en Δy = 4, dus √(9 + 16) = 5. Bij 7 tel je Δx en Δy op; 25 is het kwadraat." },
          { q: "Hoe groot is de afstand tussen (−1, 3) en (3, −1) in 2 decimalen?", a: ["5,66", "4,00", "8,00", "2,83"], u: "Δx = 4 en Δy = −4; (−4)^{2} = 16, dus √32 ≈ 5,66. Een min verdwijnt door het kwadraat." },
          { q: "A = (0, 0) en B = (5, 2). Welke hoek maakt AB met de horizontaal (1 decimaal)?", a: ["21,8°", "68,2°", "23,6°", "0,38°"], u: "tan(hoek) = 2/5, dus hoek ≈ 21,8°. 68,2° is de hoek met de verticaal, 23,6° = sin^{-1}(2/5) en 0,38 krijg je op radialen." },
          { q: "Wat is het midden van het lijnstuk van (2, 7) naar (8, 1)?", a: ["(5, 4)", "(6, −6)", "(3, 3)", "(10, 8)"], u: "Middel de coördinaten: ((2 + 8)/2, (7 + 1)/2) = (5, 4). (6, −6) is het verschil, (10, 8) de som." },
          { q: "Hoe groot is de oppervlakte van de driehoek met hoekpunten (0, 0), (4, 0) en (0, 3)?", a: ["6", "12", "7", "5"], u: "Rechthoekig met rechthoekszijden 4 en 3: ½ · 4 · 3 = 6. 12 is de omsluitende rechthoek, 5 is de schuine zijde." },
          { q: "Wat bedoelen we met de afstand van een punt tot een lijn?", a: ["De lengte van de loodlijn naar de lijn", "De afstand tot het dichtstbijzijnde roosterpunt", "Het horizontale verschil met de lijn", "De afstand tot het beginpunt van de lijn"], u: "Het is de kortste afstand, en die meet je loodrecht op de lijn." },
          { q: "Hoe groot is de oppervlakte van △ABC met A(0, 0), B(6, 2) en C(2, 5)?", fig: "h94hoek", a: ["13", "30", "17", "15"], u: "Rechthoek 6 · 5 = 30, min de driehoeken 6, 6 en 5: 30 − 17 = 13. 15 is de helft van de rechthoek, maar dat geldt hier niet." },
          { q: "De oppervlakte van △ABC is 13 en AB = √40. Wat is de afstand van C tot lijn AB (2 decimalen)?", a: ["4,11", "2,06", "5,00", "3,61"], u: "13 = ½ · √40 · h, dus h = 26 / √40 ≈ 4,11. 2,06 = 13 / √40: dan vergeet je de ½." },
          { q: "Je zoekt ∠A in een driehoek op een rooster en kent nog geen enkele hoek. Welke aanpak werkt niet direct?", a: ["De sinusregel", "Drie zijden plus de cosinusregel", "De hoek splitsen in tan-hoeken", "Hulplijnen en sos-cas-toa"], u: "Voor de sinusregel heb je een tegenoverliggend paar nodig, dus al een hoek. De andere drie werken met alleen coördinaten." },
          { q: "Hoe lang is het lijnstuk van (0, 0) naar (3, 3) in 2 decimalen?", a: ["4,24", "3,00", "6,00", "9,00"], u: "√(3^{2} + 3^{2}) = √18 ≈ 4,24. Hokjes tellen langs de schuine lijn geeft 3, maar een schuin hokje is langer dan 1." }
        ],
        reken: [
          { gen: (R) => {
            const xa = R.int(-5, 5), ya = R.int(-5, 5); let xb, yb;
            do { xb = R.int(-5, 7); yb = R.int(-5, 7); } while (xb === xa || yb === ya);
            const dx = xb - xa, dy = yb - ya, d = Math.sqrt(dx * dx + dy * dy);
            return { q: `Bereken de afstand tussen A(${xa}, ${ya}) en B(${xb}, ${yb}) in 2 decimalen.`, antwoord: R.rond(d, 2), tol: 0.006,
              stappen: [`Δx = ${xb} − ${xa < 0 ? "(" + xa + ")" : xa} = ${dx} en Δy = ${yb} − ${ya < 0 ? "(" + ya + ")" : ya} = ${dy}`.replace(/-/g, "−"), `AB = √(${dx * dx} + ${dy * dy}) = √${dx * dx + dy * dy}`, `AB ≈ ${n(d)}`] };
          } },
          { gen: (R) => {
            const dx = R.int(1, 9), dy = R.int(1, 9), xa = R.int(-3, 3), ya = R.int(-3, 3), hk = atan(dy / dx);
            return { q: `Bereken de hoek die lijnstuk AB met de horizontaal maakt, met A(${xa}, ${ya}) en B(${xa + dx}, ${ya + dy}). Rond af op 1 decimaal.`.replace(/-/g, "−"), antwoord: R.rond(hk, 1), eenheid: "°", tol: 0.06,
              stappen: [`Δx = ${dx} en Δy = ${dy}`, `tan(hoek) = Δy / Δx = ${dy}/${dx}`, `hoek = tan^{-1}(${dy}/${dx}) ≈ ${n(hk, 1)}°`] };
          } },
          { gen: (R) => {
            const p = R.int(3, 8), s = R.int(3, 8), q = R.int(0, s - 1), r = R.int(0, p - 1), ox = R.int(-2, 3), oy = R.int(-2, 3);
            const t1 = (p * q) / 2, t2 = ((p - r) * (s - q)) / 2, t3 = (r * s) / 2, opp = p * s - t1 - t2 - t3;
            const P = (x, y) => `(${x + ox}, ${y + oy})`.replace(/-/g, "−");
            return { q: `Bereken de oppervlakte van △ABC met A${P(0, 0)}, B${P(p, q)} en C${P(r, s)}.`, antwoord: opp, tol: 0.01,
              stappen: [`Omsluitende rechthoek: ${p} bij ${s}, oppervlakte ${p * s}.`, `Driehoeken in de hoeken: ½ · ${p} · ${q} = ${g(t1)}, ½ · ${p - r} · ${s - q} = ${g(t2)} en ½ · ${r} · ${s} = ${g(t3)}.`, `Oppervlakte = ${p * s} − ${g(t1)} − ${g(t2)} − ${g(t3)} = ${g(opp)}`] };
          } },
          { gen: (R) => {
            let p, q, r, s;
            do { p = R.int(3, 8); q = R.int(0, 4); r = R.int(0, 5); s = R.int(3, 8); } while (q >= s || r >= p || q * r === p * s);
            const hb = atan(q / p), hc = r === 0 ? 90 : atan(s / r), hA = hc - hb;
            return { q: `Gegeven is △ABC met A(0, 0), B(${p}, ${q}) en C(${r}, ${s}). Bereken ∠A in 1 decimaal.`, antwoord: R.rond(hA, 1), eenheid: "°", tol: 0.06,
              stappen: [`Hoek van AB met de x-as: tan^{-1}(${q}/${p}) ≈ ${n(hb, 2)}°`, r === 0 ? `AC ligt op de y-as: 90° met de x-as.` : `Hoek van AC met de x-as: tan^{-1}(${s}/${r}) ≈ ${n(hc, 2)}°`, `∠A = ${n(hc, 2)}° − ${n(hb, 2)}° ≈ ${n(hA, 1)}°`] };
          } },
          { gen: (R) => {
            let p, q, r, s;
            do { p = R.int(3, 8); q = R.int(0, 4); r = R.int(0, 6); s = R.int(3, 8); } while (q >= s || r > p);
            const opp = p * s - (p * q) / 2 - ((p - r) * (s - q)) / 2 - (r * s) / 2, ab = Math.sqrt(p * p + q * q), h = (2 * opp) / ab;
            return { q: `Gegeven is △ABC met A(0, 0), B(${p}, ${q}) en C(${r}, ${s}). De oppervlakte is ${g(opp)}. Bereken de afstand van C tot lijn AB in 2 decimalen.`, antwoord: R.rond(h, 2), tol: 0.006,
              stappen: [`AB = √(${p}^{2} + ${q}^{2}) = √${p * p + q * q} ≈ ${n(ab, 3)}`, `Oppervlakte = ½ · AB · h, dus ${g(opp)} = ½ · ${n(ab, 3)} · h`, `h = 2 · ${g(opp)} / ${n(ab, 3)} ≈ ${n(h)}`] };
          } },
          { q: "Gegeven is △ABC met A(1, 2), B(7, 4) en C(3, 8). Bereken ∠B in 1 decimaal.", antwoord: 63.4, eenheid: "°", tol: 0.06, hint: "Bereken eerst de drie zijden met Pythagoras.", stappen: ["AB = √(6^{2} + 2^{2}) = √40, BC = √(4^{2} + 4^{2}) = √32, AC = √(2^{2} + 6^{2}) = √40", "AC ligt tegenover ∠B: 40 = 40 + 32 − 2 · √40 · √32 · cos(∠B)", "cos(∠B) = 32 / (2 · √40 · √32) ≈ 0,4472", "∠B = cos^{-1}(0,4472) ≈ 63,4°"] },
          { q: "Bereken de omtrek van de driehoek met hoekpunten (0, 0), (8, 0) en (3, 4) in 2 decimalen.", antwoord: 19.40, tol: 0.006, hint: "Bereken elke zijde apart.", stappen: ["Zijde 1: van (0, 0) naar (8, 0) is 8.", "Zijde 2: van (0, 0) naar (3, 4) is √(9 + 16) = 5.", "Zijde 3: van (8, 0) naar (3, 4) is √(25 + 16) = √41 ≈ 6,403.", "Omtrek ≈ 8 + 5 + 6,403 ≈ 19,40"] },
          { q: "Gegeven is △ABC met A(0, 0), B(8, 0) en C(3, 4). Bereken de afstand van B tot lijn AC.", antwoord: 6.4, tol: 0.006, hint: "Oppervlakte met basis AB, daarna met basis AC.", stappen: ["Met basis AB = 8 en hoogte 4: oppervlakte = ½ · 8 · 4 = 16.", "AC = √(3^{2} + 4^{2}) = 5.", "16 = ½ · 5 · h, dus h = 32 / 5 = 6,4"] }
        ],
        oefen: [
          { type: "koppel", q: "Koppel het lijnstuk aan zijn lengte.", paren: [["(0, 0) naar (3, 4)", "5"], ["(1, 1) naar (4, 4)", "√18"], ["(−2, 0) naar (3, 0)", "5 (horizontaal)"], ["(0, 0) naar (1, 2)", "√5"], ["(2, 1) naar (8, 9)", "10"]], u: "Telkens √(Δx^{2} + Δy^{2}). Een horizontaal lijnstuk lees je direct af." },
          { type: "volgorde", q: "Zet de stappen op volgorde om een hoek van een roosterdriehoek met de cosinusregel te berekenen.", items: ["Lees de coördinaten van de drie hoekpunten af", "Bereken Δx en Δy van elke zijde", "Bereken de drie zijden met Pythagoras (laat wortels staan)", "Vul de cosinusregel in met de zijde tegenover de gezochte hoek links", "Gebruik cos^{-1}"], u: "Met wortels of onafgeronde getallen rekenen voorkomt afrondfouten." },
          { type: "invul", q: "Vul aan.", tekst: "De afstand van A(1, 1) tot B(5, 4) is √({16} + 9) = {5}. De hellingshoek van AB is tan^{-1}({3/4}). Het midden van AB is ({3}, 2,5).", extra: ["7", "4/3", "25"], u: "Δx = 4, Δy = 3; tan = Δy / Δx." }
        ],
        open: [
          { q: "In △ABC is A(0, 0), B(6, 2) en C(2, 5). Beschrijf twee verschillende manieren om ∠A te berekenen en geef de uitkomst.", a: "Manier 1: bereken de hoeken die AB en AC met de x-as maken: tan^{-1}(2/6) ≈ 18,43° en tan^{-1}(5/2) ≈ 68,20°. Het verschil is ∠A ≈ 49,8°. Manier 2: bereken de zijden met Pythagoras: AB = √40, AC = √29 en BC = 5. Met de cosinusregel: cos(∠A) = (40 + 29 − 25) / (2 · √40 · √29) ≈ 0,6459, dus ∠A ≈ 49,8°.", punten: ["hoeken met de x-as via tan, daarna aftrekken", "drie zijden met Pythagoras en de cosinusregel", "uitkomst ongeveer 49,8°"] }
        ],
        widgets: ["h9rooster"]
      },

      // =================================================================================== 9.5
      {
        id: "h9-5", nr: "9.5", titel: "Een aanpak kiezen",
        kern: [
          "Bij een meetkundeopgave is de vraag vaak niet hoe je rekent, maar wélke regel je kiest. Kijk eerst wat je weet en wat je zoekt.",
          { fig: "h95schema", bij: "Een beslisschema: begin bovenaan en volg de vragen." },
          { tabel: { kop: ["Wat je weet", "Aanpak"], rijen: [
            ["Twee driehoeken met gelijke hoeken of evenwijdige lijnen", "Gelijkvormigheid"],
            ["Rechte hoek, twee zijden, derde zijde gezocht", "Pythagoras"],
            ["Rechte hoek, een hoek doet mee", "sos-cas-toa"],
            ["Zijde met de overstaande hoek, plus één gegeven", "Sinusregel"],
            ["Twee zijden en de ingesloten hoek", "Cosinusregel (zijde)"],
            ["Drie zijden", "Cosinusregel (hoek)"],
            ["Twee hoeken", "Eerst de derde hoek (180°)"]
          ] } },
          { let: "In een rechthoekige driehoek mag je de sinus- en cosinusregel ook gebruiken, maar Pythagoras en sos-cas-toa zijn sneller en geven minder kans op fouten." },
          "Bij een [[samengestelde figuur]] werk je in stappen: je berekent in de ene driehoek een lengte of hoek die je in de volgende driehoek nodig hebt. Zo'n [[tussenresultaat]] rond je niet af.",
          { voorbeeld: { titel: "Twee driehoeken achter elkaar", stappen: [
            "In vierhoek ABCD is ∠B = 90°, AB = 6, BC = 8, CD = 7 en ∠ACD = 50°. Bereken AD in 2 decimalen.",
            "In △ABC (rechthoekig): AC = √(6^{2} + 8^{2}) = 10.",
            "In △ACD ken je AC = 10, CD = 7 en de ingesloten hoek ∠ACD = 50°: cosinusregel.",
            "AD^{2} = 10^{2} + 7^{2} − 2 · 10 · 7 · cos(50°) ≈ 149 − 89,99 = 59,01",
            "AD ≈ 7,68"
          ] } },
          { fig: "h95vierhoek", bij: "Diagonaal AC is de brug tussen de twee driehoeken." },
          { voorbeeld: { titel: "Hoogte via de sinusregel", stappen: [
            "In △ABC is ∠A = 40°, ∠B = 60° en AB = 12. Bereken de hoogte CD op AB in 2 decimalen.",
            "∠C = 180° − 40° − 60° = 80°; nu ligt AB tegenover een bekende hoek.",
            "Sinusregel: AC = 12 · sin(60°) / sin(80°) ≈ 10,553 (niet afronden).",
            "In de rechthoekige △ADC: CD = AC · sin(40°) ≈ 6,78."
          ] } },
          { tip: "Maak altijd een schets en zet alle gegevens erin. Kleur de driehoek waarin je gaat rekenen en zet een vraagteken bij wat je zoekt." },
          { tip: "Controleer je antwoord: de grootste hoek ligt tegenover de langste zijde, en geen zijde is langer dan de twee andere samen." },
          { widget: "h9kies" }
        ],
        begrippen: [
          ["Beslisschema", "Een reeks ja/nee-vragen die je naar de goede rekenregel leidt."],
          ["Samengestelde figuur", "Figuur die uit meerdere driehoeken bestaat; je rekent driehoek voor driehoek."],
          ["Tussenresultaat", "Een uitkomst die je in een volgende stap gebruikt; niet afronden."],
          ["Hulplijn", "Een lijn die je zelf tekent, bijvoorbeeld een hoogtelijn of diagonaal, zodat er handige driehoeken ontstaan."],
          ["Zijde-hoek-zijde (zhz)", "Twee zijden met de ingesloten hoek: cosinusregel voor de derde zijde."],
          ["Zijde-zijde-zijde (zzz)", "Drie zijden: cosinusregel voor een hoek."],
          ["Tegenoverliggend paar", "Zijde met de overstaande hoek: dan kan de sinusregel."],
          ["Controle", "Grootste hoek tegenover langste zijde; hoeken samen 180°."],
          ["Schets", "Een snelle tekening met alle gegevens; hoeft niet op schaal te zijn."]
        ],
        vragen: [
          { q: "Rechthoekige driehoek; je kent de twee rechthoekszijden en zoekt de schuine zijde. Welke aanpak?", a: ["Pythagoras", "Cosinusregel", "Sinusregel", "Gelijkvormigheid"], u: "Rechte hoek en alleen zijden: Pythagoras. De cosinusregel werkt ook, maar geeft hetzelfde met meer werk." },
          { q: "Rechthoekige driehoek met een hoek van 35° en schuine zijde 10; gezocht is de overstaande zijde. Welke aanpak?", a: ["sos-cas-toa", "Pythagoras", "Cosinusregel", "Gelijkvormigheid"], u: "Er doet een hoek mee in een rechthoekige driehoek: sin(35°) = overstaande / 10." },
          { q: "Geen rechte hoek; AB = 7, AC = 9 en ∠A = 64°. Gezocht: BC. Welke aanpak?", a: ["Cosinusregel", "Sinusregel", "Pythagoras", "sos-cas-toa"], u: "Twee zijden met de ingesloten hoek: geen tegenoverliggend paar, dus cosinusregel." },
          { q: "Geen rechte hoek; ∠A = 40°, ∠B = 75° en BC = 9. Gezocht: AC. Welke aanpak?", a: ["Sinusregel", "Cosinusregel", "Pythagoras", "Gelijkvormigheid"], u: "BC ligt tegenover ∠A: een paar. AC ligt tegenover ∠B, dus sinusregel." },
          { q: "Een driehoek heeft zijden 5, 6 en 9. Gezocht: de grootste hoek. Welke aanpak?", a: ["Cosinusregel", "Sinusregel", "sos-cas-toa", "Hoekensom"], u: "Drie zijden en geen hoek: cosinusregel. De hoek ligt tegenover 9." },
          { q: "In △ABC loopt DE evenwijdig aan AB. Je kent CD, DA en DE en zoekt AB. Welke aanpak?", a: ["Gelijkvormigheid", "Sinusregel", "Cosinusregel", "Pythagoras"], u: "Evenwijdige lijnen geven een snavelfiguur: △CDE ~ △CAB." },
          { q: "Uit je berekening volgt dat de grootste hoek tegenover de kortste zijde ligt. Wat concludeer je?", a: ["Er zit een fout in je berekening", "Dat kan bij een stompe driehoek", "De driehoek is gelijkbenig", "De sinusregel geeft dat vaak"], u: "In elke driehoek ligt de grootste hoek tegenover de langste zijde. Je hebt ergens een fout gemaakt, misschien een stompe hoek gemist." },
          { q: "Waarom rond je een tussenresultaat niet af?", a: ["Afrondfouten werken door in je eindantwoord", "Een rekenmachine weigert afgeronde getallen", "De sinusregel werkt alleen met hele getallen", "Het maakt niets uit; afronden mag altijd"], u: "Een kleine afwijking in een tussenstap kan in de laatste decimaal van je antwoord terechtkomen." },
          { q: "In vierhoek ABCD ken je AB, BC, ∠B = 90°, CD en ∠ACD. Je zoekt AD. Wat reken je eerst uit?", fig: "h95vierhoek", a: ["AC met Pythagoras in △ABC", "AD met de cosinusregel in △ACD", "∠D met de sinusregel", "BD met Pythagoras"], u: "In △ACD mis je nog AC. Die vind je in de rechthoekige △ABC; daarna cosinusregel in △ACD." },
          { q: "Je kent ∠A = 50°, ∠B = 60° en AB = 10. Hoe vind je BC?", a: ["Eerst ∠C = 70°, dan de sinusregel", "Direct met de cosinusregel", "Met Pythagoras in △ABC", "Eerst de hoogte, dan Pythagoras"], u: "AB ligt tegenover ∠C. Met ∠C = 70° heb je een paar; BC ligt tegenover ∠A." }
        ],
        reken: [
          { gen: (R) => {
            const t = R.int(0, 4);
            if (t === 0) { const a = R.int(3, 12), b = R.int(3, 12), c = Math.sqrt(a * a + b * b);
              return { q: `In △ABC is ∠C = 90°, AC = ${a} en BC = ${b}. Bereken AB in 2 decimalen.`, antwoord: R.rond(c, 2), tol: 0.006, stappen: ["Aanpak: rechte hoek en alleen zijden, dus Pythagoras.", `AB^{2} = ${a * a} + ${b * b} = ${a * a + b * b}`, `AB ≈ ${n(c)}`] }; }
            if (t === 1) { const al = R.int(20, 70), z = R.int(5, 15), x = z * cos(al);
              return { q: `In △ABC is ∠C = 90°, ∠A = ${al}° en AB = ${z}. Bereken AC in 2 decimalen.`, antwoord: R.rond(x, 2), tol: 0.006, stappen: ["Aanpak: rechte hoek en een hoek, dus sos-cas-toa.", "Vanuit A: AC is aanliggend, AB is schuin, dus cos.", `AC = ${z} · cos(${al}°) ≈ ${n(x)}`] }; }
            if (t === 2) { const al = R.int(30, 80), be = R.int(30, 140 - al), a = R.int(5, 15), b = (a * sin(be)) / sin(al);
              return { q: `In △ABC is ∠A = ${al}°, ∠B = ${be}° en BC = ${a}. Bereken AC in 2 decimalen.`, antwoord: R.rond(b, 2), tol: 0.006, stappen: ["Aanpak: BC ligt tegenover ∠A (een paar), dus sinusregel.", `AC / sin(${be}°) = ${a} / sin(${al}°)`, `AC ≈ ${n(b)}`] }; }
            if (t === 3) { const b = R.int(4, 14), c = R.int(4, 14), al = R.int(30, 140), a = Math.sqrt(b * b + c * c - 2 * b * c * cos(al));
              return { q: `In △ABC is AB = ${c}, AC = ${b} en ∠A = ${al}°. Bereken BC in 2 decimalen.`, antwoord: R.rond(a, 2), tol: 0.006, stappen: ["Aanpak: twee zijden met de ingesloten hoek, dus cosinusregel.", `BC^{2} = ${b * b} + ${c * c} − ${2 * b * c} · cos(${al}°)`, `BC ≈ ${n(a)}`] }; }
            let a, b, c; do { a = R.int(4, 13); b = R.int(4, 13); c = R.int(4, 13); } while (!H.bestaat(a, b, c) || a + b - c < 1 || a + c - b < 1 || b + c - a < 1);
            const ca = (b * b + c * c - a * a) / (2 * b * c), al = acos(ca);
            return { q: `In △ABC is BC = ${a}, AC = ${b} en AB = ${c}. Bereken ∠A in 1 decimaal.`, antwoord: R.rond(al, 1), eenheid: "°", tol: 0.06, stappen: ["Aanpak: drie zijden, dus cosinusregel.", `cos(∠A) = (${b * b} + ${c * c} − ${a * a}) / ${2 * b * c} ≈ ${n(ca, 4)}`, `∠A ≈ ${n(al, 1)}°`] };
          } },
          { q: "In vierhoek ABCD is ∠B = 90°, AB = 5, BC = 12, CD = 10 en ∠ACD = 35°. Bereken AD in 2 decimalen.", antwoord: 7.48, tol: 0.006, hint: "Bereken eerst diagonaal AC.", stappen: ["△ABC: AC = √(25 + 144) = 13 (Pythagoras).", "△ACD: twee zijden met ingesloten hoek, dus cosinusregel.", "AD^{2} = 13^{2} + 10^{2} − 2 · 13 · 10 · cos(35°) ≈ 269 − 212,98 = 56,02", "AD ≈ 7,48"] },
          { q: "In △ABC is ∠A = 35°, ∠B = 70° en AB = 15. Bereken de hoogtelijn CD op AB in 2 decimalen.", antwoord: 8.37, tol: 0.006, hint: "Bereken eerst ∠C en dan AC met de sinusregel.", stappen: ["∠C = 180° − 35° − 70° = 75°", "Sinusregel: AC = 15 · sin(70°) / sin(75°) ≈ 14,593", "In △ADC: CD = AC · sin(35°) ≈ 8,37"] },
          { gen: (R) => {
            const b = R.int(4, 12), c = R.int(4, 12), al = R.int(35, 120), a2 = b * b + c * c - 2 * b * c * cos(al), a = Math.sqrt(a2);
            const cb = (a2 + c * c - b * b) / (2 * a * c), be = acos(cb);
            return { q: `In △ABC is AC = ${b}, AB = ${c} en ∠A = ${al}°. Bereken ∠B in 1 decimaal.`, antwoord: R.rond(be, 1), eenheid: "°", tol: 0.06,
              stappen: [`Stap 1 (cosinusregel): BC^{2} = ${b * b} + ${c * c} − ${2 * b * c} · cos(${al}°) ≈ ${n(a2, 3)}, dus BC ≈ ${n(a, 3)} (niet afronden).`, `Stap 2: AC ligt tegenover ∠B: ${b}^{2} = BC^{2} + ${c}^{2} − 2 · BC · ${c} · cos(∠B)`, `cos(∠B) = (${n(a2, 3)} + ${c * c} − ${b * b}) / (2 · ${n(a, 3)} · ${c}) ≈ ${n(cb, 4)}`, `∠B ≈ ${n(be, 1)}°`] };
          } },
          { gen: (R) => {
            const ac = R.int(6, 15), bc = R.int(4, 12), ad = R.int(2, ac - 2), de = (bc * ad) / ac, ae = Math.sqrt(ad * ad + de * de);
            return { q: `In △ABC is ∠C = 90°, AC = ${ac} en BC = ${bc}. Punt D ligt op AC met AD = ${ad}, en E ligt op AB met DE // BC. Bereken AE in 2 decimalen.`, antwoord: R.rond(ae, 2), tol: 0.006,
              stappen: [`Snavel: △ADE ~ △ACB (∠A gemeen, DE // BC), en ∠ADE = 90°.`, `Factor: AD / AC = ${ad}/${ac}, dus DE = ${bc} · ${ad} / ${ac} ≈ ${n(de, 3)}`, `Pythagoras in △ADE: AE^{2} = ${ad}^{2} + ${n(de, 3)}^{2}`, `AE ≈ ${n(ae)}`] };
          } },
          { q: "A en B staan 40 m uit elkaar langs een rechte oever. Aan de overkant staat een boom C. Gemeten wordt ∠CAB = 72° en ∠CBA = 58°. Hoe breed is de rivier (de afstand van C tot lijn AB)? Rond af op 1 decimaal.", antwoord: 42.1, eenheid: "m", tol: 0.06, fig: "h95rivier", hint: "Bereken eerst AC met de sinusregel, daarna de hoogte met sos-cas-toa.", stappen: ["∠C = 180° − 72° − 58° = 50°", "Sinusregel: AC = 40 · sin(58°) / sin(50°) ≈ 44,28 m", "Breedte = AC · sin(72°) ≈ 42,1 m"] },
          { gen: (R) => {
            const al = R.int(30, 70), be = R.int(30, 70), ga = 180 - al - be, c = R.int(8, 20), b = (c * sin(be)) / sin(ga), h = b * sin(al);
            return { q: `In △ABC is ∠A = ${al}°, ∠B = ${be}° en AB = ${c}. Bereken de hoogtelijn CD op AB in 2 decimalen.`, antwoord: R.rond(h, 2), tol: 0.006,
              stappen: [`∠C = 180° − ${al}° − ${be}° = ${ga}°`, `Sinusregel: AC = ${c} · sin(${be}°) / sin(${ga}°) ≈ ${n(b, 3)}`, `In △ADC: CD = AC · sin(${al}°) ≈ ${n(h)}`] };
          } }
        ],
        oefen: [
          { type: "sorteer", q: "Welke aanpak hoort bij de gegevens? (Gezocht is steeds een onbekende zijde of hoek.)", groepen: ["Pythagoras / sos-cas-toa", "Sinusregel", "Cosinusregel"], items: [["Rechte hoek en twee zijden", 0], ["Rechte hoek, een zijde en een hoek", 0], ["∠A, ∠B en a", 1], ["a, α en c", 1], ["a, b en γ", 2], ["a, b en c", 2]], u: "Rechte hoek: snel rekenen. Een paar: sinusregel. Geen paar: cosinusregel." },
          { type: "volgorde", q: "Zet de aanpak voor een samengestelde figuur op volgorde.", items: ["Maak een schets met alle gegevens", "Zoek een driehoek waarin je genoeg weet", "Kies de regel met het beslisschema", "Bereken het tussenresultaat zonder af te ronden", "Ga naar de volgende driehoek en reken het gevraagde uit", "Rond af en controleer of het antwoord kan"], u: "Werk driehoek voor driehoek, en controleer op het eind." },
          { type: "koppel", q: "Koppel de situatie aan de eerste stap.", paren: [["Twee hoeken en een zijde", "Derde hoek met 180°"], ["DE // AB in een driehoek", "Gelijkvormigheid opschrijven"], ["Hoogte in een scheve driehoek", "Eerst een schuine zijde met de sinusregel"], ["Vierhoek met een diagonaal", "Diagonaal in de eerste driehoek"]], u: "Zoek steeds de stap die je in een rekenbare situatie brengt." }
        ],
        open: [
          { q: "In △ABC is ∠A = 40°, ∠B = 60° en AB = 12. Leg uit hoe je de hoogte CD op AB berekent en geef het antwoord in 2 decimalen.", a: "Eerst ∠C = 180° − 40° − 60° = 80°. Nu ligt AB tegenover een bekende hoek, dus met de sinusregel: AC = 12 · sin(60°) / sin(80°) ≈ 10,553. CD staat loodrecht op AB, dus in de rechthoekige △ADC geldt CD = AC · sin(40°) ≈ 6,78. AC rond je tussendoor niet af.", punten: ["hoekensom geeft ∠C = 80°", "sinusregel voor AC", "sos-cas-toa in △ADC voor CD", "CD ≈ 6,78"] },
          { q: "Leg uit waarom je in een driehoek met zijden 5, 7 en 11 eerst de hoek tegenover 11 met de cosinusregel berekent als je alle hoeken wilt weten.", a: "De hoek tegenover de langste zijde (11) is de grootste en kan stomp zijn. De cosinusregel met cos^{-1} geeft een stompe hoek vanzelf goed. Daarna zijn de andere twee hoeken zeker scherp, zodat je ze zonder twijfel met de sinusregel of de hoekensom kunt vinden. Met de sinusregel eerst zou sin^{-1} een stompe hoek als scherp kunnen geven.", punten: ["grootste hoek tegenover langste zijde, kan stomp zijn", "cos^{-1} geeft stomp goed, sin^{-1} niet", "daarna zijn de andere scherp"] }
        ],
        widgets: ["h9kies"]
      }
    ]
  });
})();
