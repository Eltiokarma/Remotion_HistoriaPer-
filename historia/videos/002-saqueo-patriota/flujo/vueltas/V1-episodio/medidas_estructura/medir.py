import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi
B = sys.argv[1]; OUT = sys.argv[2]
tab = json.load(open(os.path.join(B,'tiempos_v1.json')))
filas = [f['id'] for f in tab['filas']]
def fuente(fid):
    p = os.path.join(B,'bocetos',fid+'.png')
    return (p,'boceto') if os.path.exists(p) else (os.path.join(B,'cuadros',fid+'.png'),'motor')
def otsu(a):
    h = np.bincount(a.ravel(), minlength=256).astype(float); p = h/h.sum()
    w = np.cumsum(p); m = np.cumsum(p*np.arange(256)); mt = m[-1]
    s = (mt*w - m)**2/(w*(1-w)+1e-12); return int(np.argmax(s))
res = {}; sil=[]; dom=[]
for fid in filas:
    path, origen = fuente(fid)
    im = Image.open(path).convert('L').resize((360,202))
    a = np.asarray(im).astype(int)
    # recorte de la marca BOCETO (esquina sup. izq.) y del riel no: medir el cuadro entero
    tinta = (a<64).mean()*100; papel = (a>192).mean()*100
    rango = np.percentile(a,95)-np.percentile(a,5)
    # fondo = tono modal suavizado
    sm = ndi.uniform_filter(a.astype(float),3)
    h = np.bincount(sm.astype(int).ravel(),minlength=256).astype(float)
    h = ndi.uniform_filter1d(h,9); fondo = int(np.argmax(h))
    fig = np.abs(sm-fondo) > 38
    fig = ndi.binary_closing(fig, np.ones((5,5)))
    fig = ndi.binary_fill_holes(fig)
    fig = ndi.binary_opening(fig, np.ones((3,3)))
    lab, n = ndi.label(fig)
    if n:
        areas = ndi.sum(fig, lab, range(1,n+1)); k = int(np.argmax(areas))+1
        big = lab==k; area = big.mean()*100
        ys,xs = np.where(big); bbox = ((xs.max()-xs.min()+1)*(ys.max()-ys.min()+1))/a.size*100
        bb = (xs.min(),ys.min(),xs.max(),ys.max())
        n_sig = int((areas > 0.005*a.size).sum())
        figura = fig.mean()*100
    else:
        area=bbox=figura=0; bb=None; n_sig=0; big=fig
    t = otsu(a.astype(np.uint8)); bw = a>t
    # legibilidad de silueta: masa mayor en blanco/negro (la clase minoritaria es la figura)
    figbw = bw if bw.mean()<0.5 else ~bw
    figbw2 = ndi.binary_opening(figbw, np.ones((2,2)))
    lb, nb = ndi.label(figbw2)
    if nb:
        ar = np.sort(ndi.sum(figbw2, lb, range(1,nb+1)))[::-1]
        mayor = ar[0]/a.size*100; frag = int((ar>0.002*a.size).sum())
        dominio = ar[0]/figbw2.sum()*100
    else: mayor=frag=dominio=0
    res[fid] = dict(origen=origen, tinta=round(tinta,1), papel=round(papel,1), rango=int(rango), fondo=fondo,
        dominante_area=round(area,1), dominante_caja=round(bbox,1), figura_total=round(figura,1), masas=n_sig,
        otsu=t, sil_figura=round(figbw.mean()*100,1), sil_mayor=round(mayor,1), sil_trozos=frag, sil_dominio=round(dominio,1))
    sil.append((fid, Image.fromarray(np.where(bw,255,0).astype(np.uint8))))
    ov = Image.fromarray(a.astype(np.uint8)).convert('RGB'); d=ImageDraw.Draw(ov)
    if bb: d.rectangle(bb, outline=(255,0,0), width=2)
    dom.append((fid, ov))
json.dump(res, open(os.path.join(OUT,'medidas.json'),'w'), indent=1, ensure_ascii=False)
def hoja(lista, nombre, cols=8):
    W,H=360,202; filas_n=(len(lista)+cols-1)//cols
    s = Image.new('RGB',(cols*(W+8)+8, filas_n*(H+26)+8),(128,128,128)); d=ImageDraw.Draw(s)
    for i,(fid,im) in enumerate(lista):
        x=8+(i%cols)*(W+8); y=8+(i//cols)*(H+26); s.paste(im.convert('RGB'),(x,y)); d.text((x,y+H+4),fid,fill=(255,255,0))
    s.save(os.path.join(OUT,nombre))
hoja(sil,'silueta.png'); hoja(dom,'dominante.png')
for fid in filas: print(fid, res[fid])
