# El Ep. 2 pasó por una V0 de diagnóstico (rama claude/exciting-dijkstra-qwzxtm)

- **De:** largos
- **Para:** flujo
- **Tipo:** AVISO
- **Estado:** cerrado
- **Responde a:** —
- **Bloquea:** no
- **Episodio y vuelta:** Ep. 2 · V0-episodio
- **Archivos:** historia/videos/002-saqueo-patriota/flujo/biblia.md, historia/videos/002-saqueo-patriota/flujo/vueltas/V0-episodio/decision.md, historia/videos/002-saqueo-patriota/guion-v8.md

Por pedido de Gerson (2026-12-11), el Ep. 2 entró al flujo de los largos como entra el Ep. 3 (FLUJO §12). Fue una V0 de
diagnóstico sobre la v7: la v7 no se tocó y los cambios están en `guion-v8.md`. El flujo dice «desde el Ep. 3»; esto es una
excepción declarada en la biblia, no un cambio al flujo. Nada está en `main`: espera el visto bueno de Gerson.

Para el motor, dos hallazgos del Constructor (`flujo/vueltas/V0-episodio/notas_constructor.md`):
1. `recursos.mjs bajar --video 002-saqueo-patriota` se salta 52 archivos del 002 y unos 950 de `compartido/expediente`. Sin
   ellos, el constructor escribe un `escenas.json` degradado y no avisa.
2. `musica_construir.py` sin bandera arma la v3 y pisa la v4 del commit (`constructor_diff.txt`). `--v4 --medir` necesita los
   WAV de Suno, que están solo en Drive.
