// Kiểm tra nội dung đã nhúng, không mô phỏng quyết định điều trị.
const assert = require('node:assert/strict');

module.exports = function testHBV(pack) {
  assert.ok(pack, 'Trang thiếu dữ liệu HBV');
  const cards = new Map(pack.the.map(c => [c.ma_the, c]));
  assert.equal(new Set(pack.the.map(c => c.module)).size, 12);
  const cases = [
    ['CC-02', /ít nhất 2.*INR > 1,5.*toàn phần > 3 mg\/dL hoặc trực tiếp > 1,5 mg\/dL/],
    ['XN-01', /HBsAg có thể âm tính.*cửa sổ/],
    ['DT-03', /từ F2.*độc lập với ALT và tải lượng HBV DNA/],
    ['DT-04', /HBV DNA > 2000 IU\/mL và ALT vượt/],
    ['DT-05', /ít nhất 2 lần trong 6–12 tháng/],
    ['DT-08', /≥200\.000 IU\/mL hoặc HBeAg dương tính.*14.*3 tháng.*đánh giá lại/],
    ['DT-10', /vắc xin.*và huyết thanh.*24 giờ/],
    ['KT-03', /Không\. .*theo dõi lâu dài/],
  ];
  for (const [id, expected] of cases) {
    const card = cards.get(id);
    assert.ok(card, 'Thiếu thẻ ' + id);
    assert.match(card.neu + ' ' + card.thi, expected, id);
  }
  console.log('HBV: đủ 12 module và đạt ' + cases.length + ' kiểm tra nội dung');
};
