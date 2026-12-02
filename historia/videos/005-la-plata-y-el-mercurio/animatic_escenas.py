# Las escenas del A4 (lo ejecuta animatic_construir.py; usa Esc, EP, V, rec, dentro, adentro…). Texto en pantalla: el del A3
# (ya cotejado) y el de «Piezas y anclas» de guion-v4.md. Cada pieza lleva su ancla: texto EXACTO de la voz.
SOLO = [a.split("=")[1] for a in sys.argv if a.startswith("--solo=")]

# ══════════ s00 · Huancavelica, 1758: se abre el expediente ══════════
S = Esc("s00", "gancho: Huancavelica, 1758; se abre el expediente", 3,
        "de «llega un gobierno nuevo» a «el que llegó a limpiar es el acusado, y se abre un expediente para saber qué le pasó a cada uno»",
        "yuxtaposición: 30 000 pesos del interino junto a los 200 del trabajador libre; y el que llegó a limpiar, con el sello ACUSADO. La línea de tiempo se traza sola, sin voz, bajo la pregunta")
preg, mar, inte = S.A("Si los que debían"), S.A("Ulloa era marino"), S.A("mandaba un gobernador interino")
gan, lib, abre = S.A("más de treinta mil pesos"), S.A("Con este caso"), S.A("aquí se abre un expediente")
S.ventana("V_HUANCA", 1758, 460, "HUANCAVELICA · 1758", EP.lugar("s00", 0), ya=True, hasta=preg - 0.3, rot="HUANCAVELICA · 1758")
adentro("V_HUANCA")
S.oculto.append([0, preg])                       # la cinta todavía no existe: se traza con la pregunta
S.tiende = round(preg + 0.5, 2)
S.hito("h-ulloa-llega-1758", "mil setecientos cincuenta y ocho", barra=1.8)
S.plano(preg + 1.2, ["V_HUANCA"], emax=0.85, dura=2.2, peso="solemne", motivo="la pregunta queda sola y debajo se traza la línea de tiempo: se abre para verla")
S.encima += [dict(c, respaldo=True) for c in EP.fijas("s00") if c["tipo"] != "velo"]
S.entra("V_HUANCA", mar - 0.4, inte - 0.1, rot="HUANCAVELICA · 1758")
S.ventana("V_CUENTAS", 1755, 520, "LAS CUENTAS DEL INTERINO", EP.lugar("s00", 1), "mandaba un gobernador interino", lib - 0.5, rot="1755-1758 · EL INTERINO")
S.hito("h-vega-1755", "mandaba un gobernador interino", barra=1.2)
# mascota 1 (escalón 1): el cuervo baja al pie de la columna de los 30 000, mira a cámara y se lleva UNA moneda
cx, cy = dentro("V_CUENTAS", 1560, 800)
S.mascota(1, 1, "el cuervo baja al pie de la barra de «más de 30 000 pesos», ladea la cabeza y se lleva una moneda", "cuervo", [
    {"en": gan + 1.3, "x": cx + 70, "y": cy - 150, "pose": "vuela", "alto": 56}, {"en": gan + 1.35, "dura": 0.6, "x": cx, "y": cy, "pose": "vuela"},
    {"en": gan + 1.95, "x": cx, "y": cy, "pose": "ladeado"}, {"en": gan + 2.7, "x": cx, "y": cy, "pose": "picotea-moneda"},
    {"en": gan + 3.3, "dura": 0.9, "x": cx + 170, "y": cy - 190, "pose": "vuela-moneda"}], alto=56, z=40, sale=gan + 4.2)
S.sfx += [{"en": round(gan + 2.8, 2), "nombre": "tic", "volumen": 0.3}, {"en": round(gan + 3.3, 2), "nombre": "monedas", "volumen": 0.2, "dura": 0.6}]
# el libro y su autor, en la franja de abajo
S.pz("QUIROZ", "foto", 1760, 330, YP + 20, 190, "Alfonso Quiroz", src=QUIROZ, origen=1024, pie="QUIROZ", rot=1.5)
S.pz("LIBRO", "ficha", 1760, 330, 900, 400, "Historia de la corrupción en el Perú", titulo="«HISTORIA DE LA CORRUPCIÓN EN EL PERÚ»", texto="ALFONSO W. QUIROZ · HISTORIADOR · 2013", sub="EL CAPÍTULO 1 EMPIEZA EN HUANCAVELICA · P. 59", tam=26, rot=-1)
# se abre el expediente: cada uno sobre su año
S.pz("PREG", "ficha", 1758, -170, 950, 330, "Para responder esa pregunta", titulo="¿QUIÉN PODÍA PARARLO?", sub="LA PREGUNTA DEL EXPEDIENTE · Q, P. 72", tam=30, filete="#b3261e", rot=-1.5)
S.pz("ULLOA", "foto", 1758, 60, YP, 210, "aquí se abre un expediente", desfase=0.3, src=RT + "medallon-ulloa.png", pie="ULLOA", bando="denuncio", rot=-1.5,
     sello={"texto": "ACUSADO", "tono": "rojo", "en": round(abre + 1.3, 2)}, motivo="el sello cae después: «en menos de seis años, el acusado es él» ya se dijo")
S.pz("VEGA", "foto", 1755, 60, YP, 200, "aquí se abre un expediente", desfase=0.45, src=RT + "medallon-silueta-vega.png", pie="VEGA", bando="investigado", segun="SEGÚN ULLOA", rot=2,
     motivo="el interino ya fue nombrado; se clava cuando se abre el expediente")
S.sfx.append({"en": round(abre + 1.3, 2), "nombre": "sello", "volumen": 0.4})
S.fl("ULLOA", "VEGA", "denuncia", "LO DENUNCIA", "qué hizo", curva=0.06, lado=1)
S.pz("ACTA_VEGA", "ficha", 1755, -270, 900, 330, "qué hizo", desfase=0.4, titulo="ACTA · PABLO DE LA VEGA Y BÁRCENA", texto=["QUÉ HIZO: —", "A QUIÉN PERJUDICÓ: —", "QUÉ LE PASÓ: —"], sub="GOBERNADOR INTERINO · 1755-1758", tam=26, rot=-1)
# mascota 2 (escalón 1): el gato asoma detrás del acta vacía de Vega
ca = caja(EP.piezas["ACTA_VEGA"][1])
gx, top, tq = ca[0] + 40, ca[1] - ca[3] / 2, S.A("qué le pasó")
S.mascota(2, 1, "el gato asoma detrás del acta vacía de Vega y la mira de reojo", "gato", [{"en": tq, "x": gx, "y": top + 150, "pose": "asomado", "alto": 150},
                                                                                       {"en": tq + 0.05, "dura": 0.7, "x": gx, "y": top + 44, "pose": "asomado"}], alto=150, z=18, detras=True)
S.plano(S.fin - 3.2, ["VEGA", "ULLOA", "PREG", "ACTA_VEGA", "V_HUANCA", "QUIROZ"], emax=0.9, dura=2.0, peso="solemne", motivo="cierra la escena: el expediente recién abierto, con su tramo del riel a la vista")
S.rotulos = EP.rotulos("s00")
S.cierra()


def L(nombre, w=2640, nivel=0.9):
    """Una locación nueva (planos_v4 §3.1) como fondo de ventana, ancha para el paneo."""
    return fondo_img(rec(LOC + nombre), w=w, z=-0.25, nivel=nivel)


def Tx(texto, x, y, t, size=40, **kw):
    return capa_txt(texto, x, y, t, size, **kw)


def Im(src, x, y, w, t, **kw):
    return capa_img(src, x, y, w, t, **kw)


def con_fondo(capas, src):
    """Un lugar del A3 que era una mesa, con una locación nueva de fondo."""
    return [L(src)] + [c for c in capas if c.get("id") != "fondo"]


def silueta(S, pid, quien, ano, dx, y, ancla, pie, bando=None, w=190, **kw):
    return S.pz(pid, "foto", ano, dx, y, w, ancla, src=RT + f"medallon-silueta-{quien}.png", pie=pie, bando=bando, **kw)


# ══════════ s01 · el informe secreto ══════════
S = Esc("s01", "el informe secreto", 1, "de «la colonia era un orden» a «dos marinos del rey escribieron que el abuso empezaba en los que debían corregirlo»")
f3 = S.F("Pero llevaban además una orden aparte")
S.plano(0.6, ["ULLOA"], emax=1.3, motivo="«no era la primera vez que Ulloa…»: a su foto, antes de retroceder por el riel")
S.hito("h-mision-1735", "En mil setecientos treinta y cinco")
S.ventana("V_QUITO", 1735, 420, "QUITO · 1735", EP.lugar("s01", 0), "el rey lo mandó a Quito", f3 + 0.3, rot="1735 · QUITO")
S.pz("JJ", "foto", 1735, -60, YP, 200, "Jorge Juan", src=RT + "medallon-jorge-juan.png", pie="JORGE JUAN", bando="denuncio", rot=-2)
S.pz("EDADES", "tira", 1735, -60, 860, 300, "otro joven marino", texto="ULLOA, 19 AÑOS · JUAN, 22", sub="Q, PP. 63-64 Y N. 7", tam=26)
# sin voz (respiro): la barra del viaje y la partida de regreso
S.hito("h-viaje-1736", en=f3 + 1.9, barra=2.6, etiqueta=False)
S.hito("h-papeles-1744", en=f3 + 3.6)
S.pz("BARCO44", "recorte", 1744, 60, YP + 60, 300, "Pero llevaban además una orden aparte", en=f3 + 3.9, src=rec(BARCO + "fragata-de-popa.png", RC + "pluma-tintero.png"), desde=[260, 0],
     motivo="sin voz: el viaje de 1736 a 1744 se recorre en el respiro que sigue a la frase (guion-v4, ESC 1, Aire); el barco no lleva bandera")
