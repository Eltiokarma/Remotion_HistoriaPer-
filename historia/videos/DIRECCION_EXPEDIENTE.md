# Dirección del expediente: corcho, flechas, fichas y respiros

Dictado por Gerson el **1 de diciembre de 2026**, después de ver el Prólogo P7/P8, el Ep. 1 A2 y el Ep. 2 A1.
No son cambios puntuales de un video: cambian la dirección de toda la serie *Historia de la corrupción en el
Perú*. Lo hecho hasta hoy eran bocetos; lo que choque con esto se rehace.

Este archivo manda sobre los animatics. Cuando choque con `historia/CLAUDE.md` o con `LECCIONES_ANIMATIC.md`,
gana este archivo, salvo las reglas innegociables de rigor y de licencias (`CLAUDE.md` §1.1), que siguen igual.
Los choques conocidos están en §8.

Las imágenes de referencia están en [`referencias/direccion-2026-12-01/`](referencias/direccion-2026-12-01/).
**Son solo referencia interna**: dos llevan marca de agua de iStock y ninguna se usa en pantalla ni se copia.
Se toma de ellas la idea, no el dibujo.

| Archivo | Qué muestra | Para qué sirve |
|---|---|---|
| `corcho-evidencia.webp` | Pizarra de corcho de detective: fotos, notas, recortes de periódico, mapa, huellas, chinches e hilo rojo que une todo | El modelo del **corcho** (§1) |
| `corcho-polaroids-fichas.webp` | Fichas de cartulina rayadas y fotos instantáneas clavadas con chinches de colores | Guía complementaria del corcho: cómo se ven las piezas sueltas (§1, §5) |
| `flechas-coleccion.webp` | Colección de flechas dibujadas a mano: lisas, rayadas, cuadriculadas, onduladas, punteadas, en L, en curva, en cadena; negras y rojas | El modelo de la **galería de flechas** (§2) |
| `ficha-acta.png` | Ficha de personaje sobre una carpeta de manila: foto con clip y casillas de datos | El modelo del **acta por personaje** (§3) |
| `mascota-gato-cuervo.webp` | Grabado en dos tintas: un gato azul abraza un pescado rojo y un cuervo negro se le para en la cabeza | El tono de los **respiros** (§4) |

---

## 1. El corcho de la evidencia

**Por qué.** Son muchos delincuentes, muchos cargos y muchas relaciones. Sin un lugar donde queden a la vista,
el espectador se pierde, y nosotros también.

**Qué es.** Un tablero de corcho de investigador, en el estilo de la serie (grabado coloreado, papel, tinta):

- fotos de los implicados (§5), fichas de cartulina con nombre y cargo, notas, recortes, documentos, un mapa;
- chinches de colores e hilos que unen las piezas;
- huellas, sellos y marcas de lápiz rojo del corrector;
- las **flechas** de §2 para las relaciones.

**Cómo se usa en el video (el corcho es el centro, no un plano fijo).**

1. Se está en el corcho: aparece la pieza nueva o la pregunta.
2. **Transición hacia afuera**: la cámara entra en una foto o un documento del corcho y el video sigue
   explicando esa situación aparte, con sus imágenes de siempre (la Mesa, mapas, escenas).
3. **Vuelta al corcho**: la pieza explicada queda clavada, con su flecha y su rótulo, y el tablero crece.
4. Al cierre de cada sección, el corcho completo de esa sección (es el «tablero que acumula» de `CLAUDE.md` §8).

El corcho **acumula**: nada se borra de un episodio a otro dentro de la serie. Lo que se resolvió se marca
(tachado, sello, ficha volteada); no se quita.

**Dónde entra.**

- **Ep. 1** («La plata y el mercurio», video 2): **se abre el expediente**. Aparece el corcho por primera vez
  y se clavan las primeras piezas (Ulloa, el virrey, los corregidores, el reparto, Huancavelica).
- **Ep. 2** («Saqueo patriota», video 3): el corcho **reluce**: es el eje del episodio.
- **Del Ep. 3 en adelante**: cada episodio abre en el corcho como lo dejó el anterior y lo sigue llenando.
- **Prólogo**: por decidir (§9, pregunta 1).

