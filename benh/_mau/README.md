# Mẫu bộ thẻ cho một bệnh mới

Thư mục này là **khuôn**. Trang không hiển thị thư mục bắt đầu bằng `_`.

## Cách thêm một bệnh

1. Chép thư mục: `cp -r benh/_mau benh/<ma-benh>-<nguon>-<nam>` (vd `benh/copd-gold-2025`).
2. Sửa `the.json`: thay mọi chỗ `<...>` và `NHAN` bằng nội dung thật, xóa 2 thẻ ví dụ.
3. Kiểm tra: `python3 -I build/kiem_tra_benh.py benh/<thư-mục>/the.json đường/dẫn/nguồn.pdf`
4. Thêm vào `thu-vien/` những khái niệm mới mà bệnh này dùng (thuốc, xét nghiệm, triệu chứng…); khái niệm đã có thì dùng lại mã cũ.
5. Dựng trang: `sh build/dung.sh`
6. Mở `index.html?benh=<mã>#tong` để xem. Đẩy lên nhánh riêng, chủ dự án duyệt rồi mới đưa vào `main`.

Trong Claude Code, gõ `/them-benh` kèm file PDF để Claude làm các bước trên theo đúng quy trình.

## Các mục trong `the.json`

| Mục | Ý nghĩa |
|---|---|
| `_nguon` | Tài liệu gốc: tên, tổ chức, phiên bản, quy ước trang, nơi tải toàn văn, lưu ý giới hạn. |
| `benh` | `ma` (mã ngắn không dấu, dùng trong link `?benh=<ma>`), `ten`, `pham_vi`. |
| `cau_hinh` | Tiêu đề trang, nhãn nguồn, nhóm đối tượng, quy tắc tự chọn nhóm theo tuổi (**mỗi mốc tuổi phải ghi nguồn**), chân trang. |
| `buoc` | Các bước học, mỗi bước có tên và tóm tắt ngắn. |
| `the` | Thẻ NẾU → THÌ theo khuôn `schema/cdu.schema.json`. Mỗi thẻ có `module` (01–12, xem `schema/module.json`), `trang` (dạng `tr.12`, là trang PDF), `doi_tuong` (Tất cả hoặc một nhóm trong `nhom_doi_tuong`), `trang_thai` (luôn bắt đầu là `Nháp chờ duyệt`). |
| `doi_chieu_mat` | Chỉ điền khi con số nằm trong hình, máy không đọc được chữ: ghi hình, trang và con số đã đối chiếu bằng mắt. |

Các mục thêm tùy bệnh (ví dụ `lieu_ics` của hen) cần sửa thêm giao diện mới hiện được.

## Quy tắc nội dung

- Phân tích tài liệu theo 12 module lâm sàng, không tóm tắt tuần tự theo chương. Module nào nguồn không nêu thì để trống, không tự bổ sung.
- Chép sát tài liệu, chỉ rút gọn câu. Không thêm ngưỡng, thuốc, liều ngoài tài liệu.
- Mỗi thẻ ghi đúng trang PDF (không dùng số in ở chân trang).
- Không đưa file PDF nguồn lên repo.
- Trạng thái `Đã thẩm định` chỉ do `build/ap_duyet.py` ghi từ file duyệt của bác sĩ, không sửa tay.
