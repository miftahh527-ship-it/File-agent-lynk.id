// SFX: [[0.5,"swell",0.4],["F1","hujan",0.45],["F2","ping",0.35],["F4","whoosh",0.3],["F7","ping",0.35],["F11","hujan",0.4],["F13","ping",0.45],["F15","whoosh",0.3],["F17","ping",0.35],["F18","ping",0.35]]
const ATAS_IDX=[];NASKAH.splice(0,2);// hook sudah tampil sebagai judul besar
// HOOK (0–3,5): Pasifik memanas → menukik ke Indonesia yang banjir
kamAwal(-170,2,2.2,W/2,1000,20);
const panas=gumpal(-140,0,{rx:900,ry:160,op:.95});
judulTengah(.2,F(1)-.05,'El Niño<br><span class="bahaya">pecah rekor</span>');
kam(F(1)-.3,110,-2,6.5,1.4,W/2,1050,'power3.inOut');miring(F(1)-.3,0,1.2);awanLewat(F(1)-.1,1.2);
judulTengah(F(1)+.1,F(2)-.1,'tapi Indonesia<br>malah <span class="air">banjir?</span>');
hujanDi(110,-3,F(1)+.3,F(2)+.2,420);
[[96.85,4.55],[98.2,4.03],[112.6,-7.6],[106.8,-6.4]].forEach(([lo,la],i)=>denyut(F(1)+.3+i*.2,{lon:lo,lat:la,sampai:F(2)+.3}));
// suhu laut Pasifik pecah rekor
kam(F(2)-.2,-150,0,3.2,1.8,W/2,1000);
const [n1x,n1y]=titikPeta(-170,5),[n2x,n2y]=titikPeta(-120,-5);
garisTepi(`M${n1x} ${n1y}H${n2x}V${n2y}H${n1x}Z`,F(2)+.6,{warna:'bahaya',w:4,dur:1,sampai:F(4)});
const pS=panel(F(2)+.4,F(3)+.2,`<div class="alis">NIÑO 3.4 · SEPT 2026</div><div class="besar">29,7<small>°C</small></div><div class="ket">suhu laut <span class="bahaya">pecah rekor</span></div><div class="sumber">Sumber: Copernicus</div>`);
// awan hujan kabur dari Indonesia
kam(F(3)-.2,160,0,2.6,2.6,W/2,1000);
const awn=awanKelompok(122,0,7,320,3);tl.to(awn,{attr:{opacity:1},duration:.8},F(3));
const [ax,ay]=titikPeta(122,0),[bx,by]=titikPeta(-150,1);tl.to(awn,{attr:{transform:`translate(${bx-ax} ${by-ay})`},duration:3,ease:'sine.inOut'},F(4));
labelTitik(F(4)+.4,{lon:-165,lat:6,teks:'awan hujan <span class="air">pindah</span>',panjang:130,sampai:F(5)+.3});
// musim hujan mundur
kam(F(5)-.2,118,-2,7.2,2.2,W/2,1080);tl.to(gKeringIndo,{attr:{opacity:.92},duration:1.6},F(5)+.3);
const pM=panel(F(6),F(8)+.1,`<div class="alis">AWAL MUSIM HUJAN</div><div class="besar"><span id="hr">0</span><small>hari</small></div><div class="ket">mundur di <span class="bahaya">61%</span> wilayah</div><div class="sumber">Sumber: BMKG</div>`);
hitung(pM.querySelector('#hr'),F(6)+.3,0,30,1.6,v=>'+'+Math.round(v));
tl.to(gKeringIndo,{attr:{opacity:0},duration:1},F(9)+.5);
// rata-rata turun, tapi bisa tumpah
const pC=panel(F(8)+.2,F(12),`<div class="alis">HUJAN HARIAN (ILUSTRASI)</div><div id="hb"></div><div class="ket">rata-rata <span class="bahaya">turun</span>, tapi bisa <span class="air">tumpah sekaligus</span></div>`);
{const s=svgEl(820,260,pC.querySelector('#hb'));for(let i=0;i<14;i++){const h0=70+rnd(i,8)*100,h1=h0*.45,sp=i===9;
  const b=el('rect',{x:i*58,y:240-h0,width:40,height:h0,rx:6,fill:sp?'#7fd6ff':'rgba(255,255,255,.4)'},s);
  tl.to(b,{attr:{y:240-h1,height:h1},duration:1,ease:'power2.inOut'},F(9)+.2);if(sp)tl.to(b,{attr:{y:10,height:230},duration:.8,ease:'back.out(1.6)'},F(11));}}
