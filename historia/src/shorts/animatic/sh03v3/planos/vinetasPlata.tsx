/**
 * sh03 · V4e (pedido de Karma, 2026-12-13: «en el segundo 49, cuando se indica que la plata tenía que subir, ¿se te ocurre otra
 * forma mejor de mostrar eso? Por ejemplo, mostrar las actividades económicas de las que sale ese dinero»). Las tres VIÑETAS de
 * dónde salían los pesos del tributo, cada una un medallón (el mismo recurso que el medallón de provincia de Q1/Q3):
 *  - MINA: el cerro con su bocamina y un tributario delante (la mita de Potosí y el trabajo asalariado en las minas);
 *  - CHACRA: los surcos con sus matas y el tributario con la chaquitaclla (vender lo que da la tierra; Karma, 2026-12-13: «la
 *    mina, la agricultura y el ganado»; antes era la recua de llamas del trajín);
 *  - GANADO: el tributario con su llama de la soga (vender ganado de la tierra).
 * Fuentes y cautelas: `videos/shorts/ep1/sh03/biblia.md` · «V4e · de dónde salía la plata». Estilo aprobado: tinta plana y luz, un
 * contorno (`FiguraPlana`), ocre del canal; claro quien paga (el tributario y sus llamas), ninguna persona caricaturizada. El azar
 * (el tamaño de las matas) sale de `azar()` con semilla.
 */
import { azar } from '../../../../direction/azar';
import { TINTA } from '../../../tinta/estilo';
import { FONDO3 } from '../Lima';
import { armar, Plana } from '../elenco3';
import type { Pt } from '../mundo3';
import { filaTributarios, rigDe2 } from '../personajes2/elenco';
import { cap, esq, forma, linea, punto, reloj, type Figura2, type P, type Pieza } from '../personajes2/figura';
import { FiguraPlana } from '../personajes2/Personaje2';

const fin = (piezas: Pieza[], anclas: Record<string, P>): Figura2 => ({
  piezas: piezas.map((pz) => ({ ...pz, formas: pz.formas.map(reloj), lineas: pz.lineas?.map((l) => ({ ...l, segs: reloj(l.segs) })) })),
  anclas,
});

/**
 * La LLAMA de perfil, mirando a +x, las patas en y = 0 (unidades ≈ px a escala 1; la cruz a ~120, la cabeza a ~225). Rasgos que
 * la separan de una oveja o un caballo, en silueta: cuello largo y recto, orejas largas en punta (algo curvas), cola corta
 * levantada, patas finas. `carga`: el costal ocre atravesado en el lomo con su soga (la recua del trajín). `paso` 0–1: las patas
 * en el paso (para la fila que camina).
 */
export const llama2 = (carga = false, paso = 0): Figura2 => {
  const ps: Pieza[] = [];
  const a = 10 * Math.sin(paso * Math.PI * 2);
  // patas del lado lejano (más atrás en la capa)
  ps.push({ nombre: 'patas-lejos', valor: 'luz', formas: [cap([-46, -66], 10, [-48 - a, 0], 6.5), cap([46, -66], 10, [48 + a, 0], 6.5)] });
  ps.push({ nombre: 'cola', valor: 'luz', formas: [forma([[-80, -98], [-98, -112], [-104, -98], [-90, -84]])] });
  ps.push({ nombre: 'cuello', valor: 'luz', formas: [forma([[44, -84], [56, -150], [64, -196], esq([82, -206]), [86, -186], [82, -140], [84, -96]])] });
  ps.push({ nombre: 'cuerpo', valor: 'luz', formas: [forma([[-84, -92], [-70, -116], [-20, -124], [40, -120], [80, -104], [86, -80], [64, -62], [0, -58], [-60, -62]])] });
  ps.push({ nombre: 'patas-cerca', valor: 'luz', formas: [cap([-62, -68], 10.5, [-64 + a, 0], 7), cap([60, -70], 10.5, [62 - a, 0], 7)] });
  ps.push({ nombre: 'cabeza', valor: 'luz', formas: [forma([[60, -204], [72, -222], [96, -224], [122, -214], [130, -202], [122, -194], [96, -192], [70, -190]])],
    lineas: [punto([98, -210], 3.6)] });
  ps.push({ nombre: 'orejas', valor: 'luz', formas: [forma([esq([70, -218]), [66, -236], esq([70, -254]), [78, -238], esq([80, -220])]),
    forma([esq([80, -220]), [80, -240], esq([86, -256]), [90, -238], esq([88, -220])])] });
  if (carga) {
    // el costal atravesado en el lomo, con la soga que lo amarra por la panza
    ps.push({ nombre: 'carga', valor: 'ocre', formas: [forma([[-58, -112], [-52, -146], [-6, -156], [40, -146], [46, -114], esq([30, -100]), esq([-44, -100])])],
      lineas: [linea([[-30, -150], [-26, -102]], { ancho: 0.7 }), linea([[18, -150], [22, -102]], { ancho: 0.7 })] });
    ps.push({ nombre: 'soga', valor: 'tinta', formas: [], lineas: [linea([[-4, -104], [-2, -82], [2, -60]], { ancho: 0.8 })] });
  }
  return fin(ps, { cuello: [70, -150], lomo: [0, -122] });
};

