/**
 * sh01 · V1b · los planos del animatic (guion recortado a ~2:00 y gráficos al nivel de sh03, Karma 17-dic). Una fila por plano
 * de `videos/shorts/ep1/sh01/planos.md`. Todo en segundos ESTIMADOS (`tiempos.ts` los lleva a la voz real). Lienzo 1080 × 1920.
 *
 * Vocabulario de sh03 (parte 2, ronda 2 «pulido»): personajes del elenco a color y de medio cuerpo, cortados por el cuadro; fondos
 * con material (muro de sillares, mesa con veta, papel con fibra) y viñeta; sombras de contacto; objetos del elenco (libro, bolsa,
 * corona, sitial); rótulos con hilo al objeto; planos cercanos con corte duro; la cámara se mueve solo con motivo.
 * Caras: Ulloa, Vega y las autoridades van con `sinRostro` (biblia §13). Los trabajadores y los mineros son figuras genéricas.
 */
import { tramo, mix, clamp, arqueo, impacto, asienta } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { Colocada } from '../sh03v3/personajes2/Personaje2';
import { bolsaObj, corona2, libro2, sitial2 } from '../sh03v3/personajes2/objetos2';
import {
  anclaDe, Barra, Columna, Fondo, FondoSalon, FONDO3, Frasco, H, Liso, MERCURIO, Moneda, MuroMesa, OCRE, Persona, PLATA, ReglaTinta, Rot,
  SombraContacto, Subraya, Texto, tono, W,
} from './comun';
import { MapaAmerica, MapaVirreinato1758 } from './Mapa1758';

type P = React.FC<{ t: number }>;
export type Plano = { id: string; desde: number; C: P };

const k = (t: number, a: number, d: number, p: Parameters<typeof tramo>[3] = 'natural') => tramo(t, a, d, p);
const enArco = (a: [number, number], b: [number, number], q: number, alto = 160): [number, number] =>
  [mix(a[0], b[0], q), mix(a[1], b[1], q) - arqueo(q, alto)];
