# Ep. 4 · Voz en ElevenLabs, guion v3 (11 de diciembre de 2026)

**Se grabó la v3 tal como está.** Los 12 cambios de voz que siguen sin aprobar (tabla «Cambios v2 → v3» del guion) entraron
como están escritos. Si Gerson cambia alguno, se regraba solo la escena que lo lleva: se borra su toma en
`public/videos/004-el-lavado/voz-pruebas/tomas/` y se corre otra vez el paso 2.

## Cómo se hizo

- **Voz, modelo y ajustes:** los del Ep. 2 (`002-saqueo-patriota/narracion.json`), con «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`),
  `eleven_v4`, estabilidad 0,65 y similitud 0,8. Es el mismo motor que usó el Ep. 3, que tomó la copia del clon en Higgsfield.
- **Etiquetas:** cada párrafo abre con `[calm] [serious]`, y una `[PAUSA]` de 1 s o más se escribe `[pause]`, como en el guion
  v6 del Ep. 3 (la toma B). Este guion no trae etiquetas por párrafo.
- **Pausas:** las de 1 s o más quedan garantizadas con el aire de la propia toma. El `[SILENCIO 2s]` de la ESC 5, después de
  «ley de tabla rasa…», corta la toma en dos y deja 2 s de aire. La pausa final de cada escena no va en el MP3: queda en
  `colas` de `narracion.json`, para el montaje.
- **Una toma por escena** (dos en s05 por el silencio), con `scripts/narracion.py` y el cotejo con faster-whisper local:

```
python3 historia/scripts/narracion_desde_guion.py 004-el-lavado guion-v3.md     # 1. narracion.json
python3 historia/scripts/narracion_eleven.py 004-el-lavado                      # 2. voz/sNN.mp3 y narracion_tiempos.json
python3 historia/scripts/narracion_eleven.py 004-el-lavado --completo           # 3. voz_completa_guion-v3.mp3
```

## Resultado

| Escena | Duración | Nivel | Cotejo |
|---|---|---|---|
| s00 | 37,15 s | −15,9 LUFS | 100 % |
| s01 | 81,09 s | −16,0 | 99 % |
| s02 | 92,51 s | −16,0 | 98 % |
| s03 | 101,51 s | −15,9 | 98 % |
| s04 | 78,05 s | −15,9 | 98 % |
| s05 | 121,69 s | −16,0 | 99 % |
| s06 | 61,17 s | −16,0 | 98 % |
| s07 | 57,73 s | −16,1 | 99 % |
| s08 | 77,57 s | −15,9 | 100 % |
| **Total** | **708,5 s** (11:48), y 726,2 s (12:06) con las colas | | |

**Las frases marcadas «REVISAR» no tienen palabras comidas.** Se volvieron a transcribir solas, y lo que falla es la ortografía
del transcriptor: «Kiros» por Quiroz y «mendiburu» en minúscula. En s03, el corte de la frase arrastró «Torrico» de la frase
anterior. Hay una sola duda para el oído: «su fortuna mal habida» (s06), que el transcriptor, aun con el modelo `medium`, escribe
«mala vida». En castellano suenan igual.

**Para escuchar con atención:** «Joseph» Hegan (s02; está pendiente como `[VERIFICAR]` en el guion) y el silencio de s05.

**Créditos:** se enviaron 12 302 caracteres, con etiquetas. Después de grabar los dos episodios (Ep. 4 y Ep. 5), el contador
de la cuenta marcaba 11 631 de 145 681. No se sabe por qué cobró menos de lo enviado: no se pudo leer el historial por la API.

**Archivos:** `public/videos/004-el-lavado/voz/s00.mp3` a `s08.mp3` (los del montaje), `narracion_tiempos.json` y
[`voz_completa_guion-v3.mp3`](voz_completa_guion-v3.mp3), con el episodio seguido y sus colas, a 64 kb/s, solo para escuchar.
Las tomas brutas quedan fuera de git, en `voz-pruebas/tomas/`: no están en lo que sube `recursos.mjs`, igual que las del
Ep. 2 y del Ep. 3.
