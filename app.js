(async function(){
  const $=s=>document.querySelector(s);
  let D;
  try{D=await (await fetch('data.json?t='+Date.now())).json()}catch(e){$('#grid').innerHTML='<p class="empty">تعذر تحميل الأعمال.</p>';return}
  $('#tagline').textContent=D.tagline;$('#yr').textContent=new Date().getFullYear();
  let liked={};try{liked=JSON.parse(localStorage.getItem('vyro_likes')||'{}')}catch(e){}
  let cat='الكل';
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function filters(){
    const cats=['الكل',...new Set(D.works.map(w=>w.category))];
    $('#filters').innerHTML=cats.map(c=>`<button class="chip" aria-pressed="${c===cat}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  }
  function grid(){
    const list=D.works.filter(w=>cat==='الكل'||w.category===cat);
    if(!list.length){$('#grid').innerHTML='<p class="empty">لا توجد أعمال في هذا القسم بعد.</p>';return}
    $('#grid').innerHTML=list.map(w=>`<article class="card">
      <img class="thumb" style="--c:${esc(w.color||'#2b3bff')}" ${w.image?`src="${esc(w.image)}" data-full="${esc(w.image)}"`:'src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="'} alt="${esc(w.title)}" loading="lazy">
      <div class="meta"><div><strong>${esc(w.title)}</strong><br><small>${esc(w.category)}</small></div>
      <button class="like" data-id="${w.id}" aria-pressed="${!!liked[w.id]}" aria-label="إعجاب">${liked[w.id]?'♥':'♡'} <span>${(w.likes||0)+(liked[w.id]?1:0)}</span></button></div></article>`).join('');
  }
  $('#filters').onclick=e=>{const b=e.target.closest('.chip');if(b){cat=b.dataset.c;filters();grid()}};
  $('#grid').onclick=e=>{
    const t=e.target.closest('.thumb');
    if(t&&t.dataset.full){$('#lb img').src=t.dataset.full;$('#lb').showModal()}
    const l=e.target.closest('.like');
    if(l){const id=l.dataset.id;liked[id]=!liked[id];try{localStorage.setItem('vyro_likes',JSON.stringify(liked))}catch(x){}grid()}
  };
  $('#lb').onclick=()=>$('#lb').close();
  $('#types').innerHTML=D.types.map((t,i)=>`<label><input type="radio" name="t" value="${esc(t)}" ${i?'':'checked'}><span>${esc(t)}</span></label>`).join('');
  function wa(){const t=(document.querySelector('[name=t]:checked')||{}).value||'';
    $('#wa').href=`https://wa.me/${D.whatsapp}?text=`+encodeURIComponent(`أهلاً VYRO، أحتاج تصميم: ${t}`)}
  $('#types').onchange=wa;wa();filters();grid();
  // owner view: admin shortcut appears only on the owner's browser
  if(localStorage.getItem('vyro_gh')){const a=document.createElement('a');a.className='adminbar';a.href='admin.html';a.textContent='لوحة التحكم';document.body.append(a)}
})();
