const assert = require('node:assert/strict');
module.exports = function testProtocols(w) {
  const api = w.ClinicalProtocol;
  for (const id of ['copd','hbv','dtd2']) {
    const pack = w.__BENH[id];
    api.validate(pack);
    const box = w.document.createElement('section');
    const cards = Object.fromEntries(pack.the.map(c => [c.ma_the,c]));
    for (const [key, node] of Object.entries(pack.protocol.buoc)) {
      api.mount(box, pack, cards, s => s.replaceAll('<','&lt;'), key);
      assert.equal(box.querySelector('h2').textContent, node.ten);
      assert.equal(box.querySelectorAll('[data-go]').length, node.the.length);
      const q = pack.protocol.ca;
      const choices = box.querySelectorAll('[data-choice]');
      choices[(q.dung + 1) % q.chon.length].click();
      assert.match(box.querySelector('[role=status]').textContent, /Xem lại/);
      choices[q.dung].click();
      assert.match(box.querySelector('[role=status]').textContent, /Đúng theo thẻ/);
    }
    const broken = JSON.parse(JSON.stringify(pack));
    broken.protocol.buoc.start.tiep.push('missing');
    assert.throws(() => api.validate(broken), /missing/);
    console.log(id, 'quy trình đạt', Object.keys(pack.protocol.buoc).length, 'bước');
  }
};
