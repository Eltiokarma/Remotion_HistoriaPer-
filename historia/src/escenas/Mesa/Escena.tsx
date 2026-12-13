import { Fragment, type CSSProperties } from 'react';
import { AbsoluteFill, Img, Loop, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import type { z } from 'zod';
import { Pizarra } from '../../components/atmosfera/Pizarra';
import { Sfx } from '../../components/audio/Sfx';
import { Engranaje } from '../../components/graficos/Engranaje';
import { TextoTiza, TIZA } from '../../components/texto/Tiza';
import { TrazoRojo } from '../../components/texto/TrazoRojo';
import { ConCifras } from '../../components/texto/Cifras';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { azar } from '../../direction/azar';
import type { EscenaProps, Paleta } from '../../esquema';
import { compartido, delVideo } from '../../estilo/recursos';
import { fuente } from '../../estilo/fuentes';
import type { esquema } from './esquema';
import { FUNDE_EXPRESION, pasoCiclo } from './ciclo';
import { CapaExpediente, esExpediente } from './expediente';
import { MarcaRecreacion } from '../../components/expediente/Recreacion';
import { MascotaCiclo } from '../../components/expediente/Mascota';
import { MapaPapel } from '../../components/expediente/MapaPapel';
import { RielCuadro } from '../../components/expediente/Linea';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { encendido } from '../../components/expediente/Foco';
import { Caida, Equis, Fuego, LluviaMonedas, Muro, Nubes, Reflejo, Viento } from '../../components/expediente/Vivo';

type P = z.infer<typeof esquema>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type C = any; // una capa ya validada (el esquema es recursivo: zod no da un tipo cómodo)

/** Años de la regla de tiempo: papel cálido, contraste ≥ 4,5:1 sobre la madera (el ocre de la paleta no llega). */
const ANIO_REGLA = '#e0d2ac';
const SALIDA = 0.45;
/** La referencia al libro sobre la cartela oscura (§24.8): el ocre de letra chica, 4,98:1 con la ventana al 83 % (`riel_compone.OCRE_CHICO`). */
const REF_CARTELA = '#cbb488';

/** Rojo del corrector para texto sobre fondo oscuro: ≥ 4,5:1 contra el respaldo rgba(20,16,12,.78). */
const ROJO_SOBRE_OSCURO = '#ff6a5c';
const colorDe = (c: string | undefined, pal: Paleta): string => {
  if (!c) return pal.fondo;
  if (c.startsWith('#') || c.startsWith('rgb')) return c;
  const m: Record<string, string> = { papel: pal.papel, tinta: '#33251a', ocre: pal.ocre, rojo: pal.rojo, verde: pal.verde, tiza: TIZA, fondo: pal.fondo };
  return m[c] ?? c;
};

/** Valor de una propiedad a lo largo de los movimientos (`mueve`): cada uno parte de donde dejó el anterior. */
const recorrido = (t: number, c: C, campo: 'x' | 'y' | 'escala' | 'rot', base: number): number => {
  let v = base;
  for (const m of c.mueve ?? []) {
    if (m[campo] === undefined) continue;
    v = mix(v, m[campo], tramo(t, m.en, m.dura, m.peso));
  }
  return v;
};

/**
 * Cuánto dura la entrada de cada clase de dato (§24.4). El tiempo de lectura se cuenta desde que termina
 * (`scripts/riel_compone.py`, `ENTRADA`, usa los mismos números). La cita depende de sus renglones.
 */
export const ENTRADA = { fecha: 0.2, cifra: 0.3, concepto: 0.62, fuente: 0.2, citaBase: 0.55, citaRenglon: 0.25 } as const;

/** Una capa de texto con `clase` entra a su manera (§24.4), no con `entra`. */
const conClase = (c: C): boolean => c.tipo === 'texto' && !!c.clase && c.entra === 'aparece';

/** Cuánto está la capa: entrada (0→1) por su modo, menos la salida. */
const presencia = (t: number, c: C) => {
  const k = c.entra === 'corte' ? (t >= c.en ? 1 : 0) : tramo(t, c.en, c.dura, c.entra === 'cae' ? 'tenso' : c.peso);
  const s = c.sale === undefined ? 0 : tramo(t, c.sale, c.sale_dura ?? SALIDA, 'natural');
  if (c.ventana) {
    const v = c.ventana;
    const kv = tramo(t, v.desde, v.pico - v.desde, 'natural') * (1 - tramo(t, v.pico, v.hasta - v.pico, 'natural'));
    return { k: kv, s, visible: kv > 0.001 && s < 1 };
  }
  return { k, s, visible: t >= c.en - 0.001 && s < 1 };
};

const Silueta: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 40 100" width="100%" height="100%" style={{ display: 'block' }}>
    <g fill={color}>
      <ellipse cx="20" cy="14" rx="8" ry="9.5" />
      <path d="M6 100 L7 44 C7 32 12 27 20 27 C28 27 33 32 33 44 L34 100 Z" />
    </g>
  </svg>
);

/** Tira de cartón pegada al objeto (como las de la muestra 16, versión E6): cae y se clava, sin deformar el texto. */
const Etiqueta: React.FC<{ e: C; t: number; pal: Paleta }> = ({ e, t, pal }) => {
  if (t < e.en) return null;
  const k = tramo(t, e.en, 0.32, 'tenso');
  const sale = e.hasta === undefined ? 0 : tramo(t, e.hasta, 0.4, 'natural');
  if (sale >= 1) return null;
  const lineas: string[] = Array.isArray(e.texto) ? e.texto : [e.texto];
  const pos: CSSProperties =
    e.lado === 'abajo' ? { left: '50%', top: `calc(100% + ${e.margen}px)`, transform: 'translateX(-50%)' }
    : e.lado === 'arriba' ? { left: '50%', bottom: `calc(100% + ${e.margen}px)`, transform: 'translateX(-50%)' }
    : e.lado === 'izq' ? { right: `calc(100% + ${e.margen}px)`, top: '50%', transform: 'translateY(-50%)' }
    : { left: `calc(100% + ${e.margen}px)`, top: '50%', transform: 'translateY(-50%)' };
  // jerarquía tipográfica (diseño y animación, «Carácter»): el nombre o la cifra mandan; el cargo o la unidad acompañan
  const estilo = e.estilo ?? (lineas.length > 1 ? 'persona' : 'nota');
  const l1: CSSProperties = estilo === 'dato'
    ? { fontFamily: fuente.titulo, fontSize: e.size * 1.7, color: pal.papel, lineHeight: 1.0, letterSpacing: '0.01em', fontVariantNumeric: 'lining-nums' }
    : estilo === 'persona'
      ? { fontFamily: fuente.imprenta, fontSize: e.size * 1.3, color: pal.papel, lineHeight: 1.1, letterSpacing: '0.04em' }
      : { fontFamily: fuente.imprenta, fontSize: e.size * 1.1, color: pal.papel, lineHeight: 1.15, letterSpacing: '0.04em' };
  // la segunda línea (cargo, años) es nivel 3: 26 px en Plex Mono SemiBold, espaciado 0,06 em (§24.2)
  const l2: CSSProperties = { fontFamily: fuente.mono, fontWeight: 600, fontSize: 26, color: pal.ocre, letterSpacing: '0.06em', lineHeight: 1.35, marginTop: 4 };
  return (
    <div style={{ position: 'absolute', ...pos, opacity: clamp(k * 3) * (1 - sale) }}>
      <div style={{ background: 'rgba(36,26,19,.94)', boxShadow: '0 2px 3px rgba(0,0,0,.5), 0 10px 22px rgba(0,0,0,.35)',
        padding: '10px 20px 11px 16px', borderLeft: `4px solid ${e.filete ? colorDe(e.filete, pal) : pal.rojo}`, whiteSpace: 'nowrap',
        transform: `translateY(${(1 - k) * -22}px) rotate(${-0.6 + asienta(t, e.en + 0.32, 1.0, 16, 7)}deg)` }}>
        {lineas.map((l, i) => <div key={i} style={i ? l2 : l1}>{i === 0 && l1.fontFamily === fuente.imprenta ? <ConCifras texto={l} /> : l}</div>)}
      </div>
    </div>
  );
};

