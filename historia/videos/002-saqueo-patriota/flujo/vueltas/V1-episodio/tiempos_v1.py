"""Tiempos de la V1 por fila del tablero (Ep. 2).

    python3 videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/tiempos_v1.py      (desde historia/)

Escribe tiempos_v1.json en esta carpeta, con dos juegos de tiempos por fila:

- `estimado`: sobre guion-v8.md, 140 palabras por minuto más las [PAUSA n s] y [SILENCIO n s] escritas.
  Los párrafos se encadenan sin nada entre escenas (sin cola, sin apertura): es el tiempo de la voz escrita.
- `motor`: sobre la voz v7 que usa el motor hoy (narracion_tiempos.json para repartir frases por párrafo y voz_palabras.json
  para afinar el límite entre párrafos, en segundos del MP3, pasados a segundos de la
  escena con los voz_respiros de escenas.json, como vozAEscena en src/direction/voz.ts). Las escenas se encadenan como
  scripts/cuadros_episodio.mjs (duracion_s + respiros + cola_s). `cuadro_s` es el segundo del episodio del que se saca el
  cuadro: 0,3 s antes de que empiece el párrafo siguiente (o del final de la escena, si es el último).
"""
import json
import math
import re
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
EP = AQUI.parents[2]
PPM = 140
ANTES = 0.3
DESPUES = 0.5  # v1b


def parrafos(guion):
    out = {}
    partes = re.split(r"^## ESC (\d+)", guion, flags=re.M)
    for i in range(1, len(partes), 2):
        m = re.search(r"\*\*VO:\*\*\s*\n([\s\S]*?)(\n\s*\n\*\*|\n---|$)", partes[i + 1])
        out["s%02d" % int(partes[i])] = [p for p in m.group(1).split("\n\n") if p.strip()]
    return out


def sin_comentarios(p):
    return re.sub(r"<!--[\s\S]*?-->", " ", p)


def pausas(p):
    return sum(float(x.replace(",", ".")) for x in re.findall(r"\[(?:PAUSA|SILENCIO)\s*([\d,\.]+)\s*s\]", p))


def palabras(p):
    limpio = re.sub(r"\[[^\]]*\]", " ", sin_comentarios(p))
    return [w for w in limpio.split() if re.search(r"[^\W_]", w)]


def norm(t):
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


def afinar(palabras_voz, frase):
    """Inicio de la frase en voz_palabras.json (whisper, más fino que narracion_tiempos): la primera palabra que coincide
    con la primera de la frase a ±1,5 s de su `desde`. Si no hay, el `desde` de narracion_tiempos."""
    primera = norm(frase["texto"]).split(" ")[0]
    cand = [x for x in palabras_voz if abs(x["d"] - frase["desde"]) <= 1.5 and norm(x["p"]) == primera]
    if not cand:
        return frase["desde"]
    return min(cand, key=lambda x: abs(x["d"] - frase["desde"]))["d"]


def voz_a_escena(e, t):
    return t + sum(r["dura"] for r in (e.get("voz_respiros") or []) if r["en"] <= t)


