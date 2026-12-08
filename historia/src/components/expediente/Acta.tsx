import { useVideoConfig } from 'remotion';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { Papel } from '../atmosfera/Papel';
import { FiltroDesgaste } from '../graficos/svg';
import { espaciado, fuente } from '../../estilo/fuentes';
import { ConCifras } from '../texto/Cifras';
import { textura } from '../../estilo/recursos';
import { TINTA } from './Corcho';
import { BANDOS, MarcoBando, PestanaBando, type Bando } from './Bandos';
import { sombraCaja } from './sombras';
import { FotoExpediente, type FotoProps } from './Foto';

/**
 * El acta por personaje (DIRECCION_EXPEDIENTE §3): una hoja de reporte sobre una carpeta de manila. Cada campo se escribe
 * a máquina cuando la voz lo dice (`en` de cada campo, de los beats de la escena) y el acta se cierra con el sello de
 * «qué le pasó». Los datos vienen tal cual de `videos/expediente/reparto.json` (ninguno se escribe aquí).
 *
 * Adaptada de la referencia (ficha-acta.png), no copiada: de allá se toma la carpeta, la foto con clip y la grilla de
 * casillas; los campos son los del canal y la hoja es papel de la serie.
 */

export type CampoActa = {
  etiqueta: string;
  /** Vacío = campo pendiente: el acta está abierta y ese dato llega en otro episodio (se ve la línea en blanco). */
  valor: string;
  en: number;
  /** segunda línea, más chica (equivalencia, nota). */ nota?: string;
};

/**
 * Tonos de sello del sistema viejo (Ep. 2 A3 y anteriores). Quedan solo para leer datos ya escritos: `claseDe()` los
 * traduce a una clase. Desde el 3 de diciembre de 2026 (DIRECCION_EXPEDIENTE §24) el color de un sello no dice el
 * veredicto: lo dice la forma, y la palabra dice cuál.
 */
export type TonoSello = 'rojo' | 'apagado' | 'tinta' | 'azul' | 'ocre' | 'gris' | 'continua';

/**
 * Clase de un sello (§24.1), por forma:
 * - `estado`: pena o decisión del Estado (SEPARADO DEL CARGO, DEPUESTO, ABSUELTO): rectángulo de marco grueso.
 * - `represalia`: lo que le hicieron a quien denunció (ACUSADO a Ulloa, PRESO a Alasta): óvalo de doble filete.
 * - `hueco`: un hueco del registro (SIN PENA REGISTRADA, EL LIBRO NO LO DICE): marco punteado, letra 500, tinta al 80 %.
 * - `impune`: el juicio del canal con fuente (IMPUNE): rectángulo de marco grueso, el ÚNICO sello rojo.
 * - `sigue`: el caso sigue en otro episodio (CONTINÚA EN EL EP. N): banderín que apunta a la derecha.
 * Todos en tinta negra salvo `impune`; ningún sello usa el azul ni el almagre, que son de los bandos.
 */
export type ClaseSello = 'estado' | 'represalia' | 'hueco' | 'impune' | 'sigue';
export const CLASES_SELLO: ClaseSello[] = ['estado', 'represalia', 'hueco', 'impune', 'sigue'];

/** `clase` manda; `tono` es del sistema viejo (el Ep. 2 todavía lo escribe) y solo se traduce. */
export type SelloActa = { texto: string; en: number; clase?: ClaseSello; tono?: TonoSello };

/** La clase de un sello escrito con el sistema nuevo o con el viejo. */
export const claseDe = (s: { texto: string; clase?: ClaseSello; tono?: TonoSello }): ClaseSello => {
  if (s.clase) return s.clase;
  if (s.texto.trim().toUpperCase() === 'IMPUNE') return 'impune';
  if (s.tono === 'continua') return 'sigue';
  if (s.tono === 'apagado') return 'hueco';
  return 'estado';
};

/** El sello chico CONTINÚA en el margen de un acta ya sellada; `tachaEn`: el corrector lo tacha cuando el caso se cierra. */
export type ContinuaActa = { texto: string; en: number; tachaEn?: number };

