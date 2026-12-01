import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { Acta, selloContinua, type CampoActa, type SelloActa } from '../../../src/components/expediente/Acta';
import { Cartulina, Chinche, Hilo, HiloCrudo, Pieza, TableroCorcho } from '../../../src/components/expediente/Corcho';
import { Flecha } from '../../../src/components/expediente/Flecha';
import { MarcaRecreacion } from '../../../src/components/expediente/Recreacion';
import { Exageracion, Recorte, type NivelExageracion } from '../../../src/components/expediente/Recorte';
import { Sorpresa } from '../../../src/components/expediente/Sorpresa';
import { clamp, tramo } from '../../../src/direction/anim';
import { fuente } from '../../../src/estilo/fuentes';
import reparto from '../../../videos/expediente/reparto.json';
import { FPS } from '../../remotion/comun';
import { actaDe, cargoYAnos, nombreCorto, persona, relacion } from './datos';

/**
 * Muestra 18h–18l · lo que piden los manuscritos nuevos (revisiones de fe del 1 de diciembre de 2026; DIRECCION_EXPEDIENTE
 * §14–15): el acta de dos pasos con CONTINÚA, el acta abierta, la flecha acusada, los varios rótulos y las ramas, el hilo
 * crudo, el rótulo RECREACIÓN, la sorpresa en ocre y las tres tallas de la exageración.
 *
 * Los datos salen de reparto.json (por `datos.ts`) y, donde el reparto todavía no los tiene, del guion que los pide, con
 * su línea (los textos de los sellos de La Fuente, la carta de La Fuente del Ep. 3). Ninguno se escribe aquí de nuevo.
 */

const CPS = 80;

/** Encadena los campos a máquina: cada uno empieza cuando termina el anterior (como MuestraActa). */
const encadenar = (campos: CampoActa[], desde: number): CampoActa[] => {
  let en = desde;
  return campos.map((c) => {
    const r = { ...c, en };
    en += (c.valor.length + (c.nota?.length ?? 0)) / CPS + 0.22;
    return r;
  });
};

/** Lo que va antes del primer «;» de un campo del reparto: el acta lleva una línea (DIRECCION_EXPEDIENTE §3, «qué hizo (una línea)»). */
const primeraParte = (s: string): string => s.split(/;\s*/)[0].replace(/[.,]$/, '');

// --- 18h · acta de dos pasos con CONTINÚA (La Fuente, Ep. 2) ---------------------------------------------------------

/**
 * La Fuente en el Ep. 2: destituido en 1831 y ministro de Hacienda en 1843 (002…/guion-v4.md, «Las actas»; reparto: sus
 * cargos y la relación `estado → la_fuente`, castigo, DESTITUIDO, 1831, Q, p. 153). Vuelve en el Ep. 3: CONTINÚA EN EL
 * EP. 3 (Q, p. 174; revision_manuscrito_v4_fe.md, «CONTINÚA»). 12 s: hay que leerla.
 */
