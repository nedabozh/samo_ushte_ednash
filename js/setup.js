/* setup.js — Почетен екран: избор на лик */
/* ================= СТАРТ ================= */
const pick=(id,key)=>$(id).querySelectorAll('.opt').forEach(b=>b.onclick=()=>{$(id).querySelectorAll('.opt').forEach(x=>x.classList.remove('on'));b.classList.add('on');S[key]=b.dataset.v});
pick('gsel','gender');S.parent=Math.random()<.5?'tata':'mama';
$('mspL').src=spr('stefan','smile'); 
