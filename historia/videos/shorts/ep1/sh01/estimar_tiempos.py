import re,json,sys
V='aeiouáéíóúü'
FUERTE='aeoáéóíú'
def sil(palabra):
    w=palabra.lower()
    w=re.sub(r'[^a-záéíóúüñ]','',w)
    if not w: return 0
    # núcleos: secuencias de vocales; hiato si dos fuertes o acento en débil
    n=0;i=0
    while i<len(w):
        if w[i] in V:
            j=i
            while j<len(w) and w[j] in V: j+=1
            grupo=w[i:j]
            k=1
            for a,b in zip(grupo,grupo[1:]):
                if (a in FUERTE and b in FUERTE): k+=1
            n+=k; i=j
        else: i+=1
    return max(n,1)
frases=json.load(open(sys.argv[1]))
t=0.1;tot=0
out=[]
for f in frases:
    txt=re.sub(r'\[[^\]]*\]|\{[^}]*\}','',f['t'])
    s=sum(sil(p) for p in txt.split())
    d=s/5.8*(1.15 if f.get('slow') else 1)
    ini=t; t+=d; fin=t; t+=f.get('p',0.25)
    out.append(dict(n=f['n'],sil=s,dur=round(d,2),entra=round(ini,2),sale=round(fin,2),pausa=f.get('p',0.25),pal=len(txt.split())))
    tot+=s
for o in out: print(o)
print('silabas',tot,'fin voz',round(out[-1]['sale'],2),'con cola',round(out[-1]['sale']+2.5,2))
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False,indent=1)