S.hito("h-discurso-1749", "En mil setecientos cuarenta y nueve")
S.ventana("V_DISCURSO", 1749, -420, "EL INFORME SECRETO · 1749", EP.lugar("s01", 1), "un informe secreto", S.A("Antes de volver a Huancavelica") - 0.2, rot="1749 · EL INFORME SECRETO")
S.pz("COAUTORES", "tira", 1749, 250, YP + 30, 300, "Antes de volver a Huancavelica", texto="ULLOA Y JUAN · COAUTORES, 1749", sub="Q, P. 60; P. 72", tam=28)
tc = S.F("Antes de volver a Huancavelica")
S.hito("h-corruptela-1729", en=tc + 0.8)
S.pz("CORRUPTELA", "ficha", 1729, 300, YP + 40, 430, "Antes de volver a Huancavelica", en=tc + 1.2, titulo="CORRUPTELA", texto=["«MALA COSTUMBRE, O ABUSO, INTRODUCIDO CONTRA LA LEY»"],
     sub="DICCIONARIO DE AUTORIDADES, 1729 · Q, P. 76, N. 39", tam=28, filete="#b3261e", rot=1.5, motivo="sin voz: entra en el respiro que sigue a la frase (linea.json, h-corruptela-1729)")
# mascota 3 (escalón 1): el gato se come el pescado a escondidas; queda satisfecho
gx, gy = EP.x(1729) + 700, YP + 250
S.mascota(3, 1, "el gato se come el pescado a escondidas junto a «corruptela» y queda satisfecho", "gato", [
    {"en": tc + 2.6, "x": gx + 260, "y": gy, "pose": "pescado-escondido", "alto": 250, "opacidad": 0}, {"en": tc + 2.65, "dura": 0.6, "x": gx, "y": gy, "pose": "pescado-escondido", "opacidad": 1},
    {"en": tc + 4.0, "x": gx, "y": gy, "pose": "comiendo"}, {"en": tc + 6.0, "x": gx, "y": gy, "pose": "satisfecho"}], alto=250, z=34)
S.rotulos = EP.rotulos("s01")
S.cierra()

# ══════════ s02 · cargos en venta; la palabra del episodio ══════════
S = Esc("s02", "cargos en venta", 3, "de «el rey nombraba a sus funcionarios» a «el rey les vendía el cargo para pagar sus guerras»")
can, abo, pre, ent = S.A("Se llegó a vender"), S.A("Esa práctica se abolió"), S.A("Para lo que el virrey ganaba"), S.A("Entonces, el rey vendía")
S.hito("h-venta-1633", "desde mil seiscientos treinta y tres", barra=7.0)
S.ventana("V_REMATE", 1633, 430, "SE VENDEN CARGOS · DESDE 1633", [c for c in EP.lugar("s02", 0) if c["tipo"] != "regla"], "desde mil seiscientos treinta y tres", can - 0.3, rot="DESDE 1633")
S.pz("LLAVE", "recorte", 1633, -60, YP + 40, 250, tras="h-venta-1633", desfase=0.5, src=RC + "llave-caja-real.png", z=120, rot=-8, cam=False)
S.hito("h-oidor-1687", "hasta el de juez")
S.hito("h-canete-1690", "el conde de Cañete", barra=1.0)
S.ventana("V_CANETE", 1690, 430, "EL CARGO DE VIRREY, EN VENTA", EP.lugar("s02", 1), "hasta el cargo de virrey", abo - 0.3, rot="DÉCADA DE 1690")
# mascota 4 (escalón 1): el cuervo se posa junto al comprador que no llegó y se lleva la etiqueta del precio
mur = S.F("Murió antes de llegar a Lima")
cx, cy = dentro("V_CANETE", 760, 640)
S.mascota(4, 1, "en la pausa de «murió antes de llegar a Lima», el cuervo se posa junto al cargo vacante y se lleva la etiqueta del precio", "cuervo", [
    {"en": mur + 0.2, "x": cx + 120, "y": cy - 150, "pose": "vuela", "alto": 60}, {"en": mur + 0.25, "dura": 0.6, "x": cx, "y": cy, "pose": "vuela"},
    {"en": mur + 0.85, "x": cx, "y": cy, "pose": "etiqueta"}, {"en": mur + 2.2, "dura": 0.8, "x": cx - 150, "y": cy - 170, "pose": "vuela"}], alto=60, z=40, sale=mur + 3.0)
S.hito("h-carta-1660", "una carta anónima de mil seiscientos sesenta")
S.hito("h-abolida-1812", "mil ochocientos doce")
S.pz("ABOLIDA", "tira", 1812, 60, YP, 300, "mil ochocientos doce", desfase=0.3, texto="CASI DOS SIGLOS DE CARGOS EN VENTA: 1633-1812", sub="Q, PP. 70-72", tam=30)
S.encima += EP.fijas("s02")
S.pz("CORONA", "ficha", 1812, -420, 870, 380, "el rey vendía los cargos", titulo="LA CORONA", texto="VENDE LOS CARGOS PARA PAGAR SUS GUERRAS EN EUROPA", sub="Q, P. 70", tam=28, rot=-1)
S.pz("PISO1", "ficha", 1812, 120, 880, 420, "venía a sacar de él", titulo="EL QUE PAGÓ POR EL CARGO VIENE A RECUPERARLO", texto="EL «PREMIO» DEL VIRREY: LO QUE GANA ILEGALMENTE DESDE SU PUESTO", sub="Q, P. 122", tam=26, filete="#b3261e", rot=1)
S.fl("CORONA", "PISO1", "cargo", "CARGO VENAL", "venía a sacar de él", desfase=0.4)
S.rotulos = EP.rotulos("s02")
S.cierra()

# ══════════ s03 · el virrey que llegó endeudado ══════════
S = Esc("s03", "el virrey que llegó endeudado", 3, "de «el virrey representa al rey» a «el virrey viene a recuperar lo suyo»")
aso, bar, den, mad, sep = S.A("Se asoció con comerciantes"), S.A("en barcos franceses"), S.A("Lo denunciaron comerciantes rivales"), S.A("En Madrid"), S.A("Castelldosrius fue separado")
cuarta, fcuarta = S.A("se quedó con la cuarta parte"), S.F("se quedó con la cuarta parte")
S.hito("h-castelldosrius-1707", "En mil setecientos siete", barra=1.2)
S.ventana("V_LIMA", 1707, 460, "LIMA · 1707", EP.lugar("s03", 0), "llegó a Lima", aso - 0.3, rot="1707 · LIMA")
S.hito("h-recompensa-1702", "como recompensa")
S.pz("CASTELL", "foto", 1707, -40, YP, 210, "el virrey marqués de Castelldosrius", src=SIL["virrey"], pie="CASTELLDOSRIUS", bando="investigado", rot=-1.5)
S.pz("SOCIOS", "ficha", 1707, -520, YP + 10, 360, "Se asoció con comerciantes", titulo="SUS SOCIOS", texto="COMERCIANTES DE ALTO RANGO, NACIDOS EN ESPAÑA", sub="Q, P. 94", tam=27, bando="investigado", rot=1)
S.mod("CASTELL", "Se asoció con comerciantes", desfase=0.45, utileria={"en": None, "piezas": [{"cual": "puro", "x": 0.86, "y": 0.72, "ancho": 0.13, "rot": 62}]})
S.pz("PURO2", "recorte", 1707, -330, YP + 120, 60, tras="SOCIOS", desfase=0.4, src=EXP + "utileria/puro.png", rot=50, z=60, cam=False)
S.pz("CONTRABANDO", "tira", 1707, -330, 900, 600, "mercancía de contrabando", texto=["CONTRABANDO = CONTRAVENIR UN BANDO O DECRETO", "PROHIBIDO: EL TRATO CON EXTRANJEROS"], sub="Q, P. 93 Y N. 79", tam=28, filete="#b3261e")
# la costa de Pisco: llegan tres barcos franceses, uno por uno, y baja una lancha con fardos (4 s sin voz)
pis = [L("costa-pisco.jpg"),
       Im(BARCO + "fragata-francesa-costado.png", 1500, 470, 430, bar + 0.9, entra="der", dura=1.6, peso="pesado", z=-0.1, flota={"amp": 4, "vel": 0.3, "giro": 0.6}),
       Im(BARCO + "fragata-francesa-tres-cuartos.png", 1010, 440, 330, bar + 2.3, entra="der", dura=1.6, peso="pesado", z=-0.15, flota={"amp": 3, "vel": 0.27, "giro": 0.5}),
       Im(BARCO + "navio-frances.png", 520, 520, 520, bar + 3.6, entra="der", dura=1.8, peso="pesado", z=0.05, flota={"amp": 5, "vel": 0.22, "giro": 0.5}),
       Im(BARCO + "lancha-fardos.png", 1180, 820, 330, bar + 4.6, entra="der", dura=1.2, peso="natural", z=0.25, mueve=[{"en": round(bar + 4.6, 2), "dura": 3.0, "x": 900, "peso": "natural"}]),
       Im(rec(ESCN + "carga/fardo-rayado.png", RC + "saco-guano.png"), 620, 900, 170, bar + 5.6, piso=True, z=0.3), Im(rec(ESCN + "carga/tonel.png", RC + "saco-guano.png"), 800, 915, 130, bar + 5.9, piso=True, z=0.3),
       Im(rec(ESCN + "carga/cajon.png", RC + "saco-guano.png"), 470, 930, 150, bar + 6.2, piso=True, z=0.32),
       Tx("3 BARCOS FRANCESES · PISCO", 960, 120, bar + 1.2, 44), Tx("PABELLÓN MERCANTE FRANCÉS · Q, P. 94", 960, 185, bar + 1.6, 24, fuente="mono", color="ocre"),
       Tx("UNOS 3 MILLONES DE PESOS EN MERCANCÍA", 560, 760, S.A("unos tres millones de pesos"), 36, w=900), Tx("25 %: LA CUARTA PARTE, PARA EL VIRREY", 1320, 980, cuarta, 40, color="#f3d58a", w=900)]
