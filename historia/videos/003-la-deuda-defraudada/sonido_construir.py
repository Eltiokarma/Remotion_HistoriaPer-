"""Sonido del Ep. 3 «La deuda defraudada» sobre la voz final de la v6 (4 de diciembre de 2026): efectos y ambientes de Higgsfield/ChatGPT
montados con spotting sobre la música de `musica_construir.py`.

    python3 historia/videos/003-la-deuda-defraudada/sonido_construir.py            → arma el plan, escribe sonido_v6.json y escenas.json
    python3 historia/videos/003-la-deuda-defraudada/sonido_construir.py --medir    → además reconstruye la mezcla, la mide y la exporta

ORDEN DE EJECUCIÓN: animatic_construir.py → musica_construir.py → sonido_construir.py. Este script parte siempre de lo que escribe el
animatic (efectos genéricos del motor, sin sonido propio): corre `animatic_construir.py` con SIN_SONIDO_V2=1 y después vuelve a poner la
música con `musica_construir.py --aplicar` (que solo lee musica_v6.json: hay que haber corrido `musica_construir.py` al menos una vez).
Así es idempotente y el bloque `audio` sobrevive al animatic. Lo común (ventanas, reemplazo de genéricos, niveles, bucles) está en
`scripts/sonido_spotting.py` con `usa_video("003-la-deuda-defraudada")`, que cambia las familias de genéricos por las del Ep. 3.

Las anclas son TEXTO de la voz (`narracion_tiempos.json`, `voz_palabras.json`), la entrada y salida de la cámara de una ventana, una
pieza del motor o la pausa real de la voz; nunca un segundo escrito a mano. Si un ancla ya no está, el script se detiene y dice cuál.
Qué suena, dónde y por qué: `sonido_a1_2026-12-04.md`; los recursos: `recursos_sonido_2026-12-04.md`.
Los ambientes de ChatGPT (`amb-mesa`, `amb-chincha`) se copian a `…-bucle` y se preparan como bucle sin costura sobre la copia: el
original no se toca (su sha256 está en sonido_v4.json).
"""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
sys.path.insert(0, str(HIST / "scripts"))
import musica_spotting as MS  # noqa: E402
import sonido_spotting as SS  # noqa: E402
from sonido_spotting import Amb, Efe, PlanEscena, J_S, RAMPA  # noqa: E402

VIDEO = "003-la-deuda-defraudada"
PUB = HIST / "public" / "videos" / VIDEO
SS.usa_video(VIDEO)
E3 = SS.E3                                   # «@003-la-deuda-defraudada/higgsfield/»
SON = PUB / "sonido" / "higgsfield"
for base in ("amb-mesa", "amb-chincha"):     # bucles sobre copias (el original de ChatGPT queda intacto)
    if not (SON / f"{base}-bucle.mp3").exists():
        shutil.copy(SON / f"{base}.mp3", SON / f"{base}-bucle.mp3")
SS.MESA = E3 + "amb-mesa-bucle"              # la mesa del Ep. 3 es el tono de sala de ChatGPT (el 13-tono-sala-mesa es de Epidemic Sound)
MESA = SS.MESA

# se parte siempre de lo que escribe el motor (genéricos, sin sonido propio) y se vuelve a poner la música
subprocess.run([sys.executable, str(AQUI / "animatic_construir.py")], check=True, capture_output=True, env={**os.environ, "SIN_SONIDO_V2": "1"})
if (AQUI / "musica_v6.json").exists():
    subprocess.run([sys.executable, str(AQUI / "musica_construir.py"), "--aplicar"], check=True, capture_output=True)
ESC = MS.carga_escenas(AQUI, PUB)
DATOS = {e["id"]: e for e in json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))["escenas"]}
VENT = {s: SS.ventanas(e) for s, e in DATOS.items()}
CHINCHA = E3 + "amb-chincha-bucle"


# ───────────────────────── anclas ─────────────────────────
def F(s, texto, n=0):
    return ESC[s].frase(texto, n)


def W(s, texto, n=0):
    return ESC[s].palabra(texto, n)


def R(s, k):
    return ESC[s].respiro(k)


def calla(s, t, umbral=-45.0, sosten=0.2):
    """Primer instante después de `t` en que la voz de la escena calla de verdad (el alineado corta la última sílaba)."""
    v = SS._n100(ESC[s].voz_audio.mean(1))
    k, n = int(t / 0.05), int(sosten / 0.05)
    while k + n < len(v) and not (v[k:k + n] < umbral).all():
        k += 1
    return round(k * 0.05, 2)


