# Kiến trúc Clinical Operating System

Tài liệu này ghi phương án kiến trúc, mô hình dữ liệu và lộ trình chuyển đổi của hệ thống thẻ lâm sàng. Nguyên tắc gốc: không xây lại từ đầu, không xóa dữ liệu gốc, không đánh dấu "đã thẩm định" khi chưa có bác sĩ xác nhận, không tự bổ sung nội dung chuyên môn ngoài tài liệu nguồn.

## 1. Các lớp và nơi chứa

| Lớp | Nơi chứa hiện nay | Trạng thái |
|---|---|---|
| Evidence (nguồn bằng chứng) | `benh/<bệnh>/` mục `_nguon`; Dengue: `benh/dengue/nguon/Guidelines.json`, `nguon.json` | Có |
| Knowledge Base (thẻ, bảng) | Dengue: `benh/dengue/nguon/*.json`. Bệnh khác: `benh/<thư mục>/the.json` | Có, cùng khuôn thẻ |
| Thư viện dùng chung | `thu-vien/*.json`, chỉ mục `thu-vien/chi_muc.json` | Có (giai đoạn B) |
| Rule Engine | `engine/rule.js` (lõi ba trạng thái, dùng chung), `engine/danh_gia.js` (đánh giá theo bậc cho mọi bệnh có `danh_gia.json`), `engine/dengue.js` (phân độ Dengue) | Có, dùng chung cho Dengue, Hen, IMCI và tay chân miệng. Mốc tuổi của một dòng quy tắc: `thang_tu` (≥), `thang_tren` (>), `thang_duoi` (<), `thang_den` (≤) |
| Drug / Safety Engine | `engine/lieu.js`: phép tính liều dùng chung (theo cân nặng có trần, bảng theo khoảng cân nặng, công thức). Mục liều khai báo ở `benh/<bệnh>/lieu.json`, bốn kiểu: `theo_can` (nhân theo kg), `co_dinh`, `the` (chỉ hiện chữ thẻ), `bang` (tra bảng in theo khoảng cân nặng hoặc tuổi tính bằng tháng; không nội suy, không ngoại suy; lệch giữa cân nặng và tuổi thì báo, không tự chọn). Bệnh nhi khai báo `cau_hinh.tuoi_thang` để ô tuổi nhập theo tháng; Dengue dùng các bảng `thuoc`, `dich_uong`, `cong_thuc` sẵn có | Có, dùng chung. Dịch truyền theo tình huống và cân nặng hiệu chỉnh của Dengue vẫn hiển thị riêng |
| So sánh giữa các bệnh | `engine/so_sanh.js`; dữ liệu: trường `thuoc` (mã thư viện, ở mục hoặc nhóm) và `duong` trong `lieu.json`, kiểu nhóm `khong_dung` (câu chép từ thẻ), cột `ma_thu_vien` trong `benh/dengue/nguon/thuoc.json`; `benh/<bệnh>/nguong.json` (khái niệm thư viện, bối cảnh, thẻ nguồn, các dòng `nhan`/`gia_tri` chép nguyên chữ thẻ, mốc `thang_*`, tùy chọn `cong_thuc`, `cong_thuc_bang`, `hien_the`); `chi_tiet` trong bảng `danh_gia.json` để nối bảng sơ bộ (IMCI) sang bộ bệnh đầy đủ | Gộp chỗ tra cứu, không gộp nội dung. Chỉ so mục cùng đường dùng; khác nhau thì gắn nhãn "Các hướng dẫn khác nhau". Quy tắc phân độ vẫn riêng từng bệnh |
| Patient State | `engine/ca.js`: hồ sơ ca dùng chung cho mọi tab và mọi bệnh; giữ trong phiên của tab trình duyệt (sessionStorage), đóng tab hoặc bấm Ca mới là mất; không có trường định danh; ba trạng thái Có / Không / Chưa khai thác | Có, dùng chung |
| Learning Engine | Kiểm tra, Ôn tập, Mô phỏng ca | Có, dùng chung |
| Review | Tab Duyệt thẻ, `duyet-gui/`, `build/ap_duyet.py`, GitHub Actions | Có cho bệnh ngoài Dengue |
| Presentation | `build/template.html` → `index.html` | Một file; tách dần |

