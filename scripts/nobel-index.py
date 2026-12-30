"""Create a review inventory, not a count of prizes related to materials."""
import csv
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
items = json.loads((root / '.cache/nobel38.json').read_text(encoding='utf-8'))['nobelPrizes']
# Provisional reading routes in NOBEL_PLAN.md. A route can refer to part of a prize.
routes = {
    'P2014': 'N01', 'C2019': 'N02', 'P2007': 'N03',
    'P1956': 'N04', 'P2000': 'N04', 'P1973': 'N05', 'P2025': 'N05', 'P1987': 'N06',
    'C1996': 'N07', 'P2010': 'N07', 'C1963': 'N08', 'C2000': 'N08', 'C2025': 'N09',
    'P1914': 'N10', 'P1915': 'N10', 'C2011': 'N10', 'C1982': 'N11', 'P1986': 'N11', 'C2023': 'N12'
}
rows = []
for category, awarded, slots in [('Physics', 120, 231), ('Chemistry', 118, 202)]:
    selected = [p for p in items if p['category']['en'] == category and 1901 <= int(p['awardYear']) <= 2026]
    assert len(selected) == len({p['awardYear'] for p in selected}) == 126
    assert sum(bool(p.get('laureates')) for p in selected) == awarded
    assert sum(len(p.get('laureates', [])) for p in selected) == slots
    for prize in selected:
        y = prize['awardYear']
        route = routes.get(category[0] + y, '')
        people = prize.get('laureates', [])
        if not people:
            assert not route and 'No Nobel Prize' in prize['topMotivation']['en']
        status = '授賞なし' if not people else '既刊参照' if route == 'N05' else '候補' if route else '未判定'
        url = f'https://www.nobelprize.org/prizes/{category.lower()}/{y}/summary/' if people else ''
        rows.append([y, category, len(people), status, route, url])
assert sum(bool(row[4]) for row in rows) == len(routes)
output = root / 'editorial/nobel-1901-2026.csv'
output.parent.mkdir(exist_ok=True)
with output.open('w', encoding='utf-8-sig', newline='') as out:
    writer = csv.writer(out, lineterminator='\n')
    writer.writerow(['受賞年枠','部門','受賞者延べ数','編集状態','企画ID案','公式受賞概要'])
    writer.writerows(sorted(rows, key=lambda row: (int(row[0]), row[1] != 'Physics')))
