/* hud.js — HUD: пари, зависност, известувања */
/* ================= HUD ================= */
const SEGC=['#7be495','#7be495','#7be495','#ffd84f','#ffd84f','#ffd84f','#ff8a3d','#ff8a3d','#ff4f6d','#ff4f6d'];
const LVL=a=>a<=2?['ниска','#3f9a52']:a<=5?['расте','#c99a10']:a<=7?['висока','#d4651c']:['опасна','#d42a45'];
let lastA=0;
function hud(){$('money').textContent='💰 '+Math.round(S.money)+' ден.';
 $('segs').innerHTML=SEGC.map((c,i)=>`<i style="${i<S.add?`background:${c};box-shadow:0 0 6px ${c}`:''}"></i>`).join('');
 const [t,c]=LVL(S.add);$('anum').textContent=S.add+'/10';$('anum').style.color=c;$('alvl').textContent=t;$('alvl').style.color=c;
 if(S.add!==lastA){const m=$('meter');m.classList.remove('up','down');void m.offsetWidth;m.classList.add(S.add>lastA?'up':'down');lastA=S.add}}
function toast(t,good){if(typeof skipping==='function'&&skipping())return;const d=document.createElement('div');d.className='tst'+(good?' g':'');d.textContent=t;$('toast').appendChild(d);setTimeout(()=>d.remove(),3300)}
function addA(n){S.add=Math.max(0,Math.min(10,S.add+n));hud();if(n>0)toast('Зависност ▲'+(n>1?' ▲':''));if(n<0)toast('Зависност ▼',true)}
function addM(n){S.maja+=n;toast(n>0?'Маја ќе го запомни ова.':'Маја ќе го запомни ова...',n>0)}

