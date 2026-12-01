import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { Papel } from '../atmosfera/Papel';
import { FiltroDesgaste } from '../graficos/svg';
import { fuente } from '../../estilo/fuentes';
import { textura } from '../../estilo/recursos';
import { TINTA } from './Corcho';
import { FotoExpediente, type FotoProps } from './Foto';

/**
 * El acta por personaje (DIRECCION_EXPEDIENTE §3): una hoja de reporte sobre una carpeta de manila. Cada campo se escribe
 * a máquina cuando la voz lo dice (`en` de cada campo, de los beats de la escena) y el acta se cierra con el sello de
 * «qué le pasó». Los datos vienen tal cual de `videos/expediente/reparto.json` (ninguno se escribe aquí).
 *
 * Adaptada de la referencia (ficha-acta.png), no copiada: de allá se toma la carpeta, la foto con clip y la grilla de
 * casillas; los campos son los del canal y la hoja es papel de la serie.
 */

export type CampoActa = { etiqueta: string; valor: string; en: number; /** segunda línea, más chica (equivalencia, nota). */ nota?: string };

export type SelloActa = { texto: string; en: number; tono: 'rojo' | 'apagado' | 'tinta' | 'azul' | 'ocre' | 'gris' };

const TONOS: Record<SelloActa['tono'], string> = { rojo: '#b3261e', apagado: '#8a4b3e', tinta: '#231a12', azul: '#2c4a73', ocre: '#7d5a12', gris: '#4a4d52' };
/** Etiquetas de las casillas: ocre oscuro sobre el papel (medido 5,9:1; el ocre del canal, 2,0:1, no alcanza). */
const ETIQUETA = '#6b5332';

/**
 * El sello según `que_le_paso` y su base (reparto.json, convenciones). Con base INF (lectura nuestra porque el libro no
 * registra pena) el sello NO dice «IMPUNE»: dice «SIN PENA REGISTRADA» (Gerson, 2026-12-01, DIRECCION_EXPEDIENTE §3).
 */
/**
 * Cómo se entinta cada sello. IMPUNE es rojo lleno: marco grueso y letra gruesa (es una condena del canal, con fuente).
 * SIN PENA REGISTRADA es otra cosa, un hueco del registro, y no debe leerse igual (Gerson, 2026-12-01,
 * DIRECCION_EXPEDIENTE §13): marrón rojizo apagado, marco punteado y doble filete fino, letra delgada y la tinta más
 * floja. Medido sobre la hoja: 5,4:1 (rojo de IMPUNE: 5,3:1); ΔE OKLab entre los dos, 0,09.
 */
const ENTINTADO: Record<'lleno' | 'hueco', { marco: number; raya?: string; filete: number; peso: number; opacidad: number; desgaste: number }> = {
  lleno: { marco: 9, filete: 3, peso: 700, opacidad: 0.92, desgaste: 0.3 },
  hueco: { marco: 4.5, raya: '16 8', filete: 1.8, peso: 500, opacidad: 0.9, desgaste: 0.26 },
};

export const selloDe = (queLePaso: string, base: string): Omit<SelloActa, 'en'> => {
  if (queLePaso === 'impune') return base === 'INF' ? { texto: 'SIN PENA REGISTRADA', tono: 'apagado' } : { texto: 'IMPUNE', tono: 'rojo' };
  if (queLePaso === 'castigado') return { texto: 'CASTIGADO', tono: 'tinta' };
  if (queLePaso === 'absuelto') return { texto: 'ABSUELTO', tono: 'azul' };
  if (queLePaso === 'ascendido') return { texto: 'ASCENDIDO', tono: 'ocre' };
  if (queLePaso === 'murio_antes') return { texto: 'MURIÓ ANTES DEL JUICIO', tono: 'gris' };
  return { texto: 'EL LIBRO NO LO DICE', tono: 'gris' };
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
  filas: CampoActa[];
  sello: SelloActa;
  /** Velocidad de la máquina (letras por segundo). En un episodio la da la voz; 40 deja leer a 17 l/s sin esperar. */
  cps?: number;
  /** Segundo en que entra la carpeta (cae sobre la mesa). */
  entra?: number;
};

