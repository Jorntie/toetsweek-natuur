# Nederlands: schrijfvaardigheid (havo 5)

Oefenapp voor de schrijftoets van de toetsweek: een **betoog of een beschouwing** over fast fashion, met bronnen
("gedocumenteerd schrijven"). De vraag is *Moet fast fashion strenger worden aangepakt door de overheid?* In een betoog
is dat de stelling ("De overheid moet fast fashion strenger aanpakken"), in een beschouwing de hoofdvraag.

## Wat erin zit

- **Deel 1 en 2**: tekstsoorten, opbouw, argumentatie, drogredenen, signaalwoorden, formuleren, spelling en komma's.
- **Deel 3, Fast fashion: schrijven**
  - *Het onderwerp*: argumentenbank (voor, tegen, genuanceerd) en de snijtafel met een modelbetoog en een
    modelbeschouwing. Allebei halen ze de bronnen aan met (Auteur, jaar) en hebben ze een bronnenlijst.
  - *Gedocumenteerd schrijven: je bronnen gebruiken*: bronnenbank (tien bronnen per thema, feiten en deskundigen, zo
    haal je het aan, feiten kiezen bij een argument, bronnenlijst) en de bronquiz ("welke bron hoort hierbij?").
  - *Schrijven*: schrijfplan (keuze betoog of beschouwing, feiten uit de bronnen per argument) en schrijfarena.

Alle feiten komen uit de aantekeningen bij tien krantenartikelen (`data-0-bron.js`, `N.BRONNEN`). Wat daar onleesbaar of
onzeker was, is weggelaten. De bronnenbank zegt erbij: controleer cijfers en namen altijd in je eigen aantekeningen of in
het artikel. De modelteksten zijn voorbeelden: de leerling schrijft zelf een eigen tekst.

## Bestanden

| bestand | inhoud |
| --- | --- |
| `vak.js` | instellingen van het vak |
| `data-0-bron.js` | bronnen, argumentenbank, stellingen, hoofdvragen, signaalwoorden, modelteksten, puzzels |
| `data-1-plannen.js`, `data-2-taal.js`, `data-3-ff.js` | de hoofdstukken (kern, begrippen, vragen, oefeningen) |
| `widgets*.js` | de oefenwidgets (`widgets-bron.js` = bronnenbank en bronquiz) |
| `figs.js`, `vak.css` | figuren en opmaak |
| `tools/` | hulpscripts voor bewerkingen (`vervang.py`, `blok.py`) |

## Controleren

Na elke wijziging, vanuit deze map:

```
node ../../toetsweek/core/check.js
```

De uitvoer moet eindigen met `Geen fouten ✔`.
