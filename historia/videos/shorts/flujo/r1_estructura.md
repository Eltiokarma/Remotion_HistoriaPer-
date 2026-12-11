# Flujo · ronda 1 · silla de estructura visual y motion

2026-12-11 · skill cargado: `estructura-visual-motion` (SKILL.md, `references/proceso-motion.md` §4, §15–17 y §19,
`references/estructura-y-secuencia.md` §1, §3, §7, §8, §10 y §11). Base: mi auditoría `ep1/auditoria/S06v3_estructura_motion.md`.

## 1. Cómo trabaja un motion designer de verdad

- **No avanza por fases, sino por incertidumbres.** Shaw: «prueba primero lo que podría obligar a rehacer más». A cada duda le toca
  su evidencia: si no se sabe qué ocurre, storyboard; si no se sabe cómo se verá, style frame; si no se sabe si el ritmo funciona,
  animatic (§4).
- **El storyboard es una herramienta de reescritura** (Block §10). Se dibuja mientras el guion todavía se puede cambiar.
- **Mira la secuencia completa** (Hartstone) y hace seis miniaturas antes de desarrollar una: pulir un cuadro suelto crea apego.

## 2. Por qué el flujo lineal falla en mi parte

1. **El guion del S6 se aprobó como un diagrama de dos carriles**, no como una secuencia de imágenes. Ningún acabado lo arregló.
2. **La imagen se diseñó sin el tiempo real.** Con los tiempos medidos, la cámara `pesado` daba 2095–2480 px/s y hubo que rehacerla
   al construir (informe v3 §2.1).
3. **La jerarquía salió por accidente.** El golpe (5 en la curva) pesó menos que el camino (3). Un animatic en grises lo habría
   mostrado en una hora.
4. **Los style frames (fase 5) llegan después de aprobar el guion (B).** Si una frase no se puede ver, ya no hay vuelta barata.

## 3. Qué recibo y qué entrego

| Recibo | De quién | Cuándo | Formato |
|---|---|---|---|
| Intención del short en tres frases | Dirección | vuelta 0 | biblia |
| Borrador del guion por beats | Texto | vuelta 0 y siguientes | tablero, columna «se dice» |
| Duraciones reales por frase | Sonido | vuelta 1 | `palabras.json` de la voz temporal |
| Qué hay en R2 y a qué tamaño sirve en 9:16 | Inventario | vuelta 0 | hoja de contactos |
| Qué debe entenderse en cada beat | Enseñar | vuelta 0 | tablero, columna «se entiende» |

| Entrego | Cuándo |
|---|---|
| Tres frases de cambio, **curva de intensidad con su transformación**, constantes, 1–2 progresiones y la excepción reservada | vuelta 0 |
| Seis miniaturas del momento difícil y 1 por beat, con un **verbo** debajo (presentar, revelar…) y tres cifras: escala del protagonista, % de tinta, plano | vuelta 0–1 |
| Lectura del animatic en grises a 128 px | vuelta 1 |
| Color script del short (masas, no detalle) y la lista de los style frames que hacen falta | vuelta 2 |
| Auditoría de la muestra (cronología + una pasada por componente) | vuelta 4 |

## 4. El artefacto compartido

Hacen falta dos cosas, y nada más:

- **Biblia del short** (una página, fija tras la puerta 0): la intención como relación verificable, las reglas observables y lo que
  no se puede perder.
- **Tablero = una línea de tiempo única** (`tablero.json`, del que se genera la hoja y el animatic). Lleva una fila por beat y estas
  columnas: se dice · se entiende · miniatura · verbo · escala/tinta/plano · intensidad · sonido · fuente. Cada silla escribe solo
  su columna; un cambio en una columna avisa a quien comparte la fila (sirve la tabla de impactos de `PROTOCOLO_MESA.md`).

El **animatic** es el tablero puesto en tiempo: la pieza que todos revisan a la vez.

## 5. Ciclos y puertas

Una escalera de fidelidad: cada peldaño responde una duda y se puede retroceder sin perder lo de abajo.

| Vuelta | Duda que resuelve | Pieza | Mi trabajo | Puerta |
|---|---|---|---|---|
| 0 | ¿Qué cambia? | Biblia + guion en palabras + miniaturas | Tres frases, curva, reglas, miniaturas con verbo | Dirección fija la intención |
| 1 | ¿Ocurre en orden y a tiempo? | **Animatic de miniaturas** con voz temporal y tiempos reales | Grises, intensidad medida contra la curva, que ninguna transición supere al golpe | Mesa sobre el animatic; el guion puede cambiar aquí |
| 2 | ¿Cómo se ve? | 3–4 style frames, uno del **momento difícil** y uno del golpe | Color script; reviso masas, valor y profundidad | Karma aprueba lenguaje |
| 3 | ¿Funciona con imagen real? | Animatic con los style frames + voz definitiva | Recompruebo la curva con los tiempos definitivos | Guion y voz se congelan aquí, no antes |
| 4 | ¿Se entiende y se siente? | Muestra (cuadros y hoja; render si Karma lo pide) | Auditoría y prueba con otra persona | Karma aprueba la muestra |

Al cerrar cada vuelta, todas las sillas miran la **misma** pieza, cada hallazgo cambia una variable y Dirección decide. Si una vuelta toca la intención, se vuelve a la 0. Si solo toca el ritmo, a la 1.

**Voz temporal.** El animatic necesita duraciones reales, no estimadas. La voz del banco sirve solo si el texto coincide; para un
guion nuevo, recomiendo **ElevenLabs con la voz elegida en modo borrador desde la vuelta 1**: cuesta poco, da tiempos casi
definitivos, y la toma final se graba en la vuelta 3. Esto contradice la regla 4 del flujo actual («no se genera audio antes de B»):
propongo cambiarla por «no se genera la voz **definitiva** antes de la puerta 3». Afecta a Sonido.

## 6. Cuándo ve Karma qué

1. **Vuelta 0**, 2 minutos: la biblia y la hoja de miniaturas. Es lo más barato de cambiar.
2. **Vuelta 1**: el animatic de miniaturas, con la pregunta «¿se entiende qué pasa y dónde está el golpe?». Es la puerta que faltó
   en el S6.
3. **Vuelta 2**: los style frames a tamaño real del celular.
4. **Vuelta 4**: la muestra.

Ninguna vuelta pasa a Karma sin la prueba de control a 128 px en grises y, desde la vuelta 1, sin la pregunta a otra persona: «¿qué
pasó?, ¿cuándo lo entendiste?».

**Declaro impactos:** Texto (el guion queda abierto hasta la vuelta 3), Sonido (voz borrador en la vuelta 1), Dirección (decide al
cierre de cada vuelta), Plataforma y Enseñar (revisan el animatic de la vuelta 1, no el texto suelto).
