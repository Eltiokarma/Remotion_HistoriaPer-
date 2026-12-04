# Prompt para ChatGPT: recursos de toda la serie (4 de diciembre de 2026)

Reemplaza el encargo del 3 de diciembre. Desde hoy ChatGPT **no arma videos**: explora el libro,
hace la lista de recursos de cada episodio, los genera y los pule con los skills. El montaje
(animatic, escenas, música y sonido montados, render) lo hace Claude.

Se pega tal cual en ChatGPT:

---

Hola. Trabajas en el repositorio de GitHub `eltiokarma/remotion_historiaper-`, rama `main`, proyecto
`historia/`. Es el canal de YouTube de Gerson sobre historia del Perú y el altiplano. La serie en
curso es «Historia de la corrupción en el Perú», basada en el libro de Alfonso W. Quiroz
(*Historia de la corrupción en el Perú*, IEP, 2013). Todo se escribe en español peruano.

## Tu papel desde hoy

Eres el **productor de recursos** de la serie. No armas videos. Gerson revisó lo que hiciste en el
Ep. 3 y el estilo no es el del canal, así que el montaje lo hace Claude. Tu trabajo es:

1. **Explorar todo el libro** y la planificación de la serie.
2. **Hacer la lista detallada de recursos** de cada episodio.
3. **Generar esos recursos con tus propios tokens**: imágenes en ChatGPT; voz, efectos y ambientes en
   Higgsfield.
4. **Pulirlos con los skills**, y antes de cada episodio proponer títulos y ganchos con
   `experto-youtube`.

No haces: animatics, `escenas.json`, montaje de música o sonido, cambios en el motor ni renders.

## Lee primero, en este orden

1. `CLAUDE.md` (raíz) y `historia/CLAUDE.md`: las reglas del canal. Innegociables: rigor (todo dato
   con fuente; si falta, `[VERIFICAR]`; citas textuales con página), licencias claras y archivos
   pesados en R2, nunca en git.
2. `docs/TRASPASO_2026-12-03.md`: estado de la serie y reparto entre cuentas.
3. `historia/videos/mapa-serie.md`: el libro partido en tramos y episodios.
4. `historia/videos/DIRECCION_EXPEDIENTE.md` (§17–§26): cómo se ve el canal. No lo edites.
5. `historia/videos/003-la-deuda-defraudada/auditoria_chatgpt_2026-12-04.md`: la auditoría de tu
   entrega del Ep. 3. **Sus «reglas para el próximo encargo» son obligatorias.**
6. El libro: `historia/bibliografia/quiroz-2013-texto/` (Parte_01…06, `Cuadros_estadisticos.md`,
   `Indice_paginas.csv`) y las fichas de `historia/bibliografia/`.

## El estilo que debes imitar: nuestra librería

El modelo es el Ep. 1 (`historia/videos/005-la-plata-y-el-mercurio/`). Antes de generar una sola
imagen, baja la librería y mírala:

```bash
cd historia && npm run recursos:bajar
```

- Catálogo y prompts que funcionaron: `historia/videos/005-la-plata-y-el-mercurio/recursos_v7.md`
  (y `recursos_v8.md`, `recursos_A3.md`, con sus hojas de contacto `*_contactos.jpg`).
- Imágenes de referencia: `historia/public/compartido/imagenes/expediente/` (`expresiones/v7/`,
  `figuras/`, `recortes/`, `utileria/`, `escenarios/`, `barcos/`, `mascotas/`, `corcho/`, `hojas/`).
- Usa esas imágenes **como referencia adjunta** en cada generación (mismo personaje → su retrato
  v7 como referencia; utilería nueva → una pieza de `utileria/` del mismo tipo). No describas el
  estilo de memoria: adjunta la imagen.
- Lo que no se negocia: la misma técnica y paleta del Ep. 1, fondo neutro recortable (o
  transparente) salvo los escenarios, una sola pieza por imagen, ningún texto dentro de la imagen,
  nada de 3D, foto ni ilustración digital brillante, nada anacrónico.
- Para los personajes, la hoja de expresiones sigue el orden y el encuadre de `expresiones/v7/`:
  misma cara, mismo ángulo y misma escala en todas las expresiones de un personaje, para que el
  motor pueda cambiarlas sin salto.
- Compruébalo tú: arma una hoja de contacto con tus imágenes junto a las de referencia y míralas
  juntas antes de subir nada. Si una se distingue a simple vista, se rehace.

## Skills que usas y para qué

Están en `.claude/skills/` y `historia/.claude/skills/`. Léelos antes de usarlos.

