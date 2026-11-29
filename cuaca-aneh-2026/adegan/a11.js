// SFX: [[0.9,"whoosh",0.3],["F4","swell",0.35],["F8","ping",0.35],["F10","ping",0.35]]
const ATAS_IDX=[];
kamAwal(150,0,2.2,W/2,H/2,0);kam(0,165,5,1.05,8,W/2,H/2,'sine.inOut');miring(1,30,6);
const pnsGlob=gumpal(-135,0,{rx:900,ry:160,op:.8});tl.to(pnsGlob,{attr:{rx:1200},duration:3,yoyo:true,repeat:3,ease:'sine.inOut'},0);
tl.to(gKeringTimur,{attr:{opacity:.85},duration:1.5},F(4));
judulTengah(F(4),F(7)-.2,'<span class="bahaya">Kering</span> + <span class="air">Banjir</span><small>= cuaca baru kita</small>');
const pA=panel(F(7),DUR,`<div class="alis">SEBELUM PERGI</div>`);
baris(pA,'bagikan','<span class="air">Bagikan</span> ke keluarga di daerah rawan banjir',F(8),'#7fd6ff');
baris(pA,'komentar','Di daerahmu: sudah <span class="air">hujan</span> atau masih <span class="bahaya">panas</span>?',F(9)+.3,'#ffd46b');
