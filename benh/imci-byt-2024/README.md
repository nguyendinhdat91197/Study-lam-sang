# Thẻ xử trí lồng ghép chăm sóc trẻ bệnh (IMCI, Bộ Y tế)

Bộ thẻ NẾU → THÌ soạn từ hai tài liệu của Bộ Y tế:

| Ký hiệu | Tài liệu | Số thẻ | Nội dung lấy vào thẻ |
|---|---|---|---|
| `PĐ` | Phác đồ “Hướng dẫn xử trí lồng ghép các bệnh thường gặp ở trẻ em”, bản tháng 3 năm 2020 (Hướng dẫn triển khai dẫn chiếu là Quyết định 36/QĐ-K2ĐT ngày 05/3/2020) | 224 | Tiêu chuẩn phân loại, điều trị, liều thuốc, bù dịch, khám lại, tham vấn |
| `IMCI` | Hướng dẫn triển khai Xử trí lồng ghép chăm sóc trẻ bệnh, kèm Quyết định 2341/QĐ-BYT ngày 07/08/2024 | 82 | Quy trình, tên phân loại, việc cần làm theo bảng kiểm giám sát |

> **Trạng thái: Nháp chờ duyệt (306 thẻ).** Chưa được thẩm định chuyên môn. Xem tại `?benh=imci#tong`; bác sĩ duyệt tại `?benh=imci#duyet`. Hai file PDF nguồn không nằm trong repo.

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 12 bước, 306 thẻ. |
| `the.csv` | Cùng 306 thẻ, mở được bằng Excel. Xuất tự động từ `the.json`, không sửa tay. |
| `lieu.json` | 20 mục của Máy tính liều (`?benh=imci#lieu`). Mỗi mục trỏ về thẻ nguồn. |
| `dau_hieu.json`, `quy_tac.json`, `danh_gia.json` | Dấu hiệu, quy tắc và 17 bảng của tab Đánh giá ca (12 bảng trẻ 2 tháng–5 tuổi, 5 bảng trẻ dưới 2 tháng). |
| `ca_kiem_thu.json` | 231 ca kiểm thử (82 ca liều, 99 ca đánh giá trẻ 2 tháng–5 tuổi, 50 ca đánh giá trẻ dưới 2 tháng); chạy tự động mỗi lần dựng trang. |

| Bước | Mã thẻ | Số thẻ |
|---|---|---|
| 1. Quy trình chung và chọn phác đồ theo tuổi | QT | 7 |
| 2. Trẻ 0–2 tháng tuổi | SS, PSS | 79 |
| 3. Trẻ 2 tháng–5 tuổi: dấu hiệu nguy hiểm toàn thân | NH, PNH | 11 |
| 4. Ho hoặc khó thở | HO, PHO | 14 |
| 5. Tiêu chảy | TC, PTC | 21 |
| 6. Bù dịch: phác đồ A, B, C | PBD | 12 |
| 7. Sốt, sởi và sốt xuất huyết | SO, PSO | 52 |
| 8. Vấn đề ở tai và bệnh tay chân miệng | PTA, PTM | 16 |
| 9. Suy dinh dưỡng, thiếu máu và tiêm chủng | DD, PDD | 32 |
| 10. Thuốc và liều | PTH | 25 |
| 11. Khám lại | PKL | 23 |
| 12. Tham vấn cho bà mẹ | TV, PTV | 14 |

Mã hai chữ (QT, SS...) là thẻ từ Hướng dẫn triển khai. Mã ba chữ bắt đầu bằng P là thẻ từ cuốn Phác đồ. Mỗi ô phân loại của Phác đồ tách thành hai thẻ: dấu hiệu → phân loại (module 08) và phân loại → điều trị (module 09).

## Độ phủ 12 module

| Module | Số thẻ | Ghi chú |
|---|---|---|
| 01 Nhận diện bệnh | 3 | |
| 02 Sàng lọc nguy hiểm | 7 | |
| 03 Khai thác bệnh sử | 10 | |
| 04 Khám lâm sàng | 30 | |
| 05 Chẩn đoán phân biệt | 1 | Danh sách nguyên nhân gây sốt khác [PĐ tr.5] |
| 06 Cận lâm sàng | 1 | Xét nghiệm ký sinh trùng sốt rét [PĐ tr.4] |
| 07 Chẩn đoán | 0 | IMCI dùng phân loại theo dấu hiệu, không nêu chẩn đoán xác định |
| 08 Phân tầng | 58 | Tiêu chuẩn từng phân loại theo ô màu |
| 09 Điều trị | 114 | |
| 10 Thuốc và tính liều | 24 | Liều chép theo bảng tuổi/cân nặng của Phác đồ |
| 11 Theo dõi và đánh giá lại | 33 | |
| 12 Kết thúc đợt điều trị | 25 | Tham vấn, chăm sóc tại nhà, tiêm chủng |

