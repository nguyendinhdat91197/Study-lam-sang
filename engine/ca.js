// Hồ sơ ca dùng chung (Patient State): nhập một lần, mọi tab và mọi bệnh cùng đọc.
// - Chỉ giữ trong phiên của tab trình duyệt (sessionStorage): đóng tab là mất, không lưu lâu dài, không gửi đi đâu.
// - Không có trường định danh (tên, mã bệnh nhân, ngày sinh, địa chỉ). Chỉ nhận các khóa trong danh sách dưới đây.
// - Dấu hiệu lưu riêng theo từng bệnh. Chỉ SỐ ĐO THÔ có cùng mã khái niệm thư viện và cùng đơn vị mới dùng chung giữa các bệnh;
//   dấu hiệu Có/Không không dùng chung vì mỗi tài liệu định nghĩa một kiểu. Ô chưa nhập luôn là "chưa khai thác", không suy ra Không.
window.ClinicalCase = (() => {
  const KEY = 'ca-lam-sang-v1', NHAN = ['age', 'wt', 'ht', 'sex'];
  const rong = () => ({nhan: {}, nhom: {}, so: {}, v: {}});
  const kho = () => { try { return window.sessionStorage; } catch (e) { return null; } };
  function doc() {
    try { const o = JSON.parse(kho().getItem(KEY)); if (o && typeof o === 'object') return {...rong(), ...o}; } catch (e) {}
    return rong();
  }
  const trong = o => !Object.keys(o.nhan).length && !Object.keys(o.so).length && !Object.values(o.nhom).some(a => a.length) && !Object.values(o.v).some(v => Object.keys(v).length);
  // Ca trống thì xóa hẳn khóa lưu: sau khi bấm Ca mới không còn gì nằm lại trên máy.
  function ghi(o) { try { if (trong(o)) kho().removeItem(KEY); else kho().setItem(KEY, JSON.stringify(o)); return true; } catch (e) { return false; } }
  function xoa() { try { kho().removeItem(KEY); } catch (e) {} }
  // Khóa dùng chung của một ô số: mã khái niệm + đơn vị. Ô không phải số, không có khái niệm hoặc không có đơn vị thì không dùng chung.
  const khoa = s => s && s.kieu === 'so' && s.khai_niem && s.don_vi ? s.khai_niem + '|' + s.don_vi : null;
  // Mở ca cho một bệnh: trả về bảng giá trị của bệnh đó, đã điền các số đo dùng chung, kèm danh sách ô được điền sẵn.
  function mo(o, benh, dau_hieu) {
    const v = {...(o.v[benh] || {})}, san = [];
    for (const s of dau_hieu) { const k = khoa(s); if (k && Number.isFinite(o.so[k]) && v[s.sign_id] !== o.so[k]) { v[s.sign_id] = o.so[k]; san.push(s.sign_id); } }
    return {v, san};
  }
  // Ghi một ô: x là true/false/số; undefined là xóa về "chưa khai thác".
  function dat(o, benh, s, x) {
    const v = o.v[benh] = o.v[benh] || {}, k = khoa(s);
    if (x === undefined) { delete v[s.sign_id]; if (k) delete o.so[k]; } else { v[s.sign_id] = x; if (k) o.so[k] = x; }
    return o;
  }
  function datNhan(o, id, x) { if (NHAN.includes(id)) { if (x === '' || x == null) delete o.nhan[id]; else o.nhan[id] = String(x); } return o; }
  return {doc, ghi, xoa, mo, dat, datNhan, khoa, rong, NHAN};
})();