export const Acta: React.FC<ActaProps> = ({ t, encabezado, sub, foto, nombre, cargo, filas, sello, cps = 40, entra = 0 }) => {
  const kE = tramo(t, entra, 0.55, 'tenso');
  // el golpe del sello mueve apenas la hoja (papel sobre carpeta: no se deforma, se sacude 2 px)
  const golpe = asienta(t, sello.en, 2.2, 38, 16);
  const ks = tramo(t, sello.en - 0.16, 0.16, 'tenso');
  const color = TONOS[sello.tono];
  const tinta = ENTINTADO[sello.tono === 'apagado' ? 'hueco' : 'lleno'];
  // el texto completo ocupa su lugar desde el principio (invisible) y la máquina escribe encima: nada se corre al escribir
  const reserva = (completo: string, escrito: string, estilo: React.CSSProperties) => (
    <div style={{ position: 'relative', ...estilo }}>
      <div style={{ visibility: 'hidden' }}>{completo || ' '}</div>
      <div style={{ position: 'absolute', left: 0, top: 0, right: 0 }}>{escrito}</div>
    </div>
  );
  const campo = (c: CampoActa, tam: number, fam: string = fuente.maquina) =>
    reserva(c.valor, aMaquina(c.valor, t, c.en, cps), { fontFamily: fam, fontSize: tam, color: TINTA, lineHeight: 1.22 });
  const etiqueta = (s: string) => <div style={{ fontFamily: fuente.imprenta, fontSize: 25, color: ETIQUETA, letterSpacing: '0.08em', lineHeight: 1, marginBottom: 4 }}>{s}</div>;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#241c15', overflow: 'hidden' }}>
      {/* la mesa: madera oscura con luz de lámpara */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 80% at 40% 30%, #4a3624 0%, #2a1f16 70%, #17110c 100%)' }} />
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
        <div style={{ position: 'absolute', left: 250, top: 112, width: 1420, height: 930, transform: `rotate(-0.8deg) translateY(${golpe}px)`, boxShadow: '0 4px 6px rgba(0,0,0,.3), 0 18px 40px rgba(0,0,0,.35)' }}>
          <Papel color="#efe7d6" envejecido={0.22} />
          {/* encabezado */}
          <div style={{ position: 'absolute', left: 56, right: 56, top: 34, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderBottom: `3px double ${ETIQUETA}`, paddingBottom: 12 }}>
            <div style={{ fontFamily: fuente.imprenta, fontSize: 46, color: TINTA, letterSpacing: '0.06em' }}>{encabezado}</div>
            {sub ? <div style={{ fontFamily: fuente.maquina, fontSize: 26, color: ETIQUETA }}>{sub}</div> : null}
          </div>
          {/* columna de la foto */}
          <div style={{ position: 'absolute', left: 60, top: 140 }}>
            <FotoExpediente {...foto} />
          </div>
          {/* nombre y cargo, a la derecha de la foto */}
          <div style={{ position: 'absolute', left: 400, right: 60, top: 140 }}>
            {etiqueta('NOMBRE')}
            {campo(nombre, 46, fuente.imprenta)}
            <div style={{ height: 12 }} />
            {etiqueta('CARGO Y AÑOS')}
            {campo(cargo, 30)}
          </div>
          {/* filas */}
          <div style={{ position: 'absolute', left: 400, right: 60, top: 330 }}>
            {filas.map((f, i) => (
              <div key={i} style={{ borderTop: `1.5px solid ${ETIQUETA}55`, paddingTop: 7, paddingBottom: 8 }}>
                {etiqueta(f.etiqueta)}
                {campo(f, f.etiqueta === 'FUENTE' ? 23 : 28, f.etiqueta === 'FUENTE' ? fuente.mono : fuente.maquina)}
                {f.nota ? reserva(f.nota, aMaquina(f.nota, t, f.en + f.valor.length / cps, cps), { fontFamily: fuente.maquina, fontSize: 23, color: ETIQUETA, lineHeight: 1.2, marginTop: 4 }) : null}
              </div>
            ))}
          </div>
          <div style={{ position: 'absolute', left: 60, top: 600 }}>{etiqueta('QUÉ LE PASÓ')}</div>
          {/* el sello: cae hacia la cámara (no se deforma: se pasa de tamaño y vuelve) sobre la columna de la foto */}
          {ks > 0 ? (
            <div style={{ position: 'absolute', left: 50, top: 640, width: 330, transform: `rotate(-10deg) scale(${mix(1.7, 1, ks) + asienta(t, sello.en, 0.06, 30, 12)})`, transformOrigin: '50% 50%', opacity: clamp(ks * 2.5) }}>
              <svg viewBox="0 0 380 190" width={330} height={165} style={{ overflow: 'visible', mixBlendMode: 'multiply' }}>
                <defs><FiltroDesgaste id="acta-sello" semilla={11} desgaste={tinta.desgaste} /></defs>
                <g filter="url(#acta-sello)" opacity={tinta.opacidad}>
                  <rect x={6} y={6} width={368} height={178} rx={10} fill="none" stroke={color} strokeWidth={tinta.marco} strokeDasharray={tinta.raya} />
                  <rect x={20} y={20} width={340} height={150} rx={5} fill="none" stroke={color} strokeWidth={tinta.filete} />
                  {tinta.raya ? <rect x={27} y={27} width={326} height={136} rx={4} fill="none" stroke={color} strokeWidth={tinta.filete} /> : null}
                  {sello.texto.split(' ').length > 2
                    ? (() => {
                      const p = sello.texto.split(' ');
                      const corte = Math.ceil(p.length / 2);
                      return [p.slice(0, corte).join(' '), p.slice(corte).join(' ')].map((l, i) => (
                        <text key={i} x={190} y={86 + i * 56} textAnchor="middle" fill={color} fontFamily={fuente.afiche} fontWeight={tinta.peso} fontSize={tinta.raya ? 46 : 50} letterSpacing={tinta.raya ? 4 : 2}>{l}</text>
                      ));
                    })()
                    : <text x={190} y={116} textAnchor="middle" fill={color} fontFamily={fuente.afiche} fontWeight={tinta.peso} fontSize={70} letterSpacing={3}>{sello.texto}</text>}
                </g>
              </svg>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