## Quy ước

- `[PĐ tr.X]` là trang X của file PDF cuốn Phác đồ, trùng số in ở chân trang. Trang 35–40 là biểu đồ tăng trưởng, không soạn thẻ.
- `[IMCI tr.X]` là trang X của file PDF Hướng dẫn triển khai (bản quét). Số in ở đầu trang nhỏ hơn 3.
- So số tự động với cả hai file: `python3 -I build/kiem_tra_benh.py benh/imci-byt-2024/the.json IMCI=<file hướng dẫn> PĐ=<file phác đồ>`. Kết quả hiện tại: đạt 306 thẻ.
- Cột `doi_chieu_mat`: 18 thẻ máy không so được số, người soạn đã xem ảnh trang. Lý do chính: cuốn Phác đồ in ký hiệu ≥ bằng dấu > gạch chân, lớp chữ của PDF chỉ còn dấu >; trang 17 (phác đồ C) lớp chữ bị xáo trộn.
- Không đặt quy tắc tự chọn nhóm theo tuổi: mốc của nguồn tính bằng tháng và không nói rõ trẻ tròn 2 tháng thuộc nhóm nào. Người dùng tự chọn nhóm đối tượng.
- Cách xếp thẻ vào module và 12 bước là của người soạn.

## Chỗ hai tài liệu khác chữ (chép đúng từng tài liệu, chưa chọn bên nào)

| Nội dung | Hướng dẫn triển khai 2024 | Phác đồ 2020 |
|---|---|---|
| Khò khè ở trẻ viêm phổi hoặc ho, cảm lạnh | HO-04, HO-05: “xử trí khò khè trong 5 ngày” | PHO-07, PHO-09: thuốc giãn phế quản “trong 2 ngày” |
| Mất nước nặng | TC-03: bản in ghi “Nếu có phân loại bệnh nặng khác” ở cả hai dòng | PTC-03: có phân loại nặng khác thì chuyển gấp; **không có** thì bù dịch theo Phác đồ C |
| Tiêu chảy kéo dài | TC-07: “bổ sung kẽm và vitamin” | PTC-11: “viên đa vi chất (bao gồm cả kẽm) trong 14 ngày” |

## Điểm cần bác sĩ xem khi duyệt

- **PHO-04 [PĐ tr.2], Viêm phổi nặng hoặc bệnh rất nặng:** ô dấu hiệu trong bản in kết thúc bằng chữ “hoặc” mà không in dấu hiệu tiếp theo. Trên file PDF có chữ viết tay thêm “thở co lõm lồng ngực”. Thẻ chỉ chép phần in.
- **PTV-09 [PĐ tr.25]:** mục trẻ có khả năng đang mắc sởi in “Thở thanh”, có thể là lỗi in của “thở nhanh”. Thẻ chép đúng bản in và ghi chú.
- **PSS-37 [PĐ tr.29]:** dòng lưu ý ghi phân loại “BỆNH RẤT NẶNG”, trong khi phân loại của trẻ 0–2 tháng ở tr.26 tên là “BỆNH NẶNG”.
- **PSO-32 [PĐ tr.5]:** bản in ghi “38.5” (dấu chấm).
- **Bảng kháng sinh lỵ, tả [PĐ tr.9]:** bảng Cotrimoxazole/Ciprofloxacin không ghi hàm lượng viên.
- **Bảng RUTF/HEBI [PĐ tr.12]:** dòng “3,5 – < 5,0 kg: 130 g/ngày” chép đúng bản in, cần xem lại.
- **Quinin [PĐ tr.15]:** bản in ghi “QUININ HYCHLOHYDRA 500 mg … 30 mg/kg/lần”, chép đúng bản in, cần xem lại.
- **Trang 17 (Phác đồ C, bù dịch sốc sốt xuất huyết):** lớp chữ của PDF bị xáo trộn, toàn bộ thẻ PBD-07 đến PBD-12 chép theo ảnh trang.
- Thẻ cũ có đuôi “(tiêu chuẩn xếp vào từng phân loại: xem cuốn Phác đồ)”: nay đã nối sang thẻ tiêu chuẩn tương ứng ở mục thẻ liên quan.

