import type { CSSProperties, ReactNode } from 'react';
import { Img, staticFile } from 'remotion';
import { Acta, SelloTinta, type ActaProps } from '../../components/expediente/Acta';
import { Cartulina, Chinche, Hilo, HiloCrudo, Nota, Pieza, TableroCorcho, TINTA, type ColorChinche } from '../../components/expediente/Corcho';
import { Cuervo, type PoseCuervo } from '../../components/expediente/Cuervo';
import { Flecha } from '../../components/expediente/Flecha';
import { FotoExpediente } from '../../components/expediente/Foto';
import { Gato, type PoseGato } from '../../components/expediente/Gato';
import { MarcaRecreacion } from '../../components/expediente/Recreacion';
import { Exageracion, Recorte, type NivelExageracion } from '../../components/expediente/Recorte';
import { Sorpresa } from '../../components/expediente/Sorpresa';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { fuente } from '../../estilo/fuentes';

/**
 * El expediente dentro de la Mesa (Ep. 1 A3, 1 de diciembre de 2026; DIRECCION_EXPEDIENTE §1–§16).
 *
 * El corcho es un «lugar» más de la mesa: una capa `corcho` en su propia celda, con sus piezas como hijos en coordenadas del
 * tablero (px desde la esquina de arriba a la izquierda del corcho, sin el marco). La cámara de la Mesa entra en una pieza
 * (la salida) y corta a otra celda, donde se explica con las capas de siempre; vuelve cortando a la pieza y se abre (la
 * vuelta). Como cada escena es una composición aparte, el corcho de cada escena trae todo lo clavado antes (con `en` ≤ 0:
 * ya estaba) y lo nuevo con su segundo: así acumula, y nada se despega.
 *
 * Tipos (todos leen sus datos de `datos`; `en` es el segundo en que llegan):
 * - `corcho`: el tablero (TableroCorcho) con sus hijos.
 * - `pieza`: foto, cartulina, nota, tarjeta o imagen, que cae y se clava con su chinche; puede llevar sello, exageración
 *   (cadena y lentes), la marca RECREACIÓN, una tacha del corrector, y apagarse o encenderse (`apaga`, `foco`).
 * - `relacion`: una flecha de la galería (Flecha.tsx), con su tipo, rótulo y estado.
 * - `hilo`: hilo rojo de culpa o crudo (lo que viene de otro episodio).
 * - `acta`: el acta de un personaje (Acta.tsx). En el corcho va chica (`escala`) y sin mesa; en una celda propia, a cuadro
 *   completo, para leerla (la cámara entra en la chica y corta a la grande: las dos muestran el mismo estado).
 * - `mascota`: el gato o el cuervo, pose a pose (`poses`), con lo que lleva en el pico.
 * - `recorte`: un recorte estilo Vox que entra, levita y se pega (Recorte.tsx).
 * - `sorpresa`: el corte a la sorpresa del gato, en ocre (fija: no la mueve la cámara).
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type C = any;

export const TIPOS_EXPEDIENTE = ['corcho', 'pieza', 'relacion', 'hilo', 'acta', 'mascota', 'recorte', 'sorpresa'] as const;
export const esExpediente = (tipo: string) => (TIPOS_EXPEDIENTE as readonly string[]).includes(tipo);


const MARCO = 34;

/** Cuánto está apagada o encendida la capa (los mismos campos que el resto de la Mesa). */
const filtroDe = (c: C, t: number, ocre: string): string | undefined => {
  const fo = (c.foco ?? []).reduce((a: number, f: C) => Math.max(a, tramo(t, f.en, 0.35, 'natural') * (f.hasta === undefined ? 1 : 1 - tramo(t, f.hasta, 0.5, 'natural'))), 0);
  let nivel = 1;
  for (const a of c.apaga ?? []) nivel = mix(nivel, a.nivel, tramo(t, a.en, a.dura ?? 0.5, 'natural'));
  const f: string[] = [];
  if (fo > 0) f.push(`drop-shadow(0 0 ${16 * fo}px ${ocre}) drop-shadow(0 0 ${6 * fo}px ${ocre})`);
  if (nivel < 1) f.push(`grayscale(${(1 - nivel) * 0.8}) brightness(${mix(0.45, 1, nivel)})`);
  return f.length ? f.join(' ') : undefined;
};

