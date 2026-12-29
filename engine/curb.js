// Chỉ đối chiếu CURB-65 trên ca giả định người lớn. Không suy ra nơi điều trị.
window.StudyCurb = (() => {
  const fields = {age:'Tuổi (năm tròn)',ure:'Urê máu (mmol/L, không phải BUN)',rr:'Nhịp thở (lần/phút)',sys:'Tâm thu (mmHg)',dia:'Tâm trương (mmHg)'};
  function score(input) {
    const v = {}, missing = [];
    if (!['yes','no'].includes(input.conf)) missing.push('Tri giác');
    for (const [k,label] of Object.entries(fields)) {
      const raw = String(input[k] ?? '').trim().replace(',','.');
      if (!raw) { missing.push(label); continue; }
      const x = Number(raw);
      if (!/^\d+(\.\d+)?$/.test(raw) || !Number.isFinite(x) || x<=0 ||
          (k==='age' && (!Number.isInteger(x) || x<18 || x>120))) return {error:'Kiểm tra ' + label + (k==='age' ? '. Bài tập chỉ nhận tuổi từ 18 đến 120.' : '')};
      v[k]=x;
    }
    if (v.sys<=v.dia) return {error:'Kiểm tra lại thứ tự huyết áp tâm thu và tâm trương.'};
    if (missing.length) return {error:'Chưa đủ dữ kiện · '+missing.join(', ')};
    const parts = {'Tri giác mới thay đổi':input.conf==='yes','Urê > 7 mmol/L':v.ure>7,'Nhịp thở ≥ 30':v.rr>=30,
      'Tâm thu < 90 hoặc tâm trương ≤ 60':v.sys<90 || v.dia<=60,'Tuổi ≥ 65':v.age>=65};
    return {parts,total:Object.values(parts).filter(Boolean).length};
  }
  function mount(box) {
    const panel = document.createElement('details');
    panel.className='guide';
    panel.innerHTML = `<summary>Thực hành CURB-65 · Người lớn</summary>
      <p>Ca giả định, chưa thẩm định. Kiểm tra dấu hiệu nguy hiểm và tiêu chuẩn ATS riêng, không chờ điểm để đánh giá cấp cứu.</p>
      <form autocomplete="off"><div class="measure-fields">
      <label>Thay đổi tri giác mới xuất hiện<select name="conf"><option value="">Chưa rõ</option><option value="yes">Có</option><option value="no">Không</option></select></label>
      ${Object.entries(fields).map(([k,l])=>`<label>${l}<input inputmode="decimal" maxlength="10" name="${k}"></label>`).join('')}</div>
      <p><button type="reset">Xóa số đo CURB-65</button></p><output aria-live="polite"></output></form>
      <p class="mut">BYT 2026 · PDF tr.28–31 · Không tự quyết định nơi điều trị.</p>
      <a href="#protocol/diem">Xem cách phân tầng</a> · <a href="#protocol/start">Kiểm tra ATS</a>`;
    box.querySelector('.study-tools').after(panel);
    const form=panel.querySelector('form'), out=form.querySelector('output');
    function update() {
      const r=score(Object.fromEntries(new FormData(form)));
      out.innerHTML=r.error || `<strong>CURB-65 · ${r.total}/5 điểm</strong>` +
        Object.entries(r.parts).map(([l,b])=>`<div>${b?1:0} · ${l}</div>`).join('');
    }
    form.oninput=update;
    form.onsubmit=e=>e.preventDefault();
    form.onreset=()=>setTimeout(update,0);
    update();
  }
  return {mount,score};
})();
