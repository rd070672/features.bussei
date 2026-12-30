"""Run from the repository root with Python 3.12 and pypdf 6.21.4.
Download the three public source files listed in SOURCES.md into .cache first.
This is an offline verification tool. The site itself needs only Node.
"""
from pathlib import Path
from hashlib import sha256
import json
import logging
import re
from pypdf import PdfReader

logging.getLogger("pypdf").setLevel(logging.ERROR)
cache = Path(".cache")
for name, digest in {
    "year.pdf": "5a97a6a0991941b9f583c0402c6ab6fae30b48a175cdaea6666ea43e504f93bc",
    "crust26.pdf": "6f29daa15565917fe3f4ba84ab2306b79600c7ceda91dde1a9512bfe524ebdaf",
    "world.geojson": "6866c877d39cba9c357620878839b336d569f8c662d3cfab4cb1dbe2d39c977f",
}.items():
    if sha256((cache/name).read_bytes()).hexdigest() != digest:
        raise ValueError("Recheck source edition: "+name)

# PDF page (printed page + 4), multiplier to tonnes for mine/refinery output and reserves.
pages = dict(Li=(123,1,1), V=(207,1,1000), Mn=(129,1000,1000), Co=(75,1,1),
             Ni=(137,1,1), Cu=(77,1000,1000), Zn=(217,1000,1000), Nb=(139,1,1),
             Mo=(135,1,1000), Pd=(149,.001,None), Ag=(177,1,1), Sn=(199,1,1),
             Ta=(191,1,1), Pt=(149,.001,None), Au=(95,1,1), REO=(157,1,1))
# pypdf layout flattens these specific superscript footnotes into the numbers.
aus_notes = dict(Li=6,V=11,Mn=11,Co=10,Ni=9,Cu=7,Zn=11,Mo=7,Ag=10,Sn=7,Ta=10,Au=11,REO=13)
def strip_note(token, footnote):
    assert token.startswith(str(footnote)), (token,footnote)
    return token[len(str(footnote)):]

def value(token, multiplier):
    if token == "—": return 0
    if token in {"NA","W","Small"}: return token
    number = int(token.replace(",","").lstrip(">")) * multiplier
    return ">"+str(number) if token.startswith(">") else number

geo = json.loads((cache/"world.geojson").read_text(encoding="utf8"))
ids = {f["properties"]["ADMIN"]: f["properties"]["ADM0_A3"] for f in geo["features"]}
ids.update({"Congo (Kinshasa)":"COD","Korea, North":"PRK","Korea, Republic of":"KOR",
            "Tanzania":"TZA","United States":"USA","Burma":"MMR","Russiae":"RUS","Côte d’Ivoire":"CIV",
            "New Caledonia10":"NCL","Other countries":"OTH","Other countries7":"OTH","Other":"OTH"})
pdf = PdfReader(cache/"year.pdf")
data = {}
for symbol,(page,prod,res) in pages.items():
    lines = [" ".join(l.split()) for l in pdf.pages[page-1].extract_text(extraction_mode="layout").splitlines()]
    start = next(i for i,l in enumerate(lines) if l.startswith("United States ") and re.match(r"^United States [0-9We—]",l))
    rows = {}
    for line in lines[start:]:
        fields = line.rsplit(" ",5 if symbol in ("Cu","Pd","Pt") else 3)
        key = "WLD" if fields[0]=="World total (rounded)" else ids[fields[0]]
        assert key not in rows
        mine, reserve = fields[4 if symbol=="Pt" else 2], fields[-1]
        if key=="AUS": reserve=strip_note(reserve,aus_notes[symbol])
        if symbol=="Co" and key=="RUS": reserve=strip_note(reserve,11)
        if symbol=="Li" and key=="WLD": mine=strip_note(mine,8)
        if symbol=="REO":
            if key=="IND": reserve=strip_note(reserve,14)
            if key in {"MMR","MDG","MYS","THA","VNM"}: mine=strip_note(mine,12)
        rows[key]=[value(mine,prod), value(reserve,res) if res else None]
        if symbol=="Cu": rows[key].append(value(fields[4],prod))
        if key=="WLD": break
    assert "WLD" in rows
    print(symbol,len(rows),rows["WLD"])
    data[symbol]=dict(page=page,rows=rows)

# Teixeira et al. (2026), Supplementary Table 2, PDF pp. 8–9. Use the
# compiled abundance column only, never the EU trade or recycling indicators.
supplement = PdfReader(cache/"crust26.pdf")
for page in (8, 9):
    for line in supplement.pages[page-1].extract_text().splitlines():
        fields=line.split()
        if len(fields)>=3 and fields[0].isdigit() and fields[1] in data:
            assert "ppm" not in data[fields[1]]
            data[fields[1]]["ppm"]=float(fields[2].replace(",", ""))
assert {s for s,x in data.items() if "ppm" in x} == set(pages)-{"REO"}
Path("minerals.json").write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf8",newline="\n")

# Equirectangular map, 1000 units across, Antarctica outside the viewing window.
def path(ring):
    points=[(round((lon+180)*1000/360,1),round((84-lat)*1000/360,1)) for lon,lat in ring[:-1]]
    return "M"+" ".join(f"{x},{y}" for x,y in points)+"Z"
paths={}
labels={}
for feature in geo["features"]:
    key=feature["properties"]["ADM0_A3"]
    if key=="ATA": continue
    props=feature['properties']
    labels[key]=[props['NAME_JA'],props['NAME_EN']]
    geometry=feature["geometry"]
    groups=geometry["coordinates"] if geometry["type"]=="MultiPolygon" else [geometry["coordinates"]]
    paths[key]="".join(path(ring) for group in groups for ring in group)
# Keep editorial labels for countries in the original tables.
listed = {code for entry in data.values() for code in entry["rows"]}
original = json.loads(Path("countries.json").read_text(encoding="utf8"))
countries = {key: value for key, value in original.items() if key in listed}
assert set(countries) == listed, "Add bilingual labels for new entries in the source tables"
for key in sorted(labels.keys() - listed):
    countries[key] = labels[key]
countries['TWN'][0]='台湾'
Path("countries.json").write_text(json.dumps(countries,ensure_ascii=False,indent=2)+"\n",encoding="utf8",newline="\n")
Path("land.json").write_text(json.dumps(paths,separators=(",",":"))+"\n",encoding="utf8",newline="\n")
