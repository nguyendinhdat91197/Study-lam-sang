# Thẻ lâm sàng theo bệnh (Clinical Operating System)

Công cụ học và tra cứu hướng dẫn chẩn đoán, điều trị theo từng bệnh, mỗi thẻ ghi rõ trang tài liệu nguồn. Trang có 14 bộ thẻ với 14 quy trình học theo tình huống. Toàn bộ trang là một file HTML tĩnh đã gói sẵn dữ liệu, không cần máy chủ hay cơ sở dữ liệu. Mọi dữ liệu gốc nằm trong repo này.

## Luyện bệnh án

Mở **Luyện bệnh án** trên trang chủ hoặc **Mô phỏng** trong từng bộ hướng dẫn. Năm ca do người soạn xây dựng, chưa qua thẩm định chuyên môn. Không nhập thông tin bệnh nhân thật.

| Đường dẫn sau `index.html` | Bệnh án | Trọng tâm |
|---|---|---|
| `?benh=cap#mophong` | Sốt, ho đờm và đau ngực | Viêm phổi cộng đồng ở người lớn, ATS, CURB-65 và đáp ứng điều trị |
| `?benh=copd#mophong` | Khó thở khi leo cầu thang | Đọc hô hấp ký, phân nhóm và chọn hướng điều trị |
| `?benh=hen#mophong` | Khò khè về đêm | Đáp ứng giãn phế quản và kiểm soát triệu chứng |
| `?benh=dengue#mophong` | Sốt ngày thứ ba | Nhận diện cảnh báo và phân độ lại khi diễn biến thay đổi |
| `?benh=dtd2#mophong` | Khát nhiều và sụt cân | Xác nhận đái tháo đường, phân biệt với phân típ và theo dõi |

Mỗi ca gồm bảy mốc, mỗi mốc đúng được một điểm. Mở **Hồ sơ đã mở** để xem các dữ kiện đã biết. Chọn đáp án sẽ khóa mốc đó, hiện giải thích và liên kết thẻ nguồn. Sau khi đọc phản hồi, người học tiếp tục theo cùng một kịch bản dù chọn đúng hay sai. Cuối ca, các mốc sai tự mở để ôn lại. Điểm chỉ phục vụ tự học.

Bấm **Danh sách ca** rồi **Tiếp tục bài đang làm** để trở lại ca trong cùng trang. Tải lại trang, chuyển sang bệnh khác hoặc bắt đầu lại sẽ mất tiến độ. Ca giả định độc lập với số đo ở tab Quy trình. Các mô phỏng diễn biến Dengue cũ vẫn nằm dưới bệnh án mới.

Dữ liệu nằm ở `benh_an` trong `protocol.json`. Mỗi mốc có thông tin mới, câu hỏi, ba cặp lựa chọn và phản hồi, chỉ số đáp án đúng tính từ 0 và mã thẻ nguồn. Khi sửa, đối chiếu lại cả ba lựa chọn với nguồn và chạy `npm run build`.

## Học theo quy trình

Chọn một bệnh trên trang chủ hoặc thêm đường dẫn bên dưới sau `index.html`. Trên điện thoại, dùng thanh dưới để chuyển giữa thẻ, quy trình và ôn tập. Chọn tên bước để chuyển chủ đề hoặc chọn nhánh tiếp theo. Nút mở thẻ đưa tới nguyên văn và nguồn. Bấm “Quay lại bước đang học” để tiếp tục.

