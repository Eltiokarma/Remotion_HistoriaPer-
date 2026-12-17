import re,sys,json,unicodedata
FUERTES=set('aeoáéóíú')  # acentuadas i/u rompen diptongo
V=set('aeiouáéíóúü')
def silabas(p):
    p=p.lower(); n=0; prev=None
    i=0
    w=[c for c in p if c.isalpha()]
    # 'qu','gu' + e/i: u muda
    s=''.join(w); s=re.sub(r'q u|qu(?=[eiéí])','q',s); s=re.sub(r'gu(?=[eiéí])','g',s)
    grupos=re.findall(r'[aeiouáéíóúü]+',s)
    for g in grupos:
        k=1
        for a,b in zip(g,g[1:]):
            if a in FUERTES and b in FUERTES: k+=1
        n+=k
    return n
def sinalefa(texto):
    # resta sinalefas entre palabra que termina en vocal y la siguiente que empieza en vocal (o h+vocal), sin signo entre medio
    toks=re.findall(r"[\wáéíóúüñ]+|[^\w\s]",texto.lower())
    n=0
    for a,b in zip(toks,toks[1:]):
        if a[-1] in V and (b[0] in V or (b[0]=='h' and len(b)>1 and b[1] in V)) and a.isalpha() and b.isalpha(): n+=1
    return n
tot=0;pausas=0;filas=[]
for l in open(sys.argv[1],encoding='utf8'):
    if l.startswith('#') or not l.strip(): continue
    fid,bl,t=l.rstrip('\n').split('|')
    p=sum(float(x) for x in re.findall(r'\[(?:PAUSA|SILENCIO) ([\d.]+)\]',t))
    limpio=re.sub(r'\[[^\]]*\]','',t)
    sil=sum(silabas(w) for w in re.findall(r"[\wáéíóúüñ]+",limpio))-sinalefa(limpio)
    dur=round(sil/5.8,2)
    filas.append(dict(id=fid,bloque=bl,silabas=sil,voz_s=dur,pausa_s=p,palabras=len(limpio.split())))
    tot+=sil;pausas+=p
print(json.dumps(filas,ensure_ascii=False))
print('SIL',tot,'voz',round(tot/5.8,1),'pausas',pausas,'total',round(tot/5.8+pausas,1),file=sys.stderr)
