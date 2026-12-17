# sh05 · La plata sin sello · dónde quedó (2026-12-17, segunda sesión)

- **Rama:** `claude/short-sh05`, creada desde `claude/project-thread-a3h25p` (`c94e5a8`). Sin fusionar a `main`.
- **Hecho:** `biblia.md` (tarjeta, ganchos, ancla, actores de la cadena, rigor), `guion.md` + `guion_voz.txt` (texto para la voz, sin
  generar), `tiempos_estimados.json` (`medir_guion.py`), `planos.md` (tabla generada por `medir_planos.ts`), animatic mudo en
  `src/shorts/animatic/sh05/` (entrada propia `index.ts`, composición `sh05-animatic`, 540 × 960) y `leccion_sh05.md`.
- **Render de revisión:** `historia/out/sh05_animatic_v1.mp4` (fuera de git; se rehace con el comando de abajo).
- **Espera a Karma:** el texto del guion y la decisión **[DECIDE KARMA]** que queda en la biblia (el cierre en Ulloa). Ya
  decididas: la rebaja de 1735 se dice y la duración se queda en ~2:40. Después, la fe del Escribano.
- **Bloqueado por Karma (17-dic):** voz (ni ElevenLabs ni Higgsfield) e imágenes nuevas de Higgsfield (si se quieren, son 4 créditos:
  `planos.md`).

## Comandos

```bash
cd historia
npm ci                                   # si falta node_modules
python3 videos/shorts/ep1/sh05/medir_guion.py              # guion → tiempos_estimados.json
NODE_OPTIONS=--unhandled-rejections=warn npx tsx src/shorts/animatic/sh05/medir_planos.ts   # huecos de > 3 s
export REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
npx remotion bundle src/shorts/animatic/sh05/index.ts --out-dir out/.paquete-sh05
node scripts/cuadros_short.mjs sh05-animatic out/cuadros-sh05 0,600,2800 --reusar --paquete out/.paquete-sh05
npx remotion render src/shorts/animatic/sh05/index.ts sh05-animatic out/sh05_animatic_v1.mp4 --browser-executable=$REMOTION_BROWSER
```

## Cuando llegue la voz

1. Una toma por tramo con «Joder Jolines», ajuste B, del texto de `guion_voz.txt` (las pausas ya están escritas).
2. Whisper → un JSON con la forma de `tiempos_estimados.json` más `palabras: [{ "w", "s" }]` por frase; cambiar el `import` de
   `src/shorts/animatic/sh05/tiempos.ts`. Volver a correr `medir_planos.ts`.
3. Registrar la composición en `src/Root.tsx` al fusionar (hoy vive solo en `sh05/Root.tsx`).

## Fuentes (con página)

Ver `biblia.md` § Rigor y § Actores. Las principales: Quiroz 2013, pp. 59, 70, 84, 85, 90, 92, 93, 122, 141; Contreras (ed.) 2020,
t. 3, pp. 111, 302, 303, 336.
