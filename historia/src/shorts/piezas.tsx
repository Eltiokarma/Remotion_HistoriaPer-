/**
 * Piezas de motion graphics de los shorts verticales (1080 × 1920). Cada una dibuja un plano entero dentro de la zona útil
 * (`ZONA`) con sus datos de `props` y sus `beats` (segundos desde que empieza el plano). Nada de contenido escrito aquí:
 * todo viene de `videos/shorts/shNN/fuente.json`. Pesos del canal (`tramo`), azar con semilla y nada de CSS animado.
 */
import { Img, staticFile } from 'remotion';
import { asienta, clamp, impacto, mix, tramo } from '../direction/anim';
import { azar, semillaDe } from '../direction/azar';
import { alfa, mezclar } from '../estilo/color';
import { fuente } from '../estilo/fuentes';
import { Ficha as FichaMaquina } from '../components/texto/Ficha';
import { textura } from '../estilo/recursos';
import { ZONA, type PaletaShort, type PropsPieza } from './tipos';

// ---------------------------------------------------------------- utilidades
const str = (v: unknown, d = ''): string => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : d);
const num = (v: unknown, d = 0): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const lista = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const b = (beats: Record<string, number>, k: string, d: number) => (typeof beats[k] === 'number' ? beats[k] : d);
/** Color de la paleta por nombre («ocre», «rojo», «verde», «papel»); cualquier otra cosa, papel. */
const tinta = (p: PaletaShort, nombre: unknown, d: keyof PaletaShort = 'papel') => {
  // «tinta» sobre el fondo oscuro del short se lee como papel (la tinta del canal es el fondo)
  const k = (str(nombre, d) === 'tinta' ? 'papel' : str(nombre, d)) as keyof PaletaShort;
  return p[k] ?? p[d];
};
/** Número a la peruana: coma decimal, miles con espacio fino; un año (`anio`) no se agrupa. */
const formato = (v: number, dec: number, anio = false): string => {
  const [ent, fr] = Math.abs(v).toFixed(dec).split('.');
  const miles = anio || ent.length <= 4 ? ent : ent.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  return (v < 0 ? '−' : '') + miles + (fr ? ',' + fr : '');
};
/** El bloque centrado en la zona de gráficos (y 300–1160): Ficha, Cita, Cadena, Barras y Portada (arbitraje A3). */
const CENTRADO: React.CSSProperties = { position: 'absolute', top: ZONA.y0, height: ZONA.y1 - ZONA.y0, display: 'flex', flexDirection: 'column', justifyContent: 'center' };
const sombra = (a = 0.6) => `0 18px 50px ${alfa('#000000', a)}`;

/** Una hoja de papel con su textura, como tarjeta del expediente. */
const Hoja: React.FC<{ paleta: PaletaShort; style?: React.CSSProperties; children?: React.ReactNode }> = ({ paleta, style, children }) => (
  <div style={{
    position: 'absolute', background: paleta.papel, backgroundImage: `url(${textura.papel})`,
    backgroundSize: '900px 900px', backgroundBlendMode: 'multiply', boxShadow: `${sombra(0.55)}, inset 0 0 60px ${alfa('#6b5a3a', 0.35)}`,
    borderRadius: 4, ...style,
  }}>{children}</div>
);

/** Rótulo chico de mono, en versalitas espaciadas: es el dato que la pantalla aporta (la fuente, la página). */
const Rotulo: React.FC<{ texto: string; color: string; size?: number; style?: React.CSSProperties }> = ({ texto, color, size = 36, style }) => (
  <div style={{ fontFamily: fuente.mono, fontSize: size, letterSpacing: '0.16em', textTransform: 'uppercase', color, ...style }}>{texto}</div>
);

// ---------------------------------------------------------------- portada
/**
 * El primer cuadro del short: en el feed se ve antes de que suene nada. Una frase grande, corta, que abre la pregunta.
 * props: texto, sobre (línea chica arriba), acento (palabra del texto que va en rojo de corrector, subrayada).
 */
export const Portada: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const texto = str(props.texto);
  const acento = str(props.acento);
  const sale = tramo(t, dura - 0.3, 0.3, 'natural');
  const sub = tramo(t, b(beats, 'acento', 0.15), 0.5, 'solemne');
  const partes = acento && texto.includes(acento) ? texto.split(acento) : [texto];
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - sale }}>
      <div style={{ ...CENTRADO, left: ZONA.x0, width: ZONA.x1 - ZONA.x0, textAlign: 'left' }}>
        <div>
        {props.sobre ? <Rotulo texto={str(props.sobre)} color={paleta.ocre} style={{ marginBottom: 34 }} /> : null}
        <div style={{ fontFamily: fuente.titulo, fontWeight: 800, fontSize: 104, lineHeight: 1.04, color: paleta.papel, textShadow: sombra(0.7) }}>
          {partes[0]}
          {partes.length > 1 ? (
            <span style={{ color: paleta.papel, position: 'relative', whiteSpace: 'nowrap' }}>
              {acento}
              <span style={{ position: 'absolute', left: 0, bottom: 4, height: 10, width: `${sub * 100}%`, background: paleta.rojo }} />
            </span>
          ) : null}
          {partes[1] ?? ''}
        </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- ficha (lugar y fecha)
