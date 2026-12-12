// Kiểm thử Clinical Workspace: hồ sơ ca dùng chung, ba chế độ, lối vào theo triệu chứng.
// Cách dùng: node run_tests_ws.js <page.html> <results_ws.json>. Có ca không đạt thì thoát với mã lỗi, dừng việc dựng trang.
const {JSDOM} = require('jsdom'); const fs = require('fs');
const [page, outf] = process.argv.slice(2); const html = fs.readFileSync(page, 'utf8');
const KEY = 'ca-lam-sang-v1';
function mo(url, luu) {
  const dom = new JSDOM(html, {runScripts: 'dangerously', url: 'https://x.test/' + url, pretendToBeVisual: true,
    beforeParse(w) { w.requestAnimationFrame = f => f(); w.Element.prototype.scrollIntoView = () => {}; if (luu) w.sessionStorage.setItem(KEY, luu); }});
  const w = dom.window, d = w.document;
  const nhap = (id, x) => { const el = d.getElementById(id); el.value = x; el.dispatchEvent(new w.Event('input', {bubbles: true})); };
  return {w, d, nhap, luu: () => w.sessionStorage.getItem(KEY), tab: () => [...d.querySelectorAll('#tabbar a')].filter(a => !a.hidden).map(a => a.id.slice(2)), txt: q => (d.querySelector(q)?.textContent || '').replace(/\s+/g, ' ')};
}
const R = {}; let fail = 0;
const set = (id, mo_ta, ok, detail = '') => { R[id] = {mo_ta, status: ok ? 'Đạt' : 'Chưa đạt', detail: String(detail)}; if (!ok) { fail++; console.error(`Chưa đạt ${id}: ${mo_ta} | ${detail}`); } };