| Bộ thẻ | Đường dẫn | Phạm vi |
|---|---|---|
| [Viêm phổi cộng đồng ở người lớn](benh/cap-byt-2026/README.md) | `?benh=cap#protocol` | Bài tính CURB-65, ATS và đánh giá lại |
| [COPD](benh/copd-byt-2026/README.md) | `?benh=copd#protocol` | Nhận diện nguy hiểm, hô hấp ký, GOLD và A/B/E, đợt cấp, tái khám |
| [Viêm gan B](benh/hbv-byt-2026/README.md) | `?benh=hbv#protocol` | Sàng lọc, cấp và mạn, mẹ và con |
| [Đái tháo đường típ 2](benh/dtd2-byt-2026/README.md) | `?benh=dtd2#protocol` | Hạ glucose, xác nhận chẩn đoán, điều trị, thai kỳ |
| Dengue | `?benh=dengue#protocol` | Dấu hiệu nặng, xét nghiệm, phân độ và nhập viện |
| Hen | `?benh=hen#protocol` | Cơn kịch phát, chẩn đoán, kiểm soát triệu chứng |
| IMCI | `?benh=imci#protocol` | Nhóm tuổi, dấu hiệu nguy hiểm và ho |
| Sởi | `?benh=soi#protocol` | Sàng lọc, biến chứng, phòng lây |
| Tay chân miệng | `?benh=tcm#protocol` | Biến chứng, phân tuyến, xuất viện |
| H. pylori ở trẻ | `?benh=hp#protocol` | Mục tiêu, sinh thiết, kiểm tra sau điều trị |
| H. pylori ở người lớn | `?benh=hpl#protocol` | Xét nghiệm, diệt trừ và thất bại |
| Tăng huyết áp AHA/ACC | `?benh=tha#protocol` | Cấp cứu, phân loại và lối sống |
| Tăng huyết áp ISH | `?benh=ish#protocol` | Cấp cứu, xác nhận và đánh giá |
| Viêm da cơ địa | `?benh=vdcd#protocol` | Mức độ, triệu chứng, chăm sóc nền |

### Sơ đồ, số đo và bảng đối chiếu

Trong tab **Quy trình** của từng bệnh, mở một trong ba công cụ ngay phía trên phần nhập ca.

- **Sơ đồ quy trình** hiển thị đường ngắn nhất từ đầu đến bước đang học và các nhánh có thể mở tiếp. Đây là sơ đồ điều hướng, không phải lịch sử lượt bấm.
- **Số đo ca giả định** có ba nhóm gồm hô hấp, huyết áp và đường huyết ngoài thai kỳ. Nhập tỷ số FEV₁/FVC dưới dạng phần trăm (ví dụ 69,9), phân biệt với FEV₁ tính theo phần trăm dự đoán. Glucose lúc đói dùng mg/dL. Số đo chỉ giúp tra thẻ, không tự điền câu trả lời hay thay đổi kết quả đánh giá ca. Danh sách ô còn trống chỉ áp dụng cho nhóm đang xem.
- **So sánh theo tình huống** đặt thẻ nguồn cạnh nhau theo từng tiêu chí. Bốn chủ đề gồm khó thở, sốt và ban, hai hướng dẫn huyết áp và H. pylori theo nhóm tuổi. Mở liên kết ở từng ô để đọc thẻ đầy đủ trong tab mới.

Số đo chỉ tồn tại trong bộ nhớ trang đang mở. Chuyển bước trong cùng quy trình vẫn giữ số đo. Dùng **Xóa mọi số đo** để xóa cả ba nhóm. **Làm lại câu hỏi** chỉ xóa câu trả lời phân nhánh. Tải lại trang sẽ xóa cả hai. Không nhập dữ liệu người bệnh thật.

### Nhập dữ kiện ca giả định

Mở **Nhập dữ kiện ca giả định** trong Quy trình. Đọc tiêu chí ở **Vì sao cần hỏi?** trước khi chọn Có hoặc Không. Hệ thống chuyển đến câu tiếp theo hoặc gợi ý một thẻ để đối chiếu. Chưa khai thác và Không áp dụng đều dừng tại câu đang hỏi. Chọn Sửa để xóa các lựa chọn từ câu đó trở đi hoặc Làm lại câu hỏi để xóa toàn bộ câu trả lời. Các câu trả lời chỉ nằm trong bộ nhớ của trang, mất khi tải lại hay chuyển bệnh và không ghi vào hồ sơ khám.

