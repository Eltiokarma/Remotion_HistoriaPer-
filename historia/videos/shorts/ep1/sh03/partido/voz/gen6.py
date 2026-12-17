# Ronda 5 de Karma (2026-12-17): «No termines el video con ¿y los corregidores?… La pregunta tiene que ser más explícita».
# N6 reemplaza a N3: la misma respuesta (Quiroz p. 68), con la pregunta explícita.
import json, urllib.request, os, sys
V='sku3dGbfu1taqEDqvHsQ'
P={'N6':dict(text="[serious] ¿Y alguna vez castigaron a los corregidores? Al dejar el cargo, a cada uno le hacían un juicio. [sad] Pero le pagaban al juez… y se iban sin castigo.",
  previous_text="La diferencia se la quedaba el corregidor.")}
pedidos=json.load(open('pedidos.json'))
for k,p in P.items():
  for t in (1,2,3):
    body=dict(p, model_id='eleven_v4', voice_settings=dict(stability=0.35,similarity_boost=0.8,style=0.35), language_code='es')
    pedidos[f'{k}_t{t}']=body
    out=f'{k}_t{t}.mp3'
    if os.path.exists(out): continue
    req=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{V}?output_format=mp3_44100_192',data=json.dumps(body).encode(),headers={'Content-Type':'application/json','xi-api-key':'dummy'})
    try:
      r=urllib.request.urlopen(req,timeout=180); open(out,'wb').write(r.read()); print(out,'ok')
    except urllib.error.HTTPError as e: print(out,e.code,e.read()[:300]); sys.exit(1)
json.dump(pedidos,open('pedidos.json','w'),ensure_ascii=False,indent=1)
