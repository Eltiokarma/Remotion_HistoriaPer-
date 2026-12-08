"""El sistema de composición del expediente (DIRECCION_EXPEDIENTE §22; Ep. 1 A6, 3 de diciembre de 2026).

Nace de la auditoría del A5 (`videos/005-la-plata-y-el-mercurio/auditoria_composicion_A5_2026-12-03.md`): 7 de cada 10 cuadros
tenían cajas encimadas, piezas cortadas por el borde o carteles pegados al riel, porque cada posición se escribía a mano y el
motor solo avisaba. Aquí están las reglas que `riel_motor` hace cumplir **al armar** (no después):

1. **Medidas de verdad.** Cada caja se mide con la fuente real (PIL sobre `public/compartido/fuentes`), no por número de letras.
2. **Retícula y zonas.** Módulo de 20 px; en una ventana (1920 × 1080): riel de cuadro 0–104, aire hasta 140, zona de título
   140–260, zona de sujeto 260–850, zona de datos 850–1040, márgenes de 70 px a los lados. En el corcho: la cinta y sus
   etiquetas arriba; ninguna pieza sube de y = 190 ni toca una etiqueta de hito.
3. **Colocación con resolución de choques.** `ubicar` (corcho) y `componer_mesa` (ventana) mueven lo que choca al sitio libre
   más cercano de la retícula, con aire mínimo entre cajas; `enrutar` elige la curva y el lado del rótulo de una flecha que no
   cruzan ninguna caja. Lo que no tiene sitio es un ERROR: el constructor falla.
4. **Presupuesto de atención.** `atencion` deja encendidas como mucho PRESUPUESTO piezas a la vez; el resto se atenúa (valor
   y saturación bajos, desenfoque leve). En una ventana, más de TEXTOS_VENTANA carteles a la vez apagan al más viejo.
5. **Tres niveles tipográficos** y un acento de color por cuadro; contraste WCAG calculado por programa (`contraste`).

Desde el 3 de diciembre de 2026 (§24, Ep. 1 A7, `auditoria_texto_sellos_2026-12-03.md`): el nivel 3 es de 26 px en Plex Mono
SemiBold; las cifras de IM Fell se miden con Playfair 600 (van en cifras alineadas); cada dato entra según su clase
(`clase_texto`, `ENTRADA`) y se lee desde que termina de entrar; un cartel lleva un énfasis de una palabra y su apagado no
baja de 4,5:1 (`contraste_apagado`); la letra de un sello mide al menos 28 px en pantalla al caer (`sello_letra`).
"""
import math
import re
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageFont

HIST = Path(__file__).resolve().parent.parent
PUB = HIST / "public"
FUENTES = PUB / "compartido" / "fuentes"
ARCHIVO = {"maquina": "SpecialElite-Regular.ttf", "mono": "IBMPlexMono-SemiBold.ttf", "imprenta": "IMFeENsc28P.ttf", "imprentaItalica": "IMFeENit28P.ttf", "libro": "EBGaramond-VF.ttf",
           "titulo": "PlayfairDisplay-VF.ttf", "afiche": "Oswald-VF.ttf", "caligrafia": "PinyonScript-Regular.ttf"}

# ───────── los números del sistema (§22) ─────────
MOD = 20                         # módulo de la retícula (px del mundo y de la ventana)
RIEL_CUADRO = 104                # borde de abajo del riel de cuadro, px de pantalla
TOPE = 140                       # ningún cartel de una ventana sube de aquí (riel + 36 px de aire)
ZONAS = {"titulo": (140, 260), "sujeto": (260, 850), "datos": (850, 1040)}
MARGEN = {"lado": 70, "abajo": 40, "abajo_con_rotulo": 70, "etiqueta": 30}
AIRE = 24                        # entre cajas de una ventana (px de pantalla)
AIRE_CORCHO = 26                 # entre piezas con texto del corcho (px del mundo)
AIRE_OBJETO = 10                 # un recorte junto a una caja
AIRE_HITO = 14                   # una pieza junto a la etiqueta de un hito del riel
Y_MIN_CORCHO = 190               # borde de arriba más alto que puede tener una pieza (debajo de la cinta y sus barras)
TIPO_VENTANA = {1: 46, 2: 34, 3: 26}     # título · dato · fuente o nota (el 3 era 24 hasta el A7: §24.2)
TIPO_CORCHO = {1: 34, 2: 28, 3: 26}      # `tam` de fichas y tiras
# Las frases y citas en caja baja van en EB Garamond, un cuarto más grandes que la letra a la que reemplazan (bloque 4 de la
# auditoría tipográfica, muestra 24 del laboratorio; decidido el 2026-12-08): la x de la Garamond mide el 60 % de la mayúscula
# de IM Fell y su caja baja ocupa un 38 % menos de ancho, así que a 42 sigue más angosta que la mayúscula a 34. Los mismos
# números tiene `frase` en src/estilo/fuentes.ts.
FRASE = {"dato": 42, "nota": 38}         # ventana: el dato (34) pasa a 42; la nota (26) a 38. Tira: `tam` ≥ 28 a 42; 26 a 38
NIVEL3 = 26                      # nada con texto baja de aquí (px del mundo a escala 1, o de pantalla en una ventana); va en Plex Mono SemiBold
LETRA_SELLO = 28                 # la letra de un sello, px de pantalla al caer (§24.1)
# las familias por nivel (§24.7) quedaron descartadas por Gerson el 3 dic: las cifras en letra de máquina pierden peso
ETIQUETA = 26                    # tamaño base de la etiqueta pegada a un objeto (nombre: × 1,3 = 34)
PRESUPUESTO = 5                  # piezas encendidas a la vez en el corcho: 1 sujeto + 2 datos + 1 relación + 1 lugar
TEXTOS_VENTANA = 4               # carteles encendidos a la vez en una ventana: 1 título + 2 datos + 1 fuente
ATENUA = {"saturacion": 0.4, "brillo": 0.74, "desenfoque": 1.0}     # lo que no está encendido (Escena.tsx usa los mismos)
# la luz de foco del corcho (§25.2; Riel/Escena.tsx, `LUZ`): lo que no está en foco baja a sombra de brillo, más lo que es
# imagen que lo que es letra (tanda 3, §25.6: «iluminar más la parte que es foco y dejar un poquito más en sombra lo que no es»):
# `sombra` para las piezas de texto (tira, ficha, ventana), `sombra_imagen` para fotos, imágenes y recortes, `corcho` para el corcho.
# La pieza en foco sube `realce` de brillo y `satura` de saturación, con un halo cálido. Entra en `entra` s (pesado), sale en
# `sale` s (solemne); un tramo más corto que `minimo` no se hace. Los números salen de la letra: ver `contraste_pieza`.
LUZ = {"sombra": 0.80, "sombra_imagen": 0.70, "corcho": 0.72, "realce": 1.08, "satura": 1.12, "entra": 0.7, "sale": 0.9, "minimo": 1.2}
TIPOS_IMAGEN = ("foto", "imagen", "recorte")
CUADRO = {"lado": 110, "abajo": 80, "arriba": 150, "cinta": 110}    # márgenes de seguridad del encuadre, px de pantalla
CONTRASTE = {"chico": 4.5, "grande": 3.0}
PLACA = (20, 16, 12, 0.86)       # la cartela de un texto de ventana (Mesa: `respaldo`)
VENTANA_PANTALLA = 0.83          # una ventana del corcho llega a la pantalla al 83 % de su brillo (medido en el A7: el papel #ede4d3 se lee #c4bdb0)
OCRE_CHICO = "#cbb488"           # el ocre de la letra chica (nivel 3) sobre cartela en una ventana: 4,98:1 al 83 % (el #c2a878 quedaba en 4,42)
# La referencia bibliográfica (§24.8; decisión de Gerson del 3 dic de 2026, tanda 4): «Q, P. 94» deja de ser un renglón del
# texto y pasa a ser un elemento propio en la esquina inferior derecha de su caja, a la mitad de la letra del cuerpo (`k`), en
# un tono más apagado que sigue en 4,5:1 sobre su papel (en el corcho `color`; en la cartela oscura de una ventana, OCRE_CHICO).
# No cuenta para el tiempo de lectura ni como rótulo nuevo, y está exenta del nivel 3 (26 px): su piso es `pantalla` px de
# pantalla (`min` px del mundo), y `riel_comprueba` avisa donde la cámara no lo deja llegar.
REF = {"k": 0.5, "min": 13, "pantalla": 13, "color": "#6b5332", "renglon": 1.1}
# Las notas al pie de las equivalencias en soles de hoy (§26; equivalencia_pesos_soles_2026-12-03.md): la larga, una sola vez y
# antes que ninguna corta; van chicas en la esquina, como una referencia (§24.8: «que no compitan»).
NOTA_EQUIV = {
    "larga": ["* EQUIVALENCIA APROXIMADA, CÁLCULO NUESTRO: NO ESTÁ EN QUIROZ", "UN AÑO DE TRABAJO EN LA MINA: 200 PESOS EN 1758, UNOS 20 000 SOLES EN 2026"],
    "corta": "* EQUIVALENCIA APROXIMADA, POR SUELDOS · CÁLCULO NUESTRO",
}


# ───────── medir texto ─────────
@lru_cache(maxsize=None)
def _fuente(nombre):
    f = ImageFont.truetype(str(FUENTES / ARCHIVO.get(nombre, ARCHIVO["libro"])), 100)
    if nombre == "cifras":
        f.set_variation_by_axes([600])
    return f


