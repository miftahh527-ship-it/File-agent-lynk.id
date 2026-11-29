/* ===== KOMPONEN INSTRUMEN (adegan 2–11) — semua deterministik, terikat timeline =====
   Panel kaca di kanan (lajur x 1180–1810, y 140–760) supaya tidak bertabrakan dengan caption (y ≥ 838). */
(function(){const st=document.createElement('style');st.textContent=`
.panel{position:absolute;left:1170px;top:150px;width:640px;padding:34px 40px 36px;box-sizing:border-box;border-radius:26px;opacity:0;
  background:linear-gradient(160deg,rgba(10,30,48,.78),rgba(6,20,34,.7));border:1px solid rgba(255,255,255,.16);
  box-shadow:0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.12);color:#fff;font-weight:700}
.panel.kiri{left:110px}
.panel .alis{font-size:26px;letter-spacing:.28em;font-weight:800;opacity:.75;margin-bottom:18px}
.panel .besar{font-size:118px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums;color:var(--bahaya)}
.panel .besar small{font-size:52px;margin-left:10px}
.panel .ket{font-size:36px;font-weight:700;line-height:1.25;margin-top:14px}
.panel .sumber{font-size:24px;font-weight:600;opacity:.6;margin-top:18px;letter-spacing:.04em}
.panel svg{display:block;overflow:visible}
.panel .baris{display:flex;align-items:center;gap:22px;font-size:34px;margin:14px 0;opacity:0}
.panel .cek{width:44px;height:44px;border-radius:50%;border:3px solid var(--air);display:flex;align-items:center;justify-content:center;flex:none}
.judulTengah{position:absolute;left:0;right:0;top:330px;text-align:center;font-weight:800;font-size:96px;line-height:1.1;opacity:0;text-shadow:0 6px 30px rgba(0,0,0,.6)}
.judulTengah small{display:block;font-size:44px;margin-top:20px;opacity:.9}
`;document.head.appendChild(st);})();
const T0=.6;                                   // VO mulai di detik 0,6 adegan
const F=i=>T0+PH[i].at, FE=i=>T0+PH[i].sampai;   // awal / akhir frasa ke-i
function buatEl(html,cls='panel',induk='#stage'){const d=document.createElement('div');d.className=cls;d.innerHTML=html;
  $(induk).insertBefore(d,$('#lapisLabel'));return d;}
function muncul(el,at,sampai,{dx=40,dy=0}={}){tl.fromTo(el,{opacity:0,x:dx,y:dy},{opacity:1,x:0,y:0,duration:.55,ease:'power3.out',immediateRender:false},at);
  if(sampai!=null)tl.to(el,{opacity:0,x:-dx*.5,duration:.4,ease:'power2.in'},sampai);return el;}
function panel(at,sampai,html,o={}){const p=buatEl(html,'panel'+(o.kiri?' kiri':''));if(o.top!=null)p.style.top=o.top+'px';if(o.w)p.style.width=o.w+'px';
  return muncul(p,at,sampai,{dx:o.kiri?-40:40});}
function hitung(el,at,dari,ke,dur=1.4,fmt=v=>Math.round(v).toLocaleString('id-ID')){const o={v:dari};el.textContent=fmt(dari);
  tl.fromTo(o,{v:dari},{v:ke,duration:dur,ease:'power2.out',immediateRender:false,onUpdate(){el.textContent=fmt(o.v);}},at);}
function judulTengah(at,sampai,html){return muncul(buatEl(html,'judulTengah'),at,sampai,{dx:0,dy:20});}
function gambarGaris(path,at,dur=1.2,ease='power1.inOut'){const L=path.getTotalLength();path.style.strokeDasharray=L;path.style.strokeDashoffset=L;
  tl.fromTo(path,{strokeDashoffset:L},{strokeDashoffset:0,duration:dur,ease,immediateRender:false},at);}
