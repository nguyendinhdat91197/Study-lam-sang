# Phase 4 seed: draft simulated cases (Clinical_Cases, Case_Steps). Fictional patients only.
# Answers are card codes; the build checks each answer against what the approved rules give at that milestone.
# Status stays "Nháp chờ duyệt" until the user approves; only the user fills nguoi_duyet.
CASES_H = ['case_id','tieu_de','tuoi','gioi','gioi_thieu','nguoi_viet','nguoi_duyet','ngay_duyet','trang_thai','ghi_chu']
CASES = [
 ['SIM-01','Người lớn sốt ngày 3, diễn tiến qua 3 mốc','32','Nữ','Ca giả lập. Chị 32 tuổi, sống cùng gia đình gần trạm y tế, đến khám vì sốt.','Claude (nháp)','','','Nháp chờ duyệt','Dùng thẻ NG-01, PD-01, DT-01, PD-02, NV-05, KH-03, PD-03, NV-10'],
 ['SIM-02','Phụ nữ có thai sốt ngày 2','26','Nữ','Ca giả lập. Chị 26 tuổi, có thai, đến khám vì sốt.','Claude (nháp)','','','Nháp chờ duyệt','Dùng thẻ NG-01, PD-01, NV-01, NV-02'],
 ['SIM-03','Trẻ 7 tuổi có dấu hiệu cảnh báo','7','Nam','Ca giả lập. Bé trai 7 tuổi, mẹ đưa đến khám vì sốt.','Claude (nháp)','','','Nháp chờ duyệt','Dùng thẻ PD-02, NV-05, KH-08, PD-03, NV-10'],
]
STEPS_H = ['case_id','moc','tieu_de_moc','dien_bien','dau_hieu','cau_hoi','lua_chon','dap_an','muc_ky_vong','noi_ky_vong']
BASE_OK = 'E-CRT=1,5; E-PI=2; E-HATT=110; E-HATTR=70; I-AST=60; *=Không'
STEPS = [
 ['SIM-01','1','Ngày 3 của sốt, khám lần đầu',
  'Sống ở vùng đang có dịch. Sốt 3 ngày, buồn nôn, đau cơ. Tỉnh, uống được. CRT 1,5 giây, PI 2, HA 110/70 mmHg, AST 60 U/L. Khám và hỏi các dấu hiệu khác đều không có.',
  'S-VUNGDICH=Có; S-SOT7=Có; S-NON=Có; S-DAUCO=Có; ' + BASE_OK,
  'Theo thẻ, chị được xử trí thế nào?','DT-01; NV-01; NV-05; NV-10','DT-01','SXHD (chưa có dấu hiệu cảnh báo)','Ngoại trú'],
 ['SIM-01','2','Ngày 5, tái khám',
  'Hôm nay chị lừ đừ, đau bụng nhiều và liên tục. Các chỉ số khác như lần trước.',
  'S-LUDU=Có; S-DAUBUNG=Có',
  'Bây giờ xử trí theo thẻ nào?','DT-01; DT-07; NV-05; NV-10','NV-05','SXHD có dấu hiệu cảnh báo',''],
 ['SIM-01','3','Vẫn ngày 5, khám lại trước khi chuyển',
  'Khám lại thấy CRT 4 giây. Mốc này chỉ mở khi người học bấm sang, không tự mở theo giờ.',
  'E-CRT=4',
  'Xử trí theo thẻ nào?','NV-05; NV-10; DT-07','NV-10','SXHD nặng',''],
 ['SIM-02','1','Ngày 2 của sốt',
  'Sống ở vùng đang có dịch. Sốt 2 ngày, phát ban, đau cơ. Tỉnh, uống được. CRT 1,5 giây, PI 2, HA 110/70 mmHg, AST 60 U/L. Ngoài việc có thai, khám và hỏi các dấu hiệu khác đều không có.',
  'S-VUNGDICH=Có; S-SOT7=Có; S-BAN=Có; S-DAUCO=Có; S-COTHAI=Có; ' + BASE_OK,
  'Chị nên được điều trị ở đâu theo thẻ?','DT-01; NV-02; NV-10','NV-02','SXHD (chưa có dấu hiệu cảnh báo)','Nhập viện'],
 ['SIM-03','1','Ngày 4 của sốt',
  'Sống ở vùng đang có dịch. Sốt 4 ngày, phát ban, đau cơ, nôn 4 lần trong 6 giờ qua. Tỉnh. CRT 1,5 giây, PI 2, HA 100/70 mmHg, AST 80 U/L. Khám và hỏi các dấu hiệu khác đều không có.',
  'S-VUNGDICH=Có; S-SOT7=Có; S-BAN=Có; S-DAUCO=Có; S-NONNHIEU=Có; E-CRT=1,5; E-PI=2; E-HATT=100; E-HATTR=70; I-AST=80; *=Không',
  'Theo thẻ, bé được xử trí thế nào?','DT-01; NV-05; NV-10','NV-05','SXHD có dấu hiệu cảnh báo',''],
 ['SIM-03','2','Khám lại trong lúc chờ chuyển',
  'Đo lại HA 80/60 mmHg. Các dấu hiệu khác như trước.',
  'E-HATT=80; E-HATTR=60',
  'Xử trí theo thẻ nào?','NV-05; NV-10; DT-07','NV-10','SXHD nặng',''],
]
def tsv(h, rows): return '\n'.join('\t'.join(r) for r in [h] + rows)
if __name__ == '__main__':
    import sys
    open(sys.argv[1], 'w').write(tsv(CASES_H, CASES)); open(sys.argv[2], 'w').write(tsv(STEPS_H, STEPS))
