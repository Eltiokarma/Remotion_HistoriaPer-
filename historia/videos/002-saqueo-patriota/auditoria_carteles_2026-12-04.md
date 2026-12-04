# Ep. 2 · Auditoría de carteles y texto en pantalla (4 de diciembre de 2026)

**Pedido de Gerson:** «una auditoría de la disposición de carteles en texto en todo el video. Saca frames cada 2 o 3
segundos y mira cuánto texto se llena en esas etiquetas. Mira que estén ordenadas, agrupadas correctamente con la idea y
que sean necesarias». Observó también que se repiten errores del Ep. 1.

**Método:** se sacaron 421 cuadros a 1080p, uno cada 2,5 s, del animatic A4 (antes del mapa de s00). Tres auditores
revisaron un tramo cada uno con los skills `diseno-y-animacion` y `estructura-visual-motion`. Cada cuadro se cruzó con
`animatic_escenas.py`, `escenas.json` y los tiempos de la voz. Las tablas por hallazgo (tiempo, cuadro, id, severidad y
corrección) están en los informes de cada tramo:

- [Tramo 1: s00–s03 (0:00–6:01)](auditoria_carteles_tramo1_2026-12-04.md)
- [Tramo 2: s04–s06 (6:01–10:59)](auditoria_carteles_tramo2_2026-12-04.md)
- [Tramo 3: s07–s09 y cierre (10:59–17:30)](auditoria_carteles_tramo3_2026-12-04.md)

## Las cifras

| | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|
| Rótulos nuevos por minuto | ≈ 14,8 (piso) | ≈ 17,1 | ≈ 15,7 |
| Máximo legible a la vez | 13 | ≈ 11 | 11 |
| Cuadros con más de 2 rótulos nuevos en 5 s | 25 de 145 | 19 de 119 | 13 de 157 |

La regla del canal (§5) admite **dos rótulos a la vez**. El episodio la pasa de largo en todos los tableros.

## Los errores que se repiten del Ep. 1 (por orden de daño)

1. **Lo viejo no se va.** Las definiciones y preguntas quedan a la vista en la idea siguiente:
   - VIRREINATO, de 0:56 a 2:55;
   - la pregunta del episodio junto a Kinder, en 6:20, 7:10 y 10:42;
   - las tiras de s07, hasta la parte de Gibbs;
   - la tira ENCARGO, unos 50 s.
2. **Los cierres de escena no juntan la idea.** La cámara se abre al riel entero y la letra queda de 5 a 14 px: una pared
   de 30 a 70 papelitos. Pasa en el cierre de s01 («dos deudas»), de s03, de s04, de s05, de s08 y en el final. Justo ahí
   §8 pide la imagen que junta lo dicho.
3. **Personas sin nombre o sin cargo a la vista.**
   - Los sellos tapan el nombre de Pezuela, Bolívar, Quirós, La Fuente, Osma y La Mar; la medalla tapa el de Barreda.
   - Los cargos de las fotos miden 13–14 px.
   - Las flechas que dicen el cargo pasan por detrás de otra pieza: MINISTRO DE HACIENDA de Castilla, entre otras.
4. **Piezas junto a la idea equivocada.**
   - La Fuente acusando cae entre Bolívar y Tudor.
   - La recreación de La Fuente prefecto cae entre La Mar y su hacienda, y se le puede atribuir a La Mar la fortuna de
     La Fuente.
   - Paroissien y Kinder nunca salen juntos.
5. **Rótulos cortados por el borde.** Entre ellos están «NEGOCIOS PRIVADOS», «EL IMPUESTO NO LLEGA», la definición del
   bono y «PRIMER PRESIDENTE DEL PERÚ».
6. **Texto que copia la voz.** El peor caso es «EL DUEÑO PERDIÓ SU HACIENDA…» (95 caracteres). La lista completa está en
   cada tramo.
7. **Jerarquía plana.** Casi todo es papel marfil o caja negra con máquina de escribir a 26–30 px.

## Ya corregido (4 de diciembre)

- **Barras con su cifra suelta.** El acomodo de textos del motor sacaba el número de su barra: «EL PERÚ SE COMPROMETE A
  DEVOLVER: 100» quedaba abajo y la barra, vacía. Pasaba en s00, s04, s05, s08 y s09. Ahora las 13 cifras van como hijas
  de su caja, y se comprobó con cuadros sueltos.
- «25 SE APARTAN» ya no se corta por el borde.

## Para la sesión del motor (no se toca desde aquí)

- **`src/components/expediente/Linea.tsx`, líneas 257 y 425:** el cursor del riel usa `Math.round` y redondea el año.
  Witt (julio de 1825) sale «1826» y los enviados (septiembre de 1822) salen «1823». Con `Math.floor` se arregla.
- **Reglas propuestas para el componente** (tramo 3, tabla final):
  - un sello nunca tapa el nombre;
  - una etiqueta de flecha va encima de las piezas;
  - una vista abierta del riel sin texto legible no dura más de 2 s.

## Decisiones para Gerson

1. **El cierre del episodio:** qué imagen de síntesis va en lugar de la pared de papelitos (tramo 3 propone una tira con el
   patrón del episodio).
2. **Densidad:** bajar a unos 8–10 rótulos por minuto, quitando lo que repite la voz. Hay que aceptar que salgan datos
   secundarios de la pantalla.
3. **Los [VERIFICAR] que salieron** (detalle en cada tramo):
   - el año final, 1849 o 1850;
   - el título y el cargo de Cochrane;
   - el cargo de Monteagudo y el de García del Río;
   - si Tudor llama «invasores» a Bolívar;
   - la cita «el mayor millonario de la república»;
   - la frase del «habría» de Gibbs;
   - la fuente de la Ley de Aduanas.
