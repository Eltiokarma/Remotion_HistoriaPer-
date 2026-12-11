# Ep. 5 · Voz en ElevenLabs, guion v2 (11 de diciembre de 2026)

**Guion:** `guion-v2.md` del commit `c5e7f24` (rama `claude/awesome-mendel-eni1i8`), copiado sin cambios.

## Cómo se hizo

Igual que el Ep. 4 ([`../004-el-lavado/voz_eleven_v4_2026-12-11.md`](../004-el-lavado/voz_eleven_v4_2026-12-11.md)):
- **Voz, modelo y ajustes:** «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`) con `eleven_v4`, estabilidad 0,65 y similitud 0,8.
- **Etiquetas:** cada párrafo abre con `[calm] [serious]`, y una `[PAUSA]` de 1 s o más se escribe `[pause]`.
- **Una toma por escena.**
- **Silencio:** el `[SILENCIO 2s]` cierra la ESC 5 («Entonces, ese precio lo pagaba el Estado»), así que no corta la toma. Es
  la cola de s05, de 2 s (`colas` en `narracion.json`), y el montaje quita ahí también la música.

```
python3 historia/scripts/narracion_desde_guion.py 006-el-contrato-dreyfus guion-v2.md
python3 historia/scripts/narracion_eleven.py 006-el-contrato-dreyfus
python3 historia/scripts/narracion_eleven.py 006-el-contrato-dreyfus --completo
```

## Resultado

| Escena | Duración | Nivel | Cotejo |
|---|---|---|---|
| s00 | 40,39 s | −15,9 LUFS | 94 % |
| s01 | 103,23 s | −15,7 | 98 % |
| s02 | 82,03 s | −16,0 | 97 % |
| s03 | 95,67 s | −15,9 | 99 % |
| s04 | 93,71 s | −15,9 | 100 % |
| s05 | 106,75 s | −15,9 | 95 % |
| s06 | 84,11 s | −15,9 | 95 % |
| s07 | 110,15 s | −15,8 | 98 % |
| s08 | 92,45 s | −16,0 | 99 % |
| **Total** | **808,5 s** (13:28), y 835,5 s (13:56) con las colas | | |

El guion estimaba unos 855 s.

**Las frases marcadas «REVISAR» no tienen palabras comidas.** Se volvieron a transcribir solas, y lo que falla es cómo escribe
el transcriptor:
- «makes» o «Mix» por Meiggs, «Kiros» por Quiroz y «Piero la» por Piérola;
- las cifras en dígitos («1 de enero de 1870», «11 millones», «21 millones»);
- «Coimbas» por coimas y «Guaraz» por Huaraz.

Había una duda en s06, «coimas a parientes», que el modelo `small` oyó «aparentes». Con el modelo `medium` sale «coimas a
parientes».

**Para escuchar con atención:**
- cómo dice «Meiggs» (¿«Megs»?), «Dreyfus» y «Argumaniz»;
- las citas entre comillas de Argumaniz, Witt y Quimper.

**Créditos:** se enviaron 14 129 caracteres. Para el total de la cuenta, ver la nota del Ep. 4.

**Archivos:** `public/videos/006-el-contrato-dreyfus/voz/s00.mp3` a `s08.mp3`, `narracion_tiempos.json` y
[`voz_completa_guion-v2.mp3`](voz_completa_guion-v2.mp3), solo para escuchar.
