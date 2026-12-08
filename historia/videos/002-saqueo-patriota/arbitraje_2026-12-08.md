# Arbitraje del Ep. 2 «Saqueo patriota» (8 de diciembre de 2026)

Ronda pedida por Gerson el 2026-12-08: dejar el episodio sin observaciones abiertas y renderizar una vista de menos de 40 MB.
Árbitro y orquestador: `diseno-y-animacion`. Auditorías en paralelo, cada una en su archivo:

| Auditoría | Skill | Archivo | Resultado |
|---|---|---|---|
| Composición y alineación | `alineacion-visual` | `auditoria_alineacion_2026-12-08.md` | 16 graves, 14 medias, 9 menores |
| Gancho | `experto-youtube` + `direccion-historia` | `auditoria_gancho_2026-12-08.md` | cumple; la ficha de la pregunta salía cortada |
| Color | `teoria-del-color` | `auditoria_color_2026-12-08.md` | paleta sana; rojo ilegible sobre oscuro |
| Tipografía | `skill-tipografico` | `auditoria_tipografia_2026-12-08.md` | 5 textos cortados o tapados, 3 bajo el piso de 26 px |
| Imágenes («AI slop», época, personas) | `estructura-visual-motion` | `auditoria_imagenes_2026-12-08.md` | 3 graves, 9 medias |
| Rigor (`[VERIFICAR]`) | cotejo, `escribidor-escribano` | `rigor_2026-12-08.md` | de 51 a 10 marcas; las 10 son licencias de Higgsfield |

Orden de autoridad (producir-episodio §4): decisiones de Gerson → innegociables (§1.1) → enseñar → emoción → regla del skill.

## Lo que se aplicó

**Transiciones (pedido de Gerson del día).** Los viajes largos del riel que van de un lugar a otro pasan ahora por una imagen
puente, como `celdas_puente` del Prólogo: Lima o el Callao ↔ Londres y Londres ↔ las islas del guano. La pone el constructor
(`animatic_construir.py`, `puentes()`) sobre cada viaje de más de 2500 px entre dos ventanas de lugares distintos; aparece al salir
y se va antes de llegar, sin marco y con los bordes difuminados (`puente: true` en la pieza, `src/escenas/Riel/Escena.tsx`). Ocho
puentes en s00, s01, s06, s07 y s09. Cuatro imágenes, una por sentido: San Pablo no se espeja. No hay subidas ni bajadas
entre lugares en este episodio (el riel es horizontal), así que no hizo falta un carrusel vertical.

**Gancho.** La cámara sale de la pregunta 0,8 s más tarde (ventana de Lima con `tarde=0.8`): la ficha «¿Cuán endeudado nace un país
que acaba de independizarse?» se lee entera mientras la voz la hace (antes salía cortada a los 15,5 s). La etiqueta «CONTRATO DEL
PRÉSTAMO» se va cuando entra la barra del 100: antes de la pregunta quedan cuatro rótulos. Se quitó la excepción
`pregunta-tardia`, que ya no era cierta (la pregunta suena a los 13,2 s).

**Rigor.** Los nueve hitos del riel cuyo año no tiene fuente muestran ahora lo que sí dice Quiroz (`fecha_texto` en `linea.json`:
«FINAL DEL VIRREINATO», «CON LOS AÑOS», «FINES DE LOS AÑOS 1820»…); La Mar va con `precision: "incierta"`. Ningún hito lleva ya el
campo `verificar`, que dibujaba la marca en pantalla. La bandera chilena de 1817 ya no se dibuja en los barcos (sin fuente de qué
enseña llevaba cada barco; la voz ya dice «flota chilena»). El rótulo del desembarco dice «8 DE SEPTIEMBRE DE 1820 · DESEMBARCAN EN
PARACAS» (Markham: el 8 desembarcó Las Heras; San Martín, el 12).

**Imágenes.** Editadas sobre la misma imagen: el bono de Londres sin el Big Ben (solo en este episodio; el archivo compartido no se
toca), el banco sin escritorios en espejo ni lámparas de queroseno (y su versión vacía para el cierre), el patio de la City sin
multitud clonada, el Callao de noche árido y en grabado, y la ley de 1850 sin texto inventado. Detalle en `fuentes.md`, «Imágenes
de la ronda del 8 de diciembre».

