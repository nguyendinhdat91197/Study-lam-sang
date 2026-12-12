// Runs Test_Cases against a page built from the pack. Usage: node run_tests.js <page.html> <pack.json> <results.json>
// Needs jsdom (npm i jsdom). Statuses: Đạt, Chưa đạt, Chờ xác minh (answer waits on a V-item), Chưa chạy (engine not built yet).
const {JSDOM} = require('jsdom'); const fs = require('fs');
const [page, packf, outf] = process.argv.slice(2);
const html = fs.readFileSync(page, 'utf8'); const pack = JSON.parse(fs.readFileSync(packf, 'utf8'));
function run(o = {}, view = 'lieu') {
  const dom = new JSDOM(html, {runScripts: 'dangerously', url: 'https://x.test/#' + view, pretendToBeVisual: true});
  const w = dom.window, d = w.document; w.requestAnimationFrame = f => f();
  for (const k of ['age', 'wt', 'ht', 'sex']) if (o[k] !== undefined) { const el = d.getElementById(k); el.value = o[k]; el.dispatchEvent(new w.Event('input', {bubbles: true})); }
  if (o.adj) { const c = d.getElementById('adj'); if (c && !c.disabled) { c.checked = true; c.dispatchEvent(new w.Event('change', {bubbles: true})); } }
  const txt = () => (d.getElementById('v-' + view)?.textContent || '').replace(/\s+/g, ' ');
  const who = () => [...d.querySelectorAll('#who button[aria-pressed=true]')].map(b => b.dataset.g);
  const cards = () => { const out = []; for (const n of [1,2,3,4,5,6,7]) { d.querySelector(`#rail button[data-s="${n}"]`).click(); out.push(...[...d.querySelectorAll('#stepbox .card .code')].map(x => x.textContent)); } return out; };
  return {d, w, txt, who, cards, adjDis: () => d.getElementById('adj')?.disabled};
}
const R = {}; const set = (id, ok, detail = '') => R[id] = {status: ok === true ? 'Đạt' : ok === false ? 'Chưa đạt' : ok, detail};
const iv = t => (t.match(/Cân nặng dùng.{0,600}/) || [''])[0];
let r, t;
t = run({age: '5', wt: '22'}).txt(); set('TC-CAL-01', /220–330/.test(t) && /1\.320 mg/.test(t));
t = run({age: '14', wt: '80'}).txt(); set('TC-CAL-02', /800–1\.000/.test(t) && /4\.000 mg \(đã giới hạn\)/.test(t) && /Đã giới hạn ở liều người lớn/.test(t));
t = run({age: '5', wt: '500'}).txt(); set('TC-CAL-03', /Đã khóa mọi phép tính/.test(t) && !/mg\/lần/.test(t));
const oral = [['9.99','999'],['10','1.000'],['20','1.500'],['22','1.540']].map(([w, v]) => new RegExp(v.replace('.', '\\.') + ' ml/24').test(run({age: '5', wt: w}).txt()));
set('TC-CAL-04', oral.every(Boolean), oral.join(','));
t = run({age: '5', wt: '500'}).txt(); set('TC-CAL-05', /Đã khóa/.test(t) && !/11\.100/.test(t));
t = run({age: '30', wt: '90', ht: '160', sex: 'nu', adj: 1}).txt(); set('TC-CAL-06', /52,4 kg/.test(t) && /67,4 kg đang dùng/.test(t), iv(t).slice(0, 160));
r = run({age: '30', wt: '50', ht: '100', sex: 'nu', adj: 1}); t = r.txt(); const t0 = run({age: '30', wt: '70', ht: '0', sex: 'nam'}).txt();
set('TC-CAL-07', /không tính được/.test(t) && !/-2,2|26,7/.test(t) && r.adjDis() === true && /50 kg đang dùng/.test(t) && /Đã khóa/.test(t0));
r = run({age: '30', wt: '45', ht: '170', sex: 'nam', adj: 1}); t = r.txt(); set('TC-CAL-07b', r.adjDis() === true && /45 kg đang dùng/.test(t) && !/57,6/.test(t));
const ha7 = /84 mmHg/.test(run({age: '7'}).txt()), ha10 = /90 mmHg/.test(run({age: '10'}).txt()); set('TC-CAL-08', ha7 && ha10);
set('TC-CAL-09', /Đã khóa/.test(run({age: '-1'}).txt()) ? 'Chờ xác minh' : false, 'Tuổi âm đã khóa; 0,5 tuổi chờ V05');
t = run({age: '30', wt: '90', ht: '160'}).txt(); set('TC-CAL-10', /dịch truyềnCân nặng lý tưởngcần chiều cao và giới/.test(t));
set('TC-CAL-11', 'Chờ xác minh', 'Chờ V07; trang hiện ra 1.600 ml/giờ');
const a = run({age: '-3', wt: '20'}), b = run({age: '200', wt: '60'});
set('TC-INP-01', /Đã khóa/.test(a.txt()) && /Đã khóa/.test(b.txt()) && a.who().length === 0);
r = run({age: '0.5'}, 'the'); const c1 = r.cards(); set('TC-FIL-01', r.who().includes('Nhũ nhi') && r.who().includes('Trẻ em') && c1.includes('NG-04') && c1.includes('CL-10'));
r = run({age: '45'}, 'the'); const c2a = r.cards(); r.d.querySelector('#who button[data-g="Có bệnh nền"]').click(); const c2b = r.cards();
set('TC-FIL-02', !c2a.includes('NV-03') && c2b.includes('NV-03'), `không chọn bệnh nền: ${c2a.includes('NV-03') ? 'hiện' : 'ẩn'}; chọn: ${c2b.includes('NV-03') ? 'hiện' : 'ẩn'}`);
set('TC-FIL-03', run({}, 'the').cards().length === pack.the.length && pack.the.length === 72, String(pack.the.length));
r = run({}, 'the'); const q = r.d.getElementById('q'); q.value = '<img src=x onerror=alert(1)>'; q.dispatchEvent(new r.w.Event('input'));
setTimeout(() => {
  set('TC-UI-01', !r.d.querySelector('#stepbox img'));
  const e = run({}, 'the'); const broken = [];
  for (const n of [1,2,3,4,5,6,7]) { e.d.querySelector(`#rail button[data-s="${n}"]`).click(); for (const x of e.d.querySelectorAll('#stepbox [data-go]')) if (!pack.the.find(c => c.ma_the === x.dataset.go)) broken.push(x.dataset.go); }
  set('TC-UI-02', broken.length === 0, broken.join(','));
  const dt4 = pack.the.find(c => c.ma_the === 'DT-04'); set('TC-DATA-01', /\bM7\b/.test(dt4.quyet_dinh || ''), dt4.quyet_dinh);
  const decs = new Set(pack.quyet_dinh.map(x => x.ma)); const missing = pack.the.flatMap(c => String(c.quyet_dinh || '').split(/[;,]\s*/).filter(Boolean)).filter(x => !decs.has(x));
  set('TC-DATA-02', missing.length === 0, missing.join(','));
  const dre = /^\d{2}\/\d{2}\/\d{4}$/; const bad = [...pack.the.flatMap(c => ['chot_ngay','doi_chieu_ngay','tham_dinh_ngay'].map(k => c[k]).filter(v => v && !dre.test(v))), ...pack.quyet_dinh.map(x => x.ngay_chot).filter(v => !dre.test(String(v)))];
  set('TC-DATA-03', bad.length === 0 && !(pack._pack.warnings || []).length, bad.join(',') + ((pack._pack.warnings || []).length ? ' cảnh báo: ' + pack._pack.warnings.join('; ') : ''));
  const srcs = new Set(pack.the.flatMap(c => String(c.nguon_loai).split(';').map(s => s.trim())));
  set('TC-DATA-04', [...srcs].every(s => ['BYT','Suy ra'].includes(s)) && !pack.so_sanh && pack.nguon.every(n => ['BYT','Suy ra'].includes(n.ma_nguon)), [...srcs].join(','));
  const td = pack.the.filter(c => c.tham_dinh_nguoi || c.tham_dinh_ngay); set('TC-DATA-05', td.every(c => c.tham_dinh_nguoi && c.tham_dinh_ngay), td.length + ' thẻ có cờ thẩm định');
  { const bv = run({}, 'bang'); const bt = bv.txt(); set('TC-UI-03', /M7/.test(bt) && !/So sánh QĐ 3848/.test(bt) && /Ký hiệu nguồn/.test(bt), bt.slice(0, 80)); }
  { // Quy tắc: chạy bộ máy quy tắc trong trang đã dựng, đáp án mẫu bạn duyệt ngày 12/12/2026
    const pg = run({}, 'tong'); const E = inp => pg.w.DengueRules.evaluate(pg.w.__D, inp);
    const tri = ['Symptoms','Examination','Investigations'].flatMap(t => pack[t] || []).filter(x => x.kieu === 'tri').map(x => x.sign_id);
    const allNo = () => ({...Object.fromEntries(tri.map(k => [k, false])), 'E-CRT': 1.5, 'E-PI': 2, 'E-HATT': 110, 'E-HATTR': 70, 'I-AST': 50});
    const ng01 = {'S-VUNGDICH': true, 'S-SOT7': true, 'S-NON': true, 'S-BAN': true};
    const show = o => `${o.muc}${o.noi ? ' → ' + o.noi : ''}; thẻ ${o.the.join(',')}; xử trí ${o.xu_tri.join(',') || '–'}${o.canh_bao.length ? '; ' + o.canh_bao.join(' ') : ''}${o.song_song.length ? '; song song ' + o.song_song.map(x => x.the).join(',') : ''}${o.can_kham.length ? `; cần khám thêm ${o.can_kham.length} mục` : ''}`;
    let o;
    o = E({v: {'E-CRT': 4}}); set('TC-RULE-01', o.muc === 'SXHD nặng' && o.canh_bao.some(x => /KH-03/.test(x)) && o.xu_tri.includes('NV-10'), show(o));
    o = E({}); set('TC-RULE-02', o.muc === 'Chưa đủ dữ liệu để phân độ' && o.can_kham.length > 0 && !o.noi, show(o));
    o = E({v: {'S-LUDU': true, 'S-XHNANG': true}}); set('TC-RULE-03', o.muc === 'SXHD nặng' && o.the.includes('PD-03'), show(o));
    o = E({tuoi: 7, v: {'S-LUDU': true, 'E-CRT': 3}}); set('TC-RULE-04', 'Chờ xác minh', 'Chờ V04. Trang hiện ra: ' + show(o) + (o.chi_bao.length ? '; chỉ báo ' + o.chi_bao.map(x => x.the).join(',') : ''));
    o = E({tuoi: 25, v: {...allNo(), ...ng01, 'S-COTHAI': true}}); set('TC-RULE-05', o.the.includes('PD-01') && o.noi === 'Nhập viện' && o.song_song.some(x => x.the === 'NV-02'), show(o));
    o = E({tuoi: 30, v: {...allNo(), ...ng01}}); set('TC-RULE-06', o.the.includes('PD-01') && o.noi === 'Ngoại trú' && o.xu_tri.includes('DT-01'), show(o));
    o = E({tuoi: 30, v: (({['E-PI']: _, ...x}) => x)({...allNo(), ...ng01, 'E-CRT': 2, 'E-HATT': 110, 'E-HATTR': 70})});
    set('TC-RULE-07', o.muc === 'Chưa đủ dữ liệu để phân độ' && o.can_kham.some(x => x.dau_hieu === 'E-PI') && !o.noi, show(o));
    // Kiểm tra an toàn thêm (không ghi vào Test_Cases): giữa hai ngưỡng thì không hạ mức; NG-01 không đủ thì không về nhẹ
    const extra = {
      'CRT 2,5 giây, mọi ô khác Không': E({tuoi: 30, v: {...allNo(), ...ng01, 'E-CRT': 2.5}}).muc === 'Chưa đủ dữ liệu để phân độ',
      'PI 1,0, mọi ô khác Không': E({tuoi: 30, v: {...allNo(), ...ng01, 'E-PI': 1.0}}).muc === 'Chưa đủ dữ liệu để phân độ',
      'Không đo PI, mọi ô khác Không': E({tuoi: 30, v: (({['E-PI']: _, ...x}) => x)({...allNo(), ...ng01})}).muc === 'Chưa đủ dữ liệu để phân độ',
      'Chỉ 1 triệu chứng NG-01': E({tuoi: 30, v: {...allNo(), 'S-VUNGDICH': true, 'S-SOT7': true, 'S-NON': true}}).muc === 'Chưa đủ tiêu chuẩn nghi SXHD theo NG-01',
      'Trẻ 7 tuổi HA 80/60: tụt HA theo KH-08': E({tuoi: 7, v: {...allNo(), ...ng01, 'E-HATT': 80, 'E-HATTR': 60}}).muc === 'SXHD nặng',
      'Hiệu áp 20: sốc': E({tuoi: 30, v: {...allNo(), ...ng01, 'E-HATT': 100, 'E-HATTR': 80}}).muc === 'SXHD nặng',
      'AST 450: cảnh báo': E({tuoi: 30, v: {...allNo(), ...ng01, 'I-AST': 450}}).muc === 'SXHD có dấu hiệu cảnh báo',
      'AST 1000: nặng': E({tuoi: 30, v: {...allNo(), ...ng01, 'I-AST': 1000}}).muc === 'SXHD nặng',
      'Một yếu tố NV-01 chưa khai thác': E({tuoi: 30, v: (({['S-UONG']: _, ...x}) => x)({...allNo(), ...ng01})}).noi === 'Chưa đủ dữ liệu để chọn nơi điều trị',
      'Chẹn beta hiện CT-09 trước': E({tuoi: 70, v: {'S-CHENBETA': true, 'S-COTHAI': false}}).song_song[0]?.the === 'CT-09',
    };
    console.log('EXTRA', JSON.stringify(extra));
  }
  { // Khám theo ca (giai đoạn 3)
    const k = run({age: '30'}, 'kham'); const kd = k.d, kt = () => kd.getElementById('kres').textContent.replace(/\s+/g, ' ');
    const tri = [...kd.querySelectorAll('#v-kham .tri')];
    const neutral = tri.length > 0 && tri.every(g => g.querySelector('button[data-x=chua]').getAttribute('aria-pressed') === 'true');
    set('TC-UI-04', /Ca giả định, không nhập thông tin định danh người bệnh/.test(k.txt()) && neutral && /Chưa đủ dữ liệu để phân độ/.test(kt()) && !/%/.test(kt()), `${tri.length} ô Có/Không; ${kt().slice(0, 60)}`);
    kd.querySelector('#v-kham button[data-tri="E-SUYHH"][data-x=co]').click(); const t1 = kt();
    const crt = kd.getElementById('k-E-CRT'); crt.value = '4'; crt.dispatchEvent(new k.w.Event('input', {bubbles: true})); const t2 = kt();
    set('TC-UI-05', /SXHD nặng/.test(t1) && /NV-10/.test(t1) && /Có dấu hiệu sốc/.test(t2), `${t1.slice(0, 60)} | ${t2.slice(0, 80)}`);
    kd.getElementById('knew').click(); const t3 = kt();
    const cleared = kd.getElementById('k-E-CRT').value === '' && kd.querySelector('#v-kham button[data-tri="E-SUYHH"][data-x=chua]').getAttribute('aria-pressed') === 'true';
    kd.querySelector('#v-kham button[data-tri="E-SUYHH"][data-x=co]').click(); kd.getElementById('reset').click();
    const cleared2 = kd.querySelector('#v-kham button[data-tri="E-SUYHH"][data-x=chua]').getAttribute('aria-pressed') === 'true' && kd.getElementById('age').value === '';
    const stored = Object.keys(k.w.localStorage).length + Object.keys(k.w.sessionStorage).length;
    set('TC-UI-06', cleared && cleared2 && /Chưa đủ dữ liệu/.test(t3) && stored === 0, `ca mới: ${cleared}; nút xóa: ${cleared2}; lưu trữ: ${stored}`);
    // các liên kết thẻ trong phần kết luận đều trỏ tới thẻ có thật
    const bad = [...kd.querySelectorAll('#v-kham [data-go]')].map(b => b.dataset.go).filter(c => !pack.the.some(x => x.ma_the === c));
    console.log('KHAM_LINKS_BAD', JSON.stringify(bad));
  }
  { // Mô phỏng ca bệnh (giai đoạn 4)
    const pg = run({}, 'mophong'); const w = pg.w, D2 = w.__D;
    const sv = (c, upto) => { // giá trị cộng dồn, giống trang
      const S = {}; ['Symptoms','Examination','Investigations'].forEach(t => (D2[t] || []).forEach(s => S[s.sign_id] = s)); const v = {};
      for (const st of D2.Case_Steps.filter(x => x.case_id === c.case_id).sort((a, b) => a.moc - b.moc).slice(0, upto)) {
        const toks = String(st.dau_hieu).split(';').map(t => t.trim()).filter(Boolean).map(t => t.split('=').map(x => x.trim())); const here = new Set(toks.map(t => t[0]));
        for (const [k2, x] of toks) { if (k2 === '*') { Object.values(S).filter(s => s.kieu === 'tri' && !(s.sign_id in v) && !here.has(s.sign_id)).forEach(s => v[s.sign_id] = false); continue; } v[k2] = S[k2].kieu === 'so' ? Number(String(x).replace(',', '.')) : x === 'Có'; }
      }
      return v; };
    const bad = [];
    for (const c of D2.Clinical_Cases || []) {
      const steps = D2.Case_Steps.filter(x => x.case_id === c.case_id).sort((a, b) => a.moc - b.moc);
      steps.forEach((st, i) => {
        const o = w.DengueRules.evaluate(D2, {tuoi: Number(c.tuoi), v: sv(c, i + 1)});
        const cards = new Set([...o.the, ...o.xu_tri, ...o.song_song.map(x => x.the), ...o.chi_bao.map(x => x.the)]);
        const ans = String(st.dap_an).split(';').map(x => x.trim());
        if (o.muc !== st.muc_ky_vong) bad.push(`${c.case_id} mốc ${st.moc}: bộ máy ra "${o.muc}", ca ghi "${st.muc_ky_vong}"`);
        if (String(st.noi_ky_vong || '') && o.noi !== st.noi_ky_vong) bad.push(`${c.case_id} mốc ${st.moc}: nơi "${o.noi}", ca ghi "${st.noi_ky_vong}"`);
        if (!ans.every(a => cards.has(a))) bad.push(`${c.case_id} mốc ${st.moc}: đáp án ${ans} không nằm trong thẻ bộ máy đưa ra (${[...cards]})`);
      });
    }
    set('TC-SIM-01', bad.length === 0 && (D2.Clinical_Cases || []).length > 0, bad.join(' | ') || `${(D2.Case_Steps || []).length} mốc khớp`);
    // giao diện: chưa chọn thì không có nút sang mốc; chọn rồi mới có; không có hẹn giờ; làm hết ca thì có tổng kết
    const d = pg.d, tx = () => d.getElementById('v-mophong').textContent.replace(/\s+/g, ' ');
    const first = d.querySelector('#v-mophong button[data-sim]'); first.click();
    const noNext = !d.getElementById('simnext') && /Ca giả lập, không phải người bệnh thật/.test(tx()) && /Ca nháp, đáp án chưa được duyệt|Đáp án đã duyệt/.test(tx());
    const timers = /setTimeout|setInterval/.test((html.match(/Mô phỏng ca bệnh \(giai đoạn 4\)[\s\S]*?const SOON/) || [''])[0]);
    const cid = first.dataset.sim, steps = pack.Case_Steps.filter(x => x.case_id === cid).sort((a, b) => a.moc - b.moc);
    let ok = noNext && !timers;
    steps.forEach((st, i) => {
      const wrong = String(st.lua_chon).split(';').map(x => x.trim()).find(x => !String(st.dap_an).includes(x));
      d.querySelector(`#v-mophong button[data-moc="${i}"][data-pick="${i === 0 ? wrong : String(st.dap_an).split(';')[0].trim()}"]`).click();
      if (!/Chưa đúng theo thẻ|Đúng theo thẻ/.test(tx())) ok = false;
      if (i + 1 < steps.length) { if (!d.getElementById('simnext')) ok = false; d.getElementById('simnext').click(); }
    });
    const endTxt = [...d.querySelectorAll('#v-mophong .card')].pop().textContent; const end = new RegExp(`đúng ${steps.length - 1} trên ${steps.length} mốc`).test(endTxt) && !/%/.test(endTxt);
    d.getElementById('simredo').click(); const reset = !d.querySelector('#v-mophong .simfb');
    set('TC-UI-07', ok && end && reset, `chưa chọn không có nút sang mốc: ${noNext}; hẹn giờ: ${timers}; tổng kết: ${end}; làm lại: ${reset}`);
  }
  for (const tc of pack.Test_Cases || []) if (!R[tc.tc_id]) set(tc.tc_id, 'Chưa chạy', 'Chưa có bộ chạy cho mã này');
  fs.writeFileSync(outf, JSON.stringify(R, null, 1));
  const s = {}; Object.values(R).forEach(v => s[v.status] = (s[v.status] || 0) + 1); console.log(JSON.stringify(s));
  for (const [k, v] of Object.entries(R)) if (v.status === 'Chưa đạt') console.log('FAIL', k, v.detail);
}, 300);
