import { z } from 'zod';
import { esquemaCiclo } from './ciclo';
import type { Ejemplo } from '../ejemplo';
import { esquemaLinea } from '../../components/expediente/Linea';

/**
 * La mesa de capas: una escena que se arma solo con datos. Sirve para los episodios que cuentan con papeles,
 * láminas y personajes ya dibujados (la galería y las láminas de VectorCraft del Ep. 3): cada capa entra con
 * su palabra, con su peso, y la cámara se mueve solo cuando el `camara` de escenas.json dice por qué.
 *
 * Coordenadas del «mundo» en px de 1920 × 1080 (se puede salir del cuadro: la cámara viaja). `x`, `y` son el
 * centro de la capa. Los hijos se ubican dentro de su padre, desde su esquina de arriba a la izquierda, y
 * heredan su movimiento: el texto que va escrito sobre un vale viaja con el vale.
 */

const peso = z.enum(['solemne', 'pesado', 'natural', 'ligero', 'tenso']);
const color = z.string(); // 'papel' | 'tinta' | 'ocre' | 'rojo' | 'verde' | 'tiza' | '#rrggbb'

const mueve = z.object({
  en: z.number(),
  dura: z.number().positive().default(0.8),
  x: z.number().optional(),
  y: z.number().optional(),
  escala: z.number().positive().optional(),
  rot: z.number().optional(),
  peso: peso.default('natural'),
});

type CapaIn = {
  id?: string;
  tipo: 'imagen' | 'texto' | 'tiza' | 'pila' | 'barra' | 'flecha' | 'engranaje' | 'siluetas' | 'pizarra' | 'velo' | 'caja' | 'aves' | 'luz' | 'regla' | 'dispersion' | 'particulas' | 'video' | 'corcho' | 'pieza' | 'relacion' | 'hilo' | 'acta' | 'mascota' | 'recorte' | 'sorpresa'
    | 'nubes' | 'fuego' | 'viento' | 'caida' | 'reflejo' | 'monedas' | 'muro' | 'equis' | 'animal' | 'mapa';
  [k: string]: unknown;
};

