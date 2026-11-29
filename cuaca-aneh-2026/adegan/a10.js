// SFX: [["F2","ping",0.35],["F6","ping",0.35],["F8","ping",0.35],["F10","ping",0.35],["F13","ping",0.4]]
const ATAS_IDX=[];
kamAwal(110,-7,6,1250,H/2,18);miring(0,0,3);kam(0,110,-7.1,7.2,DUR-1,1250,H/2,'sine.inOut');
const pD=panel(F(1),DUR,`<div class="alis">SIAP SEBELUM PUNCAK HUJAN</div>`,{kiri:true,w:760,top:120});
const item=[['ponsel','Pantau peringatan dini <span class="air">BMKG</span>',F(2)],['saluran','Bersihkan saluran air &amp; talang',F(6)],
 ['evakuasi','Kenali jalur <span class="bahaya">evakuasi</span>',F(8)],['tas','Siapkan <span class="darat">tas siaga</span>',F(10)],['nyamuk','Cegah <span class="bahaya">demam berdarah</span>: buang genangan',F(13)]];
item.forEach(([ik,t,a],i)=>{const r=baris(pD,ik,`<b style="color:var(--darat)">${i+1}</b>&nbsp; ${t}`,a,'#fff');r.style.fontSize='32px';
  const c=document.createElement('div');c.className='cek';c.innerHTML='<svg width="26" height="26" viewBox="0 0 26 26"><path d="M5 13l5 5 11-12" fill="none" stroke="#7fd6ff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  c.style.opacity=0;r.appendChild(c);tl.to(c,{opacity:1,duration:.35},a+1.2);});
// ponsel: aplikasi Info BMKG (ilustrasi)
const pH=buatEl(`<div style="font-size:22px;opacity:.7;letter-spacing:.2em">INFO BMKG · ILUSTRASI</div><div style="font-size:30px;margin:14px 0 18px">Peringatan cuaca<br>tingkat kecamatan</div>
 <div class="lv" style="background:#e8c547;color:#222">Waspada</div><div class="lv" style="background:#ff8a3d">Siaga</div><div class="lv" style="background:#e5484d">Awas</div>
 <div style="font-size:22px;opacity:.7;margin-top:16px">beberapa jam ke depan</div>`,'ponselUI');
Object.assign(pH.style,{position:'absolute',left:'1230px',top:'130px',width:'380px',height:'620px',boxSizing:'border-box',padding:'60px 34px',borderRadius:'48px',
 background:'linear-gradient(170deg,#11263a,#0a1826)',border:'6px solid #dfe7ef',boxShadow:'0 30px 70px rgba(0,0,0,.5)',color:'#fff',fontWeight:'700',opacity:0});
pH.querySelectorAll('.lv').forEach(e=>Object.assign(e.style,{padding:'16px 22px',borderRadius:'16px',fontSize:'30px',fontWeight:'800',margin:'12px 0'}));
muncul(pH,F(3),F(6)+.2,{dx:60});