const svgEl=(w,h,induk)=>{const s=el('svg',{width:w,height:h,viewBox:`0 0 ${w} ${h}`});induk.appendChild(s);return s;};
/* ikon garis sederhana (grid 48, satu tebal garis) */
const IKON={
  padi:'M24 44V14M24 22c-6-2-9-7-9-12 6 1 9 6 9 12zm0 6c6-2 9-7 9-12-6 1-9 6-9 12zm0 6c-6-2-9-7-9-12 6 1 9 6 9 12z',
  karung:'M14 12h20l-3 5c5 4 7 10 7 16 0 7-6 11-14 11S10 40 10 33c0-6 2-12 7-16z M18 30h12',
  harga:'M6 26 26 6h14v14L20 40z M33 13a1 1 0 1 0 0 .1 M40 34l4-6 4 6M44 28v14',
  kalender:'M8 12h32v30H8z M8 20h32 M16 6v10M32 6v10 M18 30h4M28 30h4M18 36h4',
  air:'M24 6c8 11 13 18 13 25a13 13 0 0 1-26 0c0-7 5-14 13-25z',
  api:'M24 44c-9 0-14-6-14-13 0-9 9-12 9-22 6 4 7 9 6 13 3-2 4-5 4-8 6 5 9 11 9 17 0 7-5 13-14 13z',
  sumur:'M10 20h28M14 20v22h20V20 M24 6v14 M18 6h12',
  termo:'M20 8a4 4 0 0 1 8 0v22a8 8 0 1 1-8 0z M24 30v-14',
  pasar:'M8 16h32l-3 26H11z M16 16a8 8 0 0 1 16 0',
  tagihan:'M12 6h24v36l-4-3-4 3-4-3-4 3-4-3-4 3z M18 16h12M18 24h12M18 32h8',
  udara:'M6 18h24a6 6 0 1 0-6-6 M6 26h32a6 6 0 1 1-6 6 M6 34h14',
  pesawat:'M4 28l16-4 8-16h4l-2 14 12-3 4-5h3l-2 9 2 9h-3l-4-5-12-3 2 14h-4l-8-16-16-4z',
  siklon:'M24 24m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M24 4c-10 0-18 8-18 18 M24 44c10 0 18-8 18-18 M44 24c0-10-8-18-18-18 M4 24c0 10 8 18 18 18',
  ponsel:'M14 4h20a3 3 0 0 1 3 3v34a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z M21 39h6',
  saluran:'M6 14h36v8H6z M10 22v18M38 22v18 M18 30c2 3 4 3 6 0s4-3 6 0',
  evakuasi:'M28 8a4 4 0 1 0 0 .1 M24 16l-6 10 6 4-2 12 M24 16l8 8 6-2 M22 30l-8 10 M6 42h10l4-6',
  tas:'M12 16h24v26H12z M18 16v-5a6 6 0 0 1 12 0v5 M12 26h24 M22 26v4h4v-4',
  nyamuk:'M24 18v14 M24 18a4 4 0 1 0 0 .1 M24 22l-12-8M24 22l12-8 M24 28l-10 8M24 28l10 8 M24 32l-6 10M24 32l6 10',
  bagikan:'M36 16a6 6 0 1 0 0-.1 M12 24a6 6 0 1 0 0 .1 M36 40a6 6 0 1 0 0-.1 M18 21l13-6M18 27l13 6',
  komentar:'M8 10h32v22H22l-10 8v-8H8z M16 18h16M16 24h10'};
function ikon(nama,ukuran=72,warna='#fff'){const s=el('svg',{width:ukuran,height:ukuran,viewBox:'0 0 48 48'});
  el('path',{d:IKON[nama],fill:'none',stroke:warna,'stroke-width':2.6,'stroke-linecap':'round','stroke-linejoin':'round'},s);return s;}
/* baris daftar (ikon + teks) yang muncul satu per satu */
function baris(p,nama,teks,at,warna){const r=document.createElement('div');r.className='baris';r.appendChild(ikon(nama,64,warna||'#fff'));
  const t=document.createElement('div');t.innerHTML=teks;r.appendChild(t);p.appendChild(r);
  tl.fromTo(r,{opacity:0,x:24},{opacity:1,x:0,duration:.45,ease:'power2.out',immediateRender:false},at);return r;}
