/* minigames.js — Мини игра: слот машина + анимација со пари */
/* ---------- мини игра: слот машина (сценарио: 5 вртења × 200) ---------- */
function slots(){
 hideDlg();const o=$('slots');const R=[['🍒','🍒','🍋'],['🍉','🍉','🍇'],['🍇','🍋','🍇'],['🍒','🍒','🍒'],['🍋','🍉','🍇']];const SY=['🍒','🍋','🍇','🍉','🍊'];
 let k=0,busy=false;
 o.innerHTML=`<div class="slot"><div class="sl-top"><div class="bulbs">${'<i></i>'.repeat(12)}</div><h4>LUCKY FRUIT</h4><div class="bulbs">${'<i></i>'.repeat(12)}</div></div>
  <div class="sl-led"><span>CREDIT<b id="slm"></b></span><span>BET<b>200</b></span><span>SPINS<b id="sls"></b></span></div>
  <div class="sl-win"><div class="reels"><div class="reel">🍒</div><div class="reel">🍋</div><div class="reel">🍇</div></div><div class="payline"></div></div>
  <div class="sl-msg" id="slmsg">PRESS SPIN</div>
  <div class="sl-bot"><button class="spinbtn" id="spin">SPIN</button></div><div class="tray"></div>
  <div class="lever" id="lever"><i></i></div></div>`;
 o.style.display='flex';const reels=[...o.querySelectorAll('.reel')];
 const upd=()=>{$('slm').textContent=S.money;$('sls').textContent=k+'/5';hud()};upd();
 $('spin').onclick=()=>{
  if(busy)return;if(k>=5){o.style.display='none';next();return}
  busy=true;S.money-=200;upd();$('slmsg').textContent='• • •';const res=R[k];
  const lv=$('lever');lv.classList.remove('pull');void lv.offsetWidth;lv.classList.add('pull');
  reels.forEach((r,i)=>{r.classList.add('spin');const iv=setInterval(()=>{r.textContent=SY[Math.random()*5|0];beep(300+i*80,.03,'square',.02)},70);
   setTimeout(()=>{clearInterval(iv);r.classList.remove('spin');r.textContent=res[i];beep(200,.08,'square',.05);
    if(i===2){k++;busy=false;
     if(k===4){S.money+=600;coin();$('slmsg').textContent='WIN! +600';o.querySelector('.slot').classList.add('win');setTimeout(()=>o.querySelector('.slot').classList.remove('win'),1500)}
     else if(res[0]===res[1]||res[1]===res[2]||res[0]===res[2])$('slmsg').textContent='SO CLOSE!!';
     else $('slmsg').textContent='NO WIN';
     upd();
     if(k>=5){setTimeout(()=>{$('slmsg').innerHTML=`Вложено 1000 · Добиено 600`;$('spin').textContent='▶';$('spin').title='Продолжи'},700)}
    }},700+i*(i===2?450:250));
  });
 };
 $('spin').focus();
}

/* ---------- анимација: Стефан ги раширува парите како лепеза ---------- */
function moneyFan(id){const i=CUR.findIndex(c=>c.id===id);const el=document.querySelectorAll('#chars .ch')[i];if(!el)return;
 const f=document.createElement('div');f.className='fan';
 f.innerHTML=[-48,-24,0,24,48].map((a,k)=>`<i style="--a:${a}deg;animation-delay:${.15+k*.12}s"><b>100</b></i>`).join('');
 el.appendChild(f);[0,1,2,3,4].forEach(k=>beep(700+k*90,.05,'square',.03,.15+k*.12))}

