import json, os, sys
import numpy as np
from PIL import Image
B=sys.argv[1]
M=json.load(open('medidas.json'))
# cajas a mano (x0,x1,y0,y1 en fracción del cuadro), leídas sobre la rejilla del 10 %
cajas={
's01.p1':('tarjeta Londres',(0.46,0.74,0.11,0.43),'abierto'),
's01.p2':('barco',(0.50,0.80,0.25,0.79),'abierto'),
's01.p3':('pieza mayor del riel',(0.68,0.77,0.21,0.32),'abierto'),
's01.p4':('foto Lima',(0.48,0.71,0.25,0.52),'medio'),
's01.p5':('foto abajo izq.',(0.03,0.22,0.77,1.0),'abierto'),
's01.p6':('foto Lima',(0.48,0.71,0.22,0.49),'medio'),
's01.p7':('foto Lima',(0.045,0.41,0.095,0.495),'medio'),
's01.p8':('riel (línea)',(0.0,1.0,0.20,0.30),'abierto'),
's03.p1':('foto Tudor',(0.23,0.38,0.31,0.71),'medio'),
's03.p2':('acta Bolívar',(0.10,0.90,0.06,0.99),'cerrado'),
's03.p3':('pila de billetes',(0.18,0.47,0.50,0.82),'abierto'),
's03.p4':('ficha LA GENTE COMÚN',(0.76,0.97,0.42,0.59),'medio'),
's03.p5':('pieza mayor del riel',(0.41,0.46,0.37,0.43),'abierto'),
's05.p1':('foto Robertson',(0.76,0.91,0.25,0.65),'medio'),
's05.p2':('ficha OFICIALES',(0.38,0.61,0.40,0.60),'medio'),
's05.p3':('foto City',(0.055,0.47,0.14,0.62),'medio'),
's05.p4':('foto City',(0.05,0.45,0.20,0.645),'medio'),
's05.p5':('vista Londres',(0.13,0.40,0.12,0.39),'abierto'),
's05.p6':('banda de la pregunta',(0.06,0.94,0.79,0.90),'abierto'),
's07.p1':('roca izq.',(0.0,0.50,0.14,0.60),'abierto'),
's07.p2':('medallón Quirós',(0.70,0.90,0.21,0.56),'abierto'),
's07.p3':('barco',(0.52,0.83,0.15,0.63),'abierto'),
's07.p4':('foto Fonseca',(0.64,0.79,0.12,0.49),'medio'),
's07.p5':('acta Quirós',(0.10,0.90,0.06,0.99),'cerrado'),
}
out={}
for f,(q,(x0,x1,y0,y1),pl) in cajas.items():
    area=(x1-x0)*(y1-y0)*100
    p=os.path.join(B,'bocetos',f+'.png'); 
    if not os.path.exists(p): p=os.path.join(B,'cuadros',f+'.png')
    a=np.asarray(Image.open(p).convert('L').resize((360,202))).astype(int)
    sub=a[int(y0*202):int(y1*202),int(x0*360):int(x1*360)]
    resto=np.ones_like(a,bool); resto[int(y0*202):int(y1*202),int(x0*360):int(x1*360)]=False
    dlum=abs(sub.mean()-a[resto].mean()) if resto.any() else 0
    out[f]=dict(dominante=q,area=round(area,1),plano=pl,origen=M[f]['origen'],tinta=M[f]['tinta'],papel=M[f]['papel'],rango=M[f]['rango'],std=round(a.std(),1),dlum=round(dlum,1))
    print(f"{f}\t{M[f]['origen']}\t{q}\t{area:.1f}\t{pl}\t{M[f]['tinta']}\t{M[f]['papel']}\t{M[f]['rango']}\t{a.std():.1f}\t{dlum:.1f}")
json.dump(out,open('curva.json','w'),indent=1,ensure_ascii=False)
for e in ['s01','s03','s05','s07']:
    fs=[k for k in out if k.startswith(e)]
    ar=np.array([out[k]['area'] for k in fs]); mo=[k for k in fs if out[k]['origen']=='motor']
    print(e,'n',len(fs),'area media %.1f mediana %.1f max %.1f'%(ar.mean(),np.median(ar),ar.max()),
      'cerr',sum(out[k]['plano']=='cerrado' for k in fs),'med',sum(out[k]['plano']=='medio' for k in fs),'abi',sum(out[k]['plano']=='abierto' for k in fs),
      'tinta motor %.1f'%np.mean([out[k]['tinta'] for k in mo]),'tinta todos %.1f'%np.mean([out[k]['tinta'] for k in fs]),
      'rango motor %.0f'%np.mean([out[k]['rango'] for k in mo]),'std todos %.1f'%np.mean([out[k]['std'] for k in fs]),'dlum %.1f'%np.mean([out[k]['dlum'] for k in fs]))
# motor s07.p2 alternativo
a=np.asarray(Image.open(os.path.join(B,'cuadros','s07.p2.png')).convert('L')).astype(int)
print('motor s07.p2 tinta %.1f papel %.1f std %.1f'%((a<64).mean()*100,(a>192).mean()*100,a.std()), 'foto islas', round((0.43-0.11)*(0.56-0.19)*100,1))
# tono por escena, todo el episodio
import collections
d=collections.defaultdict(list)
for k,v in M.items(): d[k[:3]].append(v)
for e in sorted(d):
    mo=[v for v in d[e] if v['origen']=='motor']
    print(e,'tinta todos %.1f'%np.mean([v['tinta'] for v in d[e]]),'tinta motor %.1f'%np.mean([v['tinta'] for v in mo]),'papel %.1f'%np.mean([v['papel'] for v in d[e]]),'rango motor %.0f'%np.mean([v['rango'] for v in mo]),'bocetos',len(d[e])-len(mo))