## Dùng chung với các bệnh khác

- `lieu.json`: Paracetamol, ORS, Salbutamol gắn mã thuốc thư viện (`thuoc`) cho trang Tra theo thuốc.
- `nguong.json`: thở nhanh (PSS-02, PHO-02), mạch nhanh (PSO-26), mốc sốt (PSS-02, PSO-01, PTH-21) cho trang Ngưỡng theo tuổi.
- `danh_gia.json`: bảng TM (tay chân miệng) và SX (sốt xuất huyết) có `chi_tiet`: khi đã phân loại, hiện nút sang phân độ chi tiết của bộ Tay chân miệng hoặc bộ Dengue. Tuổi, cân nặng đi theo; dấu hiệu Có/Không không chép sang.

## Máy tính liều

Người dùng nhập **tuổi theo tháng** và **cân nặng**; trang tô dòng tương ứng của bảng in trong Phác đồ. Nguyên tắc:

- Chỉ tra bảng, không tự tính. Nhãn dòng, tên cột, từng ô và mọi mốc số trong `lieu.json` đều phải là chữ của thẻ nguồn; `kiem_tra_benh.py` kiểm điều này.
- Không nội suy, không ngoại suy: giá trị nằm ngoài mọi dòng thì báo “ngoài bảng”.
- Giữ đúng mốc như bản in. Ví dụ bảng Amoxicillin in “14 – < 19 kg” nên trẻ đúng 19 kg không thuộc dòng nào; bảng Salbutamol khí dung in “< 5 kg” và “> 5 kg” nên trẻ đúng 5 kg không thuộc dòng nào.
- Cân nặng và tuổi rơi vào hai dòng khác nhau: báo lệch, hiện cả hai dòng, không tự chọn. Riêng bảng ORS phác đồ B lấy theo cân nặng vì thẻ PBD-04 ghi “Chỉ dùng tuổi của trẻ khi không biết cân nặng”.
- Tuổi từ 5 tuổi trở lên: báo ngoài phạm vi IMCI [IMCI tr.4].
- Gentamycin trẻ 0–2 tháng: bảng chia theo ngày tuổi (< 7 ngày, ≥ 7 ngày); trang hiện cả hai cột, không tự chọn.
- Hai mục tính theo kg (số có trong thẻ): Paracetamol 10 - 15 mg/kg/lần (PTH-21) và ước tính ORS = cân nặng × 75 ml (PBD-04).

| Kiểu | Mục |
|---|---|
| Tra bảng | Amoxicillin, ORS phác đồ B, dịch uống thêm phác đồ A, kẽm, sắt, vitamin A, Salbutamol (khí dung, viên), Ampicillin + Gentamicin tiêm bắp, kháng sinh tả, DHA - PPQ, Chloroquin, Primaquin, Artesunat; trẻ 0–2 tháng: Ampixillin, Gentamycin, kháng sinh uống |
| Tính theo kg | Paracetamol; ước tính ORS phác đồ B |
| Chỉ hiện chữ thẻ | Chọn thuốc sốt rét, Mebendazole, phòng hạ đường huyết |

**Chưa đưa vào máy tính, chờ bác sĩ xác nhận bản in:** Quinin (PTH-25), bảng RUTF/HEBI (PDD-03, PDD-22), Cotrimoxazole và Ciprofloxacin cho lỵ (PTH-03, bảng không ghi hàm lượng viên).

## Đánh giá ca (trẻ 2 tháng–5 tuổi)

Tab Đánh giá ca có 12 bảng cho trẻ 2 tháng–5 tuổi, chép theo các ô phân loại của Phác đồ: dấu hiệu nguy hiểm toàn thân, ho hoặc khó thở, mất nước, tiêu chảy kéo dài, lỵ, sốt theo nguy cơ sốt rét, sởi, sốt xuất huyết Dengue, tai, tay chân miệng, suy dinh dưỡng, thiếu máu. Dữ liệu: `dau_hieu.json` (65 dấu hiệu), `quy_tac.json` (53 quy tắc), `danh_gia.json`, 99 ca kiểm thử trong `ca_kiem_thu.json`. Mọi kết quả là bản nháp để học, chưa được bác sĩ thẩm định.

Nguyên tắc:

