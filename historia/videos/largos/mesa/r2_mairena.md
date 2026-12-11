# Flujo de los videos largos · ronda 2 · silla TEXTO (invención) · mairena

2026-12-11. **Skill cargado de nuevo con la herramienta Skill:** `taller-de-mairena`.
Leído: `r1_mairena.md`, las otras diez `r1_*.md` (a fondo: Dirección, Enseñar, Escribano, Estructura, Constructor; por búsqueda de los puntos en choque: Sonido, Plataforma), `buzon/README.md` y `ENCARGO.md`.
Regla de base, §2 del skill: «Si alguna [decisión] no sale, falta conocer el tema, no redactar.»

## 1. Propuestas que me tocan

| Propuesta (silla) | Respuesta | Regla de mi skill o del canal |
|---|---|---|
| E0 biblia de una página que solo cambia Dirección (Dirección) | **ACEPTO.** Las tarjetas de acto (ángulo, escena, dato, giro, cierre) viven dentro de la biblia, no en un archivo aparte. | §2: las cinco decisiones «se toman por escrito, en una línea cada una». |
| E1 tira del episodio con **voz de trabajo de todo el episodio** (Dirección) | **AJUSTO.** En E1 la tira lleva el texto leído en silencio, sin voz sintética; la voz de trabajo es del acto piloto. | Costo y rehacer en cada cambio (`lecciones.md` G23); §4: las pruebas del taller se hacen sobre papel. |
| Acto piloto = el del golpe más el gancho (Dirección) | **ACEPTO con criterio.** Dirección lo elige entre tres candidatos: el del golpe, el de mayor carga conceptual (Enseñar) y el de ángulo más débil (el mío). Si coinciden, mejor. | Un ángulo flojo se prueba donde más cuesta (§6: «lo juzga un lector, no una lista»). |
| Voz de trabajo y una toma por escena desde V1 (Sonido) | **ACEPTO dentro del piloto.** Fuera del piloto, solo después de que el texto del acto esté congelado. | Congelar texto antes de grabar evita regrabar (G18, G23). |
| Registro de hechos por afirmación, con fila de voz, pantalla y fuente (Escribano) | **ACEPTO.** Yo propongo el giro y el dato que se pesa; la fila decide si sobreviven. El giro llega con su nota antes de escribirse. | §6 «La verdad manda»; fallo de H6 (descartado por G11 tras escribirlo). |
| Fe del escribano por acto, no por guion (Escribano) | **ACEPTO.** Mi puerta de «cierre tapado» va antes de su fe; ninguna fe se firma sobre un acto con cierre sin ganar. | Orden fijo del skill: taller, herramientas, escalas (intro). |
| Mapa de conceptos y ≤ 3 prerrequisitos por acto (Enseñar) | **ACEPTO.** Es un límite para mi enumeración: no presento un término sin la escena donde se explica. | §3 «enumeración con rumbo»; G2 de `lecciones.md`. |
| Apertura de 60 s como «puerta grande», tres ganchos y predicción escrita (Plataforma) | **ACEPTO los tres ganchos en V0** (escena, dato, paradoja: «tres arranques», §5). **AJUSTO la puerta:** no es una vuelta, es una prueba dentro de V0–V2; el acto no pasa sin ángulo aunque la apertura brille. | Un gancho no sustituye el ángulo del acto (`r1_mairena` §1). |
| Curva medida vs declarada y verbo bajo cada miniatura (Estructura) | **ACEPTO.** El verbo de la miniatura es la prueba de la imagen: si no hay verbo con manos, falta la escena. | §4 «La de la imagen»; §3 «verbo del cuerpo». |
| Orden «se entiende» sobre «emoción» (Dirección) | **ACEPTO para el texto:** una figura que no se entiende a la primera sale. Lo declaro cambio de `direccion-historia` §0: lo decide Gerson, no la mesa. | §6 «La figura que no se entiende a la primera, sale». |
| Motor, `MOTOR.md` y scripts nuevos (Constructor) | **ACEPTO sin opinión técnica.** No dependo de ningún script. | Mis pruebas son de lectura. |

## 2. Choques que resuelvo

