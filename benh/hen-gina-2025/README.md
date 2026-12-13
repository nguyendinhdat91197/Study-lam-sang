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

## Quy tắc đánh giá (tab Đánh giá ca)

| File | Nội dung |
|---|---|
| `dau_hieu.json` | Các ô nhập (Có / Không / Chưa khai thác, hoặc số đo), mỗi ô trỏ về thẻ nguồn. |
| `quy_tac.json` | Quy tắc: đếm số mục kiểm soát (DG-01, DG-02, DG-03), dấu hiệu đe dọa tính mạng (KP-08), dấu hiệu kịch phát nặng (KP-07). Mọi ngưỡng số phải có trong chữ thẻ nguồn. |
| `danh_gia.json` | Ba mục: mức kiểm soát triệu chứng, mức độ cơn kịch phát (mức nặng xét trước), và chọn phác đồ khởi trị. Mỗi mức có `xu_tri`: danh sách thẻ nguồn hiện sau kết luận. |
| `lieu.json` | Mục liều cho tab Máy tính: prednisolone (KP-05, tính theo cân nặng, trần 40 mg), SABA trong cơn (KP-06), ICS-formoterol theo bậc (NL-18, TE-11). Mọi con số phải có trong chữ thẻ nguồn. |
| `ca_kiem_thu.json` | 48 ca kiểm thử (điển hình, ngưỡng biên, thiếu dữ liệu, ngoài phạm vi). `sh build/dung.sh` chạy lại tất cả. |

Ba điểm là giả định tạm của người soạn, chờ bác sĩ xác minh (đều hiện ghi chú trên trang):

1. Kịch phát nặng: tính từ 1 dấu hiệu, vì sổ tay liệt kê dấu hiệu mà không nêu cần một hay nhiều.
2. Mục "dùng thuốc cắt cơn >2 lần/tuần": chưa xử lý riêng các trường hợp nguồn loại trừ.
3. "Nhẹ hoặc trung bình" (KP-06) là kết luận loại trừ khi mọi dấu hiệu nặng đều Không.

Ô chưa khai thác không được tính là Không. Tuổi dưới 6 thì không kết luận (ngoài phạm vi sổ tay).

### Xử trí theo tình trạng và chọn phác đồ

- Sau mỗi kết luận, trang hiện "Xử trí theo thẻ nguồn": chép nguyên chữ THÌ của các thẻ liên quan, bỏ thẻ ngoài nhóm tuổi đã nhập. Không tạo khuyến cáo mới.
- "Chọn phác đồ khởi trị": theo tuổi, trang đưa đúng các mô tả của nguồn (NL-03 đến NL-06, hoặc TE-02 đến TE-06); người dùng chọn mô tả khớp nhất. Trang không tự phân loại vì các mô tả của nguồn chồng lấn nhau.
- Việc ghép thẻ nào vào tình trạng nào là sắp xếp của người soạn, chờ bác sĩ xác minh. Riêng mức "kiểm soát một phần": sổ tay không nêu xử trí riêng, trang ghi rõ điều đó và không suy ra tăng hay giữ bậc.
- Toàn bộ thẻ chưa thẩm định nên phần này nằm ở chế độ Chẩn đoán với nhãn "chỉ dùng để học"; chế độ Điều trị vẫn chỉ hiện thẻ đã thẩm định.

## Dùng chung với các bệnh khác

- `lieu.json`: gắn mã thuốc thư viện (`thuoc`). `nguong.json`: nhịp tim, nhịp thở của cơn kịch phát (KP-06, KP-07) cho trang Ngưỡng theo tuổi.
