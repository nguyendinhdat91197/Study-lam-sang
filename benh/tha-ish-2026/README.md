# Thẻ lâm sàng tăng huyết áp (ISH 2026)

Bộ thẻ NẾU → THÌ soạn từ **2026 International Society of Hypertension Global Hypertension Practice Guidelines** (J Hypertens 2026;44:2157–2188, doi 10.1097/HJH.0000000000004451). Toàn văn và ứng dụng ISH OnTheGo: ish-world.com.

> **Trạng thái: Nháp chờ duyệt.** Chưa được thẩm định chuyên môn. Xem tại `?benh=ish#tong`; bác sĩ duyệt tại `?benh=ish#duyet`. File PDF nguồn không nằm trong repo.

> Nguồn là bản tiếng Anh; chữ thẻ là **bản dịch tóm tắt của người soạn**, chưa đối chiếu với hướng dẫn của Bộ Y tế Việt Nam.

## Vì sao tách riêng với bộ THA AHA/ACC 2025

Hai guideline khác nhau ở ngưỡng, mục tiêu và cách chia mức khuyến cáo (ISH chia Essential/Optimal theo nguồn lực; AHA dùng COR/LOE và thang PREVENT). Gộp chữ sẽ làm mất nguồn của từng câu. Nguyên tắc của dự án: **gộp chỗ tra cứu, không gộp nội dung**. Vì vậy ISH là bộ riêng (`?benh=ish`), AHA giữ nguyên (`?benh=tha`).

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 6 bước, 89 thẻ. |
| `the.csv` | Cùng 89 thẻ, mở bằng Excel. Xuất tự động từ `the.json`. |

| Bước | Mã | Số thẻ |
|---|---|---|
| 1. Định nghĩa, đo HA, chẩn đoán (phần 2–3, Bảng 3–7, Hình 1) | DO | 23 |
| 2. Đánh giá lâm sàng, nguy cơ, tổn thương cơ quan (phần 4–6, Bảng 8, Hình 4) | DG | 11 |
| 3. Lối sống, khởi trị, mục tiêu, thuốc (phần 7, 11; Hình 5–8, Bảng 9, 10, 16) | DT | 19 |
| 4. Bệnh đồng mắc (phần 8) | BD | 10 |
| 5. Kháng trị, thứ phát, thuốc gây THA, trẻ em, thai kỳ, nhiệt độ, dân tộc (phần 9–10, Bảng 11–14) | DB | 18 |
| 6. Cấp cứu THA (mục 9.6, Bảng 15) | CC | 8 |

Nhãn Essential/Optimal ghi trong chữ thẻ khi nguồn ghi rõ (Hình 6–8, Bảng 5, 7, mục 7.3–7.4, 9.5, 9.6).

## Độ phủ 12 module

| Module | Số thẻ | Ghi chú |
|---|---|---|
| 01 Nhận diện bệnh | 2 | |
| 02 Sàng lọc nguy hiểm | 2 | Cấp cứu THA, THA nặng khi có thai |
| 03 Khai thác bệnh sử | 2 | |
| 04 Khám lâm sàng | 6 | Gồm quy trình đo HA |
| 05 Chẩn đoán phân biệt | 5 | THA thứ phát, OSA, HA cao không phải cấp cứu |
| 06 Cận lâm sàng | 14 | |
| 07 Chẩn đoán | 11 | |
| 08 Phân tầng | 4 | Bảng 8, Hình 4 |
| 09 Điều trị | 29 | |
| 10 Thuốc và tính liều | 5 | Guideline không có bảng liều từng thuốc |
| 11 Theo dõi | 9 | |
| 12 Kết thúc đợt điều trị | 0 | Bệnh mạn tính ngoại trú, guideline không có tiêu chuẩn kết thúc |

## Quy ước

- `[ISH tr.X]` là **trang PDF X** của file 32 trang. Số in ở chân trang là số trang tạp chí, bằng X + 2156. Nội dung ở tr.1–25.
- Lớp chữ PDF làm rơi ký hiệu ≥ (vd "Grade 2 hypertension 160"). Thẻ ghi ≥ theo ảnh trang.
- `doi_chieu_mat` ở 12 thẻ:
  - Số nằm trong hình ảnh: DO-03 (Hình 1), DO-13 (nhãn Bảng 5), DG-08 (Hình 4), DT-02, DT-03 (Hình 5), DT-07 (Hình 6), DT-09 (Hình 7), DT-11, DT-12, DT-13 (Hình 8).
  - Lớp chữ ngắt dòng giữa một cặp HA: DB-01 ("140/ 90", tr.17), CC-05 (">220/ 120", Bảng 15). Mọi số khác trong 2 thẻ này máy đã so khớp.
- Không đặt mốc tuổi trong `cau_hinh.quy_tac_tuoi`. Mốc có trong nguồn và ghi trong thẻ: trẻ < 16 tuổi dùng bách phân vị, ≥ 16 tuổi dùng ngưỡng người lớn (DB-07); cá thể hóa ở người > 85 tuổi (DT-08).
- Nhóm đối tượng: Người lớn (79 thẻ), Trẻ em (3), Có thai (7).

## Điểm cần bác sĩ xem

1. **Khoảng HA khi có thai (tr.19):** bản in ghi "140–159/90–109" rồi ">160/110" (dấu > in rõ). HA đúng 160 hoặc 110 không thuộc mục nào. Thẻ DB-12, DB-13 giữ đúng bản in.
2. **Bảng 15 (tr.20):** mục tiêu tiền sản giật nặng ghi "<160 và tâm trương <105", khớp với mục 9.5.
3. Guideline không có bảng liều từng thuốc, nên bộ này không có Máy tính liều. Liều duy nhất có số: aspirin 100–150 mg, canxi khoảng 1 g/ngày (DB-16), spironolactone "liều thấp" không ghi số.
4. Hình 4 chỉ là ví dụ cho nam 60 tuổi; nguồn nói mức nguy cơ đổi theo tuổi và giới.
5. Hình 9 (lộ trình chăm sóc) và mục 12 (tóm tắt một trang) là ảnh tổng hợp, không tạo thẻ riêng vì nội dung đã có ở các thẻ khác.

## So với bộ AHA/ACC 2025 (để bác sĩ tham khảo, không gộp)

Cả hai cùng dùng ngưỡng 130/80 ở mức "Optimal" (ISH) và mục tiêu <130/80. ISH thêm mức Essential (<140/90) cho nơi ít nguồn lực, và dùng từ "Elevated BP" cho 130–139/80–89 (bộ thẻ AHA gọi khoảng này là THA độ 1, còn "HA tăng" là 120–129/<80).