/** cámara: empuje lento hacia (cx, cy) con motivo (se anota en planos.md) */
const Camara: React.FC<{ z: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ z, cx = 540, cy = 960, children }) => (
  <g transform={`translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);

const MESA = 1240; // borde de la mesa del gobernador (MuroMesa)
const PAPEL = Liso;

/* ───────── piezas propias ───────── */

/** El cerro de Santa Bárbara: masa con estratos, la boca del socavón con su marco de madera (estribos), sin pueblo (regla 21). */
const Cerro: React.FC<{ x?: number; y?: number; s?: number; sello?: number; boca?: number }> = ({ x = 540, y = 1300, s = 1, sello = 0, boca = 1 }) => {
  const cerro = 'M-760 520L-520 -120L-400 -40L-180 -470L-60 -380L60 -560L250 -260L380 -330L760 520Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={cerro} fill={tono(FONDO3.cerro, TINTA.tinta, 0.22)} stroke={FONDO3.lineaMedia} strokeWidth={5} />
      {/* estratos y relieve */}
      <path d="M-560 60Q-300 -10 -60 40T420 0M-640 260Q-320 200 0 250T660 220M-300 -200Q-180 -250 -80 -220M120 -330Q220 -300 300 -240"
        fill="none" stroke={FONDO3.lineaLejos} strokeWidth={4} opacity={0.7} />
      <path d="M60 -560L250 -260L380 -330L760 520H200Q260 100 60 -560Z" fill={TINTA.tinta} opacity={0.07} />
      {/* desmonte bajo la boca */}
      <path d="M-260 520Q-150 330 0 330Q150 330 260 520Z" fill={tono(FONDO3.cerro, TINTA.tinta, 0.12)} stroke={FONDO3.lineaMedia} strokeWidth={4} />
      {/* la boca: estribos de madera y el vano oscuro */}
      <path d="M-120 340V120H120V340Z" fill={TINTA.tinta} opacity={0.55 + 0.45 * boca} />
      <path d="M-150 350V90H150V350M-170 90H170" fill="none" stroke="#8E6A46" strokeWidth={30} />
      <path d="M-150 350V90H150V350M-170 90H170" fill="none" stroke={TINTA.tinta} strokeWidth={4} />
      {sello > 0.002 ? (
        <g transform={`translate(0 ${-10 - (1 - sello) * 300})`} opacity={clamp(sello * 3)}>
          <Colocada fig={corona2(true)} x={0} y={0} s={2.1} />
        </g>
      ) : null}
    </g>
  );
};

/** Pila de mineral molido con su sombra. */
const Mineral: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <SombraContacto x={0} y={6} rx={330} />
    <path d="M-320 0Q-200 -150 -40 -170Q140 -180 320 0Z" fill="#8C7A66" stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
    {[-180, -90, 20, 120, 210, -40, 70].map((dx, i) => <circle key={i} cx={dx} cy={-40 - (i % 3) * 38} r={7} fill={TINTA.tinta} opacity={0.35} />)}
  </g>
);

/** Silueta pequeña de un trabajador con chullo (para la grilla de 150: legible a 30 px). */
const Trabajadorcito: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-16 -36Q-16 -54 0 -56Q16 -54 16 -36Z" fill={OCRE} stroke={TINTA.tinta} strokeWidth={3} />
    <circle cx={0} cy={-28} r={11} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={3} />
    <path d="M-19 16Q-19 -12 0 -13Q19 -12 19 16Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={3} />
  </g>
);

/** El muro del despacho, arriba, más oscuro: el nivel de «más arriba». */
const NivelAlto: React.FC<{ y0: number; y1: number; luz: number }> = ({ y0, y1, luz }) => (
  <g>
    <rect x={0} y={y0} width={W} height={y1 - y0} fill={tono(FONDO3.palacio, TINTA.tinta, 0.55 * (1 - luz))} />
    <path d={`M0 ${y1}H${W}`} stroke={TINTA.tinta} strokeWidth={8} />
    <rect x={0} y={y1} width={W} height={28} fill={TINTA.tinta} opacity={0.12} />
  </g>
);

const AUTORIDADES = [150, 400, 680, 930];
/** «Las más altas autoridades»: cuatro, de tinta, sin rostro ni insignia. `pose` las cambia todas. */
const Autoridades: React.FC<{ y: number; s?: number; luz: number; pose?: string }> = ({ y, s = 0.5, luz, pose = 'quieto' }) => (
  <g>
    {AUTORIDADES.map((x, i) => (
      <g key={i}>
        <SombraContacto x={x} y={y + 586 * s} rx={110 * s} op={luz} />
        <Persona tipo="virrey" pose={pose} x={x} y={y + (i % 2) * 16} s={s} mira={i < 2 ? 1 : -1} sinRostro sombra={0.55 + 0.3 * (1 - luz)} op={0.55 + 0.45 * luz} opciones={{ entero: true }} />
      </g>
    ))}
  </g>
);

const FICHA_VEGA = { texto: 'Pablo de la Vega y Bárcena', linea2: 'gobernador interino · 1755-1758' };
const FICHA_ULLOA = { texto: 'Antonio de Ulloa', linea2: 'marino del rey · gobernador, nov. 1758' };

/* ───────── A · ancla, escena y promesa (0–20,0) ───────── */

const A1A3: P = ({ t }) => <MapaVirreinato1758 t={t} />;

/** A4 · «llega un nuevo gobernador: el marino Antonio de Ulloa» · entra por el arco del despacho (la llegada). */
const A4: P = ({ t }) => {
  const kE = k(t, 6.9, 1.6, 'pesado');
  return (
    <g>
      <FondoSalon cx={540} piso={1560} e={1.05} />
      <SombraContacto x={mix(540, 520, kE)} y={1560} rx={170} op={kE} />
      <Persona tipo="castelfuerte" x={mix(540, 520, kE)} y={mix(900, 820, kE)} s={mix(0.7, 1.05, kE)} sinRostro op={clamp(kE * 2)} />
      <Rot t={t} desde={8.3} x={540} y={220} {...FICHA_ULLOA} ancla={[520, 560]} />
    </g>
  );
};

/** A5 · «Y el que se va, Pablo de la Vega, no le entrega las cuentas» · Vega sale; Ulloa tiende la mano vacía. */
const A5: P = ({ t }) => {
  // camina hasta el borde mientras se lee su ficha; sale cuando la ficha se va
  const xV = mix(720, 900, k(t, 10.4, 2.6, 'natural')) + mix(0, 460, k(t, 13.5, 0.9, 'ligero'));
  return (
    <g>
      <MuroMesa borde={MESA} />
      <Persona tipo="funcionario" x={xV} y={720} s={0.95} mira={1} sinRostro />
      <Persona tipo="castelfuerte" x={210} y={700} s={1} mira={1} sinRostro pose="quieto" />
      {/* donde iban los libros: el hueco punteado sobre la mesa */}
      <g opacity={k(t, 12.4, 0.5)}>
        {[430, 640].map((x) => <rect key={x} x={x - 90} y={MESA - 170} width={180} height={190} rx={8} fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeDasharray="16 12" />)}
      </g>
      <Rot t={t} desde={11.0} x={600} y={160} {...FICHA_VEGA} ancla={[Math.min(xV, 900), 560]} sale={13.4} />
    </g>
  );
};

/** A6 · «Ulloa iba a descubrir cuánto ganaba Vega.» · cerca: la bolsa de Vega queda en la mesa, en sombra. */
const A6: P = ({ t }) => {
  const kL = k(t, 14.4, 1.2, 'solemne');
  return (
    <g>
      <Camara z={mix(1, 1.08, kL)} cx={600} cy={1100}>
        <MuroMesa borde={1000} />
        <SombraContacto x={640} y={1300} rx={170} />
        <Colocada fig={bolsaObj('llena')} x={640} y={1300} s={1.3} />
        <rect x={0} y={0} width={W} height={H} fill={TINTA.tinta} opacity={0.42 * (1 - kL)} />
      </Camara>
    </g>
  );
};

/** A7 · «Y quiénes, más arriba, lo dejaban.» [1,2] · la cámara sube del despacho al nivel alto, que sigue a oscuras. */
const A7: P = ({ t }) => {
  const kC = k(t, 16.9, 1.6, 'pesado');
  return (
    <g transform={`translate(0 ${mix(-900, 0, kC)})`}>
      <NivelAlto y0={0} y1={1000} luz={0} />
      <g opacity={k(t, 17.8, 0.8)}><Autoridades y={430} luz={0} s={0.5} /></g>
      <g transform="translate(0 1000)"><MuroMesa borde={MESA} /></g>
    </g>
  );
};

/* ───────── B · la mina, el rey y el gobernador (20,0–51,6) ───────── */

/** B1 · «En Huancavelica estaba la mina de Santa Bárbara,» */
const B1: P = ({ t }) => (
  <g>
    <PAPEL x={0} y={0} width={W} height={H} fill={FONDO3.cielo} />
    <Camara z={mix(1, 1.06, k(t, 20.1, 3.3, 'solemne'))} cx={540} cy={1500}>
      <rect x={0} y={1640} width={W} height={300} fill={FONDO3.campo} />
      <Cerro boca={k(t, 21.5, 0.6)} />
    </Camara>
    <Rot t={t} desde={21.2} x={540} y={300} texto="mina de Santa Bárbara" linea2="Huancavelica" ancla={[540, 1440]} />
  </g>
);

/** B2 · «la única mina importante de mercurio en toda América.» */
const B2: P = ({ t }) => (
  <g>
    <MapaAmerica t={t} t0={23.4} />
    <Rot t={t} desde={25.2} x={540} y={1560} texto="mercurio" linea2="«azogue» en los papeles de la época" />
  </g>
);

/** B3 · «Con el mercurio se refinaba la plata,» · la gota cae en el mineral (líquido: 0,12) y sale la plata. */
const B3: P = ({ t }) => {
  const kC = k(t, 27.2, 0.7, 'tenso');
  const im = impacto(t, 27.9, 0.12);
  const kB = k(t, 28.5, 0.8, 'natural');
  return (
    <g>
      <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
      <Mineral x={540} y={1300} op={1 - kB} />
      {kB < 0.4 ? (
        <g transform={`translate(540 ${mix(260, 1150, kC)}) scale(${im.sx} ${im.sy})`} style={{ transformOrigin: '0 40px' }}>
          <path d="M0 -90Q60 -8 52 26A52 52 0 0 1 -52 26Q-60 -8 0 -90Z" fill={MERCURIO} stroke={TINTA.tinta} strokeWidth={6} />
          <path d="M-20 0Q-24 -20 -10 -40" stroke={TINTA.luz} strokeWidth={8} strokeLinecap="round" fill="none" />
        </g>
      ) : null}
      {kB > 0.002 ? <g opacity={kB} transform={`translate(0 ${(1 - kB) * 30})`}><SombraContacto x={540} y={1300} rx={200} /><Barra x={540} y={1250} s={2.4} /></g> : null}
      <Rot t={t} desde={27.4} x={300} y={420} texto="mercurio" ancla={[520, 560]} sale={28.6} />
      <Rot t={t} desde={28.9} x={540} y={1450} texto="plata" />
    </g>
  );
};

/** B4 · «y de la plata vivía el imperio español.» [1,0] · la barra sube en arco a la corona. */
const B4: P = ({ t }) => {
  const q = k(t, 29.8, 1.6, 'pesado');
  const [x, y] = enArco([540, 1300], [540, 820], q, 160);
  return (
    <g>
      <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
      <Colocada fig={corona2(false)} x={540} y={620} s={1.15} />
      <Barra x={x} y={y} s={mix(2.4, 1.2, q)} />
      <Rot t={t} desde={30.4} x={540} y={200} texto="imperio español" />
    </g>
  );
};

/** B5 · «La mina era del rey:» · el sello de la corona cae sobre la boca de la mina (desde arriba: no se deforma). */
const B5: P = ({ t }) => (
  <g>
    <PAPEL x={0} y={0} width={W} height={H} fill={FONDO3.cielo} />
    <rect x={0} y={1640} width={W} height={300} fill={FONDO3.campo} />
    <Cerro sello={k(t, 33.6, 0.5, 'tenso')} />
    <Rot t={t} desde={34.2} x={540} y={300} texto="monopolio del rey" ancla={[540, 1260]} />
  </g>
);

/** B6 · «solo el rey podía comprar ese mercurio y repartirlo entre los mineros de plata.» */
const MINEROS = [200, 540, 880];
const Cadena: React.FC<{ t: number; v1?: number; v2?: number; frascos?: boolean }> = ({ t, v1 = 35.6, v2 = 37.4, frascos = true }) => {
  const k1 = k(t, v1, 1.4);
  const k2 = k(t, v2, 1.3);
  return (
    <g>
      <g transform="translate(220 560) scale(0.36)"><Cerro x={0} y={0} /></g>
      <Colocada fig={corona2(true)} x={790} y={540} s={1.35} />
      <path d="M380 560Q560 500 690 540" fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeDasharray="14 12" />
      {frascos ? [0, 1, 2].map((i) => {
        const [fx, fy] = enArco([260, 600], [740 + i * 50, 600], clamp(k1 * 1.25 - i * 0.12), 120);
        return k1 > 0.002 && k2 < 0.02 ? <Frasco key={i} x={fx} y={fy} s={0.75} /> : null;
      }) : null}
      {frascos ? MINEROS.map((mx, i) => {
        const [fx, fy] = enArco([790, 620], [mx + 90, 1180], k2, 120);
        return k2 > 0.002 ? <Frasco key={`b${i}`} x={fx} y={fy} s={0.75} /> : null;
      }) : null}
    </g>
  );
};
const B6: P = ({ t }) => (
  <g>
    <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
    <Cadena t={t} />
    {MINEROS.map((x, i) => (
      <g key={i} opacity={k(t, 36.8 + i * 0.15, 0.4)}>
        <Persona tipo="comerciante" x={x} y={1150} s={0.58} mira={i === 2 ? -1 : 1} />
      </g>
    ))}
    <Rot t={t} desde={37.6} x={540} y={1620} texto="mineros de plata" />
  </g>
);

/** B7 · «El gobernador la vigilaba en nombre del rey,» · entra el sitial (el cargo) entre la corona y la mina. */
const B7: P = ({ t }) => {
  const kS = k(t, 39.4, 0.5, 'pesado');
  const kL = k(t, 40.6, 1.0);
  return (
    <g>
      <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
      <Cadena t={t} frascos={false} />
      {kL > 0.002 ? <path d={`M760 700L${mix(760, 620, kL)} ${mix(700, 1080, kL)}`} fill="none" stroke={TINTA.tinta} strokeWidth={7} strokeDasharray="18 14" strokeLinecap="round" /> : null}
      {kL > 0.002 ? <path d={`M460 1080L${mix(460, 300, kL)} ${mix(1080, 720, kL)}`} fill="none" stroke={TINTA.tinta} strokeWidth={7} strokeDasharray="18 14" strokeLinecap="round" /> : null}
      {kS > 0.002 ? <g opacity={kS}><SombraContacto x={540} y={1420} rx={150} /><Colocada fig={sitial2(false)} x={540} y={1420 + (1 - kS) * 30} s={0.75} /></g> : null}
      <Rot t={t} desde={39.8} x={540} y={1560} texto="gobernador" linea2="en nombre del rey" ancla={[540, 1150]} />
    </g>
  );
};

const LIBROS = [
  { x: 220, t: 43.4, r: 'tesorería' },
  { x: 540, t: 44.2, r: 'gremio de mineros' },
  { x: 860, t: 45.1, r: 'azogue' },
];
/** B8 · «y llevaba tres cuentas: la del tesoro, la de los mineros y la del mercurio.» [1,0] · caen tres libros (libro: 0,05). */
const B8: P = ({ t }) => (
  <g>
    <MuroMesa borde={MESA} />
    {LIBROS.map((l, i) => {
      const q = k(t, l.t, 0.35, 'tenso');
      const im = impacto(t, l.t + 0.35, 0.05);
      return q > 0.002 ? (
        <g key={l.r}>
          <SombraContacto x={l.x} y={MESA + 120} rx={150 * q} />
          <g transform={`translate(${l.x} ${mix(400, MESA + 120, q)}) scale(${0.9 * im.sx} ${0.9 * im.sy})`}><Colocada fig={libro2(false)} x={0} y={0} /></g>
          <Rot t={t} desde={l.t + 0.25} x={l.x} y={660 + i * 130} texto={l.r} ancla={[l.x, MESA - 80]} />
        </g>
      ) : null;
    })}
  </g>
);

/** B9 · «Sin esas cuentas, nadie podía saber qué había pasado por sus manos.» · los libros se vacían; monedas y frascos cruzan la mesa sin que nadie los anote. */
const B9: P = ({ t }) => {
  const kV = k(t, 47.2, 0.6);
  const kM = k(t, 48.6, 2.2);
  return (
    <g>
      <MuroMesa borde={MESA} />
      {LIBROS.map((l) => (
        <g key={l.r}>
          <g opacity={1 - kV} transform={`translate(${l.x} ${MESA + 120}) scale(0.9)`}><Colocada fig={libro2(false)} x={0} y={0} /></g>
          <rect x={l.x - 135} y={MESA - 85} width={270} height={200} rx={10} fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeDasharray="16 12" opacity={kV} />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => {
        const [x, y] = enArco([-60, MESA - 300], [1140, MESA - 260], clamp(kM * 1.4 - i * 0.13), 220);
        return kM > 0.01 ? (i % 2 ? <Frasco key={i} x={x} y={y} s={0.8} /> : <Moneda key={i} x={x} y={y} r={40} />) : null;
      })}
    </g>
  );
};

/* ───────── C · lo que escondía el desorden y la cifra (51,6–78,7) ───────── */

const Papeles: React.FC<{ q: number }> = ({ q }) => (
  <g>
    {Array.from({ length: 11 }, (_, i) => {
      const qq = clamp(q * 1.6 - i * 0.07);
      const x = 140 + ((i * 337) % 800);
      const y = 520 + ((i * 263) % 1100);
      return qq > 0.01 ? (
        <g key={i} transform={`translate(${x} ${mix(y - 360, y, qq)}) rotate(${((i * 47) % 60) - 30})`}>
          <rect x={-120} y={-80} width={240} height={160} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} />
          <path d="M-90 -40H80M-90 -5H60M-90 30H70" stroke={TINTA.medio} strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : null;
    })}
  </g>
);

/** C1 · «En lugar de las cuentas, Vega dejó un desorden enorme.» · la mesa desde arriba; los papeles caen en cascada (papel: 0,025). */
const C1: P = ({ t }) => (
  <g>
    <PAPEL x={0} y={0} width={W} height={H} fill={FONDO3.plaza} />
    <Papeles q={k(t, 51.8, 1.6)} />
  </g>
);

/** C2 · «Ulloa escribió lo que escondía ese desorden: fraudes contra el rey.» · la hoja limpia encima; la pluma escribe. */
const C2: P = ({ t }) => {
  const kH = k(t, 55.1, 0.4, 'ligero');
  const kP = k(t, 55.4, 2.6);
  const px = mix(260, 820, (kP * 5) % 1), py = 760 + Math.floor(kP * 5) * 90;
  return (
    <g>
      <PAPEL x={0} y={0} width={W} height={H} fill={FONDO3.plaza} />
      <Papeles q={1} />
      <rect x={0} y={0} width={W} height={H} fill={TINTA.tinta} opacity={0.12} />
      <g opacity={kH}>
        <SombraContacto x={560} y={1440} rx={380} />
        <rect x={180} y={560} width={720} height={880} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
        <text x={540} y={660} textAnchor="middle" fontFamily={fuente.imprentaItalica} fontSize={44} fill={TINTA.tinta}>Relación de gobierno</text>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M240 ${770 + i * 90}H${mix(240, 840, clamp(kP * 5 - i))}`} stroke={TINTA.sombra} strokeWidth={6} strokeLinecap="round" />)}
      </g>
      {kP > 0.002 && kP < 0.999 ? (
        <g transform={`translate(${px} ${py}) rotate(30)`}>
          <path d="M0 0L-12 -40Q-30 -200 40 -300Q30 -180 12 -40Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ) : null}
      <Rot t={t} desde={55.2} x={540} y={400} texto="Ulloa, 1763" />
      <Rot t={t} desde={57.4} x={540} y={1520} texto="fraudes contra el rey" />
    </g>
  );
};

