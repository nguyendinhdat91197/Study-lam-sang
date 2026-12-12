"""Kiểm tra thư viện dùng chung (thu-vien/*.json) và lập chỉ mục khái niệm -> thẻ của từng bệnh.

Cách dùng: python3 -I build/thu_vien.py            # kiểm tra + ghi thu-vien/chi_muc.json
Nguyên tắc: thư viện chỉ giữ MÃ và TÊN khái niệm. Ngưỡng, liều, cách diễn giải luôn nằm ở thẻ của từng bệnh, kèm nguồn.
Kiểm tra:
- mã không trùng, đúng tiền tố của file;
- mỗi khái niệm phải được ít nhất một thẻ dùng (tìm theo tu_khoa trong chữ NẾU/THÌ, bảng dấu hiệu, bảng thuốc);
- cột khai_niem trong bảng dấu hiệu Dengue phải trỏ tới mã có thật;
- công thức trỏ tới định nghĩa có thật trong bệnh.
"""
import glob, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from benh_chung import doc_goi
goc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
doc = lambda *p: json.load(open(os.path.join(goc, *p), encoding='utf-8'))
TIEN_TO = {'trieu_chung': 'TC.', 'boi_canh': 'BC.', 'dau_hieu': 'DH.', 'xet_nghiem': 'XN.', 'chan_doan_hinh_anh': 'HA.',
           'thuoc': 'T.', 'nhom_thuoc': 'NT.', 'cong_thuc': 'CT.', 'thang_diem': 'TD.'}
loi, tv = [], {}
for ten, tt in TIEN_TO.items():
    for e in doc('thu-vien', ten + '.json'):
        if not e.get('ma', '').startswith(tt): loi.append(f'{ten}: mã {e.get("ma")} phải bắt đầu bằng {tt}')
        if e['ma'] in tv: loi.append(f'mã trùng: {e["ma"]}')
        if not e.get('ten'): loi.append(f'{e["ma"]}: thiếu tên')
        tv[e['ma']] = {**e, 'loai': ten}

# Chữ của từng bệnh: {bệnh: {mã thẻ hoặc mục: chữ}}
van = {}
den = lambda t: doc('benh', 'dengue', 'nguon', t + '.json')
van['dengue'] = {c['ma_the']: f"{c['neu']} {c['thi']}" for c in den('the')}
for t in ['Symptoms', 'Examination', 'Investigations']:
    for r in den(t):
        van['dengue'][r['sign_id']] = r['ten']
        for k in filter(None, re.split(r';\s*', r.get('khai_niem') or '')):
            if k not in tv: loi.append(f'Dengue {t} {r["sign_id"]}: khai_niem {k} không có trong thư viện')
for r in den('thuoc'): van['dengue']['thuoc:' + r['thuoc']] = ' '.join(str(r.get(k) or '') for k in ['thuoc', 'nguoi_lon', 'tre_em', 'ghi_chu'])
for t in ['dich_uong', 'dich_truyen']:
    for i, r in enumerate(den(t)): van['dengue'][f'{t}:{i + 1}'] = ' '.join(str(v) for v in r.values() if isinstance(v, str))
ct_den = {r['ma'] for r in den('cong_thuc')}
for f in sorted(glob.glob(os.path.join(goc, 'benh', '*', 'the.json'))):
    if os.path.basename(os.path.dirname(f)).startswith('_'): continue
    p = doc_goi(f); m = p['benh']['ma']
    van[m] = {c['ma_the']: f"{c['neu']} {c['thi']}" for c in p['the']}
    for r in p.get('dau_hieu', []):
        van[m][r['sign_id']] = r['ten']
        for k in filter(None, re.split(r';\s*', r.get('khai_niem') or '')):
            if k not in tv: loi.append(f'{m} dau_hieu {r["sign_id"]}: khai_niem {k} không có trong thư viện')
    for r in (p.get('lieu_ics') or {}).get('dong', []): van[m]['lieu_ics:' + r['thuoc']] = r['thuoc']


def khop(kw, s):
    if kw.startswith('re:'): return re.search(kw[3:], s) is not None
    co = 0 if re.search(r'[A-Z]{2}', kw) or kw[0].isupper() else re.I      # viết tắt và chữ viết hoa: so đúng hoa thường
    return re.search(r'(?<!\w)' + re.escape(kw) + r'(?!\w)', s, co) is not None


# Tên thương mại tham khảo (thu-vien/biet_duoc.json): nằm ngoài tài liệu hướng dẫn, mỗi dòng phải ghi ai cung cấp và đã đối chiếu chưa
_bd = os.path.join(goc, 'thu-vien', 'biet_duoc.json')
if os.path.exists(_bd):
    _loi = []
    for i, b in enumerate(json.load(open(_bd, encoding='utf-8')).get('muc', []), 1):
        for k in ('ten', 'hoat_chat', 'tu_khoa', 'nguon', 'trang_thai'):
            if not b.get(k): _loi.append(f'biet_duoc dòng {i}: thiếu {k}')
    if _loi: sys.exit('\n'.join(_loi))
chi_muc = {}
for ma, e in tv.items():
    if e['loai'] == 'cong_thuc':
        b, _, k = e.get('dinh_nghia_tai', '').split(':')
        if b != 'dengue' or k not in ct_den: loi.append(f'{ma}: dinh_nghia_tai {e.get("dinh_nghia_tai")} không tồn tại')
        chi_muc[ma] = {'ten': e['ten'], 'loai': e['loai'], 'dinh_nghia_tai': e['dinh_nghia_tai']}
        continue
    dung = {b: [k for k, s in v.items() if any(khop(kw, s) for kw in e.get('tu_khoa', []))] for b, v in van.items()}
    dung = {b: v for b, v in dung.items() if v}
    if not dung: loi.append(f'{ma} ({e["ten"]}): không thẻ nào dùng; bỏ khỏi thư viện hoặc sửa tu_khoa')
    chi_muc[ma] = {'ten': e['ten'], 'loai': e['loai'], 'dung_trong': dung}
if loi:
    print('\n'.join(loi)); sys.exit(1)
with open(os.path.join(goc, 'thu-vien', 'chi_muc.json'), 'w', encoding='utf-8') as f:
    json.dump(chi_muc, f, ensure_ascii=False, indent=1); f.write('\n')
chung = [m for m, e in chi_muc.items() if len(e.get('dung_trong', {})) > 1]
print(f'Thư viện đạt: {len(tv)} khái niệm, {len(chung)} khái niệm dùng chung từ hai bệnh trở lên.')
