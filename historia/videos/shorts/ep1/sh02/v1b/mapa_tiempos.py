"""Mapa de tiempos ESTIMADO de la V1b (sin voz): entra/sale de cada frase a 5,8 síl/s, más sus [PAUSA]/[SILENCIO].
Lo lee el animatic (src/shorts/animatic/sh02/tiempos.ts copia los números). Cuando exista la voz real, se reemplaza por los
tiempos de whisper (palabras.json) con el mismo formato: {id, entra, sale, pausa}.
Uso: python3 v1b/mapa_tiempos.py v1b/voz_trabajo.txt > v1b/mapa_tiempos.json"""
import json, subprocess, sys, os
aqui = os.path.dirname(__file__)
filas = json.loads(subprocess.run([sys.executable, os.path.join(aqui, '..', 'v1', 'silabas.py'), sys.argv[1]], capture_output=True, text=True).stdout)
t = 0.3  # el mapa abre 0,3 s antes de la voz
out = []
for r in filas:
    entra = round(t, 2); sale = round(t + r['voz_s'], 2)
    out.append(dict(id=r['id'], bloque=r['bloque'], entra=entra, sale=sale, pausa=r['pausa_s']))
    t = sale + r['pausa_s'] + 0.15  # 0,15 s de respiro entre frases
print(json.dumps(dict(estimado=True, ritmo_sil_s=5.8, fin_voz=round(t, 2), cola=2.5, frases=out), ensure_ascii=False, indent=1))
