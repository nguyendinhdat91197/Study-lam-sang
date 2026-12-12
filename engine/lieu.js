// Bộ máy liều dùng chung (Drug engine). Chỉ làm phép tính trên số lấy từ dữ liệu của bệnh; không có liều nào nằm trong file này.
// Nguyên tắc an toàn:
// - Thiếu cân nặng thì không ra số. Tuổi ngoài phạm vi tài liệu thì không tính.
// - Có trần liều thì cắt ở trần và báo rõ "đã giới hạn"; trần lấy từ đâu do dữ liệu khai báo.
// - Không làm tròn theo dạng bào chế, không quy đổi thuốc, không tự kê đơn.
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
      const r = {doi_tuong: g.nhan || g.doi_tuong, kieu: g.kieu, the: g.the, don_vi: g.don_vi, cach_dung: g.cach_dung || '', min: g.min, max: g.max, tran: g.tran, tran_nguon: g.tran_nguon || ''};
      if (g.kieu === 'theo_can') {
        const t = W === null ? null : theoCan(W, g.min, g.max, g.tran);
        if (!t) r.ket = 'can_can_nang'; else Object.assign(r, {ket: 'tinh', kq_min: t.min, kq_max: t.max, tho_min: t.tho_min, tho_max: t.tho_max, gioi_han: t.gioi_han, can: W});
      } else r.ket = g.kieu === 'co_dinh' ? 'co_dinh' : 'the';
      return r;
    });
    return out;
  }
  return {congThuc, theoCan, theoBang, tinh};
})();
