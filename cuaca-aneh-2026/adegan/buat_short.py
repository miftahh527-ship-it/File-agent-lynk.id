# Rakit short/index.html (9:16) dari src.html + komponen.js + adegan/s1.js
import json,re
R='/home/user/File-agent-lynk.id/cuaca-aneh-2026/'
src=open(R+'src.html').read();FR=json.load(open(R+'adegan/frasa.json'));KOMP=open(R+'adegan/komponen.js').read()
P=json.load(open(R+'assets/peta/dunia.json'));D=json.load(open(R+'assets/peta/pantai-ne10m.json'))
data='const PETA='+json.dumps({k:v for k,v in P.items() if k!='bentuk'})+';\nconst PANTAI='+json.dumps(D['pantai'])+';\nconst PANTAI_KASAR='+json.dumps(D['pantai_kasar'])+';\nconst PANTAI_MENENGAH='+json.dumps(D['pantai_menengah'])+';\nconst PANTAI_SEDANG='+json.dumps(D['pantai_sedang'])+';\nconst PULAU='+json.dumps(D['pulau'])+';\n'
def potong(s,a,b,isi):
    i=s.index(a);j=s.index(b,i);return s[:i]+isi+s[j:]
k='s1';js=open(R+'adegan/s1.js').read();ph=FR[k]['frasa'];dur=round(.6+FR[k]['durasi']+1.2,2)
sfx=json.loads(re.search(r'// SFX: (\[.*\])',js).group(1));sfx=[[round(.6+ph[int(t[1:])]['at'],2) if isinstance(t,str) else t,n,v] for t,n,v in sfx]
for f in ph: f['teks']=re.sub(r'\b([A-Z]{3,}(?:-[A-Z]+)?)\b',lambda m:m.group(1) if m.group(1) in ('WMO','BMKG','BNPB','IOD') else m.group(1).lower(),f['teks'])
nas='const NASKAH='+json.dumps([{'at':round(.6+f['at'],2),'sampai':round(.6+f['sampai']-.05,2),'teks':f['teks'],'kunci':f['kunci']} for f in ph],ensure_ascii=False)+';\n'
s=src.replace('<title>Cuaca Aneh 2026 — Adegan 1</title>','<title>Cuaca Aneh 2026 — Short</title>')
for a,b in [('width:1920px;height:1080px;overflow:hidden','width:1080px;height:1920px;overflow:hidden'),('#peta{position:absolute;inset:0;width:1920px;height:1080px','#peta{position:absolute;inset:0;width:1080px;height:1920px'),
            ('<canvas id="hujan" width="1920" height="1080"','<canvas id="hujan" width="1080" height="1920"'),('<svg width="1920" height="1080" data-tata="dekor">','<svg width="1080" height="1920" data-tata="dekor">'),
            ('viewBox="0 0 7680 4320"','viewBox="0 0 7680 13653"'),('function vb(){const w=SW/C.z,h=SH/C.z;','function vb(){const w=SW/C.z,h=w*H/W;'),
            ('const ATAS={x:W/2,y:110},BAWAH={x:W/2,y:838};','const ATAS={x:W/2,y:300},BAWAH={x:W/2,y:1250};')]:
    assert a in s,a; s=s.replace(a,b)
s=re.sub(r'const W=1920,H=1080,DUR=[\d.]+,',f'const W=1080,H=1920,DUR={dur},',s)
s=potong(s,'const JANGKAR=[','let WARP=true;','const JANGKAR=[[0,0],[9999,9999]];\n')
s=potong(s,'const NASKAH=[','const suku=',nas)
css="""(function(){const st=document.createElement('style');st.textContent=`.panel{left:90px;top:250px;width:900px}.frasa{max-width:940px;font-size:56px}
.judulTengah{top:300px;font-size:100px;padding:0 60px}.judulTengah small{font-size:54px}.lt{font-size:46px}.panel .ket{font-size:42px}.panel .baris{font-size:40px}`;document.head.appendChild(st);})();\n"""
kor=('const PH='+json.dumps(ph,ensure_ascii=False)+';\n'+KOMP+'\n'+css+'/* ===== KOREOGRAFI SHORT ===== */\n'+js+
     '\nNASKAH.forEach((f,i)=>{if(ATAS_IDX.includes(i))f.pos=ATAS;});caption();\nWARP=false;tl.to({},{duration:.01},DUR);\n\n')
s=potong(s,'/* PEMBUKA: satu gerak kamera utuh','/* ---------- kontrol',kor)
s=s.replace('/* ================= KOREOGRAFI ADEGAN 1 (0:00–0:40) ================= */\nWARP=false;caption();WARP=true;\n// 1 · Pasifik dilihat miring dari ketinggian, kamera turun pelan\n','')
ap='window.AUDIO_PLAN = {vo:[{at:.6,src:"../assets/audio/s1.mp3",vol:1}],sfx:'+json.dumps([{'at':t,'src':f'../assets/audio/sfx-{n}.mp3','vol':v} for t,n,v in sfx])+',music:null};'
s=potong(s,'window.AUDIO_PLAN = {','var MF=',ap+'\n')
s=s.replace('/*PETADATA*/',data)
open(R+'short/index.html','w').write(s);json.dump({'dur':dur,'sfx':sfx},open(R+'short/audio.json','w'));print('short dur',dur,'sfx',len(sfx))