/** Máscara de borde suave en % de la caja (CSS mask, dos degradados que se intersecan). */
const mascaraCss = (m: C): CSSProperties => {
  const v = `linear-gradient(to bottom, transparent ${m.y0 - m.suave}%, #000 ${m.y0}%, #000 ${m.y1}%, transparent ${m.y1 + m.suave}%)`;
  const h = `linear-gradient(to right, transparent ${m.x0 - m.suave}%, #000 ${m.x0}%, #000 ${m.x1}%, transparent ${m.x1 + m.suave}%)`;
  return { maskImage: `${v}, ${h}`, WebkitMaskImage: `${v}, ${h}`, maskComposite: 'intersect', WebkitMaskComposite: 'source-in' } as CSSProperties;
};

/**
 * La imagen. Con `deriva` y recorte (`h`), lo que se ve dentro del recorte se corre despacio (una franja de mar, un
 * cielo ancho): se mueve el encuadre de una sola imagen completa, sin copias ni máscaras que deformen.
 */
const Teselas: React.FC<{ src: string; w: number; h?: number; encuadre: string; corrido: number }> = ({ src, w, h, encuadre, corrido }) => {
  const [ex, ey] = encuadre.split(' ');
  const pos = h && corrido ? `${clamp(parseFloat(ex) + corrido, 0, 100)}% ${ey ?? '50%'}` : encuadre;
  return <Img src={src} style={{ width: w, display: 'block', ...(h ? { height: h, objectFit: 'cover', objectPosition: pos } : {}) }} />;
};

/**
 * Agua viva sobre una sola imagen: cada franja se desplaza con su ruido, que corre a su velocidad. El ruido se mueve
 * corriendo el espacio del filtro (`translateX(d)`) y devolviendo la imagen (`translateX(-d)`): la imagen queda quieta y
 * solo el agua se mueve. La franja sale de un `feFlood` con subregión, difuminado en vertical (el borde no corta).
 */
const AguaViva: React.FC<{ id: string; t: number; w: number; h: number; bandas: C[]; children: React.ReactNode }> = ({ id, t, w, h, bandas, children }) => {
  let cuerpo = <>{children}</>;
  const defs = bandas.map((b: C, i: number) => {
    const d = t * b.vx;
    const fuerza = b.fuerza * tramo(t, b.en, b.dura, 'natural');
    const fid = `${id}-agua${i}`;
    const pad = b.suave * 3;
    cuerpo = (
      <div style={{ transform: `translateX(${d}px)` }}>
        <div style={{ filter: fuerza > 0.05 ? `url(#${fid})` : undefined }}>
          <div style={{ transform: `translateX(${-d}px)` }}>{cuerpo}</div>
        </div>
      </div>
    );
    return (
      <filter key={fid} id={fid} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x={-d - 40} y={-40} width={w + 80} height={h + 80} colorInterpolationFilters="sRGB">
        <feFlood floodColor="#808080" result="gris" />
        <feTurbulence type="fractalNoise" baseFrequency={`${b.frec[0]} ${b.frec[1]}`} numOctaves={b.octavas} seed={b.semilla}
          x={-d - 40} y={b.y0 - pad} width={w + 80} height={b.y1 - b.y0 + 2 * pad} result="ruido0" />
        <feColorMatrix in="ruido0" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0 1"
          x={-d - 40} y={b.y0 - pad} width={w + 80} height={b.y1 - b.y0 + 2 * pad} result="ruido1" />
        <feMerge result="ruido"><feMergeNode in="gris" /><feMergeNode in="ruido1" /></feMerge>
        <feFlood floodColor="#000" result="negro" />
        <feFlood floodColor="#fff" x={b.x0 === undefined ? -d - 40 : b.x0 - d} y={b.y0} width={b.x0 === undefined ? w + 80 : (b.x1 ?? w) - b.x0} height={b.y1 - b.y0} result="blanco" />
        <feMerge result="banda0"><feMergeNode in="negro" /><feMergeNode in="blanco" /></feMerge>
        <feGaussianBlur in="banda0" stdDeviation={`${b.x0 === undefined ? 0 : b.suave} ${b.suave}`} result="banda" />
        <feComposite in="ruido" in2="banda" operator="arithmetic" k1={1} k2={0} k3={-0.5} k4={0.5} result="mapa" />
        <feDisplacementMap in="SourceGraphic" in2="mapa" scale={fuerza} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    );
  });
  return (
    <div style={{ position: 'relative', width: w, height: h, overflow: 'hidden' }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}><defs>{defs}</defs></svg>
      {cuerpo}
    </div>
  );
};

/** Lo que flota en el agua: puntos que corren a su velocidad, con una estela corta (se lee la rapidez). Todo de la semilla. */
const Particulas: React.FC<{ c: C; t: number; color: string }> = ({ c, t, color }) => {
  const r = azar(c.semilla);
  const W = c.w, H = c.h ?? 200;
  const ps = Array.from({ length: c.n }, () => ({ x: r.n() * (W + 80), y: r.rango(0.05, 0.95) * H, v: c.vel * r.rango(0.7, 1.3), s: c.size * r.rango(0.5, 1.3), fase: r.n() * 6.28, a: r.rango(0.35, 1) }));
  return (
    <svg width={W} height={H} style={{ overflow: 'hidden', display: 'block' }}>
      {ps.map((p, i) => {
        const x = ((((p.x + p.v * t) % (W + 80)) + (W + 80)) % (W + 80)) - 40;
        const y = p.y + 3 * Math.sin(t * 0.4 + p.fase);
        const largo = Math.abs(p.v) * c.estela;
        return (
          <g key={i} opacity={p.a}>
            {largo > 1 ? <line x1={x - Math.sign(p.v) * largo} y1={y} x2={x} y2={y} stroke={color} strokeOpacity={0.45} strokeWidth={p.s * 0.6} strokeLinecap="round" /> : null}
            <circle cx={x} cy={y} r={p.s / 2} fill={color} />
          </g>
        );
      })}
    </svg>
  );
};

/** Bandada: cada ave cruza el área a su velocidad y aletea; todo sale de la semilla (el mismo vuelo en cada render). */
const Aves: React.FC<{ c: C; t: number; color: string }> = ({ c, t, color }) => {
  const r = azar(c.semilla);
  const W = c.w, H = c.h ?? 300;
  const aves = Array.from({ length: c.n }, () => ({ x: r.n() * (W + 200), y: r.rango(0.1, 0.9) * H, v: c.vel * r.rango(0.75, 1.25), f: r.rango(2.2, 3.6), s: c.size * r.rango(0.7, 1.2), fase: r.n() * 6.28 }));
  return (
    <svg width={W} height={H} style={{ overflow: 'visible', display: 'block' }}>
      {aves.map((a, i) => {
        const x = ((((a.x + a.v * t) % (W + 200)) + (W + 200)) % (W + 200)) - 100;
        const y = a.y + 8 * Math.sin(t * 0.6 + a.fase);
        const ala = a.s * (0.15 + 0.55 * (0.5 + 0.5 * Math.sin(t * a.f * 6.28 + a.fase)));
        const d = `M${-a.s} ${-ala} Q${-a.s / 2} ${-ala * 0.2} 0 0 Q${a.s / 2} ${-ala * 0.2} ${a.s} ${-ala}`;
        return <path key={i} d={d} transform={`translate(${x} ${y})`} fill="none" stroke={color} strokeWidth={Math.max(1.5, a.s / 7)} strokeLinecap="round" strokeLinejoin="round" />;
      })}
    </svg>
  );
};

