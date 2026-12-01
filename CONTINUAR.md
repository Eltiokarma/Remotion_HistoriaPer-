# Para continuar desde otra cuenta de Claude (30 de noviembre de 2026)

Traspaso del trabajo de la sesión del 21 al 30 de noviembre de 2026. Todo lo hecho está en la rama
**`claude/elegant-archimedes-09zvxa`** de `Eltiokarma/Remotion_HistoriaPer-` (no está fusionada en `main`).
La nueva sesión tiene que empezar leyendo este archivo, `CLAUDE.md`, `historia/CLAUDE.md` y
`historia/videos/LECCIONES_ANIMATIC.md`.

## Qué tiene que hacer Gerson en la cuenta nueva (una sola vez)

En este repositorio **no hay claves ni contraseñas**: en la sesión anterior las ponía el proxy de la nube de Claude, sin que
Claude las viera. En la cuenta nueva hay que configurarlas de nuevo, desde claude.ai, en el **entorno** de la sesión de
Claude Code (Settings → el entorno → secretos de red / conectores). No se pegan en el chat.

| Servicio | Para qué | Qué configurar en la cuenta nueva |
|---|---|---|
| **GitHub** | el repositorio y la rama | conectar GitHub e instalar la app de Claude en `Eltiokarma/Remotion_HistoriaPer-` (dicen que ya está) |
| **ElevenLabs** | la voz «Joder Jolines» (`scripts/narracion.py`) | una clave de API de ElevenLabs como secreto de red para el host `api.elevenlabs.io` (cabecera `xi-api-key`). La voz es un clon de Gerson: **voice id `sku3dGbfu1taqEDqvHsQ`**, modelo `eleven_v4`. La clave tiene que ser de la cuenta de ElevenLabs donde está ese clon |
| **Cloudflare R2** | las imágenes y pistas pesadas (`npm run recursos:bajar` / `subir`) | un token de API de Cloudflare con permiso «Workers R2 Storage: Edit», como secreto de red para `api.cloudflare.com` (Bearer), o en la variable `CLOUDFLARE_API_TOKEN`. Cuenta `b4f8e2c261b518999da0e8fc3d29fa05`, bucket `historia-recursos` (no son secretos) |
| **Higgsfield** | generar imágenes (`gpt_image_2_6`) | conectar el conector MCP de Higgsfield en claude.ai con la misma cuenta de Higgsfield (plan Plus; quedaban 856,5 créditos al cierre del 30 de noviembre) |
| **Google Drive** (opcional) | bajar los zip de Suno que sube Gerson | conectar el conector de Google Drive |

Sin el token de R2 **no se pueden bajar las imágenes** (no están en git): es lo primero. Sin ElevenLabs no se puede
generar voz nueva (la voz ya generada sí está en git, en MP3).

## Primeros comandos en la sesión nueva

```bash
git fetch origin claude/elegant-archimedes-09zvxa && git checkout claude/elegant-archimedes-09zvxa
cd historia && npm install
npm run recursos:bajar      # baja de R2 las 136 imágenes del manifiesto (necesita el token de Cloudflare)
npm run typecheck && npm run validar -- 001-el-hombre && npm run validar -- 005-la-plata-y-el-mercurio
```

Herramientas que usa el proyecto: Node 22, Python 3 con `numpy` y `Pillow`, `ffmpeg`/`ffprobe`, Chromium de Playwright para
renderizar (en la nube de Claude ya vienen). Render de un animatic: `npx remotion render v001-el-hombre out/x.mp4 --scale=0.5 --concurrency=4`.

## Dónde quedamos

Gerson descargó los dos últimos videos para corregir **contenido** (lo que se dice y lo que se muestra). La sesión nueva
empieza con sus notas, con el minuto.