export const MuestraActaDosPasos: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const lf = persona('la_fuente');
  const base = actaDe('la_fuente', 0, [], 0);
  const cargo = { ...base.cargo, valor: [lf.cargos[2], lf.cargos[3]].map((c) => `${c.cargo}, ${c.anos}`).join('; ') };
  const filas = base.filas.map((f) => (f.etiqueta === 'QUÉ HIZO' || f.etiqueta === 'CUÁNTO' ? { ...f, valor: primeraParte(f.valor), nota: undefined } : f));
  const todos = encadenar([base.nombre, cargo, ...filas], 0.55);
  const fin = todos[todos.length - 1];
  const s1 = fin.en + fin.valor.length / CPS + 0.45;
  const sellos: SelloActa[] = [
    { texto: 'DESTITUIDO · 1831', tono: 'tinta', en: s1 },
    { texto: 'MINISTRO DE HACIENDA · 1843', tono: 'ocre', en: s1 + 1.5 },
  ];
  const enC = s1 + 2.9;
  return (
    <AbsoluteFill>
      <Acta t={t} encabezado="ACTA DEL EXPEDIENTE" sub="EP. 2 · SAQUEO PATRIOTA" cps={CPS}
        foto={{ ancho: 280, estilo: 'clip', aspecto: 0.8, src: lf.imagen?.ruta, origen: [2048, 2048], recorte: { cx: 0.5, cy: 0.45, ancho: 0.46 } }}
        nombre={todos[0]} cargo={todos[1]} filas={todos.slice(2)} sello={sellos} continua={{ ...selloContinua(3), en: enC }} />
      <Sfx nombre="carpeta" en={0} fps={FPS} volumen={0.5} />
      {todos.map((c, i) => <Sfx key={i} nombre={`tecla-${(i % 3) + 1}`} en={c.en} fps={FPS} volumen={0.35} />)}
      <Sfx nombre="sello" en={sellos[0].en} fps={FPS} volumen={0.8} />
      <Sfx nombre="sello" en={sellos[1].en} fps={FPS} volumen={0.8} />
      <Sfx nombre="lapiz" en={sellos[1].en + 0.25} fps={FPS} volumen={0.35} dura={0.6} />
      <Sfx nombre="sello" en={enC} fps={FPS} volumen={0.55} />
    </AbsoluteFill>
  );
};

// --- 18i · acta abierta (Torrico, Ep. 3) -----------------------------------------------------------------------------

/**
 * El acta a medio llenar: lo que el episodio ya dijo está escrito; lo que no, en blanco; el lugar del sello, vacío. Después
 * cae el banderín CONTINÚA EN EL EP. 4 en el lugar del sello (Torrico sigue en el Ep. 4: reparto, `episodios`). Ilustra el
 * estado; qué campos quedan abiertos en el Ep. 3 lo decide su guion.
 */
export const MuestraActaAbierta: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const to = persona('torrico');
  const base = actaDe('torrico', 0, [], 0);
  const cargo = { ...base.cargo, valor: cargoYAnos(to, 0).replace(' · ', ', ') };
  const llenos = encadenar([base.nombre, cargo, ...base.filas.slice(0, 2).map((f) => ({ ...f, valor: primeraParte(f.valor) }))], 0.5);
  const abiertos = base.filas.slice(2).map((f) => (f.etiqueta === 'FUENTE' ? { ...f, en: 99 } : { ...f, valor: '', en: 99 }));
  const fin = llenos[llenos.length - 1];
  const enC = fin.en + fin.valor.length / CPS + 1.6;
  // la fuente se escribe al final de lo dicho (siempre va), los demás quedan en blanco
  const fuenteCampo = { ...abiertos[abiertos.length - 1], en: fin.en + fin.valor.length / CPS + 0.25 };
  return (
    <AbsoluteFill>
      <Acta t={t} encabezado="ACTA DEL EXPEDIENTE" sub="EP. 3 · LA DEUDA DEFRAUDADA" cps={CPS}
        foto={{ ancho: 280, estilo: 'clip', aspecto: 0.8, src: to.imagen?.ruta, origen: [1024, 1024], recorte: { cx: 0.5, cy: 0.44, ancho: 0.46 } }}
        nombre={llenos[0]} cargo={llenos[1]} filas={[...llenos.slice(2), ...abiertos.slice(0, -1), fuenteCampo]}
        sello={{ ...selloContinua(4), en: enC }} />
      <Sfx nombre="carpeta" en={0} fps={FPS} volumen={0.5} />
      {llenos.map((c, i) => <Sfx key={i} nombre={`tecla-${(i % 3) + 1}`} en={c.en} fps={FPS} volumen={0.35} />)}
      <Sfx nombre="sello" en={enC} fps={FPS} volumen={0.7} />
    </AbsoluteFill>
  );
};

// --- 18j · flecha acusada, varios rótulos y ramas (Ep. 2) ------------------------------------------------------------

