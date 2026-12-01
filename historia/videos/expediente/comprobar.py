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


def main():
    aqui = os.path.dirname(os.path.abspath(__file__))
    ruta = sys.argv[1] if len(sys.argv) > 1 else os.path.join(aqui, "reparto.json")
    publico = os.path.normpath(os.path.join(aqui, "..", "..", "public"))
    with open(ruta, encoding="utf-8") as f:
        datos = json.load(f)

    errores, avisos = [], []
    episodios = set(datos.get("episodios", {}))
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
        for ref in p.get("a_quien_perjudico", []) + p.get("denunciado_por", []):
            if ref not in existentes:
                errores.append(f"{pid}: a_quien_perjudico/denunciado_por apunta a «{ref}», que no existe")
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
