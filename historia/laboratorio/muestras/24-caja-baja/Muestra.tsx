import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { espaciado, fuente } from '../../../src/estilo/fuentes';

/**
 * Muestra 24 · bloque 4 de la auditoría tipográfica del Ep. 1 (2026-12-08): ¿las frases y las citas siguen en mayúsculas?
 * Propuestas S1 (`auditoria tipográfica, primera mitad`) y S3 (segunda mitad). Es una decisión de dirección de Gerson: aquí solo
 * se muestra, no toca el episodio.
 *
 * Cinco piezas reales del Ep. 1 (texto, cuerpo, ancho, color y caja tal como están en `escenas.json`), una por segundo; en cada
 * una, tres versiones apiladas a escala 1:1 de pantalla (la de una ventana a pantalla completa):
 *   A · como está hoy: mayúsculas en su familia.
 *   B · la misma familia, el texto escrito en caja baja (IM Fell es de versalitas: sale versalita con inicial alta).
 *   C · EB Garamond en caja baja, la voz de las preguntas y de las citas a pantalla negra; las citas, en cursiva.
 *   D · lo mismo que C con el cuerpo × 1,25: la altura de x de la Garamond (0,41 em) es el 60 % de la altura de las mayúsculas
 *       de IM Fell (0,68 em), y su caja baja ocupa un 38 % menos de ancho; D devuelve parte del tamaño con ese ancho que sobra.
 * La caja se ajusta al texto, con el ancho de hoy como tope (el motor mide la cartela por su texto: `riel_compone.medir_texto`).
 * Los rótulos breves (sub, referencia) no cambian: la regla propuesta deja las mayúsculas para lo que tiene ≤ 5 palabras.
 */

type Familia = 'imprenta' | 'mono' | 'maquina';
type Caso = {
  id: string;
  min: string;
  donde: string;
  tipo: 'cartela' | 'tira';
  /** el cuerpo en px (de pantalla para la cartela de ventana a pantalla completa; del mundo para la tira) */
  tam: number;
  w?: number;
  color: string;
  familia: Familia;
  alinea?: 'left' | 'center';
  cita?: boolean;
  alto: string[];
  bajo: string[];
  sub?: string;
  refe?: string;
};

const NB = ' ';
const CASOS: Caso[] = [
  {
    id: 'V_LIMA', min: '5:18', donde: 's03 · ventana de Lima', tipo: 'cartela', tam: 34, w: 1180, color: '#ede4d3', familia: 'imprenta', alinea: 'left', refe: 'Q, P. 94',
    alto: [`LICENCIA DE${NB}VIAJE DE${NB}COSTUMBRE,`, `PERO CON UN${NB}SÉQUITO MUY GRANDE: MUCHOS FRANCESES`],
    bajo: [`Licencia de${NB}viaje de${NB}costumbre,`, `pero con un${NB}séquito muy grande: muchos franceses`],
  },
  {
    id: 'V_PLAYA', min: '10:12', donde: 's05 · la playa del contrabando', tipo: 'cartela', tam: 26, w: 717, color: '#ede4d3', familia: 'mono',
    alto: [`NI LA${NB}LANCHA NI EL${NB}BARCO LLEVAN BANDERA:`, `EL${NB}LIBRO NO DICE DE${NB}QUÉ PAÍS ERAN`],
    bajo: [`Ni la${NB}lancha ni el${NB}barco llevan bandera:`, `el${NB}libro no dice de${NB}qué país eran`],
  },
  {
    id: 'V_ROCA', min: '10:37', donde: 's05 · los pilares de la mina', tipo: 'cartela', tam: 34, w: 1127, color: '#f3d58a', familia: 'imprenta',
    alto: [`SACABAN MINERAL DE${NB}LA${NB}ROCA QUE SOSTENÍA LA${NB}MINA`, `Y${NB}TAPABAN EL${NB}HUECO CON DESMONTE`],
    bajo: [`Sacaban mineral de${NB}la${NB}roca que sostenía la${NB}mina`, `y${NB}tapaban el${NB}hueco con desmonte`],
  },
  {
    id: 'CITA74', min: '13:00', donde: 's06 · tira del corcho (cita de Amat)', tipo: 'tira', tam: 26, color: '#2a2018', familia: 'maquina', cita: true, sub: 'AMAT AL CONSEJO', refe: 'Q, N. 74',
    alto: ['«LA MALA CONDUCTA DE ULLOA Y LA NECESIDAD QUE HAY', 'DE QUE UN HECHO IGUAL NO QUEDE SIN CASTIGO»'],
    bajo: ['«La mala conducta de Ulloa y la necesidad que hay', 'de que un hecho igual no quede sin castigo»'],
  },
  {
    id: 'DESPOTICA', min: '15:03', donde: 's07 · ventana (cita de Quiroz)', tipo: 'cartela', tam: 34, w: 727, color: '#f3a08c', familia: 'imprenta', cita: true, refe: 'Q, P. 117',
    alto: [`«LA${NB}MISMA AUTORIDAD DESPÓTICA`, `QUE LOS${NB}CORREGIDORES»`],
    bajo: [`«La${NB}misma autoridad despótica`, `que los${NB}corregidores»`],
  },
];
export const CASOS_24 = CASOS.map((c) => c.id);
export const CUADROS_POR_CASO = 30; // 5 casos × 1 s = 150 cuadros, los 5 s de la regla del laboratorio