S.ventana("V_PISCO", 1707, 1180, "LA COSTA DE PISCO", pis, "en barcos franceses", den - 0.3, empuje=(1040, 560, 1.07), rot="1707-1710 · PISCO")
S.sorp.append({"en": round(fcuarta + 0.35, 2), "dura": 1.3})   # mascota 5 (escalón 2): la sorpresa del gato sobre ocre
S.sfx += [{"en": round(fcuarta + 0.35, 2), "nombre": "golpe", "volumen": 0.6}]
MASCOTAS.append((5, "s03", 2, "la sorpresa del gato sobre ocre, 1,3 s, después de «el virrey se quedó con la cuarta parte»"))
S.mod("CASTELL", "se quedó con la cuarta parte", exagera={"en": None, "nivel": 3, "lentes": 2})
S.mod("CASTELL", "se quedó con la cuarta parte", desfase=0.4, utileria={"en": None, "piezas": [{"cual": "puro", "x": 0.86, "y": 0.72, "ancho": 0.13, "rot": 62, "en": -1}, {"cual": "gorra", "x": 0.5, "y": 0.085, "ancho": 0.6, "rot": -6},
                                                                                              {"cual": "fajo-billetes", "x": 1.02, "y": 0.66, "ancho": 0.32, "rot": 12}]})
S.fl("SOCIOS", "CASTELL", "dinero", "25 % DE UNOS 3 MILLONES", "se quedó con la cuarta parte", desfase=0.3, lado=-1)
silueta(S, "ESPINOSA", "espinosa", 1709, 120, YP, "Lo denunciaron comerciantes rivales", "ESPINOSA", "denuncio", segun="FACCIÓN RIVAL", rot=2)
S.fl("ESPINOSA", "CASTELL", "denuncia", "LO DENUNCIA", "Lo denunciaron", desfase=0.5, curva=-0.12)
S.ventana("V_MADRID", 1709, 620, "MADRID · EL CONSEJO DE INDIAS", con_fondo(EP.lugar("s03", 2), "sala-consejo-indias.jpg"), "En Madrid", sep - 0.3, y=YV + 20, rot="1710 · MADRID")
silueta(S, "FISCAL", "fiscal-rios", 1709, 380, YP - 10, "el fiscal del caso", "DE LOS RÍOS, FISCAL", "denuncio", rot=-2)
S.hito("h-separado-1709", "fue separado del cargo")
S.mod("CASTELL", "fue separado del cargo", desfase=0.4, sello={"texto": "SEPARADO DEL CARGO", "tono": "gris", "en": None})
fsep = S.F("Castelldosrius fue separado")
S.plano(sep + 0.4, ["CASTELL", "ESPINOSA", "SOCIOS"], emax=1.1, motivo="«fue separado del cargo»: vuelve a él; cae el sello")
S.acta(fsep + 0.9, "investigado", "EP. 1 · LA PLATA Y EL MERCURIO", SIL["virrey"], [("NOMBRE", "MARQUÉS DE CASTELLDOSRIUS"), ("CARGO Y AÑOS", "VIRREY DEL PERÚ · 1707-1710"),
       ("QUÉ HIZO", "SE ASOCIÓ CON CONTRABANDISTAS Y SE QUEDÓ CON EL 25 %"), ("QUÉ LE PASÓ", "SEPARADO DEL CARGO; MURIÓ EN LIMA EN 1710"), ("FUENTE", "QUIROZ, PP. 94-95")], sello=("SEPARADO DEL CARGO", "gris"))
S.encima += EP.fijas("s03")
S.rotulos = EP.rotulos("s03")
S.cierra()

# ══════════ s04 · lo que se sacaba desde abajo ══════════
S = Esc("s04", "lo que se sacaba desde abajo", 3, "de «el cargo cuesta» a «el cargo se recupera exprimiendo a los indios, y al final se compra al juez»",
        "cada concepto llega con su imagen; al «Entonces», los tres pasos quedan juntos en el extremo izquierdo del riel")
rep, que, mit, gua, res_ = S.A("Además estaba el reparto"), S.A("Las quejas contra ese cargo"), S.A("Y estaba la mita"), S.A("Unos años antes"), S.A("Al terminar su mandato")
S.pz("CORREG", "ficha", 1575, 0, YP, 400, "el corregidor", titulo="LOS CORREGIDORES", texto="LA AUTORIDAD DEL REY EN UNA PROVINCIA", sub="CARGO VENAL DESDE 1678 · Q, P. 70", tam=28, bando="investigado", segun="SEGÚN ULLOA Y JUAN", rot=-1.5)
S.ventana("V_PUEBLO", 1575, 640, "EL TRIBUTO Y LA DOBLE CUENTA", [c for c in EP.lugar("s04", 0) if "obj-mulas" not in c.get("src", "") and "obj-reparto" not in c.get("src", "")], "Él cobraba el tributo", rep - 0.2, rot="LO QUE SE SACABA DESDE ABAJO")
S.pz("CACIQUES", "ficha", 1575, -480, 900, 340, "caciques y curas", titulo="CACIQUES Y CURAS", texto="CÓMPLICES DE LA DOBLE CUENTA", sub="Q, P. 68", tam=27, bando="investigado", rot=1.5)
S.fl("CACIQUES", "CORREG", "favor", "COMPLICIDAD", "caciques y curas", desfase=0.5)
# collage del reparto (4 s sin voz): tres lugares pasan en paralaje y la recua deja su carga en cada uno
E_R = ESCN + "reparto/"
col = [{**fondo_img(rec(LOC + "pueblo-puna.jpg"), w=2300, z=-0.3), "x": 1000}, {**fondo_img(rec(LOC + "tambo.jpg"), w=2300, z=-0.3), "x": 3250, "id": "f2"}, {**fondo_img(rec(LOC + "obraje.jpg"), w=2300, z=-0.3), "x": 5500, "id": "f3"}]
for i, (mula, carga) in enumerate([("mula-telas", "fardo-rayado"), ("mula-cajones", "cajon"), ("mula-sacos", "tonel")]):
    col += [Im(E_R + mula + ".png", 700 + 2250 * i, 720, 520, rep + 0.5, entra="corte", piso=True, z=0.28, sombra=False), Im(rec(ESCN + f"carga/{carga}.png", RC + "saco-guano.png"), 1230 + 2250 * i, 850, 230, rep + 0.5, entra="corte", piso=True, z=0.4, sombra=False)]
col += [Tx("REPARTO = VENTA FORZADA DE MERCANCÍAS Y MULAS", 960, 120, rep + 0.9, 40, fija=True), Tx("«A PRECIOS EXORBITANTES» · Q, P. 68", 960, 990, S.A("a precios exorbitantes"), 38, color="#f3d58a", fija=True)]
S.ventana("V_REPARTO", 1575, 1340, "EL REPARTO", col, "Además estaba el reparto", que - 0.3, rot="EL REPARTO")
EP.piezas["V_REPARTO"][1]["mesa"]["camara"] = [{"en": round(rep + 0.6, 2), "dura": 1.6, "x": 1040, "y": 548, "escala": 1.05, "peso": "natural"}, {"en": round(S.F("a precios exorbitantes") + 0.2, 2), "dura": 3.6, "x": 5450, "y": 548, "escala": 1.05, "peso": "solemne"}]
S.hito("h-corregidor-1560", "en la década de mil quinientos sesenta", barra=1.0)
S.hilo("h-corregidor-1560", "CORREG")
S.plano(S.A("en la década de mil quinientos sesenta") + 0.2, ["CORREG", "CACIQUES"], emax=1.0, motivo="«desde que se creó, en la década de 1560»: el extremo izquierdo del riel")
S.ventana("V_MINA", 1622, 300, "LA MITA · HUANCAVELICA", EP.lugar("s04", 1), "Y estaba la mita", gua - 0.2, rot="1622 · LA MITA")
S.hito("h-aponte-1622", "Ya en mil seiscientos veintidós")
silueta(S, "APONTE", "aponte", 1622, -110, YP, "se denunciaba", "APONTE · MEMORIAL AL REY", "denuncio", w=180, rot=2)
S.hito("h-guaman-poma-1615", "el cronista indígena Guamán Poma")
S.pz("GUAMAN", "ficha", 1615, -230, YP + 10, 400, "Guamán Poma", titulo="GUAMÁN POMA DE AYALA", texto=["CRONISTA INDÍGENA · DIBUJÓ LOS ABUSOS", "PARA QUIROZ, EL PRIMER TRATADO CONTRA LA CORRUPCIÓN"], sub="Q, P. 77", tam=27, bando="denuncio", rot=-1.5)
S.pz("RESIDENCIA", "tira", 1575, -160, 1080, 560, "un juicio de residencia", texto="JUICIO DE RESIDENCIA = REVISIÓN AL TERMINAR EL MANDATO", sub="Q, P. 68", tam=27)
S.pz("JUECES", "ficha", 1575, -500, YP + 20, 340, "sobornaban al juez", titulo="JUECES DE RESIDENCIA", texto="SOBORNADOS PARA EVITAR EL CASTIGO", sub="Q, P. 68", tam=27, bando="investigado", segun="SEGÚN ULLOA Y JUAN", rot=-1)
S.fl("CORREG", "JUECES", "dinero", "SOBORNO AL JUEZ", "sobornaban al juez", desfase=0.5, lado=-1)
S.pz("CICLO", "tira", 1575, 40, 880, 430, "pagar por el cargo", texto=["1 · PAGAR POR EL CARGO", "2 · RECUPERARLO DESDE ABAJO", "3 · COMPRAR AL JUEZ"], sub="EL CICLO · SÍNTESIS NUESTRA", tam=30, filete="#b3261e")
S.rotulos = EP.rotulos("s04")
S.cierra()

# ══════════ s05 · la mina del rey: para qué sirve el mercurio, qué es la piña, qué es quintar y dónde entra el fraude ══════════
S = Esc("s05", "la mina del rey", 4, "de «la mina da plata al rey» a «el mercurio del rey hacía plata que no pasaba por el rey»",
        "la secuencia propia del episodio: seis fotos bajo 1758, una por paso; al «ahí entraba el fraude» se ven todas juntas, como esquema, y el fraude se cuelga al lado")