/** C3 · «El mercurio del rey se había vuelto un negocio privado.» · los frascos con sello se desvían de la corona a una bolsa. */
const C3: P = ({ t }) => {
  const k1 = k(t, 59.0, 1.3);
  const k2 = k(t, 60.4, 1.0, 'pesado');
  return (
    <g>
      <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
      <g transform="translate(200 760) scale(0.34)"><Cerro x={0} y={0} /></g>
      <g opacity={1 - 0.5 * k2}><Colocada fig={corona2(true)} x={860} y={700} s={2.0} /></g>
      <SombraContacto x={540} y={1460} rx={160} />
      <Colocada fig={bolsaObj(k2 > 0.6 ? 'abierta' : 'llena')} x={540} y={1460} s={1.2} />
      {[0, 1, 2].map((i) => {
        const qq = clamp(k1 * 1.3 - i * 0.12);
        const p1 = enArco([260, 780], [640, 760], qq, 100);
        const p = k2 > 0.002 ? enArco(p1, [520 + i * 20, 1300], k2, 60) : p1;
        return qq > 0.01 ? <Frasco key={i} x={p[0] + i * 30} y={p[1]} s={0.8} /> : null;
      })}
      <Rot t={t} desde={60.8} x={540} y={1600} texto="negocio privado" />
    </g>
  );
};