ARCHIVO["cifras"] = "PlayfairDisplay-VF.ttf"           # las cifras de un texto en IM Fell (src/components/texto/Cifras.tsx)
ARCHIVO["libroItalica"] = "EBGaramond-Italic-VF.ttf"    # la cita en caja baja (bloque 4)


def en_caja_baja(texto):
    """¿El texto está escrito en caja baja? (una frase o una cita del bloque 4; un rótulo va en mayúsculas)."""
    return any(ch.islower() for ch in " ".join(_lineas(texto)))


def es_cita(texto):
    return " ".join(_lineas(texto)).lstrip().startswith("«")


def letra_capa(c):
    """La familia con que se mide una capa `texto`: la cita en Garamond va en cursiva (Mesa/Escena.tsx)."""
    f = c.get("fuente", "libro")
    return "libroItalica" if f == "libro" and en_caja_baja(c.get("texto")) and es_cita(c.get("texto")) else f


def letra_tira(p):
    """(familia, cuerpo, interletrado, interlineado) del texto de una tira (Riel/Escena.tsx, `letraTira`): a máquina en
    mayúsculas o en caja baja; la cita en caja baja, en Garamond cursiva al cuerpo de frase."""
    tam = p.get("tam", 28)
    if en_caja_baja(p.get("texto")) and es_cita(p.get("texto")):
        return "libroItalica", frase_corcho(tam), 0.0, 1.18
    return "maquina", tam, ESPACIADO["maquina"], 1.14


def sub_tira(p):
    """El cuerpo del `sub` de una tira: el de su texto (nunca bajo el nivel 3); bajo una cita en Garamond, el nivel 3, para que
    el rótulo de quién lo dijo no pese más que la cita (muestra 24, PURGATORIO)."""
    return NIVEL3 if letra_tira(p)[0] == "libroItalica" else sub_de(p.get("tam", 28), 1)


def frase_corcho(tam):
    return FRASE["dato"] if tam >= TIPO_CORCHO[2] else FRASE["nota"]


def nivel_frase(size):
    """El nivel de una frase de ventana en Garamond y caja baja: el título se queda en 46; el dato, 42; la nota, 38."""
    return TIPO_VENTANA[1] if size >= 46 else FRASE["dato"] if size >= 28 else FRASE["nota"]
ESPACIADO = {"imprenta": 0.04, "maquina": 0.03, "mono": 0.03, "etiqueta": 0.08}   # em; el mismo `espaciado` de src/estilo/fuentes.ts
RACHA_CIFRAS = re.compile(r"(?:≈\s?)?\d(?:[\d.,]|\s(?=\d)|[-–](?=\d))*(?:\s?%)?|≈")      # la misma de Cifras.tsx


def ancho_texto(texto, fuente, size, espaciado=0.0):
    """Ancho en px de una línea (`espaciado`: letter-spacing en em). En IM Fell, las cifras van en Playfair 600 (§24.2)."""
    if fuente in ("imprenta", "imprentaItalica") and RACHA_CIFRAS.search(texto):
        w, i = 0.0, 0
        for m in RACHA_CIFRAS.finditer(texto):
            w += _fuente(fuente).getlength(texto[i:m.start()]) + _fuente("cifras").getlength(m.group()) * 1.0 + 1.0 * len(m.group())
            i = m.end()
        w += _fuente(fuente).getlength(texto[i:])
        return w * size / 100 + espaciado * size * len(texto)
    return _fuente(fuente).getlength(texto) * size / 100 + espaciado * size * len(texto)


def envuelve(texto, fuente, size, ancho, espaciado=0.0, parejo=False):
    """Las líneas en que el navegador parte `texto` en una caja de `ancho` px (por palabras; el espacio indivisible de
    `junta` no corta). `parejo`: como `text-wrap: balance` (Chrome): el mismo número de renglones, del largo más parejo,
    que se busca angostando la caja mientras no aparezca un renglón más."""
    out = _voraz(texto, fuente, size, ancho, espaciado)
    if parejo and len(out) > 1:
        lo, hi = 0.0, float(ancho)
        for _ in range(14):
            mid = (lo + hi) / 2
            if len(_voraz(texto, fuente, size, mid, espaciado)) <= len(out):
                hi = mid
            else:
                lo = mid
        out = _voraz(texto, fuente, size, hi, espaciado)
    return out


NBSP = "\u00a0"
_CORTAS = r"(?:LA|EL|LOS|LAS|UN|UNA|UNOS|DE|DEL|EN|Y|E|A|AL|O|SU|SUS)"     # artículos y preposiciones de una o dos letras
_MESES = r"(?:ENERO|FEBRERO|MARZO|ABRIL|MAYO|JUNIO|JULIO|AGOSTO|SEPTIEMBRE|SETIEMBRE|OCTUBRE|NOVIEMBRE|DICIEMBRE)"


def junta(texto):
    """Espacio indivisible donde un corte de renglón rompe el sentido (bloque 3 de la auditoría tipográfica, 2026-12-08;
    skill-tipografico: «mantén unidos el número y su unidad»): la cifra con lo que mide («10 AÑOS», «25 %»), la palabra
    corta con la que sigue («LA DÉCIMA», «EN PISCO») y el punto medio con lo que tiene delante (no abre renglón)."""
    if isinstance(texto, (list, tuple)):
        return [junta(t) for t in texto]
    if not isinstance(texto, str):
        return texto
    # no se encadenan: la cifra no se pega a una palabra corta («5 DE»), ni la palabra corta a una cifra («DE 1764»); si no,
    # «5 DE DICIEMBRE DE 1764» queda en un bloque que no cabe y la ficha gana un renglón (PANAMÁ, Ep. 1)
    texto = re.sub(r"\b(\d{1,2}) DE (" + _MESES + r")\b", "\\1" + NBSP + "DE" + NBSP + "\\2", texto, flags=re.I)   # «3 DE MARZO», el día con su mes
    t = re.sub(r"(\d) (?!" + _CORTAS + r"\b)(?=[A-ZÁÉÍÓÚÑa-záéíóúñ%])", "\\1" + NBSP, texto, flags=re.I)
    t = re.sub(r"(?<![\wÁÉÍÓÚÑáéíóúñ])(" + _CORTAS + r") (?=[^\s\d])", "\\1" + NBSP, t, flags=re.I)
    return t.replace(" · ", NBSP + "· ")


def junta_si_cabe(texto, fuente, size, ancho, espaciado=0.0):
    """`junta`, renglón por renglón, solo donde no agrega un renglón: pegar palabras es una preferencia; si el bloque pegado
    no cabe y obliga a partir en uno más («PANAMÁ · 5 / DE DICIEMBRE / DE 1764»), queda el texto como venía."""
    if isinstance(texto, (list, tuple)):
        return [junta_si_cabe(t, fuente, size, ancho, espaciado) for t in texto]
    if not isinstance(texto, str):
        return texto
    j = junta(texto)
    lj = _voraz(j, fuente, size, ancho, espaciado)
    cabe = all(ancho_texto(x, fuente, size, espaciado) <= ancho for x in lj if NBSP in x)      # un bloque pegado no se sale de la caja
    return j if cabe and len(lj) <= len(_voraz(texto, fuente, size, ancho, espaciado)) else texto


def junta_ficha(p):
    """El título y el cuerpo de una ficha, con `junta_si_cabe` al ancho que les deja la ficha (el de `alto_ficha`)."""
    tam = p.get("tam", 28)
    disp = p["ancho"] - tam * (1.0 + (0.24 if p.get("filete") else 0))
    if p.get("titulo"):
        p["titulo"] = junta_si_cabe(p["titulo"], "imprenta", tam * 1.2, disp, ESPACIADO["imprenta"])
    if p.get("texto"):
        p["texto"] = junta_si_cabe(p["texto"], "maquina", sub_de(tam, 0.93), disp, ESPACIADO["maquina"])


def _voraz(texto, fuente, size, ancho, espaciado=0.0):
    out, linea = [], ""
    for pal in texto.split(" "):
        prueba = pal if not linea else linea + " " + pal
        if linea and ancho_texto(prueba, fuente, size, espaciado) > ancho:
            out.append(linea)
            linea = pal
        else:
            linea = prueba
    out.append(linea)
    return out


def _lineas(x):
    return list(x) if isinstance(x, (list, tuple)) else [x or ""]


# ───────── la referencia bibliográfica, aparte del texto (§24.8) ─────────
_REF_Q = re.compile(r"^Q, ?(PP?\.|NN?\.|CUADRO) ?\d")    # «Q, P. 94», «Q, PP. 112-113», «Q, P. 93 Y N. 79», «Q, N. 74», «Q, CUADRO 1.2, P. 125»
_REF_PAG = re.compile(r"^PP?\. ?\d")                     # «P. 106» suelto, después de «SEGÚN QUIROZ»
_REF_QUIROZ = re.compile(r"^(SEGÚN )?QUIROZ(, ?(PP?\. ?\d.*))?$")
_REF_DENTRO = re.compile(r"(\bQ, ?(PP?\.|NN?\.|CUADRO) ?\d|\bQUIROZ\s*[,·]\s*PP?\. ?\d)")


