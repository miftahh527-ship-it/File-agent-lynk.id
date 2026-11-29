// SFX: [["F1","ping",0.3],["F7","swell",0.35],["F10","hujan",0.5],["F10","ping",0.4],["F13","ping",0.35],["F17","hujan",0.45],["F19","whoosh",0.3]]
const ATAS_IDX=[];
kamAwal(118,-2,3.2,640,H/2-20);kam(0,118,-2,3.5,4,640,H/2-20);
// grafik: rata-rata turun, tapi satu hari menjulang (ilustrasi)
const pC=panel(F(1)-.2,F(3)+.2,`<div class="alis">HUJAN HARIAN (ILUSTRASI)</div><div id="hb"></div><div class="ket">rata-rata <span class="bahaya">turun</span>, tapi hujan <span class="air">tetap bisa datang</span></div>`);
{const s=svgEl(560,240,pC.querySelector('#hb'));const N=14;for(let i=0;i<N;i++){const h0=60+rnd(i,8)*90,h1=h0*.45,spike=i===9;
  const b=el('rect',{x:i*40,y:220-h0,width:28,height:h0,rx:5,fill:spike?'#7fd6ff':'rgba(255,255,255,.4)'},s);
  tl.to(b,{attr:{y:220-h1,height:h1},duration:1,ease:'power2.inOut'},F(1)+.3);
  if(spike)tl.to(b,{attr:{y:20,height:200},duration:.8,ease:'back.out(1.6)'},F(2)+.4);}
 const avg=el('line',{x1:0,y1:115,x2:560,y2:115,stroke:'#ffd46b','stroke-width':3,'stroke-dasharray':'8 6'},s);tl.to(avg,{attr:{y1:170,y2:170},duration:1},F(1)+.3);}
// faktor lokal di peta
[[ [125,6],'angin',F(4)],[[100,4],'gelombang <span class="air">atmosfer</span>',F(4)+.8],[[118,-13],'bibit <span class="bahaya">siklon</span>',F(4)+1.6],[[129,-5],'laut <span class="bahaya">hangat</span>',F(5)+.2]]
  .forEach(([[lo,la],t,a],i)=>labelTitik(a,{lon:lo,lat:la,teks:t,panjang:110,arah:i%2?1:-1,sampai:F(6)+1}));
panahAngin(140,8,110,4,F(4),{sampai:F(7)});
// Jawa Timur 358 mm, Bali 300 mm
kam(F(9)-.2,113.6,-7.9,13,2.6,640,560);
labelTitik(F(10)+.3,{lon:112.6,lat:-7.6,teks:'<span class="darat">Jawa Timur</span> <span class="bahaya">358 mm</span>',panjang:170,sampai:F(14)});
labelTitik(F(11)+.2,{lon:115.15,lat:-8.4,teks:'<span class="darat">Bali</span> <span class="bahaya">300 mm</span>',panjang:150,arah:1,sampai:F(14)});
denyut(F(10),{lon:112.6,lat:-7.6,sampai:F(14)});denyut(F(11),{lon:115.15,lat:-8.4,sampai:F(14)});hujanDi(113.5,-7.8,F(10),F(12),340);
const pT=panel(F(12),F(14)+.2,`<div class="alis">HUJAN DALAM SEHARI · 1–4 NOV</div><div id="amb"></div><div class="sumber">Sumber: BMKG · ambang ekstrem 150 mm/hari</div>`);
{const s=svgEl(560,260,pT.querySelector('#amb'));const sk=v=>v/380*220;
 [['Jawa Timur',358,'#ff8a5b'],['Bali',300,'#ff8a5b']].forEach(([n,v,c],i)=>{const y=20+i*110,b=el('rect',{x:150,y,width:0,height:56,rx:8,fill:c},s);
  const t=el('text',{x:0,y:y+38,fill:'#fff','font-size':28,'font-weight':700},s);t.textContent=n;
  const vt=el('text',{x:150+sk(v)*1.6+14,y:y+38,fill:'#fff','font-size':30,'font-weight':800,opacity:0},s);vt.textContent=v+' mm';
  tl.to(b,{attr:{width:sk(v)*1.6},duration:.9,ease:'power2.out'},F(12)+.3+i*.3);tl.to(vt,{attr:{opacity:1},duration:.3},F(12)+1+i*.3);});
 const xa=150+sk(150)*1.6,l=el('line',{x1:xa,y1:0,x2:xa,y2:240,stroke:'#ffd46b','stroke-width':4,'stroke-dasharray':'8 6',opacity:0},s);
 const lt=el('text',{x:xa,y:256,fill:'#ffd46b','font-size':24,'font-weight':800,'text-anchor':'middle',opacity:0},s);lt.textContent='ambang 150 mm';
 tl.to([l,lt],{attr:{opacity:1},duration:.5},F(13)+.6);}
// udara panas → uap air +7%
kam(F(14)-.2,118,-2,3.4,2.4,640,H/2-20);
const pU=panel(F(14)+.2,F(19)-.2,`<div class="alis">HUKUM CLAUSIUS–CLAPEYRON</div><div class="ket">udara <span class="bahaya">+1 °C</span></div><div class="ket">→ uap air <span class="air">≈ +7%</span></div><div id="tetes"></div><div class="ket">hujan cenderung <span class="air">lebih lebat</span></div>`);
{const s=svgEl(560,90,pU.querySelector('#tetes'));for(let i=0;i<10;i++){const g=el('path',{d:`M${20+i*54} 20c8 11 13 18 13 25a13 13 0 0 1-26 0c0-7 5-14 13-25z`,fill:'#7fd6ff',opacity:0},s);
  tl.to(g,{attr:{opacity:i<9?.85:1},duration:.3},F(16)+i*.12);if(i===9){g.setAttribute('fill','#ffd46b');}}}
hujanDi(118,-2,F(17),F(19),420);
// tanah kering tidak menyerap
const pS=panel(F(19)-.1,DUR,`<div class="alis">TANAH KERING &amp; KERAS</div><div id="tanah"></div><div class="ket">air <span class="bahaya">tidak meresap</span> → langsung jadi <span class="air">banjir</span></div>`);
{const s=svgEl(560,230,pS.querySelector('#tanah'));
 el('rect',{x:0,y:120,width:560,height:110,fill:'#9a6b3c'},s);
 for(let i=0;i<9;i++)el('path',{d:`M${30+i*62} 120 l8 30 -10 22 6 40`,stroke:'#5a3a1c','stroke-width':4,fill:'none'},s);
 for(let i=0;i<14;i++){const d=el('path',{d:`M${20+i*40} 0c6 8 9 13 9 18a9 9 0 0 1-18 0c0-5 3-10 9-18z`,fill:'#7fd6ff',opacity:0},s);
  tl.fromTo(d,{attr:{opacity:0},y:0},{attr:{opacity:1},y:90,duration:.6,ease:'power2.in',repeat:2,immediateRender:false},F(19)+.4+i*.05);}
 const air=el('path',{d:'M0 112h0',stroke:'#4fc3ff','stroke-width':14,'stroke-linecap':'round',fill:'none'},s);
 tl.to(air,{attr:{d:'M0 112h560'},duration:1.6,ease:'power1.in'},F(20)+.3);
 const pan=el('path',{d:'M480 80l60 30-60 30',stroke:'#4fc3ff','stroke-width':6,fill:'none',opacity:0},s);tl.to(pan,{attr:{opacity:1},duration:.4},F(21));}
