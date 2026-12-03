# Auditoría de sonido · Ep. 1 «La plata y el mercurio» (A5/A6) y Ep. 2 «Saqueo patriota» (A3)

3 de diciembre de 2026. Encargo de Gerson: auditar voz, música, efectos, ambientes y silencios de los dos episodios en
producción, con las skills `audiovision` (Chion) y `audiovision-2` (Davis), y dejar tres listas listas para ejecutar: qué
pedir a Higgsfield, qué cambiar en el guion por razones de sonido y qué música de Suno hace falta. No se tocó código, guion,
`escenas.json` ni audio: este documento es lo único que cambia.

La primera parte es el Ep. 1. La segunda, más breve, es el Ep. 2 (§9).

## 0. En corto

1. **La música provisional es una alfombra que bombea.** Bajo la voz queda entre 24 y 32 dB por debajo (no se oye) y sube
   de 10 a 17 dB en cada pausa de un segundo o más: 88 subidas de 8 dB o más en 18 minutos, casi cinco por minuto. Quien
   decide dónde suena la música no es el drama sino el largo de las pausas. Además, las once pistas están en re menor, la
   misma tonalidad del tema del canal, y por eso el tema no puede llegar como respuesta.
2. **Hay dos huecos que no son decisiones.** El tema del canal entra 20 s antes de tiempo, bajo la voz de «Entonces, la
   colonia se fue…», y se acaba antes de la tarjeta final: los últimos 10 s del episodio, con `PRÓXIMO EPISODIO`, quedan
   mudos. En el Ep. 2 falta música en los últimos 10,9 s de la ESC 4. Los dos salen del mismo error del constructor.
3. **Los fondos vivos y las mascotas no suenan.** Fuego, mar, viento, piedras, barcos, el derrumbe de 1786 y casi todas
   las acciones del gato y el cuervo pasan en silencio. El único mundo que se oye es el de la mesa: 132 efectos de papel,
   chinche y pluma, con 50 `tic` y 44 `hoja` del mismo archivo.
4. **Los dos saltos de tono anotados se confirman**: s00 → s01 y s04 → s05 bajan 3,0 semitonos cada uno. El Ep. 2 tiene uno
   mayor, s01 → s02 (−3,9). Los tres empiezan igual: una toma que cierra con una enumeración que queda arriba y una toma que
   abre párrafo abajo.
5. **Lo que sí funciona**: la voz está pareja en −16 LUFS en todas las escenas; el silencio de «y perdió» existe y se mide;
   los efectos del expediente forman una gramática reconocible.

Las tres listas están en §5 (Higgsfield), §6 (guion) y §7 (Suno). El plan de spotting escena por escena está en §4 y las
decisiones que le tocan a Gerson, en §8.

## 1. Qué medí, qué inferí y cómo

No puedo oír. Todo lo que este documento dice de cómo suena sale de medir la señal, de leer el código que la mezcla y de
cruzar los tiempos de la voz con los de la imagen. Cada afirmación lleva una de estas marcas:

| Marca | Qué quiere decir |
|---|---|
| **[medido]** | Número sacado de la señal (LUFS, dBFS, Hz, segundos), con el método de esta sección |
| **[código]** | Leído en el código o en `escenas.json`; describe lo que el motor hace, no lo que se percibe |
| **[inferido]** | Deducción mía sobre cómo se percibe; necesita la oreja de Gerson para confirmarse |
| **[catálogo]** | Resultado de una búsqueda en el catálogo de efectos de Higgsfield; no lo escuché |

**La mezcla reconstruida.** No hay MP4 en el repositorio. Reconstruí el audio de cada escena con un programa propio (en el
scratchpad de la sesión, fuera de git) que copia lo que hacen `MezclaEscena.tsx`, `Sfx.tsx` y `VideoLargo.tsx`: la toma de
voz partida por sus `voz_respiros`, la música `sNN-a5.mp3` a nivel 0,34 con el ducking de −15 dB calculado igual que el
motor (sostén de 0,9 s, suelta de 1,1 s, tres cuadros de anticipo), el silencio de s06, los efectos de `props.sfx` y los
cortes J y L de 12 y 15 cuadros. No incluye los efectos de los rótulos (teclas de las fichas, cartón de las tiras): son
cinco rótulos en todo el episodio.

**Validación.** La reconstrucción del episodio entero da **−16,2 LUFS integrados y 11,5 LU de rango (LRA)**; la revisión del
A5 midió en el MP4 **−16,4 LUFS y 10,4 LU**. Para el Ep. 2, la reconstrucción da −16,0 LUFS y 8,0 LU contra −16,2 y 7,5 del
MP4 del A3. Las diferencias caben en lo que la reconstrucción deja fuera (rótulos, codificación AAC). Además rendericé el
audio de s04 con Remotion y lo comparé décima por décima con la reconstrucción: coinciden (§10).

**Herramientas.** `ffmpeg` con `ebur128` para el rango del episodio; `pyloudnorm` (BS.1770) para los LUFS por escena y por
capa; `librosa.pyin` para el tono de la voz (mediana de la frecuencia fundamental de la primera y la última frase de cada
toma, con los tiempos de `narracion_tiempos.json`); croma CQT con los perfiles de Krumhansl para estimar la tonalidad de
cada pista. La tonalidad estimada es una aproximación; el tono de la voz, bastante firme.

**Escucha a través de la transcripción.** Para saber qué dice la voz cuando pasa algo en la imagen, crucé cada acción visible
(una lámpara que se apaga, un barco que entra, el cuervo que roba) con la frase que suena en ese segundo y con la energía
real de la voz en ±1 s. La tabla completa está en el anexo A.

## 2. Diagnóstico general del Ep. 1

### 2.1 Las medidas

**Por escena** [medido]. «Música bajo voz» y «música en pausas» son el nivel de la música ya mezclada en los cuadros donde
habla la voz y en las pausas de 1 s o más. «Ducking real» es la diferencia entre las dos.

| Escena | Empieza | Mezcla (LUFS) | Voz (LUFS) | Pista cruda (LUFS) | Música bajo voz (dBFS) | Música en pausas (dBFS) | Ducking real (dB) | Voz sobre música (dB) | Tiempo con voz |
|---|---|---|---|---|---|---|---|---|---|
| s00 | 0:00,0 | −16,2 | −16,1 | −28,4 | −41,8 | −31,5 | −10,4 | 26,6 | 70 % |
| s01 | 1:14,3 | −16,7 | −15,9 | −24,8 | −39,1 | −23,5 | −15,7 | 24,1 | 63 % |
| s02 | 2:20,5 | −16,3 | −16,0 | −27,3 | −40,5 | −28,5 | −12,0 | 25,3 | 67 % |
| s03 | 3:36,9 | −16,2 | −16,0 | −31,7 | −47,0 | −30,0 | −17,0 | 31,9 | 59 % |
| s04 | 5:03,3 | −16,2 | −16,1 | −31,2 | −43,7 | −32,3 | −11,4 | 28,2 | 69 % |
| s05 | 6:37,9 | −16,2 | −16,0 | −28,7 | −42,2 | −29,4 | −12,8 | 27,1 | 65 % |
| s06 | 9:05,3 | −16,1 | −16,1 | −31,3 | −44,3 | −32,4 | −11,9 | 29,1 | 61 % |
| s07 | 11:15,7 | −16,1 | −16,1 | −31,2 | −45,5 | −32,9 | −12,6 | 30,2 | 74 % |
| s08 | 12:44,0 | −16,8 | −15,9 | −26,5 | −41,2 | −26,8 | −14,4 | 26,0 | 62 % |
| s09 | 14:51,5 | −15,8 | −15,8 | −29,4 | −44,6 | −32,3 | −12,3 | 29,5 | 73 % |
| s10 | 16:00,9 | −15,9 | −15,9 | −29,4 | −43,8 | −31,9 | −11,9 | 28,7 | 71 % |

**Del episodio** [medido]: −16,2 LUFS integrados, LRA 11,5 LU; la capa de música sola tiene un LRA de 22 LU. Hay 88 subidas
de la música de 8 dB o más en menos de 1,5 s (4,8 por minuto). La voz está entre −15,8 y −16,1 LUFS en todas las escenas.

**Las pistas provisionales** [medido]. Todas estiman **re menor** (correlación de 0,77 a 0,93), y su sonoridad cruda va de
−18,5 LUFS (s01) a −25,4 LUFS (s03): casi 7 dB entre pistas que el motor pone al mismo nivel 0,34.

| Escena | Pista de la biblioteca | Tonalidad estimada | Energía entre 300 y 3400 Hz |
|---|---|---|---|
| s00 | 000 · s04-mecanismo (sintetizada) | re menor | 49 % |
| s01 | 001 · s03-epoca (Suno, Prólogo) | re menor | 32 % |
| s02 | 000 · s03-generacion | re menor | 33 % |
| s03 | 003 · s04-animatic | re menor | 62 % |
| s04 | 000 · s07-objeciones | re menor | 47 % |
| s05 | 003 · s02-animatic | re menor | 47 % |
| s06 | 003 · s03-animatic | re menor | 51 % |
| s07 | 000 · s08-cuenta | re menor | 63 % |
| s08 | 000 · s06-pregunta + s09-circulos | re menor (abre en sol) | 64 % |
| s09 | 001 · s05-medir (Suno, Prólogo) | re menor | 79 % |
| s10 | 000 · s10-serie + tema (001 · s07-tema) | re menor | 59 % |

La última columna mide cuánto de la pista cae en la banda donde vive la inteligibilidad de la voz. La de s09 tiene casi
toda su energía ahí: es la que más tapa a la voz por escritura, no por volumen (Davis, BF28) [inferido].

### 2.2 Lo que funciona

- **La voz manda y está pareja** [medido]. Entre escenas, la voz varía 0,3 LU. No hay saltos de volumen de toma a toma.
- **El silencio de «y perdió» existe** [medido]: 1,8 s por debajo de −55 dBFS en 10:34,3, el único hueco largo de la mezcla
  que es una decisión.
- **Los efectos del expediente son una gramática.** Papel, chinche, pluma, sello y carpeta suenan cuando una pieza se
  clava, una flecha se dibuja o un acta se sella [código]. Es síncresis bien usada (Chion, cap. 3): el oído ata cada golpe
  seco a la pieza que llega y el tablero gana peso. Además es la gramática de la serie: estos sonidos tienen que volver
  iguales en todos los episodios, como la ficha a máquina.
- **El aire existe.** Hay 28 respiros de montaje y once colas, y casi todas las mascotas y los barcos caen dentro de ellos
  (anexo A). El lugar para el sonido ya está; falta llenarlo.

### 2.3 Lo que no funciona

