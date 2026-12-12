# Kiểm tra gói thẻ của một bệnh (benh/<tên>/the.json) trước khi đưa lên trang.
# Cách dùng: python3 -I build/kiem_tra_benh.py benh/hen-gina-2025/the.json [đường-dẫn-file-PDF-nguồn]
# Luôn kiểm: mã thẻ không trùng, bước hợp lệ, thẻ liên quan tồn tại, mỗi thẻ có trang nguồn và đủ chữ NẾU/THÌ.
# Có file PDF (cần lệnh pdftotext): mọi con số, ngưỡng trong thẻ phải có trong chữ của đúng trang đã ghi.
# Thẻ có ghi doi_chieu_mat (số nằm trong hình, máy không đọc được chữ) được bỏ qua bước so số, vì đã đối chiếu bằng mắt.
# File PDF chỉ đọc trên máy, không đưa lên repo.
# Thẻ "Đã thẩm định" mà chữ đã đổi sau khi duyệt bị báo lỗi: cần đưa về "Nháp chờ duyệt" và duyệt lại.
import json, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from benh_chung import TRANG_THAI, kiem_cdu, ma_noi_dung, trang
pack = json.load(open(sys.argv[1], encoding='utf-8')); pdf = sys.argv[2] if len(sys.argv) > 2 else None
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
if pdf:
    def page(i): return subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), '-layout', pdf, '-'], capture_output=True, text=True, check=True).stdout
    def nz(s):
        for a, b in [(' ', ' '), ('-', '–'), ('−', '–'), ('—', '–'), ('₁', '1')]: s = s.replace(a, b)
        for op in '≥≤><': s = s.replace(op + ' ', op)
        return re.sub(r'\s+', '', s)
    cache = {}
    TOK = re.compile(r'[≥≤><]?\s*\d+(?:[.,/]\d+)?(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?\s*(?:%|mL|ppb|mg/kg|mg|mcg|giờ|ngày|tuần|tháng|tuổi|lần|nhát|ống)?')
    for c in the:
        if c.get('doi_chieu_mat'): continue
        ps = [int(x) for x in re.findall(r'tr\.(\d+)', trang(c))]
        src = nz(''.join(cache.setdefault(p, page(p)) for p in ps))
        for m in TOK.finditer(c['neu'] + ' ' + c['thi']):
            tok = m.group().strip()
            if re.fullmatch(r'\d', tok) or nz(tok) in src: continue
            num = nz(re.sub(r'[^\d.,/–-]', '', tok)).strip('–')
            if num and num in src: continue
            err.append(f'{c["ma_the"]} [{trang(c)}]: không thấy "{tok}" trong trang nguồn')
print('\n'.join(err) if err else f'Đạt: {len(the)} thẻ' + (', mọi con số khớp trang nguồn' if pdf else ' (chưa so số với PDF)'))
sys.exit(1 if err else 0)
