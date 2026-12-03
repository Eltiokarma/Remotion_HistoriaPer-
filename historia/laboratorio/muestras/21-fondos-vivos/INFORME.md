# 21 · Fondos vivos, cifras hechas cantidad y mascotas con ciclo

Muestra de las capacidades nuevas del motor que pide la revisión de Gerson al Ep. 1 A4
(`videos/005-la-plata-y-el-mercurio/revision_gerson_A4_2026-12-02.md`) y `DIRECCION_EXPEDIENTE.md` §20, hecha el 3 de
diciembre de 2026 antes de aplicarlas al A5. **Estado:** render técnico correcto y revisión visual del agente; **sin
aprobar por Gerson**.

**Qué demuestra.** Que cada pedido sale como dato reutilizable (funciones de `scripts/riel_piezas.py` que escriben capas de
la `Mesa`), sin código por episodio, y cuánto cuesta en render cada forma de dar vida a un fondo.

| | |
|---|---|
| Composiciones | `lab-21<variante>` (15), registradas en `laboratorio/remotion/Root.tsx` |
| Datos | `construir.py` → `plan.json` (una `Mesa` de 5 s = 150 cuadros por variante) |
| Clips | `historia/laboratorio/out/21-fondos-vivos/<variante>.mp4` (960 × 540, sin sonido) |
| Hoja | `laboratorio/resultados/21-fondos-vivos/hoja.jpg` (un cuadro de cada variante, a los 3 s) |

## Costo de render (medido)

Contenedor de la nube de 4 hilos, `--scale=0.5 --concurrency=3 --jpeg-quality=75`, paquete ya armado. Tiempo de pared del
comando completo (incluye abrir el navegador, que con una variante casi quieta como `k` ronda los 8 s). **No es la laptop de
Gerson ni se midió a 1080p**: nada de esto se traslada a otra máquina.

| Variante | Qué es | Pared (150 cuadros) |
|---|---|---|
| `a-playa-quieta` | La playa de noche sin vida (referencia) | 17,8 s (fue el primer render de la tanda: incluye el arranque en frío; no vale como referencia limpia) |
| `b-playa-ondula` | Nubes que pasan + mar por franjas + reflejo de luna | 15,2 s · 12,2 s en la segunda pasada |
| `c-playa-filtro` | Lo mismo, con el mar por filtro de desplazamiento | 14,7 s |
| `d-londres` | Cielo y agua sobre una imagen plana | 12,6 s |
| `e-fuego` | Luz de fuego que vibra (azar con semilla) | 12,6 s |
| `f-fuego-noche` | Horno de noche | 10,6 s |
| `g-viento` | Polvo y briznas por rachas, sombras de nube | 11,4 s |
| `h-caida` | Piedritas y tierra que caen | 8,7 s |
| `i-muro` | «Cerca de cien millones»: el muro de barras que no deja de crecer | 8,8 s |
| `j-monedas` | Muchas moneditas por una mula | 8,9 s |
| `k-equis` | X sobre un recorte (color → gris → color) y suma gráfica | 7,7 s |
| `l-panoramica` | Recorrido mina → almacén sobre una imagen de 3 paneles | 10,8 s |
| `m-mascotas` | Ciclos de vuelo con dirección, aterrizaje, salida, caminar | 8,1 s |
| `n-mapa` | Apertura sobre el mapa | 19,1 s · 13,9 s en la segunda pasada |
| `o-cierre` | Cierre a negro con el título del próximo episodio | 11,1 s |

**Lectura (inferido de la tabla).** Un fondo vivo cuesta entre 3 y 7 s más por cada 5 s de video que una variante casi
quieta (7,7–8,9 s), es decir, del orden de 1,4 a 2 veces. El mar por franjas y por filtro cuestan lo mismo dentro del ruido
(15,2 / 12,2 contra 14,7 s): se eligió por cómo se ve, no por costo. El mapa es lo más caro por cuadro (la imagen grande).
La diferencia entre dos pasadas de la misma variante (15,2 → 12,2; 19,1 → 13,9) es del tamaño de las diferencias entre
variantes: la tabla ordena por magnitud, no es un ranking fino.

**En el episodio entero (medido).** El Ep. 1 A5 completo (32 888 cuadros, con todos los fondos vivos puestos) se renderizó
por tramos de 2500 cuadros con los mismos parámetros; los tiempos por tramo están en
`videos/005-la-plata-y-el-mercurio/revision_A5_2026-12-03.md`.

## Qué salió mal y se corrigió

- **El velo de papel del mapa tapaba el mapa**: era una capa fija y las fijas van siempre encima del mundo. Pasó a ser una
  capa del mundo (`apertura_mapa`).
- **La mula que entra desde fuera del cuadro no se veía**: la `Mesa` asigna cada capa a un «lugar» de 2000 px por su `x`
  inicial y recorta los lugares lejanos. Campo nuevo `lugarX` en la capa.
- **La panorámica de 3 paneles desaparecía a mitad del recorrido** por el mismo recorte: las capas de 3000 px o más quedan
  exentas.

## Para qué sirve

Playas, puertos, minas, hornos y pueblos del resto de la serie: `fondo_vivo`, `cielo_capa`, `fuego`, `viento`, `caida`,
`muro`, `monedas`, `equis`, `gris`, `suma`, `panoramica`, `mascota`/`vuelo`/`se_va`, `apertura_mapa` y `cierre_negro`.

## Lo que queda abierto

- No se midió a 1080p ni en la laptop.
- No se midió memoria (pico PSS) ni se pasó `scripts/revisar.py` por las variantes.
- Sin sonido: los efectos de cada pieza se decidirán en el episodio.
