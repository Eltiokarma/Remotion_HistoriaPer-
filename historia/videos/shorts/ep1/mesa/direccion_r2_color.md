# Dirección · Ronda 2 · silla Color

Cálculos con las funciones del skill. Las opacidades CSS se mezclan en sRGB codificado (no en luz lineal): se midió así, sobre papel #ede4d3.

| Cambio ajeno | Respuesta | Ajuste / motivo |
|---|---|---|
| Enseñar-2: paso previo con tinta a α ≥ 0,6 | ACEPTO CON AJUSTE | Tinta α 0,6 da 3,87:1 (falla 4,5 para texto); α 0,75 da 5,98. Texto del paso previo α ≥ 0,75; trazo y PNG, α ≥ 0,6 (≥ 3:1). Con grano ≈ −0,05. Reemplaza mi Color-7 (gris #8c8578 solo para trazo; el rótulo queda como pide Enseñar, en tinta α 0,75) |
| Animación-7: foco entre actas sin bajar de α 0,75, marco 4 px y escala 1,04 | ACEPTO CON AJUSTE | α 0,75 pasa para tinta (5,98), pero no para texto en almagre (4,24) ni en añil (3,21). El texto de acta va en tinta; añil/almagre quedan en marco, rótulo de bando y sello (gráficos ≥ 3:1). El marco de 4 px en el color de bando da ≥ 5,15 / 7,46 sobre papel. |
| Dibujo-6: gota sobre papel, sombra marrón 25 %, contorno fino #2a2f33 | ACEPTO | Contorno 10,7:1 sobre papel; coincide con mi Color-3. Se unifican: relleno #5f666c o el que decida Dibujo, contorno ≥ 3 px (el «fino» no basta a escala de teléfono) y el brillo nunca pasa por contraste (el #f4f6f7 solo da 1,14). |
| Dibujo-5: grano estático, probar en grises antes y después | ACEPTO | Es mi Color-2 llevado a método. Criterio de paso: rojo, añil y almagre ≥ 4,5 sobre el pixel más oscuro del grano (#E2D9C8: 4,67 / 4,64 / 6,72). |
| Dibujo-4: `feDisplacementMap` sobre las flechas | ACEPTO CON AJUSTE | El desplazamiento no mueve el color, pero afina los bordes de trazos de 6 px: la flecha de cargo en L (#2c4a73, 7,13) y la de despojo (#5a1f38, 6 px) deben conservar ≥ 3:1 contra el grano. Un efecto por vez (grano o filtro), como dice Dibujo. |
| Dibujo-3: hueca por contorno 6 px y máscara | ACEPTO | Coincide con Color-6: la hueca con contorno de tinta o #7d5a12 (4,98) y relleno papel. El contorno es el portador del contraste. |
| Dirección-7: una base a la vez en SF4; el rojo solo si es lo perdido | ACEPTO | Resuelve mi Color-4: los dos grupos de discos en tinta #2a231c; el rojo queda fuera salvo que Texto declare «perdido». El anillo hueco #7a705c (3,87) como apagado queda. |
| Enseñar-7(b): un solo color para la misma cantidad | ACEPTO | Coincide con Color-4. Ocre oscuro deja de ser el color de la fila y vuelve a ser «hueca/flujo». |
| Enseñar-7(c): base en gris, luego encender 6 y 4 | ACEPTO CON AJUSTE | La base «gris» debe ser el anillo #7a705c (3,87), no un relleno claro: el #cfc6b4 da 1,34:1 con papel. El encendido es relleno de tinta (9,14 con el anillo vacío), distinguible en gris. |
| Dirección-5: tachón rojo cuando la voz asienta | ACEPTO | El color del tachón: #b3261e sobre papel o #e0574b si el golpe ocurre sobre negro. Nunca un rojo intermedio. |
| Dirección-2/3: el rojo y el negro solo en el beat 5; una sola excepción por short | ACEPTO CON AJUSTE | Rojo = culpa y corrector, no «golpe»: el tachón puede caer fuera del beat 5 si es corrector. Lo que se reserva es el negro. Así Dirección no choca con la regla del rojo. |
| Dirección-4: bajar el vapor a 0–2 volutas | ACEPTO | Menos grises superpuestos; el vapor, si queda, #5f666c a α ≥ 0,6 (adorno, no dato). |
| Alineación-2/3: subtítulo x 180–900 y actas 290 px | ACEPTO | Sin efecto en color; sí en mi Color-1: la sombra del subtítulo deja de mover color y la plantilla para papel (tinta) debe caber en 720 px. Las actas iguales ayudan a comparar añil/almagre (0,22 OKLab). |
| Alineación-3: la flecha rayada de denuncia en el hueco de 140 px | ACEPTO CON AJUSTE | La rayada es #231a12 (casi tinta): sobre papel 14,7. Entre dos actas de color de bando no hay choque; las flechas rojas de dinero entran por el borde izquierdo de Amat y almagre/rojo caen a 0,057 en protan: dejar los 24 px de papel y rotular «10 000». |
| Animación-8: la gota solo en los shorts de mercurio | ACEPTO | Menos exposición del único gris frío de la paleta; la gota sobre papel necesita siempre contorno. |
| Sonido: (negro con silencio una sola vez) | ACEPTO | Es mi riesgo de equilibrio sobre el negro, confirmado. |

## Choques entre sillas que veo
1. **Dibujo-5 (grano) + Dibujo-4 (filtro) + Animación (opacidades):** los tres lavan a la vez. Solución: un efecto por vez y medir el color final del cuadro, no el de la paleta.
2. **Enseñar-2 (α 0,6) vs Animación-7 (α 0,75):** valores distintos para lo mismo. Unificar en α 0,75 para texto y 0,6 para trazo.
3. **Dirección-3 (una excepción: negro) vs Dirección-5 y Color (rojo del tachón):** si el tachón rojo es la excepción en un short, el negro no lo es. Dirección decide cuál; Color no cambia valores.

## Mis cambios revisados
- **Color-1 (subtítulos sobre papel): se mantiene.** Ajuste: x 180–900 (Alineación-2).
- **Color-2:** se mantiene, con el criterio del grano medido (Dibujo-5).
- **Color-3:** se funde con Dibujo-6 (contorno ≥ 3 px).
- **Color-4:** se mantiene y queda adoptado por Dirección-7 y Enseñar-7.
- **Color-5, 6, 8:** sin cambios.
- **Color-7: reformulado.** Texto del paso previo α ≥ 0,75 en tinta; solo trazo y PNG bajan al gris.
