/**
 * sh02 · El informe secreto · ANIMATIC V2 (primer paso), SIN VOZ, sobre los tiempos estimados de la V1b.
 * Plan: `videos/shorts/ep1/sh02/planos.md` (P01–P36). Cada plano empieza en una frase y una fracción (`T`), y su contenido se anima
 * con el reloj de la composición (`t`, en segundos), así que con la voz real solo cambia `v1b/mapa_tiempos.json`.
 *
 * Nivel de miniatura: figuras del elenco aprobado (`sh03v3/personajes2`, con `pulido`), papeles dibujados en código, mapas de
 * costas reales. Cortes duros entre planos; dentro de cada plano, un cambio visible cada 3 s o menos.
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { mix, tramo } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { Personaje2 } from '../sh03v3/personajes2/Personaje2';
import { bolsaObj, corona2, sitial2 } from '../sh03v3/personajes2/objetos2';
import { FiguraPlana } from '../sh03v3/personajes2/Personaje2';
import { VarianteSh03 } from '../sh03v3/variante';
import { ALTO, ANCHO, ap, PrecargaRetratos, Ficha, Fondo, Hoja, L, Manuscrito, Mapa, Monedas, OCRE, Pluma, Retrato, Rot, type Lugar } from './piezas';
import { ESTIMADO, FPS, T } from './tiempos';

type Plano = { id: string; a: [string, number]; dibuja: (t: number) => React.ReactNode };

const conK = (l: Lugar, k: number): Lugar => ({ ...l, k });
const SUDAMERICA: [number, number] = [-66, -18];
const ESC_SUDAMERICA = 1050;

/** La cadena de abajo arriba (P22, P25, P28): cuatro bandas, cada figura recortada en su banda. */
const BANDAS = [
  { y: 150, texto: 'el virrey' },
  { y: 560, texto: 'juez de residencia' },
  { y: 970, texto: 'corregidor' },
  { y: 1380, texto: 'tributarios' },
] as const;
const ALTO_BANDA = 380;

const Banda: React.FC<{ i: number; k?: number; children: React.ReactNode; rotulo?: boolean; tono?: string }> = ({ i, k = 1, children, rotulo = true, tono = TINTA.luz }) => {
  if (k <= 0) return null;
  const b = BANDAS[i];
  return (
    <g opacity={k}>
      <defs><clipPath id={`banda-${i}`}><rect x={60} y={b.y} width={960} height={ALTO_BANDA} /></clipPath></defs>
      <rect x={60} y={b.y} width={960} height={ALTO_BANDA} fill={tono} />
      <g clipPath={`url(#banda-${i})`}>{children}</g>
      <rect x={60} y={b.y} width={960} height={ALTO_BANDA} fill="none" stroke={TINTA.tinta} strokeWidth={6} />
      {rotulo ? <text x={90} y={b.y + 60} fontFamily={fuente.mono} fontWeight={600} fontSize={44} fill={TINTA.tinta} stroke={tono} strokeWidth={8} paintOrder="stroke">{b.texto}</text> : null}
    </g>
  );
};

const Cadena: React.FC<{ t: number; desde?: number; virreyK?: number; honrado?: number }> = ({ t, desde = -Infinity, virreyK = 1, honrado = 0 }) => {
  const k = (i: number) => (Number.isFinite(desde) ? ap(t, desde + (3 - i) * 0.25, 0.3) : 1);
  return (
    <g>
      <Banda i={3} k={k(3)}>
        {[230, 420, 610, 800].map((x, j) => <Personaje2 key={j} tipo="tributario" pose={j === 1 ? 'entrega' : 'quieto'} x={x} y={1520} s={0.5} mira={j % 2 ? -1 : 1} />)}
      </Banda>
      <Banda i={2} k={k(2)}>
        <Personaje2 tipo="corregidor" pose="cobra" x={720} y={1110} s={0.55} mira={-1} />
        {honrado > 0 ? <g opacity={honrado}><Personaje2 tipo="funcionario" x={380} y={1110} s={0.55} /></g> : null}
      </Banda>
      <Banda i={1} k={k(1)}>
        <Personaje2 tipo="funcionario" x={720} y={700} s={0.55} mira={-1} />
        <g transform="translate(470 840) scale(0.45)"><FiguraPlana fig={bolsaObj('llena')} /></g>
      </Banda>
      <Banda i={0} k={k(0) * virreyK}>
        <Personaje2 tipo="virrey" pose="reparte" x={720} y={290} s={0.55} mira={-1} silueta />
      </Banda>
    </g>
  );
};

