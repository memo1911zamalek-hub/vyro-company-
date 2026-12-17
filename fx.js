(function(){
  const $=s=>document.querySelector(s);
  fetch('data.json').then(r=>r.json()).then(d=>{
    const row=d.types.map(t=>`<span>${t}</span><span>✦</span>`).join('');
    $('#marq').innerHTML=row.repeat(6);
  }).catch(()=>{});
  const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(rm)return;
  const tilt=$('#tilt');
  addEventListener('pointermove',e=>{
    const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    tilt.style.setProperty('--ry',x*40+'deg');tilt.style.setProperty('--rx',-y*40+'deg');
  });
  const g=$('#grid');let last;
  const reset=c=>{if(c)c.style.transform=''};
  g.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const c=e.target.closest('.card');
    if(last&&last!==c)reset(last);
    last=c;if(!c)return;
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(14px) scale(1.02)`;
  });
  g.addEventListener('pointerleave',()=>{reset(last);last=null});
})();
