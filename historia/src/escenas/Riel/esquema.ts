import { z } from 'zod';
import { esquemaCiclo } from '../Mesa/ciclo';
import { esquemaLinea } from '../../components/expediente/Linea';
import type { Ejemplo } from '../ejemplo';
import { esquema as esquemaMesa } from '../Mesa/esquema';

/**
 * El expediente sobre la línea de tiempo (DIRECCION_EXPEDIENTE §17–§19; modelo: la muestra 20 B). Una escena que se arma
 * solo con datos: el corcho sin fin, la cinta ARRIBA (`linea`, la de `videos/<ep>/linea.json`), las piezas colgadas de su
 * año en capas con profundidad, flechas que solo se encienden cuando se habla de ellas, fotos que son ventanas a un
 * escenario de capas (una `Mesa` adentro), mascotas, actas y las transiciones del catálogo §17.5.
 *
 * Coordenadas del mundo en px: x = `xDeAno(linea, año)`, y = 0 es el eje de la cinta y todo cuelga hacia abajo. Tiempos
 * en segundos de la escena. Los arma `videos/<ep>/animatic_construir.py`, que comprueba las anclas de voz (§17.3).
 */
const peso = z.enum(['solemne', 'pesado', 'natural', 'ligero', 'tenso']);
const ventana = z.tuple([z.number(), z.number()]);
const pt = z.tuple([z.number(), z.number()]);

/**
 * Un sello (DIRECCION_EXPEDIENTE §24.1): `clase` dice la forma (estado, represalia, hueco, impune, sigue). `tono` es del
 * sistema viejo y solo se acepta para que los episodios ya armados sigan validando (el Ep. 2 A3): `claseDe()` lo traduce.
 * El constructor nuevo (`riel_motor`) ya no lo escribe.
 */
const sello = z.object({
  texto: z.string(), en: z.number(),
  clase: z.enum(['estado', 'represalia', 'hueco', 'impune', 'sigue']).optional(),
  tono: z.enum(['rojo', 'apagado', 'tinta', 'azul', 'ocre', 'gris', 'continua']).optional(),
}).refine((s) => s.clase !== undefined || s.tono !== undefined, { message: 'un sello lleva `clase` (o, en datos viejos, `tono`)' });

const toma = z.object({
  en: z.number(), dura: z.number().positive(), peso: peso.optional(),
  x: z.number().optional(), y: z.number().optional(), escala: z.number().positive().optional(),
  fugaX: z.number().optional(), fugaY: z.number().optional(), anticipa: z.number().optional(),
  /** Viaje por el riel: el tablero se inclina hacia donde va (grados; el signo es el sentido). */
  viaje: z.number().optional(),
  /** Por qué se mueve (lo copia el constructor a `camara` de la escena). */
  motivo: z.string().optional(),
});

