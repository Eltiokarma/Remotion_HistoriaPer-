# 24 · Caja baja en frases y citas (bloque 4 de la auditoría tipográfica del Ep. 1)

Prueba de las propuestas S1 (primera mitad: frases largas en mayúsculas) y S3 (segunda mitad: las citas con tres voces) de la
auditoría tipográfica del Ep. 1 del 2026-12-08. Hecha el 8 de diciembre de 2026. **No toca el episodio.**
**Estado:** cuadros fijos revisados por el agente; **esperando la decisión de Gerson**.

| | |
|---|---|
| Composición | `lab-24-caja-baja` (150 cuadros = 5 s, 1920 × 1080, 30 fps): una pieza por segundo |
| Código | `Muestra.tsx` (copia el estilo de la cartela de `Mesa/Escena.tsx` y de la tira de `Riel/Escena.tsx`; sin dependencias nuevas) |
| Cuadros | `laboratorio/resultados/24-caja-baja/1-V_LIMA.jpg` … `5-DESPOTICA.jpg` (1:1) y `hoja-celular.jpg` (las cinco a 844 px de ancho, como un celular apaisado) |
| Clip | no se hizo: son cuadros quietos, sin movimiento que juzgar |

## La pregunta

> ¿Las frases (seis palabras o más) y las citas textuales siguen en mayúsculas, o pasan a caja baja? Y si pasan, ¿en qué letra?

## Las cuatro versiones

Cinco piezas reales del Ep. 1, con el texto, cuerpo, color y caja de `escenas.json`. En cada cuadro, apiladas a escala de pantalla:

- **A · hoy:** mayúsculas en su familia (IM Fell versalitas 34, Plex Mono 26 o Special Elite 26).
- **B · la misma familia en caja baja.**
- **C · EB Garamond en caja baja:** la voz de las preguntas y de las citas a pantalla negra. Las citas van en cursiva. La mono
  y la máquina suben de 26 a 30, porque la Garamond a 26 mide como una mono de 22.
- **D · lo mismo que C con el cuerpo × 1,25:** 34 → 42 y 30 → 38.

Los rótulos breves (sub, referencia) quedan en mayúsculas, como pide la regla propuesta (mayúsculas solo hasta cinco palabras).

## Lo medido

Ancho del renglón más largo y altura de la letra que se lee: la mayúscula en A, la x en C y D. Se midió con los TTF de
`public/compartido/fuentes` usando PIL, con el interletrado de `estilo/fuentes.ts`.

| Pieza | A: ancho · mayúscula | C: cuerpo · ancho · x | D: cuerpo · ancho · x |
|---|---|---|---|
| V_LIMA (5:18) | 1130 px · 23,2 | 34 · 661 px · 13,9 | 42 · 816 px · 17,2 |
| V_ROCA (10:37) | 1057 px · 23,2 | 34 · 605 px · 13,9 | 42 · 747 px · 17,2 |
| V_PLAYA (10:12) | 655 px · 18,1 | 30 · 438 px · 12,3 | 38 · 555 px · 15,5 |
| CITA74 (13:00, tira) | 724 px · 18,5 | 30 · 578 px · 12,8 | 38 · 731 px · 16,3 |
| DESPOTICA (15:03) | 665 px · 23,2 | 34 · 411 px · 14,6 | 42 · 508 px · 18,0 |

Lo que sale:

- La Garamond en caja baja ocupa **38–42 % menos de ancho** que las mayúsculas de IM Fell, pero su x mide el **60 %** de esas
  mayúsculas. Al mismo cuerpo (C), la frase se ve más chica de lo que era.
- D devuelve buena parte del tamaño (x de 17 contra mayúscula de 23) y **sigue siendo más angosta que A** en las cinco piezas;
  en CITA74 queda igual de ancha. Es decir: pasar a caja baja no cuesta espacio, aun subiendo el cuerpo un cuarto.

## Lo observado (cuadros a 1:1 y la hoja de celular)

1. **B no sirve con IM Fell** (V_LIMA, V_ROCA, DESPOTICA). IM Fell es de versalitas: la caja baja sale como versalita con la
   inicial alta, sin ascendentes ni descendentes. No gana silueta, solo se achica. Lo anticipó la auditoría y se confirma.
   **En la mono y la máquina, B sí es caja baja de verdad** (V_PLAYA, CITA74) y se lee mejor que A sin cambiar la voz.
2. **C se lee mejor que A, pero pierde presencia:** en el celular, la frase de V_ROCA en C es la más fina de las cuatro.
3. **D es la más clara de las cuatro**, en 1:1 y en el celular: silueta de palabras, tamaño parecido al de hoy y caja más
   angosta. En las citas (CITA74, DESPOTICA), la cursiva separa la voz del otro de la voz del expediente, que era S3.
4. **En la tira, C invierte la jerarquía:** el sub «AMAT AL CONSEJO» (mono semibold 26) pesa más que la cita en cursiva de
   30. D lo arregla (38 contra 26). Si se elige C, el sub tiene que bajar de peso.
5. Lo fino de la cursiva salmón sobre la cartela oscura (DESPOTICA C) aguanta a 1:1. En el celular, a 34, es lo más débil de la
   hoja. A 42 (D), no.

## Lo que falta decidir (Gerson)

- **¿Caja baja en las frases?** Recomiendo que sí. La regla quedaría así: mayúsculas solo en rótulos de hasta cinco palabras o
  32 caracteres; las frases y las citas, en caja baja.
- **¿En qué letra?** Recomiendo **D** para las frases de las ventanas y las citas: Garamond a 42 en las cartelas de 34 y a 38 en
  las de 26. Las citas, en cursiva. 42 y 38 no están en la escala del canal (46 / 34 / 26). La otra salida es dejar la frase
  de la ventana en el nivel 1 (46): sigue siendo más angosta que hoy (V_LIMA: 893 px contra 1130), pero compite con el
  título.
- **¿Y las tiras del corcho que no son cita?** Con B (máquina en caja baja), el expediente sigue escribiendo a máquina y solo
  las citas cambian de voz.
- **Prueba con personas que sugería la auditoría:** tres cartelas en A y en D, 3 s cada una, a alguien que no conoce el guion.
  Contar qué recuerda de cada una.

## Si se aprueba: lo que hay que tocar

1. `animatic_escenas.py`: el texto de las frases y citas, escrito en caja baja (cuidando nombres propios y tildes), con
   `fuente='libro'` y el cuerpo nuevo.
2. `Mesa/Escena.tsx`: la cursiva para `clase === 'cita'` en `libro`. `Riel/Escena.tsx`: una tira de cita en `libro` cursiva,
   como propone S3.
3. `riel_compone.py`: medir con la Garamond (y su cursiva). Además, `junta()` hoy reconoce las palabras cortas solo en
   mayúsculas (`_CORTAS`) y hay que hacerlo sin distinguir caja.
4. Rehacer las piezas afectadas, la comprobación de composición y la hoja de cuadros del episodio.

## Reproducir

```bash
cd historia
npx remotion bundle laboratorio/remotion/index.ts --out-dir /tmp/lab24
npx remotion still /tmp/lab24 lab-24-caja-baja out/24-1.png --frame=20 --browser-executable=/opt/pw-browsers/chromium   # 20, 50, 80, 110, 140
```

Las hojas JPG y la hoja de celular salen de esos PNG con PIL (calidad 82; la de celular a 844 px de ancho).
