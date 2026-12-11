import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { estiraCon, impacto, mix, por, tramo } from '../../direction/anim';
import { fuente } from '../../estilo/fuentes';
import { compartido, delVideo } from '../../estilo/recursos';
import { Banda } from '../tinta/Banda';
import { Flecha } from '../tinta/Flecha';
import { FichaFoja, Folio, FolioSiguiente, Papel, Riel, Rubrica } from '../tinta/Foja';
import { GotaTinta, SelloTinta, Volutas } from '../tinta/Materia';
import { TINTA } from '../tinta/paleta';
import { barrido, Cortina, Etiqueta, Figura, Lamina, Nodo, Ruta } from '../tinta/Pegados';
import { Rotulo } from '../tinta/Rotulo';
import { SubtitulosFoja } from '../tinta/SubtitulosFoja';
import { kf, vive } from '../tinta/tiempos';
import type { FojaData } from '../tinta/tipos';
import { Subrayado, Tachon } from '../tinta/Trazos';

/**
 * S6 · «De la piña al fraude» (shorts del Ep. 1, folio 6). Guion: `videos/shorts/ep1/guiones/v2/S06.md`; dirección:
 * `videos/shorts/ep1/direccion_v2.md` §9 (SF1 proceso, SF2 ruta). Los tiempos y los textos vienen de `data` (`s06.json`,
 * armado por `scripts/shorts_foja_construir.py`); aquí quedan solo la composición (coordenadas de la rejilla del guion) y
 * qué pieza responde a qué beat. Cuatro hojas sobre la misma foja, cambiadas por el paño (objeto que cruza):
 * A la piña «del rey» → B el proceso (SF1, horno) → C la ruta (SF2, recorrido y corte duro a la refinación) → D la piña otra vez.
 */

const V = '005-la-plata-y-el-mercurio';
const IMG = {
  horno: delVideo(V, 'imagenes/higgsfield/locaciones/originales/horno-desazogar.png'),
  recorrido: [1, 2, 3].map((i) => delVideo(V, `imagenes/higgsfield/locaciones/originales/recorrido-mina-almacen-${i}.png`)),
  noche: delVideo(V, 'imagenes/higgsfield/locaciones/originales/refinacion-noche.png'),
  mineral: compartido('imagenes/expediente/escenarios/mineria/mineral-molido.png'),
  amalgama: compartido('imagenes/expediente/escenarios/mineria/amalgama-en-cuenco.png'),
  pina: compartido('imagenes/expediente/escenarios/mineria/pina-esponjosa.png'),
  pella: compartido('imagenes/expediente/escenarios/mineria/pella-en-pano.png'),
  recua: Array.from({ length: 12 }, (_, i) => compartido(`imagenes/expediente/figuras/v7/recua-plata-pina/recua-plata-pina-${String(i + 1).padStart(2, '0')}.png`)),
};
/** Proporciones de los PNG (ancho / alto), medidas en los archivos. */
const ASP = { mineral: 624 / 419, amalgama: 677 / 630, pina: 396 / 433, recua: 663 / 559 };
/** Paneos del recorrido: 3 de 3840 × 1648, a 520 px de alto (× 0,3155). */
const VENTANA = { x: 64, y: 340, w: 952, h: 520 };
const TIRA = (3840 * VENTANA.h) / 1648;
/** Los paneos se funden 80 px en cada costura (no casan en el borde: medido, dif. media 18–19 contra 6–7 dentro de la imagen). */
const SOLAPE = 80;
const PAN_TOTAL = 3 * TIRA - 2 * SOLAPE - VENTANA.w;
/** La cortina del paño: ancho del papel que lleva la pella a su tamaño nativo. */
const PANO = { ancho: 760, imagen: { w: 580, h: 1350 } };
/** Columna de nodos de SF1: x 96–276 (centro 186), lado fijo de 180 px. */
const NX = 186;
const NODO_W = 180;

type Hoja = { f: number; d: FojaData };

