# Ep. 1 · Cómo retomarlo desde otra sesión (5 de diciembre de 2026)

Gerson termina el Ep. 1 en otra cuenta de Claude vinculada a GitHub. Este archivo es la entrada para esa sesión: dice dónde
quedó el episodio, qué leer, con qué herramientas se trabaja y qué falta. No reemplaza a los documentos que cita.

**El Ep. 1 es la carpeta `historia/videos/005-la-plata-y-el-mercurio/`** («La plata y el mercurio», 1750–1820, con el
virreinato y Castelldosrius). En la serie es el episodio 1; la carpeta conserva su número de origen. Composición de
Remotion: `v005-la-plata-y-el-mercurio`.

## 1. Dónde quedó

- **Guion:** `guion-v6.md`, revisado con el escribidor-escribano. La voz de todas las escenas está montada; la ESC 3 tiene
  dos respiros nuevos de 1,5 s (misma toma).
- **Imagen:** animatic completo. La composición sigue la rejilla de tercios. El riel recorre todo el episodio, con
  rótulos abajo. El corcho ya no se mete bajo el riel (bandera `EP.bajo_riel`). Alasta aparece sin año.
- **Música y sonido:** la música es continua y sale de la biblioteca común, de 20 a 24 dB bajo la voz. No queda ningún
  aviso de «efecto encima de la voz». El sello de la ESC 8 cae en la pausa.
- **Comprobaciones:** `npm run validar -- 005-la-plata-y-el-mercurio` da «Todo en orden» y `npm run typecheck` pasa. La
  escaleta ya no tiene ninguna escena en rojo.
- **Muestra v8:** se renderizó el 5 de diciembre de 2026 con 21:35, 720p, 64 MB y −16,2 LUFS, y Gerson la tiene. El
  archivo no está en git (`historia/out/muestra-ep1/ep1-v8-muestra.mp4` en la sesión anterior). **El siguiente paso es la
  revisión de Gerson sobre esa muestra:** sus apuntes se aplican y se guardan en un archivo
  `revision_gerson_<fecha>.md`, como los anteriores de esta carpeta.
- **Roadmap:** la tarea es `e1-revision-gerson-2026-12-05-hi` (en curso). Su nota resume todo lo hecho.

## 2. Qué leer, en este orden

1. `CLAUDE.md` (raíz) y `historia/CLAUDE.md`.
2. `historia/.claude/skills/producir-episodio/SKILL.md`, `lecciones.md` y sobre todo **`NIVEL_EP1.md`**. Ese archivo
   cuenta todo lo que se cambió en este episodio desde el A7 y por qué (Parte A), la rutina (Parte B), las trampas
   (Parte C) y lo que quedó abierto (Parte D).
3. `historia/videos/COMPOSICION_PANTALLA.md`, `historia/videos/DIRECCION_EXPEDIENTE.md` y
   `historia/videos/LECCIONES_ANIMATIC.md`.
4. En esta carpeta, las revisiones de Gerson del 5 de diciembre: `revision_gerson_2026-12-05*.md`, `auditoria_riel_2026-12-05.md`,
   `auditoria_composicion_2026-12-05.md`, `musica_v3_2026-12-05.md` y `escaleta.md`.
5. **Las reglas de trabajo, las herramientas y las trampas del entorno** son las mismas de los otros episodios y están en
   las secciones 2, 4 y 5 de `historia/videos/003-la-deuda-defraudada/RETOMAR_EP3.md`. Allí, donde dice `003-…`, se usa
   `005-la-plata-y-el-mercurio`. En el Ep. 1, los archivos de sonido y música se llaman `sonido_v2.json`, `musica_v2.json`
   y `musica_v3.json`.
6. Antes de tocar algo, cargar los skills `canal-historia`, `escribidor-escribano` (para todo texto),
   `direccion-historia`, `estructura-visual-motion`, `audiovision` y `audiovision-2`.

## 3. Cómo se cambia algo del Ep. 1 sin romperlo

- **Orden de construcción:** `animatic_construir.py`, `musica_construir.py` y `sonido_construir.py`, y después
  `animatic_construir.py` otra vez. Todos están en esta carpeta y se corren desde `historia/`.
- **Alargar una pausa de la voz:**
  1. Correr las frases siguientes en `public/videos/005-la-plata-y-el-mercurio/voz-provisional/tiempos.json`.
  2. Cambiar la marca `[PAUSA]` en `guion-v6.md`.
  3. Correr `python3 scripts/narracion.py 005-la-plata-y-el-mercurio sNN`.
  4. Correr `python3 scripts/marcas_voz.py 005-la-plata-y-el-mercurio sNN`. Sin este paso, el animatic da errores de
     «fuera de cuadro».
