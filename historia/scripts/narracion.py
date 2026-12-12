"""Narración de ElevenLabs con una toma por escena (notas de Gerson del 2026-11-10).

    python scripts/narracion.py 001-el-hombre            → todas las escenas
    python scripts/narracion.py 001-el-hombre s02 s03    → solo esas
    python scripts/narracion.py 003-la-deuda-defraudada --config videos/003-la-deuda-defraudada/fusion/narracion.json
                                                         → otra configuración (y sus «rutas»): una versión nueva
                                                           convive con la vigente sin pisarla
    python scripts/narracion.py <video> --config … --seco → no llama a ElevenLabs: comprueba y muestra los pedidos

Opciones (todas opcionales; sin ellas, todo queda como siempre):
    --config RUTA       narracion.json a usar (por defecto videos/<video>/narracion.json)
    --provisional RUTA  tiempos de referencia (por defecto public/videos/<video>/voz-provisional/tiempos.json)
    --tomas DIR         tomas crudas (por defecto public/videos/<video>/voz-pruebas/tomas)
    --voz DIR           escenas terminadas (por defecto public/videos/<video>/voz)
    --tiempos RUTA      tiempos reales (por defecto videos/<video>/narracion_tiempos.json)
    --seco              corrida en seco: ningún pedido, ningún archivo escrito
Las cuatro rutas también pueden venir en el narracion.json, en «rutas» (relativas a historia/); la línea de comandos
manda sobre ellas.

Lee videos/<video>/narracion.json (voz, modelo, ajustes, el texto de cada frase con sus etiquetas de
emoción y los «cortes»: dónde se parte la toma porque el guion pide una pausa larga) y la voz
provisional (voz-provisional/tiempos.json: dónde va cada frase y cuánto respira).

Por escena:
1. Genera una sola toma (o una por tramo si hay un corte). Las tomas quedan en
   public/videos/<video>/voz-pruebas/tomas/ (fuera de git) y no se regeneran si ya existen:
   borrar una toma es la manera de pedir otra.
2. Une los tramos con el aire de la propia toma (nunca silencio digital).
3. Transcribe con tiempos por palabra y empareja cada palabra con el guion: así sabe dónde empieza y
   termina cada frase, y avisa si falta o sobra algo.
4. Alarga los respiros (pausas del guion de 1,4 s o más) con el aire de la toma, si la voz los acortó.
   Las pausas cortas quedan como las dijo la voz.
5. Normaliza la escena entera a −16 LUFS y la escribe en voz/<escena>.mp3.
6. Guarda los tiempos nuevos de cada frase en videos/<video>/narracion_tiempos.json.

Después, `python scripts/beats_a_la_voz.py <video>` mueve los beats de escenas.json a esos tiempos.
La clave de ElevenLabs la pone el proxy de la sesión (o ELEVENLABS_API_KEY en la laptop).
"""
import json, os, re, subprocess, sys, time, unicodedata, difflib
from pathlib import Path
import numpy as np

RAIZ = Path(__file__).resolve().parent.parent
SR = 44100
RESPIRO = 1.4          # una pausa del guion desde este largo es un respiro: se garantiza
API = "https://api.elevenlabs.io/v1"
CLAVE = os.environ.get("ELEVENLABS_API_KEY", "proxy-injected")
NUM = {"1820": "mil ochocientos veinte", "1980": "mil novecientos ochenta", "1850": "mil ochocientos cincuenta", "1956": "mil novecientos cincuenta y seis",
       "1974": "mil novecientos setenta y cuatro", "2013": "dos mil trece", "80": "ochenta", "19": "diecinueve",
       "15": "quince", "10": "diez", "3": "tres", "4": "cuatro", "%": "por ciento"}


def curl(*args):
    return subprocess.run(["curl", "-sS", "-H", f"xi-api-key: {CLAVE}", *args], capture_output=True, text=True)


def leer(f):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                                        capture_output=True).stdout, np.float32).copy()


def escribir(x, f, kbps=None):
    args = ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-"]
    args += (["-c:a", "libmp3lame", "-b:a", f"{kbps}k"] if kbps else []) + [str(f)]
    subprocess.run(args, input=x.astype(np.float32).tobytes(), check=True)


