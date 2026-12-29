// Bệnh án học tập độc lập với hồ sơ chung. Chỉ giữ tiến độ khi trang còn mở.
window.StudyCase = (() => {
  const stages = ['Tiếp nhận','Hỏi bệnh','Khám lâm sàng','Chọn xét nghiệm','Đọc kết quả','Chẩn đoán và phân tầng','Xử trí và theo dõi'];
  const create = () => ({active:false, index:0, picks:[]});
  const session = create();
  function validate(pack) {
    const data = pack.protocol.benh_an;
    const ids = new Set(pack.the.filter(c => !['Cần sửa','Đề nghị bỏ'].includes(c.trang_thai)).map(c => c.ma_the));
    if (!data?.ten || !data.tiep_nhan || data.moc.length !== stages.length) throw Error('Thiếu dữ liệu bệnh án');
    for (const s of data.moc) {
      if (!ids.has(s.the) || !s.du_kien || !s.hoi || !Number.isInteger(s.dung) || !s.chon[s.dung] ||
          s.chon.length !== 3 || new Set(s.chon.map(x=>x[0])).size !== 3 ||
          s.chon.some(x => !x[0]?.trim() || !x[1]?.trim())) throw Error('Mốc bệnh án không hợp lệ: ' + s.the);
    }
  }
  function render(box, pack, bid, esc, legacy, state = session) {
    const {ten,tiep_nhan,moc} = pack.protocol.benh_an;
    const cards = Object.fromEntries(pack.the.map(c => [c.ma_the,c]));
    const button = (key,label) => `<button type="button" data-ba="${key}">${label}</button>`;
    const source = s => {
      const c = cards[s.the];
      return `<p class="mut"><a target="_blank" rel="noopener" href="?benh=${bid}&amp;the=${esc(s.the)}#the">Xem thẻ ${esc(s.the)} ↗</a> · ${esc(c.nguon)} · ${esc(c.trang_thai)}</p>`;
    };
    const correct = i => state.picks[i] === moc[i].dung;
    const score = () => state.picks.filter((_,i)=>correct(i)).length;
    const intro = '<p class="mut">Ca giả định · Nháp chưa thẩm định · Chỉ dùng để học. Điểm không phản ánh năng lực hành nghề.</p>';
    function paint(focus) {
      const i = state.index, s = moc[i], pick = state.picks[i], done = pick !== undefined;
      if (!state.active) {
        box.innerHTML = `<section class="ba" tabindex="-1"><strong class="code">BỆNH ÁN · 7 MỐC</strong><h2>${esc(ten)}</h2><p>${esc(tiep_nhan)}</p>
          ${intro}${button('start','Bắt đầu bệnh án')}` +
          (state.picks.length ? ' ' + button('resume','Tiếp tục bài đang làm') : '') + '</section>' + legacy;
      } else {
        const title = s ? 'Mốc ' + (i+1) + '/7 · ' + stages[i] : 'Tổng kết bệnh án';
        let html = `<section class="ba" tabindex="-1"><div class="ba-top">${button('list','← Danh sách ca')}<strong>Điểm · ${score()}/7</strong></div>
          <h2>${esc(ten)}</h2>${intro}<progress max="7" value="${state.picks.length}" aria-label="Tiến độ"></progress>
          <details><summary>Hồ sơ đã mở · ${Math.min(i+1,7)} mốc</summary><p>${esc(tiep_nhan)}</p>
          ${moc.slice(0,i+1).map((x,j)=>`<p><b>${stages[j]}</b> · ${esc(x.du_kien)}</p>`).join('')}</details>
          <h3>${title}</h3>`;
        if (s) {
          html += `<div class="ba-fact">${i===0 ? '<p>'+esc(tiep_nhan)+'</p>' : ''}${esc(s.du_kien)}</div>
            <p><strong>${esc(s.hoi)}</strong></p><div class="simopts">${s.chon.map(([a],j) =>
              `<button type="button" class="simopt${done && j===s.dung?' ok':j===pick?' bad':''}" data-ba-pick="${j}" ${done?'disabled':''}>
              <b>${'ABC'[j]}.</b> ${esc(a)}${done && j===s.dung?' · Đáp án':''}${j===pick?' · Bạn chọn':''}</button>`).join('')}</div>`;
          if (done) html += `<div tabindex="-1" role="status" class="simfb ${correct(i)?'ok':'bad'}">
            <strong>${correct(i)?'Đúng theo thẻ':'Cần xem lại'}</strong><p>${esc(s.chon[pick][1])}</p>
            ${correct(i)?'':`<b>${esc(s.chon[s.dung][0])}</b><p>${esc(s.chon[s.dung][1])}</p>`}
            ${source(s)}${button('next',i===6?'Xem kết quả':'Tiếp tục · '+stages[i+1])}</div>`;
        } else {
          html += `<h3>${score()}/7 mốc đúng · ${7-score()} mốc cần xem lại</h3>` +
            moc.map((x,j) => `<details ${correct(j)?'':'open'}><summary>${correct(j)?'Đúng':'Cần ôn'} · ${stages[j]}</summary>
              <p>${esc(x.hoi)}</p><p>Bạn chọn · ${esc(x.chon[state.picks[j]][0])}</p>
              ${correct(j)?'':'<p>'+esc(x.chon[state.picks[j]][1])+'</p>'}
              <p><strong>${esc(x.chon[x.dung][0])}</strong> · ${esc(x.chon[x.dung][1])}</p>${source(x)}</details>`).join('') +
            '<div class="ba-top">' + button('start','Làm lại bệnh án') + '<a href="#protocol">Ôn quy trình →</a></div>';
        }
        box.innerHTML = html + '</section>';
      }
      if (focus) {
        const el = box.querySelector('.ba [role=status]') || box.querySelector('.ba');
        el.focus({preventScroll:true});
        el.scrollIntoView?.({block:'start'});
      }
    }
    box.onclick = e => {
      const b = e.target.closest('[data-ba],[data-ba-pick]');
      if (!b || b.disabled || !box.contains(b)) return;
      const action = b.dataset.ba;
      if (action==='start') Object.assign(state,create(),{active:true});
      else if (action==='resume') state.active=true;
      else if (action==='list') state.active=false;
      else if (action==='next' && state.index < state.picks.length) state.index++;
      else if (b.hasAttribute('data-ba-pick') && state.index===state.picks.length &&
               moc[state.index]?.chon[b.dataset.baPick]) state.picks.push(Number(b.dataset.baPick));
      else return;
      paint(true);
    };
    paint(false);
  }
  return {create, render, validate};
})();
