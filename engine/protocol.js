// Quy trình tự học. Không đọc hồ sơ bệnh nhân hay tự chọn nhánh điều trị.
window.ClinicalProtocol = {
  validate(pack) {
    const p = pack.protocol, nodes = p.buoc, quiz = p.ca;
    const ids = new Set(pack.the.map(c => c.ma_the));
    const check = (ok, key) => {
      if (!ok) throw new Error('Quy trình ' + pack.benh.ma + ': ' + key);
    };
    check(p.phien_ban === 1 && p.trang_thai === 'Nháp chờ duyệt', 'phiên bản hoặc trạng thái');
    const visited = new Set();
    function visit(id) {
      if (visited.has(id)) return;
      check(/^[a-z][a-z0-9-]*$/.test(id) && Object.hasOwn(nodes, id), id);
      visited.add(id);
      const n = nodes[id];
      check(n.ten && n.the.length && n.the.every(c => ids.has(c)), id + ' thiếu thẻ');
      n.tiep.forEach(visit);
    }
    visit('start');
    check(visited.size === Object.keys(nodes).length, 'bước không thể tới');
    check(quiz.de && ids.has(quiz.the) && quiz.chon.length >= 2 &&
      Number.isInteger(quiz.dung) && !!quiz.chon[quiz.dung], 'ca giả định');
  },
  mount(box, pack, byCode, esc, key) {
    const {buoc, ca} = pack.protocol;
    const id = Object.hasOwn(buoc, key) ? key : 'start';
    const node = buoc[id];
    const link = k => `<a href="#protocol/${k}">${esc(buoc[k].ten)} →</a>`;
    const source = c => `<button class="lk" data-go="${esc(c.ma_the)}">Mở thẻ ${esc(c.ma_the)}</button> · ${esc(c.nguon)} · ${esc(c.trang_thai)}`;
    box.innerHTML = `<div class="path-head"><a href="#protocol">Từ đầu</a>
      <select aria-label="Chọn chủ đề quy trình">${Object.entries(buoc).map(([k,n]) =>
        `<option value="${k}" ${k === id ? 'selected' : ''}>${esc(n.ten)}</option>`).join('')}</select></div>
      <p class="mut">Quy trình học · Nháp chưa thẩm định · Không dùng để ra quyết định điều trị.</p>
      <h2 tabindex="-1">${esc(node.ten)}</h2>
      <div class="path-grid"><div>${node.the.map((code,i) => {
        const c = byCode[code];
        return `<details class="path-card" ${i ? '' : 'open'}><summary>${esc(c.neu)}</summary>
          <p>${esc(c.thi)}</p><div class="mut">${source(c)}</div></details>`;
      }).join('')}</div>
      <div><h3>${node.tiep.length ? 'Chọn tình huống để học tiếp' : 'Đã hết nhánh này'}</h3>
      <div class="path-links">${node.tiep.map(link).join('') || link('start')}</div>
      <details class="path-card"><summary>Luyện ca giả định</summary><p>${esc(ca.de)}</p>
      <div class="path-links">${ca.chon.map((a,i)=>`<button data-choice="${i}">${esc(a)}</button>`).join('')}</div>
      <div role="status"></div></details>
      <a href="#bang">Xem tài liệu nguồn →</a></div></div>`;
    box.querySelector('select').onchange = e => { location.hash = 'protocol/' + e.target.value; };
    const options = box.querySelectorAll('[data-choice]');
    options.forEach((btn, i) => btn.onclick = () => {
      options.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      const c = byCode[ca.the];
      box.querySelector('[role=status]').innerHTML = `<p><strong>${i === ca.dung ? 'Đúng theo thẻ.' : 'Xem lại điều kiện.'}</strong> ${esc(c.thi)}</p>${source(c)}`;
    });
  }
};