- Ô Chưa khai thác không được tính là Không. Thiếu dấu hiệu thì báo "chưa đủ dữ liệu" hoặc kèm cảnh báo "chưa loại trừ mức nặng hơn".
- Một dấu hiệu nguy hiểm có mặt là báo ngay, không chờ các ô khác.
- Ngưỡng theo tuổi (nhịp thở PHO-02, mạch PSO-26, MUAC từ 6 tháng PDD-01): chưa nhập tuổi thì không kết luận.
- Bảng chỉ mở khi có triệu chứng chính (ho, tiêu chảy, sốt, vấn đề về tai). Chưa hỏi triệu chứng thì báo chưa hỏi.
- Trẻ dưới 2 tháng: 12 bảng này không dùng, dùng bảng S1–S5 (mục dưới). Trẻ từ 5 tuổi: ngoài phạm vi.
- Mỗi dấu hiệu chỉ nhập một lần; bảng sau lấy lại kết quả của bảng trước (ví dụ dấu hiệu nguy hiểm toàn thân dùng cho ho, sốt, sởi).

**Chỗ máy làm đúng theo chữ bản in, cần bác sĩ xem:**

| Bảng | Điểm cần xem |
|---|---|
| Ho hoặc khó thở | Ô VIÊM PHỔI NẶNG trong bản in bỏ dở sau chữ "hoặc" (PHO-04). Rút lõm lồng ngực chưa đưa vào quy tắc; trang có ghi chú ở mọi kết quả của bảng này. |
| Mất nước | Một dấu hiệu ở ô nặng và một dấu hiệu ở ô có mất nước: không ô nào đủ hai dấu hiệu, máy báo KHÔNG MẤT NƯỚC theo đúng chữ bản in. |
| Sốt, nguy cơ sốt rét | Có nguy cơ, xét nghiệm âm tính hoặc chưa có, có chảy nước mũi, không có nguyên nhân gây sốt khác: bản in không có ô, máy báo "không khớp ô nào". |
| Sốt xuất huyết | Phác đồ không nêu tiêu chí "có nguy cơ sốt xuất huyết"; người dùng tự chọn Có/Không. Mạch đúng 120 hoặc 160 chưa tính là mạch nhanh vì bản in ghi dấu ">". |
| Suy dinh dưỡng | MUAC đúng 125 mm thuộc cả hai ô của bản in; máy báo ô không suy dinh dưỡng kèm cảnh báo. Chỉ số cân nặng/chiều cao do người dùng tra biểu đồ rồi chọn, máy không tự tính. Ô "có phân loại bệnh nặng" do người dùng tự chọn. |
| Tay chân miệng | Dấu hiệu nặng chỉ xét khi có phỏng nước hoặc loét miệng, theo đúng thứ tự của PTM-01. |

## Đánh giá ca (trẻ dưới 2 tháng)

Năm bảng S1–S5 chép theo các ô phân loại trang 26–28 của Phác đồ: kiểm tra bệnh nặng, vàng da, nhiễm khuẩn tại chỗ, tiêu chảy (tình trạng mất nước), nuôi con bằng sữa mẹ và nhẹ cân. Thêm 28 dấu hiệu (mã `SS-`), 49 dòng quy tắc, 50 ca kiểm thử. Không thêm thẻ mới; mọi mức trỏ về thẻ PSS có sẵn. Mọi kết quả là bản nháp để học, chưa được bác sĩ thẩm định.

| Bảng | Mức (thẻ) | Khi nào dùng |
|---|---|---|
| S1. Bệnh nặng | BỆNH NẶNG (PSS-02) · CHƯA CÓ DẤU HIỆU BỆNH NẶNG (PSS-04) | Mọi trẻ dưới 2 tháng |
| S2. Vàng da | VÀNG DA NẶNG (PSS-07) · VÀNG DA (PSS-09) · KHÔNG VÀNG DA (PSS-11) | Mọi trẻ; trả lời không vàng da thì ra KHÔNG VÀNG DA |
| S3. Nhiễm khuẩn tại chỗ | NHIỄM KHUẨN NẶNG HOẶC BỆNH NẶNG (PSS-14) · NHIỄM KHUẨN TẠI CHỖ (PSS-16) · CHƯA CÓ DẤU HIỆU NHIỄM KHUẨN (PSS-18) | Mọi trẻ |
| S4. Mất nước | MẤT NƯỚC NẶNG (PSS-21) · CÓ MẤT NƯỚC (PSS-23) · KHÔNG MẤT NƯỚC (PSS-25) | Chỉ khi trẻ bị tiêu chảy |
| S5. Nuôi con bằng sữa mẹ, nhẹ cân | CÓ VẤN ĐỀ… HOẶC NHẸ CÂN (PSS-29) · KHÔNG CÓ VẤN ĐỀ… (PSS-31) | Chỉ khi S1–S4 không có ô đỏ (PSS-27) |

