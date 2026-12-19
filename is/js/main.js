const t=document.querySelector('.tog'),m=document.querySelector('.menu');
t&&t.addEventListener('click',()=>m.classList.toggle('open'));
m&&m.addEventListener('click',e=>{if(e.target.tagName==='A')m.classList.remove('open')});
document.querySelectorAll('.slist button').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('open')));
const f=document.getElementById('waform');
f&&f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
 const txt='Hello Interior Studio, I am '+d.get('name')+(d.get('phone')?' (phone: '+d.get('phone')+')':'')+'. '+d.get('message');
 document.getElementById('ok').style.display='block';
 window.open('https://wa.me/917002022835?text='+encodeURIComponent(txt),'_blank','noopener');f.reset()});
