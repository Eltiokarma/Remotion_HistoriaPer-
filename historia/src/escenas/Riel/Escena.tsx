import type { ReactNode } from 'react';
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import type { z } from 'zod';
import { Sfx } from '../../components/audio/Sfx';
import { Acta, SelloCae } from '../../components/expediente/Acta';
import { BANDOS, MarcoBando } from '../../components/expediente/Bandos';
import { camara3D, Capa, enVista, LuzTablero, Mundo3D, vaYVuelve, vistaDe, type Camara } from '../../components/expediente/Camara3D';
import { Hilo, Pieza, TINTA } from '../../components/expediente/Corcho';
import { CorchoSinFin } from '../../components/expediente/CorchoSinFin';
import { DibujoMascota, estadoMascota } from '../../components/expediente/Mascota';
import { Equis } from '../../components/expediente/Vivo';
import { Flecha } from '../../components/expediente/Flecha';
import { encendido, enFoco } from '../../components/expediente/Foco';
import { FotoExpediente } from '../../components/expediente/Foto';
import { anoDe, anoDeX, RielCuadro, RielMundo, type EstadoHito } from '../../components/expediente/Linea';
import { Exageracion, Recorte } from '../../components/expediente/Recorte';
import { PrimerPlano, Sorpresa } from '../../components/expediente/Sorpresa';
import { sombraCaja, sombraSilueta } from '../../components/expediente/sombras';
import { CarpetaQueCruza, CruzaYTapa } from '../../components/expediente/Transiciones';
import { FueraDeMarco, salida, Utileria } from '../../components/expediente/Utileria';
import { clamp, mix, tramo } from '../../direction/anim';
import type { EscenaProps } from '../../esquema';
import { enCajaBaja, esCita, espaciado, frase, fuente } from '../../estilo/fuentes';
import { ConCifras } from '../../components/texto/Cifras';
import { Mesa } from '../Mesa/Escena';
import { FUNDE_EXPRESION, avanceCiclo, pasoCiclo } from '../Mesa/ciclo';
import type { esquema } from './esquema';

type P = z.infer<typeof esquema>;
type Pz = P['piezas'][number];

const PAPEL = '#f1eadb';
/** La letra chica sobre papel (fuentes, `sub`): ocre más oscuro que el de antes (`#6b5332`, 6,0:1) para que se lea en el cuadro (§24.2: 8,8:1). */
const OCRE_OSCURO = '#4f3c22';
/** Nivel 3 (§22.5, §24.2): nada con texto baja de 26 px del mundo; la letra chica va en Plex Mono SemiBold. */
const NIVEL3 = 26;
const subDe = (tam: number, k: number) => Math.max(NIVEL3, tam * k);
/**
 * La referencia al libro (§24.8; decisión de Gerson del 3 dic de 2026): en la esquina inferior derecha de su caja, a la mitad
 * de la letra del cuerpo (nunca bajo 13 px del mundo) y en el ocre de las etiquetas del acta (6,0:1; 4,7:1 atenuada). Los
 * números son los de `REF` en scripts/riel_compone.py.
 */
const REF = { k: 0.5, min: 13, color: '#6b5332', renglon: 1.1 };
/** El `tam` que da la letra de la referencia de una pieza: con `refTam` propio (nota que condiciona una cifra), el doble de él. */
const tamRef = (p: { tam: number; refTam?: number }) => (p.refTam ? p.refTam * 2 : p.tam);
const refTam = (tam: number) => Math.round(Math.max(REF.min, REF.k * tam) * 10) / 10;
const renglonesRef = (r?: string | string[]) => (r === undefined ? 0 : Array.isArray(r) ? r.length : 1);
const Referencia: React.FC<{ texto: string | string[]; tam: number; derecha: number; abajo: number }> = ({ texto, tam, derecha, abajo }) => (
  <div style={{ position: 'absolute', right: derecha, bottom: abajo, fontFamily: fuente.mono, fontWeight: 600, fontSize: refTam(tam), lineHeight: REF.renglon, color: REF.color, letterSpacing: espaciado.mono, whiteSpace: 'nowrap', textAlign: 'right' }}>
    {(Array.isArray(texto) ? texto : [texto]).map((l, i) => <div key={i}>{l}</div>)}
  </div>
);
/** Una referencia más ancha que el cuerpo ensancha la caja (lo mismo mide `caja_pieza`): copia invisible, de alto cero. */
const AnchoRef: React.FC<{ texto: string | string[]; tam: number }> = ({ texto, tam }) => (
  <div aria-hidden style={{ height: 0, overflow: 'hidden', visibility: 'hidden', fontFamily: fuente.mono, fontWeight: 600, fontSize: refTam(tam), letterSpacing: espaciado.mono, whiteSpace: 'nowrap' }}>
    {(Array.isArray(texto) ? texto : [texto]).map((l, i) => <div key={i}>{l}</div>)}
  </div>
);
/**
 * La letra del texto de una tira (riel_compone.letra_tira): a máquina, en mayúsculas o en caja baja; la cita en caja baja va en
 * EB Garamond cursiva, al cuerpo de frase (bloque 4 de la auditoría tipográfica: `tam` ≥ 28 a 42, 26 a 38).
 */
