import { useVideoConfig } from 'remotion';
import { SelloCae } from '../../../../components/expediente/Acta';
import { Sfx } from '../../../../components/audio/Sfx';
import { impacto, mix, tramo } from '../../../../direction/anim';
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { armar, Plana, Rotulo3 } from '../elenco3';
import { medidaRotulo } from '../personajes2/Rotulo2';
import { rigDe2 } from '../personajes2/elenco';
import { mezclaRig, SUELO, type Brazo, type Figura2, type Rig } from '../personajes2/figura';
import { FONDO3 } from '../Lima';
import { Con, R, SombraPie } from '../planos/fondos';
import { libro2 } from '../personajes2/objetos2';
import { bolsaObj } from '../personajes2/objetos2';
import { FondoSalon } from '../planos/fondos';
import { Obj } from '../planos/PlanosB1B2';

/**
 * EL FINAL DE LA PARTE 2 (ronda 1 de Karma, 2026-12-16: «cambiemos el final, es muy súbito. Ponle un final sobre que no se castigó a
 * esta gente… como nunca se les castigó, el final es triste y eso está bien»). Voz N3 (`videos/shorts/ep1/sh03/partido/voz/`):
 * «¿Y los corregidores? Al dejar el cargo, a cada uno le hacían un juicio. Pero le pagaban al juez… y se iban sin castigo.»
 * Fuente: Quiroz (2013), p. 68, que cita el «Discurso» de Jorge Juan y Antonio de Ulloa (1749): al terminar su mandato, corregidores
 * y virreyes «simplemente sobornaban al juez encargado de la tradicional averiguación oficial, para evitar el castigo efectivo».
 *
 * Ronda 1 (reemplazada en la ronda 6, abajo): un solo plano, quieto (la cámara no se mueve: el final es para mirarlo), en el salón:
 * | Pieza | Papel | Entra | Movimiento y peso |
 * | el corregidor de cuerpo y medio, con la mano tendida | protagonista | «¿Y los corregidores?» (corte duro) | se llena, natural |
 * | «juicio de residencia» | apoyo (el concepto, con su nombre exacto) | «juicio» | rótulo que se escribe |
 * | la bolsa | protagonista | «pagaban» | viaja en arco a la mano del juez, pesado |
 * | la mano del juez (manga negra: también manda) y «juez» | apoyo | «pagaban» / «juez» | entra por la derecha, natural; se cierra |
 * | el sello IMPUNE (gramática de la serie, `DIRECCION_EXPEDIENTE.md`) | remate | «castigo» | cae, con su sonido |
 * | la fuente | apoyo | con el sello | quieta |
 * Después del sello no se mueve nada: el tema del canal cierra sobre la imagen quieta.
 * `t` = segundos de la parte; las palabras, de Scribe sobre `parte2_voz.mp3` (`parte2.json`).
 */
export const FINAL_P2 = {
  /** corte duro al plano: inicio de la pieza N3 */
  corte: 65.406,
  /** «corregidores?»: el juez levanta la mano (la pregunta es suya) */
  pregunta: 67.04,
  /** «Al dejar el cargo»: el corregidor deja la vara junto a la mesa */
  dejar: 68.62,
  juicio: 70.93,
  pagaban: 72.37,
  juez: 72.97,
  castigo: 74.59,
  /** el sello golpea en la sílaba fuerte de «castigo» */
  sello: 74.75,
} as const;

/**
 * Ronda 6 (Karma, 2026-12-17: «Cuando decimos ¿alguna vez castigaron a los corregidores? La imagen atrás es muy estática. O el
 * personaje del juez, o debemos poner algo para que se entienda gráficamente… el juicio de residencia»). El plano ya no espera
 * quieto a «pagaban»: es el juicio, con sus dos personas desde el corte.
 * | Pieza | Papel | Entra | Movimiento y peso |
 * | el juez (el rig del virrey de la V4e: tinta, peluca y golilla de fines del XVII, sin sombrero ni vara) detrás de su mesa, con el libro | protagonista | corte | quieto |
 * | el corregidor, de cuerpo entero, con la vara | protagonista | corte | entra caminando desde la izquierda hasta la mesa, pesado, 1,1 s |
 * | la mano del juez | apoyo (la pregunta) | «corregidores?» | se abre a un lado, natural |
 * | la vara | protagonista (dejar el cargo) | «Al dejar el cargo» | la suelta: se corre a su izquierda y queda apoyada en el muro, pesado; toca con un clic de madera |
 * | «juicio de residencia / al dejar el cargo» | apoyo | «juicio» | rótulo; el corregidor da un paso hacia la mesa, sin la vara |
 * | la bolsa | protagonista | «pagaban» | asoma en la mano del corregidor y viaja en arco a la palma del juez, que se tiende |
 * | «juez», el sello IMPUNE y la fuente | como antes |
 */