def pieza(s, pid):
    hall = [p_ for p_ in DATOS[s]["props"]["piezas"] if p_.get("id") == pid]
    if not hall:
        raise SystemExit(f"{s}: no encuentro la pieza {pid}")
    return hall[0]


def V(s, vid):
    if vid not in VENT[s]:
        raise SystemExit(f"{s}: no encuentro la ventana {vid} entre las tomas (¿cambió el motor?)")
    return VENT[s][vid]


def gen(s, nombre, k=0):
    """Segundo del k-ésimo efecto genérico `nombre` del motor en la escena."""
    xs = sorted(x["en"] for x in DATOS[s]["props"].get("sfx", []) if x.get("de", x["nombre"]) == nombre and x.get("de") != "sonido")
    if len(xs) <= k:
        raise SystemExit(f"{s}: el motor no trae el {nombre} n.º {k}")
    return xs[k]


def mesa(s, mundos=()):
    """La mesa (tono de sala, −45 LUFS) en todo el corcho, apartándose mientras entra un mundo (rampas complementarias)."""
    huecos, t = [], 0.0
    for m in sorted(mundos, key=lambda a: a.desde):
        huecos.append((t, m.desde + m.rampa))
        t = m.hasta - m.rampa
    huecos.append((t, None))
    return [Amb(MESA, a, b, 1.0, RAMPA if a == 0.0 else RAMPA, "la mesa: tono de sala muy bajo en el corcho") for a, b in huecos if b is None or b > a + 0.05] + list(mundos)


E = lambda nombre: E3 + nombre  # noqa: E731
PLAN: dict[str, PlanEscena] = {}

# ───────────────────────── ESC 0 · Fuera de plazo ─────────────────────────
s = "s00"
p = PlanEscena(motivo="El caso pasa en la plaza del palacio (Gerson, 5 dic.): se oye el lugar (plaza de Lima, bajo) mientras la cámara está dentro; la "
                      "pregunta y el corcho vuelven a la mesa. La segunda pila se asienta en el respiro (el motivo chico del peso).")
pila = calla(s, W(s, "millones de pesos")["h"]) + 0.05
a, b = V(s, "V_PALACIO")
plaza = Amb(SS.H + "03-plaza-lima-1707", a, b + 0.2 + RAMPA, 1.0, RAMPA, "la plaza del palacio: el lugar suena (supercampo, Chion) mientras la cámara está dentro; se va con el negro de la pregunta")
p.ambientes = mesa(s, [plaza])
p.efectos = [
    Efe(E("folio-abre"), 0.0, "mesa", "la serie abre con las pruebas de imprenta: un folio que se abre antes de la voz", db=-4, dura=0.5),
    Efe(E("e3-03-pila-asienta"), pila, "golpe", "primer punto de sincronización: el peso visible de la cifra (la segunda pila se asienta, junto a la nota grave de la música)", db=-2),
]
PLAN[s] = p

# ───────────────────────── ESC 1 · Papeles viejos ─────────────────────────
s = "s01"
p = PlanEscena(motivo="Papel seco en el corcho; el ganado se aleja (fuera de campo); Chincha entra con la cámara (mar y aves), con su pala y su saco; "
                      "un solo tic de reloj en «plazo oficial»; tres papeles de materia creciente (reclamo, expediente, vale).")