/** C4 · «¿Y cuánto sacaba Vega con eso? Según el mismo Ulloa, más de treinta mil pesos al año.» */
const C4: P = ({ t }) => {
  const kC = k(t, 63.3, 0.4);
  const kL = k(t, 65.2, 1.8, 'pesado');
  return (
    <g>
      <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
      <Persona tipo="funcionario" x={300} y={760} s={1.0} sinRostro />
      <g opacity={kC}>
        <SombraContacto x={800} y={1700} rx={110} />
        <Columna x={800} base={1680} alto={1260} k={kL} r={62} contorno />
      </g>
      <Rot t={t} desde={66.6} x={560} y={150} texto="más de 30 000 pesos al año" />
      <Texto x={780} y={380} texto="según Ulloa" tam={44} k={k(t, 67.0, 0.4)} halo={OCRE} familia={fuente.mono} peso={600} />
      <Subraya x0={645} x1={915} y={398} k={k(t, 67.4, 0.5, 'tenso')} />
    </g>
  );
};

/** C5 · «Un trabajador libre de la mina ganaba unos doscientos pesos al año.» */
const C5: P = ({ t }) => (
  <g>
    <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
    <Persona tipo="tributario" pose="entrega" x={540} y={760} s={1.15} opciones={{ monedas: Math.round(4 * k(t, 70, 0.6)) }} />
    <Rot t={t} desde={70.8} x={540} y={200} texto="unos 200 pesos al año" linea2="4 pesos a la semana" ancla={[540, 1000]} />
  </g>
);