/** Ficha clavada: cartulina con el nombre y el cargo del reparto. */
const Ficha: React.FC<{ id: string; x: number; y: number; cae?: number; t: number; rot?: number; cargo?: number; ancho?: number; nombre?: string }> = ({ id, x, y, cae, t, rot = 0, cargo = 0, ancho = 300, nombre }) => {
  const p = persona(id);
  return (
    <Pieza x={x} y={y} ancho={ancho} rot={rot} cae={cae} t={t} chinche={{ color: 'ocre', dx: ancho * 0.3, dy: -ancho * 0.27 }}>
      <Cartulina nombre={(nombre ?? nombreCorto(p)).toUpperCase()} cargo={p.colectivo ? undefined : cargoYAnos(p, cargo)} ancho={ancho} />
    </Pieza>
  );
};

/** Rótulo de laboratorio (no va en un episodio): dice qué se está mostrando. */
const Leyenda: React.FC<{ x: number; y: number; t: number; en: number; titulo: string; sub: string }> = ({ x, y, t, en, titulo, sub }) => {
  const k = tramo(t, en, 0.35, 'natural');
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', opacity: clamp(k * 2), whiteSpace: 'nowrap', textAlign: 'center',
      background: 'rgba(36,26,19,.92)', padding: '6px 16px 8px', boxShadow: '0 6px 14px rgba(0,0,0,.35)' }}>
      <div style={{ fontFamily: fuente.imprenta, fontSize: 28, color: '#ede4d3', letterSpacing: '0.05em', lineHeight: 1.1 }}>{titulo}</div>
      <div style={{ fontFamily: fuente.mono, fontSize: 21, color: '#c2a878', letterSpacing: '0.06em' }}>{sub}</div>
    </div>
  );
};

export const MuestraFlechasNuevas: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const acusa = relacion('estado', 'riva_aguero', 'dinero');
  // las tres relaciones deuda bonistas → estado del reparto, en su orden (1822, 1825, 1849)
  const deudas = reparto.relaciones.filter((r) => r.de === 'bonistas' && r.a === 'estado' && r.tipo === 'deuda');
  const comis = relacion('castilla', 'osma', 'cargo');
  return (
    <AbsoluteFill style={{ background: '#17110c' }}>
      <TableroCorcho>
        <Ficha id="estado" nombre="EL ESTADO" x={330} y={170} cae={0.1} t={t} rot={-1} />
        <Ficha id="bonistas" nombre="LOS BONISTAS" x={330} y={870} cae={0.25} t={t} rot={1.5} />
        <Ficha id="riva_aguero" x={1060} y={180} cae={0.4} t={t} rot={1.5} />
        <Ficha id="castilla" x={1320} y={500} cae={0.55} t={t} rot={-1.5} cargo={2} />
        <Ficha id="osma" x={1000} y={880} cae={0.7} t={t} rot={1} ancho={270} cargo={0} />
        <Ficha id="barreda" x={1640} y={880} cae={0.8} t={t} rot={-1.5} ancho={270} cargo={0} />
        {/* deuda: un trazo, tres rótulos (las tres veces que creció la deuda con los bonistas) */}
        <Flecha de={[290, 760]} a={[290, 285]} tipo="deuda" en={1.0} dura={1.2} t={t} fps={FPS} semilla="nuevos-deuda" ladoRotulo={1}
          rotulos={deudas.map((d, i) => ({ texto: d.texto ?? '', pos: [0.18, 0.5, 0.82][i], en: 1.4 + i * 0.45 }))} />
        {/* acusada: el trazo rojo entero, el «?» del corrector sobre la punta y SEGÚN LA ACUSACIÓN */}
        <Flecha de={[495, 170]} a={[895, 175]} tipo={acusa.tipo} estado="acusada" texto={acusa.texto} en={2.2} dura={0.8} t={t} fps={FPS} curva={-0.18} ladoRotulo={1} semilla="nuevos-acusada" />
        {/* ramas: un nombramiento que se abre en dos (Castilla nombra a los dos comisionados) */}
        <Flecha de={[1320, 612]} a={[1000, 772]} tipo={comis.tipo} rotulos={[{ texto: comis.texto ?? "", pos: 0.58, lado: 1 }]} en={3.1} dura={0.8} t={t} fps={FPS} ladoRotulo={1} semilla="nuevos-ramas"
          ramas={[{ desde: 0.12, a: [1640, 772] }]} />
      </TableroCorcho>
      <Leyenda x={700} y={770} t={t} en={2.6} titulo="VARIOS RÓTULOS" sub="un trazo, tres momentos" />
      <Leyenda x={1560} y={140} t={t} en={3.3} titulo="ACUSADA" sub="«?» y SEGÚN LA ACUSACIÓN" />
      <Leyenda x={1320} y={995} t={t} en={4.2} titulo="CON RAMAS" sub="un origen, dos destinos" />
      <Sfx nombre="lapiz" en={1.0} fps={FPS} volumen={0.35} dura={1.2} />
      <Sfx nombre="lapiz" en={2.2} fps={FPS} volumen={0.35} dura={0.8} />
      <Sfx nombre="tic" en={3.1} fps={FPS} volumen={0.3} />
      <Sfx nombre="lapiz" en={3.1} fps={FPS} volumen={0.35} dura={1.0} />
    </AbsoluteFill>
  );
};

