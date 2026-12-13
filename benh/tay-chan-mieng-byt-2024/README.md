# Thẻ lâm sàng tay chân miệng (QĐ 292/QĐ-BYT 2024)

Bộ thẻ NẾU → THÌ soạn từ **Hướng dẫn chẩn đoán, điều trị bệnh tay chân miệng**, ban hành kèm Quyết định số 292/QĐ-BYT ngày 06/02/2024 của Bộ Y tế (thay thế hướng dẫn kèm Quyết định 1003/QĐ-BYT năm 2012).

> **Trạng thái: Nháp chờ duyệt.** Chưa được thẩm định chuyên môn. Xem trên trang tại `?benh=tcm#tong`; bác sĩ duyệt tại `?benh=tcm#duyet`. File nguồn (Word) không nằm trong repo.

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 6 bước, 87 thẻ; `cau_hinh` có tuổi theo tháng. |
| `the.csv` | Cùng 87 thẻ, mở được bằng Excel. Xuất lại tự động từ `the.json`, không sửa tay. |

| Bước | Mã | Số thẻ |
|---|---|---|
| 1. Nhận biết và chẩn đoán | NB | 17 |
| 2. Biến chứng và phân độ lâm sàng | PD | 9 |
| 3. Nguyên tắc và phân tuyến điều trị | PT | 6 |
| 4. Điều trị độ 1 và độ 2 | DT | 19 |
| 5. Hồi sức độ 3 và độ 4 | HS | 28 |
| 6. Chăm sóc, xuất viện và phòng bệnh | XV | 8 |

## Độ phủ 12 module

| Module | Số thẻ |
|---|---|
| 01 Nhận diện bệnh | 4 |
| 02 Sàng lọc nguy hiểm | 3 |
| 03 Khai thác bệnh sử | 1 (yếu tố dịch tễ) |
| 04 Khám lâm sàng | 3 |
| 05 Chẩn đoán phân biệt | 3 |
| 06 Cận lâm sàng | 6 |
| 07 Chẩn đoán | 2 |
| 08 Phân tầng (phân độ, phân tuyến) | 11 |
| 09 Điều trị | 27 |
| 10 Thuốc và tính liều | 15 |
| 11 Theo dõi và đánh giá lại | 10 |
| 12 Kết thúc đợt điều trị (xuất viện) | 2 |

Đủ 12 module.

## Quy ước

- Nguồn là **file Word, không có số trang in**. `[TCM tr.X]` là trang X của bản PDF chuyển từ file Word bằng LibreOffice:
  ```sh
  soffice --headless --convert-to pdf quyet-dinh-292.docx   # ra 19 trang
  ```
  Nội dung hướng dẫn ở tr.6–19. Phụ lục 1 (phiếu phân độ) tr.17, Phụ lục 2 (cân nặng hiệu chỉnh) tr.18, Phụ lục 3 (lưu đồ chăm sóc) tr.19. Mở file bằng Word có thể ra số trang khác.
- Trang của mỗi thẻ được máy tìm theo một đoạn chữ của văn bản, không gõ tay.
- Mọi thẻ ghi đối tượng "Tất cả" vì văn bản không chia nhóm đối tượng; ngưỡng theo tháng tuổi nằm ngay trong chữ thẻ.
- `doi_chieu_mat` (đối chiếu bằng mắt) ở 7 thẻ chép từ 3 phụ lục dạng ảnh: PD-09, HS-26, HS-27 (Phụ lục 1); XV-08 (Phụ lục 2); DT-07, DT-19, HS-28 (Phụ lục 3). Ảnh trong file Word độ phân giải thấp.

## Chỗ bản in lỗi hoặc không khớp nhau

Thẻ chép đúng chữ văn bản; chỗ dưới đây chờ bác sĩ xác minh.

