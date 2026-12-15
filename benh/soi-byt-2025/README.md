# Thẻ lâm sàng bệnh sởi (QĐ 1019/QĐ-BYT 2025)

Bộ thẻ NẾU → THÌ soạn từ **Hướng dẫn chẩn đoán và điều trị bệnh Sởi**, ban hành kèm Quyết định 1019/QĐ-BYT ngày 26/3/2025 của Bộ Y tế. Văn bản này thay hướng dẫn kèm QĐ 1327/QĐ-BYT năm 2014.

> **Trạng thái: Nháp chờ duyệt.** Chưa được thẩm định chuyên môn. Xem tại `?benh=soi#tong`; bác sĩ duyệt tại `?benh=soi#duyet`. File PDF nguồn không nằm trong repo.

## Quan hệ với bộ IMCI

Bộ `benh/imci-byt-2024/` đã có phần phân loại sởi cho trẻ 2 tháng đến 5 tuổi ở tuyến cơ sở, cùng phần vitamin A. Bộ này là hướng dẫn chuyên đề, phạm vi rộng hơn: mọi lứa tuổi, chẩn đoán xác định, biến chứng, điều trị nội trú, hỗ trợ hô hấp, dự phòng sau phơi nhiễm. Hai bộ được để riêng, bộ IMCI không bị sửa.

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 7 bước, 60 thẻ. |
| `the.csv` | Cùng 60 thẻ, mở bằng Excel. Xuất tự động từ `the.json`. |
| `dau_hieu.json`, `quy_tac.json`, `danh_gia.json` | Tab Đánh giá ca: 29 ô nhập, 3 bảng đánh giá ghép từ thẻ nguồn. |
| `ca_kiem_thu.json` | 40 ca kiểm thử, chạy tự động mỗi lần dựng trang. |

Quy ước trang: `[BYT tr.X]` là trang X của file PDF 21 trang. Trang 1 là trang ký số, nên số in ở đầu trang bằng X − 1.

## Kiểm tra

`python3 -I build/kiem_tra_benh.py benh/soi-byt-2025/the.json BYT=<file PDF>` cho kết quả Đạt: 60 thẻ, mọi con số khớp với trang nguồn.

5 thẻ được đối chiếu bằng mắt (`doi_chieu_mat`):
- NB-05, NB-06, SL-01, SL-02 lấy từ Phụ lục 1, là lưu đồ phân loại và sàng lọc (tr.19). Trang này là ảnh, không có lớp chữ.
- DT-20 lấy từ khung "Thở NCPAP" của Phụ lục 2 (tr.20), cũng là ảnh.

## Điểm cần bác sĩ lưu ý khi duyệt

1. **Na máu, đơn vị in sai** (tr.15): văn bản viết "giữ Na máu 145–150 mmol/L (không quá 160 mmHg)". Đơn vị mmHg là lỗi in. Thẻ DT-24 giữ nguyên chữ gốc và ghi chú lại.
2. **Liều vitamin A thứ 3**: phần chữ (tr.11) nêu liều 3 khi "có dấu hiệu thiếu vitamin A hoặc suy dinh dưỡng nặng". Bảng 1 (tr.12) ghi thêm "biến chứng nặng". Thẻ DT-04 chép theo phần chữ, DT-05 chép theo bảng.
3. **Đánh số mục**: văn bản không có mục 3.2.2.7 (nhảy từ 3.2.2.6 sang 3.2.2.8).
4. Văn bản in "Ceftrixone" (tr.14). Thẻ ghi đúng tên ceftriaxon.

## Độ phủ 12 module

| Module | Số thẻ |
|---|---|
| 01 Nhận diện bệnh | 5 |
| 02 Sàng lọc nguy hiểm | 2 |
| 03 Khai thác bệnh sử | 0: văn bản không có mục riêng (tiền sử tiếp xúc nằm trong tiêu chuẩn ca nghi ngờ) |
| 04 Khám lâm sàng | 0: văn bản không có mục riêng (dấu hiệu khám nằm trong mô tả lâm sàng) |
| 05 Chẩn đoán phân biệt | 2 |
| 06 Cận lâm sàng | 3 |
| 07 Chẩn đoán | 9 |
| 08 Phân tầng | 5 |
| 09 Điều trị | 18 |
| 10 Thuốc và tính liều | 7 |
| 11 Theo dõi | 2 |
| 12 Kết thúc, dự phòng | 7 |

## Đánh giá ca và ca kiểm thử

| Bảng | Thẻ nguồn | Số ca |
|---|---|---|
| CD: Chẩn đoán ca bệnh (xác định, lâm sàng, nghi ngờ) | CD-04, CD-05, CD-06 | 12 |
| SL: Nhập viện hay điều trị ngoại trú (Phụ lục 1) | SL-01, SL-02 | 14 |
| DP: Tiêm vắc xin sởi sau phơi nhiễm | DP-03, DP-04 | 14 |

Mỗi bảng có đủ các loại ca: điển hình, ngưỡng biên, thiếu dữ liệu, ngoài phạm vi; thêm ca cấp cứu, bệnh đồng mắc, không điển hình.

Giả định của người soạn khi ghép quy tắc (cần bác sĩ xác nhận):
1. "Viêm long đường hô hấp trên" gộp thành một ô: ho hoặc chảy nước mũi.
2. Khoảng tiếp xúc "trong vòng 7–21 ngày" tính cả hai đầu (7 và 21 ngày đều tính), đếm đến lúc khởi bệnh.
3. "Người lớn trên 20 tuổi", "> 9 tháng tuổi", "trên 28 ngày" hiểu là lớn hơn hẳn (đúng 20 tuổi, đúng 9 tháng, đúng 28 ngày thì chưa tính). "Trong vòng 72 giờ" tính cả 72 giờ.
4. Chẩn đoán xác định cần là ca nghi ngờ hoặc ca lâm sàng kèm xét nghiệm dương tính (đúng chữ CD-06). Ca không điển hình có PCR dương tính nhưng không đủ tiêu chuẩn ca nghi ngờ hay lâm sàng thì bảng không kết luận, chuyển sang chẩn đoán phân biệt và thẻ thể không điển hình (NB-04).
5. Chưa đưa vào quy tắc: yếu tố nguy cơ diễn tiến nặng SL-03 (danh sách khác với SL-02) và chỉ định Immune Globulin DP-05.

## Có thể làm tiếp (chờ chủ dự án đồng ý)

- Bảng tính liều (`lieu.json`) cho các liều có trong nguồn: vitamin A theo tháng tuổi, paracetamol, ibuprofen, diazepam, metronidazol, NaCl 3%, mannitol 20%, IVIG.
