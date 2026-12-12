// Đánh giá theo bậc, dùng chung cho mọi bệnh có khai báo danh_gia trong dữ liệu (benh/<bệnh>/danh_gia.json).
// Một đánh giá gồm các mức xếp từ nặng xuống nhẹ; mỗi mức trỏ tới một quy tắc (quy_tac.json) và một thẻ nguồn.
// Nguyên tắc an toàn:
// - Mức nặng hơn được xét trước; có mức Có là báo ngay, không chờ các ô khác.
// - Kết luận mức nhẹ hơn khi mức nặng hơn còn thiếu dữ liệu thì kèm cảnh báo "chưa loại trừ" và danh sách ô còn thiếu.
// - Không mức nào Có mà còn ô thiếu thì trả "Chưa đủ dữ liệu", không suy ra Không.
// - Tuổi ngoài phạm vi tài liệu (cau_hinh.pham_vi_tuoi) thì không kết luận.
window.ClinicalAssess = (() => {
  const {make, uniq} = window.ClinicalRules;
  const TT = 'Kết quả theo quy tắc trong gói dữ liệu, chưa được thẩm định chuyên môn. Không thay đánh giá của bác sĩ.';
  function evaluate(pack, dg, inp = {}) {
    const S = Object.fromEntries((pack.dau_hieu || []).map(s => [s.sign_id, s]));
    const A = Number.isFinite(inp.tuoi) ? inp.tuoi : null, pv = (pack.cau_hinh || {}).pham_vi_tuoi;
    const out = {ma: dg.ma, ket: '', muc: '', khan: false, the: [], xem_tiep: [], ly_do: [], can_kham: [], canh_bao: [], ghi_chu: [], trang_thai: TT};
    if (pv && A !== null && ((pv.tu != null && A < pv.tu) || (pv.duoi != null && A >= pv.duoi))) {
      out.ket = 'ngoai_pham_vi'; out.muc = 'Ngoài phạm vi tài liệu'; out.ghi_chu.push(pv.thong_bao); return out;
    }
    if (pv && A === null) out.ghi_chu.push('Chưa nhập tuổi. ' + pv.thong_bao);
    const E = make(S, pack.quy_tac || [], {...(inp.v || {})});
    const L = dg.muc.map(m => ({m, r: E.rule(m.rule_id)}));
    const i = L.findIndex(x => x.r.value === true);
    if (i >= 0) {
      const {m, r} = L[i];
      out.ket = 'muc'; out.muc = m.ten; out.khan = !!m.khan; out.the = [m.the]; out.xem_tiep = m.xem_tiep || []; out.ly_do = uniq(E.why(r));
      if (m.ghi_chu) out.ghi_chu.push(m.ghi_chu);
      L.slice(0, i).filter(x => x.r.value === null).forEach(x => { out.canh_bao.push(`Chưa loại trừ mức "${x.m.ten}": còn dấu hiệu chưa khai thác.`); out.can_kham.push(...E.missing(x.r)); });
    } else if (L.some(x => x.r.value === null)) {
      out.ket = 'chua_du'; out.muc = 'Chưa đủ dữ liệu để kết luận';
      L.filter(x => x.r.value === null).forEach(x => out.can_kham.push(...E.missing(x.r)));
    } else {
      const k = dg.khi_khong_muc || {ten: 'Không khớp mức nào trong tài liệu'};
      out.ket = 'khong_muc'; out.muc = k.ten; out.the = k.the ? [k.the] : []; out.xem_tiep = k.xem_tiep || []; if (k.ghi_chu) out.ghi_chu.push(k.ghi_chu);
    }
    out.can_kham = uniq(out.can_kham);
    out.quy_tac = Object.fromEntries(Object.values(E.memo).map(x => [x.id, x.value]));
    return out;
  }
  return {evaluate};
})();