**1. Música bajo diálogo: ni presente ni ausente, sino intermitente.** Con 24 a 32 dB por debajo de la voz, la música
desaparece mientras se habla (enmascaramiento) [medido + inferido]. Reaparece en cada pausa de un segundo o más y vuelve a
hundirse con la palabra siguiente. Davis pide decidir qué debe seguir el espectador en cada instante; aquí lo decide la
pausa. El resultado probable es lo que CLAUDE.md §0 llama robótico: la música no entra, sale ni cambia; respira con la
puntuación de la voz [inferido]. Chion lo llamaría una relación vertical sin puntos de sincronización elegidos: todo se
acentúa igual y nada destaca.

**2. Un escalón de 8 a 13 dB en cada respiro de montaje** [código + medido en el render de Remotion]. Dentro de un respiro,
el motor da por hecho que la voz no habla y suelta el ducking en el acto, sin la suelta lenta que usa en las pausas de la
toma; al terminar el respiro lo vuelve a aplicar de golpe. En el render real de s04 (§10), la música sube de −48,4 a
−40,1 dBFS en un solo cuadro (33 ms) al entrar al respiro de 5:25,2, y baja de −35,8 a −48,5 dBFS en otro cuadro al salir
del de 5:39,3. Son 28 respiros: 28 compuertas que se abren y se cierran de golpe, justo donde la imagen tiene el aire. Es un
arreglo de código, no de guion.

**3. Spotting por defecto.** El guion v3 tenía un plan de música detallado: ausente hasta la pregunta y primera nota con
«¿quién podía pararlo?»; una sola nota en *premio*; nada en la mita ni en la lámpara; tensión desde «los vendían por su
cuenta»; protagonista en la pausa después de «ejecutado»; casi nada en la ESC 8 [código: bloques «Sonido» de `guion-v3.md`].
El animatic lo reemplazó por música continua en todas las escenas, con la excepción `estados-musica` declarada. Para un
animatic se entiende, pero es justo lo que Gerson juzga, y un juicio sobre una alfombra no sirve para la versión final
(Davis, BF19: el temp condiciona el juicio). Hoy el episodio tiene un solo estado: «presente detrás de la voz».

**4. Sin tema y en la tonalidad del canal.** Las once pistas provisionales son de cinco piezas distintas, sin un motivo
que vuelva [medido]. Davis pide que el tema pueda transformarse sin perder su identidad; aquí no hay tema que transformar.
Y todas están en re menor, como el tema del canal: cuando el tema llegue al final, no va a sonar a respuesta sino a más de
lo mismo (`prompts-suno-ep1-a-ep4.md` §1 diseñó lo contrario: el Ep. 1 en mi frigio y la menor, con el cierre en la mayor,
dominante del re menor del tema).

**5. Música empática genérica.** Las pistas acompañan «tensión» o «calma» en general, sin diagnóstico de la escena (Davis,
BF6). No hay ningún momento anempático: ningún sonido que siga indiferente a lo que pasa. En un episodio sobre una máquina
que no castiga, la indiferencia es el recurso que falta (§4, ESC 8).

**6. Punto de escucha: el oído nunca sale de la mesa.** Cuando la cámara entra en una foto que cobra vida (Pisco, el horno,
la playa de noche, la mina), la imagen cambia de mundo pero el sonido sigue en la oficina: papel, chinche, pluma
[código + inferido]. Chion: el ambiente da lugar, y un sonido continuo une planos sueltos en un espacio. La propuesta de
fondo de esta auditoría es tener **dos espacios acústicos**:
- **la mesa del expediente**: seco, cercano, sin reverberación; papel, chinche, máquina de escribir, sello;
- **el mundo de cada ventana**: un ambiente con extensión (viento de puna, oleaje, fuego, goteo de mina) que entra con la
  cámara, se queda mientras se está adentro y se apaga al salir.

El paso de uno a otro ya es una transición con sentido: el oído entra a la foto con la cámara.

**7. Fondos vivos sin valor añadido.** El A5 y el A6 animaron fuego, nubes, aves, viento, oleaje, reflejos, piedras que
caen, una lámpara que se apaga y el derrumbe de 1786 [código]. Ninguno suena, salvo la lluvia de monedas del reparto. Una
roca que cae en silencio se siente falsa (lo dice el propio guion v3 en la ESC 8), y el fuego sin crepitar es una luz que
tiembla, no un horno. El sonido es el que da peso, materia y temperatura a esas capas (Chion, cap. 1 y 5: valor añadido e
indicios materializadores) [inferido].

**8. Las mascotas, mudas.** El gato camina, roba, come y se sienta sin un solo paso; el cuervo vuela, aterriza y despega
sin un aleteo [código]. La única excepción es la moneda del cuervo en la ESC 0. Una mascota muda se queda en recorte; con
dos o tres sonidos chicos y bien puestos pasa a ser un personaje (§5, C).

**9. Repetición mecánica de efectos** [código]. 132 efectos en el episodio: `tic` 50 veces, `hoja` 44, `pluma` 16, `golpe`
7, `carpeta` 6, `sello` 6, `monedas` 3; s09 no tiene ninguno. Cada nombre es un solo archivo, siempre igual y siempre al
mismo volumen (en el Ep. 2, 129 de sus 196 efectos son `hoja`). Ocho `tic` seguidos a 0,2 s (s02, s04, s05) son un patrón de máquina, que es exactamente lo que el canal
quiere evitar. Hacen falta variantes (§5, B).

**10. El tema del canal, mal anclado** [código + medido]. `musica_construir.py` ancla el tema a la frase 12 de s10, que en
el A2 era «Próximo episodio». En la v5, s10 tiene 16 frases y la 12 es «Entonces, la colonia se fue…». El tema entra en
17:39 bajo la voz y, como el archivo es corto, se acaba antes de la tarjeta: la mezcla queda por debajo de −55 dBFS desde
18:06,9 hasta el final (10,1 s), justo con `PRÓXIMO EPISODIO · SAQUEO PATRIOTA` en pantalla.

**11. Música que se acaba antes que la escena** [código + medido]. El constructor suma la duración de cada pista **antes**
de quitarle los silencios internos (`silenceremove`), así que la pista armada sale más corta de lo calculado. El tema
provisional pasa de 27,5 s a 22,4 s; la pista que usa la ESC 4 del Ep. 2 pasa de 53,5 s a 41,6 s y deja 10,9 s sin música
(§9). Mientras la música sea de biblioteca, la duración debe medirse después de quitar los silencios.

**12. Un hueco entre escenas** [medido]. En el corte s08 → s09 (14:50,9) la mezcla cae a −62,7 dBFS durante medio segundo:
la cola de s08 termina sin nada debajo y s09 todavía no empezó. Es corto, pero es silencio digital en medio del episodio, y
Chion advierte que el audio a cero se siente como corte técnico.

**13. Saltos de tono entre tomas** [medido]. Final de una toma contra arranque de la siguiente (mediana de la frecuencia
fundamental de la frase):

| Empalme | Tiempo | Final → arranque | Salto | Medida de `tomas_v5.md` |
|---|---|---|---|---|
| s00 → s01 | 1:14,3 | 132 → 111 Hz | **−3,0 st** | −3,2 |
| s01 → s02 | 2:20,5 | 116 → 113 Hz | −0,5 | −1,4 |
| s02 → s03 | 3:36,9 | 126 → 114 Hz | −1,6 | +1,6 |
| s03 → s04 | 5:03,3 | 104 → 115 Hz | +1,7 | +1,9 |
| s04 → s05 | 6:37,9 | 126 → 105 Hz | **−3,0 st** | −3,1 |
| s05 → s06 | 9:05,3 | 126 → 111 Hz | −2,2 | −0,8 |
| s06 → s07 | 11:15,7 | 103 → 119 Hz | +2,6 | +2,6 |
| s07 → s08 | 12:44,0 | 121 → 121 Hz | 0,0 | −0,1 |
| s08 → s09 | 14:51,5 | 111 → 118 Hz | +1,0 | +0,8 |
| s09 → s10 | 16:00,9 | 123 → 123 Hz | 0,0 | −0,1 |

Mis dos saltos grandes coinciden con los de `tomas_v5.md`. En s05 → s06 mido −2,2 donde aquella sesión midió −0,8: la
diferencia viene del método (yo tomo la frase entera, y la primera de s06 es larga). Dos cosas más: la mediana de las tomas
enteras casi no cambia (±1 st), así que el salto está en las frases del borde y no en la voz; y en los dos casos grandes la
última frase de la toma anterior es una enumeración que queda arriba («qué hizo, a quién perjudicó y qué le pasó»; «pagar
por el cargo, recuperarlo desde abajo y comprar al juez», 2 st sobre su toma), mientras que la primera de la siguiente abre
párrafo abajo. Las soluciones están en §6 (guion) y §4 (puentes de sonido).

### 2.4 La voz sobre lo que se ve

Del anexo A salen cuatro choques entre la voz y una acción que pide sonido [medido: voz activa ±1 s]:

- **Las piedras de la mita** (5:48,8; 5:50,8; 5:55,0) caen mientras la voz dice «Y estaba la mita…» y «Ya en mil seiscientos
  veintidós…». Solo la cuarta, con la lámpara que se apaga (5:56,9), cae en la pausa de 2 s.
- **Las piedras de la roca** (8:46,3 y 8:49,1) caen las dos bajo «Algunos sacaban mineral de la misma roca…».
- **El derrumbe** empieza bajo la frase que lo cuenta (14:18,8); solo el escombro (14:20,4) cae en el respiro de 1,5 s.
- **El cuervo de la ESC 0** roba su moneda en 0:51,2, sobre «Un trabajador libre de la mina recibía unos doscientos», que es
  la mitad de la yuxtaposición del episodio (30 000 contra 200). El efecto `monedas` cae encima de «doscientos».

Y tres lugares donde la voz llena un aire que debería respirar, por el semáforo de §8 de CLAUDE.md (voz en ≤ 80 % de la
escena, contando su duración con pausas internas): s00 (89 %), s07 (90 %) y s09 (92 %, sin un solo respiro de montaje).

## 3. Cómo debería sonar el Ep. 1 (el concepto)

Antes de las listas, el concepto que las ordena, en el sentido de Davis (un principio para elegir y descartar):

**«El expediente se oye seco; el mundo se oye cuando entramos en él; la música llega cuando la historia se decide.»**

- **La mesa** es la voz del narrador y su gramática: máquina de escribir, papel, chinche, pluma, sello. Seca, cercana, sin
  música de fondo por defecto. Es la gramática de la serie y no cambia entre episodios.
- **El mundo** entra con la cámara en cada ventana: viento de puna en Huancavelica, oleaje en Pisco, fuego en el horno,
  goteo en la mina. Es lo que da lugar y peso a los fondos vivos.
- **La música** tiene tres estados de verdad (ausente, presente, protagonista) y un tema: la chacona, el bajo de cuatro
  notas que baja y se repite como el sistema que pasa de un gobierno a otro (`ep1-recorrido`). La tensión es el pedal de mi
  frigio (`ep1-tension`).
