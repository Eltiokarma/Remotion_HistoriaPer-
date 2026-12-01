#!/usr/bin/env python3
"""Comprueba historia/videos/expediente/reparto.json (sin dependencias).

Uso:  python3 -I historia/videos/expediente/comprobar.py [ruta/al/reparto.json]

Revisa:
  - ids únicos en `personas`;
  - que cada relación apunte a ids existentes (de y a);
  - tipos de relación válidos: los once de DIRECCION_EXPEDIENTE §2 más los de `tipos_propuestos`;
  - papel, que_le_paso, episodio e imagen.tipo dentro de sus listas;
  - que cada persona y cada relación tenga al menos una fuente o un pendiente;
  - textos de flecha de 22 caracteres o menos y en mayúsculas;
  - `estado` de una relación (normal, no_paso, tachada, acusada, como en Flecha.tsx; §15: `acusada`);
  - `actas` por episodio (cerrada o continua): el episodio tiene que ser de la persona, y una
    acta `continua` tiene que seguir en un episodio posterior de la persona (o ser del último
    episodio del reparto: el hilo sigue fuera de él);
  - `exageracion` por episodio: cadena chica, mediana o grande, 1 o 2 pares de lentes, con base;
    nunca sobre un colectivo;
  - `perjudicados_por_sus_enemigos` apunta a ids existentes;
  - aviso (no error) si una imagen nombrada no está en disco (las imágenes viven fuera de git, en R2).
Termina con un resumen por episodio. Sale con 1 si hay errores.
"""
import json
import os
import sys
from collections import Counter, defaultdict

TIPOS_BASE = {"dinero", "cargo", "proteccion", "denuncia", "deuda",
              "parentesco_negocio", "castigo", "flujo",
              # aprobados por Gerson el 2026-12-01
              "contrato", "despojo", "favor"}
PAPELES_BASE = {"investigado", "complice", "denunciante", "perjudicado", "autoridad",
                "testigo"}  # testigo: aprobado por Gerson el 2026-12-01
QUE_LE_PASO = {"castigado", "absuelto", "ascendido", "impune", "sin_pena_registrada", "murio_antes", "sin_dato"}
TIPOS_IMAGEN = {None, "retrato_dominio_publico", "medallon_generado", "silueta"}
MAX_FLECHA = 22
ESTADOS_FLECHA = {"normal", "no_paso", "tachada", "acusada"}  # los de Flecha.tsx; acusada: Gerson, 2026-12-01 (DIRECCION_EXPEDIENTE §15)
ESTADOS_ACTA = {"cerrada", "continua"}  # continua = sello CONTINÚA (§14, D3-D4)
CADENAS = {"chica", "mediana", "grande"}