Nguyên tắc (đã được chủ dự án duyệt):

- Bảng S1–S5 chỉ dùng cho trẻ **dưới 2 tháng**; 12 bảng cũ giữ nguyên cho trẻ từ 2 tháng. **Chưa nhập tuổi thì S1–S5 không kết luận** (ngưỡng 60 nhịp/phút chỉ đúng cho lứa tuổi này).
- **Trẻ tròn 2 tháng:** bản in không nói rõ thuộc nhóm nào (QT-02). Trang dùng 12 bảng của trẻ 2 tháng–5 tuổi như trước, và hiện dòng nhắc ở đầu tab để bác sĩ cân nhắc.
- Đã nhập tuổi thì tab chỉ hiện các bảng của đúng nhóm tuổi.
- Nhiệt độ: có số đo nách thì dùng số đo (≥ 37,5 °C sốt, ≤ 36,5 °C hạ thân nhiệt, PSS-02); chưa đo mới dùng hai ô "sờ thấy sốt", "sờ thấy hạ thân nhiệt" (PSS-01: "hoặc sờ xem có sốt hoặc hạ thân nhiệt không"). Bộ máy có thêm kiểu nhóm `UU_TIEN` cho việc này.
- S5 làm chặt: một bảng S1–S4 có ô đỏ thì S5 không áp dụng; ô đỏ còn thiếu dữ liệu thì S5 báo chưa đủ thông tin.
- Ô Chưa khai thác không tính là Không; ô đỏ có là báo ngay; mức nhẹ khi mức nặng còn thiếu dữ liệu thì kèm cảnh báo "chưa loại trừ".
- Dấu hiệu "chỉ cử động khi bị kích thích" nhập một lần ở S1, S4 dùng lại. Nhịp thở của trẻ dưới 2 tháng là ô riêng (`SS-NHIPTHO`), không dùng chung ô nhịp thở của bảng ho để tránh một ô hiện hai lần trên trang.
- Tiêm chủng (PSS-33) và vấn đề khác (PSS-34) không có phân loại trong bản in: chỉ hiện ở phần xử trí, không có quy tắc.

**Chỗ máy làm đúng theo chữ bản in, cần bác sĩ xem:**

| Bảng | Điểm cần xem |
|---|---|
| S4. Mất nước | Một dấu hiệu ở ô MẤT NƯỚC NẶNG và một dấu hiệu ở ô CÓ MẤT NƯỚC (ví dụ vật vã + nếp véo da mất rất chậm): không ô nào đủ hai dấu hiệu, máy báo KHÔNG MẤT NƯỚC kèm ghi chú. Máy không tự coi "mất rất chậm" là "mất chậm"; hai ô chọn riêng. |
| S4. Mất nước | Ô CÓ MẤT NƯỚC [PĐ tr.27] in "Nếu véo da mất chậm", đọc là "Nếp". |
| S2. Vàng da | Bản in ghi "trước 48 giờ tuổi" và "sau 48 giờ tuổi": vàng da xuất hiện đúng 48 giờ không thuộc ô nào, máy báo chưa đủ dữ liệu. |
| S2. Vàng da | Phần điều trị VÀNG DA ghi "nếu trẻ trên 14 ngày tuổi, chuyển đi bệnh viện": chỉ hiện chữ, máy không tính ngày tuổi. |
| S5. Nuôi con bằng sữa mẹ | Trẻ không được bú mẹ: cột dấu hiệu không có dòng riêng (chỉ phần điều trị nhắc tới). Chưa đưa vào quy tắc. |
| S5. Nuôi con bằng sữa mẹ | Ngậm bắt vú: bản in chỉ nói "phải có tất cả các dấu hiệu này nếu ngậm bắt vú tốt". Người dùng tự chọn ngậm bắt vú kém hay không, máy không tự suy từ 4 dấu hiệu. Nhẹ cân so với tuổi: người dùng tự tra biểu đồ. |
| S1, S3 | Tên phân loại ở PSS-37 là "BỆNH RẤT NẶNG", khác "BỆNH NẶNG" ở tr.26 (đã ghi ở trên). |
