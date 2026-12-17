import json,subprocess,numpy as np,re,sys
SR=44100
V4='/home/user/Remotion_HistoriaPer-/historia/videos/shorts/ep1/sh03/v4/voz/sh03_v4_voz.mp3'
def load(f):
  return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def save(x,f):
  subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f],input=x.astype(np.float32).tobytes())
def lufs_arr(x):
  save(x,'/tmp/claude-0/s/737114051591/scratchpad/voz/_t.wav')
  L=subprocess.run(['ffmpeg','-v','info','-i','/tmp/claude-0/s/737114051591/scratchpad/voz/_t.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
  return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',L)[-1])
def limit(x):
  save(x,'_in.wav')
  subprocess.run(['ffmpeg','-v','error','-y','-i','_in.wav','-af','aresample=176400,alimiter=limit=%f:level=false:attack=5:release=50,aresample=44100'%(10**(-2.2/20)),'-f','f32le','-ac','1','_out.raw'])
  y=np.fromfile('_out.raw',dtype=np.float32); n=len(x)
  return np.pad(y,(0,max(0,n-len(y))))[:n]
v4=load(V4)
def minE(a,b,win=0.01):
  i0,i1=int(a*SR),int(b*SR); w=int(win*SR)
  seg=v4[i0:i1]; e=[(seg[k:k+w]**2).mean() for k in range(0,len(seg)-w,w//4)]
  k=int(np.argmin(e)); return (i0+k*(w//4)+w//2)/SR, 10*np.log10(e[k]+1e-20)
# tomas
def toma(nombre, ref_lufs):
  x=load(nombre+'.mp3'); d=json.load(open(nombre+'.scribe.json')); ws=[w for w in d['words'] if w['type']=='word']
  a=max(0,ws[0]['start']-0.06); b=ws[-1]['end']+0.12
  y=x[int(a*SR):int(b*SR)]
  g=ref_lufs-lufs_arr(y); y=limit(y*10**(g/20))
  return y, g, ws, a
F=json.load(open('/home/user/Remotion_HistoriaPer-/historia/videos/shorts/ep1/sh03/v4/voz/tiempos.json'))['frases']
fr=lambda i:(F[i]['ini'],F[i]['fin'])
ref_N1=lufs_arr(np.concatenate([v4[int(0.14*SR):int(3.22*SR)],v4[int(78.685*SR):int(90.925*SR)]]))
ref_N2=lufs_arr(np.concatenate([v4[int(143.178*SR):int(145.798*SR)],v4[int(147.558*SR):int(153.498*SR)]]))
N1,gN1,wsN1,aN1=toma('N1_t3',ref_N1)
N2,gN2,wsN2,aN2=toma('N2_t2',ref_N2)
# Karma 2026-12-16 (ronda 1 de la parte 2): el final N3, a la misma referencia que N2
N3,gN3,wsN3,aN3=toma('N3_t3',ref_N2)
# Ronda 4 (2026-12-17): N5 = ancla + gancho nuevo + frases 5–9 y 15–19 reescritas; referencia: la frase 0 y la 20 de la V4e
ref_N5=lufs_arr(np.concatenate([v4[int(0.14*SR):int(3.22*SR)],v4[int(112.305*SR):int(120.045*SR)]]))
N5,gN5,wsN5,aN5=toma('N5_t2',ref_N5)
# Ronda 5 (2026-12-17): N6, el final con la pregunta explícita, a la referencia de N2/N3
N6,gN6,wsN6,aN6=toma('N6_t1',ref_N2)
print('ref',ref_N1,ref_N2,'ganancia N1 %.2f N2 %.2f'%(gN1,gN2))
FADE=int(0.01*SR)
def pieza_v4(a,b):
  y=v4[int(round(a*SR)):int(round(b*SR))].copy()
  return y
def silencio(s): return np.zeros(int(round(s*SR)),dtype=np.float32)
def armar(piezas,nombre):
  out=[];t=0.0;mapa=[]
  for p in piezas:
    if p[0]=='v4': y=pieza_v4(p[1],p[2]); mapa.append(dict(tipo='v4',sal=[t,t+len(y)/SR],v4=[p[1],p[1]+len(y)/SR]))
    elif p[0]=='sil': y=silencio(p[1]); mapa.append(dict(tipo='sil',sal=[t,t+len(y)/SR],despues_de=p[2]))
    else:
      y={'N1':N1,'N2':N2,'N3':N3,'N5':N5,'N6':N6}[p[0]].copy(); ws={'N1':wsN1,'N2':wsN2,'N3':wsN3,'N5':wsN5,'N6':wsN6}[p[0]]; a0={'N1':aN1,'N2':aN2,'N3':aN3,'N5':aN5,'N6':aN6}[p[0]]
      # ('N1', desde, hasta): un trozo de la toma, en segundos desde el inicio del recorte (para abrir una pausa dentro)
      i0,i1=(p[1],p[2]) if len(p)>1 else (0,len(y)/SR)
      y=y[int(round(i0*SR)):int(round(i1*SR))]
      ws=[w for w in ws if i0<=w['start']-a0<i1]
      mapa.append(dict(tipo=p[0],sal=[t,t+len(y)/SR],toma=[i0,i0+len(y)/SR],palabras=[[w['text'],round(t+w['start']-a0-i0,3),round(t+w['end']-a0-i0,3)] for w in ws]))
    if len(y)>2*FADE:
      y[:FADE]*=np.linspace(0,1,FADE); y[-FADE:]*=np.linspace(1,0,FADE)
    out.append(y); t+=len(y)/SR
  x=np.concatenate(out)
  return x,mapa
c=lambda a,b: round(minE(a,b)[0],4)
# PARTE 1
c1=c(23.30,23.80); c2=c(34.20,34.70); c3=c(38.85,39.30); c4=c(48.30,48.64); c5=c(74.25,74.9); c6=c(146.6,147.45)
c7=c(179.75,180.85)
for nm,v in [('c1',c1),('c2',c2),('c3',c3),('c4',c4),('c5',c5),('c6',c6),('c7',c7)]: print(nm,v,'%.1f dB'%minE(v-0.005,v+0.006)[1])
p_esp=(c1-23.12)+(34.767-c2); p_trib=(c3-38.807)+(48.667-c4); p_proh=(c5-74.14)+(147.558-c6)
print('pausas parte1: España %.2f tributo %.2f prohibirlos %.2f'%(p_esp,p_trib,p_proh))
c_lib=c(54.85,55.6)
P1=[('v4',0,c1),('sil',max(0,1.0-p_esp),'España.'),('v4',c2,c3),('sil',max(0,0.6-p_trib),'tributo.'),('v4',c4,c_lib),('sil',max(0,1.0-0.853),'libro.'),('v4',c_lib,c5),('sil',max(0,1.2-p_proh),'prohibirlos.'),('v4',c6,c7),('sil',0.5,'al Perú.'),('v4',c7,len(v4)/SR)]
x1,m1=armar(P1,'p1')
# PARTE 2
d1=c(3.30,3.80); d2=c(78.10,78.62); d3=c(46.2,46.62); d4=c(90.98,91.9); d5=c(91.0,91.95)
print('d',d1,d2,d3,d4,d5)
# pausa tras 1696: (d1-3.22)+lead N1 (0.06) -> objetivo 0.64
# Ronda 1: se probó 1,0 s más de pausa tras «en cada provincia,»; en la ronda 2 Karma la sintió como un vacío («corriendo el
# audio un segundo hacia atrás»): se quita. Queda la función por si hace falta abrir otra pausa dentro de una toma.
def minN(y,a,b,win=0.01):
  i0,i1=int(a*SR),int(b*SR); w=int(win*SR); seg=y[i0:i1]
  e=[(seg[k:k+w]**2).mean() for k in range(0,len(seg)-w,w//4)]; k=int(np.argmin(e)); return round((i0+k*(w//4)+w//2)/SR,4), 10*np.log10(e[k]+1e-20)
fin_prov=[w for w in wsN1 if w['text'].startswith('provincia')][0]['end']-aN1; ini_un=[w for w in wsN1 if w['text']=='un'][0]['start']-aN1
n1p,eN=minN(N1,fin_prov+0.03,ini_un-0.03); print('N1 corte',n1p,'%.1f dB'%eN)
# Ronda 1 de Karma (2026-12-16): fuera la frase 9 («El corregidor cobraba el tributo… un libro.», era 33,9–42,9 s): «provincia.»
# sigue a «El corregidor cobraba incluso» con la pausa original de la V4 (90,925 → 92,005 s). Al final, tras N2, el cierre N3.
P2=[('v4',0,d1),('sil',max(0,0.64-((d1-3.22)+(wsN1[0]['start']-aN1))),'1696.'),('N1',),('sil',max(0,0.66-(0.12+(78.685-d2))),'comprara.'),
    ('v4',d2,c6),('N2',),('sil',max(0,1.1-(0.12+(wsN3[0]['start']-aN3))),'1812.'),('N3',),('sil',0.0,'fin')]
# Ronda 4 de Karma (2026-12-17): la parte 2 se rearma. N5 (de «Virreinato… fines del siglo diecisiete» a «por la fuerza»), con las
# pausas de párrafo abiertas a 1,0 s tras «desterrar.» y «provincia.»; la V4e desde la frase 20 (Castelfuerte) hasta el silencio
# del golpe; y N3. Salen N1, N2 (el 1812 pasa a pantalla), las frases 15–19 reusadas y la lista hablada de los exentos.
def corteN(palabra, ocurr=0):
  w=[w for w in wsN5 if w['text']==palabra][ocurr]; j=wsN5.index(w); sig=wsN5[j+1]
  return minN(N5,w['end']-aN5+0.03,sig['start']-aN5-0.03)[0], sig['start']-w['end']
k1,h1=corteN('desterrar.'); k2,h2=corteN('provincia.')
print('N5 cortes',k1,h1,k2,h2)
L5=len(N5)/SR
e1=c(111.25,112.28)
# Ronda 5 de Karma (2026-12-17): fuera la frase 21 («Ese recuento se llamaba revisita…», V4e 120,665–125,705) y «La segunda era
# más corta.» (141,198–142,578); el final es N6. Pausas: «indios.» → «Y la revisita» 0,7 s; «reales.» → el golpe 0,9 s (el golpe
# necesita su aire: antes tenía 0,6 tras «corta.»).
x1=c(120.10,120.60); x2=c(126.05,126.72); x3=c(140.66,141.15); x4=c(142.62,143.15)
p_ind=(x1-120.045)+(126.758-x2); p_rea=(x3-140.618)+(143.178-x4)
print('ronda5 cortes',x1,x2,x3,x4,'pausas naturales %.2f %.2f'%(p_ind,p_rea))
# Ronda 6 de Karma (2026-12-17): fuera «Esa plata tenía que subir a las cajas reales, el tesoro del rey.»: N5 se corta tras «año.»
# y sigue en «Pero», con 0,65 s de pausa (el aire natural de la toma entre frases era 0,50–0,54 s).
w_ano=[w for w in wsN5 if w['text']=='año.'][0]; w_esa=wsN5[wsN5.index(w_ano)+1]
w_rey=[w for w in wsN5 if w['text']=='rey.'][-1]; w_pero=wsN5[wsN5.index(w_rey)+1]
q1=minN(N5,w_ano['end']-aN5+0.03,w_esa['start']-aN5-0.03)[0]; q2=minN(N5,w_rey['end']-aN5+0.03,w_pero['start']-aN5-0.03)[0]
p_caj=(q1-(w_ano['end']-aN5))+((w_pero['start']-aN5)-q2)
print('ronda6 cortes',q1,q2,'pausa natural %.2f'%p_caj, w_esa['text'], w_pero['text'])
P2=[('N5',0,k1),('sil',max(0,1.0-h1),'desterrar.'),('N5',k1,k2),('sil',max(0,1.0-h2),'provincia.'),('N5',k2,q1),
    ('sil',max(0,0.65-p_caj),'año.'),('N5',q2,L5),
    ('sil',max(0,1.08-(0.12+(112.305-e1))),'fuerza.'),('v4',e1,x1),('sil',max(0,0.7-p_ind),'indios.'),('v4',x2,x3),
    ('sil',max(0,0.9-p_rea),'reales.'),('v4',x4,c6),('N6',),('sil',0.0,'fin')]
x2,m2=armar(P2,'p2')
for x,m,n in [(x1,m1,'parte1'),(x2,m2,'parte2')][(1 if 'solo2' in sys.argv else 0):]:
  L=lufs_arr(x); g=-16.0-L+0.5
  y=x*10**(g/20); print(n,'dur %.3f'%(len(y)/SR),'LUFS antes %.2f'%L,'pico %.2f'%(20*np.log10(np.abs(y).max())))
  save(y,n+'.wav')
  subprocess.run(['ffmpeg','-v','error','-y','-i',n+'.wav','-c:a','libmp3lame','-b:a','128k',n+'_voz.mp3'])
  json.dump(dict(mapa=m),open(n+'_mapa.json','w'),ensure_ascii=False,indent=1)
