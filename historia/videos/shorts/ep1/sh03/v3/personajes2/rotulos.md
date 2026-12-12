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
| comerciante | un comerciante | listo | 1,0 | 477 | A6 · «comerciante» 3,32 s | biblia; compras de la década de 1690, Q p. 71 |
| comerciante | Francisco Núñez / de Villavicencio | listo | 1,9 | 508 | H5b · «Francisco» 140,92 s | biblia (guion_resto §2) |
| comerciante | conde de Cañete / título comprado | listo | 1,8 | 508 | H9 · «Cañete» 151,90 s (en la etiqueta chica) | biblia; título comprado (guion_resto §2) |
| corregidor | corregidor / juez y autoridad del rey | listo | 2,1 | 616 | C2 «corregidor» 28,16 s · C5 «juez» 32,32 s | Q p. 76; «Corregidor y justicia mayor», S f. 429; castigo y destierro, Q p. 105 |
| corregidor | vara de justicia | verificar | 1,0 | 539 | (C3 · 30,46 s, si se agrega) | insignia del oficio por convención general; sin página en las fuentes del episodio |
| funcionario | funcionarios / de abajo | listo | 1,2 | 414 | A9–A11 · «funcionarios» 13,82 s (el plan v3 no dibuja la figura) | la voz (guion_apertura); el plan no lo rotula |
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
| corona | rey de España | listo | 1,0 | 446 | B2 · «rey» 19,68 s | la voz; Corona de España |
| libro | COBRÓ · DECLARÓ | listo | 1,0 | 508 | F15 / F17 · 119,40 s y 122,84 s (cabeceras) | dos cuentas, Q p. 68 |
| padrón | revisita / recuento de indios | listo | 1,6 | 472 | F7 · «revisita» 106,80 s | Q p. 68; qué es una visita, S f. 445 |
node:internal/process/promises:394
    triggerUncaughtException(err, true /* fromPromise */);
    ^

TypeError: Failed to parse URL from /compartido/fuentes/SpecialElite-Regular.ttf
    at node:internal/deps/undici/undici:15456:13
    at async loadFont (/home/user/Remotion_HistoriaPer-/historia/node_modules/@remotion/fonts/dist/cjs/load-font.js:18:26) {
  [cause]: TypeError: Invalid URL
      at new URL (node:internal/url:818:25)
      at new Request (node:internal/deps/undici/undici:10034:25)
      at fetch (node:internal/deps/undici/undici:10763:25)
      at fetch (node:internal/deps/undici/undici:15454:10)
      at fetch (node:internal/bootstrap/web/exposed-window-or-worker:75:12)
      at Object.fetchFontData (/home/user/Remotion_HistoriaPer-/historia/node_modules/remotion/dist/cjs/font-face-registry.js:11:21)
      at loadFont (/home/user/Remotion_HistoriaPer-/historia/node_modules/@remotion/fonts/dist/cjs/load-font.js:18:60)
      at cargar (/home/user/Remotion_HistoriaPer-/historia/src/estilo/fuentes.ts:7:3)
      at <anonymous> (/home/user/Remotion_HistoriaPer-/historia/src/estilo/fuentes.ts:9:1)
      at Object.<anonymous> (/home/user/Remotion_HistoriaPer-/historia/src/estilo/fuentes.ts:39:1) {
    code: 'ERR_INVALID_URL',
    input: '/compartido/fuentes/SpecialElite-Regular.ttf'
  }
}

Node.js v22.23.5

Notas:

- `vara de justicia`, `unku · yacolla`, `chuspa`, `vara de mando · tocapu`: **[VERIFICAR]** (faltan folio de Guaman Poma o
  página; la vigencia en 1690–1720 no está comprobada). No salen en pantalla.
- `chullo`: **sin rótulo**. El chullo es decisión de Karma, fecha [VERIFICAR]; nunca va en un rótulo.
- `cura`: el plan v3 §2.9 dice «sin rótulos: la voz los nombra». Queda listo por si Karma lo quiere; si no, se quita.
- `virrey Castelfuerte / 1724-1736 · militar estricto` mide 712 px: cabe en el short (840) pero no en la tarjeta de la hoja;
  ahí se muestra achicado (observado).
- Tope de pantalla (`COMPOSICION_PANTALLA.md`): no más de 2 rótulos nuevos a la vez ni 4 encendidos. Los dos cuadros de la
  entrega llevan 2 cada uno.