A = S.A
MIN = ESCN + "mineria/"
X0, Y2, Y3, PASO = 1756.4, 1340, 1810, 720
mon, ade, para, mol, mez, pega = A("un monopolio de la Corona"), A("les adelantaba dinero"), A("Y para qué servía"), A("el mineral se molía"), A("se mezclaba con mercurio"), A("se pega a la plata")
S.ventana("V_BOCA", X0, 0, "LA MINA DEL REY", [L("bocamina-santa-barbara.jpg"), Tx("LA MINA DEL REY · HUANCAVELICA", 960, 130, A("en su propia mina"), 44)], "también al rey", A("El mercurio era un monopolio") - 0.2, y=Y2, rot="1758 · LA MINA DEL REY")
S.hito("h-monopolio-1758", "un monopolio de la Corona")
S.ventana("V_ALMACEN", X0, PASO, "EL ALMACÉN REAL DE AZOGUE", [L("almacen-azogue.jpg"), Tx("MONOPOLIO REAL: SOLO EL REY COMPRA Y REPARTE EL MERCURIO", 960, 120, mon, 38, w=1700),
          Im(rec(MIN + "quintales-azogue.png", RC + "frasco-azogue.png"), 520, 800, 420, mon + 0.8, piso=True, z=0.25), Im(RC + "bolsa-monedas.png", 1380, 800, 260, ade, piso=True, z=0.3),
          Tx(["ADELANTOS DEL TESORO", "A LOS MINEROS DE HUANCAVELICA"], 1380, 600, ade + 0.2, 34, w=800), Tx("Q, P. 59; P. 84", 1380, 690, ade + 0.5, 22, fuente="mono", color="ocre")],
          "El mercurio era un monopolio", para - 0.2, y=Y2, rot="1758 · MONOPOLIO DEL REY")
S.ventana("V_INGENIO", X0, 2 * PASO, "PASOS 1 Y 2 · MOLER Y MEZCLAR", [L("ingenio-amalgamacion.jpg"), Tx("¿PARA QUÉ SERVÍA EL MERCURIO?", 960, 130, para, 46, sale=mol - 0.2),
          Tx("1 · EL MINERAL SE MUELE", 520, 130, mol, 40, w=800), Tx("2 · SE MEZCLA CON MERCURIO", 1400, 130, mez, 40, w=800),
          Im(H1 + "obj-mercurio.png", 1380, 760, 300, mez + 0.1, piso=True, z=0.3), Tx("AMALGAMA = MERCURIO + PLATA", 960, 960, pega, 42, color="#f3d58a"),
          {"tipo": "particulas", "x": 960, "y": 840, "w": 1300, "h": 120, "n": 46, "vel": 34, "estela": 0.35, "color": "#dfe6ea", "en": round(pega + 0.4, 2), "semilla": 11}],
          "Y para qué servía ese mercurio", A("Esa pasta de plata y mercurio") - 0.2, y=Y2, rot="1758 · PARA QUÉ SERVÍA EL MERCURIO")
pano, cal, vap, recoge, pina, legal = A("se exprimía en un paño"), A("después se calentaba"), A("se iba en vapor"), A("una parte se recogía"), A("la piña"), A("Pero una piña todavía")
S.ventana("V_HORNO", X0, 3 * PASO, "PASOS 3 Y 4 · EXPRIMIR Y CALENTAR", [L("horno-desazogar.jpg"), Tx("3 · LA PASTA SE EXPRIME EN UN PAÑO", 560, 130, pano, 38, w=900, sale=pina - 0.3),
          Im(rec(MIN + "pella-en-pano.png", RC + "badana-azogue.png"), 520, 700, 360, pano + 0.1, z=0.3, sale=pina - 0.3), Tx("4 · SE CALIENTA BAJO UNA CAMPANA", 1400, 130, cal, 38, w=900, sale=pina - 0.3),
          Im(rec(MIN + "campana-barro.png", RC + "frasco-azogue.png"), 1380, 700, 380, cal + 0.1, piso=True, z=0.3, sale=pina - 0.1),
          Tx("EL MERCURIO SE VA EN VAPOR…", 1380, 960, vap, 34, w=800, sale=pina - 0.3), Tx("…Y UNA PARTE SE RECUPERA", 1380, 1020, recoge, 34, color="#f3d58a", w=800, sale=pina - 0.3),
          {"tipo": "particulas", "x": 1380, "y": 430, "w": 420, "h": 160, "n": 30, "vel": 22, "estela": 0.5, "color": "#dfe6ea", "en": round(vap, 2), "sale": round(pina - 0.3, 2), "semilla": 5},
          Im(RC + "plata-pina-cono.png", 960, 640, 440, pina, entra="crece", peso="solemne", dura=0.9, piso=True, z=0.35), Tx("PLATA PIÑA", 960, 150, pina + 0.3, 64, fuente="titulo"),
          Tx("MASA ESPONJOSA DE PLATA, EN FORMA DE CONO", 960, 960, pina + 0.9, 30, w=1200), Tx("¿PLATA LEGAL? TODAVÍA NO", 960, 1030, legal, 34, color="#f3a08c")],
          "Esa pasta de plata y mercurio", A("Había que llevarla") - 0.2, y=Y2, rot="1758 · QUÉ ES LA PIÑA")
fun, qui, cinco, diez, quintar, sello, ley, fra = A("la fundición oficial"), A("el quinto real"), A("cuando era la quinta parte"), A("ya se pagaba la décima"), A("se llamaba quintar"), A("salía con su sello"), A("La ley prohibía"), A("Ahí entraba el fraude")
caj5 = [{"tipo": "caja", "x": 520 + i * 96, "y": 560, "w": 88, "h": 54, "color": "#f3d58a" if i == 0 else "#8d8f92", "en": round(cinco + 0.05 * i, 2), "sale": round(sello - 0.2, 2)} for i in range(5)]
caj10 = [{"tipo": "caja", "x": 496 + i * 48, "y": 650, "w": 42, "h": 54, "color": "#f3d58a" if i == 0 else "#8d8f92", "en": round(diez + 0.04 * i, 2), "sale": round(sello - 0.2, 2)} for i in range(10)]
S.ventana("V_FUNDICION", X0, 0, "PASOS 5 Y 6 · FUNDIR, QUINTAR Y SELLAR", [L("casa-fundicion.jpg"), Tx("5 · LA FUNDICIÓN OFICIAL: LA PIÑA SE FUNDE EN BARRAS", 960, 110, fun, 36, w=1700),
          Im(RC + "barra-plata.png", 1420, 760, 420, fun + 0.6, piso=True, z=0.3, sale=sello - 0.2), Tx("QUINTO REAL = LA PARTE DEL REY", 700, 430, qui, 40, color="#f3d58a", w=900, sale=sello - 0.2), *caj5,
          Tx("ANTES: LA QUINTA PARTE", 1200, 560, cinco + 0.3, 28, w=600, sale=sello - 0.2), *caj10, Tx("EN EL PERÚ, DESDE 1736: LA DÉCIMA", 1290, 650, diez + 0.3, 28, w=700, sale=sello - 0.2),
          Tx("6 · QUINTAR = PAGAR AL REY EL QUINTO", 960, 200, quintar, 38, color="#f3d58a", w=1500),
          Im(rec(MIN + "barra-marcada.png", RC + "barra-plata.png"), 620, 700, 460, sello, entra="crece", dura=0.3, peso="tenso", piso=True, z=0.3), Im(rec(MIN + "punzon-martillo.png", RC + "sello-lacre.png"), 760, 520, 220, sello - 0.1, entra="arriba", dura=0.25, peso="tenso", z=0.4, sale=sello + 1.4),
          Im(RC + "plata-pina-cono.png", 1340, 690, 300, sello + 0.9, piso=True, z=0.3), Tx("CON SELLO: PUEDE VENDERSE", 620, 960, ley, 32, w=700), Tx("SIN SELLO: PROHIBIDO VENDERLA", 1340, 960, ley + 0.5, 32, color="#f3a08c", w=700, tacha=round(ley + 1.6, 2)),
          Tx("Q, P. 92; P. 129, N. 2", 960, 1035, ley + 0.9, 22, fuente="mono", color="ocre")],
          "Había que llevarla a la fundición oficial", fra - 0.2, y=Y3, rot="1758 · EL QUINTO REAL")
S.sfx.append({"en": round(sello, 2), "nombre": "golpe", "volumen": 0.5})
ESQ = ["V_BOCA", "V_ALMACEN", "V_INGENIO", "V_HORNO", "V_FUNDICION"]
S.plano(fra + 0.1, ESQ, emax=0.62, dura=1.3, peso="solemne", motivo="«ahí entraba el fraude»: todo lo anterior queda chico, como esquema de pasos")
S.pz("MINEROS", "ficha", X0, PASO + 30, Y3 - 60, 400, "los mineros de Huancavelica vendían mercurio", titulo="MINEROS DE AZOGUE", texto="VENDEN MERCURIO POR SU CUENTA, EN VEZ DE ENTREGARLO AL ALMACÉN DEL REY", sub="Q, P. 86", tam=27, bando="investigado", segun="SEGÚN ULLOA", rot=-1)
S.pz("PARTICULARES", "ficha", X0, PASO + 620, Y3 - 60, 300, "a particulares", titulo="PARTICULARES", texto="COMPRAN EL AZOGUE DESVIADO", tam=27, rot=1.5)
S.fl("MINEROS", "PARTICULARES", "flujo", "AZOGUE DESVIADO", "a particulares", desfase=0.5)
reg, noq, contra, lima, dos, deu, ent = A("se hacía plata piña que nadie registraba"), A("no pagaba el quinto"), A("para pagar la mercancía de contrabando"), A("los comerciantes de Lima"), A("Así el rey perdía dos veces"), A("las deudas de los mineros"), A("Entonces, el virrey cobraba")
S.hito("h-pina-fraude-1758", "se hacía plata piña que nadie registraba")
EP.hitos["h-monopolio-1758"]["sale"] = (S.k, round(reg, 2))
S.ventana("V_NOCHE", X0, PASO + 300, "A ESCONDIDAS, DE NOCHE", [L("refinacion-noche.jpg", nivel=1.0), *[Im(RC + "plata-pina-cono.png", 760 + 190 * i, 760 - 30 * (i % 2), 200, reg + 0.2 + 0.25 * i, piso=True, z=0.3) for i in range(3)],
          Tx("PLATA PIÑA QUE NADIE REGISTRA", 960, 130, reg, 44), Tx("SIN FUNDICIÓN · SIN QUINTO · SIN SELLO", 960, 985, noq, 38, color="#f3a08c"), Tx("SEGÚN QUIROZ · P. 84; P. 92", 960, 1045, noq + 0.4, 22, fuente="mono", color="ocre")],
          "se hacía plata piña", A("Y una piña sin quintar") - 0.2, y=Y3 + 410, rot="1758 · LA PIÑA SIN QUINTAR")
