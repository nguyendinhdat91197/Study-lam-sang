# Thẻ lâm sàng nhiễm H. pylori ở trẻ em (ESPGHAN/NASPGHAN 2024)

Bộ thẻ NẾU → THÌ soạn từ **Updated joint ESPGHAN/NASPGHAN guidelines for management of Helicobacter pylori infection in children and adolescents (2023)**, J Pediatr Gastroenterol Nutr. 2024;79:758–785 (doi 10.1002/jpn3.12314).

> **Trạng thái: Nháp chờ duyệt.** Chưa được thẩm định chuyên môn. Xem tại `?benh=hp#tong`; bác sĩ duyệt tại `?benh=hp#duyet`. File PDF nguồn không nằm trong repo.

> Nguồn là bản tiếng Anh; chữ thẻ là **bản dịch tóm tắt của người soạn**, chưa đối chiếu với hướng dẫn của Bộ Y tế Việt Nam. Hướng dẫn viết cho Bắc Mỹ và châu Âu, nơi tỷ lệ nhiễm thấp [HP tr.2].

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 5 bước, 45 thẻ. |
| `the.csv` | Cùng 45 thẻ, mở bằng Excel. Xuất tự động từ `the.json`. |
| `lieu.json` | Máy tính liều: 5 thuốc tra bảng theo cân nặng (Bảng 5) và 1 mục hiện thẻ (tetracycline, bismuth subsalicylate). |
| `ca_kiem_thu.json` | 25 ca kiểm thử liều (mỗi thuốc: điển hình, 2 ngưỡng biên, thiếu dữ liệu, ngoài phạm vi). |

| Bước | Mã | Số thẻ |
|---|---|---|
| 1. Ai cần xét nghiệm H. pylori (khuyến cáo 1–9, Bảng 7) | CD | 14 |
| 2. Phương pháp chẩn đoán (khuyến cáo 10–13, 15, 16) | XN | 9 |
| 3. Chọn phác đồ (khuyến cáo 18–23, Bảng 4, Hình 1) | DT | 9 |
| 4. Liều theo cân nặng (Bảng 5) | LI | 7 |
| 5. Đánh giá kết quả và cứu vãn (khuyến cáo 14, 17, Bảng 6) | TD | 6 |

Đủ 23 khuyến cáo có GRADE (mức khuyến cáo và chất lượng bằng chứng ghi cuối chữ THÌ).

## Độ phủ 12 module

| Module | Số thẻ | Ghi chú |
|---|---|---|
| 01 Nhận diện bệnh | 2 | |
| 02 Sàng lọc nguy hiểm | 0 | Guideline không có mục dấu hiệu nguy hiểm hay cấp cứu |
| 03 Khai thác bệnh sử | 1 | Hỏi thuốc đã dùng 4 tuần trước xét nghiệm |
| 04 Khám lâm sàng | 0 | Guideline không nêu khám lâm sàng |
| 05 Chẩn đoán phân biệt | 6 | Các tình huống không xét nghiệm H. pylori |
| 06 Cận lâm sàng | 10 | |
| 07 Chẩn đoán | 2 | |
| 08 Phân tầng | 0 | Guideline không phân độ nặng |
| 09 Điều trị | 13 | |
| 10 Thuốc và tính liều | 7 | |
| 11 Theo dõi | 3 | |
| 12 Kết thúc | 1 | Sau thất bại 2 phác đồ |

## Quy ước

- `[HP tr.X]` là **trang PDF X** của file 28 trang. Số in ở đầu trang là số trang tạp chí, bằng X + 757.
- Không đặt mốc tuổi chung vì guideline không nêu. Các mốc có trong nguồn: 13C-UBT có thể dương tính giả ở trẻ dưới 6 tuổi; tetracycline cho trẻ > 8 tuổi; bismuth subsalicylate < 10 và > 10 tuổi.
- Viết tắt trong thẻ giữ như bản gốc (AMO, CLA, MET, TET, PPI, UBT, SAT, RUT, AST); ghi chú bước giải thích nghĩa.
- `loai` "Tiêu chuẩn" chỉ gắn ở CD-14 (Bảng 7), XN-03 (tiêu chuẩn xác nhận nhiễm), DT-02 (Bảng 4).

## Lỗi in và chỗ cần bác sĩ xem

1. **Bảng 5 có khoảng trống cân nặng.** Các dòng in là 15–24, 25–34, 35–49 và ">50" kg. Không có dòng cho < 15 kg; 50 kg đúng và khoảng 49–50 kg không thuộc dòng nào; cân nặng lẻ giữa 24 và 25, 34 và 35 kg cũng rơi ngoài. Máy tính liều báo "ngoài bảng", không tự chọn dòng.
2. Bảng 5 ghi liều PPI chung, không nói PPI cụ thể; chú thích nói các PPI không tương đương liều.
3. Bảng 6 (cứu vãn) theo ý kiến chuyên gia, không có GRADE.
4. Khuyến cáo 6b dùng chữ "weak" thay cho "conditional" như các khuyến cáo khác; thẻ giữ "yếu".

## Ca kiểm thử còn thiếu

Chưa có Đánh giá ca (bảng quyết định chọn phác đồ theo CLA-AST và dị ứng penicillin). Có thể làm sau khi bác sĩ duyệt thẻ.
