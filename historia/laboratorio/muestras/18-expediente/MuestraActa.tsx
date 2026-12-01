import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { Acta, type CampoActa } from '../../../src/components/expediente/Acta';
import { FPS } from '../../remotion/comun';
import { actaDe, persona } from './datos';

/**
 * Muestra 18c · el acta de Pablo de la Vega y Bárcena (Ep. 1), con los datos tal cual reparto.json y su fuente (Q, pp.
 * 84, 85 y n. 59, 87). Su `que_le_paso` es «impune» con base INF (el libro no registra pena): el sello dice
 * SIN PENA REGISTRADA, no IMPUNE (DIRECCION_EXPEDIENTE §3).
 *
 * 10 s, no 5: el acta se llena a máquina y tiene que dejar leer (§12). Aquí la máquina va a 70 letras por segundo para
 * que quepa; en un episodio cada campo entra con la palabra de la voz que lo dice.
 */
export const CPS_ACTA = 70;

const encadenar = (campos: CampoActa[], desde: number): CampoActa[] => {
  let en = desde;
  return campos.map((c) => {
    const r = { ...c, en };
    en += (c.valor.length + (c.nota?.length ?? 0)) / CPS_ACTA + 0.22;
    return r;
  });
};

export const MuestraActa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const base = actaDe('vega', 0, [], 0);
  const todos = encadenar([base.nombre, base.cargo, ...base.filas], 0.55);
  const fin = todos[todos.length - 1];
  const selloEn = fin.en + fin.valor.length / CPS_ACTA + 0.6;
  const vega = persona('vega');
  return (
    <AbsoluteFill>
      <Acta t={t} encabezado="ACTA DEL EXPEDIENTE" sub="EP. 1 · LA PLATA Y EL MERCURIO" cps={CPS_ACTA}
        foto={{ ancho: 280, estilo: 'clip', aspecto: 0.8, src: vega.imagen.ruta }}
        nombre={todos[0]} cargo={todos[1]} filas={todos.slice(2)} sello={{ ...base.sello, en: selloEn }} />
      <Sfx nombre="carpeta" en={0} fps={FPS} volumen={0.5} />
      {todos.map((c, i) => <Sfx key={i} nombre={`tecla-${(i % 3) + 1}`} en={c.en} fps={FPS} volumen={0.35} />)}
      <Sfx nombre="sello" en={selloEn} fps={FPS} volumen={0.8} />
    </AbsoluteFill>
  );
};