Ví dụ học COPD từ ca giả định ổn định, đã xác nhận COPD, có một đợt cấp trung bình năm trước. Chọn Không → Không → Có → Có để mở PT-05. Sửa câu đầu thành Có để chuyển sang thẻ nhập viện CC-01 và bỏ các dữ kiện phụ thuộc phía sau.

Quy trình là các nhánh đọc do người soạn kết nối, chưa được thẩm định. Mỗi bệnh có một ca giả định tự kiểm tra. Hệ thống không suy luận từ hồ sơ người bệnh, phân loại tự động hay kê đơn trong chế độ này.

### Bảo trì quy trình

Mỗi `protocol.json` chứa các bước bắt đầu từ `start`, danh sách mã thẻ, các bước tiếp theo và câu hỏi luyện tập. Danh sách `hoi` dùng `the` để giải thích câu hỏi, `co` và `khong` ghi mã thẻ đích hoặc dấu `+` để hỏi tiếp. Câu cuối phải dẫn đến thẻ. Không liên kết thẻ Cần sửa hoặc Đề nghị bỏ. Mốc phiên bản nội dung dùng cùng hàm với duyệt thẻ (đối tượng, câu hỏi và trả lời). Khi sửa thẻ, kiểm tra lại các nhánh, nguồn và đáp án có liên quan. Sau khi rà xong, chạy `python3 build/check_protocol.py --record copd` (thay mã bệnh tương ứng), rồi `npm run build`. Việc ghi mốc không thay đổi trạng thái duyệt. Bộ kiểm thử kiểm tra liên kết hỏng, bước không thể tới và phản hồi của ca giả định.

Kiến trúc, mô hình dữ liệu và lộ trình: xem [`docs/KIEN-TRUC.md`](docs/KIEN-TRUC.md).

