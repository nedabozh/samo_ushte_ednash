/* characters.js — Ликови: пиксел спрајтови */
/* ================= ЛИКОВИ – пиксел спрајтови 32×48 (чиби, ретро) ================= */
const CH={
 stefan:{skin:'#f0bf96',hair:'#7a4424',eye:'#3c8a5a',style:'messy',outfit:'hoodie',c1:'#2f5fd0',c2:'#f2f2f2',pants:'#2b3350',shoe:'#f2f2f2'},
 maja:{skin:'#f6cfae',hair:'#5a2e1a',eye:'#2f7a4a',style:'long',outfit:'cardigan',c1:'#2e9a70',c2:'#f4efe6',pants:'#3a3550',shoe:'#f4f4f4',lip:'#d4707a',fem:1,earrings:1},
 tata:{skin:'#dca47c',hair:'#4a4644',eye:'#4a3626',style:'receding',outfit:'work',c1:'#6f8aa6',c2:'#dfe8f0',pants:'#3a3a44',shoe:'#3b2a22',stubble:1,age:1},
 mama:{skin:'#f0c29c',hair:'#3b2416',eye:'#5a3a20',style:'bob',outfit:'blouse',c1:'#7a5d9a',c2:'#f2e8f4',pants:'#4a3a56',shoe:'#5a2a3a',lip:'#c25a6a',fem:1,earrings:1,age:1,skirt:1},
 cashier:{skin:'#c68e68',hair:'#1a1a1a',eye:'#2a1a10',style:'buzz',outfit:'vest',c1:'#26262e',c2:'#a3243a',pants:'#1f1f26',shoe:'#111',stubble:1},
 man:{skin:'#d9a37b',hair:'#3d2618',eye:'#3a2a1a',style:'short',outfit:'leather',c1:'#4a3428',c2:'#e3ddd2',pants:'#2b2f45',shoe:'#4a3020',beard:1},
 principal:{skin:'#f2c9a6',hair:'#b4aea6',eye:'#4a6a8a',style:'bun',outfit:'blazer',c1:'#2f3d6e',c2:'#f6f3ee',pants:'#2f3d6e',shoe:'#222',lip:'#c0707a',fem:1,glasses:1,age:1,skirt:1}
};
const sh=(hex,a)=>{const n=parseInt(hex.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(a<0?v*(1+a):v+(255-v)*a)));return '#'+((1<<24)+(f(n>>16)<<16)+(f(n>>8&255)<<8)+f(n&255)).toString(16).slice(1)};
const OUT='#1b1226',SPR={};
function sprite(o,mood){
 const W=32,H=48,G=Array.from({length:H},()=>Array(W).fill(null));
 const px=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)G[y][x]=c};
 const rc=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(x+i,y+j,c)};
 const col=(x,y0,y1,c)=>{for(let y=y0;y<=y1;y++)px(x,y,c)};
 const sk=o.skin,skD=sh(sk,-.2),hr=o.hair,hrD=sh(hr,-.35),hrL=sh(hr,.3),c1=o.c1,c1D=sh(c1,-.32),c1L=sh(c1,.2),c2=o.c2,pa=o.pants,paD=sh(pa,-.35),shoe=o.shoe,lip=o.lip||sh(sk,-.35);
 /* коса позади */
 if(o.style==='long'){rc(5,8,22,26,hrD);rc(6,32,20,2,hrD)}
 if(o.style==='bob'){rc(5,8,22,17,hrD)}
 if(o.style==='bun'){rc(13,1,6,5,hr);rc(12,2,8,3,hr);px(14,2,sh(hr,.3));px(15,2,sh(hr,.3))}
 /* нозе / сукња / обувки */
 if(o.skirt){rc(10,38,12,4,pa);rc(10,41,12,1,paD);rc(12,42,3,3,sk);rc(17,42,3,3,skD)}
 else{rc(11,38,10,2,pa);rc(11,40,4,5,pa);rc(17,40,4,5,pa);col(14,40,44,paD);col(20,40,44,paD)}
 rc(10,45,5,2,shoe);rc(17,45,5,2,shoe);rc(10,46,5,1,sh(shoe,-.35));rc(17,46,5,1,sh(shoe,-.35));
 /* тело и раце */
 rc(9,27,14,2,c1);rc(10,26,12,12,c1);rc(20,27,2,11,c1D);rc(10,26,12,1,c1L);
 rc(7,28,3,8,sh(c1,-.1));rc(22,28,3,8,c1D);col(7,28,35,c1L);
 rc(7,36,3,2,sk);rc(22,36,3,2,skD);
 if(!o.skirt)rc(10,37,12,1,sh(pa,-.5));
 const ou=o.outfit;
 if(ou==='hoodie'){rc(10,25,12,2,c1D);col(14,28,31,c2);col(17,28,31,c2);rc(12,33,8,3,sh(c1,-.15));rc(12,33,8,1,c1D)}
 if(ou==='cardigan'){rc(14,26,4,11,c2);px(15,26,sk);px(16,26,sk);px(15,28,'#e8c86a');px(16,28,'#e8c86a');[29,32,35].forEach(y=>px(13,y,'#f5e6b0'))}
 if(ou==='work'){px(12,26,c2);px(13,27,c2);px(18,27,c2);px(19,26,c2);px(14,26,skD);px(17,26,skD);rc(15,26,2,1,skD);col(15,27,36,c1D);[29,32,35].forEach(y=>px(16,y,'#eee'));rc(18,29,3,2,sh(c1,-.15))}
 if(ou==='blouse'){rc(13,26,6,11,c2);px(15,26,sk);px(16,26,sk);px(15,27,sk);px(16,27,sk);col(18,27,36,sh(c2,-.15))}
 if(ou==='vest'){rc(10,27,4,10,c2);rc(18,27,4,10,sh(c2,-.25));rc(19,29,2,1,'#fff');px(14,26,skD);px(17,26,skD)}
 if(ou==='leather'){rc(14,26,4,11,c2);col(13,26,28,c1L);col(18,26,28,c1L);col(13,29,36,'#a9a9a9')}
 if(ou==='blazer'){rc(14,26,4,6,c2);px(15,32,c2);px(16,32,c2);col(13,26,30,c1L);col(18,26,30,c1L);px(16,34,'#ddd');px(11,28,'#f1c40f')}
 /* врат и глава */
 rc(14,23,4,3,skD);
 rc(8,6,16,17,sk);rc(7,8,18,13,sk);rc(9,5,14,1,sk);rc(9,23,14,1,sk);rc(11,24,10,1,sk);
 rc(22,8,2,14,skD);rc(21,22,2,2,skD);rc(19,24,2,1,skD);
 px(6,14,sk);px(6,15,sk);px(6,16,skD);px(25,14,skD);px(25,15,skD);px(25,16,skD);
 /* брада / небричење */
 if(o.stubble)for(let y=20;y<=23;y++)for(let x=9;x<=22;x++)if((x+y)%2===0&&G[y][x])px(x,y,sh(sk,-.28));
 if(o.beard){rc(8,19,16,5,hr);rc(11,24,10,1,hr);rc(9,18,2,1,hr);rc(21,18,2,1,hr);rc(13,19,6,1,hrD);px(10,21,hrL);px(20,21,hrL)}
 /* коса напред */
 const S=o.style;
 if(S==='messy'){rc(7,4,18,6,hr);rc(8,3,16,1,hr);px(10,2,hr);px(15,2,hr);px(16,1,hr);px(17,0,hr);px(20,2,hr);rc(7,10,5,1,hr);rc(13,10,5,1,hr);rc(19,10,6,1,hr);rc(7,11,3,1,hr);rc(14,11,3,1,hr);rc(22,11,3,1,hrD);rc(6,9,2,6,hr);rc(24,9,2,6,hrD);rc(10,5,4,1,hrL);px(9,6,hrL);px(18,4,hrL);rc(20,6,4,3,hrD)}
 if(S==='long'){rc(7,4,18,6,hr);rc(8,3,16,1,hr);rc(7,10,6,2,hr);rc(13,10,4,1,hr);rc(20,10,5,2,hr);rc(5,9,3,22,hr);rc(24,9,3,22,hrD);rc(11,5,5,1,hrL);px(10,6,hrL);col(6,12,28,hrL);rc(20,5,4,4,hrD)}
 if(S==='bob'){rc(7,4,18,6,hr);rc(8,3,16,1,hr);rc(7,10,8,2,hr);rc(15,10,3,1,hr);rc(21,10,4,2,hr);rc(5,9,3,15,hr);rc(24,9,3,15,hrD);rc(10,5,5,1,hrL);rc(5,23,3,1,hrD)}
 if(S==='bun'){rc(7,5,18,5,hr);rc(8,4,16,1,hr);rc(6,9,2,5,hr);rc(24,9,2,5,hrD);rc(10,5,6,1,hrL);rc(8,10,4,1,hr);rc(20,10,4,1,hr)}
 if(S==='short'){rc(7,4,18,6,hr);rc(8,3,16,1,hr);rc(7,10,4,1,hr);rc(12,10,8,1,hr);rc(21,10,4,1,hr);rc(6,9,2,6,hr);rc(24,9,2,6,hrD);rc(10,4,5,1,hrL)}
 if(S==='buzz'){rc(7,5,18,4,hr);rc(8,4,16,1,hr);rc(6,8,2,5,hr);rc(24,8,2,5,hrD);for(let x=8;x<24;x+=3)px(x,6,sh(hr,.25))}
 if(S==='receding'){rc(6,8,3,8,hr);rc(23,8,3,8,hrD);rc(10,5,12,2,hr);px(11,5,'#b9b4ae');px(15,6,'#b9b4ae');px(19,5,'#b9b4ae');px(7,10,'#b9b4ae');px(24,11,'#b9b4ae');px(8,12,'#b9b4ae')}
 /* лице */
 const browC=S==='receding'?sh(hr,-.2):hrD;
 if(mood==='sad'){px(10,12,browC);px(11,12,browC);px(12,11,browC);px(19,11,browC);px(20,12,browC);px(21,12,browC)}
 else if(mood==='grin'||mood==='smile'){rc(10,11,3,1,browC);rc(19,11,3,1,browC)}
 else{rc(10,12,3,1,browC);rc(19,12,3,1,browC)}
 const iris=o.eye,irisD=sh(o.eye,-.45);
 const eye=(x,flip)=>{
  if(mood==='grin'){px(x,15,OUT);px(x+1,14,OUT);px(x+2,15,OUT);return}
  if(mood==='tired'){rc(x,15,3,1,OUT);rc(x,16,3,1,iris);px(x+1,16,'#111');rc(x,17,3,1,skD);return}
  rc(x,14,3,1,OUT);rc(x,15,3,2,iris);px(flip?x+2:x,15,'#fff');px(x+1,16,'#111');px(flip?x:x+2,16,irisD);
  if(o.fem)px(flip?x+3:x-1,14,OUT);
  if(mood==='sad')rc(x,17,3,1,skD);
 };
 eye(10,0);eye(19,1);
 if(o.glasses){const g='#2a2a2a';[9,18].forEach(x=>{rc(x,13,5,1,g);rc(x,17,5,1,g);col(x,13,17,g);col(x+4,13,17,g)});rc(14,14,4,1,g);rc(7,14,2,1,g);rc(23,14,2,1,g)}
 px(16,18,skD);
 if(o.fem||mood==='smile'||mood==='grin'){rc(9,18,2,1,'#f09a92');rc(21,18,2,1,'#e08a84')}
 if(o.age){px(12,19,skD);px(19,19,skD)}
 const m=sh(lip,-.15);
 if(mood==='smile'){px(14,19,m);rc(15,20,2,1,m);px(17,19,m)}
 else if(mood==='grin'){rc(14,19,4,2,'#5a1e2a');rc(15,19,2,1,'#fff')}
 else if(mood==='sad'){px(14,21,m);rc(15,20,2,1,m);px(17,21,m)}
 else rc(15,20,2,1,m);
 if(o.earrings){px(6,17,'#f1c40f');px(25,17,'#f1c40f')}
 /* контура */
 const R=G.map(r=>r.slice());
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!G[y][x]&&((G[y-1]||[])[x]||(G[y+1]||[])[x]||G[y][x-1]||G[y][x+1]))R[y][x]=OUT;
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(R[y][x]){cx.fillStyle=R[y][x];cx.fillRect(x,y,1,1)}
 return cv.toDataURL();
}
function spr(id,mood){const k=id+':'+mood;return SPR[k]||(SPR[k]=sprite(CH[id],mood))}
function showChars(list){
 const box=$('chars');const n=list.length;
 LAST=list;const ph=DEV==='phone';
 const pos=n===1?[ph?50:62]:n===2?(ph?[27,73]:[30,70]):(ph?[17,50,83]:[22,50,78]);
 CUR=list.map((k,i)=>{let id=k.split(':')[0];if(id==='parent')id=S.parent;return{id,pos:pos[i]}});
 box.innerHTML=list.map((k,i)=>{let [id,mood]=k.split(':');if(id==='parent')id=S.parent;return `<div class="ch" style="left:${pos[i]}%;animation-delay:${i*.35}s"><img src="${spr(id,mood||'flat')}" alt=""></div>`}).join('');
}

