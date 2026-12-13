# Kiểm tra gói thẻ của một bệnh (benh/<tên>/the.json) trước khi đưa lên trang.
# Cách dùng: python3 -I build/kiem_tra_benh.py benh/hen-gina-2025/the.json [đường-dẫn-file-PDF-nguồn]
# Bệnh có nhiều tài liệu nguồn: ghi NHÃN=file cho từng tài liệu, NHÃN là giá trị nguon_loai của thẻ, vd IMCI=a.pdf PĐ=b.pdf
# Luôn kiểm: mã thẻ không trùng, bước hợp lệ, thẻ liên quan tồn tại, mỗi thẻ có trang nguồn và đủ chữ NẾU/THÌ.
# Có file PDF (cần lệnh pdftotext): mọi con số, ngưỡng trong thẻ phải có trong chữ của đúng trang đã ghi.
# Thẻ có ghi doi_chieu_mat (số nằm trong hình, máy không đọc được chữ) được bỏ qua bước so số, vì đã đối chiếu bằng mắt.
# File PDF chỉ đọc trên máy, không đưa lên repo.
# Thẻ "Đã thẩm định" mà chữ đã đổi sau khi duyệt bị báo lỗi: cần đưa về "Nháp chờ duyệt" và duyệt lại.
import json, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from benh_chung import TRANG_THAI, doc_goi, kiem_cdu, ma_noi_dung, trang
from kiem_so_sanh import kiem_nguong, kiem_thuoc
pack = doc_goi(sys.argv[1])
pdfs = dict(a.split('=', 1) if '=' in a else ('', a) for a in sys.argv[2:]); pdf = bool(pdfs)   # '' là file dùng cho mọi thẻ
err = []
for k in ['_nguon', 'benh', 'cau_hinh', 'buoc', 'the']:
    if k not in pack: err.append(f'Thiếu mục {k}')
for k in ['ten', 'to_chuc', 'ban', 'quy_uoc_trang', 'toan_van', 'luu_y']:
    if not (pack.get('_nguon') or {}).get(k): err.append(f'_nguon thiếu {k}')
for k in ['ma', 'ten', 'pham_vi']:
    if not (pack.get('benh') or {}).get(k): err.append(f'benh thiếu {k}')
ch = pack.get('cau_hinh') or {}
for k in ['tieu_de', 'nguon_ngan', 'nhan_trang', 'dong_nguon', 'nhom_doi_tuong', 'quy_tac_tuoi', 'chan_trang']:
    if k not in ch: err.append(f'cau_hinh thiếu {k}')
for r in ch.get('quy_tac_tuoi', []):
    if r.get('nhom') not in ch.get('nhom_doi_tuong', []): err.append(f'quy_tac_tuoi: nhóm "{r.get("nhom")}" không có trong nhom_doi_tuong')
    if not r.get('nguon'): err.append(f'quy_tac_tuoi: nhóm "{r.get("nhom")}" thiếu nguồn cho mốc tuổi')
the = pack.get('the', []); codes = [c['ma_the'] for c in the]; steps = {b['buoc'] for b in pack.get('buoc', [])}
for c in {x for x in codes if codes.count(x) > 1}: err.append(f'Mã thẻ trùng: {c}')
for c in the:
    k = c['ma_the']
    for e in kiem_cdu(c): err.append(f'{k}: {e} (schema/cdu.schema.json)')
    if c['buoc'] not in steps: err.append(f'{k}: bước {c["buoc"]} không có trong danh sách bước')
    if not re.search(r'tr\.\d+', trang(c)): err.append(f'{k}: thiếu trang nguồn (trường trang, dạng tr.12)')
    if c.get('doi_tuong', 'Tất cả') not in ['Tất cả', *ch.get('nhom_doi_tuong', [])]: err.append(f'{k}: đối tượng "{c.get("doi_tuong")}" không có trong nhom_doi_tuong')
    if c.get('trang_thai') not in TRANG_THAI: err.append(f'{k}: trạng thái "{c.get("trang_thai")}" không hợp lệ ({", ".join(TRANG_THAI)})')
    if c.get('trang_thai') == 'Đã thẩm định':
        if not (c.get('tham_dinh_nguoi') and c.get('tham_dinh_ngay')): err.append(f'{k}: đã thẩm định nhưng thiếu người hoặc ngày duyệt')
        if c.get('tham_dinh_ma') != ma_noi_dung(c): err.append(f'{k}: chữ thẻ đã đổi sau khi thẩm định, cần đưa về "Nháp chờ duyệt" và duyệt lại')
    if len(c['neu'].strip()) < 5 or len(c['thi'].strip()) < 5: err.append(f'{k}: NẾU hoặc THÌ quá ngắn')
    for r in filter(None, re.split(r'[;,]\s*', c.get('the_lien_quan') or '')):
        if r not in codes: err.append(f'{k}: thẻ liên quan {r} không tồn tại')