> **Lưu ý quan trọng:** công cụ chỉ dùng để học và tra cứu, **chưa được thẩm định chuyên môn**. Với Dengue, các mục V01–V22 trong tài liệu thiết kế vẫn chờ xác minh, và một số gợi ý có nhãn **[Suy ra]** là suy luận, không phải chữ trong hướng dẫn. Không dùng trang này thay cho phán đoán lâm sàng hay văn bản gốc. Các ca mô phỏng đang ở trạng thái "Nháp chờ duyệt".

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang web đang đăng (GitHub Pages đọc file này). Được sinh ra từ `build/template.html` cộng gói dữ liệu, đừng sửa tay. |
| `benh/dengue/nguon/` | **Dữ liệu gốc Dengue** (72 thẻ, thuốc, dịch, quy tắc phân độ, ca kiểm thử, ca mô phỏng), mỗi tab cũ của Google Sheets là một file JSON. Sửa nội dung Dengue ở đây. |
| `data/pack.json` | Gói Dengue đã kiểm tra, sinh tự động từ `benh/dengue/nguon/`. Không sửa tay. |
| `thu-vien/` | Thư viện khái niệm dùng chung (triệu chứng, dấu hiệu, xét nghiệm, thuốc…) và chỉ mục khái niệm → thẻ. |
| `schema/` | Khuôn thẻ chung (Clinical Decision Unit) và 12 module lâm sàng. |
| `docs/KIEN-TRUC.md` | Kiến trúc, mô hình dữ liệu, lộ trình, rủi ro, tiêu chí nghiệm thu. |
| `data/results.json` | Kết quả chạy bộ ca kiểm thử (Test_Cases) trên gói hiện tại. |
| `build/template.html` | Mã nguồn trang: giao diện, máy tính liều, bộ máy phân độ, Khám theo ca, Mô phỏng ca bệnh. **Sửa giao diện và logic ở đây.** |
| `build/dung.sh` | **Lệnh dựng duy nhất**: kiểm tra dữ liệu, thư viện, chạy kiểm thử, sinh `index.html`. |
| `build/thu_vien.py` | Kiểm tra thư viện dùng chung và lập `thu-vien/chi_muc.json`. |
| `build/build_pack.py` | Đọc `benh/dengue/nguon/`, kiểm tra dữ liệu (nguồn, mã thẻ, ngưỡng số phải có trong chữ thẻ…), chặn nếu có lỗi, xuất `pack.json`. |
| `build/run_tests.js` | Chạy các ca kiểm thử trên trang bằng jsdom. |
| `engine/` | Bộ máy quy tắc, tách khỏi giao diện: `rule.js` (lõi dùng chung), `danh_gia.js` (đánh giá theo bậc cho mọi bệnh), `dengue.js` (phân độ Dengue). Được nhúng vào trang khi dựng. |
| `engine/lieu.js` | Bộ máy liều dùng chung: liều theo cân nặng có trần, bảng theo khoảng cân nặng, công thức, mục "không dùng" chép từ thẻ. Không chứa con số lâm sàng nào. |
| `engine/so_sanh.js` | So sánh giữa các bệnh cho hai trang công cụ **Tra theo thuốc** (`?cong_cu=thuoc`) và **Ngưỡng theo tuổi** (`?cong_cu=nguong`): gom mục liều theo mã thuốc thư viện, gom ngưỡng theo khái niệm, chỉ ra chỗ các hướng dẫn khác nhau. Không gộp số, không chọn hướng dẫn nào. Dữ liệu kiểm bằng `build/kiem_so_sanh.py`. |
| `thu-vien/biet_duoc.json` | Tên thương mại tham khảo (ngoài tài liệu nguồn), do chủ dự án nêu hoặc tìm trên web theo yêu cầu; mỗi dòng ghi đường dẫn nguồn, tình trạng đối chiếu và các mã thẻ được gắn. |
| `engine/ca.js`, `engine/loi_vao.js` | Hồ sơ ca dùng chung (nhập một lần, giữ trong tab, không có trường định danh) và lối vào theo triệu chứng (tra khái niệm → thẻ, không chẩn đoán). |
| `build/run_tests_ws.js` | Ca kiểm thử cho hồ sơ ca, ba chế độ và lối vào theo triệu chứng; kết quả ở `data/results_ws.json`. |
| `build/run_tests_benh.js` | Chạy ca kiểm thử của các bệnh ngoài Dengue (`benh/<bệnh>/ca_kiem_thu.json`); kết quả ở `data/results_benh.json`. Có ca không đạt thì dừng dựng trang. |
| `build/finalize.py` | Ghi kết quả kiểm thử vào gói và nhúng gói vào trang. |
| `build/cap-nhat-trang.sh`, `build/nhap_xlsx.py` | Nhập một file Excel của bảng thẻ Dengue vào repo (ghi đè `benh/dengue/nguon/`) rồi dựng lại. Chỉ dùng khi có bản Excel mới hơn repo. |
| `build/dung-lai-giao-dien.sh` | Tên cũ của `build/dung.sh`, giữ để hướng dẫn cũ vẫn chạy. |
| `benh/hen-gina-2025/` | Bộ thẻ hen phế quản theo GINA 2025 (nháp chờ duyệt), xem tại `?benh=hen`. Xem README trong thư mục. |
| `benh/imci-byt-2024/` | Bộ thẻ xử trí lồng ghép chăm sóc trẻ bệnh (IMCI): 306 thẻ từ cuốn Phác đồ 2020 (tiêu chuẩn phân loại, liều) và QĐ 2341/QĐ-BYT năm 2024 (nháp chờ duyệt), kèm Máy tính liều và Đánh giá ca cho trẻ 0–2 tháng và 2 tháng–5 tuổi; xem tại `?benh=imci`. Xem README trong thư mục. |
| `benh/tay-chan-mieng-byt-2024/` | Bộ thẻ tay chân miệng theo QĐ 292/QĐ-BYT năm 2024: 87 thẻ, đủ 12 module, kèm Đánh giá ca (11 bảng: phân độ 1–4, yếu tố nguy cơ, nội khí quản, lọc máu, ECMO, xuất viện, phân tuyến, Milrinone, chống sốc, mục tiêu hồi sức) và Máy tính liều, 174 ca kiểm thử (nháp chờ duyệt); xem tại `?benh=tcm`. Xem README trong thư mục. |
| `benh/hp-espghan-2024/` | Bộ thẻ nhiễm H. pylori ở trẻ em theo ESPGHAN/NASPGHAN 2024: 45 thẻ, đủ 23 khuyến cáo GRADE, kèm Máy tính liều tra bảng theo cân nặng (Bảng 5), 25 ca kiểm thử (bản dịch tóm tắt, nháp chờ duyệt); xem tại `?benh=hp`. Xem README trong thư mục. |
| `benh/hp-cid-2026/` | Bộ thẻ nhiễm H. pylori ở người lớn theo bài tổng quan State-of-the-Art Review, Clinical Infectious Diseases (tạp chí IDSA) 2026: 43 thẻ, 6 bước, 3 bảng Đánh giá ca với 35 ca kiểm thử (tổng quan, không có GRADE; bản dịch tóm tắt, nháp chờ duyệt); tách riêng với bộ trẻ em ESPGHAN; xem tại `?benh=hpl`. Xem README trong thư mục. |
| `benh/soi-byt-2025/` | Bộ thẻ bệnh sởi theo Hướng dẫn chẩn đoán và điều trị bệnh Sởi (QĐ 1019/QĐ-BYT ngày 26/3/2025): 60 thẻ, 7 bước (nháp chờ duyệt); tách riêng với phần sởi trong IMCI; xem tại `?benh=soi`. Xem README trong thư mục. |
| `benh/vdcd-hdl-hnk-2016/` | Bộ thẻ viêm da cơ địa theo tài liệu Kiểm soát bệnh viêm da cơ địa (Hội Da liễu VN, Hội Nhi khoa VN, NXB Y học 2016): 29 thẻ, 6 bước, đối chiếu bằng mắt toàn bộ vì PDF không có lớp chữ (nháp chờ duyệt); xem tại `?benh=vdcd`. Xem README trong thư mục. |
| `benh/tha-aha-2025/` | Bộ thẻ tăng huyết áp người lớn theo guideline AHA/ACC 2025: 147 thẻ, đủ 108 khuyến cáo có mức COR/LOE (bản dịch tóm tắt, nháp chờ duyệt); xem tại `?benh=tha`. Xem README trong thư mục. |
| `benh/tha-ish-2026/` | Bộ thẻ tăng huyết áp theo guideline ISH 2026: 89 thẻ, chia mức Essential/Optimal, có phần trẻ em, thai kỳ, cấp cứu (bản dịch tóm tắt, nháp chờ duyệt); tách riêng với bộ AHA; xem tại `?benh=ish`. Xem README trong thư mục. |
| `benh/_mau/` | Khuôn cho bệnh mới: `the.json` mẫu và hướng dẫn từng mục. Trang không hiển thị thư mục bắt đầu bằng `_`. |
| `build/nhung_benh.py` | Nhúng mọi bộ thẻ `benh/*/the.json` vào trang khi dựng, gắn dấu vân tay chữ thẻ để tab Duyệt thẻ dùng. |
| `build/ap_duyet.py` | Áp file kết quả duyệt (xuất từ tab Duyệt thẻ) vào `the.json`, `the.csv`, ghi `lich_su_duyet.csv`. |
| `build/ap_hop_thu.py` | Áp mọi file trong hộp thư `duyet-gui/` (do tab Duyệt thẻ gửi lên), chuyển file đã xử lý sang `duyet-gui/da-ap/` hoặc `duyet-gui/loi/`. |
| `.github/workflows/ap-duyet.yml` | GitHub Actions: có file mới trong `duyet-gui/` thì tự áp, kiểm tra, dựng lại trang và commit. |
| `duyet-gui/` | Hộp thư ý kiến duyệt gửi từ trang, kèm kết quả xử lý từng file. |
| `build/benh_chung.py` | Hàm dùng chung: dấu vân tay thẻ, ghi `the.json` và xuất `the.csv`. |
| `.claude/skills/them-benh/` | Skill cho Claude Code: gõ `/them-benh` kèm PDF hướng dẫn để soạn bộ thẻ bệnh mới đúng quy trình. |
| `build/kiem_tra_benh.py` | Kiểm tra gói thẻ của một bệnh; có file PDF nguồn thì so mọi con số với đúng trang đã ghi (bệnh nhiều nguồn: ghi `NHÃN=file` cho từng tài liệu). |
| `build/seeds/` | Dữ liệu đã dùng để tạo các tab quy tắc, ca kiểm thử và ca mô phỏng trong bảng thẻ. Chỉ để tham khảo, bước dựng trang không đọc các file này. |