/** Hoja A y D: la piña del cuadro 0, con su etiqueta. En D, el dueño cambia. */
const HojaPina: React.FC<Hoja & { cierre: boolean }> = ({ f, d, cierre }) => {
  const b = d.beats, tx = d.textos;
  const tachon = cierre ? kf(f, b.rey_final, 'corto') : 0;
  return (
    <AbsoluteFill>
      <Nodo src={IMG.pina} cx={540} cy={760} alto={420} aspecto={ASP.pina} caida={0} />
      <Etiqueta x0={640} x1={900} y0={600} y1={644} ancla={{ x: 552, y: 584 }}>
        <Rotulo texto={tx.del_rey} x={664} y={[600, 644]} tam={44}>
          {!cierre ? <Subrayado k={kf(f, b.monopolio + 2, 'micro')} semilla="s06-del-rey" /> : <Tachon k={tachon} semilla="s06-del-rey-t" />}
        </Rotulo>
      </Etiqueta>
      {cierre ? (
        <Rotulo texto={tx.para_otros} x={664} y={[664, 708]} tam={44} cursiva peso={500} aMano k={kf(f, b.otros, 'medio')} />
      ) : (
        <>
          <FichaFoja texto={tx.ficha} f={f} sale={b.ficha_sale} />
          <Rotulo texto={tx.monopolio} x={96} y={[400, 444]} tam={44} k={kf(f, b.monopolio, 'corto')} />
          <Rotulo texto={tx.adelantos} x={96} y={[456, 492]} tam={36} k={kf(f, b.adelantaba, 'corto')} />
          {/* la pregunta la hace la pantalla; sale cuando entra el segundo rótulo */}
          {[tx.pregunta_1, tx.pregunta_2].map((p, i) => (
            <Rotulo key={p} texto={p} x={540} alinea="centro" y={i ? [1110, 1170] : [1040, 1100]} tam={56} peso={600} k={1 - kf(f, b.adelantaba, 'corto')} />
          ))}
        </>
      )}
    </AbsoluteFill>
  );
};

/** Hoja B · SF1 «El mercurio atrapa la plata»: la lámina del horno atenuada y el proceso en tres nodos. */
const HojaProceso: React.FC<Hoja> = ({ f, d }) => {
  const b = d.beats, tx = d.textos;
  const t = f / d.fps;
  // la gota: suspendida desde su aparición, cae en `largo` (14, tenso) hasta el cuenco y se aplasta 0,12 en el contacto
  const y0 = 372, yContacto = 748;
  const yGota = (c: number) => mix(y0, yContacto, tramo(c, b.gota_cae, b.contacto - b.gota_cae, 'tenso'));
  const vel = (yGota(f + 1) - yGota(f - 1)) * (d.fps / 2);
  const forma = f < b.contacto ? estiraCon(vel, 0.08) : por(impacto(t, b.contacto / d.fps, 0.12, 5), { sx: 1, sy: 1 });
  const aparece = kf(f, b.gota, 'micro');
  const cruce = kf(f, b.contacto, 'corto');
  const gris1 = kf(f, b.rastro1, 'corto');
  const gris2 = kf(f, b.calentaba, 'corto');
  const gris3 = kf(f, b.pina, 'corto');
  const vapor = tramo(f, b.calentaba, 14, 'natural') * 0.5 + tramo(f, b.vapor, 20, 'ligero') * 0.5;
  const vaporSale = 1 - tramo(f, b.vapor + 12, 24, 'natural');
  return (
    <AbsoluteFill>
      <Lamina id="s06-horno" caja={{ x: 0, y: 280, w: 1080, h: 960 }} tiras={[{ src: IMG.horno, w: (2688 * 960) / 1520 }]} alto={960}
        dx={-((2688 * 960) / 1520 - 1080)} atenua={kf(f, b.atenua, 'corto')} sombra="banda" />
      {/* nodo 1 · mineral molido */}
      <Nodo src={IMG.mineral} cx={NX} cy={500} alto={NODO_W / ASP.mineral} aspecto={ASP.mineral} k={kf(f, b.nodo1, 'medio')} gris={gris1} halo />
      <Rotulo texto={tx.nodo1} x={360} y={[464, 536]} tam={56} placa ancho={540} halo alfa={mix(1, 0.75, gris1)} k={kf(f, b.nodo1, 'corto')} />
      <Flecha tipo="flujo" id="s06-f1" desde={{ x: NX, y: 602 }} hasta={{ x: NX, y: 698 }} sagita={14} k={kf(f, b.flecha1, 'medio')} rastro={gris2} />
      <Rotulo texto={tx.verbo1} x={360} y={[622, 678]} tam={44} placa halo alfa={mix(1, 0.75, gris2)} k={kf(f, b.flecha1 + 10, 'corto')} />
      {/* nodo 2 · el cuenco nace en el contacto de la gota (cruce de 6 cuadros) */}
      <Nodo src={IMG.amalgama} cx={NX - 6} cy={800} alto={NODO_W / ASP.amalgama} aspecto={ASP.amalgama} k={cruce} gris={gris2} caida={0} halo />
      <Rotulo texto={tx.nodo2} x={360} y={[764, 836]} tam={56} placa ancho={540} halo alfa={mix(1, 0.75, gris2)} k={kf(f, b.nombre2, 'corto')} />
      <Volutas id="s06-vapor" x={NX + 34} y={740} ancho={110} alto={230} sube={vapor} alfa={vaporSale} t={t} />
      <Flecha tipo="flujo" id="s06-f2" desde={{ x: NX, y: 902 }} hasta={{ x: NX, y: 998 }} sagita={11} k={kf(f, b.calentaba, 'medio')} rastro={gris3} />
      <Rotulo texto={tx.verbo2} x={360} y={[922, 978]} tam={44} placa halo alfa={mix(1, 0.75, gris3)} k={kf(f, b.calentaba + 10, 'corto')} />
      {/* nodo 3 · la piña: el 4 de la curva; entra en `largo`, pesado */}
      <Nodo src={IMG.pina} cx={NX} cy={1100} alto={NODO_W / ASP.pina} aspecto={ASP.pina} k={kf(f, b.pina, 'largo')} caida={36} halo />
      <Rotulo texto={tx.nodo3} x={360} y={[1064, 1136]} tam={56} placa ancho={540} halo k={kf(f, b.pina + 4, 'corto')} />
      {/* la gota y su nombre, en la capa de arriba: cruza el nodo 1 y la flecha 1 al caer */}
      <Rotulo texto={tx.azogue} x={360} y={[344, 400]} tam={44} placa halo alfa={mix(1, 0.75, gris1)} k={kf(f, b.gota, 'corto')} />
      <GotaTinta id="s06-gota" x={NX} y={yGota(f) - (1 - aparece) * 16} sx={forma.sx} sy={forma.sy} alfa={aparece * (1 - cruce)} />
    </AbsoluteFill>
  );
};

