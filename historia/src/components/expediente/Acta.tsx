import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { Papel } from '../atmosfera/Papel';
import { FiltroDesgaste } from '../graficos/svg';
import { fuente } from '../../estilo/fuentes';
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
 * Tintas de los sellos. `continua` es la tinta violeta de tampón (la de copiar, de oficina del siglo XIX): no es ningún
 * veredicto, dice que el caso sigue. Va además con su forma propia, un banderín que apunta a la derecha, para que no se lea
 * como un sello de pena aunque se vea chico o en grises (la forma manda, no el color).
 */
export type TonoSello = 'rojo' | 'apagado' | 'tinta' | 'azul' | 'ocre' | 'gris' | 'continua';

export type SelloActa = { texto: string; en: number; tono: TonoSello };

/** El sello chico CONTINÚA en el margen de un acta ya sellada; `tachaEn`: el corrector lo tacha cuando el caso se cierra. */
export type ContinuaActa = { texto: string; en: number; tachaEn?: number };

const TONOS: Record<TonoSello, string> = {
  rojo: '#b3261e', apagado: '#8a4b3e', tinta: '#231a12', azul: '#2c4a73', ocre: '#7d5a12', gris: '#4a4d52', continua: '#4a2f7a',
};
/** Etiquetas de las casillas: ocre oscuro sobre el papel (medido 5,9:1; el ocre del canal, 2,0:1, no alcanza). */
const ETIQUETA = '#6b5332';
const ROJO_CORRECTOR = '#b3261e';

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
  if (queLePaso === 'sin_pena_registrada') return { texto: 'SIN PENA REGISTRADA', tono: 'apagado' };
  if (queLePaso === 'castigado') return { texto: 'CASTIGADO', tono: 'tinta' };
  if (queLePaso === 'absuelto') return { texto: 'ABSUELTO', tono: 'azul' };
  if (queLePaso === 'ascendido') return { texto: 'ASCENDIDO', tono: 'ocre' };
  if (queLePaso === 'murio_antes') return { texto: 'MURIÓ ANTES DEL JUICIO', tono: 'gris' };
  return { texto: 'EL LIBRO NO LO DICE', tono: 'gris' };
};

/**
 * CONTINÚA (DIRECCION_EXPEDIENTE §14): el acta no se cierra en este episodio. `episodio` es el número del episodio donde
 * sigue el caso («CONTINÚA EN EL EP. 3»). Sirve como sello principal de un acta abierta o, con `continua`, como sello chico
 * al margen de un acta que ya tiene el suyo.
 */
export const selloContinua = (episodio: number | string): Omit<SelloActa, 'en'> => ({ texto: `CONTINÚA EN EL EP. ${episodio}`, tono: 'continua' });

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
 */
const renglones = (texto: string): string[] => {
  if (texto.includes(' · ')) {
    const i = texto.indexOf(' · ');
    const antes = texto.slice(0, i);
    return [...(antes.length > 13 ? enDos(antes) : [antes]), texto.slice(i + 3)];
  }
  return enDos(texto);
};

/**
 * Un sello entintado (380 × 190 de dibujo). La letra se achica si el renglón no cabe (Oswald: ~0,5 em por mayúscula,
 * medido a ojo en los cuadros) y, en último caso, se comprime con `textLength`: nunca se sale del marco.
 */
