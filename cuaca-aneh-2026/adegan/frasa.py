# Naskah (naskah-long.md) + jeda VO (silencedetect) → frasa caption berwaktu per adegan (adegan/frasa.json)
import re,json,subprocess
GANTI=[('dua ribu dua puluh enam','2026'),('dua ribu dua puluh tujuh','2027'),('dua ribu dua puluh lima','2025'),('dua ribu dua puluh tiga','2023'),
 ('dua ribu lima belas','2015'),('sembilan belas lima puluh','1950'),('sembilan puluh tujuh',"'97"),('dua puluh sembilan koma tujuh derajat Celsius','29,7 °C'),
 ('satu koma empat tujuh derajat','1,47 °C'),('Nino tiga koma empat','Niño 3.4'),('dua puluh sampai tiga puluh hari','20–30 hari'),('sampai tiga puluh hari','sampai 30 hari'),
 ('lima ratus dua puluh sembilan','529'),('enam puluh satu persen','61%'),('seratus sepuluh','110'),('sembilan puluh delapan','98'),
 ('tiga ratus lima puluh delapan milimeter','358 mm'),('tiga ratus milimeter','300 mm'),('seratus lima puluh milimeter','150 mm'),
 ('tujuh persen','7%'),('satu derajat','1 °C'),('dua belas November','12 November'),('enam hektare','6 hektare'),
 ('dua puluh November','20 November'),('dua ribu empat ratus delapan belas','2.418'),('sembilan puluh sembilan persen','99%'),
 ('enam ratus empat puluh','640'),('dua belas tahun','12 tahun'),('dua sampai tujuh tahun','2–7 tahun'),('El Nino','El Niño'),('La Nina','La Niña'),
 ('Sulawesi Tenggara','Sulawesi Tenggara')]
AIR={'banjir','hujan','air','laut','lautan','pasifik','awan','samudra','hindia','uap','sungai','genangan','basah','meluap'}
DARAT={'indonesia','sumatra','jawa','bali','aceh','langkat','konawe','besitang','amerika','selatan','bumi','kecamatan','petani','sawah'}
BAHAYA={'el','niño','kering','kemarau','panas','rekor','terkuat','kebakaran','terbakar','mundur','melemah','bencana','ekstrem','siklon','puncak','demam','berdarah','asap','naik','melonjak','terpanas','mendidihnya'}
def suku(w):
    w=w.lower();n=len(re.findall(r'[aiueo]+',w));return max(1,n)
def jeda(f):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-35dB:d=0.16','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
    # interval bersuara
    voiced=[];t=0.0
    for a,b in zip(st,en+[d]):
        if a>t+0.05: voiced.append([t,a])
        t=b
    if t<d-0.05: voiced.append([t,d])
    return voiced,d
s=open('naskah-long.md').read();OUT={}
for m in re.finditer(r'## ([as]\d+) — ([^\n]*)\n(.+?)(?:\n|$)',s):
    k,judul,teks=m.groups();teks=re.sub(r'\[[^\]]+\]\s*','',teks)
    # pecah frasa: di . ? ! : dan "..." ; koma hanya bila frasa > 7 kata
    kal=[x.strip() for x in re.split(r'(?<=[.?!:])\s+|\.\.\.\s*',teks) if x.strip()]
    fr=[]
    for c in kal:
        parts=[p.strip() for p in re.split(r',\s*',c)];buf=''
        for p in parts:
            cand=(buf+', '+p) if buf else p
            if len(cand.split())>7 and buf: fr.append(buf);buf=p
            else: buf=cand
        if buf: fr.append(buf)
    voiced,d=jeda(f'assets/audio/{k}.mp3');tot=sum(b-a for a,b in voiced)
    W=[sum(suku(w) for w in f.split()) for f in fr];S=sum(W)
    def peta(x):   # proporsi suku → detik nyata di dalam interval bersuara
        rem=x*tot
        for a,b in voiced:
            if rem<=b-a: return a+rem
            rem-=b-a
        return voiced[-1][1]
    acc=0;res=[]
    for f,w in zip(fr,W):
        a=peta(acc/S);acc+=w;b=peta(acc/S)
        disp=f
        for x,y in GANTI: disp=re.sub(x,y,disp,flags=re.I)
        disp=disp.rstrip('.,:;!').replace('"','').replace(' — ',' ')
        kunci={};n=0
        for w in disp.split():
            ww=w.strip(',.?!:;"').lower()
            c='air' if ww in AIR else 'darat' if ww in DARAT else 'bahaya' if (ww in BAHAYA or re.search(r'\d',ww)) else None
            if c and n<3: kunci[w.strip(',.?!:;"')]=c;n+=1
        res.append({'at':round(a,2),'sampai':round(b,2),'teks':disp,'kunci':kunci})
    OUT[k]={'judul':judul,'durasi':round(d,2),'frasa':res}
json.dump(OUT,open('adegan/frasa.json','w'),ensure_ascii=False,indent=0)
for k,v in OUT.items():
    print(f"== {k} {v['judul']} ({v['durasi']}s)")
    for i,f in enumerate(v['frasa']): print(f"  {i:2d} {f['at']:6.2f}-{f['sampai']:6.2f} {f['teks']}")