const letraTira = (p: { tam: number; texto?: string | string[] }): React.CSSProperties => (enCajaBaja(p.texto) && esCita(p.texto)
  ? { fontFamily: fuente.libro, fontStyle: 'italic', fontSize: p.tam >= 28 ? frase.dato : frase.nota, lineHeight: 1.18 }
  : { fontFamily: fuente.maquina, fontSize: p.tam, lineHeight: 1.14, letterSpacing: espaciado.maquina });
/** Marco de papel de una ventana (px del mundo): lados y arriba, y abajo (donde va el pie). El constructor usa los mismos. */
export const MARCO_VENTANA = { lado: 14, pie: 46 };
const lineas = (x?: string | string[]): string[] => (x === undefined ? [] : Array.isArray(x) ? x : [x]);
const altoFoto = (ancho: number, aspecto = 0.8) => (ancho * 0.88) / aspecto + ancho * 0.26;
/** Alto de la franja que una ficha guarda abajo para su sello (px del mundo; `riel_compone.franja_sello` usa lo mismo). */
const franjaSello = (ancho: number) => ancho * 0.62 * 0.5 + ancho * 0.06;

/** Cuánto está la cámara dentro de una ventana (0 = en el corcho, 1 = sobre la Mesa): lo opuesto de `kVentana`, sin el foco.
 * VideoLargo lo usa para bajar el grano de película sobre la madera oscura, donde se lee como temblor (Karma 2026-12-08). */
export const dentroDeVentana = (t: number, p: P): number => 1 - clamp((2.4 - camara3D(t, p.inicio, p.tomas).escala) / 0.9);

/** La cámara de la escena: las tomas, la inclinación de los viajes por el riel y la deriva lenta de los planos quietos (§19). */
const camaraEn = (t: number, p: P): Camara => {
  const c = camara3D(t, p.inicio, p.tomas);
  for (const m of p.tomas) {
    if (!m.viaje) continue;
    const k = vaYVuelve(t, m.en, m.dura, 0.3, 0.45);
    c.giroY += m.viaje * k; c.fugaX += m.viaje * 24 * k; c.giroX += 2 * k;
  }
  const d = clamp((2.4 - c.escala) / 0.9) * p.deriva; // dentro de una ventana manda el paneo de su escenario
  const td = t + p.derivaFase; // el reloj del episodio: la onda no vuelve a empezar en cada escena (§22.6)
  c.fugaX += d * 130 * Math.sin((2 * Math.PI * td) / 17);
  c.fugaY += d * 70 * Math.sin((2 * Math.PI * td) / 11 + 1);
  c.giroY += d * 1.5 * Math.sin((2 * Math.PI * td) / 23 + 2);
  c.giroX += d * 0.8 * Math.sin((2 * Math.PI * td) / 19 + 0.5);
  return c;
};

const Cabecera: React.FC<{ bando: Pz['bando']; segun?: string; tam: number }> = ({ bando, segun, tam }) => {
  if (!bando && !segun) return null;
  const b = bando && bando !== 'doble' ? BANDOS[bando === 'acusado' ? 'investigado' : bando] : null;
  // ACUSADO: la raya va solo en el marco de la foto; bajo la letra, almagre liso (§24.5: la raya vibraba bajo la palabra)
  return (
    <div style={{ background: b ? b.color : '#5e4f3c', color: '#f6f0e2', fontFamily: fuente.maquina, fontSize: tam * 0.6, lineHeight: 1.15, letterSpacing: '0.1em', padding: `${tam * 0.2}px ${tam * 0.45}px ${tam * 0.14}px`,
      borderRadius: b?.forma === 'redonda' ? `${tam * 0.4}px ${tam * 0.4}px 0 0` : 0, clipPath: b?.forma === 'cortada' ? `polygon(${tam * 0.5}px 0, 100% 0, 100% 100%, 0 100%, 0 ${tam * 0.5}px)` : undefined }}>
      {bando === 'acusado' ? 'ACUSADO' : b ? b.palabra : 'SIN BANDO'}{segun ? ` · ${segun}` : ''}
    </div>
  );
};

/** Una pieza del tablero, según su tipo. `video`/`escena` solo los usa la ventana (lleva una Mesa adentro). */
/** Lo que queda fuera del presupuesto de atención (§22.4; los números son los de `ATENUA` en scripts/riel_compone.py). */
const ATENUA = { saturacion: 0.4, brillo: 0.74, desenfoque: 1 };
const filtroAtenua = (k: number, desenfoca = true): string | undefined => (k <= 0.01 ? undefined
  : `saturate(${mix(1, ATENUA.saturacion, k).toFixed(3)}) brightness(${mix(1, ATENUA.brillo, k).toFixed(3)})${desenfoca ? ` blur(${(ATENUA.desenfoque * k).toFixed(2)}px)` : ''}`);

/**
 * La luz de foco del corcho (§25.2 y §25.6; los números son los de `LUZ` en scripts/riel_compone.py, que los mide contra la letra):
 * lo que no está en foco baja a `sombra` de brillo si es letra (tira, ficha, ventana) y a `sombraImagen` si es imagen (foto,
 * imagen, recorte); el corcho, a `corcho`. La pieza en foco sube `realce` de brillo y `satura` de saturación, con un halo cálido
 * alrededor (`HALO`) y una mancha de luz en el corcho. Entra en `entra` s y sale en `sale` s.
 */
const LUZ = { sombra: 0.8, sombraImagen: 0.7, corcho: 0.72, realce: 1.08, satura: 1.12, entra: 0.7, sale: 0.9 };
const HALO = { radio: 26, color: [255, 210, 140] as const, alfa: 0.55 };
const TIPOS_IMAGEN = new Set(['foto', 'imagen', 'recorte']);

