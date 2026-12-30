"""From repo root: node --input-type=module -e "import * as x from './materials.mjs'; console.log(JSON.stringify(x))" | python scripts/verify_tables.py"""
import json
import re
import sys
from hashlib import sha256
from pathlib import Path

from pypdf import PdfReader


def page(file, digest, n):
    path = Path('.cache') / file
    if sha256(path.read_bytes()).hexdigest() != digest:
        raise ValueError('Check edition of ' + file)
    return PdfReader(path).pages[n - 1].extract_text().replace(',', '')


site = json.load(sys.stdin)
urban = page('urban.pdf', '5232ef91868e537476d460868ab8d147702557676c013bee9c2db8eb885c9bf0', 23)
assert '43760トン' in urban and '93.8億円' in urban
assert site['urbanTotals'] == [43760000, 93.8]
for key, label in zip(['Fe','Al','Cu','alloys','Au','Ag','Pd'], ['鉄','アルミ','銅','ステンレス･真鍮','金','銀','パラジウム']):
    line = next(s for s in urban.splitlines() if s.startswith(label+' ') and '億円' in s)
    raw, unit, money = re.search(r'(\d+)(kg|t)\s+([\d.]+)\s*億円', line).groups()
    assert [int(raw)*(1000 if unit == 't' else 1), float(money)] == site['recovery'][key][2:], key

pgm = page('year.pdf', '5a97a6a0991941b9f583c0402c6ab6fae30b48a175cdaea6666ea43e504f93bc', 148)
table = pgm.split('Price dollars per troy ounce')[1].split('Employment')[0]
for key, values in site['quotes'].items():
    label = site['priceNames'][key][1]
    line = next(s for s in table.splitlines() if s.strip().startswith(label))
    assert list(map(float, line.split()[1:])) == values, key
print('Verified 7 recycling categories, totals and 25 price observations.')