def forma_ref(s):
    """La forma única de la referencia al libro (§24.8; bloque 3 de la auditoría tipográfica, 2026-12-08): «Q, P. 66»,
    «Q, PP. 63-64 Y N. 7», «Q, N. 74», «Q, CUADRO 1.2, P. 125». Antes convivían «Quiroz p. 66» (hitos), «QUIROZ, P. 66»
    (fichas), «Q, p. 66» (citas) y «Q, P. 66» (tiras), a veces en el mismo cuadro."""
    if not s:
        return s
    return re.sub(r"^(?:SEGÚN\s+)?QUIROZ\b\s*,?\s*", "Q, ", s.strip(), flags=re.I).upper()


def separa_ref(texto):
    """(resto, referencia) de un texto con segmentos « · »: los segmentos que son una referencia al libro («Q, P. 94»,
    «SEGÚN QUIROZ · P. 106», «QUIROZ, PP. 94-95») salen del texto; lo demás («LA MISMA DENUNCIA…») queda como texto propio."""
    if not texto:
        return texto, None
    segs = [x.strip() for x in texto.split(" · ")]
    resto, refs, i = [], [], 0
    while i < len(segs):
        g = segs[i].upper()
        m = _REF_QUIROZ.match(g)
        if _REF_Q.match(g):
            refs.append(segs[i])
        elif m and m.group(3):
            refs.append("Q, " + segs[i].split(",", 1)[1].strip())
        elif m and i + 1 < len(segs) and _REF_PAG.match(segs[i + 1].upper()):
            refs.append("Q, " + segs[i + 1])
            i += 1
        elif _REF_PAG.match(g) and (refs or resto):
            refs.append("Q, " + segs[i])
        else:
            resto.append(segs[i])
        i += 1
    if not refs:
        return texto, None
    return (" · ".join(resto) or None), forma_ref("; ".join(refs))


def ref_dentro(texto):
    """La referencia que quedó dentro de un cuerpo de texto (para el error del constructor), o None."""
    for l in _lineas(texto):
        m = _REF_DENTRO.search((l or "").upper())
        if m:
            return m.group(0)
    return None


def ref_tam(p):
    """La letra de la referencia de una tira o ficha (px del mundo): la mitad del cuerpo, nunca bajo REF['min']."""
    if p.get("refTam"):      # una nota que condiciona una cifra (Ep. 3, C18): su tamaño propio
        return float(p["refTam"])
    tam = p.get("tam", 28)
    return round(max(REF["min"], REF["k"] * tam), 1)


# ───────── cajas ─────────
def inter(a, b, aire=0.0):
    """(ancho, alto) del solape de dos cajas (x0, y0, x1, y1), o None."""
    w, h = min(a[2], b[2]) - max(a[0], b[0]) + aire, min(a[3], b[3]) - max(a[1], b[1]) + aire
    return (w, h) if w > 0 and h > 0 else None


def area(a):
    return max(1.0, (a[2] - a[0]) * (a[3] - a[1]))


def mueve(b, dx, dy):
    return (b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy)


@lru_cache(maxsize=None)
def medida_img(src, carpeta=None):
    for base in ([PUB] + ([Path(carpeta)] if carpeta else [])):
        try:
            with Image.open(base / src) as im:
                return im.size
        except OSError:
            continue
    return None


def nivel_corcho(tam):
    return TIPO_CORCHO[1] if tam >= 31 else TIPO_CORCHO[2] if tam >= 26 else TIPO_CORCHO[3]


def nivel_ventana(size):
    return TIPO_VENTANA[1] if size >= 42 else TIPO_VENTANA[2] if size >= 28 else TIPO_VENTANA[3]


def numero_nivel(size):
    return 1 if size >= 42 else 2 if size >= 28 else 3


def sub_de(tam, k):
    """El `sub` de una tira (k = 1) o ficha (0,56): nunca baja del nivel 3 (Riel/Escena.tsx, `subDe`)."""
    return max(NIVEL3, tam * k)


# piso de lectura medido en PANTALLA (auditoría tipográfica 2026-12-08): el cuerpo de una tira o ficha, mientras la voz la
# nombra, a 24 px o más (un 1080p en un celular apaisado: ~11 pt, el piso del teléfono). En el mundo, el nivel 3 ya es 26,
# pero la cámara del corcho lo muestra entre 0,6 y 1,3.
PISO_CUERPO = 24


def cuerpo_mundo(p):
    """El cuerpo del texto de una tira o ficha en px del mundo (Riel/Escena.tsx); None si la pieza no tiene cuerpo que leer."""
    tam = p.get("tam", 28)
    if p["tipo"] == "tira":
        return letra_tira(p)[1]
    if p["tipo"] == "ficha" and p.get("texto"):
        return sub_de(tam, 0.93)
    return None


def franja_sello(ancho):
    """Alto de la franja que una ficha guarda abajo para su sello (Riel/Escena.tsx, `franjaSello`)."""
    return ancho * 0.62 * 0.5 + ancho * 0.06


def alto_ficha(p):
    tam, w = p.get("tam", 28), p["ancho"]
    disp = w - tam * (1.0 + (0.24 if p.get("filete") else 0))
    h = tam * 0.74
    if p.get("bando") or p.get("segun"):
        h += tam * 0.6 * 1.15 + tam * 0.34
    if p.get("titulo"):
        h += len(envuelve(p["titulo"], "imprenta", tam * 1.2, disp, ESPACIADO["imprenta"], parejo=True)) * tam * 1.2 * 1.04 + tam * 0.2
    for l in _lineas(p.get("texto")):
        if l:
            cu = sub_de(tam, 0.93)      # el cuerpo, al nivel 3 (Riel/Escena.tsx; auditoría tipográfica 2026-12-08)
            h += len(envuelve(l, "maquina", cu, disp, ESPACIADO["maquina"], parejo=True)) * cu * 1.2
    if p.get("sub"):
        ss = sub_de(tam, 0.56)
        h += len(envuelve(p["sub"], "mono", ss, disp, ESPACIADO["mono"])) * ss * 1.2 + tam * 0.16
    if p.get("ref"):
        h += ref_tam(p) * REF["renglon"] * len(_lineas(p["ref"]))
    if p.get("sello"):
        h += franja_sello(w)
    return h


PIE_MIN = 17                     # el pie de una foto no baja de aquí (px del mundo)


def tam_pie(p):
    """(tamaño de letra, ancho de la foto) con que el pie entra en su borde. Primero se achica la letra (hasta PIE_MIN); si ni así
    entra, la foto se ensancha lo justo (hasta un 45 %). (None, None): no hay nada que cambiar. (-1, None): no entra."""
    a = p["ancho"]
    base = p.get("pieTam") or max(18, a * 0.1)
    w = ancho_texto(p["pie"], "maquina", base)
    if w <= a * 0.86:
        return None, None
    t = math.floor(base * a * 0.86 / w * 10) / 10
    if t >= PIE_MIN:
        return t, None
    a2 = math.ceil(ancho_texto(p["pie"], "maquina", PIE_MIN) / 0.86 / 10) * 10
    return (PIE_MIN, a2) if a2 <= a * 1.45 else (-1, None)


def caja_pieza(p, marco):
    """La caja visible de una pieza del corcho: (x0, y0, x1, y1), con pestaña de bando, rótulo «según» y reserva de utilería."""
    x, y, a, t = p["x"], p["y"], p["ancho"], p["tipo"]
    if t == "foto":
        g = max(7, a * 0.055) if p.get("bando") else 0
        fs = max(20, a * 0.1)
        H = a * 0.88 / p.get("aspecto", 0.8) + a * 0.06 + a * (0.2 if p.get("pie") else 0.14)
        x0, x1, y0, y1 = x - a / 2 - g, x + a / 2 + g, y - H / 2 - g, y + H / 2 + g
        if p.get("bando"):
            y0 -= fs * 1.62 + g - 1
        if p.get("segun"):
            y1 += a * 0.1 + 4 - g
            ws = ancho_texto(p["segun"], "maquina", max(17, a * 0.085), 0.08) + 22
            x0, x1 = min(x0, x - ws / 2), max(x1, x + ws / 2)
        r = p.get("reserva")         # (izq, arriba, der, abajo) en fracción del ancho: sitio para la utilería que llegará
        if r:
            x0, y0, x1, y1 = x0 - r[0] * a, y0 - r[1] * a, x1 + r[2] * a, y1 + r[3] * a
        return (x0, y0, x1, y1)
    if t == "ficha":
        h = p.get("alto") or alto_ficha(p)
        return (x - a / 2, y - h / 2, x + a / 2, y + h / 2)
    if t == "tira":
        tam = p.get("tam", 28)
        lf, lt, le, li = letra_tira(p)
        w = max(ancho_texto(l, lf, lt, le) for l in _lineas(p.get("texto")))
        if p.get("sub"):
            w = max(w, ancho_texto(p["sub"], "mono", sub_tira(p), ESPACIADO["mono"]))
        if p.get("ref"):
            w = max([w] + [ancho_texto(l, "mono", ref_tam(p), ESPACIADO["mono"]) for l in _lineas(p["ref"])])
        w += tam * 1.2 + max(4, tam * 0.2)
        h = len(_lineas(p.get("texto"))) * lt * li + tam * 0.58 + (sub_tira(p) * 1.2 + tam * 0.1 if p.get("sub") else 0) + (ref_tam(p) * REF["renglon"] * len(_lineas(p["ref"])) if p.get("ref") else 0)
        return (x - w / 2, y - h / 2, x + w / 2, y + h / 2)
    if t == "ventana":
        h = (a - 2 * marco["lado"]) * 9 / 16 + marco["lado"] + marco["pie"]
        return (x - a / 2, y - h / 2, x + a / 2, y + h / 2)
    if t == "imagen":
        h = a / p.get("aspecto", 1.0) + (a * 0.15 if p.get("pie") else 0)
        return (x - a / 2, y - h / 2, x + a / 2, y + h / 2)
    h = a * p.get("prop", 1.0)       # recorte, fuera
    rot = math.radians(abs(p.get("rot", 0)))
    if rot > 0.09:
        a, h = a * math.cos(rot) + h * math.sin(rot), a * math.sin(rot) + h * math.cos(rot)
    return (x - a / 2, y - h / 2, x + a / 2, y + h / 2)


