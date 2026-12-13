# Thẻ lâm sàng tăng huyết áp (AHA/ACC 2025)

Bộ thẻ NẾU → THÌ soạn từ **2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults** (J Am Coll Cardiol. 2025;86(18):1567-1678, doi 10.1016/j.jacc.2025.05.007). Toàn văn: acc.org, professional.heart.org.

> **Trạng thái: Nháp chờ duyệt.** Chưa được thẩm định chuyên môn. Xem trên trang tại `?benh=tha#tong`; bác sĩ duyệt tại `?benh=tha#duyet`. File PDF nguồn không nằm trong repo (tài liệu có bản quyền).

> Nguồn là bản tiếng Anh; chữ thẻ là **bản dịch tóm tắt của người soạn**, chưa đối chiếu với hướng dẫn của Bộ Y tế Việt Nam. Ngưỡng và quy trình theo bối cảnh Hoa Kỳ (vd thang nguy cơ PREVENT).

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 8 bước, 147 thẻ. |
| `the.csv` | Cùng 147 thẻ, mở được bằng Excel. Xuất lại tự động từ `the.json`, không sửa tay. |

| Bước | Mã | Số thẻ |
|---|---|---|
| 1. Phân loại, đo HA, chẩn đoán | DO | 19 |
| 2. THA thứ phát | TP | 22 |
| 3. Thay đổi lối sống | LS | 11 |
| 4. Ngưỡng điều trị, thuốc, mục tiêu, kế hoạch chăm sóc | DT | 27 |
| 5. Thuốc và liều (Bảng 13) | TH | 7 |
| 6. Bệnh đồng mắc | BD | 24 |
| 7. Thai kỳ, THA kháng trị và triệt đốt thần kinh thận, hạ HA tư thế, phẫu thuật | DB | 26 |
| 8. Cấp cứu THA | CC | 11 |

Đủ 108 khuyến cáo có mức COR/LOE của guideline; mức khuyến cáo ghi cuối chữ THÌ, dạng "(COR 1, LOE A)". Thêm thẻ từ Bảng 4, 6, 7, 9, 10, 12, 13, 20–27 và Hình 3, 4, 7.

## Độ phủ 12 module

| Module | Số thẻ | Ghi chú |
|---|---|---|
| 01 Nhận diện bệnh | 2 | |
| 02 Sàng lọc nguy hiểm | 5 | Cấp cứu THA, đột quỵ cấp có hạ HA, THA nặng khi có thai |
| 03 Khai thác bệnh sử | 0 | Guideline không có mục khai thác bệnh sử riêng; các câu hỏi gợi ý THA thứ phát đã nằm ở module 05 |
| 04 Khám lâm sàng | 4 | |
| 05 Chẩn đoán phân biệt | 15 | THA thứ phát (Bảng 10), THA kháng trị |
| 06 Cận lâm sàng | 5 | |
| 07 Chẩn đoán | 9 | Phân loại HA, đối chiếu HA ngoài phòng khám, tiền sản giật, THA kháng trị |
| 08 Phân tầng | 7 | Nguy cơ PREVENT, chọn người làm RDN, trước phẫu thuật |
| 09 Điều trị | 69 | |
| 10 Thuốc và tính liều | 15 | |
| 11 Theo dõi và đánh giá lại | 16 | |
| 12 Kết thúc đợt điều trị | 0 | Guideline về bệnh mạn tính ngoại trú, không có tiêu chuẩn kết thúc đợt hay xuất viện |

## Quy ước

- `[AHA tr.X]` là **trang PDF X** của file 112 trang. Số in ở đầu trang là số trang tạp chí, bằng X + 1566. Nội dung ở tr.4–79, sau đó là tài liệu tham khảo.
- Số thập phân viết kiểu Việt (7,5%). Bộ kiểm tra chấp nhận dấu phẩy và dấu chấm đổi chỗ khi so với bản tiếng Anh (7.5).
- Vài khoảng số bị ngắt dòng trong lớp chữ của PDF (vd "80-/89") nên thẻ viết "80 đến 89".
- `doi_chieu_mat` (đối chiếu bằng mắt) ở 3 thẻ có số nằm trong hình ảnh: DO-05 (Hình 3, tr.16), DO-10 (Hình 4, tr.18), DT-09 (Hình 7, tr.63).
- `loai` "Tiêu chuẩn" chỉ gắn ở thẻ định nghĩa rõ trong nguồn: DO-02, DO-19, DB-06, DB-09, DB-10. Các thẻ khác để trống.
- Không đặt mốc tuổi bằng số vì guideline không nêu; `cau_hinh.quy_tac_tuoi` để trống.

## Điểm cần bác sĩ xem

1. **DT-11, DT-12 (tr.42):** ô khuyến cáo in "SBP ≥140 **and** DBP ≥90" và "SBP 130-139 **and** DBP 80-89", trong khi Bảng 4 phân loại dùng "**or**". Thẻ giữ đúng chữ bản in và ghi "(bản in ghi: …)".
2. Bảng 13 mới đưa một phần (nhóm thuốc hàng đầu, MRA, ghi chú chẹn beta và clonidine). Liều chẹn beta và liều các thuốc thay thế khác chưa đưa vào.
3. Guideline không đưa khuyến cáo HA cho bệnh mạch vành mạn, suy tim, rung nhĩ, bệnh van tim, bệnh động mạch chủ, bệnh động mạch ngoại biên (tr.8); bộ thẻ cũng không có phần này.
4. PREVENT là thang nguy cơ xây dựng trên dân số Hoa Kỳ.
5. Toàn bộ chữ thẻ là bản dịch; cần bác sĩ rà thuật ngữ.

## Kiểm tra

```sh
python3 -I build/kiem_tra_benh.py benh/tha-aha-2025/the.json "AHA=đường/dẫn/guideline.pdf"
```

Lần chạy gần nhất: Đạt, 147 thẻ, mọi con số khớp trang nguồn.

## Ca kiểm thử còn thiếu

Bộ này chưa có `danh_gia.json` (Đánh giá ca), `lieu.json` hay `ca_kiem_thu.json`. Khi làm, cần đủ các ca:

- **Điển hình:** THA độ 1 nguy cơ thấp; THA độ 1 kèm đái tháo đường hoặc bệnh thận mạn; THA độ 2.
- **Ngưỡng biên:** HA đúng 120/80, 130/80, 140/90; PREVENT đúng 7,5%.
- **Cấp cứu:** HA > 180 và/hoặc > 120 mm Hg có và không có tổn thương cơ quan đích; tiền sản giật nặng.
- **Bệnh đồng mắc:** bệnh thận mạn có albumin niệu; đái tháo đường; đột quỵ cấp; người cao tuổi.
- **Thiếu dữ liệu:** chỉ có một lần đo; chưa có HA ngoài phòng khám; chưa có PREVENT.
- **Ngoài phạm vi:** trẻ em; suy tim, bệnh van tim, rung nhĩ (guideline không đưa khuyến cáo HA).
