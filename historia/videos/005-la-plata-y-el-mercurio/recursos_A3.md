# Recursos nuevos para el A3 del Ep. 1 (1 de diciembre de 2026)

Lo que faltaba según `revision_manuscrito_v3.md` («Recursos que faltan», «Piezas del expediente por escena») y
`revision_manuscrito_v3_fe.md` (B3, el derrumbe). Ninguno está aprobado por Gerson. Registro (jobs, prompts, revisión): los del
episodio en `fuentes.md`, «Recursos del A3»; los compartidos en `../../laboratorio/muestras/18-expediente/RECURSOS.md`,
«Recursos del A3 del Ep. 1». **Créditos medidos: 16** (693 → 677). Licencia de las salidas de Higgsfield: [VERIFICAR].
Todos los PNG están fuera de git (falta `npm run recursos:subir`).

Rutas: `H5` = `public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/`; `EXP` = `public/compartido/imagenes/expediente/`.

## Derrumbe de 1786 (ESC 8, B3)

Cuatro cuadros de la misma galería, a 2688 × 1520 y con el encuadre medido idéntico (desplazamiento 0 × 0 px): se alternan o se
funden sin que la cámara salte. Sin personas. La entrada es por la foto de Huancavelica del corcho; la galería es la de la ESC 4
(el interior de la mina del A1).

| Archivo | Uso |
|---|---|
| `H5/derrumbe-1-intacta.png` | La galería quieta (es `bg-mina-interior.png` al mismo tamaño): con la voz del colapso |
| `H5/derrumbe-2-cede.png` | El travesaño se raja y se comba, cae un hilo de polvo, la lámpara se mece: primer golpe (`tenso`) |
| `H5/derrumbe-3-polvo.png` | Cae el techo, la nube de polvo tapa el fondo: el retumbo sordo |
| `H5/derrumbe-4-escombro.png` | Escombro que tapa la galería, polvo que se asienta, lámpara apagada: queda quieto con el goteo; después, la tarjeta del viejo minero |

Sugerencia de montaje: 1 → 2 corte seco, 2 → 3 fundido corto de 6–8 cuadros con un temblor de 2–3 px solo en el cuadro del
golpe, 3 → 4 fundido lento (el polvo se asienta). El polvo `ligero` encima, por programación.

## Personas en el corcho (siluetas de pie, sin rasgos)

| Archivo | Escena | Uso |
|---|---|---|
| `H5/siluetas/silueta-viejo-minero.png` | 8 | El viejo minero de 1791, de pie, junto a su cita en tarjeta (persona real sin nombre: sin rostro) |
| `H5/medallon-silueta-viejo-minero.png` | 8 | El mismo, en el formato de medallón de la serie, si el corcho lo pide como foto (§5, por programación) |
| `H5/siluetas/silueta-tres-empleados.png` | 8 | Los tres empleados que el intendente metió presos (Marroquín, Sánchez Tagel y García): una sola pieza, para el sello `PRESOS Y SIN BIENES` |
| `H5/siluetas/silueta-intendente.png` | 8 (y 7, si se quiere para «intendentes») | El intendente Márquez de la Plata, que los puso presos (peluca, banda y bastón; la banda en marrón claro) |
| `H5/siluetas/silueta-tupac-amaru-de-pie.png` | 7 | Túpac Amaru II de pie (tricornio y capa corta), la «silueta de pie» que pedía la revisión; el medallón de cacique sigue sirviendo como foto. Lejos de cualquier cameo |

## Recortes de época (compartidos)

Los cuatro primeros ya traen el borde de tijera: en `Recorte`, `semitono={false}` y `borde={0}` (o `semitono` encendido si se
quieren con la trama del filtro). Los dos de programación ya traen semitono y borde.