- **Un motivo de efecto recorre el episodio**: el crujido de la roca bajo carga. Se oye por primera vez en la mita (ESC 4),
  vuelve cuando se cuenta que sacaban mineral de la roca que sostenía la mina (ESC 5) y estalla en el derrumbe de 1786
  (ESC 8). Es un leitmotiv hecho de ruido, no de notas: el espectador aprende a temerlo antes de verlo caer.
- **Una sola indiferencia**: en la ESC 8, los sellos de las residencias suenan siempre igual, secos y sin eco, aunque lo que
  sellan sea la impunidad de Amat. Es el ruido anempático de Chion: la máquina sigue, y eso vuelve más cruel lo que sella.

## 4. Plan de spotting del Ep. 1, escena por escena

Tiempos del A5/A6 (los mismos: el A6 no tocó la voz). Pistas: las seis del Ep. 1 que ya tienen prompt en
`historia/musica/prompts-suno-ep1-a-ep4.md` §3 (§7). Mientras no estén, el mismo plan se puede montar con la biblioteca
provisional: lo que importa es dónde entra y sale.

**Niveles de referencia** (propuesta, para que «presente» signifique algo): presente bajo voz, música a unos −20 a −22 dB
de la voz (hoy está a −24 a −32); protagonista, sin voz, a unos −8 a −10 dB de lo que sería la voz. Con eso la música se
oye bajo la palabra y no hace falta que salte en cada pausa. El ducking debería sostenerse por **frase** y no por palabra,
y abrirse solo en pausas de 1,5 s o más y en los respiros, con una rampa de 0,5 a 1 s. Que la música no compita con la voz
se consigue con la escritura (pedales, arpa grave, nada de melodía en el registro de la voz) y no con el fader (Davis,
BF28): por eso las pistas de §7 están escritas así.

### ESC 0 · Gancho: Huancavelica, 1758 (0:00,0 – 1:14,3)

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| 0:00,0 – 0:12,1 | **Ausente** | Viento de puna, bajo, sobre el mapa y la villa; el `tic` de la ficha | La pregunta tiene que caer en un espacio limpio. La primera nota es un hecho, no un fondo |
| 0:12,1 | **Entra** el pedal de mi del violone (`ep1-tension`, bloque 1), muy bajo, con «¿quién podía pararlo?» | — | El v3 lo decidió y sigue valiendo: la pregunta central abre la música |
| 0:17,5 – 0:20,5 (respiro de 3 s) | Presente, sube sin saltar | El viento sigue | La pregunta queda sola sobre el riel |
| 0:20,5 – 1:09,2 | Presente y contenida (pedal y woodblock) | Las cuentas: papel y chinche | La voz expone; la música sostiene la sospecha |
| 0:51,2 | — | El cuervo: aleteo de llegada, la moneda **después** de «doscientos», en la pausa de 1,5 s | La moneda no puede tapar la cifra que se compara (§2.4) |
| 1:06,4 – 1:14,3 (cola) | **Sale**: el pedal se apaga en 2 s y termina antes del corte | Pasos del gato y se sienta | Ver s00 → s01: el cambio de escena tiene que oírse como página nueva |

### ESC 1 · El informe secreto (1:14,3 – 2:20,5)

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| 1:14,3 – 1:17,5 | Ausente | Silencio de mesa (tono de sala muy bajo) | La toma arranca 3 st más abajo (§2.3, 13). Una página nueva sin música hace que el arranque bajo se lea como párrafo nuevo y no como empalme |
| 1:17,5 (respiro de 2 s) | **Entra** `ep1-tension`, bloque 2 | — | La historia salta a 1735 |
| 1:22,3 – 1:35,7 (Quito) | Presente | Viento suave de altura y dos aves grandes lejanas | Las aves y nubes de la imagen ya están; falta su aire |
| 1:36,0 (respiro de 4 s) | Presente | Ruta y barco de regreso: oleaje, papeles al agua (v3) | El respiro es el lugar del mar |
| 1:43,4 – 2:04,7 (el informe) | **Baja a pedal** en la cita «Empieza el abuso del Perú…» | Pluma | La cita es palabra-texto: la música le cede el centro (Chion, cap. 9) |
| 2:11,5 – 2:20,5 (cola, gato) | **Sale** antes de la cola | Gato: pasos, mordida, masticar, un ronroneo corto al quedar satisfecho | Primer respiro cómico: foley, no música (§8, decisión 4) |

### ESC 2 · Cargos en venta (2:20,5 – 3:36,9)

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| Toda la escena | **Ausente** | Papel, un martillo de remate en 1633 (2:29,5) y otro con Cañete (2:56,7) | El v3: es una escena de mecanismo, de mesa. Ausencia larga para que *premio* pese |
| 3:03,1 – 3:07,0 | — | Cuervo: aterriza, arranca la etiqueta del precio (papel), despega | Cae en la pausa y el respiro: tiene aire |
| 3:22,2 – 3:25,0 (*premio*, pausa de 2,5 s) | **Una nota**: la quinta sola del violone (`E5`, final de `ep1-golpe`), que se apaga | Nada más | La palabra del episodio se oye sobre un sonido solo |
| 3:30,9 – 3:36,9 (cola) | Ausente | Entra el ambiente de la plaza de Lima, por debajo | Corte L hacia 1707 |

### ESC 3 · El virrey que llegó endeudado (3:36,9 – 5:03,3)

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| 3:41,1 – 3:56,4 (Lima) | **Entra** `ep1-tension`, presente y contenida | Plaza colonial: murmullo, cascos, una campana lejana | La música vuelve con el primer virrey |
| 4:04,7 – 4:18,5 (Pisco) | `ep1-recorrido`, bloque 1 (violone y arpa): **la chacona se oye por primera vez** | Oleaje de día; crujido de casco al entrar cada barco (4:04,8 · 4:05,8 · 4:06,7); remos de la lancha | El contrabando llega; el tema del sistema se planta aquí y vuelve en la ESC 5 |
| 4:15,3 (gato *thug*, 2,4 s) | **Suspensión**: la música se corta en seco | Cadena de oro que cae sobre el cuello, un destello metálico corto | Un gag sostenido por el silencio de la música; si la música avisa el chiste, lo delata (Davis, BF36) |
| 4:18,5 – 4:39,7 (Madrid) | Vuelve `ep1-tension` | Sala de piedra; la pila de barras de plata que se asienta (4:26,1), baja, bajo la voz | Los cien millones tienen que pesar |
| 4:39,7 – 4:53,7 (respiro de 14 s) | **Protagonista**: una variación de la chacona | Ninguno | Es el respiro más largo del episodio: la música cuenta el tablero sin la voz |
| 4:58,7 (tarjeta «Lo grueso se sacaba más abajo») | Cae al pedal | — | La frase se lee sobre poco |
| 5:01,3 – 5:03,3 (cola) | Se apaga | Entra el viento del pueblo andino | Corte L |

### ESC 4 · Lo que se sacaba desde abajo (5:03,3 – 6:37,9)

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| 5:03,3 – 5:28,0 (tributo) | `ep1-respiro`, el arpa sola, presente | Pueblo andino: viento con ráfagas sincronizadas con las briznas (entra en 5:09,4), aves | El v3: la música baja; el arpa sola es un hilo |
| 5:28,5 – 5:39,2 (reparto) | Arpa | Patio del obraje: cascos de mula; lluvia de monedas de plata (5:33,1) | Las monedas ya suenan; falta la mula |
| 5:44,8 (respiro, «…mil quinientos sesenta») | El arpa se despide en este respiro | — | Sale antes de la mita, nunca dentro |
| 5:46,8 – 5:58,7 (mita) | **Ausente** | Mina: aire de galería, goteo. Piedras bajas bajo la voz (5:48,8 · 5:50,8 · 5:55,0). **Primer crujido de la roca** en 5:50 | El v3: «en la mita, solo el goteo de la mina» |
| 5:56,9 (la lámpara se apaga) | Ausente | Cuarta caída, más cerca; la llama se ahoga (un soplo corto); **después, retirar el goteo** durante 2 s | Suspensión (Chion, cap. 6): se retira un sonido establecido y su ausencia pesa más que si nunca hubiera estado. No es el silencio del episodio: queda el tono de sala |
| 6:00 – 6:16 (Guamán Poma) | El arpa vuelve, muy baja | Papel | Del dato de muerte a la denuncia |
| 6:16,2 – 6:25,8 (juicio de residencia) | Arpa | Sala: murmullo; los fajos que caen sobre la mesa | Soborno al juez |
| 6:27 – 6:37,9 («Entonces, el ciclo tenía tres pasos» y cola) | El arpa cierra en su acorde y **termina antes del corte** | — | Igual que en s00 → s01: el salto de tono hacia s05 necesita un final que se oiga como final |

### ESC 5 · La mina del rey (6:37,9 – 9:05,3): la secuencia protagonista

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| 6:37,9 – 6:42,9 | Ausente | Boca de mina: viento de puna | La toma abre 3 st más abajo: arranque limpio |
| 6:42,9 (respiro de 4,5 s) | **Protagonista**: entra `ep1-recorrido` completa | Viento | El camino del mercurio es la secuencia propia del episodio; su tema entra con la boca de la mina |
| 6:47 – 7:08 | Presente bajo la voz (violone y arpa) | Almacén: quintales de azogue que se apoyan | — |
| 6:59,9 – 7:11,2 (ingenio) | Presente | Molienda (muela de piedra, mula); **el mercurio**: un tintineo líquido y pesado al mezclarse | El v3 pedía este sonido para el mercurio |
| 7:08,7 (respiro de 2,5 s) | Protagonista, una variación | — | — |
| 7:12,0 – 7:33,6 (horno) | Presente | Fuego del horno: el rugido entra con la llama (7:14,4) y se queda de cama; siseo del vapor (7:17,3 – 7:27,8) | La luz que vibra necesita su crepitar |
| 7:20,9 (respiro de 3 s) | Protagonista | Fuego | La piña: el resultado del camino |
| 7:34,4 – 7:58,2 (fundición) | Presente | Fuego de fundición, más grave | — |
| 7:51,4 (respiro de 2,5 s) | Protagonista, breve | **Punzón y martillo sobre la barra** (el sello del quinto), con eco de taller | Punto de sincronización fuerte, preparado por todo el recorrido: la barra legal |
| ≈ 8:00 («Ahí entraba el fraude») | La chacona se corta; **entra `ep1-tension`** desde «vendían mercurio por su cuenta» | — | El v3: tensión desde el desvío. La rama que se desvía es el corte de la música |
| 8:09,9 – 8:17,7 (de noche) | Tensión | Fuego clandestino, más cerca y más chico | Mismo fuego, otro lugar: el fraude es una copia a escondidas |
| 8:18,4 – 8:27,9 (playa de noche) | Tensión, muy baja | Olas pequeñas; remos lentos de la lancha (8:20,1); cuervo: aterriza, pico abierto (8:23,9), despega | El respiro de 5 s es del mar |
| 8:35,5 (respiro de 3 s, «el rey perdía dos veces») | **Baja al pedal** | Cuervo deja la moneda en la casilla del quinto (un tintineo chico); pasos del gato | Gesto tierno: la música no lo comenta |
| 8:41,1 – 8:51,5 (la roca) | **Ausente** | Mina; piedritas bajo la voz; **segundo crujido de la roca**, más largo | El presagio del derrumbe |
| 8:52 – 9:05,3 («Entonces…» y cola) | El pedal de `ep1-tension` vuelve y **sigue de largo** por el corte (corte L) | — | s06 empieza con «Por eso»: es continuación, y la música continua tapa el salto de −2,2 st |

