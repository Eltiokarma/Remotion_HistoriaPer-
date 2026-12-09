# s03 · pedidos de imagen pendientes (2026-12-09)

Escritos para lanzarlos **solo cuando Gerson recargue Higgsfield y dé la señal** (regla del 2026-12-09: no se genera nada, ni
imágenes, hasta entonces). Es un pedido de imagen fija, no de video: la ficha previa de modelo, segundos y costo es para video.
Si Gerson prefiere el carrusel de cinco tramos como quedó, este pedido sobra.

## 1. La casona de la oligarquía, cerrada (tramo nuevo entre la PUCP y la reforma agraria)

- **Por qué:** la que se generó (`v10/s03-2-casona.png`, trabajo `3bd7a528…`) copiaba la fachada de la Casa de Osambela, un
  edificio real y reconocible; la segunda opinión la sacó porque la imagen afirmaría algo sin fuente. Hace falta una casona
  limeña **genérica** de la época.
- **Modelo y salida:** `gpt_image_2_6`, calidad `high`, `4k`, 16:9, PNG. Una sola imagen.
- **Referencias** (importar a Higgsfield con `media_import_url`; las tres primeras ya tienen media_id, que pueden haber vencido):
  - estilo: `v9/ny-1980.png` (media `7a5c6f1a-6368-42cb-bb2d-ba2c373750bd`);
  - época y calle: [Plaza San Martín, 1970](https://commons.wikimedia.org/wiki/File:Plaza_San_Mart%C3%ADn_1970.jpg)
    (media `01cc6344-ab99-4fb2-a7e0-98d9061cce32`);
  - una calle del centro hacia 1970: [Calle Cueva 111 Lima c. 1970](https://commons.wikimedia.org/wiki/File:Calle_Cueva_111_Lima_c._1970.png)
    y [Mercaderes 474 (Jr. Unión) c. 1970](https://commons.wikimedia.org/wiki/File:Mercaderes_474_(Jr._Uni%C3%B3n)_c._1970.png)
    (sin importar todavía).
  - **No** usar la foto de la Casa de Osambela.
- **Pedido:**

  > STYLE: fine engraved ink linework with warm sepia watercolor wash on textured cream paper, exactly like the first reference
  > image. A historically accurate recreation. SCENE: a street in the historic centre of Lima around 1970: a GENERIC two-storey
  > republican-era mansion of a wealthy family (not any specific real building): plastered facade with pilasters, one long
  > enclosed wooden balcony (no carved signature details), a plain stone portal. The house is CLOSED: the big wooden door shut
  > and barred, the balcony shutters closed, a little paint peeling, a quiet sense of an era ending. Period-correct street
  > details from the references: one parked late-1960s sedan, two passers-by seen from behind in late-1960s clothes, a Lima
  > street lamp. VIEWPOINT: elevated, looking down at a slight angle. NO SKY AT ALL: the top edge of the frame is filled with the
  > flat adobe rooftops (azoteas) of neighbouring houses that continue upward; the bottom edge is the street. No people near the
  > top or bottom edges. No faces, no legible text, no signs. Palette restrained: ink blacks lifted to warm brown, highlights
  > cream paper, muted ochre and olive; avoid saturated reds and yellows (the scene's posters are the only red accent).

- **Al llegar:** revisarla de cerca contra «Lo que delata a la IA» (`../../ESTILO_VIDEO.md` §2), guardarla como
  `s03-2-casona.png` en la carpeta de origen de `s03_tramos.py`, devolverla a `TRAMOS` (en `s03_tramos.py` y en
  `animatic_construir.py`, con su `ALTOS`/`PISAS` de 1080/150), regenerar, sacar cuadros cada 0,5 s y subir a R2.
  El viaje sigue siendo de 6,3 s (4,4 → 10,7 s): con un tramo más, las metas de la cámara se reparten solas y la velocidad
  de crucero sube de ~650 a ~840 px/s (+930 px); si se siente rápido, alargar el viaje antes de tocar los afiches.

## Lo que no hace falta pedir

Los otros cinco tramos están hechos y revisados (`fuentes.md`, «Revisión de Gerson del 2026-12-09, punto 7»).
