# Ep. 2 «Saqueo patriota» · recursos v9: el cierre (la ley de 1850 y las mascotas que se llevan el dinero)

4 de diciembre de 2026. Pedido de Gerson (textual): «Sobre el papelito del cierre, como es una ley, usemos un documento que
parezca eso, con la firma del personaje que nos robará, jajaja. Y nuestras mascotas animadas al final también. Que nuestro
personaje del gato también camine en 4 patas, es importante. A veces da miedo cuando es bípedo; tendría que moverse como un
ratero sigiloso levantando mucho las piernas y pisando suave, con gracia […]. Que esta vez los personajes se lleven dinero
jalando o arrastrando.»

**Nada de esto está montado en el animatic** (`animatic_escenas.py` lo edita otra sesión): abajo va el fragmento listo para
pegar al final de s09. **Ninguna pieza está aprobada por Gerson. Toda pieza es RECREACIÓN.** Tope: 60 créditos. **Gastados: 18,25.**

## Ciclos nuevos (figuras v7, los lee `ciclo()` del animatic)

Carpeta: `public/compartido/imagenes/expediente/figuras/v7/<accion>-<lado>/<accion>-<lado>-NN.png` (NN de dos cifras), el
formato que lee `cuadros_figura()` de `scripts/riel_piezas.py` (no se tocó el motor). Cada acción tiene el **mismo lienzo**
en sus 12 cuadros, registrados al mismo punto de apoyo, y **12 c/s**, en bucle. El lado `-der` es el de la hoja; `-izq`, su
espejo por programa (apoyo en el espejo: `x = ancho − x`). La talla se igualó por el área del ojo a la de los ciclos v6 del
Ep. 1 (gato: `gato-camina`, ojo de 2312 px²; cuervo: `cuervo-camina`, 1034 px²), así que los cuatro se ven del mismo tamaño
que las mascotas que ya conocemos si se dibujan a la misma escala.

| Acción | Archivos (en `…/figuras/v7/`) | Cuadros | Lienzo | Bucle | c/s | Apoyo · (x, y) en `-der` | Método | Créditos | Job | Estado |
|---|---|---|---|---|---|---|---|---|---|---|
| gato en cuatro patas, paso de perfil en el sitio | `gato-cuatro-patas-{der,izq}/…-NN.png` | 12 | 649 × 592 | sí | 12 | suelo y centro del cuerpo · (307, 582) | hoja 4k 6 × 2 | 3,25 | `299254f1-0296-40cc-a37c-bd3b65908a4f` | hecho |
| gato bípedo de ratero sigiloso (rodilla al pecho, puntas) | `gato-sigilo-{der,izq}/…-NN.png` | 12 | 525 × 815 | sí | 12 | suelo y cabeza · (293, 805) | hoja 4k 6 × 2 | 6,5 (dos hojas) | `2442337a-c8c1-445b-8eb9-48356631ff24` | hecho a la segunda |
| gato en cuatro patas jalando con los dientes una bolsa de monedas | `gato-arrastra-bolsa-{der,izq}/…-NN.png` | 12 | 938 × 586 | sí | 12 | suelo y centro (gato y bolsa) · (507, 576) | hoja 4k 6 × 2 | 3,25 | `16547403-0933-432a-9ee6-08e932e7de35` | hecho |
| cuervo jalando con el pico una bolsa de monedas, de espaldas | `cuervo-arrastra-bolsa-{der,izq}/…-NN.png` | 12 | 523 × 378 | sí | 12 | suelo y centro (cuervo y bolsa) · (289, 368) | hoja 4k 6 × 2 | 3,25 | `1505feec-8834-41a5-9b03-b9eb6a6ec6c5` | hecho |

**Ojo con el lado del cuervo:** `cuervo-arrastra-bolsa-der` **avanza hacia la derecha caminando de espaldas**: mira a la
izquierda, a la bolsa que jala con el pico. El nombre da el sentido del viaje, no el de la mirada (en v6 el lado era el de la
mirada; aquí se pidió así para que cruce junto al gato). `-izq` avanza hacia la izquierda.

**Empalmes posibles:** `gato-sigilo` y `gato-cuatro-patas` son dos maneras de llegar; `gato-arrastra-bolsa` es la de irse
con el botín. Entre hojas distintas el dibujo no es idéntico trazo por trazo: el cambio se nota menos en un cuadro de paso
amplio o si hay un corte de plano.

## El documento de la ley (RECREACIÓN)