/** La ficha a máquina de la serie (§1.3): lugar y fecha que se escriben letra por letra; abajo, el dato chico. props: lineas[], nota */
export const Ficha: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const lineas = lista<string>(props.lineas);
  const sale = tramo(t, dura - 0.25, 0.25);
  let acumulado = 0.15;
  // cada línea cabe en el ancho útil (860 px): la monoespaciada ocupa ≈ 0,6 em por letra más el espaciado y el cuadrito
  const cabe = (texto: string, base: number) => Math.min(base, Math.floor(780 / ((texto.length + 1) * 0.74)));
  return (
    <div style={{ ...CENTRADO, left: ZONA.x0, width: ZONA.x1 - ZONA.x0, gap: 46, opacity: 1 - sale }}>
      {lineas.map((l, i) => {
        // con beats `l0`, `l1`…, cada línea se escribe cuando la voz la nombra (la ficha acumula en un solo plano)
        const desde = typeof beats[`l${i}`] === 'number' ? beats[`l${i}`] : acumulado;
        acumulado = desde + l.length / 18 + 0.25;
        const size = cabe(l, i === 0 ? 62 : 46);
        // cada línea reserva su lugar desde el cuadro 0: el bloque centrado no salta cuando se escribe la siguiente
        return (
          <div key={i} style={{ height: Math.round(size * 1.3) }}>
            <FichaMaquina texto={l} t={t - desde} color={paleta.papel} acento={paleta.rojo} size={size} cps={18} />
          </div>
        );
      })}
      {props.nota ? (
        <div style={{ opacity: tramo(t, b(beats, 'nota', acumulado), 0.5), marginLeft: 62, maxWidth: 780 }}>
          <Rotulo texto={str(props.nota)} color={alfa(paleta.papel, 0.7)} size={32} />
        </div>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- cifra
/**
 * Un número grande que entra cuando la voz lo dice (beat `cuenta`): sube 60 px con peso `pesado` y se asienta. Solo
 * cuenta si `de` es distinto de `a` (por defecto son iguales: una cifra que no existe no se muestra, arbitraje C1).
 * Beats: `etiqueta` (≤ 0: todo entero desde el cuadro 0), `cuenta`, `cuenta_dura`, `sub`, `marca` (subrayado rojo de
 * corrector) y `sube` (el número pasa a encabezado del tablero, arriba, a escala 0,45).
 * props: de, a, decimales, prefijo, sufijo, etiqueta (arriba), sub (abajo, la traducción a algo que se imagina), color, fuente
 */
export const Cifra: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const a = num(props.a, 100);
  const de = num(props.de, a);
  const anio = props.anio === true;
  const dec = num(props.decimales, 0);
  const cuenta = b(beats, 'cuenta', 0.2);
  const cuenta_dura = de === a ? 0 : b(beats, 'cuenta_dura', 1.4);
  const quieta = b(beats, 'etiqueta', cuenta - 0.15) <= 0;
  const k = quieta ? 1 : tramo(t, cuenta, Math.max(cuenta_dura, 1e-3), 'pesado');
  const texto = formato(de === a ? a : mix(de, a, k), dec, anio);
  // nada entra antes de que la voz lo nombre (P1); con `etiqueta` ≤ 0 el cuadro 0 ya lo muestra entero (portada)
  const aparece = quieta ? 1 : tramo(t, b(beats, 'etiqueta', cuenta - 0.15), 0.3, 'natural');
  const entra = quieta ? 1 : tramo(t, cuenta, 0.5, 'pesado');
  const llega = quieta ? 0 : asienta(t, cuenta + Math.max(0.5, cuenta_dura), 10, 9, 5);
  const largoTexto = (str(props.prefijo) + formato(a, dec, anio) + str(props.sufijo)).length;
  const size = Math.min(num(props.size, 300), Math.floor(860 / (Math.max(2, largoTexto) * 0.62)));
  const color = tinta(paleta, props.color, 'ocre');
  const sub = quieta && b(beats, 'sub', 0) <= 0 ? 1 : tramo(t, b(beats, 'sub', cuenta + Math.max(0.5, cuenta_dura) + 0.2), 0.5, 'natural');
  const marca = tramo(t, b(beats, 'marca', 99), 0.4, 'natural');
  // `sube`: el número se vuelve el encabezado del tablero (top 330, escala 0,45); lo demás se retira
  const sube = tramo(t, b(beats, 'sube', 99), 0.8, 'pesado');
  const escalaSube = mix(1, 0.45, sube);
  const dySube = sube * (330 + (size * 0.45) / 2 - ZONA.cy);
  const sale = tramo(t, dura - 0.25, 0.25);
  const ancho = ZONA.x1 - ZONA.x0;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: (1 - sale) * aparece }}>
      {props.etiqueta ? (
        <Rotulo texto={str(props.etiqueta)} color={alfa(paleta.papel, 0.75)}
          style={{ position: 'absolute', left: ZONA.x0, width: ancho, top: ZONA.cy - size / 2 - 70, textAlign: 'center', opacity: 1 - sube }} />
      ) : null}
      <div style={{
        position: 'absolute', left: ZONA.x0, width: ancho, top: ZONA.cy - size / 2, height: size, display: 'flex', justifyContent: 'center',
        transform: `translateY(${(1 - entra) * 60 - llega + dySube}px) scale(${escalaSube})`, opacity: entra,
      }}>
        <div style={{
          position: 'relative', fontFamily: fuente.titulo, fontWeight: 800, fontSize: size, lineHeight: 1, color,
          fontVariantNumeric: 'tabular-nums', textShadow: sombra(0.6), whiteSpace: 'nowrap',
        }}>
          <span style={{ fontSize: '0.5em', verticalAlign: '0.55em', marginRight: 10 }}>{str(props.prefijo)}</span>
          {texto}
          <span style={{ fontSize: '0.42em', marginLeft: 14 }}>{str(props.sufijo)}</span>
          <div style={{ position: 'absolute', left: 0, bottom: -14, height: 10, width: `${marca * 100}%`, background: paleta.rojo }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: ZONA.x0, width: ancho, top: ZONA.cy + size / 2 + 34, textAlign: 'center', opacity: 1 - sube }}>
        {props.sub ? (
          <div style={{ fontFamily: fuente.libro, fontSize: 54, lineHeight: 1.2, color: paleta.papel, opacity: sub, transform: `translateY(${(1 - sub) * 16}px)` }}>
            {str(props.sub)}
          </div>
        ) : null}
        {props.fuente ? <Rotulo texto={str(props.fuente)} color={alfa(paleta.papel, 0.75)} size={32} style={{ marginTop: 30, opacity: sub }} /> : null}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- unidades (de cada cien…)
/**
 * Una cuadrícula de unidades (monedas, libras, soles) que llega en cascada; en el beat `marca`, las `quitadas` se caen de la
 * cuadrícula (lo que no llegó) o se tiñen (lo que se fue). Sirve para «de cada cien, setenta y cinco».
 * props: total (100), columnas (10), quitadas (cuántas), modo ('caen' | 'tiñe'), color, etiqueta, etiqueta_quitadas, simbolo
 */
export const Unidades: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura, id }) => {
  const total = num(props.total, 100);
  const cols = num(props.columnas, 10);
  const quitadas = num(props.quitadas, 25);
  const modo = str(props.modo, 'caen');
  const filas = Math.ceil(total / cols);
  // la cuadrícula centrada en y = 720: con 10 filas, de 360 a 1080; la franja de subtítulos (1240–1420) queda libre
  const paso = Math.min(130, Math.floor(720 / cols));
  const lado = paso - 6;
  const ancho = cols * paso;
  const x0 = ZONA.cx - ancho / 2;
  const y0 = ZONA.cy - (filas * paso) / 2;
  // `llega` < 0: la cuadrícula ya está entera en el cuadro 0 (abre el short)
  const llega = b(beats, 'llega', 0.1);
  const completa = llega < 0;
  const marca = b(beats, 'marca', 1.6);
  const color = tinta(paleta, props.color, 'ocre');
  const rojo = paleta.rojo;
  const r = azar(semillaDe(id));
  const sale = tramo(t, dura - 0.25, 0.25);
  const leyenda = tramo(t, marca + 1.1, 0.5);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - sale }}>
      {props.etiqueta ? (
        <Rotulo texto={str(props.etiqueta)} color={alfa(paleta.papel, 0.8)} style={{ position: 'absolute', left: ZONA.x0, width: ZONA.x1 - ZONA.x0, textAlign: 'center', bottom: 1920 - (y0 - 14), opacity: completa ? 1 : tramo(t, 0, 0.4) }} />
      ) : null}
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {Array.from({ length: total }, (_, i) => {
          const c = i % cols;
          const f = Math.floor(i / cols);
          // las quitadas son las últimas de la cuadrícula: se lee como «lo que falta del final»
          const esQuitada = i >= total - quitadas;
          const entra = completa ? 1 : tramo(t, llega + (f * cols + c) * 0.008, 0.35, 'ligero');
          const caida = esQuitada && modo === 'caen' ? tramo(t, marca + (i - (total - quitadas)) * 0.012 + r.rango(0, 0.05), 0.7, 'tenso') : 0;
          const tiñe = esQuitada && modo !== 'caen' ? tramo(t, marca + (i - (total - quitadas)) * 0.01, 0.35, 'natural') : 0;
          const x = x0 + c * paso + lado / 2 + caida * r.rango(-30, 30);
          // cae 260 px y se apaga antes de terminar: no llega a la franja de subtítulos
          const y = y0 + f * paso + lado / 2 + (1 - entra) * -40 + caida * 260;
          const fill = tiñe > 0 ? mezclar(color, rojo, tiñe) : color;
          return (
            <g key={i} transform={`translate(${x}, ${y}) rotate(${caida * r.rango(-90, 90)})`} opacity={entra * (1 - Math.min(1, caida / 0.6))}>
              <circle r={lado / 2 - 3} fill={alfa(fill, 0.92)} stroke={mezclar(fill, '#000000', 0.35)} strokeWidth={3} />
              <circle r={lado / 2 - 13} fill="none" stroke={alfa(mezclar(fill, '#ffffff', 0.4), 0.6)} strokeWidth={2} />
              {props.simbolo ? <text y={lado * 0.15} textAnchor="middle" fontFamily={fuente.titulo} fontWeight={800} fontSize={Math.round(lado * 0.42)} fill={mezclar(fill, '#000000', 0.45)}>{str(props.simbolo)}</text> : null}
            </g>
          );
        })}
      </svg>
      <div style={{ position: 'absolute', left: ZONA.x0, top: y0 + filas * paso + 16, width: ZONA.x1 - ZONA.x0, display: 'flex', justifyContent: 'center', gap: 60, opacity: leyenda }}>
        {props.etiqueta_quedan ? <Rotulo texto={str(props.etiqueta_quedan)} color={color} size={36} /> : null}
        {props.etiqueta_quitadas ? <Rotulo texto={str(props.etiqueta_quitadas)} color={rojo} size={36} /> : null}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- línea de tiempo vertical