export const SelloTinta: React.FC<{ id: string; texto: string; tono: TonoSello; ancho: number; semilla: number }> = ({ id, texto, tono, ancho, semilla }) => {
  const color = TONOS[tono];
  if (tono === 'continua') return <Banderin id={id} texto={texto} ancho={ancho} semilla={semilla} />;
  const tinta = ENTINTADO[tono === 'apagado' ? 'hueco' : 'lleno'];
  const lineas = renglones(texto);
  const util = 316;
  const n = lineas.length;
  const base = n > 2 ? 42 : n > 1 ? (tinta.raya ? 46 : 50) : 70;
  const largo = Math.max(...lineas.map((l) => l.length));
  // Oswald en mayúsculas, 700: ~0,55 em por letra con su espaciado (medido en los cuadros de la muestra 18h)
  const tam = Math.min(base, util / (largo * 0.55));
  return (
    <svg viewBox="0 0 380 190" width={ancho} height={(ancho * 190) / 380} style={{ overflow: 'visible', mixBlendMode: 'multiply', display: 'block' }}>
      <defs><FiltroDesgaste id={id} semilla={semilla} desgaste={tinta.desgaste} /></defs>
      <g filter={`url(#${id})`} opacity={tinta.opacidad}>
        <rect x={6} y={6} width={368} height={178} rx={10} fill="none" stroke={color} strokeWidth={tinta.marco} strokeDasharray={tinta.raya} />
        <rect x={20} y={20} width={340} height={150} rx={5} fill="none" stroke={color} strokeWidth={tinta.filete} />
        {tinta.raya ? <rect x={27} y={27} width={326} height={136} rx={4} fill="none" stroke={color} strokeWidth={tinta.filete} /> : null}
        {lineas.map((l, i) => {
          // renglones centrados en el sello (alto de renglón 1,12 em; la línea base va 0,36 em debajo del centro)
          const y = 95 + (i - (n - 1) / 2) * tam * 1.12 + tam * 0.36;
          const estimado = l.length * tam * 0.55;
          return (
            <text key={i} x={190} y={y} textAnchor="middle" fill={color} fontFamily={fuente.afiche} fontWeight={tinta.peso} fontSize={tam}
              letterSpacing={tinta.raya ? 4 : 2} {...(estimado > util ? { textLength: util, lengthAdjust: 'spacingAndGlyphs' as const } : {})}>{l}</text>
          );
        })}
      </g>
    </svg>
  );
};

/**
 * El sello CONTINÚA: un banderín que apunta a la derecha (hacia el episodio que viene), en tinta violeta de tampón, con un
 * filete y una flecha chica antes del texto. Su forma no se parece a ningún sello de pena (todos son rectángulos).
 */
const Banderin: React.FC<{ id: string; texto: string; ancho: number; semilla: number }> = ({ id, texto, ancho, semilla }) => {
  const color = TONOS.continua;
  const W = 460, H = 120;
  const util = 330;
  const tam = Math.min(44, util / (texto.length * 0.47));
  const estimado = texto.length * tam * 0.47;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={ancho} height={(ancho * H) / W} style={{ overflow: 'visible', mixBlendMode: 'multiply', display: 'block' }}>
      <defs><FiltroDesgaste id={id} semilla={semilla} desgaste={0.24} /></defs>
      <g filter={`url(#${id})`} opacity={0.93}>
        <path d={`M6 6 L${W - 62} 6 L${W - 6} ${H / 2} L${W - 62} ${H - 6} L6 ${H - 6} Z`} fill="none" stroke={color} strokeWidth={7} strokeLinejoin="round" />
        <path d={`M18 18 L${W - 68} 18 L${W - 22} ${H / 2} L${W - 68} ${H - 18} L18 ${H - 18} Z`} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
        <path d={`M34 ${H / 2} L64 ${H / 2} M54 ${H / 2 - 11} L66 ${H / 2} L54 ${H / 2 + 11}`} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <text x={80} y={H / 2 + tam * 0.36} fill={color} fontFamily={fuente.afiche} fontWeight={600} fontSize={tam} letterSpacing={2}
          {...(estimado > util ? { textLength: util, lengthAdjust: 'spacingAndGlyphs' as const } : {})}>{texto}</text>
      </g>
    </svg>
  );
};

/** El sello cae hacia la cámara (no se deforma: se pasa de tamaño y vuelve); `apaga` lo deja más tenue (un paso anterior). */
const SelloCae: React.FC<{ t: number; en: number; x: number; y: number; ancho: number; rot: number; apaga?: number; children: React.ReactNode }> = ({ t, en, x, y, ancho, rot, apaga = 0, children }) => {
  const ks = tramo(t, en - 0.16, 0.16, 'tenso');
  if (ks <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: ancho, transform: `rotate(${rot}deg) scale(${mix(1.7, 1, ks) + asienta(t, en, 0.06, 30, 12)})`,
      transformOrigin: '50% 50%', opacity: clamp(ks * 2.5) * (1 - apaga) }}>
      {children}
    </div>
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
};

