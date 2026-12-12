"""Nhập một file Excel của bảng thẻ Dengue vào repo (benh/dengue/nguon/), ghi đè dữ liệu gốc đang có.

Chỉ dùng khi có bản Excel mới hơn repo. Sau khi nhập, repo là nguồn duy nhất: sửa nội dung trong benh/dengue/nguon/*.json.
Cách dùng: python3 -I build/nhap_xlsx.py <bang-the.xlsx> <thời điểm sửa bảng, vd 2026-12-12T14:07:51Z>
Sau đó chạy: sh build/dung.sh
"""
import datetime, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nguon_dengue import doc_xlsx, ghi_thu_muc

if len(sys.argv) < 3: sys.exit(__doc__)
T, typed = doc_xlsx(sys.argv[1])
dich = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'benh', 'dengue', 'nguon')
ghi_thu_muc(T, dich, {
    'ghi_chu': 'Dữ liệu gốc của bộ thẻ Dengue. Mỗi file là một tab của bảng thẻ cũ trên Google Sheets. Từ ngày nhập, repo là nguồn duy nhất.',
    'nhap_tu': 'Google Sheets "Dengue – bảng thẻ lâm sàng (QĐ 3848/QĐ-BYT)", file xuất Excel',
    'file_id_sheets_cu': '10y6qwDb1M9MNRZ8oG4NJ1fp51Zj1_PhHNvJYac0VhNM',
    'sua_lan_cuoi': sys.argv[2],
    'ngay_nhap': datetime.date.today().isoformat(),
    'o_kieu_ngay_da_doi_thanh_chu': typed})
print(f'Đã nhập {len(T)} tab vào benh/dengue/nguon: ' + ', '.join(f'{t} ({len(r)})' for t, r in T.items()))
