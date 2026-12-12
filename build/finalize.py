# Adds test results and the "Đã kiểm thử" flag to a pack, then embeds the pack in the page template.
# Usage: python3 -I finalize.py <pack.json> <results.json> <template.html> <out.html>
import sys, json, re
packf, resf, tpl, out = sys.argv[1:5]
pack = json.load(open(packf)); res = json.load(open(resf))
ver = pack['_pack']['version']
by_card = {}
for tc in pack.get('Test_Cases', []):
    for ref in re.split(r'[;,]\s*', str(tc.get('ma_lien_quan') or '')):
        if ref.startswith('DEN.'): by_card.setdefault(ref, []).append(tc['tc_id'])
tested = {}
for card in pack['the']:
    ids = by_card.get(card['card_id'], [])
    ok = bool(ids) and all(res.get(i, {}).get('status') == 'Đạt' for i in ids)
    tested[card['card_id']] = {'da_kiem_thu': ok, 'tests': ids}
pack['_tests'] = {'pack_version': ver, 'results': res, 'cards': tested}
json.dump(pack, open(packf, 'w'), ensure_ascii=False)
js = json.dumps(pack, ensure_ascii=False).replace('</', '<\\/')
html = open(tpl, encoding='utf-8').read().replace('/*__DATA__*/null', js)
open(out, 'w', encoding='utf-8').write(html)
n = sum(v['da_kiem_thu'] for v in tested.values())
s = {}
for v in res.values(): s[v['status']] = s.get(v['status'], 0) + 1
print('tests', s, 'cards Đã kiểm thử', n)
