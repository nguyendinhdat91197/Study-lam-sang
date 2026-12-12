# Sốt xuất huyết Dengue (QĐ 3848/QĐ-BYT)

`nguon/` là **dữ liệu gốc**, chuyển từ bảng Google Sheets ngày 12/12/2026 (khớp từng ô với bản đang đăng lúc chuyển). Từ nay sửa nội dung Dengue ở đây, không sửa trên Google Sheets nữa.

| File trong `nguon/` | Nội dung |
|---|---|
| `the.json` | 72 thẻ NẾU → THÌ |
| `buoc.json`, `gioi_thieu.json`, `quyet_dinh.json`, `nguon.json` | Các bước, phần giới thiệu, quyết định đã chốt, nguồn |
| `thuoc.json`, `dich_uong.json`, `dich_truyen.json`, `dich_truyen_so.json`, `cong_thuc.json` | Dữ liệu cho Máy tính liều và dịch |
| `Symptoms.json`, `Examination.json`, `Investigations.json`, `Decision_Rules.json` | Dấu hiệu và quy tắc phân độ cho Khám theo ca |
| `Test_Cases.json` | 36 ca kiểm thử |
| `Clinical_Cases.json`, `Case_Steps.json` | Ca mô phỏng |
| `so_sanh.json` | Bảng so sánh với nguồn khác; giữ làm tư liệu, **không** đưa lên trang |
| `_meta.json` | Nguồn gốc và thứ tự tab |

Sau khi sửa: `sh build/dung.sh`. Bước kiểm tra dừng lại nếu có lỗi (mã thẻ trùng, ngưỡng số không có trong chữ thẻ nguồn, thẻ liên quan không tồn tại, thẻ sai khuôn…).
