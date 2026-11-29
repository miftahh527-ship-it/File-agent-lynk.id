// SFX: [[0.9,"whoosh",0.3],["F2","hujan",0.45],["F3","ping",0.35],["F6","ping",0.35],["F11","swell",0.35],["F13","ping",0.3]]
const ATAS_IDX=[];
kamAwal(115,-1,3.4,W/2,H/2-20,16);miring(0,0,2.4);
tl.to(gKeringTimur,{attr:{opacity:.9},duration:1.6},F(0)+1);garisTepi(PULAU.sumatra,F(0)+1,{warna:'air',w:3,dur:1.6,sampai:F(1)+1});
garisTepi(PULAU.sulawesi,F(0)+1.6,{warna:'bahaya',w:3,dur:1.6,sampai:F(1)+1});
// Langkat
kam(F(1),98.2,4.0,14,2.6,640,H/2);
labelTitik(F(3),{lon:98.2,lat:4.03,teks:'<span class="air">Banjir</span> · <span class="darat">Besitang, Langkat</span><small>Kamis, 12 November · ratusan rumah terdampak</small>',panjang:170,sampai:F(5)-.3});
denyut(F(3),{lon:98.2,lat:4.03,sampai:F(5)+.5});hujanDi(98.2,4.03,F(2)+.2,F(5),280);
// Konawe
kam(F(5)-.2,122.0,-3.9,14,2.6,640,H/2);
labelTitik(F(6),{lon:122.0,lat:-3.9,teks:'<span class="bahaya">±6 ha lahan terbakar</span> · <span class="darat">Konawe</span><small>Rabu, 11 November</small>',panjang:200,arah:-1,sampai:F(8)+.2});
denyut(F(6),{lon:122.0,lat:-3.9,sampai:F(8)+2,warna:'--bahaya'});
// keduanya sekaligus
kam(F(8),110,-1,3.6,2.6,W/2,H/2-30);
teksLayar(F(9)+.4,FE(10),'<span class="air">basah</span> &amp; <span class="bahaya">kering</span> bersamaan',W/2,90,{ukuran:56});
// bibit siklon
kam(F(11)-.2,116,-9,4.2,2.4,W/2,H/2-30);
const [cx,cy]=titikPeta(114,-14),sik=el('g',{opacity:0},gTepi);
for(let k=0;k<4;k++)el('path',{d:'M0 0'+[...Array(60)].map((_,i)=>{const a=i/60*Math.PI*3+k*Math.PI/2,r=i*1.1;return `L${(Math.cos(a)*r).toFixed(1)} ${(Math.sin(a)*r).toFixed(1)}`;}).join(''),
  stroke:'rgba(255,255,255,.85)','stroke-width':3,fill:'none','stroke-linecap':'round'},sik);
const SR={r:0};tl.to(sik,{attr:{opacity:1},duration:.8},F(11)+.4);tl.to(sik,{attr:{opacity:0},duration:.6},F(13));
tl.fromTo(SR,{r:0},{r:-720,duration:FE(12)-F(11),ease:'none',immediateRender:false,onUpdate(){const [,,w]=vb();sik.setAttribute('transform',`translate(${cx} ${cy}) scale(${w/W*1.3}) rotate(${SR.r})`);}},F(11));
labelTitik(F(11)+.8,{lon:114,lat:-11.6,teks:'bibit <span class="bahaya">siklon tropis</span>',panjang:110,sampai:F(13)});
// patokan lama dicoret
judulTengah(F(13),FE(14)+.2,'<span id="patokan">"sudah November, pasti hujan"</span>');
{const j=$$('.judulTengah').slice(-1)[0];j.style.fontSize='70px';const s=el('svg',{width:1920,height:200,style:'position:absolute;left:0;top:10px;overflow:visible'});j.appendChild(s);
 const c=el('path',{d:'M330 50 L1590 50',stroke:'#ff6b5b','stroke-width':10,'stroke-linecap':'round'},s);gambarGaris(c,F(14),.6);}
const pC=panel(F(15),DUR,`<div class="alis">MULAI SEKARANG</div><div class="ket">cek kondisi <span class="darat">wilayahmu sendiri</span></div>`);