### ESC 6 · Ulloa contra la red (9:05,3 – 11:15,7): el clímax

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| 9:05,3 – ≈9:28 | `ep1-tension` sigue, presente | Llaves y reja de los veedores presos | — |
| ≈9:28 (el juez suelta a los presos, «la reja de Mesía» del v3) | **Entra `ep1-golpe`** y empieza a acumular peso | Reja que se abre | El v3: la música en tensión desde la reja de Mesía |
| «lo acusaron de los mismos delitos» | El primer golpe del tambor cae con la acusación | — | Punto de sincronización: la acusación, no el gesto |
| 10:09,2 (respiro de 5 s, «para su bolsillo») | Golpe, sube | — | — |
| 10:24,9 – 10:34,0 (la cita de Quiroz en pantalla) | **Pico** de `ep1-golpe`, bajo la voz a −18 dB de ella | Nada | Para que el silencio se sienta, la música tiene que estar claramente presente justo antes (Chion: retirar un sonido establecido) |
| 10:34,0 – 10:37,2 («y perdió») | **Silencio**: corte en seco del pico | Ni mesa ni mundo | El único silencio del episodio. Hoy se mide, pero lo que se corta casi no se oía (−44 dBFS bajo la voz) |
| ≈10:39 («una última carta») | `ep1-respiro`, primer bloque, muy bajo | Pluma | El v3 |
| 10:55,7 – 11:15,7 (cola de 20 s, Alasta) | El arpa sostiene 4 s y **sale** | La mesa: el acta de Ulloa se sella (un solo golpe seco) y después tono de sala | La locura de Alasta no se comenta con música |

### ESC 7 · La rebelión y la reforma (11:15,7 – 12:44,0)

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| 11:15,7 – ≈11:30 (Areche) | Ausente | Papel, la copia del informe | El salto de +2,6 st está bien: es otra época y la ausencia lo marca |
| ≈11:30 («estalló una gran rebelión») | **Entra `ep1-rebelion`**, tambor y violone, y sube | — | El segundo pico del episodio |
| 11:38,1 – 11:57,6 (Cuzco) | Sube por capas | Viento, aves, un murmullo lejano de gente | — |
| 12:00,1 (respiro de 3 s, después de «Fue apresado y ejecutado») | **Protagonista, pero como derrumbe**: el tutti se corta y quedan el tambor y el bajo solos | — | Diagnóstico (Davis, paso 1): no es un triunfo, es la vía legal que terminó en una ejecución. El bloque final de la pista («collapsing back to the lone drum and bass») dice eso |
| 12:09,7 – 12:31,6 (lo abolido) | El último bloque, bajo | Viento de puna; las dos equis (12:12,0 · 12:12,7) como tachones de lápiz rojo, no como golpes | El rojo es el corrector (§1.3): su sonido también |
| 12:38,1 – 12:44,0 (cola) | Sale | — | — |

### ESC 8 · Residencias que no castigaban (12:44,0 – 14:51,5)

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| Casi toda la escena | **Ausente** | La mesa: papel, chinches y **sellos que suenan siempre igual**, secos, sin eco | El v3: «casi sin música». La anempatía de la máquina |
| `SIN PENA REGISTRADA` de Amat | Ausente | El sello más seco del episodio | El v3: es el que contesta la pregunta |
| 13:34,5 – 13:54 (respiro de 19,5 s, mascota 8) | Una nota grave sostenida del violone, seria, mientras el gato estira las patas | Pasos, roce de las patas sobre el papel; el ala del cuervo | La seriedad sostiene el absurdo (Davis, H18) |
| 14:12,7 (respiro de 2 s, los tres empleados presos) | Ausente | Una reja | — |
| 14:17,6 – 14:23 (derrumbe de 1786) | Ausente | **Tercer crujido de la roca** (14:18,8, cuando cede), roce de tierra (14:19,2), **un solo retumbo sordo y lejano** (14:20,4, en el respiro) y después piedritas y el goteo de la ESC 4 | El v3, palabra por palabra. Sin golpe de efecto |
| 14:37,5 – 14:43,9 (la cita final, pausa de 2,5 s) | **Una nota grave** del violone (de `ep1-cierre`), que se apaga en la pausa | — | El v3 |
| 14:43,9 – 14:51,5 (cola, corcho completo) | La música vuelve muy baja y **pasa el corte** | — | Tapa el hueco de 0,5 s en 14:50,9 |

### ESC 9 · La cuenta de la colonia (14:51,5 – 16:00,9)

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| Toda la escena | `ep1-respiro`, **presente** | La ficha a máquina; un `tic` por barra que crece (v3; hoy la escena no tiene ningún efecto) | Remanso: la cuenta se entiende mejor sin tensión |
| La cifra («entre tres y seis de cada diez pesos») | Sin cambio | Nada | El v3: la cifra la dice la voz |
| «diez mil trabajadores» | — | Las siluetas entran con un roce de papel cada una, muy bajo | — |
| 15:55,3 – 16:00,9 (cola) | Termina el bloque y empalma con `ep1-cierre` | — | — |

### ESC 10 · Lo que hereda la república (16:00,9 – 18:16,1)

| Tiempo | Música | Mundo y efectos | Por qué |
|---|---|---|---|
| 16:00,9 – ≈17:29 | `ep1-cierre`, presente: la chacona cansada | Papel; el cuervo con la banda (17:10,7 – 17:16,3): aleteo, un roce de tela | El sistema sigue; el tema vuelve sin arpegios |
| ≈17:29 («Para ese año…») | **Se apaga** y deja un **pedal de la**, muy bajo | — | El v3 apagaba la música aquí. El pedal de la es la dominante del re menor del tema: queda la pregunta abierta |
| 17:17,9 – 17:31,2 (Londres) | Pedal | Imprenta de mano: la platina, el papel | — |
| 17:48,6 – 17:57,5 (la playa de 1825) | Pedal | Olas de noche; remos; el casco del buque británico | Rarefacción: casi solo el mar antes del final |
| 17:57,5 (negro) | — | El mar se va en 1,5 s | — |
| 17:59,6 | **Entra el tema del canal** con el gato que cruza | Pasos del gato; aleteo del cuervo (18:00,8) | El tema resuelve el pedal de la: llega como respuesta |
| 18:04,1 – 18:16,1 (`PRÓXIMO EPISODIO`) | El tema, protagonista, hasta el final | — | Hoy esta parte está muda |

## 5. Lista 1 · Qué pedir a Higgsfield

**Qué ofrece Higgsfield para sonido** (consultado hoy con su conector): un **catálogo de efectos** (Epidemic Sound: grabaciones
reales que se buscan, se escuchan y se bajan) y un modelo para **generar** efectos a partir de un texto (Mirelo SFX,
`mirelo_text_to_audio`, con duración en segundos). Hice doce búsquedas de prueba en el catálogo, sin bajar ni generar nada;
los títulos y los identificadores que cito son candidatos para escuchar, no elecciones.

**Criterio catálogo o generar.** Primero el catálogo: son grabaciones reales, y CLAUDE.md §6 prefiere el sonido grabado y
llama provisionales a los sintetizados (por eso LECCIONES_ANIMATIC 20 sacó los ambientes: sonaban a estática). Se genera
solo cuando el catálogo trae una versión moderna (una plaza con turistas para la Lima de 1707) o cuando el sonido no existe
grabado (el mercurio). Lo que Gerson grabe en el altiplano (viento de Sillustani, una plaza de Juli sin tráfico) gana a los dos.

**Antes de bajar.** Verificar la licencia de uso comercial de los efectos de Epidemic Sound dentro de Higgsfield y el costo
en créditos por descarga `[VERIFICAR]`. Cada archivo se anota en `fuentes.md` (proveedor, identificador, fecha, licencia).
Los ambientes se recortan en bucles sin costura y se normalizan a −30 LUFS (CLAUDE.md §6).

### A. Ambientes (camas en bucle, de 60 s o más)

| # | Ambiente | Dónde (escena y tiempo) | Acción de imagen a la que se ata | Catálogo o generar |
|---|---|---|---|---|
| 1 | **Viento de puna**, frío, con ráfagas variadas, sin pájaros | s00 0:00 – 0:34 (mapa y villa); s04 5:09 – 5:28 (pueblo); s05 6:37 – 6:47 (boca de mina); s07 12:09 – 12:31 (pueblo de la puna) | En s04, una ráfaga en 5:09,4, cuando entran las briznas del viento | Catálogo: «Wind, Gust, Cold, Mountain Wind, Gusts, Varied Intensity 01» (`epidemic_sound:91fbcd64-4619-46e9-a65b-b7a9cb4c1ce1`) o «…Deep Gusts, Mountain» (`a64fde52-81c0-49a2-97ca-5ea8ff008240`). Ideal: grabación propia de la puna |
| 2 | **Cielo de altura con aves grandes lejanas** (dos o tres llamados en un minuto, nada tropical) | s01 1:22 – 1:35 (Quito 1735); s07 11:38 – 11:57 (Cuzco 1780) | Las aves de la capa `aves` | Catálogo (buscar «high altitude wind, distant hawk calls») |
| 3 | **Plaza colonial de Lima, 1707**: murmullo, cascos sobre piedra, una campana lejana, sin motores ni turistas | s03 3:41 – 3:56 | La plaza y las aves | **Generar** (Mirelo, 30 s): el catálogo trae plazas modernas (Madrid con cafés, mercados con glockenspiel) |
| 4 | **Costa de Pisco de día**: oleaje mediano, viento, gaviotas escasas | s03 4:04 – 4:18 | Los tres barcos y la lancha | Catálogo: «Water, Surf, Beach, Ocean, Waves, Sand, Wind» (`5597940f-17d1-4dec-b15d-8c7a0da65ac0`) |
| 5 | **Playa de noche**: olas chicas que lamen la arena, calma | s05 8:18 – 8:28; s10 17:48 – 17:57 | El reflejo de la luna y la lancha | Catálogo: «Small Waves Lap On Beach, Close» (`446e6078-1fac-4a16-a77c-a61e06a7c17e`) |
| 6 | **Interior de mina**: goteo, aire de galería, eco corto | s04 5:46 – 5:59 (mita); s05 8:41 – 8:51 (la roca); s08 14:20 – 14:25 (después del derrumbe) | La lámpara, el polvo | Catálogo: «Ambience, Underground, Cave, Water Drips, Wind Outside» (`ce0ebdb0-ef93-4d64-a105-8277ff26bd19`) |
| 7 | **Horno de desazogar**: fuego grande, rumor grave, crepitar | s05 7:12 – 7:34 (y la misma cama, más grave, en la fundición 7:34 – 7:58) | El fuego que «aparece» en 7:14,4 | Catálogo: «Fire, Crackle, Fireplace, Stove, Flame, Burn, Sizzle, Low Rumble» (`aa6732c3-0991-412a-82ac-bf9a022d8af0`) |
| 8 | **Fuego clandestino**: más chico y cercano, más chispas | s05 8:10 – 8:18 | El fuego de la noche | Catálogo: «Fire, Burning, Campfire, Close, Crackle, Roar, Moderate Size 01» (`550085ad-cf34-4ce6-84a8-d8859b4b2f19`) |
| 9 | **Ingenio de amalgamación**: muela de piedra que gira, pisadas lentas de mula | s05 7:00 – 7:11 | La lámina del ingenio | Catálogo primero («stone mill grinding, mule»); si no hay, generar 20 s |
| 10 | **Sala del Consejo de Indias**: sala de piedra grande, tono de sala, papeles lejanos | s03 4:21 – 4:33 | La sala de Madrid | Catálogo («large stone hall room tone, old») o generar |
| 11 | **Patio del obraje**: cascos de mula, un rebuzno, roce de fardos | s04 5:28 – 5:39 | La mula del reparto | Catálogo |
| 12 | **Imprenta de mano en Londres, 1826**: platina de madera, papel, calle con carruajes lejana | s10 17:18 – 17:31 | La imprenta | Catálogo («hand printing press wooden») o generar |
| 13 | **Tono de sala de la mesa**: un archivo viejo en silencio, casi nada | Todo el corcho, a −45 LUFS | Ninguna: es lo que queda cuando la música calla | Catálogo («quiet old library room tone») |