a, b = V(s, "V_CHINCHA")
chincha = Amb(CHINCHA, a - J_S, b + 0.2 + RAMPA, 1.0, RAMPA, "las islas de Chincha: costa, viento y aves; el mundo entra con la cámara (J) y se va después de ella (L)")
p.ambientes = mesa(s, [chincha])
tropa = F(s, "el ejército se llevó el ganado")["hasta"]
brazos = calla(s, F(s, "Sacar el guano exigía muchos brazos")["hasta"])
tic = W(s, "plazo oficial")["h"]
p.efectos = [
    Efe(E("e3-06-ganado-arreo"), calla(s, tropa) - 0.1, "mundo", "el ganado sale del cuadro y deja el papel RECLAMO: fuera de campo activo, tenue, sin voces", db=-6, dura=2.6),
    Efe(E("pala-chincha"), brazos, "mundo", "indicio materializador del trabajo forzoso: una pala que raspa, en la pausa tras «brazos»", db=-4, dura=0.55),
    Efe(E("saco-cubierta"), R(s, 0)[0] + 0.15, "mundo", "un saco sordo en el respiro del trabajo forzoso: el cuerpo, sin mascota ni música", db=-3, dura=1.2),
    Efe(E("hoja-fina-limpio"), pieza(s, "RECLAMO")["en"] + 0.2, "mesa", "el reclamo: hoja fina (primer papel de la transformación)", db=-2, dura=0.8),
    Efe(E("traspaso-funcionario-limpio"), pieza(s, "EXPED")["en"] + 0.2, "mesa", "el expediente: carpeta, un papel más grueso", db=-2, dura=0.8),
    Efe(E("sello-acta"), pieza(s, "VALE")["en"] + 0.3, "sello", "el vale con su sello seco: el papel que ya vale (la misma marca del corrector de las actas)", dura=1.0),
    Efe(E("reloj-plazos"), tic - 0.61, "tenue", "un tic de reloj, uno solo, en «plazo oficial» (la música se retiró para que se oiga)", dura=0.95),
]
PLAN[s] = p

# ───────────────────────── ESC 2 · Los dos huecos de la ley ─────────────────────────
s = "s02"
p = PlanEscena(motivo="Escena de mecanismo, toda mesa: un roce distinto por cada traspaso (de fino a grueso); la pluma cuando se nombra la firma falsa; "
                      "la definición de Quiroz, con la mesa sola.")
p.ambientes = mesa(s)
firmas = calla(s, W(s, "documentos y firmas")["h"], umbral=-42, sosten=0.1)
p.efectos = [
    Efe(E("pluma-firma-limpio"), firmas, "mesa", "la firma se oye cuando se nombra el fraude (en la pausa tras «firmas»)", dura=0.9),
    Efe(E("traspaso-vendedor-limpio"), pieza(s, "M1")["en"] + 0.6, "mesa", "mano 1: vende barato (el roce más fino)"),
    Efe(E("hoja-fina-limpio"), pieza(s, "M2")["en"] + 0.6, "mesa", "mano 2: compra", dura=0.8),
    Efe(E("traspaso-gestor"), pieza(s, "M3")["en"] + 0.6, "mesa", "mano 3: mueve el expediente", dura=0.9),
    Efe(E("traspaso-funcionario-limpio"), pieza(s, "M4")["en"] + 0.6, "mesa", "mano 4: el funcionario aprueba (el más grueso, con ataque)", dura=0.9),
]
PLAN[s] = p

# ───────────────────────── ESC 3 · El expediente de Novoa ─────────────────────────
s = "s03"
p = PlanEscena(motivo="Sobre las 500 personas esclavizadas solo la mesa (respeto). El sello de aprobación con peso es el último sonido antes de la cifra; "
                      "silencio total sobre 948 500 (sin voz, música, mesa ni efectos); la carta rompe el silencio.")
sil_a, sil_b = ESC[s].silencio
aprobo = calla(s, F(s, "el gobierno aprobó el expediente")["hasta"], umbral=-42, sosten=0.1)
p.ambientes = mesa(s)
p.efectos = [
    Efe(E("e3-02-sello-peso-a"), aprobo, "golpe", "el Estado se obliga: el único sello con peso del episodio, en la pausa tras «expediente»; último sonido antes de la cifra", dura=0.45),
    Efe(E("carta-desdobla"), sil_b, "mesa", "el papel de la carta rompe el silencio (guion v6)", dura=0.8),
    Efe(E("e3-09-periodico"), pieza(s, "PERIO")["en"] + 0.3, "mesa", "el periódico de agosto de 1853: otro papel, más fino y crujiente", dura=0.8),
]
p.sin_efectos = [(sil_a - 0.02, sil_b - 0.01, "el silencio total del episodio (sobre los 948 500)")]
p.sello_seco = True
# respeto: la hoja que el motor pone con la ficha de la abolición cae sobre las quinientas personas y la fecha; se quita
k_abol = [round(x, 2) for x in sorted(x["en"] for x in DATOS[s]["props"]["sfx"] if x["nombre"] == "hoja")]
k = next(i for i, t in enumerate(k_abol) if abs(t - pieza(s, "ABOL")["en"]) < 0.6)
p.reglas = {("hoja", k): None, ("carpeta", 0): None}
p.quitados = {("hoja", k): "respeto: sobre las quinientas personas esclavizadas y la fecha de la abolición solo suena la mesa",
             ("carpeta", 0): "la carpeta genérica cae sobre la voz (3,5 dB bajo ella en la medición): se quita, la imagen ya lo muestra"}
