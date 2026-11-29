# Rakit halaman adegan N (adegan/aN.html) dari src.html (mesin adegan 1) + komponen.js + aN.js + frasa.json
import json,re,sys
R='/home/user/File-agent-lynk.id/cuaca-aneh-2026/'
src=open(R+'src.html').read();FR=json.load(open(R+'adegan/frasa.json'));KOMP=open(R+'adegan/komponen.js').read()
P=json.load(open(R+'assets/peta/dunia.json'));D=json.load(open(R+'assets/peta/pantai-ne10m.json'))
data='const PETA='+json.dumps({k:v for k,v in P.items() if k!='bentuk'})+';\nconst PANTAI='+json.dumps(D['pantai'])+';\nconst PANTAI_KASAR='+json.dumps(D['pantai_kasar'])+';\nconst PANTAI_MENENGAH='+json.dumps(D['pantai_menengah'])+';\nconst PANTAI_SEDANG='+json.dumps(D['pantai_sedang'])+';\nconst PULAU='+json.dumps(D['pulau'])+';\n'
def potong(s,a,b,isi):
    i=s.index(a);j=s.index(b,i);return s[:i]+isi+s[j:]
for k in (sys.argv[1:] or [x for x in FR]):
    js=open(R+f'adegan/{k}.js').read();ph=FR[k]['frasa'];dur=round(.6+FR[k]['durasi']+1.0,2)
    m=re.search(r'// SFX: (\[.*\])',js);sfx=json.loads(m.group(1)) if m else []
    def wkt(t): return round(.6+ph[int(t[1:])]['at'],2) if isinstance(t,str) else t
    sfx=[[wkt(t),n,v] for t,n,v in sfx]
    for f in ph:
        f['teks']=re.sub(r'\b([A-Z]{3,}(?:-[A-Z]+)?)\b',lambda m:m.group(1) if m.group(1) in ('WMO','BMKG','BNPB','IOD') else m.group(1).lower(),f['teks'])
    nas='const NASKAH='+json.dumps([{'at':round(.6+f['at'],2),'sampai':round(.6+f['sampai']-.05,2),'teks':f['teks'],'kunci':f['kunci']} for f in ph],ensure_ascii=False)+';\n'
    s=src.replace('<title>Cuaca Aneh 2026 — Adegan 1</title>',f'<title>Cuaca Aneh 2026 — {FR[k]["judul"]}</title>')
    s=re.sub(r'const W=1920,H=1080,DUR=[\d.]+,',f'const W=1920,H=1080,DUR={dur},',s)
    s=potong(s,'const JANGKAR=[','let WARP=true;','const JANGKAR=[[0,0],[9999,9999]];\n')
    s=potong(s,'const NASKAH=[','const suku=',nas)
    kor=('const PH='+json.dumps(ph,ensure_ascii=False)+';\n'+KOMP+'\n/* ===== KOREOGRAFI '+k+' ===== */\n'+js+
         '\nNASKAH.forEach((f,i)=>{if(ATAS_IDX.includes(i))f.pos=ATAS;});caption();\nWARP=false;tl.to({},{duration:.01},DUR);\n\n')
    s=potong(s,'/* PEMBUKA: satu gerak kamera utuh','/* ---------- kontrol',kor)
    # hapus koreografi adegan 1 yang tersisa sebelum PEMBUKA (caption() & komentar judul)
    s=s.replace('/* ================= KOREOGRAFI ADEGAN 1 (0:00–0:40) ================= */\nWARP=false;caption();WARP=true;\n// 1 · Pasifik dilihat miring dari ketinggian, kamera turun pelan\n','')
    ap='window.AUDIO_PLAN = {vo:[{at:.6,src:"../assets/audio/'+k+'.mp3",vol:1}],sfx:'+json.dumps([{'at':t,'src':f'../assets/audio/sfx-{n}.mp3','vol':v} for t,n,v in sfx])+',music:null};'
    s=potong(s,'window.AUDIO_PLAN = {','var MF=',ap+'\n')
    s=s.replace('/*PETADATA*/',data)
    open(R+f'adegan/{k}.html','w').write(s);json.dump({'dur':dur,'sfx':sfx},open(R+f'adegan/{k}.audio.json','w'))
    print(k,'dur',dur,'sfx',len(sfx))
