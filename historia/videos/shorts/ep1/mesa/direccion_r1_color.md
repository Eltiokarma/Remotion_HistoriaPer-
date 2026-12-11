# Dirección v1 · Ronda 1 · silla Color (`teoria-del-color`)

Cálculos: funciones del skill, sRGB, WCAG; ΔOKLab con Machado 1,0. Paleta: `escenas.json` (fondo #1c1b19, papel #ede4d3, ocre #c2a878, rojo #b3261e, verde #5e6b4e), `relaciones.ts`, `Bandos.tsx`.

## 1. Veredicto
**APROBADO CON CAMBIOS.** Pasar a papel es correcto (cálculo), pero la propuesta no mide tres pares reales: subtítulos sobre papel, gota sobre papel y los discos de SF4.

## 2. Lo que está bien y se queda
- Foja de papel: almagre 7,46 y añil 5,15 pasan sobre papel; sobre negro dan 1,83 y 2,65 (cálculo repetido, coincide).
- Rojo reservado a culpa y corrector; ocre claro solo sobre negro (7,51), ocre oscuro sobre papel (4,98).
- Pares con señal redundante (forma, lado, rótulo) y el aviso de deutan rojo/ocre oscuro: ΔE 0,017 confirmado.
- Cifras enteras, sin contar desde cero; dominio fijo.

## 3. Cambios

**Color-1 · Subtítulos sobre la foja (bloqueante).** `Subtitulos.tsx` pinta `paleta.papel` (#ede4d3) y ocre claro con sombra negra. Sobre papel: papel sobre papel = 1,00:1; ocre claro = 1,82:1; la sombra negra a 0,85 solo sombrea. Cambio: sobre foja, subtítulo en tinta #2a231c (12,27:1), clave en almagre #7B2D18 (7,46) con subrayado, sombra off. Sobre negro y sobre lámina, mantener papel/ocre claro (negro 13,64 y 7,51). El color del subtítulo se decide por el fondo del tramo, no por el short.
Afecta a: Alineación y Diseño (el cambio ocurre en cada corte foja↔negro↔lámina; las transiciones 2 y 5 deben llevar el cambio de color con el fondo), Enseñar (legibilidad del subtítulo), Dibujo (la sombra negra desaparece sobre papel).

**Color-2 · Grano de la foja con margen.** Con el grano 0,12 el pixel local ronda #E2D9C8: rojo 5,18→4,67; añil 5,15→4,64; ocre oscuro 4,98→4,48 (falla); verde 4,51→4,06 (falla); mercurio #5f666c 4,62→4,16 (falla). Cambio: (a) grano ≤ 0,08 o multiply sin aclarar; (b) texto fino solo en tinta/almagre/cargo (≥ 6,7); (c) ocre oscuro, verde y mercurio solo en trazo ≥ 6 px o texto ≥ 56 px (3:1 de gráficos/texto grande). Hipótesis: el grano es un modelo mío (mezcla 12 % de #6b5a3a); medir el fotograma real.
Afecta a: Dibujo (grosor y peso de las flechas huecas), Diseño (el grano como capa), Plataforma/render (el costo del grano ya estaba en riesgos).

**Color-3 · La gota sobre papel.** El mercurio #8f969c da 2,37:1 sobre papel: se pierde como pieza «firma». Cambio: sobre papel gota rellena #5f666c con contorno tinta 4 px y brillo papel (2,37 → contorno 12,27); sobre negro #8f969c (5,75). Una sola gota, dos fichas de color según fondo.
Afecta a: Dibujo (dos rellenos del mismo SVG), Diseño (el contorno cuenta en el aplastamiento 0,12), Dirección (la firma debe leerse en el primer cuarto de segundo).

**Color-4 · Discos de SF4: encendido/apagado.** El disco apagado no está definido. Un apagado #cfc6b4 da 1,34:1 contra papel y 3,7–3,9:1 contra encendido: el «6 de 10» sería casi invisible. Cambio: apagado = anillo hueco 4 px en #7a705c (3,87 sobre papel), encendido = relleno sólido. Además, el «rojo apagado» del PBI contradice «rojo solo para culpa» (4 % del PBI no es culpa), y mezclado al 50 % con papel (#D3A99C) da 1,68:1. Cambio: ambos grupos en tinta #2a231c (9,14 contra apagado, 12,27 contra papel); la identidad la dan el rótulo y la fila, no el matiz. Ocre oscuro solo si se pide diferenciar, nunca con rojo (deutan 0,017).
Afecta a: Enseñar (la base rotulada es lo que distingue), Dibujo (anillo vs sólido), Texto (la frase «casi 6 de cada 10» lleva el peso, no el color), Dirección (el rojo conserva su sentido).

**Color-5 · Rojo sobre negro.** #b3261e sobre #1c1b19 = 2,63:1: la cruz, el tachón de golpe o el rótulo «sin quintar» en negro se pierden. Cambio: sobre negro usar #e0574b (4,62:1; ΔOKLab 0,133 respecto del rojo, se lee como el mismo rojo). Si el tachón va sobre papel, #b3261e.
Afecta a: Dirección (sentido del rojo: misma culpa, otro valor), Dibujo (dos valores en la paleta de tinta), Sonido (nada).

**Color-6 · Tinta sobre lámina.** SF1 pone nodos, flechas huecas y rótulos de 56 px sobre `horno-desazogar`. Calculado: a α 1 la lámina tiene Y media 0,31 y la tinta oscura pierde (ocre oscuro ≈ 2,2:1); a α 0,35 sobre papel (desaturación 40 %) sube a Y 0,62 y da: tinta 9,8; ocre oscuro 3,98; rojo 4,14; mercurio #5f666c 3,69 (en p10 3,2). Cambio: con la lámina atenuada, rótulos en tinta o almagre, no en ocre/mercurio; las flechas huecas con contorno 6 px y relleno papel. En `refinacion-noche` (SF2) todo baja ~0,5: el ocre oscuro da 3,45 (justo, se queda en gráfico, nunca en texto). Texto sobre lámina sin atenuar: placa papel con tinta, no letra suelta.
Afecta a: Alineación (la placa ocupa área en x 450–900), Dibujo (relleno de flechas), Diseño (la atenuación debe estar completa antes de que llegue el rótulo, no durante).

**Color-7 · «Paso anterior en gris».** El gris de SF1 debe ser transición de grafismo, no de texto. Los rótulos del paso previo se quedan en ≥ 4,5:1 (#5f666c 4,62; con el grano 4,16, así que tinta α 0,75 si hay dudas). Solo el trazo y el PNG bajan a #8c8578 (2,9).
Afecta a: Enseñar (el rótulo anterior debe seguir legible mientras se explica), Diseño (el gris es de estado, no de salida).

**Color-8 · Daltonismo.** Medido: rojo/almagre 0,115 normal, 0,057 protan: la separación física de 24 px es necesaria, pero además no pueden tocarse con la punta. Añadido: despojo #5a1f38 con almagre 0,100 (0,095 protan) y con tinta 0,055 protan: la forma dentada y el rótulo son obligatorios. Ocre oscuro/verde 0,074 y verde/mercurio 0,054 (0,010 tritan): no usarlos en el mismo plano sin rótulo. Verde queda fuera de las flechas.
Afecta a: Dibujo (forma como portadora de identidad), Alineación (los 24 px son parte de la regla).

## 4. Riesgos de equilibrio desde Color
- Pasar a papel mueve el peso al centro de lo claro; el negro del golpe pasa a ser el único contraste fuerte: usarlo más de dos veces por short lo vuelve rutina (Dirección).
- Solo tinta, almagre y añil dominan; si Dibujo añade otros matices (morado, verde, turquesa de `relaciones.ts`), el plano pierde la afinidad del papel. Tope: tres matices más tinta por plano.
- El documento no distingue color de significado: rojo (culpa), almagre (bando) y despojo (pérdida) caen a 0,06–0,12 entre sí. La señal es la forma, no el matiz; si el rótulo se retrasa, el color solo no lo resuelve.
- Todo se probó en cálculo; falta el fotograma real (grano, lámina, teléfono con brillo alto).
