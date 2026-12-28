// Quy trình tự học. Không đọc hồ sơ bệnh nhân hay tự chọn nhánh điều trị.
window.ClinicalProtocol = {
  // Chỉ giữ lựa chọn trong trang đang mở. Không ghi vào hồ sơ khám hay gửi lên máy chủ.
  answers: [],
  reset() { this.answers = []; window.StudyWorkspace.reset(); },
  guide(panel, pack, byCode, esc) {
    const steps = pack.protocol.hoi;
    const labels = {co:'Có', khong:'Không', chua:'Chưa khai thác', bo:'Không áp dụng'};
    const button = (key, label) => `<button type="button" class="lk" data-guide="${key}">${label}</button>`;
    const draw = () => {
      const last = this.answers.at(-1);
      const done = last === 'co' || last === 'khong';
      const count = this.answers.length - (last && !done ? 1 : 0);
      const ref = count ? steps[count - 1][this.answers[count - 1]] : '+';
      const target = byCode[ref];
      const step = steps[count];
      const history = this.answers.slice(0,count).map((value,i) =>
        `<li>${esc(steps[i].cau)} <strong>${labels[value]}</strong> ${button(i,'Sửa')}</li>`).join('');
      const c = target || byCode[step.the];
      panel.innerHTML = `<summary>Nhập dữ kiện ca giả định · ${count} câu đã trả lời</summary>
        <p class="mut">Chỉ gợi ý thẻ để học. Không nhập dữ liệu người bệnh thật. Thay đổi câu trước sẽ xóa các câu sau.</p>
        ${history ? `<ol class="guide-log">${history}</ol>` : ''}
        <div class="guide-result" tabindex="-1">
        ${target ? `<strong>Thẻ cần đối chiếu · ${esc(ref)}</strong>
          <h3>${esc(c.neu)}</h3><p>${esc(c.thi)}</p>
          <p class="mut">Kiểm tra đầy đủ điều kiện trên thẻ. Kết quả này không xác định chẩn đoán hoặc loại trừ nguy hiểm.</p>`
          : `<h3>${count+1}. ${esc(step.cau)}</h3>
          <details><summary>Vì sao cần hỏi? · ${esc(step.the)}</summary><p>${esc(c.neu)}</p><p>${esc(c.thi)}</p></details>
          <div class="guide-actions">${Object.entries(labels).map(([k,l]) =>
            `<button type="button" data-answer="${k}" aria-pressed="${last===k && !done}">${l}</button>`).join('')}</div>
          ${last === 'chua' ? '<p>Chưa đủ dữ kiện. Xem tiêu chí và bổ sung câu trả lời để tiếp tục.</p>' : ''}
          ${last === 'bo' ? '<p>Dừng nhánh này. Chọn chủ đề phù hợp với đối tượng hoặc sửa câu trả lời.</p>' : ''}`}
        <div class="mut"><button class="lk" data-go="${esc(c.ma_the)}">Mở thẻ ${esc(c.ma_the)}</button> · ${esc(c.nguon)} · ${esc(c.trang_thai)}</div>
        </div>
        <div class="guide-actions">${button('reset','Làm lại câu hỏi')}</div>`;
      panel.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        const {answer,guide} = b.dataset;
        if (answer) this.answers = [...this.answers.slice(0,count), answer];
        else if (guide === 'reset') this.answers = [];
        else if (guide !== undefined) this.answers = this.answers.slice(0, Number(guide));
        else return;
        draw();
        panel.open = true;
        panel.querySelector('.guide-result').focus();
      };
    };
    draw();
    panel.open = this.answers.length > 0;
  },
  validate(pack) {
    const p = pack.protocol, nodes = p.buoc, quiz = p.ca;
    const ids = new Set(pack.the
      .filter(c => !['Cần sửa', 'Đề nghị bỏ'].includes(c.trang_thai))
      .map(c => c.ma_the));
    const check = (ok, key) => {
      if (!ok) throw new Error('Quy trình ' + (pack.benh?.ma || 'dengue') + ': ' + key);
    };
    check(p.phien_ban === 1 && p.trang_thai === 'Nháp chờ duyệt', 'phiên bản hoặc trạng thái');
    check(p.hoi?.length, 'thiếu dữ kiện');
    p.hoi.forEach((q,i) => {
      const next = [q.co,q.khong];
      check(q.cau && ids.has(q.the) && next.every(k => ids.has(k) || k === '+'), 'dữ kiện ' + i);
      check(next.includes('+') === (i < p.hoi.length - 1), 'nhánh tiếp theo ' + i);
    });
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
      <div class="study-tools"></div><details class="guide"></details><h2 tabindex="-1">${esc(node.ten)}</h2>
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
    this.guide(box.querySelector('.guide'), pack, byCode, esc);
    box.dataset.node = id;
    box.querySelector('select').onchange = e => { location.hash = 'protocol/' + e.target.value; };
    const options = box.querySelectorAll('[data-choice]');
    options.forEach((btn, i) => btn.onclick = () => {
      options.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      const c = byCode[ca.the];
      box.querySelector('[role=status]').innerHTML = `<p><strong>${i === ca.dung ? 'Đúng theo thẻ.' : 'Xem lại điều kiện.'}</strong> ${esc(c.thi)}</p>${source(c)}`;
    });
  }
};
