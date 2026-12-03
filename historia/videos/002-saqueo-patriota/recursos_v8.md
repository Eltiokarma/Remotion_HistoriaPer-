# Ep. 2 «Saqueo patriota» · recursos v8: las piezas que faltaban

3 de diciembre de 2026 (sesión «Ep. 2 · imágenes»). Tope autorizado: 120 créditos de Higgsfield. **Gastados: 6.**
Nada de esto está montado en el animatic (eso es de la sesión «pantalla»): abajo va qué pieza entra en qué escena y frase.
**Ninguna pieza está aprobada por Gerson. Toda pieza es RECREACIÓN.**

Ruta: `H8` = `public/videos/002-saqueo-patriota/imagenes/higgsfield/v8/` (fuera de git, en R2). Hojas originales en `H8/hojas/`.

## Qué faltaba (inventario)

Se revisaron `recursos_v5.md`, `recursos_v7.md`, `imagenes_ep2.md`, `sustitutos_A1.json` (vacío), los dos pendientes, el
guion v6, `animatic_escenas.py` y el manifiesto de R2. **Queda poco por generar:** cada archivo que nombra el A3 existe en
R2, ningún medallón comparte imagen con otra persona y el guion v6 no pide imágenes nuevas respecto del v5 (solo cambia
frases). Lo que seguía con sustituto o como ficha sin foto, por cuánto se ve:

| # | Pieza | Escena · frase (A3) | Qué había | Cuánto se ve |
|---|---|---|---|---|
| 1 | Silueta del abogado de la Corona | ESC 0 · «Un abogado de la Corona británica opinó que ese contrato era nulo en la práctica, por usura» (≈0:18–0:27) | `obj-11-pagina-periodico.png` hacía a la vez de abogado y de recorte (`animatic_escenas.py:98-99`); el guion v6 pide `silueta-abogado` | ≈8,5 s, pero es el gancho del primer minuto |
| 2 | Recorte del *Lincoln's Sun* | La misma frase | La misma página `obj-11` | Los mismos ≈8 s |
| 3 | Olmedo y Paredes | ESC 5 · «según los diplomáticos peruanos» (≈8:11); ESC 9 · «Contra Kinder, los diplomáticos peruanos…» (≈15:25), flecha `NO DEVUELVE LOS BONOS` | Ficha sin foto (`animatic_escenas.py:426,762`) | ≈17 s en 2 escenas |
| 4 | Sombreros de papel del consignatario | ESC 8 · «El que vendía el guano llevaba las cuentas, y además era el prestamista de su cliente» (≈13:00) | Dos tiras de texto `SOMB1` y `SOMB2` (`animatic_escenas.py:652-653`); `revision_A3` §6.3 lo daba como «no entró» | ≈8–15 s |

Lo que **no** se generó y por qué:

- **Riva-Agüero y Osma con expresiones v7:** Gerson decidió no hacerlos (`recursos_v7.md`, decisiones 2 y «No se generaron»).
  Ojo: el motor nuevo hace fallar `S.expresion` sin bustos v7 (`005…/revision_A7_motor2_2026-12-03.md` §5); mientras no se
  les ponga expresión, no hace falta.
- **Retrato de Cochrane:** sigue sin licencia comprobada; queda la silueta.
- **Lista de precios de la bolsa** y **pabellón británico:** sin fuente; no se generan hasta tenerla (`fuentes.md`, «Siguen
  `[VERIFICAR]`»).
- **Kinder, Witt y las fotos con `persona=`:** no necesitan imagen nueva; se arreglan declarando `persona=` en el
  constructor (cosa de la sesión «pantalla»). Kinder muestra `medallon-silueta-civil-1830-chistera.png` y sus siluetas v7
  salen de esa base; Witt ya tiene `witt-escribe` y `witt-conversa`.
- **Rostro de Olmedo:** hay retratos suyos conocidos (fue poeta y presidente del Ecuador), pero no se pudo comprobar uno de
  dominio público en Commons desde la nube. Se hizo silueta, como el resto de los que no tienen retrato cotejado. De Paredes
  no consta retrato.

## Cómo se hizo

- **Modelo:** `gpt_image_2_6`, `quality: high`, `2k`, 16:9 (2688 × 1520), fondo transparente. Cada tanda se cotizó antes con
  `estimate_image_cost` (2 cr por hoja).
- **Estilo:** siluetas con la hoja v5 de medallones (`78f81a29-f723-4716-9e23-f36147f1a7ac`) y, como formato 3 × 2, la hoja
  v7 de testigos (`7cc60a5b-fa1e-4939-87d1-e7e7c9814057`, «shows the sheet layout only, not these men»). Recortes Vox con la
  hoja de recortes ep2 (`53bb0115-cffc-4066-9043-3694abfb045e`) y la de papeles ep2 (`502347d2-45b5-4dea-814c-14d9ec5419c2`).
- **Revisión a ojo** de cada hoja sobre gris. La primera hoja Vox trajo un recorte de periódico con una viñeta de Londres con
  una torre como la del Big Ben (posterior a 1834–1859), el mismo anacronismo que dejó sin uso el bono de la v5: **ese recorte
  se descartó** y se regeneró en una hoja aparte, con la cabecera solo en tipos ilegibles. Los sombreros de esa hoja sí sirven.