/** Levitar (DIRECCION_EXPEDIENTE §11: mucha información en el corcho): la pieza se despega un poco y flota mientras dura. */
const levita = (c: C, t: number) => {
  let dy = 0, s = 0;
  for (const l of c.datos?.levita ?? []) {
    const k = tramo(t, l.en, 0.5, 'ligero') * (1 - tramo(t, l.hasta, 0.6, 'natural'));
    dy += k * (-10 + 4 * Math.sin(t * 2 * Math.PI * 0.4 + (c.x ?? 0) * 0.03));
    s += k * 0.03;
  }
  return { dy, s };
};

/** Un sello chico sobre una pieza: cae hacia la cámara (no se deforma), se pasa de tamaño y vuelve. */
const SelloPieza: React.FC<{ s: C; t: number; ancho: number; id: string }> = ({ s, t, ancho, id }) => {
  const k = tramo(t, s.en - 0.16, 0.16, 'tenso');
  if (k <= 0) return null;
  const escala = mix(1.7, 1, k) + asienta(t, s.en, 0.06, 30, 12);
  const w = s.ancho ?? ancho * 0.9;
  return (
    <div style={{ position: 'absolute', left: `${(s.x ?? 0.5) * 100}%`, top: `${(s.y ?? 0.62) * 100}%`, width: w, transform: `translate(-50%, -50%) rotate(${s.rot ?? -8}deg) scale(${escala})`,
      opacity: clamp(k * 2.5) * (s.opacidad ?? 1), pointerEvents: 'none' }}>
      <SelloTinta id={id} texto={s.texto} tono={s.tono ?? 'tinta'} ancho={w} semilla={(id.length * 7) % 53} />
    </div>
  );
};

/** Tarjeta de papel escrita a máquina (citas, notas sin cara, fichas que no son una persona). */
const Tarjeta: React.FC<{ d: C; ancho: number }> = ({ d, ancho }) => {
  const u = ancho / 300;
  const lineas: string[] = Array.isArray(d.texto) ? d.texto : [d.texto ?? ''];
  return (
    <div style={{ width: ancho, background: d.papel ?? '#efe8d8', padding: `${14 * u}px ${16 * u}px ${12 * u}px`, boxShadow: `inset 0 0 0 1px ${TINTA}22`,
      borderTop: d.filete ? `${4 * u}px solid ${d.filete}` : undefined, color: TINTA, textAlign: d.alinea ?? 'left' }}>
      {d.titulo ? <div style={{ fontFamily: fuente.imprenta, fontSize: (d.tamTitulo ?? 26) * u, lineHeight: 1.05, letterSpacing: '0.03em', marginBottom: 6 * u }}>{d.titulo}</div> : null}
      {lineas.map((l, i) => (
        <div key={i} style={{ fontFamily: d.fuente === 'libro' ? fuente.libro : fuente.maquina, fontSize: (d.tam ?? 19) * u, lineHeight: 1.22 }}>{l}</div>
      ))}
      {d.pie ? <div style={{ fontFamily: fuente.mono, fontSize: 13 * u, color: '#6b5332', letterSpacing: '0.08em', marginTop: 7 * u }}>{d.pie}</div> : null}
    </div>
  );
};

/** Lo que va dentro de una pieza, según su forma. */
const Contenido: React.FC<{ c: C; t: number; ruta: string }> = ({ c, t, ruta }) => {
  const d = c.datos ?? {};
  const ancho = c.w;
  let cuerpo: ReactNode = null;
  if (d.forma === 'foto') {
    cuerpo = (
      <FotoExpediente src={d.src ?? null} origen={d.origen} recorte={d.recorte} ancho={ancho} estilo={d.estilo ?? 'instantanea'} pie={d.pie} aspecto={d.aspecto}>
        {d.exagera ? (
          <Exageracion t={t} en={d.exagera.en} nivel={d.exagera.nivel as NivelExageracion} padre={ancho} ojos={d.exagera.ojos} cuello={d.exagera.cuello}
            lentes={d.exagera.lentes} tira={d.exagera.tira} />
        ) : null}
      </FotoExpediente>
    );
  } else if (d.forma === 'cartulina') {
    cuerpo = <Cartulina nombre={d.nombre} cargo={d.cargo} ancho={ancho} variante={d.variante ?? 'a'} />;
  } else if (d.forma === 'nota') {
    cuerpo = <Nota texto={d.texto} ancho={ancho} />;
  } else if (d.forma === 'tarjeta') {
    cuerpo = <Tarjeta d={d} ancho={ancho} />;
  } else if (d.forma === 'imagen') {
    const src = String(d.src ?? '');
    cuerpo = (
      <div style={{ position: 'relative', width: ancho }}>
        <Img src={staticFile(src)} style={{ width: ancho, display: 'block', filter: d.filtro }} />
        {(d.textos ?? []).map((x: C, i: number) => (
          <div key={i} style={{ position: 'absolute', left: x.x * ancho, top: x.y * ancho, width: (x.w ?? 0.7) * ancho, transform: 'translate(-50%, -50%)', textAlign: 'center',
            fontFamily: fuente[(x.fuente ?? 'titulo') as keyof typeof fuente], fontSize: x.size * ancho, lineHeight: 1.05, color: x.color ?? TINTA }}>
            {(Array.isArray(x.texto) ? x.texto : [x.texto]).map((l: string, j: number) => <div key={j}>{l}</div>)}
          </div>
        ))}
      </div>
    );
  }
  const kT = d.tacha === undefined ? 0 : tramo(t, d.tacha, 0.45, 'tenso');
  return (
    <div style={{ position: 'relative' }}>
      {cuerpo}
      {d.recreacion ? <MarcaRecreacion esquina={d.recreacion === true ? 'abajo-der' : d.recreacion} tam={Math.max(11, ancho * 0.055)} margen={ancho * 0.03} /> : null}
      {(d.sellos ?? []).map((s: C, i: number) => <SelloPieza key={i} s={s} t={t} ancho={ancho} id={`${ruta}-sello${i}`} />)}
      {kT > 0 ? (
        <svg width={ancho} height={ancho} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
          <path d={`M${ancho * 0.08} ${ancho * 0.12} L${mix(ancho * 0.08, ancho * 0.92, kT)} ${mix(ancho * 0.12, ancho * 0.5, kT)}`} stroke="#b3261e" strokeWidth={Math.max(4, ancho * 0.03)} strokeLinecap="round" />
        </svg>
      ) : null}
    </div>
  );
};

