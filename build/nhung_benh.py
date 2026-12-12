"""Nhúng các bộ thẻ bệnh khác (benh/*/the.json) vào trang đã dựng.
Thay chỗ giữ /*__BENH__*/{} bằng {mã bệnh: bộ thẻ}. Sửa tại chỗ từng tệp HTML được truyền vào.
Cách dùng: python3 build/nhung_benh.py <trang.html> [<trang2.html> ...]"""
import glob, json, os, sys

goc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'benh')
benh = {}
for f in sorted(glob.glob(os.path.join(goc, '*', 'the.json'))):
    p = json.load(open(f, encoding='utf-8'))
    benh[p['benh']['ma']] = p
js = json.dumps(benh, ensure_ascii=False).replace('</', '<\\/')
for h in sys.argv[1:]:
    s = open(h, encoding='utf-8').read()
    if s.count('/*__BENH__*/{}') != 1:
        sys.exit(f'{h}: không thấy đúng một chỗ giữ /*__BENH__*/{{}}')
    open(h, 'w', encoding='utf-8').write(s.replace('/*__BENH__*/{}', '/*__BENH__*/' + js))
    print(f'{h}: nhúng {len(benh)} bệnh ({", ".join(benh)})')
