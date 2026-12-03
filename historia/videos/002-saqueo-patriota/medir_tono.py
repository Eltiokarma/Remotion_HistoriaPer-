import sys, numpy as np, librosa, json
def frases(path):
    y, sr = librosa.load(path, sr=22050, mono=True)
    iv = librosa.effects.split(y, top_db=35, frame_length=1024, hop_length=256)
    # une tramos separados por menos de 0,35 s
    seg=[]
    for a,b in iv:
        if seg and (a-seg[-1][1])/sr < 0.35: seg[-1][1]=b
        else: seg.append([a,b])
    return y, sr, seg
def f0(y,sr,a,b):
    f,v,_=librosa.pyin(y[a:b],fmin=65,fmax=300,sr=sr,frame_length=2048)
    f=f[v]; return float(np.median(f)) if len(f) else float('nan')
def st(a,b): return 12*np.log2(b/a)
out={}
for p in sys.argv[1:]:
    y,sr,seg=frases(p)
    out[p]={'primera':f0(y,sr,*seg[0]),'ultima':f0(y,sr,*seg[-1]),'n':len(seg),'dur_ultima':(seg[-1][1]-seg[-1][0])/sr}
for p,o in out.items(): print(f"{p.split('/')[-1]:22s} n={o['n']:3d} primera={o['primera']:6.1f} Hz  última={o['ultima']:6.1f} Hz ({o['dur_ultima']:.1f}s)")
