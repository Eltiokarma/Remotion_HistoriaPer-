# N5 = N4 con el ancla dentro (Karma, 2026-12-17: «pongamos Virreinato del Perú, siglo XVII… o finales»); t2 y t3 con [slow]
# Ronda 4 de Karma (2026-12-17): «renderiza no ma, como lo propones». N4 reemplaza a N1 (el gancho), N2 (el 1812, que pasa a
# pantalla) y a las frases reusadas 15–19 de la V4e; se empalma con la frase 20 (Castelfuerte) y cierra con N3, que ya está.
import json, urllib.request, os, sys
V='sku3dGbfu1taqEDqvHsQ'
P={'N5':dict(text="[serious] Virreinato del Perú, fines del siglo diecisiete. En cada provincia mandaba un corregidor. Era la autoridad del rey: hacía de juez, castigaba y podía desterrar. Desde mil seiscientos setenta y ocho, la Corona vendía ese cargo, sobre todo a criollos ricos. Y el que lo compraba esperaba recuperar su plata, cobrando en su provincia. [calm] Cada indio varón adulto debía pagar un tributo: de cuatro a nueve pesos al año. Esa plata tenía que subir a las cajas reales, el tesoro del rey. [serious] Pero el corregidor cobraba incluso a los que la ley eximía. Y al que no podía pagar, se lo sacaba igual: con amenazas o por la fuerza.",
  next_text="A fines de la década de mil setecientos veinte, con el virrey Castelfuerte, un militar estricto, se volvió a contar a los indios.")}
pedidos=json.load(open('pedidos.json'))
for k,p in P.items():
  for t in (1,2,3):
    q=dict(p)
    if t>1: q['text']=q['text'].replace('[serious] Virreinato','[serious] [slow] Virreinato').replace('[calm]','[calm] [slow]')
    body=dict(q, model_id='eleven_v4', voice_settings=dict(stability=0.35,similarity_boost=0.8,style=0.35), language_code='es')
    pedidos[f'{k}_t{t}']=body
    out=f'{k}_t{t}.mp3'
    if os.path.exists(out): continue
    req=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{V}?output_format=mp3_44100_192',data=json.dumps(body).encode(),headers={'Content-Type':'application/json','xi-api-key':'dummy'})
    try:
      r=urllib.request.urlopen(req,timeout=180); open(out,'wb').write(r.read()); print(out,'ok')
    except urllib.error.HTTPError as e: print(out,e.code,e.read()[:300]); sys.exit(1)
json.dump(pedidos,open('pedidos.json','w'),ensure_ascii=False,indent=1)
