const assert = require('node:assert/strict');
module.exports = function testStudy(w) {
  const api = w.StudyWorkspace, packs = {...w.__BENH, dengue:w.__D};
  const box = w.document.createElement('div');
  const esc = s => String(s).replaceAll('<','&lt;');
  for (const [bid,pack] of Object.entries(packs)) {
    for (const id of Object.keys(pack.protocol.buoc)) {
      api.mount(box,bid,packs,id,esc);
      assert.equal(box.querySelector('[aria-current=step]').hash, '#protocol/'+id);
      const links = [...box.querySelectorAll('.study-map>div a')];
      assert.equal(links.map(a=>a.hash.split('/')[1]).join(),pack.protocol.buoc[id].tiep.join());
    }
    api.reset();
  }
  const check = (b,k) => assert.ok(packs[b].the.some(c=>c.ma_the===k && c.nguon && !['Cần sửa','Đề nghị bỏ'].includes(c.trang_thai)), b+k);
  for(const [,ids,rows] of Object.values(api.topics)) for(const [,codes] of rows) {
    assert.equal(ids.length,codes.length);
    ids.forEach((b,i)=>check(b,codes[i]));
  }
  for(const [,fields] of Object.values(api.groups)) for(const field of fields) check(field[4],field[5]);
  check('copd','PT-02');
  assert.equal(api.read('lung',{}).missing.length,3);
  assert.equal(api.read('lung',{spo:'100',fev:'115',ratio:'69,9'}).numbers.ratio,69.9);
  assert.equal(api.read('lung',{spo:'101',ratio:'-1',fev:'?'}).errors.length,3);
  assert.equal(api.read('bp',{sys:80,dia:120}).errors.length,1);
  assert.equal(api.read('bp',{sys:125}).missing.length,1);
  assert.equal(api.read('sugar',{glu:'126',a1c:'6,5'}).numbers.a1c,6.5);
  assert.equal(api.read('sugar',{glu:'1e3',a1c:0}).errors.length,2);
  console.log('Đạt sơ đồ, nguồn so sánh và dữ liệu số');
};
