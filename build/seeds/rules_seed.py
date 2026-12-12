# Phase 2 seed: sign tabs and Decision_Rules, quoted from the cards (QĐ 3848). No new thresholds.
# Columns of sign tabs: sign_id, ten, kieu (tri|so|suy_ra), don_vi, the_nguon, ghi_chu
SYM = [
 ["S-VUNGDICH","Sống hoặc đến vùng có dịch","tri","","NG-01",""],
 ["S-SOT7","Sốt ≤ 7 ngày","tri","","NG-01",""],
 ["S-NON","Buồn nôn/nôn","tri","","NG-01",""],
 ["S-BAN","Phát ban","tri","","NG-01",""],
 ["S-DAUCO","Đau cơ, đau khớp, nhức hai hố mắt","tri","","NG-01",""],
 ["S-XHDA","Xuất huyết da hoặc dây thắt (+)","tri","","NG-01",""],
 ["S-LUDU","Vật vã, lừ đừ, li bì","tri","","PD-02",""],
 ["S-DAUBUNG","Đau bụng nhiều, liên tục hoặc đau vùng gan","tri","","PD-02",""],
 ["S-NONNHIEU","Nôn ≥ 3 lần/1 giờ hoặc ≥ 4 lần/6 giờ","tri","","PD-02",""],
 ["S-XHNM","Xuất huyết niêm mạc (chân răng, mũi, nôn máu, phân đen hoặc có máu, âm đạo, tiểu máu)","tri","","PD-02",""],
 ["S-XHNANG","Xuất huyết nặng (chảy máu mũi phải nhét bấc, xuất huyết âm đạo nặng, xuất huyết tiêu hóa, nội tạng)","tri","","PD-03",""],
 ["S-MOTMINH","Sống một mình","tri","","NV-01",""],
 ["S-NHAXA","Nhà xa cơ sở y tế","tri","","NV-01",""],
 ["S-GIADINH","Gia đình không theo dõi sát được","tri","","NV-01",""],
 ["S-NHUNHI","Nhũ nhi (≤ 12 tháng)","suy_ra","","NV-01; NG-04","Suy từ tuổi ≤ 1 năm (NG-04)"],
 ["S-BEOPHI","Thừa cân, béo phì","tri","","NV-01","Định nghĩa chờ xác minh V08"],
 ["S-COTHAI","Có thai","tri","","NV-01; NV-02",""],
 ["S-TUOI60","≥ 60 tuổi","suy_ra","","NV-01; NV-03","Suy từ tuổi ≥ 60"],
 ["S-BENHMAN","Bệnh mạn tính (thận, tim, gan, hen, COPD kém kiểm soát, đái tháo đường, thiếu máu tan máu)","tri","","NV-01",""],
 ["S-UONG","Không uống được hoặc uống không đủ","tri","","NV-01",""],
 ["S-BENHNEN","Có bệnh nền","tri","","NV-03",""],
 ["S-CHENBETA","Đang dùng chẹn beta","tri","","CT-09",""],
]
EXA = [
 ["E-CRT","Thời gian đổ đầy mao mạch (CRT)","so","giây","KH-02; KH-03","Từ trên 2 đến 3 giây chưa có ngưỡng (V03); đúng 3 giây chờ V04"],
 ["E-PI","Chỉ số tưới máu (PI)","so","","KH-04; KH-05","Từ 0,7 đến 1,4 chưa có ngưỡng (V03)"],
 ["E-HATT","HA tối đa (tâm thu)","so","mmHg","KH-07; KH-08",""],
 ["E-HATTR","HA tối thiểu (tâm trương)","so","mmHg","KH-07",""],
 ["E-HIEUAP","Hiệu áp (HA tối đa − tối thiểu)","suy_ra","mmHg","KH-07","Tính từ HA tối đa và tối thiểu"],
 ["E-TUTHA","Tụt HA","tri","","KH-07; KH-08","Trẻ 1 đến dưới 16 tuổi: tự đánh Có khi HA tâm thu dưới ngưỡng KH-08; dưới 1 tuổi chờ V05"],
 ["E-GAN","Gan > 2 cm dưới bờ sườn","tri","","PD-02",""],
 ["E-TIEU","Tiểu < 0,5 ml/kg/giờ hoặc không tiểu > 6 giờ","tri","","PD-02",""],
 ["E-SUYHH","Ứ dịch gây suy hô hấp","tri","","PD-03","Tiêu chí vận hành chờ V14"],
 ["E-TRIGIAC","Rối loạn tri giác","tri","","PD-03",""],
 ["E-TIM","Viêm cơ tim, suy tim","tri","","PD-03","Tiêu chí vận hành chờ V14"],
 ["E-CHILANH","Chi lạnh","tri","","PD-04",""],
]
INV = [
 ["I-HCT","Hct tăng dần ít nhất 2 lần xét nghiệm liên tiếp kèm tiểu cầu giảm","tri","","CL-05",""],
 ["I-AST","AST hoặc ALT (lấy giá trị cao hơn)","so","U/L","CL-07; CL-08",""],
 ["I-TRANDICH","Siêu âm hoặc X-quang thấy tràn dịch màng phổi, màng bụng","tri","","CL-09",""],
 ["I-THAN","Tổn thương thận cấp","tri","","PD-03","Tiêu chí vận hành chờ V14"],
]
# Decision_Rules: one row per condition.
# rule_id, ket_luan, cach_dung (phan_do|noi_dieu_tri|song_song|chi_bao), kieu_nhom (ANY|ALL|ATLEAST2),
# phan_tu (sign or rule id), toan_tu (Có | > | < | ≥ | ≤), nguong, toan_tu_khong, nguong_khong, the_nguon, ghi_chu
def rows(rid, kl, cd, kn, items, the):
    return [[rid, kl, cd, kn, *it, the] for it in items]
