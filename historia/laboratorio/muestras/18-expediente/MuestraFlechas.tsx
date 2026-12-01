import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { TableroCorcho } from '../../../src/components/expediente/Corcho';
import { Flecha } from '../../../src/components/expediente/Flecha';
import { ESTILO_RELACION, TIPOS_RELACION } from '../../../src/components/expediente/relaciones';
import { clamp, tramo } from '../../../src/direction/anim';
import { fuente } from '../../../src/estilo/fuentes';
import { FPS } from '../../remotion/comun';
import { ejemploDeTipo } from './datos';

/**
 * Muestra 18b · la galería de flechas: los once tipos aprobados (DIRECCION_EXPEDIENTE §2), cada uno con su forma y su
 * color fijos (`relaciones.ts`) y el rótulo de su primera relación en reparto.json. Se dibujan en cascada: los retrasos
 * se acortan a medida que avanza el grupo (no un metrónomo, canal-historia/movimiento.md §3).
 * `hervido`: «al_dibujar» (por defecto: hierve mientras se traza y queda quieta) o «siempre» (la variante a comparar).
 */
const COLS = [4, 4, 3];
const ARRANQUES = [0.25, 0.55, 0.83, 1.09, 1.33, 1.55, 1.76, 1.95, 2.13, 2.3, 2.46];

export const MuestraFlechas: React.FC<{ hervido?: 'al_dibujar' | 'siempre' }> = ({ hervido = 'al_dibujar' }) => {
  const t = useCurrentFrame() / FPS;
  let i = 0;
  const celdas = COLS.flatMap((n, fila) => Array.from({ length: n }, (_, c) => {
    const ancho = 1852 / n;
    return { x0: c * ancho, ancho, y: 230 + fila * 320, i: i++ };
  }));
  return (
    <AbsoluteFill style={{ background: '#17110c' }}>
      <TableroCorcho>
        {celdas.map(({ x0, ancho, y, i: k }) => {
          const tipo = TIPOS_RELACION[k];
          const e = ESTILO_RELACION[tipo];
          const rel = ejemploDeTipo(tipo);
          const en = ARRANQUES[k];
          const margen = ancho * 0.1;
          const de: [number, number] = e.cuerpo === 'en_l' ? [x0 + margen, y - 50] : [x0 + margen, y];
          const a: [number, number] = e.cuerpo === 'en_l' ? [x0 + ancho - margen, y + 50] : [x0 + ancho - margen, y];
          const kt = tramo(t, en + 0.95, 0.35, 'natural');
          return (
            <div key={tipo}>
              <Flecha de={de} a={a} tipo={tipo} texto={rel.texto} en={en} dura={0.8} t={t} fps={FPS} ladoRotulo={-1} hervido={hervido} semilla={`galeria-${tipo}`} />
              {/* qué tipo es, debajo: el nombre de la relación y su forma */}
              <div style={{ position: 'absolute', left: x0 + ancho / 2, top: y + 70, transform: 'translateX(-50%)', opacity: clamp(kt * 2), whiteSpace: 'nowrap', textAlign: 'center',
                background: 'rgba(36,26,19,.92)', padding: '6px 16px 8px', boxShadow: '0 6px 14px rgba(0,0,0,.35)' }}>
                <div style={{ fontFamily: fuente.imprenta, fontSize: 30, color: '#ede4d3', letterSpacing: '0.05em', lineHeight: 1.1 }}>{NOMBRE[tipo]}</div>
                <div style={{ fontFamily: fuente.mono, fontSize: 22, color: '#c2a878', letterSpacing: '0.06em' }}>{e.forma}</div>
              </div>
            </div>
          );
        })}
      </TableroCorcho>
      <Sfx nombre="lapiz" en={0.25} fps={FPS} volumen={0.35} dura={3.1} />
    </AbsoluteFill>
  );
};

const NOMBRE: Record<(typeof TIPOS_RELACION)[number], string> = {
  dinero: 'DINERO', cargo: 'CARGO', proteccion: 'PROTECCIÓN', denuncia: 'DENUNCIA', deuda: 'DEUDA', parentesco_negocio: 'PARENTESCO O NEGOCIO',
  castigo: 'CASTIGO', flujo: 'FLUJO', contrato: 'CONTRATO', despojo: 'DESPOJO', favor: 'FAVOR',
};

export const MuestraFlechasHervidas: React.FC = () => <MuestraFlechas hervido="siempre" />;
