import { useVideoConfig } from 'remotion';
import { SelloCae } from '../../../../components/expediente/Acta';
import { Sfx } from '../../../../components/audio/Sfx';
import { mix, tramo } from '../../../../direction/anim';
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { armar, Plana, Rotulo3 } from '../elenco3';
import { rigDe2 } from '../personajes2/elenco';
import { bolsaObj } from '../personajes2/objetos2';
import { FondoSalon } from '../planos/fondos';
import { Obj } from '../planos/PlanosB1B2';
import { PalmaCorregidor } from '../planos/PlanosB3B4';

/**
 * EL FINAL DE LA PARTE 2 (ronda 1 de Karma, 2026-12-16: «cambiemos el final, es muy súbito. Ponle un final sobre que no se castigó a
 * esta gente… como nunca se les castigó, el final es triste y eso está bien»). Voz N3 (`videos/shorts/ep1/sh03/partido/voz/`):
 * «¿Y los corregidores? Al dejar el cargo, a cada uno le hacían un juicio. Pero le pagaban al juez… y se iban sin castigo.»
 * Fuente: Quiroz (2013), p. 68, que cita el «Discurso» de Jorge Juan y Antonio de Ulloa (1749): al terminar su mandato, corregidores
 * y virreyes «simplemente sobornaban al juez encargado de la tradicional averiguación oficial, para evitar el castigo efectivo».
 *
 * Un solo plano, quieto (la cámara no se mueve: el final es para mirarlo), en el salón (el juicio era oficial; sin casitas):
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
  corte: 77.032,
  juicio: 81.176,
  pagaban: 82.596,
  juez: 83.196,
  castigo: 84.896,
  /** el sello golpea en la sílaba fuerte de «castigo» */
  sello: 85.056,
} as const;

const C = { x: 360, y: 760, s: 1.55 };
const CORR = armar('corregidor', rigDe2('corregidor', 'cobra'), {}, C);
const PALMA = CORR.anclas.palmaD;
const BOLSA = bolsaObj('llena');
/** la mano del juez: entra por la derecha y queda abierta bajo la bolsa */
const JUEZ = { x: 860, y: 1180, s: 3.0 };

export const FinalSh03: React.FC<{ t: number }> = ({ t }) => {
  const { fps } = useVideoConfig();
  const F = FINAL_P2;
  if (t < F.corte) return null;
  const kCorr = tramo(t, F.corte, 0.4, 'natural');
  // la mano del juez asoma con «pagaban» y se cierra cuando la bolsa llega
  const kMano = tramo(t, F.pagaban - 0.2, 0.45, 'natural');
  const kBolsa = tramo(t, F.pagaban + 0.1, 0.6, 'pesado');
  const cierre = tramo(t, F.pagaban + 0.7, 0.25, 'natural');
  const xm = mix(1240, JUEZ.x, kMano);
  const bx = mix(PALMA.x + 10, xm - 20, kBolsa);
  const by = mix(PALMA.y - 40, JUEZ.y - 70, kBolsa) - 220 * Math.sin(Math.PI * kBolsa);
  // la bolsa aparece en su mano con «pagaban» (antes, el corregidor solo tiende la mano: no se adelanta el soborno)
  const kAsoma = tramo(t, F.pagaban - 0.25, 0.25, 'natural');
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <FondoSalon cx={540} piso={1700} e={1.2} />
        <Plana id="p2-fin-corr" fig={CORR.fig} c={C} k={kCorr} caja={[-360, 1000]} />
        {kMano > 0.002 ? <PalmaCorregidor id="p2-fin-juez" x={xm} y={JUEZ.y} s={JUEZ.s} cierre={cierre} /> : null}
        {/* la bolsa: asoma en la mano del corregidor con «pagaban» y viaja en arco a la del juez */}
        <Obj fig={BOLSA} x={bx} y={by} s={1.4} op={kAsoma} />
        <Rotulo3 id="p2-fin-juicio" texto="juicio de residencia" linea2="al dejar el cargo" x={96} y={216} k={tramo(t, F.juicio, 0.33, 'ligero')} />
        <Rotulo3 id="p2-fin-juez-r" texto="juez" x={900} y={1440} ancla={{ x: JUEZ.x + 110, y: JUEZ.y + 60 }} k={tramo(t, F.juez, 0.3, 'ligero')} />
        {t >= F.sello - 0.2 ? (
          <g fontFamily={fuente.maquina} fontSize={32} fill={TINTA.tinta} textAnchor="end" opacity={tramo(t, F.sello, 0.4, 'natural')}>
            {/* placa de papel: la línea larga pasa sobre la sotana negra y sin ella no se lee */}
            <rect x={420} y={1774} width={628} height={100} rx={6} fill={TINTA.luz} opacity={0.92} stroke={TINTA.tinta} strokeWidth={2} />
            <text x={1024} y={1810}>Juan y Ulloa, «Discurso» (1749),</text>
            <text x={1024} y={1856}>en Quiroz 2013, p. 68</text>
          </g>
        ) : null}
      </svg>
      <SelloCae t={t} en={F.sello} x="42%" y="79%" ancho={300} rot={-8} centrado texto="IMPUNE" clase="impune" id="p2-fin-sello" semilla={1812} soporte="papel" />
      <Sfx nombre="higgsfield/37-sello-b" en={F.sello - 0.02} fps={fps} volumen={0.6} />
      <Sfx nombre="saco" en={F.pagaban + 0.7} fps={fps} volumen={0.45} />
    </div>
  );
};
