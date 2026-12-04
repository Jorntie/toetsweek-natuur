// H10 Functies bewerken (Moderne Wiskunde 12e editie, havo B deel 2). Eigen uitleg en opgaven.
// Gen-opgaven hebben een veld _id en _v: tools/h10-reken.js rekent die onafhankelijk na.
(function () {
  "use strict";
  const nl = TW.nl;
  const mn = (x) => nl(x).replace("-", "−");
  const rond = (x, d) => TW.R.rond(x, d);
  const binnen = (a) => (a === 0 ? "x" : a > 0 ? `x − ${nl(a)}` : `x + ${nl(-a)}`);
  const plusB = (b) => (b === 0 ? "" : b > 0 ? ` + ${nl(b)}` : ` − ${nl(-b)}`);
  const plusX = (b) => (b === 0 ? "" : b > 0 ? ` + ${nl(b)}x` : ` − ${nl(-b)}x`);
  const factor = (c) => (c === 1 ? "" : c === -1 ? "−" : mn(c));
  const zonderY = (arr) => arr.concat(arr.filter((s) => /^y\s*=/.test(s)).map((s) => s.replace(/^y\s*=\s*/, "")));
  const log2 = (x) => Math.log(x) / Math.LN2;

  TW.hoofdstuk({
    id: "h10", nr: "H10", titel: "Functies bewerken", icoon: "🎛️",
    intro: "Uit een paar standaardgrafieken maak je met verschuiven, vermenigvuldigen en samenstellen bijna elke grafiek. Je leert die bewerkingen herkennen in de formule, asymptoten bepalen, formules herleiden en met parameters rekenen.",
    onderdelen: [
      // ================================================================ Voorkennis
      {
        id: "h10-0", nr: "Voorkennis", titel: "Standaardfuncties, domein en machten",
        kern: [
          "Je kent al een aantal [[standaardfuncties]]: lineair, kwadratisch, machtsfuncties zoals x^{3}, de wortelfunctie, de gebroken functie 1/x, exponentiële functies, logaritmische functies en sinus en cosinus.",
          "Bij elke standaardfunctie hoort een vaste vorm van de grafiek. Ken je die vorm, dan kun je in dit hoofdstuk elke bewerkte grafiek afleiden uit de basisgrafiek.",
          { fig: "h10standaard", bij: "Zes standaardgrafieken. Let op de asymptoten bij 1/x, 2^{x} en log_{2}(x) en op het beginpunt van √x." },
          { tabel: { kop: ["functie", "domein", "bereik", "bijzonder"], rijen: [
            ["y = x^{2}", "alle x", "y ≥ 0", "top (0, 0)"],
            ["y = x^{3}", "alle x", "alle y", "symmetrisch in (0, 0)"],
            ["y = √x", "x ≥ 0", "y ≥ 0", "beginpunt (0, 0)"],
            ["y = 1/x", "x ≠ 0", "y ≠ 0", "asymptoten x = 0 en y = 0"],
            ["y = 2^{x}", "alle x", "y > 0", "asymptoot y = 0"],
            ["y = log_{2}(x)", "x > 0", "alle y", "asymptoot x = 0"],
            ["y = sin(x)", "alle x", "−1 ≤ y ≤ 1", "periode 2π"]] } },
          { kop: "Domein en bereik" },
          "Het [[domein]] is de verzameling x-waarden die je in de formule mag invullen. Het [[bereik]] is de verzameling y-waarden die als uitkomst voorkomen.",
          { let: "Drie dingen mogen niet: een negatief getal onder een wortel, delen door 0 en een logaritme van 0 of een negatief getal. Daar komen de grenzen van het domein vandaan." },
          { voorbeeld: { titel: "Domein en bereik van y = √(6 − 2x)", stappen: ["Onder de wortel mag niets negatiefs staan: 6 − 2x ≥ 0.", "Dus 2x ≤ 6, oftewel x ≤ 3. Domein: x ≤ 3.", "Een wortel is nooit negatief en kan 0 zijn (bij x = 3). Bereik: y ≥ 0."] } },
          { kop: "Rekenregels voor machten" },
          { tabel: { kop: ["regel", "voorbeeld"], rijen: [
            ["a^{p} · a^{q} = a^{p+q}", "x^{2} · x^{3} = x^{5}"],
            ["a^{p} / a^{q} = a^{p−q}", "x^{7} / x^{4} = x^{3}"],
            ["(a^{p})^{q} = a^{p·q}", "(x^{2})^{3} = x^{6}"],
            ["(ab)^{p} = a^{p} · b^{p}", "(2x)^{3} = 8x^{3}"],
            ["a^{−p} = 1/a^{p}", "x^{−2} = 1/x^{2}"],
            ["a^{1/n} is de n-de machtswortel van a", "x^{1/2} = √x"]] } },
          { tip: "Twijfel je over de vorm van een grafiek? Vul een paar handige x-waarden in: 0, 1 en 4 bij een wortel, −1, 0 en 1 bij een exponentiële functie." }
        ],
        begrippen: [
          ["Standaardfunctie", "Een basisfunctie waarvan je de grafiek uit je hoofd kent, zoals x^{2}, √x, 1/x, 2^{x} en log_{2}(x)."],
          ["Domein", "Alle x-waarden die je in de formule mag invullen."],
          ["Bereik", "Alle y-waarden die als uitkomst van de functie voorkomen."],
          ["Asymptoot", "Een lijn waar de grafiek steeds dichter bij komt zonder hem te bereiken."],
          ["Machtsfunctie", "Een functie van de vorm y = x^{n}, zoals x^{2} of x^{3}."],
          ["Wortelfunctie", "y = √x: bestaat voor x ≥ 0 en begint in het punt (0, 0)."],
          ["Gebroken functie", "Een functie met x in de noemer, zoals y = 1/x. Waar de noemer 0 is, bestaat hij niet."],
          ["Exponentiële functie", "y = g^{x} met g > 0 en g ≠ 1. Altijd positief, met horizontale asymptoot y = 0."],
          ["Logaritmische functie", "y = log_{g}(x): bestaat alleen voor x > 0 en heeft verticale asymptoot x = 0."]
        ],
        vragen: [
          { q: "Wat is het domein van y = √x?", a: ["x ≥ 0", "x > 0", "alle x", "y ≥ 0"], u: "√0 = 0 mag, een negatief getal onder de wortel niet. Dus x ≥ 0. ‘y ≥ 0’ is het bereik, niet het domein." },
          { q: "Wat is het bereik van y = 2^{x}?", a: ["y > 0", "y ≥ 0", "alle y", "y > 2"], u: "2^{x} is altijd positief en wordt nooit precies 0: de grafiek nadert de x-as alleen. Dus y > 0." },
          { q: "Welke functie is alleen gedefinieerd voor x > 0 en heeft de lijn x = 0 als asymptoot?", a: ["y = log_{2}(x)", "y = 1/x", "y = 2^{x}", "y = √x"], u: "Een logaritme bestaat alleen voor positieve getallen en daalt onbegrensd als x naar 0 gaat. 1/x bestaat ook voor negatieve x, √x bestaat ook bij x = 0 en 2^{x} bestaat voor alle x." },
          { q: "Schrijf x^{3} · x^{4} als één macht.", a: ["x^{7}", "x^{12}", "2x^{7}", "x^{34}"], u: "Bij vermenigvuldigen met hetzelfde grondtal tel je de exponenten op: 3 + 4 = 7. Vermenigvuldigen van de exponenten (12) hoort bij een macht van een macht." },
          { q: "Werk uit: (3x^{2})^{2}", a: ["9x^{4}", "3x^{4}", "6x^{4}", "9x^{2}"], u: "Beide factoren gaan in het kwadraat: 3^{2} = 9 en (x^{2})^{2} = x^{4}. Vergeet de 3 niet te kwadrateren." },
          { q: "Welke schrijfwijze is gelijk aan 1/x^{3}?", a: ["x^{−3}", "x^{1/3}", "−x^{3}", "3x^{−1}"], u: "1 gedeeld door een macht is een negatieve exponent: 1/x^{3} = x^{−3}. x^{1/3} is een derdemachtswortel." },
          { q: "√x is hetzelfde als …", a: ["x^{1/2}", "x^{2}", "x^{−2}", "x^{−1/2}"], u: "Een wortel is een macht met exponent ½: (x^{1/2})^{2} = x^{1} = x." },
          { q: "De standaardgrafieken staan hier door elkaar met een letter. Welke grafiek hoort bij y = √x?", fig: "h10standaard", a: ["D", "C", "F", "A"], u: "√x begint in (0, 0) en stijgt steeds langzamer, alleen rechts van de y-as: D. C is de logaritme (heeft een asymptoot), F de parabool en A de exponentiële functie." },
          { q: "Kijk weer naar de figuur. Welke grafiek hoort bij y = log_{2}(x)?", fig: "h10standaard", a: ["C", "D", "A", "E"], u: "De logaritme bestaat alleen voor x > 0, gaat door (1, 0) en daalt steil naar de asymptoot x = 0: C. D is √x, A is 2^{x}, E is 1/x." },
          { q: "Wat is het domein van y = 1/(x − 4)?", a: ["x ≠ 4", "x ≠ −4", "x > 4", "x ≠ 0"], u: "Je mag niet door 0 delen: x − 4 = 0 bij x = 4. Alle andere x mogen, ook x kleiner dan 4." },
          { q: "Voor welke x is log_{3}(x) = 2?", a: ["x = 9", "x = 6", "x = 8", "x = 1,5"], u: "log_{3}(x) = 2 betekent 3^{2} = x, dus x = 9." }
        ],
        reken: [
          { q: "Schrijf als één macht van x: x^{5} · x^{−2}. Typ bijvoorbeeld x^4.", antwoord: ["x^3", "x³", "x^(3)"], hint: "Tel de exponenten op.", stappen: ["Zelfde grondtal: exponenten optellen.", "5 + (−2) = 3, dus x^{3}."] },
          { q: "Wat is de kleinste waarde die y = x^{2} + 3 aanneemt?", antwoord: 3, hint: "Wat is de kleinste waarde van x^{2}?", stappen: ["x^{2} is minstens 0 (bij x = 0).", "Dus y is minstens 0 + 3 = 3. Het bereik is y ≥ 3."] },
          { gen: (R) => { const b = R.kies([2, 3, 4, 5]), k = R.int(1, 6), c = b * k;
            return { _id: "wortelgrens", _v: { b, c }, q: `Vanaf welke x bestaat y = √(${b}x − ${c})? Geef de kleinste x van het domein.`, antwoord: k, hint: "Onder de wortel moet 0 of meer staan.",
              stappen: [`Onder de wortel mag niets negatiefs staan: ${b}x − ${c} ≥ 0.`, `${b}x ≥ ${c}, dus x ≥ ${c}/${b} = ${k}.`, `De kleinste x is ${k}.`] }; } },
          { gen: (R) => { const a = R.kies([2, 3]), p = R.int(2, 4), m = R.kies([2, 3]), k = Math.pow(a, m), n = p * m;
            return { _id: "macht", _v: { a, p, m }, q: `Schrijf (${a}x^{${p}})^{${m}} in de vorm k · x^{n}. Typ bijvoorbeeld 5x^7.`, antwoord: [`${k}x^${n}`, `${k}*x^${n}`, `${k}x^(${n})`],
              hint: "Beide factoren gaan tot de macht.", stappen: [`Elke factor gaat tot de macht ${m}: ${a}^{${m}} · (x^{${p}})^{${m}}.`, `${a}^{${m}} = ${k} en (x^{${p}})^{${m}} = x^{${p} · ${m}} = x^{${n}}.`, `Antwoord: ${k}x^{${n}}.`] }; } },
          { gen: (R) => { const k = R.int(1, 4), v = 1 / Math.pow(2, k);
            return { _id: "negmacht", _v: { k }, q: `f(x) = 2^{x}. Bereken f(−${k}) als decimaal getal.`, antwoord: v, tol: 0.0001, hint: "Een negatieve exponent betekent: 1 gedeeld door.",
              stappen: [`f(−${k}) = 2^{−${k}} = 1/2^{${k}}`, `= 1/${Math.pow(2, k)} = ${nl(v)}`] }; } },
          { gen: (R) => { const k = R.int(2, 6), v = Math.pow(2, k);
            return { _id: "logop", _v: { k }, q: `Los op: log_{2}(x) = ${k}.`, antwoord: v, hint: "log_{2}(x) = k betekent 2^{k} = x.", stappen: [`log_{2}(x) = ${k} betekent x = 2^{${k}}.`, `x = ${v}`] }; } }
        ],
        oefen: [
          { type: "sorteer", q: "Bestaat de functie voor alle x, of niet?", groepen: ["voor alle x", "niet voor alle x"],
            items: [["y = x^{2}", 0], ["y = 2^{x}", 0], ["y = x^{3}", 0], ["y = sin(x)", 0], ["y = √x", 1], ["y = 1/x", 1], ["y = log_{2}(x)", 1], ["y = 1/(x − 3)", 1]],
            u: "Een wortel (geen negatief getal eronder), een breuk (niet door 0 delen) en een logaritme (alleen positief) beperken het domein." },
          { type: "koppel", q: "Koppel de functie aan een kenmerk van de grafiek.",
            paren: [["y = x^{2}", "top in (0, 0)"], ["y = √x", "beginpunt (0, 0)"], ["y = 1/x", "asymptoten x = 0 en y = 0"], ["y = 2^{x}", "alleen asymptoot y = 0"], ["y = log_{2}(x)", "alleen asymptoot x = 0"]],
            u: "Deze kenmerken gebruik je straks om te zien wat een bewerking met de grafiek doet." },
          { type: "invul", q: "Vul de rekenregels aan.", tekst: "Bij het vermenigvuldigen van machten met hetzelfde grondtal {tel} je de exponenten op. Bij delen {trek} je ze af. Een wortel is een macht met exponent {een half} en 1/x is x tot de macht {min 1}.",
            extra: ["vermenigvuldig", "twee", "deel"], u: "x^{p} · x^{q} = x^{p+q}, x^{p}/x^{q} = x^{p−q}, √x = x^{1/2} en 1/x = x^{−1}." }
        ],
        open: [
          { q: "Leg uit waarom de grafiek van y = 1/x de x-as nooit snijdt, en wat dat te maken heeft met een asymptoot.", a: "Op de x-as is y = 0. Dan zou 1/x = 0 moeten zijn, maar een breuk met teller 1 is nooit 0. Voor heel grote (of heel negatieve) x wordt 1/x wel steeds dichter bij 0. De grafiek komt dus steeds dichter bij de x-as zonder hem te raken: de x-as (y = 0) is een horizontale asymptoot.", punten: ["y = 0 invullen geeft 1/x = 0, geen oplossing", "voor grote x nadert 1/x het getal 0", "dus y = 0 is horizontale asymptoot"] }
        ]
      },

      // ================================================================ 10.1 Translaties
      {
        id: "h10-1", nr: "10.1", titel: "Translaties",
        kern: [
          "Bij een [[translatie]] verschuif je de hele grafiek zonder de vorm te veranderen. De nieuwe grafiek heet de [[beeldgrafiek]].",
          "De translatie (a, b) betekent: a naar rechts en b omhoog. Een negatieve a is naar links, een negatieve b is naar beneden.",
          { formule: "translatie (a, b): y = f(x) wordt y = f(x − a) + b" },
          { fig: "h10translatie", bij: "y = x^{2} na de translatie (3, 2): de top gaat van (0, 0) naar (3, 2)." },
          { let: "3 naar rechts betekent x vervangen door x − 3, niet door x + 3. Controle: de nieuwe top ligt waar x − 3 = 0 is, dus bij x = 3." },
          { kop: "Wat schuift er mee?" },
          { tabel: { kop: ["kenmerk van f", "na translatie (a, b)"], rijen: [["top (p, q)", "top (p + a, q + b)"], ["verticale asymptoot x = p", "x = p + a"], ["horizontale asymptoot y = q", "y = q + b"], ["domein x ≥ p", "x ≥ p + a"], ["bereik y > q", "y > q + b"]] } },
          { fig: "h10hyptrans", bij: "y = 1/x na de translatie (2, 1) geeft y = 1/(x − 2) + 1, met asymptoten x = 2 en y = 1." },
          { voorbeeld: { titel: "Translatie aflezen uit twee formules", stappen: ["f(x) = √x en g(x) = √(x + 4) − 5.", "Schrijf g als f(x − a) + b: x + 4 = x − (−4), dus a = −4 en b = −5.", "g ontstaat uit f door de translatie (−4, −5): 4 naar links en 5 omlaag.", "Beginpunt (0, 0) wordt (−4, −5). Domein x ≥ −4, bereik y ≥ −5."] } },
          { voorbeeld: { titel: "Formule na een translatie", stappen: ["f(x) = 2^{x} en de translatie (1, −3).", "Vervang x door x − 1 en tel −3 op: g(x) = 2^{x − 1} − 3.", "De asymptoot y = 0 schuift mee naar y = −3, dus het bereik wordt y > −3."] } },
          { widget: "h10lab" },
          { ezel: "Binnen de haakjes doet het teken het omgekeerde: x − 3 schuift naar rechts. Buiten de haakjes doet het wat je ziet: + 2 schuift omhoog." }
        ],
        begrippen: [
          ["Translatie", "Verschuiving van een grafiek zonder dat de vorm verandert."],
          ["Translatie (a, b)", "a naar rechts en b omhoog; y = f(x) wordt y = f(x − a) + b."],
          ["Beeldgrafiek", "De grafiek die ontstaat nadat je een bewerking op de oorspronkelijke grafiek hebt toegepast."],
          ["Naar rechts schuiven over a", "Vervang x door x − a in de formule."],
          ["Omhoog schuiven over b", "Tel b op bij de hele formule: y = f(x) + b."],
          ["Topvorm", "y = (x − p)^{2} + q: de parabool y = x^{2} na translatie (p, q), top (p, q)."],
          ["Beginpunt", "Het eindpunt van een wortelgrafiek, zoals (0, 0) bij y = √x. Het schuift mee met de translatie."],
          ["Asymptoot na translatie", "Een verticale asymptoot schuift alleen horizontaal mee, een horizontale asymptoot alleen verticaal."]
        ],
        vragen: [
          { q: "De grafiek van y = x^{2} wordt 4 naar rechts geschoven. Welke formule hoort bij de beeldgrafiek?", a: ["y = (x − 4)^{2}", "y = (x + 4)^{2}", "y = x^{2} − 4", "y = x^{2} + 4"], u: "Naar rechts over 4: vervang x door x − 4. De top komt dan bij x = 4. x^{2} − 4 is 4 omlaag." },
          { q: "Welke translatie brengt y = √x over in y = √(x + 2) − 3?", a: ["(−2, −3)", "(2, −3)", "(−2, 3)", "(2, 3)"], u: "x + 2 = x − (−2): 2 naar links, dus a = −2. − 3 buiten de wortel is 3 omlaag: b = −3." },
          { q: "Wat is de top van y = (x + 1)^{2} − 5?", a: ["(−1, −5)", "(1, −5)", "(−1, 5)", "(1, 5)"], u: "y = x^{2} is verschoven over (−1, −5): x + 1 = 0 bij x = −1, en daar is y = −5." },
          { q: "y = 1/x wordt verschoven over (−3, 2). Welke asymptoten heeft de beeldgrafiek?", a: ["x = −3 en y = 2", "x = 3 en y = 2", "x = 2 en y = −3", "x = −3 en y = 0"], u: "De verticale asymptoot x = 0 schuift 3 naar links: x = −3. De horizontale asymptoot y = 0 schuift 2 omhoog: y = 2." },
          { q: "y = 2^{x} wordt 5 omhoog geschoven. Wat is het bereik van de beeldgrafiek?", a: ["y > 5", "y > 0", "y ≥ 5", "y > −5"], u: "Het bereik van 2^{x} is y > 0. Alles schuift 5 omhoog: y > 5. De asymptoot y = 5 wordt niet bereikt, dus geen ≥." },
          { q: "Welke formule hoort bij deze parabool?", fig: "h10quizgraf", a: ["y = (x + 2)^{2} − 1", "y = (x − 2)^{2} − 1", "y = (x + 1)^{2} − 2", "y = (x − 2)^{2} + 1"], u: "De top ligt bij (−2, −1). Translatie (−2, −1) van y = x^{2} geeft y = (x + 2)^{2} − 1." },
          { q: "f(x) = log_{2}(x). Welke formule krijg je na de translatie (3, 0)?", a: ["y = log_{2}(x − 3)", "y = log_{2}(x + 3)", "y = log_{2}(x) − 3", "y = log_{2}(x) + 3"], u: "3 naar rechts: vervang x door x − 3. De asymptoot gaat van x = 0 naar x = 3." },
          { q: "Wat is het domein van y = √(x − 5) + 2?", a: ["x ≥ 5", "x ≥ −5", "x ≥ 2", "x ≥ 7"], u: "Onder de wortel: x − 5 ≥ 0, dus x ≥ 5. De + 2 verschuift omhoog en verandert het domein niet." },
          { q: "Het punt (1, 4) ligt op de grafiek van f. Welk punt ligt zeker op de grafiek van g(x) = f(x − 2) + 3?", a: ["(3, 7)", "(−1, 7)", "(3, 1)", "(−1, 1)"], u: "g is f na de translatie (2, 3). Het punt (1, 4) schuift naar (1 + 2, 4 + 3) = (3, 7). Controle: g(3) = f(1) + 3 = 7." },
          { q: "g(x) = x^{2} − 6x + 11 kun je schrijven als g(x) = (x − 3)^{2} + 2. Uit welke translatie van y = x^{2} ontstaat g?", a: ["(3, 2)", "(−3, 2)", "(3, 11)", "(−6, 11)"], u: "Uit de topvorm (x − 3)^{2} + 2 lees je de translatie (3, 2) af. De getallen uit de gewone vorm (−6 en 11) zijn niet de verschuiving." }
        ],
        reken: [
          { gen: (R) => { let p, q, a, b; do { p = R.int(-4, 4); q = R.int(-4, 4); a = R.int(-5, 5); b = R.int(-5, 5); } while (a === 0 || b === 0);
            const welke = R.kies(["x", "y"]), v = welke === "x" ? p + a : q + b, f = `y = ${p === 0 ? "x^{2}" : `(${binnen(p)})^{2}`}${plusB(q)}`;
            return { _id: "top", _v: { p, q, a, b, welke }, q: `De parabool ${f} wordt verschoven over (${mn(a)}, ${mn(b)}). Wat is de ${welke}-coördinaat van de nieuwe top?`, antwoord: v, hint: "Lees eerst de top af en tel dan de verschuiving op.",
              stappen: [`De top van ${f} is (${mn(p)}, ${mn(q)}).`, `Bij de translatie (${mn(a)}, ${mn(b)}) tel je ${mn(a)} op bij de x-coördinaat en ${mn(b)} bij de y-coördinaat.`, `Nieuwe top: (${mn(p + a)}, ${mn(q + b)}). De ${welke}-coördinaat is ${mn(v)}.`] }; } },
          { gen: (R) => { let a, b; do { a = R.int(-6, 6); b = R.int(-6, 6); } while (a === 0 || b === 0);
            const vert = R.kies([true, false]);
            return { _id: "hypasym", _v: { a, b, vert }, q: `De grafiek van y = 1/x wordt verschoven over (${mn(a)}, ${mn(b)}). Geef de vergelijking van de ${vert ? "verticale" : "horizontale"} asymptoot van de beeldgrafiek. Typ bijvoorbeeld ${vert ? "x = 4" : "y = 4"}.`,
              antwoord: vert ? [`x = ${mn(a)}`] : [`y = ${mn(b)}`], hint: "y = 1/x heeft asymptoten x = 0 en y = 0. Welke schuift mee met welke verschuiving?",
              stappen: [`y = 1/x heeft de asymptoten x = 0 en y = 0.`, vert ? `De verticale asymptoot schuift alleen mee met de horizontale verschuiving (${mn(a)}).` : `De horizontale asymptoot schuift alleen mee met de verticale verschuiving (${mn(b)}).`, vert ? `x = ${mn(a)}` : `y = ${mn(b)}`] }; } },
          { gen: (R) => { let p, q, a, b; do { p = R.int(-5, 5); q = R.int(-5, 5); a = R.int(-6, 6); b = R.int(-6, 6); } while (a === 0 || b === 0);
            const welke = R.kies(["x", "y"]), v = welke === "x" ? p + a : q + b;
            return { _id: "puntbeeld", _v: { p, q, a, b, welke }, q: `Het punt (${mn(p)}, ${mn(q)}) ligt op de grafiek van f. Er geldt g(x) = f(${binnen(a)})${plusB(b)}. Wat is de ${welke}-coördinaat van het punt van g dat bij (${mn(p)}, ${mn(q)}) hoort?`, antwoord: v,
              hint: "Lees uit g de translatie (a, b) af.",
              stappen: [`g(x) = f(${binnen(a)})${plusB(b)} is f na de translatie (${mn(a)}, ${mn(b)}).`, `Het punt schuift naar (${mn(p)} + ${a < 0 ? "(" + mn(a) + ")" : mn(a)}, ${mn(q)} + ${b < 0 ? "(" + mn(b) + ")" : mn(b)}) = (${mn(p + a)}, ${mn(q + b)}).`, `Controle: g(${mn(p + a)}) = f(${mn(p)})${plusB(b)} = ${mn(q + b)}. De ${welke}-coördinaat is ${mn(v)}.`] }; } },
          { gen: (R) => { let a, b; do { a = R.int(-6, 6); b = R.int(-6, 6); } while (a === 0 || b === 0);
            return { _id: "transl", _v: { a, b }, q: `Welke translatie brengt de grafiek van f(x) = √x over in die van g(x) = √(${binnen(a)})${plusB(b)}? Typ zo: (3, −2)`,
              antwoord: [`(${mn(a)}, ${mn(b)})`, `(${a};${b})`, `${a}, ${b}`], hint: "Schrijf g in de vorm f(x − a) + b.",
              stappen: [`${binnen(a)} = x − ${a < 0 ? "(" + mn(a) + ")" : mn(a)}, dus a = ${mn(a)}: ${Math.abs(a)} naar ${a > 0 ? "rechts" : "links"}.`, `${plusB(b).trim()} buiten de wortel: b = ${mn(b)}, ${Math.abs(b)} ${b > 0 ? "omhoog" : "omlaag"}.`, `De translatie is (${mn(a)}, ${mn(b)}).`] }; } },
          { gen: (R) => { const a = R.int(-6, 6), b = R.int(-6, 6), welke = R.kies(["dom", "ber"]), v = welke === "dom" ? a : b;
            return { _id: "wortdom", _v: { a, b, welke }, q: `Gegeven y = √(${binnen(a)})${plusB(b)}. ${welke === "dom" ? "Wat is de kleinste x van het domein?" : "Wat is de kleinste y van het bereik?"}`, antwoord: v, hint: "Zoek het beginpunt: daar staat 0 onder de wortel.",
              stappen: [`Dit is y = √x na de translatie (${mn(a)}, ${mn(b)}).`, `Het beginpunt (0, 0) schuift naar (${mn(a)}, ${mn(b)}).`, welke === "dom" ? `Domein x ≥ ${mn(a)}: de kleinste x is ${mn(a)}.` : `Bereik y ≥ ${mn(b)}: de kleinste y is ${mn(b)}.`] }; } },
          { q: "Geef de formule van y = 2^{x} na de translatie (−2, 1). Typ machten met ^, bijvoorbeeld 2^(x−5)+4.", antwoord: zonderY(["y = 2^(x+2) + 1", "y=1+2^(x+2)"]), hint: "Vervang x door x − (−2) en tel 1 op.",
            stappen: ["2 naar links: vervang x door x + 2, dus 2^{x + 2}.", "1 omhoog: tel 1 op.", "y = 2^{x + 2} + 1"] },
          { q: "g(x) = (x + 3)^{2} − 4. Bereken het grootste nulpunt van g.", antwoord: -1, hint: "Los (x + 3)^{2} = 4 op.", stappen: ["(x + 3)^{2} − 4 = 0, dus (x + 3)^{2} = 4.", "x + 3 = 2 of x + 3 = −2.", "x = −1 of x = −5. Het grootste nulpunt is −1."] }
        ],
        oefen: [
          { type: "koppel", q: "f(x) = x^{2}. Koppel de translatie aan de formule van de beeldgrafiek.",
            paren: [["(2, 0)", "y = (x − 2)^{2}"], ["(−2, 0)", "y = (x + 2)^{2}"], ["(0, 2)", "y = x^{2} + 2"], ["(0, −2)", "y = x^{2} − 2"], ["(2, −2)", "y = (x − 2)^{2} − 2"]],
            u: "Horizontaal: binnen de haakjes, met het omgekeerde teken. Verticaal: erbij optellen." },
          { type: "invul", q: "Vul in.", tekst: "Bij y = √(x + 5) − 1 is de grafiek van y = √x {5} naar {links} geschoven en {1} naar {beneden}. Het beginpunt is ({−5}, {−1}).",
            extra: ["rechts", "boven", "6"], u: "x + 5 = x − (−5): translatie (−5, −1). Het beginpunt (0, 0) gaat naar (−5, −1)." },
          { type: "sorteer", q: "De translatie (3, 0) wordt toegepast. Wat verandert er en wat blijft gelijk?", groepen: ["verandert", "blijft gelijk"],
            items: [["x-coördinaat van de top", 0], ["y-coördinaat van de top", 1], ["verticale asymptoot", 0], ["horizontale asymptoot", 1], ["domein van y = √x", 0], ["bereik van y = √x", 1]],
            u: "Een horizontale verschuiving verandert alleen x-waarden: de top schuift opzij, een verticale asymptoot en het domein schuiven mee. Hoogtes blijven gelijk." }
        ],
        open: [
          { q: "Beschrijf hoe je de grafiek van g(x) = (x + 3)^{2} − 4 krijgt uit de grafiek van y = x^{2}. Geef ook de top en de snijpunten met de x-as.", a: "g ontstaat uit y = x^{2} door de translatie (−3, −4): 3 naar links en 4 omlaag. De top (0, 0) gaat naar (−3, −4). Snijpunten met de x-as: (x + 3)^{2} = 4, dus x + 3 = 2 of x + 3 = −2, dat geeft x = −1 en x = −5. De snijpunten zijn (−1, 0) en (−5, 0).", punten: ["translatie (−3, −4)", "top (−3, −4)", "(x + 3)^{2} = 4 oplossen", "snijpunten (−1, 0) en (−5, 0)"] }
        ],
        widgets: ["h10lab"]
      },

      // ================================================================ 10.2 Vermenigvuldigen
      {
        id: "h10-2", nr: "10.2", titel: "Vermenigvuldigen van grafieken",
        kern: [
          "Bij [[vermenigvuldigen ten opzichte van de x-as]] met factor c worden alle y-waarden c keer zo groot. Punten op de x-as blijven liggen.",
          { formule: "t.o.v. de x-as met factor c: y = f(x) wordt y = c · f(x)" },
          { fig: "h10vermx", bij: "y = x^{2} − 4 vermenigvuldigd t.o.v. de x-as met 2: (1, −3) gaat naar (1, −6). De snijpunten met de x-as blijven liggen." },
          "Bij [[vermenigvuldigen ten opzichte van de y-as]] met factor c worden alle x-waarden c keer zo groot. Punten op de y-as blijven liggen.",
          { formule: "t.o.v. de y-as met factor c: vervang x door x/c, dus y = f(x/c)" },
          { fig: "h10vermy", bij: "Vermenigvuldigen t.o.v. de y-as met 2: de grafiek wordt twee keer zo breed. De nulpunten ±2 worden ±4, het snijpunt met de y-as blijft." },
          { let: "Bij de y-as deel je x door de factor. Factor 2 t.o.v. de y-as geeft f(½x), niet f(2x). f(2x) is juist factor ½: de grafiek wordt smaller." },
          "Factor −1 t.o.v. de x-as is [[spiegelen in de x-as]]: y = −f(x). Factor −1 t.o.v. de y-as is [[spiegelen in de y-as]]: y = f(−x).",
          { fig: "h10spiegel", bij: "y = 2^{x} gespiegeld in de x-as (y = −2^{x}) en in de y-as (y = 2^{−x})." },
          { kop: "De volgorde doet ertoe" },
          { fig: "h10volgorde", bij: "Eerst 1 omhoog en dan ×2 t.o.v. de x-as geeft 2(x^{2} + 1) = 2x^{2} + 2. Andersom geeft 2x^{2} + 1." },
          { voorbeeld: { titel: "Twee bewerkingen na elkaar", stappen: ["f(x) = √x. Eerst t.o.v. de x-as met 3 vermenigvuldigen, dan de translatie (2, −1).", "Na stap 1: y = 3√x.", "Na stap 2: vervang x door x − 2 en tel −1 op: y = 3√(x − 2) − 1.", "Beginpunt: (0, 0) blijft eerst (0, 0) en gaat daarna naar (2, −1)."] } },
          { tip: "Asymptoten: t.o.v. de x-as met c wordt een horizontale asymptoot y = q de lijn y = c · q. T.o.v. de y-as met c wordt een verticale asymptoot x = p de lijn x = c · p." },
          { ezel: "x-as: de factor staat buiten f. y-as: de factor zit binnen f en werkt omgekeerd (x/c)." }
        ],
        begrippen: [
          ["Vermenigvuldigen t.o.v. de x-as met c", "Alle y-waarden worden c keer zo groot: y = c · f(x). De x-as blijft liggen."],
          ["Vermenigvuldigen t.o.v. de y-as met c", "Alle x-waarden worden c keer zo groot: y = f(x/c). De y-as blijft liggen."],
          ["Spiegelen in de x-as", "Vermenigvuldigen t.o.v. de x-as met −1: y = −f(x)."],
          ["Spiegelen in de y-as", "Vermenigvuldigen t.o.v. de y-as met −1: y = f(−x)."],
          ["f(2x)", "De grafiek van f vermenigvuldigd t.o.v. de y-as met ½: twee keer zo smal."],
          ["Punten die blijven liggen", "T.o.v. de x-as: de snijpunten met de x-as. T.o.v. de y-as: het snijpunt met de y-as."],
          ["Volgorde van bewerkingen", "Eerst vermenigvuldigen en dan verschuiven geeft meestal een andere grafiek dan andersom."],
          ["Factor tussen 0 en 1", "Maakt de grafiek platter (t.o.v. de x-as) of smaller (t.o.v. de y-as)."]
        ],
        vragen: [
          { q: "De grafiek van f wordt vermenigvuldigd t.o.v. de x-as met 3. Welke formule hoort bij de beeldgrafiek?", a: ["y = 3 · f(x)", "y = f(3x)", "y = f(⅓x)", "y = f(x) + 3"], u: "T.o.v. de x-as worden de y-waarden 3 keer zo groot: 3 · f(x). f(⅓x) is factor 3 t.o.v. de y-as." },
          { q: "De grafiek van f wordt vermenigvuldigd t.o.v. de y-as met 2. Welke formule hoort bij de beeldgrafiek?", a: ["y = f(½x)", "y = f(2x)", "y = 2 · f(x)", "y = ½ · f(x)"], u: "T.o.v. de y-as vervang je x door x/2 = ½x. f(2x) maakt de grafiek juist smaller (factor ½)." },
          { q: "Welke bewerking hoort bij y = f(−x)?", a: ["spiegelen in de y-as", "spiegelen in de x-as", "1 naar links schuiven", "spiegelen in de oorsprong"], u: "x wordt vervangen door −x: dat is vermenigvuldigen t.o.v. de y-as met −1, dus spiegelen in de y-as. −f(x) is spiegelen in de x-as." },
          { q: "Het punt (2, 5) ligt op de grafiek van f. Welk punt ligt op de grafiek van y = 4 · f(x)?", a: ["(2, 20)", "(8, 5)", "(2, 9)", "(½, 5)"], u: "4 · f(x) is vermenigvuldigen t.o.v. de x-as: de y-waarde wordt 4 keer zo groot, x blijft. (2, 9) zou + 4 zijn." },
          { q: "Het punt (6, −1) ligt op de grafiek van f. Welk punt ligt op de grafiek van y = f(3x)?", a: ["(2, −1)", "(18, −1)", "(6, −3)", "(6, −⅓)"], u: "Je zoekt x met 3x = 6, dus x = 2. Daar is y = f(6) = −1. f(3x) maakt de grafiek 3 keer zo smal." },
          { q: "De grijze grafiek is y = √x. Welke formule hoort bij grafiek g?", fig: "h10vermquiz", a: ["y = −2√x", "y = √(−2x)", "y = −½√x", "y = 2√(−x)"], u: "g bestaat voor x ≥ 0 en ligt onder de x-as: gespiegeld in de x-as. Bij x = 4 is g = −4 = −2 · √4. √(−2x) en 2√(−x) bestaan alleen voor x ≤ 0." },
          { q: "y = x^{2} wordt eerst vermenigvuldigd t.o.v. de x-as met 3 en daarna 2 omlaag geschoven. Welke formule krijg je?", a: ["y = 3x^{2} − 2", "y = 3x^{2} − 6", "y = (3x − 2)^{2}", "y = 3(x − 2)^{2}"], u: "Na stap 1: y = 3x^{2}. Na stap 2: y = 3x^{2} − 2. 3x^{2} − 6 krijg je bij de omgekeerde volgorde: 3(x^{2} − 2)." },
          { q: "y = 2^{x} wordt vermenigvuldigd t.o.v. de x-as met −1. Wat is het bereik van de beeldgrafiek?", a: ["y < 0", "y > 0", "y > −1", "alle y"], u: "−2^{x} is altijd negatief: de grafiek ligt gespiegeld onder de x-as. Bereik y < 0, de asymptoot y = 0 blijft." },
          { q: "y = 1/x + 4 wordt vermenigvuldigd t.o.v. de x-as met 2. Wat wordt de horizontale asymptoot?", a: ["y = 8", "y = 4", "y = 6", "y = 2"], u: "2 · (1/x + 4) = 2/x + 8. De asymptoot y = 4 wordt y = 2 · 4 = 8." },
          { q: "Bij welke bewerking blijven de snijpunten met de x-as altijd op hun plaats?", a: ["vermenigvuldigen t.o.v. de x-as", "vermenigvuldigen t.o.v. de y-as", "translatie omhoog", "translatie naar rechts"], u: "Op de x-as is y = 0 en c · 0 = 0. Bij vermenigvuldigen t.o.v. de y-as schuiven de nulpunten juist op." },
          { q: "Welke formule hoort bij y = √x, vermenigvuldigd t.o.v. de y-as met ⅓?", a: ["y = √(3x)", "y = √(⅓x)", "y = ⅓√x", "y = 3√x"], u: "Vervang x door x/(⅓) = 3x: y = √(3x). De grafiek wordt 3 keer zo smal." }
        ],
        reken: [
          { gen: (R) => { const soort = R.kies(["xas", "yas", "fkx"]); let p, q; do { p = R.int(-5, 5); q = R.int(-6, 6); } while (p === 0 || q === 0);
            if (soort === "xas") { const c = R.kies([2, 3, -2, 0.5, -1, 4]), v = c * q;
              return { _id: "verm", _v: { soort, p, q, c }, q: `Het punt (${mn(p)}, ${mn(q)}) ligt op de grafiek van f. De grafiek wordt vermenigvuldigd t.o.v. de x-as met ${mn(c)}. Wat is de y-coördinaat van het beeldpunt?`, antwoord: v, hint: "T.o.v. de x-as veranderen de y-waarden.",
                stappen: ["T.o.v. de x-as: x blijft, y wordt vermenigvuldigd.", `y = ${mn(c)} · ${q < 0 ? "(" + mn(q) + ")" : mn(q)} = ${mn(v)}`, `Beeldpunt (${mn(p)}, ${mn(v)}).`] }; }
            if (soort === "yas") { const c = R.kies([2, 3, -2, 0.5, -1, 4]), v = c * p;
              return { _id: "verm", _v: { soort, p, q, c }, q: `Het punt (${mn(p)}, ${mn(q)}) ligt op de grafiek van f. De grafiek wordt vermenigvuldigd t.o.v. de y-as met ${mn(c)}. Wat is de x-coördinaat van het beeldpunt?`, antwoord: v, hint: "T.o.v. de y-as veranderen de x-waarden.",
                stappen: ["T.o.v. de y-as: y blijft, x wordt vermenigvuldigd.", `x = ${mn(c)} · ${p < 0 ? "(" + mn(p) + ")" : mn(p)} = ${mn(v)}`, `Beeldpunt (${mn(v)}, ${mn(q)}).`] }; }
            const k = R.kies([2, -1, 0.5, 4]), v = p / k;
            return { _id: "verm", _v: { soort, p, q, k }, q: `Het punt (${mn(p)}, ${mn(q)}) ligt op de grafiek van f. Op de grafiek van y = f(${k === -1 ? "−x" : mn(k) + "x"}) hoort daar een punt met y-coördinaat ${mn(q)} bij. Wat is de x-coördinaat van dat punt?`, antwoord: v, hint: "Zoek x zodat wat tussen de haakjes staat gelijk is aan " + mn(p) + ".",
              stappen: [`Je wilt f(${mn(p)}) krijgen, dus ${k === -1 ? "−x" : mn(k) + "x"} = ${mn(p)}.`, `x = ${mn(p)} / ${k < 0 ? "(" + mn(k) + ")" : mn(k)} = ${mn(v)}`, `Dit is vermenigvuldigen t.o.v. de y-as met ${mn(1 / k)}.`] }; } },
          { gen: (R) => { const n = R.int(1, 3), c = R.kies([2, 3, 4, 0.5]), v = n * c;
            return { _id: "nulpunt", _v: { n, c }, q: `f(x) = x^{2} − ${n * n}. De grafiek van f wordt vermenigvuldigd t.o.v. de y-as met ${mn(c)}. Wat is het positieve nulpunt van de beeldgrafiek?`, antwoord: v, hint: "Bereken eerst de nulpunten van f.",
              stappen: [`f heeft nulpunten x = −${n} en x = ${n}.`, `T.o.v. de y-as met ${mn(c)}: alle x-coördinaten worden ${mn(c)} keer zo groot.`, `Positief nulpunt: ${n} · ${mn(c)} = ${mn(v)}.`] }; } },
          { gen: (R) => { let b; do { b = R.int(-4, 4); } while (b === 0); const c = R.kies([2, 3, -1, -2, 0.5]), v = c * b;
            return { _id: "asymverm", _v: { b, c }, q: `De grafiek van y = 2^{x}${plusB(b)} wordt vermenigvuldigd t.o.v. de x-as met ${mn(c)}. De beeldgrafiek heeft een horizontale asymptoot y = … Welk getal hoort op de puntjes?`, antwoord: v, hint: "Welke asymptoot heeft de oorspronkelijke grafiek?",
              stappen: [`y = 2^{x}${plusB(b)} heeft asymptoot y = ${mn(b)}.`, `Alle y-waarden worden ${mn(c)} keer zo groot, ook die van de asymptoot.`, `y = ${mn(c)} · ${b < 0 ? "(" + mn(b) + ")" : mn(b)} = ${mn(v)}`] }; } },
          { gen: (R) => { const b = R.int(1, 5), c = R.kies([2, 3, 4]), eerstSchuif = R.kies([true, false]), v = eerstSchuif ? c * b : b;
            return { _id: "volgorde", _v: { b, c, eerstSchuif }, q: eerstSchuif ? `y = x^{2} wordt eerst ${b} omhoog geschoven en daarna vermenigvuldigd t.o.v. de x-as met ${c}. Wat is de y-coördinaat van de top?` : `y = x^{2} wordt eerst vermenigvuldigd t.o.v. de x-as met ${c} en daarna ${b} omhoog geschoven. Wat is de y-coördinaat van de top?`,
              antwoord: v, hint: "Volg de top (0, 0) stap voor stap.",
              stappen: eerstSchuif ? [`Na de translatie: y = x^{2} + ${b}, top (0, ${b}).`, `Daarna × ${c}: y = ${c}(x^{2} + ${b}) = ${c}x^{2} + ${c * b}, top (0, ${c * b}).`, `De y-coördinaat is ${v}.`]
                : [`Na × ${c}: y = ${c}x^{2}, top (0, 0).`, `Daarna ${b} omhoog: y = ${c}x^{2} + ${b}, top (0, ${b}).`, `De y-coördinaat is ${v}.`] }; } },
          { q: "y = 3√x wordt gespiegeld in de x-as. Bereken y bij x = 4 op de beeldgrafiek.", antwoord: -6, hint: "Spiegelen in de x-as: y = −f(x).", stappen: ["Beeldgrafiek: y = −3√x.", "x = 4: y = −3 · √4 = −3 · 2 = −6."] },
          { q: "Geef de formule van y = x^{3} na vermenigvuldigen t.o.v. de y-as met 2. Typ machten met ^, bijvoorbeeld y = (x/5)^2.", antwoord: zonderY(["y = (x/2)^3", "y=(0.5x)^3", "y=(1/2x)^3", "y=(½x)^3", "y=(x/2)³", "y=(0.5x)³", "y=(½x)³", "y=0.125x^3", "y=1/8x^3", "y=x^3/8", "y=0.125x³", "y=x³/8", "y=1/8x³", "y=(1/8)x^3", "y=⅛x^3", "y=⅛x³"]),
            hint: "T.o.v. de y-as: vervang x door x/2.", stappen: ["Vervang x door x/2: y = (x/2)^{3}.", "Uitgewerkt: y = x^{3}/8 = 0,125x^{3}."] }
        ],
        oefen: [
          { type: "koppel", q: "Koppel de formule aan de bewerking van de grafiek van f.",
            paren: [["y = 2 · f(x)", "×2 t.o.v. de x-as"], ["y = f(2x)", "×½ t.o.v. de y-as"], ["y = f(½x)", "×2 t.o.v. de y-as"], ["y = −f(x)", "spiegelen in de x-as"], ["y = f(−x)", "spiegelen in de y-as"], ["y = ½ · f(x)", "×½ t.o.v. de x-as"]],
            u: "Buiten f: t.o.v. de x-as met dezelfde factor. Binnen f: t.o.v. de y-as met de omgekeerde factor." },
          { type: "volgorde", q: "Zet de stappen op volgorde om van y = √x naar y = −2√(x + 1) + 3 te komen.",
            items: ["Begin met y = √x.", "Vermenigvuldig t.o.v. de x-as met −2: y = −2√x.", "Schuif 1 naar links: y = −2√(x + 1).", "Schuif 3 omhoog: y = −2√(x + 1) + 3."],
            u: "Eerst de vermenigvuldiging, dan de translatie (−1, 3). Andersom zou de 3 ook met −2 vermenigvuldigd worden." },
          { type: "sorteer", q: "Een grafiek wordt vermenigvuldigd t.o.v. de x-as met 3. Wat verandert en wat blijft gelijk?", groepen: ["verandert", "blijft gelijk"],
            items: [["snijpunten met de x-as", 1], ["x-coördinaat van de top", 1], ["y-coördinaat van de top (niet 0)", 0], ["verticale asymptoot", 1], ["horizontale asymptoot y = 2", 0], ["snijpunt met de y-as (niet in de oorsprong)", 0]],
            u: "T.o.v. de x-as veranderen alleen y-waarden. Alles wat met x te maken heeft blijft liggen, en y = 0 blijft 0." }
        ],
        open: [
          { q: "Leg uit waarom vermenigvuldigen t.o.v. de y-as met factor 2 de formule y = f(½x) geeft en niet y = f(2x). Gebruik een punt als voorbeeld.", a: "Bij factor 2 t.o.v. de y-as moet elk punt (p, q) van f naar (2p, q). Op de nieuwe grafiek moet dus bij x = 2p dezelfde waarde q horen als bij f in p. Met y = f(½x) klopt dat: f(½ · 2p) = f(p) = q. Met y = f(2x) krijg je bij x = 2p de waarde f(4p), dat is iets anders. Voorbeeld: f(x) = x^{2} − 4 heeft nulpunt 2; f(½x) heeft nulpunt 4 (breder), f(2x) heeft nulpunt 1 (smaller).", punten: ["punt (p, q) gaat naar (2p, q)", "f(½ · 2p) = f(p) = q", "f(2x) maakt de grafiek juist smaller"] }
        ],
        widgets: ["h10lab"]
      },

      // ================================================================ 10.3 Asymptotisch gedrag
      {
        id: "h10-3", nr: "10.3", titel: "Asymptotisch gedrag",
        kern: [
          "Een [[asymptoot]] is een lijn waar de grafiek steeds dichter bij komt, zonder hem op den duur te raken.",
          "Een [[verticale asymptoot]] x = p ligt waar de functie niet bestaat en de waarden onbegrensd groot of klein worden: waar een noemer 0 wordt, of waar het getal in een logaritme naar 0 gaat.",
          "Een [[horizontale asymptoot]] y = q beschrijft het gedrag voor heel grote of heel negatieve x: y komt dan steeds dichter bij q.",
          { fig: "h10asymp", bij: "y = 3 + 2/(x − 1): de noemer is 0 bij x = 1, en voor grote x wordt 2/(x − 1) bijna 0, dus y nadert 3." },
          { tabel: { kop: ["functie", "verticale asymptoot", "horizontale asymptoot"], rijen: [["y = a/(x − p) + q", "x = p", "y = q"], ["y = a · g^{x} + q", "geen", "y = q"], ["y = a · log_{g}(x − p) + q", "x = p", "geen"], ["y = √(x − p) + q", "geen (beginpunt)", "geen"], ["y = x^{2} of x^{3}", "geen", "geen"]] } },
          { fig: "h10explog", bij: "Exponentieel: alleen een horizontale asymptoot (hier y = −3). Logaritmisch: alleen een verticale asymptoot (hier x = −2)." },
          { kop: "Asymptoten berekenen" },
          { voorbeeld: { titel: "Asymptoten van y = (2x + 1)/(x − 3)", stappen: ["Verticaal: de noemer x − 3 is 0 bij x = 3, en de teller is daar 7 (niet 0). Dus x = 3.", "Horizontaal: deel teller en noemer door x: y = (2 + 1/x)/(1 − 3/x).", "Voor grote x gaan 1/x en 3/x naar 0, dus y nadert 2/1 = 2.", "Horizontale asymptoot: y = 2."] } },
          { voorbeeld: { titel: "Asymptoot na bewerken", stappen: ["f(x) = 2^{x} heeft asymptoot y = 0.", "g(x) = −3 · 2^{x + 1} + 5: eerst ×(−3) t.o.v. de x-as (y = 0 blijft y = 0), dan de translatie (−1, 5).", "Asymptoot van g: y = 5.", "−3 · 2^{x + 1} is altijd negatief, dus de grafiek ligt onder y = 5: bereik y < 5."] } },
          { widget: "h10asym" },
          { let: "Een asymptoot is een lijn: schrijf een vergelijking op, zoals x = 3 of y = 2. Alleen ‘3’ is geen asymptoot." },
          { tip: "Controleer met de tabel van je GR: vul x = 1000 en x = 100 000 in voor de horizontale asymptoot, en x vlak naast de verdachte waarde (zoals 2,99 en 3,01) voor de verticale." }
        ],
        begrippen: [
          ["Asymptoot", "Een lijn waar de grafiek steeds dichter bij komt zonder hem op den duur te raken."],
          ["Verticale asymptoot", "Een lijn x = p waar de functie niet bestaat en y onbegrensd groot of klein wordt."],
          ["Horizontale asymptoot", "Een lijn y = q die de grafiek nadert voor heel grote of heel negatieve x."],
          ["Asymptotisch gedrag", "Hoe een grafiek zich gedraagt ver weg (grote x) of vlak bij een waarde waar hij niet bestaat."],
          ["Noemer nul", "Waar de noemer 0 is en de teller niet, ligt bij een gebroken functie een verticale asymptoot."],
          ["Gedrag voor grote x", "Termen als 1/x, 5/x^{2} en 0,5^{x} naderen 0 als x heel groot wordt."],
          ["Grafiek boven of onder de asymptoot", "Volgt uit het teken van het deel dat naar 0 gaat, bijvoorbeeld −3 · 2^{x} is altijd negatief."]
        ],
        vragen: [
          { q: "Wat is de verticale asymptoot van y = 5/(x + 2) − 1?", a: ["x = −2", "x = 2", "x = −1", "y = −1"], u: "De noemer x + 2 is 0 bij x = −2. y = −1 is de horizontale asymptoot." },
          { q: "Wat is de horizontale asymptoot van y = 5/(x + 2) − 1?", a: ["y = −1", "y = 5", "y = 0", "x = −2"], u: "Voor grote x wordt 5/(x + 2) bijna 0, dus y nadert −1. Het is y = 1/x na vermenigvuldigen en de translatie (−2, −1)." },
          { q: "Welke asymptoot heeft y = 3 · 2^{x} − 4?", a: ["y = −4", "y = 3", "x = −4", "y = 0"], u: "3 · 2^{x} nadert 0 als x heel negatief wordt, dus y nadert −4. Een exponentiële functie heeft geen verticale asymptoot." },
          { q: "Welke asymptoot heeft y = log_{3}(x − 5)?", a: ["x = 5", "x = −5", "y = 5", "x = 0"], u: "Het getal in de logaritme moet positief zijn: x − 5 > 0, dus x > 5. Bij x = 5 ligt de verticale asymptoot." },
          { q: "Welke functie heeft géén asymptoot?", a: ["y = √(x − 3)", "y = 1/(x − 3)", "y = 2^{x − 3}", "y = log_{2}(x − 3)"], u: "De wortelgrafiek heeft een beginpunt (3, 0) en stijgt onbegrensd: geen asymptoot. De andere drie hebben er wel een." },
          { q: "Welke formule kan bij deze grafiek horen?", fig: "h10asymp", a: ["y = 3 + 2/(x − 1)", "y = 1 + 2/(x − 3)", "y = 3 + 2/(x + 1)", "y = 3 − 2/(x − 1)"], u: "De grafiek komt nooit bij x = 1 en nadert y = 3. Rechts van x = 1 ligt de tak boven y = 3, dus het deel 2/(x − 1) is daar positief: plusteken." },
          { q: "Wat is de horizontale asymptoot van y = (6x − 1)/(2x + 4)?", a: ["y = 3", "y = 6", "y = −¼", "y = −2"], u: "Deel teller en noemer door x: (6 − 1/x)/(2 + 4/x) nadert 6/2 = 3. x = −2 is de verticale asymptoot." },
          { q: "Wat gebeurt er met y = 4 − 2^{−x} als x heel groot wordt?", a: ["y nadert 4", "y nadert 0", "y wordt onbegrensd groot", "y nadert −2"], u: "2^{−x} = 1/2^{x} wordt bijna 0, dus y nadert 4 − 0 = 4." },
          { q: "y = 1/x wordt vermenigvuldigd t.o.v. de y-as met 3 en daarna 2 omhoog geschoven. Welke asymptoten heeft het resultaat?", a: ["x = 0 en y = 2", "x = 3 en y = 2", "x = 0 en y = 6", "x = 2 en y = 0"], u: "Vermenigvuldigen t.o.v. de y-as: x = 0 wordt 3 · 0 = 0 en y = 0 blijft. Daarna 2 omhoog: y = 2." },
          { q: "Hoe ligt de grafiek van y = 2^{x} − 3 ten opzichte van de lijn y = −3?", a: ["helemaal boven de lijn", "helemaal onder de lijn", "deels erboven, deels eronder", "hij snijdt de lijn één keer"], u: "2^{x} is altijd positief, dus 2^{x} − 3 is altijd groter dan −3." },
          { q: "y = (x + 1)/(x^{2} − 4). Welke verticale asymptoot heeft een positieve x?", a: ["x = 2", "x = 4", "x = −1", "x = 1"], u: "De noemer x^{2} − 4 is 0 bij x = 2 en x = −2. De teller is daar niet 0. De positieve is x = 2. x = −1 is een nulpunt." }
        ],
        reken: [
          { gen: (R) => { let a, b; do { a = R.int(-5, 5); b = R.int(-5, 5); } while (a === 0); const c = R.kies([1, 2, 3, -1, -2, 4, 5]), vert = R.kies([true, false]);
            const f = `y = ${mn(c)}/(${binnen(a)})${plusB(b)}`;
            return { _id: "gebrasym", _v: { a, b, c, vert }, q: `Geef de ${vert ? "verticale" : "horizontale"} asymptoot van ${f}. Typ bijvoorbeeld ${vert ? "x = 4" : "y = 4"}.`, antwoord: [vert ? `x = ${mn(a)}` : `y = ${mn(b)}`],
              hint: vert ? "Waar is de noemer 0?" : "Wat nadert de breuk voor heel grote x?",
              stappen: vert ? [`De noemer ${binnen(a)} is 0 bij x = ${mn(a)}.`, `Daar bestaat de functie niet: x = ${mn(a)}.`] : [`Voor grote x wordt ${mn(c)}/(${binnen(a)}) bijna 0.`, `y nadert dan ${mn(b)}: y = ${mn(b)}.`] }; } },
          { gen: (R) => { let a, b; do { a = R.int(-4, 4); b = R.int(-6, 6); } while (b === 0); const g = R.kies([2, 3, 5]), c = R.kies([1, 2, 3, -1, -4]);
            const f = `y = ${c === 1 ? "" : c === -1 ? "−" : mn(c) + " · "}${g}^{${binnen(a)}}${plusB(b)}`;
            return { _id: "expasym", _v: { a, b, c, g }, q: `Geef de vergelijking van de horizontale asymptoot van ${f}. Typ bijvoorbeeld y = 4.`, antwoord: [`y = ${mn(b)}`], hint: "Welk deel van de formule nadert 0?",
              stappen: [`${g}^{${binnen(a)}} nadert 0 als x heel negatief wordt, en dus ook ${c === 1 ? "" : mn(c) + " · "}${g}^{${binnen(a)}}.`, `Dan nadert y het getal ${mn(b)}: y = ${mn(b)}.`] }; } },
          { gen: (R) => { let a; do { a = R.int(-6, 6); } while (a === 0); const b = R.int(-3, 3), g = R.kies([2, 3, 10]), c = R.kies([1, 2, -1]);
            const f = `y = ${factor(c)}${g === 10 ? "log" : `log_{${g}}`}(${binnen(a)})${plusB(b)}`;
            return { _id: "logasym", _v: { a, b, c, g }, q: `Geef de vergelijking van de verticale asymptoot van ${f}. Typ bijvoorbeeld x = 4.`, antwoord: [`x = ${mn(a)}`], hint: "In een logaritme moet een positief getal staan.",
              stappen: [`${binnen(a)} > 0 geeft x > ${mn(a)}.`, `Als x naar ${mn(a)} gaat, gaat het getal in de logaritme naar 0 en wordt de logaritme onbegrensd groot of klein.`, `Verticale asymptoot: x = ${mn(a)}.`] }; } },
          { gen: (R) => { let p, k, q, m; do { p = R.kies([2, 3, 4, 6, 8]); k = R.kies([1, 2, 4]); q = R.int(-5, 5); m = R.int(1, 6); } while (p * m === q * k || q === 0); const v = p / k;
            const noemer = `${k === 1 ? "" : k}x + ${m}`, teller = `${p}x${plusB(q)}`;
            return { _id: "breukha", _v: { p, k, q, m }, q: `De horizontale asymptoot van y = (${teller})/(${noemer}) is y = … Welk getal hoort op de puntjes?`, antwoord: v, hint: "Deel teller en noemer door x.",
              stappen: [`Deel teller en noemer door x: y = (${p} ${q < 0 ? "−" : "+"} ${Math.abs(q)}/x)/(${k} + ${m}/x).`, `Voor grote x gaan ${Math.abs(q)}/x en ${m}/x naar 0.`, `y nadert ${p}/${k} = ${mn(v)}.`] }; } },
          { gen: (R) => { let b; do { b = R.int(-5, 5); } while (b === 0); const c = R.kies([1, 2, 3, -1, -2]), teken = c > 0 ? ">" : "<";
            const f = `y = ${c === 1 ? "" : c === -1 ? "−" : mn(c) + " · "}2^{x}${plusB(b)}`;
            return { _id: "bereik", _v: { b, c }, q: `Geef het bereik van ${f}. Typ bijvoorbeeld y > 3 of y < 3.`, antwoord: [`y ${teken} ${mn(b)}`, `${mn(b)} ${teken === ">" ? "<" : ">"} y`], hint: "Waar ligt de asymptoot, en ligt de grafiek erboven of eronder?",
              stappen: [`De asymptoot is y = ${mn(b)}.`, `${c === 1 ? "" : mn(c) + " · "}2^{x} is altijd ${c > 0 ? "positief" : "negatief"}, dus de grafiek ligt ${c > 0 ? "boven" : "onder"} de asymptoot.`, `Bereik: y ${teken} ${mn(b)}.`] }; } },
          { q: "y = 2^{x} wordt eerst vermenigvuldigd t.o.v. de x-as met 3 en daarna 4 omlaag geschoven. Geef de vergelijking van de asymptoot.", antwoord: ["y = −4"], hint: "Volg de asymptoot y = 0 door beide stappen.", stappen: ["y = 2^{x} heeft asymptoot y = 0.", "× 3 t.o.v. de x-as: 3 · 0 = 0, dus nog steeds y = 0.", "4 omlaag: y = −4."] }
        ],
        oefen: [
          { type: "sorteer", q: "Welke asymptoten heeft de grafiek?", groepen: ["verticaal én horizontaal", "alleen horizontaal", "alleen verticaal"],
            items: [["y = 1/(x − 2)", 0], ["y = 3 + 4/x", 0], ["y = (2x + 1)/(x − 3)", 0], ["y = 2^{x} + 1", 1], ["y = 5 − 0,5^{x}", 1], ["y = log_{2}(x)", 2], ["y = 3 · log(x + 4)", 2]],
            u: "Gebroken functies hebben er meestal twee, exponentiële alleen een horizontale en logaritmische alleen een verticale." },
          { type: "invul", q: "Vul in.", tekst: "Bij y = 7/(x − 4) + 2 is de noemer nul als x = {4}. Daar ligt de {verticale} asymptoot. Voor grote x nadert 7/(x − 4) het getal {0}, dus de horizontale asymptoot is y = {2}.",
            extra: ["−4", "horizontale", "7"], u: "Noemer nul geeft de verticale, het gedrag voor grote x de horizontale asymptoot." }
        ],
        open: [
          { q: "Leg uit waarom y = 2^{x} geen verticale asymptoot heeft en y = log_{2}(x) wel.", a: "2^{x} kun je voor elke x uitrekenen, ook voor negatieve x. Er is dus geen x-waarde waar de functie ophoudt te bestaan en onbegrensd wordt, dus geen verticale asymptoot. Bij log_{2}(x) moet x positief zijn. Als x van rechts naar 0 gaat, wordt log_{2}(x) steeds negatiever zonder grens (log_{2}(0,001) ≈ −10). Daarom is x = 0 een verticale asymptoot.", punten: ["2^{x} bestaat voor alle x", "log_{2}(x) bestaat alleen voor x > 0", "bij x naar 0 wordt log_{2}(x) onbegrensd negatief", "dus x = 0 is verticale asymptoot"] }
        ],
        widgets: ["h10asym"]
      },

      // ================================================================ 10.4 Formules herleiden
      {
        id: "h10-4", nr: "10.4", titel: "Formules herleiden",
        kern: [
          "Bij [[herleiden]] schrijf je een formule om naar een andere vorm die precies dezelfde functie geeft. Zo herken je een formule als een bewerkte standaardfunctie, of maak je een variabele vrij.",
          { kop: "Machten en wortels" },
          { tabel: { kop: ["vorm", "als macht van x"], rijen: [["√x", "x^{1/2} = x^{0,5}"], ["derdemachtswortel van x", "x^{1/3}"], ["1/x^{2}", "x^{−2}"], ["1/√x", "x^{−0,5}"], ["x√x", "x^{1,5}"], ["√(x^{3})", "x^{3/2} = x^{1,5}"]] } },
          { voorbeeld: { titel: "Schrijf y = 6/(2√x) in de vorm a · x^{n}", stappen: ["6/2 = 3, dus y = 3/√x.", "1/√x = 1/x^{0,5} = x^{−0,5}.", "y = 3x^{−0,5}."] } },
          { kop: "Breuken splitsen en samennemen" },
          "Een breuk met een som in de teller kun je [[splitsen]]: (a + b)/c = a/c + b/c. Andersom kun je breuken met dezelfde noemer [[samennemen]].",
          { voorbeeld: { titel: "Herken een verschoven hyperbool", stappen: ["y = (3x − 5)/(x − 2).", "Schrijf de teller met de noemer erin: 3x − 5 = 3(x − 2) + 1.", "y = (3(x − 2) + 1)/(x − 2) = 3 + 1/(x − 2).", "Dit is y = 1/x na de translatie (2, 3): asymptoten x = 2 en y = 3."] } },
          { kop: "Een variabele vrijmaken" },
          { voorbeeld: { titel: "Maak x vrij uit y = 2√(x − 1) + 3", stappen: ["y − 3 = 2√(x − 1)", "(y − 3)/2 = √(x − 1)", "Kwadrateer: ((y − 3)/2)^{2} = x − 1", "x = ((y − 3)/2)^{2} + 1 = ¼(y − 3)^{2} + 1, voor y ≥ 3."] } },
          { voorbeeld: { titel: "Maak x vrij uit y = 5 · 2^{x}", stappen: ["Deel door 5: 2^{x} = y/5.", "Gebruik de logaritme: x = log_{2}(y/5)."] } },
          { tip: "Aantonen dat twee formules gelijk zijn: werk één kant uit tot je precies de andere krijgt. Controleer daarna met een getal, bijvoorbeeld x = 2 in beide formules." },
          { let: "√(a + b) is niet √a + √b, en 1/(a + b) is niet 1/a + 1/b. Splitsen mag alleen bij een som in de teller." },
          { ezel: "Wortel = macht ½, derdemachtswortel = macht ⅓, 1 gedeeld door = negatieve macht." }
        ],
        begrippen: [
          ["Herleiden", "Een formule omschrijven naar een andere vorm die dezelfde functie geeft."],
          ["Gebroken exponent", "Een exponent als ½ of ⅓: x^{1/2} = √x, x^{1/3} is de derdemachtswortel van x."],
          ["Negatieve exponent", "x^{−n} = 1/x^{n}."],
          ["Breuk splitsen", "(a + b)/c = a/c + b/c. Alleen bij een som in de teller."],
          ["Breuken samennemen", "Breuken met dezelfde noemer optellen: a/c + b/c = (a + b)/c."],
          ["Vrijmaken", "Een formule omschrijven zodat één variabele alleen links staat, bijvoorbeeld x = … uit y = …"],
          ["Aantonen", "Laten zien met algebra dat twee formules precies gelijk zijn."],
          ["Teller met de noemer erin schrijven", "Truc om (ax + b)/(x − p) te schrijven als a + c/(x − p)."]
        ],
        vragen: [
          { q: "Schrijf 4/√x in de vorm a · x^{n}.", a: ["4x^{−0,5}", "4x^{0,5}", "4x^{−2}", "0,25x^{−0,5}"], u: "√x = x^{0,5} en 1 gedeeld door een macht geeft een negatieve exponent: 4/x^{0,5} = 4x^{−0,5}." },
          { q: "x^{2} · √x = …", a: ["x^{2,5}", "x^{1}", "x^{1,5}", "x^{2,25}"], u: "√x = x^{0,5}. Exponenten optellen: 2 + 0,5 = 2,5. Vermenigvuldigen (2 · 0,5 = 1) is fout." },
          { q: "(x^{2} + 6x)/x = … (x ≠ 0)", a: ["x + 6", "x + 6x", "x^{2} + 6", "7x"], u: "Splits: x^{2}/x + 6x/x = x + 6." },
          { q: "Welke formule is gelijk aan y = (2x + 7)/(x + 3)?", a: ["y = 2 + 1/(x + 3)", "y = 2 + 7/(x + 3)", "y = 7 + 2/(x + 3)", "y = 2 − 1/(x + 3)"], u: "2x + 7 = 2(x + 3) + 1, dus y = 2 + 1/(x + 3). Controle met x = 0: 7/3 en 2 + ⅓ zijn gelijk." },
          { q: "Maak x vrij uit y = 3x − 6.", a: ["x = ⅓y + 2", "x = 3y + 6", "x = ⅓y − 6", "x = ⅓y − 2"], u: "y + 6 = 3x, dus x = (y + 6)/3 = ⅓y + 2." },
          { q: "Maak x vrij uit y = √x + 4 (met y ≥ 4).", a: ["x = (y − 4)^{2}", "x = y^{2} − 4", "x = √(y − 4)", "x = y^{2} − 16"], u: "√x = y − 4 en kwadrateren geeft x = (y − 4)^{2}. Eerst de 4 wegwerken, dan pas kwadrateren." },
          { q: "Maak x vrij uit y = 3^{x}.", a: ["x = log_{3}(y)", "x = y^{1/3}", "x = y/3", "x = log_{y}(3)"], u: "3^{x} = y betekent per definitie x = log_{3}(y). y^{1/3} hoort bij y = x^{3}." },
          { q: "Welke bewering is waar?", a: ["√(4x) = 2√x", "√(x + 9) = √x + 3", "1/(x + 2) = 1/x + ½", "(x + 3)^{2} = x^{2} + 9"], u: "√(4x) = √4 · √x = 2√x klopt: bij een product mag je de wortel splitsen. Bij een som niet; neem x = 16: √25 = 5 maar √16 + 3 = 7." },
          { q: "Welke formule is gelijk aan y = 8 · 2^{x}?", a: ["y = 2^{x + 3}", "y = 16^{x}", "y = 2^{3x}", "y = 2^{x + 8}"], u: "8 = 2^{3}, dus 8 · 2^{x} = 2^{3} · 2^{x} = 2^{x + 3}. Dat is ook een translatie 3 naar links." },
          { q: "Schrijf y = (x − 1)(x + 5) in topvorm.", a: ["y = (x + 2)^{2} − 9", "y = (x − 2)^{2} − 9", "y = (x + 2)^{2} − 5", "y = (x + 4)^{2} − 5"], u: "y = x^{2} + 4x − 5 = (x + 2)^{2} − 4 − 5 = (x + 2)^{2} − 9. Controle met x = 1: 0 en 9 − 9 = 0." },
          { q: "Schrijf de derdemachtswortel van x^{2} als macht van x.", a: ["x^{2/3}", "x^{3/2}", "x^{6}", "x^{−1}"], u: "Derdemachtswortel = macht ⅓: (x^{2})^{1/3} = x^{2/3}." }
        ],
        reken: [
          { gen: (R) => { const B = R.kies([2, 3, 4]), k = R.kies([2, 3, 5, 6]), A = k * B, n = R.int(1, 3);
            const vorm = [`${k}x^-${n}`, `${k}x^(-${n})`, `${k}*x^-${n}`, `${k}*x^(-${n})`];
            return { _id: "negexp", _v: { A, B, n }, q: `Schrijf y = ${A}/(${B}x${n === 1 ? "" : `^{${n}}`}) in de vorm y = a · x^{p}. Typ bijvoorbeeld 7x^-4.`, antwoord: zonderY(vorm.map((s) => "y=" + s)),
              hint: "Deel eerst de getallen, gebruik dan 1/x^{n} = x^{−n}.", stappen: [`${A}/${B} = ${k}, dus y = ${k}/x${n === 1 ? "" : `^{${n}}`}.`, `1/x${n === 1 ? "" : `^{${n}}`} = x^{−${n}}.`, `y = ${k}x^{−${n}}`] }; } },
          { gen: (R) => { const m = R.int(1, 4), deel = R.kies([true, false]), v = deel ? m - 0.5 : m + 0.5;
            return { _id: "wortexp", _v: { m, deel }, q: `Schrijf ${deel ? `x^{${m}}/√x` : `x^{${m}} · √x`} als x^{p}. Bereken p.`, antwoord: v, hint: "√x = x^{0,5}.",
              stappen: ["√x = x^{0,5}.", deel ? `Delen: exponenten aftrekken, ${m} − 0,5 = ${nl(v)}.` : `Vermenigvuldigen: exponenten optellen, ${m} + 0,5 = ${nl(v)}.`, `p = ${nl(v)}`] }; } },
          { gen: (R) => { let p, r, q, c; do { p = R.kies([2, 3, 4, 5]); r = R.int(-4, 4); q = R.int(-9, 9); c = q + p * r; } while (r === 0 || q === 0 || c === 0);
            return { _id: "hyperbool", _v: { p, r, q }, q: `Schrijf y = (${p}x${plusB(q)})/(${binnen(r)}) in de vorm y = ${p} + c/(${binnen(r)}). Bereken c.`, antwoord: c, hint: `Schrijf de teller als ${p}(${binnen(r)}) + c.`,
              stappen: [`${p}(${binnen(r)}) = ${p}x${plusB(-p * r)}.`, `De teller is ${p}x${plusB(q)}, dus c = ${mn(q)} − ${-p * r < 0 ? "(" + mn(-p * r) + ")" : mn(-p * r)} = ${mn(c)}.`, `y = ${p} + ${mn(c)}/(${binnen(r)})`] }; } },
          { gen: (R) => { const a = R.kies([2, 3, 4]), b = R.int(-3, 5), d = R.int(-4, 6), t = R.int(1, 5), Y = d + a * t, v = t * t + b;
            return { _id: "vrijwortel", _v: { a, b, d, Y }, q: `y = ${a}√(${binnen(b)})${plusB(d)}. Voor welke x is y = ${mn(Y)}?`, antwoord: v, hint: "Werk de bewerkingen in omgekeerde volgorde terug.",
              stappen: [`${a}√(${binnen(b)}) = ${mn(Y)} ${d < 0 ? "+" : "−"} ${Math.abs(d)} = ${mn(a * t)}`, `√(${binnen(b)}) = ${mn(a * t)}/${a} = ${t}`, `${binnen(b)} = ${t}^{2} = ${t * t}, dus x = ${mn(v)}.`] }; } },
          { gen: (R) => { const k = R.kies([2, 3, 4, 5]), m = R.kies([3, 5, 6, 7, 10, 12]), Y = k * m, v = rond(log2(m), 2);
            return { _id: "vrijexp", _v: { k, Y }, q: `y = ${k} · 2^{x}. Voor welke x is y = ${Y}? Rond af op 2 decimalen.`, antwoord: v, tol: 0.011, hint: "Deel eerst door " + k + " en gebruik dan de logaritme.",
              stappen: [`2^{x} = ${Y}/${k} = ${m}`, `x = log_{2}(${m})`, `x ≈ ${nl(v, 2)}`] }; } },
          { q: "Schrijf y = (x^{2} − 9)/(x − 3) zo eenvoudig mogelijk (x ≠ 3).", antwoord: zonderY(["y = x + 3", "y=3+x"]), hint: "x^{2} − 9 is een verschil van twee kwadraten.", stappen: ["x^{2} − 9 = (x − 3)(x + 3).", "Deel teller en noemer door x − 3: y = x + 3 (voor x ≠ 3)."] }
        ],
        oefen: [
          { type: "koppel", q: "Koppel elke vorm aan de macht van x.", paren: [["√x", "x^{0,5}"], ["1/x", "x^{−1}"], ["1/x^{2}", "x^{−2}"], ["x√x", "x^{1,5}"], ["1/√x", "x^{−0,5}"]], u: "Wortel = exponent ½, delen = negatieve exponent, en bij vermenigvuldigen tel je exponenten op." },
          { type: "sorteer", q: "Klopt de herleiding?", groepen: ["klopt", "klopt niet"],
            items: [["√(9x) = 3√x", 0], ["(x + 4)/2 = ½x + 2", 0], ["2^{x + 1} = 2 · 2^{x}", 0], ["x^{2} · x^{3} = x^{5}", 0], ["√(x + 4) = √x + 2", 1], ["2/(x + 1) = 2/x + 2", 1], ["(2x)^{3} = 2x^{3}", 1], ["3^{x} · 3^{x} = 9^{2x}", 1]],
            u: "Controleer twijfelgevallen met een getal. 3^{x} · 3^{x} = 3^{2x} = 9^{x}, niet 9^{2x}. (2x)^{3} = 8x^{3}." },
          { type: "volgorde", q: "Zet de stappen op volgorde om x vrij te maken uit y = 4 + 2^{x − 1}.", items: ["y = 4 + 2^{x − 1}", "y − 4 = 2^{x − 1}", "x − 1 = log_{2}(y − 4)", "x = log_{2}(y − 4) + 1"], u: "Werk van buiten naar binnen: eerst de + 4 weg, dan de macht met een logaritme opheffen, dan de − 1." }
        ],
        open: [
          { q: "Toon aan dat (4x + 3)/(x + 1) = 4 − 1/(x + 1) en leg uit wat deze vorm zegt over de asymptoten.", a: "Werk de rechterkant uit: 4 − 1/(x + 1) = 4(x + 1)/(x + 1) − 1/(x + 1) = (4x + 4 − 1)/(x + 1) = (4x + 3)/(x + 1). Dat is de linkerkant. De vorm 4 − 1/(x + 1) is y = 1/x gespiegeld in de x-as en verschoven over (−1, 4). Dus de asymptoten zijn x = −1 en y = 4.", punten: ["4 schrijven als 4(x + 1)/(x + 1)", "breuken samennemen tot (4x + 3)/(x + 1)", "asymptoten x = −1 en y = 4"] }
        ]
      },

      // ================================================================ 10.5 Parameters
      {
        id: "h10-5", nr: "10.5", titel: "Parameters",
        kern: [
          "Een [[parameter]] is een letter in een formule die voor een vast getal staat, zoals p in y = x^{2} + p. Elke waarde van p geeft een andere grafiek: samen vormen ze een [[familie van grafieken]].",
          "Bij de [[invloed van de parameter]] onderzoek je wat er met de grafiek gebeurt als p verandert. Vaak is dat een translatie of een vermenigvuldiging.",
          { fig: "h10familie", bij: "y = x^{2} − 4x + p: een grotere p schuift de parabool omhoog. Bij p = 4 raakt hij de x-as in (2, 0)." },
          { tabel: { kop: ["formule", "invloed van p"], rijen: [["y = f(x) + p", "schuift p omhoog"], ["y = f(x − p)", "schuift p naar rechts"], ["y = p · f(x)", "vermenigvuldigt t.o.v. de x-as met p"], ["y = f(px)", "vermenigvuldigt t.o.v. de y-as met 1/p"]] } },
          { kop: "De parameter berekenen" },
          "Gaat de grafiek door een gegeven punt, dan vul je de coördinaten in en los je de vergelijking op naar de parameter.",
          { voorbeeld: { titel: "Door een punt", stappen: ["f(x) = p · √x + 2 gaat door (9, 14).", "Invullen: 14 = p · √9 + 2 = 3p + 2.", "3p = 12, dus p = 4."] } },
          "Bij raken, snijden of geen gemeenschappelijk punt maak je een vergelijking en kijk je naar het aantal oplossingen. Bij een kwadratische vergelijking gebruik je de [[discriminant]] D = b^{2} − 4ac.",
          { voorbeeld: { titel: "Raken aan een lijn", stappen: ["Voor welke p raakt y = x^{2} + p de lijn y = 4x?", "x^{2} + p = 4x, dus x^{2} − 4x + p = 0.", "Raken: precies één oplossing, dus D = 16 − 4p = 0.", "p = 4. Raakpunt: x^{2} − 4x + 4 = 0 geeft x = 2, dus (2, 8)."] } },
          { tabel: { kop: ["discriminant", "aantal oplossingen", "in de grafiek"], rijen: [["D > 0", "2", "twee snijpunten"], ["D = 0", "1", "raken"], ["D < 0", "0", "geen gemeenschappelijk punt"]] } },
          { widget: "h10param" },
          { let: "Verwar parameter en variabele niet: x verandert langs één grafiek, p kies je vast en bepaalt welke grafiek uit de familie je bekijkt." },
          { tip: "Met de GR: voer de formule in met een paar waarden voor p (Y1 met p = 1, Y2 met p = 2) om de invloed te zien. De exacte waarde bereken je algebraïsch." }
        ],
        begrippen: [
          ["Parameter", "Een letter in een formule die voor een vast getal staat, zoals p in y = x^{2} + p."],
          ["Familie van grafieken", "Alle grafieken die je krijgt door de parameter verschillende waarden te geven."],
          ["Invloed van de parameter", "Wat er met de grafiek gebeurt als de parameter groter of kleiner wordt."],
          ["Discriminant", "D = b^{2} − 4ac bij ax^{2} + bx + c = 0; geeft het aantal oplossingen."],
          ["Raken", "Precies één gemeenschappelijk punt waar de grafieken elkaar niet kruisen; bij een kwadratische vergelijking D = 0."],
          ["Snijpunt", "Een punt dat op beide grafieken ligt; vind je door de formules gelijk te stellen."],
          ["Punt invullen", "Gaat een grafiek door (a, b), dan geldt f(a) = b. Daarmee bereken je de parameter."]
        ],
        vragen: [
          { q: "f(x) = x^{2} + p. Wat gebeurt er met de grafiek als p met 3 toeneemt?", a: ["hij schuift 3 omhoog", "hij schuift 3 naar rechts", "hij wordt 3 keer zo steil", "hij schuift 3 naar links"], u: "p staat buiten het kwadraat en wordt bij alle y-waarden opgeteld: verschuiving omhoog." },
          { q: "f(x) = (x − p)^{2}. Waar ligt de top?", a: ["(p, 0)", "(−p, 0)", "(0, p)", "(0, −p)"], u: "Dit is y = x^{2} na de translatie (p, 0). De top ligt waar x − p = 0, dus bij x = p." },
          { q: "f(x) = p · 2^{x} gaat door (3, 40). Bereken p.", a: ["p = 5", "p = 6⅔", "p = 13⅓", "p = 320"], u: "40 = p · 2^{3} = 8p, dus p = 5. Delen door 3 of door 2 · 3 = 6 is fout: 2^{3} = 8." },
          { q: "Voor welke p gaat y = px + 3 door (2, 11)?", a: ["p = 4", "p = 7", "p = 5,5", "p = 8"], u: "11 = 2p + 3, dus 2p = 8 en p = 4." },
          { q: "Voor welke p raakt y = x^{2} + 6x + p de x-as?", a: ["p = 9", "p = 36", "p = 3", "p = −9"], u: "D = 36 − 4p = 0 geeft p = 9. Controle: x^{2} + 6x + 9 = (x + 3)^{2}." },
          { q: "Hoeveel snijpunten hebben y = x^{2} en y = 2x + p als p = −3?", a: ["geen", "één", "twee", "dat hangt van x af"], u: "x^{2} = 2x − 3 geeft x^{2} − 2x + 3 = 0, D = 4 − 12 = −8 < 0: geen oplossingen." },
          { q: "f(x) = p/x. Hoe ontstaat de grafiek bij p = −1 uit die bij p = 1?", a: ["spiegelen in de x-as", "1 omlaag schuiven", "2 naar links schuiven", "vermenigvuldigen t.o.v. de y-as met 2"], u: "−1/x = −(1/x): alle y-waarden krijgen het andere teken, dus spiegelen in de x-as. (Bij 1/x geeft spiegelen in de y-as toevallig dezelfde grafiek.)" },
          { q: "In de familie y = x^{2} − 2px + 1 heeft de top x-coördinaat p. Voor welke p ligt de top op de y-as?", a: ["p = 0", "p = 1", "p = −1", "p = ½"], u: "Op de y-as is x = 0, dus p = 0. Dan is y = x^{2} + 1 met top (0, 1)." },
          { q: "y = p · log_{2}(x) gaat door (8, 12). Bereken p.", a: ["p = 4", "p = 1,5", "p = 36", "p = 3"], u: "log_{2}(8) = 3, dus 12 = 3p en p = 4. Met 12/8 = 1,5 vergeet je de logaritme." },
          { q: "Voor welke p heeft x^{2} + 4x + p = 0 twee oplossingen?", a: ["p < 4", "p > 4", "p = 4", "p < −4"], u: "D = 16 − 4p > 0 geeft 4p < 16, dus p < 4." }
        ],
        reken: [
          { gen: (R) => { let p; do { p = R.int(-4, 6); } while (p === 0); const k = R.int(2, 5), d = R.int(-5, 5), Y = p * k + d;
            return { _id: "pwortel", _v: { k, d, Y }, q: `f(x) = p · √x${plusB(d)} gaat door (${k * k}, ${mn(Y)}). Bereken p.`, antwoord: p, hint: "Vul x = " + k * k + " en y = " + mn(Y) + " in.",
              stappen: [`${mn(Y)} = p · √${k * k}${plusB(d)} = ${k}p${plusB(d)}`, `${k}p = ${mn(Y - d)}`, `p = ${mn(p)}`] }; } },
          { gen: (R) => { const b = R.kies([2, 4, 6, 8, 10, -2, -4, -6]), v = (b * b) / 4;
            return { _id: "raakx", _v: { b }, q: `Voor welke p raakt de grafiek van y = x^{2}${plusX(b)} + p de x-as?`, antwoord: v, hint: "Raken: D = 0.",
              stappen: [`x^{2}${plusX(b)} + p = 0 moet precies één oplossing hebben.`, `D = ${b < 0 ? "(" + mn(b) + ")" : b}^{2} − 4 · 1 · p = ${b * b} − 4p = 0`, `p = ${b * b}/4 = ${v}`] }; } },
          { gen: (R) => { const m = R.kies([2, 4, 6, 8, -2, -4]), v = (m * m) / 4;
            return { _id: "raaklijn", _v: { m }, q: `Voor welke p raakt de grafiek van y = x^{2} + p de lijn y = ${mn(m)}x?`, antwoord: v, hint: "Stel gelijk, herleid op 0 en gebruik D = 0.",
              stappen: [`x^{2} + p = ${mn(m)}x geeft x^{2}${plusX(-m)} + p = 0.`, `D = ${m * m} − 4p = 0`, `p = ${m * m}/4 = ${v}`] }; } },
          { gen: (R) => { const g = R.kies([2, 3]), k = R.int(1, 3), p = R.kies([2, 3, 4, 5, -2, -3]), Y = p * Math.pow(g, k);
            return { _id: "pexp", _v: { g, k, Y }, q: `f(x) = p · ${g}^{x} gaat door (${k}, ${mn(Y)}). Bereken p.`, antwoord: p, hint: "Vul het punt in en reken " + g + "^{" + k + "} uit.",
              stappen: [`${mn(Y)} = p · ${g}^{${k}} = ${Math.pow(g, k)}p`, `p = ${mn(Y)}/${Math.pow(g, k)} = ${mn(p)}`] }; } },
          { gen: (R) => { const a = R.kies([2, 3, 5, -1, 0, -3]); let t; do { t = R.int(-4, 4); } while (t === 0); const p = t * (a - 1), Y = t + 2;
            return { _id: "pbreuk", _v: { a, Y }, q: `f(x) = p/(x − 1) + 2 gaat door (${mn(a)}, ${mn(Y)}). Bereken p.`, antwoord: p, hint: "Vul het punt in en werk de + 2 eerst weg.",
              stappen: [`${mn(Y)} = p/(${mn(a)} − 1) + 2 = p/${a - 1 < 0 ? "(" + mn(a - 1) + ")" : mn(a - 1)} + 2`, `p/${a - 1 < 0 ? "(" + mn(a - 1) + ")" : mn(a - 1)} = ${mn(t)}`, `p = ${mn(t)} · ${a - 1 < 0 ? "(" + mn(a - 1) + ")" : mn(a - 1)} = ${mn(p)}`] }; } },
          { q: "Voor welke p (niet 0) heeft de grafiek van y = px^{2} + 4x + 1 precies één punt met de x-as gemeen?", antwoord: 4, hint: "a = p, b = 4, c = 1. Gebruik D = 0.", stappen: ["D = 4^{2} − 4 · p · 1 = 16 − 4p.", "D = 0 geeft p = 4.", "Controle: 4x^{2} + 4x + 1 = (2x + 1)^{2}, raakt in x = −½."] }
        ],
        oefen: [
          { type: "sorteer", q: "Wat doet de parameter p met de grafiek?", groepen: ["omhoog of omlaag", "naar links of rechts", "vermenigvuldigen"],
            items: [["y = 2^{x} + p", 0], ["y = √x + p", 0], ["y = sin(x) + p", 0], ["y = (x − p)^{2}", 1], ["y = log(x + p)", 1], ["y = √(x − p)", 1], ["y = p · x^{2}", 2], ["y = p/x", 2]],
            u: "p erbij opgeteld: verticaal. p binnen de functie bij x: horizontaal. p als factor: vermenigvuldigen." },
          { type: "volgorde", q: "Zet de stappen op volgorde: voor welke p raakt de parabool de lijn?", items: ["Stel de twee formules aan elkaar gelijk.", "Herleid op nul: ax^{2} + bx + c = 0.", "Schrijf de discriminant op met p erin.", "Los D = 0 op naar p.", "Controleer met de GR of de grafieken elkaar raken."], u: "Raken betekent precies één oplossing, dus D = 0." }
        ],
        open: [
          { q: "Onderzoek voor welke waarden van p de grafiek van f(x) = x^{2} + p de lijn y = 2x snijdt (twee punten), raakt of mist.", a: "Gelijkstellen: x^{2} + p = 2x, dus x^{2} − 2x + p = 0. D = (−2)^{2} − 4 · 1 · p = 4 − 4p. Twee snijpunten als D > 0: 4 − 4p > 0, dus p < 1. Raken als D = 0: p = 1 (raakpunt x = 1, dus (1, 2)). Geen gemeenschappelijk punt als D < 0: p > 1.", punten: ["x^{2} − 2x + p = 0", "D = 4 − 4p", "p < 1 twee snijpunten, p = 1 raken, p > 1 geen"] }
        ],
        widgets: ["h10param"]
      },

      // ================================================================ 10.6 Samengestelde functies
      {
        id: "h10-6", nr: "10.6", titel: "Samengestelde functies",
        kern: [
          "Bij een [[samengestelde functie]] voer je functies na elkaar uit: de uitkomst van de eerste functie is de invoer van de tweede.",
          "Je kunt dat zien als een [[ketting]] van schakels. Bij y = 2√(x − 3) is de ketting: trek 3 af, neem de wortel, vermenigvuldig met 2.",
          { fig: "h10ketting", bij: "De ketting van y = 2√(x − 3). Onder de schakels zie je wat er met x = 7 gebeurt." },
          { formule: "y = f(g(x)): eerst g (binnenste functie), dan f (buitenste functie)" },
          "De [[binnenste functie]] werkt als eerste op x. De [[buitenste functie]] werkt op de uitkomst daarvan.",
          "Ook de bewerkingen uit dit hoofdstuk zijn kettingen: y = c · f(x − a) + b betekent: trek a af, pas f toe, vermenigvuldig met c, tel b op.",
          { voorbeeld: { titel: "Ontleden", stappen: ["y = (3x − 1)^{5}.", "Wat gebeurt er eerst met x? 3x − 1 uitrekenen: binnenste functie u = 3x − 1.", "Daarna tot de macht 5: buitenste functie y = u^{5}.", "Dus y = f(g(x)) met g(x) = 3x − 1 en f(u) = u^{5}."] } },
          { voorbeeld: { titel: "Opbouwen en uitrekenen", stappen: ["f(x) = x^{2} + 1 en g(x) = √x.", "f(g(x)) = (√x)^{2} + 1 = x + 1, maar alleen voor x ≥ 0.", "g(f(x)) = √(x^{2} + 1), voor alle x.", "f(g(4)) = f(2) = 5 en g(f(4)) = g(17) = √17 ≈ 4,12."] } },
          { let: "f(g(x)) is meestal iets anders dan g(f(x)). De volgorde van de schakels doet ertoe: 2^{x} − 3 is iets anders dan 2^{x − 3}." },
          { kop: "Domein van een samengestelde functie" },
          { voorbeeld: { titel: "Domein van y = √(4 − 2x)", stappen: ["Binnenste functie u = 4 − 2x bestaat voor alle x.", "Buitenste functie √u vraagt u ≥ 0: 4 − 2x ≥ 0.", "Dus x ≤ 2. Domein: x ≤ 2."] } },
          { widget: "h10ketting" },
          { tip: "In H11 heb je dit nodig voor de kettingregel: de afgeleide van f(g(x)) is f′(g(x)) · g′(x). Wie de ketting goed ontleedt, kan de kettingregel zonder moeite toepassen." }
        ],
        begrippen: [
          ["Samengestelde functie", "Een functie waarbij je twee of meer functies na elkaar uitvoert, zoals f(g(x))."],
          ["Ketting", "De rij schakels (bewerkingen) die x in de goede volgorde doorloopt."],
          ["Schakel", "Eén bewerking in een ketting, zoals ‘trek 3 af’ of ‘neem de wortel’."],
          ["Binnenste functie", "De functie die als eerste op x werkt; bij √(5x + 2) is dat u = 5x + 2."],
          ["Buitenste functie", "De functie die op de uitkomst van de binnenste werkt; bij √(5x + 2) is dat y = √u."],
          ["f(g(x))", "Eerst g uitrekenen, dan f toepassen op de uitkomst. Spreek uit: f van g van x."],
          ["Domein van f(g(x))", "x moet in het domein van g liggen en g(x) in het domein van f."],
          ["Kettingregel", "Regel uit H11 om een samengestelde functie te differentiëren: f′(g(x)) · g′(x)."]
        ],
        vragen: [
          { q: "Wat is de binnenste functie van y = √(5x + 2)?", a: ["u = 5x + 2", "u = √x", "u = 5x", "u = √(5x)"], u: "Eerst reken je 5x + 2 uit, daarna neem je de wortel. De binnenste functie is dus u = 5x + 2." },
          { q: "Wat is de buitenste functie van y = (x^{2} − 3)^{4}?", a: ["y = u^{4}", "y = x^{2} − 3", "y = u^{2} − 3", "y = 4u"], u: "Eerst x^{2} − 3 (binnenste), dan tot de macht 4: buitenste functie y = u^{4}." },
          { q: "f(x) = x + 3 en g(x) = x^{2}. Wat is f(g(x))?", a: ["x^{2} + 3", "(x + 3)^{2}", "3x^{2}", "x^{3} + 3"], u: "Eerst g: x^{2}. Dan f: tel 3 op. f(g(x)) = x^{2} + 3. (x + 3)^{2} is g(f(x))." },
          { q: "f(x) = x + 3 en g(x) = x^{2}. Wat is g(f(x))?", a: ["(x + 3)^{2}", "x^{2} + 3", "x^{2} + 9", "x^{2} + 6x"], u: "Eerst f: x + 3. Dan kwadrateren: (x + 3)^{2} = x^{2} + 6x + 9. x^{2} + 9 en x^{2} + 6x zijn fout uitgewerkt." },
          { q: "f(x) = 2x − 1 en g(x) = √x. Bereken f(g(9)).", a: ["5", "√17", "17", "√5"], u: "g(9) = 3, daarna f(3) = 2 · 3 − 1 = 5. √17 is g(f(9))." },
          { q: "Welke ketting hoort bij y = 2^{x} + 5?", a: ["eerst 2^{u}, dan + 5", "eerst + 5, dan 2^{u}", "eerst × 2, dan + 5", "eerst + 5, dan × 2"], u: "De + 5 staat niet in de exponent: eerst 2^{x} uitrekenen, daarna 5 optellen. ‘Eerst + 5’ zou 2^{x + 5} geven." },
          { q: "Welke ketting hoort bij y = 1/(x − 4)?", a: ["eerst − 4, dan 1/u", "eerst 1/u, dan − 4", "eerst × 4, dan 1/u", "eerst 1/u, dan × (−4)"], u: "Eerst de noemer x − 4 uitrekenen, dan 1 delen door de uitkomst." },
          { q: "Wat is het domein van y = log_{2}(6 − x)?", a: ["x < 6", "x > 6", "x ≤ 6", "x > −6"], u: "De binnenste functie 6 − x moet positief zijn voor de logaritme: 6 − x > 0, dus x < 6. Niet ≤, want log(0) bestaat niet." },
          { q: "Welke formule hoort bij deze ketting?", fig: "h10ketting", a: ["y = 2√(x − 3)", "y = √(2x − 3)", "y = 2√x − 3", "y = √(2(x − 3))"], u: "Eerst x − 3, dan de wortel, en als laatste × 2: y = 2√(x − 3). Controle met x = 7: 7 → 4 → 2 → 4." },
          { q: "Welke bewering over y = sin(3x) en y = 3sin(x) klopt?", a: ["bij sin(3x) is 3x de binnenste functie", "bij 3sin(x) is 3x de binnenste functie", "ze geven dezelfde grafiek", "bij sin(3x) is sin de binnenste functie"], u: "Bij sin(3x) reken je eerst 3x uit en neem je daarvan de sinus. Bij 3sin(x) is sin(x) de binnenste functie en × 3 de buitenste." },
          { q: "Je ziet y = c · f(x − a) + b als ketting. Welke schakel komt als eerste?", a: ["x − a", "f toepassen", "× c", "+ b"], u: "Eerst wordt a van x afgetrokken, daarna f, dan × c en als laatste + b." }
        ],
        reken: [
          { gen: (R) => { const a = R.kies([2, 3, -1, 4]), b = R.int(-5, 5), gt = R.kies(["kw", "kw", "wo"]);
            if (gt === "wo") { const k = R.kies([1, 4, 9, 16, 25]), v = a * Math.sqrt(k) + b;
              return { _id: "fg", _v: { a, b, gt, k, wat: "fg" }, q: `f(x) = ${mn(a)}x${plusB(b)} en g(x) = √x. Bereken f(g(${k})).`, antwoord: v, hint: "Eerst g, dan f.",
                stappen: [`g(${k}) = √${k} = ${Math.sqrt(k)}`, `f(${Math.sqrt(k)}) = ${mn(a)} · ${Math.sqrt(k)}${plusB(b)} = ${mn(v)}`] }; }
            const k = R.int(-4, 4), wat = R.kies(["fg", "gf"]), fk = a * k + b, v = wat === "fg" ? a * k * k + b : fk * fk;
            return { _id: "fg", _v: { a, b, gt, k, wat }, q: `f(x) = ${mn(a)}x${plusB(b)} en g(x) = x^{2}. Bereken ${wat === "fg" ? "f(g" : "g(f"}(${mn(k)})).`, antwoord: v, hint: wat === "fg" ? "Eerst g, dan f." : "Eerst f, dan g.",
              stappen: wat === "fg" ? [`g(${mn(k)}) = ${k < 0 ? "(" + mn(k) + ")" : mn(k)}^{2} = ${k * k}`, `f(${k * k}) = ${mn(a)} · ${k * k}${plusB(b)} = ${mn(v)}`]
                : [`f(${mn(k)}) = ${mn(a)} · ${k < 0 ? "(" + mn(k) + ")" : mn(k)}${plusB(b)} = ${mn(fk)}`, `g(${mn(fk)}) = ${fk < 0 ? "(" + mn(fk) + ")" : mn(fk)}^{2} = ${mn(v)}`] }; } },
          { gen: (R) => { const q = R.kies([2, 3, 4, 5]), t = R.int(-3, 6), p = q * t;
            return { _id: "domwortel", _v: { p, q }, q: `Wat is de grootste x in het domein van y = √(${p === 0 ? "" : mn(p) + " "}− ${q}x)?`.replace("√(− ", "√(−"), antwoord: t, hint: "De binnenste functie moet 0 of meer zijn.",
              stappen: [`Binnenste functie u = ${p === 0 ? "−" : mn(p) + " − "}${q}x moet 0 of meer zijn.`, `${q}x ≤ ${mn(p)}, dus x ≤ ${mn(p)}/${q} = ${mn(t)}.`, `De grootste x is ${mn(t)}.`] }; } },
          { gen: (R) => { const c = R.int(1, 5), k = R.int(0, 6), wat = R.kies(["fg", "gf"]), v = wat === "fg" ? Math.pow(2, k - c) : Math.pow(2, k) - c;
            return { _id: "expketting", _v: { c, k, wat }, q: `f(x) = 2^{x} en g(x) = x − ${c}. Bereken ${wat === "fg" ? "f(g" : "g(f"}(${k})).`, antwoord: rond(v, 5), tol: 0.0001, hint: wat === "fg" ? "Eerst g, dan f." : "Eerst f, dan g.",
              stappen: wat === "fg" ? [`g(${k}) = ${k} − ${c} = ${mn(k - c)}`, `f(${mn(k - c)}) = 2^{${mn(k - c)}} = ${nl(rond(v, 5))}`] : [`f(${k}) = 2^{${k}} = ${Math.pow(2, k)}`, `g(${Math.pow(2, k)}) = ${Math.pow(2, k)} − ${c} = ${mn(v)}`] }; } },
          { q: "f(x) = x^{2} en g(x) = x − 5. Schrijf f(g(x)) op. Typ machten met ^.", antwoord: zonderY(["(x−5)^2", "(x-5)²", "x^2-10x+25", "x²-10x+25", "25-10x+x^2", "y=(x-5)^2"]), hint: "Vul g(x) in op de plaats van x in f.", stappen: ["f(g(x)) = f(x − 5).", "f kwadrateert: (x − 5)^{2}.", "Uitgewerkt: x^{2} − 10x + 25."] },
          { q: "Geef de binnenste functie van y = (4x + 1)^{3}. Typ u = …", antwoord: ["u = 4x + 1", "u=1+4x", "4x+1", "1+4x"], hint: "Wat reken je als eerste uit als je een getal voor x invult?", stappen: ["Eerst bereken je 4x + 1, daarna de derde macht.", "Binnenste functie: u = 4x + 1, buitenste: y = u^{3}."] },
          { q: "f(u) = u + 1 en g(x) = x^{2}. Voor welke positieve x is f(g(x)) = 10?", antwoord: 3, hint: "Schrijf f(g(x)) eerst als formule.", stappen: ["f(g(x)) = x^{2} + 1.", "x^{2} + 1 = 10 geeft x^{2} = 9.", "x = 3 of x = −3; de positieve is 3."] }
        ],
        oefen: [
          { type: "koppel", q: "Koppel de formule aan de binnenste en buitenste functie.",
            paren: [["y = √(x + 1)", "u = x + 1, y = √u"], ["y = (x + 1)^{2}", "u = x + 1, y = u^{2}"], ["y = √x + 1", "u = √x, y = u + 1"], ["y = 2^{3x}", "u = 3x, y = 2^{u}"], ["y = 3 · 2^{x}", "u = 2^{x}, y = 3u"]],
            u: "Vraag je steeds af: wat gebeurt er als eerste met x? Dat is de binnenste functie." },
          { type: "volgorde", q: "Zet de schakels van y = 3(x + 2)^{2} − 1 in de goede volgorde.", items: ["tel 2 op bij x", "kwadrateer", "vermenigvuldig met 3", "trek 1 af"], u: "Van binnen naar buiten: eerst x + 2, dan het kwadraat, dan × 3, als laatste − 1." },
          { type: "invul", q: "Vul in.", tekst: "Bij y = log₂(x² + 1) is de binnenste functie u = {x² + 1} en de buitenste functie y = {log₂(u)}. Omdat x² + 1 altijd {positief} is, is het domein {alle x}.",
            extra: ["log₂(x)", "negatief", "x > 0"], u: "x² + 1 is minstens 1, dus de logaritme bestaat voor elke x." }
        ],
        open: [
          { q: "f(x) = √x en g(x) = x − 4. Bepaal f(g(x)) en g(f(x)) en onderzoek of ze hetzelfde domein hebben.", a: "f(g(x)) = √(x − 4). De binnenste functie x − 4 moet 0 of meer zijn, dus het domein is x ≥ 4. g(f(x)) = √x − 4. Hier moet x zelf 0 of meer zijn, dus het domein is x ≥ 0. De domeinen zijn verschillend. Ook de grafieken verschillen: √(x − 4) is √x 4 naar rechts, √x − 4 is √x 4 omlaag.", punten: ["f(g(x)) = √(x − 4), domein x ≥ 4", "g(f(x)) = √x − 4, domein x ≥ 0", "verschillend domein en verschillende translatie"] }
        ],
        widgets: ["h10ketting"]
      }
    ]
  });
})();