**Tipografía y composición.** Fichas que salían cortadas o bajo el riel (IGLESIAS, T_PILA, T_RECLAMO, IMPAGO, ELITE, MANO, WITT), el
gato que tapaba «TRATOS IMPROPIOS», el chip de Quiroz sobre la ficha del erario, la saturación de s07 (salen el contrato, la
sociedad y el erario antes de Pickett), pies que se salían («DEVUELTA A SU DUEÑO», «LONDRES · LA CITY, 1822»), los textos de la ley
y de Echenique a 26 px como mínimo, textos fuera del margen (Gibbs, «23 AÑOS…», «PASA DE 10…»). Se activó en este episodio la
corrección del motor contra el corcho bajo el riel (`EP.bajo_riel`, la del Ep. 1): de 281 a 110,5 segundos-pieza
(`scripts/riel_bajo_mide.py`).

**Color.** El rojo del corrector sobre el respaldo oscuro pasa a `#ff6a5c` (≥ 4,5:1; motor, `Mesa/Escena.tsx`); las definiciones
neutras («VIRREINATO =», «BILLETE =», «PLATA PIÑA =», «PREFECTO =») llevan filete ocre.

## Discrepancias y lo que decidió el árbitro

| Discrepancia | Quién pide qué | Decisión | Por qué |
|---|---|---|---|
| Lentes oscuros «Wayfarer» en los que robaron | Imágenes: anacronismo grave | **Se quedan** | Es el gag de la serie que dictó Gerson (DIRECCION_EXPEDIENTE: «cadenas de oro y lentes oscuros a todos los que robaron mucho»): es una marca del corrector, no un objeto de época |
| Medallón de Quiroz fotorrealista | Imágenes: grave | **Se queda** | Gerson aceptó ese retrato el 2026-12-01; es el narrador citado, no una escena de época |
| Almagre y añil en «ADENTRO» y «AFUERA» | Color: choca con los bandos | **Se quedan, declarado** en la excepción `paleta` | Son las dos orillas del episodio desde el gancho; cambiarlas rompería la continuidad con s00–s09 |
| Barras del 100 en almagre | Color: color de bando | **Se queda** | Es la deuda inflada: la culpa, uso del rojo permitido por §1.3 |
| Planos de viaje muy abiertos con todo chico (G-9) | Alineación: subir la escala | **Se quedan** | Es el «viaje que queda como mapa» de §4 (la cámara se abre para ver el camino); los viajes de lugar a lugar ahora cruzan un puente |
| Recuento del tablero del Ep. 1 en s01 (G-7) | Alineación: saturado | **Se queda** | Es la memoria del Ep. 1 en penumbra, a propósito (A3, línea 19 del constructor); no se lee pieza por pieza |
| Regrabar la voz de la ESC 0 para que la pregunta termine antes de los 15 s | Gancho (opción b) | **No** | Termina a los 16,2 s; regrabar no da ganancia medible y la pantalla ya la muestra entera |
| Retratos de Monteagudo (póstumo), Paroissien (sin autor) | Rigor: a Gerson | **Se quedan** | Son de dominio público según Commons; la cara no es inventada (I2). Anotado en `fuentes.md` |
| La Mar y Vidal (foto CC BY-SA 3.0) | Rigor: a Gerson | **Se quedan, con crédito** | CC BY-SA permite uso comercial (§1.1·3); el crédito va en `publicacion.md` |
| Unificar los 21 cuerpos de letra de `Tx` (tipografía C16) | Tipografía | **No en esta ronda** | Tocaría cada plano del episodio; los textos ya cumplen el piso de 26 px donde importaba |

## Lo que queda solo para Gerson

En `decisiones_urgentes_2026-12-08.html`: la licencia comercial de las imágenes de Higgsfield (10 marcas `[VERIFICAR]` de
herramienta; nada más queda abierto en `fuentes.md`) y escuchar la vista (`out/ep2-saqueo-patriota-2026-12-08-vista.mp4`, 18:01, 36,7 MB, fuera de git). La bandeja de revisión no se pudo leer desde esta sesión.
