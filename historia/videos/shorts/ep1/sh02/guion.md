# sh02 · El informe secreto · guion V1b (listo para voz, sin generar)

**Estado:** 2026-12-17. Recorte del borrador V1 (`v1/voz_trabajo.txt`, 37 frases, ~3:29) a **29 frases, ~2:38**. Escrito con las
reglas 1–28 de `../../FLUJO_SHORTS.md` y la lista corta de `../../LECCIONES_SHORTS.md`. **Sin voz** (Karma, 17-dic). Pendiente: el
Escribano (norma y ritmo) y Karma (regla 17: el texto se aprueba antes de generar la voz). Fuente y página de cada dato:
`biblia.md` §6.

- **Texto para la voz (fuente única):** `v1b/voz_trabajo.txt`. Si se cambia aquí, se cambia allá y se corre
  `python3 v1/silabas.py v1b/voz_trabajo.txt > v1b/tiempos_estimados.json` y `python3 v1b/mapa_tiempos.py v1b/voz_trabajo.txt > v1b/mapa_tiempos.json`.
- **Para ElevenLabs** (cuando Karma lo autorice): «Joder Jolines» ajuste B (`sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, stability 0,35,
  similarity 0,8, style 0,35). Los `[PAUSA n]` y `[SILENCIO n]` se garantizan en la onda, no se confían a la toma (los prototipos
  aceleran en el golpe). Frenar con `[slow]` solo si la toma sale a más de 6,5 síl/s en f17–f19 (regla 14).

## 1. Duración estimada

| | |
|---|---|
| Sílabas (con sinalefa, `v1/silabas.py`) | 834 |
| Voz a 5,8 síl/s | 143,8 s |
| Pausas y silencios escritos | 14,1 s |
| **Voz + pausas** | **157,9 s ≈ 2:38** |
| Línea de tiempo del animatic (con 0,15 s de respiro entre frases y la cola) | 162,6 s ≈ 2:43 |
| Tramo de voz más largo sin una pausa de 1 s o más (`historia/CLAUDE.md` §8, máx. 25 s) | 21,8 s (f19–f22) |
| Frase más larga | 24 palabras (f05, f15, f26; máx. 25) |

Es 8 s más que el «~2:30» pedido. Lo que se podría quitar sin romper la cadena está en §6, «Si hay que bajar más».

## 2. El guion

Tiempos **estimados** (segundos desde el cuadro 0). `[PAUSA n]`: aire de lectura. `[SILENCIO n]`: silencio deliberado, sin música.

| id | entra–sale (s) | síl. | texto |
|---|---|---|---|
| f00 | 0.3–2.7 | 14 | Sudamérica, mediados del siglo dieciocho. |
| f01 | 2.9–7.2 | 25 | Dos marinos del rey de España, Jorge Juan y Antonio de Ulloa, recorren estas tierras. |
| f02 | 7.3–13.0 | 33 | Años después, en un informe confidencial, dirán con una sola frase dónde empezaba el abuso en el Perú. [PAUSA 1.0] |
| f03 | 14.2–21.6 | 43 | Los mandaron jóvenes, de diecinueve y veintidós años, a una misión de ciencia: medir, cerca de Quito, un pedazo de la curva de la Tierra. |
| f04 | 21.7–26.4 | 27 | Pero el rey les dio también otra orden, aparte: anotar cómo se gobernaban esas tierras. |
| f05 | 26.5–33.6 | 41 | Durante ocho años anduvieron por Quito, Lima, Panamá, Cartagena y Chile, y anotaron los sobornos y los abusos de los funcionarios. [PAUSA 1.0] |
| f06 | 34.8–39.4 | 27 | Por encargo del ministro principal del rey, lo escribieron todo, solo para los ministros. [PAUSA 1.0] |
| f07 | 40.6–43.0 | 14 | El informe empieza desde abajo: por los indios. |
| f08 | 43.1–47.8 | 27 | Cada indio varón adulto le pagaba al rey un tributo: de cuatro a nueve pesos al año. [PAUSA 1.0] |
| f09 | 48.9–53.6 | 27 | Lo cobraba el corregidor, el funcionario que gobernaba cada provincia en nombre del rey. |
| f10 | 53.7–59.1 | 31 | Y el corregidor cobraba de más: también a los que no tenían que pagar, como los muchachos y los viejos. |
| f10b | 59.2–62.0 | 16 | Y al que no podía pagar, le cobraba por la fuerza. |
| f11 | 62.1–69.0 | 40 | Además, llevaba dos cuentas: al tesoro del rey le declaraba menos indios de los que cobraba, y se quedaba con la diferencia. [PAUSA 1.0] |
| f12 | 70.2–76.0 | 34 | ¿Y nadie lo castigaba? Al dejar el cargo, lo juzgaba un juez del rey. Pero, dice el informe, al juez lo sobornaban. [PAUSA 1.0] |
| f13 | 77.2–82.5 | 31 | Y el cargo de corregidor se compraba: la Corona lo vendía para pagar sus guerras en Europa. |
| f14 | 82.7–85.6 | 17 | Quien lo compraba esperaba recuperar lo que pagó, y más. |
| f15 | 85.8–92.0 | 36 | Y si un puesto quedaba vacío, no lo ganaba el de más méritos, sino el que le llevaba regalos a quien lo repartía. |
| f16 | 92.1–97.1 | 29 | ¿Y quién repartía los puestos? El virrey, que gobernaba el Perú en nombre del rey: la autoridad más alta. [PAUSA 1.0] |
| f17 | 98.3–102.2 | 23 | Por eso, hacia el final del informe, Jorge Juan y Ulloa escriben esta frase: [PAUSA 0.8] |
| f18 | 103.2–106.8 | 21 | «Empieza el abuso del Perú desde aquellos que debieran corregirlo.» [SILENCIO 1.6] |
| f19 | 108.6–114.1 | 32 | «Aquellos» eran los de arriba: el virrey, de acuerdo por lo bajo con los grupos de intereses de cada lugar. |
| f20 | 114.2–119.4 | 30 | El virrey dejaba hacer: así gobernaba sin que nadie se le opusiera, y ganaba favores y plata. |
| f21 | 119.6–125.1 | 32 | Algunos virreyes cobraban por dar cargos y por dictar sentencias. Otros, dice el informe, no aceptaron nada. |
| f22 | 125.2–130.2 | 29 | Los dos concluían que no bastaba con poner funcionarios honrados: había que cambiar las reglas. [PAUSA 1.2] |
| f23 | 131.6–133.7 | 12 | ¿Y qué pasó con ese informe confidencial? |
| f24 | 133.8–137.1 | 19 | No se imprimió en más de setenta años: circulaba copiado a mano. |
| f25 | 137.2–144.8 | 44 | Recién en mil ochocientos veintiséis, un comerciante inglés lo imprimió en Londres, con un título para llamar la atención: «Noticias secretas de América». [PAUSA 1.0] |
| f26 | 146.0–153.4 | 43 | A Ulloa, su frase lo alcanzó: cuando gobernó la mina de mercurio de Huancavelica, se enredó en amargas peleas con los poderosos de ahí. |
| f27 | 153.5–159.9 | 37 | Ninguno de los dos vio impreso su informe. Cuando salió, Jorge Juan llevaba más de cincuenta años muerto, y Ulloa, más de treinta. [SILENCIO 2.5] |

## 3. Bloques (el párrafo audiovisual)

| Bloque | Frases | Planteo → prueba → sentido | Cierra con |
|---|---|---|---|
| Ancla y promesa | f00–f02 | dónde y cuándo → quiénes → la promesa de la frase | pausa 1,0 |
| Quiénes y viaje | f03–f05 | la misión de ciencia → la orden aparte → lo que anotaron | pausa 1,0 |
| El informe | f06 | quién lo encargó, para quién | pausa 1,0 |
| De abajo | f07–f11 | el tributo → quién lo cobra → cobra de más → la doble cuenta | pausa 1,0 sobre la diferencia en rojo |
| Hacia arriba | f12–f16 | el juez comprado → el cargo comprado → el puesto por regalos → quién repartía | pausa 1,0 sobre el virrey |
| Golpe | f17–f22 | la frase → «aquellos» = el virrey → qué ganaba → algunos sí, otros no → qué proponían | silencio 1,6 tras la cita; pausa 1,2 |
| Remate | f23–f27 | qué pasó con el informe → 1826 → qué le pasó a Ulloa → ninguno lo vio | silencio 2,5 y sello |

## 4. Tabla de repeticiones (regla 19: dato → dónde lo dice la voz → dónde lo escribe la pantalla)

Regla: un dato sale **una vez** en la voz; la pantalla lo escribe **corto, cuando la voz lo dice** (`historia/CLAUDE.md` §5) o
aporta lo que la voz no dice (año exacto, nombre completo, cita con página). Si la pantalla lo escribe, la voz no lo explica otra vez
(regla 26).

| Dato | Voz | Pantalla | ¿Choque? |
|---|---|---|---|
| Sudamérica, mediados del s. XVIII | f00 | cartela del mapa `Sudamérica · mediados del siglo XVIII` (f00) | no: es el ancla |
| Jorge Juan y Antonio de Ulloa | f01 (nombres completos); f17 («Jorge Juan y Ulloa»); f26 («Ulloa»); f27 | rótulos con retrato en f01 (`marino del rey · retrato póstumo`) | no: se nombran con la forma que usa el remate (regla 3) |
| Informe confidencial | f02, f23 | cinta `confidencial` en el manuscrito (f02, f06) | **f23 lo repite a propósito**: es la pregunta del remate (regla 27), que dice de qué informe se habla después de 20 s de golpe. Se acepta |
| Una sola frase | f02 (promesa) → f17–f18 (la frase) | la cita a pantalla completa en f18 | no: la promesa abre, el golpe contesta |
| 19 y 22 años | f03 | rótulos `19 años` / `22 años` bajo los retratos | no |
| Medir la curva de la Tierra, cerca de Quito | f03 | el arco del meridiano sobre Quito, rótulo `arco del meridiano` | no |
| La orden aparte | f04 | hoja `instrucción aparte · 1735` | no |
| Ciudades y años del viaje | f05 («ocho años»; las cinco ciudades) | ruta con los cinco puntos; `1736–1744` | no: la voz dice «ocho años», la pantalla el tramo exacto |
| Sobornos y abusos | f05 | iconos de libreta con las dos palabras | no |
| 1748–1749, Ensenada, Fernando VI | — (f06 dice «ministro principal» y «los ministros») | ficha `1748–1749 · por encargo del marqués de la Ensenada · para los ministros de Fernando VI` | no: la pantalla aporta los nombres y el año |
| «Desde abajo, por los indios» | f07 | — (la imagen es la fila de tributarios) | no |
| Tributo de 4 a 9 pesos | f08 | `tributo · 4 a 9 pesos al año` | no |
| Corregidor (qué es) | f09 | rótulo `corregidor · gobernaba una provincia` | **sí, leve:** la segunda línea del rótulo repite la definición que dice la voz. Se deja por la regla de Gerson (§5: la persona con su cargo se escribe cuando se dice); la voz no la vuelve a decir |
| Cada provincia | f09 | mapa con cinco ciudades, una del altiplano (Puno), regla 22 | no |
| Exentos (quiénes) | f10 («los muchachos y los viejos») | tira `exentos por ley · menores de 18 · mayores de 55` | no: la pantalla da la edad exacta, la voz la imagen |
| Por la fuerza | f10b | — | no |
| Doble cuenta, cajas reales | f11 («al tesoro del rey») | libro de dos columnas `cobrados / declarados`, la diferencia en rojo; `cajas reales` sobre el cofre | no |
| Juez de residencia | f12 («un juez del rey») | rótulo `juez de residencia` | no |
| Venta del cargo, 1678, guerras | f13 («se compraba», «para pagar sus guerras») | etiqueta `se vende desde 1678` | no |
| Recuperar lo pagado | f14 | — (la balanza) | no |
| Vacantes por regalos | f15 | `«regalos de valor» · Discurso, f. 834` | no |
| Virrey (qué es) | f16 («que gobernaba el Perú en nombre del rey») | rótulo `el virrey` (sin segunda línea) | no |
| La cita | f18 | la cita entera con `Juan y Ulloa, «Discurso», f. 830` | **la voz la dice una vez y la pantalla la escribe a la vez**: es la excepción de la serie (la palabra clave a pantalla completa, `historia/CLAUDE.md` §1.3) |
| «Aquellos» = el virrey | f19 | la palabra `aquellos` subrayada en rojo y la línea al virrey | no |
| Gobernar sin oposición, favores y plata | f20 | — | no |
| Algunos virreyes sí, otros no | f21 | dos columnas de virreyes en silueta, una con la bolsa y otra con las manos vacías | no |
| Cambiar las reglas | f22 | — | no |
| Más de setenta años, copias a mano | f24 | las copias que se apilan; `inédito · 1749–1826` | no |
| 1826, Londres, Barry, título | f25 («un comerciante inglés») | `Londres · 1826 · David Barry, comerciante inglés`; la portada `Noticias secretas de América` | no |
| Huancavelica, mina de mercurio | f26 | punto en el mapa, `Huancavelica · 1758–1764` | no |
| Muertes 1773 y 1795 | f27 («más de cincuenta», «más de treinta») | `Jorge Juan † 1773 · Antonio de Ulloa † 1795` | no: la voz da la distancia, la pantalla los años |

**Repeticiones que se sacaron de la V1 al hacer esta tabla:** «informe confidencial para los ministros del rey» (V1 f01 y f13: ahora
«confidencial» en f02 y «para los ministros» en f06); «anotan todo lo que ven» (V1 f01, con «anotar» en f04 y «anotaron» en f05:
quedan la orden y lo que cumplieron); el «Además» de f11 y f13 (f13 empieza con «Y»); «Por eso» al principio de f17 y f22 (f22 dice
«Los dos concluían»); «sobornaban al juez» de los virreyes (V1 f20; ahora se dice una vez, de los corregidores, en f12).

## 5. Reglas, frase por frase (dónde se cumple cada una)

| Regla | Dónde |
|---|---|
| 1 · Anclar | f00 sobre el mapa de Sudamérica; zoom a Quito en f03 |
| 2 · El puente en voz alta | f14 («Quien lo compraba esperaba recuperar lo que pagó, y más») y f16 («¿Y quién repartía los puestos?») |
| 3 · Sobreexplicar | corregidor (f09), tributo (f08), «no tenían que pagar» (f10), cajas reales = «tesoro del rey» (f11), juez (f12), virrey (f16), «aquellos» (f19), «de acuerdo por lo bajo» (f19, en lugar de «coludido») |
| 4 · La cadena completa | f07 → f16: indio → corregidor → tesoro del rey → juez → Corona → regalos → virrey |
| 5 · Promesa | f02, contestada en f18 (a los 103 s) |
| 6 · Tono sí, datos no | f14 dicho como expectativa; f21 «algunos… otros no aceptaron nada» |
| 7 · Palabras de la fuente | la cita textual; «regalos» (n. 28); «confidencial»; «grupos de intereses» (p. 72) |
| 8 · Nombres exactos | Jorge Juan, Antonio de Ulloa; Ensenada y Barry con su nombre completo en pantalla |
| 9 · Remate humano | f26–f27: lo que le pasó a Ulloa y que ninguno lo vio impreso |
| 10 · Sujeto claro | «Y el corregidor cobraba de más» (f10), «El virrey dejaba hacer» (f20) |
| 11 · Silencio después del golpe | `[SILENCIO 1.6]` tras f18 |
| 12 · Pausas donde trabaja la imagen | tras el tributo (f08), la doble cuenta (f11), el juez (f12), el virrey (f16) |
| 19 · Nada dos veces | tabla §4 |
| 23 · El final es lo que les pasó | f26–f27 y 2,5 s de cola |
| 24 · La apertura es de esta historia | «mediados del siglo dieciocho» |
| 25 · Un dato una vez | §4 |
| 27 · La pregunta dice qué pregunta | f12 («¿Y nadie lo castigaba?»), f16, f23 |

## 6. Qué cambió de la V1 a la V1b y por qué

| V1 | V1b | Por qué |
|---|---|---|
| f01–f02: «escriben un informe confidencial para los ministros del rey. Y en él señalan…» | f01 recorren; f02 «Años después, en un informe confidencial, dirán…» | el gancho abre con la escena del viaje y la promesa; «para los ministros» va una vez, en f06 (regla 25) |
| f03–f04: Armada = flota de guerra; «Hacia 1735, Ulloa tenía…» | f03: «Los mandaron jóvenes, de diecinueve y veintidós años, a una misión de ciencia…» | −8 s. «Marinos del rey» ya dice lo necesario; el año 1735 va en la hoja de la orden (f04) |
| f06: los sabios franceses y la forma exacta del planeta | dentro de f03: «medir, cerca de Quito, un pedazo de la curva de la Tierra» | −7 s; y evita la nota 6 de Quiroz (Newton, ecuador) |
| f08: los años del viaje en la voz | f05: «Durante ocho años», años en pantalla | −4 s |
| f09–f10: Araujo, presidente de la audiencia de Quito, los amenaza con la cárcel | **sale** | −9 s. Es una escena viva, pero no es un eslabón de la cadena que el golpe junta; abría un tercer poder (la audiencia) que el short no vuelve a usar |
| f11: definición de contrabando | sale el contrabando; quedan «los sobornos y los abusos» | −5 s; el contrabando no vuelve en el short |
| f12–f13: los años 1748–1749, Ensenada con nombre, Fernando VI | f06: «Por encargo del ministro principal del rey… solo para los ministros», el resto en la ficha | −7 s; nombres y años los aporta la pantalla (`historia/CLAUDE.md` §5) |
| f17: «también a los que la ley eximía» | f10: «a los que no tenían que pagar, como los muchachos y los viejos» | regla 3 (decir quiénes) |
| f18: «declaraba menos indios… se quedaba con la diferencia» | f11: «al tesoro del rey le declaraba menos indios…» | regla 4: la voz dice adónde iba la plata |
| f19–f20: juez; «Hasta los virreyes lo hacían» | f12: juez y soborno en una frase; los virreyes no se nombran antes de definirlos | el virrey se presentaba en f20 y se definía en f23 (regla 3, presentar antes de usar) |
| f21: «la Corona lo vendía para pagar sus guerras en Europa» (con 1678) | f13 sin el año (va en pantalla) | −1,5 s |
| — | f14: «Quien lo compraba esperaba recuperar lo que pagó, y más» | regla 2, el puente; lección G3 (qué gana el corregidor) |
| f22: «lo conseguía el que le llevaba regalos de valor a quien lo repartía» | f15: «no lo ganaba el de más méritos, sino…» | la n. 28 dice las dos cosas; el contraste se oye mejor |
| f26: «el virrey, coludido, es decir, de acuerdo por debajo» | f19: «de acuerdo por lo bajo» | −2 s; «coludido» se explicaba con la frase siguiente, así que sobraba (regla 26) |
| f28: «…Otros, dice el mismo informe, no aceptaron nada» | f21 igual, sin «mismo» | — |
| f31–f34: copias a mano entre altos funcionarios; Barry con nombre; el Perú independiente; la sospecha de 1827 | f24–f25 | −14 s. La sospecha de 1827 (n. 3) sale entera; Barry y «el Perú ya independiente» van en pantalla |
| f35: «años después, cuando gobernó una mina del rey en Huancavelica, … con ese mismo poder» | f26: «cuando gobernó la mina de mercurio de Huancavelica, se enredó en amargas peleas con los poderosos de ahí» | «ese mismo poder» decía más que Quiroz (p. 72 habla de «disputas»; p. 60, de «poderosos intereses creados») |
| Pausas: 11 s, con un tramo de 55 s sin pausa de 1 s (f03–f18 de la V1) | 14,1 s; ningún tramo pasa de 22 s | `historia/CLAUDE.md` §8 |

**Si hay que bajar más** (en este orden; cada uno se puede quitar sin romper la cadena): f24 se funde en f25 («Recién en 1826, más de
setenta años después, …», −2 s); la pausa tras f08 baja a 0,6 (−0,4 s); f21 pierde «y por dictar sentencias» (−1,5 s); f05 pierde la
lista de ciudades, que se queda en el mapa (−3 s, pero rompe «nada en pantalla antes de que la voz lo diga»: las ciudades entrarían
sin voz). Con los tres primeros: ~2:34.

## 7. Notas para la grabación (AV-1, borrador; lo firma Sonido)

- **Antes del golpe:** la música se retira en f17 («escriben esta frase:») y queda solo un pedal; 0,8 s de aire; la cita se dice
  lenta y llana, sin dramatizar. Después, **1,6 s de silencio total** (el silencio deliberado del short, `historia/CLAUDE.md` §6).
- **f19** entra sin música y la música vuelve en «el virrey».
- **Remate:** la música baja a «nota» en f26 y el último golpe cae en el sello, sobre «más de treinta»; 2,5 s de cola quieta.
- **Pronunciación:** Ulloa [u-LLO-a]; Huancavelica; «mil ochocientos veintiséis» escrito en letras para que la toma no lea «1826» en inglés.
