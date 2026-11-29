// SFX: [["F2","ping",0.35],["F4","swell",0.35],["F7","ping",0.4],["F10","ping",0.35],["F12","whoosh",0.3],["F16","swell",0.3]]
const ATAS_IDX=[];
kamAwal(-150,0,2.0,640,H/2-40);kam(0,-150,0,2.5,3.5,640,H/2-40);
const panas=gumpal(-135,0,{rx:900,ry:150,op:.9});
const [n1x,n1y]=titikPeta(-170,5),[n2x,n2y]=titikPeta(-120,-5);
garisTepi(`M${n1x} ${n1y}H${n2x}V${n2y}H${n1x}Z`,F(1)+1.4,{warna:'bahaya',w:4,dur:1.4,sampai:F(8)});
labelTitik(F(2),{lon:-145,lat:5,teks:'<span class="bahaya">Niño 3.4</span>',panjang:140,sampai:F(8)});
// termometer
const pT=panel(F(3),F(8)+.4,`<div class="alis">NIÑO 3.4 · SEPT 2026</div><div style="display:flex;gap:34px;align-items:flex-end"><div id="tabung"></div><div><div class="besar"><span id="suhu">27,0</span><small>°C</small></div><div class="ket">suhu permukaan laut</div><div class="ket" id="lewat" style="opacity:0;color:var(--darat)">melampaui puncak<br>1997 &amp; 2015</div></div></div><div class="sumber">Sumber: Copernicus (C3S)</div>`);
{const s=svgEl(90,380,pT.querySelector('#tabung'));el('rect',{x:30,y:10,width:30,height:300,rx:15,fill:'rgba(255,255,255,.12)',stroke:'#fff','stroke-width':2.5},s);
 el('circle',{cx:45,cy:335,r:32,fill:'#ff5a3a',stroke:'#fff','stroke-width':2.5},s);
 const isi=el('rect',{x:36,y:300,width:18,height:40,rx:9,fill:'#ff5a3a'},s);
 const yR=90;el('line',{x1:10,y1:yR,x2:80,y2:yR,stroke:'#ffd46b','stroke-width':3,'stroke-dasharray':'6 5'},s);
 tl.to(isi,{attr:{y:60,height:280},duration:4,ease:'power2.inOut'},F(4));
 hitung(pT.querySelector('#suhu'),F(4),27.0,29.7,4,v=>v.toFixed(1).replace('.',','));
 tl.to(pT.querySelector('#lewat'),{opacity:1,duration:.5},F(5)+.6);}
// diperdebatkan, potensi sejak 1950
kam(F(8),-150,0,2.0,6,W/2,H/2-40,'sine.inOut');
judulTengah(F(10)+.3,FE(11)+.2,'berpotensi <span class="bahaya">terkuat</span><small>setidaknya sejak 1950 · WMO</small>');
// seluruh dunia: suhu global
kam(F(12)-.4,170,10,1.05,3,W/2,H/2,'power2.inOut');miring(F(12)-.4,22,3);
tl.to(panas,{attr:{rx:1400,ry:260},duration:3},F(12));
const pG=panel(F(13)-.2,DUR,`<div class="alis">LEBIH PANAS DARI PRA-INDUSTRI</div><div id="bat"></div><div class="sumber">*2026 = Jan–Sep · Sumber: WMO (Nov 2026)</div>`);
{const s=svgEl(560,330,pG.querySelector('#bat')),D=[['2023',1.46],['2024',1.55],['2025',1.43],['2026*',1.47]];
 D.forEach(([th,v],i)=>{const x=20+i*135,h=v/1.7*250,b=el('rect',{x,y:280-h,width:90,height:h,rx:8,fill:i===3?'#ff8a5b':'rgba(255,255,255,.35)'},s);
  el('text',{x:x+45,y:318,fill:'#fff','font-size':26,'font-weight':700,'text-anchor':'middle'},s).textContent=th;
  const t=el('text',{x:x+45,y:268-h,fill:'#fff','font-size':30,'font-weight':800,'text-anchor':'middle',opacity:0},s);t.textContent=v.toFixed(2).replace('.',',')+'°';
  tl.fromTo(b,{attr:{height:0,y:280}},{attr:{height:h,y:280-h},duration:.8,ease:'power2.out',immediateRender:false},F(13)+.3+i*.35);
  tl.to(t,{attr:{opacity:1},duration:.3},F(13)+.9+i*.35);});
 const q=el('rect',{x:560-40,y:280-1.6/1.7*250,width:0,height:1.6/1.7*250,rx:8,fill:'none',stroke:'#ff8a5b','stroke-width':3,'stroke-dasharray':'8 6',opacity:0},s);
 const qt=el('text',{x:560,y:262-1.6/1.7*250,fill:'#ff8a5b','font-size':30,'font-weight':800,'text-anchor':'middle',opacity:0},s);qt.textContent='2027 ?';
 s.setAttribute('width',620);s.setAttribute('viewBox','0 0 620 330');tl.set(q,{attr:{x:535,width:90}},0);
 tl.to([q,qt],{attr:{opacity:1},duration:.6},F(16));}
