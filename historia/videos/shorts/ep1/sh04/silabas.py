import re,json,sys
FUERTES=set('aeoáéóíú'); DEB=set('iuü')
def silabas_palabra(p):
    p=p.lower(); p=re.sub(r'[^a-záéíóúüñ]','',p)
    if not p: return 0
    n=0; prev=None
    for ch in p:
        if ch in FUERTES or ch in DEB:
            if prev is None: n+=1
            else:
                # dos vocales seguidas
                if prev in FUERTES and ch in FUERTES: n+=1
                elif prev in 'íú' or ch in 'íú': n+=1
                # diptongo: no suma
            prev=ch
        else: prev=None
    # 'qu' y 'gu' ante e/i: la u no es vocal
    n-=len(re.findall(r'[qg]u[eiéí]',p))*0  # ya cuentan como diptongo => sin cambio
    return max(n,1)
def silabas(t):
    t=re.sub(r'\[[^\]]*\]|\{[^}]*\}','',t)
    return sum(silabas_palabra(w) for w in t.split())
if __name__=='__main__':
    print(silabas(sys.argv[1]))