## 2. Thẻ = Clinical Decision Unit

Khuôn chung: `schema/cdu.schema.json`. Mọi thẻ của mọi bệnh phải qua khuôn này khi dựng trang.

| Logic | Trường | Bắt buộc |
|---|---|---|
| Áp dụng cho ai | `doi_tuong` | Có |
| IF | `neu` | Có |
| AND | `va` | Không |
| EXCEPT | `tru_khi` | Không |
| THEN | `thi` | Có |
| BECAUSE | `vi_sao` | Không |
| MONITOR | `theo_doi` | Không |
| NEXT | `buoc_tiep`, `the_lien_quan` | Không |
| SOURCE | `nguon`, `trang` (Dengue: `trang_byt`) | Có |
| REVIEW | `trang_thai` (+ người, ngày duyệt) | Có |
| Module | `module` (01–12, `schema/module.json`) | Có |
| Loại | `loai`: Định hướng / Tiêu chuẩn / Quy tắc bắt buộc / Thông tin | Không (điền dần, cần bác sĩ xác nhận) |

Trường tùy chọn chỉ điền khi tài liệu nguồn có nêu. Thẻ hiện có chủ yếu mới có IF/THEN/SOURCE; phần EXCEPT, BECAUSE, MONITOR đang nằm lẫn trong chữ THÌ và sẽ được tách dần, mỗi lần tách là một lần đổi chữ nên phải duyệt lại.

`module` do người soạn gán để sắp xếp và đo độ phủ; chưa qua thẩm định; không thuộc dấu vân tay chữ thẻ.

### Trạng thái thẩm định

| Chuẩn | Bệnh trong `benh/*/the.json` | Dengue |
|---|---|---|
| Draft | `Cần sửa` (bác sĩ trả lại) | thẻ chưa chốt |
| Pending Review | `Nháp chờ duyệt` | `Đã chốt…` nhưng chưa có `tham_dinh_nguoi` |
| Approved | `Đã thẩm định` (có người, ngày, dấu vân tay chữ thẻ) | có `tham_dinh_nguoi` và `tham_dinh_ngay` |
| Deprecated | `Đề nghị bỏ` (chờ chủ dự án quyết) | chưa dùng |
| Conflict | chưa dùng | chưa dùng |

Hiện chưa có thẻ nào ở mức Approved. Vì vậy mọi tính năng hỗ trợ chẩn đoán, điều trị đều mang nhãn "chưa thẩm định, chỉ để học".

## 3. Thư viện dùng chung

`thu-vien/` chỉ giữ **mã và tên khái niệm**: triệu chứng (TC.), bối cảnh và yếu tố nguy cơ (BC.), dấu hiệu khám (DH.), xét nghiệm (XN.), chẩn đoán hình ảnh (HA.), thuốc theo hoạt chất (T.), nhóm thuốc (NT.), công thức (CT.), thang điểm (TD., chưa có vì hai nguồn hiện tại không dùng thang điểm).

- Ngưỡng, liều, cách diễn giải **không** nằm trong thư viện; chúng nằm ở thẻ và bảng của từng bệnh, kèm trang nguồn. Một hoạt chất có một mã, nhưng mỗi bệnh có phác đồ liều riêng.
- `build/thu_vien.py` quét mọi bệnh, ghi `chi_muc.json` (khái niệm → thẻ dùng nó) và báo lỗi khi có khái niệm không thẻ nào dùng. Thư viện không được chứa khái niệm "để sẵn".
- Bảng dấu hiệu Dengue có cột `khai_niem` trỏ về thư viện. Đây là cầu nối cho lối vào theo triệu chứng (giai đoạn D).

## 4. Cấu trúc thư mục