const Cita: React.FC<{ y?: number; s?: number; aquellos?: number }> = ({ y = 760, s = 1, aquellos = 0 }) => {
  const lineas = ['«Empieza el abuso', 'del Perú desde', 'aquellos', 'que debieran', 'corregirlo.»'];
  return (
    <g transform={`translate(540 ${y}) scale(${s})`}>
      {lineas.map((l, i) => (
        <text key={i} x={0} y={-260 + i * 132} textAnchor="middle" fontFamily={fuente.libro} fontStyle="italic" fontSize={112} fill={TINTA.tinta}>{l}</text>
      ))}
      {aquellos > 0 ? <line x1={-200} x2={-200 + 400 * aquellos} y1={30} y2={30} stroke={TINTA.rojo} strokeWidth={14} strokeLinecap="round" /> : null}
      <text x={0} y={430} textAnchor="middle" fontFamily={fuente.maquina} fontSize={38} fill={TINTA.sombra}>Jorge Juan y Antonio de Ulloa</text>
      <text x={0} y={482} textAnchor="middle" fontFamily={fuente.maquina} fontSize={38} fill={TINTA.sombra}>«Discurso», 1749, f. 830</text>
    </g>
  );
};

const PLANOS: Plano[] = [
  // ── ancla y promesa ──
  { id: 'P01', a: ['f00', -1], dibuja: (t) => (
    <g>
      <Mapa centro={SUDAMERICA} escala={ESC_SUDAMERICA} />
      <Ficha t={t} desde={T('f00', 0)} x={110} y={1560} ancho={860} tam={50} lineas={['Sudamérica', 'mediados del siglo XVIII']} />
    </g>
  ) },
  { id: 'P02', a: ['f01', 0], dibuja: (t) => (
    <g>
      <Fondo piso={1920} />
      <Retrato cual="juan" x={300} y={760} r={210} k={ap(t, T('f01', 0.3))} nota />
      <Retrato cual="ulloa" x={780} y={760} r={210} k={ap(t, T('f01', 0.55))} nota />
      <Rot t={t} desde={T('f01', 0.35)} x={70} y={1170} texto="Jorge Juan" linea2="marino del rey" />
      <Rot t={t} desde={T('f01', 0.6)} x={500} y={1330} texto="Antonio de Ulloa" linea2="marino del rey" />
    </g>
  ) },
  { id: 'P02b', a: ['f01', 0.78], dibuja: (t) => {
    const k = tramo(t, T('f01', 0.78), 0.8, 'solemne');
    return (
      <g>
        <Mapa centro={SUDAMERICA} escala={ESC_SUDAMERICA} tierra={k > 0.5 ? TINTA.luz : TINTA.papel} />
        <Retrato cual="juan" x={mix(300, 380, k)} y={mix(760, 230, k)} r={mix(210, 110, k)} />
        <Retrato cual="ulloa" x={mix(780, 700, k)} y={mix(760, 230, k)} r={mix(210, 110, k)} />
      </g>
    );
  } },
  { id: 'P03', a: ['f02', 0.12], dibuja: (t) => {
    const abre = t > T('f02', 0.5) ? 1 : 0;
    const barra = tramo(t, T('f02', 0.52), 0.5, 'ligero');
    const tiembla = Math.sin((t - T('f02', 0.8)) * 40) * 6 * (1 - tramo(t, T('f02', 0.8), 0.4)) * (t > T('f02', 0.8) ? 1 : 0);
    return (
      <g>
        <Fondo piso={1920} />
        <g transform={`translate(${tiembla} 0)`}>
          <Manuscrito x={540} y={900} s={1.05} abierto={abre} escrito={1} barra={barra} cinta="confidencial" cintaK={ap(t, T('f02', 0.25))} />
        </g>
        {abre ? <text x={540} y={1340} textAnchor="middle" fontFamily={fuente.maquina} fontSize={54} fill={TINTA.tinta} opacity={ap(t, T('f02', 0.55))}>una sola frase</text> : null}
      </g>
    );
  } },
  // ── quiénes y viaje ──
  { id: 'P04', a: ['f03', 0], dibuja: (t) => (
    <g>
      <Fondo piso={1920} />
      <Retrato cual="juan" x={300} y={720} r={200} />
      <Retrato cual="ulloa" x={780} y={720} r={200} />
      <Rot t={t} desde={T('f03', 0.12)} x={600} y={1060} texto="19 años" />
      <Rot t={t} desde={T('f03', 0.18)} x={140} y={1060} texto="22 años" />
      <Ficha t={t} desde={T('f03', 0.22)} x={290} y={1300} ancho={500} tam={46} lineas={['hacia 1735']} />
    </g>
  ) },
  { id: 'P05', a: ['f03', 0.36], dibuja: (t) => {
    const z = tramo(t, T('f03', 0.36), 1.8, 'solemne');
    const centro: [number, number] = [mix(SUDAMERICA[0], -78.5, z), mix(SUDAMERICA[1], -0.7, z)];
    return (
      <g>
        <Mapa centro={centro} escala={mix(ESC_SUDAMERICA, 9000, z)} lugares={[conK(L.quito, ap(t, T('f03', 0.6)))]} arco={tramo(t, T('f03', 0.62), 2, 'ligero')} />
        <Rot t={t} desde={T('f03', 0.75)} x={120} y={1380} texto="arco del meridiano" linea2="medir la curva de la Tierra" />
      </g>
    );
  } },
  { id: 'P06', a: ['f04', 0], dibuja: (t) => {
    const k = tramo(t, T('f04', 0.3), 0.6, 'pesado');
    return (
      <g>
        <Fondo piso={1920} />
        <Hoja x={mix(540, 380, k)} y={mix(900, 760, k)} rot={-4} titulo="orden · 1735" lineas={['medir, con los', 'sabios franceses']} apagada={k > 0.5} />
        <Hoja x={mix(700, 600, k)} y={mix(1300, 1080, k)} rot={3} k={k} titulo="orden aparte" lineas={['anotar cómo', 'se gobierna']} escribe={tramo(t, T('f04', 0.6), 1.2, 'ligero')} />
      </g>
    );
  } },
  { id: 'P07', a: ['f05', 0], dibuja: (t) => {
    const por = [L.quito, L.lima, L.panama, L.cartagena, L.chile] as Lugar[];
    const ks = [0.12, 0.2, 0.28, 0.35, 0.42].map((f) => ap(t, T('f05', f)));
    const avance = tramo(t, T('f05', 0.12), T('f05', 0.42) - T('f05', 0.12), 'natural');
    return (
      <g>
        <Mapa centro={[-72, -12]} escala={1350} cy={900} lugares={por.map((l, i) => conK({ ...l, lado: i === 2 ? 'izq' : 'der' }, ks[i]))} ruta={{ por, avance }} />
        <Ficha t={t} desde={T('f05', 0)} x={540} y={1600} ancho={440} tam={48} lineas={['1736–1744']} />
      </g>
    );
  } },
  { id: 'P08', a: ['f05', 0.6], dibuja: (t) => (
    <g>
      <Fondo piso={1920} />
      <Hoja x={540} y={940} w={760} h={900} rot={-2} titulo="lo que anotaron" lineas={['sobornos', 'abusos de', 'funcionarios']} tam={64}
        escribe={tramo(t, T('f05', 0.62), T('f05', 1) - T('f05', 0.62), 'natural')} />
      <Pluma x={mix(300, 760, tramo(t, T('f05', 0.62), 2))} y={mix(1000, 1140, tramo(t, T('f05', 0.62), 2))} />
    </g>
  ) },
  { id: 'P09', a: ['f06', 0], dibuja: (t) => (
    <g>
      <Fondo piso={1920} />
      <Manuscrito x={540} y={1150} s={0.9} abierto={0} cinta="confidencial" />
      <Ficha t={t} desde={T('f06', 0)} x={70} y={240} ancho={940} tam={44} lineas={['1748–1749', 'por encargo del marqués de la Ensenada,', 'ministro principal de Fernando VI']} />
    </g>
  ) },
  { id: 'P10', a: ['f06', 0.5], dibuja: (t) => {
    const e = tramo(t, T('f06', 0.5), 1.6, 'natural');
    return (
      <g>
        <Fondo piso={1920} />
        <Manuscrito x={540} y={900} s={1.1} abierto={1} escrito={e} />
        <Pluma x={mix(180, 900, e)} y={mix(700, 1080, e)} />
        <Rot t={t} desde={T('f06', 0.8)} x={150} y={1360} texto="solo para los ministros" />
      </g>
    );
  } },
  // ── de abajo ──
  { id: 'P11', a: ['f07', 0], dibuja: (t) => {
    const k = tramo(t, T('f07', 0.3), 0.9, 'pesado');
    return (
      <g>
        <Fondo piso={1920} />
        <Manuscrito x={540} y={760} s={0.9} abierto={1} />
        <path d={`M540 1100 L540 ${1100 + 420 * k}`} stroke={TINTA.tinta} strokeWidth={14} strokeLinecap="round" />
        {k > 0.98 ? <path d="M490 1470 L540 1540 L590 1470" fill="none" stroke={TINTA.tinta} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /> : null}
        <Rot t={t} desde={T('f07', 0.3)} x={600} y={1240} texto="desde abajo" />
      </g>
    );
  } },
  { id: 'P12', a: ['f08', 0], dibuja: (t) => (
    <g>
      <Fondo piso={1500} />
      <Personaje2 tipo="tributario" pose={t > T('f08', 0.55) ? 'entrega' : 'quieto'} x={540} y={760} s={1.25} opciones={{ monedas: t > T('f08', 0.55) ? 4 : 0 }} />
      <Rot t={t} desde={T('f08', 0.7)} x={130} y={1560} texto="tributo" linea2="4 a 9 pesos al año" />
    </g>
  ) },
  { id: 'P13', a: ['f09', 0], dibuja: (t) => (
    <g>
      <Fondo piso={1500} />
      <Personaje2 tipo="corregidor" pose={t > T('f09', 0.25) ? 'cobra' : 'quieto'} x={560} y={740} s={1.25} mira={-1} />
      <Rot t={t} desde={T('f09', 0.12)} x={90} y={1560} texto="corregidor" linea2="gobernaba una provincia" />
    </g>
  ) },
  { id: 'P14', a: ['f09', 0.52], dibuja: (t) => {
    const ls = [L.trujillo, L.lima, L.cuzco, L.arequipa, L.puno].map((l) => conK({ ...l, lado: l === L.lima || l === L.arequipa ? 'izq' : 'der' } as Lugar, ap(t, T('f09', 0.55))));
    return (
      <g>
        <Mapa centro={[-74.5, -12]} escala={4200} lugares={ls} />
        <Rot t={t} desde={T('f09', 0.55)} x={300} y={1640} texto="cada provincia" />
      </g>
    );
  } },
  { id: 'P15', a: ['f10', 0], dibuja: (t) => {
    const enc = ap(t, T('f10', 0.62), 0.3);
    const fila: { tipo: 'muchacho' | 'anciano' | 'muleta' | 'cacique'; x: number; foco: boolean }[] = [
      { tipo: 'muchacho', x: 170, foco: true }, { tipo: 'anciano', x: 410, foco: true }, { tipo: 'muleta', x: 650, foco: false }, { tipo: 'cacique', x: 890, foco: false },
    ];
    return (
      <g>
        <Fondo piso={1180} />
        {fila.map((f) => (
          <g key={f.tipo} opacity={f.foco ? 1 : 1 - enc * 0.55}>
            <Personaje2 tipo={f.tipo} x={f.x} y={700} s={0.62} opciones={{ entero: true }} />
          </g>
        ))}
        <Personaje2 tipo="corregidor" pose="cobra" x={540} y={1430} s={0.9} />
        <Rot t={t} desde={T('f10', 0.25)} x={70} y={160} texto="exentos por ley" linea2="menores de 18 · mayores de 55" />
      </g>
    );
  } },
  { id: 'P16', a: ['f10b', 0], dibuja: (t) => {
    const golpe = t > T('f10b', 0.55);
    return (
      <g>
        <Fondo piso={1500} />
        <Personaje2 tipo="tributario" pose="noPuede" x={330} y={820} s={1.0} />
        <Personaje2 tipo="corregidor" pose={golpe ? 'golpea' : 'amenaza'} x={780} y={780} s={1.05} mira={-1} />
      </g>
    );
  } },
  { id: 'P17', a: ['f11', 0], dibuja: (t) => {
    const izq = tramo(t, T('f11', 0.05), 1.0, 'natural');
    const cofre = ap(t, T('f11', 0.28));
    const der = tramo(t, T('f11', 0.45), 0.9, 'natural');
    const dif = tramo(t, T('f11', 0.82), 0.6, 'solemne');
    const filasI = 11, filasD = 7;
    return (
      <g>
        <Fondo piso={1920} />
        <g transform="translate(540 640)">
          <rect x={-470} y={-330} width={940} height={760} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
          <line x1={0} x2={0} y1={-330} y2={430} stroke={TINTA.tinta} strokeWidth={6} />
          <text x={-235} y={-260} textAnchor="middle" fontFamily={fuente.mono} fontWeight={600} fontSize={50} fill={TINTA.tinta}>cobrados</text>
          <text x={235} y={-260} textAnchor="middle" fontFamily={fuente.mono} fontWeight={600} fontSize={50} fill={TINTA.tinta}>declarados</text>
          {Array.from({ length: filasI }, (_, i) => (i < izq * filasI ? <line key={i} x1={-420} x2={-60} y1={-190 + i * 54} y2={-190 + i * 54} stroke={TINTA.tinta} strokeWidth={6} /> : null))}
          {Array.from({ length: filasD }, (_, i) => (i < der * filasD ? <line key={i} x1={60} x2={420} y1={-190 + i * 54} y2={-190 + i * 54} stroke={TINTA.tinta} strokeWidth={6} /> : null))}
          {dif > 0 ? <rect x={-430} y={-190 + filasD * 54 - 30} width={380} height={(filasI - filasD) * 54 + 6} fill="none" stroke={TINTA.rojo} strokeWidth={10} opacity={dif} /> : null}
        </g>
        <g opacity={cofre} transform="translate(800 1420)">
          <rect x={-150} y={-110} width={300} height={190} fill="#8E6A46" stroke={TINTA.tinta} strokeWidth={6} />
          <path d="M-150 -110 Q0 -200 150 -110" fill="#8E6A46" stroke={TINTA.tinta} strokeWidth={6} />
          <path d={`M-10 ${-560 + 0} L-10 -180`} stroke={TINTA.tinta} strokeWidth={6} strokeDasharray="12 12" opacity={der} />
        </g>
        <Rot t={t} desde={T('f11', 0.28)} x={560} y={1640} texto="cajas reales" linea2="tesoro del rey" />
        {dif > 0 ? (
          <g opacity={dif}>
            <path d={`M${-430 + 540 + 190} ${640 - 190 + filasI * 54} Q 160 1360 260 1440`} fill="none" stroke={TINTA.rojo} strokeWidth={8} strokeDasharray="14 10" />
            <g transform="translate(250 1500) scale(0.7)"><FiguraPlana fig={bolsaObj('llena')} /></g>
            <text x={110} y={1800} fontFamily={fuente.mono} fontWeight={600} fontSize={46} fill={TINTA.rojo}>la diferencia</text>
          </g>
        ) : null}
      </g>
    );
  } },
  // ── hacia arriba ──
  { id: 'P18', a: ['f12', 0], dibuja: (t) => {
    const juez = ap(t, T('f12', 0.38));
    const pasa = tramo(t, T('f12', 0.82), 0.8, 'pesado');
    return (
      <g>
        <Fondo piso={1500} />
        <Personaje2 tipo="corregidor" x={290} y={820} s={0.95} />
        <g opacity={juez}><Personaje2 tipo="funcionario" x={800} y={800} s={1.0} mira={-1} /></g>
        <g transform={`translate(${mix(400, 680, pasa)} ${mix(1180, 1120, pasa) - Math.sin(pasa * Math.PI) * 140}) scale(0.6)`}><FiguraPlana fig={bolsaObj('llena')} /></g>
        <Rot t={t} desde={T('f12', 0.42)} x={420} y={300} texto="juez de residencia" ancla={[800, 640]} />
        {t < T('f12', 0.3) ? <text x={540} y={260} textAnchor="middle" fontFamily={fuente.libro} fontStyle="italic" fontSize={80} fill={TINTA.tinta}>¿y el castigo?</text> : null}
      </g>
    );
  } },
  { id: 'P19', a: ['f13', 0], dibuja: (t) => {
    const sube = tramo(t, T('f13', 0.45), 1.0, 'pesado');
    const guerra = ap(t, T('f13', 0.78));
    return (
      <g>
        <Fondo piso={1920} />
        <g transform="translate(330 1150) rotate(-12)">
          <rect x={-14} y={-560} width={28} height={760} fill="#8E6A46" stroke={TINTA.tinta} strokeWidth={6} />
          <circle cx={0} cy={-570} r={34} fill="#7A8A94" stroke={TINTA.tinta} strokeWidth={6} />
        </g>
        <Rot t={t} desde={T('f13', 0.15)} x={60} y={1380} texto="se vende" linea2="desde 1678" ancla={[300, 1100]} />
        <g transform="translate(760 520) scale(0.9)"><FiguraPlana fig={corona2()} /></g>
        <Monedas x={mix(380, 760, sube)} y={mix(900, 640, sube)} n={4} s={0.8} />
        <Rot t={t} desde={T('f13', 0.45)} x={600} y={300} texto="la Corona" />
        <g opacity={guerra}><Ficha t={t} desde={T('f13', 0.78)} x={430} y={760} ancho={600} tam={42} lineas={['para sus guerras', 'en Europa']} /></g>
      </g>
    );
  } },
  { id: 'P20', a: ['f14', 0], dibuja: (t) => {
    const crece = tramo(t, T('f14', 0.65), 0.9, 'natural');
    return (
      <g>
        <Fondo piso={1500} />
        <Personaje2 tipo="corregidor" pose="recoge" x={420} y={760} s={1.1} />
        <g transform={`translate(800 1300) scale(${0.6 + crece * 0.5})`}>
          <FiguraPlana fig={bolsaObj('vacia')} apagado fondo={TINTA.papel} />
        </g>
        <text x={800} y={1720} textAnchor="middle" fontFamily={fuente.mono} fontWeight={600} fontSize={52} fill={TINTA.tinta} opacity={crece}>y más</text>
      </g>
    );
  } },
  { id: 'P21', a: ['f15', 0], dibuja: (t) => {
    const merito = ap(t, T('f15', 0.25));
    const regalos = ap(t, T('f15', 0.55));
    const avanza = tramo(t, T('f15', 0.7), 0.9, 'pesado');
    return (
      <g>
        <Fondo piso={1500} />
        <g transform="translate(540 1180) scale(0.75)"><FiguraPlana fig={sitial2(false)} /></g>
        <Rot t={t} desde={T('f15', 0.05)} x={380} y={300} texto="vacante" />
        <g opacity={merito * (1 - avanza * 0.6)}>
          <Personaje2 tipo="funcionario" x={190} y={1020} s={0.7} />
          <Hoja x={190} y={1420} w={220} h={160} titulo="méritos" tam={34} />
        </g>
        <g opacity={regalos} transform={`translate(${mix(0, -120, avanza)} 0)`}>
          <Personaje2 tipo="comerciante" pose="paga" x={900} y={1020} s={0.7} mira={-1} opciones={{ bolsa: { abre: 1, lleno: 1 } }} />
        </g>
        <Rot t={t} desde={T('f15', 0.7)} x={80} y={1600} texto="«regalos de valor»" linea2="Discurso, f. 834" />
      </g>
    );
  } },
  { id: 'P22', a: ['f16', 0], dibuja: (t) => {
    const virrey = ap(t, T('f16', 0.3));
    const abre = tramo(t, T('f16', 0.72), 1.0, 'solemne');
    if (abre <= 0) {
      return (
        <g>
          <Fondo piso={1920} />
          <g transform="translate(540 1220) scale(0.8)"><FiguraPlana fig={sitial2(true)} /></g>
          <g opacity={virrey}><Personaje2 tipo="virrey" pose="reparte" x={540} y={720} s={1.05} silueta /></g>
          <Rot t={t} desde={T('f16', 0.32)} x={330} y={200} texto="el virrey" />
          {virrey <= 0 ? <text x={540} y={300} textAnchor="middle" fontFamily={fuente.libro} fontStyle="italic" fontSize={80} fill={TINTA.tinta}>¿quién repartía?</text> : null}
        </g>
      );
    }
    return (
      <g>
        <Fondo piso={1920} />
        <g opacity={abre}><Cadena t={t} /></g>
      </g>
    );
  } },
  // ── golpe ──
  { id: 'P23', a: ['f17', 0], dibuja: (t) => (
    <g>
      <Fondo piso={1920} />
      <Manuscrito x={540} y={900} s={1.15} abierto={1} luzRenglon={tramo(t, T('f17', 0.75), 1.0, 'solemne')} />
      <Pluma x={mix(300, 560, tramo(t, T('f17', 0), 1.5))} y={1000} />
    </g>
  ) },
  { id: 'P24', a: ['f18', 0], dibuja: () => (
    <g>
      <Fondo piso={1920} color={TINTA.luz} />
      <Cita />
    </g>
  ) },
  { id: 'P25', a: ['f19', 0], dibuja: (t) => {
    const sub = tramo(t, T('f19', 0), 0.6, 'solemne');
    const linea = tramo(t, T('f19', 0.28), 1.6, 'solemne');
    const grupos = ap(t, T('f19', 0.65));
    return (
      <g>
        <Fondo piso={1920} />
        <Banda i={0} rotulo={false}>
          <Personaje2 tipo="virrey" pose="quieto" x={760} y={290} s={0.55} mira={-1} silueta />
          <g opacity={grupos}>
            {[260, 400, 540].map((x, j) => <Personaje2 key={j} tipo="comerciante" x={x} y={330} s={0.42} opciones={{ bolsa: { abre: 0 } }} />)}
          </g>
        </Banda>
        {grupos > 0 ? <path d="M600 330 L690 300" stroke={TINTA.tinta} strokeWidth={6} opacity={grupos} /> : null}
        <g transform="translate(0 280)"><Cita y={900} s={0.72} aquellos={sub} /></g>
        {linea > 0 ? <path d="M690 1195 C 1010 1150, 1010 720, 800 540" fill="none" stroke={TINTA.rojo} strokeWidth={14} pathLength={1} strokeDasharray={`${linea} 1`} /> : null}
        <Rot t={t} desde={T('f19', 0.65)} x={90} y={580} texto="el virrey" linea2="+ grupos de intereses locales" />
      </g>
    );
  } },
  { id: 'P26', a: ['f20', 0], dibuja: (t) => {
    const bajan = tramo(t, T('f20', 0.38), 0.8);
    const bolsa = tramo(t, T('f20', 0.8), 0.7, 'pesado');
    return (
      <g>
        <Fondo piso={1500} />
        <Personaje2 tipo="virrey" pose="reparte" x={540} y={560} s={0.95} silueta />
        {[180, 900].map((x, j) => (
          <g key={j} transform={`translate(0 ${bajan * 40})`}><Personaje2 tipo="funcionario" x={x} y={1260} s={0.6} mira={j ? -1 : 1} /></g>
        ))}
        <g opacity={bolsa} transform={`translate(${mix(900, 700, bolsa)} ${mix(1500, 1000, bolsa)}) scale(0.55)`}><FiguraPlana fig={bolsaObj('llena')} /></g>
        <Rot t={t} desde={T('f20', 0.38)} x={260} y={1600} texto="sin oposición" />
      </g>
    );
  } },
  { id: 'P27', a: ['f21', 0], dibuja: (t) => {
    const otros = ap(t, T('f21', 0.55), 0.4);
    return (
      <g>
        <Fondo piso={1920} />
        {[0, 1, 2].map((j) => (
          <g key={j}>
            <Personaje2 tipo="virrey" pose="cobra" x={200 + j * 340} y={420} s={0.55} silueta />
            <g transform={`translate(${260 + j * 340} 720) scale(0.32)`}><FiguraPlana fig={bolsaObj('llena')} /></g>
          </g>
        ))}
        <Rot t={t} desde={T('f21', 0.1)} x={180} y={900} texto="algunos" linea2="por cargos y sentencias" />
        <g opacity={otros}>
          <rect x={60} y={1080} width={960} height={600} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
          {[0, 1].map((j) => <Personaje2 key={j} tipo="virrey" pose="quieto" x={360 + j * 360} y={1290} s={0.55} silueta />)}
        </g>
        <Rot t={t} desde={T('f21', 0.58)} x={230} y={1720} texto="otros" linea2="no aceptaron nada" />
      </g>
    );
  } },
  { id: 'P28', a: ['f22', 0], dibuja: (t) => {
    const honrado = ap(t, T('f22', 0.25));
    const reglas = tramo(t, T('f22', 0.72), 0.5);
    if (reglas <= 0) return (<g><Fondo piso={1920} /><Cadena t={t} honrado={honrado} /></g>);
    return (
      <g>
        <Fondo piso={1920} />
        <Hoja x={540} y={900} w={760} h={980} rot={-2} titulo="las reglas" lineas={['se venden los cargos', 'el juez se compra', 'el virrey reparte']} tam={54} />
        {[0, 1, 2].map((i) => <line key={i} x1={210} x2={210 + 640 * Math.min(1, reglas * 3 - i)} y1={598 + i * 81 - 18} y2={598 + i * 81 - 18} stroke={TINTA.rojo} strokeWidth={9} opacity={reglas * 3 - i > 0 ? 1 : 0} />)}
        <Rot t={t} desde={T('f22', 0.75)} x={230} y={1500} texto="cambiar las reglas" />
      </g>
    );
  } },
  // ── remate ──
  { id: 'P29', a: ['f23', 0], dibuja: () => (
    <g><Fondo piso={1920} /><Manuscrito x={540} y={900} s={1.05} cinta="confidencial" /></g>
  ) },
  { id: 'P30', a: ['f24', 0], dibuja: (t) => (
    <g>
      <Fondo piso={1920} />
      {[0, 1, 2].map((i) => (
        <Hoja key={i} x={420 + i * 110} y={980 - i * 90} w={520} h={680} rot={-6 + i * 5} k={ap(t, T('f24', 0.1 + i * 0.28))} titulo={`copia ${i + 1}`} lineas={['Discurso y', 'reflexiones…']} tam={44} />
      ))}
      <Ficha t={t} desde={T('f24', 0.05)} x={170} y={1540} ancho={740} tam={48} lineas={['inédito · 1749–1826']} />
    </g>
  ) },
  { id: 'P31', a: ['f25', 0], dibuja: (t) => (
    <g>
      <Mapa centro={[-2, 50]} escala={2600} lugares={[conK(L.londres, ap(t, T('f25', 0.3)))]} />
      <Ficha t={t} desde={T('f25', 0)} x={250} y={1500} ancho={560} tam={50} lineas={['1826']} />
    </g>
  ) },
  { id: 'P32', a: ['f25', 0.45], dibuja: (t) => {
    const imp = tramo(t, T('f25', 0.72), 0.5, 'tenso');
    return (
      <g>
        <Fondo piso={1920} />
        <g transform="translate(540 880)">
          <rect x={-330} y={-460} width={660} height={920} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={7} />
          <rect x={-300} y={-430} width={600} height={860} fill="none" stroke={TINTA.tinta} strokeWidth={3} />
          <g opacity={imp} transform={`scale(${mix(1.08, 1, imp)})`}>
            <text x={0} y={-230} textAnchor="middle" fontFamily={fuente.imprenta} fontSize={84} fill={TINTA.tinta}>NOTICIAS</text>
            <text x={0} y={-130} textAnchor="middle" fontFamily={fuente.imprenta} fontSize={84} fill={TINTA.tinta}>SECRETAS</text>
            <text x={0} y={-40} textAnchor="middle" fontFamily={fuente.imprenta} fontSize={64} fill={TINTA.tinta}>DE AMÉRICA</text>
            <line x1={-200} x2={200} y1={20} y2={20} stroke={TINTA.tinta} strokeWidth={4} />
            <text x={0} y={330} textAnchor="middle" fontFamily={fuente.imprentaItalica} fontSize={46} fill={TINTA.tinta}>Londres · 1826</text>
          </g>
        </g>
        <Rot t={t} desde={T('f25', 0.5)} x={90} y={1430} texto="David Barry" linea2="comerciante inglés" />
      </g>
    );
  } },
  { id: 'P33', a: ['f26', 0], dibuja: (t) => (
    <g>
      <Mapa centro={[-75, -12.5]} escala={5200} lugares={[conK(L.lima, 1), conK(L.huancavelica, ap(t, T('f26', 0.3)))]} />
      <Rot t={t} desde={T('f26', 0.3)} x={90} y={1460} texto="Huancavelica" linea2="mina de mercurio · 1758–1764" />
    </g>
  ) },
  { id: 'P34', a: ['f26', 0.5], dibuja: (t) => {
    const cierran = tramo(t, T('f26', 0.68), 1.2, 'pesado');
    return (
      <g>
        <Fondo piso={1920} />
        <Retrato cual="ulloa" x={540} y={880} r={230} nota />
        {[-1, 1].map((lado) => [0, 1].map((j) => (
          <Personaje2 key={`${lado}${j}`} tipo={j ? 'funcionario' : 'corregidor'} x={540 + lado * mix(520, 330, cierran) + lado * j * 150} y={1260 + j * 60} s={0.6} mira={lado < 0 ? 1 : -1} silueta />
        )))}
      </g>
    );
  } },
  { id: 'P35', a: ['f27', 0], dibuja: (t) => {
    const apaga = tramo(t, T('f27', 0.12), 1.4, 'solemne');
    return (
      <g>
        <Fondo piso={1920} />
        <Retrato cual="juan" x={300} y={780} r={200} apaga={apaga} />
        <Retrato cual="ulloa" x={780} y={780} r={200} apaga={apaga} />
        <Rot t={t} desde={T('f27', 0.48)} x={90} y={1140} texto="Jorge Juan † 1773" />
        <Rot t={t} desde={T('f27', 0.85)} x={250} y={1290} texto="Antonio de Ulloa † 1795" />
      </g>
    );
  } },
  { id: 'P36', a: ['f27', 1.05], dibuja: (t) => (
    <g>
      <Fondo piso={1920} />
      <Manuscrito x={330} y={980} s={0.62} cinta="1749" />
      <g transform="translate(780 980) scale(0.62)">
        <rect x={-330} y={-460} width={660} height={920} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={9} />
        <text x={0} y={-180} textAnchor="middle" fontFamily={fuente.imprenta} fontSize={90} fill={TINTA.tinta}>NOTICIAS</text>
        <text x={0} y={-80} textAnchor="middle" fontFamily={fuente.imprenta} fontSize={90} fill={TINTA.tinta}>SECRETAS</text>
        <text x={0} y={330} textAnchor="middle" fontFamily={fuente.imprentaItalica} fontSize={60} fill={TINTA.tinta}>1826</text>
      </g>
      <g opacity={ap(t, T('f27', 1.3), 0.3)}>
        <circle cx={540} cy={1560} r={90} fill="none" stroke={TINTA.tinta} strokeWidth={8} />
        <text x={540} y={1574} textAnchor="middle" fontFamily={fuente.maquina} fontSize={34} fill={TINTA.tinta}>sello</text>
      </g>
    </g>
  ) },
];