1. **Độ 2b, thở oxy:** in "tối đa 61/phút" (tr.11). Mục độ 3 in "6 lít/phút" (tr.12). Thẻ DT-13 ghi 6 lít/phút kèm chữ bản in.
2. **Độ 2b nhóm 2, Immunoglobulin:** in "lg/kg/ngày" (tr.11). Độ 3, độ 4 và Phụ lục 1 ghi 1g/kg/ngày. Thẻ DT-15 ghi 1 g/kg/ngày kèm chữ bản in.
3. **Đánh số mục:** phần độ 4 in "4.4" (4.4.1 đến 4.4.9) nhưng nằm trong III.3 Điều trị cụ thể (đúng ra 3.4).
4. **Độ 2a, sốt:** văn bản "sốt trên 39°C"; Phụ lục 1 "sốt ≥ 39°C".
5. **Độ 3, HA tâm thu:** văn bản "≥ 100 / ≥ 110 / ≥ 115 mmHg"; Phụ lục 1 "> 100 / > 110 / > 115 mmHg".
6. **Mốc tuổi của HA tâm thu tăng:** mục Biến chứng (tr.8) chia "dưới 1 tuổi / 1–2 tuổi / trên 2 tuổi"; mục Phân độ (tr.9) chia "dưới 12 tháng / 12 đến < 24 tháng / ≥ 24 tháng". Trẻ đúng 2 tuổi rơi vào hai nhóm khác nhau.
7. **Độ 4, tụt HA:** "< 70 mmHg (trẻ < 12 tháng), < 80 mmHg (trẻ > 12 tháng)": trẻ đúng 12 tháng không thuộc nhóm nào.
8. **Ngưỡng Milrinone** (≥ 110 / ≥ 115 / ≥ 120 mmHg) khác ngưỡng HA của tiêu chuẩn độ 3 (≥ 100 / ≥ 110 / ≥ 115 mmHg). Đây có thể là chủ ý của văn bản; thẻ giữ nguyên hai bộ ngưỡng.
9. **Paracetamol độ 2a:** văn bản dẫn "điều trị như độ 1" (mỗi 4 - 6 giờ); Phụ lục 1 ghi "mỗi 6 giờ".
10. **Tái khám độ 1:** văn bản "mỗi 1 - 2 ngày trong 7-10 ngày đầu"; Phụ lục 3 "mỗi ngày đến N8"; dấu hiệu tái khám ngay: văn bản "sốt trên 39°C hoặc kéo dài trên 48 giờ", Phụ lục 3 "≥ 39°C hoặc kéo dài ≥ 48 giờ".
11. **Theo dõi độ 2b nhóm 1:** văn bản "mỗi 1-3 giờ trong 6 giờ đầu" cho cả độ 2b; Phụ lục 3 xếp 2b nhóm 1 cùng độ 2a "6-12 giờ"; Phụ lục 1 ghi 2b nhóm 1 "1-3 giờ".
12. **Theo dõi độ 4:** văn bản "mỗi 15-30 phút đến khi ổn định, sau đó mỗi giờ trong 6 giờ đầu"; Phụ lục 1 "mỗi 15-30 phút trong 2 giờ đầu".
13. Chính tả bản in: "Glassgow" (Glasgow), "bệnh phần" (bệnh phẩm), "toan kiểm" (toan kiềm), "Tay chân miệng độ IV" (độ 4), "IMMUNOLOBULINE".

## Kiểm tra

```sh
soffice --headless --convert-to pdf quyet-dinh-292.docx
python3 -I build/kiem_tra_benh.py benh/tay-chan-mieng-byt-2024/the.json "TCM=quyet-dinh-292.pdf"
```

Lần chạy gần nhất: Đạt, 87 thẻ, mọi con số khớp trang nguồn (7 thẻ phụ lục đối chiếu bằng mắt).

## Đánh giá ca và Máy tính liều

| File | Nội dung |
|---|---|
| `dau_hieu.json` | 86 ô nhập (Có / Không / Chưa khai thác, hoặc số đo), mỗi ô trỏ về thẻ nguồn. |
| `quy_tac.json` | 165 dòng quy tắc. Mọi ngưỡng số và mốc tháng tuổi đều có trong chữ thẻ nguồn (máy kiểm). |
| `danh_gia.json` | 11 bảng: **Phân độ lâm sàng** (độ 4 → 3 → 2b nhóm 2 → 2b nhóm 1 → 2a → 1, theo PD-03 đến PD-08); **Yếu tố nguy cơ ở trẻ độ 2a** (DT-12); **Chỉ định đặt nội khí quản** (HS-02); **Chỉ định lọc máu liên tục** (HS-12); **Chỉ định ECMO** (HS-24); **Xuất viện** biến chứng nặng (XV-02) và độ 1, 2a (XV-03); **Phân tuyến** (PT-02 đến PT-05); **Điều chỉnh Milrinone** (HS-05 đến HS-07); **Chống sốc độ 4** (HS-17 đến HS-21); **Mục tiêu sau hồi sức sốc** (HS-20). Mỗi kết luận kèm danh sách thẻ xử trí. |
| `lieu.json` | 12 mục Máy tính liều: Paracetamol uống và truyền, Ibuprofen, Phenobarbital uống và truyền, Immunoglobulin, Methyl prednisolone, cắt cơn co giật, an thần đặt nội khí quản, test dịch truyền (tính theo cân nặng); thuốc vận mạch và cân nặng hiệu chỉnh (hiện chữ thẻ). |
| `ca_kiem_thu.json` | 174 ca: phân độ 50, yếu tố nguy cơ 9, nội khí quản 8, lọc máu 9, ECMO 9, xuất viện 9, phân tuyến 14, Milrinone 11, chống sốc 8, mục tiêu hồi sức 7, liều 40. `sh build/dung.sh` chạy lại tất cả; hiện đạt 174/174. |

Nguyên tắc: ô chưa khai thác không tính là Không. Độ nặng hơn còn thiếu dữ liệu thì kết luận độ nhẹ hơn kèm cảnh báo "chưa loại trừ". Chưa trả lời "đã chẩn đoán tay chân miệng" thì không phân độ.

Giả định của người soạn, chờ bác sĩ xác minh:

