/* audio.js — Звук (WebAudio) */
/* ================= ЗВУК (WebAudio) ================= */
let AC=null,muted=false;
function beep(f,d=.08,type='square',vol=.05,delay=0){if(muted)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.value=f;gn.gain.value=vol;o.connect(gn);gn.connect(AC.destination);const t=AC.currentTime+delay;o.start(t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.stop(t+d+.02)}catch(e){}}
const coin=()=>[988,1319,1568,2093].forEach((f,i)=>beep(f,.12,'square',.05,i*.08));
const thud=()=>beep(110,.3,'sine',.12);
$('mute').onclick=e=>{e.stopPropagation();muted=!muted;$('mute').textContent=muted?'🔇':'🔊'};

