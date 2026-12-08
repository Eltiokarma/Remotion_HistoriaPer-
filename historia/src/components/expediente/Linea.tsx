import { Img, staticFile } from 'remotion';
import { z } from 'zod';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { espaciado, fuente } from '../../estilo/fuentes';
import { BANDOS } from './Bandos';
import { vistaDe, type Camara } from './Camara3D';
import { TINTA } from './Corcho';
import { sombraCaja } from './sombras';
import { ConCifras } from '../texto/Cifras';

/**
 * La línea de tiempo del expediente (DIRECCION_EXPEDIENTE §17.2): la columna del video. Fuente única de fechas:
 * `videos/<ep>/linea.json`, con este esquema. Dos presencias de la misma línea:
 *
 *  - `RielMundo`: la cinta dentro del corcho. Décadas y años, hitos que cuelgan arriba y abajo de su fecha, barras de
 *    duración. La cámara viaja por ella.
 *  - `RielCuadro`: la tira fina al pie del cuadro cuando la cámara sale a una foto, un mapa o una escena, con el cursor
 *    en el año del que se habla.
 *
 * Las dos leen el mismo `linea.json` con `xDeFecha()`; ninguna fecha se escribe en un componente.
 */

// --- esquema ------------------------------------------------------------------------------------------------

export const esquemaTramo = z.object({
  id: z.string(),
  desde: z.number(),
  hasta: z.number(),
  titulo: z.string(),
  /** Extensión (muestra 20, propuesta): escala propia del tramo. Los siglos quietos se comprimen y los años densos se abren. */
  px_por_ano: z.number().positive().optional(),
});

export const esquemaHito = z.object({
  id: z.string(),
  /** Año («1758»), año y mes («1760-10») o el primer año de una década («1560» con `precision: "decada"`). */
  fecha: z.string().regex(/^\d{4}(-\d{2})?(-\d{2})?$/),
  /** Año en que termina, si es una duración (un cargo de 1761 a 1776): se dibuja como barra, no como punto. */
  hasta: z.number().nullable(),
  carril: z.enum(['arriba', 'abajo']),
  /** Ids de las piezas del corcho que cuelgan de este hito (los del reparto o los de la escena). */
  piezas: z.array(z.string()),
  /** Frase EXACTA de la narración que lo nombra: ninguna pieza del hito entra antes (§17.3). */
  ancla_voz: z.string(),
  /** Página del libro. Sin fuente, el hito lleva `verificar` y no entra a un render final. */
  fuente: z.string(),
  // --- extensiones de la muestra 20 (propuestas; todas opcionales) ---
  /** Lo que dice la etiqueta, corto (pasa por el escribano). */
  rotulo: z.string().optional(),
  /** `incierta` (Ep. 2 A3): el libro no da la fecha; la etiqueta dice «POR ESOS AÑOS» y su barra va punteada. */
  precision: z.enum(['ano', 'decada', 'aprox', 'incierta']).optional(),
  /** Lo que dice la línea grande de la etiqueta en lugar de la fecha, cuando el libro no da el año del hito y no se escribe uno
   *  (Ep. 1, Alasta: «tras la carta de diciembre de 1764»; decisión de Gerson, 2026-12-05). La `fecha` queda solo para ubicarlo
   *  en la cinta: con `fecha_texto`, ningún año suyo sale en pantalla, ni «HACIA …». */
  fecha_texto: z.string().optional(),
  /** Texto de la barra de duración (si `hasta` no es null). */
  barra: z.string().optional(),
  /** Bando del hito, del reparto y solo con respaldo del libro (§17.4): tiñe la barra y el filete de la etiqueta. */
  bando: z.enum(['investigado', 'denuncio', 'doble']).optional(),
  /** Escena donde la voz ya lo nombró (el hito es de una escena anterior y ya está en el tablero). */
  previa: z.string().optional(),
  /** Motivo por el que no puede ir a un render final (fecha dudosa, falta la página). */
  verificar: z.string().optional(),
  /** Fila de su barra bajo la cinta (riel arriba). Sin ella, el orden entre los hitos con barra (muestra 20). Ep. 1 A4: con muchas barras, el constructor reparte filas solo entre las que se pisan. */
  fila: z.number().int().min(0).optional(),
  /** Tanda 3 (§25.6): la fuente ya está escrita en esta pieza del corcho (una tira junto a la foto), y la etiqueta del riel no la
   *  repite. `fuente` se conserva como dato: sigue siendo la que se comprueba (sin ella, el hito es dudoso). */
  fuente_en: z.string().optional(),
});

export const esquemaLinea = z.object({
  desde: z.number(),
  hasta: z.number(),
  px_por_ano: z.number().positive(),
  tramos: z.array(esquemaTramo),
  hitos: z.array(esquemaHito),
});

export type Linea = z.infer<typeof esquemaLinea>;
export type Hito = z.infer<typeof esquemaHito>;
export type Tramo = z.infer<typeof esquemaTramo>;

// --- fechas y posiciones ------------------------------------------------------------------------------------

/** «1760-10» → 1760,75 (el mes cuenta); «1758» → 1758. */
export const anoDe = (fecha: string): number => {
  const [a, m] = fecha.split('-').map(Number);
  return a + (m ? (m - 1) / 12 : 0);
};

type Segmento = { desde: number; hasta: number; ppa: number; x0: number; tramo?: Tramo };