| Archivo (`public/videos/002-saqueo-patriota/imagenes/higgsfield/v9/…`) | Tamaño | Qué es | Job |
|---|---|---|---|
| `ley-1850-documento.png` | 1340 × 2026, fondo transparente | Hoja impresa de 1850: viñeta del escudo con banderas, encabezado, título, cinco artículos y un párrafo final, **todo en textura de imprenta ilegible**; sello redondo rojizo abajo a la izquierda; a la derecha, una **rúbrica caligráfica ilegible** (lazos, sin letras) sobre una línea | `ed404c3a-e078-4b4b-a67f-98e1271bd66b` |
| `hojas/ley-1850-hoja.png` | 1360 × 2048 | La salida original (el documento ocupa casi todo; el recorte solo quita el margen) | ídem |

El texto legible lo pone el animatic en capas (ver el fragmento). Dónde cae cada cosa, en fracción del documento (x, y desde
arriba a la izquierda): encabezado ≈ (0,50, 0,232) · subtítulo ≈ (0,50, 0,274) · título corto ≈ (0,50, 0,316) · rúbrica ≈
(0,68, 0,864) · línea bajo la rúbrica ≈ (0,70, 0,911) · sello ≈ (0,157, 0,869).

**Lo flojo del documento:** el escudo es el de la República (vicuña, árbol de la quina, cornucopia) con dos banderas; no se
cotejó con la viñeta real de *El Peruano* de 1850. Las marcas de artículo («Art. 1.» …) casi se leen; no dicen nada falso.
El encabezado es una franja gris gruesa: un texto encima necesita respaldo de papel.

### Quién firma (rigor)

- **La ley del 16 de marzo de 1850 se dio en el gobierno de Ramón Castilla.** Quiroz, p. 161: «Del Río colaboró
  estrechamente con Castilla en la promulgación de la ley de consolidación de la deuda interna». La fecha y su publicación:
  p. 170 y n. 111 («la ley del 16 de marzo de 1850»; «Ley de la consolidación, El Peruano, 23, n.° 23, 16 de marzo de 1850»).
  El guion del Ep. 3 (`003…/guion-v4.md`, ESC 1) dice lo mismo: «En el gobierno de Ramón Castilla se dio la ley de mil
  ochocientos cincuenta». **Propuesta para el pie de la firma: `RAMÓN CASTILLA` · Q, p. 161.**
- **El ministro que refrendó no consta en Quiroz.** No es Manuel del Río: lo forzaron a renunciar en julio de 1849 (Q, p. 161,
  n. 91). Si se quiere el refrendo, `[VERIFICAR]` contra *El Peruano* del 16-III-1850.
- **La fórmula del encabezado** («EL PRESIDENTE DE LA REPÚBLICA», «LEY») es la de las leyes de la época, pero el texto exacto
  de esta no se ha leído: `[VERIFICAR]` contra *El Peruano*. Mientras tanto, el fragmento usa solo lo seguro: `LEY` y
  `16 DE MARZO DE 1850`, y deja el encabezado comentado.
- **«El personaje que nos robará» no firmó esta ley.** En el Ep. 3 es **José Rufino Echenique**, que asumió en 1851 (Q, p. 168:
  «Tan pronto como el general Echenique asumió el mando en 1851…»), bajo cuyo gobierno corrió el fraude de la consolidación
  (Q, pp. 170-176). Ponerle su firma a la ley de 1850 sería atribuírsela a quien no la dio. **Lo que sí se puede decir, con
  fuente:** que Echenique cobró de esa consolidación: «se le concedieron oficialmente 13.800 pesos en vales» (Q, p. 176,
  n. 126; el Ep. 3 usa la misma cifra). Por eso el fragmento propone el chiste sin falsear: la firma es de Castilla, y el
  corrector marca en rojo, al lado, quién la cobró (`LA COBRÓ ECHENIQUE · 13 800 EN VALES · Q, P. 176` → Ep. 3). **Decide
  Gerson** si va esa tarjeta (adelanta al Ep. 3) o solo la firma.

## Cómo se hizo

- **Modelo:** `gpt_image_2_6` vía Higgsfield, `quality: high`, `background: transparent`. Ciclos: 16:9 `4k` (3840 × 2160),
  cuadrícula de 6 × 2, como las hojas 4k de `ciclos_v6.md`. Documento: 2:3 `2k` (1360 × 2048). Se cotizó antes con
  `estimate_image_cost` (3,25 la hoja 4k; 2 la 2k).
