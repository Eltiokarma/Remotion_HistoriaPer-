# sh10 · El virrey que llegó endeudado · RETOMA (2026-12-17)

Karma pasó este short a Claude Code a las 06:09 (UTC). Esta sesión se detuvo antes de escribir la V3. Aquí queda dónde quedó.

## Lo que ya existe (no rehacer)

- `biblia.md` (V0, tarjeta aprobada en `../SERIE_V0.md`), `v1/guion.md` (con la tabla de fuentes §4, toda cotejada) y
  `v2/guion.md` (3:15 estimados, con quién gana y quién pierde, soles y mapas) y `v2/propuestas/` (10 láminas).
- Código de las láminas: `historia/src/shorts/animatic/sh10/` (`Laminas10.tsx`, `mapas10.ts`, `Sh10Propuestas.tsx`),
  registrada en `src/Root.tsx` como `sh10-propuestas`. Sirve de base del animatic.

## Cotejo hecho hoy contra `historia/bibliografia/quiroz-2013-texto/` (páginas impresas)

Todo coincide con `v1/guion.md` §4: p. 69 (residencias «absueltos o reprendidos levemente»), p. 93 («contravenir un bando o
decreto»; la plata piña compraba la mercadería de contrabando, lo que respalda «los socios se quedaban con la mercadería»),
pp. 94–95 (todo el caso), pp. 122–124 (cuadro 1.1, columna I: Castelldosrius 0,4 M al año, la más alta de ocho; «de modo
conservador»). Dato nuevo, p. 95: Marí también cobraba por nombrar corregidores interinos; el de Pisco e Ica (Betancur) reemplazó
al titular, Francisco Espinosa de los Monteros, y «Espinosa y un grupo considerable de comerciantes vascos» fueron los que lo
denunciaron. Solo hechos, sin motivo: posible variante del giro para que Karma decida (la V0 sacó a Espinosa de la voz).

## Lo que la V3 debe arreglar de la V2 (reglas 19–28)

1. **Regla 23, el final:** la V2 termina en un dato (400 000 al año, «premio»). Orden propuesto: golpe (separado en 1709, silencio
   1,6 s) → «¿Era corrupto?» (cuadro 1.1 y el juego del «premio») → «¿Y recibió algún castigo, además de perder el cargo?» →
   apeló, murió en Lima en 1710 esperando → residencia de 1717 («casi siempre terminaba en absolución o regaño») → «Y como era de
   prever, el juicio no los castigó en serio» (los herederos) → imagen quieta, sello, cola 2–3 s.
2. **Regla 25/19, datos dos veces:** «endeudado» sale tres veces (dejar el gancho y el puente); «menos el rey» y «el rey no
   cobraba ni un peso» repiten la definición de contrabando (el rey que pierde va solo en pantalla); «se llevaba millones de pesos
   en plata» repite «los franceses se llevaban la plata»; «algo que casi nunca le pasaba» y «una sanción con escasos precedentes»
   son el mismo dato (queda uno en la voz).
3. **Regla 10:** «bando contrario» (Barcelona) choca con «contra un bando» (etimología): decir «el partido rival».
4. **Promesa temprana (regla 5):** tras el gancho, «Y en Lima terminaría metido en un escándalo que llegó hasta Madrid» (Q p. 94
   «escandalosos casos», p. 95 Madrid); se contesta con la denuncia ante el Consejo de Indias.
5. **Ganchos:** escena (elegido, el de la tarjeta), dato («De cada cuatro pesos de un contrabando de tres millones, uno era del
   virrey»), paradoja (Q p. 94: «Paradójicamente», el primer virrey borbón, socio del contrabando que la Corona perseguía).
6. «No había comprado el cargo» necesita su contexto para sostenerse solo: Q p. 70 da la venta de cargos (1633, corregidor 1678);
   la venta del cargo de virrey hay que citarla de otra página o decir «como otros» con fuente [VERIFICAR].

## Pendiente (todo)

`biblia.md` V3 (actores: franceses → plata; socios → mercadería; autoridades de Pisco → la fuente no dice qué ganaban;
virrey → 25 %, cobrado por su asesor; rey → pierde el impuesto), `v3/guion.md` con tiempos a 5,8 sílabas/s y tabla de
repeticiones, `v3/planos.md`, animatic sin voz y `leccion_sh10.md`. Sin voz (orden de Karma, 17-dic).

## Entorno

`npm ci` corrió en `historia/` y falló (ver el log al reintentar); el navegador de Remotion no quedó instalado. Para no tocar
`Root.tsx` ni `registro.ts`, conviene renderizar el animatic con una entrada propia (`registerRoot` en la carpeta de sh10).
