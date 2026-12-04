# Toetsweek · planner (natuurprofiel)

Startpagina voor de toetsweek (havo 5, start 9 december 2026) met zeven vakken. Live: https://jorntie.github.io/toetsweek-natuur/

| Vak | Waar | Opslag (`localStorage`) |
| --- | --- | --- |
| Wiskunde B (Moderne Wiskunde 12e ed. havo B deel 2: H9, H10, H11) | `wiskunde-b/` | `tw:wiskunde-b` |
| NLT (De bodem leeft) | `nlt/` | `tw:nlt` |
| Kunst algemeen (romantiek en realisme, kunstanalyse) | `kunst/` | `tw:kunst` |
| Nederlands (betoog of beschouwing over fast fashion, met bronnen) | `nederlands/` | `tw:nederlands-ff` |
| Biologie, scheikunde, Engels | gedeelde apps `../toetsweek-biologie/`, `../toetsweek-scheikunde/`, `../toetsweek-engels/` | `tw:biologie`, `tw:scheikunde`, `tw:engels` |

De startpagina (`index.html`, `hub.js`, `hub.css`) leest de samenvatting die elke vak-app bewaart; instellingen van de planner staan in `tw:hub-natuur`. Ze zet ook `tw:thuis`, zodat de "‹ Planner"-link in de gedeelde apps terugkomt op deze pagina.

`core.js` en `core.css` in de root zijn de gedeelde kern uit `../toetsweek/core/` (daar aanpassen, dan `../toetsweek/sync-core.sh`); de vier vak-mappen laden ze met `../core.js`. Formaat van de stof: `../toetsweek/core/README.md`.

Statische site zonder build-stap. Lokaal: `python3 -m http.server 8770 --directory ..` en dan `http://localhost:8770/toetsweek-natuur/` (één origin, zodat de startpagina de voortgang van alle vakken ziet).
Controle van de stof, per vak-map: `node ../../toetsweek/core/check.js`.

Alle teksten, vragen en figuren zijn zelf geschreven; lesmateriaal van docenten en het lesboek zijn alleen gebruikt om te weten wat de stof is.
