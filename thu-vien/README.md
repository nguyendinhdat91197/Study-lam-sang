# Thư viện khái niệm dùng chung

Mỗi file là một loại khái niệm. Mỗi dòng: `ma` (mã duy nhất toàn hệ thống), `ten`, `tu_khoa` (từ dùng để tìm khái niệm trong chữ thẻ).

| File | Tiền tố | Nội dung |
|---|---|---|
| `trieu_chung.json` | TC. | Triệu chứng người bệnh kể |
| `boi_canh.json` | BC. | Bối cảnh, yếu tố nguy cơ, nhóm đối tượng |
| `dau_hieu.json` | DH. | Dấu hiệu khi khám, sinh hiệu |
| `xet_nghiem.json` | XN. | Xét nghiệm, thăm dò chức năng |
| `chan_doan_hinh_anh.json` | HA. | Chẩn đoán hình ảnh |
| `thuoc.json` | T. | Thuốc theo hoạt chất (một hoạt chất một mã) |
| `nhom_thuoc.json` | NT. | Nhóm thuốc |
| `cong_thuc.json` | CT. | Công thức; định nghĩa và nguồn nằm ở bệnh (`dinh_nghia_tai`) |
| `thang_diem.json` | TD. | Thang điểm (chưa có) |
| `chi_muc.json` | | **Sinh tự động**: khái niệm → các thẻ của từng bệnh có dùng. Không sửa tay. |

Quy tắc:
- Thư viện **không chứa** ngưỡng, liều, cách diễn giải. Những thứ đó nằm ở thẻ của từng bệnh, kèm trang nguồn.
- Chỉ thêm khái niệm khi có thẻ dùng tới. `python3 -I build/thu_vien.py` báo lỗi nếu khái niệm không thẻ nào dùng.
- Từ khóa viết thường thì tìm không phân biệt hoa thường; viết tắt (CRT, ICS) tìm đúng hoa thường; `re:` là biểu thức chính quy.
