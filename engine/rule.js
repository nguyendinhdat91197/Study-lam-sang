// Lõi bộ máy quy tắc, dùng chung cho mọi bệnh. Thuần dữ liệu, không chứa ngưỡng hay tên bệnh.
// Đầu vào: bảng dấu hiệu {mã: dòng}, bảng quy tắc (mỗi dòng một phần tử của một nhóm), giá trị v {mã dấu hiệu: true | false | số}.
// Ba trạng thái: true (Có), false (Không), null (chưa đủ dữ liệu). Ô không có giá trị KHÔNG bao giờ được tính là Không.
// Kiểu nhóm: ANY (≥ 1), ALL (tất cả), ATLEAST2 (≥ 2), DEM (số phần tử Có nằm trong [dem_tu, dem_den]).
window.ClinicalRules = (() => {
  const OP = {'>': (a, b) => a > b, '<': (a, b) => a < b, '≥': (a, b) => a >= b, '≤': (a, b) => a <= b};
  const code1 = s => (String(s || '').match(/\b[A-Z]{2}-\d{2}\b/) || [null])[0];
  const uniq = a => a.filter((x, i) => a.findIndex(y => y.dau_hieu === x.dau_hieu) === i);
  function make(S, DR, v) {
    const RID = new Set(DR.map(r => r.rule_id));
    const atom = (r, x) => {
      if (r.toan_tu === 'Có') return x === true ? true : x === false ? false : null;
      if (typeof x !== 'number' || !Number.isFinite(x)) return null;
      if (OP[r.toan_tu](x, r.nguong)) return true;
      if (r.toan_tu_khong) return OP[r.toan_tu_khong](x, r.nguong_khong) ? false : null;
      return false;
    };
    const memo = {};
    function rule(id) {
      if (memo[id]) return memo[id];
      const rows = DR.filter(r => r.rule_id === id); if (!rows.length) return memo[id] = {id, value: null, rows: [], items: []};
      const items = rows.map(r => {
        if (RID.has(r.phan_tu)) { const sub = rule(r.phan_tu); return {r, x: sub.value, sub}; }
        const raw = v[r.phan_tu]; const x = atom(r, raw);
        const mid = x === null && typeof raw === 'number' && Number.isFinite(raw);
        return {r, x, raw, mid};
      });
      const t = items.filter(i => i.x === true).length, n = items.filter(i => i.x === null).length;
      const k = rows[0].kieu_nhom, lo = Number(rows[0].dem_tu), hi = Number(rows[0].dem_den);
      const value = k === 'ALL' ? (items.some(i => i.x === false) ? false : n ? null : true)
        : k === 'ATLEAST2' ? (t >= 2 ? true : t + n < 2 ? false : null)
        : k === 'DEM' ? (t >= lo && t + n <= hi ? true : t > hi || t + n < lo ? false : null)
        : (t ? true : n ? null : false);
      return memo[id] = {id, value, ket_luan: rows[0].ket_luan, cach_dung: rows[0].cach_dung, the: rows[0].the_nguon, items};
    }
    const name = id => S[id] ? S[id].ten : id;
    // Vì sao Có: các dấu hiệu lá đã có, kèm thẻ nguồn
    const why = res => res.items.filter(i => i.x === true).flatMap(i => i.sub ? why(i.sub) : [{dau_hieu: i.r.phan_tu, ten: name(i.r.phan_tu), gia_tri: i.raw, the: code1(i.r.ghi_chu) || code1(res.the)}]);
    // Còn thiếu: các dấu hiệu lá chưa khai thác hoặc nằm giữa hai ngưỡng
    const missing = res => res.items.filter(i => i.x === null).flatMap(i => i.sub ? missing(i.sub) : [{dau_hieu: i.r.phan_tu, ten: name(i.r.phan_tu), ghi_chu: i.mid ? `giá trị ${String(i.raw).replace('.', ',')} nằm giữa hai ngưỡng. ${S[i.r.phan_tu]?.ghi_chu || ''}`.trim() : (S[i.r.phan_tu]?.ghi_chu || '')}]);
    return {rule, why, missing, memo};
  }
  return {make, uniq, code1};
})();
