# Bước dựng gói Dengue: dữ liệu gốc trong repo (benh/dengue/nguon) -> gói đã kiểm tra, có phiên bản.
# Cách dùng: python3 -I build_pack.py <benh/dengue/nguon | file.xlsx> <thời-điểm-sửa | auto> <outdir> [gói đang đăng]
# - Nguồn là thư mục: đọc các file <tab>.json. Nguồn là .xlsx (kiểu cũ): đọc thẳng file Excel.
# - "auto": lấy thời điểm sửa từ _meta.json; nếu nội dung khác gói đang đăng thì dùng thời điểm hiện tại.
# - Nội dung không đổi so với gói đang đăng thì giữ nguyên phiên bản và giờ dựng (dựng lại không tạo khác biệt).
# Có lỗi kiểm tra thì dừng (exit 1), không xuất gói. Không bao giờ sửa nội dung lâm sàng.
import sys, json, re, hashlib, datetime, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nguon_dengue import doc_thu_muc, doc_xlsx
from benh_chung import kiem_cdu, ma_noi_dung
nguon_vao, modified, outdir = sys.argv[1:4]
dang_dang = sys.argv[4] if len(sys.argv) > 4 else None
EXCLUDE = {'so_sanh'}                       # decision 6: only QĐ 3848 goes into the pack
ALLOWED_SRC = {'BYT', 'Suy ra'}
EVIDENCE = ['Trích xuất trực tiếp từ guideline', 'Tổng hợp từ nhiều nguồn', 'Suy luận lâm sàng',
            'Chưa đủ bằng chứng', 'Chưa được thẩm định']
DATE = re.compile(r'^\d{2}/\d{2}/\d{4}$')
errors, warnings = [], []
if os.path.isdir(nguon_vao):
    T_all, nguon_meta = doc_thu_muc(nguon_vao); typed_dates = []
    if modified == 'auto': modified = nguon_meta['sua_lan_cuoi']
else:
    T_all, typed_dates = doc_xlsx(nguon_vao); nguon_meta = None
T = {t: [dict(d, _row=i) for i, d in enumerate(rows, start=2)] for t, rows in T_all.items() if t not in EXCLUDE}

GROUPS = {'Tất cả','Người lớn','Trẻ em','Nhũ nhi','Người cao tuổi','Có bệnh nền','Có thai','Đái tháo đường'}
the = T['the']; codes = [c['ma_the'] for c in the]
dec = {q['ma'] for q in T['quyet_dinh']}
for c in the:
    r = f"the dòng {c['_row']} ({c.get('ma_the')})"
    for e in kiem_cdu(c, 'trang_byt'): errors.append(f'{r}: {e} (schema/cdu.schema.json)')
    for k in ('ma_the', 'neu', 'thi', 'nguon', 'nguon_loai', 'buoc', 'doi_tuong'):
        if not c.get(k): errors.append(f'{r}: thiếu {k}')
    bad_who = [g.strip() for g in str(c.get('doi_tuong') or '').split(';') if g.strip() and g.strip() not in GROUPS]
    if bad_who: errors.append(f'{r}: đối tượng không có trong danh sách nhóm: {", ".join(bad_who)}')
    if c.get('card_id') != f"DEN.{c.get('ma_the')}": errors.append(f'{r}: card_id phải là DEN.{c.get("ma_the")}')
    if c.get('loai_bang_chung') not in EVIDENCE: errors.append(f'{r}: loại bằng chứng "{c.get("loai_bang_chung")}" không thuộc 5 nhãn')
    src = {s.strip() for s in str(c.get('nguon_loai') or '').split(';') if s.strip()}
    if not src <= ALLOWED_SRC: errors.append(f'{r}: nguồn ngoài QĐ 3848 ({", ".join(src - ALLOWED_SRC)})')
    if 'Suy ra' in src and c.get('loai_bang_chung') == EVIDENCE[0]: errors.append(f'{r}: có Suy ra nhưng nhãn là Trích xuất trực tiếp')
    for rel in [x.strip() for x in re.split(r'[;,]', str(c.get('the_lien_quan') or '')) if x.strip()]:
        if rel not in codes: errors.append(f'{r}: thẻ liên quan {rel} không tồn tại')
    for q in [x.strip() for x in re.split(r'[;,]', str(c.get('quyet_dinh') or '')) if x.strip()]:
        if q not in dec: errors.append(f'{r}: quyết định {q} không có trong quyet_dinh')
    for p in re.findall(r'\d+', str(c.get('trang_byt') or '')):
        if not 1 <= int(p) <= 90: errors.append(f'{r}: trang {p} ngoài 1–90')
    for who, when in (('doi_chieu_nguoi', 'doi_chieu_ngay'), ('tham_dinh_nguoi', 'tham_dinh_ngay')):
        if bool(c.get(who)) != bool(c.get(when)): errors.append(f'{r}: {who} và {when} phải cùng có hoặc cùng trống')
    for k in ('chot_ngay', 'doi_chieu_ngay', 'tham_dinh_ngay'):
        if c.get(k) and not DATE.match(str(c[k])): errors.append(f'{r}: {k} "{c[k]}" không đúng dạng dd/mm/yyyy')
    if str(c.get('trang_thai', '')).startswith('Đã chốt') and not c.get('chot_ngay'): errors.append(f'{r}: Đã chốt nhưng thiếu chot_ngay')
    # Duyệt thẻ: dấu vân tay chữ thẻ (đối tượng, NẾU, THÌ). Chữ thẻ đổi sau khi bác sĩ thẩm định thì phải duyệt lại.
    if c.get('neu') and c.get('thi'):
        c['ma_noi_dung'] = ma_noi_dung(c)
        if c.get('tham_dinh_ma') and c['tham_dinh_ma'] != c['ma_noi_dung']: errors.append(f'{r}: chữ thẻ đã đổi sau khi thẩm định; xóa tham_dinh_nguoi, tham_dinh_ngay, tham_dinh_ma rồi gửi duyệt lại')
        if c.get('tham_dinh_ma') and not c.get('tham_dinh_nguoi'): errors.append(f'{r}: có tham_dinh_ma nhưng thiếu người thẩm định')
    if c.get('duyet_y_kien') not in (None, 'Cần sửa', 'Đề nghị bỏ'): errors.append(f'{r}: duyet_y_kien phải là Cần sửa hoặc Đề nghị bỏ')
    if c.get('duyet_y_kien') and c.get('tham_dinh_nguoi'): errors.append(f'{r}: thẻ vừa có ý kiến {c["duyet_y_kien"]} vừa ghi đã thẩm định')
