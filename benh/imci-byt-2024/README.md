# Thẻ xử trí lồng ghép chăm sóc trẻ bệnh (IMCI, Bộ Y tế 2024)

Bộ thẻ NẾU → THÌ soạn từ **Hướng dẫn triển khai Xử trí lồng ghép chăm sóc trẻ bệnh**, ban hành kèm Quyết định số 2341/QĐ-BYT ngày 07/08/2024 của Bộ Y tế.

> **Trạng thái: Nháp chờ duyệt.** Chưa được thẩm định chuyên môn. Xem trên trang tại `?benh=imci#tong`; bác sĩ duyệt tại `?benh=imci#duyet`. File PDF nguồn không nằm trong repo.

## Giới hạn của tài liệu nguồn

Đây là hướng dẫn **triển khai** và bộ bảng kiểm giám sát, không phải cuốn Phác đồ. Tài liệu nêu:

- các bước xử trí, tên các phân loại, việc cần làm theo từng phân loại, thời hạn khám lại;
- **không nêu** tiêu chuẩn xếp trẻ vào từng phân loại (dấu hiệu nào thì xếp loại nào);
- **không nêu** liều thuốc.

Hai phần còn thiếu nằm trong cuốn Phác đồ “Hướng dẫn xử trí lồng ghép các bệnh thường gặp ở trẻ em” (Quyết định 36/QĐ-K2ĐT ngày 05/3/2020), tài liệu này chỉ dẫn chiếu tới [IMCI tr.4]. Vì vậy bộ thẻ **chưa có** phần Đánh giá ca và Máy tính liều; muốn có cần bổ sung cuốn Phác đồ.

Phần việc cần làm theo phân loại lấy từ các bảng kiểm giám sát kỹ năng (Phụ lục 4, tr.14–27). Bảng kiểm là công cụ chấm điểm cán bộ y tế; thẻ chép lại các mục “điều trị đúng các phân loại” trong đó.

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 8 bước, 82 thẻ. |
| `the.csv` | Cùng 82 thẻ, mở được bằng Excel. Xuất tự động từ `the.json`, không sửa tay. |

| Bước | Mã | Số thẻ |
|---|---|---|
| 1. Quy trình chung và chọn phác đồ theo tuổi | QT | 7 |
| 2. Trẻ 0–2 tháng tuổi | SS | 23 |
| 3. Trẻ 2 tháng–5 tuổi: dấu hiệu nguy hiểm toàn thân | NH | 6 |
| 4. Ho hoặc khó thở | HO | 5 |
| 5. Tiêu chảy | TC | 8 |
| 6. Sốt, sởi và sốt xuất huyết | SO | 18 |
| 7. Suy dinh dưỡng và thiếu máu | DD | 10 |
| 8. Tư vấn chăm sóc tại nhà và khám lại | TV | 5 |

## Độ phủ 12 module

| Module | Số thẻ | Ghi chú |
|---|---|---|
| 01 Nhận diện bệnh | 3 | |
| 02 Sàng lọc nguy hiểm | 3 | |
| 03 Khai thác bệnh sử | 5 | |
| 04 Khám lâm sàng | 13 | |
| 05 Chẩn đoán phân biệt | 0 | Nguồn không nêu |
| 06 Cận lâm sàng | 0 | Nguồn không nêu |
| 07 Chẩn đoán | 0 | Nguồn không nêu tiêu chuẩn phân loại (nằm ở cuốn Phác đồ) |
| 08 Phân tầng | 8 | Chỉ có tên các phân loại, không có tiêu chuẩn |
| 09 Điều trị | 40 | Việc cần làm theo phân loại, không có liều |
| 10 Thuốc và tính liều | 1 | Chỉ có danh mục thuốc cần có sẵn (bảng kiểm 12), không có liều |
| 11 Theo dõi và đánh giá lại | 1 | Thời hạn khám lại ghi ở trường `theo_doi` của thẻ điều trị |
| 12 Kết thúc đợt điều trị | 8 | |

## Quy ước

- `[IMCI tr.X]` là **trang X của file PDF**. Số in ở đầu trang nhỏ hơn 3 (trang in 1 là trang PDF 4).
- File PDF là bản quét ảnh, không có lớp chữ. Chữ được nhận dạng bằng máy (tesseract, tiếng Việt) để so số tự động; người soạn đọc từng trang ảnh để chép thẻ.
- Cột `doi_chieu_mat`: 4 thẻ (SO-01, SO-03, SO-04, SO-05) máy đọc sai ký hiệu ≥ ở tr.24, đã xem ảnh trang.
- Không đặt quy tắc tự chọn nhóm theo tuổi: mốc của nguồn tính bằng tháng (0–2 tháng; 2 tháng–5 tuổi) và không nói rõ trẻ tròn 2 tháng thuộc nhóm nào. Người dùng tự chọn nhóm đối tượng.
- Phần không đưa vào thẻ vì không phải nội dung lâm sàng: hướng dẫn giám sát và cách chấm điểm bảng kiểm (tr.7–8), trách nhiệm các đơn vị (tr.8–9), sơ đồ tổ chức (tr.10), phần nhân lực, cơ sở vật chất, ghi chép của bảng kiểm 12 (tr.28–29).

## Điểm cần bác sĩ xem khi duyệt

- **TC-03 (tr.23), Mất nước nặng:** bản in ghi “Nếu có phân loại bệnh nặng khác” ở cả hai dòng (chuyển gấp, và bù dịch theo phác đồ C). Thẻ chép đúng bản in và ghi chú chỗ này; cần đối chiếu cuốn Phác đồ.
- Thẻ có đuôi “(tiêu chuẩn xếp vào từng phân loại: xem cuốn Phác đồ)”: câu này do người soạn thêm để nhắc giới hạn của nguồn, dựa trên dẫn chiếu ở tr.4–5.
- Cách xếp thẻ vào module và 8 bước là của người soạn.
- Chỉ mục thư viện nối “điều trị phòng hạ đường huyết” với khái niệm xét nghiệm Đường huyết theo từ khóa; đây là nối tự động, không phải chỉ định xét nghiệm.

## Ca kiểm thử cần có (chưa soạn, vì chưa có tiêu chuẩn phân loại)

- Điển hình: trẻ 3 tuổi ho, thở nhanh; trẻ 1 tuổi tiêu chảy có mất nước.
- Không điển hình: trẻ sốt có nhiều phân loại cùng lúc (sốt, sởi, khả năng sốt xuất huyết).
- Cấp cứu: trẻ đang co giật; trẻ 3 tuần tuổi bỏ bú.
- Đồng mắc: tiêu chảy mất nước nặng kèm phân loại bệnh nặng khác.
- Thiếu dữ liệu: chưa đếm nhịp thở, chưa đo MUAC.
- Ngoài phạm vi: trẻ từ 5 tuổi trở lên.
