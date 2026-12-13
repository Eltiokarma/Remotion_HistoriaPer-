import { z } from 'zod';
import { esquemaVideo, type VideoData } from './esquema';
import { CATALOGO } from './escenas/esquemas';
import { esquemaRotulos } from './esquemaRotulos';

type Issue = z.core.$ZodIssue;

// mensajes de error en español
z.config(z.locales.es());

const lugar = (camino: PropertyKey[]) => camino.map((p) => (typeof p === 'number' ? `[${p}]` : `.${String(p)}`)).join('').replace(/^\./, '');
const describir = (prefijo: string, issues: Issue[]) => issues.map((i) => `${prefijo}${lugar(i.path)}: ${i.message}`);

/** "escenas[1].cambio" → "s02 · cambio": se nombra la escena por su id, no por su posición. */
const describirBase = (datos: unknown, issues: Issue[]) => {
  const escenas = (datos as { escenas?: { id?: unknown }[] })?.escenas;
  return issues.map((i) => {
    const [raiz, n, ...resto] = i.path;
    const id = raiz === 'escenas' && typeof n === 'number' ? escenas?.[n]?.id : undefined;
    return typeof id === 'string' ? `${id} · ${lugar(resto) || '(escena)'}: ${i.message}` : `${lugar(i.path)}: ${i.message}`;
  });
};

/**
 * Revisa un escenas.json completo: la forma general y las props de cada escena según su
 * componente. Devuelve el video con los valores por defecto ya aplicados.
 */
export function validarVideo(datos: unknown, soloEscena?: string): { video: VideoData | null; errores: string[] } {
  const base = esquemaVideo.safeParse(datos);
  if (!base.success) return { video: null, errores: describirBase(datos, base.error.issues) };
  const errores: string[] = [];
  const escenas = base.data.escenas.map((e) => {
    // trabajando una escena sola, las demás no se revisan (una rota no bloquea a las otras)
    if (soloEscena && e.id !== soloEscena) return e;
    const entrada = CATALOGO[e.componente as keyof typeof CATALOGO];
    if (!entrada) {
      errores.push(`${e.id}: no existe la escena "${e.componente}". Las que hay: ${Object.keys(CATALOGO).join(', ')}`);
      return e;
    }
    // los rótulos son de la capa común (components/texto/Rotulos), no del componente: se validan aparte
    const { rotulos, ...propias } = e.props as Record<string, unknown>;
    const props = entrada.esquema.safeParse(propias);
    if (!props.success) {
      errores.push(...describir(`${e.id} · props.`, props.error.issues));
      return e;
    }
    let rotulosOk: unknown;
    if (rotulos !== undefined) {
      const r = esquemaRotulos.safeParse(rotulos);
      if (!r.success) errores.push(...describir(`${e.id} · props.rotulos`, r.error.issues));
      else rotulosOk = r.data;
    }
    // cada tramo (otra imagen sobre la misma toma de voz) se valida con su componente
    let desdeAntes = 0;
    const tramos = (e.tramos ?? []).map((tr, i) => {
      const nombre = `${e.id} · tramos[${i}]`;
      if (tr.desde_s <= desdeAntes) errores.push(`${nombre}: desde_s (${tr.desde_s}) tiene que ir después del tramo anterior (${desdeAntes})`);
      desdeAntes = tr.desde_s;
      const de = CATALOGO[tr.componente as keyof typeof CATALOGO];
      if (!de) {
        errores.push(`${nombre}: no existe la escena "${tr.componente}"`);
        return tr;
      }
      const p = de.esquema.safeParse(tr.props);
      if (!p.success) {
        errores.push(...describir(`${nombre} · props.`, p.error.issues));
        return tr;
      }
      if (!tr.retoma) for (const [b, v] of Object.entries(tr.beats)) if (v < tr.desde_s) errores.push(`${nombre}: el beat "${b}" (${v} s) cae antes de que empiece el tramo (${tr.desde_s} s)`);
      return { ...tr, props: p.data as Record<string, unknown> };
    });
    return {
      ...e,
      props: rotulosOk === undefined ? (props.data as Record<string, unknown>) : { ...(props.data as Record<string, unknown>), rotulos: rotulosOk },
      ...(e.tramos ? { tramos } : {}),
    };
  });
  const ids = base.data.escenas.map((e) => e.id);
  ids.forEach((id, i) => { if (ids.indexOf(id) !== i) errores.push(`${id}: id de escena repetido`); });
  return { video: { ...base.data, escenas }, errores };
}
