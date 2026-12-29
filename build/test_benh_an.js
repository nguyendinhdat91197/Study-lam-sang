const assert = require('node:assert/strict');
module.exports = w => {
  const api = w.StudyCase;
  for (const id of ['copd','hen','dengue','dtd2','cap']) {
    const pack = id === 'dengue' ? w.__D : w.__BENH[id];
    api.validate(pack);
    const rows = pack.protocol.benh_an.moc;
    const box = w.document.createElement('div');
    const state = api.create();
    const render = () => api.render(box,pack,id,s=>String(s).replaceAll('<','&lt;'),'',state);
    const action = name => box.querySelector('[data-ba="'+name+'"]').click();
    render();
    for (const offset of [0,1,2]) {
      action('start');
      for (const [i,step] of rows.entries()) {
        assert.equal(state.index,i);
        assert.ok(!box.querySelector('[data-ba=next]'));
        if (i<6) assert.ok(!box.textContent.includes(rows[i+1].du_kien));
        const choice = (step.dung+offset)%3;
        box.querySelectorAll('[data-ba-pick]')[choice].click();
        assert.equal(box.querySelectorAll('[data-ba-pick]:disabled').length,3);
        assert.ok(box.textContent.includes(step.chon[choice][1]));
        assert.ok(box.textContent.includes(step.chon[step.dung][1]));
        assert.ok(box.querySelector('[role=status] a').href.includes('the='+step.the));
        if (i===2) { action('list'); render(); action('resume'); }
        action('next');
      }
      assert.ok(box.textContent.includes((offset ? '0':'7')+'/7 mốc đúng'));
      assert.equal(box.querySelectorAll('.ba details[open]').length,offset ? 7 : 0);
    }
    action('start');
    assert.equal(state.picks.length,0);
    console.log(id,'bệnh án đạt 7 mốc × 3 lựa chọn');
  }
};
