/* theme.js — Палети и теми, пиксел рамки */
/* ================= ПАЛЕТИ И ТЕМИ ================= */
const PAL={
 menu:['#582f0e','#7f4f24','#936639','#a68a64','#b6ad90','#c2c5aa','#a4ac86','#656d4a','#414833','#333d29'],
 A:['#f9e69f','#f5956a','#2f3b6b','#b0dee5','#d1feff'],
 B:['#eff1ed','#373d20','#717744','#bcbd8b','#766153'],
 C:['#638d96','#567b89','#39546d','#283f54','#13273e']
};
const TBASE={page:'#333d29',page2:'#3b4530',fill:'#f2ecd9',ink:'#2a2418',line:'#2b2a22',orn:'#a68a64',acc:'#7f4f24',accInk:'#f7f1e1',shade:'#c2c5aa',hi:'#e3dcc0',shadow:'#582f0e',q1:'#d9b26a',q2:'#8a9a7a'};
const TH={
 menu:{},
 ch1:{page:'#414833',page2:'#4a5240',fill:'#f4eedc',acc:'#936639',orn:'#c2c5aa',shade:'#e0d8bd',hi:'#ebe2c6',shadow:'#582f0e'},
 ch2:{page:'#333d29',page2:'#3c4730',fill:'#eef0e0',acc:'#656d4a',orn:'#a4ac86',shade:'#c2c5aa',hi:'#dfe3c8',shadow:'#22281a',q1:'#a4ac86',q2:'#656d4a'},
 ch3:{page:'#582f0e',page2:'#633612',fill:'#efe4d0',acc:'#7f4f24',orn:'#a68a64',shade:'#d4c3a6',hi:'#e4d4b6',shadow:'#2e1706',q1:'#a68a64',q2:'#7f4f24'},
 ch4:{page:'#2a2f20',page2:'#323827',fill:'#e8ead8',acc:'#414833',orn:'#936639',shade:'#b6ad90',hi:'#d6d8c0',shadow:'#14170f',q1:'#936639',q2:'#656d4a'},
 A:{tcol:'#2f3b6b',page:'#b0dee5',page2:'#a2d3db',fill:'#d1feff',ink:'#2f3b6b',line:'#2f3b6b',orn:'#f5956a',acc:'#f5956a',accInk:'#2f3b6b',shade:'#b0dee5',hi:'#f9e69f',shadow:'#2f3b6b',q1:'#f5956a',q2:'#f9e69f'},
 B:{tcol:'#373d20',page:'#373d20',page2:'#30351b',fill:'#eff1ed',ink:'#373d20',line:'#373d20',orn:'#bcbd8b',acc:'#717744',accInk:'#eff1ed',shade:'#bcbd8b',hi:'#e3e4cc',shadow:'#766153',q1:'#bcbd8b',q2:'#766153'},
 C:{tcol:'#a9c9d0',page:'#13273e',page2:'#172d45',fill:'#283f54',ink:'#eef4f7',line:'#638d96',orn:'#567b89',acc:'#39546d',accInk:'#eef4f7',shade:'#1d3348',hi:'#39546d',shadow:'#0a1626',q1:'#638d96',q2:'#567b89'}
};
const svgURI=x=>`url("data:image/svg+xml,${encodeURIComponent(x)}")`;
const SVGW=(w,h,r)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" shape-rendering="crispEdges">${r}</svg>`;
const pr=(x,y,c,w=1,h=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
function plusFrame(fill,line,orn){let r=pr(1,1,fill,14,14)+pr(3,0,line,10)+pr(3,15,line,10)+pr(0,3,line,1,10)+pr(15,3,line,1,10);
 [[1,1],[14,1],[1,14],[14,14]].forEach(([x,y])=>{r+=pr(x,y,orn)+pr(x-1,y,line)+pr(x+1,y,line)+pr(x,y-1,line)+pr(x,y+1,line)});return svgURI(SVGW(16,16,r))}
function bubFrame(fill,line,shade){return svgURI(SVGW(16,16,pr(1,1,fill,14,14)+pr(2,0,line,12)+pr(2,15,line,12)+pr(0,2,line,1,12)+pr(15,2,line,1,12)+pr(1,1,line)+pr(14,1,line)+pr(1,14,line)+pr(14,14,line)+pr(2,14,shade,12)+pr(14,2,shade,1,12)))}
function tailSVG(fill,line){return svgURI(SVGW(7,6,pr(3,0,line)+pr(2,1,line)+pr(3,1,fill)+pr(4,1,line)+pr(1,2,line)+pr(2,2,fill,3)+pr(5,2,line)+pr(0,3,line)+pr(1,3,fill,5)+pr(6,3,line)+pr(0,4,line)+pr(1,4,fill,5)+pr(6,4,line)+pr(0,5,fill,7)))}
function dotsSVG(fill,line){return svgURI(SVGW(7,6,pr(0,0,line,2,2)+pr(2,2,line,2,2)+pr(5,4,line,2,2)))}
function quoteSVG(a,b,close){const m=(o,c)=>pr(o+1,0,c)+pr(o,1,c)+pr(o,2,c,2)+pr(o,3,c,2);let r=m(0,a)+m(3,b);if(close)r=`<g transform="rotate(180 2.5 2)">${r}</g>`;return svgURI(SVGW(5,4,r))}
function theme(k){const t=Object.assign({},TBASE,TH[k]||{}),st=document.documentElement.style;
 ['page','page2','fill','ink','line','acc','accInk','shade','hi','shadow'].forEach(x=>st.setProperty('--'+x,t[x]));st.setProperty('--tcol',t.tcol||t.line);
 st.setProperty('--fr',plusFrame(t.fill,t.line,t.orn));st.setProperty('--frA',plusFrame(t.acc,t.line,t.orn));st.setProperty('--frH',plusFrame(t.hi,t.line,t.acc));
 st.setProperty('--bub',bubFrame(t.fill,t.line,t.shade));st.setProperty('--tail',tailSVG(t.fill,t.line));st.setProperty('--dots',dotsSVG(t.fill,t.line));
 st.setProperty('--qo',quoteSVG(t.q1,t.q2,0));st.setProperty('--qc',quoteSVG(t.q1,t.q2,1));
}
theme('menu');

