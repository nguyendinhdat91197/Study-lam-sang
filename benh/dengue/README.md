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

## Duyệt thẻ

Tab Duyệt thẻ của Dengue dùng chung luồng với các bệnh khác (xuất file hoặc gửi lên GitHub, `build/ap_duyet.py benh/dengue <file.csv> --ghi`).

- Cột `trang_thai` ("Đã chốt") là việc chốt nội dung của chủ dự án, không bị đổi khi bác sĩ duyệt.
- Đồng ý: ghi `tham_dinh_nguoi`, `tham_dinh_ngay`, `tham_dinh_ma` (dấu vân tay chữ thẻ lúc duyệt).
- Cần sửa hoặc Bỏ: ghi `duyet_y_kien` và `ghi_chu_duyet`; chữ thẻ giữ nguyên, chủ dự án quyết định sửa.
- Sửa chữ thẻ đã thẩm định thì lệnh dựng trang dừng, cho tới khi xóa dấu thẩm định và gửi duyệt lại.
- Lịch sử nằm ở `lich_su_duyet.csv` trong thư mục này.

## Dùng chung với các bệnh khác

- `nguon/thuoc.json` có cột `ma_thu_vien` (mã thuốc thư viện) để trang Tra theo thuốc đặt liều Dengue cạnh các bệnh khác. Chỉ dòng "Đã chốt" được đưa vào; nhóm trẻ em < 16 tuổi [BYT tr.41].
- `nguong.json` (ngoài `nguon/`): tụt HA nặng KH-08 (công thức 70 + 2 × tuổi), hiệu áp KH-07, mốc sốt DT-04, cân nặng hiệu chỉnh (bảng công thức). Kiểm bằng `build/kiem_so_sanh.py`.