/* panah angin di peta (ruang PETA): garis putus-putus berjalan, ikut kamera */
const ANGIN=[];
function panahAngin(lon1,lat1,lon2,lat2,at,{sampai=null,warna='#ffffff',lebar=5.5}={}){const [x1,y1]=titikPeta(lon1,lat1),[x2,y2]=titikPeta(lon2,lat2);
  const g=el('g',{opacity:0},gTepi),mx=(x1+x2)/2,my=(y1+y2)/2-Math.abs(x2-x1)*.06;
  const p=el('path',{d:`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`,stroke:warna,fill:'none','stroke-linecap':'round',style:`filter:drop-shadow(0 0 4px rgba(0,0,0,.5))`},g);
  const a=Math.atan2(y2-my,x2-mx),h=el('path',{fill:'none',stroke:warna,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  const A={g,p,h,x2,y2,a,lebar,o:{off:0,k:1}};ANGIN.push(A);
  tl.fromTo(g,{attr:{opacity:0}},{attr:{opacity:1},duration:.5,immediateRender:false},at);
  tl.fromTo(A.o,{off:0},{off:-400,duration:4,ease:'none',repeat:Math.max(0,Math.ceil(((sampai??DUR)-at)/4)),immediateRender:false},at);
  if(sampai!=null)tl.to(g,{attr:{opacity:0},duration:.5},sampai);return A;}
function gambarAngin(){const [,,w]=vb();for(const A of ANGIN){const k=w/W,lw=A.lebar*k*A.o.k;A.p.setAttribute('stroke-width',lw);
  A.p.setAttribute('stroke-dasharray',`${18*k} ${14*k}`);A.p.setAttribute('stroke-dashoffset',A.o.off*k);
  const s=16*k,b1=A.a+2.6,b2=A.a-2.6;A.h.setAttribute('stroke-width',lw);
  A.h.setAttribute('d',`M${A.x2+Math.cos(b1)*s} ${A.y2+Math.sin(b1)*s}L${A.x2} ${A.y2}L${A.x2+Math.cos(b2)*s} ${A.y2+Math.sin(b2)*s}`);}}
gsap.ticker.add(gambarAngin);const _ac=applyCam;applyCam=function(){_ac();gambarAngin();};
/* gumpalan (laut hangat / dingin) di ruang peta */
function gumpal(lon,lat,{rx=200,ry=60,warna='hangat',op=0}={}){const [x,y]=titikPeta(lon,lat);
  if(warna==='dingin'&&!$('#dingin')){const g=el('radialGradient',{id:'dingin'},defs);[[0,'#4fc3ff',.85],[.5,'#2a8fd6',.5],[1,'#1a5fa0',0]].forEach(([o,c,a])=>el('stop',{offset:o,'stop-color':c,'stop-opacity':a},g));}
  return el('ellipse',{cx:x,cy:y,rx,ry,fill:`url(#${warna})`,opacity:op,style:'mix-blend-mode:hard-light;filter:blur(18px)'},svg.insertBefore(el('g'),gDarat));}
const geserKe=(node,lon,lat,at,dur=3,ease='sine.inOut')=>{const [x,y]=titikPeta(lon,lat);tl.to(node,{attr:{cx:x,cy:y},duration:dur,ease},at);};
/* kelompok awan yang berpindah (ruang peta) */
function awanKelompok(lon,lat,n=5,uk=120,seed=0){const g=el('g',{opacity:0},gAwan);const [x,y]=titikPeta(lon,lat);
  for(let i=0;i<n;i++){const w=uk*(.6+rnd(seed+i,5)*.8),h=w*.7,dx=(rnd(seed+i,6)-.5)*uk*2.4,dy=(rnd(seed+i,7)-.5)*uk*.9;
    el('image',{href:AWT[(seed+i)%4],x:x+dx-w/2,y:y+dy-h/2,width:w,height:h,opacity:.95},g);}return g;}
/* hujan lokal di posisi peta (pakai kanvas #hujan) */
function hujanDi(lon,lat,at,sampai,r=260){const P={p:0};tl.fromTo('#hujan',{opacity:0},{opacity:1,duration:.5,immediateRender:false},at);tl.to('#hujan',{opacity:0,duration:.5},sampai);
  const [mx,my]=titikPeta(lon,lat);tl.fromTo(P,{p:0},{p:(sampai-at)*1.6,duration:sampai-at,ease:'none',immediateRender:false,
    onUpdate(){const [sx,sy]=toScreen(mx,my);HJ.cx=sx;HJ.cy=sy;HJ.r=r;HJ.p=P.p;gambarHujan();}},at);}
/* kabut asap (layar) */
function kabutAsap(at,sampai,op=.55){let d=$('#asap');if(!d){d=buatEl('','',"#stage");d.id='asap';d.dataset.tata='dekor';
  Object.assign(d.style,{position:'absolute',inset:0,pointerEvents:'none',opacity:0,background:'radial-gradient(70% 60% at 45% 55%,rgba(150,140,125,.85),rgba(110,105,95,.55) 60%,rgba(80,78,74,.35))',mixBlendMode:'normal'});}
  tl.fromTo(d,{opacity:0},{opacity:op,duration:1.2,immediateRender:false},at);tl.to(d,{opacity:0,duration:1},sampai);}
/* label teks bebas di posisi layar (tanpa garis) */
function teksLayar(at,sampai,html,x,y,{ukuran=44,rata='center'}={}){const d=buatEl(html,'lt');d.dataset.bolehTumpuk='';
  Object.assign(d.style,{left:x+'px',top:y+'px',fontSize:ukuran+'px',textAlign:rata,transform:rata==='center'?'translateX(-50%)':'none'});
  tl.fromTo(d,{opacity:0,y:10},{opacity:1,y:0,duration:.4,immediateRender:false},at);if(sampai!=null)tl.to(d,{opacity:0,duration:.3},sampai);return d;}
/* kamera: pindah ke (lon,lat) dengan zoom, titik diletakkan di posisi layar sx,sy */
const kam=(at,lon,lat,z,dur=2.4,sx=W/2,sy=H/2,ease='power2.inOut')=>zoom(at,...fokus(lon,lat,z,sx,sy),dur,ease);
function kamAwal(lon,lat,z,sx=W/2,sy=H/2,tilt=0){const f=fokus(lon,lat,z,sx,sy);Object.assign(C,{x:f[0],y:f[1],z:f[2],tilt});[C._x,C._y,C._z]=f;}