/**
 * Una línea de tiempo que baja por la pantalla. Los hitos se encienden en sus beats `h0`, `h1`…; la cámara (todo el
 * carril) sube con peso `solemne` para dejar el hito activo en el tercio (y = 640): el espectador recorre los años.
 * props: hitos [{anio, texto}], escala (px por año; si falta, separación pareja), color
 */
export const Linea: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const hitos = lista<{ anio: number | string; texto?: string; color?: string }>(props.hitos);
  if (!hitos.length) return null;
  const escala = num(props.escala, 0);
  const anios = hitos.map((h) => num(Number(h.anio), 0));
  const ys: number[] = [];
  hitos.forEach((_, i) => ys.push(i === 0 ? 0 : ys[i - 1] + Math.max(300, escala ? (anios[i] - anios[i - 1]) * escala : 360)));
  const xLinea = 250;
  const activo = hitos.reduce((acc, _, i) => (t >= b(beats, `h${i}`, i * 2) ? i : acc), -1);
  // desplazamiento: interpola entre hitos con el peso solemne, durante 0,9 s desde cada beat
  let desplaza = 0;
  for (let i = 1; i < hitos.length; i++) {
    const k = tramo(t, b(beats, `h${i}`, i * 2) - 0.15, 0.9, 'solemne');
    desplaza += (ys[i] - ys[i - 1]) * k;
  }
  const yBase = 640 - desplaza;
  const sale = tramo(t, dura - 0.25, 0.25);
  const largo = ys[ys.length - 1];
  const recorrido = yBase + desplaza; // la línea encendida llega hasta el hito actual
  // el carril se desvanece arriba y abajo (no se corta en seco): el año que sube se va apagando
  const mascara = 'linear-gradient(transparent 280px, black 420px, black 1100px, transparent 1170px)';
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: (1 - sale) * tramo(t, 0, 0.3), maskImage: mascara, WebkitMaskImage: mascara }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <line x1={xLinea} x2={xLinea} y1={yBase - 400} y2={yBase + largo + 400} stroke={alfa(paleta.papel, 0.25)} strokeWidth={4} strokeDasharray="4 14" />
        <line x1={xLinea} x2={xLinea} y1={yBase - 400} y2={recorrido} stroke={paleta.ocre} strokeWidth={6} />
        {hitos.map((h, i) => {
          const on = tramo(t, b(beats, `h${i}`, i * 2), 0.4, 'ligero');
          const pasado = i < activo ? 0.45 : 1;
          const col = tinta(paleta, h.color, 'ocre');
          return (
            <g key={i} transform={`translate(${xLinea}, ${yBase + ys[i]})`} opacity={on * pasado}>
              <circle r={mix(10, 20, on)} fill={on > 0.01 ? col : paleta.fondo} stroke={col} strokeWidth={5} />
            </g>
          );
        })}
      </svg>
      {hitos.map((h, i) => {
        const on = tramo(t, b(beats, `h${i}`, i * 2), 0.5, 'natural');
        const pasado = i < activo ? 0.45 : 1;
        return (
          <div key={i} style={{ position: 'absolute', left: xLinea + 60, top: yBase + ys[i] - 70, width: 600, opacity: on * pasado, transform: `translateX(${(1 - on) * 24}px)` }}>
            <div style={{ fontFamily: fuente.titulo, fontWeight: 800, fontSize: 96, lineHeight: 1, color: tinta(paleta, h.color, 'ocre') }}>{str(h.anio)}</div>
            {h.texto ? <div style={{ fontFamily: fuente.libro, fontSize: 44, lineHeight: 1.15, color: paleta.papel, marginTop: 12 }}>{h.texto}</div> : null}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- ruta entre dos lugares
/**
 * Dos lugares y el arco que los une; un objeto (barco, moneda, carta) viaja por el arco del beat `sale` al `llega`, con la
 * línea que se tiende detrás. Mapa esquemático, no geográfico: no se nombra nada que no esté.
 * props: a {nombre, sub}, b {nombre, sub}, etiqueta (sobre el arco), objeto ('barco'|'moneda'|'carta'), sentido ('baja'|'sube'), color
 */
export const Ruta: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const A = (props.a ?? {}) as { nombre?: string; sub?: string };
  const B = (props.b ?? {}) as { nombre?: string; sub?: string };
  const sube = str(props.sentido, 'baja') === 'sube';
  // los dos lugares en el mismo eje (x = 540) y el arco hacia la derecha, sin entrar en la columna de botones (x < 940)
  const pa = { x: 540, y: sube ? 1040 : 440 };
  const pb = { x: 540, y: sube ? 440 : 1040 };
  const c = { x: 900, y: 740 };
  const sale = b(beats, 'sale', 0.5);
  const llega = b(beats, 'llega', sale + 2.2);
  const k = tramo(t, sale, Math.max(0.4, llega - sale), 'solemne');
  const punto = (u: number) => ({
    x: (1 - u) * (1 - u) * pa.x + 2 * (1 - u) * u * c.x + u * u * pb.x,
    y: (1 - u) * (1 - u) * pa.y + 2 * (1 - u) * u * c.y + u * u * pb.y,
  });
  const p = punto(k);
  const p2 = punto(Math.min(1, k + 0.01));
  const ang = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI;
  const color = tinta(paleta, props.color, 'ocre');
  const d = `M ${pa.x} ${pa.y} Q ${c.x} ${c.y} ${pb.x} ${pb.y}`;
  const largo = 1100;
  const salida = tramo(t, dura - 0.25, 0.25);
  const llegado = tramo(t, llega, 0.4);
  const objeto = str(props.objeto, 'barco');
  const lugar = (q: { x: number; y: number }, L: { nombre?: string; sub?: string }, on: number, izq: boolean) => (
    <div style={{ position: 'absolute', left: izq ? ZONA.x0 : q.x + 40, top: q.y - 46, width: izq ? q.x - 64 - ZONA.x0 : ZONA.x1 - q.x - 64, textAlign: izq ? 'right' : 'left', opacity: on }}>
      <div style={{ fontFamily: fuente.imprenta, fontSize: 64, color: paleta.papel, lineHeight: 1 }}>{L.nombre}</div>
      {L.sub ? <Rotulo texto={L.sub} color={alfa(paleta.papel, 0.6)} size={36} style={{ marginTop: 10 }} /> : null}
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - salida }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <path d={d} fill="none" stroke={alfa(paleta.papel, 0.22)} strokeWidth={4} strokeDasharray="6 16" />
        <path d={d} fill="none" stroke={color} strokeWidth={6} strokeDasharray={largo} strokeDashoffset={largo * (1 - k)} />
        {[pa, pb].map((q, i) => (
          <g key={i} transform={`translate(${q.x}, ${q.y})`}>
            <circle r={22} fill={paleta.fondo} stroke={i === 1 ? mix(0, 1, llegado) > 0.5 ? color : alfa(paleta.papel, 0.6) : paleta.papel} strokeWidth={6} />
            <circle r={8} fill={i === 0 || llegado > 0.5 ? color : alfa(paleta.papel, 0.4)} />
          </g>
        ))}
        {/* el objeto ya espera en A desde el cuadro 0 (no aparece de la nada al salir) */}
        {(
          <g transform={`translate(${p.x}, ${p.y}) rotate(${objeto === 'barco' ? 0 : ang})`}>
            {objeto === 'barco' ? (
              <g transform="translate(0,-6)">
                <path d="M -40 0 L 40 0 L 28 22 L -28 22 Z" fill={paleta.papel} />
                <path d="M -2 -2 L -2 -62 L 32 -8 Z" fill={paleta.papel} opacity={0.9} />
                <path d="M -6 -4 L -6 -50 L -34 -6 Z" fill={paleta.papel} opacity={0.75} />
              </g>
            ) : objeto === 'gota' ? (
              <g><ellipse rx={20} ry={24} fill="#cfd3d6" stroke="#7d8488" strokeWidth={3} /><ellipse cx={-6} cy={-8} rx={6} ry={8} fill="#ffffff" opacity={0.7} /></g>
            ) : objeto === 'moneda' ? (
              <circle r={40} fill={color} stroke={mezclar(color, '#000000', 0.4)} strokeWidth={4} />
            ) : (
              <rect x={-34} y={-22} width={68} height={44} fill={paleta.papel} stroke={mezclar(paleta.papel, '#000000', 0.3)} strokeWidth={3} />
            )}
          </g>
        )}
      </svg>
      {lugar(pa, A, b(beats, 'a', 0) <= 0 ? 1 : tramo(t, b(beats, 'a', 0), 0.5), true)}
      {lugar(pb, B, tramo(t, Math.max(0, sale - 0.3), 0.6), true)}
      {props.etiqueta ? (
        <div style={{ position: 'absolute', left: ZONA.x0, top: 700, width: 400, opacity: tramo(t, b(beats, 'etiqueta', sale + 0.4), 0.4) }}>
          <Rotulo texto={str(props.etiqueta)} color={color} />
        </div>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- persona (foto de expediente)
/**
 * La tarjeta de una persona: nombre, cargo y años, como foto de expediente (§1.3). Si no hay retrato con licencia, va su
 * inicial en un óvalo (nunca una cara inventada de una persona real). Un sello opcional cae en el beat `sello`.
 * props: nombre, cargo, anios, imagen (ruta en public/), sello {texto, fecha, color}
 */
export const Persona: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura, id }) => {
  const entra = tramo(t, 0, 0.55, 'pesado');
  const sale = tramo(t, dura - 0.25, 0.25);
  const nombre = str(props.nombre);
  const inicial = nombre.replace(/^(don|doña|el|la)\s+/i, '').charAt(0);
  const giro = azar(semillaDe(id)).rango(-2.4, 2.4);
  const sello = props.sello as { texto?: string; fecha?: string; color?: string } | undefined;
  const ts = b(beats, 'sello', 99);
  const caeSello = tramo(t, ts - 0.18, 0.18, 'tenso');
  const golpe = impacto(t, ts, 0.035);
  const datos = tramo(t, b(beats, 'datos', 0.45), 0.5);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - sale }}>
      <Hoja paleta={paleta} style={{
        left: 150, top: 380, width: 780, height: 700,
        transform: `translateY(${(1 - entra) * 120}px) rotate(${giro * entra}deg)`,
      }}>
        <div style={{ position: 'absolute', left: 50, top: 50, width: 300, height: 380, background: mezclar(paleta.papel, '#3a3128', 0.18), overflow: 'hidden', border: `3px solid ${alfa('#3a3128', 0.5)}` }}>
          {props.imagen ? (
            <Img src={staticFile(str(props.imagen))} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.85) sepia(0.35) contrast(1.05)' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fuente.titulo, fontWeight: 800, fontSize: 220, color: alfa('#3a3128', 0.55) }}>{inicial}</div>
          )}
        </div>
        <div style={{ position: 'absolute', left: 390, top: 60, width: 350, opacity: datos }}>
          <Rotulo texto={str(props.rotulo, 'expediente')} color={alfa('#3a3128', 0.7)} size={30} />
          <div style={{ fontFamily: fuente.titulo, fontWeight: 800, fontSize: 66, lineHeight: 1.02, color: '#2a231c', marginTop: 18 }}>{nombre}</div>
          {props.cargo ? <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 40, lineHeight: 1.15, color: '#3a3128', marginTop: 20 }}>{str(props.cargo)}</div> : null}
          {props.anios ? <div style={{ fontFamily: fuente.mono, fontSize: 34, color: '#3a3128', marginTop: 22, letterSpacing: '0.1em' }}>{str(props.anios)}</div> : null}
        </div>
        {props.nota ? (
          <div style={{ position: 'absolute', left: 50, top: 470, width: 680, fontFamily: fuente.libro, fontSize: 42, lineHeight: 1.25, color: '#2a231c', opacity: tramo(t, b(beats, 'nota', 1.2), 0.5) }}>{str(props.nota)}</div>
        ) : null}
        {sello && caeSello > 0 ? (
          <div style={{
            position: 'absolute', right: 40, bottom: 50, padding: '14px 30px', border: `8px solid ${tinta(paleta, sello.color, 'rojo')}`,
            color: tinta(paleta, sello.color, 'rojo'), fontFamily: fuente.afiche, fontWeight: 700, fontSize: 76, letterSpacing: '0.08em',
            transform: `rotate(-9deg) scale(${mix(1.6, 1, caeSello) * golpe.sy})`, opacity: caeSello * 0.9, mixBlendMode: 'multiply', textAlign: 'center', lineHeight: 1,
          }}>
            {sello.texto}
            {sello.fecha ? <div style={{ fontFamily: fuente.mono, fontSize: 30, letterSpacing: '0.12em', marginTop: 8 }}>{sello.fecha}</div> : null}
          </div>
        ) : null}
      </Hoja>
    </div>
  );
};