def cara_de(p):
    """La ventana de la foto (lo que no puede tapar ni un texto ni un objeto)."""
    if p["tipo"] != "foto":
        return None
    a = p["ancho"]
    H = a * 0.88 / p.get("aspecto", 0.8) + a * 0.06 + a * (0.2 if p.get("pie") else 0.14)
    top = p["y"] - H / 2 + a * 0.06
    return (p["x"] - a * 0.44, top, p["x"] + a * 0.44, top + a * 0.88 / p.get("aspecto", 0.8))


CON_TEXTO = ("foto", "ficha", "tira", "ventana", "imagen")


def cajas_hitos(linea, x_de_ano, ano_de, franja=None):
    """Las etiquetas de los hitos del riel, como obstáculos fijos: {id: caja}."""
    franja = franja or {"cerca": 262, "lejos": 404}
    out = {}
    for h in linea["hitos"]:
        x = x_de_ano(linea, ano_de(h["fecha"]))
        w = max(ancho_texto(h.get("rotulo") or "", "maquina", 26), ancho_texto("" if h.get("fuente_en") else (h.get("fuente") or ""), "mono", REF["min"], ESPACIADO["mono"]), 150) + 40     # la fuente del hito va chica (§24.8)
        if h.get("fecha_texto"):      # la línea grande dice otra cosa en lugar del año (`fecha_texto`, Linea.tsx): se mide
            w = max(w, ancho_texto(h["fecha_texto"], "imprenta", 36, ESPACIADO["imprenta"]) + 40)
        y = franja["cerca"] if h.get("carril", "arriba") == "arriba" else franja["lejos"]
        out[h["id"]] = (x - w / 2, y - 58, x + w / 2, y + 58)
    return out


# ───────── colocación en el corcho ─────────
def _aire(tn, te):
    if te == "hito":
        return AIRE_HITO
    if tn == "recorte" or te == "recorte":
        return AIRE_OBJETO
    return AIRE_CORCHO


def _choca(tn, te):
    """¿Una pieza nueva de tipo `tn` no puede pisar a una de tipo `te`?"""
    if "fuera" in (tn, te):
        return False
    if tn == "recorte":
        return te in ("foto", "ficha", "tira", "hito", "rotulo")
    if te == "recorte":
        return tn in ("foto", "ficha", "tira")
    return True


CORREDOR = 240                   # sitio entre dos piezas que va a unir una flecha con rótulo (px del mundo)


def ubicar(caja, tipo, en, obst, libre_de=(), alcance=45, corredor=()):
    """Corrimiento (dx, dy) más corto, en la retícula, que deja `caja` sin tocar ningún obstáculo. `obst`: [(id, tipo, caja, en, sale)].
    Devuelve (dx, dy, con_quien) o None si no hay sitio a `alcance` módulos."""
    vivos = [(i, t, c) for i, t, c, e0, s0 in obst if i not in libre_de and _choca(tipo, t) and (s0 is None or s0 > en + 0.3)]

    # el corredor de una flecha: lo que mide su rótulo (30 px a máquina) más 35 px de aire a cada lado
    corr = {i: max(CORREDOR, len(tx) * 18 + 33 + 70) for i, tx in (corredor.items() if isinstance(corredor, dict) else ((i, "") for i in corredor))}

    def pega(dx, dy):
        b = mueve(caja, dx, dy)
        if b[1] < Y_MIN_CORCHO:
            return "la cinta"
        for i, t, c in vivos:
            if inter(b, c, corr.get(i) or _aire(tipo, t)):
                return i
        return None

    primero = pega(0, 0)
    if primero is None:
        return 0, 0, None
    for r in range(1, alcance + 1):
        d = r * MOD
        mejor = None
        for k in range(-r, r + 1):
            for dx, dy in ((k * MOD, -d), (k * MOD, d), (-d, k * MOD), (d, k * MOD)):
                if pega(dx, dy) is None:
                    costo = math.hypot(dx, dy * 1.15)
                    if mejor is None or costo < mejor[0]:
                        mejor = (costo, dx, dy)
        if mejor:
            return mejor[1], mejor[2], primero
    return None


# ───────── flechas ─────────
CINTA = {"proteccion": 30, "denuncia": 28, "castigo": 26, "flujo": 26}
CURVA_TIPO = {"dinero": 0.12, "cargo": 0, "proteccion": 0.1, "denuncia": 0.08, "deuda": 0, "parentesco_negocio": 0.22, "castigo": 0.06, "flujo": 0.3, "contrato": 0.1, "despojo": 0.08, "favor": 0.12}
ANCHO_TIPO = {"dinero": 9, "cargo": 6, "deuda": 6, "parentesco_negocio": 5, "contrato": 7, "despojo": 6, "favor": 5}


def _trazo(de, a, tipo, curva, n=28):
    (x0, y0), (x1, y1) = de, a
    dx, dy = x1 - x0, y1 - y0
    L = math.hypot(dx, dy) or 1
    if tipo == "cargo":          # en L: primero por el eje largo, después al destino
        hor = abs(dx) >= abs(dy)
        c = (x0 + dx * 0.62, y0) if hor else (x0, y0 + dy * 0.62)
        q = (c[0], y1) if hor else (x1, c[1])
        pts = []
        for p, r in (((x0, y0), c), (c, q), (q, (x1, y1))):
            pts += [(p[0] + (r[0] - p[0]) * i / 9, p[1] + (r[1] - p[1]) * i / 9) for i in range(10)]
        return pts
    nx, ny = -dy / L, dx / L
    cx, cy = (x0 + x1) / 2 + nx * curva * L, (y0 + y1) / 2 + ny * curva * L
    return [((1 - u) ** 2 * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) ** 2 * y0 + 2 * (1 - u) * u * cy + u * u * y1) for u in (i / n for i in range(n + 1))]


def _rotulo(pts, tipo, texto, lado, pos=0.5, aleja=0):
    """La caja del rótulo de una flecha, como la pone `Flecha.tsx` (`lugarRotulo`)."""
    acc = [0.0]
    for p, q in zip(pts, pts[1:]):
        acc.append(acc[-1] + math.hypot(q[0] - p[0], q[1] - p[1]))
    LB = acc[-1] or 1

    def en(s):
        s = max(0, min(LB, s))
        for i in range(1, len(acc)):
            if acc[i] >= s:
                k = (s - acc[i - 1]) / max(1e-6, acc[i] - acc[i - 1])
                return (pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k)
        return pts[-1]
    c0, c1, centro = en(LB * max(0, pos - 0.15)), en(LB * min(1, pos + 0.15)), en(LB * pos)
    ang = math.atan2(c1[1] - c0[1], c1[0] - c0[0])
    nx, ny = -math.sin(ang) * lado, math.cos(ang) * lado
    w, h = len(texto) * 0.6 * 30 + 33, 30 * 1.05 + 13
    vec = [] if tipo == "cargo" else (pts if pos == 0.5 else [p for p in pts if math.hypot(p[0] - centro[0], p[1] - centro[1]) < LB * 0.3])
    sobresale = max([0.0] + [(p[0] - centro[0]) * nx + (p[1] - centro[1]) * ny for p in vec])
    anc = CINTA.get(tipo)
    medio_g = anc * 0.65 if anc else (ANCHO_TIPO.get(tipo, 6) * 1.9 if tipo == "parentesco_negocio" else max(ANCHO_TIPO.get(tipo, 6) * 1.3, 12))
    sep = sobresale + medio_g + 6 + abs(nx) * w / 2 + abs(ny) * h / 2 + aleja
    x, y = centro[0] + nx * sep, centro[1] + ny * sep
    giro = abs(math.degrees(ang))
    giro = min(giro, 180 - giro)
    extra = 0 if giro > 60 else w / 2 * math.sin(math.radians(min(14, giro) * 0.6))      # la tira va girada hasta 8°
    return (x - w / 2, y - h / 2 - extra, x + w / 2, y + h / 2 + extra)


