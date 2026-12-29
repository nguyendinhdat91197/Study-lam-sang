"""Nhúng các bộ thẻ bệnh khác (benh/*/the.json, trừ thư mục bắt đầu bằng _) vào trang đã dựng.
Mỗi thẻ được gắn ma_noi_dung (dấu vân tay chữ thẻ) để tab Duyệt thẻ ghi kèm ý kiến.
Thay chỗ giữ /*__BENH__*/{} bằng {mã bệnh: bộ thẻ}. Sửa tại chỗ từng tệp HTML được truyền vào.
Cách dùng: python3 build/nhung_benh.py <trang.html> [<trang2.html> ...]"""
import glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from benh_chung import doc_goi, ma_noi_dung

goc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'benh')
with open(os.path.join(goc, 'dengue', 'protocol.json'), encoding='utf-8') as file:
    dengue_protocol = json.dumps(json.load(file), ensure_ascii=False).replace('</', r'<\/')
benh = {}
for f in sorted(glob.glob(os.path.join(goc, '*', 'the.json'))):
    if os.path.basename(os.path.dirname(f)).startswith('_'): continue   # benh/_mau: thư mục mẫu, không đưa lên trang
    p = doc_goi(f)
    for c in p['the']: c['ma_noi_dung'] = ma_noi_dung(c)
    benh[p['benh']['ma']] = p
js = json.dumps(benh, ensure_ascii=False).replace('</', '<\\/')
# Bộ máy (engine/*.js): rule.js là lõi nên đứng đầu, các file khác theo tên
eng = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(goc, '..', 'engine', '*.js')), key=lambda f: (os.path.basename(f) != 'rule.js', f)))
assert '</script' not in eng
tv = json.dumps(json.load(open(os.path.join(goc, '..', 'thu-vien', 'chi_muc.json'), encoding='utf-8')), ensure_ascii=False).replace('</', '<\\/')
bd = json.dumps(json.load(open(os.path.join(goc, '..', 'thu-vien', 'biet_duoc.json'), encoding='utf-8')), ensure_ascii=False).replace('</', '<\\/')
ng_path = os.path.join(goc, 'dengue', 'nguong.json')   # Dengue không có the.json trong benh/: ngưỡng theo tuổi nhúng riêng
ngd = json.dumps(json.load(open(ng_path, encoding='utf-8')) if os.path.exists(ng_path) else [], ensure_ascii=False).replace('</', '<\\/')
mod = json.dumps(json.load(open(os.path.join(goc, '..', 'schema', 'module.json'), encoding='utf-8')), ensure_ascii=False)
for h in sys.argv[1:]:
    s = open(h, encoding='utf-8').read()
    if s.count('/*__BENH__*/{}') != 1:
        sys.exit(f'{h}: không thấy đúng một chỗ giữ /*__BENH__*/{{}}')
    open(h, 'w', encoding='utf-8').write(s.replace('/*__DENGUE_PROTOCOL__*/null', dengue_protocol).replace('/*__BENH__*/{}', '/*__BENH__*/' + js).replace('/*__MODULE__*/[]', '/*__MODULE__*/' + mod).replace('/*__THUVIEN__*/{}', '/*__THUVIEN__*/' + tv).replace('/*__BIETDUOC__*/{muc: []}', '/*__BIETDUOC__*/' + bd).replace('/*__NGUONG_DENGUE__*/[]', '/*__NGUONG_DENGUE__*/' + ngd).replace('/*__ENGINE__*/', eng))
    print(f'{h}: nhúng {len(benh)} bệnh ({", ".join(benh)})')