dupe = {x for x in codes if codes.count(x) > 1}
if dupe: errors.append('mã thẻ trùng: ' + ', '.join(sorted(dupe)))
for q in T['quyet_dinh']:
    if not DATE.match(str(q.get('ngay_chot') or '')): errors.append(f"quyet_dinh {q['ma']}: ngày chốt không đúng dạng")
    for a in [x.strip() for x in re.split(r'[;,]', str(q.get('the_ap_dung') or '')) if x.strip()]:
        if a not in codes: errors.append(f"quyet_dinh {q['ma']}: thẻ áp dụng {a} không tồn tại")
        else:
            card = next(c for c in the if c['ma_the'] == a)
            if q['ma'] not in re.split(r'[;,]\s*', str(card.get('quyet_dinh') or '')) and q['ma'] != 'B3':
                errors.append(f"quyet_dinh {q['ma']} áp dụng cho {a} nhưng ô quyết định của {a} không ghi {q['ma']}")

# Phase 2: sign tabs and Decision_Rules. Every sign and rule must point to existing cards; every number
# threshold must appear in the text of the cards the rule cites (no thresholds from anywhere else).
def tonum(v):
    if v is None or v == '': return None
    if isinstance(v, (int, float)): return v
    try: return float(str(v).replace(',', '.'))
    except ValueError: return 'BAD'
def refs(v): return [x.strip() for x in re.split(r'[;,]', str(v or '')) if x.strip()]
SIGN_TABS = ('Symptoms', 'Examination', 'Investigations')
signs = {}
for tn in SIGN_TABS:
    for s in T.get(tn, []):
        r = f"{tn} dòng {s['_row']} ({s.get('sign_id')})"
        if not s.get('sign_id') or not s.get('ten'): errors.append(f'{r}: thiếu sign_id hoặc ten')
        if s.get('kieu') not in ('tri', 'so', 'suy_ra'): errors.append(f'{r}: kiểu "{s.get("kieu")}" không hợp lệ')
        if s.get('sign_id') in signs: errors.append(f'{r}: sign_id trùng')
        for c in refs(s.get('the_nguon')):
            if c not in codes: errors.append(f'{r}: thẻ nguồn {c} không tồn tại')
        if not refs(s.get('the_nguon')): errors.append(f'{r}: thiếu thẻ nguồn')
        signs[s.get('sign_id')] = s