const ESC = 1.3;
const PISO = 1700;
/** el corregidor: entra desde fuera de cuadro y se planta ante la mesa */
const C = { x: 230, y: PISO - SUELO * ESC, s: ESC };
const X_ENTRA = -380;
/** el paso hacia la mesa en «juicio» */
const PASO = 110;
/** el juez detrás de la mesa, mirando a la izquierda */
const J = { x: 880, y: PISO - SUELO * ESC - 20, s: ESC, mira: -1 as const };
const MESA = { x: 610, y: 1250 };
const LIBRO = { x: 860, y: 1500, s: 1.0 };
/** donde queda la punta de la vara al soltarla (un paso a su izquierda) y su inclinación: se apoya en el muro, lejos del juez */
const VARA_PUNTA = { x: 90, y: PISO - 6 };
const VARA_GIRO = -4;
const BOLSA = bolsaObj('llena');
const LIBRO_FIG = libro2(true);
const esVara = (n: string) => n === 'vara' || n === 'vara-pomo';
const sinVara = (f: Figura2): Figura2 => ({ ...f, piezas: f.piezas.filter((p) => !esVara(p.nombre)) });
const soloVara = (f: Figura2): Figura2 => ({ piezas: f.piezas.filter((p) => esVara(p.nombre)), anclas: {} });
/** el corregidor sin la vara: la mano de atrás cae relajada (la del virrey quieto) */
const quietoSinVara = { ...rigDe2('corregidor', 'quieto'), I: rigDe2('virrey', 'quieto').I };
/**
 * Ronda 8 (Karma, 2026-12-17: «cuando el corregidor le da la bolsa de dinero al juez… no se entiende, se ve un poquito feo»). Las
 * dos manos se encontraban en el aire, se enredaban y la bolsa aparecía flotando, subía sobre las cabezas y caía en el nudo. Ahora
 * es UNA acción por persona, y cada una en su lado de la mesa:
 * | Pieza | Entra | Movimiento y peso |
 * | la bolsa, colgada del puño del corregidor | tras el paso de «juicio» | la mano sale de la capa con ella, natural |
 * | el corregidor la DEJA sobre la mesa | «pagaban» | el brazo la lleva y la apoya en el borde de la mesa, pesado; toca con el saco |
 * | la suelta y retira la mano a la capa | al tocar | natural |
 * | el juez la AGARRA del cuello y la JALA hacia su lado | «juez» | baja la mano, natural; la arrastra 110 px, pesado |
 * La mesa queda entre los dos: nadie cruza al otro lado. Poses calculadas para que el puño caiga en el cuello de la bolsa.
 */
const brazo = (hombro: number, codo: number, tipo: Brazo['tipo'], escorzo = 1, mano = 0): Brazo => ({ hombro, codo, mano, tipo, escorzo });
const conD = (r: Rig, D: Brazo): Rig => ({ ...r, D });
/** la bolsa en la mesa: el fondo, en pantalla; con el juez la arrastra hasta `MESA_FIN` */
const BOLSA_MESA = { x: 652, y: 1256 };
const BOLSA_S = 1.2;
const ESD = (n: string) => n.startsWith('brazoD') || n.startsWith('puñoD') || n.startsWith('manoD');
const sinD = (f: Figura2): Figura2 => ({ ...f, piezas: f.piezas.filter((p) => !ESD(p.nombre)) });
const soloD = (f: Figura2): Figura2 => ({ piezas: f.piezas.filter((p) => ESD(p.nombre)), anclas: {} });
/** corregidor: la mano sale de la capa con la bolsa colgada a su lado; después la lleva a la mesa */
const LLEVA = conD(quietoSinVara, brazo(84, 96, 'agarra'));
const DEJA = conD(quietoSinVara, brazo(86, -22, 'agarra'));
const SUELTA = conD(quietoSinVara, brazo(86, -22, 'abierta'));
/** juez: de la pregunta a agarrar el cuello de la bolsa y jalarla */
/** la pregunta del juez, de su lado de la mesa: la palma arriba a la altura del pecho (la de la V4e cruzaba hasta el corregidor) */
const PREGUNTA_J = conD(rigDe2('juez', 'pregunta'), brazo(100, -40, 'abierta', 0.75, 20));
/** el corregidor retira la mano vacía y la deja caer a su lado */
const RETIRA = conD(quietoSinVara, brazo(84, 96, 'relajada'));
const AGARRA_J = conD(rigDe2('juez', 'quieto'), brazo(108, -6, 'agarra', 0.9));
const JALA_J = conD(rigDe2('juez', 'quieto'), brazo(148, 20, 'agarra', 0.8));
const VARA = soloVara(armar('corregidor', rigDe2('corregidor', 'quieto'), { entero: true }, C).fig);
const PUNTA0 = armar('corregidor', rigDe2('corregidor', 'quieto'), { entero: true }, C).anclas.varaPunta;

