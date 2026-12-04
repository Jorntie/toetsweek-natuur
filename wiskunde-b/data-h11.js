// H11 Differentiëren. Paragraafindeling volgens de inhoudsopgave van Moderne Wiskunde 12e editie havo B deel 2 (Voorkennis, 11.1 t/m 11.5).
// Ids nooit wijzigen (de voortgang hangt eraan); nr en titel mag je aanpassen. Nieuwe vragen altijd achteraan toevoegen.
// Het veld _t bij rekenopgaven gebruikt de app niet: tools/h11-reken.js controleert daarmee het antwoord numeriek.
(function () {
  "use strict";
  const nl = TW.nl, H = TW.h11, mn = H.mn, pol = H.pol, pm = H.pm;
  const sq = (x) => x * x;

  TW.hoofdstuk({
    id: "h11", nr: "H11", titel: "Differentiëren", icoon: "📈",
    intro: "De afgeleide geeft de helling van een grafiek in elk punt. Je leert machtsfuncties en samengestelde functies differentiëren, raaklijnen opstellen, toppen berekenen en redeneren met de grafiek van f'.",
    onderdelen: [
      // ------------------------------------------------------------------ Voorkennis
      {
        id: "h11-0", nr: "Vk", titel: "Voorkennis: afgeleide en machten",
        kern: [
          "De [[afgeleide]] f'(x) geeft bij elke x de **helling van de grafiek** van f. Dat is de helling van de [[raaklijn]] in dat punt.",
          "Het [[differentiequotiënt]] Δy/Δx = (f(b) − f(a)) / (b − a) is de gemiddelde helling tussen twee punten. Schuif b steeds dichter naar a, dan nadert het differentiequotiënt de helling in het punt zelf: het [[differentiaalquotiënt]].",
          { fig: "h11helling", bij: "De koorde AB heeft helling 1,75 (gemiddelde helling op [2, 5]). De raaklijn in A heeft helling f'(2) = 1." },
          { kop: "Regels voor differentiëren" },
          { tabel: { kop: ["f(x)", "f'(x)"], rijen: [["a (een getal)", "0"], ["a·x", "a"], ["x^{n}", "n·x^{n−1}"], ["a·x^{n}", "n·a·x^{n−1}"], ["f(x) + g(x)", "f'(x) + g'(x)"]] } },
          { voorbeeld: { titel: "Differentieer f(x) = 2x^{3} − 5x^{2} + 7x − 4 en bereken f'(2)", stappen: ["Per term: 2x^{3} geeft 3 · 2x^{2} = 6x^{2}; −5x^{2} geeft −10x; 7x geeft 7; −4 valt weg.", "f'(x) = 6x^{2} − 10x + 7", "f'(2) = 6 · 4 − 10 · 2 + 7 = 11: in x = 2 is de helling 11."] } },
          { kop: "Rekenregels voor machten" },
          { tabel: { kop: ["regel", "voorbeeld"], rijen: [["a^{p} · a^{q} = a^{p+q}", "x^{2} · x^{3} = x^{5}"], ["a^{p} / a^{q} = a^{p−q}", "x^{3} / x^{5} = x^{−2}"], ["(a^{p})^{q} = a^{p·q}", "(x^{2})^{3} = x^{6}"], ["1 / a^{n} = a^{−n}", "1 / x^{4} = x^{−4}"], ["√a = a^{0,5}", "x√x = x^{1,5}"]] } },
          { let: "Een losse constante valt weg, maar een factor blijft staan: de afgeleide van 5x^{2} is 10x, niet 2x. En de afgeleide van 7x is 7, niet 0." },
          { tip: "Notaties die je tegenkomt: f'(x), dy/dx en [f(x)]'. Ze betekenen allemaal hetzelfde: de afgeleide." },
          { widget: "h11raaklijn" }
        ],
        begrippen: [
          ["afgeleide", "De functie f' die bij elke x de helling van de grafiek van f geeft."],
          ["helling", "Hoeveel y toeneemt als x met 1 toeneemt, in een punt van de grafiek gemeten langs de raaklijn."],
          ["raaklijn", "De lijn die de grafiek in een punt raakt en daar dezelfde helling heeft als de grafiek."],
          ["differentiequotiënt", "Δy/Δx = (f(b) − f(a)) / (b − a): de gemiddelde helling op het interval [a, b]."],
          ["differentiaalquotiënt", "dy/dx: de helling in één punt, de waarde die het differentiequotiënt nadert als Δx naar 0 gaat."],
          ["differentiëren", "De afgeleide van een functie bepalen."],
          ["somregel", "De afgeleide van een som is de som van de afgeleiden: per term differentiëren."],
          ["constante", "Een los getal in een formule; de afgeleide ervan is 0."],
          ["negatieve exponent", "x^{−n} = 1 / x^{n}, bijvoorbeeld x^{−2} = 1 / x^{2}."],
          ["gebroken exponent", "Een exponent die geen geheel getal is, zoals x^{0,5} = √x en x^{1,5} = x√x."]
        ],
        vragen: [
          { q: "f(x) = x^{5}. Wat is f'(x)?", a: ["5x^{4}", "5x^{5}", "x^{4}", "4x^{5}"], u: "Exponent naar voren en 1 lager: 5x^{4}. Bij 5x^{5} is de exponent niet verlaagd." },
          { q: "f(x) = 3x^{4}. Wat is f'(x)?", a: ["12x^{3}", "12x^{4}", "3x^{3}", "7x^{3}"], u: "4 · 3 = 12 en de exponent wordt 3. De factor 3 blijft staan en wordt vermenigvuldigd, niet opgeteld." },
          { q: "f(x) = −2x^{3} + 4x^{2} − x + 9. Wat is f'(x)?", a: ["−6x^{2} + 8x − 1", "−6x^{2} + 8x", "−6x^{2} + 4x − 1", "−6x^{3} + 8x^{2} − x"], u: "Per term: −6x^{2}, 8x, −1 en de 9 valt weg. De term −x geeft −1, die valt niet weg." },
          { q: "f(x) = x^{2}. Wat is het differentiequotiënt op het interval [1, 3]?", a: ["4", "8", "2", "6"], u: "(f(3) − f(1)) / (3 − 1) = (9 − 1) / 2 = 4. Het getal 8 is alleen Δy; 6 is f'(3), de helling in één punt." },
          { q: "Wat betekent f'(3) = −2?", a: ["De helling van de grafiek in x = 3 is −2", "De grafiek gaat door het punt (3, −2)", "De grafiek snijdt de x-as bij x = −2", "Op [0, 3] daalt de grafiek met 2"], u: "f' geeft de helling. f(3) zou de y-waarde zijn; f'(3) is de helling van de raaklijn in x = 3." },
          { q: "Wat is x^{−3}?", a: ["1/x^{3}", "−x^{3}", "−1/x^{3}", "1/x^{−3}"], u: "Een negatieve exponent betekent: 1 gedeeld door de macht met positieve exponent. Er komt geen minteken voor." },
          { q: "Hoe schrijf je √x als macht van x?", a: ["x^{0,5}", "x^{2}", "x^{−2}", "x^{−0,5}"], u: "√x = x^{0,5}, want x^{0,5} · x^{0,5} = x^{1} = x." },
          { q: "x^{2} · x^{3} = …", a: ["x^{5}", "x^{6}", "2x^{5}", "2x^{6}"], u: "Bij vermenigvuldigen van machten met hetzelfde grondtal tel je de exponenten op: 2 + 3 = 5." },
          { q: "Hoe schrijf je 1/(x√x) als macht van x?", a: ["x^{−1,5}", "x^{1,5}", "x^{−0,5}", "x^{−2}"], u: "x√x = x^{1} · x^{0,5} = x^{1,5}. In de noemer wordt dat x^{−1,5}." },
          { q: "In een punt is f'(x) = 0. Wat weet je van de raaklijn in dat punt?", a: ["Hij loopt horizontaal", "Hij loopt verticaal", "Hij gaat door (0, 0)", "Hij valt samen met de x-as"], u: "Helling 0 betekent een horizontale lijn y = getal. Die valt alleen samen met de x-as als het punt op de x-as ligt." },
          { q: "f(x) = 7x − 2. Wat is f'(x)?", a: ["7", "7x", "5", "0"], u: "7x geeft 7 en −2 valt weg. Een rechte lijn heeft overal dezelfde helling." }
        ],
        reken: [
          { q: "f(x) = x^{3} − 4x^{2} + 2x. Bereken f'(3).", antwoord: 5, hint: "Differentieer eerst per term en vul dan x = 3 in.", stappen: ["f'(x) = 3x^{2} − 8x + 2", "f'(3) = 27 − 24 + 2 = 5"], _t: { afg: (x) => x ** 3 - 4 * x * x + 2 * x, x: 3 } },
          { q: "f(x) = 0,5x^{2} + x. Bereken het differentiequotiënt op het interval [2, 6].", antwoord: 5, hint: "(f(6) − f(2)) / (6 − 2)", stappen: ["f(2) = 2 + 2 = 4 en f(6) = 18 + 6 = 24", "Δy/Δx = (24 − 4) / (6 − 2) = 20 / 4 = 5"], _t: { dq: (x) => 0.5 * x * x + x, a: 2, b: 6 } },
          { q: "Schrijf 1/x^{4} in de vorm x^{n}. Wat is n?", antwoord: -4, tol: 0.001, hint: "1/x^{n} = x^{−n}", stappen: ["1/x^{4} = x^{−4}, dus n = −4"], _t: { expo: (x) => 1 / x ** 4 } },
          {
            gen: (R) => {
              const a = R.kies([1, 2, 3, -1, -2]), b = R.int(-6, 6), c = R.int(-9, 9), d = R.int(-9, 9), p = R.kies([-2, -1, 1, 2, 3]);
              const f = (x) => a * x ** 3 + b * x * x + c * x + d, w = 3 * a * p * p + 2 * b * p + c;
              return {
                q: `f(x) = ${pol([[a, 3], [b, 2], [c, 1], [d, 0]])}. Bereken f'(${mn(p)}).`, antwoord: w, tol: 0.001, hint: "Differentieer per term; het losse getal valt weg.",
                stappen: [`f'(x) = ${pol([[3 * a, 2], [2 * b, 1], [c, 0]])}`, `f'(${mn(p)}) = ${mn(3 * a)} · ${p * p} ${pm(2 * b * p)} ${pm(c)} = ${mn(w)}`], _t: { afg: f, x: p }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.kies([2, 3, 4, 5, -2, -3, 0.5]), n = R.int(2, 6), p = R.kies([1, 2, -1, -2]);
              const w = n * a * p ** (n - 1);
              return {
                q: `f(x) = ${pol([[a, n]])}. Bereken f'(${mn(p)}).`, antwoord: w, tol: 0.001, hint: "Exponent naar voren, exponent 1 lager.",
                stappen: [`f'(x) = ${n} · ${a < 0 ? "(" + mn(a) + ")" : mn(a)} · ${n === 2 ? "x" : "x^{" + (n - 1) + "}"} = ${pol([[n * a, n - 1]])}`, `f'(${mn(p)}) = ${mn(n * a)} · ${n === 2 ? (p < 0 ? "(" + mn(p) + ")" : mn(p)) : "(" + mn(p) + ")^{" + (n - 1) + "}"} = ${mn(w)}`], _t: { afg: (x) => a * x ** n, x: p }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.kies([0.5, 1, 2, 3, -1]), b = R.int(-5, 5), p = R.int(-3, 2), qq = p + R.int(1, 4);
              const f = (x) => a * x * x + b * x, w = (f(qq) - f(p)) / (qq - p);
              return {
                q: `f(x) = ${pol([[a, 2], [b, 1]])}. Bereken het differentiequotiënt op [${mn(p)}, ${mn(qq)}].`, antwoord: w, tol: 0.001, hint: "Δy/Δx = (f(b) − f(a)) / (b − a)",
                stappen: [`f(${mn(p)}) = ${mn(f(p))} en f(${mn(qq)}) = ${mn(f(qq))}`, `Δy/Δx = (${mn(f(qq))} − ${f(p) < 0 ? "(" + mn(f(p)) + ")" : mn(f(p))}) / ${qq - p} = ${mn(w)}`], _t: { dq: f, a: p, b: qq }
              };
            }
          },
          {
            gen: (R) => {
              const s = R.int(0, 3);
              if (s === 0) { const a = R.int(2, 5), b = R.int(2, 5), c = R.int(2, 6); return { q: `Schrijf x^{${a}} · x^{${b}} / x^{${c}} in de vorm x^{n}. Wat is n?`, antwoord: a + b - c, tol: 0.001, stappen: [`Vermenigvuldigen: exponenten optellen, delen: aftrekken.`, `n = ${a} + ${b} − ${c} = ${mn(a + b - c)}`], _t: { expo: (x) => x ** a * x ** b / x ** c } }; }
              if (s === 1) { const k = R.int(2, 4); return { q: `Schrijf 1/(x^{${k}}√x) in de vorm x^{n}. Wat is n?`, antwoord: -(k + 0.5), tol: 0.001, stappen: [`x^{${k}}√x = x^{${k}} · x^{0,5} = x^{${nl(k + 0.5)}}`, `In de noemer: n = ${mn(-(k + 0.5))}`], _t: { expo: (x) => 1 / (x ** k * Math.sqrt(x)) } }; }
              if (s === 2) { const k = R.int(2, 5); return { q: `Schrijf √x / x^{${k}} in de vorm x^{n}. Wat is n?`, antwoord: 0.5 - k, tol: 0.001, stappen: [`√x = x^{0,5}`, `x^{0,5} / x^{${k}} = x^{0,5 − ${k}}, dus n = ${mn(0.5 - k)}`], _t: { expo: (x) => Math.sqrt(x) / x ** k } }; }
              const k = R.int(2, 4); return { q: `Schrijf (x^{${k}})^{3} · x in de vorm x^{n}. Wat is n?`, antwoord: 3 * k + 1, tol: 0.001, stappen: [`(x^{${k}})^{3} = x^{${3 * k}}`, `x^{${3 * k}} · x = x^{${3 * k + 1}}, dus n = ${3 * k + 1}`], _t: { expo: (x) => (x ** k) ** 3 * x } };
            }
          },
          {
            gen: (R) => {
              const a = R.kies([0.5, 1, 2, 3, -1]), x0 = R.int(-3, 4), s = R.int(-6, 8), b = s - 2 * a * x0, c = R.int(-5, 5);
              return {
                q: `f(x) = ${pol([[a, 2], [b, 1], [c, 0]])}. Voor welke x is de helling van de grafiek gelijk aan ${mn(s)}?`, antwoord: x0, tol: 0.001, hint: "Stel f'(x) gelijk aan de helling.",
                stappen: [`f'(x) = ${pol([[2 * a, 1], [b, 0]])}`, `${pol([[2 * a, 1], [b, 0]])} = ${mn(s)} geeft ${pol([[2 * a, 1]])} = ${mn(s - b)}`, `x = ${mn(x0)}`], _t: { nul: (x) => 2 * a * x + b - s }
              };
            }
          }
        ],
        oefen: [
          { type: "koppel", q: "Koppel elke functie aan haar afgeleide.", paren: [["f(x) = x^{4}", "4x^{3}"], ["f(x) = 4x", "4"], ["f(x) = 4", "0"], ["f(x) = 2x^{2} + 4x", "4x + 4"], ["f(x) = x^{2} + 4", "2x"]], u: "Per term differentiëren: exponent naar voren, exponent 1 lager, losse getallen vallen weg." },
          { type: "invul", q: "Vul aan.", tekst: "Het differentiequotiënt is de {gemiddelde} helling tussen twee punten. Laat je de twee punten naar elkaar toe schuiven, dan krijg je de helling van de {raaklijn}. Die helling heet ook de {afgeleide} in dat punt.", extra: ["maximale", "x-as", "functiewaarde"], u: "Van gemiddelde helling (koorde) naar helling in één punt (raaklijn)." },
          { type: "sorteer", q: "Welke uitdrukking is gelijk aan welke macht?", groepen: ["x^{−2}", "x^{0,5}", "x^{1,5}"], items: [["1/x^{2}", 0], ["x^{3}/x^{5}", 0], ["√x", 1], ["x/√x", 1], ["x√x", 2], ["x^{2}/√x", 2]], u: "√x = x^{0,5}; bij delen trek je exponenten af: x^{1 − 0,5} = x^{0,5} en x^{2 − 0,5} = x^{1,5}." }
        ],
        open: [
          { q: "Leg uit waarom de afgeleide van f(x) = 3x + 8 overal 3 is, en waarom de 8 daarbij geen rol speelt.", a: "De grafiek is een rechte lijn met helling 3: als x met 1 toeneemt, neemt y met 3 toe, overal op de lijn. De 8 schuift de lijn alleen omhoog; daardoor verandert de helling niet. Daarom is de afgeleide van een losse constante 0.", punten: ["rechte lijn heeft overal dezelfde helling 3", "+ 8 verschuift de grafiek omhoog", "verschuiven verandert de helling niet, dus constante geeft 0"] }
        ],
        widgets: ["h11raaklijn"]
      },

      // ------------------------------------------------------------------ 11.1
      {
        id: "h11-1", nr: "11.1", titel: "Machtsfuncties differentiëren",
        kern: [
          "De regel f(x) = a·x^{n} geeft f'(x) = n·a·x^{n−1} geldt voor **elke** exponent n: ook voor negatieve en gebroken exponenten.",
          "Werk in drie stappen: **herschrijven** naar machten van x, **differentiëren** met de regel, **terugschrijven** zonder negatieve of gebroken exponenten.",
          { formule: "f(x) = a·x^{n}  →  f'(x) = n·a·x^{n−1}" },
          { tabel: { kop: ["f(x)", "als macht", "afgeleide", "teruggeschreven"], rijen: [["1/x", "x^{−1}", "−x^{−2}", "−1/x^{2}"], ["3/x^{2}", "3x^{−2}", "−6x^{−3}", "−6/x^{3}"], ["√x", "x^{0,5}", "0,5x^{−0,5}", "1/(2√x)"], ["x√x", "x^{1,5}", "1,5x^{0,5}", "1,5√x"], ["1/√x", "x^{−0,5}", "−0,5x^{−1,5}", "−1/(2x√x)"]] } },
          { voorbeeld: { titel: "Differentieer f(x) = 4/x^{2} + 6√x en bereken f'(4)", stappen: ["Herschrijven: f(x) = 4x^{−2} + 6x^{0,5}", "Differentiëren: f'(x) = −8x^{−3} + 3x^{−0,5}", "Terugschrijven: f'(x) = −8/x^{3} + 3/√x", "f'(4) = −8/64 + 3/2 = −0,125 + 1,5 = 1,375"] } },
          { fig: "h11hyperbool", bij: "f(x) = 4/x = 4x^{−1} geeft f'(x) = −4/x^{2}. In (2, 2) is de helling −4/4 = −1: de raaklijn is y = −x + 4." },
          { let: "Bij een negatieve exponent gaat er 1 af, dus de exponent wordt negatiever: x^{−2} geeft −2x^{−3}, niet −2x^{−1}." },
          { let: "Alleen een macht van x in de noemer mag je omzetten: 1/x^{3} = x^{−3}. Een som in de noemer niet: 1/(x + 1) is níet x^{−1} + 1." },
          { tip: "Een breuk met één term in de noemer kun je splitsen: (x^{2} + 3)/x = x^{2}/x + 3/x = x + 3x^{−1}. Teller en noemer apart differentiëren mag nooit." },
          { fig: "h11wortel", bij: "f(x) = √x geeft f'(x) = 1/(2√x). In (4, 2) is de helling 1/(2 · 2) = 0,25." },
          { ezel: "Exponent naar voren, exponent min één. Werkt voor x^{5}, x^{−2} en x^{0,5}." }
        ],
        begrippen: [
          ["machtsfunctie", "Een functie van de vorm f(x) = a·x^{n}."],
          ["exponent", "Het getal n in x^{n}: hoe vaak je met x vermenigvuldigt (ook negatief of gebroken mogelijk)."],
          ["herschrijven", "Een functie eerst als som van machten van x schrijven, zodat je de regel n·a·x^{n−1} kunt gebruiken."],
          ["terugschrijven", "Na het differentiëren negatieve en gebroken exponenten weer als breuk en wortel noteren."],
          ["1/x^{n}", "Is gelijk aan x^{−n}."],
          ["√x", "Is gelijk aan x^{0,5}; x√x = x^{1,5} en 1/√x = x^{−0,5}."],
          ["breuk splitsen", "(a + b)/x = a/x + b/x: alleen mogelijk als de noemer één term is."],
          ["coëfficiënt", "Het getal voor de macht, zoals de 3 in 3x^{−2}."]
        ],
        vragen: [
          { q: "f(x) = 1/x^{3}. Wat is f'(x)?", a: ["−3/x^{4}", "−3/x^{2}", "3/x^{4}", "1/(3x^{2})"], u: "f(x) = x^{−3} geeft −3x^{−4} = −3/x^{4}. Bij −3/x^{2} ging de exponent de verkeerde kant op (−3 + 1)." },
          { q: "f(x) = √x. Wat is f'(x)?", a: ["1/(2√x)", "0,5√x", "−1/(2√x)", "2/√x"], u: "x^{0,5} geeft 0,5x^{−0,5} = 1/(2√x). Bij 0,5√x is de exponent niet verlaagd." },
          { q: "f(x) = x√x. Wat is f'(x)?", a: ["1,5√x", "1/(2√x)", "1,5x√x", "√x"], u: "x√x = x^{1,5} geeft 1,5x^{0,5} = 1,5√x." },
          { q: "f(x) = 5/x. Wat is f'(x)?", a: ["−5/x^{2}", "5/x^{2}", "−5/x", "−1/(5x^{2})"], u: "5/x = 5x^{−1} geeft −5x^{−2} = −5/x^{2}. Het minteken komt van de exponent −1." },
          { q: "f(x) = (x^{2} + 4)/x. Wat is f'(x)?", a: ["1 − 4/x^{2}", "1 + 4/x^{2}", "2x − 4/x^{2}", "2x"], u: "Splitsen: f(x) = x + 4x^{−1}, dus f'(x) = 1 − 4x^{−2}. 2x krijg je als je teller en noemer apart differentieert: dat mag niet." },
          { q: "Wat is de eerste stap om f(x) = 3/√x te differentiëren?", a: ["Herschrijven tot 3x^{−0,5}", "Herschrijven tot 3x^{0,5}", "Herschrijven tot −3x^{0,5}", "Herschrijven tot (3x)^{−0,5}"], u: "√x = x^{0,5} staat in de noemer, dus x^{−0,5}. De 3 blijft als factor ervoor staan." },
          { q: "f(x) = 2x^{−4}. Wat is f'(x)?", a: ["−8x^{−5}", "−8x^{−3}", "8x^{−5}", "−2x^{−5}"], u: "−4 · 2 = −8 en −4 − 1 = −5." },
          { q: "f(x) = 1/(2x^{2}). Wat is f'(x)?", a: ["−1/x^{3}", "−4/x^{3}", "−1/(4x^{3})", "1/x^{3}"], u: "1/(2x^{2}) = 0,5x^{−2}. Dat geeft −2 · 0,5 · x^{−3} = −x^{−3} = −1/x^{3}. −4/x^{3} krijg je als je de 2 in de noemer als factor 2 ervoor zet." },
          { q: "f(x) = √x. Hoe groot is f'(4)?", a: ["0,25", "0,5", "2", "4"], u: "f'(x) = 1/(2√x), dus f'(4) = 1/(2 · 2) = 0,25. 2 is f(4), niet de helling." },
          { q: "f(x) = 1/x. Wat klopt?", a: ["f'(x) is voor elke x ≠ 0 negatief", "f'(x) is voor elke x ≠ 0 positief", "f'(x) is gelijk aan 0 bij x = 1", "f'(x) is alleen negatief voor x < 0"], u: "f'(x) = −1/x^{2}. x^{2} is altijd positief, dus f'(x) is altijd negatief: beide takken van de grafiek dalen." }
        ],
        reken: [
          { q: "f(x) = 8/x^{2}. Bereken f'(2).", antwoord: -2, hint: "Schrijf f(x) = 8x^{−2}.", stappen: ["f(x) = 8x^{−2}, dus f'(x) = −16x^{−3} = −16/x^{3}", "f'(2) = −16/8 = −2"], _t: { afg: (x) => 8 / (x * x), x: 2 } },
          { q: "f(x) = 6√x. Bereken f'(9).", antwoord: 1, hint: "6√x = 6x^{0,5}", stappen: ["f'(x) = 3x^{−0,5} = 3/√x", "f'(9) = 3/3 = 1"], _t: { afg: (x) => 6 * Math.sqrt(x), x: 9 } },
          { q: "f(x) = x^{2}√x. Bereken f'(4).", antwoord: 20, hint: "x^{2}√x = x^{2,5}", stappen: ["f(x) = x^{2,5}, dus f'(x) = 2,5x^{1,5} = 2,5x√x", "f'(4) = 2,5 · 4 · 2 = 20"], _t: { afg: (x) => x * x * Math.sqrt(x), x: 4 } },
          {
            gen: (R) => {
              const a = R.int(2, 12), n = R.int(1, 3), p = R.kies([1, 2, -1, -2]), w = -n * a / p ** (n + 1);
              return {
                q: `f(x) = ${a}/${n === 1 ? "x" : "x^{" + n + "}"}. Bereken f'(${mn(p)}).`, antwoord: w, tol: 0.001, hint: `Schrijf f(x) = ${a}x^{−${n}}.`,
                stappen: [`f(x) = ${a}x^{−${n}}, dus f'(x) = ${mn(-n * a)}x^{−${n + 1}} = ${mn(-n * a)}/x^{${n + 1}}`, `f'(${mn(p)}) = ${mn(-n * a)} / ${mn(p ** (n + 1))} = ${mn(w)}`], _t: { afg: (x) => a / x ** n, x: p }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.int(1, 12), r = R.int(1, 5), p = r * r, w = a / (2 * r);
              return {
                q: `f(x) = ${a === 1 ? "" : a}√x. Bereken f'(${p}). Rond af op twee decimalen.`, antwoord: w, tol: 0.006, hint: `Schrijf f(x) = ${a === 1 ? "" : a}x^{0,5}.`,
                stappen: [`f'(x) = ${pol([[a / 2, -0.5]])} = ${nl(a / 2)}/√x`, `f'(${p}) = ${nl(a / 2)}/${r} = ${nl(TW.R.rond(w, 4))}`], _t: { afg: (x) => a * Math.sqrt(x), x: p }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.kies([1, 2, 3]), n = R.int(2, 3), b = R.int(1, 9), p = R.kies([1, 2, -1]), w = n * a * p ** (n - 1) - b / (p * p);
              return {
                q: `f(x) = ${pol([[a, n]])} + ${b}/x. Bereken f'(${mn(p)}).`, antwoord: w, tol: 0.001, hint: `${b}/x = ${b}x^{−1}`,
                stappen: [`f(x) = ${pol([[a, n], [b, -1]])}`, `f'(x) = ${pol([[n * a, n - 1], [-b, -2]])} = ${pol([[n * a, n - 1]])} − ${b}/x^{2}`, `f'(${mn(p)}) = ${mn(n * a * p ** (n - 1))} − ${b}/${p * p} = ${mn(w)}`], _t: { afg: (x) => a * x ** n + b / x, x: p }
              };
            }
          },
          {
            gen: (R) => {
              const c = R.int(2, 9), k = R.int(1, 3), n = -(k + 0.5);
              return {
                q: `Schrijf f(x) = ${c}/(${k === 1 ? "x" : "x^{" + k + "}"}√x) in de vorm c·x^{n}. Wat is n?`, antwoord: n, tol: 0.001, hint: "√x = x^{0,5}; tel de exponenten in de noemer op.",
                stappen: [`${k === 1 ? "x" : "x^{" + k + "}"}√x = x^{${nl(k + 0.5)}}`, `f(x) = ${c}x^{${mn(n)}}, dus n = ${mn(n)}`], _t: { expo: (x) => 1 / (x ** k * Math.sqrt(x)) }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.int(1, 8), r = R.int(1, 5), p = r * r, w = 1.5 * a * r;
              return {
                q: `f(x) = ${a === 1 ? "" : a}x√x. Bereken f'(${p}).`, antwoord: w, tol: 0.001, hint: "x√x = x^{1,5}",
                stappen: [`f(x) = ${a === 1 ? "" : a}x^{1,5}, dus f'(x) = ${nl(1.5 * a)}x^{0,5} = ${nl(1.5 * a)}√x`, `f'(${p}) = ${nl(1.5 * a)} · ${r} = ${nl(w)}`], _t: { afg: (x) => a * x * Math.sqrt(x), x: p }
              };
            }
          }
        ],
        oefen: [
          { type: "volgorde", q: "Zet de stappen om f(x) = 5/x³ te differentiëren in de goede volgorde.", items: ["Herschrijven: f(x) = 5x^{−3}", "Exponent naar voren: 5 · −3 = −15", "Exponent 1 lager: −3 − 1 = −4", "f'(x) = −15x^{−4}", "Terugschrijven: f'(x) = −15/x^{4}"], u: "Herschrijven, differentiëren, terugschrijven." },
          { type: "invul", q: "Vul aan.", tekst: "Bij f(x) = 1/x² schrijf je eerst f(x) = x tot de macht {−2}. De afgeleide is dan −2 keer x tot de macht {−3}. Teruggeschreven is dat f'(x) = {−2/x³}.", extra: ["−1", "2/x³", "−2/x"], u: "Bij een negatieve exponent gaat er 1 af: −2 − 1 = −3." },
          { type: "koppel", q: "Koppel elke functie aan haar afgeleide.", paren: [["1/x", "−1/x²"], ["√x", "1/(2√x)"], ["x√x", "1,5√x"], ["1/x²", "−2/x³"], ["4√x", "2/√x"]], u: "Steeds eerst herschrijven als macht van x." }
        ],
        open: [
          { q: "Iemand differentieert f(x) = (x^{2} + 1)/x door teller en noemer apart te differentiëren en krijgt f'(x) = 2x/1 = 2x. Leg uit waarom dat fout is en bereken f'(x) goed.", a: "Een breuk mag je niet differentiëren door teller en noemer los te differentiëren; daar bestaat geen regel voor. Omdat de noemer één term is, kun je splitsen: f(x) = x^{2}/x + 1/x = x + x^{−1}. Dan f'(x) = 1 − x^{−2} = 1 − 1/x^{2}. Controle: bij x = 1 geeft dit 0, en de grafiek van x + 1/x heeft daar inderdaad een top (minimum 2).", punten: ["teller en noemer apart differentiëren mag niet", "splitsen: x + x^{−1}", "f'(x) = 1 − 1/x^{2}"] }
        ],
        widgets: ["h11raaklijn"]
      },

      // ------------------------------------------------------------------ 11.2
      {
        id: "h11-2", nr: "11.2", titel: "De kettingregel",
        kern: [
          "Een [[samengestelde functie]] ontstaat als je de uitkomst van de ene functie in een andere functie stopt: f(x) = u(v(x)). Je herkent er een **schakel** in: eerst reken je iets met x uit (de [[binnenste functie]] v) en daarop doe je nog een bewerking (de [[buitenste functie]] u).",
          "[[kettingregel]]: f'(x) = u'(v(x)) · v'(x). In woorden: de afgeleide van de buitenste functie, met de binnenste ongewijzigd erin, **keer** de afgeleide van de binnenste functie.",
          { formule: "dy/dx = dy/dv · dv/dx" },
          { fig: "h11schakel", bij: "De schakels van f(x) = (3x + 1)^{4}: eerst v = 3x + 1, dan y = v^{4}. De afgeleiden van de schakels vermenigvuldig je." },
          { voorbeeld: { titel: "f(x) = (3x + 1)^{4}", stappen: ["v = 3x + 1 en y = v^{4}", "dy/dv = 4v^{3} en dv/dx = 3", "f'(x) = 4(3x + 1)^{3} · 3 = 12(3x + 1)^{3}", "Bijvoorbeeld f'(0) = 12 · 1^{3} = 12"] } },
          { voorbeeld: { titel: "f(x) = √(2x − 5)", stappen: ["v = 2x − 5 en y = √v = v^{0,5}", "dy/dv = 0,5v^{−0,5} = 1/(2√v) en dv/dx = 2", "f'(x) = 1/(2√(2x − 5)) · 2 = 1/√(2x − 5)", "Bijvoorbeeld f'(3) = 1/√1 = 1"] } },
          { voorbeeld: { titel: "f(x) = 1/(x^{2} + 1)", stappen: ["Schrijf f(x) = (x^{2} + 1)^{−1}: v = x^{2} + 1 en y = v^{−1}", "dy/dv = −v^{−2} = −1/v^{2} en dv/dx = 2x", "f'(x) = −1/(x^{2} + 1)^{2} · 2x = −2x/(x^{2} + 1)^{2}", "Bijvoorbeeld f'(1) = −2/4 = −0,5"] } },
          { let: "Vergeet de binnenste afgeleide niet: de afgeleide van (3x + 1)^{4} is 12(3x + 1)^{3}, niet 4(3x + 1)^{3}." },
          { tip: "Is de binnenste functie van de vorm ax + b, dan is de binnenste afgeleide gewoon a. Haakjes uitwerken is dan nooit nodig." },
          { let: "De product- en quotiëntregel horen niet bij dit hoofdstuk. Een functie als 1/(x^{2} + 1) doe je hier met de kettingregel, door hem te schrijven als (x^{2} + 1)^{−1}." },
          { widget: "h11ketting" }
        ],
        begrippen: [
          ["samengestelde functie", "Een functie die uit twee schakels bestaat: f(x) = u(v(x)), zoals (3x + 1)^{4}."],
          ["schakel", "Eén stap in een samengestelde functie, zoals 'vermenigvuldig met 3 en tel 1 op' of 'neem de wortel'."],
          ["binnenste functie", "De functie v die als eerste op x werkt, bijvoorbeeld v = 3x + 1 in (3x + 1)^{4}."],
          ["buitenste functie", "De bewerking die op v wordt toegepast, bijvoorbeeld y = v^{4} of y = √v."],
          ["kettingregel", "f'(x) = u'(v(x)) · v'(x): afgeleide buitenste functie keer afgeleide binnenste functie."],
          ["dy/dx", "Notatie voor de afgeleide van y naar x; bij de kettingregel dy/dx = dy/dv · dv/dx."],
          ["hulpvariabele", "De letter (vaak v of u) die je invoert voor de binnenste functie."],
          ["binnenste afgeleide", "De afgeleide van de binnenste functie, de factor die je bij de kettingregel niet mag vergeten."]
        ],
        vragen: [
          { q: "f(x) = (2x + 5)^{3}. Wat is f'(x)?", a: ["6(2x + 5)^{2}", "3(2x + 5)^{2}", "6(2x + 5)^{3}", "2(2x + 5)^{2}"], u: "3(2x + 5)^{2} · 2 = 6(2x + 5)^{2}. Bij 3(2x + 5)^{2} is de binnenste afgeleide 2 vergeten." },
          { q: "f(x) = √(4x + 1). Wat is f'(x)?", a: ["2/√(4x + 1)", "1/(2√(4x + 1))", "4/√(4x + 1)", "2√(4x + 1)"], u: "1/(2√(4x + 1)) · 4 = 4/(2√(4x + 1)) = 2/√(4x + 1). Het tweede antwoord mist de binnenste afgeleide 4." },
          { q: "Wat is de binnenste functie van f(x) = (x^{2} − 3)^{5}?", a: ["v = x^{2} − 3", "v = x^{5}", "v = 5x^{4}", "v = x^{2}"], u: "Binnen de haakjes staat x^{2} − 3: dat reken je eerst uit. Daarna neem je de vijfde macht." },
          { q: "f(x) = 1/(3x − 2). Wat is f'(x)?", a: ["−3/(3x − 2)^{2}", "−1/(3x − 2)^{2}", "3/(3x − 2)^{2}", "1/3"], u: "f(x) = (3x − 2)^{−1} geeft −1 · (3x − 2)^{−2} · 3 = −3/(3x − 2)^{2}. 1/3 krijg je als je alleen de noemer differentieert: dat mag niet." },
          { q: "f(x) = (x^{2} + 1)^{3}. Wat is f'(x)?", a: ["6x(x^{2} + 1)^{2}", "3(x^{2} + 1)^{2}", "3(2x)^{2}", "6x(x^{2} + 1)^{3}"], u: "3(x^{2} + 1)^{2} · 2x = 6x(x^{2} + 1)^{2}. Bij 3(2x)^{2} is eerst binnen gedifferentieerd en dan de macht genomen: dat is geen kettingregel." },
          { q: "Bij welke functie heb je de kettingregel níet nodig?", a: ["f(x) = 3x^{4} + 1", "f(x) = (3x + 1)^{4}", "f(x) = √(3x + 1)", "f(x) = 1/(3x + 1)"], u: "3x^{4} + 1 is een som van machten van x: gewoon per term differentiëren. Bij de andere staat een bewerking op een hele uitdrukking." },
          { q: "f(x) = (5 − x)^{4}. Wat is f'(x)?", a: ["−4(5 − x)^{3}", "4(5 − x)^{3}", "−4(5 − x)^{4}", "4(−x)^{3}"], u: "De binnenste afgeleide van 5 − x is −1. Dus 4(5 − x)^{3} · −1 = −4(5 − x)^{3}." },
          { q: "f(x) = 2(4x − 1)^{−2}. Wat is f'(x)?", a: ["−16(4x − 1)^{−3}", "−4(4x − 1)^{−3}", "−16(4x − 1)^{−1}", "16(4x − 1)^{−3}"], u: "2 · −2 · (4x − 1)^{−3} · 4 = −16(4x − 1)^{−3}. Let op: −2 − 1 = −3." },
          { q: "f(x) = (2x − 1)^{5}. Hoe groot is f'(1)?", a: ["10", "5", "2", "1"], u: "f'(x) = 5(2x − 1)^{4} · 2 = 10(2x − 1)^{4}, dus f'(1) = 10 · 1 = 10. 5 krijg je zonder binnenste afgeleide; 1 is f(1)." },
          { q: "Bij y = √(x^{2} + 9) neem je v = x^{2} + 9. Wat is dy/dv?", a: ["1/(2√v)", "2x", "√v", "1/(2√(2x))"], u: "y = √v = v^{0,5}, dus dy/dv = 0,5v^{−0,5} = 1/(2√v). 2x is dv/dx, de andere schakel." }
        ],
        reken: [
          { q: "f(x) = (3x + 1)^{4}. Bereken f'(1).", antwoord: 768, hint: "f'(x) = 12(3x + 1)^{3}", stappen: ["f'(x) = 4(3x + 1)^{3} · 3 = 12(3x + 1)^{3}", "f'(1) = 12 · 4^{3} = 12 · 64 = 768"], _t: { afg: (x) => (3 * x + 1) ** 4, x: 1 } },
          { q: "f(x) = √(2x + 5). Bereken f'(10).", antwoord: 0.2, hint: "f'(x) = 1/(2√(2x + 5)) · 2", stappen: ["f'(x) = 1/(2√(2x + 5)) · 2 = 1/√(2x + 5)", "f'(10) = 1/√25 = 1/5 = 0,2"], _t: { afg: (x) => Math.sqrt(2 * x + 5), x: 10 } },
          { q: "f(x) = 4/(x^{2} + 1). Bereken f'(1).", antwoord: -2, hint: "Schrijf f(x) = 4(x^{2} + 1)^{−1}.", stappen: ["f'(x) = −4(x^{2} + 1)^{−2} · 2x = −8x/(x^{2} + 1)^{2}", "f'(1) = −8/2^{2} = −2"], _t: { afg: (x) => 4 / (x * x + 1), x: 1 } },
          {
            gen: (R) => {
              let a, b, n, p, w;
              do { a = R.kies([2, 3, 4, 5, -2, -3]); b = R.int(-5, 5); n = R.int(3, 5); p = R.kies([0, 1, -1, 2]); w = n * a * (a * p + b) ** (n - 1); } while (b === 0 || Math.abs(w) > 5000);
              const v = pol([[a, 1], [b, 0]]);
              return {
                q: `f(x) = (${v})^{${n}}. Bereken f'(${mn(p)}).`, antwoord: w, tol: 0.001, hint: `Binnenste afgeleide: ${mn(a)}.`,
                stappen: [`f'(x) = ${n}(${v})^{${n - 1}} · ${a < 0 ? "(" + mn(a) + ")" : a} = ${mn(n * a)}(${v})^{${n - 1}}`, `f'(${mn(p)}) = ${mn(n * a)} · (${mn(a * p + b)})^{${n - 1}} = ${mn(w)}`], _t: { afg: (x) => (a * x + b) ** n, x: p }
              };
            }
          },
          {
            gen: (R) => {
              let a, s, p, b;
              do { a = R.kies([2, 3, 4, 6, 8]); s = R.int(1, 5); p = R.int(0, 4); b = s * s - a * p; } while (b === 0 || Math.abs(b) > 20);
              const v = pol([[a, 1], [b, 0]]), w = a / (2 * s);
              return {
                q: `f(x) = √(${v}). Bereken f'(${p}). Rond af op twee decimalen.`, antwoord: w, tol: 0.006, hint: "f'(x) = 1/(2√v) · v'",
                stappen: [`f'(x) = 1/(2√(${v})) · ${a} = ${nl(a / 2)}/√(${v})`, `${v} = ${s * s} bij x = ${p}, dus f'(${p}) = ${nl(a / 2)}/${s} = ${nl(TW.R.rond(w, 4))}`], _t: { afg: (x) => Math.sqrt(a * x + b), x: p }
              };
            }
          },
          {
            gen: (R) => {
              let c, b, p, w;
              do { c = R.int(1, 8); b = R.int(1, 5); p = R.kies([1, 2, -1, 3]); w = -2 * c * p / (p * p + b) ** 2; } while (Math.abs(w) < 0.1);
              return {
                q: `f(x) = ${c}/(x^{2} + ${b}). Bereken f'(${mn(p)}). Rond af op twee decimalen.`, antwoord: w, tol: 0.006, hint: `Schrijf f(x) = ${c}(x^{2} + ${b})^{−1}.`,
                stappen: [`f'(x) = ${mn(-c)}(x^{2} + ${b})^{−2} · 2x = ${mn(-2 * c)}x/(x^{2} + ${b})^{2}`, `f'(${mn(p)}) = ${mn(-2 * c * p)}/${p * p + b}^{2} = ${mn(-2 * c * p)}/${(p * p + b) ** 2} ≈ ${mn(TW.R.rond(w, 2))}`], _t: { afg: (x) => c / (x * x + b), x: p }
              };
            }
          },
          {
            gen: (R) => {
              let b, n, p, w;
              do { b = R.kies([-4, -3, -2, -1, 1, 2, 3, 4]); n = R.int(2, 3); p = R.kies([1, 2, -1]); w = 2 * n * p * (p * p + b) ** (n - 1); } while (Math.abs(w) > 2000);
              const v = pol([[1, 2], [b, 0]]);
              return {
                q: `f(x) = (${v})^{${n}}. Bereken f'(${mn(p)}).`, antwoord: w, tol: 0.001, hint: "Binnenste afgeleide: 2x.",
                stappen: [`f'(x) = ${n}(${v})${n === 2 ? "" : "^{" + (n - 1) + "}"} · 2x = ${2 * n}x(${v})${n === 2 ? "" : "^{" + (n - 1) + "}"}`, `f'(${mn(p)}) = ${2 * n} · ${mn(p)} · (${mn(p * p + b)})${n === 2 ? "" : "^{" + (n - 1) + "}"} = ${mn(w)}`], _t: { afg: (x) => (x * x + b) ** n, x: p }
              };
            }
          },
          {
            gen: (R) => {
              let a, b, n, p, w;
              do { a = R.int(1, 3); b = R.int(2, 8); n = R.int(2, 4); p = R.int(0, 3); w = -n * a * (b - a * p) ** (n - 1); } while (b - a * p === 0 || Math.abs(w) > 3000);
              const v = pol([[b, 0], [-a, 1]]);
              return {
                q: `f(x) = (${v})^{${n}}. Bereken f'(${p}).`, antwoord: w, tol: 0.001, hint: `Let op: de binnenste afgeleide is ${mn(-a)}.`,
                stappen: [`f'(x) = ${n}(${v})${n === 2 ? "" : "^{" + (n - 1) + "}"} · ${mn(-a)} = ${mn(-n * a)}(${v})${n === 2 ? "" : "^{" + (n - 1) + "}"}`, `f'(${p}) = ${mn(-n * a)} · (${mn(b - a * p)})${n === 2 ? "" : "^{" + (n - 1) + "}"} = ${mn(w)}`], _t: { afg: (x) => (b - a * x) ** n, x: p }
              };
            }
          }
        ],
        oefen: [
          { type: "sorteer", q: "Heb je de kettingregel nodig?", groepen: ["kettingregel nodig", "niet nodig"], items: [["(3x + 1)^{4}", 0], ["√(2x − 5)", 0], ["1/(x^{2} + 1)", 0], ["3x^{4} + x", 1], ["4/x^{2}", 1], ["x√x", 1], ["(x^{2} − 3)^{5}", 0], ["2√x + 1", 1]], u: "Kettingregel: een bewerking (macht, wortel, breuk) op een hele uitdrukking met x. Niet nodig: losse machten van x, eventueel na herschrijven." },
          { type: "koppel", q: "Koppel elke functie aan haar binnenste functie v.", paren: [["(3x + 1)^{4}", "3x + 1"], ["√(x^{2} + 9)", "x^{2} + 9"], ["1/(5 − 2x)", "5 − 2x"], ["(x^{3} − x)^{2}", "x^{3} − x"]], u: "De binnenste functie is wat je als eerste met x uitrekent." },
          { type: "volgorde", q: "Zet de stappen voor f(x) = √(6x + 1) in de goede volgorde.", items: ["Kies v = 6x + 1, dan y = √v", "dy/dv = 1/(2√v)", "dv/dx = 6", "f'(x) = 1/(2√(6x + 1)) · 6", "f'(x) = 3/√(6x + 1)"], u: "Schakels kiezen, beide afgeleiden, vermenigvuldigen, vereenvoudigen." }
        ],
        open: [
          { q: "Bij f(x) = (2x + 3)^{2} schrijft iemand f'(x) = 2(2x + 3). Leg uit wat er fout gaat en laat met haakjes wegwerken zien wat het goede antwoord is.", a: "De binnenste afgeleide is vergeten. Met de kettingregel: f'(x) = 2(2x + 3) · 2 = 4(2x + 3) = 8x + 12. Controle met haakjes wegwerken: f(x) = 4x^{2} + 12x + 9, dus f'(x) = 8x + 12. Beide manieren geven hetzelfde; 2(2x + 3) = 4x + 6 is maar half zo groot.", punten: ["binnenste afgeleide 2 vergeten", "kettingregel: 4(2x + 3) = 8x + 12", "uitwerken: 4x^{2} + 12x + 9 geeft ook 8x + 12"] }
        ],
        widgets: ["h11ketting"]
      },

      // ------------------------------------------------------------------ 11.3
      {
        id: "h11-3", nr: "11.3", titel: "Raaklijnen",
        kern: [
          "De [[raaklijn]] aan de grafiek van f in het [[raakpunt]] A heeft dezelfde helling als de grafiek in A. Die helling, de [[richtingscoëfficiënt]], is f'(x_{A}).",
          "**Vergelijking opstellen**: bereken a = f'(x_{A}) en y_{A} = f(x_{A}). Vul het punt A in y = ax + b in en los b op.",
          { fig: "h11raaklijn", bij: "De raaklijn in A(2, 2) aan f(x) = x^{3} − 3x heeft helling 9: één naar rechts, negen omhoog." },
          { voorbeeld: { titel: "Raaklijn aan f(x) = x^{3} − 3x in het punt met x = 2", stappen: ["f(2) = 8 − 6 = 2, dus A(2, 2)", "f'(x) = 3x^{2} − 3, dus a = f'(2) = 12 − 3 = 9", "y = 9x + b door (2, 2): 2 = 18 + b, dus b = −16", "De raaklijn is y = 9x − 16"] } },
          { kop: "Punt met een gegeven helling" },
          "Zoek je het punt waar de raaklijn een gegeven helling heeft, los dan **f'(x) = helling** op. Daarna bereken je de y-coördinaat met f(x), niet met f'(x).",
          { voorbeeld: { titel: "Raaklijn aan f(x) = x^{2} − 4x + 1 die evenwijdig is aan y = 2x + 7", stappen: ["Evenwijdig betekent dezelfde helling: f'(x) = 2", "f'(x) = 2x − 4 = 2 geeft x = 3", "f(3) = 9 − 12 + 1 = −2, dus het raakpunt is B(3, −2)", "y = 2x + b door (3, −2): −2 = 6 + b, dus b = −8. De raaklijn is y = 2x − 8"] } },
          { let: "Vul bij het berekenen van b de y-coördinaat van het raakpunt in, dus f(x_{A}). Wie f'(x_{A}) als y invult, krijgt een verkeerde b." },
          { tip: "Evenwijdige lijnen hebben dezelfde helling. Een horizontale raaklijn heeft helling 0. Op de grafische rekenmachine kun je met de optie dy/dx de helling in een punt controleren; bij 'bereken exact' moet je de afgeleide zelf opstellen." },
          { widget: "h11raaklijn" }
        ],
        begrippen: [
          ["raaklijn", "Lijn die de grafiek in een punt raakt en daar dezelfde helling heeft als de grafiek."],
          ["raakpunt", "Het punt waar de raaklijn de grafiek raakt."],
          ["richtingscoëfficiënt", "De helling a van de lijn y = ax + b; voor de raaklijn in A geldt a = f'(x_{A})."],
          ["evenwijdig", "Twee lijnen zijn evenwijdig als ze dezelfde richtingscoëfficiënt hebben."],
          ["horizontale raaklijn", "Raaklijn met helling 0; daar geldt f'(x) = 0."],
          ["vergelijking van een lijn", "y = ax + b, met a de richtingscoëfficiënt en b het snijpunt met de y-as."],
          ["b berekenen", "Vul de coördinaten van een punt op de lijn in y = ax + b en los b op."],
          ["dy/dx op de GR", "Optie van de grafische rekenmachine die de helling in een punt numeriek benadert."]
        ],
        vragen: [
          { q: "f(x) = x^{2}. Wat is de richtingscoëfficiënt van de raaklijn in het punt met x = 3?", a: ["6", "9", "3", "2"], u: "f'(x) = 2x, dus f'(3) = 6. 9 is f(3), de y-coördinaat van het raakpunt." },
          { q: "f(x) = x^{2}. Wat is de vergelijking van de raaklijn in (3, 9)?", a: ["y = 6x − 9", "y = 6x + 9", "y = 6x", "y = 9x − 18"], u: "a = 6 en 9 = 6 · 3 + b, dus b = −9. y = 9x − 18 ontstaat als je f(3) als helling gebruikt." },
          { q: "f(x) = x^{2} + 2x. In welk punt is de raaklijn evenwijdig aan y = 4x − 1?", a: ["x = 1", "x = 4", "x = 2", "x = −1"], u: "f'(x) = 2x + 2 = 4 geeft x = 1. x = 2 krijg je als je de + 2 vergeet." },
          { q: "Welke vergelijking los je op om het punt te vinden waar de raaklijn helling 5 heeft?", a: ["f'(x) = 5", "f(x) = 5", "f'(5) = x", "f(5) = f'(5)"], u: "De helling wordt gegeven door f'. Je zoekt de x waarvoor f'(x) = 5." },
          { q: "Je hebt gevonden dat f'(3) = −2 de gevraagde helling geeft. Hoe bereken je de y-coördinaat van het raakpunt?", a: ["met f(3)", "met f'(3)", "met −2 · 3", "met f(3) − f'(3)"], u: "Het raakpunt ligt op de grafiek van f, dus y = f(3). f'(3) is de helling." },
          { q: "Waar heeft de grafiek van f een horizontale raaklijn?", a: ["waar f'(x) = 0", "waar f(x) = 0", "waar f'(x) = 1", "waar x = 0"], u: "Horizontaal betekent helling 0. f(x) = 0 geeft de nulpunten: daar hoeft de grafiek niet horizontaal te lopen." },
          { q: "f(x) = 1/x. Wat is de raaklijn in het punt met x = 1?", a: ["y = −x + 2", "y = x", "y = −x", "y = −x + 1"], u: "f(1) = 1 en f'(x) = −1/x^{2}, dus a = −1. 1 = −1 + b geeft b = 2." },
          { q: "f(x) = √x. Wat is de raaklijn in (4, 2)?", a: ["y = 0,25x + 1", "y = 0,25x + 2", "y = 0,5x", "y = 2x − 6"], u: "f'(4) = 1/(2√4) = 0,25. 2 = 0,25 · 4 + b geeft b = 1. y = 2x − 6 gebruikt f(4) = 2 als helling." },
          { q: "Kan een raaklijn de grafiek nog in een ander punt snijden?", a: ["Ja, bijvoorbeeld bij een derdegraadsfunctie", "Nee, een raaklijn raakt altijd in één punt", "Nee, dan is het geen raaklijn meer", "Alleen als de raaklijn horizontaal is"], u: "Raken gaat over één punt. De raaklijn y = 9x − 16 aan x^{3} − 3x raakt in x = 2 en snijdt de grafiek ook nog bij x = −4." },
          { q: "In de figuur zie je f(x) = x^{3} − 3x en de raaklijn in A(2, 2). Hoe groot is de helling van de raaklijn?", a: ["9", "2", "12", "3"], u: "f'(x) = 3x^{2} − 3, dus f'(2) = 12 − 3 = 9. 12 krijg je als je de −3 vergeet.", fig: "h11raaklijn" }
        ],
        reken: [
          { q: "f(x) = x^{3} − 3x. De raaklijn in het punt met x = 2 is y = 9x + b. Bereken b.", antwoord: -16, tol: 0.001, hint: "Bereken eerst f(2).", stappen: ["f(2) = 8 − 6 = 2 en f'(2) = 3 · 4 − 3 = 9", "2 = 9 · 2 + b, dus b = −16"], _t: { rlb: (x) => x ** 3 - 3 * x, x: 2 } },
          { q: "f(x) = x^{2} − 4x + 1. Voor welke x heeft de raaklijn helling 2?", antwoord: 3, tol: 0.001, hint: "Los f'(x) = 2 op.", stappen: ["f'(x) = 2x − 4", "2x − 4 = 2 geeft x = 3"], _t: { nul: (x) => 2 * x - 4 - 2 } },
          { q: "f(x) = 8/x. De raaklijn in het punt met x = 2 is y = ax + b. Bereken b.", antwoord: 8, tol: 0.001, hint: "f'(x) = −8/x^{2}", stappen: ["f(2) = 4 en f'(2) = −8/4 = −2", "4 = −2 · 2 + b, dus b = 8: de raaklijn is y = −2x + 8"], _t: { rlb: (x) => 8 / x, x: 2 } },
          {
            gen: (R) => {
              const a = R.kies([1, 2, -1, 0.5, 3]), b = R.int(-6, 6), c = R.int(-8, 8), p = R.int(-3, 4);
              const f = (x) => a * x * x + b * x + c, rc = 2 * a * p + b, w = f(p) - rc * p;
              return {
                q: `f(x) = ${pol([[a, 2], [b, 1], [c, 0]])}. De raaklijn in het punt met x = ${mn(p)} is y = ax + b. Bereken b.`, antwoord: w, tol: 0.001, hint: "Bereken f(x_{A}) en f'(x_{A}), en vul het punt in.",
                stappen: [`f(${mn(p)}) = ${mn(f(p))}`, `f'(x) = ${pol([[2 * a, 1], [b, 0]])}, dus a = f'(${mn(p)}) = ${mn(rc)}`, `${mn(f(p))} = ${mn(rc)} · ${p < 0 ? "(" + mn(p) + ")" : p} + b, dus b = ${mn(w)}`], _t: { rlb: f, x: p }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.kies([1, 2, -1, 0.5]), x0 = R.int(-3, 4), s = R.int(-5, 6), b = s - 2 * a * x0, c = R.int(-6, 6);
              const f = (x) => a * x * x + b * x + c;
              return {
                q: `f(x) = ${pol([[a, 2], [b, 1], [c, 0]])}. In punt B is de raaklijn evenwijdig aan y = ${pol([[s, 1], [R.int(1, 9), 0]])}. Bereken de y-coördinaat van B.`, antwoord: f(x0), tol: 0.001, hint: "Evenwijdig: zelfde helling. Los f'(x) = helling op.",
                stappen: [`Helling ${mn(s)}: f'(x) = ${pol([[2 * a, 1], [b, 0]])} = ${mn(s)} geeft x = ${mn(x0)}`, `y = f(${mn(x0)}) = ${mn(f(x0))}`], _t: { waarde: f, x: x0, extra: (x) => 2 * a * x + b - s }
              };
            }
          },
          {
            gen: (R) => {
              const b = R.int(-6, 4), c = R.int(-5, 5), p = R.kies([-2, -1, 1, 2, 3]);
              const f = (x) => x ** 3 + b * x + c, rc = 3 * p * p + b;
              return {
                q: `f(x) = ${pol([[1, 3], [b, 1], [c, 0]])}. Bereken de richtingscoëfficiënt van de raaklijn in het punt met x = ${mn(p)}.`, antwoord: rc, tol: 0.001, hint: "De richtingscoëfficiënt is f'(x_{A}).",
                stappen: [`f'(x) = ${pol([[3, 2], [b, 0]])}`, `f'(${mn(p)}) = 3 · ${p * p} ${pm(b)} = ${mn(rc)}`], _t: { afg: f, x: p }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.int(1, 8), r = R.int(1, 4), p = r * r, f = (x) => a * Math.sqrt(x), rc = a / (2 * r), w = a * r / 2;
              return {
                q: `f(x) = ${a === 1 ? "" : a}√x. De raaklijn in het punt met x = ${p} is y = ax + b. Bereken b.`, antwoord: w, tol: 0.001, hint: `f'(x) = ${nl(a / 2)}/√x`,
                stappen: [`f(${p}) = ${a === 1 ? "" : a + " · "}${r} = ${a * r}`, `f'(${p}) = ${nl(a / 2)}/${r} = ${nl(TW.R.rond(rc, 4))}`, `${a * r} = ${nl(TW.R.rond(rc, 4))} · ${p} + b, dus b = ${a * r} − ${nl(TW.R.rond(rc * p, 4))} = ${nl(w)}`], _t: { rlb: f, x: p }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.kies([1, 2, 0.5]), c = R.int(-4, 6), p = R.kies([1, 2, 3, 4]);
              const f = (x) => a * x * x + c, rc = 2 * a * p, b = f(p) - rc * p, w = -b / rc;
              return {
                q: `f(x) = ${pol([[a, 2], [c, 0]])}. De raaklijn in het punt met x = ${p} snijdt de x-as. Bereken de x-coördinaat van dat snijpunt. Rond af op twee decimalen.`, antwoord: w, tol: 0.006, hint: "Stel eerst de vergelijking van de raaklijn op en neem daarin y = 0.",
                stappen: [`f(${p}) = ${mn(f(p))} en f'(${p}) = ${mn(rc)}`, `Raaklijn: ${H.lijn(rc, b)}`, `y = 0: ${pol([[rc, 1]])} = ${mn(-b)}, dus x = ${mn(TW.R.rond(w, 4))}`], _t: { xint: f, x: p }
              };
            }
          }
        ],
        oefen: [
          { type: "volgorde", q: "Zet de stappen voor de vergelijking van de raaklijn in de goede volgorde.", items: ["Bereken y_{A} = f(x_{A})", "Bepaal f'(x)", "Bereken de helling a = f'(x_{A})", "Vul A in y = ax + b in en los b op", "Schrijf de vergelijking y = ax + b op"], u: "Eerst het punt en de helling, dan b." },
          { type: "koppel", q: "Welke vergelijking los je op?", paren: [["raaklijn evenwijdig aan y = 3x + 1", "f'(x) = 3"], ["horizontale raaklijn", "f'(x) = 0"], ["grafiek snijdt de x-as", "f(x) = 0"], ["grafiek gaat door (x, 3)", "f(x) = 3"]], u: "Over helling gaat f', over hoogte gaat f." },
          { type: "invul", q: "Vul aan.", tekst: "De helling van de raaklijn in A is f'({x_A}). Om b te berekenen vul je de coördinaten van {A} in y = ax + b in. Een raaklijn die evenwijdig is aan y = 5x heeft helling {5}.", extra: ["y_A", "de oorsprong", "0"], u: "a = f'(x_A); het punt A ligt op de raaklijn." }
        ],
        open: [
          { q: "Toon aan dat de lijn y = 4x − 4 de grafiek van f(x) = x^{2} raakt.", a: "Een raaklijn heeft dezelfde helling als de grafiek: f'(x) = 2x = 4 geeft x = 2. Het punt op de grafiek is (2, f(2)) = (2, 4). De lijn gaat door dat punt: 4 · 2 − 4 = 4. Dus de lijn heeft in (2, 4) dezelfde helling en gaat door hetzelfde punt: hij raakt de grafiek daar.", punten: ["f'(x) = 4 geeft x = 2", "f(2) = 4", "lijn gaat door (2, 4): 4 · 2 − 4 = 4"] }
        ],
        widgets: ["h11raaklijn"]
      },

      // ------------------------------------------------------------------ 11.4
      {
        id: "h11-4", nr: "11.4", titel: "Maxima en minima",
        kern: [
          "In een top van de grafiek is de raaklijn horizontaal, dus **f'(x) = 0**. De y-waarde in de top heet de [[extreme waarde]]: een [[maximum]] of een [[minimum]].",
          { voorbeeld: { titel: "Stappenplan extreme waarden berekenen", stappen: ["Stel f'(x) op.", "Los f'(x) = 0 op.", "Bepaal met een schets, een plot of een tekenschema van f' of het een maximum of een minimum is.", "Bereken de extreme waarde: vul x in f(x) in."] } },
          { fig: "h11toppen", bij: "In beide toppen loopt de raaklijn horizontaal." },
          { voorbeeld: { titel: "Extreme waarden van f(x) = x^{3} − 6x^{2} + 9x + 1", stappen: ["f'(x) = 3x^{2} − 12x + 9", "f'(x) = 0 geeft x^{2} − 4x + 3 = 0, dus (x − 1)(x − 3) = 0: x = 1 of x = 3", "De grafiek stijgt, daalt en stijgt weer: bij x = 1 een maximum, bij x = 3 een minimum.", "max. f(1) = 1 − 6 + 9 + 1 = 5 en min. f(3) = 27 − 54 + 27 + 1 = 1"] } },
          { tabel: { kop: ["x", "x < 1", "1", "1 < x < 3", "3", "x > 3"], rijen: [["f'(x)", "+", "0", "−", "0", "+"], ["f", "stijgt", "max", "daalt", "min", "stijgt"]] } },
          { let: "Niet elke oplossing van f'(x) = 0 is een top. Bij f(x) = x^{3} is f'(0) = 0, maar f stijgt links én rechts van 0: f' wisselt niet van teken, dus geen top." },
          { kop: "Optimaliseren" },
          { voorbeeld: { titel: "De grootste doos uit een karton van 24 bij 24 cm", stappen: ["V = x(24 − 2x)^{2} = 4x^{3} − 96x^{2} + 576x, met 0 < x < 12", "V' = 12x^{2} − 192x + 576 = 0 geeft x^{2} − 16x + 48 = 0, dus (x − 4)(x − 12) = 0", "x = 12 valt af (dan is de bodem 0), dus x = 4", "V(4) = 4 · 16^{2} = 1024: de maximale inhoud is 1024 cm³"] } },
          { fig: "h11doos", bij: "In elke hoek knip je een vierkantje van x bij x weg. De bodem wordt 24 − 2x bij 24 − 2x, de hoogte x." },
          { tip: "'Bereken exact' betekent: algebraïsch met de afgeleide, zonder afgeronde getallen van de rekenmachine. Staat er alleen 'bereken', dan mag je de optie maximum of minimum van de GR gebruiken. Schrijf dan wel op welke functie je invoert en wat je vindt." },
          { widget: "h11optimaal" }
        ],
        begrippen: [
          ["top", "Een punt waar de grafiek overgaat van stijgen naar dalen (maximum) of van dalen naar stijgen (minimum)."],
          ["extreme waarde", "De y-waarde van een top: een maximum of een minimum."],
          ["maximum", "Extreme waarde waar f eerst stijgt en daarna daalt; f' gaat daar van + naar −."],
          ["minimum", "Extreme waarde waar f eerst daalt en daarna stijgt; f' gaat daar van − naar +."],
          ["tekenschema", "Overzicht van waar f'(x) positief, nul of negatief is, met wat f daar doet."],
          ["optimaliseren", "In een context de grootste of kleinste waarde zoeken, met de afgeleide of de GR."],
          ["domein", "De x-waarden die in een context zin hebben, zoals 0 < x < 12 bij de doos."],
          ["bereken exact", "Met algebra en de afgeleide werken, zonder afgeronde waarden van de rekenmachine."]
        ],
        vragen: [
          { q: "f(x) = x^{2} − 6x + 2. Wat is de x-coördinaat van de top?", a: ["3", "6", "−3", "2"], u: "f'(x) = 2x − 6 = 0 geeft x = 3." },
          { q: "Bij welke x heeft f(x) = x^{3} − 12x een top?", a: ["x = −2 en x = 2", "x = 0 en x = 2√3", "alleen bij x = 2", "x = −4 en x = 4"], u: "f'(x) = 3x^{2} − 12 = 0 geeft x^{2} = 4, dus x = −2 of x = 2. x = ±4 krijg je als je x^{2} = 4 vergeet te worteltrekken; x = 0 en 2√3 zijn nulpunten van f." },
          { q: "f(x) = −x^{2} + 4x + 1. Wat is de extreme waarde?", a: ["5", "2", "1", "−11"], u: "f'(x) = −2x + 4 = 0 geeft x = 2 en f(2) = −4 + 8 + 1 = 5. 2 is de x van de top, niet de extreme waarde." },
          { q: "f'(a) = 0 en f' gaat bij x = a van negatief naar positief. Wat weet je?", a: ["f heeft een minimum bij x = a", "f heeft een maximum bij x = a", "f heeft geen top bij x = a", "f(a) is gelijk aan 0"], u: "Eerst dalen, dan stijgen: een dal, dus een minimum." },
          { q: "Wat geldt voor f(x) = x^{3} bij x = 0?", a: ["f'(0) = 0, maar er is geen top", "f heeft een minimum bij x = 0", "f heeft een maximum bij x = 0", "f'(0) bestaat niet"], u: "f'(x) = 3x^{2} is 0 bij x = 0, maar links en rechts positief: f blijft stijgen." },
          { q: "Wat wordt bedoeld met 'bereken exact de maximale oppervlakte'?", a: ["Algebraïsch met de afgeleide, zonder afronden", "Met de optie maximum van de GR, afgerond", "Aflezen uit een nauwkeurige schets", "Een tabel maken met stapjes van 0,1"], u: "Exact: f'(x) = 0 algebraïsch oplossen en de waarde precies uitrekenen." },
          { q: "Bij de doos uit karton van 24 bij 24 cm geeft V'(x) = 0 de waarden x = 4 en x = 12. Waarom valt x = 12 af?", a: ["Dan is de bodem 0 cm breed en de inhoud 0", "Omdat x = 12 een negatieve inhoud geeft", "Omdat V'(12) niet gelijk is aan 0", "Omdat een maximum altijd de kleinste x heeft"], u: "24 − 2 · 12 = 0: er is geen bodem meer. Bij x = 12 is V = 0, een minimum." },
          { q: "Welk domein hoort bij de doos uit karton van 24 bij 24 cm?", a: ["0 < x < 12", "0 < x < 24", "x > 0", "4 < x < 12"], u: "x moet positief zijn en 24 − 2x ook: x < 12." },
          { q: "f(x) = x + 4/x met x > 0. Wat is het minimum?", a: ["4", "2", "5", "0"], u: "f'(x) = 1 − 4/x^{2} = 0 geeft x^{2} = 4, dus x = 2 (x > 0). f(2) = 2 + 2 = 4. 2 is de x van de top; 5 is f(1)." },
          { q: "Met 40 m hek zet je tegen een muur een rechthoek af: A = x(40 − 2x). Wat is de maximale oppervlakte?", a: ["200 m²", "400 m²", "100 m²", "177 m²"], u: "A = 40x − 2x^{2}, A' = 40 − 4x = 0 geeft x = 10, A(10) = 10 · 20 = 200. Een vierkant van 10 bij 10 geeft maar 100." }
        ],
        reken: [
          { q: "Uit een vierkant karton van 24 bij 24 cm knip je in de hoeken vierkantjes van x bij x en vouw je een open doos. Bereken exact de maximale inhoud in cm³.", antwoord: 1024, eenheid: "cm³", hint: "V = x(24 − 2x)^{2}; werk de haakjes uit en differentieer.", stappen: ["V = 4x^{3} − 96x^{2} + 576x", "V' = 12x^{2} − 192x + 576 = 0 geeft x = 4 of x = 12 (valt af)", "V(4) = 4 · 16^{2} = 1024 cm³"], _t: { ext: (x) => x * (24 - 2 * x) ** 2, x: 4 } },
          { q: "f(x) = x^{3} − 6x^{2} + 9x + 1. Bereken het minimum van f.", antwoord: 1, tol: 0.001, hint: "Los f'(x) = 0 op en kijk welke top het dal is.", stappen: ["f'(x) = 3x^{2} − 12x + 9 = 0 geeft x = 1 of x = 3", "Bij x = 3 gaat f' van − naar +: minimum", "f(3) = 27 − 54 + 27 + 1 = 1"], _t: { ext: (x) => x ** 3 - 6 * x * x + 9 * x + 1, x: 3 } },
          { q: "f(x) = x + 9/x met x > 0. Bereken het minimum van f.", antwoord: 6, tol: 0.001, hint: "f'(x) = 1 − 9/x^{2}", stappen: ["f'(x) = 1 − 9x^{−2} = 0 geeft x^{2} = 9, dus x = 3 (x > 0)", "f(3) = 3 + 3 = 6"], _t: { ext: (x) => x + 9 / x, x: 3 } },
          {
            gen: (R) => {
              const a = R.kies([1, 2, 3, -1, -2, -3, 0.5, -0.5]), p = R.int(-4, 5), q = R.int(-6, 9);
              const b = -2 * a * p, c = a * p * p + q, f = (x) => a * x * x + b * x + c;
              return {
                q: `f(x) = ${pol([[a, 2], [b, 1], [c, 0]])}. Bereken de extreme waarde van f.`, antwoord: q, tol: 0.001, hint: "Los f'(x) = 0 op en vul die x in f(x) in.",
                stappen: [`f'(x) = ${pol([[2 * a, 1], [b, 0]])} = 0 geeft x = ${mn(p)}`, `${a < 0 ? "Bergparabool: maximum" : "Dalparabool: minimum"} f(${mn(p)}) = ${mn(q)}`], _t: { ext: f, x: p }
              };
            }
          },
          {
            gen: (R) => {
              let p, q; do { p = R.int(-3, 3); q = R.int(p + 1, 5); } while ((p + q) % 2 !== 0);
              const d = R.int(-5, 5), A = -1.5 * (p + q), B = 3 * p * q, f = (x) => x ** 3 + A * x * x + B * x + d;
              return {
                q: `f(x) = ${pol([[1, 3], [A, 2], [B, 1], [d, 0]])}. Bereken het maximum van f.`, antwoord: f(p), tol: 0.001, hint: "f'(x) = 0 geeft twee oplossingen. Bij een derdegraadsfunctie met positieve x^{3}-term ligt het maximum links.",
                stappen: [`f'(x) = ${pol([[3, 2], [2 * A, 1], [B, 0]])} = 0`, `Delen door 3: ${pol([[1, 2], [2 * A / 3, 1], [B / 3, 0]])} = 0, dus (x ${pm(-p)})(x ${pm(-q)}) = 0: x = ${mn(p)} of x = ${mn(q)}`, `f stijgt, daalt, stijgt: maximum bij x = ${mn(p)}`, `f(${mn(p)}) = ${mn(f(p))}`], _t: { ext: f, x: p }
              };
            }
          },
          {
            gen: (R) => {
              const L = R.kies([20, 30, 40, 50, 60, 80, 100, 120]);
              return {
                q: `Met ${L} m hek zet je tegen een lange muur een rechthoekig stuk grond af. De twee zijden loodrecht op de muur zijn x m. Bereken exact de maximale oppervlakte in m².`, antwoord: L * L / 8, eenheid: "m²", tol: 0.01, hint: `A = x(${L} − 2x)`,
                stappen: [`A = x(${L} − 2x) = ${pol([[L, 1], [-2, 2]])}`, `A' = ${L} − 4x = 0 geeft x = ${nl(L / 4)}`, `A(${nl(L / 4)}) = ${nl(L / 4)} · ${nl(L / 2)} = ${nl(L * L / 8)} m²`], _t: { ext: (x) => x * (L - 2 * x), x: L / 4 }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.kies([12, 18, 30, 36, 42]);
              return {
                q: `Uit een vierkant karton van ${a} bij ${a} cm knip je in de hoeken vierkantjes van x bij x cm en vouw je een open doos. Bereken exact bij welke x de inhoud maximaal is.`, antwoord: a / 6, eenheid: "cm", tol: 0.001, hint: `V = x(${a} − 2x)^{2} = ${pol([[4, 3], [-4 * a, 2], [a * a, 1]])}`,
                stappen: [`V = ${pol([[4, 3], [-4 * a, 2], [a * a, 1]])}`, `V' = ${pol([[12, 2], [-8 * a, 1], [a * a, 0]])} = 0`, `Delen door 4: ${pol([[3, 2], [-2 * a, 1], [a * a / 4, 0]])} = 0, dus (x − ${a / 2})(3x − ${a / 2}) = 0`, `x = ${a / 2} valt af (geen bodem), dus x = ${nl(a / 6)}`], _t: { xext: (x) => x * (a - 2 * x) ** 2 }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.int(1, 4), k = R.int(1, 5), b = a * k * k, f = (x) => a * x + b / x;
              return {
                q: `f(x) = ${a === 1 ? "" : a}x + ${b}/x met x > 0. Bereken het minimum van f.`, antwoord: 2 * a * k, tol: 0.001, hint: `${b}/x = ${b}x^{−1}`,
                stappen: [`f'(x) = ${a} − ${b}/x^{2} = 0 geeft x^{2} = ${k * k}, dus x = ${k} (x > 0)`, `f(${k}) = ${a * k} + ${b / k} = ${2 * a * k}`], _t: { ext: f, x: k }
              };
            }
          }
        ],
        oefen: [
          { type: "volgorde", q: "Zet de stappen voor het exact berekenen van een maximum in de goede volgorde.", items: ["Stel de formule op en bepaal het domein", "Bepaal de afgeleide", "Los f'(x) = 0 op", "Controleer met een schets of het een maximum is", "Bereken de maximale waarde met f(x)"], u: "Formule, afgeleide, nul stellen, controleren, invullen." },
          { type: "sorteer", q: "Wat voor top hoort bij het teken van f' rond x = a (met f'(a) = 0)?", groepen: ["maximum", "minimum", "geen top"], items: [["f': + 0 −", 0], ["f stijgt en daalt daarna", 0], ["f': − 0 +", 1], ["f daalt en stijgt daarna", 1], ["f': + 0 +", 2], ["f(x) = x^{3} bij x = 0", 2]], u: "Alleen bij een tekenwisseling van f' is er een top." },
          { type: "invul", q: "Vul aan.", tekst: "In een top is de raaklijn {horizontaal}, dus geldt f'(x) = {0}. Gaat f' daar van positief naar negatief, dan is het een {maximum}.", extra: ["verticaal", "1", "minimum"], u: "Stijgen dan dalen: een maximum." }
        ],
        open: [
          { q: "Tegen een muur wordt een rechthoekige moestuin van 50 m² aangelegd. De drie andere zijden krijgen een hek. Noem de zijden loodrecht op de muur x. Bereken exact de minimale lengte van het hek.", a: "De zijde langs de muur is 50/x. Hek: L = 2x + 50/x = 2x + 50x^{−1}. L' = 2 − 50x^{−2} = 2 − 50/x^{2}. L' = 0 geeft x^{2} = 25, dus x = 5 (x > 0). L(5) = 10 + 10 = 20. Een schets of tekenschema laat zien dat L daar minimaal is: de minimale lengte is 20 m.", punten: ["L = 2x + 50/x", "L' = 2 − 50/x^{2} = 0 geeft x = 5", "L(5) = 20 m, minimum (schets)"] }
        ],
        widgets: ["h11optimaal"]
      },

      // ------------------------------------------------------------------ 11.5
      {
        id: "h11-5", nr: "11.5", titel: "Redeneren met de afgeleide",
        kern: [
          "Is f'(x) > 0 op een interval, dan **stijgt** f daar. Is f'(x) < 0, dan **daalt** f. Wisselt f' van teken, dan heeft f daar een top.",
          "f' zegt ook hoe f stijgt of daalt. Wordt f' groter terwijl hij positief is, dan stijgt f steeds sneller: [[toenemend stijgend]]. Wordt een positieve f' kleiner, dan is f [[afnemend stijgend]]. Net zo bestaan [[toenemend dalend]] en [[afnemend dalend]].",
          { fig: "h11fenf", bij: "De toppen van f liggen recht boven de nulpunten van f'. Waar f stijgt ligt f' boven de x-as. Waar f het steilst daalt (x = 2) heeft f' zijn laagste punt." },
          { fig: "h11vormen", bij: "De vier manieren van stijgen en dalen, met wat f' daar doet." },
          { tabel: { kop: ["grafiek van f", "grafiek van f'"], rijen: [["stijgend", "boven de x-as"], ["dalend", "onder de x-as"], ["top (max of min)", "nulpunt met tekenwisseling"], ["steilste punt", "top van f'"], ["toenemend stijgend", "positief en stijgend"], ["afnemend dalend", "negatief en stijgend"]] } },
          { kop: "Hellinggrafiek schetsen" },
          { voorbeeld: { titel: "De grafiek van f' schetsen bij een gegeven grafiek van f", stappen: ["Zoek de toppen van f: daar tekent f' een nulpunt.", "Waar f stijgt, teken je f' boven de x-as; waar f daalt, eronder.", "Waar f het steilst is, heeft f' een top (hoogste of laagste punt).", "Andersom: bij een gegeven f' zoek je de nulpunten met tekenwisseling; daar heeft f een top."] } },
          { kop: "Aantonen dat f overal stijgt" },
          { voorbeeld: { titel: "Toon aan dat f(x) = x^{3} + 3x − 2 voor elke x stijgt", stappen: ["f'(x) = 3x^{2} + 3", "x^{2} ≥ 0 voor elke x, dus 3x^{2} + 3 ≥ 3 > 0", "f'(x) is overal positief, dus f stijgt overal (en heeft geen toppen)."] } },
          { let: "Een top van f' is géén top van f. Bij een top van f' is f juist het steilst." },
          { widget: "h11welkeaf" }
        ],
        begrippen: [
          ["stijgend", "f neemt toe als x toeneemt; dan geldt f'(x) > 0."],
          ["dalend", "f neemt af als x toeneemt; dan geldt f'(x) < 0."],
          ["toenemend stijgend", "f stijgt steeds sneller: f' is positief en wordt groter."],
          ["afnemend stijgend", "f stijgt steeds langzamer: f' is positief en wordt kleiner."],
          ["toenemend dalend", "f daalt steeds sneller: f' is negatief en wordt kleiner."],
          ["afnemend dalend", "f daalt steeds langzamer: f' is negatief en wordt groter (naar 0)."],
          ["hellinggrafiek", "De grafiek van f': bij elke x de helling van de grafiek van f."],
          ["tekenwisseling", "f' gaat van positief naar negatief of andersom; dan heeft f een top."],
          ["steilste punt", "Punt waar f het snelst stijgt of daalt; daar heeft f' een top."],
          ["overal stijgend", "f'(x) > 0 voor elke x (een enkel punt met f' = 0 mag): de grafiek heeft geen toppen."]
        ],
        vragen: [
          { q: "In de figuur staat de grafiek van f met de punten A, B, C en D. In welk punt is f'(x) negatief?", a: ["C", "A", "B", "D"], u: "f' is negatief waar f daalt. Alleen in C daalt de grafiek.", fig: "h11punten" },
          { q: "In de figuur staat de grafiek van f met de punten A, B, C en D. In welk punt is f'(x) = 0?", a: ["B", "A", "C", "D"], u: "In de top B is de raaklijn horizontaal.", fig: "h11punten" },
          { q: "In de figuur staat de grafiek van f met de punten A, B, C en D. In welk punt is f'(x) het grootst?", a: ["A", "B", "C", "D"], u: "In A stijgt de grafiek het steilst (helling 9). In D stijgt hij ook, maar minder steil; in B is de helling 0 en in C negatief.", fig: "h11punten" },
          { q: "f'(x) > 0 voor x < 2 en f'(x) < 0 voor x > 2. Wat weet je?", a: ["f heeft een maximum bij x = 2", "f heeft een minimum bij x = 2", "f' heeft een maximum bij x = 2", "f(2) is gelijk aan 0"], u: "Eerst stijgen, dan dalen: een maximum van f." },
          { q: "De grafiek van f' is een dalparabool die de x-as snijdt in x = 1 en x = 4. Wat weet je van f?", a: ["max bij x = 1 en min bij x = 4", "min bij x = 1 en max bij x = 4", "één top bij x = 2,5", "nulpunten bij x = 1 en x = 4"], u: "f' is + voor x < 1, − tussen 1 en 4, + voor x > 4. Dus f stijgt, daalt, stijgt: maximum bij 1, minimum bij 4. Bij x = 2,5 is f het steilst dalend." },
          { q: "f is afnemend stijgend. Wat geldt voor f'?", a: ["positief en dalend", "positief en stijgend", "negatief en dalend", "negatief en stijgend"], u: "Stijgend: f' > 0. Afnemend: de helling wordt kleiner, dus f' daalt." },
          { q: "f is toenemend dalend. Wat geldt voor f'?", a: ["negatief en dalend", "negatief en stijgend", "positief en dalend", "positief en stijgend"], u: "Dalend: f' < 0. Steeds sneller dalen: de helling wordt steeds negatiever, dus f' daalt." },
          { q: "f'(x) = x^{2} + 1. Wat kun je concluderen?", a: ["f stijgt overal", "f daalt overal", "f heeft een minimum bij x = 0", "f heeft een top bij x = 1"], u: "x^{2} + 1 ≥ 1 > 0 voor elke x: f' is altijd positief, dus f stijgt overal en heeft geen top." },
          { q: "De grafiek van f' heeft bij x = 3 een maximum met f'(3) = 2. Wat weet je van f bij x = 3?", a: ["f stijgt daar het snelst", "f heeft daar een maximum", "f heeft daar een minimum", "f(3) is gelijk aan 2"], u: "Een top van f' is geen top van f. f'(3) = 2 > 0 en dat is de grootste helling: daar stijgt f het snelst." },
          { q: "Hoe toon je aan dat f(x) = x^{3} + 6x overal stijgt?", a: ["f'(x) = 3x^{2} + 6 is altijd positief", "f(x) is positief voor elke x > 0", "f'(0) = 6 is positief", "f(1) is groter dan f(0)"], u: "Je moet laten zien dat f'(x) voor álle x positief is. Eén punt controleren is niet genoeg." },
          { q: "f(x) = −x^{3} + 3x. Op welk interval stijgt f?", a: ["−1 < x < 1", "x < −1 of x > 1", "x > 0", "x < 0"], u: "f'(x) = −3x^{2} + 3 > 0 als x^{2} < 1, dus −1 < x < 1." }
        ],
        reken: [
          { q: "f(x) = x^{3} − 3x^{2} − 9x. Bij welke x daalt f het steilst?", antwoord: 1, tol: 0.001, hint: "Zoek het laagste punt van de grafiek van f'.", stappen: ["f'(x) = 3x^{2} − 6x − 9, een dalparabool", "De top van f' ligt bij x = −b/(2a) = 6/(2 · 3) = 1", "f'(1) = 3 − 6 − 9 = −12 < 0: bij x = 1 daalt f het steilst"], _t: { xext: (x) => 3 * x * x - 6 * x - 9 } },
          { q: "f(x) = x^{3} + 3x^{2} + 5x. Bereken de kleinste waarde van f'(x). (Daarmee toon je aan dat f overal stijgt.)", antwoord: 2, tol: 0.001, hint: "f' is een dalparabool: bereken zijn top.", stappen: ["f'(x) = 3x^{2} + 6x + 5", "Top van f' bij x = −6/(2 · 3) = −1", "f'(−1) = 3 − 6 + 5 = 2. Omdat f'(x) ≥ 2 > 0, stijgt f overal."], _t: { ext: (x) => 3 * x * x + 6 * x + 5, x: -1 } },
          {
            gen: (R) => {
              let p, q; do { p = R.int(-3, 3); q = R.int(p + 1, 5); } while ((p + q) % 2 !== 0);
              const A = -1.5 * (p + q), B = 3 * p * q, f = (x) => x ** 3 + A * x * x + B * x;
              return {
                q: `f(x) = ${pol([[1, 3], [A, 2], [B, 1]])}. Bij welke x heeft f een minimum?`, antwoord: q, tol: 0.001, hint: "Los f'(x) = 0 op en bekijk het teken van f'.",
                stappen: [`f'(x) = ${pol([[3, 2], [2 * A, 1], [B, 0]])} = 3(x ${pm(-p)})(x ${pm(-q)})`, `f' is positief voor x < ${mn(p)}, negatief tussen ${mn(p)} en ${mn(q)}, positief voor x > ${mn(q)}`, `Van − naar + bij x = ${mn(q)}: minimum`], _t: { xext: f, extra: (x) => 6 * x + 2 * A }
              };
            }
          },
          {
            gen: (R) => {
              const p = R.int(-2, 3), c = R.int(1, 9) - 3 * p * p + R.int(0, 6), d = R.int(-5, 5);
              const f = (x) => -(x ** 3) + 3 * p * x * x + c * x + d;
              return {
                q: `f(x) = ${pol([[-1, 3], [3 * p, 2], [c, 1], [d, 0]])}. Bij welke x stijgt f het snelst?`, antwoord: p, tol: 0.001, hint: "Zoek het hoogste punt van de grafiek van f'.",
                stappen: [`f'(x) = ${pol([[-3, 2], [6 * p, 1], [c, 0]])}, een bergparabool`, `Top van f' bij x = ${mn(-6 * p)}/(2 · −3) = ${mn(p)}`, `f'(${mn(p)}) = ${mn(3 * p * p + c)}${3 * p * p + c > 0 ? " > 0, dus daar stijgt f het snelst" : ""}`], _t: { xext: (x) => -3 * x * x + 6 * p * x + c }
              };
            }
          },
          {
            gen: (R) => {
              const p = R.int(-2, 3), c = R.int(1, 9), d = R.int(-5, 5), w = 3 * p * p + c;
              const f = (x) => -(x ** 3) + 3 * p * x * x + c * x + d;
              return {
                q: `f(x) = ${pol([[-1, 3], [3 * p, 2], [c, 1], [d, 0]])}. Bereken de grootste helling van de grafiek van f.`, antwoord: w, tol: 0.001, hint: "De grootste helling is de top van f'.",
                stappen: [`f'(x) = ${pol([[-3, 2], [6 * p, 1], [c, 0]])}`, `Top van f' bij x = ${mn(p)}`, `f'(${mn(p)}) = ${mn(-3 * p * p)} ${pm(6 * p * p)} ${pm(c)} = ${mn(w)}`], _t: { ext: (x) => -3 * x * x + 6 * p * x + c, x: p }
              };
            }
          },
          {
            gen: (R) => {
              const a = R.kies([2, 3, 4, -2, -3, 0.5]), x0 = R.int(-4, 5), b = -a * x0;
              return {
                q: `Van een functie f is gegeven: f'(x) = ${pol([[a, 1], [b, 0]])}. Bij welke x heeft f een top?`, antwoord: x0, tol: 0.001, hint: "Een top van f ligt waar f' van teken wisselt.",
                stappen: [`${pol([[a, 1], [b, 0]])} = 0 geeft x = ${mn(x0)}`, `f' is een rechte lijn die daar van teken wisselt: ${a > 0 ? "van − naar +, een minimum" : "van + naar −, een maximum"}`], _t: { nul: (x) => a * x + b }
              };
            }
          }
        ],
        oefen: [
          { type: "sorteer", q: "Is f'(x) daar positief of negatief?", groepen: ["f'(x) > 0", "f'(x) < 0"], items: [["f is afnemend stijgend", 0], ["f is toenemend dalend", 1], ["f is toenemend stijgend", 0], ["f is afnemend dalend", 1], ["net rechts van een minimum", 0], ["net rechts van een maximum", 1]], u: "Stijgen geeft een positieve helling, dalen een negatieve. Toenemend of afnemend zegt alleen iets over of f' groter of kleiner wordt." },
          { type: "koppel", q: "Koppel wat je ziet bij f aan wat je ziet bij f'.", paren: [["top van f", "nulpunt van f' met tekenwisseling"], ["f stijgt", "f' boven de x-as"], ["f daalt", "f' onder de x-as"], ["steilste punt van f", "top van f'"], ["f stijgt steeds sneller", "f' positief en stijgend"]], u: "f' is de hellinggrafiek van f." },
          { type: "invul", q: "Vul aan.", tekst: "Om aan te tonen dat f overal stijgt, laat je zien dat f'(x) voor {elke} x positief is. Bij f(x) = x³ + x is f'(x) = 3x² + 1 en omdat x² nooit {negatief} is, is f'(x) altijd minstens {1}.", extra: ["één", "positief", "0"], u: "Een kwadraat is nooit negatief, dus 3x² + 1 ≥ 1." }
        ],
        open: [
          { q: "Toon aan dat f(x) = x^{3} + 2x − 5 voor elke x stijgend is.", a: "f'(x) = 3x^{2} + 2. Voor elke x geldt x^{2} ≥ 0, dus 3x^{2} ≥ 0 en f'(x) = 3x^{2} + 2 ≥ 2. De afgeleide is dus voor elke x positief, en daarom stijgt f overal.", punten: ["f'(x) = 3x^{2} + 2", "x^{2} ≥ 0, dus f'(x) ≥ 2 > 0", "f' overal positief, dus f overal stijgend"] },
          { q: "Van een functie f weet je alleen: de grafiek van f' is een dalparabool die de x-as snijdt bij x = 1 en x = 4. Beschrijf zo nauwkeurig mogelijk het verloop van de grafiek van f.", a: "Voor x < 1 is f' positief, dus f stijgt. Bij x = 1 gaat f' van + naar −: f heeft daar een maximum. Tussen 1 en 4 daalt f; het steilst bij x = 2,5, waar de dalparabool f' zijn laagste punt heeft. Bij x = 4 gaat f' van − naar +: een minimum. Voor x > 4 stijgt f weer, steeds sneller. Hoe hoog de grafiek ligt, weet je niet: f' bepaalt alleen de vorm.", punten: ["stijgt voor x < 1, max bij x = 1", "daalt tussen 1 en 4, steilst bij x = 2,5", "min bij x = 4, daarna stijgend", "hoogte van f onbekend"] }
        ],
        widgets: ["h11welkeaf"]
      }
    ]
  });
})();