/** La sombra de la luz de foco sobre una pieza (si ya está atenuada, solo lo que falta para llegar a la sombra: no se suman). */
const filtroSombra = (kSombra: number, kAten: number, tipo: string): string | undefined => {
  const extra = mix(1, TIPOS_IMAGEN.has(tipo) ? LUZ.sombraImagen : LUZ.sombra, kSombra) / mix(1, ATENUA.brillo, kAten);
  return extra < 0.999 ? `brightness(${extra.toFixed(3)})` : undefined;
};

/** La pieza en foco: un poco más de brillo y de color, y un halo cálido que la despega del corcho (§25.6). */
const filtroLuz = (k: number): string | undefined => (k <= 0.001 ? undefined
  : `brightness(${mix(1, LUZ.realce, k).toFixed(3)}) saturate(${mix(1, LUZ.satura, k).toFixed(3)}) drop-shadow(0 0 ${HALO.radio}px rgba(${HALO.color.join(',')},${(HALO.alfa * k).toFixed(3)}))`);

/** Las expresiones de una foto que se ven en `t` (§25.1): la última ya asentada y las que entran encima con su fundido. */
const carasEn = (p: Pz, t: number) => {
  const caras = (p.expresiones ?? []).filter((e) => e.en < 0 || t >= e.en);
  let u = -1;
  caras.forEach((e, i) => { if (e.en < 0 || t >= e.en + FUNDE_EXPRESION) u = i; });
  return caras.flatMap((e, i) => (i < u ? [] : [{ ...e, op: i === u ? 1 : tramo(t, e.en, FUNDE_EXPRESION, 'natural') }]));
};