## Sửa nội dung thẻ hay sửa giao diện?

- **Nội dung Dengue** (thẻ, liều, ngưỡng, quy tắc): sửa file trong `benh/dengue/nguon/`, rồi chạy `sh build/dung.sh`. Bảng Google Sheets cũ không còn là nguồn; đừng sửa ở đó.
- **Nội dung bệnh khác**: sửa `benh/<thư mục>/the.json`. Thẻ đã thẩm định mà đổi chữ thì phải duyệt lại.
- **Nhiều bệnh**: trang chủ (`index.html`, không có `?benh`) là ô chọn bệnh. Mỗi bệnh có link riêng: `?benh=dengue#tong`, `?benh=hen#tong`. Link cũ dạng `#the`, `#kham`… vẫn mở Dengue. Bệnh ngoài Dengue dùng chung Học guideline, Kiểm tra, Ôn tập, Nguồn tài liệu; Khám theo ca, Máy tính, Mô phỏng hiện chỉ có ở Dengue. Tiến độ Ôn tập lưu riêng từng bệnh.
- **Thêm bệnh mới**: xem `benh/_mau/README.md`, hoặc trong Claude Code gõ `/them-benh` kèm file PDF.
- **Giao diện và logic**: sửa `build/template.html`, rồi dựng lại trang. Nếu không đổi nội dung thẻ, chạy `sh build/dung.sh` là đủ.