def main():
    tablero = json.loads((EP / "flujo/tablero.json").read_text(encoding="utf-8"))["filas"]
    v8 = parrafos((EP / "guion-v8.md").read_text(encoding="utf-8"))
    v7 = parrafos((EP / "guion-v7.md").read_text(encoding="utf-8"))
    nt = json.loads((EP / "narracion_tiempos.json").read_text(encoding="utf-8"))
    # Sin las palabras de duración cero: whisper las inventa en los silencios (s03: «¿Qué pasó con los que perdieron algo?»).
    vp = {k: [x for x in ws if x["h"] - x["d"] >= 0.02]
          for k, ws in json.loads((EP / "voz_palabras.json").read_text(encoding="utf-8")).items()}
    video = json.loads((EP / "escenas.json").read_text(encoding="utf-8"))
    escenas = {e["id"]: e for e in video["escenas"]}
    fps = video["fps"]

    # Estimado sobre la v8
    est, t = {}, 0.0
    for sid in sorted(v8):
        for k, p in enumerate(v8[sid]):
            n = len(palabras(p))
            habla = n / PPM * 60
            pa = pausas(p)
            est[f"{sid}.p{k + 1}"] = {"palabras": n, "habla_s": round(habla, 2), "pausas_s": round(pa, 2),
                                      "inicio_s": round(t, 2), "fin_s": round(t + habla + pa, 2)}
            t += habla + pa
    total_est = t

    # Motor: voz v7, frases de narracion_tiempos repartidas por párrafo de la v7
    mot, motb, f0, avisos = {}, {}, 0, []
    for sid in sorted(escenas):
        e = escenas[sid]
        n = math.ceil(round((e["duracion_s"] + sum(r["dura"] for r in (e.get("voz_respiros") or [])) + e["cola_s"]) * fps * 1000) / 1000)
        fin_escena = n / fps
        pars = [norm(re.sub(r"\[[^\]]*\]", " ", sin_comentarios(p))) for p in v7[sid]]
        de_par = [[] for _ in pars]
        k = 0
        for fr in nt[sid]["frases"]:
            x = norm(fr["texto"])
            while k < len(pars) and x not in pars[k]:
                k += 1
            if k == len(pars):
                avisos.append(f"{sid}: frase sin párrafo: {fr['texto'][:60]}")
                k = len(pars) - 1
                continue
            de_par[k].append(fr)
        for j, frs in enumerate(de_par):
            fid = f"{sid}.p{j + 1}"
            if not frs:
                avisos.append(f"{fid}: sin frases en narracion_tiempos")
                mot[fid] = None
                continue
            ini_mp3 = afinar(vp[sid], frs[0])
            sig_frs = next((d for d in de_par[j + 1:] if d), None)
            sig_mp3 = afinar(vp[sid], sig_frs[0]) if sig_frs else None
            fin_mp3 = frs[-1]["hasta"]
            if sig_mp3 is not None:
                # la última palabra antes del párrafo siguiente que no pase del `hasta` de narracion_tiempos (+0,3 s):
                # así no cuentan las palabras que whisper inventa en el silencio ni un nombre mal oído («Kiros»).
                antes = [x["h"] for x in vp[sid] if x["d"] < sig_mp3 - 0.01 and x["d"] <= frs[-1]["hasta"] + 0.3]
                fin_mp3 = antes[-1] if antes else fin_mp3
            ini = voz_a_escena(e, ini_mp3)
            fin = voz_a_escena(e, fin_mp3)
            if sig_mp3 is not None:
                fin = min(fin, voz_a_escena(e, sig_mp3))
            sig = voz_a_escena(e, sig_mp3) if sig_mp3 is not None else fin_escena
            c = max(fin, sig - ANTES)
            frame_escena = min(int(round(c * fps)), n - 1)
            mot[fid] = {"inicio_s": round(f0 / fps + ini, 2), "fin_voz_s": round(f0 / fps + fin, 2),
                        "siguiente_s": round(f0 / fps + sig, 2), "cuadro_s": round((f0 + frame_escena) / fps, 3),
                        "cuadro_frame_episodio": f0 + frame_escena, "cuadro_frame_escena": frame_escena}
            # v1b (Dirección, 2026-12-12): en el último párrafo de la escena, el cuadro va 0,5 s después del fin de la voz;
            # si eso cae dentro de una toma de cámara (props.tomas, en segundos de escena), el último instante asentado
            # antes de que arranque esa toma (2 cuadros antes de su `en`).
            b = dict(mot[fid], regla_cuadro="v1: 0,3 s antes del párrafo siguiente")
            if sig_mp3 is None:
                ult = [x["h"] for x in vp[sid] if x["d"] <= frs[-1]["hasta"] + 0.3]
                fin_b = voz_a_escena(e, ult[-1] if ult else frs[-1]["hasta"])
                cb = fin_b + DESPUES
                regla = "v1b: 0,5 s después del fin de la voz"
                for tm in (e.get("props", {}).get("tomas") or []):
                    if tm["en"] - 2 / fps <= cb <= tm["en"] + tm["dura"]:
                        cb = tm["en"] - 2 / fps
                        regla = (f"v1b: 0,5 s después de la voz caía en la toma en {tm['en']} s ({tm.get('motivo', '')[:70]}); "
                                 "último instante asentado antes de que arranque")
                        break
                fb = min(int(round(cb * fps)), n - 1)
                b.update({"fin_voz_s": round(f0 / fps + fin_b, 2), "cuadro_s": round((f0 + fb) / fps, 3),
                          "cuadro_frame_episodio": f0 + fb, "cuadro_frame_escena": fb, "regla_cuadro": regla,
                          "cuadro_v1_s": mot[fid]["cuadro_s"]})
            motb[fid] = b
        f0 += n

    filas = []
    for f in tablero:
        filas.append({"id": f["id"], "escena": f["escena"], "acto": f["acto"],
                      "estimado_v8": est.get(f["id"]), "motor_v7": mot.get(f["id"])})
    salida = {
        "nota": "V1 del Ep. 2. estimado_v8: guion-v8.md a 140 palabras/min + pausas escritas, párrafos encadenados sin colas. "
                "motor_v7: voz v7 (narracion_tiempos.json → tiempo de escena con voz_respiros) y escenas encadenadas como "
                "cuadros_episodio.mjs; cuadro_s = 0,3 s antes del párrafo siguiente. Escrito por tiempos_v1.py.",
        "ppm": PPM,
        "total_estimado_v8_s": round(total_est, 2),
        "total_motor_s": round(f0 / fps, 3),
        "fps": fps,
        "avisos": avisos,
        "filas": filas,
    }
    (AQUI / "tiempos_v1.json").write_text(json.dumps(salida, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    # v1b: el mismo archivo con los cuadros de cierre corregidos (tiempos_v1.json queda como estaba)
    salida_b = dict(salida, nota=salida["nota"] + " v1b: en el último párrafo de cada escena, cuadro 0,5 s después del fin de la voz "
                    "o, si cae en una toma de cámara, el último instante asentado antes de ella.",
                    filas=[dict(f, motor_v7=motb.get(f["id"])) for f in filas])
    (AQUI / "tiempos_v1b.json").write_text(json.dumps(salida_b, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("filas", len(filas), "estimado", round(total_est, 1), "s; motor", round(f0 / fps, 1), "s; avisos", len(avisos))
    for a in avisos:
        print(" ", a)


if __name__ == "__main__":
    main()