def enrutar(ca, cb, borde, tipo, texto, en, hasta, obst, de_id, a_id, curva=None, lado=1):
    """Elige la curva, el lado y el punto del rótulo de una flecha para que el trazo no cruce ninguna caja y el rótulo quede
    sobre un tramo libre. Devuelve (dict con de, a, curva, lado, pos, caja del rótulo) o (None, motivo)."""
    base = CURVA_TIPO.get(tipo, 0.1) if curva is None else curva
    cx_a, cy_a = (ca[0] + ca[2]) / 2, (ca[1] + ca[3]) / 2
    cx_b, cy_b = (cb[0] + cb[2]) / 2, (cb[1] + cb[3]) / 2
    vivos = [(i, t, c) for i, t, c, e0, s0 in obst if (s0 is None or s0 > en + 0.3) and (e0 is None or e0 < hasta)]
    cuerpo = [(i, t, c) for i, t, c in vivos if i not in (de_id, a_id) and t in CON_TEXTO + ("hito", "rotulo")]
    medio = (CINTA.get(tipo) or ANCHO_TIPO.get(tipo, 6)) / 2 + 6
    curvas = [base] + [c for c in (0.0, 0.08, -0.08, 0.16, -0.16, 0.26, -0.26, 0.38, -0.38, 0.5, -0.5, 0.7, -0.7) if abs(c - base) > 0.02]
    if tipo == "cargo":
        curvas = [0]
    motivo = "sin ruta"
    for cv in curvas:
        de = borde((cx_a, cy_a, ca[2] - ca[0], ca[3] - ca[1]), (cx_b, cy_b))
        a = borde((cx_b, cy_b, cb[2] - cb[0], cb[3] - cb[1]), (cx_a, cy_a), 24)
        pts = _trazo(de, a, tipo, cv)
        cruza = next((i for i, t, c in cuerpo for p in pts[2:-2] if c[0] - medio < p[0] < c[2] + medio and c[1] - medio < p[1] < c[3] + medio), None)
        if cruza:
            motivo = f"el trazo cruza {cruza}"
            continue
        if not texto:
            return {"de": de, "a": a, "curva": cv, "lado": lado, "pos": 0.5, "aleja": 0, "caja": None}, None
        for aleja in (0, 30, 60, 100, 150):          # el rótulo se separa del trazo si pegado a él no cabe (lo une su filete de color)
            for ld in (lado, -lado):
                for pos in (0.5, 0.4, 0.6, 0.32, 0.68):
                    r = _rotulo(pts, tipo, texto, ld, pos, aleja)
                    pisa = next((i for i, t, c in vivos if inter(r, c, 8 if t != "recorte" else 0)), None)
                    if r[1] < Y_MIN_CORCHO:
                        pisa = "la cinta"
                    if pisa is None:
                        return {"de": de, "a": a, "curva": cv, "lado": ld, "pos": pos, "aleja": aleja, "caja": r}, None
                    motivo = f"el rótulo «{texto}» pisa {pisa}"
    return None, motivo


# ───────── la ventana (una Mesa adentro) ─────────
FONDOS = ("nubes", "fuego", "viento", "caida", "reflejo", "particulas", "luz", "velo", "aves", "monedas", "flecha", "regla", "animal", "equis")
ACENTOS_NEUTROS = ("papel", "ocre", "tinta", "tiza", "#ede4d3", "#c2a878")


def es_cara(src):
    return "medallon" in (src or "") or "retrato" in (src or "")


def caja_capa_img(c, carpeta=None):
    w = c.get("w", 400) * c.get("escala", 1)
    m = medida_img(c["src"], carpeta) if c.get("src") else None
    h = c.get("h") or (w * m[1] / m[0] if m else w)
    x, y = c.get("x", 960), c.get("y", 540)
    return (x - w / 2, y - h / 2, x + w / 2, y + h / 2)


def medir_texto(c):
    """(ancho, alto, líneas) del texto de una capa `texto` de la Mesa, sin su cartela."""
    f, size = letra_capa(c), c.get("size", 40)
    esp = ESPACIADO.get(f, 0.0)
    ls = []
    for l in _lineas(c.get("texto")):
        ls += envuelve(l, f, size, c.get("w", 400) - (36 if c.get("respaldo") else 0), esp, parejo=True)      # la caja es border-box: el relleno de la cartela resta
    w, h = max(ancho_texto(l, f, size, esp) for l in ls), len(ls) * size * (1.18 if f.startswith("libro") and en_caja_baja(c.get("texto")) else 1.15)
    if c.get("ref"):                          # la referencia, en su renglón chico abajo a la derecha (§24.8)
        rt = c.get("refTam") or ref_tam_capa(c)
        w, h = max([w] + [ancho_texto(l, "mono", rt, ESPACIADO["mono"]) for l in _lineas(c["ref"])]), h + rt * REF["renglon"] * len(_lineas(c["ref"]))
    return w, h, len(ls)


def ref_tam_capa(c):
    """La letra de la referencia de un cartel de ventana: la mitad de su letra, nunca bajo REF['min']."""
    return round(max(REF["min"], REF["k"] * c.get("size", 40)), 1)


def une_referencias(capas, quien):
    """La referencia sale del cuerpo de cada cartel (§24.8). Un cartel que solo era la referencia («Q, P. 94» suelto, debajo
    de su dato) se une al cartel de texto al que sirve (el más cercano por encima, a la vista a la vez) y deja de ser un
    cartel. Devuelve (errores, arreglos)."""
    err, arr = [], []
    textos = [c for c in capas if c.get("tipo") == "texto" and not c.get("clave")]
    quitar = []
    for c in textos:
        if c.get("ref") or not isinstance(c.get("texto"), (str, list)):
            continue
        ls = _lineas(c["texto"])
        if len(ls) != 1:
            if any(ref_dentro(l) for l in ls):
                err.append(f"{quien}: una referencia quedó dentro del cuerpo de «{' '.join(ls)[:44]}»: sepárala con un « · »")
            continue
        resto, ref = separa_ref(ls[0])
        if not ref:
            continue
        if resto:
            c["texto"], c["ref"] = resto, ref
            arr.append(f"{quien}: «{ref}» sale del cuerpo de «{resto[:36]}» y va a su esquina")
            continue
        # un cartel que era solo la referencia: su dueño es el texto más cercano por encima que está a la vista a la vez
        cands = [d for d in textos if d is not c and not d.get("ref") and d.get("y", 540) < c.get("y", 540) and d.get("en", 0) <= c.get("en", 0) + 0.05
                 and d.get("sale", 9e9) > c.get("en", 0) and abs(d.get("x", 960) - c.get("x", 960)) < 400 and separa_ref(" ".join(_lineas(d.get("texto"))))[0] is not None]
        if not cands:
            err.append(f"{quien}: la referencia «{ref}» no tiene un cartel de texto al que servir: va con `ref=` en su dato")
            continue
        d = min(cands, key=lambda d: (c.get("y", 540) - d.get("y", 540)) + abs(d.get("x", 960) - c.get("x", 960)))
        d["ref"] = ref
        quitar.append(c)
        arr.append(f"{quien}: «{ref}» deja de ser un cartel y va a la esquina de «{' '.join(_lineas(d.get('texto')))[:36]}»")
    for c in quitar:
        capas.remove(c)
    for c in capas:
        if c.get("tipo") == "texto" and c.get("ref"):
            if ref_dentro(c.get("texto")):
                err.append(f"{quien}: una referencia quedó dentro del cuerpo de «{' '.join(_lineas(c.get('texto')))[:44]}»")
    return err, arr


CASI = (6, 48)       # px de la Mesa: ≤ 6 es la misma línea; de 7 a 48, «casi» (composicion_comprueba.py, EXACTO y CASI_MAX)


def _bordes_x(b):
    return (b[0], (b[0] + b[2]) / 2, b[2])


def _casi_x(b, otras):
    """¿Algún borde o centro en x de `b` queda «casi» en la línea del mismo borde de una de `otras`?"""
    return any(CASI[0] < abs(p - q) <= CASI[1] for o in otras for p, q in zip(_bordes_x(b), _bordes_x(o)))


def _iguala(bx, v, puestos):
    """Corrimiento en x (px) que lleva un borde o el centro de una cartela a la línea del mismo borde de otro texto que está
    a la vista a la vez, cuando quedaban «casi» (de 7 a 48 px; COMPOSICION_PANTALLA §2: se igualan o se separan). Los anchos
    de las cartelas siguen al texto (se ciñen), así que un cambio de letra o de interletrado descuadraba alineaciones hechas
    a mano (bloque 3 de la auditoría tipográfica, 2026-12-08). 0 si no hace falta o si al igualar queda otro «casi»."""
    otras = [b for b, w in puestos if w[1] > v[0] + 0.4 and w[0] < v[1] - 0.4]
    if not _casi_x(bx, otras):
        return 0
    cands = sorted({round(q - p) for o in otras for p, q in zip(_bordes_x(bx), _bordes_x(o)) if CASI[0] < abs(q - p) <= CASI[1]}, key=abs)
    for d in cands:
        if not _casi_x(mueve(bx, d, 0), otras):
            return d
    return 0


def caja_capa_texto(c):
    w, h, _ = medir_texto(c)
    x, y = c.get("x", 960), c.get("y", 540)
    al = c.get("alinea", "centro")
    if c.get("respaldo"):
        w, h = c.get("w", 400), h + 22             # la cartela mide lo que la caja del texto (`w`, border-box), no lo que el texto
        return (x - w / 2, y - h / 2, x + w / 2, y + h / 2)
    cw = c.get("w", 400)
    x0 = x - w / 2 if al == "centro" else x - cw / 2 if al == "izquierda" else x + cw / 2 - w
    return (x0, y - h / 2, x0 + w, y + h / 2)