// --- 18k · hilo crudo, RECREACIÓN y la sorpresa en ocre ---------------------------------------------------------------

/** La carta de La Fuente a Mendiburu, 7 de enero de 1852 (003…/guion-v3.md, ESC 4: transcripción textual de Q, n. 121). */
const CARTA = '«Me haría U. un distinguido servicio si U. me los firmara de preferencia» · Lima, 7 de enero de 1852 · Q, n. 121';
const RUTA_CARTA = 'videos/003-la-deuda-defraudada/imagenes/higgsfield/obj-19-carta-1852.png';

export const MuestraHiloRecreacion: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: '#17110c', overflow: 'hidden' }}>
      <TableroCorcho>
        {/* lo que dejó el Ep. 1: la ficha de La Serna, ya en el tablero; el hilo crudo va de chinche a chinche */}
        <Ficha id="la_serna" x={300} y={240} t={t} rot={-2} />
        <Ficha id="sucre" x={880} y={600} cae={0.2} t={t} rot={1.5} />
        <HiloCrudo de={[390, 159]} a={[970, 519]} en={0.7} t={t} />
        {/* para comparar el material (sin piezas: no afirma ninguna relación): el hilo rojo de la culpa */}
        <Chinche x={170} y={880} color="negra" t={t} />
        <Chinche x={760} y={830} color="negra" t={t} />
        <Hilo de={[170, 880]} a={[760, 830]} en={1.3} t={t} />
        {/* un papel generado con un texto real encima: lleva RECREACIÓN */}
        <Pieza x={1440} y={500} ancho={560} rot={2} cae={1.9} t={t} chinche={{ color: 'crema', dx: 0, dy: -340 }}>
          <div style={{ position: 'relative', width: 560, height: 750 }}>
            <Img src={staticFile(RUTA_CARTA)} style={{ width: 560, height: 750, display: 'block' }} />
            <div style={{ position: 'absolute', left: 44, right: 44, top: 300, background: 'rgba(241,234,219,.95)', padding: '14px 18px', boxShadow: '0 3px 6px rgba(0,0,0,.3)',
              fontFamily: fuente.maquina, fontSize: 27, lineHeight: 1.25, color: '#231a12' }}>{CARTA}</div>
            <MarcaRecreacion esquina="abajo-izq" tam={24} margen={34} texto="RECREACIÓN · TEXTO DE Q, N. 121" />
          </div>
        </Pieza>
      </TableroCorcho>
      <Leyenda x={500} y={40} t={t} en={1.6} titulo="HILO CRUDO" sub="viene del episodio anterior" />
      <Leyenda x={500} y={930} t={t} en={2.0} titulo="HILO ROJO" sub="culpa (para comparar)" />
      <Sorpresa t={t} en={4.1} dura={1.4} />
      <Sfx nombre="hoja" en={0.2} fps={FPS} volumen={0.3} />
      <Sfx nombre="soplo" en={0.7} fps={FPS} volumen={0.25} />
      <Sfx nombre="carta" en={1.9} fps={FPS} volumen={0.45} />
      <Sfx nombre="golpe" en={4.1} fps={FPS} volumen={0.7} />
      <Sfx nombre="campana" en={4.1} fps={FPS} volumen={0.35} dura={1.3} />
    </AbsoluteFill>
  );
};