fcon = S.F("para pagar la mercancía de contrabando")
S.ventana("V_PLAYA", X0, PASO + 1020, "UNA PLAYA, DE NOCHE", [L("playa-noche.jpg", nivel=1.0), Im(rec(BARCO + "fragata-de-popa-noche.png", BARCO + "fragata-de-popa.png"), 1420, 430, 360, contra, entra="corte", z=-0.1, flota={"amp": 3, "vel": 0.25, "giro": 0.5}, sombra=False),
          Im(rec(BARCO + "lancha-pinas-noche.png", BARCO + "lancha-pinas.png"), 520, 820, 330, contra + 0.2, entra="izq", dura=1.0, z=0.25, sombra=False, mueve=[{"en": round(fcon + 0.4, 2), "dura": 3.6, "x": 1300, "y": 600, "escala": 0.5, "peso": "solemne"}]),
          Tx("LA PIÑA SIN QUINTAR PAGA EL CONTRABANDO", 960, 130, contra + 0.3, 40, w=1700), Tx("«EL MEDIO PREFERIDO» · Q, P. 92", 960, 200, contra + 0.9, 24, fuente="mono", color="ocre"),
          Tx("NI LA LANCHA NI EL BARCO LLEVAN BANDERA: EL LIBRO NO DICE DE QUÉ PAÍS ERAN", 960, 1040, fcon + 1.2, 22, fuente="mono", color="papel", w=1800)],
          "para pagar la mercancía de contrabando", lima - 0.2, y=Y3 + 410, rot="1758 · EL CONTRABANDO")
# mascota 6 (escalón 2): el cuervo va por un conito de piña y llega tarde: la lancha ya se llevó la pila; queda con el pico abierto
cx, cy = dentro("V_PLAYA", 560, 900)
S.mascota(6, 2, "el cuervo va por un conito de piña y llega tarde: la lancha se lleva la pila entera; queda con el pico abierto", "cuervo", [
    {"en": fcon + 1.6, "x": cx - 160, "y": cy - 150, "pose": "vuela", "alto": 62}, {"en": fcon + 1.65, "dura": 0.7, "x": cx, "y": cy, "pose": "vuela"},
    {"en": fcon + 2.35, "x": cx, "y": cy, "pose": "ladeado"}, {"en": fcon + 3.3, "x": cx, "y": cy, "pose": "pico-abierto"}], alto=62, z=40, sale=lima - 0.2)
S.pz("COMERCIANTES", "ficha", X0, PASO + 1650, Y3 - 60, 400, "los comerciantes de Lima", titulo="COMERCIANTES DE LIMA", texto="LOS QUE MÁS GANAN CON EL CONTRABANDO", sub="Q, P. 93", tam=27, bando="investigado", rot=1)
S.pz("FAJO5", "recorte", X0, PASO + 1880, Y3 - 130, 110, tras="COMERCIANTES", desfase=0.3, src=EXP + "utileria/fajo-billetes.png", rot=14, z=70, cam=False)
S.pz("PURO5", "recorte", X0, PASO + 1470, Y3 - 140, 50, tras="COMERCIANTES", desfase=0.45, src=EXP + "utileria/puro.png", rot=55, z=70, cam=False)
S.pz("CASILLAS", "ficha", X0, PASO + 1650, Y3 + 300, 440, "Así el rey perdía dos veces", titulo="EL LIBRO DEL REY", texto=["QUINTO REAL: —", "ALCABALA (IMPUESTO A LAS VENTAS): —"], sub="EL REY PIERDE DOS VECES · Q, P. 122", tam=28, filete="#b3261e", rot=-1)
# mascota 7 (escalón 2): miran las casillas vacías; el cuervo devuelve su moneda de la ESC 0. No alcanza
fdos = S.F("Así el rey perdía dos veces")
c = caja(EP.piezas["CASILLAS"][1])
S.mascota(7, 2, "el cuervo devuelve su moneda de la ESC 0 junto a las casillas vacías del rey; no alcanza", "cuervo", [
    {"en": fdos + 0.5, "x": c[0] + 500, "y": c[1] - 260, "pose": "vuela-moneda", "alto": 130}, {"en": fdos + 0.55, "dura": 0.7, "x": c[0] + 300, "y": c[1] + 90, "pose": "vuela-moneda"},
    {"en": fdos + 1.3, "x": c[0] + 300, "y": c[1] + 90, "pose": "deja-moneda"}, {"en": fdos + 3.0, "x": c[0] + 300, "y": c[1] + 90, "pose": "ladeado"}], alto=130, z=50, sale=deu + 1.0)
S.mascota(7, 2, "el gato mira de reojo las dos casillas vacías", "gato", [{"en": fdos + 0.9, "x": c[0] - 330, "y": c[1] + 130, "pose": "reojo", "alto": 230, "opacidad": 0}, {"en": fdos + 0.95, "dura": 0.4, "x": c[0] - 330, "y": c[1] + 130, "pose": "reojo", "opacidad": 1}],
          alto=230, z=34, sale=deu + 1.0)
S.ventana("V_ROCA", X0, 2 * PASO + 300, "LA ROCA QUE SOSTIENE LA MINA", EP.lugar("s05", 1), "las deudas de los mineros", ent - 0.2, y=Y3 + 410, rot="1758 · LA MINA")
S.pz("PISOS", "ficha", X0, 3 * PASO + 20, Y3 - 20, 520, "Entonces, el virrey cobraba su premio", titulo="LO DESVIADO, POR PISOS", texto=["I · EL PREMIO DEL VIRREY", "II · LO QUE SACABAN LOS CARGOS", "III · LAS DEUDAS SIN COBRAR", "IV · LOS IMPUESTOS PERDIDOS POR EL CONTRABANDO"],
     sub="Q, P. 122; P. 124", tam=28, filete="#b3261e", rot=-1)
S.rotulos = []
S.cierra()

# ══════════ s06 · Ulloa contra la red (el clímax: todo pasa en el tablero, de 1760 a 1765) ══════════
S = Esc("s06", "Ulloa contra la red", 5, "de «llega el honesto y gana el juicio» a «al honesto lo acusan de lo mismo, y pierde»",
        "el único silencio del episodio, después de «y perdió»: nada se mueve, no hay riel ni corcho. Las flechas entre Ulloa y Amat se encienden solo cuando la voz las dice")
A = S.A
YB = 920
S.pz("ULLOA2", "foto", 1760, 560, YB, 210, "Ulloa llegó a encarcelar", src=RT + "medallon-ulloa.png", pie="ULLOA · GOBERNADOR", bando="denuncio", rot=-1.5)
S.hito("h-veedores-1760", "En octubre de mil setecientos sesenta")
S.pz("VEEDORES", "ficha", 1760, 60, YP, 420, "a los veedores", titulo="LOS VEEDORES DE LA MINA", texto=["CAMPUZANO Y AFINO · Y SU ASISTENTE, GORDILLO", "VEEDOR = ENCARGADO DE VIGILAR LA MINA"], sub="Q, P. 87 Y N. 64", tam=27,
     bando="investigado", segun="SEGÚN ULLOA", rot=-1)
suel = A("soltó a los presos")
S.pz("REJA", "recorte", 1760, 60, YP + 10, 440, tras="VEEDORES", desfase=0.45, src=rec(ESCN + "carcel/reja.png", RC + "legajo-secuestro.png"), z=40, desde=[0, -300], cam=False, sale=round(suel + 0.3, 2))
S.fl("ULLOA2", "VEEDORES", "castigo", "PRESOS EN 1760", "metió presos", desfase=0.5, foco=14, tachaEn=round(suel + 0.5, 2))
S.pz("PELIGRO", "tira", 1760, -20, YB + 40, 560, "de forma peligrosa", texto=["YERNO Y CONCUÑADO DE UN VEEDOR", "SACABAN MINERAL DEL ESTRIBO"], sub="SEGÚN ULLOA · Q, P. 86", tam=26)
silueta(S, "AGUIRRE", "aguirre", 1760, 560, YP, "defensores con contactos", "AGUIRRE · CLÉRIGO", "investigado", segun="SEGÚN ULLOA", w=185, rot=2)
S.fl("AGUIRRE", "VEEDORES", "proteccion", "CONTACTOS EN LA CORTE", "contactos en la corte", desfase=0.2)
S.hito("h-mesia-1761", "A fines de mil setecientos sesenta y uno")
silueta(S, "MESIA", "mesia", 1760, 960, YP, "un juez de Lima", "MESÍA · OIDOR DE LIMA", None, w=185, rot=-2)
S.pz("SUELTA", "tira", 1760, 960, YP + 190, 360, "soltó a los presos", texto="LOS SUELTA Y CORTA SU PROCESO", sub="FINES DE 1761 · Q, PP. 87-88", tam=26)
S.pz("HOLGADO", "foto", 1760, 1040, YB + 10, 185, "el fiscal Diego de Holgado", src=SIL["juez"], pie="HOLGADO · FISCAL", rot=2)
S.fl("HOLGADO", "ULLOA2", "denuncia", "LE ABRE JUICIO DE RESIDENCIA", "le abrió a Ulloa", foco=6, curva=0.16, lado=1)
S.pz("FAVOR", "tira", 1760, 800, YB + 215, 420, "a su favor", texto="PRIMERAS DECISIONES: A FAVOR DE ULLOA", sub="Q, P. 88", tam=25, filete="#5e6b4e")
S.hito("h-amat-1761", "el nuevo virrey, Manuel de Amat", barra=1.6)
S.pz("AMAT", "foto", 1760, 1420, YP + 20, 230, "Manuel de Amat", src=RT + "medallon-amat.png", pie="AMAT", bando="investigado", rot=1.5)
inv = S.fl("AMAT", "ULLOA2", "denuncia", "NUEVAS INVESTIGACIONES", "iniciaron nuevas investigaciones", foco=7, curva=0.05, lado=-1)
S.mod("ULLOA2", "lo acusaron de los mismos delitos", desfase=0.3, sello={"texto": "ACUSADO", "tono": "rojo", "en": None})
S.sfx.append({"en": round(A("lo acusaron de los mismos delitos") + 0.3, 2), "nombre": "sello", "volumen": 0.45})
fur, sob, diez = A("furioso"), A("el soborno acostumbrado"), A("diez mil pesos")
am = EP.piezas["AMAT"][1]
bajo = am["y"] - (am["ancho"] * 0.88 / 0.8 + am["ancho"] * 0.26) / 2 + am["ancho"] * 0.06 + am["ancho"] * 0.88 / 0.8
EP.piezas["AMAT"][1]["foco"] = [round(fur - 0.25, 2), round(diez + 1.6, 2)]       # cambio de foco entre capas (transición 4): Amat sube y el tablero se desenfoca
S.pz("AMAT_FURIOSO", "fuera", 1760, 1423, bajo, 290, "furioso", desfase=0.0, src=EXP + "expresiones/amat-furioso.png", px=[1775, 2227], z=215, sale=round(sob - 0.15, 2), cam=False)
S.pz("AMAT_MANO", "fuera", 1760, 1423, bajo, 290, "el soborno acostumbrado", desfase=0.0, src=EXP + "expresiones/amat-mano-extendida.png", px=[1779, 2224], z=215, sale=round(diez + 1.5, 2), cam=False)
S.pz("RECREA6", "tira", 1760, 1690, YP + 130, 260, "furioso", desfase=0.35, texto=["RECREACIÓN", "SEGÚN ULLOA"], tam=22, z=215, sale=round(diez + 1.6, 2), cam=False)
S.plano(fur - 0.2, ["AMAT"], emax=1.3, motivo="«Amat estaba furioso»: a su foto; sale de su marco (la expresión es versión de Ulloa)")
S.sfx.append({"en": fur, "nombre": "golpe", "volumen": 0.4})
S.fl("ULLOA2", "AMAT", "dinero", "SOBORNO NEGADO: 10 000 PESOS", "se negó a pagarle", en=round(diez + 0.1, 2), foco=22, estado="no_paso", curva=-0.22, lado=-1,
     motivo="la flecha espera a la cifra: «diez mil pesos» cierra la frase")