/** C6 · «Vega sacaba en un año lo que ciento cincuenta trabajadores juntos.» [1,5] · misma escala; 150 se llenan por filas. */
const C6: P = ({ t }) => {
  const kF = k(t, 73.6, 0.4);
  const kG = k(t, 74.4, 3.0);
  const filas = Math.ceil(15 * kG);
  const out: React.ReactNode[] = [];
  for (let f = 0; f < filas; f++) for (let c = 0; c < 10; c++) out.push(<Trabajadorcito key={f * 10 + c} x={355 + c * 64} y={480 + f * 82} s={1.05} />);
  return (
    <g>
      <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
      <SombraContacto x={160} y={1720} rx={100} />
      <Columna x={160} base={1700} alto={1260} k={1} r={60} />
      <Rot t={t} desde={73.5} x={160} y={250} texto="Vega" />
      <g opacity={kF}>
        <rect x={355 - 30} y={1700 - 1260 / 150} width={60} height={1260 / 150 + 6} fill={PLATA} stroke={TINTA.tinta} strokeWidth={3} />
      </g>
      {out}
    </g>
  );
};

/* ───────── D · las barras y el golpe (78,7–102,0) ───────── */

/** D1 · «Y gobernó así unos tres años.» · tres columnas, una por año (sin total: sería un cálculo nuestro). */
const D1: P = ({ t }) => (
  <g>
    <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
    {[0, 1, 2].map((i) => (
      <g key={i} opacity={k(t, 79.1 + i * 0.5, 0.3)}>
        <SombraContacto x={250 + i * 290} y={1640} rx={90} />
        <Columna x={250 + i * 290} base={1620} alto={1000} k={k(t, 79.1 + i * 0.5, 0.6, 'pesado')} r={56} />
      </g>
    ))}
    <Rot t={t} desde={79.6} x={540} y={300} texto="1755-1758" />
  </g>
);

