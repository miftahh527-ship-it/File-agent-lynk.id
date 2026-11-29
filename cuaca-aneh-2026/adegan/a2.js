// SFX: [[0.9,"whoosh",0.3],["F6","swell",0.35],["F8","whoosh",0.3],["F12","whoosh",0.3]]
const ATAS_IDX=[];
// Pasifik dari atas: Indonesia kiri, Amerika kanan
kamAwal(-175,2,1.75,W/2,H/2-40,18);miring(0,0,2.6);kam(0,-175,2,1.9,3,W/2,H/2-40);
const kolam=gumpal(150,0,{rx:520,ry:120,op:0});tl.to(kolam,{attr:{opacity:.85},duration:1.5},F(3));
// angin pasat timur → barat
const ang=[[-95,6,-165,6],[-100,-1,-175,-1],[-105,-8,-170,-8],[-170,3,160,3],[-175,-4,155,-4]].map((a,i)=>panahAngin(...a,F(2)+i*.15,{sampai:F(7)+1.2}));
labelTitik(F(2)+.3,{lon:-140,lat:10,teks:'angin <span class="air">timur → barat</span>',panjang:120,sampai:F(4)});
labelTitik(F(3)+.4,{lon:150,lat:0,teks:'air laut <span class="bahaya">hangat</span>',panjang:150,arah:1,sampai:F(6)});
// air hangat menguap → awan & hujan di Indonesia
const awanIndo=awanKelompok(118,0,7,260,3);tl.to(awanIndo,{attr:{opacity:1},duration:1.4},F(4));
kam(F(4),125,-1,4.0,2.4,W/2,H/2-30);hujanDi(115,-2,F(5),F(6)+.4,300);
// El Niño: angin melemah
kam(F(6)-.2,-175,0,1.9,2.4,W/2,H/2-40);
ang.forEach(A=>{tl.to(A.o,{k:.35,duration:1.2},F(7));tl.to(A.g,{attr:{opacity:.35},duration:1.2},F(7));});
labelTitik(F(7)+.2,{lon:-150,lat:9,teks:'angin <span class="bahaya">melemah</span>',panjang:120,sampai:F(8)+.8});
// air hangat & awan pindah ke timur
geserKe(kolam,-120,-1,F(8),4.2);kam(F(8),-140,0,2.1,4.4,W/2,H/2-40);
labelTitik(F(9)+.2,{lon:-78,lat:-10,teks:'<span class="darat">Amerika Selatan</span>',panjang:120,arah:1,sampai:F(12)});
const [ax,ay]=titikPeta(118,0),[bx,by]=titikPeta(-125,1);tl.to(awanIndo,{attr:{transform:`translate(${bx-ax} ${by-ay})`},duration:3.6,ease:'sine.inOut'},F(10));
// kembali ke Indonesia: kering
kam(F(12)-.3,118,-2,4.2,2.6,W/2,H/2-30);
tl.to(gKeringIndo,{attr:{opacity:.95},duration:1.6},F(12)+.8);garisTepi(PULAU.nusantara,F(12)+.6,{warna:'darat',w:2.5,dur:1.6,sampai:FE(14)});
labelTitik(F(13)+.4,{lon:113.5,lat:-1.5,teks:'<span class="bahaya">kemarau panjang</span>',panjang:150,sampai:FE(14)});
denyut(F(14),{lon:111.5,lat:-1.8,sampai:DUR,warna:'--bahaya'});denyut(F(14)+.3,{lon:102.5,lat:-1.6,sampai:DUR,warna:'--bahaya'});