## Duyệt thẻ (mọi bệnh, gồm cả Dengue)

1. Bác sĩ thẩm định mở tab **Duyệt thẻ** của bệnh (vd `?benh=hen#duyet`), nhập họ tên, chọn **Đồng ý**, **Cần sửa** hoặc **Bỏ** cho từng thẻ. Cần sửa và Bỏ bắt buộc ghi chú. Ý kiến lưu tạm trên trình duyệt của máy đó.
2. Bấm **Gửi lên GitHub**: ý kiến mới (chưa gửi) được lưu thành một file trong `duyet-gui/`. GitHub Actions tự áp vào dữ liệu, chạy kiểm thử, dựng lại trang; sau khoảng 2–5 phút trang hiện trạng thái mới. Kết quả từng lần gửi xem ở `duyet-gui/da-ap/*.txt`; lần chạy lỗi hiện dấu ✗ đỏ ở tab **Actions** của repo.
3. Không có tài khoản GitHub thì bấm **Xuất file kết quả**, gửi file `duyet-<mã>-<ngày>.csv` cho chủ dự án, rồi áp tay (xem trước rồi mới ghi):
   ```sh
   python3 -I build/ap_duyet.py benh/hen-gina-2025 duyet-hen-2026-12-12.csv
   python3 -I build/ap_duyet.py benh/hen-gina-2025 duyet-hen-2026-12-12.csv --ghi
   sh build/dung.sh
   ```
