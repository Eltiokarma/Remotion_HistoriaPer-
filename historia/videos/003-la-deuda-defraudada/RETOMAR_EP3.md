# Ep. 3 · Cómo retomarlo desde otra sesión (5 de diciembre de 2026)

Gerson sigue el Ep. 3 en otra cuenta de Claude, vinculada a GitHub, mientras esta sesión termina el Ep. 1
(`005-la-plata-y-el-mercurio`). Este archivo es la entrada: dice qué leer, en qué orden, con qué herramientas se trabaja,
qué ya decidió Gerson desde que el Ep. 3 se pausó y qué falta. No reemplaza a los documentos que cita, solo los ordena.

**El Ep. 3 es la carpeta `historia/videos/003-la-deuda-defraudada/`** («La deuda defraudada»: la consolidación de la
deuda interna, 1850–1853, Quiroz cap. 2). En la serie es el episodio 3; la carpeta conserva su número de origen.

## 1. Primer paso de la sesión nueva

1. `git pull` sobre `main`. Se trabaja en `main`, sin ramas, y los mensajes de commit van en español.
2. Leer, en este orden:
   1. `CLAUDE.md` (raíz) y `historia/CLAUDE.md`: reglas del canal, del repositorio y del roadmap.
   2. `historia/.claude/skills/producir-episodio/SKILL.md`: cómo se produce un episodio con agentes en paralelo.
   3. **`historia/.claude/skills/producir-episodio/NIVEL_EP1.md`**: todo lo que se aprendió llevando el Ep. 1 a su
      nivel actual (partes A a D). Es la vara del Ep. 3: la Parte B es la rutina paso a paso y trae una lista de
      chequeo «nivel Ep. 1».
   4. `historia/.claude/skills/producir-episodio/lecciones.md` y `historia/videos/LECCIONES_ANIMATIC.md`.
   5. `historia/videos/COMPOSICION_PANTALLA.md` (rejilla de tercios, pesos, saturación, hojas del corcho) y
      `historia/videos/DIRECCION_EXPEDIENTE.md`.
   6. En esta carpeta: `pendientes_2026-12-05.md`, `arbitraje_visual_2026-12-04.md`, `animatic_a2_2026-12-04.md` y
      `arbitraje_guion_2026-12-04.md`.
3. Cargar los skills que piden esos documentos antes de tocar cada cosa: `canal-historia` y `producir-episodio` (en
   `historia/.claude/skills/`), `escribidor-escribano` para todo texto, `direccion-historia`, `estructura-visual-motion`,
   `audiovision` y `audiovision-2` para música y sonido, `multimedia-learning` y `teoria-del-color`.

## 2. Reglas de trabajo que puso Gerson (valen para cualquier cuenta)

- **No renderizar video sin que Gerson lo pida.** Los cuadros fijos sí se pueden sacar y revisar.
- **No hablar de sus créditos** (Higgsfield, ElevenLabs, etc.): no se mencionan saldos ni costos.
- **Ningún secreto en el chat, en commits ni en archivos** (credenciales de R2, claves de API). Los nombres de las
  variables sí se pueden escribir; sus valores, nunca.
- Las licencias de Higgsfield, Suno, ElevenLabs Music, Mirelo y ChatGPT quedan en `[VERIFICAR]` hasta que Gerson las
  confirme.
- Los textos se escriben y se revisan con `escribidor-escribano`. **Lo que el Escribano aprueba se aplica sin esperar a
  Gerson.**
- Los agentes no hacen commit ni corren `npm run recursos:subir`: eso lo hace el orquestador.
- Roadmap: `roadmap/roadmap.json` es la fuente única; se publica con `node roadmap/generar.mjs` y se comprueba con
  `--comprobar`. Lo que no se midió queda en `null`. Si una fusión choca en `ROADMAP.md`, se resuelve el JSON.
- «Ten cuidado» con el empuje de cámara: nunca se cambia de forma global (NIVEL_EP1 A16).
- Cuando el plano se llena, la salida es pasar a otra hoja del corcho; nada se borra del expediente
  (COMPOSICION_PANTALLA §5.3).
- Respuestas a Gerson en español, en registro informal peruano; pronombres neutros cuando no se saben.

## 3. Decisiones que Gerson tomó en el Ep. 1 y que cierran pendientes del Ep. 3

`pendientes_2026-12-05.md` se escribió antes de estas decisiones. Se aplican al Ep. 3 sin volver a preguntar:

