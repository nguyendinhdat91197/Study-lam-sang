# Hộp thư duyệt thẻ

Tab **Duyệt thẻ** trên trang gửi ý kiến của bác sĩ vào thư mục này (mỗi lần gửi là một file `.csv`).
GitHub Actions (`.github/workflows/ap-duyet.yml`) tự áp ý kiến vào bộ thẻ trong `benh/`, dựng lại trang, rồi:

- chuyển file đã áp sang `da-ap/`, kèm file `.txt` ghi kết quả (áp được bao nhiêu, thẻ nào bị bỏ qua và vì sao);
- chuyển file hỏng sang `loi/`, kèm lý do.

Không sửa tay các file ở đây. Xem lịch sử đầy đủ trong `benh/<bệnh>/lich_su_duyet.csv`.
