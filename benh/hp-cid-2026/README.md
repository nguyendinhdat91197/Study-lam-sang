# Thẻ lâm sàng nhiễm H. pylori ở người lớn (tổng quan CID/IDSA 2026)

Bộ thẻ NẾU → THÌ soạn từ **State-of-the-Art Review: H. pylori** (Linfield RY, Rojansky R, Hawkins MR, Goldenberg DE), Clinical Infectious Diseases, đăng trực tuyến 4/12/2026 (doi 10.1093/cid/ciag692). Tạp chí của Hội Bệnh truyền nhiễm Hoa Kỳ (IDSA).

> **Trạng thái: Nháp chờ duyệt.** Chưa được thẩm định chuyên môn. Xem tại `?benh=hpl#tong`; bác sĩ duyệt tại `?benh=hpl#duyet`. File PDF nguồn không nằm trong repo.

> **Đây là bài tổng quan, không phải guideline.** Không có mức khuyến cáo GRADE; nhiều câu là ý kiến nhóm tác giả ("chúng tôi khuyến cáo"). Bối cảnh Hoa Kỳ. Chữ thẻ là **bản dịch tóm tắt của người soạn**, chưa đối chiếu với hướng dẫn của Bộ Y tế Việt Nam.

## Quan hệ với bộ H. pylori trẻ em

Hệ thống đã có `benh/hp-espghan-2024/` (ESPGHAN/NASPGHAN 2024, trẻ em, `?benh=hp`). Hai tài liệu khác đối tượng và khác loại (guideline nhi có GRADE so với tổng quan người lớn), nên **tách thành hai bộ**, không gộp, không sửa bộ trẻ em (giống cách tách THA AHA/ACC và ISH).

Những điểm hai nguồn nói khác nhau (không phải bản mới thay bản cũ; mỗi điểm áp dụng cho đối tượng của nguồn đó):

| Nội dung | Trẻ em, ESPGHAN 2024 | Người lớn, CID 2026 |
|---|---|---|
| Phác đồ đầu tay | Chọn theo kháng sinh đồ clarithromycin; không dùng clarithromycin khi chưa có kháng sinh đồ [HP tr.19] | Theo kinh nghiệm: 4 thuốc có bismuth; làm kháng sinh đồ sau khi đã thất bại ít nhất 1 phác đồ đầu tay [CID tr.3] |
| Thời điểm test xác nhận diệt trừ | 6–8 tuần sau khi xong điều trị [HP tr.18] | Tối thiểu 4 tuần sau [CID tr.4] |
| Thời gian điều trị | Gợi ý 14 ngày (khuyến cáo 20); phác đồ 4 thuốc có bismuth 10–14 ngày [HP tr.21] | 14 ngày cho mọi phác đồ [CID tr.3] |
| Liều | Có bảng liều theo cân nặng (Bảng 5) | Không có bảng liều (chỉ nêu amoxicillin tới 6 g/ngày trong phác đồ 2 thuốc) |

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 6 bước, 43 thẻ. |
| `the.csv` | Cùng 43 thẻ, mở bằng Excel. Xuất tự động từ `the.json`. |

| Bước | Mã | Số thẻ |
|---|---|---|
| 1. Ai cần xét nghiệm hoặc tầm soát | CD | 9 |
| 2. Phương pháp xét nghiệm | XN | 4 |
| 3. Nguy cơ ung thư và thời điểm điều trị | NC | 6 |
| 4. Điều trị ban đầu (Bảng 1) | DT | 13 |
| 5. Xác nhận diệt trừ | TD | 3 |
| 6. Thất bại điều trị (Hình 2) | TB | 8 |

## Độ phủ 12 module

| Module | Số thẻ | Ghi chú |
|---|---|---|
| 01 Nhận diện bệnh | 5 | |
| 02 Sàng lọc nguy hiểm | 0 | Bài không có mục dấu hiệu nguy hiểm hay cấp cứu |
| 03 Khai thác bệnh sử | 3 | Thuốc đã dùng trước test, tiền sử kháng sinh, hút thuốc |
| 04 Khám lâm sàng | 0 | Bài không nêu khám lâm sàng |
| 05 Chẩn đoán phân biệt | 1 | Buồn nôn, triệu chứng kiểu ruột kích thích |
| 06 Cận lâm sàng | 7 | |
| 07 Chẩn đoán | 0 | Bài không nêu tiêu chuẩn chẩn đoán riêng, chỉ nêu phương pháp xét nghiệm (module 06) |
| 08 Phân tầng | 6 | Nhóm nguy cơ cần tầm soát (ACG, AGA), nguy cơ ung thư, tuổi điều trị |
| 09 Điều trị | 8 | |
| 10 Thuốc và tính liều | 6 | Không có liều cụ thể, nên chưa có máy tính liều |
| 11 Theo dõi | 5 | |
| 12 Kết thúc | 2 | Khi nào ngừng điều trị lại, giám sát bằng nội soi |

## Quy ước

- `[CID tr.X]` là **trang PDF X** của file 8 trang; số in ở chân trang trùng trang PDF.
- `loai` chỉ gắn ở chỗ chắc: "Thông tin" (CD-01, NC-01, NC-05, NC-06, TB-08), "Quy tắc bắt buộc" (TD-02, nguồn dùng chữ "must").
- Không đặt mốc tuổi chung vì bài không nêu. Mốc tuổi có trong nguồn: khó tiêu trên 60 tuổi thì nội soi [tr.2]; Taipei 20–40 tuổi, Mỹ 45 tuổi [tr.3]; ngần ngại điều trị nhiều đợt ở người trên 60 hoặc 70 tuổi [tr.6].
- Bỏ tên phòng xét nghiệm thương mại ở Mỹ (Quest, ARUP, Mayo Clinic, American Molecular Laboratories) và các ca minh họa; giữ nội dung về loại xét nghiệm.

## Chỗ cần bác sĩ xem

1. **TB-01** chép từ Hình 2 (ảnh, máy không đọc được chữ); đã đọc bằng mắt, không có con số.
2. **Hình 1** (bản đồ tỷ lệ kháng nguyên phát) không chép số vì là bản đồ màu; thẻ DT-03 chỉ nhắc tới hình.
3. **XN-03** ghi "IDSA không khuyến cáo xét nghiệm huyết thanh" đúng như câu của bài (bài dẫn hướng dẫn IDSA/ASM 2024).
4. Gán module do người soạn làm; CD-03 (khó tiêu > 60 tuổi nội soi) đặt ở 06, có thể xem là 08.

## Ca kiểm thử cần có (chưa làm, chờ giai đoạn C)

| Loại | Ca |
|---|---|
| Điển hình | Người lớn loét tá tràng, chưa điều trị, không dị ứng → 4 thuốc có bismuth 14 ngày, test xác nhận ≥ 4 tuần sau |
| Không điển hình | Buồn nôn, đau bụng lan tỏa, thay đổi đại tiện, không khó tiêu → không xét nghiệm |
| Nguy cơ cao | Khó tiêu, 65 tuổi → nội soi; người thân bậc 1 ung thư dạ dày → tầm soát |
| Bệnh đồng mắc | Dị ứng penicillin; đang dùng thuốc kéo dài QTc; đang bệnh cấp tính → hoãn điều trị |
| Thiếu dữ liệu | Không rõ tiền sử kháng sinh, không rõ vùng nhiễm |
| Thất bại | Thất bại 3 phác đồ → làm rõ tuân thủ, kháng sinh đồ, cân nhắc giám sát nội soi |
| Ngoài phạm vi | Trẻ em → chuyển sang bộ ESPGHAN 2024 |
