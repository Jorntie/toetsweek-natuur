# Hulpscript: voert exacte vervangingen uit een JSON-lijst [[oud, nieuw], ...] uit in een bestand.
# Gebruik: python3 tools/vervang.py bestand.js vervangingen.json  (elke 'oud' moet precies één keer voorkomen)
import json, sys
pad, lijst = sys.argv[1], json.load(open(sys.argv[2]))
s = open(pad, encoding="utf8").read()
fout = 0
for oud, nieuw in lijst:
    n = s.count(oud)
    if n != 1:
        print(f"!! {n}x gevonden: {oud[:90]}"); fout += 1; continue
    s = s.replace(oud, nieuw)
if fout: sys.exit(f"{fout} fouten, niets geschreven")
open(pad, "w", encoding="utf8").write(s)
print(f"{len(lijst)} vervangingen in {pad}")