/** inicio de cada plano en segundos; el último dura hasta el final */
const INICIOS = PLANOS.map((p) => (p.a[1] < 0 ? 0 : T(p.a[0], p.a[1])));

export const Sh02: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let i = 0;
  for (let j = 0; j < PLANOS.length; j++) if (t >= INICIOS[j]) i = j;
  const p = PLANOS[i];
  return (
    <AbsoluteFill style={{ backgroundColor: TINTA.papel }}>
      <VarianteSh03.Provider value={{ sinPueblo: true, ciudades: true, exentos: 0, pulido: true }}>
        <PrecargaRetratos />
        <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} width="100%" height="100%">
          {p.dibuja(t)}
          {/* marca de revisión: el plano y que los tiempos son estimados (se quita con la voz real) */}
          <text x={1040} y={1890} textAnchor="end" fontFamily={fuente.mono} fontSize={28} fill={TINTA.sombra} opacity={0.8}>
            {p.id}{ESTIMADO ? ' · tiempos estimados, sin voz' : ''}
          </text>
          <rect width={ANCHO} height={ALTO} fill="none" stroke={OCRE} strokeWidth={0} />
        </svg>
      </VarianteSh03.Provider>
    </AbsoluteFill>
  );
};

export const PLANOS_SH02 = PLANOS.map((p, i) => ({ id: p.id, desde: INICIOS[i] }));
