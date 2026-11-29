// SFX: [[0.9,"whoosh",0.25],["F2","swell",0.35],["F4","ping",0.35],["F7","ping",0.35],["F10","ping",0.4]]
const ATAS_IDX=[];
kamAwal(118,-2,3.0,620,H/2-20,14);miring(0,0,3);kam(0,116,-2,3.6,DUR-1,620,H/2-20,'sine.inOut');
const tik=[[96.8,4.6],[98.2,4.0],[106.8,-6.4],[110.4,-7.0],[112.6,-7.6],[115.2,-8.4],[119.4,-5.1],[122.0,-3.9],[100.4,-0.9],[104.7,-2.9],[113.9,-2.2],[124.8,1.4],[116.1,-8.6],[109.3,-0.03],[101.4,0.5]];
tik.forEach(([lo,la],i)=>denyut(F(2)+i*.25,{lon:lo,lat:la,sampai:F(8),warna:i%4===3?'--bahaya':'--air',n:2}));
const pN=panel(F(1),F(6)-.1,`<div class="alis">BENCANA · 1 JAN–20 NOV 2026</div><div class="besar"><span id="jml">0</span></div><div class="ket">kejadian di Indonesia</div><div class="ket" id="hidro" style="opacity:0"><span class="air">&gt;99%</span> terkait cuaca &amp; air</div><div class="sumber">Sumber: BNPB</div>`);
hitung(pN.querySelector('#jml'),F(2),0,2418,2.4);tl.to(pN.querySelector('#hidro'),{opacity:1,duration:.5},F(4));
{const s=el('svg',{width:150,height:150,viewBox:'0 0 150 150',style:'position:absolute;right:40px;top:110px'});pN.appendChild(s);
 el('circle',{cx:75,cy:75,r:58,fill:'none',stroke:'rgba(255,255,255,.18)','stroke-width':18},s);
 const c=el('circle',{cx:75,cy:75,r:58,fill:'none',stroke:'#7fd6ff','stroke-width':18,transform:'rotate(-90 75 75)','stroke-dasharray':'0 999'},s);
 const L=2*Math.PI*58,o={v:0};tl.fromTo(o,{v:0},{v:.9925,duration:1.4,ease:'power2.out',immediateRender:false,onUpdate(){c.setAttribute('stroke-dasharray',`${L*o.v} 999`);}},F(4));}
const pB=panel(F(6),F(8)+.2,`<div class="alis">BANJIR · S.D. PERTENGAHAN NOV</div><div class="besar" style="color:var(--air)"><span id="bjr">0</span><small>+ kali</small></div><div class="sumber">Sumber: BNPB (per 18 Nov: 644 kejadian)</div>`);
hitung(pB.querySelector('#bjr'),F(7),0,640,1.6);
// kalender puncak musim hujan
const pK=panel(F(8)+.2,DUR,`<div class="alis">PUNCAK MUSIM HUJAN · BMKG</div><div id="bln"></div><div class="ket" id="blm"><span class="bahaya">belum datang</span></div>`);
{const s=svgEl(560,140,pK.querySelector('#bln'));['NOV','DES','JAN','FEB','MAR'].forEach((b,i)=>{const on=i>=1&&i<=3,x=i*112;
  const r=el('rect',{x,y:20,width:100,height:90,rx:14,fill:'rgba(255,255,255,.08)',stroke:on?'#7fd6ff':'rgba(255,255,255,.3)','stroke-width':3,opacity:0},s);
  const t=el('text',{x:x+50,y:76,fill:'#fff','font-size':30,'font-weight':800,'text-anchor':'middle',opacity:0},s);t.textContent=b;
  tl.to([r,t],{attr:{opacity:1},duration:.3},F(8)+.4+i*.12);if(on)tl.to(r,{attr:{fill:'rgba(127,214,255,.45)'},duration:.5},F(10)+i*.3);});
 const yr=el('text',{x:280,y:136,fill:'rgba(255,255,255,.7)','font-size':22,'text-anchor':'middle',opacity:0},s);yr.textContent='Desember 2026 – Februari 2027';tl.to(yr,{attr:{opacity:1},duration:.4},F(11));}
tl.to(pK.querySelector('#blm'),{opacity:0,duration:.3},F(10));
