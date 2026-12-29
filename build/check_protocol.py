"""Đánh dấu phiên bản các thẻ tham chiếu. Chỉ chạy --record sau khi rà lại quy trình."""
import json
import sys
from pathlib import Path
from benh_chung import ma_noi_dung

for path in Path(__file__).resolve().parents[1].glob('benh/*/protocol.json'):
    if path.parent.name == 'dengue':
        pack = {'benh': {'ma': 'dengue'}, 'the': json.loads((path.parent / 'nguon/the.json').read_text(encoding='utf-8'))}
    else:
        pack = json.loads(path.with_name('the.json').read_text(encoding='utf-8'))
    protocol = json.loads(path.read_text(encoding='utf-8'))
    refs = {code for node in protocol['buoc'].values() for code in node['the']}
    refs.add(protocol['ca']['the'])
    refs.update(step['the'] for step in protocol.get('benh_an', {}).get('moc', []))
    for question in protocol['hoi']:
        refs.update({question['the'], question['co'], question['khong']} - {'+'})
    cards = {c['ma_the']: c for c in pack['the']}
    current = {k: ma_noi_dung(cards[k]) for k in sorted(refs)}
    if sys.argv[1:] == ['--record', pack['benh']['ma']]:
        protocol['ma_the_nguon'] = current
        path.write_text(json.dumps(protocol, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    elif not sys.argv[1:] and current != protocol.get('ma_the_nguon'):
        sys.exit(f'{path}: thẻ nguồn đã thay đổi, cần rà lại liên kết và ca giả định.')