const Y_AUT = 420; // cuello de las autoridades (330 → 420: las cabezas entran al área segura, bajo la marca de agua)
const S_AUT = 0.72;
const palmas = AUTORIDADES.map((x, i) => anclaDe('virrey', 'cobra', 'palmaD', x, Y_AUT + (i % 2) * 16, S_AUT, i < 2 ? 1 : -1));

/** D2–D3 · «Según Ulloa, las más altas autoridades permitían esa ganancia. ¿Por qué? Porque recibían regalos: barras de plata.» */
const D2D3: P = ({ t }) => {
  const kC = k(t, 81.4, 1.4, 'pesado');
  const kLuz = k(t, 82.8, 0.8);
  const kMano = k(t, 85.4, 0.6);
  return (
    <g>
      <g transform={`translate(0 ${mix(-500, 0, kC)})`}>
        <NivelAlto y0={-600} y1={1000} luz={kLuz} />
        <g transform="translate(0 1000)"><MuroMesa borde={300} /></g>
        <Autoridades y={Y_AUT} s={S_AUT} luz={kLuz} pose={kMano > 0.5 ? 'cobra' : 'quieto'} />
        <g opacity={k(t, 83.6, 0.6)}>
          <SombraContacto x={540} y={1850} rx={100} />
          <Columna x={540} base={1820} alto={620} k={1} r={62} />
        </g>
      </g>
      <Rot t={t} desde={83} x={540} y={890} texto="las más altas autoridades" />
      {palmas.map((pm, i) => {
        const q = k(t, 86.2 + i * 0.4, 1.3, 'pesado');
        const [x, y] = enArco([540, 1980], [pm[0], pm[1] - 24], q, 300);
        return q > 0.002 ? <Barra key={i} x={x} y={y} s={0.55} /> : null;
      })}
    </g>
  );
};