/** Hoja C · SF2 «La piña sin quintar»: la ventana con el pan, la ruta, la recua, el quinto y el despojo. */
const HojaRuta: React.FC<Hoja> = ({ f, d }) => {
  const b = d.beats, tx = d.textos;
  const panK = (c: number) => tramo(c, b.pan, b.pan_dura, 'solemne');
  const dx = -PAN_TOTAL * panK(f);
  const pxCuadro = Math.abs(PAN_TOTAL * (panK(f + 0.5) - panK(f - 0.5)));
  const noche = f >= b.corte;
  // la recua: de la mina a la fundición (se queda un cuerpo antes de la marca, para dejarle lugar al sello)
  const camina = tramo(f, b.fundicion + 2, 41, 'pesado');
  const rx = mix(96, 425, camina);
  const moviendo = camina > 0 && camina < 1;
  const tachon = kf(f, b.sin_quintar, 'corto');
  const repaso = kf(f, b.dos, 'micro');
  return (
    <AbsoluteFill>
      {noche ? (
        <Lamina id="s06-noche" caja={VENTANA} tiras={[{ src: IMG.noche, w: VENTANA.w }]} alto={(VENTANA.w * 1520) / 2688} dy={-((VENTANA.w * 1520) / 2688 - VENTANA.h) / 2} />
      ) : (
        <Lamina id="s06-pan" caja={VENTANA} tiras={IMG.recorrido.map((src) => ({ src, w: TIRA }))} alto={VENTANA.h} dx={dx} desenfoque={pxCuadro * 0.15} solape={SOLAPE} />
      )}
      <Ruta x0={96} x1={900} y={1000} marcas={[96, 510, 900]} k={panK(f)} />
      <Rotulo texto={tx.mina} x={96} y={[1024, 1060]} tam={36} k={kf(f, b.pan, 'corto')} />
      <Rotulo texto={tx.fundicion} x={303} y={[1024, 1060]} tam={36} k={kf(f, b.fundicion, 'corto')} />
      <Rotulo texto={tx.almacen} x={900} alinea="der" y={[1024, 1060]} tam={36} k={kf(f, b.almacen, 'corto')} />
      <Figura cuadros={IMG.recua} cx={rx} base={996} alto={100} aspecto={ASP.recua} paso={(rx - 96) / 14} vaiven={moviendo ? 3 * Math.abs(Math.sin((rx - 96) / 22)) : 0} k={kf(f, b.fundicion, 'corto')} />
      <Rotulo texto={tx.recua} x={96} y={[1080, 1116]} tam={36} k={kf(f, b.fundicion + 3, 'corto')} />
      {/* el quinto: la parte del rey se desprende del camino; todavía es legal */}
      <Flecha tipo="flujo" id="s06-quinto" desde={{ x: 510, y: 1012 }} hasta={{ x: 548, y: 1148 }} sagita={-12} anchoCinta={16} k={kf(f, b.quinto, 'medio')} />
      <Rotulo texto={tx.quinto} x={560} y={[1120, 1168]} tam={48} k={kf(f, b.quinto + 10, 'corto')}>
        <Tachon k={tachon} repaso={repaso} semilla="s06-quinto" />
      </Rotulo>
      <Rotulo texto={tx.decima} x={900} alinea="der" y={[1190, 1222]} tam={32} peso={500} alfa={mix(1, 0.75, tachon)} k={kf(f, b.decima, 'corto')} />
      <Rotulo texto={tx.quintar} x={560} y={[1068, 1104]} tam={36} cursiva peso={500} k={vive(f, b.quintar, b.placa_sale)} />
      <SelloTinta x={510} y={1000} r={22} k={kf(f, b.sello, 'micro')} />
      {/* el despojo: la flecha se sale del camino antes del almacén; en su contacto, corte duro a la refinación */}
      <Flecha tipo="despojo" id="s06-despojo" desde={{ x: 717, y: 988 }} hasta={{ x: 717, y: 884 }} sagita={5} k={kf(f, b.despojo, 'medio')} />
      <Rotulo texto={tx.despojo} x={741} y={[900, 936]} tam={36} color={TINTA.despojo} k={kf(f, b.corte, 'corto')} />
      <Rotulo texto={tx.segun_ulloa} x={741} y={[944, 976]} tam={32} peso={500} alfa={0.75} k={kf(f, b.corte + 2, 'corto')} />
      <Rotulo texto={tx.quiroz} x={96} y={[868, 900]} tam={32} peso={500} alfa={0.75} k={kf(f, b.quiroz, 'corto')} />
      <Rotulo texto={tx.alcabala} x={741} y={[1068, 1104]} tam={36} color={TINTA.rojo} k={kf(f, b.dos + 2, 'corto')} />
      {/* la ley, escrita encima del camino justo antes de romperse */}
      {vive(f, b.prohibia, b.placa_sale, 'corto', 'corto') > 0 ? (
        <div style={{ position: 'absolute', left: 96 - 16, top: 368, width: 804 + 32, height: 104, background: TINTA.papel, boxShadow: `0 4px 10px ${TINTA.sombra}`, opacity: vive(f, b.prohibia, b.placa_sale, 'corto', 'corto') }}>
          <div style={{ position: 'absolute', left: 16, top: 12, fontFamily: fuente.libro, fontWeight: 600, fontSize: 36, color: TINTA.tinta, whiteSpace: 'nowrap' }}>{tx.ley_1}</div>
          <div style={{ position: 'absolute', left: 16, top: 58, fontFamily: fuente.libro, fontWeight: 500, fontSize: 32, color: TINTA.tinta, opacity: 0.75, whiteSpace: 'nowrap' }}>{tx.ley_2}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const S06: React.FC<{ data: FojaData }> = ({ data: d }) => {
  const f = useCurrentFrame();
  const b = d.beats;
  // los tres cruces del paño (`pasoAncho`, 36 cuadros: recorre más de 900 px)
  const cruces = [
    { k: kf(f, b.pano1, 'pasoAncho'), der: true },
    { k: kf(f, b.pano2, 'pasoAncho'), der: false },
    { k: kf(f, b.pano3, 'pasoAncho'), der: true },
  ];
  const hojas: React.ReactNode[] = [
    <HojaPina key="A" f={f} d={d} cierre={false} />,
    <HojaProceso key="B" f={f} d={d} />,
    <HojaRuta key="C" f={f} d={d} />,
    <HojaPina key="D" f={f} d={d} cierre />,
  ];
  // la hoja vigente: la última cuyo cruce ya empezó; mientras cruza, la vieja delante del paño y la nueva detrás
  const i = cruces.filter((c) => c.k > 0).length;
  const enCruce = i > 0 && cruces[i - 1].k < 1 ? cruces[i - 1] : null;
  const br = enCruce ? barrido(enCruce.k, PANO.ancho, enCruce.der) : null;
  return (
    <AbsoluteFill style={{ background: TINTA.papel, overflow: 'hidden' }}>
      <Papel />
      {br ? (
        <>
          <AbsoluteFill style={{ clipPath: br.vieja }}>{hojas[i - 1]}</AbsoluteFill>
          <AbsoluteFill style={{ clipPath: br.nueva }}>{hojas[i]}</AbsoluteFill>
        </>
      ) : (
        hojas[i]
      )}
      {/* las marcas fijas de la foja: quietas desde el cuadro 0 */}
      <Riel marcas={d.riel} />
      <Folio n={d.folio} />
      <Rubrica k={kf(f, b.rubrica, 18, 'ligero')} />
      <FolioSiguiente n={d.folio + 1} k={kf(f, b.folio_sig, 8, 'ligero')} />
      <SubtitulosFoja c={f} palabras={d.subtitulos} />
      {enCruce && br ? <Cortina id="s06-pano" centro={br.centro} ancho={PANO.ancho} imagen={{ src: IMG.pella, ...PANO.imagen }} haciaDerecha={enCruce.der} /> : null}
      <Banda data={d} />
    </AbsoluteFill>
  );
};
