/* engine.js — Енџин: зачувување, дијалози, избори, прекривки */
/* ================= ЕНЏИН ================= */
let Q=[],typing=null,full='',waiting=false,lock=false;
/* --- зачувување: по refresh играта продолжува од истото место --- */
const SKEY='sue_save_v1';
let STEP=0,FF=null,PC=0,SAVE={picks:[]};
const skipping=()=>FF!==null&&STEP+1<FF;
function store(){try{localStorage.setItem(SKEY,JSON.stringify({name:S.name,gender:S.gender,parent:S.parent,picks:SAVE.picks,step:STEP}))}catch(e){}}
function clearSave(){try{localStorage.removeItem(SKEY)}catch(e){}}
function loadSave(){try{const d=JSON.parse(localStorage.getItem(SKEY)||'null');return d&&d.name&&Array.isArray(d.picks)&&d.step>0?d:null}catch(e){return null}}
/* секој чекор што го гледа играчот: при враќање се прескокнува тивко */
function gate(skipFn){if(skipping()){STEP++;skipFn();return true}STEP++;if(FF!==null&&STEP>=FF){FF=null;muted=muteWas}store();return false}
let muteWas=false;
function run(steps){Q=steps.concat(Q);next()}
function next(){waiting=false;if(!Q.length)return;const s=Q.shift();exec(s)}
function hideDlg(){$('dlg').style.display='none'}
const SPK={'Стефан':'stefan','Маја':'maja','Непознат':'man','Директорка':'principal','Тато':'tata','Мама':'mama'};
let CUR=[],LAST=[];
function say(who,t,cls){
 const dl=$('dlg');dl.style.display='block';
 const mode=cls==='think'?'think':cls==='narr'?'narr':'say';dl.className=mode;
 $('who').style.display=who?'block':'none';$('who').textContent=who||'';
 const tl=$('tail');tl.style.display='none';
 if(mode==='say'){const id=SPK[who],c=CUR.find(x=>x.id===id);if(c){tl.style.display='block';tl.className='';tl.style.left=`calc(${(c.pos-4)/92*100}% - 17px)`}}
 if(mode==='think'){tl.style.display='block';tl.className='dots';tl.style.left='5%'}
 full=V(t);const el=$('txt');el.textContent='';let i=0;clearInterval(typing);
 typing=setInterval(()=>{i+=2;el.textContent=full.slice(0,i);if(i%6===0)beep(520+Math.random()*60,.02,'triangle',.012);if(i>=full.length){clearInterval(typing);typing=null}},18);
 waiting='dlg';
}
function advance(){
 if(waiting!=='dlg')return;
 if(typing){clearInterval(typing);typing=null;$('txt').textContent=full;return}
 next();
}
function exec(s){
 if(s.bg){setBg(s.bg);if(!s.chars)showChars([]);}
 if(s.chars)showChars(s.chars);
 if(s.fan&&!skipping())moneyFan(s.fan);
 if(s.cls!==undefined)$('stage').className=s.cls;
 if(s.do){s.do();}
 if(s.lazy){run(s.lazy());return}
 if(s.if!==undefined){run(V(s.if)?(s.then||[]):(s.else||[]));return}
 if((s.say!==undefined||s.n||s.th)&&gate(next))return;
 if(s.say!==undefined){say(V(s.say),s.t);if(s.freeze){$('stage').classList.add('freeze');thud()}return}
 if(s.n){say('',s.n,'narr');return}
 if(s.th){say('(мисли)',s.th,'think');return}
 if(s.choice){if(gate(()=>pickChoice(s,SAVE.picks[PC++]||0)))return;choice(s);return}
 if(s.title){if(gate(()=>{titleTheme(s);next()}))return;showTitle(s);return}
 if(s.black){if(gate(next))return;showBlack(s.black);return}
 if(s.fact){if(gate(next))return;showFact(s.fact);return}
 if(s.phone){if(gate(next))return;showPhone(s.phone);return}
 if(s.notebook){if(gate(next))return;showNotebook(s.notebook);return}
 if(s.slots){if(gate(()=>{S.money-=400;hud();next()}))return;slots();return}
 if(s.confirm){if(gate(()=>{const y=(SAVE.picks[PC++]||0)===0;run(y?s.confirm.onYes:s.confirm.onNo)}))return;confirmBox(s.confirm);return}
 if(s.ending){if(gate(()=>{}))return;ending(s.ending);return}
 next();
}
document.addEventListener('keydown',e=>{
 if(['setup','slots','fact','confirm','end'].some(i=>$(i).style.display==='flex'))return;
 if(e.key===' '||e.key==='Enter'){e.preventDefault();const ov=['black','title','phone','notebook'].find(i=>$(i).style.display==='flex');if(ov)$(ov).click();else advance()}
 const b=$('choices').querySelectorAll('button');if(b.length&&/^[1-4]$/.test(e.key)&&b[e.key-1])b[e.key-1].click();
});
$('dlg').onclick=advance;