/** La línea partida en segmentos de escala constante (los tramos con escala propia y los huecos entre ellos). */
export const segmentosDe = (linea: Linea): Segmento[] => {
  const cortes = new Set<number>([linea.desde, linea.hasta]);
  for (const t of linea.tramos) { cortes.add(clamp(t.desde, linea.desde, linea.hasta)); cortes.add(clamp(t.hasta, linea.desde, linea.hasta)); }
  const años = [...cortes].sort((a, b) => a - b);
  const segs: Segmento[] = [];
  let x = 0;
  for (let i = 0; i < años.length - 1; i++) {
    const tr = linea.tramos.find((t) => t.desde <= años[i] && t.hasta >= años[i + 1]);
    const ppa = tr?.px_por_ano ?? linea.px_por_ano;
    segs.push({ desde: años[i], hasta: años[i + 1], ppa, x0: x, tramo: tr });
    x += (años[i + 1] - años[i]) * ppa;
  }
  return segs;
};

/** x del mundo (px, desde 0 en `linea.desde`) de un año. Fuera del rango, sigue con la escala del extremo. */
export const xDeAno = (linea: Linea, ano: number): number => {
  const segs = segmentosDe(linea);
  const s = segs.find((g) => ano <= g.hasta) ?? segs[segs.length - 1];
  return s.x0 + (ano - s.desde) * s.ppa;
};
export const xDeFecha = (linea: Linea, fecha: string): number => xDeAno(linea, anoDe(fecha));

/** El año que cae en una x del mundo (la inversa: para el cursor que sigue a la cámara). */
export const anoDeX = (linea: Linea, x: number): number => {
  const segs = segmentosDe(linea);
  const s = segs.find((g) => x <= g.x0 + (g.hasta - g.desde) * g.ppa) ?? segs[segs.length - 1];
  return clamp(s.desde + (x - s.x0) / s.ppa, linea.desde, linea.hasta);
};

export const anchoDe = (linea: Linea): number => xDeAno(linea, linea.hasta);

/** Cómo se escribe la fecha de un hito en su etiqueta. */
export const fechaEscrita = (h: Hito): string => {
  if (h.fecha_texto) return h.fecha_texto;
  const a = h.fecha.slice(0, 4);
  if (h.precision === 'decada') return `DÉCADA DE ${a}`;
  if (h.precision === 'aprox') return `HACIA ${a}`;
  if (h.precision === 'incierta') return 'POR ESOS AÑOS';
  return h.hasta ? `${a}-${h.hasta}` : a;
};

/** Hitos que no pueden ir a un render final: sin fuente o marcados `verificar` (§17.2). */
export const hitosPorVerificar = (linea: Linea): Hito[] => linea.hitos.filter((h) => !h.fuente.trim() || h.verificar);

// --- riel en el mundo ---------------------------------------------------------------------------------------

const PAPEL = '#ebe2cf';
const OCRE_OSCURO = '#6b5332';
/** Letra chica sobre papel (título de tramo, fuente del hito): §24.2, de `#6b5332` (6,0:1; cuadro 2,3–3,8) a `#4f3c22` (8,2:1 sobre la cinta). */
const LETRA_CHICA = '#4f3c22';
/** La referencia, como en las tiras y fichas del riel (`REF` de scripts/riel_compone.py): 6,0:1 sobre el papel. */
const REF_HITO = '#6b5332';
/** Tinta de la memoria del riel (§24.6): las fechas ya nombradas, sin color vivo. */
const TINTA_MEMORIA = '#3a2c1e';

/**
 * El riel con memoria (DIRECCION_EXPEDIENTE §24.6): fechas que la voz ya nombró (marcas) y la distancia entre dos de ellas
 * (cuentas, «23 AÑOS»). `k` (0–1): cuánto están (entran y salen con fundido). Las arma el constructor desde `linea.json`.
 */
export type MemoriaRiel = { marcas: { ano: number; texto: string; k: number }[]; cuentas: { de: number; a: number; texto: string; k: number }[] };
/** Opacidad de la memoria: 25 % menos que el cursor (§20: 20–30 %), sin el latón; la letra sigue sobre 4,5:1. */
export const OPACIDAD_MEMORIA = 0.75;
/** Alto de la cinta, px del mundo. */
export const ALTO_RIEL = 104;
/** A qué distancia del eje cuelga la etiqueta de un hito (centro de la etiqueta). */
const CUELGA = 164;
/** Con el riel arriba (`lado="abajo"`): a qué distancia del eje cuelga la etiqueta de cada franja (deja sitio a dos filas de barras). */
export const FRANJA = { cerca: 205, lejos: 356 } as const;

export type EstadoHito = {
  /** Segundo en que entra su etiqueta (undefined: todavía no se nombró y no se dibuja; -1: ya estaba). */
  en?: number;
  /** Para una barra: año hasta donde está dibujada en este cuadro (crece con la voz o con el viaje). */
  barraHasta?: number;
  /** 0–1: encendido (el hito del que se habla). Los demás quedan a media tinta. */
  foco?: number;
};

/**
 * La cinta de la línea de tiempo, clavada en el corcho con su eje en `y`. Solo dibuja lo que toca la cámara.
 * `estados`: qué hitos están (por id); un hito sin estado no se ve: nada entra antes de ser nombrado (§17.3).
 * `cursor`: año donde está el corredor de latón (sigue a la cámara en un viaje, o se queda en el año del que se habla).
 */