/** La pose vigente de una mascota en `t` (la última cuyo `en` ya pasó). */
const poseEn = (poses: C[], t: number) => {
  let p = poses[0];
  for (const q of poses) if (t >= q.en) p = q;
  return p;
};

/**
 * Una capa del expediente. `recorrido` mueve la capa con sus `mueve` (como el resto de la Mesa); `hijos` dibuja las capas de
 * adentro (lo que se clava en el corcho).
 */
export const CapaExpediente: React.FC<{
  c: C; t: number; fps: number; ruta: string; ocre: string;
  xy: (campo: 'x' | 'y') => number;
  hijos: (c: C) => ReactNode;
}> = ({ c, t, fps, ruta, ocre, xy, hijos }) => {
  const d = c.datos ?? {};
  if (c.sale !== undefined && t >= c.sale + 0.45) return null;
  const sale = c.sale === undefined ? 0 : tramo(t, c.sale, 0.45, 'natural');
  const x = xy('x'), y = xy('y');

  if (c.tipo === 'corcho') {
    if (t < c.en) return null;
    const w = c.w ?? 1920, h = c.h ?? 1080;
    return (
      <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, boxShadow: '0 20px 60px rgba(0,0,0,.6)' }}>
        <TableroCorcho ancho={w} alto={h} lectura={d.lectura ?? 'todo'}>{hijos(c)}</TableroCorcho>
      </div>
    );
  }

  if (c.tipo === 'pieza' || c.tipo === 'acta') {
    const cae = c.en > 0 ? c.en : undefined;
    if (cae !== undefined && t < cae - 0.45) return null;
    const lev = levita(c, t);
    const filtro = filtroDe(c, t, ocre);
    const ch = d.chinche === null ? null : d.chinche ?? { color: 'roja' as ColorChinche, dx: 0, dy: -60 };
    let interior: ReactNode;
    if (c.tipo === 'acta') {
      const esc = c.w / 1920;
      const ex = d.foto?.exagera;
      // la exageración también puede ir sobre la foto del acta (Amat: se pega con el campo «Cuánto»)
      const foto = ex ? { ...d.foto, children: <Exageracion t={t} en={ex.en} nivel={ex.nivel as NivelExageracion} padre={d.foto.ancho} ojos={ex.ojos} cuello={ex.cuello} lentes={ex.lentes} /> } : d.foto;
      const props = { ...d, foto } as ActaProps;
      interior = (
        <div style={{ position: 'relative', width: 1920 * esc, height: 1080 * esc }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${esc})`, transformOrigin: '0 0' }}>
            <Acta {...props} t={t} sinMesa={!d.mesa} />
          </div>
        </div>
      );
    } else {
      interior = <Contenido c={c} t={t} ruta={ruta} />;
    }
    return (
      <div style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - sale, filter: filtro, transform: `translateY(${lev.dy}px)` }}>
        <Pieza x={x} y={y} ancho={c.w} rot={c.rot ?? 0} cae={cae} t={t} chinche={ch ? { color: ch.color, dx: ch.dx, dy: ch.dy, tam: ch.tam } : null}
          style={lev.s ? { scale: `${1 + lev.s}` } as CSSProperties : undefined}>
          {interior}
        </Pieza>
      </div>
    );
  }

  if (c.tipo === 'relacion') {
    let opac = 1;
    for (const a of c.apaga ?? []) opac = mix(opac, a.nivel, tramo(t, a.en, a.dura ?? 0.5, 'natural'));
    return (
      <div style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - sale, filter: filtroDe({ foco: c.foco }, t, ocre) }}>
        <Flecha de={d.de} a={d.a} tipo={d.tipo} texto={d.texto} en={c.en} dura={d.dura ?? 0.9} curva={d.curva} estado={d.estado} tachaEn={d.tachaEn}
          ladoRotulo={d.lado ?? 1} rotulos={d.rotulos} escala={d.escala ?? 0.6} escalaRotulo={d.escalaRotulo} segunAcusacion={d.segunAcusacion} t={t} fps={fps} opacidad={opac} semilla={ruta} />
      </div>
    );
  }

  if (c.tipo === 'hilo') {
    const H = d.crudo ? HiloCrudo : Hilo;
    return (
      <div style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - sale }}>
        <H de={d.de} a={d.a} en={c.en} dura={d.dura} t={t} />
        {d.chinches ? (
          <>
            <Chinche x={d.de[0]} y={d.de[1]} color={d.chinches} tam={30} clava={c.en > 0 ? c.en : undefined} t={t} />
            <Chinche x={d.a[0]} y={d.a[1]} color={d.chinches} tam={30} clava={c.en > 0 ? c.en + (d.dura ?? 0.9) : undefined} t={t} />
          </>
        ) : null}
      </div>
    );
  }

  if (c.tipo === 'mascota') {
    if (t < c.en) return null;
    const p = poseEn(d.poses ?? [{ en: 0, pose: d.especie === 'gato' ? 'tranquilo' : 'chinche-frente' }], t);
    const k = tramo(t, c.en, 0.35, 'natural');
    const salto = (p.salto ?? 0) * Math.max(0, Math.sin(clamp((t - p.en) / (p.saltoDura ?? 0.6)) * Math.PI)) + asienta(t, p.en, 2.5, 14, 7) * (p.sacude ?? 0);
    const giro = (p.giro ?? 0) + asienta(t, p.en, 3, 14, 8) * (p.cabecea ?? 0);
    const lleva = d.lleva && t >= d.lleva.desde && (d.lleva.hasta === undefined || t < d.lleva.hasta) ? d.lleva : null;
    const op = k * (1 - sale);
    return (
      <div style={{ position: 'absolute', left: 0, top: 0 }}>
        {d.especie === 'gato' ? (
          <Gato pose={p.pose as PoseGato} x={x} y={y - salto} alto={c.w} voltea={p.voltea} giro={giro} opacidad={op} paso={p.paso ? (x - (c.x ?? 0)) / 90 : undefined} />
        ) : (
          <Cuervo pose={p.pose as PoseCuervo} x={x} y={y} alto={c.w} enChinche={p.enChinche ?? d.enChinche ?? false} voltea={p.voltea} giro={giro} salto={salto} opacidad={op} />
        )}
        {lleva ? (
          <Img src={staticFile(lleva.src)} style={{ position: 'absolute', left: x + (p.voltea ? -lleva.dx : lleva.dx) - lleva.ancho / 2, top: y - salto + lleva.dy, width: lleva.ancho,
            filter: 'drop-shadow(2px 4px 2px rgba(0,0,0,.4))', opacity: op }} />
        ) : null}
      </div>
    );
  }

  if (c.tipo === 'recorte') {
    return (
      <div style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - sale, filter: filtroDe(c, t, ocre) }}>
        <Recorte id={ruta} t={t} x={x} y={y} ancho={c.w} rot={c.rot ?? 0} src={d.src} recorte={d.recorte} origen={d.origen} semitono={d.semitono ?? false}
          borde={d.borde ?? 0} entra={c.en} desde={d.desde} giroDesde={d.giroDesde} pega={d.pega} flota={d.flota} tijera={d.tijera} />
      </div>
    );
  }

  if (c.tipo === 'sorpresa') {
    return <Sorpresa t={t} en={c.en} dura={d.dura ?? 1.4} fondo={d.fondo} />;
  }
  return null;
};

/** Para el esquema: las coordenadas de una pieza clavada son del tablero, sin el marco. */
export const MARCO_CORCHO = MARCO;