### B. Efectos puntuales (síncresis)

| # | Qué suena | Cuándo | Duración | A qué se ata | Catálogo o generar |
|---|---|---|---|---|---|
| 14 | Crujido de casco de madera y velamen, uno por barco | s03 4:04,8 · 4:05,8 · 4:06,7 | 1,5 s cada uno | La entrada de cada barco | Catálogo: «Boats, Interior, Sailboat, Wood, Cabin, Sailing, Hull» (`651e60f8-8a0c-441c-ba98-4afb2ae54c45`), recortado |
| 15 | Remos en el agua, lentos, y madera | s03 4:06,0 – 4:09,4; s05 8:20,1 – 8:23,7; s10 17:48,3 y 17:53,9 | 3 a 4 s | Las lanchas | Catálogo («rowing boat oars slow calm water») |
| 16 | Pila de barras de plata que se asienta (metal macizo, sin campana) | s03 4:26,1 | 4 s | El muro de barras | Generar (Mirelo, 4 s) |
| 17 | Lluvia de monedas de plata sobre madera (reemplaza `monedas` en el reparto) | s04 5:33,1 | 5 s | Las 110 monedas | Catálogo: «Objects, Coin, Large Coin Bag Shaking» (`acc4e519-6263-41cf-a087-4e4777b7946f`) y caídas de monedas |
| 18 | Piedritas que caen en una galería | s04 5:48,8 · 5:50,8 · 5:55,0 · 5:56,9; s05 8:46,3 · 8:49,1 | 1 a 2 s cada una | Las rachas de la capa `caida` | Catálogo: «Stones Falling Into A Mine Hole, Real De Catorce, Mexico» (`9c6b0192-aa41-40ab-b06e-13117157b037`) y «Trickle, Small Pebbles» (`ce05f4b5-2af6-42d2-99c2-7ed4bbd2f1cb`) |
| 19 | **El crujido de la roca** bajo carga (el motivo, §3): tres tomas de la misma familia, de corto a largo | s04 ≈5:50 (1,5 s); s05 ≈8:47 (3 s); s08 14:18,8 (4 s) | 1,5 / 3 / 4 s | La mita, la roca, el derrumbe | Generar (Mirelo): «deep groan of a stone pillar under load inside a mine, creak of rock, no impact»; las tres con el mismo texto y la duración distinta |
| 20 | Llama que se ahoga (un soplo corto y el chisporroteo que muere) | s04 5:56,9 | 1,2 s | La lámpara que se apaga | Catálogo («candle flame snuffed») |
| 21 | Retumbo sordo y lejano de un derrumbe subterráneo, sin trueno | s08 14:20,4 | 4 s | El escombro | Generar (Mirelo): «distant muffled underground collapse, low rumble, earth settling, no thunder» (el catálogo devolvió truenos) |
| 22 | Roce de tierra y polvo que cae | s08 14:19,2 | 2 s | El polvo | Catálogo («dirt sliding, dust debris») |
| 23 | El mercurio: gotas de metal líquido pesado que ruedan y se juntan sobre piedra | s05 ≈7:05 (paso 2, «se mezcla con mercurio») | 2 s | Las gotas de mercurio | Generar (Mirelo): «heavy liquid metal droplets rolling and merging on stone, small dense metallic patter» |
| 24 | Siseo de vapor bajo una campana de barro | s05 7:17,3 – 7:27,8 | 10 s | El vapor del mercurio | Generar (Mirelo, 10 s) o catálogo («steam hiss soft») |
| 25 | La llama que prende (un golpe de aire grave) | s05 7:14,4 | 0,8 s | El fuego que aparece | Catálogo («fire ignition whoosh low») |
| 26 | Punzón y martillo sobre una barra de plata, con eco de taller | s05 7:51,4 (en el respiro) | 1,5 s | La barra marcada | Catálogo («metal stamp hammer punch on metal bar») |
| 27 | Reja de hierro que se cierra y otra que se abre | s06 ≈9:06 (veedores presos) y ≈9:28 (el juez los suelta); s08 14:12,7 | 1,5 s | Los presos | Catálogo («iron cell door close, old») |
| 28 | Tachón de lápiz grueso sobre papel (para las equis rojas, en vez de `golpe`) | s07 12:12,0 · 12:12,7 | 0,6 s | Las dos equis | Catálogo («marker cross out scribble on paper») |
| 29 | Martillo de remate de madera | s02 ≈2:29,5 (1633) y ≈2:56,7 (Cañete) | 0,8 s | El remate y el cargo de virrey | Catálogo («auction gavel wood») |
| 30 | Cadena de oro que cae sobre un cuello y un destello metálico corto | s03 4:15,3 | 1 s | El gato *thug* | Catálogo («gold chain jingle drop») |
| 31 | Fajos que caen sobre una mesa de madera | s04 ≈6:20 | 0,5 s cada uno | Los fajos del juicio | Catálogo («paper money stack drop on table») |
| 32 | Casco grande de madera que avanza en el agua | s10 17:51,9 – 17:58 | 4 s | El buque británico | Catálogo (el mismo de 14, más grave) |

**Variantes del expediente** (la gramática de la serie, para que no suene a máquina):

| # | Qué | Cuántas | Para qué | Catálogo o generar |
|---|---|---|---|---|
| 33 | Hoja de papel grueso de época, que se apoya o se da vuelta | 6 | Reemplaza las 44 `hoja` iguales; el motor elige una al azar con semilla y varía ±2 dB | Catálogo: «Paper, Handle, Thick, Turn Page» (`3e3e1af7-6d5b-4f09-a227-97575f34af7a`) y su familia |
| 34 | Chinche que se clava en corcho (el `tic` de las piezas) | 5 | Los `tic` de las piezas | Catálogo («push pin into cork board») |
| 35 | Clic seco de madera, chico, para el cursor del riel | 4, con alturas distintas | Las ráfagas de ocho `tic` del riel | Catálogo («wooden click small dry») |
| 36 | Pluma que raya papel (la flecha que se dibuja) | 4, de 0,6 a 1,2 s | Las 16 `pluma` | Catálogo («quill pen writing scratch») |
| 37 | Sello sobre papel grueso | 4; **uno de ellos más seco y sin cola** | El sello anempático de la ESC 8 y el de Amat | Catálogo («rubber stamp on paper») |

### C. Las mascotas (foley; la música va aparte, §7)

| # | Qué | Cuándo | Catálogo o generar |
|---|---|---|---|
| 38 | **Cuervo**: aleteo de llegada y de salida (1 a 2 s) | s00 0:49,4 / 0:51,9; s02 3:03,1 / 3:05,7; s05 8:20,6 / 8:26,4 y 8:34,9 / 8:37,5; s08 13:29,4; s10 17:10,7 / 17:15,8 y 18:00,8 | Catálogo: «Wings, Bird, Ravens, Flapping, Fly By 01» (`3a1ffa34-498d-45f9-894a-9de375ef6c9b`) |
| 39 | Cuervo: patas que se posan en madera o papel; pico que golpea una moneda (un tic metálico chico) | Las llegadas de 38; s00 0:51,2; s05 8:36,0 | Catálogo («bird claws landing on wood», «coin tap») |
| 40 | Cuervo: **un** graznido corto y vivo (no amenazante), una sola vez en el episodio | s05 8:23,9 (pico abierto, cuando llega tarde) | Catálogo («single short raven call, close») |
| 41 | **Gato**: pasos suaves de patas sobre madera | s00 1:06,4; s01 2:13,1; s05 8:34,8; s08 13:28,0; s10 17:59,6 | Catálogo: «Foley Stage, Small Cat Paws Softly Walking Indoors 01» (`df47ee19-7e00-43ae-b2c0-bc74c26cf9d2`) |
| 42 | Gato: mordida y masticar un pescado, con un ronroneo corto al final | s01 2:14,9 – 2:18,5 | Catálogo («cat eating crunchy», «cat purr short») |
| 43 | Gato: roce de las patas al sentarse o estirarse sobre papel | s00 1:08,5; s08 13:30,4 y 13:51,1 | Catálogo |
| 44 | Roce de tela (la banda del oficial que se pone el cuervo) | s10 17:12,4 | Catálogo («fabric sash rustle») |

**Otros recursos de audio.** En Higgsfield no hace falta nada más: la música es de Suno por regla (REGLAS_SUNO; Higgsfield
ofrece modelos de Suno, pero la regla es que Gerson genera en Suno con los prompts de §7, y no conviene mezclar dos
caminos), y la voz es la de ElevenLabs. Lo único de voz que sí pido está en §6 (tomas nuevas de s05 y, si Gerson quiere,
de s01).

## 6. Lista 2 · Qué cambios pide el guion por razones de sonido