const pieza = z.object({
  id: z.string(),
  /** foto: retrato con marco de bando · ficha: papel con cabecera de bando (colectivos y personas sin cara) · tira: una
   * línea a máquina (definiciones, citas) · recorte: objeto que levita · imagen: lámina con marco · ventana: foto que es
   * un escenario (`mesa`) · fuera: busto que sale de su marco. */
  tipo: z.enum(['foto', 'ficha', 'tira', 'recorte', 'imagen', 'ventana', 'fuera']),
  x: z.number(), y: z.number(), ancho: z.number().positive(),
  /** Alto aproximado (px), para clavar la chinche en su borde de arriba. */
  alto: z.number().optional(),
  z: z.number().default(26), rot: z.number().default(0),
  /** Segundo en que cae (−1: ya estaba). */
  en: z.number().default(-1), sale: z.number().optional(),
  src: z.string().optional(), origen: z.number().default(2048), recorte: z.object({ cx: z.number(), cy: z.number(), ancho: z.number() }).optional(),
  aspecto: z.number().optional(), pie: z.string().optional(),
  bando: z.enum(['investigado', 'denuncio', 'doble', 'acusado']).nullable().default(null),
  /** Marco partido (`doble`) que se completa en pantalla: hasta ese segundo solo se ve la mitad añil (Ep. 2: La Fuente). Sin él, completo. */
  completa: z.number().optional(),
  /** Palabra de la pestaña si no es la del bando (p. ej. CUIDÓ en vez de DENUNCIÓ). No vale para el marco partido. */
  palabra: z.string().optional(),
  /** Debajo de la pestaña: de quién es la acusación («SEGÚN ULLOA»). */
  segun: z.string().optional(),
  /** El veredicto (§24.1): cae con su parche de papel en la franja del pie de una foto, o en la franja de abajo de una ficha. */
  sello: sello.optional(),
  /** Ancho del sello en fracción del ancho de la pieza: lo sube el constructor hasta que la letra mida 28 px en pantalla al caer (§24.1). */
  selloAncho: z.number().positive().optional(),
  exagera: z.object({ en: z.number(), nivel: z.union([z.literal(1), z.literal(2), z.literal(3)]), lentes: z.union([z.literal(1), z.literal(2)]).optional(),
    /** Los lentes caen después del último gesto (§25.7): su segundo, si no es el de la cadena. */ lentesEn: z.number().optional(),
    /** Cada par, ya puesto sobre los ojos de la cara de ese momento (variante por pose): lo calcula el constructor. */
    puesta: z.array(z.object({ src: z.string(), x: z.number(), y: z.number(), ancho: z.number().positive(), rot: z.number(), espejo: z.boolean().default(false) })).optional() }).optional(),
  utileria: z.object({ en: z.number(), piezas: z.array(z.object({ cual: z.enum(['reloj-oro', 'gorra', 'fajo-billetes', 'puro']), x: z.number(), y: z.number(), ancho: z.number(), rot: z.number().optional(), en: z.number().optional() })) }).optional(),
  /** Recortes pegados sobre la pieza (anillos, cofre): posición y ancho en fracción del ancho. */
  pegados: z.array(z.object({ src: z.string(), x: z.number(), y: z.number(), ancho: z.number(), rot: z.number().default(0), en: z.number() })).optional(),
  titulo: z.string().optional(), texto: z.union([z.string(), z.array(z.string())]).optional(), sub: z.string().optional(),
  /** tira y ficha: la referencia al libro («Q, P. 94», §24.8), chica en la esquina inferior derecha de la caja; la separa el constructor. */
  ref: z.union([z.string(), z.array(z.string())]).optional(),
  tam: z.number().default(28), filete: z.string().optional(),
  /** recorte: desde dónde llega (px). fuera: px del PNG. */
  desde: pt.optional(), px: pt.optional(),
  /** Se apaga (media tinta) en esas ventanas: lo que ya no se nombra no compite. */
  apaga: z.array(ventana).optional(),
  /** Cambio de foco entre capas: la pieza sube hacia la cámara y el tablero se desenfoca en esa ventana. */
  foco: ventana.optional(),
  mesa: esquemaMesa.optional(),
  recreacion: z.boolean().optional(),
  /** imagen puente (Gerson, 2026-12-08): una ilustración ancha sin marco ni chinche, con los bordes difuminados, entre dos lugares;
   * aparece al empezar el viaje de la cámara (`en`) y se va al llegar (`sale`). La pone el constructor sobre los viajes largos. */
  puente: z.boolean().optional(),
  /** tira y ficha: tamaño propio de la referencia, px del mundo (una nota que condiciona una cifra; Ep. 3, C18). Sin él, la mitad de `tam`. */
  refTam: z.number().positive().optional(),
  /**
   * imagen: la lámina es un MP4 (`src` termina en .mp4), sin audio propio (Ep. 3: los gallinazos). Arranca en `en` (la frase a la
   * que está anclada la pieza; con `en: -1` arranca con la escena). `desde`: segundo del clip en que empieza (recorta la cabeza).
   * No se queda en el último cuadro: para «volver al cuadro entero» se clava otra imagen (el PNG) cuando el clip termina.
   * `aspecto` (ancho/alto) es obligatorio: el constructor no mide MP4.
   */
  video: z.object({
    desde: z.number().min(0).default(0),
    /** Segundo de la escena en que arranca el clip, si no es el de `en` (la pieza ya estaba, o es la segunda mitad de una secuencia). */
    inicio: z.number().optional(),
    /** Entra de golpe, sin la caída de la chincha: la segunda pieza de una secuencia que continúa a la primera sin que se note el empalme. */
    corte: z.boolean().default(false),
    /** El pie (`pie`) solo se ve hasta ese segundo de la escena (el pie histórico de la litografía: no es del cuadro generado). */
    pieHasta: z.number().optional(),
    /** `recreacion` solo desde ese segundo de la escena (la litografía es el documento; la rotulan cuando pasa a ser lo generado). */
    recreacionDesde: z.number().optional(),
  }).optional(),
  /** recorte: alto / ancho de la imagen (para la X y las cajas). */
  prop: z.number().optional(),
  /** Paso de color a gris y de vuelta (nota 35): `nivel` 1 = color, 0 = gris y oscuro. Cada paso parte del anterior. */
  gris: z.array(z.object({ en: z.number(), nivel: z.number().min(0).max(1), dura: z.number().positive().default(0.6) })).optional(),
  /** La X de recorte que tacha la pieza (dos tiras de papel rasgado); `quita`: cuándo se despega. */
  equis: z.object({ en: z.number(), quita: z.number().optional() }).optional(),
  /** Queda detrás de otra pieza en esas ventanas: 20 % menos de opacidad y un desenfoque leve (§20.8). Lo calcula el constructor. */
  atras: z.array(ventana).optional(),
  /** Fuera del presupuesto de atención en esas ventanas (§22.4): baja de valor y de saturación y se desenfoca apenas. Lo calcula el constructor. */
  atenua: z.array(ventana).optional(),
  /** Tamaño del pie de una foto si el de costumbre no entra en su borde (§22.3). Lo calcula el constructor. */
  pieTam: z.number().positive().optional(),
  /**
   * foto: la cara (o la postura de la silueta) cambia con la frase de la voz (§25.1). Cada una tapa a la anterior con un fundido
   * corto, sin deformar; trae su propio encuadre (`recorte` en fracciones de su ancho) y, si es un busto sin fondo, el papel de
   * `fondo`. La valida el constructor: existe y es de la persona de la foto.
   */
  expresiones: z.array(z.object({ en: z.number(), src: z.string(), origen: z.number(), recorte: z.object({ cx: z.number(), cy: z.number(), ancho: z.number() }), fondo: z.string().optional() })).optional(),
  /** recorte: un grupo de figuras que actúan (§25.3) en lugar de la imagen: cada una con su ciclo, su lugar (px desde el centro) y su alto. */
  figuras: z.array(esquemaCiclo.extend({ dx: z.number(), dy: z.number(), w: z.number().positive(), voltea: z.boolean().default(false), funde: z.number().positive().optional() })).optional(),
});