- **Un efecto que pisa la voz:** se baja su `db` en `sonido_construir.py`. Si hay que moverlo al momento de una pieza, se
  fija con `p.reglas[(familia, k)] = {"nombre", "cat", "en"}`.
- **Ventanas aplanadas** (corcho): `node scripts/aplanar.mjs 005-la-plata-y-el-mercurio [--solo V_X]`, después
  `npm run recursos:subir` y commit de `historia/recursos/manifiesto.json`.
- **Cuadros para revisar con los propios ojos:**
  `node scripts/cuadros_episodio.mjs 005-la-plata-y-el-mercurio <dir> <cada_s> --escala 0.5 --solo …`, más
  `scripts/rejilla_cuadros.py` y `scripts/composicion_comprueba.py`.
- **El empuje de cámara** nunca se cambia de forma global. `EMPUJE_SUAVE=(960,540,1.02)` va solo en las ventanas con texto
  al margen.
- **Render, solo si Gerson lo pide.**
  - Muestra de 50 MB (con 21:35 de duración salió en 64 MB):
    `bash scripts/muestra_50mb.sh 005-la-plata-y-el-mercurio out/muestra-ep1/ep1-vN-muestra.mp4`. Lanzarlo en segundo
    plano. Hace los mismos pasos que la vista previa de `.github/workflows/render.yml`.
  - Tarda unos 75 minutos de render más 9 de compresión, con 4 núcleos.
  - Antes de lanzarlo, borrar las carpetas `/tmp/remotion-*` que dejaron renders anteriores, con ningún render en curso.
    Si no, la mezcla de audio se queda sin disco.
  - Desde una sesión en la nube, lanzar el workflow de GitHub respondió 403.

## 4. Qué falta, en orden

1. **Revisión de Gerson de la muestra v8.** Al verla, había que fijarse en:
   - la ESC 8 completa, con el sello «SIN PENA REGISTRADA» en la pausa entre «terminó» y «Quiroz advierte»;
   - los dos respiros nuevos de la ESC 3;
   - los cruces de música cerca de 11:10, 13:58 y 15:51 (670, 838 y 951 s), con pulsos residuales de 275 y 307 ms;
   - dos huecos de 0,7 s en la ESC 9 (pista `aprender-a-medir`).
2. ~~**Corcho bajo el riel que todavía asoma:** ESC 5 (10:17), ESC 6 (11:21) y ESC 8 (cerca de 16:40).~~ Hecho en la
   ronda de la v8 (final de `auditoria_riel_2026-12-05.md`; cuadros en `riel_v8_antes_despues.jpg`). Lo que sigue
   asomando en otras escenas está medido allí mismo, con `scripts/riel_bajo_mide.py`.
3. **Preguntas abiertas para Gerson** (NIVEL_EP1, Parte D):
   - si los esquemas de composición pasan a un campo de `escenas.json`;
   - si el aviso de «casi alineados» sube a error en los episodios nuevos;
   - si la silueta de rey le basta para Luis XIV.
4. **Para publicar:**
   - `npm run validar -- 005-la-plata-y-el-mercurio --final` falla con 108 `[VERIFICAR]` en `fuentes.md`, entre
     licencias (Higgsfield, Suno, ElevenLabs Music, Mirelo y ChatGPT) y datos. Las licencias las confirma Gerson; los
     datos se verifican contra Quiroz con su página.
   - Después vienen título, miniatura, descripción y subtítulos (`historia/videos/001-el-hombre/publicacion.md` sirve de
     modelo, y conviene cargar `experto-youtube`).
   - El render final se hace con `calidad=final` y solo cuando Gerson lo pida.
5. **Roadmap:** al cerrar cada ronda, actualizar `e1-revision-gerson-2026-12-05-hi`, o abrir una tarea nueva para la
   revisión de la v8, con estado, fechas, evidencia y tiempos medidos. Lo que no se midió queda en `null`. Después,
   `node roadmap/generar.mjs` y `--comprobar`.

## 5. Lo que no es de esta sesión

El Prólogo (`001-el-hombre`), el Ep. 2 (`002-saqueo-patriota`) y el Ep. 3 (`003-la-deuda-defraudada`) los llevan otras
sesiones. No se tocan sus carpetas. Si se cambia el motor compartido (`historia/scripts/riel_*.py`), hay que reconstruir
esos episodios y comprobar que su `escenas.json` no cambió.
