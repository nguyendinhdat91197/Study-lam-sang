// Chạy ca kiểm thử của các bệnh có khai báo danh_gia (benh/<bệnh>/ca_kiem_thu.json) trên trang đã dựng.
// Cách dùng: node run_tests_benh.js <page.html> <results_benh.json>. Có ca không đạt thì thoát với mã lỗi, dừng việc dựng trang.
const {JSDOM} = require('jsdom'); const fs = require('fs');
const [page, outf] = process.argv.slice(2);
const html = fs.readFileSync(page, 'utf8');
const w = new JSDOM(html, {runScripts: 'dangerously', url: 'https://x.test/', pretendToBeVisual: true}).window;
const out = {}; let fail = 0;
for (const [ma, P] of Object.entries(w.__BENH || {})) {
  if (!(P.ca_kiem_thu || []).length) continue;
  const R = out[ma] = {tong: 0, dat: 0, ca: {}};
  for (const tc of P.ca_kiem_thu) {
    const dg = (P.danh_gia || []).find(x => x.ma === tc.danh_gia), m = tc.mong_doi, sai = [];
    const o = !dg ? null : dg.kieu === 'chon' ? w.ClinicalAssess.chon(P, dg, {tuoi: tc.tuoi, chon: tc.chon}) : w.ClinicalAssess.evaluate(P, dg, {tuoi: tc.tuoi, v: tc.v});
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