def caja_etiqueta(c, lado=None, carpeta=None):
    e = c["etiqueta"]
    ls = _lineas(e["texto"])
    size = e.get("size", 24)
    estilo = e.get("estilo") or ("persona" if len(ls) > 1 else "nota")
    k1, lh1, f1 = (1.7, 1.0, "titulo") if estilo == "dato" else (1.3, 1.1, "imprenta") if estilo == "persona" else (1.1, 1.15, "imprenta")
    s2 = NIVEL3                                   # la segunda línea es nivel 3 (Mesa/Escena.tsx, `Etiqueta`): 26 px SemiBold, 0,06 em
    w = max([ancho_texto(ls[0], f1, size * k1, ESPACIADO["imprenta"] if f1 == "imprenta" else 0.01)] + [ancho_texto(l, "mono", s2, ESPACIADO["mono"]) for l in ls[1:]]) + 40
    h = size * k1 * lh1 + sum(s2 * 1.35 for _ in ls[1:]) + (4 if len(ls) > 1 else 0) + 21
    b = caja_capa_img(c, carpeta)
    m = e.get("margen", 14)
    lado = lado or e.get("lado", "abajo")
    cx, cy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    if lado == "abajo":
        return (cx - w / 2, b[3] + m, cx + w / 2, b[3] + m + h)
    if lado == "arriba":
        return (cx - w / 2, b[1] - m - h, cx + w / 2, b[1] - m)
    if lado == "izq":
        return (b[0] - m - w, cy - h / 2, b[0] - m, cy + h / 2)
    return (b[2] + m, cy - h / 2, b[2] + m + w, cy + h / 2)


def _lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def luminancia(rgb):
    r, g, b = (_lin(v) for v in rgb[:3])
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contraste(a, b):
    """Razón de contraste WCAG entre dos colores (#rrggbb o tuplas RGB)."""
    ya, yb = sorted((luminancia(_rgb(a) if isinstance(a, str) else a), luminancia(_rgb(b) if isinstance(b, str) else b)))
    return (yb + 0.05) / (ya + 0.05)


def sobre(placa, fondo):
    """El color que resulta de una cartela translúcida (r, g, b, alfa) sobre un fondo."""
    return tuple(placa[i] * placa[3] + fondo[i] * (1 - placa[3]) for i in range(3))


COLOR = {"papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e", "tinta": "#33251a", "tiza": "#e8e4d8"}


def color_de(c):
    return COLOR.get(c, c) if isinstance(c, str) else c


# ───────── cada dato entra a su manera (§24.4) ─────────
ENTRADA = {"fecha": 0.2, "cifra": 0.3, "concepto": 0.62, "fuente": 0.2}      # s; la cita depende de sus renglones (Mesa/Escena.tsx, ENTRADA)
_FECHA = re.compile(r"^(1[4-9]\d\d)(\s*[-–]\s*\d{2,4})?(?!\s*\d)(?!\s*%)")
_FUENTE = re.compile(r"^(Q, PP?\.|QUIROZ\b|SEGÚN\b)")


def clase_texto(c):
    """La clase de dato de una capa `texto` (fecha, cita, concepto, fuente o cifra), por la forma del texto; None: texto común.
    El nombre de una persona no tiene entrada propia aquí: a máquina va solo en las actas (decidido por Gerson, A7)."""
    t = " ".join(_lineas(c.get("texto"))).strip()
    if _FECHA.match(t):
        return "fecha"
    if t.startswith("«"):
        return "cita"
    if " = " in t:
        return "concepto"
    if _FUENTE.match(t) or (c.get("fuente") == "mono" and c.get("size", 40) <= TIPO_VENTANA[3]):
        return "fuente"
    if any(ch.isdigit() for ch in t):
        return "cifra"
    return None


def entrada_dura(c):
    """Cuánto tarda en terminar de entrar una capa de texto: el tiempo de lectura se cuenta desde ahí (§24.4)."""
    k = c.get("clase")
    if not k or c.get("entra", "aparece") != "aparece":
        return 0.0 if c.get("entra") == "corte" else c.get("dura", 0.6) * 0.6      # «aparece» llega a opacidad plena al 60 % de su tramo
    if k == "cita":
        return 0.55 + 0.25 * (len(_lineas(c.get("texto"))) - 1)
    return ENTRADA[k]


# ───────── el apagado que no apaga la lectura (§24.5) ─────────
def filtro_apagado(rgb, nivel):
    """El color de un texto apagado a `nivel` (Mesa/Escena.tsx: grayscale(0,8·k) brightness(1 − 0,15·k), k = (1 − nivel)/0,7)."""
    k = min(1.0, max(0.0, (1 - nivel) / 0.7))
    r, g, b = rgb
    gr = 0.2126 * r + 0.7152 * g + 0.0722 * b                       # la matriz de grayscale() de CSS (luma lineal de Rec. 709 sobre los canales)
    g8 = 0.8 * k
    m = [[0.2126 + 0.7874 * (1 - g8), 0.7152 - 0.7152 * (1 - g8), 0.0722 - 0.0722 * (1 - g8)],
         [0.2126 - 0.2126 * (1 - g8), 0.7152 + 0.2848 * (1 - g8), 0.0722 - 0.0722 * (1 - g8)],
         [0.2126 - 0.2126 * (1 - g8), 0.7152 - 0.7152 * (1 - g8), 0.0722 + 0.9278 * (1 - g8)]]
    del gr
    out = [sum(m[i][j] * (r, g, b)[j] for j in range(3)) for i in range(3)]
    br = 1 - 0.15 * k
    return tuple(min(255, max(0, v * br)) for v in out)


def contraste_apagado(color, nivel, placa=PLACA, fondo=(255, 255, 255), brillo=1.0):
    """Contraste de un texto apagado (con su cartela también apagada) en el peor caso (cartela sobre blanco). `brillo`: el de la
    pantalla (una ventana del corcho, `VENTANA_PANTALLA`)."""
    col = _rgb(color_de(color)) if isinstance(color, str) else color
    pl = sobre(placa, fondo)
    return contraste(tuple(v * brillo for v in filtro_apagado(col, nivel)), tuple(v * brillo for v in filtro_apagado(pl, nivel)))


def contraste_cartela(color, brillo=1.0):
    """Contraste de un texto sobre su cartela (peor caso: sobre blanco), con el brillo de la pantalla."""
    pl = sobre(PLACA, (255, 255, 255))
    return contraste(tuple(v * brillo for v in _rgb(color)), tuple(v * brillo for v in pl))


def filtro_atenua(rgb, k=1.0):
    """El color de una pieza del corcho atenuada (Riel/Escena.tsx, `filtroAtenua`: saturate y brightness de ATENUA)."""
    sat = 1 + (ATENUA["saturacion"] - 1) * k
    br = 1 + (ATENUA["brillo"] - 1) * k
    r, g, b = rgb
    m = [[0.213 + 0.787 * sat, 0.715 - 0.715 * sat, 0.072 - 0.072 * sat],
         [0.213 - 0.213 * sat, 0.715 + 0.285 * sat, 0.072 - 0.072 * sat],
         [0.213 - 0.213 * sat, 0.715 - 0.715 * sat, 0.072 + 0.928 * sat]]
    return tuple(min(255, max(0, br * sum(m[i][j] * (r, g, b)[j] for j in range(3)))) for i in range(3))


# Los pares de letra y fondo de las piezas del corcho (Riel/Escena.tsx, Linea.tsx): se miden enteros y atenuados (§24.2)
PARES_PIEZA = {
    "tira": [("texto", "#231a12", "#f1eadb"), ("sub", "#4f3c22", "#f1eadb"), ("referencia", REF["color"], "#f1eadb")],
    "ficha": [("texto", "#231a12", "#f1eadb"), ("sub", "#4f3c22", "#f1eadb"), ("referencia", REF["color"], "#f1eadb"), ("SIN BANDO", "#f6f0e2", "#5e4f3c"), ("INVESTIGADO", "#f6f0e2", "#7b2d18"), ("DENUNCIÓ", "#f6f0e2", "#3e5c9e")],
    "foto": [("pie", "#231a12", "#f3eee3")],
}


def _satura(rgb, s):
    r, g, b = rgb
    m = [[0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s],
         [0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s],
         [0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s]]
    return tuple(min(255, max(0, sum(m[i][j] * (r, g, b)[j] for j in range(3)))) for i in range(3))


def brillo_sombra(tipo):
    """El brillo de una pieza fuera de la luz de foco (§25.6): las imágenes bajan más que la letra."""
    return LUZ["sombra_imagen"] if tipo in TIPOS_IMAGEN else LUZ["sombra"]


def contraste_pieza(tipo, atenuada=False, sombra=False, realce=False):
    """[(qué, contraste)] de la letra de una pieza del corcho, entera, atenuada, en la sombra de la luz de foco (§25.2; si además
    está atenuada, el brillo final es el de la sombra cuando es más bajo: Escena.tsx, `filtroSombra`) o realzada por la luz."""
    k = brillo_sombra(tipo)
    if atenuada and sombra:
        f = lambda c: tuple(v * min(1.0, k / ATENUA["brillo"]) for v in filtro_atenua(_rgb(c)))     # noqa: E731
    elif atenuada:
        f = lambda c: filtro_atenua(_rgb(c))     # noqa: E731
    elif sombra:
        f = lambda c: tuple(v * k for v in _rgb(c))     # noqa: E731
    elif realce:
        f = lambda c: tuple(min(255, v * LUZ["realce"]) for v in _satura(_rgb(c), LUZ["satura"]))     # noqa: E731
    else:
        f = _rgb
    return [(q, contraste(f(a), f(b))) for q, a, b in PARES_PIEZA.get(tipo, [])]