DR = T.get('Decision_Rules', [])
rule_ids = {d.get('rule_id') for d in DR}
card_text = {c['ma_the']: str(c.get('neu') or '') for c in the}
OPS = {'Có', '>', '<', '≥', '≤'}
for d in DR:
    r = f"Decision_Rules dòng {d['_row']} ({d.get('rule_id')})"
    for k in ('rule_id', 'ket_luan', 'cach_dung', 'kieu_nhom', 'phan_tu', 'toan_tu', 'the_nguon'):
        if not d.get(k): errors.append(f'{r}: thiếu {k}')
    if d.get('cach_dung') not in ('phan_do', 'noi_dieu_tri', 'song_song', 'chi_bao'): errors.append(f'{r}: cách dùng không hợp lệ')
    if d.get('kieu_nhom') not in ('ANY', 'ALL', 'ATLEAST2'): errors.append(f'{r}: kiểu nhóm không hợp lệ')
    if d.get('phan_tu') not in signs and d.get('phan_tu') not in rule_ids: errors.append(f'{r}: phần tử {d.get("phan_tu")} không có trong bảng dấu hiệu hay quy tắc')
    for c in refs(d.get('the_nguon')):
        if c not in codes: errors.append(f'{r}: thẻ nguồn {c} không tồn tại')
    for op_k, th_k in (('toan_tu', 'nguong'), ('toan_tu_khong', 'nguong_khong')):
        op, th = d.get(op_k), tonum(d.get(th_k))
        if op and op not in OPS: errors.append(f'{r}: toán tử {op} không hợp lệ')
        if op in ('>', '<', '≥', '≤'):
            if th is None or th == 'BAD': errors.append(f'{r}: {th_k} phải là số')
            else:
                d[th_k] = th
                txt = ' '.join(card_text.get(c, '') for c in refs(d.get('the_nguon')) + refs(d.get('ghi_chu')) + refs(signs.get(d.get('phan_tu'), {}).get('the_nguon')))
                sv = (str(int(th)) if float(th).is_integer() else str(th).replace('.', ','))
                if not re.search(r'(?<![\d,])' + re.escape(sv) + r'(?![\d,])', txt): errors.append(f'{r}: ngưỡng {sv} không có trong chữ của thẻ nguồn')
            if d.get('phan_tu') in signs and signs[d['phan_tu']].get('kieu') == 'tri': errors.append(f'{r}: dấu hiệu Có/Không không so số được')
        elif op == 'Có' and d.get(th_k) not in (None, ''): errors.append(f'{r}: toán tử Có không có ngưỡng')
def cyc(rid, seen=()):
    if rid in seen: errors.append('quy tắc tự tham chiếu vòng: ' + ' → '.join(seen + (rid,))); return
    for d in DR:
        if d.get('rule_id') == rid and d.get('phan_tu') in rule_ids: cyc(d['phan_tu'], seen + (rid,))
for rid in rule_ids: cyc(rid)
NEED_RULES = {'R-SOC', 'R-PD03', 'R-PD02', 'R-NG01', 'R-NV01'}
if DR and not NEED_RULES <= rule_ids: errors.append('thiếu quy tắc bắt buộc: ' + ', '.join(sorted(NEED_RULES - rule_ids)))

# Phase 4: simulated cases. Fictional only; answers are card codes; engine agreement is checked by run_tests (TC-SIM-01).
CASE_ST = {'Nháp chờ duyệt', 'Đã duyệt'}
SIGNS = {s['sign_id']: s for tn in SIGN_TABS for s in T.get(tn, []) if s.get('sign_id')}
cases = {}
for c in T.get('Clinical_Cases', []):
    r = f"Clinical_Cases dòng {c['_row']} ({c.get('case_id')})"
    for k in ('case_id', 'tieu_de', 'tuoi', 'gioi_thieu', 'nguoi_viet', 'trang_thai'):
        if not str(c.get(k) or '').strip(): errors.append(f'{r}: thiếu {k}')
    if c.get('case_id') in cases: errors.append(f'{r}: trùng case_id')
    cases[c.get('case_id')] = c
    if c.get('trang_thai') not in CASE_ST: errors.append(f'{r}: trang_thai phải là một trong {sorted(CASE_ST)}')
    if c.get('trang_thai') == 'Đã duyệt' and (not str(c.get('nguoi_duyet') or '').strip() or not DATE.match(str(c.get('ngay_duyet') or ''))):
        errors.append(f'{r}: Đã duyệt cần nguoi_duyet và ngay_duyet dd/mm/yyyy')
    if tonum(c.get('tuoi')) is None: errors.append(f'{r}: tuoi phải là số')
