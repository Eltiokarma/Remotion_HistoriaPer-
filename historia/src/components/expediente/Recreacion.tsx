import { fuente } from '../../estilo/fuentes';
import { TINTA } from './Corcho';

/**
 * El rótulo RECREACIÓN (Gerson, 2026-12-01, DIRECCION_EXPEDIENTE §14): lo lleva todo papel generado (Higgsfield, ChatGPT)
 * que muestra encima un texto real de la fuente (una cita, un título, una fecha). No lo llevan las fichas, las actas ni
 * los rótulos, que son nuestros y no fingen ser documentos.
 *
 * Discreto y legible: una tirita de papel pegada en una esquina del documento, a máquina, en tinta (≈ 13:1 sobre su
 * papel), con un filete fino. No compite con el texto del documento (es chica y va en la esquina), pero está todo el
 * tiempo que el papel esté en cuadro. Se pone dentro del contenedor del documento (posición relativa o absoluta): viaja
 * con él, con la cámara y con sus giros.
 *
 * `tam`: alto de la letra en px del documento. Que en pantalla quede en 20 px o más (si el documento se ve a la mitad, 40).
 */
export const MarcaRecreacion: React.FC<{
  esquina?: 'abajo-der' | 'abajo-izq' | 'arriba-der' | 'arriba-izq';
  tam?: number;
  /** Separación del borde del documento, px del documento. */
  margen?: number;
  texto?: string;
}> = ({ esquina = 'abajo-der', tam = 22, margen = 14, texto = 'RECREACIÓN' }) => {
  const [v, h] = esquina.split('-') as ['abajo' | 'arriba', 'der' | 'izq'];
  return (
    <div style={{
      position: 'absolute', [v === 'abajo' ? 'bottom' : 'top']: margen, [h === 'der' ? 'right' : 'left']: margen,
      background: '#f1eadb', color: TINTA, fontFamily: fuente.maquina, fontSize: tam, lineHeight: 1, letterSpacing: '0.14em',
      padding: `${tam * 0.32}px ${tam * 0.5}px ${tam * 0.26}px ${tam * 0.58}px`,
      boxShadow: `inset 0 0 0 1px ${TINTA}55, 0 1px 2px rgba(0,0,0,.35)`, transform: `rotate(${h === 'der' ? -1.2 : 1.2}deg)`, whiteSpace: 'nowrap',
    }}>
      {texto}
    </div>
  );
};