// ---------------------------------------------------------------- cita textual
/**
 * Una cita textual con su página (§1.1·2: copiada de la ficha). Entra frase por frase; en el beat `subraya` el rojo de
 * corrector subraya el pasaje `subrayado`. props: texto, fuente, subrayado
 */
export const Cita: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const texto = str(props.texto);
  const marca = str(props.subrayado);
  const entra = tramo(t, 0, 0.6, 'solemne');
  const sub = tramo(t, b(beats, 'subraya', 1.2), 0.6, 'natural');
  const sale = tramo(t, dura - 0.25, 0.25);
  const partes = marca && texto.includes(marca) ? texto.split(marca) : [texto];
  // `resto`: el final de la cita, que entra solo cuando la voz lo dice (no se destripa el giro)
  const resto = str(props.resto);
  const vResto = tramo(t, b(beats, 'resto', 99), 0.5, 'solemne');
  return (
    <div style={{ ...CENTRADO, left: ZONA.x0, width: ZONA.x1 - ZONA.x0, opacity: entra * (1 - sale), transform: `translateY(${(1 - entra) * 20}px)` }}>
      <div style={{ fontFamily: fuente.titulo, fontSize: 200, lineHeight: 0.6, color: paleta.ocre, height: 90 }}>“</div>
      <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 64, lineHeight: 1.22, color: paleta.papel }}>
        {partes[0]}
        {partes.length > 1 ? (
          <span style={{ backgroundImage: `linear-gradient(${paleta.rojo}, ${paleta.rojo})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 92%', backgroundSize: `${sub * 100}% 8px` }}>{marca}</span>
        ) : null}
        {partes[1] ?? ''}
        {resto ? <span style={{ opacity: vResto }}> {resto}</span> : null}
      </div>
      {props.fuente ? <Rotulo texto={str(props.fuente)} color={alfa(paleta.papel, 0.75)} size={32} style={{ marginTop: 40 }} /> : null}
    </div>
  );
};

// ---------------------------------------------------------------- palabra clave
/** La palabra clave a pantalla completa, quieta (§1.3). Una por short como mucho. props: texto, sub, color */
export const Palabra: React.FC<PropsPieza> = ({ t, props, paleta, dura }) => {
  const entra = tramo(t, 0, 0.7, 'solemne');
  const sale = tramo(t, dura - 0.3, 0.3);
  const sub = tramo(t, 0.9, 0.6);
  const texto = str(props.texto);
  const size = Math.min(230, Math.floor(1700 / Math.max(4, texto.length)));
  return (
    <div style={{ position: 'absolute', left: ZONA.x0, width: ZONA.x1 - ZONA.x0, top: 560, textAlign: 'center', opacity: 1 - sale }}>
      <div style={{ fontFamily: fuente.afiche, fontWeight: 700, fontSize: size, lineHeight: 1, letterSpacing: '0.02em', textTransform: 'uppercase', color: tinta(paleta, props.color, 'papel'), opacity: entra, transform: `translateY(${(1 - entra) * 18}px)` }}>{texto}</div>
      {props.sub ? <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 50, color: alfa(paleta.papel, 0.75), marginTop: 36, opacity: sub }}>{str(props.sub)}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- comparación de dos barras
/**
 * Dos barras horizontales que crecen con su beat (`izq`, `der`) para comparar dos cantidades de la misma base (§8: nunca
 * dos bases distintas juntas). props: barras [{etiqueta, valor, texto, color}], max, titulo, nota (entra en el beat `nota`)
 */
export const Barras: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const barras = lista<{ etiqueta: string; valor: number; texto?: string; color?: string }>(props.barras);
  const max = num(props.max, Math.max(1, ...barras.map((x) => x.valor)));
  const sale = tramo(t, dura - 0.25, 0.25);
  const ancho = ZONA.x1 - ZONA.x0;
  return (
    <div style={{ ...CENTRADO, left: ZONA.x0, width: ancho, opacity: 1 - sale, gap: 44 }}>
      {props.titulo ? <Rotulo texto={str(props.titulo)} color={alfa(paleta.papel, 0.75)} /> : null}
      {barras.map((x, i) => {
        const bi = b(beats, `b${i}`, 0.3 + i * 1.2);
        const k = tramo(t, bi, 1.1, 'pesado');
        const col = tinta(paleta, x.color, i === 0 ? 'verde' : 'ocre');
        // el carril vacío (al ancho de `max`) está desde el cuadro 0; la barra lo llena en su beat (mínimo 12 px visibles)
        const lleno = k > 0 ? Math.max(12, (ancho * x.valor) / max) * k : 0;
        const rotulos = tramo(t, bi - 0.2, 0.3);
        return (
          <div key={i}>
            <div style={{ fontFamily: fuente.libro, fontSize: 42, color: paleta.papel, marginBottom: 10, opacity: rotulos }}>{x.etiqueta}</div>
            <div style={{ position: 'relative', height: 96, width: ancho, boxSizing: 'border-box', border: `2px solid ${alfa(paleta.papel, 0.25)}` }}>
              <div style={{ position: 'absolute', left: -2, top: -2, height: 96, width: lleno, background: col, boxShadow: sombra(0.4) }} />
            </div>
            {x.texto ? <div style={{ fontFamily: fuente.titulo, fontWeight: 800, fontSize: 72, lineHeight: 1.1, color: col, marginTop: 8, opacity: rotulos }}>{x.texto}</div> : null}
          </div>
        );
      })}
      {props.nota ? (
        <div style={{ fontFamily: fuente.mono, fontSize: 40, letterSpacing: '0.08em', color: paleta.ocre, opacity: tramo(t, b(beats, 'nota', b(beats, `b${barras.length - 1}`, 1.5) + 0.6), 0.35, 'ligero') }}>
          {str(props.nota)}
        </div>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- cadena de causas (tablero que acumula)
/**
 * Pasos apilados que se encadenan con flechas, cada uno en su beat `p0`, `p1`…; lo anterior queda a la vista, atenuado
 * (§8: tableros que acumulan). Con `ultimo_rojo`, el último lleva el borde rojo de corrector (marca, no acusa).
 * props: pasos [texto], titulo, vacio (caja punteada, beat `vacio`), vacio_pos ('inicio' | 'fin'), conectores (false: sin
 * flechas, 24 px entre cajas), cierra (true: flecha de vuelta del último al primero por la izquierda, beat `cierra`)
 */
export const Cadena: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const pasos = lista<string>(props.pasos);
  const sale = tramo(t, dura - 0.25, 0.25);
  const conectores = props.conectores !== false;
  const cierra = props.cierra === true;
  const vacio = props.vacio ? str(props.vacio) : '';
  const vacioInicio = str(props.vacio_pos, 'fin') === 'inicio';
  const n = pasos.length + (vacio ? 1 : 0);
  const alto = Math.min(190, 680 / Math.max(1, n));
  const conector = conectores ? 40 : 24;
  const activo = pasos.reduce((acc, _, i) => (t >= b(beats, `p${i}`, i * 1.5) ? i : acc), -1);
  const left = cierra ? 140 : ZONA.x0;
  // las filas, en orden de arriba abajo: la caja punteada va al comienzo o al final
  type Fila = { texto: string; i: number; vacia: boolean };
  const filas: Fila[] = pasos.map((p, i) => ({ texto: p, i, vacia: false }));
  if (vacio) (vacioInicio ? filas.unshift : filas.push).call(filas, { texto: vacio, i: -1, vacia: true });
  // dónde queda el centro de la primera línea de cada caja (para la flecha de vuelta)
  const yCaja = (fila: number) => fila * alto + (fila > 0 ? conector : 0) + 46;
  const iPrimero = filas.findIndex((f) => !f.vacia && f.i === 0);
  const iUltimo = filas.findIndex((f) => !f.vacia && f.i === pasos.length - 1);
  const kCierra = tramo(t, b(beats, 'cierra', 99), 0.8, 'solemne');
  const y1 = yCaja(iUltimo), y0 = yCaja(iPrimero);
  const xV = 60 - left; // el tramo vertical va por x = 60
  const dVuelta = `M ${-4} ${y1} C ${xV + 20} ${y1}, ${xV} ${y1 - 10}, ${xV} ${y1 - 40} L ${xV} ${y0 + 40} C ${xV} ${y0 + 10}, ${xV + 20} ${y0}, ${-24} ${y0}`;
  const largoVuelta = Math.abs(y1 - y0) + 200;
  return (
    <div style={{ ...CENTRADO, left, width: ZONA.x1 - left, opacity: 1 - sale }}>
      {props.titulo ? <Rotulo texto={str(props.titulo)} color={paleta.ocre} style={{ marginBottom: 30 }} /> : null}
      <div style={{ position: 'relative' }}>
        {cierra && iPrimero >= 0 && iUltimo >= 0 ? (
          <svg width={left} height={filas.length * alto + 40} style={{ position: 'absolute', left: -left, top: 0, overflow: 'visible' }}>
            <g transform={`translate(${left}, 0)`}>
              <path d={dVuelta} fill="none" stroke={paleta.ocre} strokeWidth={6} strokeDasharray={largoVuelta} strokeDashoffset={largoVuelta * (1 - kCierra)} />
              <path d={`M -24 ${y0 - 14} L -4 ${y0} L -24 ${y0 + 14}`} fill="none" stroke={paleta.ocre} strokeWidth={6} opacity={tramo(t, b(beats, 'cierra', 99) + 0.7, 0.15)} />
            </g>
          </svg>
        ) : null}
        {filas.map((f, fila) => {
          const linea = fila > 0 ? (conectores ? <div style={{ width: 6, height: 34, background: alfa(paleta.papel, 0.5), marginLeft: 40, marginBottom: 6 }} /> : <div style={{ height: 24 }} />) : null;
          if (f.vacia) {
            return (
              <div key={`v${fila}`} style={{ height: alto, opacity: tramo(t, b(beats, 'vacio', 99), 0.5) }}>
                {linea}
                <div style={{ boxSizing: 'border-box', width: '100%', padding: '18px 30px', border: `3px dashed ${alfa(paleta.papel, 0.6)}`, fontFamily: fuente.libro, fontSize: 48, lineHeight: 1.15, color: alfa(paleta.papel, 0.6) }}>{f.texto}</div>
              </div>
            );
          }
          const i = f.i;
          const k = tramo(t, b(beats, `p${i}`, i * 1.5), 0.5, 'pesado');
          const rojo = props.ultimo_rojo && i === pasos.length - 1;
          const viejo = i < activo ? 0.55 : 1;
          return (
            <div key={fila} style={{ height: alto, opacity: k * viejo, transform: `translateY(${(1 - k) * 30}px)` }}>
              {linea}
              <div style={{
                boxSizing: 'border-box', width: '100%', padding: '18px 30px', background: alfa(paleta.papel, 0.08),
                border: rojo ? `6px solid ${paleta.rojo}` : `3px solid ${alfa(paleta.papel, 0.5)}`, fontFamily: fuente.libro, fontSize: 48, lineHeight: 1.15, color: paleta.papel,
              }}>{f.texto}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- imagen fija (con mesura)
/**
 * Una imagen fija con licencia, enmarcada como lámina, con un acercamiento lento solo si hay motivo (`acerca`). Se usa
 * poco: los shorts son de motion graphics. props: src (ruta en public/), pie (entra en el beat `pie`), acerca (0–0.08), quieta (entera desde el cuadro 0, para abrir un short)
 */
export const Lamina: React.FC<PropsPieza> = ({ t, props, paleta, dura, beats }) => {
  // abre el short: con «quieta» ya está entera en el cuadro 0 (el feed la muestra sin sonido)
  const entra = props.quieta ? 1 : tramo(t, 0, 0.5, 'natural');
  const pie = tramo(t, b(beats, 'pie', 0), 0.35, 'ligero');
  const sale = tramo(t, dura - 0.25, 0.25);
  const acerca = clamp(num(props.acerca, 0), 0, 0.08);
  const z = 1 + acerca * tramo(t, 0, dura, 'natural');
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: entra * (1 - sale) }}>
      <div style={{ position: 'absolute', left: ZONA.x0, top: 380, width: ZONA.x1 - ZONA.x0, height: 700, overflow: 'hidden', boxShadow: sombra(0.6), border: `10px solid ${paleta.papel}` }}>
        {props.src ? <Img src={staticFile(str(props.src))} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})` }} /> : null}
      </div>
      {props.pie ? <Rotulo texto={str(props.pie)} color={alfa(paleta.papel, 0.75)} size={34} style={{ position: 'absolute', left: ZONA.x0, top: 1100, opacity: pie }} /> : null}
    </div>
  );
};