/** D4 · «Las recibían por el día de su santo, la fiesta del santo de su nombre,» · la barra con cinta sobre la hoja del santoral. */
const D4: P = ({ t }) => (
  <g>
    <PAPEL x={0} y={0} width={W} height={H} fill={FONDO3.plaza} />
    <g opacity={k(t, 89.4, 0.4)}>
      <SombraContacto x={540} y={1200} rx={330} />
      <rect x={230} y={360} width={620} height={840} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
      <text x={540} y={480} textAnchor="middle" fontFamily={fuente.imprenta} fontSize={60} fill={TINTA.tinta}>Santoral</text>
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M300 ${570 + i * 90}H${i === 2 ? 780 : 700}`} stroke={i === 2 ? TINTA.rojo : TINTA.medio} strokeWidth={i === 2 ? 9 : 6} strokeLinecap="round" />)}
    </g>
    <g transform={`translate(0 ${mix(-560, 0, k(t, 88.6, 0.6, 'tenso'))})`}>
      <SombraContacto x={540} y={1440} rx={220} />
      <Barra x={540} y={1380} s={2.4} />
      <path d="M360 1340Q540 1240 720 1340M540 1290L470 1450M540 1290L610 1450" fill="none" stroke={TINTA.rojo} strokeWidth={16} strokeLinecap="round" />
    </g>
    <Rot t={t} desde={89.8} x={540} y={1580} texto="el día de su santo" />
  </g>
);

const CITA = ['«recibían regalos en la forma', 'de barras de plata por el día', 'de su santo o cuando quiera', 'que enfrentaban alguna', 'dificultad»'];
/** D5 · «o cada vez que tenían alguna dificultad.» [1,0] · la cita textual, quieta, con su página. */
const D5: P = ({ t }) => (
  <g>
    <PAPEL x={0} y={0} width={W} height={H} fill={TINTA.luz} />
    <path d="M110 560V1110" stroke={TINTA.rojo} strokeWidth={10} />
    {CITA.map((l, i) => <Texto key={i} x={150} y={640 + i * 100} texto={l} tam={62} ancla="start" familia={fuente.libro} k={k(t, 92.3 + i * 0.3, 0.45)} />)}
    <Texto x={936} y={1260} texto="Quiroz 2013, p. 85" tam={40} ancla="end" k={k(t, 94.2, 0.5)} familia={fuente.maquina} />
  </g>
);

/**
 * D6–D7 · EL GOLPE: «Los que tenían que frenar el abuso… eran los que recibían la plata.» [SILENCIO 1,6]
 * Abajo, la columna de Vega; arriba, las autoridades. Con «frenar», la vara de la justicia cruza entre los dos niveles, en sus
 * manos. Con «recibían la plata», las barras pasan por ENCIMA de la vara y caen en esas mismas palmas. El cuadro más oscuro y el
 * de mayor contraste del short (Estructura); después, quieto, la luz baja en el silencio.
 */
const D6D7: P = ({ t }) => {
  const kV = k(t, 96.5, 0.8, 'pesado');
  const kL = k(t, 100.7, 0.9);
  return (
    <g>
      <NivelAlto y0={0} y1={1000} luz={0.6} />
      <g transform="translate(0 1000)"><MuroMesa borde={240} /></g>
      <rect x={0} y={1000} width={W} height={920} fill={TINTA.tinta} opacity={0.38} />
      <Autoridades y={Y_AUT} s={S_AUT} luz={1} pose="cobra" />
      <SombraContacto x={540} y={1850} rx={100} />
      <Columna x={540} base={1820} alto={700} k={1} r={62} />
      {/* la vara de la justicia: el freno */}
      {kV > 0.002 ? (
        <g>
          <path d={`M${mix(540, 70, kV)} 1040H${mix(540, 1010, kV)}`} stroke="#8E6A46" strokeWidth={34} strokeLinecap="round" />
          <path d={`M${mix(540, 70, kV)} 1040H${mix(540, 1010, kV)}`} stroke={TINTA.tinta} strokeWidth={34} strokeLinecap="round" opacity={0.35} />
        </g>
      ) : null}
      {palmas.map((pm, i) => {
        const q = k(t, 98.6 + i * 0.2, 1.2, 'pesado');
        const [x, y] = enArco([540, 1100], [pm[0], pm[1] - 24], q, 360);
        return q > 0.002 ? <Barra key={i} x={x} y={y} s={0.55} /> : null;
      })}
      <rect x={0} y={0} width={W} height={H} fill={TINTA.tinta} opacity={0.22 * kL} />
    </g>
  );
};

/* ───────── E · qué les pasó (102,0–122,0) ───────── */

/** E1–E2 · «¿Y alguna vez castigaron a Vega por lo que ganó? El historiador Alfonso Quiroz no registra ningún juicio contra él.» */
const E1E2: P = ({ t }) => {
  const kS = k(t, 107.6, 0.35, 'tenso');
  return (
    <g>
      <PAPEL x={0} y={0} width={W} height={H} fill={OCRE} />
      <Persona tipo="funcionario" x={540} y={940} s={1.0} sinRostro />
      <Rot t={t} desde={102.4} x={540} y={140} {...FICHA_VEGA} />
      {kS > 0.002 ? (
        <g transform={`translate(540 560) rotate(-8) scale(${mix(1.3, 1, kS)})`} opacity={kS}>
          <rect x={-340} y={-64} width={680} height={116} fill={TINTA.luz} fillOpacity={0.6} stroke={TINTA.rojo} strokeWidth={10} rx={8} />
          <Texto x={0} y={16} texto="sin juicio registrado" tam={54} color={TINTA.rojo} familia={fuente.mono} peso={600} />
        </g>
      ) : null}
      <Texto x={540} y={700} texto="Quiroz 2013, pp. 84-87" tam={34} k={k(t, 105.8, 0.5)} halo={OCRE} />
    </g>
  );
};

/** E3 · «¿Y Ulloa? Él no entró en esa costumbre.» · en su mesa, empuja la barra fuera del cuadro. */
const E3: P = ({ t }) => {
  const q = k(t, 111, 1.0, 'natural');
  return (
    <g>
      <MuroMesa borde={MESA} />
      <Persona tipo="castelfuerte" x={540} y={620} s={1.0} sinRostro />
      <SombraContacto x={mix(560, 1300, q)} y={MESA + 160} rx={160} />
      <Barra x={mix(560, 1300, q)} y={MESA + 120} s={1.5} />
    </g>
  );
};

/** E4–E5 · «En Huancavelica, los mineros solían hacerle regalos al gobernador. Ulloa rechazó y prohibió esos regalos.» */
const E4E5: P = ({ t }) => {
  const kE = k(t, 112.8, 1.4);
  const kR = k(t, 114.8, 0.5, 'pesado');
  const kX = k(t, 117.6, 0.6, 'tenso');
  const kFuera = k(t, 118.8, 0.8);
  return (
    <g>
      <MuroMesa borde={MESA} />
      <Persona tipo="castelfuerte" x={540} y={560} s={0.85} sinRostro />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${mix(i ? 1450 : -370, i ? 940 : 140, kE) - mix(0, i ? -500 : 500, kFuera)} 0)`}>
          <Persona tipo="comerciante" pose="paga" x={0} y={700} s={0.8} mira={i ? -1 : 1} />
        </g>
      ))}
      <g opacity={1 - kFuera}>
        {kR > 0.002 ? (
          <g opacity={kR}>
            <SombraContacto x={330} y={MESA + 140} rx={120} />
            <Colocada fig={bolsaObj('llena')} x={330} y={MESA + 140} s={0.9} />
            <SombraContacto x={760} y={MESA + 130} rx={140} />
            <ellipse cx={760} cy={MESA + 110} rx={140} ry={36} fill={PLATA} stroke={TINTA.tinta} strokeWidth={6} />
            <Barra x={760} y={MESA + 80} s={0.8} />
          </g>
        ) : null}
        {kX > 0.002 ? <path d={`M150 ${MESA - 40}L${mix(150, 950, kX)} ${mix(MESA - 40, MESA + 220, kX)}`} stroke={TINTA.rojo} strokeWidth={20} strokeLinecap="round" /> : null}
      </g>
      <Rot t={t} desde={115} x={540} y={140} texto="regalos al gobernador" sale={117.4} />
      <Texto x={540} y={1440} texto="Quiroz 2013, p. 86" tam={34} k={k(t, 117.8, 0.5)} halo={tono(FONDO3.plaza, TINTA.luz, 0.2)} />
    </g>
  );
};