{ // Hồ sơ ca: lõi
  const C = mo('?benh=hen').w.ClinicalCase; let o = C.rong();
  const a = {sign_id: 'A-SPO2', kieu: 'so', khai_niem: 'XN.SPO2', don_vi: '%'}, b = {sign_id: 'B-SPO2', kieu: 'so', khai_niem: 'XN.SPO2', don_vi: '%'};
  const b2 = {sign_id: 'B-SPO2', kieu: 'so', khai_niem: 'XN.SPO2', don_vi: 'mmHg'}, t1 = {sign_id: 'A-LOMO', kieu: 'tri', khai_niem: 'TC.RL-Y-THUC'}, t2 = {sign_id: 'B-LUDU', kieu: 'tri', khai_niem: 'TC.RL-Y-THUC'};
  C.dat(o, 'a', a, 91); C.dat(o, 'a', t1, true);
  const m = C.mo(o, 'b', [b, t2]);
  set('TC-WS-01', 'Số đo thô cùng khái niệm và cùng đơn vị được dùng chung giữa hai bệnh, có đánh dấu ô điền sẵn', m.v['B-SPO2'] === 91 && m.san.join() === 'B-SPO2', JSON.stringify(m));
  set('TC-WS-02', 'Dấu hiệu Có/Không cùng khái niệm KHÔNG dùng chung: bệnh kia vẫn là chưa khai thác', m.v['B-LUDU'] === undefined, JSON.stringify(m.v));
  set('TC-WS-03', 'Khác đơn vị thì không dùng chung', C.mo(o, 'b', [b2]).v['B-SPO2'] === undefined);
  C.dat(o, 'a', a, undefined); C.dat(o, 'a', t1, undefined);
  set('TC-WS-04', 'Xóa một ô thì ô đó về chưa khai thác ở mọi bệnh', C.mo(o, 'b', [b]).v['B-SPO2'] === undefined && Object.keys(o.v.a).length === 0);
  C.datNhan(o, 'ten', 'Nguyễn Văn A'); C.datNhan(o, 'age', '30');
  set('TC-WS-05', 'Hồ sơ ca không nhận trường ngoài danh sách (không có tên, mã người bệnh)', Object.keys(o.nhan).join() === 'age', Object.keys(o.nhan).join());
}
{ // Nhập một lần, đổi bệnh vẫn còn
  const h = mo('?benh=hen#danhgia'); h.nhap('age', '30');
  h.d.querySelector('#v-danhgia button[data-tri="H-BANNGAY"][data-x=co]').click(); h.nhap('g-K-SPO2', '88');
  const luu = h.luu(), o = JSON.parse(luu);
  set('TC-WS-06', 'Dữ liệu ca chỉ gồm các khóa cho phép, không có trường định danh', Object.keys(o).sort().join() === 'nhan,nhom,so,v' && Object.keys(o.nhan).every(k => ['age','wt','ht','sex'].includes(k)), luu);
  const dn = mo('?benh=dengue#kham', luu);
  const chua = [...dn.d.querySelectorAll('#v-kham .tri')].every(g => g.querySelector('button[data-x=chua]').getAttribute('aria-pressed') === 'true');
  set('TC-WS-07', 'Sang Dengue: tuổi đã có sẵn; mọi dấu hiệu Dengue vẫn là Chưa khai thác (không suy ra Không)', dn.d.getElementById('age').value === '30' && chua && /Chưa đủ dữ liệu/.test(dn.txt('#v-kham')));
  dn.d.querySelector('#v-kham button[data-tri="S-NON"][data-x=co]').click();
  const h2 = mo('?benh=hen#danhgia', dn.luu());
  set('TC-WS-08', 'Quay lại Hen: dấu hiệu Hen đã nhập còn nguyên', h2.d.querySelector('#v-danhgia button[data-tri="H-BANNGAY"][data-x=co]').getAttribute('aria-pressed') === 'true' && h2.d.getElementById('g-K-SPO2').value === '88' && /Kịch phát nặng/.test(h2.txt('#dgr-KP')), h2.txt('#dgr-KP .big'));
  h2.d.getElementById('reset').click();
  set('TC-WS-09', 'Bấm Ca mới: xóa sạch hồ sơ ca của mọi bệnh, không còn gì lưu lại', h2.luu() === null && h2.d.getElementById('age').value === '' && h2.d.getElementById('g-K-SPO2').value === '', String(h2.luu()));
  const tr = mo('?benh=hen#danhgia', '{"nhan":{"age":"abc"},"v":"hỏng"');
  set('TC-WS-10', 'Dữ liệu lưu bị hỏng thì trang mở như ca trống, không lỗi', /Chưa đủ dữ liệu/.test(tr.txt('#dgr-KS')));
}
{ // Ba chế độ
  const cd = p => p.txt('#modebar [aria-current]');
  const a = mo('?benh=hen#the'), b = mo('?benh=hen#danhgia'), c = mo('?benh=hen#dieutri'), d1 = mo('#kham'), d2 = mo('#lieu');
  set('TC-WS-11', 'Địa chỉ cũ mở đúng tab và đúng chế độ', cd(a) === 'Học tập' && cd(b) === 'Chẩn đoán' && cd(c) === 'Điều trị' && cd(d1) === 'Chẩn đoán' && cd(d2) === 'Học tập' && !d1.d.getElementById('v-kham').hidden && !d2.d.getElementById('v-lieu').hidden, [a, b, c, d1, d2].map(cd).join());
  set('TC-WS-12', 'Mỗi chế độ chỉ hiện tab của mình cộng Tổng quan', a.tab().join() === 'tong,the,lieu,kiemtra,ontap,duyet,bang' && b.tab().join() === 'tong,danhgia' && c.tab().join() === 'tong,dieutri' && d1.tab().join() === 'tong,kham', [a, b, c, d1].map(p => p.tab().join()).join(' | '));
  const td = p => (p.w.__D.the || []).filter(x => x.trang_thai === 'Đã thẩm định' || (x.tham_dinh_nguoi && x.tham_dinh_ngay)).length;
  const dd = mo('#dieutri');
  const dung = p => p.d.querySelectorAll('#v-dieutri .card').length <= td(p) && [...p.d.querySelectorAll('#v-dieutri .card .code')].every(x => { const t = p.w.__D.the.find(y => y.ma_the === x.textContent); return t.trang_thai === 'Đã thẩm định' || (t.tham_dinh_nguoi && t.tham_dinh_ngay); });
  set('TC-WS-13', 'Chế độ Điều trị không hiện thẻ chưa thẩm định (Hen và Dengue)', dung(c) && dung(dd) && /thẻ điều trị đã được bác sĩ thẩm định/.test(c.txt('#v-dieutri')), `Hen ${c.d.querySelectorAll('#v-dieutri .card').length} thẻ hiện, ${td(c)} đã thẩm định; Dengue ${dd.d.querySelectorAll('#v-dieutri .card').length} hiện, ${td(dd)} đã thẩm định`);
}
{ // Duyệt thẻ có ở mọi bệnh
  const d = mo('#duyet'), h = mo('?benh=hen#duyet');
  const du = p => p.w.__D.the.every(c => /^[0-9a-f]{10}$/.test(c.ma_noi_dung || ''));
  set('TC-WS-18', 'Dengue và Hen đều có tab Duyệt thẻ; mọi thẻ có dấu vân tay chữ thẻ', !d.d.getElementById('t-duyet').hidden && d.d.querySelectorAll('#v-duyet .dv').length > 0 && du(d) && h.d.querySelectorAll('#v-duyet .dv').length > 0 && du(h), `Dengue ${d.w.__D.the.length} thẻ, Hen ${h.w.__D.the.length} thẻ`);
}
{ // Gợi ý tên thương mại
  const h = mo('?benh=hen&the=NL-19#the'), bd = h.w.__BIETDUOC.muc, ma = new Set(h.w.__D.the.map(c => c.ma_the));
  const sai = bd.flatMap(b => b.the.filter(c => !ma.has(c)).map(c => b.ten + ':' + c)), thieu = bd.filter(b => !b.nguon || !b.trang_thai).map(b => b.ten);
  const g = mo('?benh=hen&the=NL-18#the');
  set('TC-WS-19', 'Tên thương mại: mọi thẻ được gắn đều có thật, mỗi tên có nguồn và tình trạng; thẻ "không khuyến cáo" (NL-19) không hiện gợi ý; thẻ NL-18 có gợi ý ghi rõ ngoài tài liệu nguồn', bd.length > 0 && !sai.length && !thieu.length && !h.d.querySelector('#c-NL-19 .bd') && /Ngoài tài liệu nguồn/.test(g.txt('#c-NL-18 .bd')) && !mo('#the').d.querySelector('.bd'), `${bd.length} tên; sai: ${sai.join(',') || 'không'}`);
}
{ // Lối vào theo triệu chứng
  const h = mo(''); const w = h.w, E = w.ClinicalEntry;
  const B = {dengue: w.__D.the, ...Object.fromEntries(Object.entries(w.__BENH).map(([k, p]) => [k, p.the]))};
  setTimeout(() => {
    const nut = [...h.d.querySelectorAll('#tvlist button[data-tv]')]; const sai = []; let pt = false, so = 0;
    for (const n of nut) { n.click(); const kq = h.d.getElementById('tvkq'); if (/\d\s*%/.test(kq.textContent.replace(/Chỉ gồm.*?mắc\./, ''))) pt = true;
      for (const a of kq.querySelectorAll('a[href]')) { so++; const u = new URLSearchParams(a.getAttribute('href').split('#')[0].slice(1)); if (!(B[u.get('benh')] || []).some(c => c.ma_the === u.get('the'))) sai.push(a.getAttribute('href')); } }
    set('TC-WS-14', 'Mọi kết quả của lối vào triệu chứng dẫn tới thẻ có thật', nut.length > 0 && so > 0 && !sai.length, `${nut.length} mục, ${so} liên kết; sai: ${sai.join(',') || 'không'}`);
    set('TC-WS-15', 'Kết quả không có phần trăm; có ghi rõ không phải chẩn đoán phân biệt', !pt && /không phải chẩn đoán phân biệt/.test(h.d.getElementById('tvkq').textContent));
    const g = mo('?benh=hen&the=KP-07#the');
    set('TC-WS-16', 'Liên kết từ lối vào mở đúng thẻ', !!g.d.querySelector('#c-KP-07.hit'));
    h.nhap('tvq', 'zzzz'); set('TC-WS-17', 'Tìm không thấy thì báo rõ, không gợi ý bừa', h.d.querySelectorAll('#tvlist button').length === 0 && /Không có mục nào khớp/.test(h.txt('#tvlist')));
    const n = Object.values(R).filter(x => x.status === 'Đạt').length;
    console.log(`Workspace: ${n}/${Object.keys(R).length} ca đạt`);
    fs.writeFileSync(outf, JSON.stringify(R, null, 1) + '\n'); process.exit(fail ? 1 : 0);
  }, 50);
}