Propuestas; ninguna está aplicada. Las de pausa no piden voz nueva: son respiros de montaje cortados en pausas que la toma
ya tiene (`voz_respiros`), como los del A3. Las de texto piden toma nueva.

| # | Escena y tiempo | Problema | Cambio propuesto | ¿Toma nueva? |
|---|---|---|---|---|
| 1 | s00 → s01 (1:09 – 1:17) | Salto de −3,0 st: la toma de s00 cierra arriba con una enumeración («…qué hizo, a quién perjudicó y qué le pasó») y la de s01 abre abajo | Anunciar la enumeración para que su último miembro caiga: «De cada persona de esta historia vamos a anotar tres cosas: qué hizo, a quién perjudicó y qué le pasó.» Generar tres candidatas y elegir por la altura de su final (la medida de §1), como se hizo con s06. Mientras tanto, el puente de §4: la música de s00 termina antes del corte y s01 abre sin música | Sí, solo la última frase de s00 (o toda la toma, si no se puede cortar) |
| 2 | s04 → s05 (6:32 – 6:43) | Salto de −3,0 st, la misma causa: «…pagar por el cargo, recuperarlo desde abajo y comprar al juez» queda 2 st sobre su toma | Regenerar **s05 sin cambiar el texto**, tres candidatas, y elegir la que arranque más cerca de 126 Hz. Si no alcanza, el mismo cambio que en 1: «Entonces, el ciclo tenía tres pasos: pagar por el cargo, recuperarlo desde abajo y, al final, comprar al juez.» | Sí (s05; quizá la última frase de s04) |
| 3 | s05 → s06 (9:00 – 9:06) | −2,2 st con mi método (−0,8 con el de `tomas_v5.md`); Gerson ya marcó este empalme una vez | Sin cambio de texto: la música sigue de largo por el corte (§4). Si Gerson lo sigue oyendo, comparar el método antes de regenerar | No |
| 4 | s00, 0:51 | La moneda del cuervo cae sobre «doscientos», la mitad de la yuxtaposición 30 000 contra 200 | Sin cambio de texto: mover el efecto de la moneda a la pausa de 1,5 s que sigue a «doscientos» y dejar al cuervo mudo mientras la voz dice la cifra | No |
| 5 | s00, voz en 89 % de la escena | Falta aire antes de abrir el expediente | Respiro de montaje de 1,5 s después de «…ni las del mercurio.» (la toma ya tiene ahí 1 s de pausa): el viento y la mesa vacía | No |
| 6 | s02, 3:22 (*premio*) | La pausa de 2,5 s existe; lo que sobra es la música continua | Sin cambio de texto. Spotting de §4: una sola nota | No |
| 7 | s04, 5:46 – 5:59 (mita) | Tres de las cuatro caídas de piedras quedan bajo la voz | Alargar a 3 s la pausa de 2 s después de «…los derrumbes mataban a muchos indios.» (respiro de montaje de +1 s), para que la cuarta caída, la lámpara y la suspensión del goteo tengan aire. Las tres primeras caídas se quedan bajo la voz, bajas | No |
| 8 | s05, 8:46 – 8:51 (la roca) | Las dos rachas caen bajo la frase | Respiro de montaje de 1,5 s en la coma de «Algunos sacaban mineral de la misma roca que sostenía la mina, [aquí] y tapaban el hueco con desmonte» (hay que medir si la toma deja ahí al menos 0,3 s de pausa; si no, ponerlo después de «desmonte», que ya tiene 1,5 s) y mover la segunda racha y el crujido a ese aire | No |
| 9 | s06, 10:24 – 10:34 (la cita y «y perdió») | El silencio se corta sobre una música que casi no se oía | Sin cambio de texto. La música al pico bajo la cita (§4). Dejar la `[PAUSA 0,6s]` antes de «y perdió»: es el último aire con música | No |
| 10 | s07, 12:00 (después de «Fue apresado y ejecutado») | La pausa de 2 s (más el respiro de 3 s) es el único lugar protagonista de la rebelión | Sin cambio: el respiro de 3 s ya existe. Pide que la música esté escrita para caer ahí (§7), no que suba por el ducking | No |
| 11 | s07, voz en 90 % de la escena | Los cuatro pedidos de Túpac Amaru llegan sin aire | Respiro de montaje de 1,5 s después de «Pedía abolir el corregidor, el reparto, el tributo y la mita.» (la toma tiene 0,8 s): los cuatro recortes se ven con el tambor | No |
| 12 | s08, 14:19 – 14:21 (derrumbe) | El escombro tiene 1,5 s de respiro; el retumbo y el goteo necesitan más | Alargar el respiro después de «…se vino abajo.» de 1,5 a 3 s | No |
| 13 | s09, voz en 92 %, sin respiros | La cuenta corre de punta a punta | Respiro de montaje de 2 s después de «Y advierte que su cálculo del costo es provisional y conservador.» (la toma tiene 1,5 s), para que las barras crezcan con su `tic` antes de la cifra | No |
| 14 | s10, 17:59 – 18:16 | El tema del canal tiene que entrar con el negro, no antes | Sin cambio de texto. En el constructor, anclar el tema a «Próximo episodio» buscándolo **por texto**, no por número de frase (la v5 corrió el índice de 12 a 15) | No |
| 15 | s10, ≈17:29 («Para ese año, el Perú ya se había prestado dinero en Londres…») | El v3 apagaba aquí la música; con el pedal de la (§4), la frase queda en un aire más quieto | Sin cambio de texto | No |

**Repeticiones.** No encontré frases que se repitan en el audio después de la v5 (la cifra de s09 ya se dice una vez). La
repetición que queda es sonora: los «Entonces» de cierre de cada escena llevan casi todos una pausa de 2 s, y con música
continua cada uno termina en la misma subida. Con el spotting de §4 cada «Entonces» cae sobre un estado distinto.

## 7. Lista 3 · Qué canciones de Suno hacen falta

### 7.1 Qué se conserva y qué sale

- **Sale toda la música provisional** de la versión final: once pistas de cinco piezas, sintetizadas (000, 003) o del
  Prólogo (001), todas en re menor. Sirvió de temp; para el animatic que viene puede quedarse **si se monta con el spotting
  de §4** (ventanas de entrada y salida), no continua.
- **Se conserva** el tema del canal provisional (`001/musica/s07-tema.mp3`) hasta que exista `tema-canal.wav`, pero anclado
  al negro final (§6, 14).
- **Se generan las seis pistas del Ep. 1 que ya tienen prompt** en `historia/musica/prompts-suno-ep1-a-ep4.md` §3 y el tema
  del canal (§2 de ese documento). Revisé los siete prompts contra la v5 y las mantengo **sin cambios**: cumplen
  REGLAS_SUNO, están escritas para no pelear con la voz (pedales, arpa grave, 58 a 72 BPM) y tienen la teoría que este
  episodio necesita (mi frigio, chacona, cierre en la mayor). Abajo va solo la función de cada una en el plan de §4.
- **Se pide una pista nueva**, `serie-mascotas.wav`, porque ninguna de la biblioteca tiene el estado que piden el gato y el
  cuervo (REGLAS_SUNO, regla 16: hay que decir por qué).

### 7.2 Las seis del Ep. 1 y el tema (prompts ya escritos)

| Pista | Función dramática | Escenas y estados (§4) | Dura | Tempo | Instrumentación |
|---|---|---|---|---|---|
| `ep1-tension.wav` | La sospecha que nadie dice: el pedal de mi frigio | s00 desde la pregunta (entra); s01; s03 (Lima, Madrid); s05 desde el fraude; s06 hasta la reja. Presente; en s00, entrada | 2:25 | 66 BPM | Violone, woodblock, viola da gamba, arpa barroca, frame drum |
| `ep1-respiro.wav` | Un respiro que aclara sin alegrar (la dórico) | s04 (arpa sola, presente, y ausente en la mita); s06 después del silencio (muy baja); s09 (presente) | 2:15 | 72 BPM | Arpa barroca, cello barroco, viola da gamba, frame drum |
| `ep1-recorrido.wav` | **El tema del episodio**: la chacona, el sistema que se repite; el arpa es el mercurio | s03 Pisco (primera aparición) y respiro de 14 s (protagonista); s05 (protagonista en los respiros, presente bajo la voz) | 2:20 | 66 BPM, 3/4 | Violone, arpa barroca, viola da gamba, frame drum, cuerdas barrocas |
| `ep1-golpe.wav` | El veredicto: la acusación cae como un mazo | s06 desde la reja hasta «y perdió» (pico cortado en seco); s02, la nota sola de *premio* | 2:25 | 60 BPM | Violone, frame drum, viola da gamba, cuerdas en trémolo, arpa grave |
| `ep1-rebelion.wav` | La rebelión y su derrumbe | s07: sube con la rebelión; en el respiro de «ejecutado», el bloque final (tambor y bajo solos) | 2:25 | 92 BPM, 6/8 | Frame drum, violone, cuerdas barrocas, viola da gamba, woodblock, arpa |
| `ep1-cierre.wav` | El sistema que sigue, cansado; entrega al tema | s10 hasta «Para ese año» (presente) y su pedal de la; s08, la nota grave de la cita | 2:30 | 58 BPM | Arpa, viola da gamba, cello, violone, cuerdas |
| `tema-canal.wav` | La llegada: quena sobre bombo y charango | s10, desde el negro (17:59,6) hasta el final (protagonista) | 1:15 | 76 BPM | Quena, charango, bombo legüero, guitarra de nylon |

Un pedido de montaje, no de prompt: de `ep1-tension` y `ep1-recorrido` conviene bajar los **stems** (lo sugiere el propio
documento de prompts), porque el plan de §4 usa capas sueltas (el violone solo, el arpa sola).

### 7.3 La pista nueva: `serie-mascotas.wav`

**Por qué.** El gato y el cuervo son de toda la serie, tienen un arco en tres escalones (§17.6 de la dirección) y hoy no
tienen sonido propio. Ninguna pista de la biblioteca sirve: las del Ep. 1 son tensión, respiro, recorrido, golpe, rebelión y
cierre, y usar cualquiera en un gag le daría un significado que no tiene. Davis advierte que la música que anuncia «esto es
gracioso» delata el chiste (BF36), así que esta pista **no es música cómica**: es un motivo pícaro, seco y corto, pensado
para cortarse en fragmentos de 3 a 6 s y usarse dos o tres veces por episodio, nunca bajo una víctima. El foley de §5 C hace
el resto.

**Estados.** Ausente en casi todas las apariciones (solo foley). Presente en el escalón 1, cuando la mascota tiene aire
propio (s01, cola del pescado). Protagonista solo en el escalón 3, en la cola final (s10), donde su versión completa y
solemne de broma se funde con la entrada del tema del canal. En la sorpresa del gato y en el *thug* de s03 **no suena**: la
suspensión hace el gag.