1. **Unidad.** La **decisión** es del acto (ángulo, cierre, tarjeta); la **escritura** es del párrafo audiovisual; el trabajo de voz y de animación puede ser por escena. No compito: son tres niveles. Lo que no acepto es iterar el episodio entero en una vuelta (en 18 min el ángulo se suelta, como en el Ep. 3).
2. **Voz.** Texto sin voz hasta el piloto; voz de trabajo del clon solo en el piloto; el resto del episodio con voz cuando el texto de V3 esté firmado. Una toma por escena sí, pero dentro de ese límite.
3. **Qué se itera.** Todos los actos a baja fidelidad **en V0** (tarjetas y cierres, una página); un solo acto con texto completo y voz en V2; los demás actos después, uno por vuelta, al nivel del piloto.
4. **Bloqueos míos.** Sostengo tres: (a) acto sin ángulo y cierre elegido no se escribe; (b) el cierre del episodio no responde la pregunta que se abrió; (c) giro sin página de la fuente no pasa a la voz. **Bajo a aviso:** que la pregunta se responda antes de la mitad (lo ve Plataforma con su mapa de bucles), la dosis de herramientas y el crecimiento de palabras (lo corta Dirección).
5. **Prioridad.** Acepto el cambio (ver tabla), con el aviso de que modifica `direccion-historia` §0.
6. **Motor.** Constructor es dueño del motor; yo no escribo en `historia/src` ni `scripts`. Sí exijo que el flujo corra sin los scripts nuevos mientras no existan: mis cuatro pruebas se hacen a mano sobre el texto.
7. **Tres personas.** Para el texto, la prueba útil es la del cierre tapado y la de la pregunta del gancho, sobre el **acto piloto** (que ya trae Enseñar). Si Gerson no consigue personas, se registra «sin probar con lectores» en la biblia y se pasa a aviso; un agente lector no cuenta como prueba (Enseñar lo dice y lo acepto), solo como filtro previo.
8. **Ep. 3.** No se reescribe `guion-v7.md`. Primero tarjetas retroactivas del episodio y de cada acto (una página, en la biblia); después, cuatro pruebas sobre ESC 1 (segunda mitad), ESC 2 y ESC 6; después, comprobar cuáles de H1–H12 se aplicaron (no verificado por mí). ESC 2 es candidata a piloto porque Enseñar la señala por carga conceptual (cadena de s02). La voz de autor (H12) va a Gerson en un solo mensaje.
9. **Artefactos.** Necesarios: `biblia.md` (con las tarjetas y «Descartado, por qué» adentro) y el tablero como vista por escena de los datos que ya existen. Sobran para mi trabajo: un archivo de tarjetas aparte y un segundo registro de descartes. No opino de `imagenes.json`, `escucha.md` ni `MOTOR.md`.

## 3. Lo mínimo que necesito para moverme coordinado

| Quién | Me pasa | Cuándo (vuelta) | Dónde (archivo) |
|---|---|---|---|
| Dirección | Intención, golpe, silencio y firma de la tarjeta; elección del piloto | V0 | `biblia.md` |
| Rigor / cotejo | Hechos con página y giros posibles con su nota | V0 y antes de cada giro | ficha de hechos del episodio (nombre lo fija Dirección) |
| Enseñar | Mapa de conceptos y prerrequisitos por acto | V0 | `biblia.md` |
| Plataforma | Promesa de los primeros 15 s y predicción | V0–V1 | `biblia.md`, sección Plataforma |
| Imagen / Estructura | Lo que existe o se puede dibujar por escena; verbo por miniatura | V1 | hoja de contactos / tablero |
| Sonido | Tiempos reales de cada frase del piloto | V2 | `voz_palabras.json` |
| Escribano | Fe del acto y veredictos del cotejo | V2 y V3 | registro de hechos por acto |

## 4. Del buzón entre cuentas

Me sirve: la regla «un mensaje, un archivo» y el aviso al cerrar cada puerta. Una decisión de serie como la voz de autor debería salir como `DECISIÓN` en cuanto Gerson la dé. Mi pedido: que `leer.sh` antes de **cada** puerta solo sea obligatorio para las puertas que cambian archivos comunes; para las de texto basta con leerlo al empezar la sesión. No he probado el script.
