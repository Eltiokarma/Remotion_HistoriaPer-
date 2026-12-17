# sh02 · El informe secreto · dónde quedó (2026-12-17, Claude Code)

Rama `claude/hopeful-pasteur-v6paqi`, hecha desde `claude/project-thread-5qo468` (e8aedf7). Sin fusionar a `main`.

## Hecho

- `guion.md` + `v1b/voz_trabajo.txt`: **guion V1b**, 29 frases, **~2:38** estimado (157,9 s de voz y pausas), con tabla de
  repeticiones (regla 19), reglas 1–28 frase por frase y la tabla de cambios desde la V1 (`v1/`, ~3:29). **Sin voz.**
- `biblia.md` reescrita: tarjeta de cinco líneas, tres ganchos, ancla, actores (qué paga, cobra, gana), datos por frase con página,
  [VERIFICAR] y licencias.
- `planos.md`: 36 planos, mapas, retratos e imágenes con licencia. Higgsfield: 0 créditos.
- Animatic sin voz: `src/shorts/animatic/sh02/` (entrada propia, no está en `Root.tsx`). Render de revisión en
  `out/sh02/animatic_sh02_v1b.mp4` (fuera de git; se rehace con el comando de `Raiz.tsx`). Hoja: `v1b/animatic_contactos.jpg`.
- `leccion_sh02.md`: lo aprendido y las propuestas compartidas.

## Falta

1. **Karma:** aprobar la tarjeta y el texto (regla 17) y autorizar la voz.
2. **Escribano:** norma y ritmo del guion V1b; dar por buena la resta de f27 (más de 50 y más de 30 años) y la paráfrasis de f19 («de acuerdo por lo bajo» por «colusión»).
3. **[VERIFICAR]:** Nueva Granada desde 1739 (solo decide qué no se pinta); **licencia de la foto del retrato de Ulloa** (EXIF
   «© Pepe Morón»).
4. **Voz** (cuando Karma diga): una toma por tramo, whisper → reemplazar `v1b/mapa_tiempos.json` con el mismo formato; el animatic
   se mueve solo. Después, música (prompts de Suno por tramo) y sonido (AV-1 en `guion.md` §7).
5. Al fusionar: registrar `animatic-sh02` en `Root.tsx` y borrar la entrada propia (`leccion_sh02.md` §4).

## Para renderizar en una sesión nueva

```bash
cd historia && npm ci
API=https://api.cloudflare.com/client/v4/accounts/b4f8e2c261b518999da0e8fc3d29fa05/r2/buckets/historia-recursos/objects
for f in commons-Antonio_de_Ulloa.jpg commons-Jorge_Juan_y_Santacilia.jpg; do r=public/videos/003-la-deuda-defraudada/imagenes/retratos/$f; mkdir -p $(dirname $r); curl -sS --fail-with-body -o $r "$API/$r"; done
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
npx remotion render src/shorts/animatic/sh02/entrada.ts animatic-sh02 out/sh02/animatic_sh02_v1b.mp4 --browser-executable=$B --concurrency=4
```