- **Corte:** `python3 videos/002-saqueo-patriota/recortar_v8.py` (desde `historia/`; pide `scipy`). Importa sin tocarlo el
  `recortar_v7.py` del Ep. 1: componentes conexos del alfa, orden por fila y columna. Medallones en lienzo cuadrado centrado;
  recortes al tamaño de su mancha. Medidas en `medidas_v8.json`.
- **Hoja de contactos:** `out/cuadros/ep2-v8.jpg`; copia liviana en esta carpeta: `contactos_v8.jpg`.
- **R2:** `npm run recursos:subir` subió 14 archivos (11 piezas y 3 hojas) al primer intento; `recursos:estado`: «Manifiesto:
  1809 · R2: 1809 · Sin subir: 0». La descarga desde cloudfront no estaba bloqueada.

## Piezas y dónde van (propuesta para la sesión «pantalla»)

| Archivo (`H8/…`) | Tamaño | Escena · frase de la voz | Nota | Job |
|---|---|---|---|---|
| `medallon-silueta-abogado-corona-erguido.png` | 754² | ESC 0 · «Un abogado de la Corona británica» | Peluca corta de abogado y toga, con el dictamen doblado contra el pecho. Entra con la voz | `2d3f6e07-e11b-4533-adb4-d1388677f297` |
| `medallon-silueta-abogado-corona-dictamina.png` | 754² | ESC 0 · «…opinó que ese contrato era nulo en la práctica, por usura» | Lee el papel y alza el índice. Cambiar con un fundido corto, no con corte seco | ídem |
| `recorte-lincolns-sun-1823.png` | 683 × 1504 | ESC 0 · la misma frase, junto a la silueta | Columna de periódico con cabecera en tipos ilegibles y un párrafo subrayado en ocre. Sin texto: si se nombra el diario, lo escribe Remotion (`LINCOLN'S SUN, 20-II-1823`; Q, p. 138, n. 25) | `9d8cc507-983d-4e57-8a04-a03ecc3998e2` |
| `recorte-periodico-1823-corto.png` | 641 × 972 | De reserva | Trozo corto de la misma columna | ídem |
| `medallon-silueta-olmedo-escribe.png` | 754² | ESC 5 · «según los diplomáticos peruanos» (la carta del 2 de marzo de 1826) | Pelo rizado, delgado, escribe sentado. Bando añil, `DENUNCIÓ` | `2d3f6e07-…` |
| `medallon-silueta-olmedo-denuncia.png` | 759² | ESC 9 · «Contra Kinder, los diplomáticos peruanos…» (la flecha `NO DEVUELVE LOS BONOS`) | Alza la carta y la señala | ídem |
| `medallon-silueta-paredes-escribe.png` | 759² | ESC 5 · la misma frase, al lado de Olmedo | Más robusto, patillas, escribe sentado | ídem |
| `medallon-silueta-paredes-denuncia.png` | 760² | ESC 9 · la misma frase | De pie, la palma en alto | ídem |
| `sombrero-papel-grande.png` | 1104 × 668 | ESC 8 · «El que vendía el guano llevaba las cuentas» | Banda vacía: Remotion escribe `VENDE Y LLEVA LAS CUENTAS` | `ddf82ae4-f34e-4003-a276-e61dea1191d1` |
| `sombrero-papel-chico.png` | 720 × 490 | ESC 8 · «…y además era el prestamista de su cliente» | Cae encima del grande; Remotion escribe `PRESTA` | ídem |
| `sombreros-papel-apilados.png` | 963 × 650 | ESC 8 · la vista del esquema completo (2 s sin voz) | Los dos ya apilados, por si el motor no los apila | ídem |

## Créditos

| Momento | Saldo (`balance`) |
|---|---|
| Antes (23:25 UTC) | 2654,17 |
| Después (23:38 UTC) | 2648,17 |

Por transacciones (`transactions`, que distingue el gasto de otras sesiones de la misma cuenta, que en esa hora generaban
efectos de sonido): tres «GPT Image 2.6» de −2 a las 23:35:35 (dos) y 23:36:37 = **6 créditos**. Coincide con el saldo. Una
de las tres hojas fue la regeneración del recorte con anacronismo. Tope: 120.

## Lo flojo (avisos)

- **La peluca del abogado** (peluca corta de abogado con rizos laterales y toga) es la imagen corriente de un *Law Officer*
  inglés, pero no se cotejó con una lámina de 1823.
- **Olmedo y Paredes** se distinguen por rasgos inventados del contorno (rizos y delgadez; patillas y corpulencia), no por un
  retrato. Si Gerson quiere la cara de Olmedo, hay que comprobar antes un retrato de dominio público.
- **Los sombreros de papel** son una metáfora de pantalla (el guion los pide), no un objeto de época.

## Lo que decide Gerson

1. Si se montan las 11 piezas y en qué frase (la tabla es una propuesta).
2. Olmedo: ¿silueta, o buscar retrato de dominio público?
3. Licencia comercial de Higgsfield: `[VERIFICAR antes de publicar]`.
