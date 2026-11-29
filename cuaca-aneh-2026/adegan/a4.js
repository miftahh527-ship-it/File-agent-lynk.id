// SFX: [["F2","ping",0.3],["F5","swell",0.3],["F11","whoosh",0.3],["F15","swell",0.4]]
const ATAS_IDX=[];
kamAwal(-160,2,1.6,640,H/2-30,15);miring(0,0,2.4);kam(0,-160,2,1.8,4,640,H/2-30);
// gelombang El Niño berulang
const pW=panel(F(1),F(4)+.2,`<div class="alis">EL NIÑO DATANG &amp; PERGI</div><div id="gel"></div><div class="ket">setiap <span class="bahaya">2–7 tahun</span></div><div class="sumber">Ilustrasi pola, bukan data</div>`);
{const s=svgEl(560,200,pW.querySelector('#gel'));el('line',{x1:0,y1:100,x2:560,y2:100,stroke:'rgba(255,255,255,.35)','stroke-width':2},s);
 let d='M0 100';const puncak=[60,190,280,420,520];let x=0;puncak.forEach(p=>{d+=` C${p-30} 100 ${p-25} 20 ${p} 20 S${p+30} 100 ${p+45} 100`;x=p+45;});d+=' L560 100';
 const g=el('path',{d,fill:'none',stroke:'#ff8a5b','stroke-width':5,'stroke-linecap':'round'},s);gambarGaris(g,F(2),2.4);}
// 12 tahun terpanas
const pB=panel(F(5),F(11)-.2,`<div class="alis">12 TAHUN TERPANAS · WMO</div><div id="blok"></div><div class="ket">2015–2026 = <span class="bahaya">terpanas</span> sejak pengukuran modern</div>`);
{const s=svgEl(560,150,pB.querySelector('#blok'));for(let i=0;i<12;i++){const x=i*46,th=2015+i,b=el('rect',{x,y:20,width:38,height:80,rx:6,fill:'#ff6a3a',opacity:0},s);
  const t=el('text',{x:x+19,y:130,fill:'#fff','font-size':18,'font-weight':700,'text-anchor':'middle',opacity:0},s);t.textContent="'"+String(th).slice(2);
  tl.to([b,t],{attr:{opacity:1},duration:.25},F(6)+i*.18);
  if(th===2025){const r=el('rect',{x:x-5,y:14,width:48,height:92,rx:9,fill:'none',stroke:'#7fd6ff','stroke-width':4,opacity:0},s);tl.to(r,{attr:{opacity:1},duration:.4},F(8));
   const l=el('text',{x:x+19,y:6,fill:'#7fd6ff','font-size':20,'font-weight':800,'text-anchor':'middle',opacity:0},s);l.textContent='La Niña';tl.to(l,{attr:{opacity:1},duration:.4},F(9));}}}
// panas tersimpan di lautan
kam(F(11)-.3,170,-5,1.15,3.4,W/2,H/2);miring(F(11)-.3,24,3);
const lautPanas=gumpal(170,-5,{rx:2200,ry:700,op:0});tl.to(lautPanas,{attr:{opacity:.55},duration:3},F(13));
labelTitik(F(13)+.5,{lon:-170,lat:-12,teks:'panas tersimpan di <span class="air">lautan</span>',panjang:130,sampai:F(15)});
// panci di atas kompor
const pP=panel(F(15)-.2,DUR,`<div class="alis">ANALOGI</div><div id="panci"></div><div class="ket" id="didih" style="opacity:0">air sudah hangat + api besar = <span class="bahaya">cepat mendidih</span></div>`);
{const s=svgEl(560,300,pP.querySelector('#panci'));
 el('path',{d:'M130 80h300v120a40 40 0 0 1-40 40H170a40 40 0 0 1-40-40z',fill:'rgba(255,255,255,.12)',stroke:'#fff','stroke-width':4},s);
 el('path',{d:'M110 80h340',stroke:'#fff','stroke-width':6,'stroke-linecap':'round'},s);
 el('rect',{x:140,y:110,width:280,height:115,rx:20,fill:'#2f8fd0',opacity:.85},s);
 const api=el('g',{},s);for(let i=0;i<5;i++){el('path',{d:`M${190+i*45} 290c-14 0-20-10-20-20 0-12 10-16 12-30 8 6 10 12 8 18 4-3 6-7 6-11 8 7 14 15 14 23 0 10-8 20-20 20z`,fill:'#ff7a2a'},api);}
 api.setAttribute('transform','translate(0 290) scale(1 .45) translate(0 -290)');tl.to(api,{attr:{transform:'translate(0 290) scale(1 1.25) translate(0 -290)'},duration:1.2,ease:'back.out(2)'},F(15)+.8);
 for(let i=0;i<7;i++){const u=el('path',{d:`M${170+i*38} 70c-8-12 8-18 0-32`,fill:'none',stroke:'rgba(255,255,255,.75)','stroke-width':4,'stroke-linecap':'round',opacity:0},s);
  tl.fromTo(u,{attr:{opacity:0},y:0},{attr:{opacity:.9},y:-26,duration:1.2,repeat:3,ease:'none',immediateRender:false},F(16)+i*.12);}
 for(let i=0;i<10;i++){const b=el('circle',{cx:165+rnd(i,2)*230,cy:215,r:5+rnd(i,3)*6,fill:'#cfeeff',opacity:0},s);
  tl.fromTo(b,{attr:{cy:215,opacity:0}},{attr:{cy:120,opacity:.9},duration:.7,repeat:3,ease:'power1.in',immediateRender:false},F(17)+rnd(i,4)*.6);}
 tl.to(pP.querySelector('#didih'),{opacity:1,duration:.5},F(17));}
