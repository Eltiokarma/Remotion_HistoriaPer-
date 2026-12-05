# Auditoría del riel de tiempo · Ep. 1 · 2026-12-05

Pedido de Gerson: llevar a todo el video el criterio de los dos primeros minutos (Quito, Lima, Huancavelica): cada fecha
importante que dice la voz lleva debajo del riel un rótulo corto con ícono; nada apretado, nada encimado, y que guíe.
Fuente de cada fecha: `Q` = Quiroz (ver `fuentes.md`); cuando el texto en pantalla ya existía y estaba cotejado, se dice.

Revisión con cuadros fijos cada 3 s (hojas «antes» y «después» del riel por escena; no se renderizó video).

## Reglas que se aplicaron

- Rótulo de abajo solo mientras la cámara está dentro de una foto (entra 0,8 s después de que la foto empieza a llenar el
  cuadro y sale cuando vuelve el corcho): en el corcho, bajo el riel, hay tiras y fotos clavadas.
- Como máximo 2 rótulos a la vez; los que se tocan se separan solos (`Linea.tsx`, `cajasAbajo`).
- La pestaña de memoria de una fecha que ya no se usa se borra (`olvida`); el número del año del riel se oculta bajo una
  pestaña (ya no se ven «1650» y «1660» encimados).
- El cursor dice solo la fecha que dice la voz; el texto pasa al rótulo de abajo. Se quitaron las cuentas «CASI 5 AÑOS» y
  «4 AÑOS» (criterio del modelo: nada de «23 AÑOS»).
- Lo que hay arriba en una foto baja lo justo para dejar libres los rótulos (`_libra_rotulos_abajo`, con cascada).

## Por escena

| Tramo | Problema (antes) | Arreglo | Rótulos nuevos · fuente |
|---|---|---|---|
| s00 · 0:25–1:40 | Cursor con texto largo y sin rótulos; «1750 · LOS REGALOS» sin fuente y con la cuña en 1758 | Cursor «1758» y «1755-1758»; se quita 1750 | HUANCAVELICA 1758 (Q p. 59 n. 1) · EL INTERINO 1755-1758 (Q pp. 84-85 n. 59) |
| s01 · 1:45–3:18 | Modelo bien en Quito, pero los rótulos pisaban las tiras del corcho (1744); 1744 suelto en el discurso; 1735·1744·1749 apretados | Rótulos solo dentro de fotos; se olvida 1744 al entrar al discurso; 1758 queda como pestaña | (modelo de Gerson, sin cambios) |
| s02 · 3:19–4:37 | 1729 y 1749 sueltos en las fotos; pestaña 1660 sobre el «1650» | Cursor 1633 y «DÉCADA DE 1690»; 1729 olvidado | SE VENDEN CARGOS 1633 (Q p. 70, según Ulloa y Juan; p. 72) · EL INFORME SECRETO 1749 (Q p. 60; p. 72 n. 30) · SE VENDE EL VIRREINATO, década de 1690 (Q p. 71 n. 25) |
| s03 · 4:37–6:51 | 1660 (sobre 1650) y 1812 sueltos; pestaña 1707 tocando el cursor en Madrid; cursor 1709 con rótulo 1710 | Olvida 1660 y 1812; cursor en 1710 | LIMA 1707 (Q p. 94) · PISCO 1707-1710 (Q pp. 94-95) · MADRID 1710 (Q p. 95 n. 81; guion «según el fiscal, 1710») |
| s04 · 6:51–8:25 | Cursor en 1575 (no lo dice nadie) con texto; 1812, 1707, 1702 sueltos; 1702 y 1707 sobre el «1700»; «AL TERMINAR EL MANDATO» tapaba la pestaña 1702 | Cursor en 1565; olvida 1812, 1707, 1702 | EL CORREGIDOR, década de 1560 (Q p. 68) · HUANCAVELICA · LA MITA 1622 (Q p. 80; p. 78 n. 43) · JUICIO DE RESIDENCIA (Q p. 68) |
| s05 · 8:26–10:52 | 1560 y 1702 sueltos toda la escena; cursor 1756 en el corcho y 1758 en las fotos; rótulos largos repetidos en el cursor | Cursor «1758» en las 7 fotos y también en el corcho; olvida 1560 y 1702; el texto de cada foto pasa abajo | 7 rótulos con los textos ya cotejados de cada foto (LA MINA Y EL ALMACÉN DEL REY, PARA QUÉ SERVÍA EL MERCURIO, QUÉ ES LA PIÑA, EL QUINTO REAL, LA PIÑA SIN QUINTAR, EL CONTRABANDO, LA MINA); 1758 (Q p. 59; pp. 84-85) |
| s06 · 10:53–13:37 | 1560 y 1622 sueltos; 1760·1761·1764 apretados | Olvida 1560, 1622 y 1760 | — (escena de corcho: lo guían las tiras) |
| s07 · 13:38–15:20 | «1776 1777 1780 · EL CUZCO» encimados; cuentas «CASI 5 AÑOS» y «4 AÑOS»; 1781·1780·1784 apretados | Cursor 1780 y 1784; sin cuentas; olvida 1776 y 1781 | ARECHE 1777 (Q p. 110; p. 114 n. 132) · EL CUZCO 1780 (Q pp. 112-113) · LAS INTENDENCIAS 1784 (Q p. 114) |
| s08 · 15:20–17:28 | 1777·1780·1781 y 1781·1784·1786 apretados | Olvida 1780, 1781, 1784; cursor 1786 en el derrumbe | HUANCAVELICA 1786, el derrumbe (Q p. 118 n. 142) |
| s09 · 17:29–19:15 | 1781 y 1784 sueltos junto a «1750-1819 · LA CUENTA» | Olvida 1781 y 1784 | LA CUENTA DE QUIROZ 1750-1819 (Q cuadro 1.2, p. 125) |

## Lo que queda pendiente

- **Corcho bajo el riel de cuadro.** Cuando la cámara se acerca al corcho, algunas tiras y fotos quedan debajo del riel
  (s01 2:30, s04 7:48–8:00, s05 9:51–10:27, s06 11:21–11:24, s07 15:09–15:18 «INTENDENCIAS»/«LLAMAN A MADRID A ESCOBEDO»,
  s08 15:51–16:09 y 16:42–16:51). Es encuadre de cámara del corcho, no del riel; no se tocó.
- **Aplanadas.** Las fotos cuyo título bajó para dejar sitio a los rótulos (p. ej. V_ABOLIDO, V_PISCO) necesitan
  `node scripts/aplanar.mjs` y subir recursos; no se hizo.
- V_JUICIO conserva el cursor «AL TERMINAR EL MANDATO» (no es una fecha; el juicio no tiene año propio en el guion).
- En V_PUEBLO, «DÉCADA DE 1560» aparece unos segundos antes de que la voz lo diga.
- Se quitó «1750 · LOS REGALOS DE PLATA»: no hay fuente para 1750.