def lufs(f):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", str(f), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float([l for l in r.splitlines() if l.strip().startswith("I:")][-1].split()[1])


UNIDADES = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte".split()
DECENAS = {2: "veinti", 3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa"}
CENTENAS = {1: "ciento", 2: "doscientos", 3: "trescientos", 4: "cuatrocientos", 5: "quinientos", 6: "seiscientos",
            7: "setecientos", 8: "ochocientos", 9: "novecientos"}


def en_letras(n):
    """Entero en palabras, como lo dice la voz (948500 → novecientos cuarenta y ocho mil quinientos).
    Solo para emparejar la transcripción con el guion: Scribe escribe las cifras con dígitos."""
    if n <= 20:
        return UNIDADES[n]
    if n < 30:
        return "veinti" + UNIDADES[n - 20]
    if n < 100:
        d, u = divmod(n, 10)
        return DECENAS[d] + (f" y {UNIDADES[u]}" if u else "")
    if n < 1000:
        c, r = divmod(n, 100)
        return "cien" if n == 100 else CENTENAS[c] + (f" {en_letras(r)}" if r else "")
    if n < 1_000_000:
        m, r = divmod(n, 1000)
        return ("mil" if m == 1 else f"{en_letras(m)} mil") + (f" {en_letras(r)}" if r else "")
    m, r = divmod(n, 1_000_000)
    return ("un millón" if m == 1 else f"{en_letras(m)} millones") + (f" {en_letras(r)}" if r else "")


def cifras_en_letras(s):
    """«948.500» o «$948.500» → palabras; «12,2» → «doce coma dos»; «1852» → «mil ochocientos cincuenta y dos»."""
    def uno(m):
        entero, dec = m.group(1).replace(".", ""), m.group(2)
        texto = en_letras(int(entero))
        return f" {texto}" + (f" coma {en_letras(int(dec))} " if dec else " ")
    return re.sub(r"(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?", uno, s.replace("$", " "))


def tokens(s):
    s = s.lower().replace("a dónde", "adónde")
    s = s.replace("%", " por ciento ")
    s = cifras_en_letras(s)
    for k, v in NUM.items():
        s = s.replace(k, f" {v} ")
    s = "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")
    s = s.replace("a donde", "adonde")
    # se compara por sonido: Scribe escribe «Quirós» o «Noboa» aunque la voz diga bien el nombre
    return ["uno" if w == "un" else w.replace("z", "s").replace("v", "b") for w in re.findall(r"[a-zñ]+", s)]


def sin_relleno(x):
    """Quita solo el silencio digital que el MP3 deja en los bordes; el aire de la toma se queda."""
    nz = np.where(np.abs(x) > 1e-5)[0]
    return x[nz[0]:nz[-1] + 1] if len(nz) else x


AIRE_MAX = 10 ** (-52 / 20)   # el aire no pasa de −52 dBFS: más fuerte ya es voz (una «s», una cola)