# --- Phần đánh giá theo quy tắc (tùy chọn): dau_hieu, quy_tac, danh_gia, ca_kiem_thu
if any(k in pack for k in ['dau_hieu', 'quy_tac', 'danh_gia', 'ca_kiem_thu']):
    refs = lambda v: [x.strip() for x in re.split(r'[;,]', str(v or '')) if x.strip()]
    chu = {c['ma_the']: c['neu'] + ' ' + c['thi'] for c in the}
    S = {}
    for s_ in pack.get('dau_hieu', []):
        i = s_.get('sign_id')
        if not i or not s_.get('ten'): err.append(f'dau_hieu {i}: thiếu sign_id hoặc ten')
        if i in S: err.append(f'dau_hieu {i}: trùng mã')
        if s_.get('kieu') not in ('tri', 'so'): err.append(f'dau_hieu {i}: kiểu phải là tri hoặc so')
        if not refs(s_.get('the_nguon')): err.append(f'dau_hieu {i}: thiếu thẻ nguồn')
        for c in refs(s_.get('the_nguon')):
            if c not in codes: err.append(f'dau_hieu {i}: thẻ nguồn {c} không tồn tại')
        S[i] = s_
    QT = pack.get('quy_tac', []); rid = {r.get('rule_id') for r in QT}
    for n, r in enumerate(QT, 1):
        w = f'quy_tac dòng {n} ({r.get("rule_id")})'
        if r.get('kieu_nhom') not in ('ANY', 'ALL', 'ATLEAST2', 'DEM', 'UU_TIEN'): err.append(f'{w}: kiểu nhóm không hợp lệ')
        if r.get('phan_tu') not in S and r.get('phan_tu') not in rid: err.append(f'{w}: phần tử {r.get("phan_tu")} không có trong dau_hieu hay quy_tac')
        srcs = refs(r.get('the_nguon'))
        if not srcs: err.append(f'{w}: thiếu thẻ nguồn')
        for c in srcs:
            if c not in codes: err.append(f'{w}: thẻ nguồn {c} không tồn tại')
        txt = ' '.join(chu.get(c, '') for c in srcs + refs(S.get(r.get('phan_tu'), {}).get('the_nguon')))
        for op_k, th_k in (('toan_tu', 'nguong'), ('toan_tu_khong', 'nguong_khong')):
            op, th = r.get(op_k), r.get(th_k)
            if op in ('>', '<', '≥', '≤'):
                if not isinstance(th, (int, float)): err.append(f'{w}: {th_k} phải là số'); continue
                if S.get(r.get('phan_tu'), {}).get('kieu') != 'so': err.append(f'{w}: dấu hiệu Có/Không không so số được')
                sv = str(int(th)) if float(th).is_integer() else str(th).replace('.', ',')
                if not re.search(r'(?<![\d,])' + re.escape(sv) + r'(?![\d,])', txt): err.append(f'{w}: ngưỡng {sv} không có trong chữ của thẻ nguồn')
            elif op not in ('Có', None): err.append(f'{w}: toán tử {op} không hợp lệ')
        for k in ('thang_tu', 'thang_tren', 'thang_duoi', 'thang_den'):   # mốc tuổi (tháng) của dòng phải có trong chữ thẻ nguồn; mốc in bằng năm thì tháng = năm × 12
            m = r.get(k)
            if m is None: continue
            so = lambda x: re.search(r'(?<![\d,])' + str(int(x)) + r'(?![\d,])', txt)
            if not isinstance(m, (int, float)) or not (so(m) or (m % 12 == 0 and so(m / 12))): err.append(f'{w}: mốc tuổi {k}={m} không có trong chữ của thẻ nguồn')
        if r.get('kieu_nhom') == 'DEM':
            lo, hi = r.get('dem_tu'), r.get('dem_den')
            if not (isinstance(lo, int) and isinstance(hi, int) and 0 <= lo <= hi): err.append(f'{w}: dem_tu, dem_den phải là số nguyên, dem_tu ≤ dem_den')
            elif not (f'{lo}–{hi}' in txt or (lo == hi == 0 and 'không có mục nào' in txt.lower())): err.append(f'{w}: khoảng đếm {lo}–{hi} không có trong chữ của thẻ nguồn')
    DG = {d['ma']: d for d in pack.get('danh_gia', [])}
    for d in DG.values():
        w = f'danh_gia {d["ma"]}'
        def kt_xu_tri(ds, cho):
            for g in ds or []:
                if not g.get('ten') or not g.get('the'): err.append(f'{w} {cho}: nhóm xử trí thiếu tên hoặc thẻ')
                for c in g.get('the', []):
                    if c not in codes: err.append(f'{w} {cho}: thẻ xử trí {c} không tồn tại')
        if d.get('mo_khi') and d['mo_khi'] not in rid: err.append(f'{w}: điều kiện mở {d["mo_khi"]} không có trong quy_tac')
        if d.get('tuoi_thang') and not d['tuoi_thang'].get('thong_bao'): err.append(f'{w}: tuoi_thang thiếu thong_bao')
        if d.get('kieu') == 'chon':
            nhom_tuoi = {r['nhom'] for r in (pack.get('cau_hinh') or {}).get('quy_tac_tuoi', [])}
            dt = {c['ma_the']: c.get('doi_tuong') for c in the}
            for g in d.get('nhom', []):
                if g.get('doi_tuong') not in nhom_tuoi: err.append(f'{w}: nhóm {g.get("doi_tuong")} không có trong cau_hinh.quy_tac_tuoi')
                for c in g.get('lua_chon', []):
                    if c not in codes: err.append(f'{w}: lựa chọn {c} không tồn tại')
                    elif dt[c] != g.get('doi_tuong'): err.append(f'{w}: lựa chọn {c} có đối tượng "{dt[c]}", khác nhóm "{g.get("doi_tuong")}"')
                kt_xu_tri(g.get('xu_tri'), g.get('doi_tuong'))
            continue
        for g in d.get('nhom_nhap', []):
            for i in g['dau_hieu']:
                if i not in S: err.append(f'{w}: dấu hiệu {i} không có')
        la = {r['phan_tu'] for m in d['muc'] for r in QT if r['rule_id'] == m['rule_id']}
        thieu_o = la - {i for g in d.get('nhom_nhap', []) for i in g['dau_hieu']} - rid
        if thieu_o: err.append(f'{w}: quy tắc dùng dấu hiệu không có ô nhập: {", ".join(sorted(thieu_o))}')
        for m in d['muc'] + ([d['khi_khong_muc']] if d.get('khi_khong_muc') else []):
            if 'rule_id' in m and m['rule_id'] not in rid: err.append(f'{w}: quy tắc {m["rule_id"]} không có')
            for c in [m.get('the')] + m.get('xem_tiep', []):
                if c and c not in codes: err.append(f'{w}: thẻ {c} không tồn tại')
            kt_xu_tri(m.get('xu_tri'), m.get('ten', ''))
    if 'danh_gia' in pack and not (pack.get('cau_hinh') or {}).get('pham_vi_tuoi', {}).get('nguon'): err.append('cau_hinh.pham_vi_tuoi (kèm nguồn) là bắt buộc khi có danh_gia')
    CAN_LOAI = {'Điển hình', 'Ngưỡng biên', 'Thiếu dữ liệu', 'Ngoài phạm vi'}
    for ma in DG:
        co = {t['loai'] for t in pack.get('ca_kiem_thu', []) if t.get('danh_gia') == ma}
        if CAN_LOAI - co: err.append(f'danh_gia {ma}: thiếu ca kiểm thử loại: {", ".join(sorted(CAN_LOAI - co))}')
    ids = [t['tc_id'] for t in pack.get('ca_kiem_thu', [])]
    for t in pack.get('ca_kiem_thu', []):
        if ids.count(t['tc_id']) > 1: err.append(f'ca_kiem_thu {t["tc_id"]}: trùng mã')
        if t.get('lieu'): continue
        if t.get('danh_gia') not in DG: err.append(f'ca_kiem_thu {t["tc_id"]}: đánh giá {t.get("danh_gia")} không có')
        for i in list(t.get('v', {})) + t.get('mong_doi', {}).get('thieu', []):
            if i not in S and i != '__tuoi': err.append(f'ca_kiem_thu {t["tc_id"]}: dấu hiệu {i} không có')