def main():
    aqui = os.path.dirname(os.path.abspath(__file__))
    ruta = sys.argv[1] if len(sys.argv) > 1 else os.path.join(aqui, "reparto.json")
    publico = os.path.normpath(os.path.join(aqui, "..", "..", "public"))
    with open(ruta, encoding="utf-8") as f:
        datos = json.load(f)

    errores, avisos = [], []
    episodios = set(datos.get("episodios", {}))
    orden = sorted(episodios, key=lambda e: int(e[2:]) if e[2:].isdigit() else 0)
    ultimo = orden[-1] if orden else None
    tipos = TIPOS_BASE | set(datos.get("tipos_propuestos", {}))
    papeles = PAPELES_BASE | set(datos.get("papeles_propuestos", {}))
    personas = datos.get("personas", [])
    relaciones = datos.get("relaciones", [])

    ids = Counter(p.get("id") for p in personas)
    for i, n in ids.items():
        if not i:
            errores.append("persona sin id")
        elif n > 1:
            errores.append(f"id repetido: {i} ({n} veces)")
    existentes = set(ids)

    for p in personas:
        pid = p.get("id", "?")
        for campo in ("nombre", "papel", "que_hizo", "que_le_paso", "episodios"):
            if not p.get(campo):
                errores.append(f"{pid}: falta «{campo}»")
        if p.get("papel") and p["papel"] not in papeles:
            errores.append(f"{pid}: papel no válido «{p['papel']}»")
        if p.get("que_le_paso") and p["que_le_paso"] not in QUE_LE_PASO:
            errores.append(f"{pid}: que_le_paso no válido «{p['que_le_paso']}»")
        for e in p.get("episodios", []):
            if e not in episodios:
                errores.append(f"{pid}: episodio desconocido «{e}»")
        if not p.get("fuentes") and not p.get("pendiente"):
            errores.append(f"{pid}: sin fuente ni pendiente")
        if not isinstance(p.get("colectivo"), bool):
            errores.append(f"{pid}: «colectivo» tiene que ser true o false")
        for ref in (p.get("a_quien_perjudico", []) + p.get("denunciado_por", [])
                    + p.get("perjudicados_por_sus_enemigos", [])):
            if ref not in existentes:
                errores.append(f"{pid}: a_quien_perjudico/denunciado_por/perjudicados_por_sus_enemigos "
                               f"apunta a «{ref}», que no existe")
        suyos = p.get("episodios", [])
        actas = p.get("actas", {})
        if not isinstance(actas, dict):
            errores.append(f"{pid}: «actas» tiene que ser un objeto {{episodio: estado}}")
            actas = {}
        for e, estado in actas.items():
            if estado not in ESTADOS_ACTA:
                errores.append(f"{pid}: acta de {e} con estado no válido «{estado}»")
            if e not in suyos:
                errores.append(f"{pid}: acta de {e}, pero la persona no está en ese episodio")
            elif estado == "continua" and e != ultimo:
                despues = [x for x in suyos if x in episodios and orden.index(x) > orden.index(e)]
                if not despues:
                    errores.append(f"{pid}: acta CONTINÚA en {e}, pero no aparece en ningún episodio posterior")
        exa = p.get("exageracion", {})
        if not isinstance(exa, dict):
            errores.append(f"{pid}: «exageracion» tiene que ser un objeto {{episodio: {{cadena, lentes, base}}}}")
            exa = {}
        if exa and p.get("colectivo"):
            errores.append(f"{pid}: exageración sobre un colectivo (§14: nunca sobre colectivos)")
        for e, x in exa.items():
            if e not in suyos:
                errores.append(f"{pid}: exageración en {e}, pero la persona no está en ese episodio")
            if not isinstance(x, dict) or x.get("cadena") not in CADENAS:
                errores.append(f"{pid}: exageración de {e} con cadena no válida")
                continue
            if x.get("lentes") not in (1, 2):
                errores.append(f"{pid}: exageración de {e}: «lentes» tiene que ser 1 o 2")
            if not x.get("base"):
                errores.append(f"{pid}: exageración de {e} sin base (página que respalda la responsabilidad)")
        img = p.get("imagen") or {}
        if img.get("tipo") not in TIPOS_IMAGEN:
            errores.append(f"{pid}: imagen.tipo no válido «{img.get('tipo')}»")
        if img.get("ruta") and not os.path.exists(os.path.join(publico, img["ruta"])):
            avisos.append(f"{pid}: imagen no está en disco (¿falta bajarla de R2?): {img['ruta']}")

    for n, r in enumerate(relaciones, 1):
        etiqueta = f"relación {n} ({r.get('de')} → {r.get('a')})"
        for campo in ("de", "a", "tipo", "texto", "episodio", "escena"):
            if not r.get(campo):
                errores.append(f"{etiqueta}: falta «{campo}»")
        for lado in ("de", "a"):
            if r.get(lado) and r[lado] not in existentes:
                errores.append(f"{etiqueta}: «{r[lado]}» no existe en personas")
        if r.get("de") and r.get("de") == r.get("a"):
            errores.append(f"{etiqueta}: apunta a sí misma")
        if r.get("tipo") and r["tipo"] not in tipos:
            errores.append(f"{etiqueta}: tipo no válido «{r['tipo']}»")
        if r.get("episodio") and r["episodio"] not in episodios:
            errores.append(f"{etiqueta}: episodio desconocido «{r['episodio']}»")
        texto = r.get("texto", "")
        if len(texto) > MAX_FLECHA:
            errores.append(f"{etiqueta}: texto de flecha de {len(texto)} caracteres (> {MAX_FLECHA}): «{texto}»")
        if texto != texto.upper():
            errores.append(f"{etiqueta}: texto de flecha no está en mayúsculas: «{texto}»")
        if not r.get("fuente") and not r.get("pendiente"):
            errores.append(f"{etiqueta}: sin fuente ni pendiente")
        if "estado" in r and r["estado"] not in ESTADOS_FLECHA:
            errores.append(f"{etiqueta}: estado no válido «{r['estado']}» (vale: {', '.join(sorted(ESTADOS_FLECHA))})")
        if r.get("estado") == "acusada" and r.get("tipo") != "dinero":
            avisos.append(f"{etiqueta}: flecha «acusada» de tipo «{r.get('tipo')}» (la convención la dibuja roja de dinero)")

    # Resumen por episodio
    print(f"reparto: {ruta}")
    print(f"personas y colectivos: {len(personas)} "
          f"({sum(not p.get('colectivo') for p in personas)} personas, "
          f"{sum(bool(p.get('colectivo')) for p in personas)} colectivos); relaciones: {len(relaciones)}")
    por_ep = defaultdict(lambda: [0, 0, 0])
    for p in personas:
        for e in p.get("episodios", []):
            por_ep[e][0 if not p.get("colectivo") else 1] += 1
    for r in relaciones:
        por_ep[r.get("episodio")][2] += 1
    for e in sorted(episodios):
        a, b, c = por_ep[e]
        print(f"  {e} ({datos['episodios'][e]['titulo']}): {a} personas, {b} colectivos, {c} relaciones")
    sellos = Counter(p.get("que_le_paso") for p in personas)
    print("qué le pasó: " + ", ".join(f"{k} {v}" for k, v in sorted(sellos.items())))
    impunes_inf = sum(1 for p in personas if p.get("que_le_paso") == "impune" and p.get("que_le_paso_base") == "INF")
    print(f"  de los impunes, {impunes_inf} con base INF (sello «SIN PENA REGISTRADA»)")
    print("tipos de relación: " + ", ".join(f"{k} {v}" for k, v in sorted(Counter(r.get('tipo') for r in relaciones).items())))
    print("estado de flechas: " + (", ".join(f"{k} {v}" for k, v in sorted(Counter(
        r["estado"] for r in relaciones if r.get("estado")).items())) or "ninguno"))
    continua = defaultdict(list)
    for p in personas:
        for e, estado in p.get("actas", {}).items():
            if estado == "continua":
                continua[e].append(p.get("id"))
    for e in sorted(continua):
        print(f"  actas CONTINÚA en {e}: {', '.join(sorted(continua[e]))}")
    tallas = Counter(x.get("cadena") for p in personas for x in p.get("exageracion", {}).values()
                     if isinstance(x, dict))
    print("exageración (cadenas por episodio y persona): " + (", ".join(f"{k} {v}" for k, v in sorted(tallas.items())) or "ninguna"))
    pend = sum(len(p.get("pendiente", [])) for p in personas) + sum(1 for r in relaciones if r.get("pendiente"))
    print(f"pendientes [VERIFICAR]: {pend}")

    for a in avisos:
        print("AVISO:", a)
    for e in errores:
        print("ERROR:", e)
    print("bien: sin errores" if not errores else f"{len(errores)} errores")
    return 1 if errores else 0


if __name__ == "__main__":
    sys.exit(main())