type Variante = 'A' | 'B' | 'C' | 'D';
const ROTULO: Record<Variante, string> = {
  A: 'A · hoy: mayúsculas',
  B: 'B · misma familia, caja baja',
  C: 'C · EB Garamond, caja baja',
  D: 'D · Garamond × 1,25',
};

/** El estilo de la letra de cada versión. C sube el cuerpo de la mono a 30 (la Garamond a 26 mide como una mono de 22). */
const letra = (c: Caso, v: Variante): React.CSSProperties => {
  if (v === 'C' || v === 'D') {
    const k = v === 'D' ? 1.25 : 1;
    return { fontFamily: fuente.libro, fontStyle: c.cita ? 'italic' : 'normal', fontSize: Math.round((c.familia === 'imprenta' ? c.tam : c.tam * 1.15) * k), letterSpacing: 0, lineHeight: 1.18 };
  }
  return {
    fontFamily: fuente[c.familia], fontWeight: c.familia === 'mono' ? 600 : 400, fontSize: c.tam, lineHeight: c.tipo === 'tira' ? 1.14 : 1.15,
    letterSpacing: v === 'A' ? espaciado[c.familia] : c.familia === 'imprenta' ? espaciado.imprenta : 0,
  };
};

const REF_CARTELA = '#cbb488';
const REF_PAPEL = '#6b5332';
const OCRE_OSCURO = '#4f3c22';

const Pieza: React.FC<{ c: Caso; v: Variante }> = ({ c, v }) => {
  const renglones = v === 'A' ? c.alto : c.bajo;
  const refTam = Math.max(13, c.tam * 0.5);
  if (c.tipo === 'tira') {
    return (
      <div style={{ position: 'relative', display: 'inline-block', background: '#f1eadb', color: c.color, whiteSpace: 'nowrap', borderLeft: `${Math.max(4, c.tam * 0.2)}px solid ${c.color}`,
        padding: `${c.tam * 0.32}px ${c.tam * 0.6}px ${c.tam * 0.26 + refTam * 1.1}px`, boxShadow: '0 4px 10px rgba(0,0,0,0.35)' }}>
        {renglones.map((l, i) => <div key={i} style={letra(c, v)}>{l}</div>)}
        {c.sub ? <div style={{ fontFamily: fuente.mono, fontWeight: 600, fontSize: Math.max(26, c.tam), lineHeight: 1.2, color: OCRE_OSCURO, letterSpacing: espaciado.mono, marginTop: c.tam * 0.1 }}>{c.sub}</div> : null}
        {c.refe ? <div style={{ position: 'absolute', right: c.tam * 0.6, bottom: c.tam * 0.16, fontFamily: fuente.mono, fontWeight: 600, fontSize: refTam, color: REF_PAPEL, letterSpacing: espaciado.mono }}>{c.refe}</div> : null}
      </div>
    );
  }
  return (
    <div style={{ position: 'relative', width: 'fit-content', maxWidth: c.w, boxSizing: 'border-box', background: 'rgba(20,16,12,0.78)', padding: '10px 18px 12px', boxShadow: '0 6px 18px rgba(0,0,0,0.35)', color: c.color,
      textAlign: c.alinea ?? 'center', textWrap: 'balance', ...(c.refe ? { paddingBottom: 12 + refTam * 1.1 } : {}) }}>
      {c.refe ? <div style={{ position: 'absolute', right: 18, bottom: 8, fontFamily: fuente.mono, fontWeight: 600, fontSize: refTam, lineHeight: 1.1, color: REF_CARTELA, letterSpacing: espaciado.mono, whiteSpace: 'nowrap' }}>{c.refe}</div> : null}
      {renglones.map((l, i) => <div key={i} style={letra(c, v)}>{l}</div>)}
    </div>
  );
};

export const MuestraCajaBaja: React.FC = () => {
  const f = useCurrentFrame();
  const c = CASOS[Math.min(CASOS.length - 1, Math.floor(f / CUADROS_POR_CASO))];
  // detrás, una imagen cualquiera de tono medio (las cartelas van sobre fotos y grabados; la tira, sobre el corcho)
  const fondo = c.tipo === 'tira' ? 'radial-gradient(ellipse at 40% 40%, #8a6a45, #5b4229)' : 'linear-gradient(160deg, #6f6658 0%, #8f8572 45%, #4d463c 100%)';
  return (
    <AbsoluteFill style={{ background: fondo }}>
      <div style={{ position: 'absolute', left: 60, top: 34, fontFamily: fuente.mono, fontWeight: 600, fontSize: 22, color: '#f1eadb', letterSpacing: espaciado.mono, opacity: 0.9 }}>
        {`${c.id} · ${c.min} · ${c.donde}`}
      </div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 80, bottom: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}>
        {(['A', 'B', 'C', 'D'] as Variante[]).map((v) => (
          <div key={v} style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
            <div style={{ width: 230, flex: 'none', fontFamily: fuente.mono, fontWeight: 600, fontSize: 20, color: '#f1eadb', opacity: 0.85, letterSpacing: espaciado.mono }}>{ROTULO[v]}</div>
            <Pieza c={c} v={v} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
