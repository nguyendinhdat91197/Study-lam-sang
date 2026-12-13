// So sánh giữa các bệnh (Cross-guideline compare): gộp chỗ tra cứu, KHÔNG gộp nội dung.
// - Mỗi hướng dẫn giữ nguyên liều và ngưỡng của mình, kèm thẻ nguồn. File này chỉ gom, tính bằng engine/lieu.js và chỉ ra chỗ khác nhau.
// - Không chọn hướng dẫn nào "đúng hơn", không lấy trung bình, không tạo liều hay ngưỡng mới. Không có con số lâm sàng nào nằm trong file này.
// - Chỗ khác nhau chỉ được so trên dữ liệu có cấu trúc (liều mỗi kg, liều cố định, cho dùng hay không, khoảng cách đọc từ chữ cách dùng).
window.ClinicalCompare = (() => {
  // Dengue: đổi bảng thuốc (benh/dengue/nguon/thuoc.json) về dạng mục liều. Chỉ lấy dòng "Đã chốt" có mã thư viện.
  // Phần cách dùng là chữ sau dấu phẩy đầu tiên của cột người lớn / trẻ em (vd "cách 4–6 giờ; tối đa 60 mg/kg/24 giờ").
  function lieuDengue(rows) {
    const sau = s => { s = String(s || ''); const k = s.indexOf(', '); return k < 0 ? '' : s.slice(k + 2); };
    return (rows || []).filter(r => (r.ma_thu_vien || []).length && /^Đã chốt/.test(r.trang_thai || '')).map((r, i) => {
      const nhom = [];
      if (r.te_lieu_min_mg_kg != null) nhom.push({doi_tuong: 'Trẻ em', kieu: 'theo_can', min: r.te_lieu_min_mg_kg, max: r.te_lieu_max_mg_kg, don_vi: 'mg/kg/lần', don_vi_kq: 'mg/lần',
        ...(r.te_gioi_han_lieu_mg != null ? {tran: r.te_gioi_han_lieu_mg, tran_nguon: r.te_gioi_han_nguon || ''} : {}), cach_dung: sau(r.tre_em)});
      if (r.nl_lieu_min_mg != null) nhom.push({doi_tuong: 'Người lớn', kieu: 'co_dinh', min: r.nl_lieu_min_mg, max: r.nl_lieu_max_mg, don_vi: 'mg/lần', cach_dung: sau(r.nguoi_lon)});
      if (!nhom.length) nhom.push({doi_tuong: 'Tất cả', kieu: 'khong_dung', trich: r.nguoi_lon === r.tre_em || !/[a-zà-ỹ]/i.test(r.tre_em || '') ? r.nguoi_lon : `Người lớn: ${r.nguoi_lon}. Trẻ em: ${r.tre_em}`});
      return {ma: 'DEN-THUOC-' + (i + 1), ten: r.thuoc, thuoc: r.ma_thu_vien, the_nguon: r.nguon, ghi_chu_nguon: r.ghi_chu || '', nhom};
    });
  }
  // Gom mục liều của mọi bệnh theo mã thuốc thư viện. goi: [{ma, ten, pack, lieu}]. Nhóm có trường thuoc riêng thì chỉ thuộc thuốc đó.
  function gomThuoc(goi) {
    const M = {};
    for (const b of goi) for (const m of b.lieu || []) {
      const ma = new Set([...(m.thuoc || []), ...m.nhom.flatMap(g => g.thuoc || [])]);
      for (const x of ma) {
        const nhom = m.nhom.filter(g => g.thuoc ? g.thuoc.includes(x) : (m.thuoc || []).includes(x));
        if (nhom.length) (M[x] = M[x] || []).push({benh: b.ma, ten_benh: b.ten, pack: b.pack, muc: {...m, nhom}});
      }
    }
    return M;
  }
  // Khoảng cách giữa hai lần dùng, đọc từ chữ cách dùng: "mỗi 4 - 6 giờ", "cách 4–6 giờ", "sau 8-12 giờ", "6 giờ 1 lần". Không đọc được thì null.
  function khoangCach(s) {
    const m = String(s || '').match(/(?:mỗi|cách|sau)\s*(\d+(?:,\d+)?)\s*(?:[-–]\s*(\d+(?:,\d+)?))?\s*giờ|(\d+(?:,\d+)?)\s*giờ\s*1\s*lần/i);
    if (!m) return null;
    return m[3] ? m[3] + ' giờ' : m[2] ? `${m[1]}–${m[2]} giờ` : m[1] + ' giờ';
  }
  const LIEU = ['theo_can', 'co_dinh'];
  // Tra một thuốc: tính từng mục bằng engine/lieu.js, rồi so các bệnh với nhau (mục cùng đường dùng mới so).
  function traThuoc(ds, inp) {
    const kq = (ds || []).map(e => ({...e, o: window.ClinicalDose.tinh(e.pack, e.muc, inp || {})}));
    const khac = [], giong = [];
    const duong = [...new Set(kq.map(e => e.muc.duong || ''))];
    for (const d of duong) {
      const E = kq.filter(e => (e.muc.duong || '') === d && e.o.ket !== 'ngoai_pham_vi');
      const benh = [...new Set(E.map(e => e.benh))];
      if (benh.length < 2) continue;
      const theoBenh = benh.map(b => ({benh: b, ten_benh: E.find(e => e.benh === b).ten_benh, g: E.filter(e => e.benh === b).flatMap(e => e.o.nhom)}));
      const tag = d ? ` (${d})` : '';
      // 1. Cho dùng hay không
      const cho = theoBenh.map(x => ({...x, cho: x.g.some(g => g.kieu !== 'khong_dung'), khong: x.g.some(g => g.kieu === 'khong_dung')}));
      if (cho.every(x => !x.cho)) giong.push({loai: 'cho_dung', nhan: 'Cho dùng hay không' + tag, gia_tri: cho.map(x => ({benh: x.benh, ten_benh: x.ten_benh, text: x.g.map(g => g.trich).join('; ')}))});
      if (cho.some(x => x.cho) && cho.some(x => x.khong && !x.cho)) khac.push({loai: 'cho_dung', nhan: 'Cho dùng hay không' + tag, gia_tri: cho.map(x => ({benh: x.benh, ten_benh: x.ten_benh, text: x.cho ? 'Có liều dùng' : x.g.filter(g => g.kieu === 'khong_dung').map(g => g.trich).join('; ')}))});
      // 2. Liều mỗi kg hoặc liều cố định: chỉ so cùng kiểu
      for (const k of LIEU) {
        const L = cho.filter(x => x.cho).map(x => ({benh: x.benh, ten_benh: x.ten_benh, text: [...new Set(x.g.filter(g => g.kieu === k).map(g => (g.min === g.max ? `${g.min}` : `${g.min}–${g.max}`).replace(/\./g, ',') + ' ' + g.don_vi))].sort().join('; ')})).filter(x => x.text);
        if (L.length < 2) continue;
        (new Set(L.map(x => x.text)).size > 1 ? khac : giong).push({loai: 'lieu', nhan: (k === 'theo_can' ? 'Liều theo cân nặng' : 'Liều cố định') + tag, gia_tri: L});
      }
      // 3. Khoảng cách giữa hai lần (đọc từ chữ cách dùng)
      const K = cho.filter(x => x.cho).map(x => ({benh: x.benh, ten_benh: x.ten_benh, text: [...new Set(x.g.filter(g => LIEU.includes(g.kieu)).map(g => khoangCach(g.cach_dung)).filter(Boolean))].join('; ')})).filter(x => x.text);
      if (K.length >= 2) (new Set(K.map(x => x.text)).size > 1 ? khac : giong).push({loai: 'khoang_cach', nhan: 'Khoảng cách giữa hai lần' + tag, gia_tri: K});
    }
    return {kq, khac, giong};
  }
  // Mốc tuổi của một dòng (tháng): _tu (≥), _tren (>), _duoi (<), _den (≤)
  const MOC = ['thang_tu', 'thang_tren', 'thang_duoi', 'thang_den'];
  const coMoc = d => MOC.some(k => d[k] != null);
  const trong = (t, d) => (d.thang_tu == null || t >= d.thang_tu) && (d.thang_tren == null || t > d.thang_tren) && (d.thang_duoi == null || t < d.thang_duoi) && (d.thang_den == null || t <= d.thang_den);
  // Ngưỡng theo tuổi. goi: [{ma, ten, pack, nguong, cong_thuc}]; thang: tuổi tính bằng tháng hoặc null.
  // khong_dong_khop: bảng có từ hai dòng chia tuổi mà không dòng nào khớp (vd khe hở mốc 12 tháng của bản in).
  // Mỗi dòng: khop = true/false theo tuổi; null khi chưa nhập tuổi hoặc dòng không chia theo tuổi.
  function nguong(goi, thang) {
    const T = Number.isFinite(thang) && thang >= 0 ? thang : null, K = {};
    for (const b of goi) {
      const pv = (b.pack.cau_hinh || {}).pham_vi_tuoi, nam = T === null ? null : T / 12;
      const ngoai = !!(pv && nam !== null && ((pv.tu != null && nam < pv.tu) || (pv.duoi != null && nam >= pv.duoi)));
      for (const m of b.nguong || []) {
        const dong = (m.dong || []).map(d => {
          const khop = T === null || !coMoc(d) ? null : trong(T, d);
          const tinh = khop && d.cong_thuc ? window.ClinicalDose.congThuc(d.cong_thuc, {A: T / 12}) : null;
          return {...d, chia_tuoi: coMoc(d), khop, tinh: Number.isFinite(tinh) ? tinh : null};
        });
        const ct = (m.cong_thuc_bang || []).map(k => (b.cong_thuc || []).find(r => r.ma === k)).filter(Boolean);
        (K[m.khai_niem] = K[m.khai_niem] || []).push({benh: b.ma, ten_benh: b.ten, m, dong, cong_thuc: ct, ngoai_pham_vi: ngoai, thong_bao: ngoai ? pv.thong_bao : '', khong_dong_khop: T !== null && dong.filter(d => d.chia_tuoi).length >= 2 && !dong.some(d => d.khop)});
      }
    }
    // Khác nhau: từ hai bệnh trở lên có ngưỡng áp dụng được (dòng khớp tuổi hoặc không chia tuổi) mà chữ ngưỡng không giống nhau
    const out = {};
    for (const [k, L] of Object.entries(K)) {
      const ap = L.filter(x => !x.ngoai_pham_vi && x.dong.length).map(x => ({benh: x.benh, v: x.dong.filter(d => d.khop !== false).map(d => d.gia_tri.replace(/\s+/g, '').toLowerCase())})).filter(x => x.v.length);
      const theoBenh = [...new Set(ap.map(x => x.benh))].map(b => ap.filter(x => x.benh === b).flatMap(x => x.v).sort().join('|'));
      out[k] = {muc: L, khac: theoBenh.length >= 2 && new Set(theoBenh).size > 1, so_benh: new Set(L.map(x => x.benh)).size};
    }
    return out;
  }
  return {lieuDengue, gomThuoc, khoangCach, traThuoc, nguong};
})();
