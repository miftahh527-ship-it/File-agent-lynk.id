// SFX: [[0.9,"whoosh",0.3],["F2","ping",0.3],["F6","swell",0.3],["F8","ping",0.35],["F14","whoosh",0.3],["F16","ping",0.3]]
const ATAS_IDX=[];
kamAwal(110,-7,6,640,H/2-30,20);miring(0,0,3);kam(0,110,-7.2,7.5,4,640,H/2-30);
tl.to(gKeringIndo,{attr:{opacity:.55},duration:2},0.5);
labelTitik(F(1)+.3,{lon:108.5,lat:-7.0,teks:'lumbung padi <span class="darat">Jawa</span>',panjang:150,sampai:F(7)});
// rantai: padi → panen mundur → pasokan → harga
const pR=panel(F(2)-.2,F(7)+.3,`<div class="alis">DARI SAWAH KE PASAR</div>`);
baris(pR,'padi','tanam <span class="bahaya">terlambat</span>',F(2),'#ffd46b');baris(pR,'kalender','panen <span class="bahaya">mundur</span>',F(3),'#fff');
baris(pR,'karung','beras, sayur, cabai <span class="bahaya">menipis</span>',F(4)+.4,'#fff');baris(pR,'harga','harga <span class="bahaya">naik</span>',F(6),'#ff8a5b');
const p23=panel(F(7)+.4,F(10)-.1,`<div class="alis">PERNAH TERJADI</div><div class="besar" style="font-size:96px">2023</div><div class="ket">El Niño → harga beras di Indonesia <span class="bahaya">melonjak</span></div>`);
// air bersih & asap
kam(F(10)-.3,112,-1.5,4.6,2.6,640,H/2-30);
const pA=panel(F(11),F(15)-.2,`<div class="alis">BUKAN CUMA PANGAN</div>`);
baris(pA,'air','air bersih <span class="air">lebih sulit</span> &amp; mahal',F(12),'#7fd6ff');
baris(pA,'udara','asap <span class="bahaya">ganggu pernapasan</span>',F(14),'#ccc');baris(pA,'pesawat','penerbangan <span class="bahaya">terganggu</span>',F(14)+1.6,'#ccc');
kabutAsap(F(14),F(15)+.8,.5);
// ringkasan
const pS=panel(F(15)+.1,DUR,`<div class="alis">EL NIÑO = SOAL…</div>`);
baris(pS,'pasar','harga di pasar',F(16),'#ffd46b');baris(pS,'tagihan','tagihan bulanan',F(17),'#fff');baris(pS,'udara','udara yang kita hirup',F(18),'#7fd6ff');
