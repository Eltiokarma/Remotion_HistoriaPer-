import json,subprocess,numpy as np,re
V4='/home/user/Remotion_HistoriaPer-/historia/videos/shorts/ep1/sh03/v4/voz/sh03_v4_voz.mp3'
def load(f,ss=None,t=None):
  cmd=['ffmpeg','-v','error']+(['-ss',str(ss),'-t',str(t)] if ss is not None else [])+['-i',f,'-ac','1','-ar','44100','-f','f32le','-']
  return np.frombuffer(subprocess.run(cmd,capture_output=True).stdout,dtype=np.float32)
def banda(x):
  X=np.abs(np.fft.rfft(x*np.hanning(len(x))))**2; fr=np.fft.rfftfreq(len(x),1/44100)
  g=X[(fr>80)&(fr<300)].sum(); m=X[(fr>300)&(fr<3000)].sum()
  c=(X*fr).sum()/X.sum()
  return 10*np.log10(g/m), c
def f0(x):
  x=x-x.mean(); best=[]
  for i in range(0,len(x)-2048,512):
    w=x[i:i+2048]
    if np.sqrt((w**2).mean())<0.01: continue
    a=np.correlate(w,w,'full')[2047:]
    lo,hi=int(44100/350),int(44100/70)
    k=lo+np.argmax(a[lo:hi]); best.append(44100/k)
  return np.median(best) if best else None
def sil(t): return len(re.findall(r'[aeiouáéíóúü]+',t.lower()))
for nom,ss,t in [('V4 frase0',0.14,3.08),('V4 frase19',106.665,4.56),('V4 frase20',112.305,7.74)]:
  x=load(V4,ss,t); g,c=banda(x); print(nom,'graves-medios %.1f dB centroide %d'%(g,c))
for f in ['N5_t1','N5_t2','N5_t3']:
  d=json.load(open(f+'.scribe.json')); ws=[w for w in d['words'] if w['type']=='word']
  x=load(f+'.mp3'); a,b=ws[0]['start'],ws[-1]['end']; g,c=banda(x[int(a*44100):int(b*44100)])
  pz=sum(ws[i+1]['start']-ws[i]['end'] for i in range(len(ws)-1) if ws[i+1]['start']-ws[i]['end']>0.15)
  s=sil(' '.join(w['text'] for w in ws).replace('1678','mil seiscientos setenta y ocho').replace('XVII','diecisiete').replace('4','cuatro').replace('9','nueve'))
  last=ws[-1]; fx=f0(x[int(last['start']*44100):int(last['end']*44100)])
  L=subprocess.run(['ffmpeg','-v','info','-i',f+'.mp3','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
  I=re.findall(r'I:\s+(-?[\d.]+) LUFS',L)[-1]
  print(f,'graves-medios %.1f dB centroide %d'%(g,c),'síl/s %.2f'%(s/(b-a-pz)),'f0 última %s'%(round(fx) if fx else None),'LUFS',I)