/** Medallón de r: aro de tinta, fondo de cielo, el piso de campo desde `piso` (y local); el contenido va recortado adentro. */
const Medallon: React.FC<{ id: string; r: number; piso: number; children: React.ReactNode }> = ({ id, r, piso, children }) => (
  <g>
    <defs><clipPath id={`${id}-clip`}><circle cx={0} cy={0} r={r - 3} /></clipPath></defs>
    <circle cx={0} cy={0} r={r} fill={FONDO3.cielo} />
    <g clipPath={`url(#${id}-clip)`}>
      <rect x={-r} y={piso} width={2 * r} height={r} fill={FONDO3.campo} />
      <line x1={-r} y1={piso} x2={r} y2={piso} stroke={FONDO3.lineaMedia} strokeWidth={4} />
      {children}
    </g>
    <circle cx={0} cy={0} r={r} fill="none" stroke={TINTA.tinta} strokeWidth={9} />
  </g>
);

const Fig: React.FC<{ fig: Figura2; x: number; y: number; s: number; mira?: 1 | -1 }> = ({ fig, x, y, s, mira = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${(s * mira).toFixed(4)} ${s})`}>
    <FiguraPlana fig={fig} />
  </g>
);

/* ── los tributarios de las viñetas: dos personas distintas de la fila (chullo, ceño preocupado del elenco) ── */
const FILA = filaTributarios(7, 1696, 'quieto');
const persona = (i: number, x: number, y: number, s: number, mira: 1 | -1 = 1) => {
  const v = FILA[i];
  const c = { x, y, s, mira };
  return { c, ...armar('tributario', { ...rigDe2('tributario', 'quieto'), cara: v.rig.cara, cabeza: v.rig.cabeza, baja: v.rig.baja },
    { ...v.opciones, chuspa: 'cadera' }, c) };
};

export const R_MED = 196;

/** MINA: el cerro con vetas, la bocamina con su marco de madera, y el tributario delante (de medio cuerpo). Ancla: la bocamina. */
const MINERO = persona(3, 92, 30, 0.58, -1);
export const BOCAMINA: Pt = { x: -58, y: 52 };
export const VinetaMina: React.FC = () => (
  <Medallon id="v4e-mina" r={R_MED} piso={70}>
    <path d="M-200 74L-120 -40C-90 -78 -60 -104 -20 -118C10 -126 40 -110 70 -70L200 74Z" fill={FONDO3.ocre} stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
    {/* vetas: tres trazos cortos de luz en la ladera */}
    <path d="M-104 -12L-70 -30M-30 -70L6 -84M-130 30L-98 16" stroke={TINTA.luz} strokeWidth={5} strokeLinecap="round" />
    {/* la bocamina: arco de tinta con su marco (dos postes y el dintel en luz) */}
    <path d="M-92 74V22C-92 -4 -24 -4 -24 22V74Z" fill={TINTA.tinta} />
    <path d="M-96 74V18M-20 74V18M-104 14H-12" stroke={TINTA.luz} strokeWidth={6} strokeLinecap="round" />
    <path d="M-96 74V18M-20 74V18M-104 14H-12" stroke={TINTA.tinta} strokeWidth={2} strokeLinecap="round" fill="none" opacity={0.6} />
    <Plana id="v4e-minero" fig={MINERO.fig} c={MINERO.c} />
  </Medallon>
);

/**
 * AGRICULTURA (Karma, 2026-12-13: «tendría que ser la mina, la agricultura y el ganado»; reemplaza a la recua de llamas): la chacra
 * en surcos que bajan en perspectiva hacia la cámara, matas verdes en hilera (en sombra: la paleta del short no tiene verde; cultivo de altura, sin nombrar cuál: no se dibuja maíz,
 * que no da en la puna) y el tributario a la derecha con su chaquitaclla (el arado de pie andino) clavada en el surco. El azar
 * (tamaño de cada mata) sale de `azar()` con semilla. Fuente: biblia «Viñeta 2 · la chacra» [VERIFICAR].
 */
const SURCOS = [-170, -118, -66, -14, 38].map((x0, i) => ({ x0, x1: -290 + i * 104, i }));
const MATAS = (() => {
  const a = azar(1697);
  const out: { x: number; y: number; r: number }[] = [];
  SURCOS.forEach((sc) => {
    [0.16, 0.42, 0.72, 1.0].forEach((u) => {
      const y = 22 + u * 190;
      out.push({ x: sc.x0 + (sc.x1 - sc.x0) * u, y, r: (11 + 20 * u) * a.rango(0.85, 1.15) });
    });
  });
  return out.sort((m, n) => m.y - n.y);
})();
const CAMPESINO = persona(1, 118, -6, 0.5, -1);
export const VinetaChacra: React.FC = () => {
  const mano = CAMPESINO.anclas.manoD ?? CAMPESINO.anclas.manoI;
  return (
    <Medallon id="v4e-chacra" r={R_MED} piso={16}>
      {/* los surcos: tierra en ocre, las rayas en tinta, de la línea del horizonte hacia la cámara */}
      <path d="M-200 16L200 16L200 220L-200 220Z" fill={FONDO3.techo} />
      {SURCOS.map((sc) => <path key={sc.i} d={`M${sc.x0} 18L${sc.x1} 230`} stroke={TINTA.tinta} strokeWidth={4} strokeLinecap="round" opacity={0.75} />)}
      {MATAS.map((m, i) => (
        <g key={i}>
          <ellipse cx={m.x} cy={m.y - m.r * 0.55} rx={m.r} ry={m.r * 0.7} fill={TINTA.sombra} stroke={TINTA.tinta} strokeWidth={3} />
          <path d={`M${m.x - m.r * 0.4} ${m.y - m.r * 0.6}L${m.x} ${m.y - m.r * 1.1}L${m.x + m.r * 0.4} ${m.y - m.r * 0.6}`} stroke={TINTA.luz} strokeWidth={2} fill="none" />
        </g>
      ))}
      <Plana id="v4e-campesino" fig={CAMPESINO.fig} c={CAMPESINO.c} />
      {/* la chaquitaclla: el mango largo de la mano a la punta clavada en el surco, con el estribo para el pie; luz bajo la tinta para
          que se lea sobre la tierra oscura */}
      {[[TINTA.luz, 13], [TINTA.tinta, 6]].map(([c, w], i) => (
        <g key={i} stroke={c as string} strokeWidth={w as number} strokeLinecap="round" fill="none">
          <path d={`M${(mano.x + 22).toFixed(1)} ${(mano.y - 56).toFixed(1)}L${(mano.x - 70).toFixed(1)} 176`} />
          <path d={`M${(mano.x - 62).toFixed(1)} 138L${(mano.x - 30).toFixed(1)} 132`} />
        </g>
      ))}
    </Medallon>
  );
};

/** GANADO: el tributario con su llama de la soga (la llama a la izquierda, mirando hacia él). */
const PASTOR = persona(5, 92, -10, 0.56, -1);
const LLAMA_G = llama2(false, 0.15);
const LLAMA_G_POS = { x: -92, y: 124, s: 0.72 };
export const VinetaGanado: React.FC = () => {
  const mano = PASTOR.anclas.manoD ?? PASTOR.anclas.manoI;
  const cuello: Pt = { x: LLAMA_G_POS.x + LLAMA_G_POS.s * 74, y: LLAMA_G_POS.y + LLAMA_G_POS.s * -176 };
  const soga = `M${cuello.x.toFixed(1)} ${cuello.y.toFixed(1)}Q${((cuello.x + mano.x) / 2).toFixed(1)} ${(Math.max(cuello.y, mano.y) + 34).toFixed(1)} ${mano.x.toFixed(1)} ${mano.y.toFixed(1)}`;
  return (
    <Medallon id="v4e-ganado" r={R_MED} piso={66}>
      <Fig fig={LLAMA_G} x={LLAMA_G_POS.x} y={LLAMA_G_POS.y} s={LLAMA_G_POS.s} />
      <Plana id="v4e-pastor" fig={PASTOR.fig} c={PASTOR.c} />
      <path d={soga} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeLinecap="round" />
    </Medallon>
  );
};