4. Đồng ý → "Đã thẩm định" (ghi người, ngày). Cần sửa → "Cần sửa" kèm ghi chú, chữ thẻ không tự đổi. Bỏ → "Đề nghị bỏ", thẻ vẫn giữ để chủ dự án quyết định.
5. Chốt an toàn: ý kiến ghi trên chữ thẻ cũ bị bỏ qua; thẻ đã thẩm định mà chữ bị sửa sau đó thì `kiem_tra_benh.py` báo lỗi, phải duyệt lại.

### Cấp quyền gửi cho một bác sĩ (làm một lần)

Chủ dự án:
1. Repo trên GitHub → **Settings** → **Collaborators** → **Add people**, nhập tài khoản GitHub của bác sĩ. Bác sĩ bấm chấp nhận lời mời trong email.
2. Lần đầu: **Settings** → **Actions** → **General** → mục *Workflow permissions* chọn **Read and write permissions** → **Save** (để quy trình tự động được commit kết quả).

Bác sĩ:
1. GitHub → ảnh đại diện → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. *Resource owner*: chủ repo; *Repository access*: **Only select repositories**, chọn repo này; *Permissions* → *Repository permissions* → **Contents: Read and write**. Đặt hạn dùng (vd 90 ngày), bấm **Generate token**, chép mã.
3. Trên tab Duyệt thẻ, mở **Cài đặt gửi GitHub**, dán mã, bấm **Lưu và kiểm tra mã**. Mã chỉ lưu trên trình duyệt máy đó; dùng máy chung thì bấm **Quên mã** khi xong.

Thu hồi quyền: xóa bác sĩ khỏi Collaborators, hoặc bác sĩ xóa token.

## Dựng lại trang

Cần Python 3 và Node.js 18 trở lên.

```sh
pip install -r requirements.txt
npm install
sh build/dung.sh
```

Lệnh dừng và không ghi gì nếu dữ liệu có lỗi (ví dụ ngưỡng số không có trong chữ thẻ, mã thẻ liên quan không tồn tại, thẻ sai khuôn, khái niệm thư viện không thẻ nào dùng). Khi chạy xong, lệnh in số ca kiểm thử Đạt và Chờ xác minh. Mở `index.html` bằng trình duyệt để xem lại, rồi commit và đẩy lên GitHub. GitHub Pages tự cập nhật sau khoảng một phút. Dựng lại khi không đổi gì cho ra file y hệt.

## Mở và sửa trong Antigravity

1. Trong Antigravity, mở Command Palette và chọn **Git: Clone**, dán địa chỉ repo này, đăng nhập GitHub khi được hỏi.
2. Mở thư mục vừa tải về. Chạy `npm install` và `pip install -r requirements.txt` trong terminal tích hợp.
3. Sửa `build/template.html` hoặc dữ liệu trong `benh/`, chạy `sh build/dung.sh` để kiểm thử, rồi commit và push.

Khi giao việc cho tác tử trong Antigravity, nên dặn: luôn chạy `sh build/dung.sh` và giữ mọi ca kiểm thử Đạt, không tự thêm ngưỡng hay nội dung lâm sàng ngoài tài liệu nguồn của từng bệnh, không tự đánh dấu thẻ là đã thẩm định.

## Quy tắc nội dung

- Chỉ dùng QĐ 3848/QĐ-BYT làm nguồn. Mỗi thẻ ghi trang tham chiếu.
- Nội dung suy luận phải gắn nhãn [Suy ra].
- Chỉ chủ dự án được đánh dấu một thẻ là "Đã thẩm định".
- Tiến độ học của người dùng lưu trên máy của chính họ, trang không gửi dữ liệu đi đâu.
- Kiểm tra và Ôn tập chỉ dùng chữ có sẵn trong thẻ (NẾU, THÌ, nguồn). Kiểm tra không dùng thẻ [Suy ra]; Ôn tập có dùng và hiện rõ nhãn. Tiến độ Ôn tập lưu ở localStorage của trình duyệt, khóa `dengue-ontap-v1`.
