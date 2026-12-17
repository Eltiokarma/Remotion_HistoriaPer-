# Logo del canal «Ni Medio Peso»

Versión 2 (aprobada por Gerson el 2026-12-17): la moneda de oro mordida, con luz, relieve y textura. Todo sale de
`generar.mjs`; no hay nada dibujado a mano ni generado con IA.

## Archivos

| Archivo | Qué es |
|---|---|
| `svg/logo-completo.svg` | Moneda + «Ni Medio / Peso» (1065×440, texto convertido a contornos) |
| `svg/icono.svg` | Moneda sola, con todo el detalle |
| `svg/icono-mini.svg` | Moneda sola simplificada para tamaños chicos (sin perlitas, sin textura, canto y corte más gruesos) |
| `png/logo-completo.png` | 2130×880, fondo transparente |
| `png/icono-512.png` | 512×512, fondo transparente (sale de `icono.svg`) |
| `png/icono-48.png` | 48×48, fondo transparente (sale de `icono-mini.svg`) |
| `revision/` | Hojas de la última ronda: jerarquía, ícono a 48 px sobre cuatro fondos, moneda grande, logo sobre blanco y oscuro |

Regenerar: `npm install` y `node generar.mjs` (con `--hoja DIR` escribe también las hojas de revisión).

## Decisiones cerradas por Gerson (no se tocan)

Moneda de oro mordida una sola vez, en luna creciente, mordida arriba a la derecha con dos cachitos;
pocas rajaduras desde el borde mordido; mapa de Sudamérica en relieve; wordmark en dos líneas en
Baloo 2 ExtraBold marrón oscuro (`#4A3508`); dos piezas (logo completo e ícono).

## Cómo está hecho el relieve

- **Una sola luz**, arriba a la izquierda. Los biseles circulares (canto, línea interior, corte de la
  mordida) usan un degradado lineal en la dirección de la luz: como la normal de un bisel circular es
  radial, ese degradado da el sombreado de Lambert exacto y no depende de la resolución.
- **Canto**: bisel exterior con estriado, lomo, bisel interior, canal con 60 perlitas (cada una con su
  sombra y su brillo) y línea interior en resalte.
- **Mapa**: contorno real (Natural Earth 1:50m, paquete `world-atlas`), proyección equirrectangular,
  simplificado y suavizado con Catmull-Rom. La tierra sobresale del campo: borde claro hacia la luz,
  borde oscuro y sombra arrojada del lado contrario; las fronteras van incisas.
- **Corte de la mordida**: una pared de 6 unidades con su propio degradado (oscura donde mira lejos
  de la luz, clara cerca del cachito de abajo), labio brillante arriba y línea de base oscura.
- **Textura y desgaste**: grano fino (`feTurbulence` + luz difusa), pátina de baja frecuencia y unos
  pocos rayones. Semilla fija (1821).
- **Atmósfera**: tres sombras apiladas (contacto, media y ambiente), resplandor del canto del lado de
  la luz, luz de rebote cálida abajo a la derecha y un destello.

## Qué cambió respecto de la versión 1

- **Proyección del mapa**: `x=(lon+60)·2,0−25`, `y=−(lat+21)·2,0+1` (antes escala 2,2 y −27). Con la
  escala de la v1, la Guajira y Tierra del Fuego se salían del campo y chocaban con las perlitas.
- **Lienzo del logo completo**: 1065×440 en vez de 1200×440, para que el margen derecho del texto sea
  igual al margen izquierdo de la moneda (45). Moneda y texto siguen en las posiciones de la v1.
- Geometría de la moneda, mordida, colores base, perlitas y tipografía: sin cambios.

## Pendientes y avisos

- **Brasil**: con la mordida de la v1 queda visible una franja del oeste de Brasil (Acre y Amazonas),
  entre Perú/Colombia y el corte. La forma reconocible de Brasil sí cae en la mordida. Para que no
  quede nada habría que mover el mapa o la mordida, y eso recorta Bolivia. Gerson decidió dejarla
  así (2026-12-17).
- **Fondos oscuros**: la moneda funciona; el wordmark marrón no se lee. Si el logo va a ir sobre
  oscuro hace falta una variante clara del texto.
- A 48 px se lee la luna de oro con canto y una mancha de tierra; el mapa no se reconoce a ese tamaño.
- Nada de esto está en R2: se sube cuando Gerson lo autorice.