# Mục liều (lieu.json): mọi con số phải có trong chữ của thẻ nguồn; mục tính theo cân nặng phải có đủ bốn loại ca kiểm thử.
if pack.get('lieu'):
    chu_the = {c['ma_the']: c['neu'] + ' ' + c['thi'] for c in the}
    nhom_tuoi = {r['nhom'] for r in (pack.get('cau_hinh') or {}).get('quy_tac_tuoi', [])} | set((pack.get('cau_hinh') or {}).get('nhom_doi_tuong', [])) | {'Tất cả'}
    co_so = lambda x, txt: re.search(r'(?<![\d,])' + re.escape(str(int(x)) if float(x).is_integer() else str(x).replace('.', ',')) + r'(?![\d,])', txt)
    ma_lieu = [m.get('ma') for m in pack['lieu']]
    for m in pack['lieu']:
        w = f'lieu {m.get("ma")}'
        if ma_lieu.count(m.get('ma')) > 1: err.append(f'{w}: trùng mã')
        for k in ('ma', 'ten', 'the_nguon', 'nhom'):
            if not m.get(k): err.append(f'{w}: thiếu {k}')
        for g in m.get('nhom', []):
            c = g.get('the')
            if c not in chu_the: err.append(f'{w}: thẻ {c} không tồn tại'); continue
            if c not in re.split(r';\s*', m.get('the_nguon', '')): err.append(f'{w}: thẻ {c} không nằm trong the_nguon')
            if g.get('doi_tuong') not in nhom_tuoi: err.append(f'{w}: nhóm {g.get("doi_tuong")} không có trong cau_hinh (quy_tac_tuoi, nhom_doi_tuong)')
            if g.get('kieu') not in ('theo_can', 'co_dinh', 'the', 'bang', 'khong_dung'): err.append(f'{w}: kiểu {g.get("kieu")} không hợp lệ')
            if g.get('kieu') in ('theo_can', 'co_dinh'):
                for k in ('min', 'max') + (('tran',) if 'tran' in g else ()):
                    if not isinstance(g.get(k), (int, float)): err.append(f'{w}: {k} phải là số')
                    elif not co_so(g[k], chu_the[c]): err.append(f'{w}: số {g[k]} ({k}) không có trong chữ của thẻ {c}')
                if not g.get('don_vi'): err.append(f'{w}: thiếu đơn vị')
                if g.get('cach_dung') and g['cach_dung'] not in chu_the[c]: err.append(f'{w}: cách dùng "{g["cach_dung"]}" không phải chữ của thẻ {c}')
                if 'tran' in g and not g.get('tran_nguon'): err.append(f'{w}: có trần liều thì phải ghi tran_nguon')
            if g.get('kieu') == 'bang':   # liều tra bảng: nhãn dòng, từng ô, tên cột và mọi mốc số phải là chữ của thẻ nguồn
                txt = chu_the[c]; cot = g.get('cot') or []
                if not cot or not g.get('dong'): err.append(f'{w}: bảng thiếu cot hoặc dong')
                for x in cot:
                    if x.split(': ')[-1] not in txt: err.append(f'{w}: tên cột "{x}" không phải chữ của thẻ {c}')
                for i, d in enumerate(g.get('dong', []), 1):
                    if d.get('nhan', '') not in txt or not d.get('nhan'): err.append(f'{w}: nhãn dòng {i} "{d.get("nhan")}" không phải chữ của thẻ {c}')
                    if len(d.get('o', [])) != len(cot): err.append(f'{w}: dòng {i} có {len(d.get("o", []))} ô, bảng có {len(cot)} cột')
                    for x in d.get('o', []):
                        if x not in txt: err.append(f'{w}: ô "{x}" (dòng {i}) không phải chữ của thẻ {c}')
                    moc = [(k, d[k]) for k in d if k.split('_')[0] in ('can', 'thang') and k not in ('nhan',)]
                    if not moc: err.append(f'{w}: dòng {i} không có mốc cân nặng hay tuổi')
                    for k, v in moc:
                        if k.split('_', 1)[1] not in ('tu', 'tren', 'duoi', 'den') or not isinstance(v, (int, float)): err.append(f'{w}: dòng {i} mốc {k} không hợp lệ'); continue
                        nam = v / 12 if k.startswith('thang') and v % 12 == 0 else None   # mốc tuổi in bằng năm thì ghi tháng = năm × 12
                        if not (co_so(v, d['nhan']) or (float(v).is_integer() and f'{int(v)},0' in d['nhan']) or (nam is not None and co_so(nam, d['nhan']))): err.append(f'{w}: dòng {i} mốc {k}={v} không có trong nhãn dòng "{d["nhan"]}"')
                if g.get('cach_dung') and g['cach_dung'] not in txt: err.append(f'{w}: cách dùng "{g["cach_dung"]}" không phải chữ của thẻ {c}')
                if g.get('uu_tien_can') and g['uu_tien_can'] not in txt: err.append(f'{w}: câu ưu tiên cân nặng không phải chữ của thẻ {c}')
        if any(g.get('kieu') in ('theo_can', 'bang') for g in m.get('nhom', [])):
            co = {t['loai'] for t in pack.get('ca_kiem_thu', []) if t.get('lieu') == m.get('ma')}
            thieu = {'Điển hình', 'Ngưỡng biên', 'Thiếu dữ liệu', 'Ngoài phạm vi'} - co
            if thieu: err.append(f'{w}: thiếu ca kiểm thử loại: {", ".join(sorted(thieu))}')
    err += kiem_thuoc(pack['lieu'], chu_the)
    for t in pack.get('ca_kiem_thu', []):
        if t.get('lieu') and t['lieu'] not in ma_lieu: err.append(f'ca_kiem_thu {t["tc_id"]}: mục liều {t["lieu"]} không có')