/** Tinta de todos los sellos (medida sobre la hoja `#efe7d6`: 15,5:1) y el rojo, solo para IMPUNE (5,2:1). */
export const TINTA_SELLO = '#1e1712';
export const ROJO_SELLO = '#b3261e';
/** El parche de papel que lleva el sello fuera del acta (§24.1): el mismo papel de la hoja, al 88 %. */
export const PARCHE = { color: '#efe7d6', opacidad: 0.88 };
/** Etiquetas de las casillas: ocre oscuro sobre el papel (medido 5,9:1; el ocre del canal, 2,0:1, no alcanza). */
const ETIQUETA = '#6b5332';
const ROJO_CORRECTOR = '#b3261e';

/**
 * Cómo se entinta cada clase. `marco` y `filete` en unidades del dibujo (380 × 190); `opacidad`: la de la tinta ya
 * asentada; `espaciado`: letter-spacing en unidades del dibujo.
 */
export const ENTINTADO: Record<Exclude<ClaseSello, 'sigue'>, { marco: number; raya?: string; filete: number; peso: number; opacidad: number; desgaste: number; espaciado: number }> = {
  estado: { marco: 9, filete: 3, peso: 700, opacidad: 0.92, desgaste: 0.3, espaciado: 2 },
  impune: { marco: 9, filete: 3, peso: 700, opacidad: 0.92, desgaste: 0.3, espaciado: 2 },
  represalia: { marco: 7, filete: 2.6, peso: 700, opacidad: 0.92, desgaste: 0.28, espaciado: 2 },
  hueco: { marco: 4.5, raya: '16 8', filete: 1.8, peso: 500, opacidad: 0.8, desgaste: 0.26, espaciado: 4 },
};

/**
 * El sello según `que_le_paso` y su base (reparto.json, convenciones). Con base INF (lectura nuestra porque el libro no
 * registra pena) el sello NO dice «IMPUNE»: dice «SIN PENA REGISTRADA», que es un hueco del registro (Gerson,
 * 2026-12-01, DIRECCION_EXPEDIENTE §3 y §13). `bando`: el de la persona; si denunció, lo que le pasó es una represalia.
 */
export const selloDe = (queLePaso: string, base: string, bando?: string | null): { texto: string; clase: ClaseSello } => {
  const denuncio = bando === 'denuncio';
  if (queLePaso === 'impune') return base === 'INF' ? { texto: 'SIN PENA REGISTRADA', clase: 'hueco' } : { texto: 'IMPUNE', clase: 'impune' };
  if (queLePaso === 'sin_pena_registrada') return { texto: 'SIN PENA REGISTRADA', clase: 'hueco' };
  if (queLePaso === 'castigado') return { texto: 'CASTIGADO', clase: denuncio ? 'represalia' : 'estado' };
  if (queLePaso === 'absuelto') return { texto: 'ABSUELTO', clase: 'estado' };
  if (queLePaso === 'ascendido') return { texto: 'ASCENDIDO', clase: 'estado' };
  if (queLePaso === 'murio_antes') return { texto: 'MURIÓ ANTES DEL JUICIO', clase: 'hueco' };
  return { texto: 'EL LIBRO NO LO DICE', clase: 'hueco' };
};

/**
 * CONTINÚA (DIRECCION_EXPEDIENTE §14): el acta no se cierra en este episodio. `episodio` es el número del episodio donde
 * sigue el caso («CONTINÚA EN EL EP. 3»). Sirve como sello principal de un acta abierta o, con `continua`, como sello chico
 * al margen de un acta que ya tiene el suyo.
 */
export const selloContinua = (episodio: number | string): { texto: string; clase: ClaseSello } => ({ texto: `CONTINÚA EN EL EP. ${episodio}`, clase: 'sigue' });

/** Parte en dos por la mitad de las palabras (o deja una línea si son una o dos). */
const enDos = (texto: string): string[] => {
  const p = texto.split(' ');
  if (p.length <= 2) return [texto];
  const corte = Math.ceil(p.length / 2);
  return [p.slice(0, corte).join(' '), p.slice(corte).join(' ')];
};

/**
 * Parte el texto de un sello en renglones: por el «·» si lo hay (DESTITUIDO · 1831), y si lo de antes del «·» es largo,
 * también eso en dos (MINISTRO DE / HACIENDA / 1843): tres renglones grandes se leen mejor que dos apretados.
 * `scripts/riel_compone.py` (`sello_letra`) repite esta cuenta para saber qué letra tendrá el sello en pantalla.
 */