```
benh/dengue/nguon/     Dữ liệu gốc Dengue (20 tab cũ của Google Sheets, mỗi tab một file JSON)
benh/hen-gina-2025/    Bộ thẻ hen (the.json là gốc; the.csv xuất tự động)
benh/_mau/             Khuôn bệnh mới
thu-vien/              Thư viện khái niệm dùng chung + chi_muc.json
schema/                Khuôn thẻ (CDU) và 12 module
build/                 Kiểm tra dữ liệu, dựng trang, kiểm thử, áp kết quả duyệt
duyet-gui/             Hộp thư ý kiến duyệt gửi từ trang
data/                  Gói Dengue đã kiểm tra và kết quả kiểm thử (sinh tự động)
index.html             Trang đang đăng (sinh tự động)
```

Một lệnh dựng duy nhất: `sh build/dung.sh`.

## 5. Lộ trình

| Giai đoạn | Nội dung | Trạng thái |
|---|---|---|
| A. Nền dữ liệu | Dengue về repo; khuôn CDU; 12 module; kiểm tra chung | Xong |
| B. Thư viện chung | Khái niệm dùng chung, chỉ mục, liên kết bảng dấu hiệu Dengue | Xong |
| C. Bộ máy tổng quát | Tách Rule engine khỏi giao diện, dùng cho nhiều bệnh; quy tắc hen đầu tiên (mức kiểm soát, mức độ cơn kịch phát) kèm 23 ca kiểm thử; màn hình Đánh giá ca | Xong phần quy tắc. Máy tính liều (Drug/Safety engine) vẫn riêng cho Dengue |
| D. Clinical Workspace | Nhập bệnh nhân một lần; ba chế độ Học tập / Chẩn đoán / Điều trị; lối vào theo triệu chứng và theo bệnh | Xong (17 ca kiểm thử, `build/run_tests_ws.js`) |
| E. Skill `/them-benh` v2 | Quy trình 12 bước đầy đủ, báo cáo độ phủ và nghiệm thu | Một phần (đã có module và thư viện) |

## 6. Rủi ro đã biết

- **Mở rộng bộ máy quy tắc cho IMCI.** Dòng quy tắc có thêm `phu_dinh` (phủ định; chưa khai thác vẫn là chưa biết) và mốc tuổi `thang_tu`/`thang_duoi`/`thang_den` (chưa nhập tuổi thì chưa kết luận). Bảng đánh giá có thêm `tuoi_thang` (giới hạn tuổi của bảng) và `mo_khi` (chỉ mở khi có triệu chứng chính). `build/kiem_tra_benh.py` bắt mốc tuổi phải có trong chữ thẻ nguồn. Giai đoạn 3 thêm kiểu nhóm `UU_TIEN` (lấy phần tử đầu tiên đã có dữ liệu, vd số đo nhiệt độ trước, sờ sau) và `tuoi_thang.can_tuoi` (bảng chưa có tuổi thì không kết luận); tab Đánh giá ca ẩn bảng của nhóm tuổi khác khi đã nhập tuổi. Các điểm bản in IMCI chưa rõ: xem `benh/imci-byt-2024/README.md`.