# Ngưỡng theo tuổi (nguong.json): nhãn, giá trị, ghi chú chép từ thẻ nguồn; mốc tuổi có trong nhãn; khái niệm có trong thư viện
if pack.get('nguong'):
    err += kiem_nguong(pack['nguong'], {c['ma_the']: ' '.join(str(c.get(k) or '') for k in ('neu', 'thi', 'tru_khi')) for c in the})
if pdf:
    def page(f, i): return subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), '-layout', f, '-'], capture_output=True, text=True, check=True).stdout
    def nz(s):
        for a, b in [(' ', ' '), ('-', '–'), ('−', '–'), ('—', '–'), ('₁', '1')]: s = s.replace(a, b)
        for op in '≥≤><': s = s.replace(op + ' ', op)
        return re.sub(r'\s+', '', s)
    cache = {}; chua_so = 0
    TOK = re.compile(r'[≥≤><]?\s*\d+(?:[.,/]\d+)?(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?\s*(?:%|mL|ppb|mg/kg|mg|mcg|giờ|ngày|tuần|tháng|tuổi|lần|nhát|ống)?')
    for c in the:
        if c.get('doi_chieu_mat'): continue
        f = pdfs.get(c.get('nguon_loai') or '', pdfs.get(''))
        if not f: chua_so += 1; continue
        ps = [int(x) for x in re.findall(r'tr\.(\d+)', trang(c))]
        src = nz(''.join(cache.setdefault((f, p), page(f, p)) for p in ps))
        for m in TOK.finditer(c['neu'] + ' ' + c['thi']):
            tok = m.group().strip()
            if re.fullmatch(r'\d', tok) or nz(tok) in src: continue
            num = nz(re.sub(r'[^\d.,/–-]', '', tok)).strip('–')
            # Bản dịch tiếng Việt dùng dấu phẩy thập phân và dấu chấm hàng nghìn; nguồn tiếng Anh in ngược lại (7,5 ↔ 7.5; 2.300 ↔ 2,300)
            if num and any(v in src for v in {num, num.translate(str.maketrans(',.', '.,'))}): continue
            err.append(f'{c["ma_the"]} [{trang(c)}]: không thấy "{tok}" trong trang nguồn')
print('\n'.join(err) if err else f'Đạt: {len(the)} thẻ' + ((f', {chua_so} thẻ chưa so số vì không có file PDF của nguồn đó' if chua_so else ', mọi con số khớp trang nguồn') if pdf else ' (chưa so số với PDF)'))
sys.exit(1 if err else 0)
