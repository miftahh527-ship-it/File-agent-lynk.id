// SFX: [[0.9,"whoosh",0.3],["F4","swell",0.3],["F9","ping",0.4],["F11","ping",0.35],["F14","ping",0.4]]
const ATAS_IDX=[];
kamAwal(125,-2,3.6,W/2,H/2-30);kam(0,100,-4,3.0,3.4,640,H/2-40);
labelTitik(F(1)+.2,{lon:80,lat:-12,teks:'<span class="air">Samudra Hindia</span>',panjang:120,arah:1,sampai:F(6)});
const dingin=gumpal(100,-7,{rx:420,ry:150,warna:'dingin',op:0}),hangatB=gumpal(62,-2,{rx:420,ry:150,op:0});
tl.to(dingin,{attr:{opacity:.95},duration:1.6},F(4));tl.to(hangatB,{attr:{opacity:.7},duration:1.6},F(4)+.3);
labelTitik(F(4)+.6,{lon:102,lat:-5,teks:'laut <span class="air">lebih dingin</span>',panjang:150,sampai:F(6)+.3});
tl.to([dingin,hangatB],{attr:{opacity:0},duration:1.2},F(8));
// indikator IOD
const pI=panel(F(6),F(8)+.4,`<div class="alis">INDEKS IOD · SEPTEMBER</div><div id="iod"></div><div class="ket"><span class="air">netral</span>, berpeluang menuju <span class="bahaya">positif</span></div><div class="sumber">Sumber: BMKG (rilis 22 Sep 2026)</div>`);
{const s=svgEl(560,120,pI.querySelector('#iod'));const x=v=>280+v*200;   // −1,4 … +1,4
 el('rect',{x:x(-1.4),y:44,width:x(1.4)-x(-1.4),height:16,rx:8,fill:'rgba(255,255,255,.15)'},s);
 el('rect',{x:x(-.4),y:44,width:x(.4)-x(-.4),height:16,fill:'rgba(127,214,255,.45)'},s);
 el('rect',{x:x(.4),y:44,width:x(1.4)-x(.4),height:16,rx:8,fill:'rgba(255,138,91,.35)'},s);
 [['−0,4',-.4],['+0,4',.4]].forEach(([t,v])=>{const e=el('text',{x:x(v),y:96,fill:'#fff','font-size':22,'text-anchor':'middle'},s);e.textContent=t;});
 const m=el('g',{},s);el('path',{d:'M0 -10 L10 -26 L-10 -26Z',fill:'#fff'},m);const tt=el('text',{x:0,y:-34,fill:'#fff','font-size':26,'font-weight':800,'text-anchor':'middle'},m);tt.textContent='+0,376';
 tl.fromTo(m,{attr:{transform:`translate(${x(0)} 44)`}},{attr:{transform:`translate(${x(.376)} 44)`},duration:1.2,ease:'power2.out',immediateRender:false},F(6)+.4);}
// musim hujan mundur: Indonesia menguning + kalender
kam(F(9)-.3,118,-2,3.9,2.4,620,H/2-20);tl.to(gKeringIndo,{attr:{opacity:.9},duration:2.4},F(9));
const pK=panel(F(9),F(12),`<div class="alis">AWAL MUSIM HUJAN</div><div class="besar"><span id="mundur">0</span><small>hari</small></div><div class="ket">mundur <span class="bahaya">20–30 hari</span> di <span id="zom">0</span> zona musim</div><div class="ket">≈ <span class="bahaya">61%</span> wilayah Indonesia</div><div class="sumber">Sumber: BMKG</div>`);
hitung(pK.querySelector('#mundur'),F(9)+.6,0,30,1.6,v=>'+'+Math.round(v));hitung(pK.querySelector('#zom'),F(10),0,529,1.4);
const pZ=panel(F(12)+.2,F(15)-.2,`<div class="alis">ZONA BIASANYA BASAH SEPANJANG TAHUN</div><div class="besar"><span id="z98">0</span><small>/ 110</small></div><div class="ket">ikut merasakan <span class="bahaya">kemarau</span></div><div class="sumber">Sumber: BMKG (22 Sep 2026)</div>`);
hitung(pZ.querySelector('#z98'),F(14),0,98,1.4);
// dampak sehari-hari
const pD=panel(F(15)-.1,DUR,`<div class="alis">DAMPAKNYA</div>`);
baris(pD,'padi','musim tanam <span class="bahaya">mundur</span>',F(15)+.4,'#ffd46b');baris(pD,'termo','udara <span class="bahaya">lebih panas</span>',F(16)+.4,'#ff8a5b');
baris(pD,'sumur','air sumur <span class="air">menipis</span>',F(17),'#7fd6ff');baris(pD,'api','kebakaran lahan <span class="bahaya">lebih lama</span>',F(18),'#ff8a5b');