export const renglones = (texto: string): string[] => {
  if (texto.includes(' · ')) {
    const i = texto.indexOf(' · ');
    const antes = texto.slice(0, i);
    return [...(antes.length > 13 ? enDos(antes) : [antes]), texto.slice(i + 3)];
  }
  return enDos(texto);
};

/** Ancho útil del renglón (unidades del dibujo): el óvalo deja menos sitio que el rectángulo. */
const UTIL: Record<Exclude<ClaseSello, 'sigue'>, number> = { estado: 316, impune: 316, hueco: 316, represalia: 270 };
/** Oswald en mayúsculas: hasta 0,56 em por letra a 700 (medido con PIL sobre `Oswald-VF.ttf`, 3 de diciembre de 2026). */
const EM_OSWALD = 0.56;

/** Tamaño de letra de un sello (unidades del dibujo). La letra se achica hasta que el renglón entra; nunca se comprime. */
export const letraSello = (texto: string, clase: ClaseSello): number => {
  if (clase === 'sigue') return Math.min(44, 330 / (texto.length * 0.5));
  const tinta = ENTINTADO[clase];
  const lineas = renglones(texto);
  const n = lineas.length;
  const base = n > 2 ? 42 : n > 1 ? (tinta.raya ? 46 : 50) : 70;
  const largo = Math.max(...lineas.map((l) => l.length));
  return Math.min(base, (UTIL[clase] - tinta.espaciado * largo) / (largo * EM_OSWALD));
};

/** La forma del sello (marco y filetes) en el dibujo de 380 × 190. `relleno`: el parche, con la misma forma. */
const Forma: React.FC<{ clase: Exclude<ClaseSello, 'sigue'>; color: string; relleno?: string }> = ({ clase, color, relleno }) => {
  const t = ENTINTADO[clase];
  if (relleno) {
    return clase === 'represalia' ? <ellipse cx={190} cy={95} rx={188} ry={93} fill={relleno} /> : <rect x={1} y={1} width={378} height={188} rx={12} fill={relleno} />;
  }
  if (clase === 'represalia') {
    return (
      <>
        <ellipse cx={190} cy={95} rx={182} ry={87} fill="none" stroke={color} strokeWidth={t.marco} />
        <ellipse cx={190} cy={95} rx={168} ry={74} fill="none" stroke={color} strokeWidth={t.filete} />
      </>
    );
  }
  return (
    <>
      <rect x={6} y={6} width={368} height={178} rx={10} fill="none" stroke={color} strokeWidth={t.marco} strokeDasharray={t.raya} />
      <rect x={20} y={20} width={340} height={150} rx={5} fill="none" stroke={color} strokeWidth={t.filete} />
      {t.raya ? <rect x={27} y={27} width={326} height={136} rx={4} fill="none" stroke={color} strokeWidth={t.filete} /> : null}
    </>
  );
};

/**
 * Un sello entintado (380 × 190 de dibujo; el banderín, 460 × 120). La letra se achica si el renglón no cabe y nunca se
 * comprime ni se estira (el texto que se lee no se deforma, §4). `soporte`: `papel` pone debajo un parche de papel con la
 * misma forma (fuera del acta, el sello lleva su propio fondo: §24.1); `directo`, sobre la hoja del acta. `tinta`
 * (0–1): cuánto se asentó la tinta (la sube `SelloCae`). `parche` (0–1): opacidad del parche (llega antes que la tinta).
 */