| Video | Carpeta | Último render (fuera de git: se rehace con el comando de arriba) | Cómo se arma |
|---|---|---|---|
| **Prólogo** (Alfonso W. Quiroz) | `historia/videos/001-el-hombre` | P6 (8:00). Gerson dijo que **el Prólogo no se renderiza otra vez por ahora** | `python3 historia/videos/001-el-hombre/animatic_construir.py` (sobre `diseno/escenas-P2.json`) y `musica_construir.py` |
| **Ep. 1 · La plata y el mercurio** | `historia/videos/005-la-plata-y-el-mercurio` | A1 (12:05), enviado el 30 nov. para decidir cómo se maneja el texto | `animatic_construir.py` y `musica_construir.py` |
| Ep. 3 · La deuda defraudada | `historia/videos/003-la-deuda-defraudada` | A1 (10:30), hecho antes de las lecciones del Prólogo: **hay que rehacerlo con `LECCIONES_ANIMATIC.md`** | `animatic_construir.py` (todavía con el sistema viejo) |
| Ep. 2 · Saqueo patriota, Ep. 4 · El lavado | `002-…`, `004-…` | sin voz ni animatic; guiones v2 con acta del Escribano | — |

**Cómo está hecho:** cada episodio es datos (`escenas.json`) generados por un `animatic_construir.py` desde los tiempos
reales de la voz (`narracion_tiempos.json`). La pieza que dibuja todo es `historia/src/escenas/Mesa/` (capas, profundidad,
cámara, etiquetas, regla de tiempo, dispersión, aves, luces), con ayudas en `historia/scripts/mesa_lib.py`
(`vivo`, `eti`, `libro`, `a_carriles`, `ajustar_fuentes`, `cam`, `celdas`). La lista de lo aprendido está en
`historia/videos/LECCIONES_ANIMATIC.md`: se aplica a todo video nuevo y se marca en su informe.

## Pendientes

1. **Notas de Gerson sobre el Prólogo P6 y el Ep. 1 A1** (contenido y pantalla): aplicarlas en los `animatic_construir.py`.
2. **Prólogo:** rehacer «La cuenta» (el gráfico de niveles, componente viejo `LaCuenta`) en el estilo de la Mesa; los nombres
   de los gobiernos pasan sobre la tarjeta «Nunca apoyó al gobierno militar». Mejorar la escena «de trotskista a liberal».
   Medallón de Quiroz: `medallon-quiroz-a.png` (camisa, hasta la tesis) y `-b` (saco, desde Nueva York), redibujados de una
   foto que dio Gerson: **anotar en `fuentes.md` quién tomó la foto y el permiso** antes de publicar.
3. **Ep. 3:** rehacer el animatic con las lecciones (capas separadas, rótulos abajo, contraste, libros, sin ambientes).
4. **Ep. 2 y Ep. 4:** pasada para el oído, voz y animatic, siguiendo las lecciones.
5. **Música:** todo es provisional, recortado de la biblioteca del canal. Faltan las pistas de Suno (prompts en
   `historia/musica/prompts-suno-ep1-a-ep4.md`, formato en `docs/REGLAS_SUNO.md`); Gerson las sube en zip a su Google Drive.
6. **Ambientes:** se quitaron todos porque eran ruido sintetizado (sonaban a estática). Vuelven con grabaciones reales.
7. `[VERIFICAR]` abiertos en los `fuentes.md` (licencias de retratos, el muelle de la isla, Mendiburu, La Fuente, etc.).

## Reglas que no cambian (resumen; el detalle está en `CLAUDE.md` e `historia/CLAUDE.md`)

- Commits en español, en la rama de trabajo; el roadmap se actualiza en `roadmap/roadmap.json` y se publica con
  `node roadmap/generar.mjs` (nunca se edita `ROADMAP.md` a mano).
- Nada de caras inventadas de personas reales: retrato de dominio público, redibujo de una foto con permiso, o silueta.
- Datos con fuente y página; lo que falta, `[VERIFICAR]`.
- Antes de gastar créditos de Higgsfield en lote, decir cuántos; las imágenes van a R2 (`npm run recursos:subir`) y se
  registran en el `fuentes.md` del video.
