"""Split uae/transactions.json into monthly batch files with names resolved for data entry.
Run after generate_uae.py:  python -I make_batches.py
"""
import csv, json
from pathlib import Path

U = Path(__file__).resolve().parent / "uae"
tx = json.loads((U / "transactions.json").read_text(encoding="utf-8"))
cust = {}
with open(U / "customers.csv", encoding="utf-8-sig") as f:
    for r in csv.DictReader(f): cust[r["Company"]] = r
import sys; sys.path.insert(0, str(Path(__file__).resolve().parent))
import generate_uae as g
ckey = {c[0]: c[1] for c in g.CUSTOMERS}           # short key -> company
skey = {k: v[1] for k, v in g.SUPPLIERS.items()}  # GV -> company
leads = {}
with open(U / "leads.csv", encoding="utf-8-sig") as f:
    for i, r in enumerate(csv.DictReader(f), 1): leads[f"L{i:02d}"] = r

def resolve(t):
    t = dict(t)
    if "customer" in t and t["customer"] in ckey: t["customer"] = ckey[t["customer"]]
    if "supplier" in t and t["supplier"] in skey: t["supplier"] = skey[t["supplier"]]
    if "lead" in t and t["lead"] in leads:
        l = leads[t["lead"]]; t["lead"] = f'{l["Name"]} ({l["Company"]})'
        if t["kind"] == "lead": t["lead_details"] = l
    d = t["date"]; t["date"] = f"{d[8:10]}/{d[5:7]}/{d[0:4]}"
    for k in ("cheque_date", "clearing_date", "expiry", "shipment_date"):
        if t.get(k): v = t[k]; t[k] = f"{v[8:10]}/{v[5:7]}/{v[0:4]}"
    return t

out = U / "batches"; out.mkdir(exist_ok=True)
months = {}
for t in tx:
    m = t["date"][:7]
    m = "2026-01" if m < "2026-01" else ("2026-11" if m > "2026-11" else m)
    months.setdefault(m, []).append(resolve(t))
for m, rows in months.items():
    (out / f"{m}.json").write_text(json.dumps(rows, indent=1, ensure_ascii=False), encoding="utf-8")
    print(m, len(rows))
log = U / "entry-log.csv"
if not log.exists():
    log.write_text("seed_id,app_number,status,note\n", encoding="utf-8")
