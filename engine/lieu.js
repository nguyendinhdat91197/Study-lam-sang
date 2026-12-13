// Bộ máy liều dùng chung (Drug engine). Chỉ làm phép tính trên số lấy từ dữ liệu của bệnh; không có liều nào nằm trong file này.
// Nguyên tắc an toàn:
// - Thiếu cân nặng thì không ra số. Tuổi ngoài phạm vi tài liệu thì không tính.
// - Có trần liều thì cắt ở trần và báo rõ "đã giới hạn"; trần lấy từ đâu do dữ liệu khai báo.
// - Không làm tròn theo dạng bào chế, không quy đổi thuốc, không tự kê đơn.
// - Liều tra bảng (kiểu bang): chỉ chọn dòng của bảng in; không nội suy, không ngoại suy. Cân nặng và tuổi rơi vào hai dòng khác nhau thì báo lệch
//   và không tự chọn, trừ khi dữ liệu khai báo câu ưu tiên cân nặng chép từ nguồn (uu_tien_can).
window.ClinicalDose = (() => {
  // Công thức trong bảng dữ liệu: chỉ cho số, W (cân nặng), H (chiều cao), A (tuổi), IBW và phép tính cơ bản.
  function congThuc(expr, vars) {
    let e = String(expr).trim();
    if (!/^[0-9WHAIB.+\-*/()<=>& ]+$/.test(e)) return NaN;
    e = e.replace(/(\d+(?:\.\d+)?)\s*(<=|<)\s*W\s*(<=|<)\s*(\d+(?:\.\d+)?)/, '$1$2W&&W$3$4');
    try { return Function('W', 'H', 'A', 'IBW', '"use strict";return (' + e + ')')(vars.W, vars.H, vars.A, vars.IBW); } catch { return NaN; }
  }
  // Liều theo cân nặng: W × (min..max) mỗi kg, cắt ở trần nếu có. Trả về số chưa làm tròn.
  function theoCan(W, min, max, tran) {
    if (!(Number.isFinite(W) && W > 0)) return null;
    const tho_min = W * min, tho_max = W * max, co = Number.isFinite(tran);
    return {tho_min, tho_max, min: co ? Math.min(tho_min, tran) : tho_min, max: co ? Math.min(tho_max, tran) : tho_max, gioi_han: co && tho_max > tran};
  }
  // Bảng theo khoảng cân nặng: chọn dòng có điều kiện đúng, tính công thức của dòng đó.
  function theoBang(rows, W, cotDieuKien, cotCongThuc) {
    if (!(Number.isFinite(W) && W > 0)) return null;
    const dong = rows.find(r => r[cotDieuKien] && congThuc(r[cotDieuKien], {W}) === true);
    return dong ? {dong, gia_tri: congThuc(dong[cotCongThuc], {W})} : null;
  }
  const nhomTuoi = (pack, A) => ((pack.cau_hinh || {}).quy_tac_tuoi || []).filter(r => (r.tu == null || A >= r.tu) && (r.duoi == null || A < r.duoi)).map(r => r.nhom);
  // Tra bảng theo khoảng cân nặng (kg) và/hoặc tuổi (tháng). Mốc của mỗi dòng: _tu (≥), _tren (>), _duoi (<), _den (≤).
  const MOC = ['_tu', '_tren', '_duoi', '_den'];
  const coMoc = (d, k) => MOC.some(s => d[k + s] != null);
  const trong = (x, d, k) => (d[k + '_tu'] == null || x >= d[k + '_tu']) && (d[k + '_tren'] == null || x > d[k + '_tren']) && (d[k + '_duoi'] == null || x < d[k + '_duoi']) && (d[k + '_den'] == null || x <= d[k + '_den']);
  function traBang(g, W, thang) {
    const tim = (x, k) => g.dong.findIndex(d => coMoc(d, k) && trong(x, d, k));
    const dung_can = g.dong.some(d => coMoc(d, 'can')), dung_tuoi = g.dong.some(d => coMoc(d, 'thang'));
    const coCan = W !== null && dung_can, coTuoi = thang !== null && dung_tuoi;
    const ic = coCan ? tim(W, 'can') : -1, it = coTuoi ? tim(thang, 'thang') : -1;
    let ket, theo = '';
    if (!coCan && !coTuoi) ket = 'bang_chua_nhap';
    else if ((!coCan || ic < 0) && (!coTuoi || it < 0)) ket = 'bang_ngoai';
    else if (coCan && coTuoi && ic !== it) { if (g.uu_tien_can && ic >= 0) { ket = 'bang_khop'; theo = 'can'; } else ket = 'bang_lech'; }
    else { ket = 'bang_khop'; theo = coCan && coTuoi ? 'ca_hai' : coCan ? 'can' : 'tuoi'; }
    return {ket, theo, dong_can: ic, dong_tuoi: it, dung_can, dung_tuoi, da_can: coCan, da_tuoi: coTuoi};
  }
  // Tính một mục liều khai báo trong lieu.json của bệnh.
  function tinh(pack, muc, inp = {}) {
    const A = Number.isFinite(inp.tuoi) ? inp.tuoi : null, W = Number.isFinite(inp.can) && inp.can > 0 ? inp.can : null, pv = (pack.cau_hinh || {}).pham_vi_tuoi;
    const out = {ma: muc.ma, ten: muc.ten, the_nguon: muc.the_nguon, ket: 'ok', nhom: [], ghi_chu: []};
    if (pv && A !== null && ((pv.tu != null && A < pv.tu) || (pv.duoi != null && A >= pv.duoi))) { out.ket = 'ngoai_pham_vi'; out.ghi_chu.push(pv.thong_bao); return out; }
    let G = muc.nhom;
    if (A !== null) {
      const N = nhomTuoi(pack, A), khop = G.filter(g => g.doi_tuong === 'Tất cả' || N.includes(g.doi_tuong));
      if (khop.length) G = khop; else if (muc.khi_khong_ro_nhom) out.ghi_chu.push(muc.khi_khong_ro_nhom);   // nguồn không nêu nhóm cho tuổi này: hiện mọi nhóm, không tự chọn
    }
    out.nhom = G.map(g => {
      const r = {doi_tuong: g.nhan || g.doi_tuong, kieu: g.kieu, don_vi_kq: g.don_vi_kq || g.don_vi, the: g.the, don_vi: g.don_vi, cach_dung: g.cach_dung || '', min: g.min, max: g.max, tran: g.tran, tran_nguon: g.tran_nguon || ''};
      if (g.kieu === 'theo_can') {
        const t = W === null ? null : theoCan(W, g.min, g.max, g.tran);
        if (!t) r.ket = 'can_can_nang'; else Object.assign(r, {ket: 'tinh', kq_min: t.min, kq_max: t.max, tho_min: t.tho_min, tho_max: t.tho_max, gioi_han: t.gioi_han, can: W});
      } else if (g.kieu === 'bang') Object.assign(r, {cot: g.cot, dong: g.dong, uu_tien_can: g.uu_tien_can || '', can: W, thang: A === null ? null : Math.round(A * 1200) / 100}, traBang(g, W, A === null ? null : Math.round(A * 1200) / 100));
      else if (g.kieu === 'khong_dung') Object.assign(r, {ket: 'khong_dung', trich: g.trich});   // câu "không dùng" chép từ thẻ nguồn
      else r.ket = g.kieu === 'co_dinh' ? 'co_dinh' : 'the';
      return r;
    });
    return out;
  }
  return {congThuc, theoCan, theoBang, traBang, tinh};
})();