const clave = z.object({ en: z.number(), x: z.number(), y: z.number(), dura: z.number().default(0.01), pose: z.string().optional(), alto: z.number().optional(),
  z: z.number().optional(), voltea: z.boolean().optional(), giro: z.number().optional(), enChinche: z.boolean().optional(), opacidad: z.number().optional() });

export const esquema = z.object({
  linea: esquemaLinea,
  franja: z.object({ cerca: z.number(), lejos: z.number() }).default({ cerca: 262, lejos: 404 }),
  inicio: z.object({ x: z.number(), y: z.number(), escala: z.number().positive() }),
  tomas: z.array(toma).default([]),
  /** Deriva lenta del punto de fuga y del giro en los planos quietos (excepción declarada, §19). 0 la quita. */
  deriva: z.number().min(0).max(1).default(1),
  /** Segundo del episodio en que empieza esta escena: la deriva sigue su onda de una escena a la otra y no salta en el empalme (§22.6). */
  derivaFase: z.number().default(0),
  /** Estado de cada hito: cuándo entra su etiqueta (−1: ya estaba), su barra y cuándo está encendido. */
  hitos: z.record(z.string(), z.object({ en: z.number(), /** false: solo la barra (su etiqueta pisaría a otra). */ etiqueta: z.boolean().default(true), sale: z.number().optional(), barra: z.object({ en: z.number(), dura: z.number().default(1.4), hasta: z.number().optional() }).optional(), foco: z.array(ventana).optional() })).default({}),
  /** El corredor de latón: año inicial y sus movimientos. */
  cursor: z.object({ ano: z.number().nullable(), mueve: z.array(z.object({ en: z.number(), dura: z.number().positive(), ano: z.number(), peso: peso.default('solemne') })).default([]) }).default({ ano: null, mueve: [] }),
  /**
   * El riel con memoria (DIRECCION_EXPEDIENTE §24.6): además del cursor, las fechas que la voz ya nombró hace poco quedan
   * marcadas, más apagadas, y una cuenta («23 AÑOS») une dos marcas cuando la escena la declara. Lo arma el constructor
   * con las fechas de `linea.json`; nunca entra una fecha antes de que la voz la diga. Tiempos en segundos (−1: ya estaba).
   */
  memoria: z.object({
    marcas: z.array(z.object({ ano: z.number(), texto: z.string(), en: z.number(), sale: z.number().optional() })).default([]),
    cuentas: z.array(z.object({ de: z.number(), a: z.number(), texto: z.string(), en: z.number(), sale: z.number().optional() })).default([]),
  }).default({ marcas: [], cuentas: [] }),
  /** La cinta se tiende en ese segundo (la primera vez que se ve). */
  tiende: z.number().optional(),
  piezas: z.array(pieza).default([]),
  /**
   * Luz de foco en el corcho (§25.2): mientras dura cada tramo, esa pieza queda a plena luz y el resto baja un poco a sombra
   * (sigue legible: lo mide el constructor). Uno a la vez; se apaga mientras la cámara entra en una foto.
   */
  luz: z.array(z.object({ id: z.string(), en: z.number(), sale: z.number() })).default([]),
  flechas: z.array(z.object({ de: pt, a: pt, tipo: z.string(), texto: z.string().optional(), en: z.number(), dura: z.number().default(0.9), curva: z.number().optional(), lado: z.union([z.literal(1), z.literal(-1)]).default(1),
    estado: z.enum(['normal', 'no_paso', 'tachada', 'acusada']).optional(), tachaEn: z.number().optional(), foco: z.array(ventana), escala: z.number().default(1),
    /** Dónde va el rótulo a lo largo del trazo (0–1) y cuánto se separa de él (px): los elige el constructor para que no pise nada (§22.3). */ pos: z.number().min(0).max(1).optional(), aleja: z.number().optional(),
    /** Se retira: se desvanece desde ese segundo (§20.3: ninguna flecha desaparece de golpe). */ sale: z.number().optional() })).default([]),
  hilos: z.array(z.object({ de: pt, a: pt, en: z.number() })).default([]),
  mascotas: z.array(z.object({ especie: z.enum(['cuervo', 'gato']), z: z.number().default(60), alto: z.number().default(170), claves: z.array(clave).min(1), sale: z.number().optional(),
    /** Debajo de las piezas (el gato que asoma detrás de una foto). */ detras: z.boolean().default(false),
    /** Ciclos por hoja de cuadros, hacia dónde mira cada cuadro, escala de cada cuadro, fundido de entrada y salida, y vida al esperar (ver `Mascota.tsx`). */
    ciclos: z.record(z.string(), z.object({ cuadros: z.array(z.string()).min(1), cps: z.number().positive().optional(), vaiven: z.boolean().optional(), bucle: z.boolean().optional() })).optional(),
    mira: z.record(z.string(), z.enum(['izq', 'der'])).optional(), medidas: z.record(z.string(), z.number()).optional(), apoyo: z.record(z.string(), z.tuple([z.number(), z.number()])).optional(), funde: z.number().optional(), vida: z.number().optional() })).default([]),
  /** Lo que va fijo en pantalla, encima del tablero: capas de `Mesa` (velos, la pregunta, la palabra del episodio). */
  encima: esquemaMesa.optional(),
  actas: z.array(z.object({ en: z.number(), hasta: z.number(), bando: z.enum(['investigado', 'denuncio', 'doble']).nullable().default(null), sub: z.string().default(''),
    foto: z.object({ src: z.string(), origen: z.number().default(2048) }), campos: z.array(z.object({ etiqueta: z.string(), valor: z.string(), en: z.number() })).min(3),
    sello: sello.optional(), cps: z.number().default(28),
    /** Etiqueta del campo de cargo (M1, Ep. 3: `CARGO`); sin ella, `CARGO Y AÑOS` (Ep. 1 y 2). */ etiquetaCargo: z.string().optional(),
    /** La fuente del acta (§24.8): chica, en la esquina de abajo de la hoja; ya no es un campo. */ ref: z.string().optional() })).default([]),
  /** Un objeto que cruza y tapa (transición 3): la carpeta, o un recorte (`src`, con su ancho en px de pantalla). */
  cruces: z.array(z.object({ en: z.number(), dura: z.number().default(1), src: z.string().optional(), ancho: z.number().default(2500), alto: z.number().default(1500), desde: z.enum(['izq', 'der']).default('izq') })).default([]),
  /** La sorpresa del gato (escalón 3). Con `src`: otro primer plano a cuadro completo (el gato «thug life» del negocio redondo, §20.5), sobre `fondo`, con brillo que recorre el oro. */
  sorpresas: z.array(z.object({ en: z.number(), dura: z.number().default(1.3), src: z.string().optional(), fondo: z.string().optional(), brillo: z.boolean().optional(), cuadros: z.array(z.object({ src: z.string(), en: z.number() })).optional() })).default([]),
  /** Riel de cuadro: sale solo cuando la cinta queda fuera de cuadro; aquí, cuándo NO va y qué rótulo lleva. */
  rielCuadro: z.object({ oculto: z.array(ventana).default([]), /** Baja a 75 % en esas ventanas: una imagen le llega al borde (§20.2). */ tenue: z.array(ventana).default([]),
    rotulos: z.array(z.object({ desde: z.number(), hasta: z.number(), texto: z.string() })).default([]),
    /** Rótulos debajo de la línea (Gerson, 2026-12-05): el lugar o el hecho de cada año, con un ícono chico. Vacío: el riel queda como siempre. */
    abajo: z.array(z.object({ ano: z.number(), texto: z.string(), en: z.number(), sale: z.number().optional(), iconos: z.array(z.string()).default([]), fila: z.number().int().min(0).max(1).default(0),
      ancla: z.enum(['izq', 'der', 'centro']).default('centro') })).default([]) }).default({ oculto: [], tenue: [], rotulos: [], abajo: [] }),
  sfx: z.array(z.object({ en: z.number(), nombre: z.string(), volumen: z.number().default(0.5), dura: z.number().optional() })).default([]),
  rotulos: z.array(z.unknown()).optional(),
});

