const assert = require('node:assert/strict');
module.exports = function testProtocols(w) {
  const api = w.ClinicalProtocol;
  for (const id of ['dengue', ...Object.keys(w.__BENH)]) {
    const pack = id === 'dengue' ? w.__D : w.__BENH[id];
    api.validate(pack);
    const box = w.document.createElement('section');
    const cards = Object.fromEntries(pack.the.map(c => [c.ma_the,c]));
    for (const [key, node] of Object.entries(pack.protocol.buoc)) {
      api.mount(box, pack, cards, s => s.replaceAll('<','&lt;'), key);
      assert.equal(box.querySelector('h2').textContent, node.ten);
      assert.equal(box.querySelectorAll('.path-grid [data-go]').length, node.the.length);
      const q = pack.protocol.ca;
      const choices = box.querySelectorAll('[data-choice]');
      choices[(q.dung + 1) % q.chon.length].click();
      assert.match(box.querySelector('[role=status]').textContent, /Xem lại/);
      choices[q.dung].click();
      assert.match(box.querySelector('[role=status]').textContent, /Đúng theo thẻ/);
    }
    const panel = box.querySelector('.guide');
    const answer = key => panel.querySelector('[data-answer="' + key + '"]').click();
    const result = () => panel.querySelector('[data-go]').dataset.go;
    for (const [i,step] of pack.protocol.hoi.entries()) {
      assert.equal(result(), step.the);
      for (const key of ['chua','bo']) {
        answer(key);
        assert.equal(result(), step.the);
        assert.ok(panel.querySelector('[data-answer]'));
      }
      for (const key of ['co','khong']) {
        if (step[key] === '+') continue;
        answer(key);
        assert.equal(result(), step[key]);
        assert.equal(panel.querySelector('[data-answer]'), null);
        panel.querySelector('[data-guide="' + i + '"]').click();
      }
      if (i + 1 < pack.protocol.hoi.length) answer(step.co === '+' ? 'co' : 'khong');
    }
    panel.querySelector('[data-guide="0"]').click();
    assert.equal(api.answers.length, 0);
    answer('chua');
    panel.querySelector('[data-guide="reset"]').click();
    assert.equal(api.answers.length, 0);
    const broken = JSON.parse(JSON.stringify(pack));
    broken.protocol.buoc.start.tiep.push('missing');
    assert.throws(() => api.validate(broken), /missing/);
    broken.protocol.buoc.start.tiep.pop();
    broken.the.find(c => c.ma_the === broken.protocol.hoi[0].the).trang_thai = 'Cần sửa';
    assert.throws(() => api.validate(broken), /dữ kiện/);
    console.log(id, 'quy trình đạt', Object.keys(pack.protocol.buoc).length, 'bước');
  }
};