/** Una capa con su movimiento; los hijos van dentro y la siguen. */
const Capa: React.FC<{ c: C; t: number; pal: Paleta; videoId: string; fps: number; ruta: string }> = ({ c, t, pal, videoId, fps, ruta }) => {
  if (esExpediente(c.tipo)) {
    return (
      <CapaExpediente c={c} t={t} fps={fps} ruta={ruta} ocre={pal.ocre} xy={(campo) => recorrido(t, c, campo, c[campo])}
        hijos={(p: C) => (p.hijos ?? []).map((h: C, i: number) => <Capa key={h.id ?? i} c={h} t={t} pal={pal} videoId={videoId} fps={fps} ruta={`${ruta}-${i}`} />)} />
    );
  }
  const { k, s, visible } = presencia(t, c);
  if (!visible) return null;
  const x = recorrido(t, c, 'x', c.x);
  const y = recorrido(t, c, 'y', c.y);
  const esc = recorrido(t, c, 'escala', c.escala);
  let rot = recorrido(t, c, 'rot', c.rot);
  let dx = 0, dy = 0, kEsc = 1;
  const lejos = 140;
  if (c.entra === 'cae') { dy = -lejos * 1.6 * (1 - k); rot += asienta(t, c.en + c.dura, 2.2, 9, 5); }
  if (c.entra === 'izq') dx = -lejos * 2 * (1 - k);
  if (c.entra === 'der') dx = lejos * 2 * (1 - k);
  if (c.entra === 'abajo') dy = lejos * (1 - k);
  if (c.entra === 'arriba') dy = -lejos * (1 - k);
  if (c.entra === 'crece') kEsc = mix(0.6, 1, k);
  if (c.flota) { dx += c.flota.amp * Math.sin(t * c.flota.vel * 2 * Math.PI + c.x * 0.01); dy += 0.4 * c.flota.amp * Math.sin(t * c.flota.vel * 1.3 * 2 * Math.PI); rot += c.flota.giro * Math.sin(t * c.flota.vel * 2 * Math.PI); }
  if (conClase(c) && c.clase === 'fecha') dx += (c.desde === 'der' ? 24 : -24) * (1 - tramo(t, c.en, ENTRADA.fecha, 'ligero'));
  if (conClase(c) && c.clase === 'cifra') dy += asienta(t, c.en + ENTRADA.cifra, 2, 18, 9);
  const opac = c.opacidad * (conClase(c) ? 1 : c.entra === 'corte' || c.ventana ? k : clamp(k * 1.6)) * (1 - s);
  const fo = (c.foco ?? []).reduce((a: number, f: C) => Math.max(a, tramo(t, f.en, 0.35, 'natural') * (f.hasta === undefined ? 1 : 1 - tramo(t, f.hasta, 0.5, 'natural'))), 0);
  let nivel = 1;
  for (const a of c.apaga ?? []) nivel = mix(nivel, a.nivel, tramo(t, a.en, a.dura, 'natural'));
  const filtros: string[] = [];
  if (c.sombra && (c.tipo === 'imagen' || c.tipo === 'pila' || c.tipo === 'caja')) filtros.push('drop-shadow(4px 10px 9px rgba(0,0,0,.5))');
  if (fo > 0) filtros.push(`drop-shadow(0 0 ${14 * fo}px ${pal.ocre})`);
  // el texto apagado se sigue leyendo (§24.5): quita el color y baja el brillo hasta 0,85, nunca más (ocre 4,5:1, ROJ 4,9:1)
  const kApagaTexto = c.tipo === 'texto' ? clamp((1 - nivel) / 0.7) : 0;
  if (nivel < 1) filtros.push(c.tipo === 'texto' ? `grayscale(${(0.8 * kApagaTexto).toFixed(3)}) brightness(${(1 - 0.15 * kApagaTexto).toFixed(3)})` : `grayscale(${(1 - nivel) * 0.8}) brightness(${mix(0.45, 1, nivel)})`);
  if (c.desenfoque) filtros.push(`blur(${c.desenfoque}px)`);
  if (c.ajuste) filtros.push(`brightness(${c.ajuste.brillo}) contrast(${c.ajuste.contraste}) saturate(${c.ajuste.saturacion}) hue-rotate(${c.ajuste.tono}deg) sepia(${c.ajuste.sepia})`);
  const base: CSSProperties = {
    position: 'absolute', left: x + dx, top: y + dy, width: c.w, height: c.h,
    transform: `translate(-50%, -50%)${c.plano ? ` perspective(${c.plano.persp}px) rotateX(${c.plano.rx}deg) rotateY(${c.plano.ry}deg)` : ''} rotate(${rot}deg) scale(${esc * kEsc})`, opacity: opac,
    filter: filtros.length ? filtros.join(' ') : undefined,
  };
  const hijos = (c.hijos ?? []).map((h: C, i: number) => <Capa key={h.id ?? i} c={h} t={t} pal={pal} videoId={videoId} fps={fps} ruta={`${ruta}-${i}`} />);
  const etiqueta = c.etiqueta ? <Etiqueta e={c.etiqueta} t={t} pal={pal} /> : null;
  // `compartido/…` es la biblioteca común; `videos/<otro>/…`, el material de otro episodio; lo demás, de este video
  const src = (r: string) => (r.startsWith('compartido/') ? compartido(r.slice('compartido/'.length)) : r.startsWith('videos/') ? staticFile(r) : delVideo(videoId, r));

  // una franja con su propio mundo: los hijos no se salen de la caja (la etiqueta, sí)
  const adentro = c.recorta ? <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 'inherit' }}>{hijos}</div> : hijos;
  if (c.tipo === 'velo' || c.tipo === 'caja') {
    return <div style={{ ...base, ...(c.tipo === 'velo' ? { width: c.w > 1920 ? c.w : 1920 * 1.2, height: 1080 * 1.2 } : { height: c.h ?? 200, borderRadius: 4 }), background: colorDe(c.color, pal),
      ...(c.tipo === 'caja' && c.cuadricula ? { backgroundImage: `linear-gradient(rgba(70,110,140,.22) 2px, transparent 2px), linear-gradient(90deg, rgba(70,110,140,.22) 2px, transparent 2px)`, backgroundSize: `${c.cuadricula}px ${c.cuadricula}px`, backgroundPosition: 'center' } : {}) }}>{adentro}{etiqueta}</div>;
  }
  if (c.tipo === 'video') {
    // el clip arranca en su `en` y se repite cada `bucle` segundos (el archivo ya viene cerrado en bucle, sin salto)
    const largo = Math.max(1, Math.round(((c.bucle ?? 5) / c.ritmo) * fps));
    return (
      <div style={{ ...base, height: c.h, overflow: 'hidden' }}>
        <Sequence from={Math.round(c.en * fps)} layout="none">
          <Loop durationInFrames={largo} layout="none">
            <OffthreadVideo src={src(c.src)} muted playbackRate={c.ritmo} style={{ width: c.w, height: c.h, display: 'block', objectFit: 'cover', objectPosition: c.encuadre }} />
          </Loop>
        </Sequence>
        {adentro}
        {etiqueta}
      </div>
    );
  }
  if (c.tipo === 'pizarra') {
    return <div style={{ ...base, width: 1920, height: 1080 }}><Pizarra />{hijos}</div>;
  }
  if (c.tipo === 'imagen') {
    return (
      <div style={base}>
        {c.piso ? <div style={{ position: 'absolute', left: '8%', width: '84%', bottom: -c.w * 0.025, height: c.w * 0.07, borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 45%, transparent 72%)', filter: 'blur(4px)' }} /> : null}
        {(() => {
          const corrido = c.deriva ? t * c.deriva.vx : 0;
          // ciclo de cuadros (una mula que camina, una lancha que rema): todos montados, se ve el que toca; se detiene en `hasta`
          // con desfase, bucle y pausas mientras la cámara se mueve (§25.3, ciclo.ts)
          const cu = c.cuadros;
          const paso = cu ? pasoCiclo(t, cu, c.en) : 0;
          // una silueta que cambia de postura (§25.1): las imágenes del mismo encuadre se encadenan con un fundido corto
          const caras = c.expresiones?.length ? [{ en: -1, src: c.src as string }, ...c.expresiones] : null;
          const ultima = caras ? caras.reduce((u: number, e: { en: number }, i: number) => (t >= e.en + FUNDE_EXPRESION ? i : u), 0) : 0;
          const tes00 = cu ? (
            <div style={{ position: 'relative' }}>
              {cu.lista.map((f: string, i: number) => <div key={i} style={{ position: i ? 'absolute' : 'relative', left: 0, top: 0, opacity: i === paso ? 1 : 0 }}><Teselas src={src(f)} w={c.w} h={c.h} encuadre={c.encuadre} corrido={corrido} /></div>)}
            </div>
          ) : caras ? (
            <div style={{ position: 'relative' }}>
              {caras.map((e: { en: number; src: string }, i: number) => (i < ultima || (i > 0 && t < e.en) ? null : (
                <div key={i} style={{ position: i > ultima ? 'absolute' : 'relative', left: 0, top: 0, opacity: i > ultima ? tramo(t, e.en, FUNDE_EXPRESION, 'natural') : 1 }}>
                  <Teselas src={src(e.src)} w={c.w} h={c.h} encuadre={c.encuadre} corrido={corrido} /></div>)))}
            </div>
          ) : <Teselas src={src(c.src)} w={c.w} h={c.h} encuadre={c.encuadre} corrido={corrido} />;
          const tes0 = c.voltea ? <div style={{ transform: 'scaleX(-1)' }}>{tes00}</div> : tes00;
          const tes = c.agua?.length ? <AguaViva id={ruta} t={t} w={c.w} h={c.h ?? c.w * 9 / 16} bandas={c.agua}>{tes0}</AguaViva> : tes0;
          const cuerpo = c.ondula ? (
            <div style={{ position: 'relative' }}>
              <div style={{ visibility: 'hidden' }}>{tes}</div>
              {Array.from({ length: c.ondula.bandas }, (_, i) => {
                const a0 = (i / c.ondula.bandas) * 100, a1 = ((i + 1) / c.ondula.bandas) * 100;
                const dx = c.ondula.amp * Math.sin(2 * Math.PI * c.ondula.vel * t + i * c.ondula.fase);
                return <div key={i} style={{ position: 'absolute', inset: 0, clipPath: `inset(${a0}% 0 ${100 - a1 - 0.4}% 0)`, transform: `translateX(${dx}px)` }}>{tes}</div>;
              })}
            </div>
          ) : tes;
          const conMascara = c.mascara ? <div style={mascaraCss(c.mascara)}>{cuerpo}</div> : cuerpo;
          return c.poligono ? <div style={{ clipPath: `polygon(${c.poligono.map(([px, py]: [number, number]) => `${px}% ${py}%`).join(', ')})` }}>{conMascara}</div> : conMascara;
        })()}
        {hijos}
        {c.recreacion ? <MarcaRecreacion esquina={c.recreacion === true ? 'abajo-der' : c.recreacion} tam={Math.max(14, c.w * 0.045)} margen={c.w * 0.03} /> : null}
        {etiqueta}
      </div>
    );
  }
  if (c.tipo === 'texto') {
    const lineas: string[] = Array.isArray(c.texto) ? c.texto : [c.texto ?? ''];
    const sub = c.subraya === undefined ? -1 : tramo(t, c.subraya, 0.6, 'natural');
    const tac = c.tacha === undefined ? -1 : tramo(t, c.tacha, 0.55, 'tenso');
    // el rojo del corrector sobre el respaldo oscuro no llega a 3:1; ahí va un rojo más claro, el mismo tono (auditoría de color del Ep. 2, 2026-12-08)
    const color = c.respaldo && (c.color === 'rojo' || c.color === pal.rojo) ? ROJO_SOBRE_OSCURO : colorDe(c.color, pal);
    // énfasis (§24.5): la palabra lleva el color y el resto va en papel; apagado, la palabra vuelve a papel
    const enfasis: string | undefined = c.enfasis;
    const colorEnfasis = kApagaTexto > 0 ? `color-mix(in srgb, ${color} ${(100 * (1 - kApagaTexto)).toFixed(1)}%, ${pal.papel})` : color;
    const imprenta = c.fuente === 'imprenta' || c.fuente === 'imprentaItalica';
    // el texto de una línea, con sus cifras alineadas (§24.2) y su énfasis
    const escribe = (l: string): React.ReactNode => {
      const trozo = (x: string, estilo?: CSSProperties, k = 0) => (imprenta ? <span key={k} style={estilo}><ConCifras texto={x} estilo={estilo?.color ? { color: estilo.color } : undefined} /></span> : <span key={k} style={estilo}>{x}</span>);
      if (!enfasis || !l.includes(enfasis)) return trozo(l);
      const i = l.indexOf(enfasis);
      return [trozo(l.slice(0, i), undefined, 0), trozo(enfasis, { color: colorEnfasis }, 1), trozo(l.slice(i + enfasis.length), undefined, 2)];
    };
    // la entrada por clase (§24.4): qué parte de cada renglón está y cuánto
    const clase = conClase(c) ? c.clase : undefined;
    const parte = (l: string, i: number): React.ReactNode => {
      if (clase === 'fecha') return <span style={{ opacity: tramo(t, c.en, ENTRADA.fecha, 'ligero') }}>{escribe(l)}</span>;
      if (clase === 'fuente') return <span style={{ opacity: tramo(t, c.en, ENTRADA.fuente, 'natural') }}>{escribe(l)}</span>;
      if (clase === 'cifra') return <span style={{ opacity: tramo(t, c.en, ENTRADA.cifra, 'natural') }}>{escribe(l)}</span>;
      if (clase === 'cita') {
        const kr = tramo(t, c.en + 0.15 + i * ENTRADA.citaRenglon, 0.4, 'solemne');
        if (i === 0 && l.startsWith('«')) {
          return <><span style={{ opacity: tramo(t, c.en, 0.3, 'solemne') }}>{escribe('«')}</span><span style={{ opacity: kr }}>{escribe(l.slice(1))}</span></>;
        }
        return <span style={{ opacity: kr }}>{escribe(l)}</span>;
      }
      if (clase === 'concepto' && l.includes(' = ')) {
        const j = l.indexOf(' = ');
        const kd = tramo(t, c.en + 0.3, 0.32, 'natural');
        return <><span style={{ opacity: tramo(t, c.en, 0.3, 'natural') }}>{escribe(l.slice(0, j))}</span>
          <span style={{ display: 'inline-block', whiteSpace: 'pre', opacity: kd, transform: `translateX(${(24 * (1 - kd)).toFixed(2)}px)` }}>{escribe(l.slice(j))}</span></>;
      }
      if (clase === 'concepto') return <span style={{ opacity: tramo(t, c.en + (i > 0 ? 0.3 : 0), 0.32, 'natural') }}>{escribe(l)}</span>;
      return escribe(l);
    };
    return (
      <div style={{ ...base, width: c.w, textAlign: c.alinea === 'izquierda' ? 'left' : c.alinea === 'derecha' ? 'right' : 'center',
        fontFamily: fuente[c.fuente as keyof typeof fuente], fontSize: c.size, lineHeight: 1.15, color: enfasis ? pal.papel : color, fontWeight: c.negrita ? 700 : c.fuente === 'mono' ? 600 : 400,
        letterSpacing: c.fuente === 'mono' || c.fuente === 'maquina' ? '0.06em' : undefined, fontVariantNumeric: c.fuente === 'titulo' ? 'lining-nums' : undefined,
        ...(c.halo ? { WebkitTextStroke: `${Math.max(4, c.size * 0.16)}px ${c.halo}`, paintOrder: 'stroke fill', textShadow: `0 0 10px ${c.halo}, 0 0 20px ${c.halo}` } : {}),
        ...(c.respaldo ? { background: `rgba(20,16,12,${c.respaldoAlfa ?? 0.78})`, padding: '10px 18px 12px', boxShadow: '0 6px 18px rgba(0,0,0,.35)' } : {}),
        ...(c.ref ? { paddingBottom: (c.respaldo ? 12 : 0) + (c.refTam ?? c.size * 0.5) * 1.1 * (Array.isArray(c.ref) ? c.ref.length : 1) } : {}) }}>
        {/* la referencia al libro (§24.8): chica, en la esquina de abajo a la derecha; no es un renglón del texto */}
        {c.ref ? <div style={{ position: 'absolute', right: c.respaldo ? 18 : 0, bottom: c.respaldo ? 8 : 0, fontFamily: fuente.mono, fontWeight: 600, fontSize: c.refTam ?? c.size * 0.5,
          lineHeight: 1.1, letterSpacing: '0.04em', color: c.respaldo ? REF_CARTELA : color, opacity: c.respaldo ? 1 : 0.85, whiteSpace: 'nowrap', textAlign: 'right' }}>
          {(Array.isArray(c.ref) ? c.ref : [c.ref]).map((l: string, i: number) => <div key={i}>{l}</div>)}</div> : null}
        {lineas.map((l, i) => (
          <div key={i}>
            {sub >= 0 ? <TrazoRojo k={sub} color={pal.rojo} tipo="subrayar" grosor={5} semilla={`${ruta}-s${i}`}>{parte(l, i)}</TrazoRojo>
              : tac >= 0 ? <TrazoRojo k={tac} color={pal.rojo} tipo="tachar" grosor={6} semilla={`${ruta}-t${i}`}>{parte(l, i)}</TrazoRojo> : parte(l, i)}
          </div>
        ))}
        {hijos}
      </div>
    );
  }
  if (c.tipo === 'tiza') {
    const lineas: string[] = Array.isArray(c.texto) ? c.texto : [c.texto ?? ''];
    const w = c.w, h = (c.h ?? c.size * 1.35 * lineas.length + c.size * 0.6);
    const total = lineas.reduce((a, l) => a + l.length, 0) || 1;
    const durEsc = Math.max(0.6, total / 16); // la tiza se escribe a unas 16 letras por segundo
    let hecho = 0;
    return (
      <div style={{ ...base, opacity: (1 - s) * c.opacidad, width: w, height: h }}>
        <svg width={w} height={h} style={{ overflow: 'visible' }}>
          {lineas.map((l, i) => {
            const k0 = hecho / total, k1 = (hecho + l.length) / total;
            hecho += l.length;
            const kk = clamp((tramo(t, c.en, durEsc, 'natural') - k0) / Math.max(0.0001, k1 - k0));
            const xx = c.alinea === 'centro' ? w / 2 : c.alinea === 'derecha' ? w : 0;
            return <TextoTiza key={i} id={`${ruta}-l${i}`} texto={l} x={xx} y={c.size * (1.05 + 1.35 * i)} k={kk} size={c.size} anchor={c.alinea === 'centro' ? 'middle' : 'start'}
              color={colorDe(c.color === 'tinta' ? 'tiza' : c.color, pal)} fontFamily={fuente[c.fuente as keyof typeof fuente]} brillo={fo} ancho={0.68} />;
          })}
        </svg>
        {hijos}
      </div>
    );
  }
  if (c.tipo === 'pila') {
    let n = c.n as number;
    let frac = 1;
    for (const p of c.pasos ?? []) {
      const kk = tramo(t, p.en, p.dura, 'natural');
      if (kk <= 0) break;
      const val = mix(n, p.n, kk);
      n = Math.floor(val + 1e-6);
      frac = val - n;
      if (kk >= 1) { n = p.n; frac = 1; }
    }
    const cuantos = Math.max(0, n + (frac < 1 && frac > 0 ? 1 : 0));
    return (
      <div style={{ ...base, width: c.w }}>
        {Array.from({ length: cuantos }, (_, i) => {
          const ultimo = i === cuantos - 1 && frac < 1 && frac > 0;
          return <Img key={i} src={src(c.src)} style={{ position: i === 0 ? 'relative' : 'absolute', left: c.dx * i + (i % 2 ? 3 : -2), top: c.dy * i - (ultimo ? 40 * (1 - frac) : 0),
            width: c.w, display: 'block', opacity: ultimo ? frac : 1, transform: `rotate(${((i * 37) % 7) - 3}deg)` }} />;
        })}
        {hijos}
      </div>
    );
  }
  if (c.tipo === 'barra') {
    const lleno = (c.valor ?? 0) * tramo(t, c.llena ?? c.en + 0.5, 1.6, 'natural');
    return (
      <div style={{ ...base, width: c.w, height: c.h ?? 60, background: colorDe(c.fondo ?? '#3b3027', pal), border: `2px solid ${colorDe('papel', pal)}55` }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${lleno}%`, background: colorDe(c.color === 'tinta' ? 'rojo' : c.color, pal) }} />
        {hijos}
      </div>
    );
  }
  if (c.tipo === 'flecha') {
    const pts: [number, number][] = c.puntos ?? [];
    if (pts.length < 2) return null;
    const d = pts.length === 2 ? `M${pts[0][0]} ${pts[0][1]} L${pts[1][0]} ${pts[1][1]}`
      : `M${pts[0][0]} ${pts[0][1]} Q${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]}`;
    const dib = tramo(t, c.en, c.dura, c.peso);
    const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]];
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const col = colorDe(c.color === 'tinta' ? 'ocre' : c.color, pal);
    return (
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: (1 - s) * c.opacidad }}>
        <path d={d} fill="none" stroke={col} strokeWidth={c.grosor} pathLength={1} strokeDasharray={c.punteada ? '0.02 0.015' : '1'} strokeDashoffset={c.punteada ? 0 : 1 - dib}
          style={c.punteada ? { clipPath: `inset(0 ${100 - dib * 100}% 0 0)` } : undefined} strokeLinecap="round" />
        {c.punta && dib > 0.95 ? (
          <path d={`M${b[0] - 22 * Math.cos(ang - 0.45)} ${b[1] - 22 * Math.sin(ang - 0.45)} L${b[0]} ${b[1]} L${b[0] - 22 * Math.cos(ang + 0.45)} ${b[1] - 22 * Math.sin(ang + 0.45)}`}
            fill="none" stroke={col} strokeWidth={c.grosor} strokeLinecap="round" strokeLinejoin="round" />
        ) : null}
      </svg>
    );
  }
  if (c.tipo === 'engranaje') {
    const fin = c.traba ?? Infinity;
    const tg = Math.min(t, fin);
    const ang = (tg - c.en) * 40 + (t >= fin ? asienta(t, fin, 4, 14, 6) : 0);
    return (
      <svg width={c.radio * 2.6} height={c.radio * 2.6} style={{ ...base, width: c.radio * 2.6, height: c.radio * 2.6, overflow: 'visible' }}>
        <Engranaje paleta={pal} id={ruta} x={c.radio * 1.3} y={c.radio * 1.3} radio={c.radio} dientes={c.dientes} angulo={ang} />
      </svg>
    );
  }
  if (c.tipo === 'aves') {
    return <div style={{ ...base, width: c.w, height: c.h ?? 300, filter: undefined }}><Aves c={c} t={t} color={colorDe(c.color === 'tinta' ? '#3a3026' : c.color, pal)} /></div>;
  }
  if (c.tipo === 'particulas') {
    return <div style={{ ...base, width: c.w, height: c.h ?? 200, filter: undefined }}><Particulas c={c} t={t} color={colorDe(c.color === 'tinta' ? 'papel' : c.color, pal)} /></div>;
  }
  // ── fondos vivos y cifras hechas cantidad (§20): la caja w × h con centro en (x, y); sin sombra ni filtro propios ──
  const vivo: CSSProperties = { ...base, width: c.w, height: c.h ?? c.w, filter: c.desenfoque ? `blur(${c.desenfoque}px)` : undefined };
  const d = c.datos ?? {};
  const H = c.h ?? c.w;
  if (c.tipo === 'nubes') return <div style={vivo}><Nubes t={t} w={c.w} h={H} n={c.n > 1 ? c.n : 7} vx={c.vel === 40 ? 9 : c.vel} semilla={c.semilla} sombra={d.sombra} color={c.color === 'tinta' ? undefined : colorDe(c.color, pal)} opacidad={1} /></div>;
  if (c.tipo === 'fuego') return <div style={vivo}><Fuego t={t} w={c.w} h={H} semilla={c.semilla} color={c.color === 'tinta' ? undefined : colorDe(c.color, pal)} fuerza={d.fuerza ?? 1} chispas={d.chispas ?? 0} /></div>;
  if (c.tipo === 'viento') return <div style={vivo}><Viento t={t} w={c.w} h={H} n={c.n > 1 ? c.n : 40} vel={c.vel === 40 ? 260 : c.vel} semilla={c.semilla} briznas={d.briznas ?? 8} color={c.color === 'tinta' ? undefined : colorDe(c.color, pal)} opacidad={1} /></div>;
  if (c.tipo === 'caida') return <div style={vivo}><Caida t={t} w={c.w} h={H} n={c.n > 1 ? c.n : 14} semilla={c.semilla} hilos={d.hilos ?? 3} rachas={d.rachas ?? []} color={c.color === 'tinta' ? undefined : colorDe(c.color, pal)} /></div>;
  if (c.tipo === 'reflejo') return <div style={vivo}><Reflejo t={t} w={c.w} h={H} n={c.n > 1 ? c.n : 16} semilla={c.semilla} color={c.color === 'tinta' ? undefined : colorDe(c.color, pal)} opacidad={1} /></div>;
  if (c.tipo === 'monedas') return <div style={{ ...vivo, opacity: c.opacidad * (1 - s) }}><LluviaMonedas t={t} en={c.en} w={c.w} h={H} de={d.de ?? [0, 0]} a={d.a ?? [c.w / 2, H / 2]} n={c.n > 1 ? c.n : 60} dura={c.dura === 0.6 ? 3 : c.dura}
    vuelo={d.vuelo} tam={c.size === 40 ? 34 : c.size} abre={d.abre} semilla={c.semilla} plata={d.plata} monton={d.monton ?? true} /></div>;
  if (c.tipo === 'muro') return <div style={{ ...vivo, height: undefined, opacity: c.opacidad * (1 - s), transform: `translate(-50%, -100%)` }}><Muro t={t} en={c.en} dura={c.dura === 0.6 ? 3 : c.dura} w={c.w} src={src(c.src)} cols={d.cols ?? 12} filas={d.filas ?? 8}
    aspecto={d.aspecto} aleja={d.aleja} semilla={c.semilla} /></div>;
  if (c.tipo === 'equis') return <div style={{ ...vivo, opacity: c.opacidad }}><Equis t={t} en={c.en} w={c.w} h={H} quita={d.quita} semilla={c.semilla} color={c.color === 'tinta' ? undefined : colorDe(c.color, pal)} /></div>;
  if (c.tipo === 'animal') return <div style={{ position: 'absolute', left: 0, top: 0, opacity: c.opacidad }}><MascotaCiclo m={d} t={t} fps={fps} /></div>;
  if (c.tipo === 'mapa') return <div style={vivo}><MapaPapel w={c.w} h={H} t={t} encuadre={d.encuadre} lugares={d.lugares ?? []} titulo={d.titulo} mar={d.mar} tierra={d.tierra} apaga={d.apaga} src={c.src} />{hijos}</div>;
  if (c.tipo === 'luz') {
    // una luz que respira: suma de senos lentos, sin azar por cuadro
    const resp = 0.82 + 0.1 * Math.sin(t * 1.7 + c.x * 0.013) + 0.08 * Math.sin(t * 4.3 + c.y * 0.021);
    const col = colorDe(c.color === 'tinta' ? '#ffd98a' : c.color, pal);
    return <div style={{ ...base, width: c.w, height: c.h ?? c.w, borderRadius: '50%', opacity: opac * resp, filter: undefined,
      background: `radial-gradient(circle, ${col} 0%, ${col}66 30%, transparent 70%)`, mixBlendMode: 'screen' }} />;
  }
  if (c.tipo === 'regla') {
    const [a0, a1] = c.anios ?? [0, 1];
    const W = c.w, H = c.h ?? 160, y0 = H / 2;
    const xa = (an: number) => ((an - a0) / (a1 - a0)) * W;
    const dib = tramo(t, c.en, c.dura, 'pesado');
    const papel = colorDe('papel', pal), ocre = colorDe('ocre', pal);
    const dec = [] as number[];
    for (let an = Math.ceil(a0 / 10) * 10; an <= a1; an += 10) dec.push(an);
    return (
      <div style={{ ...base, width: W, height: H }}>
        <svg width={W} height={H} style={{ overflow: 'visible', display: 'block' }}>
          <line x1={0} y1={y0} x2={W * dib} y2={y0} stroke={papel} strokeOpacity={0.75} strokeWidth={2.5} strokeLinecap="round" />
          {dec.map((an) => {
            const x = xa(an), vis = clamp((dib * W - x) / 40 + 1);
            const mayor = an % 50 === 0;
            return vis > 0 ? <line key={an} x1={x} y1={y0 - (mayor ? 9 : 4)} x2={x} y2={y0 + (mayor ? 9 : 4)} stroke={papel} strokeOpacity={0.6 * vis} strokeWidth={mayor ? 2 : 1.2} /> : null;
          })}
          {dib > 0.98 ? <path d={`M${W - 2} ${y0 - 7} L${W + 8} ${y0} L${W - 2} ${y0 + 7}`} fill="none" stroke={papel} strokeOpacity={0.75} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" /> : null}
        </svg>
        {(c.marcas ?? []).map((m: C, i: number) => {
          const x = xa(m.anio);
          const en = m.en ?? c.en + c.dura * ((m.anio - a0) / (a1 - a0));
          const k = tramo(t, en, 0.4, 'natural');
          if (k <= 0) return null;
          const arriba = m.arriba !== false;
          return (
            <div key={i} style={{ position: 'absolute', left: x, top: y0, opacity: k }}>
              <div style={{ position: 'absolute', left: -7, top: -7, width: 14, height: 14, borderRadius: '50%', background: ocre, boxShadow: `0 0 0 4px rgba(194,168,120,.25)`, transform: `scale(${0.6 + 0.4 * k})` }} />
              <div style={{ position: 'absolute', left: 0, transform: 'translateX(-50%)', ...(arriba ? { bottom: 18 } : { top: 18 }), textAlign: 'center', whiteSpace: 'nowrap' }}>
                {arriba && m.texto ? <div style={{ fontFamily: fuente.imprenta, fontSize: 30, color: papel, letterSpacing: '0.04em' }}>{m.texto}</div> : null}
                <div style={{ fontFamily: fuente.mono, fontSize: 24, color: ANIO_REGLA, letterSpacing: '0.12em' }}>{m.anio}</div>
                {!arriba && m.texto ? <div style={{ fontFamily: fuente.imprenta, fontSize: 30, color: papel, letterSpacing: '0.04em' }}>{m.texto}</div> : null}
              </div>
            </div>
          );
        })}
        {hijos}
      </div>
    );
  }
  if (c.tipo === 'dispersion') {
    const W = c.w, H = c.h ?? 400, r = azar(c.semilla);
    const tinta = colorDe('tinta', pal);
    const pts = Array.from({ length: c.n }, () => { const u = r.rango(0.06, 0.94); return { u, v: clamp(0.12 + c.pendiente * u + r.rango(-c.ruido, c.ruido), 0.04, 0.96) }; });
    const X = (u: number) => u * W, Y = (v: number) => H - v * H;
    const kr = c.recta === undefined ? 0 : tramo(t, c.recta, 1.4, 'pesado');
    const kres = c.residuos === undefined ? 0 : tramo(t, c.residuos, 0.8, 'natural');
    const linea = (u: number) => 0.12 + c.pendiente * u;
    return (
      <div style={{ ...base, width: W, height: H }}>
        <svg width={W} height={H} style={{ overflow: 'visible', display: 'block' }}>
          <line x1={0} y1={H} x2={W + (c.ejes ? 10 : 0)} y2={H} stroke={tinta} strokeOpacity={c.ejes ? 0.85 : 0.55} strokeWidth={c.ejes ? 3 : 2} />
          <line x1={0} y1={H} x2={0} y2={c.ejes ? -10 : 0} stroke={tinta} strokeOpacity={c.ejes ? 0.85 : 0.55} strokeWidth={c.ejes ? 3 : 2} />
          {c.ejes ? (
            <g fill={tinta} stroke="none" style={{ fontFamily: fuente.mono, fontSize: 24, letterSpacing: '0.06em' }}>
              {/* flechas al final de cada eje y marcas parejas: se lee qué se mide en cada dirección */}
              <path d={`M ${W + 18} ${H} l -16 -8 v 16 z`} />
              <path d={`M 0 -18 l -8 16 h 16 z`} />
              {Array.from({ length: c.ejes.marcas }, (_, i) => (i + 1) / (c.ejes!.marcas + 1)).map((f: number, i: number) => (
                <g key={`m${i}`}>
                  <line x1={f * W} y1={H} x2={f * W} y2={H + 10} stroke={tinta} strokeOpacity={0.55} strokeWidth={2} />
                  <line x1={0} y1={H - f * H} x2={-10} y2={H - f * H} stroke={tinta} strokeOpacity={0.55} strokeWidth={2} />
                </g>
              ))}
              <text x={W} y={H + 46} textAnchor="end">{c.ejes.x}</text>
              <text x={0} y={-34} textAnchor="start">{c.ejes.y}</text>
            </g>
          ) : null}
          {kres > 0 ? pts.map((p, i) => <line key={`r${i}`} x1={X(p.u)} y1={Y(p.v)} x2={X(p.u)} y2={Y(linea(p.u))} stroke={colorDe('ocre', pal)} strokeWidth={2} strokeDasharray="5 5" opacity={kres} />) : null}
          {pts.map((p, i) => {
            const k = tramo(t, c.en + (i / c.n) * c.dura, 0.35, 'tenso');
            return k > 0 ? <circle key={i} cx={X(p.u)} cy={Y(p.v) - (1 - k) * 30} r={7} fill={tinta} opacity={clamp(k * 2)} /> : null;
          })}
          {kr > 0 ? <line x1={X(0.02)} y1={Y(linea(0.02))} x2={X(0.02 + 0.96 * kr)} y2={Y(linea(0.02 + 0.96 * kr))} stroke={pal.rojo} strokeWidth={5} strokeLinecap="round" /> : null}
        </svg>
        {hijos}
      </div>
    );
  }
  if (c.tipo === 'siluetas') {
    const n = c.n as number;
    const h = c.h ?? 120;
    return (
      <div style={{ ...base, width: c.w, height: h, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        {Array.from({ length: n }, (_, i) => (
          <div key={i} style={{ width: h * 0.4, height: h * (0.9 + 0.1 * (((i * 53) % 5) / 4)), opacity: clamp(tramo(t, c.en + i * 0.04, 0.4, 'natural') * 1.5) }}>
            <Silueta color={colorDe(c.color === 'tinta' ? '#5b4a3a' : c.color, pal)} />
          </div>
        ))}
        {hijos}
      </div>
    );
  }
  return null;
};

/**
 * La cámara para una capa según su profundidad z (modelo de cámara estenopeica con la mesa en z = 0). La escala de la
 * cámara es un acercamiento (dolly): una capa crece (1 − z) / (1/ce − z), así que a ce = 1 todo se ve como se compuso y
 * al entrar lo cercano crece más que lo lejano. En un paneo, una capa se corre 1/(1 − z) veces lo que se corre la mesa,
 * medido desde el centro de su lugar (cada lugar está a 2000 px): al llegar a un lugar, todo queda alineado.
 */
const camaraDe = (c: C, cx: number, cy: number, ce: number): string => {
  const z = Math.min(c.z ?? 0, 1 / ce - 0.08);
  const sc = (1 - z) / (1 / ce - z);
  const pf = 1 / (1 - z);
  const lx = 960 + 2000 * Math.round(((c.lugarX ?? c.x ?? 960) - 960) / 2000), ly = 540;
  const ax = 960 - lx * sc + (lx - cx) * sc * pf;
  const ay = 540 - ly * sc + (ly - cy) * sc * pf;
  return `translate(${ax}px, ${ay}px) scale(${sc})`;
};

/** El riel de cuadro de la serie sobre la mesa (esquema.ts, `riel`): baja desde el borde de arriba, sube cuando se va. */
const RielDeCuadro: React.FC<{ r: NonNullable<P['riel']>; t: number }> = ({ r, t }) => {
  const kMem = (en: number, sale?: number) => (en < 0 ? 1 : tramo(t, en, 0.45, 'natural')) * (sale === undefined ? 1 : 1 - tramo(t, sale, 0.45, 'natural'));
  const oculto = r.oculto.reduce((m, [a, b]) => Math.max(m, tramo(t, a, 0.5, 'natural') * (1 - tramo(t, b, 0.6, 'pesado'))), 0);
  const k = kMem(r.en, r.sale) * (1 - oculto);
  if (k <= 0.001) return null;
  let cursor = r.cursor.ano;
  for (const m of r.cursor.mueve) cursor = mix(cursor, m.ano, tramo(t, m.en, m.dura, m.peso));
  const memoria = {
    marcas: r.memoria.marcas.map((m) => ({ ano: m.ano, texto: m.texto, k: kMem(m.en, m.sale) })),
    cuentas: r.memoria.cuentas.map((c) => ({ de: c.de, a: c.a, texto: c.texto, k: kMem(c.en, c.sale) })),
  };
  const abajo = r.abajo.map((a) => ({ ano: a.ano, texto: a.texto, iconos: a.iconos, fila: a.fila, ancla: a.ancla, k: kMem(a.en, a.sale) })).filter((a) => a.k > 0);
  const rotulo = r.rotulos.find((x) => t >= x.desde && t < x.hasta)?.texto;
  const tenue = 1 - 0.25 * encendido(t, r.tenue);
  return (
    <AbsoluteFill style={{ opacity: tenue, pointerEvents: 'none' }}>
      <RielCuadro linea={r.linea} arriba cursor={cursor} k={k} rotulo={rotulo} memoria={memoria} abajo={abajo} />
    </AbsoluteFill>
  );
};

/** Dónde mira la cámara en el segundo t (centro del mundo y escala). */
const camaraEn = (props: P, t: number) => {
  let cx = props.inicio.x, cy = props.inicio.y, ce = props.inicio.escala;
  for (const m of props.camara) {
    const k = tramo(t, m.en, m.dura, m.peso);
    cx = mix(cx, m.x, k); cy = mix(cy, m.y, k); ce = m.log ? Math.exp(mix(Math.log(ce), Math.log(m.escala), k)) : mix(ce, m.escala, k);
  }
  return { cx, cy, ce };
};

/** El mundo de la mesa visto por la cámara. Lee su propio cuadro, para que el obturador pueda pedirle instantes intermedios. */
const Mundo: React.FC<{ props: P; video: EscenaProps<P>['video']; opaco?: boolean }> = ({ props, video, opaco }) => {
  const fps = video.fps;
  const t = useCurrentFrame() / fps;
  const pal = video.paleta;
  const { cx, cy, ce } = camaraEn(props, t);
  const mundo = [...props.capas.filter((c: C) => !c.fija && c.id === 'fondo'), ...props.capas.filter((c: C) => !c.fija && c.id !== 'fondo')];
  const g = props.grado;
  // el giro: la velocidad del paneo en pantalla (px por cuadro, con signo) inclina el mundo hacia donde va la cámara
  let giro = '';
  if (props.giro) {
    const b = camaraEn(props, t + 0.5 / fps), a = camaraEn(props, t - 0.5 / fps);
    const v = (b.cx - a.cx) * ce;
    const th = props.giro.max * Math.tanh(v / props.giro.v0);
    if (Math.abs(th) > 0.01) {
      const s = Math.sin((Math.abs(th) * Math.PI) / 180);
      const tapa = 1 + 1.15 * s * (960 / props.giro.persp) + 0.6 * s * s;
      giro = `perspective(${props.giro.persp}px) rotateY(${-th}deg) scale(${tapa})`;
    }
  }
  return (
    // opaco solo con el obturador: cada submuestra se suma a 1/n y tiene que tapar todo el cuadro
    <AbsoluteFill style={{ backgroundColor: opaco ? colorDe(props.fondo, pal) : undefined, filter: `contrast(${g.contraste}) saturate(${g.saturacion}) brightness(${g.brillo})`, transform: giro || undefined }}>
        {mundo.map((c: C, i: number) => {
          // un lugar que la cámara no ve no se dibuja (el corcho tiene decenas de piezas): mismo resultado, menos trabajo
          const lugar = 960 + 2000 * Math.round(((c.lugarX ?? c.x ?? 960) - 960) / 2000);
          // (y una capa sin profundidad que se sale de su lugar, como la piscina extendida de s02, se mide por sus bordes)
          if (!c.mueve && (c.w ?? 0) < 3000 && Math.abs(lugar - cx) > 1000 + 960 / Math.min(ce, 1 / ((1 - Math.min(c.z ?? 0, 0)) || 1)) + 200
            && (c.z || Math.abs((c.x ?? 960) - cx) > (c.w ?? 0) / 2 + 960 / ce + 200)) return null;
          const capa = (
            <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: camaraDe(c, cx, cy, ce) }}>
              <Capa c={c} t={t} pal={pal} videoId={video.id} fps={fps} ruta={`m${i}`} />
            </div>
          );
          if (!c.z) return <Fragment key={c.id ?? i}>{capa}</Fragment>;
          // una capa con profundidad se recorta a los bordes de su lugar: en el paneo, lo lejano no asoma en el lugar vecino
          const lx = 960 + 2000 * Math.round(((c.lugarX ?? c.x ?? 960) - 960) / 2000);
          const x0 = 960 + (lx - 1000 - cx) * ce, x1 = x0 + 2000 * ce;
          return <AbsoluteFill key={c.id ?? i} style={{ clipPath: `inset(0 ${Math.max(0, 1920 - x1)}px 0 ${Math.max(0, x0)}px)` }}>{capa}</AbsoluteFill>;
        })}
    </AbsoluteFill>
  );
};

/** La mesa de capas (ver esquema.ts). */
export const Mesa: React.FC<EscenaProps<P>> = ({ props, video }) => {
  const fps = video.fps;
  const t = useCurrentFrame() / fps;
  const pal = video.paleta;
  const fijas = props.capas.filter((c: C) => c.fija);
  // el obturador: cuánto recorre la mesa en pantalla de este cuadro al siguiente (el paneo se mide a la escala de la cámara)
  let mundo = <Mundo props={props} video={video} />;
  const ob = props.obturador;
  if (ob) {
    const a = camaraEn(props, t), b = camaraEn(props, t + 1 / fps);
    const recorre = Math.hypot((b.cx - a.cx) * a.ce, (b.cy - a.cy) * a.ce) + 960 * Math.abs(Math.log(b.ce / a.ce));
    if (recorre > ob.umbral) {
      const muestras = Math.min(ob.max, Math.max(2, Math.ceil((recorre * ob.angulo) / 360 / ob.paso)));
      mundo = <CameraMotionBlur shutterAngle={ob.angulo} samples={muestras}><Mundo props={props} video={video} opaco /></CameraMotionBlur>;
    }
  }
  return (
    <AbsoluteFill style={{ backgroundColor: colorDe(props.fondo, pal), overflow: 'hidden' }}>
      {mundo}
      {/* el baño de color y las sombras levantadas: una sola luz para todas las fuentes */}
      <AbsoluteFill style={{ background: pal.ocre, mixBlendMode: 'soft-light', opacity: props.grado.calidez, pointerEvents: 'none' }} />
      <AbsoluteFill style={{ background: '#2a2018', mixBlendMode: 'lighten', opacity: props.grado.negros, pointerEvents: 'none' }} />
      {fijas.map((c: C, i: number) => <Capa key={c.id ?? `f${i}`} c={c} t={t} pal={pal} videoId={video.id} fps={fps} ruta={`f${i}`} />)}
      {props.riel ? <RielDeCuadro r={props.riel} t={t} /> : null}
      {props.sfx.map((s, i) => <Sfx key={i} nombre={s.nombre} en={s.en} fps={fps} volumen={s.volumen} dura={s.dura} />)}
    </AbsoluteFill>
  );
};