S.plano(diez + 1.7, ["AMAT", "ULLOA2", "HOLGADO"], emax=1.05, motivo="vuelve a los dos: el soborno que no pasó")
S.pz("PREMIO6", "tira", 1760, 1330, YB + 60, 300, "para su bolsillo", texto="PREMIO", sub="10 000 PESOS · SEGÚN ULLOA · Q, P. 88; P. 122", tam=58, filete="#b3261e", rot=-2)
S.pz("BOLSA6", "recorte", 1760, 1620, YB + 60, 150, tras="PREMIO6", desfase=0.4, src=RC + "bolsa-monedas.png", z=150, rot=7, cam=False)
pur = A("un purgatorio de continuos desabrimientos")
ul = EP.piezas["ULLOA2"][1]
bajo_u = ul["y"] - (ul["ancho"] * 0.88 / 0.8 + ul["ancho"] * 0.26) / 2 + ul["ancho"] * 0.06 + ul["ancho"] * 0.88 / 0.8
S.pz("ULLOA_AGOBIADO", "fuera", 1760, 563, bajo_u, 265, "un purgatorio", desfase=0.0, src=EXP + "expresiones/ulloa-agobiado.png", px=[1784, 2224], z=120, sale=round(A("Quiroz lo resume así") - 0.3, 2), cam=False)
S.pz("PURGATORIO", "tira", 1760, 60, YB + 40, 600, "un purgatorio de continuos desabrimientos", desfase=0.3, texto=["«UN PURGATORIO DE CONTINUOS", "DESABRIMIENTOS»"], sub="ULLOA · Q, P. 83 Y N. 54 · DESABRIMIENTO: DISGUSTO · RECREACIÓN", tam=32, filete="#3E5C9E")
S.quita("PELIGRO", pur - 0.2)
S.hito("h-deja-peru-1764", "En mil setecientos sesenta y cuatro")
S.pz("RELEVO", "tira", 1764, 0, YP, 420, "dejó el Perú", texto="PIDIÓ EL RELEVO UNA Y OTRA VEZ", sub="DEJA EL PERÚ EN 1764 · Q, P. 84; P. 90", tam=27)
S.encima += EP.fijas("s06")
qr, fper, carta = A("Quiroz lo resume así"), S.F("y perdió"), A("Le mandó a Amat una última carta")
S.oculto.append([round(qr - 0.2, 2), round(carta - 0.1, 2)])
S.beats.update({"sil_desde": round(fper + 0.1, 2), "sil_hasta": round(carta - 0.15, 2)})
S.hito("h-carta-panama-1764", "una última carta")
S.pz("PANAMA", "ficha", 1764, 380, YP + 10, 400, "una última carta", desfase=0.3, titulo="PANAMÁ · 5 DE DICIEMBRE DE 1764", texto="ÚLTIMA CARTA A AMAT: LOS DELITOS QUE EL VIRREY DEJÓ SIN CASTIGO", sub="Q, P. 90 Y N. 74", tam=26, filete="#3E5C9E", rot=1)
S.hito("h-alasta-preso", "Juan de Alasta")
silueta(S, "ALASTA", "alasta", 1764, 420, YB + 30, "Juan de Alasta", "ALASTA", None, w=200, rot=-2)
S.pz("FIADOR", "tira", 1764, -60, YB + 60, 520, "su fiador", texto="FIADOR = EL QUE RESPONDE POR OTRO CON SUS BIENES", sub="Q, P. 90", tam=25)
S.fl("AMAT", "ALASTA", "castigo", "PRESO EN VENGANZA", "metió preso", en=round(A("Juan de Alasta") + 0.6, 2), foco=12, curva=-0.1, motivo="espera a que la foto de Alasta esté clavada")
S.mod("ALASTA", "señales de locura", desfase=0.5, sello={"texto": "PRESO", "tono": "gris", "en": None})
fin6 = S.F("señales de locura")
S.acta(fin6 + 2.4, "denuncio", "DENUNCIANTE · EP. 1", RT + "medallon-ulloa.png", [("NOMBRE", "ANTONIO DE ULLOA (1716-1795)"), ("CARGO Y AÑOS", "GOBERNADOR DE HUANCAVELICA · 1758-1764"),
       ("QUÉ HIZO", "DENUNCIÓ EL FRAUDE Y ENCARCELÓ A LOS VEEDORES"), ("LO QUE NO PAGÓ", "EL SOBORNO DE 10 000 PESOS, SEGÚN ÉL"), ("LO ACUSARON", "HOLGADO Y AMAT, DE LO MISMO QUE ÉL DENUNCIÓ"),
       ("FUENTE", "QUIROZ, PP. 83-90")], sello=("ACUSADO", "rojo"))
S.rotulos = EP.rotulos("s06")
S.cierra()

# ══════════ s07 · la rebelión y la reforma ══════════
S = Esc("s07", "la rebelión y la reforma", 4, "de «la Corona reforma» a «reforma después de una rebelión, y los nuevos funcionarios hacen lo mismo»")
A = S.A
S.hito("h-areche-1777", "Desde mil setecientos setenta y siete", barra=1.0)
silueta(S, "ARECHE", "areche", 1777, -40, YP, "José Antonio de Areche", "ARECHE · VISITADOR", "denuncio", w=200, rot=-1.5)
S.pz("VISITADOR", "tira", 1777, -480, YP - 20, 560, "un visitador", texto="VISITADOR = ENVIADO DEL REY CON AMPLIOS PODERES", sub="Q, P. 110", tam=26)
S.pz("COPIA", "imagen", 1777, -430, 880, 220, "una copia del informe secreto", src=P5 + "libro-manuscrito.png", aspecto=0.75, pie="LA COPIA DE ARECHE", recreacion=True, rot=-3)
S.pz("RENTAS", "tira", 1777, -20, 900, 460, "más rentas para la Corona", texto="LA META: MÁS RENTAS PARA LA CORONA", sub="SEGÚN QUIROZ · P. 63", tam=27)
S.hito("h-rebelion-1780", "En mil setecientos ochenta")
ped = S.F("Pedía abolir el corregidor")
S.ventana("V_CUZCO", 1780, 330, "EL CUZCO · 1780", EP.lugar("s07", 1), "una gran rebelión", ped + 0.4, rot="1780 · EL CUZCO")
S.pz("TUPAC", "foto", 1780, -130, YP, 200, "Túpac Amaru Segundo", src=SIL["cacique"], pie="TÚPAC AMARU II", bando="denuncio", rot=1.5)
S.pz("TRADICION", "tira", 1780, -330, 1150, 560, "en la tradición de Guamán Poma", texto=["HACIA 1615 · GUAMÁN POMA", "1749 · ULLOA Y JUAN", "1780 · TÚPAC AMARU II"], sub="LA MISMA DENUNCIA, A LO LARGO DE 165 AÑOS · Q, PP. 112-113", tam=30, filete="#3E5C9E")
S.luz("h-rebelion-1780", A("en la tradición de Guamán Poma"), A("En mil setecientos ochenta y cuatro"))
S.mod("TUPAC", "Fue apresado y ejecutado", desfase=0.5, sello={"texto": "EJECUTADO", "tono": "gris", "en": None})
S.hito("h-intendencias-1784", "En mil setecientos ochenta y cuatro")
S.pz("ABOLIDOS", "tira", 1784, 60, YP, 420, "abolió dos de las cosas", texto=["ABOLIDOS EN 1784:", "LOS CORREGIDORES Y EL REPARTO"], sub="Q, P. 114", tam=28)
S.pz("INTEND", "ficha", 1784, 80, 900, 400, "un intendente", titulo="INTENDENTES Y SUBDELEGADOS", texto="MANEJAN LAS RENTAS SIN PASAR POR EL VIRREY", sub="Q, P. 114; P. 117", tam=27, bando="investigado", rot=1)
S.hito("h-recaudacion-1785", "la recaudación creció", barra=1.8, etiqueta=False)
S.pz("DESPOTICA", "tira", 1784, 120, 1120, 560, "la misma autoridad despótica", texto=["«LA MISMA AUTORIDAD DESPÓTICA", "QUE LOS CORREGIDORES»"], sub="Q, P. 117 · LA VENTA FORZADA SIGUIÓ", tam=28, filete="#7B2D18")
S.hito("h-escobedo-1787", "a su sucesor")
silueta(S, "ESCOBEDO", "escobedo", 1787, 150, YP + 40, "a su sucesor", "ESCOBEDO · LLAMADO A MADRID", None, w=185, rot=2, desfase=0.3)
S.rotulos = []
S.cierra()

