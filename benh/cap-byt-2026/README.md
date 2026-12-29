# Viêm phổi mắc phải cộng đồng ở người lớn

Bộ Y tế, *Hướng dẫn chẩn đoán và điều trị viêm phổi mắc phải cộng đồng ở người lớn*, Quyết định 2147/QĐ-BYT ngày 15/07/2026, thay thế Quyết định 4815/QĐ-BYT năm 2020. Trích dẫn theo trang tệp PDF 93 trang, tính cả quyết định. Bản PDF và liên kết lưu trữ cá nhân không được phân phối cùng trang web.

## Cách học

- Mở `?benh=cap#protocol` để xem tám bước. Ưu tiên dấu hiệu nguy hiểm và tiêu chuẩn ATS (trang 30–31) trước khi cân nhắc nơi điều trị. Một tiêu chuẩn chính hoặc ít nhất ba tiêu chuẩn phụ đáp ứng chỉ định hồi sức trong hướng dẫn.
- Mở **Thực hành CURB-65** để luyện tính từng điểm theo trang 28. Dùng urê máu theo mmol/L, phân biệt với BUN theo mg/dL trong ATS. Hai trị số huyết áp cùng bất thường chỉ tính một điểm. Ô trống không được tính thành âm tính. Phạm vi nhập tuổi 18–120 là giới hạn của bài tập.
- Mở `?benh=cap#mophong` để luyện ca sốt, ho đờm và đau ngực qua bảy mốc. Các số liệu bệnh nhân là giả định.
- Mở **So sánh theo tình huống** để xem thẻ về khó thở trong hen, COPD và viêm phổi. Các bệnh có thể đồng mắc.

## Phạm vi 49 thẻ

| Chủ đề | Trang PDF |
|---|---|
| Nhận diện, hỏi bệnh và khám | 11, 25, 28, 31, 34, 47 |
| Phân biệt, xét nghiệm và hình ảnh | 25–28, 31, 34, 58 |
| Phân tầng và hồi sức | 28–31 |
| Nguyên tắc điều trị và an toàn thuốc | 46–47, 57 |
| Đáp ứng, biến chứng và tái khám | 46, 55–59 |

Đây là nội dung học tập chọn lọc chưa thẩm định, không dùng cho trẻ em. Bài tính không tự chỉ định nhập viện hoặc cho về nhà. Bộ thẻ chưa bao quát phác đồ kháng sinh theo từng căn nguyên, liều và hiệu chỉnh theo chức năng thận. Cần đọc nguyên văn hướng dẫn và đối chiếu tình hình kháng thuốc địa phương trước khi áp dụng.

## Kiểm tra

Chạy từ thư mục gốc với bản PDF nguồn đã tải riêng và pdftotext.

```sh
python3 -I build/kiem_tra_benh.py benh/cap-byt-2026/the.json /duong/dan/cap.pdf
npm run build
```

Bước đối chiếu chỉ xác nhận con số xuất hiện trên trang dẫn nguồn. Kiểm thử CURB-65 kiểm tra dấu so sánh tại ngưỡng, dữ kiện thiếu, nhập sai và trường hợp cả hai trị số huyết áp cùng đạt.
