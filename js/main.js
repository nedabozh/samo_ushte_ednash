/* main.js — Старт на играта, внес на име, продолжување */
$('mspR').src=spr('maja','smile');
const CYR=/[^\u0400-\u04FF\s\-]/g;
const nmErr=t=>{$('nmerr').textContent=t||'';$('nm').classList.toggle('bad',!!t)};
$('nm').addEventListener('input',()=>{const v=$('nm').value;if(CYR.test(v)){$('nm').value=v.replace(CYR,'');nmErr('Името пиши го само на кирилица (на пр. Марко, Ана).')}else nmErr('')});
function begin(){
 $('setup').style.display='none';preloadBg();
 if(DEV!=='desktop'){try{const r=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
 run([...ch1(),...ch2(),...ch3(),...ch4(),...ch5()]);
}
$('startBtn').onclick=()=>{
 const nm=$('nm').value.replace(CYR,'').trim();
 if(nm.length<2){nmErr('Внеси го твоето име за да започнеш (на кирилица).');$('nm').focus();const p=document.querySelector('.panel');p.classList.remove('shake');void p.offsetWidth;p.classList.add('shake');return}
 S.name=nm;clearSave();SAVE={picks:[]};STEP=0;PC=0;FF=null;beep(440,.1,'triangle',.05);begin();
};
{let r=0;$('restart').onclick=e=>{e.stopPropagation();if(!r){r=1;$('restart').textContent='Почни од почеток?';setTimeout(()=>{r=0;$('restart').textContent='⟲'},3000)}else{clearSave();location.reload()}}}
/* продолжи зачувана игра по refresh */
{const sv=loadSave();if(sv){S.name=sv.name;S.gender=sv.gender;S.parent=sv.parent;SAVE={picks:sv.picks.slice()};FF=sv.step;STEP=0;PC=0;muteWas=muted;muted=true;begin()}}
$('nm').addEventListener('keydown',e=>{if(e.key==='Enter')$('startBtn').click()});