def aire(muestra, segundos):
    """El tramo más quieto de la toma, repetido con fundidos: el piso de la misma voz.

    Gerson (2026-11-21): en s03 del 0·3 la toma corta («Por novecientos cuarenta y ocho mil quinientos
    pesos en vales») no tenía silencio; el tramo más quieto era la «s» final y se oyó repetida dos
    segundos. Por eso conviene pasarle todas las tomas de la escena, y si aun así el tramo suena, se
    baja hasta AIRE_MAX."""
    w = int(0.25 * SR)
    r = [np.sqrt((muestra[i:i + w] ** 2).mean()) for i in range(0, max(1, len(muestra) - w), w // 2)]
    j = int(np.argmin(r)) * (w // 2)
    p = muestra[j:j + w].copy()
    if min(r) > AIRE_MAX:
        p *= AIRE_MAX / min(r)
    k = int(0.05 * SR)
    f = np.linspace(0, 1, k)
    out = p.copy()
    while len(out) < segundos * SR + k:
        out = np.concatenate([out[:-k], out[-k:] * (1 - f) + p[:k] * f, p[k:]])
    return out[: int(segundos * SR)]


NIVELAR = 0.65   # cuánto se acerca cada frase al nivel medio de la escena (1 = todas iguales, 0 = como vino)
NIVEL_COMUN = -13.3   # nivel de frase (RMS de su mitad más fuerte) común a todo el episodio: da ~−16 LUFS


def nivelar(x, pos, ajustes=None):
    """Gerson (2026-11-10): «se siguen sintiendo saltos de volumen». Cada frase se acerca al nivel
    medio de la escena un 65 % (los susurros quedan algo más bajos, sin saltar), y el cambio de
    ganancia ocurre en la pausa entre frases, con una rampa de coseno: nunca dentro de una palabra."""
    def nivel(a, b):
        seg = x[int(a * SR):int(b * SR)]
        w = int(0.4 * SR)
        r = sorted(np.sqrt((seg[i:i + w] ** 2).mean()) for i in range(0, max(1, len(seg) - w), w // 2))
        r = r[len(r) // 2:] if len(r) > 1 else r
        return 20 * np.log10(np.mean(r) + 1e-9)
    niveles = [nivel(f["desde"], f["hasta"]) for f in pos]
    medio = float(np.median(niveles))
    # Gerson (2:25, 3:16, 5:23): los saltos estaban en los cambios de escena, porque cada escena se
    # normalizaba sola. Ahora: la escena entera al nivel común del episodio, y cada frase un 65 % hacia él.
    ganancias = [float(np.clip((NIVEL_COMUN - medio) + (medio - n) * NIVELAR, -12, 12)) for n in niveles]
    # ajustes a mano por frase (narracion.json → "ganancia_frases": {"s04": {"0": -3}}), en dB
    for k, db in (ajustes or {}).items():
        ganancias[int(k)] += db
    env = np.ones(len(x), np.float32) * 10 ** (ganancias[0] / 20)
    for i in range(1, len(pos)):
        a, b = pos[i - 1]["hasta"], pos[i]["desde"]
        largo = min(0.15, max(0.02, (b - a) * 0.8))
        centro = (a + b) / 2
        i0, i1 = int((centro - largo / 2) * SR), int((centro + largo / 2) * SR)
        g0, g1 = 10 ** (ganancias[i - 1] / 20), 10 ** (ganancias[i] / 20)
        rampa = g0 + (g1 - g0) * (1 - np.cos(np.linspace(0, np.pi, max(1, i1 - i0)))) / 2
        env[i0:i1] = rampa
        env[i1:] = g1
    return x * env


def toma(cfg, texto, destino):
    if destino.exists() and destino.stat().st_size > 3000:
        return
    cuerpo = {"text": texto, "model_id": cfg["modelo"], "voice_settings": cfg["voice_settings"], "language_code": "es"}
    for intento in range(5):
        r = curl("-X", "POST", f"{API}/text-to-speech/{cfg['voz']}?output_format=mp3_44100_128", "-H", "Content-Type: application/json",
                 "-d", json.dumps(cuerpo), "-o", str(destino), "-w", "%{http_code}")
        if r.stdout not in ("429", "503") or intento == 4:
            break
        time.sleep(10 * (intento + 1))
    if r.stdout != "200":
        msg = destino.read_bytes()[:300] if destino.exists() else b""
        destino.unlink(missing_ok=True)
        raise SystemExit(f"ElevenLabs respondió {r.stdout}: {msg!r}")


EVENTOS = []   # lo que no es palabra ni respiración (carraspeos, risas, golpes): se avisa


def palabras(f):
    for intento in range(5):   # el servicio a veces responde «system_busy»: se reintenta con espera
        r = curl("-X", "POST", f"{API}/speech-to-text", "-F", "model_id=scribe_v1", "-F", "language_code=spa",
                 "-F", "timestamps_granularity=word", "-F", "tag_audio_events=true", "-F", f"file=@{f}")
        d = json.loads(r.stdout)
        if "words" in d:
            break
        if intento == 4:
            raise SystemExit(f"Scribe no transcribió {f}: {r.stdout[:300]}")
        time.sleep(10 * (intento + 1))
    EVENTOS.clear()
    EVENTOS.extend((w["text"], w["start"], w["end"]) for w in d["words"] if w.get("type") == "audio_event"
                   and not re.search(r"respir|breath|inhal|exhal|suspir|sigh", w["text"], re.I))
    PALABRAS[:] = [(w["start"], w["end"]) for w in d["words"] if w.get("type") == "word"]
    return [(tk, w["start"], w["end"]) for w in d["words"] if w.get("type") == "word" for tk in tokens(w["text"])]


PALABRAS = []


def limpiar_eventos(x):
    """Un carraspeo (o un ruido) que cae en una pausa se reemplaza por el aire de la toma, con fundidos
    de 30 ms. Si pisa una palabra, no se toca: se avisa para regenerar."""
    quedan = []
    for txt, a, b in EVENTOS:
        antes = [we for ws, we in PALABRAS if ws < a]
        despues = [ws for ws, we in PALABRAS if ws > a]
        a0 = max(a - 0.06, (max(antes) + 0.03) if antes else 0.0)
        b0 = min(b + 0.08, (min(despues) - 0.03) if despues else b + 0.08)
        if b0 - a0 < 0.1 or any(ws < b0 - 0.02 and we > a0 + 0.02 for ws, we in PALABRAS):
            quedan.append((txt, a))
            continue
        i, j = int(a0 * SR), min(len(x), int(b0 * SR))
        relleno = aire(np.concatenate([x[:i], x[j:]]), (j - i) / SR + 0.01)[: j - i]
        k = min(int(0.03 * SR), (j - i) // 2)
        f = np.linspace(0, 1, k)
        relleno[:k] = x[i:i + k] * (1 - f) + relleno[:k] * f
        relleno[-k:] = relleno[-k:] * (1 - f) + x[j - k:j] * f
        x[i:j] = relleno
    return x, quedan


def frases_en_la_toma(x, frases, tmp):
    """Dónde empieza y termina cada frase del guion dentro de la toma x."""
    escribir(x, tmp, kbps=128)
    oido = palabras(tmp)
    esp = [(tk, i) for i, f in enumerate(frases) for tk in tokens(f["texto"])]
    sm = difflib.SequenceMatcher(None, [e[0] for e in esp], [o[0] for o in oido], autojunk=False)
    mapa = {a + k: b + k for a, b, n in sm.get_matching_blocks() for k in range(n)}
    out = []
    for i, f in enumerate(frases):
        idx = [mapa[j] for j, (_, fi) in enumerate(esp) if fi == i and j in mapa]
        total = sum(1 for e in esp if e[1] == i)
        if not idx:
            raise SystemExit(f"la frase «{f['texto']}» no aparece en la toma")
        out.append({"desde": oido[idx[0]][1], "hasta": oido[idx[-1]][2], "cubre": len(idx) / total})
    return out, sm.ratio()


def escena(video, s, cfg, prov, rutas=None):
    H = RAIZ / "public" / "videos" / video
    rutas = rutas or {}
    tomas = rutas.get("tomas") or H / "voz-pruebas" / "tomas"
    tomas.mkdir(parents=True, exist_ok=True)
    fr_prov = prov[s]["frases"]
    textos = cfg["frases"][s]
    textos = [x if isinstance(x, str) else x[0] for x in textos]
    cortes = sorted(cfg.get("cortes", {}).get(s, {}).items(), key=lambda kv: int(kv[0]))   # {"7": 6.65}: después de la frase 7
    tramos, ini = [], 0
    for fin, pausa in [(int(k), v) for k, v in cortes] + [(len(textos) - 1, None)]:
        tramos.append((ini, fin, pausa))
        ini = fin + 1
    leidas = []
    for n, (a, b, pausa) in enumerate(tramos):
        f = tomas / f"{s}-toma{n}.mp3"
        toma(cfg, " ".join(textos[a:b + 1]), f)
        x = sin_relleno(leer(f))
        # la toma de ElevenLabs suele terminar con un resto de sonido: sin fundido, el paso al aire
        # (o al final de la escena) se oye como un corte
        a_, b_ = int(0.05 * SR), int(0.15 * SR)
        x[:a_] *= np.linspace(0, 1, a_)
        x[-b_:] *= np.linspace(1, 0, b_)
        leidas.append((x, pausa))
    todas = np.concatenate([x for x, _ in leidas])   # el aire sale del tramo más quieto de todas las tomas
    partes = []
    for x, pausa in leidas:
        partes.append(x)
        if pausa:
            partes.append(aire(todas, pausa))
    x = np.concatenate(partes)
    tmp = Path("/tmp") / f"narracion-{s}.mp3"
    fr_guion = [{"texto": re.sub(r"\[[^\]]*\]\s*", "", tx).strip()} for tx in textos]
    pos, ratio = frases_en_la_toma(x, fr_guion, tmp)
    x = nivelar(x, pos, cfg.get("ganancia_frases", {}).get(s))
    x, eventos_pisados = limpiar_eventos(x)
    limpiados = len(EVENTOS) - len(eventos_pisados)
    # respiros: si el guion pide 1,4 s o más (o el «respiro_minimo» de narracion.json) y la toma respiró menos, se agrega aire en medio de la pausa
    insertos = []
    for i in range(len(fr_prov) - 1):
        quiere = fr_prov[i + 1]["desde"] - fr_prov[i]["hasta"]
        tiene = pos[i + 1]["desde"] - pos[i]["hasta"]
        if quiere >= cfg.get("respiro_minimo", RESPIRO) - 0.03 and tiene < quiere:   # margen: los tiempos van redondeados
            insertos.append(((pos[i]["hasta"] + pos[i + 1]["desde"]) / 2, quiere - tiene))
    trozos, prev, corrida = [], 0, 0.0
    for t, extra in insertos:
        c = int(t * SR)
        trozos += [x[prev:c], aire(x, extra)]
        prev = c
    trozos.append(x[prev:])
    x = np.concatenate(trozos)
    for f in pos:   # corre los tiempos por lo agregado antes de cada frase
        f["desde"] += sum(e for t, e in insertos if t < f["desde"])
        f["hasta"] += sum(e for t, e in insertos if t < f["hasta"])
    # entrada: la primera palabra donde la ponía la provisional (0,3 s; en s07, después de su pausa)
    lead = max(0.0, fr_prov[0]["desde"] - pos[0]["desde"])
    x = np.concatenate([np.zeros(int(lead * SR), np.float32), x, np.zeros(int(0.15 * SR), np.float32)])
    for f in pos:
        f["desde"] = round(f["desde"] + lead, 3)
        f["hasta"] = round(f["hasta"] + lead, 3)
    wav = Path("/tmp") / f"narracion-{s}.wav"
    escribir(x, wav)
    dst = (rutas.get("voz") or H / "voz") / f"{s}.mp3"
    dst.parent.mkdir(parents=True, exist_ok=True)
    # sin normalizar por escena: el nivel ya es el común del episodio (nivelar)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-c:a", "libmp3lame", "-b:a", "128k", str(dst)], check=True)
    dur = len(x) / SR
    faltan = [fr_guion[i]["texto"] for i, f in enumerate(pos) if f["cubre"] < 0.9]
    print(f"{s}: {dur:6.2f} s (provisional {prov[s]['duracion']:6.2f}) · {lufs(dst):.1f} LUFS · guion {ratio * 100:.0f} % · "
          f"{len(insertos)} respiro(s) alargado(s)" + (f" · REVISAR: {faltan}" if faltan else "")
          + (f" · {limpiados} ruido(s) limpiado(s)" if limpiados else "")
          + (f" · REGENERAR, ruido sobre una palabra: {eventos_pisados}" if eventos_pisados else ""))
    return {"duracion": round(dur, 3), "frases": [{"texto": fr_guion[i]["texto"], **f} for i, f in enumerate(pos)]}


def rutas_de(video, cfg, opciones):
    """Rutas de esta corrida: las de siempre, o las de «rutas» del narracion.json, o las de la línea de comandos."""
    H = RAIZ / "public" / "videos" / video
    r = {"provisional": H / "voz-provisional" / "tiempos.json", "tomas": H / "voz-pruebas" / "tomas", "voz": H / "voz",
         "tiempos": RAIZ / "videos" / video / "narracion_tiempos.json"}
    for k, v in (cfg.get("rutas") or {}).items():
        r[k] = RAIZ / v
    for k in r:
        if opciones.get(k):
            r[k] = Path(opciones[k]).resolve()
    return r


def en_seco(video, cfg, prov, escenas, rutas):
    """Lo que se pediría, sin pedir nada: tramos, caracteres y destinos. Falla si narracion.json y los tiempos de
    referencia no tienen las mismas escenas y el mismo número de frases (NIVEL_EP1 A3: si no, las pausas no se aplican)."""
    errores = []
    print(f"voz {cfg['voz']} · {cfg['modelo']} · {cfg.get('voice_settings')} · respiro_minimo {cfg.get('respiro_minimo', RESPIRO)}")
    for k, v in rutas.items():
        print(f"  {k:12} {v.relative_to(RAIZ) if v.is_relative_to(RAIZ) else v}")
    for s in escenas:
        textos = [x if isinstance(x, str) else x[0] for x in cfg["frases"][s]]
        if s not in prov:
            errores.append(f"{s}: no está en los tiempos de referencia")
            continue
        if len(prov[s]["frases"]) != len(textos):
            errores.append(f"{s}: {len(textos)} frases en narracion.json y {len(prov[s]['frases'])} en los tiempos de referencia")
        cortes = sorted(cfg.get("cortes", {}).get(s, {}).items(), key=lambda kv: int(kv[0]))
        tramos, ini = [], 0
        for fin, pausa in [(int(k), v) for k, v in cortes] + [(len(textos) - 1, None)]:
            tramos.append((ini, fin, pausa))
            ini = fin + 1
        for n, (a, b, pausa) in enumerate(tramos):
            texto = " ".join(textos[a:b + 1])
            ya = (rutas["tomas"] / f"{s}-toma{n}.mp3").exists()
            print(f"{s}-toma{n}: frases {a}–{b}, {len(texto)} caracteres" + (f", después {pausa} s de aire" if pausa else "")
                  + (" · YA EXISTE (no se regeneraría)" if ya else ""))
    if errores:
        raise SystemExit("en seco, con errores:\n  " + "\n  ".join(errores))
    print(f"en seco: {len(escenas)} escena(s) listas; nada se pidió ni se escribió")


def main(video, escenas, opciones=None):
    opciones = opciones or {}
    V = RAIZ / "videos" / video
    config = Path(opciones["config"]).resolve() if opciones.get("config") else V / "narracion.json"
    cfg = json.loads(config.read_text(encoding="utf-8"))
    rutas = rutas_de(video, cfg, opciones)
    prov = json.loads(rutas["provisional"].read_text(encoding="utf-8"))
    escenas = escenas or list(cfg["frases"])
    if opciones.get("seco"):
        return en_seco(video, cfg, prov, escenas, rutas)
    salida = rutas["tiempos"]
    tiempos = json.loads(salida.read_text(encoding="utf-8")) if salida.exists() else {}
    for s in escenas:
        tiempos[s] = escena(video, s, cfg, prov, rutas)
        salida.write_text(json.dumps(tiempos, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def argumentos(args):
    """Posicionales (video y escenas) como siempre; opciones --config, --provisional, --tomas, --voz, --tiempos, --seco."""
    if not args or args[0] in ("-h", "--help"):
        print(__doc__)
        raise SystemExit(0)
    pos, op, i = [], {}, 0
    while i < len(args):
        a = args[i]
        if a == "--seco":
            op["seco"] = True
        elif a in ("--config", "--provisional", "--tomas", "--voz", "--tiempos"):
            if i + 1 >= len(args):
                raise SystemExit(f"{a} necesita una ruta")
            op[a[2:]] = args[i + 1]
            i += 1
        elif a.startswith("--"):
            raise SystemExit(f"opción desconocida: {a} (ver --help)")
        else:
            pos.append(a)
        i += 1
    return pos[0], pos[1:], op


if __name__ == "__main__":
    video, escenas, opciones = argumentos(sys.argv[1:])
    main(video, escenas, opciones)