const Dibuja: React.FC<{ p: Pz; t: number; fps: number; mesa: (m: NonNullable<Pz['mesa']>) => ReactNode; sombra?: number; luz?: number }> = ({ p, t, fps, mesa, sombra = 0, luz = 0 }) => {
  if (p.video && p.en >= 0 && t < p.en) return null;
  const cae = p.en < 0 || p.video?.corte ? undefined : p.en + 0.42;
  const kAten = p.atenua ? encendido(t, p.atenua) : 0;
  const fs = [sombra > 0.001 ? filtroSombra(sombra, kAten, p.tipo) : undefined, filtroLuz(luz)].filter(Boolean).join(' ') || undefined;
  const ap = p.apaga ? 1 - 0.55 * encendido(t, p.apaga) : 1;
  if (p.sale !== undefined && t >= p.sale + 0.4) return null;
  const op = (p.sale !== undefined ? 1 - tramo(t, p.sale, 0.4, 'natural') : 1) * ap;
  if (p.tipo === 'tira') {
    const k = p.en < 0 ? 1 : tramo(t, p.en, 0.3, 'tenso');
    if (k <= 0) return null;
    return (
      <div style={{ position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%, -50%) rotate(${p.rot}deg) scale(${mix(1.18, 1, k)})`, opacity: clamp(k * 3) * op, background: PAPEL, color: TINTA, filter: [filtroAtenua(kAten), fs].filter(Boolean).join(' ') || undefined,
        padding: `${p.tam * 0.32}px ${p.tam * 0.6}px ${p.tam * 0.26 + refTam(tamRef(p)) * REF.renglon * renglonesRef(p.ref)}px`, borderLeft: `${Math.max(4, p.tam * 0.2)}px solid ${p.filete ?? TINTA}`, boxShadow: sombraCaja(3, p.tam / 26), whiteSpace: 'nowrap' }}>
        {lineas(p.texto).map((l, i) => <div key={i} style={letraTira(p)}>{l}</div>)}
        {/* el sub de la tira, al mismo cuerpo que el texto: 28 contra 26 parecía un error; lo ordenan familia, peso y color (auditoría tipográfica 2026-12-08).
            Bajo una cita en Garamond, al nivel 3: si no, el rótulo pesa más que la cita (bloque 4, riel_compone.sub_tira) */}
        {p.sub ? <div style={{ fontFamily: fuente.mono, fontWeight: 600, fontSize: enCajaBaja(p.texto) && esCita(p.texto) ? NIVEL3 : subDe(p.tam, 1), lineHeight: 1.2, color: OCRE_OSCURO, letterSpacing: espaciado.mono, marginTop: p.tam * 0.1 }}>{p.sub}</div> : null}
        {p.ref ? <><AnchoRef texto={p.ref} tam={tamRef(p)} /><Referencia texto={p.ref} tam={tamRef(p)} derecha={p.tam * 0.6} abajo={p.tam * 0.16} /></> : null}
      </div>
    );
  }
  if (p.tipo === 'recorte') {
    if (!p.src) return null;
    let nv = 1;
    for (const g of p.gris ?? []) nv = mix(nv, g.nivel, tramo(t, g.en, g.dura, 'natural'));
    const hr = p.ancho * (p.prop ?? 1);
    const filtroRecorte = [nv < 1 ? `grayscale(${(1 - nv).toFixed(3)}) brightness(${mix(0.6, 1, nv).toFixed(3)})` : filtroAtenua(kAten, false), fs].filter(Boolean).join(' ') || undefined;
    if (p.figuras?.length) {
      // un grupo de figuras que actúan (§25.3): llega como un recorte (desde `desde`, con peso) y cada una corre su ciclo
      const k = p.en < 0 ? 1 : tramo(t, p.en, 0.7, 'pesado');
      if (k <= 0) return null;
      const [ddx, ddy] = p.desde ?? [0, -180];
      return (
        <div style={{ position: 'absolute', left: p.x + ddx * (1 - k), top: p.y + ddy * (1 - k), opacity: clamp(k * 2.5) * op, filter: filtroRecorte }}>
          {p.figuras.map((f, i) => {
            const paso = pasoCiclo(t, f, p.en);
            return f.lista.map((src, j) => (
              <Img key={`${i}-${j}`} src={staticFile(src)} style={{ position: 'absolute', left: f.dx - f.w / 2, top: f.dy, width: f.w, transform: `translateY(-100%)${f.voltea ? ' scaleX(-1)' : ''}`, opacity: f.funde ? (j === paso ? (paso === 0 ? 1 : avanceCiclo(t, f, p.en, f.funde)) : j === paso - 1 ? 1 : 0) : (j === paso ? 1 : 0), filter: sombraSilueta(3) }} />
            ));
          })}
        </div>
      );
    }
    return <div style={{ opacity: op, filter: filtroRecorte }}>
      {p.equis ? <div style={{ position: 'absolute', left: p.x - p.ancho / 2, top: p.y - hr / 2, width: 0, height: 0, zIndex: 5 }}><Equis t={t} en={p.equis.en} quita={p.equis.quita} w={p.ancho} h={hr} semilla={p.id.length * 13 + 5} /></div> : null}
      <Recorte id={p.id} t={t} x={p.x} y={p.y} ancho={p.ancho} rot={p.rot} src={p.src} semitono={false} borde={0} entra={p.en} desde={p.desde ?? [0, -180]} flota={5} /></div>;
  }
  if (p.tipo === 'fuera') {
    if (!p.src || !p.px || t < p.en) return null;
    const k = salida(t, p.en) * (p.sale !== undefined ? 1 - tramo(t, p.sale, 0.3, 'natural') : 1);
    return <FueraDeMarco src={p.src} px={p.px} x={p.x} y={p.y} ancho={p.ancho} k={k} t={t} en={p.en} giro={2} altura={70} />;
  }
  const chincheY = p.tipo === 'foto' ? -altoFoto(p.ancho, p.aspecto) / 2 + 12 : undefined;
  let cuerpo: ReactNode = null;
  if (p.tipo === 'foto') {
    cuerpo = (
      <MarcoBando bando={p.bando} ancho={p.ancho} tam={Math.max(20, p.ancho * 0.1)} falta={p.completa === undefined ? 0 : 1 - tramo(t, p.completa, 0.9, 'pesado')} palabra={p.palabra}>
        <FotoExpediente src={p.src} origen={[p.origen, p.origen]} recorte={p.recorte ?? { cx: 0.5, cy: 0.42, ancho: 0.5 }} ancho={p.ancho} aspecto={p.aspecto} pie={p.pie} pieTam={p.pieTam} capas={carasEn(p, t)}>
          {p.exagera ? <Exageracion t={t} en={p.exagera.en} nivel={p.exagera.nivel} lentes={p.exagera.lentes} padre={p.ancho} ojos={[0.5, 0.36]} cuello={[0.5, 0.2]} lentesEn={p.exagera.lentesEn} puesta={p.exagera.puesta} /> : null}
          {p.utileria ? <Utileria t={t} en={p.utileria.en} paso={0.22} padre={p.ancho} piezas={p.utileria.piezas} /> : null}
          {(p.pegados ?? []).map((g, i) => { const k = tramo(t, g.en, 0.2, 'tenso'); return k <= 0 ? null : (
            <Img key={i} src={staticFile(g.src)} style={{ position: 'absolute', left: g.x * p.ancho, top: g.y * p.ancho, width: g.ancho * p.ancho, transform: `translate(-50%, -50%) rotate(${g.rot}deg) scale(${mix(1.4, 1, k)})`, opacity: clamp(k * 3), filter: sombraSilueta(3) }} />); })}
        </FotoExpediente>
        {p.segun ? <div style={{ position: 'absolute', left: '50%', bottom: -p.ancho * 0.1, transform: 'translateX(-50%) rotate(-1.5deg)', background: PAPEL, color: TINTA, fontFamily: fuente.maquina, fontSize: Math.max(17, p.ancho * 0.085), letterSpacing: '0.08em', padding: '4px 10px 2px', whiteSpace: 'nowrap', boxShadow: `inset 0 0 0 1px ${TINTA}55, ${sombraCaja(2)}` }}>{p.segun}</div> : null}
      </MarcoBando>
    );
  } else if (p.tipo === 'ficha') {
    cuerpo = (
      <div style={{ width: p.ancho }}>
        <Cabecera bando={p.bando} segun={p.segun} tam={p.tam} />
        <div style={{ position: 'relative', background: PAPEL, color: TINTA, padding: `${p.tam * 0.4}px ${p.tam * 0.5}px ${p.tam * 0.34 + refTam(tamRef(p)) * REF.renglon * renglonesRef(p.ref)}px`, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.14)', borderLeft: p.filete ? `${p.tam * 0.24}px solid ${p.filete}` : undefined }}>
          {/* tres niveles (auditoría tipográfica 2026-12-08): título tam·1,2; cuerpo y sub al nivel 3, los separan familia y color.
              Antes el cuerpo (tam·0,78 = 21,8) quedaba bajo su propio sub (26): la jerarquía al revés. */}
          {p.titulo ? <div style={{ fontFamily: fuente.imprenta, fontSize: p.tam * 1.2, lineHeight: 1.04, letterSpacing: espaciado.imprenta, textWrap: 'balance' }}><ConCifras texto={p.titulo} /></div> : null}
          {lineas(p.texto).map((l, i) => <div key={i} style={{ fontFamily: fuente.maquina, fontSize: subDe(p.tam, 0.93), lineHeight: 1.2, letterSpacing: espaciado.maquina, textWrap: 'balance', marginTop: i === 0 && p.titulo ? p.tam * 0.2 : 0 }}>{l}</div>)}
          {p.sub ? <div style={{ fontFamily: fuente.mono, fontWeight: 600, fontSize: subDe(p.tam, 0.56), lineHeight: 1.2, color: OCRE_OSCURO, letterSpacing: espaciado.mono, marginTop: p.tam * 0.16 }}>{p.sub}</div> : null}
          {p.ref ? <Referencia texto={p.ref} tam={tamRef(p)} derecha={p.tam * 0.5} abajo={p.tam * 0.2} /> : null}
        </div>
        {/* con sello, la ficha guarda abajo su franja (la reserva el constructor, `riel_compone.franja_sello`): el sello no tapa el texto */}
        {p.sello ? <div style={{ height: franjaSello(p.ancho), background: PAPEL, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.14)' }} /> : null}
      </div>
    );
  } else if (p.tipo === 'imagen') {
    cuerpo = (
      <div style={{ background: '#f3eee3', padding: `${p.ancho * 0.04}px ${p.ancho * 0.04}px ${p.pie ? p.ancho * 0.15 : p.ancho * 0.04}px`, position: 'relative', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.12)' }}>
        {p.src && p.video ? (
          <Sequence from={Math.max(0, Math.round((p.video.inicio ?? p.en) * fps))} layout="none" name={`video ${p.id}`}>
            <OffthreadVideo src={staticFile(p.src)} muted volume={0} startFrom={Math.round(p.video.desde * fps)} style={{ width: '100%', display: 'block', aspectRatio: p.aspecto ? String(p.aspecto) : undefined, objectFit: 'cover' }} />
          </Sequence>
        ) : p.src ? <Img src={staticFile(p.src)} style={{ width: '100%', display: 'block', aspectRatio: p.aspecto ? String(p.aspecto) : undefined, objectFit: 'cover' }} /> : null}
        {p.pie && (p.video?.pieHasta === undefined || t < p.video.pieHasta) ? <div style={{ position: 'absolute', left: 0, right: 0, bottom: p.ancho * 0.03, textAlign: 'center', fontFamily: fuente.maquina, fontSize: Math.max(18, p.ancho * 0.075), color: TINTA, lineHeight: 1, whiteSpace: 'nowrap' }}>{p.pie}</div> : null}
        {p.recreacion && (p.video?.recreacionDesde === undefined || t >= p.video.recreacionDesde) ? <div style={{ position: 'absolute', right: p.ancho * 0.05, top: p.ancho * 0.05, background: 'rgba(35,26,18,.82)', color: '#f1eadb', fontFamily: fuente.mono, fontSize: Math.max(13, p.ancho * 0.05), padding: '2px 6px', letterSpacing: '0.1em' }}>RECREACIÓN</div> : null}
      </div>
    );
  } else if (p.tipo === 'ventana') {
    const w = p.ancho - 2 * MARCO_VENTANA.lado;
    cuerpo = (
      <div style={{ background: '#f3eee3', padding: `${MARCO_VENTANA.lado}px ${MARCO_VENTANA.lado}px ${MARCO_VENTANA.pie}px`, position: 'relative', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.12)' }}>
        <div style={{ position: 'relative', width: w, height: (w * 9) / 16, overflow: 'hidden', background: '#2a2420' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${w / 1920})`, transformOrigin: '0 0' }}>{p.mesa ? mesa(p.mesa) : null}</div>
        </div>
        {p.pie ? <div style={{ position: 'absolute', left: 0, right: 0, bottom: 9, textAlign: 'center', fontFamily: fuente.maquina, fontSize: 27, color: TINTA, lineHeight: 1, whiteSpace: 'nowrap' }}>{p.pie}</div> : null}
        {/* M11 (Ep. 3): el sello RECREACIÓN de una ventana que es una escena generada, en la esquina de su marco */}
        {p.recreacion ? <div style={{ position: 'absolute', right: MARCO_VENTANA.lado + 10, top: MARCO_VENTANA.lado + 10, background: 'rgba(35,26,18,.82)', color: '#f1eadb', fontFamily: fuente.mono, fontSize: 18, padding: '2px 8px', letterSpacing: '0.1em' }}>RECREACIÓN</div> : null}
      </div>
    );
  }
  const alto = p.alto ?? (p.tipo === 'foto' ? altoFoto(p.ancho, p.aspecto) : p.tipo === 'ventana' ? ((p.ancho - 28) * 9) / 16 + 60 : p.ancho * 0.5);
  // lo tachado pasa de color a gris (y vuelve si se le quita la X); lo que queda detrás de otra pieza baja un 20 % y se desenfoca apenas (§20.8)
  let nivel = 1;
  for (const g of p.gris ?? []) nivel = mix(nivel, g.nivel, tramo(t, g.en, g.dura, 'natural'));
  const kAtras = p.atras ? encendido(t, p.atras) : 0;
  const fl: string[] = [];
  if (nivel < 1) fl.push(`grayscale(${(1 - nivel).toFixed(3)}) brightness(${mix(0.6, 1, nivel).toFixed(3)})`);
  if (kAtras > 0.01) fl.push(`blur(${(1.4 * kAtras).toFixed(2)}px) brightness(${(1 - 0.12 * kAtras).toFixed(3)})`);
  const fa = filtroAtenua(kAten, kAtras <= 0.01);
  if (fa) fl.push(fa);
  if (fs) fl.push(fs);
  // el sello va en una capa hermana, fuera de los filtros de la pieza: el veredicto no se atenúa con ella (§24.1); como
  // mucho baja a brightness(.9). En la foto cae sobre el pecho, encima del pie sin taparlo (al 70 % y al 80 % del ancho: al 82 % y al 92 % tapaba el nombre,
  // «DEPUESTO» sobre PEZUELA; auditoría tipográfica 2026-12-08) y nunca sobre la cara; por encima de la utilería y los pegados.
  const sello = p.sello && (p.tipo === 'foto' || p.tipo === 'ficha') ? p.sello : undefined;
  const altoCuerpo = p.tipo === 'foto' ? (p.ancho * 0.88) / (p.aspecto ?? 0.8) + p.ancho * (p.pie ? 0.26 : 0.2) : alto;
  const anchoSello = p.ancho * (p.selloAncho ?? (p.tipo === 'foto' ? 0.8 : 0.62));
  const capaSello = sello ? (
    <div style={{ opacity: op, filter: kAten > 0.01 || sombra > 0.01 ? `brightness(${Math.min(mix(1, 0.9, kAten), mix(1, 0.93, sombra)).toFixed(3)})` : undefined }}>
      <Pieza x={p.x} y={p.y} ancho={p.ancho} rot={p.rot} cae={cae} t={t} style={{ filter: undefined }}>
        <div style={{ position: 'relative', width: p.ancho, height: altoCuerpo }}>
          <SelloCae t={t} en={sello.en} centrado soporte="papel" texto={sello.texto} clase={sello.clase} tono={sello.tono} id={`sello-${p.id}`} semilla={p.id.length * 7} ancho={anchoSello}
            {...(p.tipo === 'foto' ? { x: '50%', y: '70%', rot: -6 } : { x: p.ancho - anchoSello / 2 - p.ancho * 0.04, y: altoCuerpo - franjaSello(p.ancho) / 2 - p.ancho * 0.01, rot: -3 })} />
        </div>
      </Pieza>
    </div>
  ) : null;
  return (
    <>
    <div style={{ opacity: op * (1 - 0.2 * kAtras), filter: fl.length ? fl.join(' ') : undefined }}>
      {p.equis ? <div style={{ position: 'absolute', left: p.x - p.ancho / 2, top: p.y - alto / 2, width: 0, height: 0, zIndex: 5, transform: `rotate(${p.rot}deg)`, transformOrigin: `${p.ancho / 2}px ${alto / 2}px` }}>
        <Equis t={t} en={p.equis.en} quita={p.equis.quita} w={p.ancho} h={alto} semilla={p.id.length * 13 + 5} /></div> : null}
      <Pieza x={p.x} y={p.y} ancho={p.ancho} rot={p.rot} cae={cae} t={t} caja={p.tipo !== 'foto'}
        chinche={{ color: p.tipo === 'foto' ? (p.bando === 'investigado' || p.bando === 'acusado' ? 'negra' : 'crema') : 'ocre', dx: p.tipo === 'foto' ? p.ancho * 0.3 : 0, dy: chincheY ?? -alto / 2 + 6, tam: 40 }}>
        {cuerpo}
      </Pieza>
    </div>
    {capaSello}
    </>
  );
};

