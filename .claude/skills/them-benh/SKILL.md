---
name: them-benh
description: Thêm bộ thẻ lâm sàng cho một bệnh mới từ file PDF hướng dẫn (guideline) vào dự án thẻ lâm sàng. Dùng khi người dùng đưa PDF hướng dẫn và muốn tạo thẻ NẾU → THÌ cho bệnh đó, hoặc gõ /them-benh.
---

# Thêm bệnh mới từ PDF hướng dẫn

Mục tiêu: tạo `benh/<thư-mục>/the.json` đúng khuôn `benh/_mau/`, mọi con số khớp đúng trang PDF, đẩy lên nhánh riêng để chủ dự án duyệt.

## Trước khi làm
- Hỏi lại nếu thiếu: file PDF, tên bệnh, phạm vi (đối tượng nào), muốn giữ sát bản dịch hay rút gọn.
- Đọc `benh/_mau/README.md` và xem `benh/hen-gina-2025/the.json` làm ví dụ hoàn chỉnh.
- **Không bao giờ** commit file PDF. Không thêm nội dung ngoài tài liệu.

## Các bước
1. **Trích chữ từng trang**: `pdftotext -f N -l N -layout file.pdf pN.txt` cho mọi trang, lưu ở thư mục nháp (scratchpad), không lưu trong repo. Trang có hình (bảng ngang, lưu đồ): xem ảnh trang (`pdftoppm -png -r 80 -f N -l N`) để đọc số.
2. **Lập dàn bước** (5–8 bước, theo trình tự lâm sàng của tài liệu: chẩn đoán, đánh giá, điều trị theo nhóm, tình huống đặc biệt, cấp cứu). Mỗi bước có tiền tố mã 2 chữ (CD, DG, DT…).
3. **Soạn thẻ** NẾU → THÌ:
   - Chép sát câu chữ tài liệu, chỉ rút gọn. Giữ nguyên mọi con số, đơn vị, ký hiệu ≥ ≤.
   - `nguon` = `[NHÃN tr.X]`, `trang` = `tr.X` với X là **trang PDF** (không phải số in ở chân trang).
   - `doi_tuong` = `Tất cả` hoặc một nhóm trong `cau_hinh.nhom_doi_tuong`. Không tự đặt mốc tuổi: mốc nào trong `quy_tac_tuoi` cũng phải ghi nguồn trang.
   - `trang_thai` = `Nháp chờ duyệt`.
   - `the_lien_quan`: mã thẻ khác, cách nhau bằng `; `.
4. **Kiểm tra máy**: `python3 -I build/kiem_tra_benh.py benh/<thư-mục>/the.json <file.pdf>`. Sửa đến khi `Đạt`. Với số máy không đọc được (nằm trong hình, bị chữ chìm chen giữa), đối chiếu bằng mắt với ảnh trang rồi ghi vào `doi_chieu_mat`. Không ghi `doi_chieu_mat` để né lỗi khi chưa thực sự nhìn trang.
5. **Xuất CSV**: chạy trong Python `from benh_chung import doc, ghi` (thư mục `build/`) rồi `ghi(goi, '.../the.json', '.../the.csv')`.
6. **Dựng trang**: `sh build/dung-lai-giao-dien.sh`. Kiểm thử Dengue phải giữ nguyên kết quả cũ.
7. **Xem trên trình duyệt** (Playwright): `index.html` (trang chủ có ô bệnh mới), `index.html?benh=<mã>#tong`, `#the`, `#kiemtra`, `#ontap`, `#duyet`, `#bang`, cả cỡ máy tính và điện thoại; không có lỗi trang.
8. **Báo cáo và chờ duyệt**: thêm dòng vào bảng trong `README.md` gốc, viết `benh/<thư-mục>/README.md` (theo mẫu của hen). Commit lên nhánh `claude/them-<mã>`, đẩy lên, gửi ảnh chụp, liệt kê chỗ nào em tự diễn đạt hoặc chưa chắc. **Chỉ đưa vào `main` khi chủ dự án đồng ý.**

## Sau khi bác sĩ duyệt
Bác sĩ dùng tab **Duyệt thẻ** trên trang, xuất file `duyet-<mã>-<ngày>.csv`. Áp vào dữ liệu:
```sh
python3 -I build/ap_duyet.py benh/<thư-mục> duyet-<mã>-<ngày>.csv        # xem trước
python3 -I build/ap_duyet.py benh/<thư-mục> duyet-<mã>-<ngày>.csv --ghi  # ghi
```
Thẻ `Cần sửa`: sửa chữ theo ghi chú (vẫn bám tài liệu), đưa `trang_thai` về `Nháp chờ duyệt`, xóa `ghi_chu_duyet`, để bác sĩ duyệt lại. Thẻ `Đề nghị bỏ`: hỏi chủ dự án trước khi xóa.
