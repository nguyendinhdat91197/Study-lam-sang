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
  set('TC-WS-12', 'Mỗi chế độ chỉ hiện tab của mình cộng Tổng quan', a.tab().join() === 'tong,the,protocol,lieu,mophong,kiemtra,ontap,duyet,bang' && b.tab().join() === 'tong,danhgia' && c.tab().join() === 'tong,dieutri' && d1.tab().join() === 'tong,kham', [a, b, c, d1].map(p => p.tab().join()).join(' | '));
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
{ // So sánh giữa các bệnh: Tra theo thuốc, Ngưỡng theo tuổi (engine/so_sanh.js), nút Phân độ chi tiết
  const h = mo('?cong_cu=thuoc'), w = h.w, X = w.ClinicalCompare;
  const goi = [{ma: 'dengue', ten: 'Dengue', pack: {cau_hinh: {quy_tac_tuoi: [{nhom: 'Trẻ em', duoi: 16}, {nhom: 'Người lớn', tu: 16}]}}, lieu: X.lieuDengue(w.__D.thuoc), nguong: [], cong_thuc: w.__D.cong_thuc},
    ...Object.values(w.__BENH).map(p => ({ma: p.benh.ma, ten: p.benh.ten, pack: p, lieu: p.lieu || [], nguong: p.nguong || []}))];
  const M = X.gomThuoc(goi), tim = (r, b) => r.kq.filter(e => e.benh === b);
  const p1 = X.traThuoc(M['T.PARACETAMOL'], {tuoi: 3, can: 14});
  const kc = p1.khac.find(k => k.loai === 'khoang_cach' && !/\(/.test(k.nhan)), lg = p1.giong.find(k => k.loai === 'lieu');
  const den = tim(p1, 'dengue')[0].o.nhom;
  set('TC-WS-CC-01', 'Điển hình: Paracetamol, 3 tuổi 14 kg: ba bệnh cùng 10–15 mg/kg/lần (ghi Giống nhau); khoảng cách khác nhau (Dengue, TCM 4–6 giờ; IMCI 6 giờ) được báo; Dengue chỉ hiện nhóm Trẻ em, 140–210 mg',
    ['dengue', 'imci', 'tcm'].every(b => tim(p1, b).length) && lg && lg.gia_tri.every(x => x.text === '10–15 mg/kg/lần') && kc && kc.gia_tri.find(x => x.benh === 'imci').text === '6 giờ' && kc.gia_tri.find(x => x.benh === 'dengue').text === '4–6 giờ' && den.length === 1 && den[0].kq_min === 140 && den[0].kq_max === 210,
    JSON.stringify({khac: p1.khac, giong: p1.giong}));
  set('TC-WS-CC-02', 'Paracetamol truyền tĩnh mạch (TCM) không bị đem so với dạng uống của bệnh khác', !p1.khac.concat(p1.giong).some(k => /truyền/.test(k.nhan)) && tim(p1, 'tcm').some(e => e.muc.duong === 'truyền tĩnh mạch'));
  const ib = X.traThuoc(M['T.IBUPROFEN'], {tuoi: 3, can: 14}), cd = ib.khac.find(k => k.loai === 'cho_dung');
  set('TC-WS-CC-03', 'Ibuprofen: TCM có liều, Dengue ghi Không dùng: báo "Cho dùng hay không" khác nhau, giữ nguyên câu của nguồn', cd && /Không dùng/.test(cd.gia_tri.find(x => x.benh === 'dengue').text) && cd.gia_tri.find(x => x.benh === 'tcm').text === 'Có liều dùng', JSON.stringify(ib.khac));
  const p2 = X.traThuoc(M['T.PARACETAMOL'], {tuoi: 30, can: 60});
  set('TC-WS-CC-04', 'Ngoài phạm vi: người lớn 30 tuổi: IMCI (dưới 5 tuổi) báo ngoài phạm vi, không ra số; Dengue chỉ hiện liều người lớn cố định',
    tim(p2, 'imci')[0].o.ket === 'ngoai_pham_vi' && tim(p2, 'dengue')[0].o.nhom.map(g => g.kieu).join() === 'co_dinh');
  const p3 = X.traThuoc(M['T.PARACETAMOL'], {tuoi: 3});
  set('TC-WS-CC-05', 'Thiếu dữ liệu: chưa có cân nặng thì mọi liều theo kg là "cần nhập cân nặng", không ra số', p3.kq.flatMap(e => e.o.nhom).filter(g => g.kieu === 'theo_can').every(g => g.ket === 'can_can_nang'));
  const den2 = X.traThuoc(M['T.PARACETAMOL'], {tuoi: 10, can: 90}), g2 = tim(den2, 'dengue')[0].o.nhom[0];
  set('TC-WS-CC-06', 'Ngưỡng biên: trẻ 90 kg theo Dengue bị cắt ở trần 1000 mg và báo đã giới hạn (trần do bảng thuốc Dengue khai báo)', g2.gioi_han === true && g2.kq_max === 1000, JSON.stringify(g2));
  const goiN = goi.map(b => b.ma === 'dengue' ? {...b, nguong: w.__NGUONG_DENGUE} : b);
  const N6 = X.nguong(goiN, 6), N12 = X.nguong(goiN, 12), N36 = X.nguong(goiN, 36), N0 = X.nguong(goiN, null);
  const dongBenh = (R, k, b, ma) => R[k].muc.find(x => x.benh === b && x.m.ma === ma);
  set('TC-WS-CC-07', 'Ngưỡng theo tuổi, 6 tháng: IMCI mạch nhanh tô dòng "trẻ dưới 1 tuổi"; TCM tụt HA tô dòng "trẻ <12 tháng"; các bệnh khác nhau được báo',
    dongBenh(N6, 'DH.MACH', 'imci', 'N-MACH').dong[0].khop === true && dongBenh(N6, 'DH.MACH', 'imci', 'N-MACH').dong[1].khop === false && dongBenh(N6, 'DH.TUT-HA', 'tcm', 'N-HA').dong[0].khop === true && N6['DH.TUT-HA'].khac === true);
  set('TC-WS-CC-08', 'Ngưỡng biên: đúng 12 tháng, bảng TCM PD-08 (< 12 tháng / > 12 tháng) không dòng nào khớp: báo rõ, không tự chọn', dongBenh(N12, 'DH.TUT-HA', 'tcm', 'N-HA').khong_dong_khop === true);
  const ha = dongBenh(N36, 'DH.TUT-HA', 'dengue', 'N-HA');
  set('TC-WS-CC-09', 'Dengue: công thức 70 + 2 × tuổi tính ra 76 với trẻ 3 tuổi; chưa nhập tuổi thì không tính, mọi dòng khop = null', ha.dong[0].tinh === 76 && ha.dong[1].khop === false && dongBenh(N0, 'DH.TUT-HA', 'dengue', 'N-HA').dong.every(d => d.khop === null && d.tinh === null), JSON.stringify(ha.dong));
  set('TC-WS-CC-10', 'Ngoài phạm vi: 36 tháng với Hen (từ 6 tuổi) bị ghi ngoài phạm vi tài liệu', N36['DH.MACH'].muc.filter(x => x.benh === 'hen').every(x => x.ngoai_pham_vi));
  // Giao diện: trang Tra theo thuốc
  h.nhap('cc-tuoi', '3'); h.nhap('cc-can', '14');
  h.d.querySelector('#cc-ds button[data-cc="T.IBUPROFEN"]').click();
  const o = JSON.parse(h.luu() || '{}');
  set('TC-WS-CC-11', 'Trang Tra theo thuốc: chọn Ibuprofen hiện nhãn "Các hướng dẫn khác nhau", mỗi bệnh một ô có thẻ nguồn; tuổi và cân nặng ghi vào hồ sơ ca dùng chung', /Các hướng dẫn khác nhau/.test(h.txt('#cc-kq')) && h.d.querySelectorAll('#cc-kq .calc').length >= 2 && h.d.querySelector('#cc-kq a[href*="the=DT-02"]') && o.nhan && o.nhan.age === '3' && o.nhan.wt === '14', h.luu());
  const tcm = mo('?benh=tcm#lieu', h.luu());
  set('TC-WS-CC-12', 'Mở bệnh sau khi tra thuốc: tuổi (đổi sang tháng) và cân nặng đã có sẵn', tcm.d.getElementById('age').value === '36' && tcm.d.getElementById('wt').value === '14', tcm.d.getElementById('age').value + '|' + tcm.d.getElementById('wt').value);
  const ng = mo('?cong_cu=nguong'); ng.nhap('cc-dv', 'thang'); ng.d.getElementById('cc-dv').value = 'thang'; ng.d.getElementById('cc-dv').dispatchEvent(new ng.w.Event('change', {bubbles: true})); ng.nhap('cc-tuoi', '6');
  set('TC-WS-CC-13', 'Trang Ngưỡng theo tuổi: 6 tháng tô dòng khớp, có thẻ nguồn, không có phần trăm', ng.d.querySelectorAll('#cc-kq tr.dchon').length > 0 && ng.d.querySelector('#cc-kq a[href*="the=PSO-26"]') && !/\d\s*%/.test(ng.txt('#cc-kq')));
  // Bước 4: IMCI → bộ đầy đủ
  const im = mo('?benh=imci#danhgia'); im.nhap('age', '24');
  im.d.querySelector('#v-danhgia button[data-tri="M-PHONG"][data-x=co]').click();
  const a = im.d.querySelector('#dgr-TM a[data-chitiet]');
  set('TC-WS-CC-14', 'IMCI phân loại tay chân miệng: có nút sang phân độ chi tiết của bộ Tay chân miệng; chưa phân loại thì không hiện nút', a && a.getAttribute('href') === '?benh=tcm#danhgia' && !im.d.querySelector('#dgr-SX a[data-chitiet]'), a && a.getAttribute('href'));
  const sang = mo('?benh=tcm#danhgia', im.luu());
  set('TC-WS-CC-15', 'Sang bộ Tay chân miệng: tuổi 24 tháng còn nguyên; dấu hiệu Có/Không của IMCI không bị chép sang', sang.d.getElementById('age').value === '24' && !Object.keys((JSON.parse(sang.luu()).v || {}).tcm || {}).length, sang.luu());
}
{ // Lối vào theo triệu chứng
  const h = mo(''); const w = h.w, E = w.ClinicalEntry;
  const B = {dengue: w.__D.the, ...Object.fromEntries(Object.entries(w.__BENH).map(([k, p]) => [k, p.the]))};
  setTimeout(() => {
    const nut = [...h.d.querySelectorAll('#tvlist button[data-tv]')]; const sai = []; let pt = false, so = 0;
    // Danh sách nút được dựng lại sau mỗi lần chọn. Luôn bấm nút đang gắn trên trang.
    for (const n of nut) {
      const key = n.dataset.tv;
      h.d.querySelector('#tvlist button[data-tv="' + key + '"]').click();
      const kq = h.d.getElementById('tvkq');
      const copy = kq.cloneNode(true);
      const links = copy.querySelectorAll('a[href]');
      if (!links.length) sai.push(key);
      for (const a of links) {
        so++;
        const url = new URL(a.href), id = url.searchParams.get('benh');
        if (url.hash === '#protocol') {
          if (!(id === 'dengue' ? w.__D : w.__BENH[id])?.protocol) sai.push(a.href);
          continue;
        }
        const c = (B[id] || []).find(c => c.ma_the === url.searchParams.get('the'));
        if (!c) sai.push(a.href);
        // Ngưỡng phần trăm trong nguyên văn thẻ không phải xác suất chẩn đoán.
        const text = a.closest('.row')?.lastElementChild;
        if (c && text?.textContent === c.neu) text.remove();
      }
      if (/\d\s*%/.test(copy.textContent)) pt = true;
    }
    set('TC-WS-14', 'Liên kết triệu chứng dẫn tới thẻ hoặc quy trình có thật', nut.length > 0 && so > 0 && !sai.length, `${nut.length} mục, ${so} liên kết; sai: ${sai.join(',') || 'không'}`);
    set('TC-WS-15', 'Không gán phần trăm ngoài nội dung thẻ; có ghi rõ không phải chẩn đoán phân biệt', !pt && /không phải chẩn đoán phân biệt/.test(h.d.getElementById('tvkq').textContent));
    const g = mo('?benh=hen&the=KP-07#the');
    set('TC-WS-16', 'Liên kết từ lối vào mở đúng thẻ', !!g.d.querySelector('#c-KP-07.hit'));
    h.nhap('tvq', 'zzzz'); set('TC-WS-17', 'Tìm không thấy thì báo rõ, không gợi ý bừa', h.d.querySelectorAll('#tvlist button').length === 0 && /Không có mục nào khớp/.test(h.txt('#tvlist')));
    const n = Object.values(R).filter(x => x.status === 'Đạt').length;
    console.log(`Workspace: ${n}/${Object.keys(R).length} ca đạt`);
    fs.writeFileSync(outf, JSON.stringify(R, null, 1) + '\n'); process.exit(fail ? 1 : 0);
  }, 50);
}