// ---------------------------------------------------------------- tarjeta final
/**
 * La tarjeta que lleva al largo: el episodio, su título y el minuto del capítulo (de publicacion.md). Entra quieta, sin voz
 * encima; el índice de la serie como cinta de capítulos con el de este episodio encendido (§1.3).
 * props: serie, episodio, titulo, minuto, capitulos (lista corta de rótulos), actual (índice encendido)
 */
export const Final: React.FC<PropsPieza> = ({ t, props, paleta }) => {
  const caps = lista<string>(props.capitulos);
  const actual = typeof props.actual === 'string' ? caps.indexOf(props.actual) : num(props.actual, -1);
  const entra = tramo(t, 0, 0.25, 'natural');
  return (
    <div style={{ position: 'absolute', left: ZONA.x0, width: ZONA.x1 - ZONA.x0, top: 470, opacity: entra }}>
      <Rotulo texto={str(props.serie, 'Historia de la corrupción en el Perú')} color={alfa(paleta.papel, 0.7)} size={36} />
      <div style={{ fontFamily: fuente.mono, fontSize: 40, color: paleta.ocre, marginTop: 40, letterSpacing: '0.1em' }}>{str(props.episodio)}</div>
      <div style={{ fontFamily: fuente.titulo, fontWeight: 800, fontSize: 96, lineHeight: 1.02, color: paleta.papel, marginTop: 14 }}>{str(props.titulo)}</div>
      {props.minuto ? <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 46, color: alfa(paleta.papel, 0.8), marginTop: 30 }}>{str(props.minuto)}</div> : null}
      {caps.length ? (
        <div style={{ display: 'flex', gap: 10, marginTop: 60 }}>
          {caps.map((c, i) => {
            const on = tramo(t, 0.3 + i * 0.08, 0.3, 'ligero');
            const es = i === actual;
            return (
              <div key={i} style={{ flex: 1, opacity: on }}>
                <div style={{ height: 10, background: es ? paleta.ocre : alfa(paleta.papel, 0.25) }} />
                {/* solo el capítulo actual lleva rótulo: los demás son la cinta */}
                {es ? <div style={{ fontFamily: fuente.mono, fontSize: 34, color: paleta.ocre, marginTop: 10, letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>{c}</div> : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- serie por década
/**
 * Una serie de puntos por década sobre un eje, con una banda de umbral (por ejemplo «BAJA») punteada que queda vacía.
 * Los puntos entran uno a uno entre los beats `p_desde` y `p_hasta`; no se interpola entre décadas (son estimados por
 * período, no una curva). props: titulo, puntos[], desde (año de la primera década), paso (10), banda {hasta, etiqueta},
 * max, unidad, fuente
 */
export const Serie: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const puntos = lista<number>(props.puntos);
  const desde = num(props.desde, 1820);
  const paso = num(props.paso, 10);
  const max = num(props.max, Math.ceil(Math.max(1, ...puntos)));
  const banda = props.banda as { hasta?: number; etiqueta?: string } | undefined;
  const bandas = lista<{ desde: number; hasta: number; etiqueta?: string }>(props.bandas);
  // con bandas, los puntos dejan a la derecha la columna de sus etiquetas (dentro de la banda, sin pisar datos)
  const x0 = ZONA.x0 + 70, x1 = bandas.length ? ZONA.x1 - 245 : ZONA.x1 - 10, y0 = 1040, y1 = 520;
  const X = (i: number) => x0 + ((x1 - x0) * i) / Math.max(1, puntos.length - 1);
  const Y = (v: number) => y0 - ((y0 - y1) * v) / max;
  const pd = b(beats, 'p_desde', 0.4);
  const ph = b(beats, 'p_hasta', Math.max(pd + 1, dura - 1.5));
  const sale = tramo(t, dura - 0.25, 0.25);
  const bandaOn = tramo(t, b(beats, 'banda', ph + 0.2), 0.6, 'natural');
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: (1 - sale) * tramo(t, 0, 0.35) }}>
      {props.titulo ? <Rotulo texto={str(props.titulo)} color={alfa(paleta.papel, 0.8)} size={32} style={{ position: 'absolute', left: ZONA.x0, top: 400, width: ZONA.x1 - ZONA.x0 }} /> : null}
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* las bandas de nivel: más llenas cuanto más alto el nivel (de α0,05 a α0,12) */}
        {bandas.map((q, i) => (
          <rect key={`n${i}`} x={x0 - 20} y={Y(Math.min(q.hasta, max))} width={ZONA.x1 - x0 + 20} height={Y(q.desde) - Y(Math.min(q.hasta, max))}
            fill={alfa(paleta.papel, mix(0.05, 0.12, i / Math.max(1, bandas.length - 1)))} />
        ))}
        {banda && typeof banda.hasta === 'number' ? (
          <g opacity={bandaOn}>
            <rect x={x0 - 20} y={Y(banda.hasta)} width={x1 - x0 + 40} height={y0 - Y(banda.hasta)} fill={alfa(paleta.papel, 0.05)} stroke={alfa(paleta.papel, 0.6)} strokeWidth={3} strokeDasharray="10 10" />
          </g>
        ) : null}
        <line x1={x0 - 20} x2={x1 + 20} y1={y0} y2={y0} stroke={alfa(paleta.papel, 0.45)} strokeWidth={3} />
        {[0, Math.round(max / 2), max].map((v) => (
          <text key={v} x={x0 - 24} y={Y(v) + 11} textAnchor="end" fontFamily={fuente.mono} fontSize={32} fill={alfa(paleta.papel, 0.7)}>{v}{str(props.unidad, '')}</text>
        ))}
        {puntos.map((v, i) => {
          const on = tramo(t, mix(pd, ph, i / Math.max(1, puntos.length - 1)), 0.3, 'ligero');
          return (
            <g key={i} opacity={on}>
              <line x1={X(i)} x2={X(i)} y1={y0} y2={mix(y0, Y(v), on)} stroke={alfa(paleta.ocre, 0.35)} strokeWidth={3} />
              <circle cx={X(i)} cy={mix(y0, Y(v), on)} r={11} fill={paleta.ocre} />
            </g>
          );
        })}
        {puntos.map((_, i) => (i % 3 === 0 ? (
          <text key={`a${i}`} x={X(i)} y={y0 + 48} textAnchor="middle" fontFamily={fuente.mono} fontSize={32} fill={alfa(paleta.papel, 0.7)}>{desde + i * paso}</text>
        ) : null))}
      </svg>
      {banda?.etiqueta ? (
        <Rotulo texto={banda.etiqueta} color={paleta.papel} size={30} style={{ position: 'absolute', left: x0, top: (typeof banda.hasta === 'number' ? Y(banda.hasta) : y0) - 48, opacity: bandaOn }} />
      ) : null}
      {bandas.map((q, i) => (q.etiqueta ? (
        <Rotulo key={`e${i}`} texto={q.etiqueta} color={alfa(paleta.papel, 0.8)} size={36}
          style={{ position: 'absolute', right: 1080 - ZONA.x1 + 12, top: (Y(Math.min(q.hasta, max)) + Y(q.desde)) / 2 - 22, textAlign: 'right' }} />
      ) : null))}
      {props.fuente ? <Rotulo texto={str(props.fuente)} color={alfa(paleta.papel, 0.75)} size={32} style={{ position: 'absolute', left: ZONA.x0, top: 1110, width: ZONA.x1 - ZONA.x0 }} /> : null}
    </div>
  );
};

// ---------------------------------------------------------------- sello
/**
 * Un sello de oficina que cae sobre lo que hay en pantalla (va como plano encima del otro). Cae hacia la cámara: no se
 * deforma, se pasa apenas de tamaño y vuelve (§4); el texto nunca se estira. Tinta oscura sobre un parche de papel; rojo
 * solo para la culpa (IMPUNE, ACUSADO por el corrector). props: texto, fecha, color ('tinta' | 'rojo'), y (centro, 760)
 */
export const SelloShort: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura, id }) => {
  const cae = b(beats, 'cae', 0.1);
  const k = tramo(t, cae - 0.16, 0.16, 'tenso');
  if (k <= 0) return null;
  const pasa = 1 + 0.05 * Math.exp(-(t - cae) * 14) * (t > cae ? 1 : 0);
  const sale = tramo(t, dura - 0.25, 0.25);
  const col = str(props.color, 'tinta') === 'rojo' ? paleta.rojo : '#2a231c';
  const giro = azar(semillaDe(id)).rango(-7, -3);
  const y = num(props.y, 760);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y - 120, display: 'flex', justifyContent: 'center', opacity: 1 - sale }}>
      <Hoja paleta={paleta} style={{ position: 'relative', padding: '26px 44px', transform: `rotate(${giro}deg) scale(${mix(1.7, 1, k) * pasa})`, opacity: k }}>
        <div style={{ border: `8px solid ${col}`, padding: '12px 34px', textAlign: 'center', color: col, mixBlendMode: 'multiply' }}>
          <div style={{ fontFamily: fuente.afiche, fontWeight: 700, fontSize: num(props.size, 92), letterSpacing: '0.08em', lineHeight: 1, textTransform: 'uppercase' }}>{str(props.texto)}</div>
          {props.fecha ? <div style={{ fontFamily: fuente.mono, fontSize: 32, letterSpacing: '0.14em', marginTop: 10 }}>{str(props.fecha)}</div> : null}
        </div>
      </Hoja>
    </div>
  );
};

