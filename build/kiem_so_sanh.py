# Kiểm tra dữ liệu cho hai trang so sánh giữa các bệnh: "Tra theo thuốc" và "Ngưỡng theo tuổi", và nút "Phân độ chi tiết".
# Dùng như thư viện (kiem_tra_benh.py gọi kiem_nguong, kiem_thuoc cho từng bộ thẻ) và chạy riêng cho phần chung:
#   python3 -I build/kiem_so_sanh.py
# Phần chạy riêng kiểm: benh/dengue/nguong.json, mã thư viện trong benh/dengue/nguon/thuoc.json, và nút chi_tiet trỏ tới bệnh có thật.
# Nguyên tắc: nhãn dòng, giá trị ngưỡng, ghi chú, đường dùng là chữ chép từ thẻ nguồn; mọi con số phải có trong chữ thẻ.
import glob, json, os, re, sys
GOC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def doc(f):
    with open(f, encoding='utf-8') as h: return json.load(h)


def ma_thu_vien():
    """Mã khái niệm có trong thư viện dùng chung (thuốc, nhóm thuốc, dấu hiệu, triệu chứng, công thức...)."""
    ma = set()
    for f in glob.glob(os.path.join(GOC, 'thu-vien', '*.json')):
        if os.path.basename(f) in ('chi_muc.json', 'biet_duoc.json'): continue
        d = doc(f)
        for m in (d if isinstance(d, list) else []):
            if isinstance(m, dict) and m.get('ma'): ma.add(m['ma'])
    return ma


SO = re.compile(r'\d+(?:[.,]\d+)?')
def co_so(x, txt):
    s = str(int(x)) if float(x).is_integer() else str(x).replace('.', ',')
    return re.search(r'(?<![\d,])' + re.escape(s) + r'(?![\d,])', txt)


def kiem_nguong(ds, chu, ten='nguong', cong_thuc=None, tv=None):
    """ds: danh sách mục ngưỡng; chu: {mã thẻ: chữ thẻ}; cong_thuc: {mã: dòng công thức} (chỉ Dengue). Trả về danh sách lỗi."""
    err, tv = [], tv if tv is not None else ma_thu_vien()
    mas = [m.get('ma') for m in ds]
    for m in ds:
        w = f'{ten} {m.get("ma")}'
        if mas.count(m.get('ma')) > 1: err.append(f'{w}: trùng mã')
        if m.get('khai_niem') not in tv: err.append(f'{w}: khái niệm {m.get("khai_niem")} không có trong thư viện')
        c = m.get('the')
        if c not in chu: err.append(f'{w}: thẻ {c} không tồn tại'); continue
        txt = chu[c]
        for k in ('boi_canh',):
            if not m.get(k): err.append(f'{w}: thiếu {k}')
            for x in SO.findall(m.get(k) or ''):
                if not co_so(float(x.replace(',', '.')), txt): err.append(f'{w}: số {x} trong {k} không có trong chữ thẻ {c}')
        if m.get('ghi_chu') and m['ghi_chu'] not in txt: err.append(f'{w}: ghi chú không phải chữ của thẻ {c}')
        kieu = [k for k in ('dong', 'cong_thuc_bang', 'hien_the') if m.get(k)]
        if len(kieu) != 1: err.append(f'{w}: cần đúng một trong dong, cong_thuc_bang, hien_the')
        for i, d in enumerate(m.get('dong') or [], 1):
            if not d.get('gia_tri') or d['gia_tri'] not in txt: err.append(f'{w}: giá trị dòng {i} "{d.get("gia_tri")}" không phải chữ của thẻ {c}')
            if d.get('nhan') and d['nhan'] not in txt: err.append(f'{w}: nhãn dòng {i} "{d["nhan"]}" không phải chữ của thẻ {c}')
            moc = [(k, v) for k, v in d.items() if k.startswith('thang_')]
            if moc and not d.get('nhan'): err.append(f'{w}: dòng {i} có mốc tuổi thì phải có nhãn dòng')
            for k, v in moc:
                if k not in ('thang_tu', 'thang_tren', 'thang_duoi', 'thang_den') or not isinstance(v, (int, float)): err.append(f'{w}: dòng {i} mốc {k} không hợp lệ'); continue
                nam = v / 12 if v % 12 == 0 else None   # mốc in bằng năm thì ghi tháng = năm × 12
                if not (co_so(v, d.get('nhan', '')) or (nam is not None and co_so(nam, d.get('nhan', '')))): err.append(f'{w}: dòng {i} mốc {k}={v} không có trong nhãn "{d.get("nhan")}"')
            if d.get('cong_thuc'):
                if not re.fullmatch(r'[0-9A.+\-*/() ]+', d['cong_thuc']): err.append(f'{w}: dòng {i} công thức chỉ được dùng số, A (tuổi năm) và + - * / ( )')
                for x in SO.findall(d['cong_thuc']):
                    if not co_so(float(x), txt): err.append(f'{w}: dòng {i} số {x} trong công thức không có trong chữ thẻ {c}')
        for k in m.get('cong_thuc_bang') or []:
            if cong_thuc is None or k not in cong_thuc: err.append(f'{w}: công thức {k} không có trong bảng công thức của bệnh')
    return err


