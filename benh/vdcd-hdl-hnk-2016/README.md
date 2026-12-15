# Thẻ lâm sàng viêm da cơ địa (Hội Da liễu VN, Hội Nhi khoa VN 2016)

Bộ thẻ NẾU → THÌ soạn từ tài liệu **Kiểm soát bệnh viêm da cơ địa, dành cho nhân viên y tế**, do Hội Da liễu Việt Nam và Hội Nhi khoa Việt Nam biên soạn, NXB Y học 2016.

> **Trạng thái: Nháp chờ duyệt.** Chưa được thẩm định chuyên môn. Xem tại `?benh=vdcd#tong`; bác sĩ duyệt tại `?benh=vdcd#duyet`. File PDF nguồn không nằm trong repo.

> **Lưu ý về nguồn.** Đây là tài liệu hướng dẫn của hội chuyên ngành, không phải hướng dẫn của Bộ Y tế. Tài liệu được in với tài trợ của một công ty dược. Phụ lục giới thiệu sản phẩm thương mại (trang PDF 9) **không** được đưa vào thẻ, và thẻ không ghi tên biệt dược.

## Nội dung

| File | Nội dung |
|---|---|
| `the.json` | Gói dữ liệu: nguồn, 6 bước, 29 thẻ. |
| `the.csv` | Cùng 29 thẻ, mở bằng Excel. Xuất tự động từ `the.json`. |

Quy ước trang: `[VDCD tr.X]` là trang X của file PDF 10 trang. Mỗi trang PDF chứa 2 trang in: trang PDF X gồm trang in 2X−2 và 2X−1.

## Kiểm tra

File PDF là ảnh quét, không có lớp chữ, nên máy không so được số. **Cả 29 thẻ** đều đối chiếu bằng mắt với ảnh trang (`doi_chieu_mat`). Bác sĩ duyệt cần soát kỹ hơn bình thường.

## Điểm cần bác sĩ lưu ý khi duyệt

1. Bản in ghi "Hanifin và Raika (1980)" (tr.4, mục 5.1); tên đúng của tác giả là Rajka. Thẻ CD-01 giữ chữ "Raika" như bản in, các tiêu đề khác ghi Rajka.
2. Mức độ bệnh (nhẹ đến rất nặng, theo % diện tích da) và giai đoạn bệnh (cấp, bán cấp, mạn) là hai cách phân loại khác nhau. Mỗi cách có một thẻ riêng (PD-02 và PD-01).
3. Tài liệu không ghi liều theo cân nặng. Thẻ chỉ có nhóm thuốc, vùng bôi, số lần và thời gian đợt.
4. Tài liệu xuất bản năm 2016. Thuốc mới hơn (như thuốc sinh học, thuốc ức chế JAK) không có trong nguồn, nên không có trong thẻ.

## Độ phủ 12 module

| Module | Số thẻ |
|---|---|
| 01 Nhận diện bệnh | 6 |
| 02 Sàng lọc nguy hiểm | 0: tài liệu không có dấu hiệu cấp cứu (tiêu chí nhập viện nằm ở module 08) |
| 03 Khai thác bệnh sử | 0: không có mục riêng |
| 04 Khám lâm sàng | 0: không có mục riêng (dấu hiệu khám nằm trong mô tả lâm sàng) |
| 05 Chẩn đoán phân biệt | 1 |
| 06 Cận lâm sàng | 1 |
| 07 Chẩn đoán | 4 |
| 08 Phân tầng | 3 |
| 09 Điều trị | 1 |
| 10 Thuốc và tính liều | 10 |
| 11 Theo dõi | 0: tài liệu không nêu lịch theo dõi |
| 12 Kết thúc, phòng bệnh | 3 |

## Ca kiểm thử cần có (chưa làm)

Đếm tiêu chuẩn Hanifin–Rajka: đủ 3 chính và 3 phụ; đủ chính thiếu phụ; ngưỡng biên. Phân mức độ theo % diện tích da: 9%, 10%, 29%, 30%. Trẻ dưới 2 tuổi được gợi ý tacrolimus/pimecrolimus (phải chặn). Thiếu dữ liệu diện tích da.
