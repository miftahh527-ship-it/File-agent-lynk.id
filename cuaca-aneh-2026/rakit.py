# Rakit video long & Short dari render per adegan (vid/<k>.mp4) + audio (VO, SFX, musik).
#   python3 rakit.py <folder-render> long|short
import json,re,subprocess,sys,math,os
R=os.path.dirname(os.path.abspath(__file__))+'/';V=sys.argv[1].rstrip('/')+'/';MODE=sys.argv[2]
FF=['ffmpeg','-nostdin','-y','-v','error']
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def mix_adegan(items,d,out):           # items: [(at,src,vol)] → wav sepanjang d detik
    ins=[];flt=[]
    for i,(at,src,vol) in enumerate(items):
        ins+=['-i',src];ms=int(at*1000);flt.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol},adelay={ms}|{ms}[a{i}]")
    flt.append(''.join(f'[a{i}]' for i in range(len(items)))+f"amix=inputs={len(items)}:normalize=0:duration=longest,apad,atrim=0:{d:.3f}[o]")
    subprocess.run(FF+ins+['-filter_complex',';'.join(flt),'-map','[o]','-ar','48000',out],check=True)
def musik(total,out,vol=.12):          # ulang music-asli.mp3 dengan sambungan silang 3 dtk → panjang total
    src=R+'assets/audio/music-asli.mp3';m=dur(src);n=math.ceil(total/(m-3))+1
    flt=''.join(f'[{i}:a]' for i in range(n));chain=[];prev='[0:a]'
    for i in range(1,n): chain.append(f"{prev}[{i}:a]acrossfade=d=3[m{i}]");prev=f'[m{i}]'
    chain.append(f"{prev}atrim=0:{total:.3f},afade=t=in:d=2,afade=t=out:st={total-3:.3f}:d=3,volume={vol}[o]")
    subprocess.run(FF+sum([['-i',src] for _ in range(n)],[])+['-filter_complex',';'.join(chain),'-map','[o]','-ar','48000',out],check=True)
def akhir(video,ucapan,mus,out):       # gabung video + (ucapan + musik) → loudnorm −14 LUFS
    subprocess.run(FF+['-i',video,'-i',ucapan,'-i',mus,'-filter_complex',
      '[1:a][2:a]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]','-map','0:v','-map','[a]',
      '-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',out],check=True)
if MODE=='long':
    K=['a1']+[f'a{i}' for i in range(2,12)];X=.5          # durasi transisi memudar antaradegan
    s=open(R+'src.html').read();i=s.index('window.AUDIO_PLAN = {');blk=s[i:s.index('};',i)]
    a1=[(float(a),R+src,float(v)) for a,src,v in re.findall(r"at:\s*([\d.]+),\s*src:'([^']+)',\s*vol:([\d.]+)",blk)]
    wav=[];D=[]
    for k in K:
        d=dur(V+f'{k}.mp4');D.append(d)
        if k=='a1': items=a1
        else:
            A=json.load(open(R+f'adegan/{k}.audio.json'));items=[(.6,R+f'assets/audio/{k}.mp3',1)]+[(t,R+f'assets/audio/sfx-{n}.mp3',v) for t,n,v in A['sfx']]
        mix_adegan(items,d,V+f'{k}.wav');wav.append(V+f'{k}.wav')
    # video: rantai xfade; audio: rantai acrossfade
    ins=sum([['-i',V+f'{k}.mp4'] for k in K],[]);fv=[];fa=[];off=0;pv='[0:v]';pa='[0:a]'
    for j in range(1,len(K)):
        off+=D[j-1]-X;fv.append(f"{pv}[{j}:v]xfade=transition=fade:duration={X}:offset={off:.3f}[v{j}]");pv=f'[v{j}]'
    subprocess.run(FF+ins+['-filter_complex',';'.join(fv),'-map',pv,'-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',V+'long-video.mp4'],check=True)
    insa=sum([['-i',w] for w in wav],[])
    for j in range(1,len(K)): fa.append(f"{pa}[{j}:a]acrossfade=d={X}:c1=tri:c2=tri[x{j}]");pa=f'[x{j}]'
    subprocess.run(FF+insa+['-filter_complex',';'.join(fa),'-map',pa,'-ar','48000',V+'long-ucapan.wav'],check=True)
    T=dur(V+'long-video.mp4');musik(T,V+'long-musik.wav')
    akhir(V+'long-video.mp4',V+'long-ucapan.wav',V+'long-musik.wav',R+'cuaca-aneh-2026.mp4')
    mulai=[0];[mulai.append(mulai[-1]+D[j]-X) for j in range(len(K)-1)]
    json.dump({'adegan':K,'durasi':D,'mulai':mulai,'total':T},open(R+'urutan-long.json','w'),indent=1)
    print('long',round(T,2),'dtk; mulai adegan:',[round(m,1) for m in mulai])
else:
    A=json.load(open(R+'short/audio.json'));d=dur(V+'s1.mp4')
    items=[(.6,R+'assets/audio/s1.mp3',1)]+[(t,R+f'assets/audio/sfx-{n}.mp3',v) for t,n,v in A['sfx']]
    mix_adegan(items,d,V+'s1.wav');musik(d,V+'s1-musik.wav',.11)
    akhir(V+'s1.mp4',V+'s1.wav',V+'s1-musik.wav',R+'short/cuaca-aneh-2026-short.mp4');print('short',round(d,2),'dtk')