export const esquemaCapa: z.ZodType<CapaIn> = z.lazy(() =>
  z.object({
    id: z.string().optional(),
    tipo: z.enum(['imagen', 'texto', 'tiza', 'pila', 'barra', 'flecha', 'engranaje', 'siluetas', 'pizarra', 'velo', 'caja', 'aves', 'luz', 'regla', 'dispersion', 'particulas', 'video',
      // el expediente (DIRECCION_EXPEDIENTE; Ep. 1 A3): ver expediente.tsx
      'corcho', 'pieza', 'relacion', 'hilo', 'acta', 'mascota', 'recorte', 'sorpresa',
      // fondos vivos y cifras hechas cantidad (DIRECCION_EXPEDIENTE §20; Ep. 1 A5): ver components/expediente/Vivo.tsx y Mascota.tsx.
      // nubes (w × h: la franja del cielo; `vel` px/s, `n`, `datos.sombra`) · fuego (w × h: el alcance del resplandor; `datos.chispas`, `datos.fuerza`)
      // · viento (w × h; `vel`, `n`, `datos.briznas`) · caida (w × h: de dónde caen y hasta dónde; `n`, `datos.hilos`, `datos.rachas`)
      // · reflejo (w × h: la columna de luz sobre el agua; `n`) · monedas (w × h; `datos.de`, `datos.a`, `n`, `dura`, `datos.plata`)
      // · muro (w; `src`, `datos.cols`, `datos.filas`, `dura`, `datos.aleja`) · equis (w × h: la caja que tacha; `datos.quita`)
      // · animal (una mascota con ciclos: `datos` = la mascota de la escena Riel) · mapa (w × h; `datos.encuadre`, `datos.lugares`)
      'nubes', 'fuego', 'viento', 'caida', 'reflejo', 'monedas', 'muro', 'equis', 'animal', 'mapa']),
    /** Imagen: ruta en public/videos/<video>/ (o `compartido/...`). */
    src: z.string().optional(),
    x: z.number().default(960),
    y: z.number().default(540),
    /** Ancho (la imagen conserva su proporción). */
    w: z.number().positive().default(400),
    /** Imagen con `h`: qué parte se ve al recortarla (object-position, p. ej. «50% 80%»). */
    encuadre: z.string().default('50% 50%'),
    /** Alto: caja, barra y siluetas; en una imagen, la recorta a ese alto. */
    h: z.number().positive().optional(),
    rot: z.number().default(0),
    escala: z.number().positive().default(1),
    /**
     * Recorta a sus hijos a su caja (w × h): una franja que es una ventana a su propio mundo (Prólogo P8, Braudel: el cielo,
     * las figuras que cruzan o las sombras de nubes no se salen de su franja). La etiqueta queda fuera del recorte.
     */
    recorta: z.boolean().default(false),
    /**
     * Video: un clip corto que se repite sin salto (preparado en bucle) desde `en`. `bucle` es su largo en segundos;
     * `w` × `h` con `encuadre` lo recortan como a una imagen. Sin sonido; `ritmo` cambia su velocidad.
     */
    /** Imagen: ciclo de cuadros del mismo tamaño (rutas como `src`), a `cps` por segundo; desfase, bucle y pausas en `ciclo.ts` (§25.3). */
    cuadros: esquemaCiclo.optional(),
    /** Imagen: la figura que actúa (nombre del ciclo v7), solo para las comprobaciones del constructor. */
    figura: z.string().optional(),
    /** Imagen: cambia a otra imagen del mismo encuadre en ese segundo (una silueta que cambia de postura, §25.1), con fundido corto. */
    expresiones: z.array(z.object({ en: z.number(), src: z.string() })).optional(),
    bucle: z.number().positive().optional(),
    /** Video: velocidad de reproducción (1 = normal; 1,5 = el mismo oleaje, más nervioso). */
    ritmo: z.number().positive().default(1),
    /** Fija en pantalla: no la mueve la cámara (velos, títulos). */
    fija: z.boolean().default(false),
    en: z.number().default(0),
    sale: z.number().optional(),
    /** Cuánto tarda en irse desde `sale`, en segundos (por omisión, la salida corta de la Mesa). Para un desvanecerse lento
     *  (Prólogo s10, Gerson 2026-12-12: los países y los departamentos se apagan hasta desaparecer). */
    sale_dura: z.number().positive().optional(),
    /**
     * Cuadro intermedio de un paneo (Gerson, 2026-12-12: «hay que inventarse frames intermedios»): la capa solo se ve
     * entre `desde` y `hasta`, entera en `pico` y fundida a cada lado. Es la vista redibujada de ese instante del viaje, puesta
     * donde la cámara mira en `pico`, para que las juntas de las imágenes no se vean en el paso.
     */
    ventana: z.object({ desde: z.number(), pico: z.number(), hasta: z.number() }).optional(),
    /** Cómo llega: aparece, cae (desde arriba, se asienta), entra de un lado, crece, o se escribe (tiza). */
    entra: z.enum(['aparece', 'cae', 'izq', 'der', 'abajo', 'arriba', 'crece', 'corte']).default('aparece'),
    dura: z.number().positive().default(0.6),
    peso: peso.default('natural'),
    opacidad: z.number().min(0).max(1).default(1),
    sombra: z.boolean().default(true),
    /** Oscila apenas (el mar, un barco que se mece): amplitud en px y velocidad. */
    flota: z.object({ amp: z.number().default(3), vel: z.number().default(0.35), giro: z.number().default(0) }).optional(),
    /** Brillo de foco: la capa que nombra la voz (DIRECCION_DE_VIDEO §2.2). */
    foco: z.array(z.object({ en: z.number(), hasta: z.number().optional() })).optional(),
    /** Se apaga (gris y oscura) cuando el foco pasa a otra cosa; `nivel` 0 = apagada del todo, 1 = normal. */
    apaga: z.array(z.object({ en: z.number(), nivel: z.number().min(0).max(1), dura: z.number().default(0.5) })).optional(),
    /** Movimientos después de entrar. */
    mueve: z.array(mueve).optional(),
    /** Texto (texto, tiza): una línea o varias. */
    texto: z.union([z.string(), z.array(z.string())]).optional(),
    size: z.number().positive().default(40),
    color: color.default('tinta'),
    fuente: z.enum(['libro', 'maquina', 'titulo', 'mono', 'caligrafia', 'imprenta', 'imprentaItalica', 'afiche']).default('libro'),
    alinea: z.enum(['izquierda', 'centro', 'derecha']).default('centro'),
    negrita: z.boolean().default(false),
    /**
     * Qué dato es el texto (DIRECCION_EXPEDIENTE §24.4), y por eso cómo entra: `fecha` se desliza 24 px desde el lado por
     * donde vino el tiempo (`desde`) en 0,2 s; `cifra` entra entera y se asienta 2 px (nunca cuenta desde cero); `cita`:
     * las comillas primero y después los renglones, de a uno; `concepto`: el término y, 0,3 s después, la definición desde la
     * derecha; `fuente`: aparece en 0,2 s, sin moverse. Sin `clase`, entra como dice `entra`. La infiere `riel_motor.capa_txt`.
     */
    clase: z.enum(['fecha', 'cifra', 'cita', 'concepto', 'fuente']).optional(),
    /** Fecha: de qué lado llega (por dónde vino el tiempo en el riel). */
    desde: z.enum(['izq', 'der']).optional(),
    /** Una palabra o cifra del texto que lleva el color (`color`); el resto va en papel (§24.5: un énfasis por cartel). */
    enfasis: z.string().optional(),
    /** Texto sobre una ilustración: placa oscura detrás para llegar a 4,5:1 (diseño y animación, «Acceso»). */
    respaldo: z.boolean().default(false),
    /**
     * La referencia al libro («Q, P. 94», §24.8): no es un renglón del texto sino un elemento propio en la esquina inferior
     * derecha de la cartela, a la mitad de la letra (`refTam`, px) y en un tono más apagado. La separa el constructor.
     */
    ref: z.union([z.string(), z.array(z.string())]).optional(),
    refTam: z.number().positive().optional(),
    /** Opacidad de la cartela (por defecto 0,78). El sistema de composición del expediente la sube a 0,86 para garantizar el contraste (§22.5). */
    respaldoAlfa: z.number().min(0).max(1).optional(),
    /** El corrector: subraya o tacha en rojo en ese segundo. */
    subraya: z.number().optional(),
    tacha: z.number().optional(),
    /** Pila: cuántos papeles hay y cómo crece (cada paso agrega papeles de a uno, hasta `n`). */
    n: z.number().int().min(0).default(1),
    pasos: z.array(z.object({ en: z.number(), n: z.number().int().min(0), dura: z.number().positive().default(1.2) })).optional(),
    dx: z.number().default(0),
    dy: z.number().default(-14),
    /** Barra: valor de 0 a 100 al que llega, con su segundo de llenado. */
    valor: z.number().min(0).max(100).optional(),
    llena: z.number().optional(),
    /** Flecha: puntos del mundo (o del padre), punteada o llena, y cuánto tarda en dibujarse. */
    puntos: z.array(z.tuple([z.number(), z.number()])).optional(),
    punteada: z.boolean().default(false),
    grosor: z.number().default(5),
    punta: z.boolean().default(true),
    /** Engranaje: gira desde `en` y se traba en `traba` (con su golpe). */
    radio: z.number().default(120),
    dientes: z.number().int().default(14),
    traba: z.number().optional(),
    /** Siluetas: una fila de figuras iguales, sin cara. */
    fondo: color.optional(),
    /**
     * Etiqueta pegada al objeto que nombra (tira de cartón con su cuadrito rojo, sistema de la escena 3 del Ep. 3):
     * entra con la palabra, se queda mientras el objeto esté y no se va a una esquina del cuadro.
     */
    etiqueta: z.object({
      texto: z.union([z.string(), z.array(z.string()).max(3)]),
      en: z.number(),
      hasta: z.number().optional(),
      lado: z.enum(['abajo', 'arriba', 'izq', 'der']).default('abajo'),
      size: z.number().default(24),
      /** Corrimiento extra desde el borde del objeto (px). */
      margen: z.number().default(14),
      /** Color del filete de la etiqueta (por defecto el rojo de la paleta). El expediente lo pasa a ocre: el rojo queda para el corrector y la culpa (§22.5). */
      filete: z.string().optional(),
      /** persona: nombre grande y cargo; dato: cifra grande y su unidad; nota: una línea sobria. */
      estilo: z.enum(['persona', 'dato', 'nota']).optional(),
    }).optional(),
    /**
     * El mundo vivo (Gerson, 29 de noviembre de 2026: «collage animado, que el mundo esté vivo»). Una ilustración se
     * recorta con una máscara de borde suave (en % de la imagen) y lo de adentro se mueve: el cielo que deriva, el mar
     * que ondula. Se usan juntas sobre copias de la misma imagen: la base quieta y encima la parte que vive.
     */
    mascara: z.object({ x0: z.number().default(0), x1: z.number().default(100), y0: z.number().default(0), y1: z.number().default(100), suave: z.number().default(6) }).optional(),
    /** Deriva continua dentro de la máscara (px/s): nubes, corriente. Se repite en espejo, sin costura. */
    deriva: z.object({ vx: z.number().default(8) }).optional(),
    /** Oleaje: franjas horizontales que se mecen desfasadas (amplitud en px, cuántas franjas, ciclos por segundo). */
    ondula: z.object({ amp: z.number().default(4), bandas: z.number().int().default(12), vel: z.number().default(0.25), fase: z.number().default(0.9) }).optional(),
    /**
     * Agua que se mueve de verdad (Prólogo P7, Braudel: «que se vea el movimiento del agua»). Cada franja horizontal de
     * la imagen (en px de la capa, desde arriba) se ondula con su propio ruido y su propia velocidad: un filtro de
     * desplazamiento sobre la imagen entera, sin copias ni máscaras. `vx` en px/s (cuánto corre el ruido), `fuerza` en
     * px de desplazamiento, `frec` = [horizontal, vertical] del ruido; la franja despierta en `en` (tarda `dura`). Con
     * `x0`/`x1` se limita también a lo ancho (un río, una laguna dentro de un paisaje).
     */
    agua: z.array(z.object({
      y0: z.number(), y1: z.number(), x0: z.number().optional(), x1: z.number().optional(), vx: z.number().default(20), fuerza: z.number().default(10),
      frec: z.tuple([z.number(), z.number()]).default([0.01, 0.04]), octavas: z.number().int().default(2), suave: z.number().default(14),
      en: z.number().default(0), dura: z.number().positive().default(1.2), semilla: z.number().default(3),
    })).optional(),
    /** Plano en 3D, como en Photoshop: la capa se inclina en perspectiva (grados). */
    plano: z.object({ rx: z.number().default(0), ry: z.number().default(0), persp: z.number().default(1400) }).optional(),
    /**
     * Profundidad (Gerson: «que se vea que estás entrando al mundo»). 0 es el plano de la mesa; negativo, más lejos
     * (el cielo, el fondo); positivo, más cerca de la cámara (un recorte de escenografía en primer plano). Al acercarse
     * o al panear, lo cercano crece y se corre más que lo lejano: paralaje. A escala 1 todo se ve como se compuso.
     */
    z: z.number().min(-4).max(0.6).default(0),
    /** Corrección de color de la capa, para que un recorte de otra fuente no se vea mal pegado. */
    ajuste: z.object({ brillo: z.number().default(1), contraste: z.number().default(1), saturacion: z.number().default(1), tono: z.number().default(0), sepia: z.number().default(0) }).optional(),
    /**
     * Lo de atrás, atrás (§20.8): desenfoque en px para una capa que queda detrás de lo que se nombra. Encarece el render
     * según el tamaño de la capa: en un fondo a cuadro completo, no pasar de 2–3 px.
     */
    desenfoque: z.number().min(0).max(12).optional(),
    /** Imagen: se recorta a este polígono (puntos [x, y] en % de la caja de la imagen; pueden salirse de 0–100): un fondo partido en diagonal (Ep. 1, G7). */
    poligono: z.array(z.tuple([z.number(), z.number()])).min(3).optional(),
    /** Texto sin cartela sobre una imagen: un resplandor del color dado alrededor de la letra, para llegar a contraste sin tapar la ilustración (Ep. 1, G8). */
    halo: z.string().optional(),
    /** Imagen: se voltea en horizontal (el barco que tiene que ir hacia el otro lado; el lado que falta en la hoja). */
    voltea: z.boolean().optional(),
    /** A qué lugar pertenece la capa (cada lugar mide 2000 px) cuando su `x` de partida está fuera de él: lo que entra caminando desde fuera del cuadro. */
    lugarX: z.number().optional(),
    /** Sombra de contacto debajo del objeto (lo que se apoya en el suelo, el agua o la mesa no flota). */
    piso: z.boolean().default(false),
    /**
     * Regla de tiempo (reemplaza a la flecha suelta: diseño y animación, «orientación»): una línea fina que se dibuja de
     * `anios[0]` a `anios[1]`, con marcas de década y las fechas que importan, cada una con su rótulo y su segundo.
     */
    anios: z.tuple([z.number(), z.number()]).optional(),
    marcas: z.array(z.object({ anio: z.number(), texto: z.string().optional(), en: z.number().optional(), arriba: z.boolean().default(true) })).optional(),
    /** Dispersión (la regresión dibujada en tinta): puntos que caen, la recta que mejor pasa y los residuos. */
    recta: z.number().optional(),
    residuos: z.number().optional(),
    pendiente: z.number().default(0.55),
    ruido: z.number().default(0.16),
    /** Ejes con nombre (Gerson, 2026-12-13: «no tiene ningún eje y no explica nada»): rótulo de cada eje, con flecha y marcas. */
    ejes: z.object({ x: z.string(), y: z.string(), marcas: z.number().int().min(0).default(5) }).optional(),
    /** Hoja cuadriculada (caja): lado del cuadrito en px; las líneas son de tinta muy clara. */
    cuadricula: z.number().positive().optional(),
    /** Partículas (lo que flota en el agua): `n` puntos que corren a `vel` px/s dentro de w × h, con una estela de largo `estela` segundos. */
    estela: z.number().default(0),
    /** Aves: velocidad media (px/s, negativa vuela a la izquierda), tamaño y semilla; el área es x, y, w, h. */
    vel: z.number().default(40),
    semilla: z.number().default(7),
    /**
     * Datos propios de una capa del expediente (corcho, pieza, relación, hilo, acta, mascota, recorte, sorpresa): los lee
     * `expediente.tsx`, que documenta cada campo. Van aparte para no mezclarlos con los de las capas de siempre.
     */
    datos: z.record(z.string(), z.unknown()).optional(),
    /** Imagen: documento generado con IA que muestra un texto real encima → rótulo RECREACIÓN en una esquina (§14). */
    recreacion: z.union([z.boolean(), z.enum(['abajo-der', 'abajo-izq', 'arriba-der', 'arriba-izq'])]).optional(),
    hijos: z.array(esquemaCapa).optional(),
  }),
);

