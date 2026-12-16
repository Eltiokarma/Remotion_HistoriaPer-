import json, urllib.request, os, sys
V='sku3dGbfu1taqEDqvHsQ'
P={
 'N1':dict(text="[serious] En una tierra donde el cargo de virrey se compraba, en cada provincia, un corregidor les exigía a los indios, el pueblo conquistado, de cuatro a nueve pesos al año: el tributo para el rey. [thoughtful] Aunque no es de sorprender que este cargo también se comprara.",
  previous_text="Virreinato del Perú, mil seiscientos noventa y seis.",
  next_text="Desde mil seiscientos setenta y ocho, la Corona lo vendía, sobre todo a criollos ricos, hijos de españoles nacidos en América."),
 'N2':dict(text="[calm] Y aun así, la venta de cargos duró hasta mil ochocientos doce.",
  previous_text="La diferencia se la quedaba el corregidor.", next_text=""),
 # Karma 2026-12-16: «cambiemos el final, es muy súbito… como nunca se les castigó, el final es triste». Quiroz p. 68 (el «Discurso» de Juan y Ulloa).
 'N3':dict(text="[serious] ¿Y los corregidores? Al dejar el cargo, a cada uno le hacían un juicio. [sad] Pero le pagaban al juez… y se iban sin castigo.",
  previous_text="Y aun así, la venta de cargos duró hasta mil ochocientos doce.", next_text=""),
}
pedidos={}
for k,p in P.items():
  for t in (1,2,3):
    body=dict(p, model_id='eleven_v4', voice_settings=dict(stability=0.35,similarity_boost=0.8,style=0.35), language_code='es')
    if not body['next_text']: body.pop('next_text')
    pedidos[f'{k}_t{t}']=body
    out=f'{k}_t{t}.mp3'
    if os.path.exists(out): continue
    req=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{V}?output_format=mp3_44100_192',data=json.dumps(body).encode(),headers={'Content-Type':'application/json','xi-api-key':'dummy'})
    try:
      r=urllib.request.urlopen(req,timeout=120); open(out,'wb').write(r.read()); print(out,'ok')
    except urllib.error.HTTPError as e: print(out,e.code,e.read()[:300]); sys.exit(1)
json.dump(pedidos,open('pedidos.json','w'),ensure_ascii=False,indent=1)
