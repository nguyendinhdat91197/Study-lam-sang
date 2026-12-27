// Kiểm tra nội dung thẻ trong trang đã dựng. Không suy diễn phác đồ cho người bệnh.
const assert = require('node:assert/strict');

module.exports = function testCOPD(pack) {
  assert.ok(pack, 'Trang thiếu dữ liệu COPD');
  const cards = new Map(pack.the.map(c => [c.ma_the, c]));
  assert.equal(new Set(pack.the.map(c => c.module)).size, 12);
  const cases = [
    ['CD-01', /FEV1\/FVC < 70% sau giãn phế quản/],
    ['CD-03', /FEV1\/FVC ≥ 70%.*bảo tồn/],
    ['PT-01', /FEV1 ≥ 80%.*50% ≤ FEV1 < 80%/],
    ['PT-02', /30% ≤ FEV1 < 50%.*FEV1 < 30%/],
    ['PT-04', /Không có đợt cấp trung bình hoặc nặng.*mMRC ≥ 2 hoặc CAT ≥ 10/],
    ['PT-05', /Nhóm E nếu có từ 1 đợt cấp trung bình hoặc nặng trong năm trước/],
    ['DT-04', /Cân nhắc ICS\+LABA\+LAMA.*≥ 300 tế bào/],
    ['DT-05', /SpO2 88–92% hoặc PaO2 60–70 mmHg/],
    ['DT-06', /pH ≤ 7,35 và PaCO2 ≥ 45 mmHg.*nếu không có chống chỉ định/],
    ['TH-03', /ngoại trú.*Đờm mủ kèm tăng khó thở hoặc tăng lượng đờm/],
    ['TD-04', /30–60 phút.*tăng CO2/],
    ['KT-02', /trước 4 tuần, muộn nhất trước 12 tuần/],
  ];
  for (const [id, expected] of cases) {
    const card = cards.get(id);
    assert.ok(card, 'Thiếu thẻ ' + id);
    assert.match(card.neu + ' ' + card.thi, expected, id);
  }
  console.log('COPD: đủ 12 module và đạt ' + cases.length + ' kiểm tra nội dung');
};
