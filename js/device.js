/* device.js — Детекција на уред (лаптоп / таблет / телефон) */
/* ================= УРЕД: лаптоп / таблет / телефон ================= */ 
let DEV='desktop'; 
function detectDev(){const c=matchMedia('(pointer:coarse)').matches,m=Math.min(innerWidth,innerHeight);if(c)return m<600?'phone':'tablet';return innerWidth<620?'phone':innerWidth<1000&&innerHeight>innerWidth?'tablet':'desktop'} 
function setDev(d){DEV=d;document.body.classList.remove('dev-desktop','dev-tablet','dev-phone');document.body.classList.add('dev-'+d); 

 
 const touch=d!=='desktop'; 
 $('mhint').textContent=touch?'Допри ја кутијата за разговор за да продолжиш · Ликовите и ситуациите се измислени':'Space / Enter = продолжи · 1–3 = избор · Ликовите и ситуациите се измислени'; 
 document.querySelector('#dlg .more').textContent=touch?'▼ допри':'▼'; 
 if(LAST.length)showChars(LAST); 
} 
addEventListener('resize',()=>{const d=detectDev();if(d!==DEV)setDev(d)}); 
setDev(detectDev()); 
