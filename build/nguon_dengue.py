"""Đọc và ghi dữ liệu gốc của Dengue.

Nguồn sự thật nằm trong repo: benh/dengue/nguon/<tab>.json (mỗi file là một tab của bảng thẻ cũ, mỗi dòng một đối tượng).
File Excel xuất từ Google Sheets chỉ còn dùng để nhập một lần (build/nhap_xlsx.py).
"""
import datetime, json, os


def doc_xlsx(xlsx):
    """Đọc mọi tab của file Excel. Trả về (dict tab -> danh sách dòng, danh sách ô bị Sheets đổi thành kiểu ngày)."""
    import openpyxl
    wb = openpyxl.load_workbook(xlsx, data_only=True)
    typed_dates, T = [], {}
    for ws in wb:
        rows = list(ws.iter_rows(values_only=True)); res = []
        hdr = rows[0] if rows else []
        for i, r in enumerate(rows[1:], start=2):
            if all(v is None or v == '' for v in r): continue
            d = {}
            for k, v in zip(hdr, r):
                if k is None: continue
                if isinstance(v, float) and v.is_integer(): v = int(v)
                if isinstance(v, (datetime.datetime, datetime.date)):
                    typed_dates.append(f'{ws.title}!{k} dòng {i}'); v = v.strftime('%d/%m/%Y')
                d[k] = v
            res.append(d)
        T[ws.title] = res
    return T, typed_dates


def doc_thu_muc(thu_muc):
    """Đọc benh/dengue/nguon. Thứ tự tab lấy từ _meta.json."""
    meta = json.load(open(os.path.join(thu_muc, '_meta.json'), encoding='utf-8'))
    return {t: json.load(open(os.path.join(thu_muc, t + '.json'), encoding='utf-8')) for t in meta['thu_tu_tab']}, meta


def ghi_thu_muc(T, thu_muc, meta):
    os.makedirs(thu_muc, exist_ok=True)
    for t, rows in T.items():
        with open(os.path.join(thu_muc, t + '.json'), 'w', encoding='utf-8') as f:
            json.dump(rows, f, ensure_ascii=False, indent=1); f.write('\n')
    with open(os.path.join(thu_muc, '_meta.json'), 'w', encoding='utf-8') as f:
        json.dump({**meta, 'thu_tu_tab': list(T)}, f, ensure_ascii=False, indent=1); f.write('\n')
