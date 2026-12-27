# Viêm gan vi rút B · Bộ Y tế 2026

[Bản PDF của Bộ Y tế, Quyết định 1740/QĐ-BYT ngày 16/06/2026](https://kcb.vn/upload/2005611/20260617/BYT__QD_ban_hanh_HDCDT_viem_gan_vi_rut_B_-_final_2_signed_8c1b5.pdf)

Mở `index.html?benh=hbv` để học 51 thẻ chọn lọc. Số trang tính từ trang đầu của tệp PDF 42 trang, bao gồm quyết định. Ví dụ, phụ lục 6 nằm ở trang PDF 41 (trang in 30).

## Cách học

- Với bệnh cảnh cấp, đọc CC-01 đến CC-03 trước khi xem xét nghiệm. XN-01 giải thích vì sao HBsAg âm tính trong giai đoạn cửa sổ chưa loại trừ bệnh.
- Với nhiễm mạn, xem mức xơ hóa trước khi áp dụng nhánh tải lượng và ALT. DT-03 đến DT-07 nêu các chỉ định khác nhau. Không áp dụng các ngưỡng này cho trẻ dưới 12 tuổi.
- Với thai phụ, tách dự phòng lây truyền (DT-08, DT-09), đánh giá điều trị lâu dài cho mẹ và dự phòng cho trẻ (DT-10).

Các thẻ đều là bản nháp học tập, chưa thẩm định. Không dùng để kê đơn, tự ngừng thuốc hoặc thay thế xử trí cấp cứu. Bộ thẻ không bao quát phác đồ nhi khoa, hiệu chỉnh liều theo thận, xử trí kháng thuốc hay toàn bộ tiêu chuẩn ngừng điều trị.

## Tra cứu theo module

| Module | Số thẻ | Trang PDF |
|---|---:|---|
| 1 Nhận diện và sàng lọc | 5 | 13, 14 |
| 2 Nhận diện nguy hiểm | 4 | 15, 16, 34 |
| 3 Khai thác bệnh sử | 3 | 14, 20 |
| 4 Khám lâm sàng | 4 | 16, 17 |
| 5 Chẩn đoán phân biệt | 2 | 15 |
| 6 Xét nghiệm | 5 | 15, 18, 20 |
| 7 Xác định chẩn đoán | 3 | 17, 18 |
| 8 Phân tầng xơ hóa gan | 2 | 19 |
| 9 Chỉ định điều trị và dự phòng | 10 | 15, 16, 19, 20, 41 |
| 10 Thuốc và an toàn | 3 | 15, 22, 41 |
| 11 Theo dõi | 5 | 16, 29, 31, 32 |
| 12 Hồi phục và quản lý lâu dài | 5 | 17, 22, 24, 31 |

## Kiểm tra từ thư mục gốc

Tải PDF ở trên, lưu ngoài repo và thay đường dẫn trong lệnh đầu. Cần có pdftotext.

```sh
python3 -I build/kiem_tra_benh.py benh/hbv-byt-2026/the.json /duong/dan/hbv.pdf
npm ci
npm run build
```

Bản dựng kiểm tra đủ 12 module và tám tình huống về nội dung thẻ đã nhúng. Kiểm tra số liệu chỉ xác nhận số xuất hiện trên trang dẫn nguồn. Khi duyệt cần đọc cả ngữ cảnh, dấu so sánh và điều kiện đi kèm.
