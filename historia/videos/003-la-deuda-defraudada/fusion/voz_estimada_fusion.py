"""Corrida en seco de la voz del Ep. 3 fusionado: tiempos ESTIMADOS, anclas y comprobaciones (12 de diciembre de 2026).

    python3 historia/videos/003-la-deuda-defraudada/fusion/voz_estimada_fusion.py

Lee fusion/narracion.json (el texto exacto que irá a ElevenLabs, ya limpio) y guion-fusion-v1.md (las tablas «Piezas y
anclas»). Escribe, solo en esta carpeta:
- `narracion_tiempos_estimados.json` y `voz_palabras_estimadas.json`, con el formato de los reales y `"_estimado": true`.
  El método es el de `../voz_estimada.py` (≈ 12,5 caracteres por segundo hablando, las pausas de narracion.json tal cual),
  más 0,3 s de entrada como la voz provisional. No pisan nada de la v7 ni los tiempos reales de la fusión
  (`fusion/narracion_tiempos.json`, que escribe narracion.py).
Y comprueba (sale con error si falla algo de lo que bloquea la toma):
1. quince escenas s01–s15; palabras y frases por escena y en total;
2. que en el texto de voz no quede comentario HTML, marca de fe, corchete ajeno, dígito ni resto de tabla;
3. que los dos `[SILENCIO 2s]` (s04 y s14) sean corte en narracion.json, y ninguno más;
4. que cada ancla de la columna «Al oír» esté en el texto de voz de su escena (sin mayúsculas, tildes ni puntuación; un
   «…» dentro del ancla parte el ancla en trozos que deben aparecer en orden). Las filas sin «…» (respiros, tarjeta) no se
   cuentan como anclas de voz.
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
EP = AQUI.parent
CPS = 12.5            # caracteres por segundo hablando (voz_estimada.py, v5/v6)
S_POR_PALABRA = 0.478  # razón medida de la v7, con respiros de montaje (cabecera del guion fusionado)
ENTRADA = 0.3
ETIQUETA = re.compile(r"\[[a-z ]+\]")


def limpio(t):
    return re.sub(r"\s+", " ", ETIQUETA.sub("", t)).strip()


def norma(t):
    t = "".join(c for c in unicodedata.normalize("NFD", t.lower()) if unicodedata.category(c) != "Mn")
    return re.findall(r"[a-zñ0-9]+", t)


def estimar(cfg):
    T, PAL = {}, {}
    for s, frases in cfg["frases"].items():
        t, fr, pal = ENTRADA, [], []
        for texto, pausa in frases:
            txt = limpio(texto)
            palabras = txt.split()
            dur = len(txt) / CPS
            pesos = [len(w) + 1 for w in palabras]
            a = t
            for w, pw in zip(palabras, pesos):
                d = dur * pw / sum(pesos)
                pal.append({"p": w, "d": round(a, 3), "h": round(a + d, 3)})
                a += d
            fr.append({"texto": txt, "desde": round(t, 3), "hasta": round(t + dur, 3), "cubre": 1.0})
            t += dur + pausa
        T[s] = {"duracion": round(t, 3), "frases": fr}
        PAL[s] = pal
    return T, PAL


def anclas_del_guion(texto):
    """{sNN: [(fila, [anclas «…»])]} desde la tabla «Piezas y anclas» de cada escena."""
    b = re.split(r"^## ESC (\d+) — .+$", texto, flags=re.M)
    out = {}
    for i in range(1, len(b), 2):
        cuerpo = b[i + 1]
        m = re.search(r"\*\*Piezas y anclas[^\n]*\n(.*?)(?:\n\n|\Z)", cuerpo, re.S)
        if not m:
            m = re.search(r"\*\*Piezas y anclas[^\n]*\n\n(.*?)(?:\n\n|\Z)", cuerpo, re.S)
        filas = []
        for linea in (m.group(1) if m else "").splitlines():
            if not linea.startswith("|") or re.match(r"\|\s*-", linea) or "Al oír" in linea:
                continue
            col = linea.split("|")[1].strip()
            filas.append((col, re.findall(r"«([^»]*)»", col)))
        out[f"s{int(b[i]):02d}"] = filas
    return out


def buscar(ancla, tokens):
    """Índice del primer token del ancla en la escena, o None. «…» parte el ancla en trozos en orden."""
    desde, primero = 0, None
    for trozo in [t for t in re.split(r"…|\.\.\.", ancla) if norma(t)]:
        n = norma(trozo)
        pos = next((k for k in range(desde, len(tokens) - len(n) + 1) if tokens[k:k + len(n)] == n), None)
        if pos is None:
            return None
        primero = pos if primero is None else primero
        desde = pos + len(n)
    return primero


def main():
    cfg = json.loads((AQUI / "narracion.json").read_text(encoding="utf-8"))
    errores = []
    escenas = list(cfg["frases"])
    if escenas != [f"s{n:02d}" for n in range(1, 16)]:
        errores.append(f"escenas: {escenas} (se esperaban s01–s15)")

    # 1. tiempos estimados
    T, PAL = estimar(cfg)
    T_out = dict(T, _estimado=True, _guion=cfg.get("guion"), _metodo=f"{CPS} caracteres por segundo + pausas de narracion.json")
    (AQUI / "narracion_tiempos_estimados.json").write_text(json.dumps(T_out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (AQUI / "voz_palabras_estimadas.json").write_text(json.dumps(dict(PAL, _estimado=True), ensure_ascii=False) + "\n", encoding="utf-8")

    # 2. texto limpio
    for s, fr in cfg["frases"].items():
        for i, (t, _) in enumerate(fr):
            resto = ETIQUETA.sub("", t)
            for patron, que in [(r"<!--|-->", "comentario HTML"), (r"[\[\]]", "corchete ajeno"),
                                (r"VERIFICAR|\bINF\b|FE PENDIENTE|NUEVA", "marca de fe"), (r"\d", "dígito"),
                                (r"[|`{}]", "resto de tabla")]:
                if re.search(patron, resto):
                    errores.append(f"{s} frase {i}: {que}")
            for e in ETIQUETA.findall(t):
                if e not in ("[calm]", "[serious]", "[slowly]", "[thoughtful]", "[pause]"):
                    errores.append(f"{s} frase {i}: etiqueta no prevista {e}")

    # 3. silencios como corte
    guion = (EP / cfg["guion"]).read_text(encoding="utf-8")
    if cfg.get("cortes") != {"s04": {"9": 2.0}, "s14": {"10": 2.0}}:
        errores.append(f"cortes: {cfg.get('cortes')} (se esperaban s04 frase 9 y s14 frase 10, 2,0 s)")
    for s, co in cfg.get("cortes", {}).items():
        for k in co:
            f = limpio(cfg["frases"][s][int(k)][0])
            print(f"corte {s} después de la frase {k}: «…{f[-48:]}» + {co[k]} s de aire")

    # resumen de palabras
    print(f"\n{'esc':4} {'frases':>6} {'palabras':>8} {'s estimados':>11} {'s × 0,478':>9}")
    tot_p = tot_f = tot_t = 0
    for s in escenas:
        p = sum(len(limpio(t).split()) for t, _ in cfg["frases"][s])
        f = len(cfg["frases"][s])
        tot_p, tot_f, tot_t = tot_p + p, tot_f + f, tot_t + T[s]["duracion"]
        print(f"{s:4} {f:6} {p:8} {T[s]['duracion']:11.1f} {p * S_POR_PALABRA:9.0f}")
    resp = sum(v for d in cfg.get("respiros_montaje", {}).values() for v in d.values())
    print(f"{'tot':4} {tot_f:6} {tot_p:8} {tot_t:11.1f} {tot_p * S_POR_PALABRA:9.0f}")
    print(f"voz estimada {tot_t / 60:.1f} min; con {resp:.1f} s de respiros de montaje, {(tot_t + resp) / 60:.1f} min; "
          f"a 0,478 s por palabra, {tot_p * S_POR_PALABRA / 60:.1f} min")

    # 4. anclas
    anclas = anclas_del_guion(guion)
    total = fallan = sin_voz = 0
    faltan = []
    for s in escenas:
        texto = " ".join(limpio(t) for t, _ in cfg["frases"][s])
        tokens = norma(texto)
        # tiempo estimado de cada token: el de su palabra
        t_tok = []
        for w in PAL[s]:
            t_tok += [w["d"]] * len(norma(w["p"]))
        for fila, lista in anclas.get(s, []):
            if not lista:
                sin_voz += 1
                continue
            for a in lista:
                total += 1
                k = buscar(a, tokens)
                if k is None:
                    fallan += 1
                    faltan.append((s, a, fila))
    print(f"\nanclas «Al oír»: {total} (en {sum(1 for v in anclas.values() for f in v if f[1])} filas; "
          f"{sin_voz} filas sin voz: respiros o tarjeta); fallan {fallan}")
    for s, a, fila in faltan:
        print(f"  NO ESTÁ  {s}  «{a}»   (fila: {fila})")
    if errores:
        print("\nERRORES:\n  " + "\n  ".join(errores))
        return 1
    print("\nsin errores de texto ni de cortes" + ("; revisar las anclas que faltan" if fallan else ""))
    return 2 if fallan else 0


if __name__ == "__main__":
    sys.exit(main())
