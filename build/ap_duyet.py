"""Áp kết quả duyệt (file CSV xuất từ tab Duyệt thẻ) vào bộ thẻ của một bệnh.

Cách dùng:
  python3 -I build/ap_duyet.py benh/hen-gina-2025 duyet-hen-2026-12-12.csv          # chỉ xem trước, không ghi
  python3 -I build/ap_duyet.py benh/hen-gina-2025 duyet-hen-2026-12-12.csv --ghi    # ghi vào the.json, the.csv, lich_su_duyet.csv

Quy tắc:
- Đồng ý  -> trạng thái "Đã thẩm định", ghi người duyệt, ngày duyệt và dấu vân tay chữ thẻ lúc duyệt.
- Cần sửa -> trạng thái "Cần sửa", giữ nguyên chữ thẻ, ghi ghi chú. Sửa xong thì đưa về "Nháp chờ duyệt" để duyệt lại.
- Bỏ      -> trạng thái "Đề nghị bỏ", giữ thẻ trong dữ liệu; chủ dự án quyết định xóa hay không.
- Ý kiến ghi trên chữ thẻ cũ (thẻ đã đổi sau khi duyệt) bị bỏ qua và liệt kê ra để duyệt lại.
- Chữ thẻ không bao giờ bị script này thay đổi.
"""
import csv, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from benh_chung import doc, ghi, ma_noi_dung

if len(sys.argv) < 3: sys.exit(__doc__)
thu_muc, file_csv, ghi_that = sys.argv[1], sys.argv[2], '--ghi' in sys.argv[3:]
goi = doc(os.path.join(thu_muc, 'the.json'))
the = {c['ma_the']: c for c in goi['the']}
MAP = {'Đồng ý': 'Đã thẩm định', 'Cần sửa': 'Cần sửa', 'Bỏ': 'Đề nghị bỏ'}
dong = list(csv.DictReader(open(file_csv, encoding='utf-8-sig')))
if not dong: sys.exit('File không có dòng nào.')
can = {'ma_benh', 'ma_the', 'quyet_dinh', 'ghi_chu', 'nguoi_duyet', 'ngay_duyet', 'ma_noi_dung'}
if not can <= set(dong[0]): sys.exit(f'File thiếu cột: {", ".join(sorted(can - set(dong[0])))}. Hãy dùng file xuất từ tab Duyệt thẻ.')
benh = {r['ma_benh'] for r in dong}
if benh != {goi['benh']['ma']}: sys.exit(f'File là kết quả duyệt của bệnh {", ".join(benh)}, không phải {goi["benh"]["ma"]}.')

ap, bo_qua, dem = [], [], {}
for r in dong:
    k, qd = r['ma_the'], r['quyet_dinh'].strip()
    c = the.get(k)
    if not c: bo_qua.append(f'{k}: không có thẻ này'); continue
    if qd not in MAP: bo_qua.append(f'{k}: quyết định "{qd}" không hợp lệ'); continue
    if not r['nguoi_duyet'].strip() or not r['ngay_duyet'].strip(): bo_qua.append(f'{k}: thiếu người hoặc ngày duyệt'); continue
    if r['ma_noi_dung'] != ma_noi_dung(c): bo_qua.append(f'{k}: chữ thẻ đã đổi sau khi duyệt, cần duyệt lại'); continue
    if qd != 'Đồng ý' and not r['ghi_chu'].strip(): bo_qua.append(f'{k}: "{qd}" cần có ghi chú lý do'); continue
    cu = c.get('trang_thai')
    c['trang_thai'] = MAP[qd]
    if qd == 'Đồng ý':
        c.update(tham_dinh_nguoi=r['nguoi_duyet'].strip(), tham_dinh_ngay=r['ngay_duyet'].strip(), tham_dinh_ma=ma_noi_dung(c), ghi_chu_duyet=r['ghi_chu'].strip())
    else:
        for x in ['tham_dinh_nguoi', 'tham_dinh_ngay', 'tham_dinh_ma']: c.pop(x, None)
        c['ghi_chu_duyet'] = f'{r["ghi_chu"].strip()} ({r["nguoi_duyet"].strip()}, {r["ngay_duyet"].strip()})'
    dem[MAP[qd]] = dem.get(MAP[qd], 0) + 1
    ap.append([r['ngay_duyet'], r['nguoi_duyet'], k, cu, MAP[qd], r['ghi_chu'], r['ma_noi_dung']])

print(f'Bệnh: {goi["benh"]["ten"]}. Dòng trong file: {len(dong)}. Áp được: {len(ap)} ({", ".join(f"{v} {k}" for k, v in dem.items()) or "0"}). Bỏ qua: {len(bo_qua)}.')
for x in bo_qua: print('  Bỏ qua', x)
if not ghi_that:
    print('Chưa ghi gì (chạy thử). Thêm --ghi để ghi vào dữ liệu.'); sys.exit(0)
if not ap: sys.exit('Không có dòng nào áp được, không ghi.')
ghi(goi, os.path.join(thu_muc, 'the.json'), os.path.join(thu_muc, 'the.csv'))
ls = os.path.join(thu_muc, 'lich_su_duyet.csv'); moi = not os.path.exists(ls)
with open(ls, 'a', encoding='utf-8-sig' if moi else 'utf-8', newline='') as f:
    w = csv.writer(f, lineterminator='\n')
    if moi: w.writerow(['ngay_duyet', 'nguoi_duyet', 'ma_the', 'trang_thai_cu', 'trang_thai_moi', 'ghi_chu', 'ma_noi_dung'])
    w.writerows(ap)
print(f'Đã ghi the.json, the.csv và thêm {len(ap)} dòng vào lich_su_duyet.csv. Chạy lại build/kiem_tra_benh.py rồi dựng trang.')