hujanDi(118,-3,F(11),F(12)+.3,420);
// Jawa Timur 358 mm
kam(F(12)-.3,112.8,-7.7,20,2.2,W/2,1080);
labelTitik(F(13),{lon:112.6,lat:-7.6,teks:'<span class="darat">Jawa Timur</span><small>awal November</small>',panjang:200,sampai:F(14)});
denyut(F(13),{lon:112.6,lat:-7.6,sampai:F(14)});hujanDi(112.6,-7.6,F(13),F(14)+.3,380);
const pJ=panel(F(13)+.3,F(14),`<div class="alis">HUJAN DALAM SEHARI</div><div class="besar"><span id="mm">0</span><small>mm</small></div><div class="ket">ambang ekstrem: 150 mm</div><div class="sumber">Sumber: BMKG</div>`);
hitung(pJ.querySelector('#mm'),F(13)+.6,0,358,1.6);
// tanah kering tak menyerap → banjir
kam(F(14)-.2,112.8,-7.7,12,4,W/2,1100);
const pT=panel(F(14),F(16),`<div class="alis">TANAH KERING &amp; KERAS</div><div id="tanah"></div><div class="ket">air <span class="bahaya">tak meresap</span> → <span class="air">banjir</span></div>`);
{const s=svgEl(820,230,pT.querySelector('#tanah'));el('rect',{x:0,y:120,width:820,height:110,fill:'#9a6b3c'},s);
 for(let i=0;i<13;i++)el('path',{d:`M${30+i*62} 120 l8 30 -10 22 6 40`,stroke:'#5a3a1c','stroke-width':4,fill:'none'},s);
 for(let i=0;i<18;i++){const d=el('path',{d:`M${20+i*45} 0c6 8 9 13 9 18a9 9 0 0 1-18 0c0-5 3-10 9-18z`,fill:'#7fd6ff',opacity:0},s);
  tl.fromTo(d,{attr:{opacity:0},y:0},{attr:{opacity:1},y:90,duration:.6,ease:'power2.in',repeat:2,immediateRender:false},F(14)+.3+i*.05);}
 const air=el('path',{d:'M0 112h0',stroke:'#4fc3ff','stroke-width':14,'stroke-linecap':'round',fill:'none'},s);tl.to(air,{attr:{d:'M0 112h820'},duration:1.4,ease:'power1.in'},F(15));}
// puncak hujan Des–Feb
kam(F(16)-.2,118,-2,6.8,2.2,W/2,1080);
const pK=panel(F(16),F(17)-.1,`<div class="alis">PUNCAK MUSIM HUJAN · BMKG</div><div id="bln"></div>`);
{const s=svgEl(820,130,pK.querySelector('#bln'));['NOV','DES','JAN','FEB','MAR'].forEach((b,i)=>{const on=i>=1&&i<=3,x=i*164;
  const r=el('rect',{x,y:10,width:150,height:100,rx:16,fill:on?'rgba(127,214,255,.45)':'rgba(255,255,255,.08)',stroke:on?'#7fd6ff':'rgba(255,255,255,.3)','stroke-width':3},s);
  const t=el('text',{x:x+75,y:74,fill:'#fff','font-size':38,'font-weight':800,'text-anchor':'middle'},s);t.textContent=b;});}
// siaga + ajakan
const pA=panel(F(17)-.1,DUR,`<div class="alis">SIAGA SEBELUM PUNCAK HUJAN</div>`);
baris(pA,'ponsel','Cek peringatan <span class="air">BMKG</span>',F(17)+.2,'#7fd6ff');baris(pA,'saluran','Bersihkan selokan',F(18)+.2,'#fff');
baris(pA,'bagikan','Versi lengkap: <span class="darat">video panjang</span> ▶',F(19)+.3,'#ffd46b');
kam(F(19),-170,2,2.2,DUR-F(19),W/2,1000,'sine.inOut');miring(F(19),20,DUR-F(19));
