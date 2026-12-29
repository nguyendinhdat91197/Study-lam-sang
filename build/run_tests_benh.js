// Chạy ca kiểm thử của các bệnh có khai báo danh_gia (benh/<bệnh>/ca_kiem_thu.json) trên trang đã dựng.
// Cách dùng: node run_tests_benh.js <page.html> <results_benh.json>. Có ca không đạt thì thoát với mã lỗi, dừng việc dựng trang.
const {JSDOM} = require('jsdom'); const fs = require('fs');
const [page, outf] = process.argv.slice(2);
const html = fs.readFileSync(page, 'utf8');
const w = new JSDOM(html, {runScripts: 'dangerously', url: 'https://x.test/', pretendToBeVisual: true}).window;
require('./test_copd')(w.__BENH.copd);
require('./test_hbv')(w.__BENH.hbv);
require('./test_protocol')(w);
require('./test_study')(w);
require('./test_benh_an')(w);
require('./test_cap')(w);
const out = {}; let fail = 0;
for (const [ma, P] of Object.entries(w.__BENH || {})) {
  if (!(P.ca_kiem_thu || []).length) continue;
  const R = out[ma] = {tong: 0, dat: 0, ca: {}};
  for (const tc of P.ca_kiem_thu) {
    if (tc.lieu) {   // ca kiểm thử liều (engine/lieu.js)
      const muc = (P.lieu || []).find(x => x.ma === tc.lieu), m = tc.mong_doi, sai = [];
      const o = muc ? w.ClinicalDose.tinh(P, muc, {tuoi: tc.tuoi !== undefined ? tc.tuoi : tc.tuoi_thang !== undefined ? tc.tuoi_thang / 12 : undefined, can: tc.can}) : null;
      if (!o) sai.push('không có mục liều ' + tc.lieu);
      else {
        if (o.ket !== m.ket) sai.push(`ket: ${o.ket}, mong đợi ${m.ket}`);
        if (m.ghi_chu !== undefined && (o.ghi_chu.length > 0) !== m.ghi_chu) sai.push(`ghi chú: ${o.ghi_chu.length}`);
        if (o.nhom.length !== m.nhom.length) sai.push(`số nhóm: ${o.nhom.map(g => g.doi_tuong).join(',') || '–'}`);
        else m.nhom.forEach((e, i) => { for (const k of Object.keys(e)) if (o.nhom[i][k] !== e[k]) sai.push(`${e.doi_tuong}.${k}: ${o.nhom[i][k]}, mong đợi ${e[k]}`); });
      }
      R.tong++; if (!sai.length) R.dat++; else fail++;
      R.ca[tc.tc_id] = {loai: tc.loai, mo_ta: tc.mo_ta, status: sai.length ? 'Chưa đạt' : 'Đạt', detail: sai.join('; '), ket_qua: o ? o.nhom.map(g => `${g.doi_tuong}: ${g.ket}${g.ket === 'tinh' ? ` ${g.kq_min}–${g.kq_max}` : ''}`).join('; ') : ''};
      if (sai.length) console.error(`Chưa đạt ${ma} ${tc.tc_id}: ${sai.join('; ')}`);
      continue;
    }
    const dg = (P.danh_gia || []).find(x => x.ma === tc.danh_gia), m = tc.mong_doi, sai = [];
    const o = !dg ? null : dg.kieu === 'chon' ? w.ClinicalAssess.chon(P, dg, {tuoi: tc.tuoi, chon: tc.chon}) : w.ClinicalAssess.evaluate(P, dg, {tuoi: tc.tuoi !== undefined ? tc.tuoi : tc.tuoi_thang !== undefined ? tc.tuoi_thang / 12 : undefined, v: tc.v});
    if (!o) sai.push('không có đánh giá ' + tc.danh_gia);
    else {
      if (o.ket !== m.ket) sai.push(`ket: ${o.ket}, mong đợi ${m.ket}`);
      if (m.the !== undefined && o.the.join(',') !== String(m.the || '')) sai.push(`thẻ: ${o.the.join(',') || '–'}, mong đợi ${m.the || '–'}`);
      if (m.xu_tri !== undefined) { const a = o.xu_tri.flatMap(g => g.the).join(','), b = m.xu_tri.join(','); if (a !== b) sai.push(`xử trí: ${a || '–'}, mong đợi ${b || '–'}`); }
      if (m.lua_chon !== undefined && o.lua_chon.join(',') !== m.lua_chon.join(',')) sai.push(`lựa chọn: ${o.lua_chon.join(',') || '–'}`);
      if (m.khan !== undefined && o.khan !== m.khan) sai.push(`khẩn: ${o.khan}`);
      if (m.canh_bao !== undefined && ((o.canh_bao || []).length > 0) !== m.canh_bao) sai.push(`cảnh báo chưa loại trừ: ${o.canh_bao.length > 0 ? 'có' : 'không'}, mong đợi ${m.canh_bao ? 'có' : 'không'}`);
      if (m.thieu !== undefined) { const a = (o.can_kham || []).map(x => x.dau_hieu).sort().join(','), b = [...m.thieu].sort().join(','); if (a !== b) sai.push(`còn thiếu: ${a || '–'}, mong đợi ${b || '–'}`); }
    }
    R.tong++; if (!sai.length) R.dat++; else fail++;
    R.ca[tc.tc_id] = {loai: tc.loai, mo_ta: tc.mo_ta, status: sai.length ? 'Chưa đạt' : 'Đạt', detail: sai.join('; '), ket_qua: o ? o.muc : ''};
    if (sai.length) console.error(`Chưa đạt ${ma} ${tc.tc_id}: ${sai.join('; ')}`);
  }
  console.log(`${ma}: ${R.dat}/${R.tong} ca đạt`);
}
fs.writeFileSync(outf, JSON.stringify(out, null, 1) + '\n');
process.exit(fail ? 1 : 0);