export const FinalSh03: React.FC<{ t: number }> = ({ t }) => {
  const { fps } = useVideoConfig();
  const F = FINAL_P2;
  if (t < F.corte) return null;
  // la entrada: camina hasta la mesa (pesado) con un leve vaivén de pasos (tres)
  const kCamina = tramo(t, F.corte, 1.1, 'pesado');
  // en «juicio» da un paso hacia el juez y deja la vara atrás (lo que ya no tiene)
  const kPaso = tramo(t, F.juicio - 0.25, 0.7, 'pesado');
  const dx = mix(X_ENTRA - C.x, 0, kCamina) + PASO * kPaso;
  const bob = -10 * Math.abs(Math.sin(3 * Math.PI * kCamina)) - 8 * Math.abs(Math.sin(2 * Math.PI * kPaso));
  // la vara: en su mano hasta «Al dejar el cargo»; la suelta y queda apoyada en el muro
  const kDeja = tramo(t, F.dejar, 0.55, 'pesado');
  const toca = F.dejar + 0.55;
  const kMano = tramo(t, F.dejar + 0.3, 0.35, 'natural');
  // la bolsa: sale de la capa colgada del puño (tras el paso), va a la mesa con «pagaban», la suelta; el juez la agarra y la jala
  const kSaca = tramo(t, F.juicio + 0.55, 0.45, 'natural');
  const kLleva = tramo(t, F.pagaban - 0.3, 0.55, 'pesado');
  const tocaMesa = F.pagaban + 0.25;
  const kSuelta = tramo(t, tocaMesa + 0.05, 0.2, 'natural');
  const kRetira = tramo(t, tocaMesa + 0.3, 0.45, 'natural');
  const rigC = kRetira > 0 ? mezclaRig(SUELTA, RETIRA, kRetira)
    : kSuelta > 0 ? mezclaRig(DEJA, SUELTA, kSuelta)
      : kLleva > 0 ? mezclaRig(LLEVA, DEJA, kLleva)
        : kSaca > 0 ? mezclaRig(quietoSinVara, LLEVA, kSaca)
          : mezclaRig(rigDe2('corregidor', 'quieto'), quietoSinVara, kMano);
  const CC = { ...C, x: C.x + dx, y: C.y + bob };
  const corr = armar('corregidor', rigC, { entero: true }, CC);
  const vx = mix(mix(X_ENTRA - C.x, 0, kCamina), VARA_PUNTA.x - PUNTA0.x, kDeja), vy = mix(bob, VARA_PUNTA.y - PUNTA0.y, kDeja);
  const vGiro = VARA_GIRO * kDeja;
  const golpeVara = impacto(t, toca, 0.035);
  // el juez: la mano se abre a un lado con la pregunta; con «juez» baja, agarra la bolsa del cuello y la jala a su lado
  const kPreg = tramo(t, F.pregunta, 0.4, 'natural');
  // baja la mano antes de que llegue la bolsa (que las dos manos no se encuentren en el aire)
  const kBajaJ = tramo(t, F.pagaban - 0.6, 0.35, 'natural');
  const kAgarra = tramo(t, F.juez, 0.4, 'natural');
  const kJala = tramo(t, F.juez + 0.5, 0.6, 'pesado');
  const rigJ = kJala > 0 ? mezclaRig(AGARRA_J, JALA_J, kJala) : kAgarra > 0 ? mezclaRig(rigDe2('juez', 'quieto'), AGARRA_J, kAgarra)
      : kBajaJ > 0 ? mezclaRig(PREGUNTA_J, rigDe2('juez', 'quieto'), kBajaJ) : mezclaRig(rigDe2('juez', 'quieto'), PREGUNTA_J, kPreg);
  const juez = armar('juez', rigJ, { atuendo: true }, J);
  // la mano del juez va delante de la mesa cuando está arriba (la pregunta) o agarra la bolsa; caída a su lado, detrás
  const manoJEncima = kAgarra > 0 || kBajaJ < 0.5;
  // dónde está la bolsa (su fondo): colgada del puño del corregidor → en la mesa → sigue al puño del juez al jalarla
  const pC = corr.anclas.puñoD ?? corr.anclas.cabeza, pJ = juez.anclas.puñoD ?? juez.anclas.cabeza;
  const colgada = { x: pC.x + 8, y: pC.y + 150 * BOLSA_S };
  const enMesa = t >= tocaMesa;
  const bx = kJala > 0 ? mix(BOLSA_MESA.x, pJ.x, kJala) : enMesa ? BOLSA_MESA.x : colgada.x;
  const by = enMesa ? BOLSA_MESA.y : colgada.y;
  const golpeBolsa = impacto(t, tocaMesa, 0.05);
  const kAsoma = tramo(t, F.juicio + 0.6, 0.3, 'natural');
  const kEntra = tramo(t, F.corte, 0.3, 'natural');
  const rotJuez = medidaRotulo('juez');
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <FondoSalon cx={540} piso={PISO} e={1.2} />
        <g opacity={kEntra}>
          {/* el juez, detrás de su mesa */}
          <Plana id="p2-fin-juez" fig={manoJEncima ? sinD(juez.fig) : juez.fig} c={J} caja={[-360, 1000]} />
          <Con d={R(MESA.x, MESA.y, 1100 - MESA.x, 1940 - MESA.y)} fill={FONDO3.plaza} />
          <path d={R(MESA.x, MESA.y, 1100 - MESA.x, 14)} fill={TINTA.luz} opacity={0.35} />
          <ellipse cx={LIBRO.x} cy={LIBRO.y + 8} rx={250} ry={16} fill={TINTA.tinta} opacity={0.14} />
          <Obj fig={LIBRO_FIG} x={LIBRO.x} y={LIBRO.y} s={LIBRO.s} />
        </g>
        {/* la vara: viaja con él y después queda apoyada en el muro */}
        <g transform={`translate(${vx.toFixed(1)} ${vy.toFixed(1)}) rotate(${vGiro.toFixed(2)} ${PUNTA0.x} ${PUNTA0.y}) translate(${PUNTA0.x} ${PUNTA0.y}) scale(${golpeVara.sx} ${golpeVara.sy}) translate(${-PUNTA0.x} ${-PUNTA0.y})`}>
          <Obj fig={VARA} x={C.x} y={C.y} s={C.s} />
        </g>
        <SombraPie c={CC} />
        <Plana id="p2-fin-corr" fig={sinVara(corr.fig)} c={CC} caja={[-360, 1000]} />
        {/* la bolsa: entre el cuerpo y la mano que la sostiene (el puño la agarra por el cuello) */}
        {kAsoma > 0 ? (
          <g transform={`translate(${bx.toFixed(1)} ${by.toFixed(1)}) scale(${golpeBolsa.sx} ${golpeBolsa.sy}) translate(${(-bx).toFixed(1)} ${(-by).toFixed(1)})`}>
            {enMesa ? <ellipse cx={bx} cy={by + 4} rx={70} ry={8} fill={TINTA.tinta} opacity={0.18} /> : null}
            <Obj fig={BOLSA} x={bx} y={by} s={BOLSA_S} op={kAsoma} />
          </g>
        ) : null}
        <Plana id="p2-fin-corr-d" fig={soloD(corr.fig)} c={CC} caja={[-360, 1000]} />
        {manoJEncima ? <Plana id="p2-fin-juez-d" fig={soloD(juez.fig)} c={J} caja={[-360, 1000]} /> : null}
        <Rotulo3 id="p2-fin-juicio" texto="juicio de residencia" linea2="al dejar el cargo" x={96} y={216} k={tramo(t, F.juicio, 0.33, 'ligero')} />
        <Rotulo3 id="p2-fin-juez-r" texto="juez" x={1032 - rotJuez.w} y={300} ancla={{ x: juez.anclas.cabeza.x + 20, y: juez.anclas.cabeza.y - 150 }}
          k={tramo(t, F.juez, 0.3, 'ligero')} />
        {t >= F.sello - 0.2 ? (
          <g fontFamily={fuente.maquina} fontSize={32} fill={TINTA.tinta} textAnchor="end" opacity={tramo(t, F.sello, 0.4, 'natural')}>
            {/* placa de papel: sobre la mesa y el piso, sin ella no se lee */}
            <rect x={420} y={1774} width={628} height={100} rx={6} fill={TINTA.luz} opacity={0.92} stroke={TINTA.tinta} strokeWidth={2} />
            <text x={1024} y={1810}>Juan y Ulloa, «Discurso» (1749),</text>
            <text x={1024} y={1856}>en Quiroz 2013, p. 68</text>
          </g>
        ) : null}
      </svg>
      <Sfx nombre="higgsfield/35-clic-madera-b" en={toca - 0.02} fps={fps} volumen={0.3} />
      <SelloCae t={t} en={F.sello} x="42%" y="79%" ancho={300} rot={-8} centrado texto="IMPUNE" clase="impune" id="p2-fin-sello" semilla={1812} soporte="papel" />
      <Sfx nombre="higgsfield/37-sello-b" en={F.sello - 0.02} fps={fps} volumen={0.6} />
      <Sfx nombre="saco" en={F.pagaban + 0.23} fps={fps} volumen={0.45} />
    </div>
  );
};