/** E6 · cola: la mesa limpia y Ulloa, quietos; vuelve la regla de tinta y el punto de 1758 se cierra (sello). */
const E6: P = ({ t }) => (
  <g>
    <MuroMesa borde={MESA} />
    <Persona tipo="castelfuerte" x={540} y={560} s={0.85} sinRostro />
    <rect x={0} y={0} width={W} height={420} fill={FONDO3.palacio} opacity={0.85} />
    <ReglaTinta t={t} entra={119.8} sale={Infinity} y={330} cierra={120.8} />
  </g>
);

/** Los planos en orden; cada uno dura hasta que empieza el siguiente (corte duro). */
export const PLANOS: readonly Plano[] = [
  { id: 'A1-A3', desde: 0, C: A1A3 },
  { id: 'A4', desde: 6.8, C: A4 },
  { id: 'A5', desde: 10.28, C: A5 },
  { id: 'A6', desde: 14.16, C: A6 },
  { id: 'A7', desde: 16.7, C: A7 },
  { id: 'B1', desde: 20.0, C: B1 },
  { id: 'B2', desde: 23.4, C: B2 },
  { id: 'B3', desde: 27.04, C: B3 },
  { id: 'B4', desde: 29.6, C: B4 },
  { id: 'B5', desde: 32.87, C: B5 },
  { id: 'B6', desde: 35.4, C: B6 },
  { id: 'B7', desde: 39.3, C: B7 },
  { id: 'B8', desde: 42.4, C: B8 },
  { id: 'B9', desde: 47.02, C: B9 },
  { id: 'C1', desde: 51.59, C: C1 },
  { id: 'C2', desde: 54.99, C: C2 },
  { id: 'C3', desde: 58.6, C: C3 },
  { id: 'C4', desde: 63.03, C: C4 },
  { id: 'C5', desde: 69.03, C: C5 },
  { id: 'C6', desde: 73.47, C: C6 },
  { id: 'D1', desde: 78.94, C: D1 },
  { id: 'D2-D3', desde: 81.33, C: D2D3 },
  { id: 'D4', desde: 88.46, C: D4 },
  { id: 'D5', desde: 92.2, C: D5 },
  { id: 'D6-D7', desde: 96.01, C: D6D7 },
  { id: 'E1-E2', desde: 102.17, C: E1E2 },
  { id: 'E3', desde: 109.82, C: E3 },
  { id: 'E4-E5', desde: 112.64, C: E4E5 },
  { id: 'E6', desde: 119.66, C: E6 },
];

void H; void asienta; void Fondo;