function choice(s){
 hideDlg();const c=$('choices');c.style.display='flex';
 c.innerHTML=(s.q?`<div class="q">${V(s.q)}</div>`:'')+s.choice.map((o,i)=>`<button><b>${i+1}</b>${V(o.t)}</button>`).join('');
 c.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{c.style.display='none';c.innerHTML='';beep(660,.06,'triangle',.05);SAVE.picks.push(i);PC=SAVE.picks.length;pickChoice(s,i)});
}
function pickChoice(s,i){const o=s.choice[i]||s.choice[0];if(o.log)S.log.push(V(o.log));if(o.fx)o.fx();run(o.then||[])}
function titleTheme(s){const m=s.title.match(/\d/);if(m&&+m[0]<=4)theme('ch'+m[0]);$('chap').textContent=s.title}
function showTitle(s){hideDlg();titleTheme(s);const o=$('title');o.querySelector('.n').textContent='';o.querySelector('h2').textContent=s.title.toUpperCase();o.style.display='flex';$('chap').textContent=s.title;o.onclick=()=>{o.style.display='none';next()}}
function showBlack(t){hideDlg();const o=$('black');o.querySelector('p').textContent=V(t);o.style.display='flex';o.classList.remove('on');setTimeout(()=>o.classList.add('on'),50);o.onclick=()=>{o.style.display='none';o.classList.remove('on');next()}}
function factHTML(k){return FACTS[k].map(f=>`<div class="fact"><span class="fi">!</span><p>${f.t}</p></div>`).join('')}
function showFact(k){hideDlg();const o=$('fact');o.innerHTML=`<div class="card factcard"><span class="ftag">ФАКТ</span><h3>Дали знаеше?</h3>${factHTML(k)}<div class="row" style="justify-content:flex-end;margin:6px 0 0"><button class="btn" id="fgo">Продолжи ▶</button></div></div>`;o.style.display='flex';$('fgo').onclick=()=>{o.style.display='none';next()};$('fgo').focus()}
function showPhone(ph){hideDlg();const o=$('phone');o.querySelector('.ph').innerHTML=`<div class="hd">${V(ph.title)||'21:47'}</div>`+V(ph.msgs).map((m,i)=>`<div class="msg ${m.c||''}" style="animation-delay:${i*.45}s">${m.f?`<small>${V(m.f)}</small>`:''}${V(m.t)}</div>`).join('');o.style.display='flex';beep(880,.08,'sine',.05);o.onclick=()=>{o.style.display='none';next()}}
function showNotebook(h){hideDlg();const o=$('notebook');o.querySelector('.nb').innerHTML=V(h);o.style.display='flex';o.onclick=()=>{o.style.display='none';next()}}
function confirmBox(c){hideDlg();const o=$('confirm');o.innerHTML=`<div class="card"><h3>${c.text}</h3><p>${c.sub||''}</p><div class="row"><button class="btn" id="cy">${c.yes}</button><button class="btn ghost" id="cn">${c.no}</button></div></div>`;o.style.display='flex';
 $('cy').onclick=()=>{o.style.display='none';SAVE.picks.push(0);PC=SAVE.picks.length;run(c.onYes)};$('cn').onclick=()=>{o.style.display='none';SAVE.picks.push(1);PC=SAVE.picks.length;run(c.onNo)}}

