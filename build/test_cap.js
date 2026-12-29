const assert = require('node:assert/strict');
module.exports = w => {
  const cards=w.__BENH.cap.the;
  assert.equal(new Set(cards.map(c=>c.module)).size,12);
  const base={conf:'no',age:64,ure:'7,0',rr:29,sys:90,dia:61};
  const score = values=>w.StudyCurb.score({...base,...values}).total;
  for(const [fields,n] of [[{},0],[{age:65},1],[{ure:'7,1'},1],[{rr:30},1],[{sys:89},1],[{dia:60},1],
    [{sys:89,dia:60},1],[{conf:'yes'},1],[{age:68,rr:30,sys:118,dia:74},2],
    [{age:65,ure:8,rr:30,sys:88,dia:57,conf:'yes'},5]]) assert.equal(score(fields),n);
  for(const k of Object.keys(base)) assert.equal(score({[k]:''}),undefined);
  for(const invalid of [{rr:-1},{age:17},{age:65.5},{sys:50},{ure:'abc'}]) assert.equal(score(invalid),undefined);
  assert.match(cards.find(c=>c.ma_the==='CC-05').thi,/≥1 tiêu chuẩn chính hoặc ≥3 tiêu chuẩn phụ/);
  console.log('CAP: đủ 12 module, đạt kiểm tra ATS và 21 trường hợp CURB-65');
};
