/**
 * Hojas de revisión de los personajes de sh03 v3 (silla DIBUJO): personajes, poses y esqueleto (auditoría de curvas). Stills
 * de 1080 × 1920 como la hoja S (`hoja-tinta-*`); se exportan a `videos/shorts/ep1/sh03/v3/personajes/`.
 */
import { AbsoluteFill } from 'remotion';
import { fuente } from '../../../../estilo/fuentes';
import { gris, TINTA } from '../../../tinta/estilo';
import { auditar } from './geometria';
import { figuraDe, rigDe, type Figura, type Opciones, type Tipo } from './figuras';
import { corona, libroCuentas, padron, sitial } from './objetos';
import { EsqueletoSvg, FiguraSvg, HEX } from './Personaje';

const Titulo: React.FC<{ a: string; b: string }> = ({ a, b }) => (
  <div style={{ position: 'absolute', left: 60, top: 50, right: 60 }}>
    <div style={{ fontFamily: fuente.libro, fontWeight: 600, fontSize: 52, color: TINTA.tinta, lineHeight: 1.1 }}>{a}</div>
    <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 30, color: TINTA.sombra, marginTop: 6 }}>{b}</div>
  </div>
);
const Seccion: React.FC<{ y: number; texto: string }> = ({ y, texto }) => (
  <div style={{ position: 'absolute', left: 60, top: y, fontFamily: fuente.imprenta, fontSize: 30, letterSpacing: 2, color: TINTA.tinta }}>{texto}</div>
);
const Pie: React.FC<{ x: number; y: number; w: number; a: string; b?: string }> = ({ x, y, w, a, b }) => (
  <div style={{ position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', fontFamily: fuente.libro, color: TINTA.tinta, lineHeight: 1.12 }}>
    <div style={{ fontSize: 25, fontWeight: 600 }}>{a}</div>
    {b ? <div style={{ fontSize: 21, color: TINTA.sombra }}>{b}</div> : null}
  </div>
);

/** Una figura con los pies en (x, y) de la hoja, a escala `s` (px por u). */
const Pieza: React.FC<{ id: string; fig: Figura; x: number; y: number; s: number; silueta?: boolean; apagado?: number; sinContacto?: boolean }> = ({ id, fig, x, y, s, ...r }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><FiguraSvg id={id} fig={fig} esc={s} {...r} /></g>
);
const fig = (t: Tipo, pose = 'quieto', o: Opciones = {}) => figuraDe(t, rigDe(t, pose), o);

const PERSONAS: { t: Tipo; a: string; b: string; o?: Opciones }[] = [
  { t: 'comerciante', a: 'comerciante', b: 'Cañete, 1696' },
  { t: 'corregidor', a: 'corregidor', b: 'vara y libro' },
  { t: 'funcionario', a: 'funcionario', b: 'corregidor chico' },
  { t: 'castelfuerte', a: 'Castelfuerte', b: 'militar, 1724' },
  { t: 'cura', a: 'cura', b: 'sotana y bonete' },
  { t: 'tributario', a: 'tributario', b: 'unku y yacolla' },
  { t: 'muchacho', a: 'muchacho', b: 'menor de 18' },
  { t: 'anciano', a: 'anciano', b: 'mayor de 55' },
  { t: 'muleta', a: 'con muleta', b: 'incapacidad física' },
  { t: 'cacique', a: 'cacique', b: 'vara y tocapu' },
];

const Personajes: React.FC = () => {
  const S = 1.18;
  const xs = [118, 330, 540, 750, 962];
  return (
    <>
      <Titulo a="sh03 · personajes" b="Tinta de la hoja S · una luz arriba a la izquierda · adulto = 196 u (7 cabezas)" />
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
        {[640, 1110].map((y) => <line key={y} x1={50} x2={1030} y1={y} y2={y} stroke={TINTA.medio} strokeWidth={2} />)}
        {PERSONAS.map((p, i) => (
          <Pieza key={p.t} id={`hp-${p.t}`} fig={fig(p.t, 'quieto', p.o)} x={xs[i % 5]} y={i < 5 ? 640 : 1110} s={S} />
        ))}
        {/* el alto común de los tributarios: una línea a 196 u */}
        <line x1={50} x2={1030} y1={1110 - 196 * S} y2={1110 - 196 * S} stroke={TINTA.rojo} strokeWidth={1.5} strokeDasharray="8 8" opacity={0.6} />
        {/* objetos */}
        <Pieza id="ho-sitial" fig={sitial(false)} x={150} y={1500} s={0.6} />
        <Pieza id="ho-sitial2" fig={sitial(true)} x={350} y={1500} s={0.6} />
        <Pieza id="ho-corona" fig={corona(true)} x={560} y={1380} s={1.15} sinContacto />
        <Pieza id="ho-corona-m" fig={corona(false)} x={700} y={1380} s={0.7} sinContacto />
        <Pieza id="ho-libro" fig={libroCuentas(true)} x={895} y={1440} s={0.6} />
        
        <Pieza id="ho-padron" fig={padron(760, 0.62)} x={530} y={1530} s={0.36} />
        <Pieza id="ho-canete" fig={fig('comerciante', 'quieto', { bolsa: 'ninguna' })} x={995} y={1690} s={0.56} apagado={1} />
        {/* prueba de silueta, a ciegas: todo en tinta, al tamaño de la fila del short (≈ 100 px) */}
        {PERSONAS.map((p, i) => (
          <g key={p.t}>
            <Pieza id={`hs-${p.t}`} fig={fig(p.t, 'quieto', p.o)} x={80 + i * 92} y={1860} s={0.5} silueta />
            <text x={80 + i * 92} y={1896} fontFamily={fuente.libro} fontSize={20} textAnchor="middle" fill={TINTA.sombra}>{i + 1}</text>
          </g>
        ))}
      </svg>
      {PERSONAS.map((p, i) => <Pie key={p.t} x={xs[i % 5]} y={i < 5 ? 652 : 1122} w={205} a={p.a} b={p.b} />)}
      <Seccion y={1196} texto="OBJETOS" />
      <Pie x={250} y={1512} w={380} a="sitial del virrey" b="apagado · encendido («virrey»)" />
      <Pie x={630} y={1395} w={300} a="corona real" b="tinta en su beat · medio después" />
      <Pie x={895} y={1518} w={250} a="libro de dos cuentas" />
      <Pie x={630} y={1548} w={300} a="padrón (a medio desenrollar)" />
      <Pie x={850} y={1615} w={220} a="Cañete al final" b="discontinuo" />
      <Seccion y={1700} texto="SILUETAS A CIEGAS · TAMAÑO DE LA FILA" />
    </>
  );
};

const POSES_HOJA: { t: Tipo; pose: string; a: string; b: string; o?: Opciones; apagado?: number }[][] = [
  [
    { t: 'comerciante', pose: 'quieto', a: 'quieto', b: 'A3 «un comerciante»' },
    { t: 'comerciante', pose: 'paga', a: 'paga', b: 'A6–A8 la bolsa al sillón', o: { bolsa: 'ofrece' } },
    { t: 'comerciante', pose: 'recibe', a: 'recibe', b: 'A10–A12 vuelve la plata', o: { bolsa: 'ninguna' } },
    { t: 'comerciante', pose: 'quieto', a: 'apagado', b: 'I2 Acapulco, 1697', o: { bolsa: 'ninguna' }, apagado: 1 },
  ],
  [
    { t: 'corregidor', pose: 'quieto', a: 'quieto', b: 'C2 «corregidor»' },
    { t: 'corregidor', pose: 'cobra', a: 'cobra', b: 'C11–C13 abre el libro', o: { libroAbierto: true } },
    { t: 'corregidor', pose: 'amenaza', a: 'amenaza', b: 'E9 «amenazas»' },
    { t: 'corregidor', pose: 'golpea', a: 'golpea el suelo', b: 'E10 «fuerza»: nadie cae' },
  ],
  [
    { t: 'tributario', pose: 'quieto', a: 'de pie', b: 'C9 la fila' },
    { t: 'tributario', pose: 'entrega', a: 'entrega', b: 'C12 «tributo»', o: { atado: true } },
    { t: 'tributario', pose: 'noPuede', a: 'no puede pagar', b: 'E8 manos vacías', o: { palmas: true } },
    { t: 'funcionario', pose: 'sube', a: 'funcionario sube', b: 'A12 la plata al virrey', o: { lleno: 1.1 } },
  ],
];

const Poses: React.FC = () => {
  const S = 1.22;
  const xs = [140, 400, 660, 920];
  const ys = [640, 1130, 1620];
  return (
    <>
      <Titulo a="sh03 · poses" b="Un esqueleto por personaje: cambia el ángulo, no el dibujo · cada pose con su función en el guion" />
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
        {ys.map((y) => <line key={y} x1={50} x2={1030} y1={y} y2={y} stroke={TINTA.medio} strokeWidth={2} />)}
        {POSES_HOJA.map((fila, j) => fila.map((p, i) => (
          <Pieza key={`${j}-${i}`} id={`pp-${j}-${i}`} fig={fig(p.t, p.pose, p.o)} x={xs[i]} y={ys[j]} s={S} apagado={p.apagado} />
        )))}
      </svg>
      {POSES_HOJA.map((fila, j) => fila.map((p, i) => <Pie key={`${j}-${i}`} x={xs[i]} y={ys[j] + 12} w={250} a={p.a} b={p.b} />))}
    </>
  );
};

const Esqueleto: React.FC = () => {
  const lista: { a: string; f: Figura; x: number; y: number; s: number }[] = [
    { a: 'comerciante · paga', f: fig('comerciante', 'paga', { bolsa: 'ofrece' }), x: 170, y: 640, s: 1.5 },
    { a: 'corregidor · golpea', f: fig('corregidor', 'golpea'), x: 540, y: 640, s: 1.5 },
    { a: 'tributario · entrega', f: fig('tributario', 'entrega', { atado: true }), x: 900, y: 640, s: 1.5 },
    { a: 'muleta', f: fig('muleta'), x: 170, y: 1130, s: 1.5 },
    { a: 'funcionario · sube', f: fig('funcionario', 'sube'), x: 540, y: 1130, s: 1.5 },
    { a: 'cacique', f: fig('cacique'), x: 900, y: 1130, s: 1.5 },
    { a: 'corona', f: corona(true), x: 180, y: 1500, s: 1.7 },
    { a: 'sitial', f: sitial(), x: 440, y: 1700, s: 0.7 },
    { a: 'libro', f: libroCuentas(true), x: 870, y: 1640, s: 0.8 },
  ];
  const avisos = lista.map((l) => auditar(l.f.capas.flatMap((c) => c.formas.map((s) => ({ segs: s, cerrado: true })))));
  const valores = (['luz', 'lavado1', 'lavado2', 'lavado3', 'medio', 'sombra', 'tinta'] as const);
  return (
    <>
      <Titulo a="sh03 · esqueleto y auditoría de curvas" b="Contorno fino, punto (círculo) y manijas (rojo); el esqueleto en azul" />
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
        {lista.map((l, i) => (
          <g key={i} transform={`translate(${l.x} ${l.y}) scale(${l.s})`}><EsqueletoSvg fig={l.f} esc={l.s} /></g>
        ))}
        {valores.map((v, i) => (
          <g key={v}>
            <rect x={620 + i * 62} y={1800} width={50} height={50} fill={HEX[v]} stroke={TINTA.tinta} strokeWidth={2} />
            <text x={645 + i * 62} y={1876} fontFamily={fuente.libro} fontSize={19} textAnchor="middle" fill={TINTA.tinta}>{gris(HEX[v])}</text>
          </g>
        ))}
      </svg>
      {lista.map((l, i) => (
        <div key={i} style={{ position: 'absolute', left: l.x - 160, top: l.y + (i < 6 ? 14 : 30), width: 320, textAlign: 'center', fontFamily: fuente.libro, fontSize: 21, color: TINTA.tinta, lineHeight: 1.15 }}>
          <b>{l.a}</b><br />
          {avisos[i].segmentos} curvas · extremos sin punto {avisos[i].extremoSinPunto} · casi liso {avisos[i].casiLiso} · manija larga {avisos[i].manijaLarga} · diminutas {avisos[i].diminuto}
        </div>
      ))}
      <div style={{ position: 'absolute', left: 620, top: 1762, fontFamily: fuente.imprenta, fontSize: 22, letterSpacing: 2, color: TINTA.tinta }}>VALORES · GRIS 0–255</div>
    </>
  );
};

export const HojaPersonajes: React.FC<{ hoja: 'personajes' | 'poses' | 'esqueleto' }> = ({ hoja }) => (
  <AbsoluteFill style={{ background: TINTA.papel }}>
    {hoja === 'personajes' && <Personajes />}
    {hoja === 'poses' && <Poses />}
    {hoja === 'esqueleto' && <Esqueleto />}
  </AbsoluteFill>
);
