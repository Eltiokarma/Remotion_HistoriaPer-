#!/usr/bin/env python3
"""
Arma un short de foja (los verticales del Ep. 1 con la dirección v2) desde su `fuente.json`.

    python3 scripts/shorts_foja_construir.py videos/shorts/ep1/S06

Entrada: `<carpeta>/fuente.json`, con los tiempos DEL GUION (cuadros `c` y segundos `en` de la tabla plano por plano). Los
aires insertados (`aires`: en el cuadro c del guion se agregan `mas` cuadros) corren todo lo que viene después; así el
guion sigue siendo la referencia y el desplazamiento queda escrito con su motivo.

Salida: `<carpeta>/<id corto>.json` (p. ej. `s06.json`), resuelto en cuadros del short. No se edita a mano.

- Voz: tomas del banco (`videos/shorts/banco_tomas.json`), abiertas hasta la mitad del aire con la frase vecina
  (`shorts_construir.vecinas`), o con `desde`/`hasta` medidos a mano para un tramo.
- Subtítulos: palabras de whisper del episodio (`voz_palabras.json`) alineadas con el texto del guion
  (`shorts_construir.palabras_clip`); para un tramo, las palabras medidas dentro del tramo.
- Beats con `palabra` («f4:mezclaba»): se usa el cuadro del guion y se avisa si la palabra medida cae a más de ±15 cuadros
  (la contigüidad imagen-palabra de la dirección, §6).
- Música: piezas que contienen la misma pista en tramos (con su segundo de pista en el cuadro 0 del archivo); el arranque
  de la pista se desplaza para que un pulso de `musica/rejillas.json` caiga en el beat pedido (el golpe).
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import shorts_construir as sc  # noqa: E402

HIST = Path(__file__).resolve().parent.parent
FPS = 30
avisos: list[str] = []


def main(carpeta: Path) -> None:
    f = json.loads((carpeta / "fuente.json").read_text())
    aires = sorted(f.get("aires", []), key=lambda a: a["c"])

    def cuadro(c: float) -> int:
        """Cuadro del guion → cuadro del short (con los aires insertados)."""
        return int(round(c + sum(a["mas"] for a in aires if c >= a["c"])))

    def segundo(s: float) -> float:
        return s + sum(a["mas"] for a in aires if s * FPS >= a["c"] - 0.5) / FPS

    total = cuadro(f["duracion_c_guion"])

    # voz y subtítulos
    voz, subs, palabras_de_clip = [], [], {}
    medidas = None
    for v in f["voz"]:
        b = sc.BANCO[v["toma"]]
        en = segundo(v["en"])
        if "desde" in v:
            frase_d, frase_h = float(v["desde"]), float(v["hasta"])
            pa, pd = 0.0, 0.15
            medidas = medidas or sc.palabras_de(b["video"])
            ps = [{"p": w["p"], "d": w["d"] - frase_d, "h": w["h"] - frase_d} for w in medidas[b["escena"]]
                  if w["h"] > frase_d + 0.12 and w["d"] < frase_h]
        else:
            frase_d, frase_h = b["desde"], b["hasta"]
            pa, pd = sc.vecinas(v["toma"])
            ps = sc.palabras_clip(v["toma"], None)
        rd, rh = frase_d - pa, frase_h + pd
        voz.append({"id": v["id"], "src": f"videos/{b['video']}/voz/{b['escena']}.mp3", "en_c": int(round((en - pa) * FPS)),
                    "recorte_desde": round(rd, 3), "recorte_hasta": round(rh, 3)})
        pals = [{"p": w["p"], "d": (en + w["d"]) * FPS, "h": (en + w["h"]) * FPS} for w in ps]
        palabras_de_clip[v["id"]] = pals
        subs.extend(pals)

    # grupos de subtítulos: cortos, que se leen de un golpe
    claves = [sc.norm(k) for k in f.get("claves", [])]
    subs.sort(key=lambda w: w["d"])
    g, n, chars, prev = 0, 0, 0, None
    for w in subs:
        if prev is not None and ((w["d"] - prev["h"]) / FPS > 0.32 or n >= 3 or chars + len(w["p"]) > 18 or re.search(r"[.,;:?!»]$", prev["p"])):
            g, n, chars = g + 1, 0, 0
        w["g"] = g
        n += 1
        chars += len(w["p"]) + 1
        nw = sc.norm(w["p"])
        if any(k and (nw == k or (len(k) > 4 and nw.startswith(k))) for k in claves):
            w["clave"] = True
        w["d"], w["h"] = round(w["d"], 2), round(w["h"], 2)
        prev = w

    # beats
    beats, desvios = {}, {}
    for nombre, b in f["beats"].items():
        c = b["c"] if isinstance(b, dict) else b
        beats[nombre] = cuadro(c)
        if isinstance(b, dict) and "palabra" in b:
            cid, pal = b["palabra"].split(":")
            hits = [w for w in palabras_de_clip[cid] if sc.norm(w["p"]).startswith(sc.norm(pal))]
            if not hits:
                avisos.append(f"beat {nombre}: no encuentro «{pal}» en {cid}")
                continue
            medido = hits[0]["d"]
            if abs(medido - beats[nombre]) > 15:
                avisos.append(f"beat {nombre}: guion c {beats[nombre]}, palabra medida en c {medido:.0f} (> ±15)")
            desvios[nombre] = round(medido - beats[nombre], 1)
    for nombre, d in f.get("duraciones", {}).items():
        beats[f"{nombre}_dura"] = d

    # música: arranque de la pista alineado a un pulso
    m = f["musica"]
    rejilla = json.loads((HIST / "musica" / "rejillas.json").read_text())[m["pista"]]["beats"]
    t_golpe = beats[m["alinear"]["beat"]] / FPS
    lo, hi = m["alinear"]["rango_inicio"]
    cands = [(abs((p - t_golpe) - (lo + 0.1)), p - t_golpe) for p in rejilla if lo <= p - t_golpe <= hi]
    p0 = min(cands)[1] if cands else lo
    piezas = m["piezas"]
    cruces = m["cruces"]
    musica = []
    for i, pz in enumerate(piezas):
        # tramo de pista que cubre esta pieza: de su inicio (o el cruce anterior) al cruce siguiente
        ini_p = max(pz["valido"][0], p0) if i == 0 else (cruces[i - 1]["pista"] - (cruces[i - 1].get("cuadros", 0) / FPS / 2) if cruces[i - 1].get("tipo") != "suma" else pz["valido"][0])
        fin_p = (cruces[i]["pista"] + cruces[i].get("cuadros", 0) / FPS / 2) if i < len(cruces) else p0 + total / FPS
        fin_p = min(fin_p, pz["valido"][1])
        en_c = int(round((ini_p - p0) * FPS))
        hasta_c = min(total, int(round((fin_p - p0) * FPS)))
        entra = 6 if i == 0 else (cruces[i - 1].get("cuadros", 0) if cruces[i - 1].get("tipo") != "suma" else 0)
        sale = (cruces[i].get("cuadros", 0) if cruces[i].get("tipo") != "suma" else 3) if i < len(cruces) else 0
        musica.append({"src": pz["src"], "en_c": max(0, en_c), "hasta_c": hasta_c, "recorte_desde": round(ini_p - pz["pista0"] + max(0, -en_c) / FPS, 3),
                       "ganancia_db": m.get("ganancia_db", 0), "entra_c": entra, "sale_c": sale, "origen": f"{m['pista']} {ini_p:.2f}–{fin_p:.2f}"})
    if musica[-1]["hasta_c"] < total and p0 + total / FPS > piezas[-1]["valido"][1]:
        avisos.append("la música se acaba antes del final")
    nivel = [{"c": cuadro(p["c"]), "db": p["db"]} for p in m["nivel"]]

    sfx = [{"nombre": s["nombre"], "c": cuadro(s["c"]), "db": s["db"]} for s in f.get("sfx", [])]
    ambientes = [{"nombre": a["nombre"], "duck_db": a.get("duck_db", -8), "puntos": [{"c": cuadro(p["c"]), "db": p["db"]} for p in a["puntos"]]}
                 for a in f.get("ambientes", [])]

    voz_s = sum(v["recorte_hasta"] - v["recorte_desde"] for v in voz)
    frases_s = sum((float(v["hasta"]) - float(v["desde"])) if "desde" in v else sc.BANCO[v["toma"]]["hasta"] - sc.BANCO[v["toma"]]["desde"] for v in f["voz"])
    out = {"id": f["id"], "titulo": f["titulo"], "folio": f["folio"], "fps": FPS, "ancho": 1080, "alto": 1920, "duracion_c": total,
           "riel": f["riel"], "voz": voz, "musica": musica, "nivel_musica": nivel, "sfx": sfx, "ambientes": ambientes,
           "subtitulos": subs, "beats": beats, "textos": f["textos"],
           "_medidas": {"voz_frases_s": round(frases_s, 2), "voz_recortes_s": round(voz_s, 2), "duracion_s": round(total / FPS, 3),
                        "voz_pct": round(100 * frases_s / (total / FPS), 1), "musica_pista_en_c0": round(p0, 3),
                        "beats_palabra_desvio_c": desvios}}
    nombre = "s" + f["id"].split("-S")[-1].lower() + ".json"
    (carpeta / nombre).write_text(json.dumps(out, ensure_ascii=False, indent=1))
    print(f"{f['id']}: {total} cuadros ({total / FPS:.2f} s) · voz {frases_s:.2f} s ({out['_medidas']['voz_pct']} %) · "
          f"{len(subs)} palabras · música desde el s {p0:.3f} de {m['pista']} · {nombre}")
    for a in avisos + sc.avisos:
        print("aviso:", a)


if __name__ == "__main__":
    main(Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else HIST / "videos/shorts/ep1/S06")
