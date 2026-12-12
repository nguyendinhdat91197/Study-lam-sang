"""Xử lý hộp thư duyệt: mọi file duyet-gui/*.csv (do tab Duyệt thẻ gửi lên GitHub).

Chạy tự động bởi GitHub Actions (.github/workflows/ap-duyet.yml), hoặc tay: python3 -I build/ap_hop_thu.py
- Tìm bộ thẻ theo cột ma_benh, áp ý kiến (như build/ap_duyet.py --ghi).
- File đã xử lý chuyển sang duyet-gui/da-ap/, kèm file .txt ghi kết quả (áp được bao nhiêu, bỏ qua vì sao).
- File hỏng (sai cột, không rõ bệnh) chuyển sang duyet-gui/loi/ kèm lý do.
- Chạy xong, kiểm tra lại mọi bộ thẻ đã đổi; lỗi thì dừng (không dựng trang, không commit).
"""
import glob, os, shutil, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ap_duyet import FileSai, ap, doc_csv
from benh_chung import doc

goc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
hop = os.path.join(goc, 'duyet-gui')
thu_muc_benh = {doc(f)['benh']['ma']: os.path.dirname(f) for f in glob.glob(os.path.join(goc, 'benh', '*', 'the.json'))
                if not os.path.basename(os.path.dirname(f)).startswith('_')}
if os.path.exists(os.path.join(goc, 'benh', 'dengue', 'nguon', 'the.json')): thu_muc_benh['dengue'] = os.path.join(goc, 'benh', 'dengue')
files = sorted(glob.glob(os.path.join(hop, '*.csv')))
if not files: print('Hộp thư trống.'); sys.exit(0)
doi = set()
for f in files:
    ten = os.path.basename(f)
    try:
        ma = {r['ma_benh'] for r in doc_csv(f)}
        if len(ma) != 1 or next(iter(ma)) not in thu_muc_benh: raise FileSai(f'Không tìm thấy bộ thẻ cho mã bệnh: {", ".join(sorted(ma))}')
        tm = thu_muc_benh[next(iter(ma))]
        bc, n = ap(tm, f, ghi_that=True)
        if n: doi.add(tm)
        dich = os.path.join(hop, 'da-ap')
    except FileSai as e:
        bc, dich = [f'Lỗi cả file: {e}'], os.path.join(hop, 'loi')
    os.makedirs(dich, exist_ok=True)
    shutil.move(f, os.path.join(dich, ten))
    open(os.path.join(dich, ten[:-4] + '.txt'), 'w', encoding='utf-8').write('\n'.join(bc) + '\n')
    print(ten + ':\n' + '\n'.join(bc))
for tm in sorted(doi):
    if os.path.basename(tm) == 'dengue': continue   # Dengue được kiểm tra ở bước dựng trang (build/build_pack.py trong build/dung.sh)
    r = subprocess.run([sys.executable, '-I', os.path.join(goc, 'build', 'kiem_tra_benh.py'), os.path.join(tm, 'the.json')], capture_output=True, text=True)
    print(r.stdout.strip())
    if r.returncode: sys.exit(f'Bộ thẻ {tm} không qua kiểm tra sau khi áp, dừng lại.')