// ---------------------------------------------------------------- camino con un paso saltado
/**
 * Los pasos de un trámite, de arriba abajo, con un objeto que baja por ellos; el paso `salta` (el que se evita: la
 * fundición, el impuesto) queda punteado y en rojo, y el objeto lo esquiva por un arco. Beats: p0, p1… y `salto`.
 * props: pasos[], salta, titulo, objeto ('moneda' | 'barra')
 */
export const Camino: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const pasos = lista<string>(props.pasos);
  const salta = str(props.salta);
  const n = pasos.length;
  const alto = Math.min(230, 700 / Math.max(1, n));
  const xC = 330;
  const yDe = (i: number) => 460 + i * alto;
  const sale = tramo(t, dura - 0.25, 0.25);
  const iSalto = pasos.indexOf(salta);
  const tSalto = b(beats, 'salto', 99);
  const marca = tramo(t, tSalto, 0.45, 'natural');
  // el objeto: va de paso en paso con peso pesado; en el salto, rodea por la derecha
  let yObj = yDe(0);
  let xObj = xC;
  for (let i = 1; i < n; i++) {
    const k = tramo(t, b(beats, `p${i}`, i * 1.2), 0.6, 'pesado');
    yObj = mix(yObj, yDe(i), k);
    if (i === iSalto || (iSalto >= 0 && i === iSalto + 1 && marca > 0)) xObj = xC + Math.sin(k * Math.PI) * (i === iSalto ? 0 : 260) * marca;
  }
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: (1 - sale) * tramo(t, 0, 0.35) }}>
      {props.titulo ? <Rotulo texto={str(props.titulo)} color={paleta.ocre} style={{ position: 'absolute', left: ZONA.x0, top: 380 }} /> : null}
      {/* `miniatura`: lo que baja por el camino, quieto arriba a la derecha (la piña del plano anterior) */}
      {props.miniatura ? (
        <div style={{ position: 'absolute', left: 680, top: 320, width: 220, height: 220, overflow: 'hidden', border: `6px solid ${paleta.papel}`, boxSizing: 'border-box', boxShadow: sombra(0.5) }}>
          <Img src={staticFile(str(props.miniatura))} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      ) : null}
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {pasos.slice(1).map((_, i) => (
          <line key={i} x1={xC} x2={xC} y1={yDe(i) + 40} y2={yDe(i + 1) - 40} stroke={alfa(paleta.papel, 0.35)} strokeWidth={4} />
        ))}
        {iSalto > 0 && iSalto < n - 1 ? (
          <path d={`M ${xC + 40} ${yDe(iSalto - 1)} C ${xC + 330} ${yDe(iSalto - 1) + 40}, ${xC + 330} ${yDe(iSalto + 1) - 40}, ${xC + 40} ${yDe(iSalto + 1)}`}
            fill="none" stroke={paleta.rojo} strokeWidth={6} strokeDasharray="900" strokeDashoffset={900 * (1 - marca)} />
        ) : null}
        <circle cx={xObj} cy={yObj} r={24} fill={paleta.ocre} stroke={mezclar(paleta.ocre, '#000000', 0.4)} strokeWidth={4} opacity={tramo(t, b(beats, 'p0', 0), 0.3)} />
      </svg>
      {pasos.map((p, i) => {
        const on = tramo(t, b(beats, `p${i}`, i * 1.2) - 0.1, 0.4, 'natural');
        const esSalto = i === iSalto;
        return (
          <div key={i} style={{
            position: 'absolute', left: xC + 60, top: yDe(i) - 34, maxWidth: 560, padding: '10px 22px', opacity: esSalto ? mix(on, 0.85, marca) : on,
            border: `3px ${esSalto && marca > 0 ? 'dashed' : 'solid'} ${esSalto ? mezclar(paleta.papel, paleta.rojo, marca) : alfa(paleta.papel, 0.5)}`,
            // el paso saltado no se escribe en rojo (no se leía: 1,95:1); queda en papel apagado y el rojo lo tacha
            fontFamily: fuente.mono, fontSize: 38, letterSpacing: '0.06em', color: esSalto ? alfa(paleta.papel, mix(1, 0.6, marca)) : paleta.papel,
            textDecoration: esSalto && marca > 0.5 ? `line-through ${paleta.rojo}` : 'none', textDecorationThickness: 6,
          }}>{p}</div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- cruz (una muerte)
/**
 * Una muerte se dice con respeto (DIRECCION_DE_VIDEO §2.8): el fondo se apaga, una cruz chica, la frase completa y recién
 * al final la fecha o el lugar, quietos. Sin contador, sin sello, sin movimiento de cámara.
 * props: fecha, lugar · beats: lugar (cuándo aparece el texto)
 */
export const Cruz: React.FC<PropsPieza> = ({ t, props, beats, paleta, dura }) => {
  const apaga = tramo(t, 0, 0.6, 'solemne');
  const cruz = tramo(t, 0.3, 0.8, 'solemne');
  const texto = tramo(t, b(beats, 'lugar', 1.2), 0.8, 'solemne');
  const sale = tramo(t, dura - 0.4, 0.4);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - sale }}>
      <div style={{ position: 'absolute', inset: 0, background: '#000000', opacity: 0.82 * apaga }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: cruz }}>
        <g transform={`translate(${ZONA.cx}, 640)`} stroke={alfa(paleta.papel, 0.85)} strokeWidth={6} strokeLinecap="square">
          <line x1={0} x2={0} y1={-70} y2={70} />
          <line x1={-40} x2={40} y1={-30} y2={-30} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: ZONA.x0, width: ZONA.x1 - ZONA.x0, top: 790, textAlign: 'center', opacity: texto }}>
        {props.fecha ? <div style={{ fontFamily: fuente.mono, fontSize: 40, letterSpacing: '0.14em', color: paleta.papel }}>{str(props.fecha)}</div> : null}
        {props.lugar ? <div style={{ fontFamily: fuente.mono, fontSize: 36, letterSpacing: '0.14em', color: alfa(paleta.papel, 0.7), marginTop: 18 }}>{str(props.lugar)}</div> : null}
      </div>
    </div>
  );
};

/** El catálogo de piezas de short, por nombre de `tipo`. */
export const PIEZAS: Record<string, React.FC<PropsPieza>> = {
  portada: Portada, ficha: Ficha, cifra: Cifra, unidades: Unidades, linea: Linea, ruta: Ruta,
  persona: Persona, cita: Cita, palabra: Palabra, barras: Barras, cadena: Cadena, lamina: Lamina, final: Final, serie: Serie, sello: SelloShort, camino: Camino, cruz: Cruz,
};
