# Pieza · V0-episodio (Ep. 2)
- Commit revisado: `0bfeac58689b259074aa09d600c4008e3f1ba2d9` (HEAD al medir; ahora `20566445`, Dirección commiteó entretanto, incluido el manifiesto) (sin commits míos). Guion: `guion-v7.md`; `escenas.json` del commit (música v4, 18:00,8 = 1080,8 s; 152 piezas, 28 flechas, 129 hitos, 313 anclas).
- Hojas de cuadros: **ninguna** esta vuelta. Vista previa existente: `out/002-saqueo-patriota-m4-vista.mp4` (roadmap `e2-vista-m4`, 1280×720, 1080,9 s, 47,5 MB; fuera de git, **no está en este disco**: sin verificar con ffprobe). Contactos previos: `contactos_v9.jpg` y afines en la carpeta del episodio.
- Medidas (contenedor): bajar --video 5 m 09 s; faltantes 002 49 s; compartido 13 m 39 s; `npm install` 13 s; tsc 12 s; `animatic_construir.py` 3,3–4,3 s; `musica_construir.py --medir` (v3) 1 m 44 s (LUFS integrado −15,9, voz −15,7…−16,0 por escena, cobertura 97–100 %, un hueco declarado 350,6 s).
- typecheck (`npx tsc --noEmit`): sin errores. `npm run reglas`: ✓ 179 archivos, 1 excepción declarada (laboratorio). `validar.ts 002`: «✓ sin errores», curva plana 0,78 anotada como decisión, 51 [VERIFICAR] en fuentes.md (43 datos/imagen/permisos, 8 licencias). `composicion_comprueba.py`: 24 AVISOS, 0 errores.
- Manifiesto: `bajar` cambió `recursos/manifiesto.json` (no revertido): `005-la-plata-y-el-mercurio/imagenes/aplanadas/V_CUENTA.jpg` sha256 1ae87af0…→e4cbeee5…, bytes 255548→254578, corregido 2026-12-07→2026-12-11 (3 líneas). Es de otro episodio.

## Peldaño por escena
| Escena | Peldaño | Evidencia |
|---|---|---|
| s00 | L5 (declarado) | e2-vista-m4; L4 por auditoria_composicion_2026-12-05; esta vuelta: L2 medido (constructor + composición) |
| s01 | L5 (declarado) | ídem; 6 avisos de fuente |
| s02 | L5 (declarado) | ídem |
| s03 | L5 (declarado) | ídem; aviso de cara fuera de cuadro 37,8 s |
| s04 | L5 (declarado) | ídem |
| s05 | L5 (declarado) | ídem |
| s06 | L5 (declarado) | ídem |
| s07 | L5 (declarado) | ídem |
| s08 | L5 (declarado) | ídem |
| s09 | L5 (declarado) | ídem; 17 avisos de fuente |
L0–L1 medidos hoy en todas (validar, anclas «ninguna entra antes de nombrarse»). L5 es lo que dice el roadmap sobre la vista de los 18 min (sin escuchar ni ver aquí). L6: ninguna. Hoy yo **medí** hasta L2.
