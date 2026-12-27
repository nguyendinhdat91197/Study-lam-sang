"""Hàm dùng chung cho các bộ thẻ benh/<thư mục>/the.json."""
import csv, hashlib, io, json, os, re

COT_CSV = ['ma_the', 'buoc', 'ten_buoc', 'module', 'doi_tuong', 'neu', 'thi', 'the_lien_quan', 'nguon', 'trang', 'nguon_loai',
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


PHU = ['dau_hieu', 'quy_tac', 'danh_gia', 'ca_kiem_thu', 'lieu', 'nguong', 'protocol']   # file tùy chọn cạnh the.json, cho phần đánh giá theo quy tắc


def doc_goi(duong_the_json):
    """Đọc the.json rồi gộp các file tùy chọn cùng thư mục (dau_hieu.json, quy_tac.json, danh_gia.json, ca_kiem_thu.json)."""
    goi = doc(duong_the_json); tm = os.path.dirname(duong_the_json)
    for k in PHU:
        f = os.path.join(tm, k + '.json')
        if os.path.exists(f): goi[k] = doc(f)
    return goi


def ghi(goi, duong_json, duong_csv):
    """Ghi the.json và xuất lại the.csv (mở bằng Excel, có BOM)."""
    with open(duong_json, 'w', encoding='utf-8') as f:
        json.dump({k: v for k, v in goi.items() if k not in PHU}, f, ensure_ascii=False, indent=1)
        f.write('\n')
    out = io.StringIO()
    w = csv.writer(out, lineterminator='\n')
    w.writerow(COT_CSV)
    for c in goi['the']:
        w.writerow([trang(c) if k == 'trang' else c.get(k, '') for k in COT_CSV])
    open(duong_csv, 'w', encoding='utf-8-sig', newline='').write(out.getvalue())


_GOC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CDU = json.load(open(os.path.join(_GOC, 'schema', 'cdu.schema.json'), encoding='utf-8'))


def kiem_cdu(c, trang_truong='trang'):
    """Đối chiếu một thẻ với schema/cdu.schema.json. Trả về danh sách lỗi (rỗng là đạt).
    trang_truong: tên trường chứa trang nguồn của bệnh đó (Dengue dùng trang_byt)."""
    loi, c = [], {**c, 'trang': c.get(trang_truong) if trang_truong != 'trang' else trang(c)}
    for k in CDU['required']:
        if c.get(k) in (None, ''): loi.append(f'thiếu {k}')
    for k, quy in CDU['properties'].items():
        v = c.get(k)
        if v in (None, ''): continue
        if quy['type'] == 'string':
            v = str(v)
            if 'enum' in quy and v not in quy['enum']: loi.append(f'{k} "{v}" không thuộc: {", ".join(quy["enum"])}')
            if 'pattern' in quy and not re.search(quy['pattern'], v): loi.append(f'{k} "{v}" sai dạng')
            if len(v.strip()) < quy.get('minLength', 0): loi.append(f'{k} quá ngắn')
        elif quy['type'] == 'integer' and not isinstance(v, int): loi.append(f'{k} phải là số nguyên')
    return loi