PLAN[s] = p

# ───────────────────────── ESC 4 · «Me los firmara de preferencia» ─────────────────────────
s = "s04"
p = PlanEscena(motivo="Pluma y roce de las dos hojas (carta de enero, segunda hoja de junio); la firma al terminar la cita; al pasar al grabado, el papel queda quieto "
                      "(sin carroza, sin cigarro: la palabra y la pantalla ya señalan).")
fin_cita = calla(s, W(s, "me los firmara de preferencia")["h"])
p.ambientes = mesa(s)
p.reglas = {("hoja", 0): dict(nombre=E("carta-desdobla"), cat="mesa", esperado=gen(s, "hoja", 0), db=0.0, dura=1.0),
            ("hoja", 1): dict(nombre=E("hoja-fina-limpio"), cat="mesa", esperado=gen(s, "hoja", 1), db=-2.0, dura=0.8)}
p.efectos = [Efe(E("pluma-firma-limpio"), fin_cita + 0.05, "mesa", "el trazo al terminar la cita de enero", dura=0.9)]
PLAN[s] = p

# ───────────────────────── ESC 5 · La cuenta y los consolidados ─────────────────────────
s = "s05"
p = PlanEscena(motivo="El reloj acompaña la carrera hacia cada plazo y se detiene en la cuenta; la pila chica vuelve (el motivo); los vales contados, textura baja; "
                      "una sola hoja tras la palabra del episodio; el golpe de la deuda cae en el respiro final, preparado por todo lo anterior (H15).")
r_cuenta, r_palabra, r_final = R(s, 0), R(s, 2), R(s, 3)
p.ambientes = mesa(s)
reloj_fin = F(s, "La deuda interna reconocida pasó de cinco")["desde"] - 0.2
siguio = W(s, "siguió")["d"]
dieciseis = F(s, "aproximadamente dieciséis de cada cien")["desde"]
p.efectos = [
    Efe(E("reloj-plazos"), 0.3, "tenue", "vectorización hacia la fecha: el reloj corre con «dos plazos» y se detiene cuando empieza la cuenta", dura=round(reloj_fin - 0.3, 2)),
    Efe(E("e3-03-pila-asienta"), calla(s, W(s, "pesos en vales")["h"]) + 0.05, "golpe", "la pila chica vuelve (recurrencia del motivo del gancho)", db=-4),
    Efe(E("e3-04-vales-cuenta"), siguio, "tenue", "el trabajo de archivo de Quiroz, textura laxa que linealiza sin sincronizar; sale antes de «dieciséis de cada cien»", dura=round(dieciseis - 0.6 - siguio, 2)),
    Efe(E("hoja-fina-limpio"), r_palabra[1] + 0.05, "mesa", "una sola hoja después de la palabra del episodio (guion v6)", dura=0.8),
    Efe(E("e3-01-deuda-golpe-a"), r_final[0] + 0.15, "golpe", "el clímax: los vales caen como deuda; el único golpe fuerte del episodio, mismo material que la pila del gancho", db=4),
]
p.sello_seco = True
PLAN[s] = p

# ───────────────────────── ESC 6 · La defensa de Echenique ─────────────────────────
s = "s06"
p = PlanEscena(motivo="Todo seco: el gato no suena (no hay mascotas). Los vales se amontonan en pocas manos; el sello cae con el acta; la grava traba el engranaje, una vez.")
p.ambientes = mesa(s)
grava = calla(s, F(s, "como la grava en una máquina")["hasta"])
p.efectos = [
    Efe(E("e3-05-vales-amontonan-b"), pieza(s, "POCOS")["en"] + 0.3, "mesa", "recurrencia del gesto: los vales se juntan en unas pocas manos (más chico que el golpe de la ESC 5)"),
    Efe(E("grava-engranaje"), grava, "golpe", "un único golpe mecánico: la grava traba el engranaje (pausa tras «máquina»)", db=-6, dura=1.2),
]
p.sello_seco = True
p.reglas = {("carpeta", 0): None}
p.quitados = {("carpeta", 0): "la carpeta genérica quedaba 1 dB sobre la voz en la medición: se quita"}
PLAN[s] = p

