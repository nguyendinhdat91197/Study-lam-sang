// Đánh giá theo bậc, dùng chung cho mọi bệnh có khai báo danh_gia trong dữ liệu (benh/<bệnh>/danh_gia.json).
// Một đánh giá gồm các mức xếp từ nặng xuống nhẹ; mỗi mức trỏ tới một quy tắc (quy_tac.json) và một thẻ nguồn.
// Nguyên tắc an toàn:
// - Mức nặng hơn được xét trước; có mức Có là báo ngay, không chờ các ô khác.
// - Kết luận mức nhẹ hơn khi mức nặng hơn còn thiếu dữ liệu thì kèm cảnh báo "chưa loại trừ" và danh sách ô còn thiếu.
// - Không mức nào Có mà còn ô thiếu thì trả "Chưa đủ dữ liệu", không suy ra Không.
// - Tuổi ngoài phạm vi tài liệu (cau_hinh.pham_vi_tuoi) thì không kết luận.
// - Bảng có mốc tuổi riêng (tuoi_thang) không dùng cho trẻ ngoài mốc; bảng có tuoi_thang.can_tuoi thì chưa nhập tuổi là chưa kết luận. Bảng có điều kiện mở (mo_khi, ví dụ "trẻ có ho hoặc khó thở"):
//   chưa hỏi thì chưa phân loại, trả lời Không thì báo không áp dụng; không bao giờ tự xếp trẻ vào mức nhẹ nhất khi chưa hỏi triệu chứng.
window.ClinicalAssess = (() => {
  const {make, uniq} = window.ClinicalRules;
  const TT = 'Kết quả theo quy tắc trong gói dữ liệu, chưa được thẩm định chuyên môn. Không thay đánh giá của bác sĩ.';
  // Nhóm đối tượng theo tuổi, lấy từ cau_hinh.quy_tac_tuoi của bệnh (mỗi mốc có ghi nguồn)
  const nhomTuoi = (pack, A) => ((pack.cau_hinh || {}).quy_tac_tuoi || []).filter(r => (r.tu == null || A >= r.tu) && (r.duoi == null || A < r.duoi)).map(r => r.nhom);
  // Xử trí theo tình trạng: chỉ là danh sách thẻ nguồn xếp theo nhóm; bỏ thẻ ngoài đối tượng của tuổi đã nhập.
  function xuTri(pack, ds, A) {
    const T = Object.fromEntries(pack.the.map(c => [c.ma_the, c])), N = A === null ? null : nhomTuoi(pack, A), auto = new Set(((pack.cau_hinh || {}).quy_tac_tuoi || []).map(r => r.nhom));
    const hop = c => { const g = String(c.doi_tuong || 'Tất cả').split(/;\s*/).map(x => x.trim()); return N === null || g.includes('Tất cả') || g.some(x => N.includes(x)) || !g.some(x => auto.has(x)); };
    return (ds || []).map(g => ({ten: g.ten, the: g.the.filter(c => T[c] && hop(T[c]))})).filter(g => g.the.length);
  }
  const ngoai = (pv, A) => pv && A !== null && ((pv.tu != null && A < pv.tu) || (pv.duoi != null && A >= pv.duoi));
  // Đánh giá kiểu "chọn": người dùng chọn mô tả của nguồn khớp nhất; trang không tự phân loại.
  function chon(pack, dg, inp = {}) {
    const A = Number.isFinite(inp.tuoi) ? inp.tuoi : null, pv = (pack.cau_hinh || {}).pham_vi_tuoi;
    const out = {ma: dg.ma, ket: '', muc: '', nhom: '', lua_chon: [], the: [], xu_tri: [], ghi_chu: [], trang_thai: TT};
    if (ngoai(pv, A)) { out.ket = 'ngoai_pham_vi'; out.muc = 'Ngoài phạm vi tài liệu'; out.ghi_chu.push(pv.thong_bao); return out; }
    if (A === null) { out.ket = 'can_tuoi'; out.muc = 'Cần nhập tuổi để biết dùng bảng của nhóm nào'; return out; }
    const N = nhomTuoi(pack, A), g = (dg.nhom || []).find(x => N.includes(x.doi_tuong));
    if (!g) { out.ket = 'ngoai_pham_vi'; out.muc = 'Tài liệu không có bảng cho tuổi này'; return out; }
    out.nhom = g.doi_tuong; out.lua_chon = g.lua_chon;
    if (!g.lua_chon.includes(inp.chon)) { out.ket = 'chua_chon'; out.muc = 'Chưa chọn mô tả'; return out; }
    out.ket = 'chon'; out.muc = 'Theo mô tả đã chọn'; out.the = [inp.chon]; out.xu_tri = xuTri(pack, g.xu_tri, A);
    if (dg.ghi_chu) out.ghi_chu.push(dg.ghi_chu);
    return out;
  }
  function evaluate(pack, dg, inp = {}) {
    const S = Object.fromEntries((pack.dau_hieu || []).map(s => [s.sign_id, s]));
    const A = Number.isFinite(inp.tuoi) ? inp.tuoi : null, pv = (pack.cau_hinh || {}).pham_vi_tuoi;
    const out = {ma: dg.ma, ket: '', muc: '', khan: false, the: [], xem_tiep: [], xu_tri: [], ly_do: [], can_kham: [], canh_bao: [], ghi_chu: [], trang_thai: TT};
    if (pv && A !== null && ((pv.tu != null && A < pv.tu) || (pv.duoi != null && A >= pv.duoi))) {
      out.ket = 'ngoai_pham_vi'; out.muc = 'Ngoài phạm vi tài liệu'; out.ghi_chu.push(pv.thong_bao); return out;
    }
    if (pv && A === null) out.ghi_chu.push('Chưa nhập tuổi. ' + pv.thong_bao);
    const thang = A === null ? null : Math.round(A * 1200) / 100, tt = dg.tuoi_thang;
    if (tt && tt.can_tuoi && thang === null) { out.ket = 'can_tuoi'; out.muc = 'Cần nhập tuổi: bảng này chỉ dùng cho một nhóm tuổi'; out.can_kham = [{dau_hieu: '__tuoi', ten: 'Tuổi (nhập ở đầu trang)', ghi_chu: ''}]; out.ghi_chu.push(tt.thong_bao); return out; }
    if (tt && thang !== null && ((tt.tu != null && thang < tt.tu) || (tt.duoi != null && thang >= tt.duoi))) { out.ket = 'ngoai_nhom'; out.muc = 'Bảng này không dùng cho tuổi đã nhập'; out.ghi_chu.push(tt.thong_bao); return out; }
    const E = make(S, pack.quy_tac || [], {...(inp.v || {})}, {thang});
    if (dg.mo_khi) {
      const g = E.rule(dg.mo_khi);
      if (g.value === false) { out.ket = 'khong_ap_dung'; out.muc = dg.khi_dong || 'Không có triệu chứng này: không phân loại'; return out; }
      if (g.value === null) { out.ket = 'chua_hoi'; out.muc = 'Chưa đủ thông tin để biết có dùng bảng này không'; out.can_kham = uniq(E.missing(g)); return out; }
    }
    const L = dg.muc.map(m => ({m, r: E.rule(m.rule_id)}));
    const i = L.findIndex(x => x.r.value === true);
    if (i >= 0) {
      const {m, r} = L[i];
      out.ket = 'muc'; out.muc = m.ten; out.khan = !!m.khan; out.the = [m.the]; out.xem_tiep = m.xem_tiep || []; out.xu_tri = xuTri(pack, m.xu_tri, A); out.ly_do = uniq(E.why(r));
      if (m.ghi_chu) out.ghi_chu.push(m.ghi_chu);
      L.slice(0, i).filter(x => x.r.value === null).forEach(x => { out.canh_bao.push(`Chưa loại trừ mức "${x.m.ten}": còn dấu hiệu chưa khai thác.`); out.can_kham.push(...E.missing(x.r)); });
    } else if (L.some(x => x.r.value === null)) {
      out.ket = 'chua_du'; out.muc = 'Chưa đủ dữ liệu để kết luận';
      L.filter(x => x.r.value === null).forEach(x => out.can_kham.push(...E.missing(x.r)));
    } else {
      const k = dg.khi_khong_muc || {ten: 'Không khớp mức nào trong tài liệu'};
      out.ket = 'khong_muc'; out.muc = k.ten; out.the = k.the ? [k.the] : []; out.xem_tiep = k.xem_tiep || []; out.xu_tri = xuTri(pack, k.xu_tri, A); if (k.ghi_chu) out.ghi_chu.push(k.ghi_chu);
    }
    out.can_kham = uniq(out.can_kham);
    out.quy_tac = Object.fromEntries(Object.values(E.memo).map(x => [x.id, x.value]));
    return out;
  }
  return {evaluate, chon};
})();