1. **Độ 2a, mục sốt:** câu "Sốt trên 39°C hay sốt trên 2 ngày kèm nôn ói nhiều, lừ đừ, khó ngủ, quấy khóc vô cớ" được hiểu là (sốt trên 39°C **hoặc** sốt trên 2 ngày) **và** có ít nhất 1 triệu chứng kèm. Phụ lục 1 đảo thứ tự hai vế sốt nên em chọn cách hiểu chung cho cả hai bản in. Hệ quả: sốt 39,5°C mà không có triệu chứng kèm thì không xếp 2a.
2. **Mạch khi trẻ sốt:** ô mạch là "mạch khi trẻ không sốt". Trang không tự quy đổi theo quy tắc 10 nhịp mỗi 1°C, chỉ chép quy tắc đó vào ghi chú ô.
3. **Ngưỡng dùng chữ văn bản chính**, không dùng Phụ lục 1 khi hai bản khác nhau (sốt "trên 39°C", HA "≥").
4. **Trẻ đúng 12 tháng, tụt HA:** bản in không nêu ngưỡng. Trang chỉ kết luận khi HA tâm thu dưới 70 (tụt theo cả hai ngưỡng) hoặc từ 80 trở lên; từ 70 đến 79 thì báo chưa loại trừ độ 4.
5. **Không có phát ban, loét miệng và không có dấu hiệu độ 2–4:** trang không tự xếp độ 1, chỉ đưa về thẻ thể không điển hình (NB-06).
6. **Ghép thẻ xử trí theo từng độ** là sắp xếp của người soạn.
7. **Liều:** chỉ nhân theo cân nặng, không cắt theo tổng liều tối đa mỗi ngày (40 mg/kg/ngày, 60 mg/kg/ngày); tổng liều tối đa hiện bằng chữ thẻ. Không tự dùng cân nặng hiệu chỉnh; bảng Phụ lục 2 hiện để người dùng tự tra.
8. **Đặt nội khí quản (HS-02):** mỗi biểu hiện trong mục “rối loạn thần kinh thực vật nặng: SpO₂ dao động, da xanh tái, vã mồ hôi, mạch nhanh > 180” được tính riêng là đủ (một ô cho ba biểu hiện đầu, một ô số cho mạch).
9. **ECMO (HS-24):** câu “thất bại sau 6-12 giờ với lọc máu; huyết động chưa ổn định, VIS > 50, EF < 30%…” được hiểu là thất bại với lọc máu **và** có ít nhất 1 chỉ số trong danh sách; rối loạn nhịp ảnh hưởng huyết động là tiêu chuẩn riêng.
10. **Lọc máu, ECMO:** xét các trường hợp “không chỉ định” trước tiêu chuẩn chỉ định.
11. **Phân tuyến:** người dùng chọn đúng một tuyến đang khám. Không chọn tuyến nào trong ba tuyến xã, huyện, tỉnh thì trang coi là tuyến cuối (PT-05), điều trị tại chỗ. Trẻ độ 1 đúng 12 tháng ở trạm y tế xã không phải chuyển (bản in: "trẻ dưới 12 tháng").
12. **Milrinone:** "huyết áp ổn định (HA tâm thu 100 - 110 mmHg) trong 12-24 giờ" được tính từ 12 giờ trở lên. Xét theo thứ tự: ngưng ngay (HS-07), xem xét ngưng khi ổn định ít nhất 6 giờ ở liều tối thiểu, giảm dần liều (chỉ khi chưa ở liều tối thiểu).
13. **Chống sốc độ 4:** phù phổi xét trước mọi bước khác. Chưa test dịch thì bước tiếp là test dịch (HS-19).
14. **Mục tiêu hồi sức:** bản in "HATB ≥ 50 - 65 mmHg"; trang dùng mốc 50.

Bộ máy quy tắc có thêm mốc tuổi `thang_tren` (lớn hơn, không gồm bằng), dùng cho "trẻ > 12 tháng".

## Dùng chung với các bệnh khác

- `lieu.json`: mỗi mục gắn mã thuốc thư viện (`thuoc`); mục tiêm truyền ghi `duong` (chép từ thẻ) để chỉ so với mục cùng đường dùng. Đơn vị liều theo cân nặng ghi theo kg (`mg/kg/lần`), kết quả ghi ở `don_vi_kq`. Thêm mục `L-ASPIRIN` kiểu `khong_dung`, câu "Không dùng Aspirin" chép từ DT-10.
- `nguong.json`: 13 mục ngưỡng (tụt HA PD-08, ngưng Milrinone HS-07, HA tăng PD-07, hiệu áp, mạch nhanh theo độ, thở nhanh khi đặt NKQ, mốc sốt, bảng cân nặng hiệu chỉnh XV-08) cho trang Ngưỡng theo tuổi. Bản in PD-08 để trống mốc đúng 12 tháng; trang báo "không dòng nào khớp", không tự chọn.

## Ca kiểm thử còn thiếu

Mọi bảng đều đã có đủ bốn loại ca (điển hình, ngưỡng biên, thiếu dữ liệu, ngoài phạm vi). Chưa có bảng riêng cho: hạ sốt tích cực (HS-08, HS-09), cài đặt máy thở theo tuổi (HS-16); hai phần này đang là thẻ và mục liều.
