// Lối vào theo triệu chứng: từ một khái niệm của thư viện dùng chung, liệt kê bệnh trong hệ thống có thẻ nhắc tới nó.
// Chỉ liệt kê, không chẩn đoán: không tính điểm, không phần trăm, không xếp theo khả năng mắc (thứ tự theo tên bệnh),
// không thêm bệnh ngoài hệ thống. Chỉ trả về mã là thẻ có thật của bệnh đó.
window.ClinicalEntry = (() => {
  const LOAI = [['trieu_chung', 'Triệu chứng'], ['dau_hieu', 'Dấu hiệu khi khám'], ['xet_nghiem', 'Xét nghiệm'], ['boi_canh', 'Bối cảnh']];
  const bo = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  // benh: {mã: {ten, the: [{ma_the, neu, module}]}}
  function tra(chi_muc, ma, benh) {
    const e = chi_muc[ma]; if (!e) return [];
    return Object.entries(e.dung_trong || {}).filter(([b]) => benh[b]).map(([b, ds]) => {
      const co = new Set(ds), the = benh[b].the.filter(c => co.has(c.ma_the));
      return {benh: b, ten: benh[b].ten, the};
    }).filter(x => x.the.length).sort((a, b) => a.ten.localeCompare(b.ten, 'vi'));
  }
  function danhSach(chi_muc, benh, q = '') {
    const k = bo(q).trim();
    return LOAI.map(([loai, ten]) => ({loai, ten, muc: Object.entries(chi_muc).filter(([ma, e]) => e.loai === loai && (!k || bo(e.ten).includes(k)) && tra(chi_muc, ma, benh).length)
      .map(([ma, e]) => ({ma, ten: e.ten, so_benh: tra(chi_muc, ma, benh).length})).sort((a, b) => a.ten.localeCompare(b.ten, 'vi'))})).filter(g => g.muc.length);
  }
  return {tra, danhSach, LOAI};
})();