# ───────────────────────── ESC 7 · Quién lo contó, y hacia Londres ─────────────────────────
s = "s07"
p = PlanEscena(motivo="El libro se cierra al nombrar el título; tics y hojas del motor por tramo del viaje (sin mar: lo lleva la música); la pregunta final sin golpe "
                      "(punto evitado); el negro con tono de sala hasta la entrada del tema.")
p.ambientes = mesa(s)
titulo = calla(s, F(s, "La deuda defraudada, el título de este episodio")["hasta"])
p.efectos = [Efe(E("libro-cierra"), titulo, "mesa", "gramática de la serie: el libro se cierra con el título del episodio", dura=1.2)]
PLAN[s] = p


# ───────────────────────── montaje ─────────────────────────
def arma():
    for nombre in sorted({a.nombre for p in PLAN.values() for a in p.ambientes}):
        SS.prepara_bucle(nombre, 1.5 if SS.mide(SS.ruta_amb(nombre))["dura"] < 40 else 2.0)
    data = json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))
    sonido, previo, inf = {}, {}, {}
    inicio = 0
    for e in data["escenas"]:
        s = e["id"]
        t_ini, inicio = inicio / 30, inicio + round(ESC[s].dur * 30)
        p = PLAN[s]
        amb, beats = SS.ambientes_json(s, p, ESC[s].dur, ESC[s].j)
        sfx, informe = SS.mapea(s, e["props"].get("sfx", []), p, previo)
        ajustes, malos = SS.cuida_voz(ESC[s], sfx, t_ini)
        for m in malos:
            print(f"  ⚠ {s}: {m['nombre']} en {m['en']} s sigue encima de la voz ({m['exceso_db']} dB): moverlo")
        sonido[s] = {
            "motivo": p.motivo, "ambientes": amb, "beats": beats,
            "ambientes_plan": [{"nombre": a.nombre, "desde": None if a.desde is None else round(a.desde, 2), "hasta": None if a.hasta is None else round(a.hasta, 2),
                                "nivel": round(a.nivel, 2), "rampa": a.rampa, "motivo": a.motivo} for a in p.ambientes],
            "efectos": [{"nombre": f.nombre, "en": round(f.en, 2), "cat": f.cat, "motivo": f.motivo, "db": f.db, **({"dura": f.dura} if f.dura else {})} for f in p.efectos],
            "reglas": {g: {str(k): v for (g2, k), v in p.reglas.items() if g2 == g} for g in sorted({g for g, _ in p.reglas})},
            "quitados": {g: {str(k): v for (g2, k), v in p.quitados.items() if g2 == g} for g in sorted({g for g, _ in p.quitados})},
            "sello_seco": p.sello_seco, "sin_efectos": [list(z) for z in p.sin_efectos],
            "genericos": informe, "ajustes_voz": ajustes,
        }
        e["props"]["sfx"] = sfx
        for b in [b for b in e.get("beats", {}) if b.startswith("amb")]:
            del e["beats"][b]
        e.setdefault("beats", {}).update(beats)
        e.setdefault("audio", {})["ambientes"] = amb
        n_gen = sum(1 for x in informe if x["queda"])
        print(f"{s}: {len(amb)} ambientes ({', '.join(sorted({a['nombre'].split('/')[-1] for a in amb}))}); {len(sfx)} efectos "
              f"({n_gen} genéricos reemplazados, {sum(1 for x in informe if not x['queda'])} quitados, {len(p.efectos)} de sincronía); ajustes por voz: {ajustes}")
        inf[s] = informe
    sonido["_biblioteca"] = {k.split("/audio/")[-1] if "/audio/" in k else k.split("/public/")[-1]: v for k, v in sorted(SS._MED.items())}
    (AQUI / "sonido_v6.json").write_text(json.dumps(sonido, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    exc = [x for x in data.get("excepciones", []) if x["regla"] != "estados-musica" or True]
    data["excepciones"] = exc
    (AQUI / "escenas.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return data


if __name__ == "__main__":
    arma()
    if "--medir" in sys.argv:
        subprocess.run([sys.executable, str(HIST / "scripts" / "mezcla_audio.py"), VIDEO, "--medir", "--exportar", str(HIST / "out" / "ep3-a2"), "--nombre", "medidas-sonido"], check=True)