def kiem_thuoc(lieu, chu, tv=None):
    """Mã thuốc gắn vào mục liều (trường thuoc ở mục hoặc ở nhóm) phải có trong thư viện; đường dùng và câu trích phải là chữ thẻ."""
    err, tv = [], tv if tv is not None else ma_thu_vien()
    for m in lieu:
        w = f'lieu {m.get("ma")}'
        for x in m.get('thuoc', []) + [x for g in m.get('nhom', []) for x in g.get('thuoc', [])]:
            if x not in tv: err.append(f'{w}: mã thuốc {x} không có trong thư viện')
        if m.get('duong') and not any(m['duong'] in chu.get(g.get('the'), '') for g in m.get('nhom', [])): err.append(f'{w}: đường dùng "{m["duong"]}" không phải chữ của thẻ nguồn')
        for g in m.get('nhom', []):
            if g.get('kieu') == 'khong_dung' and (not g.get('trich') or g['trich'] not in chu.get(g.get('the'), '')): err.append(f'{w}: câu "Không dùng" phải chép từ thẻ {g.get("the")}')
    return err


if __name__ == '__main__':
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from benh_chung import doc_goi
    err, tv = [], ma_thu_vien()
    dn = os.path.join(GOC, 'benh', 'dengue')
    the = doc(os.path.join(dn, 'nguon', 'the.json'))
    chu = {c['ma_the']: ' '.join(str(c.get(k) or '') for k in ('neu', 'thi', 'tru_khi')) for c in the}
    ct = {r['ma']: r for r in doc(os.path.join(dn, 'nguon', 'cong_thuc.json'))}
    if os.path.exists(os.path.join(dn, 'nguong.json')): err += kiem_nguong(doc(os.path.join(dn, 'nguong.json')), chu, 'dengue nguong', ct, tv)
    for r in doc(os.path.join(dn, 'nguon', 'thuoc.json')):
        for x in r.get('ma_thu_vien', []):
            if x not in tv: err.append(f'dengue thuoc "{r["thuoc"]}": mã {x} không có trong thư viện')
    benh = {'dengue'}; goi = []
    for f in sorted(glob.glob(os.path.join(GOC, 'benh', '[!_]*', 'the.json'))):
        p = doc_goi(f); benh.add(p['benh']['ma']); goi.append(p)
    for p in goi:
        for d in p.get('danh_gia', []):
            ct_ = d.get('chi_tiet')
            if not ct_: continue
            if ct_.get('benh') not in benh or ct_.get('benh') == p['benh']['ma']: err.append(f'{p["benh"]["ma"]} danh_gia {d["ma"]}: chi_tiet trỏ tới bệnh "{ct_.get("benh")}" không có')
            if ct_.get('tab') not in ('danhgia', 'kham', 'the', 'tong'): err.append(f'{p["benh"]["ma"]} danh_gia {d["ma"]}: tab "{ct_.get("tab")}" không hợp lệ')
            if not ct_.get('nhan'): err.append(f'{p["benh"]["ma"]} danh_gia {d["ma"]}: chi_tiet thiếu nhãn')
    print('\n'.join(err) if err else 'Đạt: dữ liệu so sánh giữa các bệnh (ngưỡng Dengue, mã thuốc Dengue, nút phân độ chi tiết)')
    sys.exit(1 if err else 0)
