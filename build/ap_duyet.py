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

Riêng Dengue (benh/dengue, dữ liệu ở nguon/the.json): cột trang_thai "Đã chốt" là việc chốt nội dung của chủ dự án nên giữ nguyên.
Đồng ý ghi tham_dinh_nguoi, tham_dinh_ngay (dd/mm/yyyy), tham_dinh_ma. Cần sửa hoặc Bỏ ghi duyet_y_kien và ghi_chu_duyet, xóa dấu thẩm định cũ.
"""
import csv, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from benh_chung import doc, ghi, ma_noi_dung

MAP = {'Đồng ý': 'Đã thẩm định', 'Cần sửa': 'Cần sửa', 'Bỏ': 'Đề nghị bỏ'}
CAN = {'ma_benh', 'ma_the', 'quyet_dinh', 'ghi_chu', 'nguoi_duyet', 'ngay_duyet', 'ma_noi_dung'}


class FileSai(Exception):
    """File duyệt không dùng được (sai cột, sai bệnh, rỗng)."""


def doc_csv(file_csv):
    dong = list(csv.DictReader(open(file_csv, encoding='utf-8-sig')))
    if not dong: raise FileSai('File không có dòng nào.')
    if not CAN <= set(dong[0]): raise FileSai(f'File thiếu cột: {", ".join(sorted(CAN - set(dong[0])))}. Hãy dùng file xuất từ tab Duyệt thẻ.')
    return dong


def ap(thu_muc, file_csv, ghi_that=False):
    """Áp một file duyệt. Trả về (các dòng báo cáo, số ý kiến áp được). Lỗi cả file thì báo FileSai."""
    f_dengue = os.path.join(thu_muc, 'nguon', 'the.json'); dengue = os.path.exists(f_dengue)
    goi = {'benh': {'ma': 'dengue', 'ten': 'Sốt xuất huyết Dengue'}, 'the': doc(f_dengue)} if dengue else doc(os.path.join(thu_muc, 'the.json'))
    the = {c['ma_the']: c for c in goi['the']}
    dong = doc_csv(file_csv)
    benh = {r['ma_benh'] for r in dong}
    if benh != {goi['benh']['ma']}: raise FileSai(f'File là kết quả duyệt của bệnh {", ".join(benh)}, không phải {goi["benh"]["ma"]}.')
    ls_ap, bo_qua, dem = [], [], {}
    for r in dong:
        k, qd = r['ma_the'], r['quyet_dinh'].strip()
        c = the.get(k)
        if not c: bo_qua.append(f'{k}: không có thẻ này'); continue
        if qd not in MAP: bo_qua.append(f'{k}: quyết định "{qd}" không hợp lệ'); continue
        if not r['nguoi_duyet'].strip() or not r['ngay_duyet'].strip(): bo_qua.append(f'{k}: thiếu người hoặc ngày duyệt'); continue
        if r['ma_noi_dung'] != ma_noi_dung(c): bo_qua.append(f'{k}: chữ thẻ đã đổi sau khi duyệt, cần duyệt lại'); continue
        if qd != 'Đồng ý' and not r['ghi_chu'].strip(): bo_qua.append(f'{k}: "{qd}" cần có ghi chú lý do'); continue
        if dengue:
            m = re.fullmatch(r'(\d{4})-(\d{2})-(\d{2})', r['ngay_duyet'].strip())
            if not m: bo_qua.append(f'{k}: ngày duyệt "{r["ngay_duyet"]}" không đúng dạng năm-tháng-ngày'); continue
            ngay = f'{m[3]}/{m[2]}/{m[1]}'
            cu = 'Đã thẩm định' if c.get('tham_dinh_nguoi') else (c.get('duyet_y_kien') or 'Chưa thẩm định')
            if qd == 'Đồng ý':
                c.update(tham_dinh_nguoi=r['nguoi_duyet'].strip(), tham_dinh_ngay=ngay, tham_dinh_ma=ma_noi_dung(c), ghi_chu_duyet=r['ghi_chu'].strip() or None, duyet_y_kien=None)
            else:
                c.update(tham_dinh_nguoi=None, tham_dinh_ngay=None, duyet_y_kien=MAP[qd], ghi_chu_duyet=f'{r["ghi_chu"].strip()} ({r["nguoi_duyet"].strip()}, {ngay})')
                c.pop('tham_dinh_ma', None)
            dem[MAP[qd]] = dem.get(MAP[qd], 0) + 1
            ls_ap.append([r['ngay_duyet'], r['nguoi_duyet'], k, cu, MAP[qd], r['ghi_chu'], r['ma_noi_dung']])
            continue
        cu = c.get('trang_thai')
        c['trang_thai'] = MAP[qd]
        if qd == 'Đồng ý':
            c.update(tham_dinh_nguoi=r['nguoi_duyet'].strip(), tham_dinh_ngay=r['ngay_duyet'].strip(), tham_dinh_ma=ma_noi_dung(c), ghi_chu_duyet=r['ghi_chu'].strip())
        else:
            for x in ['tham_dinh_nguoi', 'tham_dinh_ngay', 'tham_dinh_ma']: c.pop(x, None)
            c['ghi_chu_duyet'] = f'{r["ghi_chu"].strip()} ({r["nguoi_duyet"].strip()}, {r["ngay_duyet"].strip()})'
        dem[MAP[qd]] = dem.get(MAP[qd], 0) + 1
        ls_ap.append([r['ngay_duyet'], r['nguoi_duyet'], k, cu, MAP[qd], r['ghi_chu'], r['ma_noi_dung']])
    bc = [f'Bệnh: {goi["benh"]["ten"]}. Dòng trong file: {len(dong)}. Áp được: {len(ls_ap)} ({", ".join(f"{v} {k}" for k, v in dem.items()) or "0"}). Bỏ qua: {len(bo_qua)}.']
    bc += [f'  Bỏ qua {x}' for x in bo_qua]
    if ghi_that and ls_ap:
        if dengue:
            with open(f_dengue, 'w', encoding='utf-8') as f: json.dump(goi['the'], f, ensure_ascii=False, indent=1); f.write('\n')
        else: ghi(goi, os.path.join(thu_muc, 'the.json'), os.path.join(thu_muc, 'the.csv'))
        ls = os.path.join(thu_muc, 'lich_su_duyet.csv'); moi = not os.path.exists(ls)
        with open(ls, 'a', encoding='utf-8-sig' if moi else 'utf-8', newline='') as f:
            w = csv.writer(f, lineterminator='\n')
            if moi: w.writerow(['ngay_duyet', 'nguoi_duyet', 'ma_the', 'trang_thai_cu', 'trang_thai_moi', 'ghi_chu', 'ma_noi_dung'])
            w.writerows(ls_ap)
        bc.append(f'Đã ghi {"nguon/the.json" if dengue else "the.json, the.csv"} và thêm {len(ls_ap)} dòng vào lich_su_duyet.csv.')
    return bc, len(ls_ap)


if __name__ == '__main__':
    if len(sys.argv) < 3: sys.exit(__doc__)
    thu_muc, file_csv, ghi_that = sys.argv[1], sys.argv[2], '--ghi' in sys.argv[3:]
    try:
        bc, n = ap(thu_muc, file_csv, ghi_that)
    except FileSai as e:
        sys.exit(str(e))
    print('\n'.join(bc))
    if not ghi_that: print('Chưa ghi gì (chạy thử). Thêm --ghi để ghi vào dữ liệu.')
    elif not n: sys.exit('Không có dòng nào áp được, không ghi.')
    else: print('Chạy lại build/kiem_tra_benh.py rồi dựng trang.')