## 2. La galería de flechas

**Por qué.** Las líneas rojas y las flechas básicas no alcanzan: todas dicen «algo une a estos dos», y no qué.

**Primero se categorizan las relaciones, después se dibujan.** Cada tipo de relación tiene su flecha, siempre
la misma en toda la serie, para que el espectador la aprenda (es el término clave que se repite igual, §8 de
`CLAUDE.md`, llevado a la imagen). Propuesta inicial de categorías, a ajustar con los episodios:

| Relación | Ejemplo |
|---|---|
| Dinero que pasa (pago, soborno, comisión) | Robertson cobra el 2 % |
| Nombramiento o cargo comprado | el virrey que compra el cargo |
| Protección o encubrimiento | el juez que no juzga |
| Denuncia o acusación | Ulloa contra el gobernador |
| Deuda o reclamo | el vale de consolidación |
| Parentesco, sociedad o negocio | Elías y sus socios |
| Castigo o sanción (y su falta) | la Junta de Examen Fiscal, la ley de tabla rasa |
| Flujo de mercancía o recurso | plata, mercurio, guano |

**Cómo se ven.** Variedad real de formas, como en la referencia: lisa, rayada, cuadriculada, ondulada,
punteada, en L, en curva, en cadena de puntas. **De colores** (dentro de la paleta de la serie, §8) y **con
texto encima** que dice la relación («2 % DE COMISIÓN», «COMPRÓ EL CARGO»).

**Cómo se animan.** Se dibujan al entrar (el trazo avanza con peso), la punta llega al final, el rótulo se
apoya sobre la flecha. La técnica la deciden los skills (`estructura-visual-motion`, `canal-historia`):
por programación (trazo SVG que se dibuja, rayado que se llena) o cuadro a cuadro (un trazo «hervido» de 2–3
dibujos alternados, como animación tradicional). Puede haber de los dos tipos.

## 3. El acta por personaje

**Por qué.** Para sacarle la cuenta a cada personaje y que quede claro, al final, quién quedó impune.

**Qué es.** Una hoja de reporte sobre carpeta de manila, adaptada de la referencia (no se copia su texto).
Campos propuestos, a ajustar:

- foto con clip (§5);
- nombre, cargo y años;
- qué hizo (una línea);
- cuánto (monto y su equivalencia, con su fuente y página);
- quién lo denunció;
- **qué le pasó**: castigado · absuelto · ascendido · **impune**, con un sello grande;
- fuente (Quiroz, p.).

Se llena en pantalla a medida que la voz lo dice, se cierra con el sello y se clava en el corcho.

## 4. Los respiros: el gato y el cuervo

**Por qué.** Lo que se ve es muy triste. No queremos generar solo eso: a veces hay que bajar la tensión con
una animación más inocente.

**Qué es.** Personajes propios y recurrentes en estilo de grabado de dos o tres tintas (la referencia es el
tono, no el dibujo): **un gato azul que se roba un pescado**, **un cuervo que se roba una galleta**, o lo que
pida la escena. Son ladrones chiquitos: la corrupción contada en miniatura y con gracia.

**Reglas.**

- Aparecen en los respiros y en las transiciones, nunca encima de una víctima ni de un dato de sufrimiento.
- Nunca se burlan de las víctimas, ni de personas indígenas o esclavizadas.
- Pocos y en su momento: uno o dos por episodio, para que sigan funcionando.
- Diseño propio: se crean con Higgsfield a partir de una hoja de personaje nuestra y se registran en
  `fuentes.md`. No se reproduce la ilustración de referencia.

## 5. Rostros: más retratos, y de medallón a foto

- **Más rostros.** Hay muchos implicados a los que hay que seguir. Se usan más retratos de virreyes y de los
  demás implicados, readaptados a nuestro estilo con Higgsfield desde retratos de dominio público (la regla
  de siempre: sin retrato, silueta; nunca una cara inventada de una persona real).
- **De medallón a foto.** En el corcho los rostros van como **foto** (instantánea o foto de expediente con
  clip), no como medallón. Cómo convertirlos se decide por costo: **por programación en Remotion** (recortar
  el retrato del medallón y montarlo en un marco de foto: no gasta créditos) o **regenerado en Higgsfield**
  cuando el recorte no da (el aro del medallón come la cara, falta resolución).
  Decisión de partida: programación primero, Higgsfield solo donde no alcance.

