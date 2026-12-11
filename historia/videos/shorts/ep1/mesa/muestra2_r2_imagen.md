# Muestra 2 · S6 · ronda 2 · silla IMAGEN

Leí las dos propuestas de ronda 1. Medí anchos de texto (EB Garamond), contrastes WCAG y distancias OKLab con daltonismo. Los px de celular siguen siendo hipótesis.

| Propuesta | Respuesta | Ajuste o motivo |
|---|---|---|
| Animación, regla 2: área útil x 0–1080, y 300–1260 | AJUSTE | El mundo sangra a 1080, pero el texto sigue en x 96–900, y 340–1220 y nada indispensable en y > 1500 ni en x > 900 (v2 §4) |
| Regla 3: rótulo ≥ 48 px, palabra clave 150–220 px | AJUSTE | 48 px sí (36 px son 12 en un celular de 360). «FRAUDE» a 200 px mide 803 px: tope 175 px. «DOS VECES» a 150 mide 774: 135 px |
| Regla 4: láminas ≤ 4 s, pegadas, nunca atenuadas | ACEPTO | Resuelve el contraste de v2 (3,98 y 3,69) y quita el pan de 1201 px/s. Dirección debe enmendar SF1 y SF2 |
| Regla 7: cámara virtual | AJUSTE | Rótulos y rejilla anclados a la pantalla, no al mundo; trazos con `non-scaling-stroke` (≥ 6 px a toda escala); cada traslado ≤ 960 px en 30 cuadros; riel, folio y rúbrica fijos |
| Regla 8: paleta | AJUSTE | Falta la plata: #c9cfd3 sobre papel da 1,25:1. Disco hueco (anillo #7a705c, 3,87:1) que se rellena de #5f666c al pegarse el mercurio |
| D1 piña vectorial | AJUSTE | Un cono de círculos se lee como fruta. Silueta = contorno del alfa de `pina-esponjosa`, precalculado en JSON; poros con semilla; cruce de 6 cuadros con el PNG |
| D2 caudal de 40–120 gotas | AJUSTE | Con contorno de 4 px no se leen: 24–40 gotas de 20–28 px, cápsulas unidas por path (sin filtro por cuadro hasta medir). Cauce **hueco con relleno de papel**: mercurio y ocre dan 1,08:1 |
| D3 molienda | ACEPTO | Simulación en memoria, posiciones por cuadro en JSON; roca como polígonos abstractos |
| D4 horno en corte | AJUSTE | v2 §1 no dibuja lugares: diagrama de tratado, rotulado «esquema», con la lámina real al lado. Fuego en ocre y tinta, nunca rojo |
| D5 mapa esquemático | RECHAZO | Costa y cordillera a mano son geografía sin fuente. Ruta lineal (mina, fundición, almacén, Lima) o mapa de R2 con puntos medidos |
| D6 camino con renglones | AJUSTE | Renglones de 4 px #7a705c; el desvío, papel liso con despojo #5a1f38 y su palabra (despojo/tinta da 1,25:1: forma y rótulo obligatorios) |
| D7 piña → barra | AJUSTE | Contornos de alfa de `pina-esponjosa` y `barra-marcada` (699×706), remuestreados; cruce con el PNG en los extremos |
| D8 barra del quinto | CONDICIONADO | 2 de 10 junto a 1 de 10 pinta 1/5, que v2 evitó (la décima es [EXT]). Solo con visto bueno de Rigor |
| D10 cuatro palabras clave | RECHAZO | §11·4: una por short. Solo «FRAUDE»; PIÑA, QUINTAR y DOS VECES, rótulos de 56–72 px |
| D11 match-cuts | AJUSTE | Un morph de contorno real (piña → barra) y la gota → cuenco; el resto, corte con coincidencia de posición (≤ 3 tipos) |
| Plataforma PLAT3-1: casillas vacías en c 25 | AJUSTE | Una fila fija: dos cajas de 48 px, bordes 96 y 510, y 340–400, punteadas #7a705c. Se llenan en rojo al pagarse. El mundo queda en y 420–1260 (44 %) |
| PLAT3-2: el robo a los 12 s | AJUSTE | Aún no se vio el camino: barra corta de v2 (mina, fundición, almacén) con la gota y el despojo. El camino con renglones llega a los 35 s |
| PLAT3-3, 3-4, 3-5, pregunta de 72 px | ACEPTO | «¿Cómo se roba al rey» mide 568 px: dos líneas centradas. «quintar» en x 510, y 1068–1104 |

## Dónde no casan

1. **Orden de la voz y storyboard.** La voz enseña el despojo al 12 s y al 48 s; el storyboard, una vez. El del 12 s es la barra corta; el del 48 s es D9, con el mismo trazo dentado.
2. **Gancho visual y de voz.** Pregunta y piña desde c 0; voz desde c 3; casillas en c 25; piña → cerro y cámara no antes de c 75.
3. **Casillas y dispositivos.** La casilla 1 es el quinto y la 2 la alcabala; la barra del quinto va dentro de la escena, no como tercera marca.
4. **Cámara y foja.** Se mueve solo el mundo (y 420–1260); encabezado, casillas, riel y rúbrica, fijos.

## Condiciones para aprobar

- SF1 y SF2 enmendados: sin lámina atenuada ni pan.
- Rótulos ≥ 48 px, palabra clave única ≤ 175 px.
- Mapa solo lineal o con puntos medidos.
- Plata como anillo; mercurio siempre sobre papel.
- Contornos de piña y barra del alfa de los PNG; simulaciones en JSON.
- Rigor decide la barra del quinto antes de dibujarla.
- Prueba en teléfono de 48 px, de la gota de 24 px y de la fila de casillas.
