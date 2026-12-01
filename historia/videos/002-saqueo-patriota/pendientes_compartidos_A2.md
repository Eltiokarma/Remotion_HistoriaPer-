# Ep. 2 A2 · cambios que pide a las piezas compartidas (sin tocarlas)

1 de diciembre de 2026. Mientras se armaba el A2, otro agente estaba trabajando en `src/components/expediente/`,
`src/escenas/Mesa/` y `scripts/expediente_lib.py` (Ep. 1 A3). El A2 **reutiliza** esa integración del corcho
(`expediente_lib.Expediente` y las capas `corcho`, `pieza`, `relacion`, `hilo`, `acta`, `mascota`, `recorte` y `sorpresa`
de la Mesa) y resuelve lo que falta con datos del episodio. Lo que convendría llevar a las piezas, cuando estén libres:

| # | Pieza | Qué falta | Cómo lo resuelve hoy el A2 |
|---|---|---|---|
| 1 | `expediente_lib.py` · `capa()`, `vista()`, `cam_corcho()`, `entrar()`, `volver()` | Suponen un corcho de 1920 × 1080. El Ep. 2 necesita el tablero que crece (§1: el del Ep. 1 a la izquierda y el panel nuevo, casi el doble, a la derecha): 4160 × 2160 | `animatic_construir.py` cambia `w`, `h` e `y` de la capa y usa sus propias `tc()`, `entra()` y `vuelve()` con el tamaño del corcho como parámetro |
| 2 | El corcho final del Ep. 1 como datos | El Ep. 2 abre «como lo dejó el Ep. 1». Sin un volcado del `Expediente` del Ep. 1 A3 (ids, posiciones, sellos), el A2 reconstruye a mano 16 piezas desde `005…/guion-v3.md` | Bloque «el tablero del Ep. 1» en `animatic_construir.py`; se cambia por una lectura del volcado cuando exista (p. ej. `005…/corcho_final.json`) |
| 3 | `Cuervo.tsx` | Dos poses nuevas generadas para el A2: `vuela-moneda` y `picotea-moneda` (`mascotas/cuervo/cuervo-*.png`, hoja `cuervo-hoja-moneda.png`) | Van como capas `imagen` de la Mesa en coordenadas del mundo (ESC 8) |
| 4 | `expediente.tsx` · `Contenido` | La exageración (`exagera`) solo se dibuja sobre una `foto`. El guion la pide sobre la cartulina de Quirós y sobre el collage de los comisionados | Cadena y lentes como `recorte` pegados encima (mismo PNG, misma talla chica) |
| 5 | `expediente.tsx` · tarjeta | No hay estado «volteada» para la tarjeta `PRÓXIMO · LONDRES, 1822` (guion: «se voltea») | El corrector la tacha (`tacha`); queda clavada |
| 6 | `expediente_lib.acta_grande()` | Pone `datos.mesa = True`, pero `CapaExpediente` dibuja siempre `<Acta sinMesa />` | El A2 pone la mesa de madera como fondo de la celda 3 |
| 7 | `Flecha` en el corcho | Con 50 flechas, los rótulos de las que llegan al erario se pisan en la vista completa | Pendiente: un modo «tablero» que baje los rótulos de las flechas viejas a una tira chica o los oculte fuera de la zona encendida |