## 6. Recursos

Se reorganiza la explicación de los videos con lo que ya hay y se genera en Higgsfield solo lo que falta:
el corcho y sus piezas (chinches, notas, cartulinas, hilo, recortes), las flechas que sean cuadro a cuadro,
el gato y el cuervo, los retratos nuevos y los marcos de foto si no salen por programación. Antes de cada lote,
el costo en créditos (`CONTINUAR.md`).

## 7. Qué se rehace

Lo hecho eran bocetos: el Ep. 1 y el Ep. 2 se rehacen con el corcho. El Prólogo P8, según §9. Las imágenes
generadas siguen sirviendo como piezas: cambian de lugar (al corcho, a una foto, a una ficha), no se tiran.

## 8. Choques con las reglas anteriores

| Regla anterior | Qué cambia |
|---|---|
| El rojo es solo del corrector y de la culpa (`CLAUDE.md` §1.3) | El hilo rojo del corcho es culpa (une a los implicados): cabe. Las flechas de colores necesitan colores fuera de la paleta de tres acentos: se declara una **paleta de relaciones** fija para la serie y se registra como excepción `paleta` con su motivo. El rojo vivo de las flechas queda para el dinero robado |
| La gramática de la serie: ficha a máquina, pruebas de imprenta, índice, palabra clave (`CLAUDE.md` §1.3) | Se suman el corcho, las flechas tipificadas y el acta por personaje como gramática de la serie |
| No más de dos rótulos a la vez (`CLAUDE.md` §5) | En el corcho hay muchos rótulos quietos (las fichas clavadas). La regla se aplica a lo que **entra**: no más de dos rótulos nuevos a la vez; el resto es tablero |
| «Respeto en lo humano» (`DIRECCION_DE_VIDEO.md`) | Los respiros del gato y el cuervo lo respetan si siguen las reglas de §4 |
| Cámara quieta ≥ 20 % (`CLAUDE.md` §4) | Las entradas y salidas del corcho son movimientos con motivo (ir a la pieza y volver); el corcho mismo se mira quieto |

## 9. Preguntas abiertas para Gerson

1. ¿El Prólogo lleva corcho (aunque sea vacío, como promesa del expediente) o se queda como está?
2. ¿Las categorías de flechas de §2 te sirven así, o agregas o quitas alguna?
3. ¿El gato y el cuervo tienen nombre, y son de toda la serie o del canal?
4. Los campos del acta (§3): ¿algo que falte, por ejemplo «a quién perjudicó»?

## 10. Orden de trabajo propuesto

1. **Este documento** (hecho) y respuestas de Gerson a §9.
2. **El reparto del expediente**: un archivo de datos con todos los personajes de los cinco videos (nombre,
   cargo, años, episodio, qué hizo, cuánto, fuente, qué le pasó) y todas sus relaciones, ya clasificadas por
   el tipo de flecha. Sale de los guiones y `fuentes.md`; no se agrega ningún dato sin página. Es la base de
   las tres piezas siguientes.
3. **Diseño en el laboratorio** (`historia/laboratorio/`, muestras de 5 s): el corcho con transición afuera y
   vuelta, la galería de flechas animadas, el acta que se llena y se sella, la foto desde el medallón, y la
   hoja del gato y el cuervo. Se audita con los skills y Gerson aprueba antes de tocar un episodio.
4. **Recursos en Higgsfield**, con el costo por delante: piezas del corcho, mascotas, retratos nuevos de
   virreyes e implicados, y lo que no salga por programación.
5. **Las piezas en el catálogo** (Remotion): `Corcho`, `Flecha`, `Acta`, `Foto` y el cameo de las mascotas,
   reutilizables por todos los episodios.
6. **Ep. 1 → A3**: se abre el expediente.
7. **Ep. 2 → A2**: el corcho como eje.
8. **Prólogo**, según la respuesta 1.
9. **Ep. 3 y Ep. 4** con todo lo anterior.