**Función, duración y tempo.** Un leitmotiv de la serie, en tres bloques separables: pícaro (pizzicato y woodblock),
impresionado (el mismo motivo suspendido en el arpa), exageración (todos, con un aire solemne de broma, y vuelta al
pizzicato). Unos 1:10 a 104 BPM. Instrumentos de la familia de la serie, sin quena, charango ni pentatónica andina (la
reserva del tema).

**LYRICS**

```
[Pizzicato Cello] [Woodblock]
[Am] [Am/G] [Fmaj7] [E7sus4]

[Pizzicato Cello] [Woodblock] [Baroque Harp]
[Am] [Am/G] [Fmaj7] [E7sus4]
[Dm7] [G6] [Cmaj7] [E7sus4]

[Baroque Harp] [Viola da Gamba]
[Fmaj7] [Fmaj7] [E7sus4] [E7sus4]

[Pizzicato Cello] [Woodblock] [Baroque Harp] [Viola da Gamba] [Violone] [Frame Drum]
[Am] [G6] [Fmaj7] [E7]
[Dm9] [G6] [Cmaj7] [E7b9]
[Am] [G6] [Fmaj7] [E7]

[Pizzicato Cello] [Woodblock]
[Am] [Am/G] [Fmaj7] [Asus4]
```

**STYLE**

```
Playful colonial baroque miniature, dry pizzicato cello tiptoeing a sly staccato motif, crisp woodblock ticking on the off-beats like a pickpocket's footsteps, baroque harp answering in light plucked harmonics, viola da gamba holding a long mock-serious note, bowed violone and frame drum joining for a pompous mock-solemn full statement; instrumental, small dry wooden room, close and intimate, clear separation, narrow stereo; steady 104 BPM, a sneaky tiptoe that pauses in suspense, swells once into a pretend-grand statement, then tiptoes away on a single plucked note; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit, no comedic slide whistle, no cartoon sound effects
```

**Teoría.** Está en la menor con la dominante sin resolver (`E7sus4`): el ladronzuelo nunca termina de salirse con la suya.
El bloque del arpa y la gamba se queda en fa, a medio tono del mi, como la duda del que fue descubierto. La versión
completa usa la misma cadencia andaluza de la tensión del Ep. 1 (la, sol, fa, mi), pero en pizzicato: el sistema contado
en miniatura, que es lo que las mascotas son (§4 de la dirección). Termina en `Asus4`, que pide el re del tema del canal.

## 8. Decisiones que le tocan a Gerson

| # | Decisión | Opciones | Mi recomendación |
|---|---|---|---|
| 1 | ¿Música con spotting ya en el próximo animatic, o seguir continua hasta tener Suno? | Continua (hoy) · Spotting con la biblioteca provisional · Esperar a Suno | **Spotting ya, con la biblioteca**: lo que se juzga en el animatic es dónde entra y sale; la alfombra confunde ese juicio |
| 2 | ¿Generar las seis pistas del Ep. 1 y el tema? | Sí · Seguir con la biblioteca | **Sí**: los prompts están listos y la biblioteca está toda en re menor |
| 3 | ¿Ambientes del catálogo de Higgsfield, grabaciones propias o ninguno (LECCIONES 20)? | Catálogo · Grabar · Nada | **Catálogo ahora** (grabaciones reales, no la estática que se descartó), con licencia verificada; reemplazar por grabaciones propias donde las haya |
| 4 | ¿Las mascotas con música propia? | Solo foley · Foley más `serie-mascotas` · Música en cada aparición | **Foley más `serie-mascotas`**, dos o tres veces por episodio; nunca música en cada aparición |
| 5 | Saltos de tono de s00 → s01 y s04 → s05 | Regenerar (créditos de ElevenLabs) · Cambiar la última frase · Solo puentes de sonido · Bajar o subir el tono por programa | **Puentes de sonido ya** (gratis) y **regenerar s05** eligiendo por arranque; el cambio de texto de s00 solo si el puente no alcanza. El cambio de tono por programa, no: degrada la voz |
| 6 | Ducking por frase y rampa en los respiros (código) | Dejar como está · Cambiar | **Cambiar**: la música bajo voz a −20/−22 dB, sostenida por frase, y rampa de 0,5 a 1 s en los respiros |
| 7 | El crujido de la roca como motivo (s04, s05, s08) | Sí · No | **Sí**: es el único presagio sonoro del episodio y no gasta música |
| 8 | Los sellos indiferentes de la ESC 8 | Sí · Sellos variados como en el resto | **Sí**: es la única anempatía y viene del tema del episodio |
| 9 | Arreglos del constructor de música (duración después de quitar silencios; tema anclado por texto; hueco en 14:50,9) | Arreglar · Esperar a Suno | **Arreglar ya**: afectan los dos episodios y la tarjeta final está muda |

## 9. Ep. 2 «Saqueo patriota» (A3)

La misma auditoría, más breve. El A3 es anterior a los fondos vivos y al motor del A6, así que varias cosas del Ep. 1 se
repiten aquí con menos imagen animada.

### 9.1 Medidas [medido]

| Escena | Empieza | Mezcla (LUFS) | Voz (LUFS) | Música bajo voz (dBFS) | Música en pausas (dBFS) | Ducking real (dB) | Tiempo con voz |
|---|---|---|---|---|---|---|---|
| s00 | 0:00,0 | −16,2 | −16,0 | −41,6 | −28,2 | −13,3 | 69 % |
| s01 | 0:43,2 | −15,9 | −15,9 | −42,7 | −33,9 | −8,9 | 76 % |
| s02 | 2:35,6 | −16,0 | −15,9 | −40,5 | −28,2 | −12,4 | 72 % |
| s03 | 4:20,8 | −16,1 | −16,1 | −46,1 | −33,9 | −12,3 | 71 % |
| s04 | 5:47,8 | −16,0 | −15,9 | −41,1 | −31,2 | −9,9 | 72 % |
| s05 | 7:18,5 | −16,2 | −16,0 | −42,7 | −30,2 | −12,5 | 67 % |
| s06 | 8:48,9 | −16,2 | −16,0 | −44,1 | −30,2 | −13,9 | 73 % |
| s07 | 10:36,1 | −15,9 | −15,8 | −45,0 | −34,1 | −10,9 | 69 % |
| s08 | 12:10,0 | −16,0 | −16,0 | −42,4 | −32,2 | −10,2 | 74 % |
| s09 | 13:49,0 | −16,3 | −16,0 | −43,9 | −28,5 | −15,5 | 68 % |

Episodio: −16,0 LUFS, LRA 8,0 LU (el MP4 del A3 midió −16,2 y 7,5). Música: 95 subidas de 8 dB o más, 5,6 por minuto.

### 9.2 Diagnóstico

- **Funciona**: la voz pareja; el silencio de la ESC 3 (5:36,3, 1,4 s por debajo de −55 dBFS); la gramática del expediente.
- **El mismo bombeo** que en el Ep. 1, un poco más denso (5,6 subidas por minuto), y la misma música provisional en re menor.
- **Un hueco que no es decisión** [código + medido]: la pista de s04 dura 80,2 s y la escena 90,6 s. Desde 7:07,5 no hay
  música, y en 7:14,4 la mezcla queda 4 s por debajo de −55 dBFS, sobre la cola de «…el general La Fuente, el mismo que lo
  había depuesto.». Causa: la de §2.3, 11 (`s04-tres-velocidades.mp3` pasa de 53,5 a 41,6 s al quitarle sus silencios).
- **El salto de tono más grande de los dos episodios** [medido]: s01 → s02 (2:35,6), de 133 a 106 Hz, **−3,9 st**. La toma de
  s01 cierra con «En cada caso vamos a anotar quién se llevó qué, y qué le pasó.», la misma enumeración que en el Ep. 1 sube
  al final; s02 abre párrafo abajo. Otros: s02 → s03 −2,2; s08 → s09 −1,9; los demás, menos de 1,5.
- **Efectos**: 196 eventos, de los cuales 129 son `hoja` [código]. Es la repetición más fuerte de los dos episodios.
- **El tema del canal sí entra bien** [código + medido]: está anclado a «Próximo episodio» (frase 29) y la mezcla solo queda muda en el último segundo.
- **Mundos mudos**: el banco de Londres, el Atlántico, la costa de 1820, las haciendas del valle, el Callao, la City, el
  Pacífico de los barcos, la recua de Arequipa, el muelle de noche y las islas guaneras no tienen ambiente [código].
- **Mascotas mudas**: diez apariciones en tres escalones, sin foley.
- **Respiros**: solo s05 y s07 tienen respiros de montaje (doce en total), y tienen el mismo escalón de ganancia que el Ep. 1 (§2.3, punto 2).

### 9.3 Spotting resumido (con las cinco pistas ya escritas del Ep. 2)

| Escena | Estado de la música | Pista (`prompts-suno-ep1-a-ep4.md` §4) | Mundo |
|---|---|---|---|
| s00 Londres, 1822 | Ausente hasta «un millón doscientas mil libras»; entra baja; presente en la pregunta y en los 4 s del gato | `ep2-tension` | Banco: reloj de pared lejano, plumas, sala |
| s01 Una guerra sin caja | Presente; **sale antes del corte** (salto de −3,9 st) | `ep2-tension` | La costa de 1820: oleaje |
| s02 Saqueo patriota | Ausente al abrir (página nueva); presente en el valle; en la palabra del episodio (4:17,1), una sola nota | `ep2-golpe`, la nota final | Haciendas: viento de costa, perros lejanos; el Callao |
| s03 Lo tomado se vuelve deuda | Presente; pico antes del silencio; **silencio** en 5:36; vuelve muy baja | `ep2-golpe` | Callao 1824-1825: cañones muy lejanos y apagados |
| s04 El primer préstamo | Presente, contenida; llega hasta el corte (hoy falta) | `ep2-recorrido` | La City: carruajes, una campana de iglesia inglesa |
| s05 El segundo préstamo | Protagonista en los respiros | `ep2-recorrido` | Londres 1825, patio |
| s06 La plata que se iba por mar | Presente, con el mar debajo; **ausente en el muelle de noche** (sin mascota, el v5 lo pide) | `ep2-respiro` | Pacífico; recua de mulas de Arequipa; muelle: agua contra los pilotes |
| s07 El guano | El pico del episodio | `ep2-golpe` | Islas guaneras: colonia de aves marinas, oleaje contra roca |
| s08 Los adelantos | Presente, baja | `ep2-respiro` | La mesa |
| s09 El arreglo y el balance | `ep2-cierre` hasta la tarjeta; el tema del canal desde el negro | `ep2-cierre` → tema | Londres 1849 |

### 9.4 Lista 1 del Ep. 2 · Higgsfield

Las variantes del expediente (§5, 33 a 37) y el foley de las mascotas (§5, 38 a 44) sirven igual. Además:

