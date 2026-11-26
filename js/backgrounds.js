/* backgrounds.js — Позадини (SVG сцени) */
/* ================= ПОЗАДИНИ (SVG сцени 1600×900) ================= */
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,rx,ry,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
const PL=(pts,f,e='')=>`<polygon points="${pts}" fill="${f}" ${e}/>`;
const TX=(x,y,t,sz,f,e='')=>`<text x="${x}" y="${y}" ${/font-family/.test(e)?'':'font-family="Rubik,sans-serif"'} font-size="${sz}" fill="${f}" ${e}>${t}</text>`;
const LG=(id,stops,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const RG=(id,c,o=1)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const GLOW=`<filter id="nf" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="soft"><feGaussianBlur stdDeviation="14"/></filter>`;
const SV=(inner,defs='')=>`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%" xmlns="http://www.w3.org/2000/svg"><defs>${GLOW}${defs}</defs>${inner}</svg>`;
const tree=(x,y,s,c1,c2)=>R(x-9*s,y-120*s,18*s,120*s,'#6b4a30')+C(x,y-170*s,70*s,c1)+C(x-50*s,y-130*s,52*s,c2)+C(x+52*s,y-135*s,55*s,c2)+C(x+10*s,y-215*s,48*s,c1)+C(x-20*s,y-190*s,30*s,'#fff','opacity=".08"');
const clouds=()=>[[220,140,1],[760,90,.8],[1240,170,1.1]].map(([x,y,s])=>`<g opacity=".85" fill="#fff">${E(x,y,90*s,30*s,'#fff')+C(x-30*s,y-18*s,36*s,'#fff')+C(x+26*s,y-24*s,44*s,'#fff')}</g>`).join('');
const winGrid=(x,y,cols,rows,w,h,gx,gy,seed,eve)=>rep(rows,r=>rep(cols,c=>{const lit=eve&&rnd(seed+r*7+c)<.55;return R(x+c*(w+gx),y+r*(h+gy),w,h,lit?'#ffd98a':(eve?'#2a2d4f':'#9cc6e6'),lit?'opacity=".95"':'')+R(x+c*(w+gx),y+r*(h+gy)+h-6,w,6,'rgba(0,0,0,.15)')}));

/* --- улица со кладилницата --- */
function street(eve){
 const sky=eve?['#1d2154','#6b3a77','#f2896a']:['#6fbaff','#b9e0ff','#ffeacc'];
 let s=R(0,0,1600,900,'url(#sk)');
 s+=eve?C(1250,560,120,'#ffb36b','opacity=".55" filter="url(#soft)"')+rep(30,i=>C(rnd(i)*1600,rnd(i+50)*260,1.6,'#fff','opacity=".7"')):clouds();
 s+=rep(16,i=>{const w=70+rnd(i)*70,h=140+rnd(i+9)*200;return R(i*104-30,580-h,w,h,eve?'#35295a':'#a7bfd6')});
 const B=[[-20,300,420,'#c98f6a'],[280,340,380,'#7e8fa8'],[620,440,330,'#5c4a73'],[1060,300,460,'#b9a27a'],[1360,280,400,'#8a9aa0']];
 B.forEach(([x,w,h,c],i)=>{s+=R(x,700-h,w,h,c)+R(x,700-h,w,14,'rgba(0,0,0,.18)')+R(x+w-24,700-h,24,h,'rgba(0,0,0,.12)');
  if(i!==2)s+=winGrid(x+26,700-h+40,Math.floor((w-40)/64),Math.floor((h-200)/80),42,52,22,28,i*31,eve)});
 // пицерија (лево до кладилницата)
 s+=R(300,560,300,140,'#3b2a22')+rep(8,i=>PL(`${300+i*37.5},540 ${337.5+i*37.5},540 ${337.5+i*37.5},590 ${300+i*37.5},590`,i%2?'#fff':'#d43b3b'))+R(320,600,260,90,eve?'#ffcf8a':'#e9d9b8','opacity=".85"')+R(330,496,240,40,'#2b1a12','rx="6"')+TX(450,526,'ПИЦЕРИЈА',26,'#ffd98a','text-anchor="middle" font-weight="800"');
 // кладилница
 s+=R(640,410,400,200,'#3d2f52')+winGrid(660,420,5,1,60,70,18,0,77,eve)+R(630,600,420,100,'#150c22')+R(660,615,250,75,'#2a1440')+R(660,615,250,75,'url(#neonGlass)')+R(930,615,90,85,'#0d0716')+C(1000,660,4,'#caa');
 s+=`<g filter="url(#nf)">${R(680,530,320,60,'none','stroke="#ff4fa3" stroke-width="5" rx="12"')}${TX(840,570,CFG.shop,26,'#ffd0ea','text-anchor="middle" font-weight="800" textLength="290" lengthAdjust="spacingAndGlyphs"')}</g>`;
 s+=`<g filter="url(#nf)">${C(700,650,10,'#3ee6ff')+C(760,640,10,'#ffd84f')+C(820,655,10,'#ff4fa3')}</g>`+TX(940,640,'18+',22,'#ff8a8a','font-weight="800"');
 if(eve)s+=E(840,700,260,40,'url(#pink)');
 // тротоар, улица
 s+=R(0,700,1600,70,'#b8b4ae')+rep(17,i=>R(i*100,700,2,70,'rgba(0,0,0,.12)'))+R(0,768,1600,10,'#8e8a85')+R(0,778,1600,122,eve?'#3a3a48':'#5b5b63')+rep(9,i=>R(i*200+40,836,110,10,'#e8e8e8','opacity=".8"'));
 s+=tree(150,720,1,'#4f9a5a','#3f8a4c');
 s+=R(1300,430,10,290,'#2c2c34')+R(1270,420,60,14,'#2c2c34','rx="6"')+(eve?E(1300,440,70,50,'url(#lamp)')+C(1300,436,8,'#ffe9a8'):'');
 return SV(s,LG('sk',sky)+LG('neonGlass',['rgba(255,79,163,.35)','rgba(62,230,255,.2)'],0)+RG('pink','#ff4fa3',.5)+RG('lamp','#ffd98a',.7));
}

/* --- училиште однадвор --- */
function school(warm){
 const sky=warm?['#ff9f7a','#ffcf9e','#ffe9c8']:['#78c2ff','#bfe5ff','#f2faff'];
 let s=R(0,0,1600,900,'url(#sk)')+(warm?C(1400,300,90,'#fff1c4','opacity=".8"'):clouds());
 s+=tree(110,690,1.1,'#5aa863','#4a9254')+tree(1500,690,1.15,'#5aa863','#4a9254');
 s+=R(200,250,1200,450,'#e9d3ae')+R(190,230,1220,30,'#b5523d')+R(200,260,1200,12,'rgba(0,0,0,.1)');
 s+=rep(3,r=>rep(12,c=>{if(c>4&&c<7&&r>0)return'';const x=240+c*96,y=300+r*120;return R(x,y,62,78,'#fff')+R(x+5,y+5,52,68,warm?'#f3b79a':'#8fc3e8')+R(x+30,y+5,3,68,'#fff')+R(x-4,y+78,70,8,'#d8c09a')}));
 s+=R(700,420,200,280,'#cdb48c')+PL('680,420 920,420 800,370','#b5523d')+R(740,520,120,180,'#6b4a30')+R(798,520,4,180,'#4a3220')+rep(4,i=>R(705+i*60,430,14,270,'#f2e4c8'));
 s+=R(660,388,280,40,'#2d4a7a','rx="6"')+TX(800,416,'СРЕДНО УЧИЛИШТЕ',24,'#fff','text-anchor="middle" font-weight="700"');
 s+=rep(4,i=>R(680-i*20,700+i*12,240+i*40,12,i%2?'#bdb6aa':'#cfc8bb'));
 s+=R(0,700,1600,200,'#c9c3b8')+R(0,700,1600,6,'rgba(0,0,0,.1)')+rep(40,i=>R(i*40,640,4,60,'#6b6f78'))+R(0,640,640,4,'#6b6f78')+R(960,640,640,4,'#6b6f78');
 if(warm)s+=PL('0,900 1600,900 1600,760 0,860','rgba(80,40,60,.18)');
 s+=R(1080,690,140,10,'#555')+rep(5,i=>`<circle cx="${1100+i*26}" cy="680" r="18" fill="none" stroke="#666" stroke-width="3"/>`);
 return SV(s,LG('sk',sky));
}

/* --- училница (сончева, топла) --- */
function classroom(dim){
 let s=R(0,0,1600,900,'#f4e3c3');
 s+=PL('0,0 1600,0 1460,96 140,96','#f6e1bd')+rep(9,i=>`<line x1="${i*200}" y1="0" x2="${140+i*165}" y2="96" stroke="#d9944f" stroke-width="5" opacity=".7"/>`)+R(140,92,1320,8,'#d9944f')+E(800,40,60,14,'#fff8e0');
 s+=R(140,96,1320,510,'#f6e6c6')+R(140,390,1320,216,'#7fb8a6')+R(140,384,1320,10,'#5d9584');
 s+=PL('0,0 140,96 140,606 0,790','#f1dcb6')+PL('0,560 140,390 140,606 0,790','#73ab99')+PL('1600,0 1460,96 1460,606 1600,790','#efd8b0')+PL('1600,560 1460,390 1460,606 1600,790','#6aa290');
 // прозорци на задниот ѕид
 const win=(x)=>R(x,140,210,230,'#fbf7ee')+R(x+12,152,186,206,dim?'#4a5a8a':'url(#sun)')+R(x+102,152,6,206,'#fbf7ee')+R(x+12,250,186,6,'#fbf7ee')+R(x+12,200,186,4,'#fbf7ee')+R(x-8,370,226,12,'#efe6d4');
 s+=win(300)+win(600)+win(900);
 s+=PL('22,150 118,170 118,420 22,470','#fbf7ee')+PL('34,166 106,182 106,408 34,452',dim?'#4a5a8a':'url(#sun)')+PL('66,174 74,176 74,428 66,432','#fbf7ee');
 // радијатор, ормар, табла, огласна табла, часовник
 s+=R(640,440,130,120,'#f3f0ea')+rep(9,i=>R(648+i*14,446,8,108,'#d9d4ca'));
 s+=R(170,430,100,160,'#e08a3c')+R(180,440,80,40,'#f2b06a')+R(170,420,100,12,'#c96f28');
 s+=R(1180,150,250,190,'#5a3a22')+R(1190,160,230,170,'#2f6b5a')+TX(1205,215,'x² + 5x − 6 = 0',24,'#eef6ee','font-family="Comic Sans MS,cursive"')+TX(1205,260,'x₁ = 1,  x₂ = −6',22,'#eef6ee','font-family="Comic Sans MS,cursive" opacity=".8"')+R(1190,330,230,8,'#8a6a46');
 s+=PL('1478,150 1580,120 1580,420 1478,400','#e8743c')+PL('1490,180 1530,170 1530,230 1490,236','#fff3c4')+PL('1540,200 1570,192 1570,260 1540,266','#fbe08a')+PL('1496,300 1560,290 1560,340 1496,350','#fff');
 s+=R(950,420,180,30,'#e08a3c')+R(960,394,30,26,'#4f8fc0')+R(995,400,24,20,'#e04f4f')+C(1080,400,22,'#6fb0d8')+R(1077,420,6,10,'#555');
 s+=C(800,120,0,'#000');
 // под со штици и сончеви дамки
 s+=PL('0,790 140,606 1460,606 1600,790 1600,900 0,900','url(#wood)')+rep(14,i=>`<line x1="${140+i*101.5}" y1="606" x2="${-500+i*200}" y2="900" stroke="#a8693a" stroke-width="3" opacity=".45"/>`)+rep(5,i=>R(0,640+i*55,1600,2,'#a8693a','opacity=".25"'));
 if(!dim){s+=[300,600,900].map(x=>PL(`${x+20},620 ${x+190},620 ${x+330},760 ${x+110},760`,'#ffe7a6','opacity=".55"')).join('')+[300,600,900].map(x=>PL(`${x+12},152 ${x+198},152 ${x+330},760 ${x+110},760`,'#fff2c4','opacity=".14"')).join('')+PL('34,166 106,182 380,780 120,860','#fff2c4','opacity=".12"');}
 // клупи со портокалови столчиња
 const desk=(x,y,k)=>{const w=300*k;return R(x+w*.3,y-66*k,w*.4,48*k,'#e5733a','rx="'+8*k+'"')+R(x+w*.32,y-20*k,6*k,24*k,'#6d7f8f')+R(x+w*.66,y-20*k,6*k,24*k,'#6d7f8f')+
  PL(`${x},${y} ${x+w},${y} ${x+w+22*k},${y+28*k} ${x-22*k},${y+28*k}`,'#ebe7df')+R(x-22*k,y+28*k,w+44*k,12*k,'#d08a4c')+R(x-8*k,y+40*k,12*k,120*k,'#6d7f8f')+R(x+w-4*k,y+40*k,12*k,120*k,'#6d7f8f')+R(x+w*.25,y+60*k,w*.5,10*k,'#e5733a','opacity=".9"')};
 s+=desk(300,628,.55)+desk(560,628,.55)+desk(870,628,.55)+desk(1130,628,.55)+desk(150,690,.8)+desk(1150,690,.8)+desk(-80,790,1.15)+desk(1300,790,1.15);
 s+=R(0,0,1600,900,'url(#glow)');
 if(dim)s+=R(0,0,1600,900,'#1b2a55','opacity=".45"');
 return SV(s,LG('sun',['#fff6d6','#ffe3a0'])+LG('wood',['#d99b5e','#b8743e'])+`<radialGradient id="glow" cx=".45" cy=".55" r=".8"><stop offset="0" stop-color="#ffcf80" stop-opacity=".15"/><stop offset="1" stop-color="#7a3a10" stop-opacity=".18"/></radialGradient>`);
}

/* --- училишен ходник (перспектива) --- */
function hallway(){
 const vx=800,vy=430,lx=560,rx=1040,ty=300,by=570;
 let s=PL(`0,0 1600,0 ${rx},${ty} ${lx},${ty}`,'#ece8df')+PL(`0,900 1600,900 ${rx},${by} ${lx},${by}`,'#c8c0b0')+PL(`0,0 ${lx},${ty} ${lx},${by} 0,900`,'#e2dccf')+PL(`1600,0 ${rx},${ty} ${rx},${by} 1600,900`,'#dad3c4');
 s+=R(lx,ty,rx-lx,by-ty,'#f3efe6')+R(740,370,120,200,'#7a5a3a')+R(620,350,90,90,'#bfe2ff')+R(890,350,90,90,'#bfe2ff');
 const wallY=(x,top)=>top?ty*(x/lx):900-(900-by)*(x/lx);
 let xs=[0];for(let i=1;i<10;i++)xs.push(lx*(1-Math.pow(.78,i)));
 for(let i=0;i<9;i++){const a=xs[i],b=xs[i+1];const t1=wallY(a,1),b1=wallY(a,0),t2=wallY(b,1),b2=wallY(b,0);const h1=b1-t1,h2=b2-t2;
  const col=i%2?'#3f7db5':'#356fa3';
  s+=PL(`${a},${t1+h1*.28} ${b},${t2+h2*.28} ${b},${t2+h2*.86} ${a},${t1+h1*.86}`,col)+PL(`${1600-a},${t1+h1*.28} ${1600-b},${t2+h2*.28} ${1600-b},${t2+h2*.86} ${1600-a},${t1+h1*.86}`,col);
  s+=`<line x1="${a+(b-a)*.75}" y1="${t1+h1*.5}" x2="${a+(b-a)*.75}" y2="${t1+h1*.58}" stroke="#ccd" stroke-width="${Math.max(1,6*(1-i/9))}"/>`;}
 s+=rep(12,i=>{const x=-400+i*200;return`<line x1="${x}" y1="900" x2="${vx+(x-vx)*.3}" y2="${by}" stroke="rgba(0,0,0,.08)" stroke-width="3"/>`});
 s+=rep(5,i=>{const k=Math.pow(.7,i),w=320*k,y=ty*(1-k)+0*k+40*k;return R(vx-w/2,y-4,w,14*k+3,'#fffbe8','rx="4"')+E(vx,y+20*k,w*.7,40*k,'url(#lt)')});
 s+=PL('140,180 400,250 400,420 140,420','#c79b5e')+PL('160,200 380,262 380,400 160,400','#e8d2a4')+R(180,240,60,50,'#fff')+R(260,270,70,40,'#ffd6d6')+R(200,320,100,40,'#d6ecff');
 return SV(s,RG('lt','#fff8d8',.5));
}

/* --- кладилница / казино (топол стил) --- */
function shop(){
 let s=R(0,0,1600,900,'#3d0b16');
 s+=rep(40,i=>R(i*40,110,20,470,'#5c1222')+R(i*40+19,110,2,470,'#c9963a','opacity=".35"'));
 s+=R(0,0,1600,112,'#170408')+rep(9,i=>R(i*190-20,0,150,104,'#22070c'))+R(0,104,1600,10,'#c9963a');
 s+=rep(7,i=>{const x=90+i*240;return E(x,250,90,110,'url(#warm)')+PL(`${x-26},230 ${x+26},230 ${x+34},262 ${x-34},262`,'#f6e2b8')+R(x-3,262,6,22,'#c9963a')});
 s+=R(0,560,1600,90,'#2a0e08')+R(0,556,1600,8,'#c9963a')+rep(16,i=>R(i*100+10,574,80,56,'#351309','stroke="#4a1e0e" stroke-width="3"'));
 // маркиза со сијалици
 s+=R(540,24,520,120,'#f3e2c0','stroke="#b3122a" stroke-width="12"')+rep(22,i=>C(552+i*23.5,30,5,'#ffe27a','filter="url(#nf)"')+C(552+i*23.5,138,5,'#ffe27a','filter="url(#nf)"'))+TX(800,102,CFG.shop,46,'#b3122a','text-anchor="middle" font-weight="800" textLength="460" lengthAdjust="spacingAndGlyphs"');
 // висечки дијаманти
 [[220,170,'7'],[1260,150,'777'],[1470,250,'BAR']].forEach(([x,y,t])=>s+=`<line x1="${x}" y1="0" x2="${x}" y2="${y-70}" stroke="#c9963a" stroke-width="3"/><g transform="translate(${x} ${y}) rotate(45)">${R(-55,-55,110,110,'#f6e9cc','stroke="#b3122a" stroke-width="10"')}</g>`+TX(x,y+14,t,t.length>1?30:52,'#b3122a','text-anchor="middle" font-weight="800"'));
 // ТВ со коефициенти
 s+=R(1180,300,380,210,'#0a0a10','stroke="#c9963a" stroke-width="6"')+R(1194,314,352,182,'#06263a')+TX(1210,346,'КОЕФИЦИЕНТИ',22,'#3ee6ff','font-weight="700"')+[['ВАРДАР','2.40'],['МАН. ЈУН.','1.85'],['БАРСЕЛОНА','1.55'],['РАБОТНИЧКИ','2.10']].map(([a,b],i)=>R(1204,360+i*32,332,26,i%2?'#0b3350':'#0d3c5c')+TX(1214,380+i*32,a,18,'#d9f6ff')+TX(1526,380+i*32,b,19,i?'#9ff':'#ffd84f','text-anchor="end" font-weight="700"')).join('');
 // слот машини (перспектива: големи лево → мали десно)
 const machine=(x,k)=>{const w=250*k,h=560*k,yb=770,t=yb-h;const U=v=>v*k;
  return E(x+w/2,t+h*.45,w*.9,h*.6,'url(#mglow)')+
  `<path d="M${x} ${yb}L${x} ${t+U(70)}Q${x} ${t} ${x+w/2} ${t}Q${x+w} ${t} ${x+w} ${t+U(70)}L${x+w} ${yb}Z" fill="#17121c" stroke="#d9a441" stroke-width="${U(6)}"/>`+
  R(x+U(20),t+U(34),w-U(40),U(92),'url(#chk)','stroke="#0c4a50" stroke-width="'+U(4)+'"')+TX(x+w/2,t+U(104),'77',U(66),'#e0262f','text-anchor="middle" font-weight="800" font-style="italic" stroke="#fff3c4" stroke-width="'+U(3)+'"')+
  R(x+U(14),t+U(134),w-U(28),U(26),'#f6c94a')+rep(8,i=>C(x+U(30)+i*(w-U(60))/7,t+U(147),U(5),'#fff6c8'))+
  R(x+U(8),t+U(172),U(18),U(126),'#d1202b')+R(x+w-U(26),t+U(172),U(18),U(126),'#d1202b')+
  R(x+U(32),t+U(170),w-U(64),U(130),'#fbf6ea','stroke="#d9a441" stroke-width="'+U(5)+'"')+rep(3,i=>{const cw=(w-U(64))/3;return R(x+U(32)+i*cw,t+U(170),2,U(130),'#bbb')+TX(x+U(32)+cw*(i+.5),t+U(262),'7',U(78),'#d1202b','text-anchor="middle" font-weight="800"')})+
  R(x+U(20),t+U(316),w-U(40),U(110),'url(#chk)','stroke="#0c4a50" stroke-width="'+U(4)+'"')+TX(x+w/2,t+U(392),'JACKPOT',U(34),'#e0262f','text-anchor="middle" font-weight="800" font-style="italic"')+
  R(x,t+U(440),w,h-U(440),'#0e0b12')+R(x,t+U(440),w,U(8),'#d9a441')+R(x+w/2-U(40),t+U(470),U(80),U(30),'#2a2230','rx="'+U(4)+'"')+
  R(x+U(10),t+U(80),U(6),h-U(140),'#fff','opacity=".12"');};
 [40,255,470,685,900].forEach(x=>s+=machine(x,.74));
 // теписон
 s+=R(0,650,1600,250,'url(#carpet)')+PL('0,650 1600,650 1600,700 0,760','#000','opacity=".25"');
 // столчиња од црвен кадифе
 [[132,.85],[562,.85],[992,.85]].forEach(([x,k])=>s+=E(x,872-(1-k)*120,70*k,14*k,'#000','opacity=".4"')+R(x-6*k,770-(1-k)*120,12*k,100*k,'#c9c9cf')+E(x,770-(1-k)*120,80*k,26*k,'#8e1424')+E(x,762-(1-k)*120,74*k,18*k,'#b32035')+E(x-20*k,758-(1-k)*120,30*k,6*k,'#e5576a','opacity=".6"')+R(x-50*k,690-(1-k)*120,100*k,60*k,'#8e1424','rx="'+20*k+'"')+R(x-40*k,698-(1-k)*120,80*k,10*k,'#c23a4c','rx="5"'));
 // шанк на касата (десно)
 s+=R(1180,600,420,170,'#4a1e0e')+R(1180,594,420,16,'#c9963a')+rep(5,i=>R(1200+i*80,630,60,120,'#3a1509','stroke="#5a2a14" stroke-width="3"'));
 s+=R(0,0,1600,900,'url(#vig)');
 return SV(s,RG('warm','#ffcf7a',.55)+RG('mglow','#ff9d3a',.28)+`<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>`+
  `<pattern id="chk" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#26b3b0"/><rect width="12" height="12" fill="#7fe0d6"/><rect x="12" y="12" width="12" height="12" fill="#7fe0d6"/></pattern>`+
  `<pattern id="carpet" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#4a0d18"/><path d="M45 8L82 45L45 82L8 45Z" fill="none" stroke="#c9963a" stroke-width="3" opacity=".6"/><circle cx="45" cy="45" r="9" fill="#7a1a2a"/><circle cx="0" cy="0" r="6" fill="#c9963a" opacity=".5"/><circle cx="90" cy="90" r="6" fill="#c9963a" opacity=".5"/></pattern>`);
}

/* --- соба на МС (пријатна, аниме-стил) --- */
function bedroom(v){
 const night=v==='night'||v==='mess';
 const sky={night:['#0c1430','#283a70'],mess:['#0c1430','#283a70'],dawn:['#5a3f88','#ff9a6b','#ffd890'],morning:['#a8dcff','#eef9ff'],grey:['#a3a8b0','#d2d5da']}[v];
 const mess=v==='mess'||v==='dawn'||v==='grey';
 let s=R(0,0,1600,900,'#f8d9b2');
 s+=PL('0,0 270,70 270,700 0,900','#f2a965')+R(270,70,1100,630,'#f8dcb6')+PL('1600,0 1370,70 1370,700 1600,900','#efc89a')+R(270,64,1100,10,'#e9b884')+R(270,690,1100,12,'#e8c79c');
 // прозорец со поглед
 s+=R(560,120,500,350,'#f4f1ea')+R(578,138,464,314,'url(#sky)');
 if(night)s+=C(980,190,26,'#fff8d8')+C(990,184,24,'#283a70')+rep(16,i=>C(590+rnd(i)*440,150+rnd(i+30)*150,2,'#fff','opacity=".85"'));
 else if(v!=='grey')s+=E(700,200,60,16,'#fff','opacity=".8"')+E(900,170,50,12,'#fff','opacity=".7"');
 s+=PL('578,452 1042,452 1042,370 940,350 800,372 690,350 578,376',night?'#2a2440':'#c9784e')+rep(10,i=>`<line x1="${590+i*46}" y1="${372}" x2="${590+i*46}" y2="452" stroke="${night?'#1c1830':'#a35d3a'}" stroke-width="3"/>`)+E(640,360,40,30,night?'#1d3324':'#6fa96a');
 s+=R(870,190,6,262,night?'#111':'#555')+R(846,206,54,5,night?'#111':'#555')+`<path d="M578 230Q720 260 873 208Q960 240 1042 222" stroke="${night?'#111':'#555'}" stroke-width="2" fill="none"/>`;
 s+=R(800,138,10,314,'#f4f1ea')+R(578,290,464,8,'#f4f1ea');
 s+=R(520,104,580,8,'#9a7a5a')+PL('530,110 640,110 620,480 520,480','#9cc4dc')+PL('990,110 1090,110 1100,480 1000,480','#8db6cf')+rep(4,i=>`<line x1="${545+i*22}" y1="112" x2="${540+i*22}" y2="478" stroke="#7aa6c0" stroke-width="3"/>`)+rep(4,i=>`<line x1="${1010+i*22}" y1="112" x2="${1015+i*22}" y2="478" stroke="#6f9ab4" stroke-width="3"/>`);
 // ниска полица под прозорецот
 s+=R(500,470,620,150,'#ecd2a8')+R(500,464,620,12,'#f3dfbf')+R(520,500,180,100,'#d8b88a')+R(720,500,180,100,'#d8b88a')+R(920,500,180,100,'#d8b88a')+rep(7,i=>R(530+i*22,510+(i%3)*6,18,88-(i%3)*6,['#c0392b','#2e86c1','#f1c40f','#27ae60','#8e44ad','#e67e22','#16a085'][i]))+rep(5,i=>R(930+i*30,540,24,58,['#e5733a','#5aa3c9','#f6c94a','#7fb88a','#c25a6a'][i]));
 s+=R(560,410,40,56,'#5a6f8a','rx="6"')+R(568,396,24,16,'#3d4a5a')+R(640,430,50,36,'#c96f3a','rx="4"')+C(665,412,22,'#5aa863')+C(900,426,36,'#fbf8f0')+(night?E(900,426,90,80,'url(#lampw)'):'')+R(960,440,40,26,'#e9a03a','rx="6"');
 // лево: полица со корпи и касетофон
 s+=R(20,420,230,400,'#e7c493')+R(20,410,230,14,'#f0d3a6')+rep(3,i=>R(36,440+i*125,198,108,'#d8a96c')+rep(6,k=>R(40+k*32,450+i*125,4,90,'#c48f52','opacity=".6"')))+R(40,340,190,72,'#3b3f48','rx="14"')+C(90,376,24,'#22252c')+C(180,376,24,'#22252c')+C(90,376,10,'#6a6f7a')+C(180,376,10,'#6a6f7a');
 s+=R(120,150,90,90,'#f4ecdd','stroke="#c98a4a" stroke-width="6"')+`<line x1="165" y1="195" x2="165" y2="168" stroke="#333" stroke-width="5"/><line x1="165" y1="195" x2="186" y2="200" stroke="#333" stroke-width="4"/>`+R(160,60,8,40,'#5a8a4a')+PL('140,40 168,100 150,30','#6fa96a')+PL('190,30 168,100 200,50','#5a9a5a');
 // постер
 s+=R(1130,150,170,220,'#2f6d3c','stroke="#f4f1ea" stroke-width="8"')+C(1215,260,26,'none','stroke="#fff" stroke-width="3"')+R(1138,258,154,3,'#fff');
 // кревет
 s+=R(300,580,720,60,'#f4f1ea')+R(300,560,40,240,'#f4f1ea')+R(320,640,700,40,'#e9e1d4')+PL('380,600 1020,600 1040,720 360,760','#e2635a')+PL('360,760 1040,720 1040,770 360,810','#b9463f')+`<path d="M520 610Q560 680 520 750M760 610Q800 670 780 740" stroke="#c44c45" stroke-width="5" fill="none"/>`+E(400,575,80,34,'#fbf6f0')+E(392,566,56,14,'#fff','opacity=".8"')+R(380,800,60,50,'#d8b88a')+R(900,790,80,50,'#d8b88a');
 // десно: растение, бироа, ламба, стол
 s+=R(1120,540,120,120,'#f4f1ea')+R(1140,500,80,48,'#f4f1ea','rx="6"')+C(1180,470,40,'#5aa863')+C(1150,450,26,'#6fb87a')+C(1210,446,28,'#4f9a5a');
 s+=R(1330,560,270,24,'#3e4660')+R(1350,584,230,200,'#353c52')+R(1370,604,90,70,'#2c3245','stroke="#4a5270" stroke-width="3"')+R(1470,604,90,70,'#2c3245','stroke="#4a5270" stroke-width="3"')+R(1500,480,6,80,'#555')+PL('1480,480 1530,470 1540,490 1490,498','#d9d4c8')+E(1520,520,90,70,night?'url(#lampw)':'url(#none)');
 s+=R(1300,640,40,180,'#2a2e3c','rx="8"')+R(1240,700,120,24,'#2a2e3c','rx="8"');
 s+=R(1180,760,60,70,'#e9e6df')+R(1180,760,60,8,'#cfcac0');
 // под
 s+=PL('0,900 270,700 1370,700 1600,900','#e6b47a')+rep(8,i=>`<line x1="${270+i*157}" y1="700" x2="${-200+i*290}" y2="900" stroke="#c9935a" stroke-width="2" opacity=".5"/>`);
 if(mess)s+=rep(7,i=>`<g transform="translate(${450+rnd(i)*700},${800+rnd(i+3)*80}) rotate(${rnd(i+7)*80-40})">${R(-24,-15,48,30,'#f6f2e6')+R(-18,-7,30,3,'#99a')+R(-18,1,22,3,'#99a')}</g>`)+R(1080,790,30,52,'#d63031','rx="8"')+R(1120,808,30,52,'#2d98da','rx="8" transform="rotate(70 1135 834)"')+E(260,850,130,30,'#6c5ce7')+E(240,836,80,20,'#8a7cf0')+R(620,602,60,8,'#fff','transform="rotate(-6 650 606)"');
 // осветлување по варијанта
 if(night)s+=R(0,0,1600,900,'#0f1a4a','opacity=".62"')+E(1520,520,160,140,'url(#lampw)')+E(900,430,120,100,'url(#lampw)');
 if(v==='dawn')s+=R(0,0,1600,900,'url(#dawn)');
 if(v==='morning')s+=PL('578,138 1042,138 1300,900 300,900','#fff4c8','opacity=".16"');
 if(v==='grey')s+=R(0,0,1600,900,'#6b707a','opacity=".38"');
 return SV(s,LG('sky',sky)+RG('lampw','#ffcf7a',.55)+RG('none','#000',0)+`<linearGradient id="dawn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff8a4f" stop-opacity=".25"/><stop offset="1" stop-color="#3a2a6a" stop-opacity=".35"/></linearGradient>`);
}

/* --- кујна (бели плакари, нежно розово светло) --- */
function kitchen(morning){
 let s=R(0,0,1600,900,'#ecd7cf');
 s+=R(0,0,1600,270,'#f7f0ed')+rep(10,i=>R(i*160+4,10,152,250,'#fbf6f3','stroke="#e2d6d0" stroke-width="3"')+R(i*160+(i%2?20:132),120,6,50,'#8a7f80'))+R(0,262,1600,10,'#e4d6cf')+R(0,272,1600,30,'#dcc4ba','opacity=".6"');
 s+=R(0,272,1600,200,'url(#back)');
 s+=R(780,300,230,150,'#f7f0ed')+R(792,312,206,126,'url(#sky)')+R(893,312,6,126,'#f7f0ed')+(morning?'':C(960,340,12,'#fff8d8'));
 // фрижидер
 s+=R(210,140,300,640,'url(#fridge)','rx="10"')+R(358,150,4,620,'#9a9098')+R(334,300,10,220,'#8a8088','rx="4"')+R(376,300,10,220,'#8a8088','rx="4"')+R(240,360,70,100,'#6f666c','rx="6"')+R(250,370,50,60,'#4a444a','rx="4"')+R(220,150,10,600,'#fff','opacity=".35"');
 // шанк
 const counter=(x,w)=>R(x,470,w,34,'url(#marble)')+R(x,500,w,6,'#2a2226')+R(x,506,w,270,'#f7f0ed')+rep(Math.floor(w/150),i=>R(x+8+i*150,520,140,i%2?240:110,'#fbf6f3','stroke="#e2d6d0" stroke-width="3"')+(i%2?'':R(x+8+i*150,640,140,120,'#fbf6f3','stroke="#e2d6d0" stroke-width="3"'))+R(x+60+i*150,560,30,6,'#8a7f80')+R(x+60+i*150,(i%2?600:680),30,6,'#8a7f80'));
 s+=counter(0,210)+counter(510,860);
 s+=R(30,420,70,52,'#d8d2d4','rx="10"')+R(40,414,50,8,'#555')+E(150,462,40,10,'#c98a4a');
 s+=E(890,486,100,12,'#8a8088')+`<path d="M880 486L880 400Q880 380 900 380L930 380Q944 380 944 396" stroke="#b9b1b6" stroke-width="10" fill="none"/>`;
 s+=R(990,410,110,62,'none','stroke="#b9b1b6" stroke-width="5"')+rep(4,i=>E(1010+i*24,430,10,26,'#fff','stroke="#ddd" stroke-width="2"'));
 s+=R(1160,464,170,10,'#333')+R(1190,410,110,56,'#d9433a','rx="10"')+R(1180,404,130,14,'#c0392b','rx="6"')+R(1300,420,28,8,'#c0392b');
 // фурна-колона
 s+=R(1370,140,230,640,'#efe4df')+R(1384,180,202,130,'#3a3236','rx="6"')+R(1396,192,178,106,'#5a5258','rx="4"')+R(1384,330,202,200,'#3a3236','rx="6"')+R(1400,350,170,140,'#4a4248','rx="4"')+R(1400,500,170,8,'#8a7f80')+R(1384,560,202,200,'#fbf6f3','stroke="#e2d6d0" stroke-width="3"');
 // под
 s+=R(0,776,1600,124,'url(#wood)')+rep(9,i=>R(i*190,776,3,124,'#8a5a3a','opacity=".4"'))+R(0,776,1600,6,'#7a4a2a','opacity=".5"');
 // светло
 s+=R(0,0,1600,900,'url(#pink)');
 if(morning)s+=PL('792,312 998,312 1200,900 500,900','#fff2e0','opacity=".18"');
 else s+=R(0,0,1600,900,'#2a2048','opacity=".28"')+rep(5,i=>E(620+i*160,300,90,40,'url(#ucl)'));
 return SV(s,LG('sky',morning?['#ffd9c8','#fff2e6']:['#141a40','#3d3566'])+LG('back',['#e3cac0','#efdcd4'])+LG('fridge',['#e3d8dc','#c9bcc2'],0)+LG('wood',['#b9784e','#94583a'])+
  `<linearGradient id="pink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb3a8" stop-opacity=".28"/><stop offset=".6" stop-color="#ffd6c8" stop-opacity=".08"/><stop offset="1" stop-color="#7a4a6a" stop-opacity=".18"/></linearGradient>`+RG('ucl','#ffe0b0',.6)+
  `<pattern id="marble" width="60" height="34" patternUnits="userSpaceOnUse"><rect width="60" height="34" fill="#3a3034"/><circle cx="10" cy="8" r="2" fill="#8a7a80"/><circle cx="40" cy="20" r="1.6" fill="#a8989e"/><circle cx="25" cy="28" r="1.4" fill="#6a5a60"/><path d="M0 18Q20 10 60 22" stroke="#5a4a50" stroke-width="1.5" fill="none"/></pattern>`);
}

/* --- ходник дома ноќе, врата од спалната --- */
function hallNight(){
 let s=R(0,0,1600,900,'#151a33')+R(0,0,1600,900,'url(#moon)');
 s+=rep(3,i=>R(150+i*150,240+(i%2)*40,110,90,'#2a2f4f','stroke="#3b416a" stroke-width="6"'));
 s+=R(640,140,420,620,'#0e1124','stroke="#2c3256" stroke-width="18"');
 s+=PL('900,140 900,760 760,800 760,110','#262c4f')+C(785,470,8,'#8a8fb5');
 s+=R(900,150,150,600,'#1c2140')+PL('900,150 1050,150 1050,750 900,750','url(#beam)');
 s+=R(930,470,90,12,'#5a4a3a')+R(940,482,8,120,'#4a3a2a')+R(1005,482,8,120,'#4a3a2a')+R(990,380,10,100,'#4a3a2a');
 s+=PL('935,390 1010,385 1020,520 930,525','#3d4a6b')+R(985,450,40,26,'#8a5a3a','transform="rotate(-8 1005 463)"')+R(992,447,26,5,'#d9b38c','transform="rotate(-8 1005 450)"');
 s+=R(0,760,1600,140,'#10142a')+PL('760,800 1050,760 1300,900 600,900','#c8d4ff','opacity=".08"');
 s+=R(1350,520,30,30,'#ffd98a','rx="6" opacity=".7"')+E(1365,535,60,60,'url(#nl)');
 return SV(s,RG('moon','#7a8bd6',.12)+LG('beam',['rgba(170,190,255,.25)','rgba(170,190,255,.05)'])+RG('nl','#ffd98a',.35));
}

/* --- тоалет, огледало --- */
function bathroom(){
 let s=R(0,0,1600,900,'url(#bt)');
 s+=R(540,70,520,30,'#f6fbff','rx="10" filter="url(#nf)"')+E(800,110,420,160,'url(#fl)');
 s+=R(500,130,600,420,'#8fa2a8','rx="10"')+R(516,146,568,388,'url(#mir)')+PL('560,146 640,146 520,534 516,534 516,300','#fff','opacity=".15"')+PL('700,146 740,146 600,534 560,534','#fff','opacity=".1"');
 s+=R(470,600,660,40,'#f2f6f7','rx="14"')+E(800,606,150,18,'#c7d3d6')+R(785,560,30,44,'#b0bcc0')+R(785,560,60,12,'#b0bcc0')+R(500,640,600,260,'#e0e7ea');
 s+=R(1230,260,24,280,'#b0bcc0')+R(1200,300,90,220,'#5aa3c9','rx="6"')+R(1200,300,90,30,'#4a8db0');
 s+=R(0,760,1600,140,'#9fb3b9')+R(0,0,1600,900,'#cfe8ff','opacity=".06"');
 return SV(s,LG('mir',['#dff0f4','#a9c4cb'])+RG('fl','#ffffff',.35)+`<pattern id="bt" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill="#cfe2e6"/><rect width="64" height="64" fill="none" stroke="#b5ccd1" stroke-width="3"/></pattern>`);
}

/* --- канцеларија на директорката --- */
function office(){
 let s=R(0,0,1600,900,'#e6dcc6')+R(0,470,1600,260,'url(#panel)');
 s+=R(60,90,380,520,'#5a3c25')+rep(4,r=>R(76,110+r*125,348,10,'#3d2817')+rep(9,c=>R(86+c*36,110+r*125-80-(c*13%25),26,80+(c*13%25),['#a33','#36a','#ca3','#3a6','#835','#c63','#2a8','#669','#a56'][(c+r)%9])));
 s+=R(1170,110,330,330,'#fff','rx="4"')+R(1184,124,302,302,'url(#sky)')+rep(14,i=>R(1184,130+i*21,302,10,'#ece6d6','opacity=".85"'));
 s+=R(560,140,170,130,'#8a6a46')+R(572,152,146,106,'#fffaf0')+TX(645,200,'ДИПЛОМА',18,'#7a5a3a','text-anchor="middle" font-weight="700"')+C(645,232,12,'#c0392b')+R(780,150,150,110,'#8a6a46')+R(792,162,126,86,'#fffaf0')+R(810,190,90,6,'#bbb')+R(810,210,70,6,'#bbb');
 s+=R(0,730,1600,170,'#7a5a3e');
 s+=PL('360,640 1240,640 1300,720 300,720','#6b4528')+R(300,720,1000,30,'#4f321c')+R(360,750,40,150,'#4f321c')+R(1200,750,40,150,'#4f321c');
 s+=R(700,612,200,28,'#2c3e50','rx="4"')+TX(800,633,'ДИРЕКТОР',18,'#f1c40f','text-anchor="middle" font-weight="700"')+R(420,620,160,20,'#fff','transform="rotate(-4 500 630)"')+R(430,606,150,20,'#f4f4f4','transform="rotate(3 500 616)"')+R(1040,590,40,50,'#555','rx="6"')+R(1046,570,4,30,'#e74c3c')+R(1058,566,4,34,'#3498db');
 s+=R(1360,540,90,110,'#b5523d','rx="10"')+C(1405,500,60,'#4f9a5a')+C(1370,470,40,'#5aa863')+C(1440,470,44,'#3f8a4c');
 return SV(s,LG('panel',['#8a6a46','#6b4f33'])+LG('sky',['#8fd0ff','#e8f6ff']));
}

/* --- парк --- */
function park(){
 let s=R(0,0,1600,900,'url(#sk)')+clouds();
 s+=rep(14,i=>{const w=60+rnd(i)*80,h=60+rnd(i+4)*120;return R(i*120,520-h,w,h,'#b7cbe0')});
 s+=R(0,500,1600,400,'#7cc46f')+PL('0,520 1600,480 1600,560 0,600','#8bd17c');
 s+=`<path d="M650 900 Q760 700 1000 560 L1100 560 Q900 720 900 900Z" fill="#e3d3a8"/>`;
 s+=tree(160,620,1.2,'#4f9a5a','#3f8a4c')+tree(420,560,.8,'#5aa863','#4a9254')+tree(1250,570,.9,'#5aa863','#4a9254')+tree(1480,640,1.3,'#4f9a5a','#3f8a4c');
 s+=R(560,640,480,26,'#8a5d3a','rx="6"')+R(560,580,480,20,'#8a5d3a','rx="6"')+R(560,606,480,18,'#9a6a44','rx="6"')+R(590,666,18,90,'#444')+R(990,666,18,90,'#444');
 s+=rep(5,i=>{const x=380+i*70+rnd(i)*30,y=800+rnd(i+2)*40;return E(x,y,22,14,'#9aa0a8')+C(x+18,y-10,9,'#8a9098')+PL(`${x+26},${y-10} ${x+34},${y-8} ${x+26},${y-6}`,'#e0a050')});
 s+=R(1120,380,10,260,'#2c2c34')+R(1100,370,50,14,'#2c2c34','rx="6"');
 return SV(s,LG('sk',['#7cc3ff','#d9f1ff']));
}

const BG={
 street:()=>street(0), streetEve:()=>street(1),
 school:()=>school(0), wall:()=>school(1),
 class:()=>classroom(0), emptyclass:()=>classroom(1),
 hallway, shop,
 bedroomNight:()=>bedroom('night'), bedroomMess:()=>bedroom('mess'), bedroomDawn:()=>bedroom('dawn'),
 bedroomMorning:()=>bedroom('morning'), bedroomGrey:()=>bedroom('grey'),
 kitchen:()=>kitchen(0), kitchenMorning:()=>kitchen(1),
 hallNight, bathroom, office, park,
 black:()=>`<div style="position:absolute;inset:0;background:#000"></div>`
};
const PW=320,PH=180,BGC={};let bgTok=0;
function rasterBg(n,cb){
 if(BGC[n])return cb(BGC[n]);
 const svg=(BG[n]||BG.black)();
 if(!svg.startsWith('<svg'))return cb(null);
 const img=new Image(),url=URL.createObjectURL(new Blob([svg.replace('<svg ','<svg width="1600" height="900" ')],{type:'image/svg+xml'}));
 img.onload=()=>{const c=document.createElement('canvas');c.width=PW;c.height=PH;const x=c.getContext('2d');x.drawImage(img,0,0,PW,PH);
  const d=x.getImageData(0,0,PW,PH),a=d.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],L=7,st=255/(L-1);
  for(let y=0;y<PH;y++)for(let X=0;X<PW;X++){const i=(y*PW+X)*4,t=(B[(y&3)*4+(X&3)]/16-.5)*st;for(let k=0;k<3;k++)a[i+k]=Math.round(Math.min(255,Math.max(0,a[i+k]+t))/st)*st}
  x.putImageData(d,0,0);BGC[n]=c.toDataURL();URL.revokeObjectURL(url);cb(BGC[n])};
 img.onerror=()=>{URL.revokeObjectURL(url);cb('svg:'+n)};
 img.src=url;
}
function setBg(n){const t=++bgTok;rasterBg(n,u=>{if(t!==bgTok)return;const box=$('bg');
 if(!u)box.innerHTML='<div style="position:absolute;inset:0;background:#000"></div>';
 else if(u.startsWith('svg:'))box.innerHTML=(BG[n])();
 else box.innerHTML=`<img src="${u}" alt="">`})}
function preloadBg(){const ks=Object.keys(BG);let i=0;const go=()=>{if(i<ks.length)rasterBg(ks[i++],()=>setTimeout(go,30))};go()}