- **Referencias (solo trabajos nuestros):** gato → hojas v6 `gato-camina` (`867115a4-bb71-4916-8c78-a9f44aeb7c4f`) y `gato-cola`
  (`2161aa7e-01b6-4268-af89-714b7d67a5a3`); la segunda hoja del sigilo, además, la primera (`68884e9f-…`). Cuervo → hojas v6
  `cuervo-camina` (`9ed80934-2591-4c98-9e4e-f5e15f765745`) y `cuervo-roba` (`4d091ea1-bda7-4615-a01b-3242021f00ea`). Documento:
  sin referencia.
- **Corte y registro:** `python3 videos/002-saqueo-patriota/recortar_v9.py` desde `historia/` (pide numpy, Pillow y scipy).
  Importa sin tocarlo `005…/recortar_ciclos_v6.py` (componentes conexos del alfa, ancla, área del ojo) y escribe los cuadros en
  `figuras/v7/`, `medidas_v9.json` y la hoja de contacto `contactos_v9.jpg` (una fila por acción, con la línea de apoyo en rojo).
  Hojas originales en `…/mascotas/hojas-v9/` (la descartada, con el sufijo `-descartada`).
- **R2:** `npm run recursos:subir` subió 103 archivos al primer intento (96 cuadros, 5 hojas de ciclo y las 2 del documento);
  `recursos:estado` después: «Manifiesto: 1912 · R2: 1912 · Sin subir: 0». **Hay que commitear `recursos/manifiesto.json`**
  (no se hizo commit en esta sesión).

## Control de calidad

**Por programa** (`medidas_v9.json`):

| Acción | Ojo, variación entre cuadros | Talla × (para igualar a v6) | Paso mediano (1 − IoU) | Saltos marcados |
|---|---|---|---|---|
| gato-cuatro-patas | 1,5 % | 1,049 | 0,157 | tras el 05 |
| gato-sigilo | 1,2 % | 0,917 | 0,242 | ninguno |
| gato-arrastra-bolsa | 1,4 % | 1,457 | 0,197 | ninguno |
| cuervo-arrastra-bolsa | 1,6 % | 0,81 | 0,221 | ninguno |

**A ojo** (tiras `out/mascotas/<mascota>-<accion>-tira.png`, GIF a 12 c/s `out/mascotas/<mascota>-<accion>.gif`, cebolla
`…-cebolla.png`; `out/` no va a git):

- Es el mismo personaje en todos los cuadros: gato azul ultramar con trazos blancos, ojo ocre redondo, sin ceño; cuervo negro
  de ojo blanco con pupila chica. Sin saltos de talla (el ojo varía menos de 2 %). En la cebolla, la cabeza y el cuerpo salen
  nítidos y las patas borrosas: el apoyo está quieto y se mueve lo que tiene que moverse.
- **Rehecho una vez:** `gato-sigilo`. La primera hoja (`68884e9f-…`) era un paso agachado de rodillas bajas: no cumplía lo de
  «levantando mucho las piernas». La segunda pide la pose de cada cuadro: la rodilla sube hasta el pecho en 03–04 (pata de
  adelante) y 09–10 (la de atrás), y en 04 y 10 el gato se empina sobre la otra punta. Ahí la cabeza sube un poco: es el
  empinarse, no un salto.
- **Lo que no quedó perfecto:**
  - `gato-cuatro-patas-01` tiene las cuatro patas apoyadas (pose de pie) y el paso 05 → 06 es el más largo (marcado por
    programa): a 12 c/s se lee como paso, pero es lo primero que miraría.
  - `gato-arrastra-bolsa`: la cuerda va de la boca a la bolsa por encima del lomo; se lee como que la jala con los dientes.
    Las monedas que se salen están quietas junto a la bolsa (no ruedan): se arrastran con ella.
  - El apoyo de las dos acciones con bolsa es el centro de gato + bolsa: la bolsa da un tirón por cuadro y el animal se mece
    un poco con ella. En pantalla, con `mueve`, no debería notarse; no se probó dentro del episodio.
  - No se probaron **dentro del episodio**, sobre el negro del cierre ni con su desplazamiento.

## Créditos

| Momento | Saldo (`balance`) |
|---|---|
| Antes (07:2x UTC del 4-dic) | 2648,17 |
| Después (07:33 UTC) | 2611,06 |

La diferencia (37,11) incluye 18,86 de «Eleven v4» que gastó otra sesión de la misma cuenta a las 07:32. Por transacciones,
lo de esta tanda: «GPT Image 2.6» −2 (07:26:39, documento), −3,25 × 4 (07:26:40–07:26:42, las cuatro hojas) y −3,25
(07:30:17, el sigilo rehecho) = **18,25 créditos** de un tope de 60. Coincide: 37,11 − 18,86 = 18,25.

