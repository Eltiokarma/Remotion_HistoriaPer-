# Flujo de los shorts · ronda 2 · silla del Escribano

2026-12-11. Skill: `escribidor-escribano` (§5, §13, §14). Leí las nueve propuestas de la ronda 1.

## 1. Respuestas

| Propuesta | Respuesta | Motivo |
|---|---|---|
| Mairena: «recién entonces [tras la puerta 2] el Escribano revisa» | **AJUSTO** | La verdad va primero (§5): un dato falso en la tarjeta contamina todas las vueltas. Reviso la verdad en V0 y la forma (escalas 2 a 6) sobre el animatic. No toco el ángulo (§18) |
| Dirección: el guion no se congela en V1, la frase se corrige en V2 | **ACEPTO** | Coincide con mi r1: el compás se juzga en voz alta (§9.5) |
| Estructura: guion y voz se congelan con la voz definitiva | **ACEPTO** | Después, cambiar el texto obliga a regrabar |
| Biblia que solo cierra Dirección (Dirección, Mairena) | **ACEPTO** | Cambiar el eje es decisión de autor (§5); yo propongo |
| Formato: `biblia.md` (Dirección) contra `biblia.json` (Animación) | **AJUSTO** | `biblia.md` para la intención y un solo archivo de filas que alimente el animatic. Cada fila lleva `id`, frase, rótulo, entrada y salida, fuente con página y estado (verificado, de memoria o `[VERIFICAR]`). Si hay dos copias del texto, divergen |
| Voz de trabajo | **Sin voto en el motor** | Mi condición: que se pueda reescribir. El banco solo sirve si la frase existe tal cual. Decide Sonido |
| Voz válida («Joder Jolines» o «Narrador Historia Puno») | **Lo decide Karma** | `historia/CLAUDE.md` §1.1·1 y `docs/RUTINA_ELEVENLABS.md` nombran voces distintas. Hasta aclararlo, ninguna toma definitiva |
| Prueba con 3 personas sin contexto (Plataforma, Enseñar) | **ACEPTO** | Mi skill lo exige aparte: «el lector en frío y el visto bueno de Gerson siguen siendo filtros aparte» (§14) |
| Render del animatic a 540 × 960 | **ACEPTO** | Sin oírla no juzgo el compás ni la lectura de rótulos |
| Karma ve el animatic y no guiones sueltos ni actas por silla | **ACEPTO** | Le llega una línea mía: cuántos `[VERIFICAR]` quedan y si doy fe |

## 2. Choques que resuelvo

- **¿Cuándo entra el Escribano?** En dos momentos fijos y no al final: en V0 (verdad de la biblia y de las tarjetas) y en
  cada cierre de vuelta desde el animatic, solo sobre las filas que cambiaron.
- **¿Quién coteja la toma definitiva?** Sonido mide la toma (AV-3) y yo comparo palabra por palabra la toma, la fila y el
  subtítulo. Es la última puerta del texto.

## 3. Lo mínimo para moverme coordinado

| Recibo | De | Cuándo | Archivo |
|---|---|---|---|
| Hechos con página | Rigor | V0 | `biblia.md`, §Fuentes |
| Tarjeta de cinco líneas | Mairena | V0 y V1 | `biblia.md` |
| Filas con frase y rótulo | Mairena y Enseñar | cada vuelta | archivo de filas |
| Tiempos de palabra | Sonido | desde el animatic | `palabras.json` |
| Cuadros con rótulos a 360 px | Dibujo y Alineación | V3 | hoja de contactos |
| Toma definitiva | Sonido | al congelar | mp3 y su transcripción |

Entrego `shN/acta_texto_vN.md` con el formato de §14: cita con fila y archivo, escala, gravedad y reescritura propuesta.
Cierro con «doy fe» o «no doy fe». Una alta de verdad bloquea la puerta; lo demás lo decide Dirección.