export const esquema = z.object({
  /** Color del fondo detrás de todo (antes de las capas). */
  fondo: color.default('#1c1b19'),
  capas: z.array(esquemaCapa).min(1),
  /** La cámara: de dónde a dónde mira (centro del mundo y escala), cada movimiento con su beat y su motivo en `camara`. */
  camara: z.array(z.object({ en: z.number(), dura: z.number().positive().default(1.5), x: z.number(), y: z.number(), escala: z.number().positive().default(1), peso: peso.default('pesado'),
    /** La escala se interpola en logaritmo: un acercamiento grande (entrar en una foto del corcho) avanza parejo y no se precipita al final. */
    log: z.boolean().optional() })).default([]),
  /**
   * Obturador de cámara (Gerson, 2026-12-12: «las transiciones necesitan más frames»). En un paneo rápido la mesa salta
   * decenas de píxeles por cuadro (hasta 124 en el viaje Lima → piscina del Prólogo) y se ve a saltos. Con `obturador`, cada
   * cuadro en que la cámara se mueve más de `umbral` px se compone con submuestras intermedias, como el obturador de una
   * cámara de cine (`angulo` 180° = medio cuadro de recorrido). Las submuestras salen del recorrido: una cada `paso` px,
   * hasta `max`. Con la cámara quieta no cambia nada. Opcional: sin él, la escena se dibuja como siempre.
   */
  obturador: z.object({ angulo: z.number().min(0).max(360).default(180), umbral: z.number().default(16), paso: z.number().positive().default(8), max: z.number().int().min(2).max(24).default(12) }).optional(),
  /**
   * Giro de la cámara sobre su eje en los paneos (Gerson, 2026-12-12: «como si la cámara se desplazara moviéndose o girando
   * sobre su eje»). Mientras la cámara corre de lado, el mundo se inclina en perspectiva hacia donde va, como una cámara que
   * gira para mirar: el ángulo crece con la velocidad del paneo (`v0` px por cuadro dan ~76 % de `max` grados) y vuelve a
   * cero al llegar. `persp` es la distancia focal en px (1660 ≈ 60° de campo). Lo que el giro descubre en los bordes se tapa
   * con un leve acercamiento. Con la cámara quieta no cambia nada.
   */
  giro: z.object({ max: z.number().min(0).max(20).default(6), v0: z.number().positive().default(60), persp: z.number().positive().default(1660) }).optional(),
  /** Encuadre inicial. */
  inicio: z.object({ x: z.number().default(960), y: z.number().default(540), escala: z.number().positive().default(1) }).default({ x: 960, y: 540, escala: 1 }),
  /**
   * Corrección de color de la escena, igual para todo lo que está en la mesa: las imágenes vienen de fuentes
   * distintas (galería, Higgsfield, VectorCraft, grabados) y así se ven de un solo mundo. `calidez` es un
   * baño ocre (0–1) y `negros` levanta o hunde las sombras.
   */
  grado: z.object({
    contraste: z.number().default(1.06),
    saturacion: z.number().default(0.86),
    brillo: z.number().default(0.97),
    calidez: z.number().min(0).max(1).default(0.14),
    negros: z.number().min(0).max(1).default(0.06),
  }).default({ contraste: 1.06, saturacion: 0.86, brillo: 0.97, calidez: 0.14, negros: 0.06 }),
  /** Efectos de sonido, cada uno en su segundo. */
  sfx: z.array(z.object({ en: z.number(), nombre: z.string(), volumen: z.number().default(0.5), dura: z.number().optional() })).default([]),
  /**
   * El riel de cuadro de la serie (Gerson, 2026-12-09): la misma tira de los episodios (`RielCuadro` de
   * components/expediente/Linea.tsx), arriba del cuadro y fija en pantalla, con su cursor de latón, la memoria de las fechas
   * ya dichas y los rótulos de abajo. Lo arma el constructor desde un `linea.json` (mismo esquema que el del motor del riel).
   */
  riel: z.object({
    linea: esquemaLinea,
    /** Entra (se baja desde el borde de arriba) en este segundo; −1: ya estaba (viene de la escena anterior). */
    en: z.number().default(-1),
    sale: z.number().optional(),
    cursor: z.object({ ano: z.number(), mueve: z.array(z.object({ en: z.number(), dura: z.number().positive(), ano: z.number(), peso: peso.default('solemne') })).default([]) }),
    /** Lo que dice el rótulo del cursor en cada ventana (sin rótulo: el año del cursor). */
    rotulos: z.array(z.object({ desde: z.number(), hasta: z.number(), texto: z.string() })).default([]),
    memoria: z.object({
      marcas: z.array(z.object({ ano: z.number(), texto: z.string(), en: z.number(), sale: z.number().optional() })).default([]),
      cuentas: z.array(z.object({ de: z.number(), a: z.number(), texto: z.string(), en: z.number(), sale: z.number().optional() })).default([]),
    }).default({ marcas: [], cuentas: [] }),
    abajo: z.array(z.object({ ano: z.number(), texto: z.string(), en: z.number(), sale: z.number().optional(), iconos: z.array(z.string()).default([]), fila: z.number().int().min(0).max(1).default(0),
      ancla: z.enum(['izq', 'der', 'centro']).default('centro') })).default([]),
    /** Baja a 75 % en esas ventanas: una imagen le llega al borde (§20.2 del expediente). */
    tenue: z.array(z.tuple([z.number(), z.number()])).default([]),
    /** No va en esas ventanas (se sube y vuelve a bajar). */
    oculto: z.array(z.tuple([z.number(), z.number()])).default([]),
  }).optional(),
  /** Rótulos comunes (los dibuja VideoLargo encima). */
  rotulos: z.array(z.unknown()).optional(),
});

export type Capa = z.infer<typeof esquemaCapa> & Record<string, never>;

export const beats = {};

export const ejemplo: Ejemplo<typeof esquema> = {
  duracion_s: 6,
  cola_s: 0,
  beats: {},
  props: {
    fondo: '#2a2420',
    capas: [
      { tipo: 'velo', color: '#3b3027', opacidad: 1 },
      { tipo: 'pila', src: 'imagenes/chatgpt/obj-04-vale.png', x: 960, y: 640, w: 420, n: 5, pasos: [{ en: 1.5, n: 24, dura: 2.5 }], dy: -9 },
      { tipo: 'texto', texto: 'EJEMPLO', x: 960, y: 200, size: 60, color: 'papel', en: 0.5 },
    ],
  },
};