## Para pegar en el cierre

Pensado para el **final de s09** de `animatic_escenas.py`, en lugar del bloque `S.encima += [...]` que hoy abre en negro
«PRÓXIMO · 1850» (las líneas del velo y los tres textos), antes de `S.oculto.append(...)` y `S.cierra()`. Usa lo que ya tiene
el archivo: `Im`, `Tx`, `ciclo`, `PZ`, `P2` (de `animatic_construir.py`), `prx` y `S.fin`. Si la otra sesión ya cambió el
cierre a `PZ.cierre_negro(...)`, las capas `LEY_CAPAS` y `MASC_CAPAS` entran igual: `LEY_CAPAS` en `S.encima` y
`MASC_CAPAS` como `mascotas=` de `cierre_negro`.

Qué hace: el negro cae como hoy; a la derecha cae la ley impresa (RECREACIÓN) con su fecha y la firma de Castilla; el título
del Ep. 3 se corre a la izquierda para dejarle sitio; y por abajo cruzan de izquierda a derecha el gato en cuatro patas,
jalando con los dientes su bolsa de monedas, y detrás el cuervo, de espaldas, jalando la suya con el pico. Los dos salen del cuadro justo antes del final, sea cual sea el largo del cierre: el ritmo del ciclo (`cps`) se ajusta al
viaje para que el paso no patine (entre 10 y 18 c/s; si el cierre es muy corto, a 18 c/s ya patinan: comprobarlo al montar).

```python
# ── cierre en negro con la ley de 1850 y las mascotas que se llevan el dinero (recursos_v9.md) ──
LEY = P2 + "v9/ley-1850-documento.png"          # 1340 × 2026; RECREACIÓN, todo el texto impreso es ilegible
LX, LY, LW = 1520, 470, 360                      # centro y ancho de la ley en pantalla (fija)
LH = LW * 2026 / 1340                            # ≈ 544 px de alto
ley_xy = lambda fx, fy: (round(LX - LW / 2 + fx * LW), round(LY - LH / 2 + fy * LH))   # fracción del documento → pantalla
t_ley = prx + 0.2

def pisa(accion, x, y_pies, w, en, **kw):
    """Un ciclo v7 que pisa en y_pies (ciclo() pide el centro del lienzo)."""
    _, (W_, H_), pie = PZ.cuadros_figura(accion)
    return ciclo(accion, x, round(y_pies - (pie - 0.5) * w * H_ / W_), w, en, **kw)

LEY_CAPAS = [
    Im(LEY, LX, LY, LW, t_ley, entra="cae", z=0.3, sombra=True, fija=True),
    Tx("LEY · 16 DE MARZO DE 1850", *ley_xy(0.5, 0.316), t_ley + 0.5, 17, fuente="maquina", w=300, color="#2b2118", fija=True),   # Q, p. 170 y n. 111
    # Tx("EL PRESIDENTE DE LA REPÚBLICA", *ley_xy(0.5, 0.232), t_ley + 0.5, 15, fuente="imprenta", w=320, color="#2b2118", fija=True),  # [VERIFICAR] la fórmula contra El Peruano, 16-III-1850
    Tx("RAMÓN CASTILLA", *ley_xy(0.70, 0.935), t_ley + 1.1, 16, fuente="imprenta", w=220, color="#2b2118", fija=True),   # la rúbrica es ilegible; el nombre, Q, p. 161
    Tx("RECREACIÓN", LX, round(LY + LH / 2 + 22), t_ley + 0.5, 18, fuente="mono", w=300, respaldo=False, color="ocre", fija=True),
    # Decide Gerson (adelanta el Ep. 3): el corrector marca quién la cobró. Q, p. 176, n. 126.
    # Tx("LA COBRÓ ECHENIQUE · 13 800 EN VALES · Q, P. 176", LX, round(LY + LH / 2 + 62), t_ley + 2.0, 22, fuente="maquina", w=520, color="#b3261e", fija=True),
]

# las mascotas cruzan por abajo, de izquierda a derecha, arrastrando el dinero (pies en y = 1010), y salen del cuadro
t_g, t_c = prx - 0.2, prx + 0.9                   # el gato entra con el negro; el cuervo, un poco después
d_g, d_c = (S.fin - t_g) - 0.2, (S.fin - t_c) - 0.2
# el paso no patina si el ciclo va al ritmo del viaje: ≈ 25 px por cuadro el gato (290 px de ancho), ≈ 18 el cuervo (210 px)
cps_g = min(18, max(10, round((2250 + 330) / d_g / 25)))
cps_c = min(18, max(10, round((2150 + 280) / d_c / 18)))
MASC_CAPAS = [
    dict(pisa("gato-arrastra-bolsa-der", -330, 1010, 290, t_g, cps=cps_g, semilla=1, z=0.4, fija=True),
         mueve=[{"en": round(t_g, 2), "dura": round(d_g, 2), "x": 2250, "y": round(1010 - (0.9829 - 0.5) * 290 * 586 / 938), "peso": "natural"}]),
    dict(pisa("cuervo-arrastra-bolsa-der", -280, 1010, 210, t_c, cps=cps_c, semilla=2, z=0.42, fija=True),
         mueve=[{"en": round(t_c, 2), "dura": round(d_c, 2), "x": 2150, "y": round(1010 - (0.9735 - 0.5) * 210 * 378 / 523), "peso": "natural"}]),
]

S.encima += [{"tipo": "velo", "color": "#16120e", "opacidad": 0.9, "en": round(prx - 0.4, 2), "fija": True, "x": 960, "y": 540},
             Tx("PRÓXIMO · 1850", 700, 380, prx, 40, fuente="maquina", w=1100, respaldo=False, color="ocre", fija=True),
             Tx("LA DEUDA DEFRAUDADA", 700, 500, prx + 0.9, 104, fuente="imprenta", w=1200, respaldo=False, color="papel", fija=True),
             Tx("¿QUIÉN TENÍA ESOS PAPELES EL DÍA QUE EMPEZARON A VALER?", 700, 680, S.F("La deuda defraudada") + 0.8, 34, fuente="maquina", w=1150, respaldo=False, color="papel", fija=True)]
S.encima += LEY_CAPAS + MASC_CAPAS
MASCOTAS.append((12, "s09", 3, "en el negro del cierre, el gato en cuatro patas jala con los dientes una bolsa de monedas y el cuervo, de espaldas, jala la suya con el pico; cruzan y se van hacia el Ep. 3"))
```