| Pendiente del Ep. 3 | Decisión (Ep. 1, 5 de diciembre) | Dónde está escrita |
| --- | --- | --- |
| §1.1 Nada se borra | Sí: lo dicho pasa a otra hoja del corcho. | COMPOSICION_PANTALLA §5.3 y §8; `historia/CLAUDE.md` |
| §1.6 Música bajo la voz | La regla pasa a **20–24 dB** bajo la voz (la mezcla del Ep. 3, de 21–23 dB, ya cumple). | NIVEL_EP1 A11; lecciones Mu3 |
| §2 Silencio de Novoa | El silencio deliberado se conserva; ver la medida y el criterio. | NIVEL_EP1 A12 |
| Rótulos simultáneos | No entran más de dos rótulos nuevos a la vez ni quedan más de cuatro encendidos. | `historia/CLAUDE.md` §5 |
| Topónimos | Los nombres de lugar cuentan como parte del mapa, no como rótulos (`toponimo=True`). | NIVEL_EP1 A15 |
| Signos en cifras | «÷» no entra; se escribe en palabras («30 000 ENTRE 200»). | NIVEL_EP1 A18 |

Lo demás de §1 (PBI, nota a 18 px, color de las casillas y del 65 %, Elías con o sin banda, voz al 87 %, marcas
[Gerson] del arbitraje del guion, ESC 7 de Mendiburu) **sigue esperando a Gerson**: se le pregunta en un solo mensaje
con la recomendación del árbitro.

## 4. Herramientas (todas en el repositorio)

Comandos desde `historia/`. Los del episodio reciben la carpeta `003-la-deuda-defraudada`.

**Construcción del animatic, en este orden** (el tercero reescribe `sonido_v6.json` y por eso el primero va dos veces):

```bash
python3 videos/003-la-deuda-defraudada/animatic_construir.py
python3 videos/003-la-deuda-defraudada/musica_construir.py
python3 videos/003-la-deuda-defraudada/sonido_construir.py
python3 videos/003-la-deuda-defraudada/animatic_construir.py
```

**Motor compartido.** El riel, las piezas y la composición viven en `historia/scripts/` y los usan los tres episodios:

- `riel_motor.py`, `riel_compone.py`, `riel_piezas.py` y `riel_comprueba.py`: riel de tiempo, piezas del corcho y sus
  chequeos. Desde el Ep. 1 tienen tres opciones nuevas: `EP.bajo_riel` (el corcho no se mete bajo el riel; hoy solo la
  activa el Ep. 1), el campo `fecha_texto` de los hitos de `linea.json` (fecha en palabras cuando no hay año seguro) y
  `S.rotulo_abajo` (rótulos bajo el riel). Para el Ep. 3 conviene activar `EP.bajo_riel` y revisar cuadros (NIVEL_EP1
  A6 y A17). Ningún cambio al motor puede alterar la salida de otro episodio sin revisarla: tras tocarlo, reconstruir
  los tres y comparar sus `escenas.json`.
- `composicion_comprueba.py <video>`: avisos de rejilla, pesos y saturación (no bloquea).
- `rejilla_cuadros.py` y `cuadros_episodio.mjs <carpeta> <dir> <cada_s> --escala 0.5 --solo …`: cuadros fijos con la
  rejilla encima, para revisarlos con los propios ojos.
- `aplanar.mjs <video> [--solo V_X]`: regenera las ventanas aplanadas del corcho; después `npm run recursos:subir` y
  commit de `recursos/manifiesto.json`.
- `narracion.py <video> sNN`: monta la voz de una escena con la toma existente; los respiros de 1,4 s o más salen de los
  huecos de `public/videos/<ep>/voz-provisional/tiempos.json`. Después, `marcas_voz.py <video> sNN` para regenerar
  `voz_palabras.json`: los anclajes del animatic dependen de él.
- `musica_spotting.py`, `montar_musica.py`, `musica_compas.py`, `sonido_spotting.py`, `mezcla_audio.py`: música y
  efectos (biblioteca común en `historia/musica/BIBLIOTECA.md`).
- `npm run validar -- 003-la-deuda-defraudada` (con `--final` exige que no quede ningún `[VERIFICAR]`), `npm run
  typecheck` y `npm run escaleta` (escribe el archivo y al final da un error de fuentes que no importa).
- `scripts/render_tramos.sh` y `scripts/unir_tramos.sh`: render por tramos, que se puede retomar.