| Archivo | Escena | Uso |
|---|---|---|
| `EXP/recortes/badana-azogue.png` | 0 (y se enciende en la 5 con `AZOGUE DESVIADO`) | La badana de azogue, junto al reloj de bolsillo (envase del XVIII [VERIFICAR]) |
| `EXP/recortes/llave-caja-real.png` | 2 | La llave de la caja real, con la bolsa de monedas |
| `EXP/recortes/mula.png` | 4 | La mula del reparto (por programación, desde `obj-mulas.png`) |
| `EXP/recortes/plata-pina-cono.png` | 5 | El conito de plata sin sello junto a la flecha `PLATA PIÑA` (el que se lleva el cuervo) |
| `EXP/recortes/moneda-plata.png` | 9 (diez monedas) o 5 | Macuquina de plata sin letras: se repite diez veces para el cuadro 1.1, o como «lo que brilla» del cuervo |
| `EXP/recortes/pagare.png` | 10 | El pagaré del crédito público de 1777, que sale del tablero hacia el Ep. 2 (garabatos sin letras) |

La barra de plata con sello (ESC 5) sigue siendo `EXP/recortes/barra-plata.png` más el sello de lacre encima, por programación.

## Mascotas (compartidas)

DIRECCION_EXPEDIENTE §16: el cuervo en cada vuelta al corcho, de 3 a 5 reacciones cortas, 1 o 2 respiros, una sorpresa del gato
sobre ocre (`gato-sorpresa-ocre.png`, ya existe). Nunca cerca de la mita, de Alasta, de Túpac Amaru II ni de las notas de los
indios; tampoco sobre el derrumbe (ESC 8 va sin cameo).

| Archivo | Escena sugerida | Uso y función de tono |
|---|---|---|
| `EXP/mascotas/cuervo/cuervo-vuela-arriba.png`, `cuervo-vuela-abajo.png` | cada vuelta al corcho | Ciclo de vuelo (alternar cada 3–4 cuadros, con un poco de rotación entre los dos): el cuervo llega al tablero. Mantiene |
| `EXP/mascotas/cuervo/cuervo-aterriza.png` → `cuervo-llega-chinche.png` | cada vuelta al corcho | Frena y se posa en una chinche; después sigue con las poses de siempre (`cuervo-chinche-frente`, `cuervo-ladeado` sobre `chinche-cuervo.png`). Mantiene |
| `EXP/mascotas/cuervo/cuervo-cono.png` → `cuervo-vuela-cono.png` | 5 (respiro del cuervo) | Toma el conito de plata piña junto a la flecha y se va volando: la flecha queda con la punta vacía. Relaja (el chiste del concepto) |
| `EXP/mascotas/cuervo/cuervo-moneda.png`, `cuervo-vuela-moneda.png` | 3 o 9 (reacción) | Se lleva una moneda que brilla de una pila (por ejemplo, junto al premio de Castelldosrius o en el cuadro 1.1). Potencia la codicia |
| `EXP/mascotas/gato/gato-asomado.png` | 0 o 3 (reacción) | Se asoma detrás de una cartulina y mira de reojo al acusado. Potencia la sospecha |
| `EXP/mascotas/gato/gato-escondido.png` | 6 (después de los fiadores, no sobre Alasta) o 8 (después de un sello) | Se esconde cuando cae un sello de castigo. Relaja |
| `EXP/mascotas/gato/gato-comiendo.png` → `gato-satisfecho.png` | 2 o 10 (respiro de travesura, ~5 s) | Se come el pescado a escondidas y queda satisfecho con las espinas a los pies: el ladrón chiquito al lado del grande. Relaja |

Para animarlos: alturas relativas en `POSES_GATO` / `Cuervo.tsx` como en la muestra 19 (la revisión de alturas está en
`RECURSOS.md`). `gato-asomado` termina en un corte recto: va detrás de un borde.

## Herramientas

- `../../laboratorio/muestras/18-expediente/recortar_a3.py`: corta las hojas, arma el medallón del minero y el cuadro intacto.
- `../../laboratorio/muestras/18-expediente/semitono_recortes.py`: semitono y borde de tijera sobre imágenes que ya tenemos.