steps_by = {}
for st_ in T.get('Case_Steps', []):
    r = f"Case_Steps dòng {st_['_row']} ({st_.get('case_id')} mốc {st_.get('moc')})"
    for k in ('case_id', 'moc', 'tieu_de_moc', 'dien_bien', 'dau_hieu', 'cau_hoi', 'lua_chon', 'dap_an', 'muc_ky_vong'):
        if not str(st_.get(k) or '').strip(): errors.append(f'{r}: thiếu {k}')
    if st_.get('case_id') not in cases: errors.append(f'{r}: case_id không có trong Clinical_Cases')
    steps_by.setdefault(st_.get('case_id'), []).append(st_.get('moc'))
    for tok in [t.strip() for t in str(st_.get('dau_hieu') or '').split(';') if t.strip()]:
        if '=' not in tok: errors.append(f'{r}: "{tok}" phải có dạng mã=giá trị'); continue
        sid, val = [x.strip() for x in tok.split('=', 1)]
        if sid == '*':
            if val != 'Không': errors.append(f'{r}: "*" chỉ dùng với Không')
            continue
        s = SIGNS.get(sid)
        if not s: errors.append(f'{r}: dấu hiệu {sid} không có trong bảng dấu hiệu'); continue
        if s.get('kieu') == 'suy_ra': errors.append(f'{r}: {sid} là dấu hiệu tự tính, không ghi trong ca')
        elif s.get('kieu') == 'tri' and val not in ('Có', 'Không'): errors.append(f'{r}: {sid} chỉ nhận Có hoặc Không')
        elif s.get('kieu') == 'so' and tonum(val) is None: errors.append(f'{r}: {sid} cần một số')
    opts = [x.strip() for x in str(st_.get('lua_chon') or '').split(';') if x.strip()]
    ans = [x.strip() for x in str(st_.get('dap_an') or '').split(';') if x.strip()]
    if len(opts) < 2: errors.append(f'{r}: cần ít nhất 2 lựa chọn')
    for x in opts + ans:
        if x not in codes: errors.append(f'{r}: thẻ {x} không có')
    if any(a not in opts for a in ans): errors.append(f'{r}: đáp án không nằm trong lựa chọn')
for cid, ms in steps_by.items():
    try: nums = sorted(int(m) for m in ms)
    except (TypeError, ValueError): errors.append(f'Case_Steps {cid}: mốc phải là số'); continue
    if nums != list(range(1, len(nums) + 1)): errors.append(f'Case_Steps {cid}: mốc phải liên tục từ 1')
for cid in cases:
    if cid not in steps_by: errors.append(f'Clinical_Cases {cid}: chưa có mốc nào')

T['nguon'] = [n for n in T['nguon'] if n['ma_nguon'] in ALLOWED_SRC]
for t in typed_dates: warnings.append(f'{t}: Sheets đã đổi ô thành kiểu ngày; gói đã đổi lại thành chữ')

os.makedirs(outdir, exist_ok=True)
report = {'errors': errors, 'warnings': warnings}
json.dump(report, open(os.path.join(outdir, 'validation.json'), 'w'), ensure_ascii=False, indent=1)
if errors:
    print('VALIDATION FAILED', len(errors)); [print(' -', e) for e in errors]; sys.exit(1)

for rows in T.values():
    for d in rows: d.pop('_row', None)
RESULT_COLS = ('ket_qua_lan_cuoi', 'phien_ban_goi', 'ngay_chay')   # written back after each run; kept out of the content hash
for d in T.get('Test_Cases', []):
    for k in RESULT_COLS: d.pop(k, None)
content = json.dumps(T, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
sha = hashlib.sha256(content.encode()).hexdigest()
cu = json.load(open(dang_dang, encoding='utf-8')).get('_pack') if dang_dang and os.path.exists(dang_dang) else None
pack = dict(T)
if cu and cu.get('sha256') == sha:
    pack['_pack'] = cu                       # nội dung không đổi: giữ phiên bản và giờ dựng cũ
else:
    if cu and os.path.isdir(nguon_vao):
        modified = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')   # nội dung đã sửa trong repo
    stamp = re.sub(r'\D', '', modified)[:12]
    pack['_pack'] = {'disease_id': 'DEN', 'version': f'DEN-{stamp}-{sha[:8]}', 'sha256': sha,
                     'sheet_modified': modified, 'built_at': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
                     'file_id': '10y6qwDb1M9MNRZ8oG4NJ1fp51Zj1_PhHNvJYac0VhNM', 'warnings': warnings,
                     'excluded_tabs': sorted(EXCLUDE)}
pack['_meta'] = {'modified': pack['_pack']['sheet_modified'], 'file_id': pack['_pack']['file_id'], 'nguon': 'repo' if os.path.isdir(nguon_vao) else 'xlsx'}
json.dump(pack, open(os.path.join(outdir, 'pack.json'), 'w'), ensure_ascii=False)
print('pack', pack['_pack']['version'], 'cards', len(the), 'warnings', len(warnings))