Notas del fragmento:

- **El cambio contra hoy:** los tres textos del cierre pasan de x = 960 a x = 700 (y el título de 120 a 104 px, w 1200) para que
  la ley quepa a la derecha sin taparlos. Es una maqueta medida en PIL, no un render: comprobar en el render que «LA DEUDA
  DEFRAUDADA» no llegue al borde izquierdo de la ley (x ≈ 1340).
- **Las alturas en `mueve`** repiten la cuenta de `pisa` (el centro del lienzo, no los pies), con el `pie` que da
  `PZ.cuadros_figura` (0,9829 y 0,9735). Si se cambia `w`, cambiarlas juntas.
- **`peso: "natural"`** acelera y frena al principio y al final: en esos tramos el paso patina un poco. Si se nota, partir el
  `mueve` en tres tramos (arranque corto, cruce, salida) o dejar que entren ya de fuera del cuadro.
- **Velocidad:** cruzan de x = −330 a x = 2250 (el gato) en lo que queda del cierre. Medido en los cuadros, el gato con la
  bolsa avanza ≈ 300 px por ciclo de 12 cuadros a 290 px de ancho (≈ 25 px por cuadro); el cuervo, ≈ 18. `cps` sale de esa
  cuenta (con un cierre de 7 s: el gato a 15 c/s, el cuervo a 20 → tope 18). Es una estimación: mirar el pie en el render.
- **`MASCOTAS.append(...)`**: la tupla es la de `riel_motor.MASCOTAS` (n.º del guion, escena, escalón, qué hace); el 12 sigue a los
  respiros 9, 10 y 11 de s09. Si el guion numera distinto, ajustarlo.
- **Otros usos de los ciclos** (no van en el fragmento): `gato-sigilo-der` es la entrada de puntillas de cualquier respiro del
  gato (p. ej., cuando se lleva la moneda de puntillas en s01); `gato-cuatro-patas-der/izq`, su paso normal. Se llaman igual:
  `pisa("gato-sigilo-der", x, y_pies, 165, en, …)` (165 px de ancho ≈ el gato de 250 px de alto del cierre del Ep. 1).

## Lo que decide Gerson

1. Si va la tarjeta roja «LA COBRÓ ECHENIQUE · 13 800 EN VALES» junto a la firma de Castilla (el chiste con fuente) o solo la firma.
2. Si los ciclos le gustan, sobre todo el paso de ratero (`gato-sigilo`).
3. Licencia comercial de Higgsfield: `[VERIFICAR antes de publicar]`.