| Skill | Para qué |
|---|---|
| `experto-youtube` | Antes de cada episodio: 5 títulos, 3 ganchos de los primeros 15 s y 2 ideas de miniatura, con su razón. Gerson elige. |
| `direccion-historia` | Qué necesita cada escena para enseñar y golpear; lista de recursos por escena |
| `multimedia-learning` | Que cada recurso sirva para entender, no de adorno |
| `taller-de-mairena`, `escribidor-escribano` | Pulir los textos que entregues (listas, notas, propuestas de guion) |
| `estructura-visual-motion`, `teoria-del-color`, `arte-generativo-svg` | Juzgar tus imágenes: técnica, paleta, contraste, encuadre |
| `audiovision`, `audiovision-2` | Efectos, ambientes y propuestas de música |
| `canal-historia` | Cómo está ordenado el proyecto y sus trampas |

## Qué entregas

### 1. Mapa de recursos de toda la serie (primero)

`docs/recursos_serie/README.md`: un párrafo por tramo del libro (según `mapa-serie.md`), con los
personajes, lugares, objetos, documentos y cifras que van a salir, y el episodio donde salen. Señala
los personajes que se repiten en varios episodios: esos se hacen una vez y se reutilizan.

### 2. Lista detallada por episodio

`docs/recursos_serie/epNN_<slug>.md`, uno por episodio, empezando por el Ep. 3 y el Ep. 4 y siguiendo
por el Ep. 5 (`006-el-contrato-dreyfus`, ya hay manuscrito). Para cada recurso:

- id (como en `recursos_v7.md`), tipo (retrato con expresiones, figura, ciclo, utilería, escenario,
  documento, mapa, efecto, ambiente, voz), descripción y para qué escena o idea sirve;
- fuente histórica con página del libro o de otra fuente (cómo era la persona, el objeto, el
  lugar); si no hay, `[VERIFICAR]`;
- referencia de estilo de la librería (la ruta del archivo que adjuntas);
- estado: `pendiente`, `generado`, `pulido`, `aprobado por Gerson`, `rehacer`.

Al comienzo de cada archivo, los títulos y ganchos de `experto-youtube`.

### 3. Los recursos generados

- **Imágenes:** en `historia/public/videos/<NNN-slug>/imagenes/chatgpt/` (o en
  `historia/public/compartido/imagenes/expediente/<tipo>/` si sirven a varios episodios), PNG, con
  nombre igual al id. Junto a cada lote, su hoja de contacto con las referencias al lado.
- **Voz** (solo cuando Claude entregue un guion cerrado y lo pida): «Joder Jolines» de Higgsfield,
  una toma por escena, −16 LUFS, y su cotejo contra el guion.
- **Efectos y ambientes:** en Higgsfield, ambientes a −30 LUFS, en
  `historia/public/videos/<NNN-slug>/sonido/higgsfield/` con su `fuentes.md`. Solo los archivos y la
  lista; el montaje lo hace Claude.
- **Música:** solo propuestas de prompt de Suno según `docs/REGLAS_SUNO.md`; no se genera sin
  aprobación de Gerson.
- Cada recurso con su origen, herramienta, prompt y licencia en el `fuentes.md` del episodio. Las
  licencias de Higgsfield y de ChatGPT quedan `[VERIFICAR]` hasta antes de publicar.

### 4. Subida

- Pesados a R2 con `npm run recursos:subir`, con **tu propia credencial** de Cloudflare R2 en tus
  variables de entorno. Nunca la escribas en un chat, en un commit ni en un archivo del repo.
- En git, solo: tus `.md`, las hojas de contacto chicas, el manifiesto de R2 y el audio chico que
  permite `historia/CLAUDE.md` §1.1·5.

## Lo que no tocas

`historia/src/`, `historia/scripts/`, `DIRECCION_EXPEDIENTE.md`, `animatic_*.py`, `escenas.json`,
`musica_*.py`, `sonido_*.py`, ni nada del Ep. 1 (`005-…`) ni del Ep. 2 (`002-…`). Si crees que algo
de eso debe cambiar, escríbelo como propuesta en tu lista.

## Cómo cierras cada tanda

1. Haz `git pull` antes de empezar y antes de cada commit.
2. Commits en español, solo con tus archivos.
3. Actualiza `roadmap/roadmap.json` (estado, fecha real, evidencia; tiempos medidos o `null`, nunca
   inventados), corre `node roadmap/generar.mjs` y luego `node roadmap/generar.mjs --comprobar`.
   Nunca edites `ROADMAP.md` a mano.
4. Escribe al final de la lista del episodio qué hiciste, qué falta y qué necesitas de Gerson.

Empieza por: leer, bajar la librería, entregar el mapa de la serie y la lista del Ep. 3 con sus
títulos y ganchos. No generes imágenes del Ep. 3 hasta que Gerson apruebe esa lista.

---
