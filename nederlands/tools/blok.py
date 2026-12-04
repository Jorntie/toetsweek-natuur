# vervangt een regelbereik [van, tot] (1-based, inclusief) door de inhoud van een bestand, na controle van begin/eind
import sys
pad, van, tot, nieuw, begin, eind = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5], sys.argv[6]
r = open(pad, encoding="utf8").read().split("\n")
assert r[van-1].strip().startswith(begin), r[van-1][:80]
assert r[tot-1].strip().startswith(eind), r[tot-1][:80]
n = open(nieuw, encoding="utf8").read().rstrip("\n").split("\n")
r[van-1:tot] = n
open(pad, "w", encoding="utf8").write("\n".join(r))
print("ok", len(n), "regels")
