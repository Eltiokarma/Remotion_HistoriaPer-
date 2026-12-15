# sh03 V3 · rótulos de los personajes y objetos (silla DIBUJO, 2026-12-12)

Fuente única: `ROTULOS2` en `src/shorts/animatic/sh03v3/personajes2/Rotulo2.tsx` (esta tabla sale de ahí). Componente
`RotuloSvg`: tarjeta de luz con borde de tinta y un hilo con punto hasta lo que nombra; letra del canal **HA Máquina**
(Special Elite, `src/estilo/fuentes.ts`) en **dos tamaños**: 52 px la línea principal y 40 px la segunda (a 1080 × 1920).
Lectura: 17 caracteres por segundo, mínimo 1 s (`lecturaS`). Ancho medido con fontTools (0,52–0,60 em por carácter; se usa
0,60 para que no se quede corto). Área segura del short: x 96–936, ancho máximo útil 840 px; ninguno la pasa.

Estados: **listo** = tiene fuente y puede ir a pantalla · **verificar** = falta la página o el folio: queda aquí con
`[VERIFICAR]` y **no sale en pantalla** · **sin** = no tiene fuente: sin rótulo.

| personaje / objeto | texto | estado | lectura (s) | ancho (px a 1080) | beat (palabra de la voz) | fuente |
|---|---|---|---|---|---|---|
| comerciante | ~~un comerciante~~ → **el conde de Cañete / comerciante** (apertura V4c, 2026-12-13) | listo | 1,7 | 602 | P1 · «conde» 4,08 s V4 (la 2.ª línea con «comerciante» 5,48 s V4); entero en pantalla hasta el corte a P2 (7,19 s V4): 3,1 s | Q p. 71 n. 25 («El comerciante Francisco de Villavicencio, conde de Cañete»; biblia.md l. 36–37); «el conde de», guion_resto §9.3 |
| comerciante | Francisco Núñez / de Villavicencio | listo | 1,9 | 508 | H5b · «Francisco» 140,92 s | biblia (guion_resto §2) |
| comerciante | conde de Cañete / título comprado | listo | 1,8 | 508 | H9 · «Cañete» 151,90 s (en la etiqueta chica) | biblia; título comprado (guion_resto §2) |
| corregidor | corregidor / juez y autoridad del rey | listo | 2,1 | 616 | C2 «corregidor» 28,16 s · C5 «juez» 32,32 s | Q p. 76; «Corregidor y justicia mayor», S f. 429; castigo y destierro, Q p. 105 |
| corregidor | vara de justicia | verificar | 1,0 | 539 | (C3 · 30,46 s, si se agrega) | insignia del oficio por convención general; sin página en las fuentes del episodio |
| funcionario | funcionarios / de abajo | listo | 1,2 | 414 | P5, la balanza (apertura V4c) · «funcionarios» 13,82 s V3 = 16,48 s V4, hilo a la primera mano (sin figura) | la voz (guion_apertura); el plan no lo rotula |
| Castelfuerte | virrey Castelfuerte / 1724-1736 · militar estricto | listo | 2,8 | 712 | F3 · «Castelfuerte» 100,32 s (en la ficha) | Q p. 96; Q p. 68 |
| cura | cura | listo | 1,0 | 165 | F12 · «curas» 114,58 s | complicidad de caciques y curas, Q p. 68. El plan §2.9 dice «sin rótulos: la voz los nombra»: decide Karma |
| tributario | indio tributario | listo | 1,0 | 539 | C9 · «indio» 37,18 s | tributo de 4 a 9 pesos, guion_apertura §8.2 (Q pp. 67-68) |
| tributario | unku · yacolla | verificar | 1,0 | 477 | (C9, segunda línea, si se verifica) | GP 1615 (dibuja unku y yacolla); falta el folio y su vigencia en 1696 |
| tributario | chuspa | verificar | 1,0 | 227 | — | GP 1615; falta el folio |
| tributario | chullo | sin | — | 227 | — | decisión de Karma; el chullo de punto con orejeras en 1690–1720 no está verificado |
| muchacho | menores de 18 | listo | 1,0 | 446 | E3 · «menores» 83,22 s (la tira que crece) | Q pp. 67-68 |
| anciano | mayores de 55 | listo | 1,0 | 446 | E4 · «mayores» 84,72 s | Q pp. 67-68 |
| muleta | con discapacidad | listo | 1,0 | 539 | E5 · «discapacidad» 87,22 s | Q pp. 67-68 («incapacidad física») |
| cacique | cacique / jefe de su comunidad | listo | 1,6 | 520 | E6 · «caciques» 88,58 s | Q pp. 67-68; S f. 159, n. 3 |
| cacique | vara de mando · tocapu | verificar | 1,3 | 726 | — | vara: plan v3 §2.6; tocapu: GP. Sin folio |
| Cañete apagado | † Acapulco / 20 de abril de 1697 | listo | 1,8 | 496 | I1–I2 · «Acapulco» 160,36 s (ficha) | biblia (guion_resto §2) |
| bolsa | 250 000 pesos | listo | 1,0 | 446 | A7 · «250» 4,50 s (en la etiqueta del sillón) | biblia |
| sitial | virrey | listo | 1,0 | 227 | A8 · «virrey» 6,30 s | la voz; el sillón es símbolo (su forma, [VERIFICAR]) |
| Lima | Lima | listo | 1,0 | 165 | B1 · «Lima» 17,20 s V3 = 19,92 s V4 (apertura V4c: plano P7, el mapa del virreinato; hilo al punto de Lima) | la voz; plan_animacion_v3 §1 (A1–B1: «Lima» se rotula cuando la voz lo dice) |
| sitial (P4) | inversión | listo | 1,0 | 321 | «lógica» 8,84 s (v3e: plano P4; Karma 12-12: sin bolsa, hilo al sitial del palacio) | concepto, no dato: revisión del coordinador en b1b2.md (2026-12-12): la compra del cargo como inversión que se espera recuperar (la voz, 9,86–12,8 s) |
| corona | rey de España | listo | 1,0 | 446 | B2 · «rey» 19,68 s | la voz; Corona de España |
| libro | COBRÓ · DECLARÓ | listo | 1,0 | 508 | F15 / F17 · 119,40 s y 122,84 s (cabeceras) | dos cuentas, Q p. 68 |
| monedas | 4 a 9 pesos al año | listo | 1,1 | 601 | C13 · «cuatro» 45,32 s (v3e: plano Q8, hilo al cuenco) | Q pp. 67-68 («entre cuatro y nueve pesos»); guion_apertura §8.2; la v1 y la v2 ya lo rotulaban |
| etiqueta del corregidor | en venta desde 1678 | listo | 1,1 | 632 | «Desde 1678» 63,3 s (v3e: plano R2, la etiqueta del cargo) | Q p. 70 («La venta de cargos se extendió para incluir al de corregidor en 1678») |
| criollo | criollos ricos | listo | 1,0 | 477 | «criollos» 67,6 s (v3e: plano R4) | Q p. 70 («vendidos mayormente a criollos acaudalados»; paráfrasis, sin comillas) |
| arca | cajas reales | listo | 1,0 | 415 | «cajas» 51,22 s (v3e: plano Q11, hilo al arca) | Q p. 68; Seminario 2016, f. 81 (los corregidores entregaban el tributo a las cajas reales); biblia |
| padrón | revisita / recuento de indios | listo | 1,6 | 472 | F7 · «revisita» 106,80 s | Q p. 68; qué es una visita, S f. 445 |
| regla (B7B8) | fines de la década / de 1720 | listo | 1,5 | 641 | F2 · «década» 97,54 s (v3e: plano R5, hilo a la llave 1725-1730) | «a finales del decenio de 1720», Q p. 68; guion_resto §10 |
| regla (B9B10) | 1696 → 1812 | listo | 0,6 | — | B9B10 T5 · «1812» 133,17 s | 1812: Q p. 72; 1696: Q p. 71 n. 25 |
| regla (B9B10) | 116 años | listo | 0,5 | — | B9B10 T6 · «cien» 135,37 s | cálculo 1812 − 1696 |
| comerciante (B9B10) | el conde de Cañete | listo | 1,1 | 602 | B9B10 T6 · «conde» 136,57 s | Q p. 71 n. 25; guion_resto §9.3 |
| comerciante (B9B10) | Francisco Núñez / de Villavicencio | listo | 1,8 | 508 | B9B10 T8 · «Francisco» 140,93 s | TEMPUS p. 59; Q p. 71 n. 25 |
| ficha (B9B10) | comerciantes flamencos / Sevilla | listo | 1,7 | 860 (ficha) | B9B10 T10 · «comerciantes» 145,83 s | TEMPUS p. 59 |
| Cañete apagado | Acapulco · 20 de abril de 1697 (B11B12) | listo | 1,8 | 836 (ficha de 44) | R5 · «Acapulco» 160,36 s; la fecha se escribe desde 161,07 s | biblia (2026-12-12): TEMPUS p. 59, «cayó enfermo y falleció el 20 de abril de 1697», en Acapulco |
| mapa (Karma 12-12) | Virreinato del Perú · 1696 / límites aproximados | listo | 2,6 | 350 (cartela) | P0 · cartela, 0–2,6 s | audiencias antes de 1717, Venezuela fuera: biblia, Registro 2026-12-12 · mapa (extensión APROXIMADA, [VERIFICAR] contra mapa histórico); 1696: Q p. 71 n. 25 |
| etiqueta del precio (Karma 12-12) | ≈ US$ 9 millones* | listo | 1,0 | 600 (tira) | P2 · 5,27 s y R10 · ≈ 175 s | cálculo: biblia, Registro 2026-12-12 · conversión |
| nota de pantalla (Karma 12-12) | *valor de su plata al precio / de hoy (dic. 2026) [R10: + «: ≈ S/ 31 millones»] | listo | 2,8 (P2–P3: 3,5 s en pantalla) · 3,8 (R10: 3,9 s, quieta hasta el final) | 936 (banda) | P2–P3 · 5,73–8,8 s; R10 · 175,4 s → final | método de Karma; plata 43,7–45,1 USD/oz; 3,472 S/ por US$ (SUNAT 10-12-2026, Expreso) |
| Cañete (R9, Karma 12-12) | virrey del Perú / cargo comprado | listo | 1,8 | ≈ 540 (etiqueta chica) | R9 · «título» 172,6 s, bajo «conde de Cañete» | TEMPUS p. 59; Q p. 71 |
| Cañete apagado | ¿Era corrupto? (B11B12) | listo | 1,0 | 477 | R6–R7 · «corrupto» 164,48 s | la voz; plan_animacion_v3 §2.12 e I3: la pregunta del giro (excepción `texto-repite-voz` declarada) |

Notas:

- `vara de justicia`, `unku · yacolla`, `chuspa`, `vara de mando · tocapu`: **[VERIFICAR]** (faltan folio de Guaman Poma o
  página; la vigencia en 1690–1720 no está comprobada). No salen en pantalla.
- `chullo`: **sin rótulo**. El chullo es decisión de Karma, fecha [VERIFICAR]; nunca va en un rótulo.
- `cura`: el plan v3 §2.9 dice «sin rótulos: la voz los nombra». Queda listo por si Karma lo quiere; si no, se quita.
- `virrey Castelfuerte / 1724-1736 · militar estricto` mide 712 px: cabe en el short (840) pero no en la tarjeta de la hoja;
  ahí se muestra achicado (observado).
- Tope de pantalla (`COMPOSICION_PANTALLA.md`): no más de 2 rótulos nuevos a la vez ni 4 encendidos. Los dos cuadros de la
  entrega llevan 2 cada uno.
- **B9B10** (bloques 9 y 10): «250 000 pesos» reaparece en T7 como etiqueta del brazo (misma fila `bolsa`). «La diferencia» no se rotula a propósito: el recuadro rojo la muestra y el silencio la sostiene. El año del título de conde ([VERIFICAR] 1668/1688) no sale.
