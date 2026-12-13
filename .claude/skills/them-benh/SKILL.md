---
name: them-benh
description: Thêm một bệnh mới vào hệ thống thẻ lâm sàng (Clinical Operating System) từ file PDF hướng dẫn (guideline). Dùng khi người dùng đưa PDF hướng dẫn và muốn tạo bộ thẻ (Clinical Decision Unit) cho bệnh đó, hoặc gõ /them-benh.
---

# Thêm bệnh mới từ PDF hướng dẫn

Mục tiêu: biến guideline thành các đơn vị quyết định lâm sàng có nguồn, sắp theo quy trình thực hành (không tóm tắt tuần tự theo chương), dùng lại thư viện chung, đẩy lên nhánh riêng ở trạng thái chờ thẩm định.

Đọc trước: `docs/KIEN-TRUC.md`, `schema/cdu.schema.json`, `schema/module.json`, `benh/_mau/README.md`. Ví dụ hoàn chỉnh: `benh/hen-gina-2025/the.json`.

## Giới hạn tuyệt đối
- Không commit file PDF. Không thêm tiêu chuẩn, ngưỡng, thang điểm, xác suất, liều thuốc ngoài tài liệu.
- Không đặt mốc tuổi nếu nguồn không nêu; mốc nào cũng ghi trang.
- Không tự ghi `Đã thẩm định`. Trạng thái đó chỉ do `build/ap_duyet.py` ghi từ ý kiến bác sĩ.
- Module nào nguồn không nêu thì để trống và báo cáo, không tự viết cho đủ 12 module.
- Chỉ đưa vào `main` khi chủ dự án đồng ý.

## 12 bước

1. **Kiểm tra nguồn.** Tên, tổ chức, năm, phiên bản, phạm vi, đối tượng áp dụng; ghi vào `_nguon` và `benh`. Thiếu thông tin thì hỏi chủ dự án (file PDF, tên bệnh, phạm vi, giữ sát bản dịch hay rút gọn).
2. **Phân tích theo 12 module.** Trích chữ từng trang (`pdftotext -f N -l N -layout`, lưu ở thư mục nháp ngoài repo); trang có hình thì xem ảnh trang (`pdftoppm -png -r 80`). Lập bảng: module → các mục, bảng, hình, trang của nguồn. Ghi rõ module nào nguồn không nêu.
3. **Dùng lại thư viện.** Mở `thu-vien/chi_muc.json`: thuốc, xét nghiệm, triệu chứng, dấu hiệu nào đã có mã thì dùng lại; chỉ thêm khái niệm mới khi có thẻ dùng tới. Không đưa ngưỡng hay liều vào thư viện.
4. **Bản đồ kiến thức.** Lập 5–8 bước học theo trình tự lâm sàng (mỗi bước một tiền tố mã 2 chữ) và cấu hình bệnh (`cau_hinh`: nhóm đối tượng, quy tắc tuổi có nguồn).
5. **Trích Clinical Decision Unit.** Mỗi thẻ theo `schema/cdu.schema.json`:
   - `neu` (IF), `thi` (THEN) chép sát tài liệu, giữ nguyên số, đơn vị, ký hiệu ≥ ≤.
   - `tru_khi` (EXCEPT), `vi_sao` (BECAUSE), `theo_doi` (MONITOR), `buoc_tiep` (NEXT): chỉ điền khi nguồn nêu rõ.
   - `module` 01–12; `loai` (Định hướng / Tiêu chuẩn / Quy tắc bắt buộc / Thông tin) nếu phân biệt được chắc chắn từ câu chữ của nguồn, không chắc thì để trống.
   - `nguon` = `[NHÃN tr.X]`, `trang` = `tr.X` (X là trang PDF, không phải số in ở chân trang).
   - `trang_thai` = `Nháp chờ duyệt`.
   - Không nhầm mức độ bệnh, mức độ đợt cấp và mức độ kiểm soát: mỗi loại là thẻ riêng.