/** Una mascota en el corcho: el estado sale de `Mascota.tsx` (ciclos, dirección, entrada y salida); aquí solo se le da su profundidad. */
const Mascota: React.FC<{ m: P['mascotas'][number]; t: number; fps: number }> = ({ m, t, fps }) => {
  const e = estadoMascota(m, t, fps);
  if (!e) return null;
  return <Capa z={e.z + (e.volando ? 60 : 0)}><DibujoMascota m={m} e={e} /></Capa>;
};

/** El expediente sobre la línea de tiempo (ver esquema.ts). */
export const Riel: React.FC<EscenaProps<P>> = ({ props: p, video, escena }) => {
  const fps = video.fps;
  const t = useCurrentFrame() / fps;
  const cam = camaraEn(t, p);
  const vista = vistaDe(cam);
  const linea = p.linea;

  const estados: Record<string, EstadoHito> = {};
  for (const [id, h] of Object.entries(p.hitos)) {
    if ((h.en >= 0 && t < h.en) || (h.sale !== undefined && t >= h.sale)) continue;
    const e: EstadoHito = { en: h.etiqueta ? h.en : undefined, foco: h.foco ? mix(0.3, 1, encendido(t, h.foco)) : 1 };
    const hito = linea.hitos.find((x) => x.id === id);
    if (h.barra && hito && hito.hasta !== null && (h.barra.en < 0 || t >= h.barra.en)) {
      const a0 = anoDe(hito.fecha), a1 = h.barra.hasta ?? hito.hasta;
      e.barraHasta = h.barra.en < 0 ? a1 : mix(a0, a1, tramo(t, h.barra.en, h.barra.dura, 'pesado'));
    }
    estados[id] = e;
  }
  // la memoria del riel (§24.6): entra y sale con fundido, nunca antes de su `en` (el de la voz)
  const kMem = (en: number, sale?: number) => (en < 0 ? 1 : tramo(t, en, 0.45, 'natural')) * (sale === undefined ? 1 : 1 - tramo(t, sale, 0.45, 'natural'));
  const memoria = {
    marcas: p.memoria.marcas.map((m) => ({ ano: m.ano, texto: m.texto, k: kMem(m.en, m.sale) })),
    cuentas: p.memoria.cuentas.map((c) => ({ de: c.de, a: c.a, texto: c.texto, k: kMem(c.en, c.sale) })),
  };
  let cursor = p.cursor.ano;
  for (const m of p.cursor.mueve) cursor = mix(cursor ?? m.ano, m.ano, tramo(t, m.en, m.dura, m.peso));

  // cambio de foco entre capas: la pieza que se levanta, y el tablero que se desenfoca
  const enfocada = p.piezas.find((q) => q.foco && t >= q.foco[0] - 0.1 && t < q.foco[1] + 1);
  const kFoco = enfocada?.foco ? tramo(t, enfocada.foco[0], 0.8, 'pesado') * (1 - tramo(t, enfocada.foco[1], 0.8, 'pesado')) : 0;
  const filtro = kFoco > 0.01 ? `blur(${(3.2 * kFoco).toFixed(2)}px) brightness(${(1 - 0.3 * kFoco).toFixed(3)})` : undefined;

  // la luz de foco (§25.2): cuánto está encendido cada tramo; se apaga al entrar en una foto y mientras una pieza se levanta
  const kVentana = clamp((2.4 - cam.escala) / 0.9) * (1 - kFoco);
  const luces = p.luz.map((l) => ({ id: l.id, k: tramo(t, l.en, LUZ.entra, 'pesado') * (1 - tramo(t, l.sale, LUZ.sale, 'solemne')) * kVentana })).filter((l) => l.k > 0.001);
  const sombraDe = (id: string) => {
    let fuera = 1, dentro = 0;
    for (const l of luces) { if (l.id === id) dentro = Math.max(dentro, l.k); else fuera *= 1 - l.k; }
    return (1 - fuera) * (1 - dentro);
  };
  const luzDe = (id: string) => luces.reduce((a, l) => (l.id === id ? Math.max(a, l.k) : a), 0);
  const kLuz = luces.length ? 1 - luces.reduce((a, l) => a * (1 - l.k), 1) : 0;
  const filtroCorcho = [filtro, kLuz > 0.001 ? `brightness(${mix(1, LUZ.corcho, kLuz).toFixed(3)})` : undefined].filter(Boolean).join(' ') || undefined;

  const mesa = (m: NonNullable<Pz['mesa']>) => <Mesa escena={escena} props={m} video={video} />;
  const visibles = p.piezas.filter((q) => (q.en < 0 || t >= q.en - 0.45) && enVista(vista, q.x, q.y, q.ancho * 1.3, q.ancho * 1.5, 260));
  const porZ = new Map<number, Pz[]>();
  for (const q of visibles) { if (q === enfocada) continue; porZ.set(q.z, [...(porZ.get(q.z) ?? []), q]); }
  const sx = (x: number) => x >= vista.x0 - 400 && x <= vista.x1 + 400;

  // el riel de cuadro sale solo cuando la cinta queda fuera de cuadro (también en un acercamiento)
  const bordeCinta = 540 + (52 - cam.y) * cam.escala;
  const oculto = p.rielCuadro.oculto.some(([a, b]) => t >= a && t < b) || p.sorpresas.some((s) => t >= s.en && t < s.en + s.dura) || p.actas.some((a) => t >= a.en && t < a.hasta);
  const kCuadro = oculto ? 0 : clamp((70 - bordeCinta) / 90);
  // el riel de cuadro sobre una imagen que le llega al borde baja a 75 % (§20.2); entre ventanas, vuelve
  const tenue = 1 - 0.25 * encendido(t, p.rielCuadro.tenue);
  const rotulo = p.rielCuadro.rotulos.find((r) => t >= r.desde && t < r.hasta)?.texto;
  const abajo = p.rielCuadro.abajo.map((a) => ({ ano: a.ano, texto: a.texto, iconos: a.iconos, fila: a.fila, ancla: a.ancla, k: kMem(a.en, a.sale) })).filter((a) => a.k > 0);

  return (
    <AbsoluteFill style={{ background: '#2a1c10' }}>
      <Mundo3D camara={cam}>
        <Capa z={0} filtro={filtroCorcho}>
          <CorchoSinFin vista={vista} manchas={1} />
          {p.hilos.filter((h) => sx(h.de[0]) || sx(h.a[0])).map((h, i) => <Hilo key={i} de={h.de} a={h.a} en={h.en} color="#6b5332" t={t} />)}
          {p.flechas.filter((f) => t >= f.en - 0.05 && (sx(f.de[0]) || sx(f.a[0]))).map((f, i) => {
            const fo = enFoco(t, f.foco);
            const fuera = f.sale === undefined ? 1 : 1 - tramo(t, f.sale, 0.7, 'natural');   // una flecha que se retira se desvanece, nunca de golpe (§20.3)
            if (fuera <= 0) return null;
            return <Flecha key={i} de={f.de} a={f.a} tipo={f.tipo} texto={f.texto} en={f.en} dura={f.dura} curva={f.curva} ladoRotulo={f.lado} posRotulo={f.pos} alejaRotulo={f.aleja} estado={f.estado} tachaEn={f.tachaEn} escala={f.escala}
              t={t} fps={fps} opacidad={fo.opacidad * fuera} opacidadRotulo={fo.opacidadRotulo * fuera} />;
          })}
        </Capa>
        {/* la mancha de luz sobre el corcho, fuera de su sombra: la luz no se oscurece con lo que alumbra (§25.6) */}
        {luces.length ? (
          <Capa z={0}>
            {luces.map((l) => {
              const q = p.piezas.find((x) => x.id === l.id);
              if (!q) return null;
              const r = q.ancho * 1.5;
              return <div key={`luz-${l.id}`} style={{ position: 'absolute', left: q.x - r, top: q.y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', opacity: l.k,
                background: 'radial-gradient(circle, rgba(255,226,178,.42) 0%, rgba(255,226,178,.2) 42%, rgba(255,226,178,0) 70%)' }} />;
            })}
          </Capa>
        ) : null}
        <Capa z={10} filtro={filtro}>
          <RielMundo linea={linea} camara={cam} t={t} estados={estados} cursor={cursor} tendida={p.tiende === undefined ? 1 : tramo(t, p.tiende, 2.4, 'pesado')} lado="abajo" franja={p.franja} memoria={memoria} />
        </Capa>
        {p.mascotas.filter((m) => m.detras).map((m, i) => <Mascota key={`d${i}`} m={m} t={t} fps={fps} />)}
        {[...porZ.entries()].sort((a, b) => a[0] - b[0]).map(([zz, qs]) => (
          <Capa key={zz} z={zz} filtro={zz <= 26 ? filtro : undefined} opacidad={zz > 26 && kFoco > 0 && qs.every((q) => q.tipo === 'recorte') ? 1 - 0.55 * kFoco : undefined}>
            {qs.map((q) => <Dibuja key={q.id} p={q} t={t} fps={fps} mesa={mesa} sombra={luces.length ? sombraDe(q.id) : 0} luz={luces.length ? luzDe(q.id) : 0} />)}
          </Capa>
        ))}
        {enfocada && visibles.includes(enfocada) ? (
          <>
            <Capa z={0}>
              <div style={{ position: 'absolute', left: enfocada.x - enfocada.ancho / 2 + 40 * kFoco, top: enfocada.y - altoFoto(enfocada.ancho) / 2 + 70 * kFoco, width: enfocada.ancho, height: altoFoto(enfocada.ancho),
                background: 'rgba(0,0,0,.5)', filter: `blur(${6 + 20 * kFoco}px)`, opacity: 0.75 * kFoco }} />
            </Capa>
            <Capa z={enfocada.z + 120 * kFoco}><Dibuja p={enfocada} t={t} fps={fps} mesa={mesa} /></Capa>
          </>
        ) : null}
        {p.mascotas.filter((m) => !m.detras).map((m, i) => <Mascota key={`m${i}`} m={m} t={t} fps={fps} />)}
      </Mundo3D>
      <LuzTablero />
      <div style={{ position: 'absolute', inset: 0, opacity: tenue, pointerEvents: 'none' }}><RielCuadro linea={linea} arriba cursor={cursor ?? anoDeX(linea, cam.x)} k={kCuadro} rotulo={rotulo} memoria={memoria} abajo={abajo} /></div>
      {p.encima ? <AbsoluteFill><Mesa escena={escena} props={p.encima} video={video} /></AbsoluteFill> : null}
      {p.actas.filter((a) => t >= a.en - 0.2 && t < a.hasta).map((a, i) => (
        <AbsoluteFill key={i}>
          <Acta t={t} entra={a.en - 1} cps={a.cps} bando={a.bando} encabezado="ACTA DEL EXPEDIENTE" sub={a.sub}
            foto={{ src: a.foto.src, origen: [a.foto.origen, a.foto.origen], recorte: { cx: 0.5, cy: 0.42, ancho: 0.5 }, ancho: 300, estilo: 'clip' }}
            nombre={a.campos[0]} cargo={a.campos[1]} etiquetaCargo={a.etiquetaCargo} filas={a.campos.slice(2)} sello={a.sello} referencia={a.ref} />
        </AbsoluteFill>
      ))}
      {p.sorpresas.map((s, i) => (s.src ? <PrimerPlano key={i} t={t} en={s.en} dura={s.dura} src={s.src} fondo={s.fondo} brillo={s.brillo} cuadros={s.cuadros} /> : <Sorpresa key={i} t={t} en={s.en} dura={s.dura} />))}
      {p.cruces.map((c, i) => (
        <CruzaYTapa key={i} t={t} en={c.en} dura={c.dura} desde={c.desde} ancho={c.ancho} alto={c.alto} giro={c.src ? 0 : -4}>
          {c.src ? <Img src={staticFile(c.src)} style={{ width: c.ancho, height: c.alto, objectFit: 'contain', background: '#16120e' }} /> : <CarpetaQueCruza />}
        </CruzaYTapa>
      ))}
      {p.sfx.map((s, i) => <Sfx key={i} nombre={s.nombre} en={s.en} fps={fps} volumen={s.volumen} dura={s.dura} />)}
    </AbsoluteFill>
  );
};