export const beats = {};

export const ejemplo: Ejemplo<typeof esquema> = {
  duracion_s: 8,
  cola_s: 0,
  beats: {},
  props: {
    linea: { desde: 1750, hasta: 1770, px_por_ano: 200, tramos: [{ id: 't', desde: 1750, hasta: 1770, titulo: 'Ejemplo' }],
      hitos: [{ id: 'h', fecha: '1758', hasta: 1764, carril: 'arriba', piezas: [], ancla_voz: '—', fuente: 'Quiroz, p. 59', rotulo: 'ULLOA, GOBERNADOR', barra: 'SU GOBIERNO', bando: 'denuncio' }] },
    inicio: { x: 1700, y: 430, escala: 1 },
    tomas: [{ en: 4, dura: 1.2, x: 1900, y: 400, escala: 1.15, motivo: 'ejemplo: se acerca a la ficha' }],
    hitos: { h: { en: 0.6, barra: { en: 1.2, dura: 1.5 } } },
    cursor: { ano: 1758, mueve: [] },
    piezas: [
      { id: 'a', tipo: 'ficha', x: 1650, y: 600, ancho: 360, en: 1.4, titulo: 'UNA FICHA', texto: 'Con su bando en la cabecera', bando: 'investigado', segun: 'SEGÚN ULLOA' },
      { id: 'b', tipo: 'tira', x: 2150, y: 640, ancho: 300, en: 2.4, texto: 'UNA DEFINICIÓN = LO QUE SIGNIFICA' },
    ],
    flechas: [{ de: [1840, 600], a: [1960, 640], tipo: 'denuncia', texto: 'LO DENUNCIA', en: 3, foco: [[3, 6]] }],
  },
};