export const Acta: React.FC<ActaProps> = ({ t, encabezado, sub, foto, nombre, cargo, filas, sello, continua, cps = 40, entra = 0, sinMesa = false, densa = false, bando = null }) => {
  const bandos: ('investigado' | 'denuncio')[] = bando === 'doble' ? ['investigado', 'denuncio'] : bando === 'acusado' ? ['investigado'] : bando ? [bando] : [];
  const kE = sinMesa ? 1 : tramo(t, entra, 0.55, 'tenso');
  const sellos = sello === undefined ? [] : Array.isArray(sello) ? sello : [sello];
  const dosPasos = sellos.length > 1;
  // el golpe de cada sello mueve apenas la hoja (papel sobre carpeta: no se deforma, se sacude 2 px)
  const golpe = [...sellos.map((s) => s.en), ...(continua ? [continua.en] : [])].reduce((g, en) => g + asienta(t, en, 2.2, 38, 16), 0);
  // el texto completo ocupa su lugar desde el principio (invisible) y la máquina escribe encima: nada se corre al escribir
  const reserva = (completo: string, escrito: string, estilo: React.CSSProperties) => (
    <div style={{ position: 'relative', ...estilo }}>
      <div style={{ visibility: 'hidden' }}>{completo || ' '}</div>
      <div style={{ position: 'absolute', left: 0, top: 0, right: 0 }}>{escrito}</div>
    </div>
  );
  // campo pendiente (acta abierta): una línea en blanco, punteada, del alto de un renglón
  const enBlanco = (tam: number) => <div style={{ height: tam * 1.22, width: '62%', borderBottom: `2px dotted ${ETIQUETA}99` }} />;
  const campo = (c: CampoActa, tam: number, fam: string = fuente.maquina) =>
    c.valor === '' ? enBlanco(tam) : reserva(c.valor, aMaquina(c.valor, t, c.en, cps), { fontFamily: fam, fontSize: tam, color: TINTA, lineHeight: 1.22 });
  const etiqueta = (s: string) => <div style={{ fontFamily: fuente.imprenta, fontSize: densa ? 19 : 25, color: ETIQUETA, letterSpacing: '0.08em', lineHeight: 1, marginBottom: densa ? 2 : 4 }}>{s}</div>;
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
            <div style={{ fontFamily: fuente.imprenta, fontSize: 46, color: TINTA, letterSpacing: '0.06em' }}>{encabezado}</div>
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
            {etiqueta('CARGO Y AÑOS')}
            {campo(cargo, densa ? 23 : 30)}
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
          <div style={{ position: 'absolute', left: 60, top: 600 }}>{etiqueta('QUÉ LE PASÓ')}</div>
          {/* acta abierta (sin sello, o con el banderín CONTINÚA por sello): el lugar del sello, vacío hasta que cae */}
          {sellos.length === 0 || (sellos[0].tono === 'continua' && t < sellos[0].en - 0.16) ? (
            <div style={{ position: 'absolute', left: 58, top: 646, width: 314, height: 150, border: `2.5px dashed ${ETIQUETA}bb`, borderRadius: 8, transform: 'rotate(-2deg)' }} />
          ) : null}
          {sellos.map((s, i) => {
            const l = lugar(i);
            return (
              <SelloCae key={i} t={t} en={s.en} x={l.x} y={l.y} ancho={l.ancho} rot={l.rot} apaga={i === 0 ? apagaPrimero : 0}>
                <SelloTinta id={`acta-sello-${i}`} texto={s.texto} tono={s.tono} ancho={l.ancho} semilla={11 + i * 7} />
              </SelloCae>
            );
          })}
          {/* dos pasos: el corrector une el primero con el segundo (lo que vino después) */}
          {kFlecha > 0 ? (
            <svg width={80} height={200} style={{ position: 'absolute', left: 320, top: 680, overflow: 'visible' }}>
              <path d="M4 20 C52 30 62 110 30 160" fill="none" stroke={ROJO_CORRECTOR} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kFlecha} />
              {kFlecha > 0.92 ? <path d="M48 154 L30 160 L29 141" fill="none" stroke={ROJO_CORRECTOR} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /> : null}
            </svg>
          ) : null}
          {/* CONTINÚA chico, al pie de la hoja, a la derecha: el caso sigue en otro episodio */}
          {continua ? (
            <SelloCae t={t} en={continua.en} x={1000} y={846} ancho={360} rot={-3}>
              <SelloTinta id="acta-continua" texto={continua.texto} tono="continua" ancho={360} semilla={29} />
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
