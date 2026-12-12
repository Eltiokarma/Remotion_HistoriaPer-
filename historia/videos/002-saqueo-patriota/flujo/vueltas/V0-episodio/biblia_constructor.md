## Constructor (estado técnico, 2026-12-11)
<!-- skill canal-historia §6: «Etiquetar: medido (instrumento con registro), observado, inferido y desconocido» -->
- **Peldaño por escena:** s00–s09 = L5 declarado (vista 720p con música v4, `e2-vista-m4`; archivo fuera de este disco); medido en esta vuelta hasta L2. L6: ninguna.
- Construye: `animatic_construir.py` ~4 s, 0 ERROR, 61 AVISOS, y reproduce `escenas.json` idéntico **solo con todas las imágenes de R2** (`bajar --video` no alcanza; falta `compartido/expediente` y 52 de 002). No construye: la música v4 (WAV de Suno solo en Drive); `musica_construir.py` sin bandera pisa v4 con v3. No hay `sonido_construir.py`.
- tsc, reglas y validar: limpios. Composición: 24 avisos. R2 vs manifiesto: 1 huella corregida (005); «Sin subir: 0».
- Pendiente: arreglar `bajar --video` (o documentar que el 002 necesita `bajar` completo); poner los WAV v4 al alcance; sin cuadros vistos.
