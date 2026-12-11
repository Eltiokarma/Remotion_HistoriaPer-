import { clamp, mix, tramo } from '../../../direction/anim';
import { TINTA } from '../paleta';
import { useTrazo } from './Mundo';

export type MoliendaJson = {
  a: number;
  b: number;
  poligonos: { puntos: number[][]; c: number[]; plata: boolean; aparta?: number[]; gira?: number }[];
  anillos: { x: number; y: number; r: number; celda: number }[];
  gotitas: { abre: number[]; tray: number[][]; r: number }[];
};

/** Cuadros de la molienda (del guion, P3). */
export type BeatsMolienda = { roca: number; parte: number; contacto: number; abre: number; pega: number; separa: number; olvida?: number };

/**
 * D3 · Molienda (guion §3.4, P3): la roca de polígonos cae a su sitio (sin deformarse), se parte, la gota se abre en gotitas que
 * van a los anillos de plata (trayectorias 1/d² precalculadas en `formas.json`), cada anillo se rellena de mercurio al recibir su
 * gotita, y lo que no tiene plata se aparta al rastro mientras los anillos llenos se juntan en la pella. Devuelve también dónde
 * está la pella (para que la composición la siga). Mudo salvo la gota (`23-mercurio`).
 */
export const Molienda: React.FC<{ m: MoliendaJson; cx: number; cy: number; f: number; b: BeatsMolienda }> = ({ m, cx, cy, f, b }) => {
  const g = useTrazo();
  if (f < b.roca) return null;
  const cae = tramo(f, b.roca, 10, 'tenso');
  const dy = mix(-160, 0, cae);
  const parte = tramo(f, b.parte, 14, 'ligero');
  const separa = tramo(f, b.separa, 10, 'natural');
  const junta = tramo(f, b.separa, 14, 'pesado');
  const llegada = b.pega + 28;
  return (
    <g opacity={Math.min(1, cae * 2)}>
      {m.poligonos.map((p, i) => {
        const L = Math.hypot(p.c[0], p.c[1]) || 1;
        const abre = Math.min(24, L * 0.28) * parte;
        let x = cx + p.c[0] + (p.c[0] / L) * abre;
        let y = cy + p.c[1] + (p.c[1] / L) * abre + dy;
        let rot = 0;
        let alfa = 1;
        let color: string = TINTA.tinta;
        if (!p.plata && p.aparta) {
          x += p.aparta[0] * separa;
          y += p.aparta[1] * separa;
          rot = (p.gira ?? 0) * separa;
          // al rastro (α 0,35) y, cuando el proceso sigue en el horno, fuera
          alfa = mix(1, 0.35, separa) * (b.olvida ? 1 - tramo(f, b.olvida, 14, 'natural') : 1);
          color = separa > 0.5 ? TINTA.rastro : TINTA.tinta;
        } else if (p.plata) {
          // la piedra con plata se queda sin piedra: se va al juntarse la pella
          alfa = 1 - junta;
        }
        if (alfa <= 0.01) return null;
        const d = p.puntos.map(([px, py], j) => `${j ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`).join(' ') + ' Z';
        return (
          <path key={i} d={d} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`} fill={TINTA.papel} stroke={color} strokeWidth={g(6)} strokeLinejoin="round" opacity={alfa} />
        );
      })}
      {/* los anillos de plata: aparecen al partirse; se llenan de mercurio al llegar su gotita; se juntan en la pella */}
      {m.anillos.map((a, i) => {
        if (parte <= 0) return null;
        const p = m.poligonos[a.celda];
        const L = Math.hypot(p.c[0], p.c[1]) || 1;
        const abre = Math.min(24, L * 0.28) * parte;
        const x0 = cx + a.x + (p.c[0] / L) * abre, y0 = cy + a.y + (p.c[1] / L) * abre + dy;
        const x = mix(x0, cx + a.x * 0.18, junta), y = mix(y0, cy + a.y * 0.18, junta);
        const lleno = clamp((f - (llegada - 6)) / 6);
        return (
          <circle key={`a${i}`} cx={x} cy={y} r={a.r} fill={lleno > 0 ? TINTA.mercurio : TINTA.papel} fillOpacity={lleno > 0 ? lleno : 1}
            stroke={lleno >= 1 ? TINTA.mercurioContorno : TINTA.apagado} strokeWidth={g(4)} opacity={clamp(parte * 3) * (1 - clamp((junta - 0.7) / 0.3))} />
        );
      })}
      {/* las gotitas: se abren desde el contacto y van a su anillo */}
      {f >= b.abre && f < llegada + 2 ? m.gotitas.map((gt, i) => {
        const abre = tramo(f, b.abre, 6, 'ligero');
        let x = mix(cx, cx + gt.abre[0], abre), y = mix(cy - m.b * 0.6, cy + gt.abre[1], abre);
        if (f >= b.pega) {
          const t = Math.min(gt.tray.length - 1, Math.max(0, f - b.pega));
          // la simulación es sobre la roca entera: se le suma lo que se abrió la celda de su anillo
          const p = m.poligonos[m.anillos[i].celda];
          const L = Math.hypot(p.c[0], p.c[1]) || 1;
          const off = Math.min(24, L * 0.28) * parte * (t / (gt.tray.length - 1));
          x = cx + gt.tray[t][0] + (p.c[0] / L) * off;
          y = cy + gt.tray[t][1] + (p.c[1] / L) * off;
        }
        return <circle key={`g${i}`} cx={x} cy={y} r={gt.r} fill={TINTA.mercurio} stroke={TINTA.mercurioContorno} strokeWidth={g(3)} />;
      }) : null}
    </g>
  );
};
