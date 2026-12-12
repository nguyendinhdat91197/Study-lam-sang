// Phân độ Dengue: phần riêng của bệnh (dấu hiệu tự tính, trình tự kết luận). Lõi đánh giá quy tắc ở engine/rule.js.
// Đầu vào: {tuoi: số năm, v: {mã dấu hiệu: true | false | số}}. Ô không có = chưa khai thác.
// Không tự thêm ngưỡng: mọi ngưỡng số nằm trong Decision_Rules và đã được kiểm khi đóng gói.
window.DengueRules = (() => {
  const {uniq, code1} = window.ClinicalRules;
  function evaluate(D, inp = {}) {
    const S = {}; for (const t of ['Symptoms', 'Examination', 'Investigations']) for (const s of (D[t] || [])) S[s.sign_id] = s;
    const DR = D.Decision_Rules || [];
    const v = {...(inp.v || {})}; const A = Number.isFinite(inp.tuoi) ? inp.tuoi : null; const notes = [];
    // Dấu hiệu suy ra (ghi rõ trong bảng dấu hiệu, cột kiểu = suy_ra)
    if (A !== null) { if (v['S-NHUNHI'] === undefined) v['S-NHUNHI'] = A <= 1; if (v['S-TUOI60'] === undefined) v['S-TUOI60'] = A >= 60; }
    if (Number.isFinite(v['E-HATT']) && Number.isFinite(v['E-HATTR']) && v['E-HIEUAP'] === undefined) v['E-HIEUAP'] = v['E-HATT'] - v['E-HATTR'];
    if (A !== null && Number.isFinite(v['E-HATT']) && v['E-TUTHA'] !== true) {
      const f = (D.cong_thuc || []).find(c => c.ma === 'HA-TT-TRE');
      if (A < 1) notes.push('Ngưỡng tụt HA dưới 1 tuổi chờ xác minh (V05): hãy tự đánh giá ô Tụt HA.');
      else if (A < 16 && f) {
        const m10 = String(f.bien || '').match(/≥\s*10 tuổi:\s*(\d+)/);
        const lim = A < 10 ? (/^[\d+*\sA.]+$/.test(f.cong_thuc) ? Function('A', `return ${f.cong_thuc}`)(A) : NaN) : (m10 ? Number(m10[1]) : NaN);
        if (Number.isFinite(lim) && v['E-HATT'] < lim) { v['E-TUTHA'] = true; notes.push(`HA tâm thu ${v['E-HATT']} mmHg dưới ngưỡng ${lim} mmHg của KH-08: tính là tụt HA.`); }
      }
    }
    const {rule, why, missing, memo} = window.ClinicalRules.make(S, DR, v);
    const R = id => rule(id);
    const soc = R('R-SOC'), p3 = R('R-PD03'), p2 = R('R-PD02'), ng = R('R-NG01');
    const child = A !== null ? A < 16 : null;
    const out = {muc: '', the: [], xu_tri: [], ly_do: [], can_kham: [], canh_bao: [], song_song: [], chi_bao: [], ghi_chu: notes,
      trang_thai: 'Kết quả theo quy tắc trong gói dữ liệu, chưa được thẩm định chuyên môn. Không thay đánh giá của bác sĩ.'};
    if (p3.value === true) {
      out.muc = 'SXHD nặng'; out.the.push('PD-03'); out.ly_do = why(p3);
      if (soc.value === true) out.canh_bao.push('Có dấu hiệu sốc: ' + uniq(why(soc)).map(x => `${x.ten} (${x.the})`).join('; '));
      out.xu_tri.push('NV-10');
    } else if (p2.value === true) {
      out.muc = 'SXHD có dấu hiệu cảnh báo'; out.the.push('PD-02'); out.ly_do = why(p2); out.xu_tri.push('NV-05');
      if (p3.value === null) { out.canh_bao.push('Chưa loại trừ SXHD nặng: còn dấu hiệu của PD-03 chưa khai thác.'); out.can_kham = uniq(missing(p3)); }
      if (child === true) { const p4 = R('R-PD04'); if (p4.value === true) out.chi_bao.push({the: 'PD-04', noi_dung: p4.ket_luan + '. Có: ' + uniq(why(p4)).map(x => x.ten).join('; ') + '. Cách kết hợp các dấu hiệu của PD-04 chờ xác minh (V22).'}); }
    } else if (p2.value === null || p3.value === null) {
      out.muc = 'Chưa đủ dữ liệu để phân độ'; out.the.push('PD-01');
      out.can_kham = uniq([...missing(p3), ...missing(p2), ...(ng.value === null ? missing(ng) : [])]);
    } else if (ng.value === false) {
      out.muc = 'Chưa đủ tiêu chuẩn nghi SXHD theo NG-01'; out.the.push('NG-01');
    } else if (ng.value === null) {
      out.muc = 'Chưa đủ dữ liệu để phân độ'; out.the.push('NG-01', 'PD-01'); out.can_kham = uniq(missing(ng));
    } else {
      out.muc = 'SXHD (chưa có dấu hiệu cảnh báo)'; out.the.push('PD-01');
      const nv = R('R-NV01');
      if (nv.value === true) { out.noi = 'Nhập viện'; out.xu_tri.push('NV-01'); out.ly_do = why(nv); }
      else if (nv.value === null) { out.noi = 'Chưa đủ dữ liệu để chọn nơi điều trị'; out.can_kham = uniq(missing(nv)); }
      else { out.noi = 'Ngoại trú'; out.xu_tri.push('DT-01', 'DT-07', 'DT-09'); }
    }
    const par = [...new Set(DR.filter(r => r.cach_dung === 'song_song').map(r => r.rule_id))];
    for (const id of par) { const x = R(id); if (x.value === true) out.song_song.push({the: code1(x.the), noi_dung: x.ket_luan}); }
    out.song_song.sort((a, b) => (b.the === 'CT-09') - (a.the === 'CT-09'));   // CT-09 hiện trước (bước 0)
    out.quy_tac = Object.fromEntries(Object.values(memo).map(x => [x.id, x.value]));
    return out;
  }
  return {evaluate};
})();
