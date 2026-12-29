// Sổ thực hành chỉ tồn tại trong trang. Các số đo không đi vào hồ sơ hoặc bộ máy kê liều.
window.StudyWorkspace = (() => {
  const groups = {
    lung: ['Hô hấp', [
      ['spo','SpO₂','%',100,'copd','XN-02'],
      ['ratio','FEV₁/FVC sau giãn phế quản','%',100,'copd','CD-01'],
      ['fev','FEV₁ sau giãn phế quản','% dự đoán',null,'copd','PT-01']
    ]],
    bp: ['Huyết áp người lớn', [
      ['sys','Huyết áp tâm thu','mmHg',null,'tha','DO-02'],
      ['dia','Huyết áp tâm trương','mmHg',null,'ish','DO-02']
    ]],
    sugar: ['Đường huyết ngoài thai kỳ', [
      ['glu','Glucose huyết tương tĩnh mạch lúc đói','mg/dL',null,'dtd2','CD-03'],
      ['a1c','HbA1c','%',100,'dtd2','CD-02']
    ]]
  };
  const topics = {
    lung: ['Khó thở · Hen, COPD và viêm phổi ở người lớn', ['hen','copd','cap'], [
      ['Biểu hiện',['CD-02','ND-01','ND-02']], ['Thăm dò',['CD-03','CD-01','XN-02']], ['Diễn biến nặng',['KP-07','CC-01','CC-01']]
    ]],
    fever: ['Sốt và ban · Sởi, tay chân miệng và Dengue', ['soi','tcm','dengue'], [
      ['Nhận diện',['NB-03','NB-01','NG-01']], ['Cảnh báo',['SL-01','PD-01','PD-02']]
    ]],
    bp: ['Huyết áp · Hai hướng dẫn', ['tha','ish'], [
      ['Phân loại và cách đo',['DO-02','DO-02']], ['Cấp cứu',['CC-01','CC-01']]
    ]],
    hp: ['H. pylori · Trẻ em và người lớn', ['hp','hpl'], [
      ['Mục tiêu xét nghiệm',['CD-01','CD-01']], ['Phương pháp',['XN-01','XN-01']], ['Kiểm tra diệt trừ',['TD-01','TD-01']]
    ]]
  };
  const topicFor = {tha:'bp',ish:'bp',hp:'hp',hpl:'hp',soi:'fever',tcm:'fever',dengue:'fever',imci:'fever'};
  const values = {};
  const opened = new Set();
  let group, topic;
  function reset() {
    for (const k of Object.keys(values)) delete values[k];
    opened.clear();
    group = topic = undefined;
  }
  function read(key, raw) {
    const fields = groups[key][1], missing = [], errors = [], numbers = {};
    for (const [id,label,,max] of fields) {
      const value = String(raw[id] ?? '').trim().replace(',', '.');
      if (!value) { missing.push(label); continue; }
      const n = Number(value);
      if (!/^\d+(\.\d+)?$/.test(value) || !Number.isFinite(n) || n <= 0 || (max && n > max))
        errors.push(label + (max ? ' phải lớn hơn 0 và không quá ' + max : ' phải là số dương'));
      else numbers[id] = n;
    }
    if (numbers.sys <= numbers.dia) errors.push('Kiểm tra lại thứ tự tâm thu và tâm trương');
    return {numbers,missing,errors};
  }
  function map(nodes, id, esc) {
    const paths = {start:['start']};
    const queue = ['start'];
    for (const k of queue) for (const next of nodes[k].tiep) {
      if (!Object.hasOwn(paths,next)) {
        paths[next] = [...paths[k], next];
        queue.push(next);
      }
    }
    const item = k => `<a href="#protocol/${k}" ${k === id ? 'aria-current="step"' : ''}>${esc(nodes[k].ten)}</a>`;
    return `<nav aria-label="Sơ đồ quy trình" class="study-map">
      <p class="mut">Đường đi từ đầu · Bước hiện tại được tô đậm</p>
      ${paths[id].map(item).join('<span aria-hidden="true">↓</span>')}
      ${nodes[id].tiep.length ? '<span>↓ Chọn nhánh tiếp theo</span><div>' + nodes[id].tiep.map(item).join('') + '</div>' : '<span>Cuối nhánh</span>'}
    </nav>`;
  }
  function mount(box, bid, packs, id, esc) {
    group ??= bid === 'dtd2' ? 'sugar' : topicFor[bid] === 'bp' ? 'bp' : 'lung';
    topic ??= topicFor[bid] || 'lung';
    const ref = (b,k) => {
      const c = packs[b].the.find(t => t.ma_the === k);
      if (!c || ['Cần sửa','Đề nghị bỏ'].includes(c.trang_thai)) return '<p>Thẻ tạm ẩn để rà soát.</p>';
      const url = '?benh=' + b + '&amp;the=' + k + '#the';
      return `<article><strong>${esc(c.neu)}</strong><p>${esc(c.thi)}</p>
        <a href="${url}" target="_blank" rel="noopener">Mở ${esc(k)} ↗</a> · ${esc(c.nguon)}
        <small>${esc(c.trang_thai || 'Chưa thẩm định')}</small></article>`;
    };
    const select = (title,list,key) => `<label>${title}<select>${Object.entries(list).map(([k,v]) =>
      `<option value="${k}" ${k===key?'selected':''}>${esc(v[0])}</option>`).join('')}</select></label>`;
    const section = (key,title,inner) => `<details data-study="${key}" ${opened.has(key)?'open':''}><summary>${title}</summary>${inner}</details>`;
    box.innerHTML = section('map','Sơ đồ quy trình',map(packs[bid].protocol.buoc,id,esc)) +
      section('measure','Số đo ca giả định',select('Nhóm số đo',groups,group) +
        '<p class="mut">Chỉ nhập số liệu giả định. Các ô trống là gợi ý học tập, không phải chỉ định xét nghiệm. Số đo không tự trả lời câu hỏi bên dưới.</p><div class="measure-fields"></div><div class="measure-out" aria-live="polite"></div><button type="button" class="lk" data-clear>Xóa mọi số đo</button>') +
      section('compare','So sánh theo tình huống',select('Chủ đề đối chiếu',topics,topic) +
        '<p class="mut">Các thẻ chọn lọc chưa bao quát mọi nguyên nhân. Đọc đúng đối tượng và nguồn của từng cột. Không dùng để loại trừ bệnh.</p><div class="compare-body"></div>');
    box.querySelectorAll('details[data-study]').forEach(d => d.ontoggle = () => {
      if (box.contains(d)) d.open ? opened.add(d.dataset.study) : opened.delete(d.dataset.study);
    });
    const fields = box.querySelector('.measure-fields');
    function update() {
      const {numbers:n,missing,errors} = read(group,values);
      const ready = Object.keys(n).length && !errors.length;
      const refs = groups[group][1].filter(([k]) => n[k]).map(([k,,,,b,c]) =>
        [b,k === 'fev' && n.fev < 50 ? 'PT-02' : c]);
      const guidance = group==='lung' ? 'Chỉ học phân độ FEV₁ khi đã xác nhận COPD. Tỷ số và phần trăm dự đoán là hai đại lượng khác nhau.' :
        group==='bp' ? 'Giữ riêng tiêu chuẩn đo và số lần đo của từng hướng dẫn. Một cặp số không đủ xác nhận tăng huyết áp.' :
        'Kiểm tra điều kiện lấy mẫu và yêu cầu xác nhận trên từng thẻ.';
      const out = box.querySelector('.measure-out');
      out.innerHTML = (errors.length ? `<p class="warn">${esc(errors.join('. '))}</p>` : '') +
        (missing.length ? `<p>Chưa nhập · ${esc(missing.join(', '))}</p>` : '') +
        (ready ? `<p>${guidance}</p>` : '') +
        (ready && (group!=='bp' || !missing.length) ? refs.map(([b,c]) =>
          `<details><summary>${esc(packs[b].benh.ten)} · ${c}</summary>${ref(b,c)}</details>`).join('') : '');
    }
    function form() {
      fields.innerHTML = groups[group][1].map(([k,title,unit]) =>
        `<label>${title} (${unit})<input autocomplete="off" type="text" maxlength="10" inputmode="decimal" data-measure="${k}"></label>`).join('');
      fields.querySelectorAll('input').forEach(input => {
        const k = input.dataset.measure;
        input.value = values[k] || '';
        input.oninput = () => { values[k] = input.value; update(); };
      });
      update();
    }
    function compare() {
      const [,ids,rows] = topics[topic];
      box.querySelector('.compare-body').innerHTML = rows.map(([title,codes]) =>
        `<h3>${title}</h3><div>${ids.map((b,i) =>
          `<section><h4>${esc(packs[b].benh?.ten || 'Sốt xuất huyết Dengue')}</h4>${ref(b,codes[i])}</section>`).join('')}</div>`).join('');
    }
    box.querySelector('[data-clear]').onclick = () => { for (const k of Object.keys(values)) delete values[k]; form(); };
    box.querySelector('[data-study=measure] select').onchange = e => {group=e.target.value; form();};
    box.querySelector('[data-study=compare] select').onchange = e => {topic=e.target.value; compare();};
    form();
    compare();
  }
  return {mount,reset,read,topics,groups};
})();
