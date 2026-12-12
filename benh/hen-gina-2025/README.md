# Thẻ lâm sàng hen phế quản (GINA 2025)

Bộ thẻ NẾU → THÌ soạn từ **Sổ tay hướng dẫn quản lý và dự phòng hen, cập nhật 2025** của Sáng kiến Toàn cầu về Hen (GINA), bản tiếng Việt (người dịch GS.TSKH.BS. Dương Quý Sỹ). Toàn văn báo cáo GINA 2025: ginasthma.org/reports.

> **Trạng thái: Nháp chờ duyệt.** Chưa được thẩm định chuyên môn. Xem trên trang tại `?benh=hen#tong`; bác sĩ duyệt tại `?benh=hen#duyet`. File PDF nguồn không nằm trong repo (tài liệu có bản quyền).

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 7 bước, 100 thẻ, bảng liều ICS hằng ngày (Bảng 6). |
| `the.csv` | Cùng 100 thẻ, mở được bằng Excel hoặc nhập vào Google Sheets. Được xuất lại tự động từ `the.json`, không sửa tay. |
| `lich_su_duyet.csv` | (Có sau lần duyệt đầu) Lịch sử mọi ý kiến đã áp vào dữ liệu. |

| Bước | Mã | Số thẻ |
|---|---|---|
| 1. Chẩn đoán hen | CD | 19 |
| 2. Đánh giá kiểm soát và nguy cơ | DG | 12 |
| 3. Nguyên tắc điều trị chung | NT | 12 |
| 4. Điều trị người lớn và thanh thiếu niên | NL | 19 |
| 5. Điều trị trẻ 6–11 tuổi | TE | 13 |
| 6. Quần thể và bối cảnh đặc biệt | DB | 10 |
| 7. Cơn kịch phát hen | KP | 15 |

## Quy ước

- `[GINA tr.X]` là **trang PDF X** của sổ tay. Không dùng số in ở chân trang vì các trang hình khổ ngang đánh số trùng.
- Chữ thẻ bám sát bản dịch, chỉ rút gọn câu. Không thêm ngưỡng hay thuốc ngoài sổ tay.
- Sổ tay không gồm trẻ ≤ 5 tuổi; phần đó xem báo cáo GINA 2025 toàn văn.
- Cột `doi_chieu_mat`: con số nằm trong hình (Hình 5, Hình 9) hoặc bị chữ chìm bản quyền chen giữa dòng, máy không trích được chữ, nên đã đối chiếu bằng mắt với trang PDF.

## Kiểm tra

```sh
python3 -I build/kiem_tra_benh.py benh/hen-gina-2025/the.json đường/dẫn/GINA-2025.pdf
```

Kiểm tra mã không trùng, thẻ liên quan tồn tại, mỗi thẻ có trang nguồn; có file PDF thì mọi con số trong thẻ phải có trong chữ của đúng trang đã ghi. Lần chạy gần nhất: Đạt, 100 thẻ.