# ══════════ s08 · residencias que no castigaban (en una franja más baja del tablero, bajo 1777-1791) ══════════
S = Esc("s08", "residencias que no castigaban", 4, "de «había juicios» a «los juicios no castigaban: el virrey que acusó a Ulloa queda sin pena registrada, los castigos caen abajo y la mina que Ulloa entregó se viene abajo»",
        "la escena del sello: casi todo en el tablero; la única salida es el derrumbe de 1786, sin personas")
A = S.A
YC, YD = 1560, 1900
S.pz("INEFICACIA", "tira", 1777, -200, YC - 60, 480, "de prominente ineficacia", texto=["JUICIOS DE RESIDENCIA:", "«DE PROMINENTE INEFICACIA»"], sub="Q, P. 69", tam=30, filete="#b3261e")
S.pz("ABSUELTOS", "tira", 1777, -200, YC + 130, 520, "absueltos o reprendidos levemente", texto=["«…ABSUELTOS O REPRENDIDOS", "LEVEMENTE»"], sub="Q, P. 69", tam=28)
S.hito("h-residencia-1717", "Algunos virreyes perdieron el cargo")
S.hito("h-guirior-1780", "Algunos virreyes perdieron el cargo", desfase=0.3)
S.pz("GUIRIOR", "foto", 1777, 380, YC, 200, "Algunos virreyes perdieron el cargo", src=RT + "medallon-guirior.png", pie="GUIRIOR", bando="investigado", rot=-2, sello={"texto": "ABSUELTO", "tono": "azul", "en": round(A("Algunos virreyes perdieron el cargo") + 1.3, 2)})
S.pz("NINGUNA", "tira", 1777, 330, YC + 270, 620, "el libro no registra", texto="PENA POR CORRUPCIÓN EN SU RESIDENCIA: NINGUNA EN EL LIBRO", sub="Q, P. 95; PP. 111-112", tam=25)
S.pz("AMAT_R", "foto", 1777, 1000, YC, 230, "Amat, el que acusó a Ulloa", src=RT + "medallon-amat.png", pie="AMAT · SU RESIDENCIA", bando="investigado", rot=1.5)
S.pz("CORRUPTELAS", "tira", 1777, 1000, YC - 250, 480, "múltiples corruptelas", texto="«MÚLTIPLES CORRUPTELAS»", sub="SEGÚN QUIROZ · P. 106", tam=30, filete="#7B2D18")
S.mod("AMAT_R", "fraude de alto vuelo", exagera={"en": None, "nivel": 3, "lentes": 1})
S.mod("AMAT_R", "la apropiación de joyas", pegados=[{"src": EXP + "utileria/anillos.png", "x": -0.05, "y": 0.86, "ancho": 0.34, "rot": -10, "en": None}])
tj = A("la apropiación de joyas")
EP.piezas["AMAT_R"][2][-1][1]["pegados"].append({"src": EXP + "utileria/cofre-joyas.png", "x": 1.08, "y": 0.9, "ancho": 0.46, "rot": 6, "en": round(tj + 0.5, 2)})
S.pz("CARGOS_R", "tira", 1777, 1010, YC + 240, 400, "joyas y propiedades", desfase=0.4, texto="CARGOS DE SU RESIDENCIA", sub="NO ES UNA SENTENCIA · Q, P. 106", tam=25)
S.pz("FIADORES", "tira", 1777, 1500, YC - 90, 480, "le exigieron fiadores", texto="LE EXIGEN FIADORES: 100 000 PESOS", sub="Q, P. 108", tam=27)
S.pz("DEMANDAS", "tira", 1777, 1500, YC + 70, 480, "lo demandaron", texto="DEMANDAS: MÁS DE 750 000 PESOS", sub="NOBLES Y MERCADERES DE LIMA · Q, PP. 108-109", tam=27)
S.hito("h-residencia-amat-1777", "El juicio de residencia de Amat")
nod = A("el libro no dice cómo terminó")
S.mod("AMAT_R", "el libro no dice cómo terminó", desfase=0.45, sello={"texto": "SIN PENA REGISTRADA", "tono": "gris", "en": None})
S.sfx.append({"en": round(nod + 0.45, 2), "nombre": "sello", "volumen": 0.45})
f8 = S.F("el libro no dice cómo terminó")
h8 = S.acta(f8 + 0.9, "investigado", "EP. 1 · LA PLATA Y EL MERCURIO", RT + "medallon-amat.png", [("NOMBRE", "MANUEL DE AMAT Y JUNYENT"), ("CARGO Y AÑOS", "VIRREY DEL PERÚ · 1761-1776"),
            ("QUÉ HIZO", "«MÚLTIPLES CORRUPTELAS», SEGÚN QUIROZ"), ("QUÉ LE PASÓ", "FIADORES POR 100 000 PESOS; DEMANDAS POR MÁS DE 750 000"), ("SENTENCIA", "NO CONSTA EN EL LIBRO"),
            ("FUENTE", "QUIROZ, PP. 106-109")], sello=("SIN PENA REGISTRADA", "gris"))
# mascota 8 (escalón 3): el gato, con su pescado, mira el sello y estira las patas para que lo esposen; nadie viene. El cuervo se tapa los ojos
ar = EP.piezas["AMAT_R"][1]
S.mascota(8, 3, "el gato mira el sello de Amat, se mira, y estira las dos patas para que lo esposen: nadie viene", "gato", [
    {"en": h8 + 0.2, "x": ar["x"] - 330, "y": ar["y"] + 250, "pose": "reojo", "alto": 280}, {"en": h8 + 1.3, "x": ar["x"] - 330, "y": ar["y"] + 250, "pose": "patas-adelante"}], alto=280, z=40, sale=h8 + 4.2)
S.mascota(8, 3, "el cuervo se tapa los ojos con un ala", "cuervo", [{"en": h8 + 0.2, "x": ar["x"] + 330, "y": ar["y"] + 200, "pose": "ladeado", "alto": 150}, {"en": h8 + 1.7, "x": ar["x"] + 330, "y": ar["y"] + 200, "pose": "tapa-ojos"}], alto=150, z=50, sale=h8 + 4.2)
S.plano(h8 + 0.3, ["AMAT_R", "CARGOS_R"], emax=1.25, motivo="vuelve del acta al sello: al que más cargos tuvo no le pasa nada (mascota 8, escalón 3)")
S.pz("HISTORIADOR", "tira", 1777, 620, YD, 640, "el historiador no es un juez", texto=["EL HISTORIADOR NO ES UN JUEZ:", "SIN SENTENCIA NO QUIERE DECIR SIN CORRUPCIÓN"], sub="QUIROZ · P. 43", tam=27)
S.hito("h-oficial-1711", "o sobre los que denunciaban")
S.pz("MEDIANOS", "tira", 1777, 1500, YD, 600, "funcionarios medianos", texto=["LOS CASTIGOS CLAROS: FUNCIONARIOS MEDIANOS", "Y LOS QUE DENUNCIABAN (ALASTA; EL OFICIAL DE 1711)"], sub="Q, P. 90; P. 96", tam=25)
S.hito("h-empleados-presos", "un intendente metió presos", etiqueta=False)
S.pz("EMPLEADOS", "ficha", 1777, 2130, YC + 20, 400, "a tres empleados", titulo="TRES EMPLEADOS DE LA MINA", texto="PRESOS POR UN INTENDENTE, A FINES DE LA DÉCADA DE 1780", sub="Q, P. 118, N. 142", tam=27, bando="investigado", rot=-1,
     sello={"texto": "PRESOS Y SIN BIENES", "tono": "gris", "en": round(A("les confiscó sus bienes") + 0.3, 2)})
S.hito("h-derrumbe-1786", "En mil setecientos ochenta y seis")
S.ventana("V_DERRUMBE", 1786, 560, "HUANCAVELICA · 1786", EP.lugar("s08", 1), "una parte de la mina", A("Un viejo minero") - 0.3, rot="1786 · EL DERRUMBE")
S.hito("h-minero-1791", "Un viejo minero")
S.pz("MINERO", "foto", 1791, 320, YP, 190, "Un viejo minero", src=P5 + "medallon-silueta-viejo-minero.png", pie="UN VIEJO MINERO", rot=2)
S.pz("CITA_MINERO", "tira", 1791, 760, YP + 20, 560, "todos aseguraban", texto=["DESDE QUE ULLOA LA ENTREGÓ,", "TODOS ASEGURABAN QUE SE IBA A CAER"], sub="DECLARÓ EN 1791 · Q, P. 118, N. 142", tam=27)
S.encima += EP.fijas("s08")
S.oculto.append([round(A("Alfonso Quiroz lo dice así") - 0.2, 2), S.fin])
S.rotulos = EP.rotulos("s08")
S.cierra()

# ══════════ s09 · la cuenta de la colonia ══════════
S = Esc("s09", "la cuenta de la colonia", 3, "de «se robaba» a «costaba el equivalente a entre tres y seis de cada diez pesos que gastaba el virreinato»")
A = S.A
S.pz("CUENTA", "tira", 1806, -560, YC - 120, 520, "Quiroz no buscó condenas", texto="QUIROZ NO BUSCÓ CONDENAS: SACÓ LA CUENTA", sub="Q, PP. 122-125", tam=28)
S.ventana("V_CUENTA", 1806, 0, "LA CUENTA · 1750-1819", EP.lugar("s09", 0), "Primero suma lo desviado", A("Entonces, según Quiroz") - 0.3, y=YC + 60, w=760, empuje=(960, 540, 1.0), rot="1750-1819 · LA CUENTA")
S.pz("RESUMEN9", "tira", 1806, -30, YC + 420, 760, "Entonces, según Quiroz", desfase=0.4, texto=["ENTRE 3 Y 6 DE CADA 10 PESOS DEL GASTO DEL VIRREINATO", "ENTRE 2 Y 5 DE CADA 100 DE TODA LA ECONOMÍA"], sub="CÁLCULO «PROVISIONAL» Y «CONSERVADOR» · Q, CUADRO 1.2, P. 125", tam=28, filete="#b3261e")
S.rotulos = EP.rotulos("s09")
S.cierra()

