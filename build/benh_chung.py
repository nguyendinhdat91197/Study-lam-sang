"""Hàm dùng chung cho các bộ thẻ benh/<thư mục>/the.json."""
import csv, hashlib, io, json

COT_CSV = ['ma_the', 'buoc', 'ten_buoc', 'doi_tuong', 'neu', 'thi', 'the_lien_quan', 'nguon', 'trang', 'nguon_loai',
           'trang_thai', 'doi_chieu_mat', 'tham_dinh_nguoi', 'tham_dinh_ngay', 'ghi_chu_duyet']
TRANG_THAI = ['Nháp chờ duyệt', 'Đã thẩm định', 'Cần sửa', 'Đề nghị bỏ']


def ma_noi_dung(c):
    """Dấu vân tay nội dung thẻ: đổi chữ NẾU, THÌ hoặc đối tượng là đổi mã. Dùng để biết ý kiến duyệt còn khớp thẻ không."""
    s = '\n'.join([c.get('doi_tuong') or '', c['neu'], c['thi']])
    return hashlib.sha1(s.encode('utf-8')).hexdigest()[:10]


def trang(c):
    return c.get('trang') or c.get('trang_gina') or ''


def doc(duong_dan):
    return json.load(open(duong_dan, encoding='utf-8'))


def ghi(goi, duong_json, duong_csv):
    """Ghi the.json và xuất lại the.csv (mở bằng Excel, có BOM)."""
    with open(duong_json, 'w', encoding='utf-8') as f:
        json.dump(goi, f, ensure_ascii=False, indent=1)
        f.write('\n')
    out = io.StringIO()
    w = csv.writer(out, lineterminator='\n')
    w.writerow(COT_CSV)
    for c in goi['the']:
        w.writerow([trang(c) if k == 'trang' else c.get(k, '') for k in COT_CSV])
    open(duong_csv, 'w', encoding='utf-8-sig', newline='').write(out.getvalue())