# ───────── la letra de un sello en pantalla (§24.1) ─────────
def _en_dos(texto):
    p = texto.split(" ")
    if len(p) <= 2:
        return [texto]
    c = -(-len(p) // 2)
    return [" ".join(p[:c]), " ".join(p[c:])]


def renglones_sello(texto):
    """Los renglones de un sello (Acta.tsx, `renglones`)."""
    if " · " in texto:
        i = texto.index(" · ")
        antes = texto[:i]
        return (_en_dos(antes) if len(antes) > 13 else [antes]) + [texto[i + 3:]]
    return _en_dos(texto)


ESPACIADO_SELLO = {"estado": 2, "impune": 2, "represalia": 2, "hueco": 4}
UTIL_SELLO = {"estado": 316, "impune": 316, "hueco": 316, "represalia": 270}


def sello_letra(texto, clase):
    """Tamaño de letra de un sello en unidades del dibujo de 380 px de ancho (Acta.tsx, `letraSello`)."""
    if clase == "sigue":
        return min(44, 330 / (len(texto) * 0.5))
    ls = renglones_sello(texto)
    n = len(ls)
    base = 42 if n > 2 else (46 if clase == "hueco" else 50) if n > 1 else 70
    largo = max(len(l) for l in ls)
    return min(base, (UTIL_SELLO[clase] - ESPACIADO_SELLO[clase] * largo) / (largo * 0.56))


HUECOS = ("SIN PENA REGISTRADA", "EL LIBRO NO LO DICE", "MURIÓ ANTES DEL JUICIO", "NO CONSTA")
CLASES_SELLO = ("estado", "represalia", "hueco", "impune", "sigue")


def clase_sello(texto, bando=None, clase=None):
    """La clase de un sello (§24.1) si la escena no la declara: un hueco del registro por su palabra, IMPUNE, CONTINÚA; lo que
    le pasa a quien denunció es una represalia; lo demás, una decisión del Estado."""
    if clase is not None:
        if clase not in CLASES_SELLO:
            raise ValueError(f"clase de sello desconocida: {clase}")
        return clase
    t = texto.strip().upper()
    if t == "IMPUNE":
        return "impune"
    if t.startswith("CONTINÚA"):
        return "sigue"
    if any(t.startswith(h) for h in HUECOS):
        return "hueco"
    if bando in ("denuncio",):
        return "represalia"
    return "estado"


def _fondo_bajo(capas, caja, carpeta):
    """Luminancias extremas (p10, p90) del fondo de la ventana debajo de `caja`, o None si no se puede medir."""
    for c in capas:
        if c.get("id") == "fondo" and c.get("tipo") == "imagen" and c.get("src") and not c.get("mascara"):
            b = caja_capa_img(c, carpeta)
            for base in ([PUB] + ([Path(carpeta)] if carpeta else [])):
                try:
                    with Image.open(base / c["src"]) as im:
                        kx, ky = im.size[0] / (b[2] - b[0]), im.size[1] / (b[3] - b[1])
                        rec = (max(0, (caja[0] - b[0]) * kx), max(0, (caja[1] - b[1]) * ky), min(im.size[0], (caja[2] - b[0]) * kx), min(im.size[1], (caja[3] - b[1]) * ky))
                        if rec[2] - rec[0] < 4 or rec[3] - rec[1] < 4:
                            return None
                        px = sorted(im.convert("L").crop(tuple(int(v) for v in rec)).resize((24, 8)).getdata())
                        nv = next((a["nivel"] for a in c.get("apaga", [])), 1.0)
                        k = 0.45 + 0.55 * nv
                        return px[len(px) // 10] * k, px[-len(px) // 10] * k
                except OSError:
                    continue
    return None


def componer_mesa(capas, a, b, quien, carpeta=None, hay_rotulo_abajo=False, paneo=False, en_ventana=True):
    """Compone el escenario de una ventana, en su sitio (modifica `capas`). Devuelve (errores, arreglos, cuenta).

    Tipografía a tres niveles; cada cartela se ciñe a su texto; etiquetas al lado libre de su objeto; textos al sitio libre más
    cercano (sin pisar otro texto, un objeto, una cara ni el riel de cuadro); más de TEXTOS_VENTANA carteles a la vez apagan al
    más viejo; un solo acento de color encendido; el fondo baja contraste y saturación si hay carteles encima; contraste medido."""
    err, arr = une_referencias(capas, quien)
    for c in capas:
        if c.get("tipo") == "texto":
            c["texto"] = junta_si_cabe(c.get("texto"), letra_capa(c), c.get("size", 40),
                                       c.get("w", 400) - (36 if c.get("respaldo") else 0), ESPACIADO.get(c.get("fuente", "libro"), 0.0))
    n = {"movidos": 0, "apagados": 0, "respaldos": 0, "tamanos": 0, "lados": 0, "igualados": 0}
    abajo = 1080 - (MARGEN["abajo_con_rotulo"] if hay_rotulo_abajo else MARGEN["abajo"])
    vive = lambda c: (max(a, c.get("en", 0)), min(b, c.get("sale", 9e9)))     # noqa: E731
    juntos = lambda u, v: min(u[1], v[1]) - max(u[0], v[0]) >= 0.4              # noqa: E731
    cuenta = [c for c in capas if not (paneo and not c.get("fija"))]
    # 1 · tres niveles; la clase de dato (cómo entra, §24.4)
    for c in cuenta:
        if c.get("tipo") == "texto" and not c.get("clave") and len("".join(_lineas(c.get("texto")))) > 1:
            nv = (nivel_frase if c.get("fuente", "libro") == "libro" and en_caja_baja(c.get("texto")) else nivel_ventana)(c.get("size", 40))
            if nv != c.get("size"):
                c["size"] = nv
                n["tamanos"] += 1
            if "clase" not in c and c.get("entra", "aparece") == "aparece":
                k = clase_texto(c)
                if k:
                    c["clase"] = k
            elif c.get("clase") is None:
                c.pop("clase", None)
        if c.get("etiqueta") and c["etiqueta"].get("size") != ETIQUETA:
            c["etiqueta"]["size"] = ETIQUETA
            n["tamanos"] += 1
        if c.get("tipo") == "texto" and c.get("ref"):
            c["refTam"] = ref_tam_capa(c)            # con la letra del cuerpo ya en su nivel
    # 2 · objetos (lo que no se mueve): [(nombre, caja, vida, es_cara, capa)]
    obj = []
    for c in cuenta:
        t = c.get("tipo")
        if c.get("id") == "fondo" or t in FONDOS or t == "texto" or c.get("mueve") or vive(c)[1] - vive(c)[0] <= 0.05:
            continue
        if t == "imagen" and c.get("src"):
            bx = caja_capa_img(c, carpeta)
            if bx[2] - bx[0] >= 1700:
                continue
            obj.append((c["src"].split("/")[-1], bx, vive(c), es_cara(c["src"]), c))
        elif t == "caja":
            w, h = c.get("w", 400), c.get("h", 200)
            obj.append(("caja", (c["x"] - w / 2, c["y"] - h / 2, c["x"] + w / 2, c["y"] + h / 2), vive(c), False, c))
        elif t == "muro":
            d = c.get("datos", {})
            w = c.get("w", 400)
            h = w / d.get("cols", 16) / d.get("aspecto", 2.0) * d.get("filas", 9)
            obj.append(("muro", (c["x"] - w / 2, c["y"] - h, c["x"] + w / 2, c["y"]), vive(c), False, c))
    # un objeto no tapa una cara
    for nom, bx, v, cara, c in obj:
        if cara:
            for nom2, b2, v2, cara2, c2 in obj:
                it = inter(bx, b2)
                if c2 is not c and not cara2 and juntos(v, v2) and it and it[0] * it[1] > 0.12 * area(bx) and (c2.get("z", 0) >= c.get("z", 0)):
                    err.append(f"{quien}: el objeto {nom2} tapa la cara {nom} ({it[0]:.0f} × {it[1]:.0f} px, {max(v[0], v2[0]):.1f}–{min(v[1], v2[1]):.1f} s)")
    puestos = []        # textos y etiquetas ya ubicados: (nombre, caja, vida, capa, clase)

    def choque(bx, v, propio=None, aire=AIRE, lado=MARGEN["lado"]):
        if bx[1] < TOPE:
            return "el riel de cuadro"
        if bx[0] < lado or bx[2] > 1920 - lado or bx[3] > abajo:
            return "el margen"
        for nom, b2, v2, cara, c2 in obj:
            if c2 is not propio and juntos(v, v2):
                it = inter(bx, b2, aire if cara else 6)
                if it and (cara or it[0] * it[1] > 0.1 * min(area(bx), area(b2))):
                    return nom
        for nom, b2, v2, c2, _ in puestos:
            if c2 is not propio and juntos(v, v2) and inter(bx, b2, aire):
                return f"«{nom[:28]}»"
        return None

    # 3 · etiquetas: al lado libre de su objeto
    for c in sorted((c for c in cuenta if c.get("etiqueta") and c.get("tipo") == "imagen" and not c.get("mueve")), key=lambda c: c["etiqueta"]["en"]):
        e = c["etiqueta"]
        v = (max(a, e["en"]), min(b, e.get("hasta", c.get("sale", 9e9))))
        if v[1] - v[0] <= 0.05:
            continue
        nom = " ".join(_lineas(e["texto"]))
        orden = [e.get("lado", "abajo")] + [l for l in ("abajo", "der", "izq", "arriba") if l != e.get("lado", "abajo")]
        elegido = None
        for lado in orden:
            for margen in (14, 34):
                e2 = dict(e, margen=margen)
                bx = caja_etiqueta(dict(c, etiqueta=e2), lado, carpeta)
                if choque(bx, v, propio=c, aire=12, lado=MARGEN["etiqueta"]) is None:
                    elegido = (lado, margen, bx)
                    break
            if elegido:
                break
        if not elegido:
            bx = caja_etiqueta(c, None, carpeta)
            err.append(f"{quien}: la etiqueta «{nom[:40]}» no tiene lado libre junto a su objeto (choca con {choque(bx, v, propio=c, aire=12)})")
            elegido = (e.get("lado", "abajo"), e.get("margen", 14), bx)
        if elegido[0] != e.get("lado", "abajo"):
            arr.append(f"{quien}: la etiqueta «{nom[:40]}» pasa de {e.get('lado', 'abajo')} a {elegido[0]}: su lado estaba ocupado")
            n["lados"] += 1
        e["lado"], e["margen"] = elegido[0], elegido[1]
        e.setdefault("filete", "ocre")               # el rojo queda para el corrector y la culpa
        puestos.append((nom, elegido[2], v, c, "etiqueta"))
    # 4 · textos: cartela ceñida y sitio libre
    textos = sorted((c for c in cuenta if c.get("tipo") == "texto" and len("".join(_lineas(c.get("texto")))) > 1), key=lambda c: c.get("en", 0))
    for c in textos:
        v = vive(c)
        if v[1] - v[0] <= 0.05:
            continue
        nom = " ".join(_lineas(c.get("texto")))
        if not c.get("respaldo") and c.get("halo"):  # texto sin cartela con su resplandor (Ep. 1, G8): se mide contra el color del resplandor, no contra el fondo
            col = color_de(c.get("color", "tinta"))
            minimo = CONTRASTE["grande"] if c.get("size", 40) >= TIPO_VENTANA[1] else CONTRASTE["chico"]
            kh = contraste(col, _rgb(c["halo"])) if col.startswith("#") else 0
            if kh < minimo:
                err.append(f"{quien}: «{nom[:40]}» ({col}) tiene {kh:.2f}:1 sobre su resplandor {c['halo']}; mínimo {minimo}:1")
        elif not c.get("respaldo"):                  # ¿se lee sobre su fondo? si no, lleva cartela
            lum = _fondo_bajo(capas, caja_capa_texto(c), carpeta)
            col = color_de(c.get("color", "tinta"))
            minimo = CONTRASTE["grande"] if c.get("size", 40) >= TIPO_VENTANA[1] else CONTRASTE["chico"]
            if lum is None or not col.startswith("#") or min(contraste(col, (lum[0],) * 3), contraste(col, (lum[1],) * 3)) < minimo:
                c["respaldo"] = True
                n["respaldos"] += 1
                arr.append(f"{quien}: «{nom[:40]}» no llega a {minimo}:1 sobre su fondo: lleva cartela")
        if c.get("respaldo"):
            c["respaldoAlfa"] = PLACA[3]
        if c.get("respaldo") and c.get("alinea", "centro") == "centro":
            w, _, _ = medir_texto(c)
            c["w"] = min(c.get("w", 400), math.ceil(w * 1.02) + 36 + 12)       # la cartela se ciñe a su texto (2 % y 12 px de holgura)
        bx = caja_capa_texto(c)
        if c.get("mueve") or c.get("hijos"):
            puestos.append((nom, bx, v, c, "texto"))
            continue
        if c.get("respaldo"):
            d = _iguala(bx, v, [(q[1], q[2]) for q in puestos if q[4] in ("texto", "etiqueta")])
            if d:
                c["x"] = c.get("x", 960) + d
                bx = mueve(bx, d, 0)
                n["igualados"] += 1
                arr.append(f"{quien}: «{nom[:40]}» se corre {d:+d} px: un borde quedaba casi en la línea de otro texto")
        con = choque(bx, v, propio=c)
        if con is not None:
            mejor = None
            for r in range(1, 36):
                d = r * MOD
                for k in range(-r, r + 1):
                    for dx, dy in ((k * MOD, -d), (k * MOD, d), (-d, k * MOD), (d, k * MOD)):
                        if choque(mueve(bx, dx, dy), v, propio=c) is None:
                            costo = math.hypot(dx * 1.3, dy)
                            if mejor is None or costo < mejor[0]:
                                mejor = (costo, dx, dy)
                if mejor:
                    break
            if mejor is None:
                err.append(f"{quien}: «{nom[:44]}» no tiene sitio libre (choca con {con}, {v[0]:.1f}–{v[1]:.1f} s): sobra un cartel o hay que escalonarlos")
            else:
                c["x"], c["y"] = c.get("x", 960) + mejor[1], c.get("y", 540) + mejor[2]
                bx = mueve(bx, mejor[1], mejor[2])
                n["movidos"] += 1
                arr.append(f"{quien}: «{nom[:40]}» se corre ({mejor[1]:+d}, {mejor[2]:+d}) px: chocaba con {con}")
        puestos.append((nom, bx, v, c, "texto"))
    # 5 · presupuesto de carteles y un solo acento
    ev = sorted(puestos, key=lambda p: p[2][0])
    for i, (nom, bx, v, c, clase) in enumerate(ev):
        vivos_ = [p for p in ev[:i] if p[2][1] > v[0] + 0.4 and not any(ap.get("_presupuesto") for ap in p[3].get("apaga", []))]
        datos = [p for p in vivos_ if not (p[4] == "texto" and p[1][1] < ZONAS["titulo"][1] and p[3].get("size") == TIPO_VENTANA[1]) and not (p[4] == "texto" and p[3].get("size") == TIPO_VENTANA[3])]
        while len(datos) >= TEXTOS_VENTANA:
            viejo = datos.pop(0)
            viejo[3].setdefault("apaga", []).append({"en": round(v[0], 2), "nivel": 0.3, "dura": 0.5, "_presupuesto": True})
            n["apagados"] += 1
            arr.append(f"{quien}: al entrar «{nom[:30]}» se apaga «{viejo[0][:30]}» (más de {TEXTOS_VENTANA} carteles a la vez)")
        col = c.get("color", "papel") if clase == "texto" else "papel"
        if clase == "texto" and col not in ACENTOS_NEUTROS:
            for p in vivos_:
                c2 = p[3]
                if p[4] == "texto" and c2.get("color", "papel") not in ACENTOS_NEUTROS and c2.get("color") != col and not any(ap.get("_acento") for ap in c2.get("apaga", [])):
                    c2.setdefault("apaga", []).append({"en": round(v[0], 2), "nivel": 0.3, "dura": 0.5, "_acento": True})
                    n["apagados"] += 1
                    arr.append(f"{quien}: al entrar el acento de «{nom[:30]}» se apaga el de «{p[0][:30]}» (un acento por cuadro)")
    for c in capas:
        for ap in c.get("apaga", []):
            ap.pop("_presupuesto", None)
            ap.pop("_acento", None)
    # 6 · figura y fondo: con carteles encima, el escenario baja contraste y saturación
    if puestos:
        for c in capas:
            if c.get("id") == "fondo" and c.get("tipo") == "imagen" and "ajuste" not in c:
                c["ajuste"] = {"brillo": 1.0, "contraste": 0.92, "saturacion": 0.85, "tono": 0, "sepia": 0}
    # 7 · contraste de cada cartel (la cartela, en el peor caso: sobre blanco)
    for nom, bx, v, c, clase in puestos:
        if clase != "texto" or not c.get("respaldo"):
            continue
        col = color_de(c.get("color", "tinta"))
        if not col.startswith("#"):
            continue
        # dentro de una ventana del corcho la pantalla llega al 83 % (medido, §25.4): se mide con ese brillo; la letra chica en ocre
        # que no llega pasa al ocre de letra chica
        br = VENTANA_PANTALLA if en_ventana else 1.0
        minimo = CONTRASTE["grande"] if c.get("size", 40) >= TIPO_VENTANA[1] else CONTRASTE["chico"]
        k = contraste_cartela(col, br)
        if k < minimo and c.get("color") == "ocre" and contraste_cartela(OCRE_CHICO, br) >= minimo:
            c["color"] = col = OCRE_CHICO
            arr.append(f"{quien}: «{nom[:40]}» pasa al ocre de letra chica ({OCRE_CHICO}): el ocre quedaba en {k:.2f}:1 con la ventana al {round(br * 100)} %")
            k = contraste_cartela(col, br)
        if k < minimo:
            err.append(f"{quien}: «{nom[:40]}» ({col}) tiene {k:.2f}:1 sobre su cartela; mínimo {minimo}:1")
        # apagado, se sigue leyendo (§24.5): el énfasis vuelve a papel; lo demás, con la curva suave
        nv = min((ap["nivel"] for ap in c.get("apaga", [])), default=1.0)
        if nv < 1:
            ka = contraste_apagado("papel" if c.get("enfasis") else col, nv, brillo=br)
            if ka < minimo:
                err.append(f"{quien}: «{nom[:40]}» apagado a {nv} queda en {ka:.2f}:1 sobre su cartela; mínimo {minimo}:1")
    return err, arr, n


# ───────── presupuesto de atención en el corcho ─────────
def encendidas(ids, en_de, presupuesto=PRESUPUESTO):
    """De las piezas que pide un plano, las `presupuesto` más recientes (las demás se atenúan)."""
    orden = sorted(dict.fromkeys(ids), key=en_de, reverse=True)
    return set(orden[:presupuesto])