export const SelloTinta: React.FC<{ id: string; texto: string; clase?: ClaseSello; tono?: TonoSello; ancho: number; semilla: number; soporte?: 'papel' | 'directo'; tinta?: number; parche?: number }> = ({
  id, texto, clase: claseDada, tono, ancho, semilla, soporte = 'directo', tinta: kTinta = 1, parche = 1 }) => {
  const clase = claseDe({ texto, clase: claseDada, tono });
  if (clase === 'sigue') return <Banderin id={id} texto={texto} ancho={ancho} semilla={semilla} soporte={soporte} tinta={kTinta} parche={parche} />;
  const color = clase === 'impune' ? ROJO_SELLO : TINTA_SELLO;
  const t = ENTINTADO[clase];
  const lineas = renglones(texto);
  const n = lineas.length;
  const tam = letraSello(texto, clase);
  const alto = (ancho * 190) / 380;
  return (
    <div style={{ position: 'relative', width: ancho, height: alto }}>
      {soporte === 'papel' && parche > 0 ? (
        <svg viewBox="0 0 380 190" width={ancho} height={alto} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: PARCHE.opacidad * parche }}>
          <Forma clase={clase} color={color} relleno={PARCHE.color} />
        </svg>
      ) : null}
      <svg viewBox="0 0 380 190" width={ancho} height={alto} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', mixBlendMode: 'multiply', display: 'block' }}>
        <defs><FiltroDesgaste id={id} semilla={semilla} desgaste={t.desgaste} /></defs>
        <g filter={`url(#${id})`} opacity={t.opacidad * kTinta}>
          <Forma clase={clase} color={color} />
          {lineas.map((l, i) => {
            // renglones centrados en el sello (alto de renglón 1,12 em; la línea base va 0,36 em debajo del centro)
            const y = 95 + (i - (n - 1) / 2) * tam * 1.12 + tam * 0.36;
            return (
              <text key={i} x={190} y={y} textAnchor="middle" fill={color} fontFamily={fuente.afiche} fontWeight={t.peso} fontSize={tam} letterSpacing={t.espaciado}
                style={{ fontVariantNumeric: 'lining-nums' }}>{l}</text>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

/**
 * El sello CONTINÚA: un banderín que apunta a la derecha (hacia el episodio que viene), en tinta negra como todos (§24.1),
 * con un filete y una flecha chica antes del texto. Su forma no se parece a ningún sello de pena.
 */
const Banderin: React.FC<{ id: string; texto: string; ancho: number; semilla: number; soporte: 'papel' | 'directo'; tinta: number; parche: number }> = ({ id, texto, ancho, semilla, soporte, tinta, parche }) => {
  const color = TINTA_SELLO;
  const W = 460, H = 120;
  const tam = letraSello(texto, 'sigue');
  const contorno = `M6 6 L${W - 62} 6 L${W - 6} ${H / 2} L${W - 62} ${H - 6} L6 ${H - 6} Z`;
  return (
    <div style={{ position: 'relative', width: ancho, height: (ancho * H) / W }}>
      {soporte === 'papel' && parche > 0 ? (
        <svg viewBox={`0 0 ${W} ${H}`} width={ancho} height={(ancho * H) / W} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: PARCHE.opacidad * parche }}>
          <path d={contorno} fill={PARCHE.color} stroke={PARCHE.color} strokeWidth={8} strokeLinejoin="round" />
        </svg>
      ) : null}
      <svg viewBox={`0 0 ${W} ${H}`} width={ancho} height={(ancho * H) / W} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', mixBlendMode: 'multiply', display: 'block' }}>
        <defs><FiltroDesgaste id={id} semilla={semilla} desgaste={0.24} /></defs>
        <g filter={`url(#${id})`} opacity={0.93 * tinta}>
          <path d={contorno} fill="none" stroke={color} strokeWidth={7} strokeLinejoin="round" />
          <path d={`M18 18 L${W - 68} 18 L${W - 22} ${H / 2} L${W - 68} ${H - 18} L18 ${H - 18} Z`} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
          <path d={`M34 ${H / 2} L64 ${H / 2} M54 ${H / 2 - 11} L66 ${H / 2} L54 ${H / 2 + 11}`} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <text x={80} y={H / 2 + tam * 0.36} fill={color} fontFamily={fuente.afiche} fontWeight={600} fontSize={tam} letterSpacing={2} style={{ fontVariantNumeric: 'lining-nums' }}>{texto}</text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Cómo cae un sello (§24.3), en tres tiempos: el parche de papel llega 2 cuadros antes; el sello cae hacia la cámara (no
 * se deforma: se pasa de tamaño y vuelve, `tenso`, 0,16 s); al tocar, la tinta está al 70 % y sube a lo pleno en 0,25 s
 * (`natural`): se asienta en el papel. Devuelve las tres cantidades para `SelloTinta` y la escala del bloque.
 */
export const caidaSello = (t: number, en: number, fps: number) => {
  const dos = 2 / fps;
  const kParche = tramo(t, en - 0.16 - dos, 0.16, 'tenso');
  const ks = tramo(t, en - 0.16, 0.16, 'tenso');
  return {
    visible: kParche > 0,
    parche: clamp(kParche * 2.5),
    escalaParche: mix(1.5, 1, kParche),
    escala: mix(1.7, 1, ks) + asienta(t, en, 0.06, 30, 12),
    tinta: clamp(ks * 2.5) * mix(0.7 / 0.92, 1, tramo(t, en, 0.25, 'natural')),
  };
};

/**
 * Un sello que cae, con su parche (`soporte="papel"`) o sobre la hoja (`directo`). `x`, `y`: esquina de arriba a la
 * izquierda (o el centro, con `centrado`). `apaga` lo deja más tenue (el primer paso de un sello de dos pasos).
 */
export const SelloCae: React.FC<{ t: number; en: number; x: number | string; y: number | string; ancho: number; rot: number; apaga?: number; centrado?: boolean;
  texto: string; clase?: ClaseSello; tono?: TonoSello; id: string; semilla: number; soporte?: 'papel' | 'directo'; children?: React.ReactNode }> = ({
  t, en, x, y, ancho, rot, apaga = 0, centrado = false, texto, clase, tono, id, semilla, soporte = 'directo', children }) => {
  const { fps } = useVideoConfig();
  const c = caidaSello(t, en, fps);
  if (!c.visible) return null;
  const base = `${centrado ? 'translate(-50%, -50%) ' : ''}rotate(${rot}deg)`;
  const capa = (escala: number, hijos: React.ReactNode) => (
    <div style={{ position: 'absolute', left: x, top: y, width: ancho, transform: `${base} scale(${escala})`, transformOrigin: '50% 50%', opacity: 1 - apaga }}>{hijos}</div>
  );
  return (
    <>
      {soporte === 'papel' ? capa(c.escalaParche, <SelloTinta id={`${id}-p`} texto={texto} clase={clase} tono={tono} ancho={ancho} semilla={semilla} soporte="papel" parche={c.parche} tinta={0} />) : null}
      {capa(c.escala, <><SelloTinta id={id} texto={texto} clase={clase} tono={tono} ancho={ancho} semilla={semilla} tinta={c.tinta} />{children}</>)}
    </>
  );
};

/** Texto a máquina: aparece letra por letra desde `en` a `cps` letras por segundo. */
const aMaquina = (texto: string, t: number, en: number, cps: number): string => texto.slice(0, Math.max(0, Math.floor((t - en) * cps)));

export type ActaProps = {
  t: number;
  encabezado: string;
  /** Subtítulo del encabezado (episodio). */
  sub?: string;
  foto: FotoProps;
  /** Nombre y cargo van junto a la foto; el resto, en filas. */
  nombre: CampoActa;
  cargo: CampoActa;
  /** Etiqueta del campo de cargo (M1, Ep. 3: `CARGO`); por defecto `CARGO Y AÑOS`. */
  etiquetaCargo?: string;
  filas: CampoActa[];
  /**
   * Qué le pasó. Sin sello, el acta queda **abierta**: el lugar del sello se ve vacío (un recuadro punteado) y los campos
   * con `valor` vacío, en blanco. Un sello con tono `continua` (`selloContinua()`) es el banderín grande de un caso que
   * sigue sin veredicto. Con dos sellos, el **sello de dos pasos** (DESTITUIDO · 1831 → MINISTRO DE HACIENDA · 1843): el
   * primero se aclara cuando cae el segundo y el corrector traza una flecha del uno al otro (lo que vino después).
   */
  sello?: SelloActa | SelloActa[];
  /** Sello chico CONTINÚA al margen de un acta que ya tiene su sello (`selloContinua(n).texto`). */
  continua?: ContinuaActa;
  /** Velocidad de la máquina (letras por segundo). En un episodio la da la voz; 40 deja leer a 17 l/s sin esperar. */
  cps?: number;
  /** Segundo en que entra la carpeta (cae sobre la mesa). */
  entra?: number;
  /**
   * Sin la mesa de madera de fondo: la carpeta sola, para clavarla en el corcho (Ep. 1 A3). La carpeta no cae: la deja
   * caer quien la clava.
   */
  sinMesa?: boolean;
  /** Acta con muchos campos (el acta de un denunciante, B6 del Ep. 1): letra y renglones más chicos para que entren nueve filas. */
  densa?: boolean;
  /**
   * Bando del expediente (DIRECCION_EXPEDIENTE §17.4; `Bandos.tsx`): al abrirlo se ve de inmediato si es de alguien que robó
   * o de alguien que denunció. Tiñe la franja de la cabecera y el marco de la foto, y pone la pestaña con su forma y su
   * palabra (INVESTIGADO, de esquina cortada, a la izquierda; DENUNCIÓ, de lomo redondo, a la derecha). `doble`: las dos.
   * Sale del reparto y solo con respaldo del libro; sin bando, el acta queda como antes.
   */
  bando?: Bando | null;
  /** La fuente del acta (DIRECCION_EXPEDIENTE §24.8): chica, en la esquina de abajo a la derecha de la hoja, no como campo. */
  referencia?: string;
};

export const Acta: React.FC<ActaProps> = ({ t, encabezado, sub, foto, nombre, cargo, etiquetaCargo, filas, sello, continua, cps = 40, entra = 0, sinMesa = false, densa = false, bando = null, referencia }) => {
  const bandos: ('investigado' | 'denuncio')[] = bando === 'doble' ? ['investigado', 'denuncio'] : bando === 'acusado' ? ['investigado'] : bando ? [bando] : [];
  const kE = sinMesa ? 1 : tramo(t, entra, 0.55, 'tenso');
  const sellos = sello === undefined ? [] : Array.isArray(sello) ? sello : [sello];
  const dosPasos = sellos.length > 1;
  // el golpe de cada sello mueve apenas la hoja (papel sobre carpeta: no se deforma, se sacude 2 px)
  const golpe = [...sellos.map((s) => s.en), ...(continua ? [continua.en] : [])].reduce((g, en) => g + asienta(t, en, 2.2, 38, 16), 0);
  // el texto completo ocupa su lugar desde el principio (invisible) y la máquina escribe encima: nada se corre al escribir
  const reserva = (completo: React.ReactNode, escrito: React.ReactNode, estilo: React.CSSProperties) => (
    <div style={{ position: 'relative', ...estilo }}>
      <div style={{ visibility: 'hidden' }}>{completo || ' '}</div>
      <div style={{ position: 'absolute', left: 0, top: 0, right: 0 }}>{escrito}</div>
    </div>
  );
  // campo pendiente (acta abierta): una línea en blanco, punteada, del alto de un renglón
  const enBlanco = (tam: number) => <div style={{ height: tam * 1.22, width: '62%', borderBottom: `2px dotted ${ETIQUETA}99` }} />;
  // en IM Fell, las cifras van alineadas como en el resto del episodio (§24.2·1): «ANTONIO DE ULLOA (1716-1795)» salía con
  // las cifras de estilo antiguo (auditoría tipográfica 2026-12-08)
  const campo = (c: CampoActa, tam: number, fam: string = fuente.maquina) => {
    if (c.valor === '') return enBlanco(tam);
    const escrito = aMaquina(c.valor, t, c.en, cps);
    const imp = fam === fuente.imprenta;
    return reserva(imp ? <ConCifras texto={c.valor} /> : c.valor, imp ? <ConCifras texto={escrito} /> : escrito, { fontFamily: fam, fontSize: tam, color: TINTA, lineHeight: 1.22 });
  };
  // cuatro cuerpos en el acta (auditoría tipográfica 2026-12-08): nombre 46, encabezado 34, cargo y filas 28, etiquetas 22;
  // antes eran seis, y el encabezado (igual en todas las actas) pesaba lo mismo que el nombre
  const etiqueta = (s: string) => <div style={{ fontFamily: fuente.imprenta, fontSize: densa ? 18 : 22, color: ETIQUETA, letterSpacing: espaciado.etiqueta, lineHeight: 1, marginBottom: densa ? 2 : 4 }}>{s}</div>;
  // dónde cae cada sello: uno solo, como siempre; dos pasos, el primero más arriba y el segundo debajo, girado al revés
  const lugar = (i: number) => (dosPasos
    ? (i === 0 ? { x: 46, y: 636, ancho: 280, rot: -7 } : { x: 58, y: 778, ancho: 280, rot: 3 })
    : { x: 50, y: 640, ancho: 330, rot: -10 });
  const segundo = dosPasos ? sellos[1] : undefined;
  const apagaPrimero = segundo ? 0.45 * tramo(t, segundo.en, 0.3, 'natural') : 0;
  const kFlecha = segundo ? tramo(t, segundo.en + 0.25, 0.4, 'ligero') : 0;
  const kTachaC = continua?.tachaEn === undefined ? 0 : tramo(t, continua.tachaEn, 0.4, 'tenso');
  return (
    <div style={{ position: 'absolute', inset: 0, background: sinMesa ? undefined : '#241c15', overflow: sinMesa ? 'visible' : 'hidden' }}>
      {/* la mesa: madera oscura con luz de lámpara */}
      {sinMesa ? null : <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 80% at 40% 30%, #4a3624 0%, #2a1f16 70%, #17110c 100%)' }} />}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${(1 - kE) * -60}px) scale(${mix(1.06, 1, kE)})`, opacity: clamp(kE * 2) }}>
        {/* carpeta de manila: tapa de atrás con su pestaña */}
        <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
          <defs>
            <pattern id="acta-papel" patternUnits="userSpaceOnUse" width={1024} height={1024}><image href={textura.papel} width={1024} height={1024} /></pattern>
          </defs>
          <g transform="rotate(1.4 960 540)">
            <path d="M190 120 L560 120 L600 70 L860 70 L900 120 L1730 120 L1730 1040 L190 1040 Z" fill="#c4a066" />
            <path d="M190 120 L560 120 L600 70 L860 70 L900 120 L1730 120 L1730 1040 L190 1040 Z" fill="url(#acta-papel)" style={{ mixBlendMode: 'multiply' }} opacity={0.55} />
            <path d="M190 120 L560 120 L600 70 L860 70 L900 120 L1730 120" fill="none" stroke="#8a6a3a" strokeWidth={3} />
          </g>
        </svg>
        {/* la hoja del acta */}
        <div style={{ position: 'absolute', left: 250, top: 112, width: 1420, height: 930, transform: `rotate(-0.8deg) translateY(${golpe}px)`, boxShadow: `${sombraCaja(3)}, ${sombraCaja(46)}` }}>
          <Papel color="#efe7d6" envejecido={0.22} />
          {/* el bando: franja de color en el canto de arriba y la pestaña que sobresale de la hoja */}
          {bandos.length ? (
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 18,
              background: bando === 'doble' ? `linear-gradient(90deg, ${BANDOS.investigado.color} 0%, ${BANDOS.investigado.color} 49.7%, #efe7d6 49.7%, #efe7d6 50.3%, ${BANDOS.denuncio.color} 50.3%, ${BANDOS.denuncio.color} 100%)` : BANDOS[bandos[0]].color }} />
          ) : null}
          {bandos.map((b) => (
            <div key={b} style={{ position: 'absolute', bottom: '100%', marginBottom: -1, [BANDOS[b].lado === 'izq' ? 'left' : 'right']: 40 }}>
              <PestanaBando bando={b} tam={34} />
            </div>
          ))}
          {/* encabezado */}
          <div style={{ position: 'absolute', left: 56, right: 56, top: 34, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderBottom: `3px double ${ETIQUETA}`, paddingBottom: 12 }}>
            <div style={{ fontFamily: fuente.imprenta, fontSize: 34, color: TINTA, letterSpacing: espaciado.imprenta }}>{encabezado}</div>
            {sub ? <div style={{ fontFamily: fuente.maquina, fontSize: 26, color: ETIQUETA }}>{sub}</div> : null}
          </div>
          {/* columna de la foto */}
          <div style={{ position: 'absolute', left: 60, top: 140 }}>
            <MarcoBando bando={bando} ancho={foto.ancho} sinPalabra grosor={9}><FotoExpediente {...foto} /></MarcoBando>
          </div>
          {/* nombre y cargo, a la derecha de la foto */}
          <div style={{ position: 'absolute', left: 400, right: 60, top: 140 }}>
            {etiqueta('NOMBRE')}
            {campo(nombre, densa ? 40 : 46, fuente.imprenta)}
            <div style={{ height: densa ? 6 : 12 }} />
            {etiqueta(etiquetaCargo ?? 'CARGO Y AÑOS')}
            {campo(cargo, densa ? 23 : 28)}
          </div>
          {/* filas */}
          <div style={{ position: 'absolute', left: 400, right: 60, top: densa ? 300 : 330 }}>
            {filas.map((f, i) => (
              <div key={i} style={{ borderTop: `1.5px solid ${ETIQUETA}55`, paddingTop: densa ? 4 : 7, paddingBottom: densa ? 4 : 8 }}>
                {etiqueta(f.etiqueta)}
                {campo(f, f.etiqueta === 'FUENTE' ? (densa ? 18 : 23) : densa ? 21 : 28, f.etiqueta === 'FUENTE' ? fuente.mono : fuente.maquina)}
                {f.nota ? reserva(f.nota, aMaquina(f.nota, t, f.en + f.valor.length / cps, cps), { fontFamily: fuente.maquina, fontSize: 23, color: ETIQUETA, lineHeight: 1.2, marginTop: 4 }) : null}
              </div>
            ))}
          </div>
          {/* la etiqueta del sello cuelga bajo la foto solo si el acta no tiene ya su campo «QUÉ LE PASÓ» en la columna: una sola etiqueta, nunca dos (COMPOSICION_PANTALLA §2, Acta) */}
          {filas.some((f) => f.etiqueta.trim().toUpperCase().startsWith('QUÉ LE PASÓ')) ? null : <div style={{ position: 'absolute', left: 60, top: 600 }}>{etiqueta('QUÉ LE PASÓ')}</div>}
          {/* acta abierta (sin sello, o con el banderín CONTINÚA por sello): el lugar del sello, vacío hasta que cae */}
          {sellos.length === 0 || (claseDe(sellos[0]) === 'sigue' && t < sellos[0].en - 0.16) ? (
            <div style={{ position: 'absolute', left: 58, top: 646, width: 314, height: 150, border: `2.5px dashed ${ETIQUETA}bb`, borderRadius: 8, transform: 'rotate(-2deg)' }} />
          ) : null}
          {sellos.map((s, i) => {
            const l = lugar(i);
            return (
              <SelloCae key={i} t={t} en={s.en} x={l.x} y={l.y} ancho={l.ancho} rot={l.rot} apaga={i === 0 ? apagaPrimero : 0}
                texto={s.texto} clase={s.clase} tono={s.tono} id={`acta-sello-${i}`} semilla={11 + i * 7} />
            );
          })}
          {/* dos pasos: el corrector une el primero con el segundo (lo que vino después) */}
          {kFlecha > 0 ? (
            <svg width={80} height={200} style={{ position: 'absolute', left: 320, top: 680, overflow: 'visible' }}>
              <path d="M4 20 C52 30 62 110 30 160" fill="none" stroke={ROJO_CORRECTOR} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kFlecha} />
              {kFlecha > 0.92 ? <path d="M48 154 L30 160 L29 141" fill="none" stroke={ROJO_CORRECTOR} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /> : null}
            </svg>
          ) : null}
          {referencia ? (
            <div style={{ position: 'absolute', right: 60, bottom: 26, fontFamily: fuente.mono, fontWeight: 600, fontSize: densa ? 12 : 14, color: ETIQUETA, letterSpacing: espaciado.mono, whiteSpace: 'nowrap' }}>{referencia}</div>
          ) : null}
          {/* CONTINÚA chico, al pie de la hoja, a la derecha: el caso sigue en otro episodio */}
          {continua ? (
            <SelloCae t={t} en={continua.en} x={1000} y={846} ancho={360} rot={-3} texto={continua.texto} clase="sigue" id="acta-continua" semilla={29}>
              {kTachaC > 0 ? (
                <svg width={360} height={94} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
                  <path d={`M6 70 L${mix(6, 340, kTachaC)} ${mix(70, 22, kTachaC)}`} stroke={ROJO_CORRECTOR} strokeWidth={7} strokeLinecap="round" />
                </svg>
              ) : null}
            </SelloCae>
          ) : null}
        </div>
      </div>
    </div>
  );
};