# ══════════ s10 · lo que hereda la república ══════════
S = Esc("s10", "lo que hereda la república", 1, "de «se acaba la colonia» a «el sistema pasa a la república, y la plata sigue saliendo»")
A = S.A
S.hito("h-pezuela-1821", "En mil ochocientos veintiuno")
S.pz("PEZUELA", "foto", 1821, -60, YP + 10, 210, "el virrey Pezuela", src=RT + "medallon-pezuela.png", pie="PEZUELA", bando="investigado", rot=-1.5)
S.mod("PEZUELA", "fue depuesto", desfase=0.4, sello={"texto": "DEPUESTO", "tono": "gris", "en": None})
S.pz("CITA_PEZ", "tira", 1821, -560, YP + 10, 520, "por sus claras falencias", texto=["«POR SUS CLARAS FALENCIAS,", "DEFECTOS MILITARES Y VENALIDAD»"], sub="Q, P. 121", tam=27, filete="#7B2D18")
S.mod("PEZUELA", "venalidad", exagera={"en": None, "nivel": 3, "lentes": 1})
S.pz("LASERNA", "foto", 1821, -20, 960, 185, "el general La Serna", src=RT + "medallon-la-serna.png", pie="LA SERNA · GENERAL", rot=2)
S.fl("LASERNA", "PEZUELA", "cargo", "LO DEPONE, 1821", "Lo depuso", desfase=0.6, motivo="espera a la foto de La Serna")
S.pz("GOLPE", "tira", 1821, -520, 960, 600, "el primer golpe militar moderno", texto=["«QUIZÁS FUERA EL PRIMER GOLPE", "MILITAR MODERNO EN EL PERÚ»"], sub="Q, P. 121", tam=27)
S.pz("CREDITO", "tira", 1815, 0, YP, 600, "un crédito público", texto="CRÉDITO PÚBLICO = PRÉSTAMOS CON INTERÉS AL TESORO", sub="DESDE 1777 · Q, P. 115; P. 119", tam=26)
S.pz("PAGARE", "recorte", 1815, 0, YP + 230, 240, tras="CREDITO", desfase=0.4, src=RC + "pagare.png", z=120, rot=-4)
S.hito("h-credito-1815", "La república se quedó con él")
cau = A("heredaron la influencia")
S.pz("OFICIAL", "recorte", 1815, 420, 930, 190, "sus caudillos", src=rec(P5 + "siluetas/silueta-oficial-colonial.png", H3 + "medallon-silueta-coronel.png"), z=60, prop=2.2)
S.pz("CAUDILLO", "recorte", 1815, 660, 930, 190, "heredaron la influencia", src=rec(P5 + "siluetas/silueta-caudillo.png", H3 + "medallon-silueta-coronel.png"), z=60, prop=2.2)
S.pz("HEREDAN", "tira", 1815, 540, 1200, 560, "heredaron la influencia", desfase=0.4, texto=["«HEREDARON LA INFLUENCIA DE LOS", "OFICIALES MILITARES»"], sub="SEGÚN QUIROZ · P. 127", tam=26)
# mascota 9 (escalón 3): el cuervo se pone la banda del oficial y saca pecho
bx, by = EP.x(1815) + 900, 1040
S.mascota(9, 3, "el cuervo se pone la banda del oficial colonial y saca pecho", "cuervo", [{"en": cau + 1.0, "x": bx + 220, "y": by - 240, "pose": "vuela", "alto": 170}, {"en": cau + 1.05, "dura": 0.6, "x": bx, "y": by, "pose": "vuela"},
                                                                                {"en": cau + 1.7, "x": bx, "y": by, "pose": "frente"}, {"en": cau + 2.3, "x": bx, "y": by, "pose": "banda"}], alto=170, z=60, sale=A("El informe secreto de Ulloa") + 1.5)
S.hito("h-noticias-1826", "mil ochocientos veintiséis")
lon, ing, debe = A("se publicó recién"), A("Un comerciante inglés"), A("Para entonces")
S.ventana("V_LONDRES", 1826, 420, "LONDRES · 1826", [L("londres-imprenta.jpg"), Im(P5 + "libro-londres-1826.png", 620, 600, 400, lon + 0.7, z=0.3), Tx(["«NOTICIAS SECRETAS DE AMÉRICA»", "LONDRES, 1826"], 1330, 300, lon + 0.9, 40, w=900),
          Tx("RECREACIÓN", 620, 950, lon + 1.0, 22, fuente="mono", color="papel", w=300), Tx("77 AÑOS DESPUÉS DEL INFORME DE 1749", 1330, 460, S.F("se publicó recién") + 0.5, 32, color="#f3d58a", w=900),
          Tx("EDITOR: DAVID BARRY, COMERCIANTE INGLÉS", 1330, 620, ing, 32, w=900), Tx("Q, P. 61 Y N. 3", 1330, 690, ing + 0.4, 22, fuente="mono", color="ocre", w=500)],
          "se publicó recién", debe - 0.2, rot="1826 · LONDRES")
S.hito("h-prestamo-1822", "ya le debía plata a Londres")
S.pz("BONO", "recorte", 1822, 260, YP + 60, 260, "ya le debía plata a Londres", desfase=0.3, src=RC + "bono-londres.png", z=120, rot=5)
S.pz("HERENCIA", "tira", 1822, 240, 920, 380, "sus militares", texto=["SUS MILITARES", "SUS PRÉSTAMOS", "SUS REDES DE FAVORES"], sub="LO QUE DEJÓ LA COLONIA · Q, P. 127", tam=30, filete="#b3261e")
S.hito("h-pina-britanicos", "barcos de guerra británicos")
pin, fbr, falta, prox = A("la plata piña siguió saliendo"), S.F("barcos de guerra británicos"), A("Falta saber"), A("Próximo episodio")
BUQ = rec(BARCO + "buque-britanico-1825-noche.png", BARCO + "buque-britanico-1825.png")
S.ventana("V_PLAYA2", 1825.5, 0, "LA MISMA PLAYA · 1825", [L("playa-noche.jpg", nivel=1.0), Im(BUQ, 1330, 430, 640, A("barcos de guerra británicos"), entra="der", dura=1.6, peso="pesado", z=-0.05, sombra=False, flota={"amp": 3, "vel": 0.22, "giro": 0.4},
          mueve=[{"en": round(fbr + 1.4, 2), "dura": 3.0, "x": 300, "peso": "solemne"}]),
          Im(rec(BARCO + "lancha-pinas-noche.png", BARCO + "lancha-pinas.png"), 480, 830, 330, pin + 0.3, entra="izq", dura=1.0, z=0.25, sombra=False, mueve=[{"en": round(fbr + 0.2, 2), "dura": 2.4, "x": 1150, "y": 620, "escala": 0.55, "peso": "solemne"}]),
          Tx("LA PLATA PIÑA SIGUE SALIENDO A ESCONDIDAS", 960, 130, pin + 0.5, 40, w=1700), Tx("ENSEÑA BRITÁNICA · Q, P. 141 Y N. 33", 960, 1040, A("barcos de guerra británicos") + 0.8, 22, fuente="mono", color="papel", w=900)],
          "la plata piña siguió saliendo", falta - 0.6, y=1500, rot="UN CASO: 4 DE JULIO DE 1825")
S.cruces.append({"en": round(falta - 1.7, 2), "dura": 2.2, "src": BARCO + "buque-britanico-1825.png", "ancho": 2700, "alto": 1530, "desde": "der"})   # el buque cruza y tapa (transición 3)
S.pz("SIGUE", "tira", 1826, 1150, YP, 300, "Falta saber", texto="1822 →", sub="¿QUIÉN PAGÓ LA GUERRA DE LA INDEPENDENCIA?", tam=54, filete="#3E5C9E")
S.pz("PROXIMO", "ficha", 1826, 1150, 900, 420, "Próximo episodio", titulo="PRÓXIMO · LONDRES, 1822", texto="SAQUEO PATRIOTA", sub="EL EXPEDIENTE SIGUE ABIERTO", tam=34, filete="#c2a878", rot=-1)
# mascota 10 (escalón 3): el gato con su maleta y el cuervo con una piña en el pico se van hacia el borde vacío: ellos también pasan al Ep. 2
gx0, gy0 = EP.x(1826) + 700, 1130
S.mascota(10, 3, "el gato, con la maleta del pescado, se va hacia el borde vacío del riel: también pasa al Ep. 2", "gato", [{"en": prox + 2.2, "x": gx0, "y": gy0, "pose": "maleta", "alto": 250, "opacidad": 0}, {"en": prox + 2.25, "dura": 0.4, "x": gx0, "y": gy0, "pose": "maleta", "opacidad": 1},
          {"en": prox + 3.2, "dura": 6.5, "x": gx0 + 1250, "y": gy0, "pose": "maleta"}], alto=250, z=40)
S.mascota(10, 3, "el cuervo va encima, con un conito de piña en el pico", "cuervo", [{"en": prox + 2.6, "x": gx0 - 60, "y": gy0 - 330, "pose": "vuela-cono", "alto": 150}, {"en": prox + 3.2, "dura": 6.5, "x": gx0 + 1190, "y": gy0 - 330, "pose": "vuela-cono"}], alto=150, z=70)
S.plano(S.fin - 8.5, ["PROXIMO", "SIGUE", "V_LONDRES", "BONO"], emax=0.8, dura=3.0, peso="solemne", motivo="cola: el borde derecho del riel, vacío, donde sigue el Ep. 2; suena el tema del canal")
S.rotulos = EP.rotulos("s10")
S.cierra()