| # | Qué | Dónde | Catálogo o generar |
|---|---|---|---|
| E2-1 | Banco londinense de 1822: sala de madera, reloj de péndulo lejano, plumas, pasos sobre tablas | s00 0:03,9 – 0:38,0 | Catálogo («old office interior clock ticking distant, quill») |
| E2-2 | Costa del Perú, 1820: oleaje mediano, viento | s01 0:52,0 – 0:56,0 | Catálogo (el de §5, 4) |
| E2-3 | Valle de la costa central: viento seco, perros lejanos, un gallo, sin motores | s02 3:16,5 – 3:50,8 | Catálogo («rural countryside dry wind distant dogs») |
| E2-4 | El Callao, 1821: puerto con barcos de vela, cadenas, gaviotas | s02 4:07,0 – 4:13,6; s03 4:45,3 – 4:53,1 | Catálogo: «Ambience, Nautical, Docks, Floating, Waves, Wind, Sail Flap…» (`71bc0108-93ea-4815-bde3-38ef4d24bbab`) |
| E2-5 | Cañonazos muy lejanos y apagados (el sitio del Callao, 1824-1825) | s03 4:45 – 4:53, dos o tres, bajos | Catálogo («distant cannon fire muffled») |
| E2-6 | La City de Londres hacia 1822-1825: carruajes sobre adoquín, campana de iglesia, murmullo, sin motores | s04 5:53,3 – 5:57,3; s05 7:58,6 – 8:05,9 | **Generar** (Mirelo, 30 s): el catálogo trae ciudades modernas |
| E2-7 | El Pacífico en alta mar: casco de madera, velamen, oleaje abierto | s06 9:01,2 – 9:15,3 | Catálogo: «Ambience, Nautical, Interior, Sail, Boat, Cabin, Creak…» (`c2bff66b-4500-4ed6-b914-a339602f8f37`) |
| E2-8 | Recua de mulas por un camino de piedra, cencerro | s06 9:46,7 – 9:54,2 | Catálogo («mule train hooves on stone path, bell») |
| E2-9 | Muelle de noche: agua contra los pilotes, madera que cruje, nada más | s06 9:54,2 – 10:01,3 | Catálogo |
| E2-10 | Islas guaneras: colonia de aves marinas (guanayes, piqueros), oleaje contra roca | s07 10:38,2 – 10:54,2 | Catálogo («seabird colony on rocky island, waves») |
| E2-11 | Sacos de guano que caen sobre cubierta de madera (lo proponía ya RUTINA_ELEVENLABS) | s07, cuando la voz habla del contrato | Generar (Mirelo, 2 s) |

### 9.5 Lista 2 del Ep. 2 · Guion

| # | Dónde | Problema | Cambio propuesto | ¿Toma nueva? |
|---|---|---|---|---|
| 1 | s01 → s02 (2:31 – 2:36) | −3,9 st | «En cada caso vamos a anotar tres cosas: quién se llevó qué, y qué le pasó.» no alcanza (son dos miembros); mejor cerrar en afirmación: «En cada caso vamos a anotar quién se llevó qué. Y después, qué le pasó.» Tres candidatas, elegir por la altura del final. Mientras tanto, el puente: la música de s01 termina antes del corte | Sí, la última frase de s01 |
| 2 | s02 → s03 (4:20,8) | −2,2 st | Sin cambio: la palabra del episodio cierra s02 y su nota sola hace de puente | No |
| 3 | s08 → s09 (13:49,0) | −1,9 st y un hueco de −60,8 dBFS en el corte | Sin cambio de texto; música que pase el corte | No |
| 4 | s04, 7:07 – 7:18 | Música que se acaba antes que la escena | No es de guion: arreglo del constructor (§8, 9) | No |
| 5 | s01, s02, s04, s06, s08 y s09, sin respiros de montaje | La voz llena 72 a 76 % y no hay aire para el mundo de cada ventana | Un respiro de 1,5 a 2 s al entrar a cada ventana con mundo (E2-1 a E2-10), cortado en la pausa más cercana de la toma | No |

### 9.6 Lista 3 del Ep. 2 · Suno

Generar las cinco pistas ya escritas (`ep2-tension`, `ep2-respiro`, `ep2-recorrido`, `ep2-golpe`, `ep2-cierre`,
`prompts-suno-ep1-a-ep4.md` §4), sin cambios: sol menor, la marcha patriótica que se agria y el cierre en la quinta re–la,
que entrega al tema del canal. `serie-mascotas` (§7.3) sirve también aquí. Sale toda la música provisional; se conserva el
tema provisional hasta tener `tema-canal.wav`.

## 10. Control con el render de Remotion

Rendericé solo el audio de s04 con la composición real (`npx remotion render v005-la-plata-y-el-mercurio-s04 … --codec=wav`,
2836 cuadros, 3 min 58 s en el contenedor de 4 núcleos). Las imágenes aplanadas del A6 no están en R2 (las genera
`scripts/aplanar.mjs`), así que puse marcadores grises temporales para que el render no fallara y los borré al terminar: no
afectan al audio y no quedaron en el disco.

| Medida | Render de Remotion | Reconstrucción | Diferencia |
|---|---|---|---|
| Sonoridad integrada (estéreo, BS.1770) | −16,21 LUFS | −16,16 LUFS | 0,05 LU |
| Envolvente por décima de segundo (pasada a mono) | | | desplazamiento constante de 3,0 dB por la mezcla a mono, con el 95 % de las décimas a ±0,1 dB de ese valor |
| Duración | 94,53 s | 94,53 s | 0 |

La reconstrucción reproduce el render real: las medidas del Ep. 1 que salen de ella valen para el A5 y el A6. El render
también confirmó el escalón de los respiros (§2.3, punto 2). El Ep. 2 no se comprobó con un render; su reconstrucción solo
se validó contra la sonoridad del MP4 del A3.

## Anexo A · Acciones de imagen contra la voz (Ep. 1)

«Voz ±1 s» es la fracción de décimas de segundo, entre 0,3 s antes y 1 s después, en que la voz está por encima de −45 dBFS
[medido]. «Frase» es lo que dice la voz en ese segundo, según `narracion_tiempos.json`.

| Tiempo | Escena | Acción | Voz ±1 s | Frase o aire |
|---|---|---|---|---|
| 0:12,1 | s00 | Tarjeta de la pregunta | 85 % | «Si los que debían corregir el abuso…» |
| 0:49,4 | s00 | Cuervo entra volando | 100 % | «Según Ulloa, el interino había ganado…» |
| 0:51,2 | s00 | Cuervo roba la moneda | 100 % | «Un trabajador libre de la mina recibía unos doscientos.» |
| 1:06,4 | s00 | Gato entra caminando | 85 % | «De cada persona de esta historia vamos a anotar…» |
| 1:22,3 | s01 | Quito: aves y nubes | 100 % | «En mil setecientos treinta y cinco, el rey Felipe Quinto…» |
| 2:13,2 – 2:17,9 | s01 | Gato: camina, roba el pescado, come, satisfecho | 0 % | Cola |
| 3:03,1 – 3:04,6 | s02 | Cuervo llega y toma la etiqueta | 8 a 15 % | Pausa y respiro |
| 3:22,5 | s02 | La palabra *premio* | 23 % | Pausa de 2,5 s |
| 4:04,8 | s03 | Primera fragata | 54 % | «Contra las órdenes de la Corona…» |
| 4:05,8 – 4:06,7 | s03 | Segunda fragata, lancha, navío | 0 % | Respiro de 4,5 s |
| 4:15,3 | s03 | Gato *thug* | 8 % | Pausa |
| 4:26,1 | s03 | Muro de barras de plata | 100 % | «En Madrid, el fiscal del caso calculó…» |
| 5:09,4 | s04 | Pueblo: aves y viento | 85 % | «Él cobraba el tributo…» |
| 5:33,1 | s04 | Lluvia de monedas del reparto | 100 % | «Además estaba el reparto…» |
| 5:48,8 · 5:50,8 · 5:55,0 | s04 | Caídas de piedras 1, 2 y 3 | 85 a 100 % | «Y estaba la mita…», «Ya en mil seiscientos veintidós…» |
| 5:56,9 | s04 | La lámpara se apaga y cuarta caída | 31 % | Pausa de 2 s |
| 6:43,2 | s05 | Boca de mina | 0 % | Respiro de 4,5 s |
| 7:14,4 | s05 | Aparece el fuego del horno | 100 % | «Esa pasta de plata y mercurio se exprimía…» |
| 7:17,3 | s05 | Vapor de mercurio | 92 % | «Con el calor, el mercurio se iba en vapor…» |
| 7:34,4 | s05 | Fuego de la fundición | 100 % | «Había que llevarla a la fundición oficial…» |
| 8:09,9 | s05 | Fuego clandestino | 100 % | «Con ese mercurio desviado…» |
| 8:17,8 | s05 | Playa de noche: fragata | 100 % | «Y una piña sin quintar servía para comprar…» |
| 8:20,1 – 8:23,9 | s05 | Lancha; cuervo llega y abre el pico | 0 % | Respiro de 5 s |
| 8:26,4 | s05 | Cuervo despega | 100 % | «Según Quiroz, los que más ganaban…» |
| 8:34,8 – 8:36,0 | s05 | Gato camina; cuervo deja la moneda | 0 % | Pausa y respiro |
| 8:46,3 · 8:49,1 | s05 | Piedras de la roca | 100 % | «Algunos sacaban mineral de la misma roca…» |
| 10:34,0 | s06 | Silencio de «y perdió» | 23 % | Silencio |
| 12:12,0 · 12:12,7 | s07 | Las dos equis | 77 a 92 % | «En mil setecientos ochenta y cuatro, la Corona abolió…» |
| 13:28,0 · 13:29,4 | s08 | Entran el gato y el cuervo | 92 a 100 % | «El juicio de residencia de Amat…» |
| 13:51,1 · 13:51,5 | s08 | Gato estira las patas; cuervo se tapa los ojos | 0 % | Respiro de 19,5 s |
| 14:18,8 | s08 | La mina cede | 85 % | «En mil setecientos ochenta y seis, una parte de la mina…» |
| 14:19,2 | s08 | Polvo | 54 % | Idem |
| 14:20,4 | s08 | Escombro | 0 % | Respiro de 1,5 s |
| 17:10,7 – 17:15,8 | s10 | Cuervo llega, se pone la banda, despega | 100 % | «Y sus caudillos…», «El informe secreto…» |
| 17:48,3 · 17:51,9 | s10 | Lancha y buque británico | 100 % | «Y la plata piña siguió saliendo…» |
| 17:54,8 | s10 | El buque avanza | 0 % | Respiro de 3,5 s |
| 17:57,5 | s10 | Negro | 15 % | Respiro |
| 17:59,6 | s10 | Gato cruza en negro | 100 % | «Falta saber quién pagó la guerra…» |
| 18:04,1 | s10 | `PRÓXIMO EPISODIO` | 54 % | Pausa; hoy, sin música |