**Recursos (R2).** Las imágenes, audios y ventanas pesadas no están en git: viven en Cloudflare R2 y se listan en
`historia/recursos/manifiesto.json`. En la sesión nueva, `npm run recursos:bajar` los trae. Necesita las variables
`CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN` y `R2_BUCKET` en el entorno de la cuenta nueva (en la configuración del
entorno o como secreto de red, nunca escritas en el chat). Sin ellas no se ve ninguna imagen y no se puede subir nada.

**Voz.** ElevenLabs (toma B de la v4 ya montada; la voz final del Ep. 3 está hecha). La rutina está en
`docs/RUTINA_ELEVENLABS.md`; los prompts de Suno, en `docs/REGLAS_SUNO.md`; las herramientas probadas, en
`docs/HERRAMIENTAS.md`.

## 5. Trampas del entorno que ya costaron una vuelta

- **La escala del render tiene que dar un alto entero.** 0,5 y 0,75 sirven; para 720p se usa `2/3` escrito con todas
  sus cifras (`0.6666666666666666`). Con `0.6667` o `0.6666667` Remotion se cae.
- **Un render entero se puede caer** por memoria o por disco. Conviene `render_tramos.sh` con concurrencia 3.
- **Disco:** cada render deja carpetas `/tmp/remotion-webpack-bundle-*` y `/tmp/remotion-v4*-assets*` de 0,7 a 1,4 GB.
  Si la mezcla de audio falla con «No space left on device», se borran esas carpetas temporales (no hay render en curso)
  y se relanza.
- **GitHub Actions:** desde una sesión en la nube, `workflow_dispatch` de `.github/workflows/render.yml` respondió 403.
  El render se hace en el contenedor o lo lanza Gerson desde la pestaña Actions (`video` = carpeta, `calidad` =
  `vista-previa` para unos 50 MB en 720p).
- **Si se desplaza la voz**, hay que regenerar `voz_palabras.json` (`marcas_voz.py`); si no, el animatic da errores de
  «fuera de cuadro».
- **Un efecto de sonido no se mueve con el desfase visual.** Si una pieza cambia de momento, su efecto se fija con
  `p.reglas[(familia, k)]` en `sonido_construir.py`.
- **Ep. 2** (`002-saqueo-patriota`) lo lleva otra sesión. Al reconstruir el motor compartido, no se toca su carpeta.

## 6. Qué falta en el Ep. 3, en orden

1. **Llevarlo a nivel Ep. 1** con la Parte B de NIVEL_EP1. Aplicar sobre todo:
   - riel en todo el episodio, con rótulos abajo y fechas en el riel (A6);
   - corcho bajo el riel (A17);
   - composición con la rejilla y cambio de hoja (A13);
   - actas (A14);
   - topónimos (A15);
   - cifras (A18);
   - oraciones importantes a pantalla negra (A7);
   - medallones (A8).

   El cursor del riel marca 1854 mientras se cuenta el caso de 1852 (muestra B, ESC 3): eso entra aquí.
2. **Arbitraje visual fuera de las muestras** (`pendientes_2026-12-05.md` §3): C11, C14, C19–C22, C25–C27, C30–C32,
   «LOS CONSOLIDADOS» a pantalla completa, barras 100/65 con casillas reales, ESC 7 con imagen, cierre de los
   gallinazos, aperturas cortas, M4/M8/M9/M10, avisos M7 y mascotas.
3. **Preguntas a Gerson** (§3 de este archivo), en un solo mensaje.
4. **Escaleta y comprobaciones** (Paso 7 de NIVEL_EP1): validar, typecheck, avisos de sonido limpios, composición y
   cuadros revisados con los ojos.
5. **Roadmap:** agregar o actualizar la tarea del Ep. 3 con estado, fecha, evidencia y tiempos medidos.
6. **Render** solo cuando Gerson lo pida.

## 7. Mensaje para empezar la otra sesión

Gerson puede pegar esto como primer mensaje:

> Retoma el Ep. 3 (`historia/videos/003-la-deuda-defraudada/`). Empieza por `RETOMAR_EP3.md` de esa carpeta y sigue su
> orden de lectura. Llévalo al nivel del Ep. 1 según `NIVEL_EP1.md`, aplica el arbitraje visual pendiente y
> pregúntame en un solo mensaje lo que sigue abierto. No renderices video sin que te lo pida.