export const RielMundo: React.FC<{
  linea: Linea; camara: Camara; t: number; y?: number; estados: Record<string, EstadoHito>; cursor?: number | null;
  /** 0–1: cuánto de la cinta está tendida (para desenrollarla al abrir). */
  tendida?: number;
  /**
   * `abajo` (Gerson, 2026-12-01, tras ver la muestra 20 A): el riel va en la parte SUPERIOR del cuadro y todo cuelga
   * debajo, para que las flechas no crucen la cinta. Los dos carriles pasan a ser dos franjas bajo el riel: `arriba` es la
   * franja cercana (etiqueta a `FRANJA.cerca` px del eje) y `abajo` la lejana (`FRANJA.lejos`); las barras se apilan bajo
   * la cinta, una fila por barra, en el orden de `linea.hitos`. `ambos` es la forma de la muestra A (hitos a los dos lados).
   */
  lado?: 'ambos' | 'abajo';
  /** Riel arriba: a qué distancia del eje cuelgan las etiquetas (por defecto `FRANJA`; con tres filas de barras hace falta más). */
  franja?: { cerca: number; lejos: number };
  /** Las fechas ya nombradas y las cuentas entre ellas (§24.6). */
  memoria?: MemoriaRiel;
}> = ({ linea, camara, t, y = 0, estados, cursor = null, tendida = 1, lado = 'ambos', franja = FRANJA, memoria }) => {
  const soloAbajo = lado === 'abajo';
  const conBarra = linea.hitos.filter((h) => h.hasta !== null);
  const filaDe = (id: string) => conBarra.find((h) => h.id === id)?.fila ?? Math.max(0, conBarra.findIndex((h) => h.id === id));
  const v = vistaDe(camara);
  const total = anchoDe(linea);
  const izq = Math.max(-40, v.x0), der = Math.min((total + 40) * tendida, v.x1);
  if (der <= izq) return null;
  const segs = segmentosDe(linea);
  // borde izquierdo real del cuadro (sin margen): ahí se pegan los rótulos de las barras que empezaron fuera de cuadro
  const bordeIzq = camara.x - 960 / camara.escala;

  // marcas: años, lustros y décadas, según la escala del segmento
  const marcas: React.ReactNode[] = [];
  const numeros: React.ReactNode[] = [];
  for (const s of segs) {
    const x1 = s.x0 + (s.hasta - s.desde) * s.ppa;
    if (x1 < izq || s.x0 > der) continue;
    const a0 = Math.max(s.desde, Math.floor(s.desde + (izq - s.x0) / s.ppa)), a1 = Math.min(s.hasta, Math.ceil(s.desde + (der - s.x0) / s.ppa));
    const cadaNumero = s.ppa >= 15 ? 10 : s.ppa >= 5 ? 50 : 100;
    for (let a = Math.ceil(a0); a <= a1; a++) {
      const x = s.x0 + (a - s.desde) * s.ppa;
      const decada = a % 10 === 0, lustro = a % 5 === 0;
      if (!decada && !lustro && s.ppa < 30) continue;
      if (!decada && s.ppa < 8) continue;
      const largo = decada ? (a % cadaNumero === 0 ? 42 : 24) : lustro ? 18 : 11;
      marcas.push(<line key={`m${a}`} x1={x} x2={x} y1={ALTO_RIEL / 2 - largo} y2={ALTO_RIEL / 2} stroke={TINTA} strokeWidth={decada ? 3 : 1.6} opacity={decada ? 0.85 : 0.55} />);
      if (a % cadaNumero === 0 && a !== s.hasta) {
        numeros.push(<div key={`n${a}`} style={{ position: 'absolute', left: x + 7, top: y - ALTO_RIEL / 2 + 4, fontFamily: fuente.imprenta, fontSize: 46, lineHeight: 1,
          color: TINTA, letterSpacing: espaciado.imprenta, whiteSpace: 'nowrap' }}><ConCifras texto={String(a)} /></div>);
      }
    }
  }

  // pliegues: donde cambia la escala, la cinta hace un doblez (se ve que el tiempo se comprime o se abre)
  const pliegues = segs.slice(1).map((s) => ({ x: s.x0, s })).filter((p) => p.x >= izq && p.x <= der);
  const titulos = segs.filter((s) => s.tramo && s.x0 + (s.hasta - s.desde) * s.ppa >= izq && s.x0 <= der);

  return (
    <>
      {/* la cinta de papel: una sola tira, con su sombra de papel clavado */}
      <div style={{ position: 'absolute', left: izq, top: y - ALTO_RIEL / 2, width: der - izq, height: ALTO_RIEL, background: PAPEL, boxShadow: sombraCaja(2),
        backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,.35) 0%, rgba(255,255,255,0) 30%, rgba(90,60,20,.14) 100%)' }} />
      <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: y - ALTO_RIEL / 2, overflow: 'visible' }}>
        {/* el eje: un filete a tinta por el borde de abajo, y el de arriba más fino */}
        <line x1={izq} x2={der} y1={ALTO_RIEL / 2} y2={ALTO_RIEL / 2} stroke={TINTA} strokeWidth={2.2} opacity={0.8} />
        {marcas}
        {pliegues.map((p) => (
          <g key={`p${p.x}`}>
            <path d={`M${p.x - 9} 0 L${p.x + 5} ${ALTO_RIEL * 0.33} L${p.x - 5} ${ALTO_RIEL * 0.66} L${p.x + 9} ${ALTO_RIEL}`} fill="none" stroke="#3a2716" strokeWidth={5} opacity={0.5} />
            <path d={`M${p.x - 7} 0 L${p.x + 7} ${ALTO_RIEL * 0.33} L${p.x - 3} ${ALTO_RIEL * 0.66} L${p.x + 11} ${ALTO_RIEL}`} fill="none" stroke="#fbf6e9" strokeWidth={2} />
          </g>
        ))}
      </svg>
      {numeros}
      {/* el título de cada tramo, a máquina, en el borde de abajo de la cinta */}
      {/* M5 (arbitraje visual del Ep. 3): el título no pasa del fin de su tramo (no se pisa con el del siguiente), se oculta bajo la cuña del cursor y con la cámara cerca (escala > 1,1) */}
      {camara.escala > 1.1 ? null : titulos.map((s) => {
        const x1 = s.x0 + (s.hasta - s.desde) * s.ppa;
        const left = Math.max(s.x0 + 22, Math.min(bordeIzq + 30, x1 - 520));
        const ancho = Math.max(0, x1 - left - 16);
        const texto = s.tramo!.titulo.toUpperCase();
        const estimado = Math.min(ancho, texto.length * 26 * 0.66);
        const bajoCuna = cursor !== null && (() => { const cx = xDeAno(linea, cursor); return left < cx + 66 && left + estimado > cx - 66; })();
        if (ancho < 90 || bajoCuna) return null;
        return (
          <div key={`t${s.x0}`} style={{ position: 'absolute', left, top: y + ALTO_RIEL / 2 - 38, maxWidth: ancho, overflow: 'hidden', textOverflow: 'ellipsis',
            // 6 px arriba para la tilde de la mayúscula: con lineHeight 1 la caja la cortaba («REBELION», auditoría 2026-12-08)
            fontFamily: fuente.maquina, fontSize: 26, lineHeight: 1, paddingTop: 6, color: LETRA_CHICA, letterSpacing: espaciado.etiqueta, whiteSpace: 'nowrap' }}>{texto}</div>
        );
      })}

      {memoria ? <MemoriaMundo linea={linea} memoria={memoria} y={y} izq={izq} der={der} camara={camara} cursor={cursor} /> : null}
      {/* el corredor de latón: marca el año donde está la atención (debajo de barras y etiquetas: no tapa ningún rótulo) */}
      {cursor !== null ? (() => {
        const x = xDeAno(linea, cursor);
        if (x < izq || x > der) return null;
        return (
          <div style={{ position: 'absolute', left: x - 56, top: y - ALTO_RIEL / 2 - 7, width: 112, height: ALTO_RIEL + 14, borderRadius: 6, border: '5px solid #a8862f',
            boxShadow: `inset 0 0 0 1.5px #5a4212, 0 0 0 1.5px #5a4212, ${sombraCaja(5)}`, background: 'rgba(255,236,170,.16)' }}>
            <div style={{ position: 'absolute', left: -5, right: -5, top: -42, textAlign: 'center' }}>
              <span style={{ background: '#a8862f', color: '#231a12', fontFamily: fuente.mono, fontSize: 29, lineHeight: 1, padding: '4px 9px 3px', borderRadius: 4, boxShadow: 'inset 0 0 0 1.5px #5a4212' }}>{Math.round(cursor)}</span>
            </div>
          </div>
        );
      })() : null}
      {/* barras de duración: sobre el borde de la cinta, del lado de su carril */}
      {linea.hitos.filter((h) => h.hasta !== null && estados[h.id]?.barraHasta !== undefined).map((h) => {
        const e = estados[h.id];
        const x0 = xDeFecha(linea, h.fecha), x1 = Math.min(xDeAno(linea, Math.min(h.hasta!, e.barraHasta!)), der);
        if (x1 <= x0 || x1 < izq || x0 > der) return null;
        const arriba = !soloAbajo && h.carril === 'arriba';
        const color = h.bando && h.bando !== 'doble' ? BANDOS[h.bando].color : OCRE_OSCURO;
        const xi = Math.max(x0, izq);
        const alto = 38;
        const yBarra = arriba ? y - ALTO_RIEL / 2 - alto : y + ALTO_RIEL / 2 + (soloAbajo ? filaDe(h.id) * alto : 0);
        // el rótulo empieza después del corredor, que puede estar parado en el inicio de la barra (arriba, además, está su año)
        const xRotulo = Math.max(x0 + (arriba ? 128 : soloAbajo ? 22 : 72), Math.min(bordeIzq + 26, x1 - 40));
        const texto = h.barra ?? '';
        // el rótulo solo se escribe cuando la barra ya es más larga que él (nunca un texto fuera de su pieza)
        const cabe = x1 - xRotulo > texto.length * 16.4 + 24;
        return (
          <div key={`b${h.id}`}>
            <div style={{ position: 'absolute', left: xi, top: yBarra, width: x1 - xi, height: alto, background: h.precision === 'incierta' ? `repeating-linear-gradient(90deg, ${color} 0px, ${color} 22px, ${color}55 22px, ${color}55 34px)` : color,
              outline: h.precision === 'incierta' ? `2px dashed ${color}` : undefined, opacity: mix(0.72, 1, e.foco ?? 1), boxShadow: h.precision === 'incierta' ? undefined : sombraCaja(3) }} />
            {/* el extremo que avanza: un filete claro, para que se vea que la barra crece */}
            {e.barraHasta! < h.hasta! ? <div style={{ position: 'absolute', left: x1 - 4, top: yBarra, width: 4, height: alto, background: '#f6f0e2' }} /> : null}
            {cabe ? (
              <div style={{ position: 'absolute', left: xRotulo, top: yBarra + 5, fontFamily: fuente.maquina, fontSize: 27, lineHeight: 1,
                color: '#f6f0e2', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{texto}</div>
            ) : null}
          </div>
        );
      })}

      {/* hitos: remache en su fecha, tallo y etiqueta colgada arriba o abajo */}
      {linea.hitos.map((h) => {
        const e = estados[h.id];
        if (!e || e.en === undefined) return null;
        const x = xDeFecha(linea, h.fecha);
        if (x < izq - 400 || x > der + 400) return null;
        const k = e.en < 0 ? 1 : tramo(t, e.en, 0.3, 'tenso');
        if (k <= 0) return null;
        const s = soloAbajo ? 1 : h.carril === 'arriba' ? -1 : 1;
        const foco = e.foco ?? 1;
        const rebote = e.en < 0 ? 0 : asienta(t, e.en + 0.3, 5, 22, 9);
        // M5: una etiqueta a menos de 120 px de la anterior de su carril baja a una segunda fila (que no se pisen)
        const previos = linea.hitos.filter((o) => o.carril === h.carril && o.id !== h.id && estados[o.id]?.en !== undefined && xDeFecha(linea, o.fecha) < x && x - xDeFecha(linea, o.fecha) < 120);
        const fila = previos.length % 2;
        const yEt = (soloAbajo ? y + (h.carril === 'arriba' ? franja.cerca : franja.lejos) : y + s * (CUELGA + (h.hasta !== null ? 38 : 0))) + s * (rebote + fila * 108);
        const color = h.bando && h.bando !== 'doble' ? BANDOS[h.bando].color : OCRE_OSCURO;
        const dudoso = !!h.verificar || !h.fuente.trim();
        return (
          <div key={`h${h.id}`} style={{ opacity: clamp(k * 2) * mix(0.82, 1, foco) }}>
            <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
              <line x1={x} x2={x} y1={y + s * (ALTO_RIEL / 2 - 6)} y2={yEt - s * 34} stroke={TINTA} strokeWidth={2.2} strokeDasharray={dudoso ? '6 6' : undefined} opacity={0.8} />
              <circle cx={x} cy={y + s * (ALTO_RIEL / 2 - 8)} r={7.5} fill="#b08d3e" stroke="#4a3413" strokeWidth={2} />
              <circle cx={x - 2} cy={y + s * (ALTO_RIEL / 2 - 8) - 2} r={2.2} fill="#f3e2a8" />
            </svg>
            <div style={{ position: 'absolute', left: x, top: yEt, transform: `translate(-50%, -50%) scale(${mix(1.25, 1, k)}) rotate(${s * 0.8}deg)` }}>
              <div style={{ background: '#f1eadb', boxShadow: sombraCaja(3), borderLeft: `7px solid ${color}`, padding: '6px 14px 5px 12px', whiteSpace: 'nowrap', textAlign: 'left' }}>
                <div style={{ fontFamily: fuente.imprenta, fontSize: 36, lineHeight: 1.05, color: TINTA, letterSpacing: espaciado.imprenta }}>
                  <ConCifras texto={fechaEscrita(h)} />{dudoso ? <span style={{ fontFamily: fuente.maquina, fontSize: 26, color: LETRA_CHICA }}> [VERIFICAR]</span> : null}
                </div>
                {h.rotulo ? <div style={{ fontFamily: fuente.maquina, fontSize: 26, lineHeight: 1.15, color: TINTA, marginTop: 2 }}>{h.rotulo}</div> : null}
                {/* la fuente del hito es referencia (§24.8, decisión de Gerson del 3 dic): chica, a la derecha, abajo; la cinta va a escala 1 de pantalla, así que 13 px es el piso */}
                {h.fuente_en ? null : <div style={{ fontFamily: fuente.mono, fontWeight: 600, fontSize: 13, lineHeight: 1.1, color: REF_HITO, letterSpacing: espaciado.mono, marginTop: 3, textAlign: 'right' }}>{h.fuente}</div>}
              </div>
            </div>
          </div>
        );
      })}

    </>
  );
};