- **Chưa có thẩm định chuyên môn.** Module, liên kết thư viện và mọi chữ thẻ đều do người soạn làm. Chốt chặn: nhãn "chưa thẩm định" trên trang, tab Duyệt thẻ, dấu vân tay chữ thẻ.
- **Gán module là phán đoán sắp xếp.** Một thẻ có thể thuộc hai module (vd dấu hiệu sốc vừa là khám, vừa là sàng lọc nguy hiểm); hiện mỗi thẻ một module chính.
- **Quy tắc Hen có ba giả định tạm của người soạn, chờ bác sĩ xác minh:** (1) kịch phát nặng tính từ 1 dấu hiệu vì nguồn chỉ liệt kê, không nêu cách kết hợp; (2) mục "dùng thuốc cắt cơn >2 lần/tuần" chưa xử lý riêng trường hợp nguồn loại trừ; (3) "nhẹ hoặc trung bình" là kết luận loại trừ khi mọi dấu hiệu nặng đều Không, không phải tiêu chuẩn riêng của nguồn. Cả ba hiện trên trang dưới dạng ghi chú.
- **Dùng chung dấu hiệu giữa các bệnh rất hẹp, có chủ ý.** Chỉ số đo thô cùng mã khái niệm và cùng đơn vị mới dùng chung. Dấu hiệu Có/Không không dùng chung vì mỗi tài liệu định nghĩa một kiểu (vd "lơ mơ, lú lẫn" của Hen khác "vật vã, lừ đừ, li bì" của Dengue). Hiện Dengue và Hen chưa có số đo nào trùng, nên thực tế chỉ tuổi, cân nặng, chiều cao, giới đi theo khi đổi bệnh.
- **Chế độ Điều trị đang trống.** Chỉ hiện thẻ module 09–12 đã được bác sĩ thẩm định; hiện Dengue 0/18, Hen 0/55. Thẻ chưa thẩm định, máy tính liều và quy tắc đánh giá nằm ở chế độ Học tập và Chẩn đoán, có nhãn chỉ dùng để học.
- **Chỉ mục triệu chứng lập theo từ khóa** (`build/thu_vien.py`), có thể sót thẻ hoặc gắn thừa; chưa qua thẩm định.
- **Xử trí theo tình trạng (Hen) là ghép thẻ, không phải quy tắc mới.** `danh_gia.json` gắn mỗi mức với danh sách thẻ nguồn (`xu_tri`) và có kiểu `chon` để người dùng tự chọn mô tả của nguồn. Cách ghép do người soạn làm, chưa thẩm định; hiện ở chế độ Chẩn đoán với nhãn chỉ dùng để học.
- **Tên thương mại nằm ngoài tài liệu nguồn.** `thu-vien/biet_duoc.json` chứa tên do chủ dự án nêu hoặc yêu cầu tìm trên web; mỗi dòng ghi đường dẫn nguồn, ngày tìm và tình trạng đối chiếu (hiện là trang nhà thuốc, trang thông tin thuốc, chưa đối chiếu tờ hướng dẫn sử dụng). Tên thuốc gắn vào thẻ bằng danh sách mã thẻ ghi tay (`the`), chỉ ở thẻ mà thuốc là một lựa chọn được nêu; không dò theo từ khóa. Trang luôn ghi "ngoài tài liệu nguồn" và nhắc rằng mức liều phụ thuộc hàm lượng, số nhát. Không ghi số đăng ký hay tình trạng lưu hành khi chưa có nguồn chính thức.
- **Liều prednisolone cho 12–17 tuổi (Hen):** sổ tay chỉ ghi Người lớn và Trẻ em. Trang hiện cả hai, không tự chọn; chờ bác sĩ xác minh.
- **Lối vào theo triệu chứng** chỉ liệt kê được bệnh đã có trong hệ thống và bệnh mà nguồn tự nêu; không tự thêm chẩn đoán phân biệt.
- **Sổ tay GINA là bản tóm tắt**: module 03, 04, 05 của hen mỏng vì nguồn nêu ít, không phải vì soạn thiếu. Bảng độ phủ ở Tổng quan ghi rõ.
- **Dengue chưa có tab Duyệt thẻ**: trạng thái thẩm định Dengue hiện sửa trong `benh/dengue/nguon/the.json` (cột `tham_dinh_nguoi`, `tham_dinh_ngay`).

## 7. Tiêu chí nghiệm thu chung cho mọi thay đổi

- `sh build/dung.sh` chạy hết, không lỗi kiểm tra dữ liệu.
- Ca kiểm thử Dengue không giảm số ca Đạt (hiện 33 Đạt, 3 Chờ xác minh do chờ bác sĩ xác minh).
- `kiem_tra_benh.py` đạt cho mọi bệnh; có PDF thì mọi con số khớp trang nguồn.
- Không thẻ nào đổi chữ ngoài chủ ý (dấu vân tay giữ nguyên).
- Dựng lại lần hai không tạo khác biệt.