6. **Cây quyết định và luồng xử trí.** Nối thẻ bằng `the_lien_quan` / `buoc_tiep` theo trình tự: nhận diện → sàng lọc nguy hiểm → chẩn đoán → phân tầng → điều trị → theo dõi → kết thúc. Thẻ cấp cứu (module 02) không được phụ thuộc dữ liệu không thiết yếu.
7. **Liên kết triệu chứng, xét nghiệm, thuốc.** Chạy `python3 -I build/thu_vien.py`; xem chỉ mục có nối bệnh mới với các khái niệm chung không.
8. **Giao diện.** Bệnh mới tự có: Tổng quan (kèm bảng độ phủ 12 module), Học guideline, Kiểm tra, Ôn tập, Duyệt thẻ, Nguồn. Bảng riêng của bệnh (như bảng liều) cần thêm phần hiển thị trong `build/template.html`; hỏi chủ dự án trước.
9. **Ca kiểm thử và mô phỏng.** Soạn danh sách ca cần có: điển hình, không điển hình, cấp cứu, có bệnh đồng mắc, thiếu dữ liệu, ngoài phạm vi guideline. (Bộ máy chạy ca cho bệnh ngoài Dengue thuộc giai đoạn C; trước đó ghi danh sách ca vào README của bệnh.)
10. **Kiểm tra.** `python3 -I build/kiem_tra_benh.py benh/<thư-mục>/the.json <file.pdf>` đến khi `Đạt`. Bệnh có nhiều tài liệu nguồn: ghi `NHÃN=file.pdf` cho từng tài liệu (NHÃN là `nguon_loai` của thẻ). Số máy không đọc được (trong hình, bị chữ chìm chen): đối chiếu bằng mắt với ảnh trang rồi ghi `doi_chieu_mat`; không ghi để né lỗi. Rà đơn vị, điều kiện biên (≥ so với >), ngoại lệ, thẻ mâu thuẫn nhau.
11. **Chuyển sang chờ thẩm định.** `sh build/dung.sh` (kiểm thử Dengue phải giữ nguyên). Xem trên trình duyệt (Playwright) trang chủ, `?benh=<mã>#tong`, `#the`, `#kiemtra`, `#ontap`, `#duyet`, `#bang`, cỡ máy tính và điện thoại, không lỗi trang. Viết `benh/<thư-mục>/README.md`, thêm dòng vào README gốc. Commit lên nhánh `claude/them-<mã>`, đẩy lên.
12. **Báo cáo nghiệm thu, không tự kích hoạt.** Gửi chủ dự án: ảnh chụp; bảng độ phủ 12 module (module trống và lý do); số thẻ đối chiếu bằng mắt; chỗ nào tự diễn đạt hoặc chưa chắc; danh sách ca kiểm thử còn thiếu. Hỗ trợ thực hành chỉ bật sau khi bác sĩ duyệt.

## Sau khi bác sĩ duyệt
Bác sĩ dùng tab **Duyệt thẻ** (gửi thẳng lên GitHub, tự áp) hoặc xuất file rồi áp tay:
```sh
python3 -I build/ap_duyet.py benh/<thư-mục> duyet-<mã>-<ngày>.csv        # xem trước
python3 -I build/ap_duyet.py benh/<thư-mục> duyet-<mã>-<ngày>.csv --ghi  # ghi
```
Thẻ `Cần sửa`: sửa chữ theo ghi chú (vẫn bám tài liệu), đưa `trang_thai` về `Nháp chờ duyệt`, xóa `ghi_chu_duyet`, để bác sĩ duyệt lại. Thẻ `Đề nghị bỏ`: hỏi chủ dự án trước khi xóa.

## Khi guideline có bản mới
Không âm thầm sửa thẻ. So bản mới với bản cũ, liệt kê thẻ bị ảnh hưởng, sửa trên nhánh riêng (thẻ đổi chữ tự mất trạng thái thẩm định), chạy lại toàn bộ kiểm tra, báo chủ dự án danh sách thay đổi.

## Liên quan tới Clinical Workspace

- Thẻ module 09–12 chỉ hiện ở chế độ Điều trị sau khi bác sĩ thẩm định. Không tự đặt `trang_thai` là "Đã thẩm định".
- Ô số trong `dau_hieu.json` muốn dùng chung giữa các bệnh phải có `khai_niem` và `don_vi` đúng với thư viện. Dấu hiệu Có/Không không dùng chung.
- Lối vào theo triệu chứng đọc `thu-vien/chi_muc.json`; sau khi thêm bệnh, chạy `sh build/dung.sh` để lập lại chỉ mục và chạy `build/run_tests_ws.js`.
- Liều: khai báo ở `lieu.json` (kiểu `theo_can`, `co_dinh`, `the`), mỗi số phải có trong chữ thẻ nguồn; mục tính theo cân nặng cần đủ bốn loại ca kiểm thử. Chỉ thêm tên thương mại vào `thu-vien/biet_duoc.json` khi chủ dự án yêu cầu; mỗi dòng phải có đường dẫn nguồn, tình trạng đối chiếu và danh sách mã thẻ ghi tay.