/** Ancho de un texto en Plex Mono (0,6 em por letra; con el espaciado de 0,02 em). */
const anchoMono = (texto: string, tam: number) => texto.length * tam * 0.62;

/** Una pestaña de la memoria: papel, filete de tinta y la fecha en Plex Mono SemiBold. `flecha`: está fuera de cuadro, hacia ese lado. */
const PestanaMemoria: React.FC<{ texto: string; tam: number; flecha?: -1 | 1; fuerte?: boolean }> = ({ texto, tam, flecha, fuerte = false }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: tam * 0.25, background: PAPEL, color: TINTA_MEMORIA, fontFamily: fuente.mono, fontWeight: 600, fontSize: tam, lineHeight: 1,
    letterSpacing: '0.02em', padding: `${tam * 0.14}px ${tam * 0.3}px ${tam * 0.1}px`, borderRadius: 4, boxShadow: `inset 0 0 0 ${fuerte ? 2 : 1.5}px ${TINTA_MEMORIA}`, whiteSpace: 'nowrap' }}>
    {flecha === -1 ? <svg width={tam * 0.5} height={tam * 0.7} viewBox="0 0 10 14"><path d="M9 1 L2 7 L9 13" fill="none" stroke={TINTA_MEMORIA} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
    {texto}
    {flecha === 1 ? <svg width={tam * 0.5} height={tam * 0.7} viewBox="0 0 10 14"><path d="M1 1 L8 7 L1 13" fill="none" stroke={TINTA_MEMORIA} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
  </span>
);

/**
 * La memoria en la cinta del corcho (§24.6). Cada fecha ya nombrada deja un marco de tinta punteado en su año, como el
 * cursor pero sin latón y al 75 %, con su año arriba, en la fila de la etiqueta del cursor (así no choca con el título del
 * tramo, que va en el borde de abajo de la cinta, ni con las etiquetas de los hitos, que cuelgan debajo). Si el año queda
 * fuera de cuadro, la pestaña se clava al borde con una flecha hacia donde está. Cerca del cursor, la marca no se dibuja.
 * Una cuenta es una llave sobre la cinta entre sus dos años, con la distancia en el medio.
 */
const MemoriaMundo: React.FC<{ linea: Linea; memoria: MemoriaRiel; y: number; izq: number; der: number; camara: Camara; cursor: number | null }> = ({ linea, memoria, y, camara, cursor }) => {
  const L = camara.x - 960 / camara.escala, R = camara.x + 960 / camara.escala;
  const borde = 130 / camara.escala;
  const xc = cursor === null ? null : xDeAno(linea, cursor);
  const TAM = 28;
  const filaTop = y - ALTO_RIEL / 2 - 49;           // la fila de la etiqueta del cursor
  const cursorTapa = (x: number, w: number) => xc !== null && Math.abs(x - xc) < w / 2 + 70;
  const out: React.ReactNode[] = [];
  for (const m of memoria.marcas) {
    if (m.k <= 0) continue;
    const x = xDeAno(linea, m.ano);
    if (xc !== null && Math.abs(x - xc) < 150) continue;
    const fuera: -1 | 1 | undefined = x < L + borde ? -1 : x > R - borde ? 1 : undefined;
    const w = anchoMono(m.texto, TAM) + TAM * (fuera ? 1.4 : 0.6);
    const xe = fuera === -1 ? L + borde * 0.55 + w / 2 : fuera === 1 ? R - borde * 0.55 - w / 2 : x;
    if (fuera && cursorTapa(xe, w)) continue;
    out.push(
      <div key={`mm${m.ano}`} style={{ opacity: OPACIDAD_MEMORIA * m.k }}>
        {fuera ? null : <div style={{ position: 'absolute', left: x - 56, top: y - ALTO_RIEL / 2 - 7, width: 112, height: ALTO_RIEL + 14, borderRadius: 6, border: `4px dashed ${TINTA_MEMORIA}` }} />}
        <div style={{ position: 'absolute', left: xe - w / 2, top: filaTop, width: w, textAlign: 'center' }}><PestanaMemoria texto={m.texto} tam={TAM} flecha={fuera} /></div>
      </div>,
    );
  }
  for (const c of memoria.cuentas) {
    if (c.k <= 0) continue;
    const xd = xDeAno(linea, Math.min(c.de, c.a)), xa = xDeAno(linea, Math.max(c.de, c.a));
    if (xa < L + 40 || xd > R - 40) continue;
    const x0 = Math.max(xd, L + 40), x1 = Math.min(xa, R - 40);
    const yb = y - ALTO_RIEL / 2 - 12;
    const w = anchoMono(c.texto, TAM) + TAM * 0.8;
    // la cifra va en el medio de la llave; si ahí está la etiqueta del cursor, se corre hacia el otro lado
    let xm = (x0 + x1) / 2;
    if (cursorTapa(xm, w) && xc !== null) xm = xc + Math.sign(xm - xc || 1) * (w / 2 + 76);
    const pico = (x: number, real: boolean, lado: -1 | 1) => (real
      ? <line x1={x} x2={x} y1={yb} y2={yb + 12} stroke={TINTA_MEMORIA} strokeWidth={3} />
      : <path d={`M${x + lado * -10} ${yb - 8} L${x} ${yb} L${x + lado * -10} ${yb + 8}`} fill="none" stroke={TINTA_MEMORIA} strokeWidth={3} strokeLinecap="round" />);
    out.push(
      <div key={`mc${c.de}-${c.a}`} style={{ opacity: OPACIDAD_MEMORIA * c.k }}>
        <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
          <line x1={x0} x2={x1} y1={yb} y2={yb} stroke={TINTA_MEMORIA} strokeWidth={3} />
          {pico(x0, x0 === xd, -1)}
          {pico(x1, x1 === xa, 1)}
          <line x1={xm} x2={clamp(xm, x0, x1)} y1={filaTop + TAM * 1.3} y2={yb} stroke={TINTA_MEMORIA} strokeWidth={2} strokeDasharray="4 4" />
        </svg>
        <div style={{ position: 'absolute', left: xm - w / 2, top: filaTop, width: w, textAlign: 'center' }}><PestanaMemoria texto={c.texto} tam={TAM} fuerte /></div>
      </div>,
    );
  }
  return <>{out}</>;
};

/** Dónde cuelga la etiqueta de un hito (centro), para clavar sus piezas cerca sin pisarla. */
export const lugarDeHito = (linea: Linea, h: Hito, y = 0): { x: number; y: number; lado: -1 | 1 } => {
  const lado = h.carril === 'arriba' ? -1 : 1;
  return { x: xDeFecha(linea, h.fecha), y: y + lado * (CUELGA + (h.hasta !== null ? 38 : 0)), lado };
};

// --- riel de cuadro -----------------------------------------------------------------------------------------

/**
 * La tira fina al pie del cuadro (coordenadas de pantalla; va fuera de `Mundo3D`): el tramo entero del episodio y un
 * cursor en el año del que se habla. Aparece cuando la cámara sale del corcho y se va cuando vuelve (`k`, 0–1): la línea
 * no desaparece nunca más de un plano (§17.2).
 */
/** Un rótulo bajo la línea del riel de cuadro: el año al que cuelga, lo que dice, sus íconos (rutas de public/), fila (0 o 1), hacia dónde se extiende desde su año y cuánto está (0–1). */
export type RotuloAbajo = { ano: number; texto: string; iconos: string[]; fila: number; ancla: 'izq' | 'der' | 'centro'; k: number };
const ICONO = 38;
const ALTO_ABAJO = 46;
const LETRA_ABAJO = 26;

/** Las cajas de los rótulos de abajo: el ancho por su texto y sus íconos, el lado hacia el que se extienden desde su año y, en una
 *  misma fila, separadas al menos 16 px (dos fechas cercanas se empujan hacia afuera en vez de encimarse; auditoría del riel, Ep. 1). */
const cajasAbajo = (rotulos: RotuloAbajo[], px: (a: number) => number, ancho: number, M: number) => {
  const cajas = rotulos.map((r) => {
    const x = px(r.ano);
    const w = r.iconos.length * (ICONO + 6) + r.texto.length * LETRA_ABAJO * 0.64 + 24;
    const left = r.ancla === 'izq' ? x + 24 - w : r.ancla === 'der' ? x - 24 : x - w / 2;
    return { r, x, w, L: clamp(left, M - 40, ancho - M + 40 - w) };
  });
  for (const fila of [0, 1]) {
    const f = cajas.filter((c) => c.r.fila === fila).sort((a, b) => a.x - b.x);
    for (let vuelta = 0; vuelta < 3; vuelta++) {
      for (let i = 1; i < f.length; i++) {
        const o = f[i - 1].L + f[i - 1].w + 16 - f[i].L;
        if (o > 0) { f[i - 1].L -= o / 2; f[i].L += o / 2; }
      }
      for (const c of f) c.L = clamp(c.L, M - 40, ancho - M + 40 - c.w);
    }
  }
  return cajas;
};

const RotulosAbajo: React.FC<{ linea: Linea; rotulos: RotuloAbajo[]; px: (a: number) => number; ancho: number; M: number }> = ({ rotulos, px, ancho, M }) => {
  const TOP = 34 + 44 + 6;                                   // justo bajo la cinta
  return (
    <>
      {cajasAbajo(rotulos, px, ancho, M).map(({ r, x, w, L }) => {
        const top = TOP + r.fila * (ALTO_ABAJO + 8);
        const centro = clamp(x, L + 12, L + w - 12);
        return (
          <div key={`ab${r.ano}-${r.texto}-${r.fila}`} style={{ opacity: clamp(r.k * 1.5) }}>
            <svg width={ancho} height={TOP + 2 * (ALTO_ABAJO + 8)} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
              <line x1={x} x2={x} y1={34 + 44 - 2} y2={top + 6} stroke={TINTA_MEMORIA} strokeWidth={2.4} />
              <line x1={x} x2={centro} y1={top + 6} y2={top + 6} stroke={TINTA_MEMORIA} strokeWidth={2.4} />
            </svg>
            <div style={{ position: 'absolute', left: L, top, width: w, height: ALTO_ABAJO, display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px 0 4px', boxSizing: 'border-box',
              background: PAPEL, boxShadow: `inset 0 0 0 2px ${TINTA_MEMORIA}, 0 2px 4px rgba(0,0,0,.4)`, borderRadius: 4, whiteSpace: 'nowrap' }}>
              {r.iconos.map((src) => (
                <span key={src} style={{ width: ICONO, height: ICONO, borderRadius: '50%', overflow: 'hidden', flex: 'none', boxShadow: `inset 0 0 0 2px ${TINTA_MEMORIA}`, background: '#e3d2b4', display: 'block' }}>
                  <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </span>
              ))}
              <span style={{ fontFamily: fuente.maquina, fontSize: LETRA_ABAJO, lineHeight: 1, color: TINTA, letterSpacing: espaciado.maquina, paddingTop: 3 }}>{r.texto}</span>
            </div>
          </div>
        );
      })}
    </>
  );
};

export const RielCuadro: React.FC<{ linea: Linea; cursor: number; k: number; rotulo?: string; ancho?: number; alto?: number;
  /** En el borde de arriba del cuadro (riel arriba, Gerson 2026-12-01). */ arriba?: boolean;
  /** Las fechas ya nombradas y sus cuentas (§24.6). */ memoria?: MemoriaRiel;
  /** Rótulos DEBAJO de la línea, colgados de su año (Gerson, 2026-12-05): el lugar o el hecho, con un ícono chico. Sin ellos, la tira queda como siempre. */
  abajo?: RotuloAbajo[] }> = ({ linea, cursor, k, rotulo, ancho = 1920, alto = 1080, arriba = false, memoria, abajo = [] }) => {
  if (k <= 0) return null;
  const M = 150, H = 44;
  const total = anchoDe(linea);
  const px = (a: number) => M + (xDeAno(linea, a) / total) * (ancho - 2 * M);
  const segs = segmentosDe(linea);
  const años: number[] = [];
  for (let a = Math.ceil(linea.desde / 50) * 50; a <= linea.hasta; a += 50) años.push(a);
  const xc = px(cursor);
  const texto = rotulo ?? String(Math.round(cursor));
  const anchoRotulo = texto.length * 16.4 + 28;
  // la memoria (§24.6): cuñas huecas en los años ya nombrados y su pestaña en la fila del cursor, si no lo pisa; la cuenta,
  // una llave justo encima de la tira, con la distancia en la fila de arriba (corrida si ahí está el cursor)
  const TAM = 26;
  const ocupado: [number, number][] = [[xc - anchoRotulo / 2 - 10, xc + anchoRotulo / 2 + 10]];
  const libre = (a: number, b: number) => ocupado.every(([c, d]) => b < c || a > d);
  // la cuenta nombra el extremo que no es el cursor («1758 · 23 AÑOS»): así se lee de dónde a dónde aunque las cuñas estén juntas
  const cuentas = (memoria?.cuentas ?? []).filter((c) => c.k > 0).map((c) => {
    const x0 = px(Math.min(c.de, c.a)), x1 = px(Math.max(c.de, c.a));
    const otro = Math.abs(px(c.de) - xc) > Math.abs(px(c.a) - xc) ? c.de : c.a;
    const rotuloCuenta = `${otro} · ${c.texto}`;
    const w = anchoMono(rotuloCuenta, TAM) + TAM * 0.8;
    const lado = Math.sign(px(otro) - xc) || 1;
    let xm = clamp(px(otro), M + w / 2, ancho - M - w / 2);
    if (!libre(xm - w / 2, xm + w / 2)) xm = xc + lado * (anchoRotulo / 2 + w / 2 + 16);
    ocupado.push([xm - w / 2 - 8, xm + w / 2 + 8]);
    return { ...c, x0, x1, xm, w, otro, rotuloCuenta };
  });
  const nombradas = new Set(cuentas.map((c) => c.otro));
  // una marca sin lugar justo encima de su cuña se corre hacia afuera (lejos del cursor) hasta 360 px, con un guion hasta la cuña
  // la más cercana al cursor elige primero, para que las pestañas corridas conserven el orden de sus años; una marca que no
  // encuentra lugar no se dibuja (una cuña sin su fecha no se lee) salvo que sea el extremo de una cuenta
  const marcas = (memoria?.marcas ?? []).filter((m) => m.k > 0 && Math.abs(px(m.ano) - xc) > 14)
    .sort((a, b) => Math.abs(px(a.ano) - xc) - Math.abs(px(b.ano) - xc)).map((m) => {
    const x = px(m.ano), w = anchoMono(m.texto, TAM) + TAM * 0.6;
    const lado = Math.sign(x - xc) || 1;
    let xt: number | null = null;
    if (!nombradas.has(m.ano)) {
      for (let d = 0; d <= 360 && xt === null; d += 10) {
        const c = clamp(x + lado * d, M + w / 2, ancho - M - w / 2);
        if (libre(c - w / 2, c + w / 2)) xt = c;
      }
    }
    if (xt !== null) ocupado.push([xt - w / 2 - 6, xt + w / 2 + 6]);
    return { ...m, x, w, ve: xt !== null, xt: xt ?? x };
  }).filter((m) => m.ve || nombradas.has(m.ano));
  return (
    <div style={{ position: 'absolute', left: 0, top: arriba ? 10 - (1 - k) * 110 : alto - 88 + (1 - k) * 100, width: ancho, height: 88, opacity: clamp(k * 1.5) }}>
      <div style={{ position: 'absolute', left: M - 26, top: 34, width: ancho - 2 * M + 52, height: H, background: 'rgba(235,226,207,.94)', boxShadow: '0 2px 6px rgba(0,0,0,.5)' }} />
      <svg width={ancho} height={88} style={{ position: 'absolute', left: 0, top: 0 }}>
        <line x1={M} x2={ancho - M} y1={34 + H - 9} y2={34 + H - 9} stroke={TINTA} strokeWidth={2} opacity={0.75} />
        {años.map((a) => <line key={a} x1={px(a)} x2={px(a)} y1={34 + H - 24} y2={34 + H - 9} stroke={TINTA} strokeWidth={2} opacity={0.75} />)}
        {segs.slice(1).map((s) => <line key={s.x0} x1={px(s.desde)} x2={px(s.desde)} y1={36} y2={34 + H - 2} stroke={OCRE_OSCURO} strokeWidth={1.5} strokeDasharray="3 3" />)}
        {marcas.map((m) => <path key={`mw${m.ano}`} d={`M${m.x} ${34 + H - 7} L${m.x - 12} ${31} L${m.x + 12} ${31} Z`} fill={PAPEL} stroke={TINTA_MEMORIA} strokeWidth={2.4} strokeLinejoin="round" opacity={OPACIDAD_MEMORIA * m.k} />)}
        {cuentas.map((c) => (
          <g key={`cu${c.de}-${c.a}`} opacity={OPACIDAD_MEMORIA * c.k} stroke={TINTA_MEMORIA} strokeWidth={2.6} fill="none">
            <path d={`M${c.x0} ${36} L${c.x0} ${29} L${c.x1} ${29} L${c.x1} ${36}`} strokeLinejoin="round" />
            {c.xm < c.x0 || c.xm > c.x1 ? <line x1={c.xm} x2={clamp(c.xm, c.x0, c.x1)} y1={30} y2={29} strokeDasharray="3 3" /> : null}
          </g>
        ))}
        {marcas.filter((m) => m.ve && Math.abs(m.xt - m.x) > 4).map((m) => <line key={`ml${m.ano}`} x1={m.xt} y1={27} x2={m.x} y2={31} stroke={TINTA_MEMORIA} strokeWidth={2} strokeDasharray="3 3" opacity={OPACIDAD_MEMORIA * m.k} />)}
        {/* el cursor: una cuña de latón sobre la tira */}
        <path d={`M${xc} ${34 + H - 7} L${xc - 13} ${30} L${xc + 13} ${30} Z`} fill="#a8862f" stroke="#4a3413" strokeWidth={2} strokeLinejoin="round" />
      </svg>
      {/* el año de la regla se calla bajo el cursor y bajo una pestaña de la memoria: no se enciman (auditoría del riel, Ep. 1, 2026-12-05) */}
      {años.map((a) => (Math.abs(px(a) - xc) < anchoRotulo / 2 + 40 || marcas.some((m) => m.ve && px(a) + 52 > m.xt - m.w / 2 - 4 && px(a) < m.xt + m.w / 2 + 4) ? null : (
        <div key={a} style={{ position: 'absolute', left: px(a) + 5, top: 38, fontFamily: fuente.mono, fontSize: 21, lineHeight: 1, color: TINTA, opacity: 0.8 }}>{a}</div>
      )))}
      {marcas.filter((m) => m.ve).map((m) => (
        <div key={`mt${m.ano}`} style={{ position: 'absolute', left: m.xt - m.w / 2, top: -2, width: m.w, textAlign: 'center', opacity: OPACIDAD_MEMORIA * m.k }}><PestanaMemoria texto={m.texto} tam={TAM} /></div>
      ))}
      {cuentas.map((c) => (
        <div key={`ct${c.de}-${c.a}`} style={{ position: 'absolute', left: c.xm - c.w / 2, top: -2, width: c.w, textAlign: 'center', opacity: OPACIDAD_MEMORIA * c.k }}><PestanaMemoria texto={c.rotuloCuenta} tam={TAM} fuerte /></div>
      ))}
      <div style={{ position: 'absolute', left: clamp(xc - anchoRotulo / 2, M - 20, ancho - M + 20 - anchoRotulo), top: 0, width: anchoRotulo, textAlign: 'center', background: '#a8862f', color: '#231a12',
        fontFamily: fuente.maquina, fontSize: 26, lineHeight: 1, padding: '5px 0 4px', boxShadow: 'inset 0 0 0 1.5px #4a3413, 0 2px 4px rgba(0,0,0,.45)', whiteSpace: 'nowrap' }}>{texto}</div>
      {abajo.length ? <RotulosAbajo linea={linea} rotulos={abajo} px={px} ancho={ancho} M={M} /> : null}
    </div>
  );
};