// --- 18l · la exageración en tres niveles ----------------------------------------------------------------------------

/**
 * A más monto, cadena más grande y hasta dos pares de lentes (§14). Los tres casos del Ep. 1 y el Ep. 2 tal como los fija
 * la pasada de fe: Vega, nivel 1 con la tira SEGÚN ULLOA (su monto es versión de Ulloa; 005…/guion-v3.md: «cadena chica y
 * un par»; §15 dice que en el episodio Vega va SIN cadena: aquí solo enseña la talla); La Fuente, nivel 2 (más de 200 000
 * pesos, Q, pp. 142-143); Castelldosrius, nivel 3 sobre su silueta (B5; el premio más alto del Ep. 1, Q, p. 124).
 */
const RETRATOS: { id: string; nivel: NivelExageracion; src: string; recorte: { cx: number; cy: number; ancho: number }; ojos: [number, number]; tira?: string }[] = [
  { id: 'vega', nivel: 1, src: 'videos/003-la-deuda-defraudada/imagenes/retratos/medallon-silueta-vega.png', recorte: { cx: 0.5, cy: 0.46, ancho: 0.5 }, ojos: [0.47, 0.36], tira: 'SEGÚN ULLOA' },
  { id: 'la_fuente', nivel: 2, src: 'videos/003-la-deuda-defraudada/imagenes/retratos/medallon-la-fuente-1825.png', recorte: { cx: 0.5, cy: 0.45, ancho: 0.46 }, ojos: [0.46, 0.41] },
  { id: 'castelldosrius', nivel: 3, src: 'videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/medallon-silueta-virrey.png', recorte: { cx: 0.5, cy: 0.46, ancho: 0.5 }, ojos: [0.47, 0.36] },
];

export const MuestraExageracion: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const A = 400;
  return (
    <AbsoluteFill style={{ background: '#17110c' }}>
      <TableroCorcho>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(16,10,6,.42)' }} />
        {RETRATOS.map((r, i) => {
          const x = 330 + i * 600;
          const enE = 1.0 + i * 0.75;
          return (
            <Recorte key={r.id} id={`ex-${r.id}`} t={t} x={x} y={430} ancho={A} rot={[-3, 1.5, -1.5][i]} src={r.src} origen={[2048, 2048]} recorte={{ ...r.recorte, aspecto: 0.8 }}
              tijera trama={7} tinta="#231a12" borde={10} entra={0.2 + i * 0.12} desde={[0, 620]} giroDesde={6} pega={4.0 + i * 0.08} flota={6}
              encima={<Exageracion t={t} en={enE} nivel={r.nivel} padre={A} ojos={r.ojos} tira={r.tira} />} />
          );
        })}
      </TableroCorcho>
      {/* leyenda de laboratorio: el apellido por el que el guion los nombra */}
      {RETRATOS.map((r, i) => (
        <Leyenda key={r.id} x={330 + 30 + i * 600} y={905} t={t} en={1.0 + i * 0.75} titulo={`NIVEL ${r.nivel} · ${['VEGA', 'LA FUENTE', 'CASTELLDOSRIUS'][i]}`}
          sub={['cadena chica, un par', 'cadena mediana, un par', 'cadena grande, dos pares'][i]} />
      ))}
      <Sfx nombre="soplo" en={0.2} fps={FPS} volumen={0.3} />
      {RETRATOS.map((r, i) => <Sfx key={r.id} nombre="golpe" en={1.0 + i * 0.75} fps={FPS} volumen={0.45 + i * 0.1} />)}
      {RETRATOS.map((r, i) => <Sfx key={`m${r.id}`} nombre="monedas" en={1.35 + i * 0.75} fps={FPS} volumen={0.3 + i * 0.1} dura={0.7} />)}
    </AbsoluteFill>
  );
};