T = lambda s, note="": [s, "Có", "", "", "", note]
DR = []
DR += rows("R-SOC","Dấu hiệu sốc","phan_do","ANY",[
  ["E-CRT",">",3,"≤",2,"KH-03 (Có), KH-02 (Không)"],
  ["E-PI","<",0.7,">",1.4,"KH-05 (Có), KH-04 (Không)"],
  ["E-HIEUAP","≤",20,"","","KH-07"],
  T("E-TUTHA","KH-07")],"KH-03; KH-05; KH-07")
DR += rows("R-PD03","SXHD nặng","phan_do","ANY",[
  T("R-SOC","sốc (KH-03, KH-05, KH-07)"), T("E-SUYHH"), T("S-XHNANG"),
  ["I-AST","≥",1000,"","","CL-08"], T("I-THAN"), T("E-TRIGIAC"), T("E-TIM")],"PD-03")
DR += rows("R-PD02","SXHD có dấu hiệu cảnh báo","phan_do","ANY",[
  T("S-LUDU"), T("S-DAUBUNG"), T("S-NONNHIEU"), T("S-XHNM"), T("E-GAN"), T("E-TIEU"),
  T("I-HCT","CL-05"), ["I-AST","≥",400,"","","CL-07"], T("I-TRANDICH","CL-09")],"PD-02")
DR += rows("R-NG01-TC","≥ 2 triệu chứng của NG-01","phan_do","ATLEAST2",[
  T("S-NON"), T("S-BAN"), T("S-DAUCO"), T("S-XHDA")],"NG-01")
DR += rows("R-NG01","Nghi SXHD (đủ tiêu chuẩn NG-01)","phan_do","ALL",[
  T("S-VUNGDICH"), T("S-SOT7"), T("R-NG01-TC")],"NG-01")
DR += rows("R-NV01","Có yếu tố cần nhập viện (NV-01)","noi_dieu_tri","ANY",[
  T("S-MOTMINH"), T("S-NHAXA"), T("S-GIADINH"), T("S-NHUNHI"), T("S-BEOPHI","V08"),
  T("S-COTHAI"), T("S-TUOI60"), T("S-BENHMAN"), T("S-UONG")],"NV-01")
DR += rows("R-NV02","Có thai: nhập bệnh viện Sản, Sản Nhi hoặc đa khoa","song_song","ANY",[T("S-COTHAI")],"NV-02")
DR += rows("R-NV03","Người cao tuổi hoặc có bệnh nền: nên nhập viện sớm","song_song","ANY",[T("S-TUOI60"), T("S-BENHNEN")],"NV-03")
DR += rows("R-CT09","Đang dùng chẹn beta: không dựa vào mạch để loại trừ sốc","song_song","ANY",[T("S-CHENBETA")],"CT-09")
DR += rows("R-PD04","Trẻ có dấu hiệu cảnh báo: xem PD-04 (xử trí như sốc)","chi_bao","ANY",[
  T("E-CHILANH"), ["E-CRT","≥",3,"","","V04"], ["E-PI","<",0.7,"","",""], T("S-LUDU"),
  ["E-HIEUAP","≤",25,"","","khi HA còn bình thường"]],"PD-04")
for r in DR:
    for i in (6, 8):
        if isinstance(r[i], float): r[i] = str(r[i]).replace(".", ",")
HEAD_SIGN = ["sign_id","ten","kieu","don_vi","the_nguon","ghi_chu"]
HEAD_DR = ["rule_id","ket_luan","cach_dung","kieu_nhom","phan_tu","toan_tu","nguong","toan_tu_khong","nguong_khong","ghi_chu","the_nguon"]
