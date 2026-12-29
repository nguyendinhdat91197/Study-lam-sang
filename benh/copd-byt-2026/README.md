# Bệnh phổi tắc nghẽn mạn tính (COPD) · Bộ Y tế 2026

[Hướng dẫn chẩn đoán và điều trị bệnh phổi tắc nghẽn mạn tính, Quyết định 2131/QĐ-BYT ngày 14/07/2026](https://bvdkbaclieu.gov.vn/upload/1000079/20260807/804_Quyet-dinh-2131-QD-BYT_3a0b4fb756.pdf)

Mở `index.html?benh=copd` để học 55 thẻ. Các trích dẫn tính từ trang đầu của PDF 130 trang. Ví dụ, phân nhóm A, B, E nằm trên trang PDF 18, tức trang in 8.

## Cách dùng

- **Nghi mắc COPD.** ND-02 và ND-03 giúp sàng lọc. Đọc CD-01 cùng CD-03 để phân biệt tắc nghẽn sau giãn phế quản với chức năng hô hấp giảm nhưng tỷ số được bảo tồn.
- **Đã xác nhận COPD.** Đánh giá mức tắc nghẽn bằng PT-01 và PT-02. Dùng PT-03 đến PT-05 để đánh giá riêng triệu chứng và tiền sử đợt cấp. Chỉ một đợt cấp trung bình trong năm trước đã đủ xếp nhóm E, kể cả khi ít khó thở.
- **Điều trị duy trì.** DT-02 đến DT-04 dành cho người chưa điều trị duy trì. Với người đang dùng thuốc, đọc TD-01 và TD-02 trước khi cân nhắc thay đổi.
- **Đợt cấp.** Xem dấu hiệu nguy hiểm ở CC-01 đến CC-04 trước. Phân biệt mục tiêu oxy trong đợt cấp nội trú (DT-05) với nguồn khí dẫn máy phun khí dung (TH-04).

Các thẻ là bản nháp học tập chờ duyệt chuyên môn. Phạm vi chọn lọc chưa bao quát toàn bộ bệnh đồng mắc, dinh dưỡng, chăm sóc giảm nhẹ, liều thuốc và các phụ lục kỹ thuật. Không dùng làm phác đồ cấp cứu hay kê đơn độc lập.

## Tra cứu theo module

| Module | Số thẻ | Trang PDF |
|---|---:|---|
| 1 Nhận diện và sàng lọc | 4 | 11, 12, 30 |
| 2 Nhận diện nguy hiểm | 4 | 34, 42 |
| 3 Khai thác bệnh sử | 4 | 13, 17, 31 |
| 4 Khám hô hấp và tim mạch | 3 | 13, 31 |
| 5 Chẩn đoán phân biệt | 4 | 15, 16, 31 |
| 6 Thăm dò chức năng và xét nghiệm | 4 | 14, 15, 31 |
| 7 Xác định chẩn đoán | 5 | 14, 15, 32 |
| 8 Phân tầng GOLD và nhóm A, B, E | 6 | 16, 18 |
| 9 Điều trị ổn định và hỗ trợ đợt cấp | 7 | 19, 23, 41, 42, 60 |
| 10 Thuốc và an toàn | 4 | 23, 35, 36 |
| 11 Theo dõi và đánh giá lại | 5 | 24, 28, 29, 41, 42 |
| 12 Ra viện và tự quản lý | 5 | 42, 62 |

## Kiểm thử

Từ thư mục gốc, thay đường dẫn PDF bằng tệp đã tải về. Bước đối chiếu cần có pdftotext.

```sh
python3 -I build/kiem_tra_benh.py benh/copd-byt-2026/the.json /duong/dan/copd.pdf
npm ci
npm run build
```

Trình đối chiếu tìm số liệu trên trang trích dẫn. Bộ kiểm thử bản dựng kiểm tra đủ 12 module và 12 nội dung dễ nhầm trong các thẻ đã nhúng. Người duyệt cần kiểm tra thêm ngữ cảnh, điều kiện áp dụng và chống chỉ định trong bản gốc.
