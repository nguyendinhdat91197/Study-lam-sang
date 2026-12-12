# Kiểm tra gói thẻ của một bệnh (benh/<tên>/the.json) trước khi đưa lên trang.
# Cách dùng: python3 -I build/kiem_tra_benh.py benh/hen-gina-2025/the.json [đường-dẫn-file-PDF-nguồn]
# Luôn kiểm: mã thẻ không trùng, bước hợp lệ, thẻ liên quan tồn tại, mỗi thẻ có trang nguồn và đủ chữ NẾU/THÌ.
# Có file PDF (cần lệnh pdftotext): mọi con số, ngưỡng trong thẻ phải có trong chữ của đúng trang đã ghi.
# Thẻ có ghi doi_chieu_mat (số nằm trong hình, máy không đọc được chữ) được bỏ qua bước so số, vì đã đối chiếu bằng mắt.
# File PDF chỉ đọc trên máy, không đưa lên repo.
import json, re, subprocess, sys
pack = json.load(open(sys.argv[1], encoding='utf-8')); pdf = sys.argv[2] if len(sys.argv) > 2 else None
err = []
the = pack['the']; codes = [c['ma_the'] for c in the]; steps = {b['buoc'] for b in pack['buoc']}
for c in {x for x in codes if codes.count(x) > 1}: err.append(f'Mã thẻ trùng: {c}')
for c in the:
    k = c['ma_the']
    if c['buoc'] not in steps: err.append(f'{k}: bước {c["buoc"]} không có trong danh sách bước')
    if not re.search(r'tr\.\d+', c.get('trang_gina') or c.get('nguon') or ''): err.append(f'{k}: thiếu trang nguồn')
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
        ps = [int(x) for x in re.findall(r'tr\.(\d+)', c['trang_gina'])]
        src = nz(''.join(cache.setdefault(p, page(p)) for p in ps))
        for m in TOK.finditer(c['neu'] + ' ' + c['thi']):
            tok = m.group().strip()
            if re.fullmatch(r'\d', tok) or nz(tok) in src: continue
            num = nz(re.sub(r'[^\d.,/–-]', '', tok)).strip('–')
            if num and num in src: continue
            err.append(f'{c["ma_the"]} [{c["trang_gina"]}]: không thấy "{tok}" trong trang nguồn')
print('\n'.join(err) if err else f'Đạt: {len(the)} thẻ' + (', mọi con số khớp trang nguồn' if pdf else ' (chưa so số với PDF)'))
sys.exit(1 if err else 0)
