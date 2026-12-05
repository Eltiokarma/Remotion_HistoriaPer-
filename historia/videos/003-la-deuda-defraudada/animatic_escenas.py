# Las escenas del A1 del Ep. 3 (lo ejecuta animatic_construir.py; usa Esc, EP, V, rec, dentro, adentro, PZ…). Texto en pantalla: el de las
# tablas «Piezas y anclas» de guion-v5.md (ya cotejado por la auditoría). Cada pieza lleva su ancla: texto EXACTO de la voz.
#
# Cómo se reparte la pantalla (skill diseno-y-animacion, jerarquía y guías visuales; lecciones P2, P5, P8, T3): una idea por cuadro, como mucho
# dos carteles nuevos a la vez, y los que ya explicaron su idea salen o se atenúan (el motor atenúa lo que queda fuera del presupuesto de
# atención: 5 piezas encendidas en el corcho). Lo que es dato corto va en tira o ficha; lo que es objeto, en recorte (P8: «texto a imagen»);
# lo que ya se dijo no se repite (P3). Las filas del corcho: YP = retratos y sujetos; 900 = objetos y datos; 1150 y 1400 = lo que cuelga después.
SOLO = [a.split("=")[1] for a in sys.argv if a.startswith("--solo=")]
UT, FO, SIL5 = V5 + "utileria/", V5 + "fondos/", V5 + "siluetas/"
DOR, ROJ = "#f3d58a", "#f3a08c"
YT = 165          # un rótulo dentro de una foto nunca sube de aquí: arriba va el riel de cuadro (§20.2)
Y2, Y3, Y4 = 920, 1170, 1420


def Tx(texto, x, y, t, size=40, **kw):
    return capa_txt(texto, x, y, t, size, **kw)


def asp(src):
    """ancho / alto de una imagen de public/ (para una pieza `imagen`)."""
    a, b = PZ.medida(src)
    return round(a / b, 3)


def prop(src):
    a, b = PZ.medida(src)
    return round(b / a, 3)


def MED(persona):
    """El medallón de una persona del episodio (retratos/ del Ep. 3)."""
    return RT + f"medallon-{persona}.png"


def foto(S, pid, persona, ano, dx, y, ancla, pie=None, w=210, **kw):
    return S.pz(pid, "foto", ano, dx, y, w, ancla, src=kw.pop("src", MED(persona)), persona=persona, **({"pie": pie} if pie else {}), **kw)


# el cuadro con el que abre el episodio: el corcho en 1852, quieto, y el riel que se enciende en LIMA · 1852 (gancho)
EP.cam = {"x": EP.x(1852) - 60, "y": 820, "escala": 0.95}
EP.cursor = 1852

# Re-bandeo del corcho (arbitraje visual C12): cada escena tiene su hoja, con su base y sus filas; las bases se separan lo bastante para que la hoja
# vieja no entre en cuadro cuando la cámara muestra la nueva. s00 queda donde estaba (filas YP…Y4); s01 en tres hojas (2500, 4300, 6000), s02 en dos (7800, 9550), s03 en tres (11200, 12500, 13800), s04 ≈ 15500 (A13, 5 dic.),
# s05 ≈ 18400, s06 ≈ 19900, s07 en tres (21400, 23000, 24500). El constructor ya no mueve piezas de una escena por culpa de otra.
def negro(S, t0, t1, lineas, fuente=None, size=110, letra="libro", clase="cita", y=None):
    """A7 (NIVEL_EP1, regla G11 de Gerson): la oración importante va UNA vez, sobre negro, centrada en 960 × 540 y grande (96-120 px), lo que
    la voz tarde en decirla (2-3 s como mínimo), y no vuelve a la mesa. `fuente`: la referencia, una línea chica debajo, en el mismo eje."""
    n = len(lineas) if isinstance(lineas, list) else 1
    yt = y if y is not None else 540 - (n - 1) * size * 0.55 - (40 if fuente else 0)
    S.encima.append({"tipo": "velo", "color": "#0b0a09", "x": 960, "y": 540, "en": round(t0, 2), "sale": round(t1, 2), "entra": "aparece", "dura": 0.3, "fija": True, "opacidad": 1})
    S.encima.append({"tipo": "texto", "texto": lineas, "x": 960, "y": round(yt), "w": 1800, "size": size, "color": "papel", "fuente": letra, "fija": True, "negrita": True,
                     "en": round(t0 + 0.2, 2), "sale": round(t1, 2), "clase": clase})
    if fuente:
        S.encima.append({"tipo": "texto", "texto": fuente, "x": 960, "y": round(yt + n * size * 0.55 + 110), "w": 1500, "size": 32, "color": "ocre", "fuente": "mono", "fija": True,
                         "en": round(t0 + 0.4, 2), "sale": round(t1, 2), "clase": "fuente"})
    return round(t1, 2)


# casillas sobre el fondo oscuro de la foto (el comprobador de contraste mide el texto contra ese fondo): llenas en papel, vacías en gris tinta
PAPEL_C, VACIA = "#ede4d3", "#4a4239"
LLENA = PAPEL_C    # [Gerson] pregunta abierta: ¿las casillas de culpa (16 y 65) en rojo de culpa o sin rojo? Provisional: sin rojo (arbitraje, pregunta 4); se cambia aquí


def casillas(x0, y0, n, llenas, en, lado=56, paso=66, por_fila=None, cada=0.03, color=None):
    """M3 sin motor nuevo: N casillas de verdad (capas `caja` de la ventana), M llenas; la proporción es exacta porque cada casilla mide lo mismo.
    Se llenan una tras otra desde `en` (`cada` s). `por_fila`: la cuadrícula (10 para la de 10 × 10)."""
    fila = por_fila or n
    out = []
    for i in range(n):
        x, y = x0 + (i % fila) * paso, y0 + (i // fila) * paso
        out.append({"tipo": "caja", "x": x, "y": y, "w": lado, "h": lado, "color": VACIA, "en": round(en - 0.4, 2), "entra": "aparece", "dura": 0.3})
        if i < llenas:
            out.append({"tipo": "caja", "x": x, "y": y, "w": lado, "h": lado, "color": color or LLENA, "en": round(en + i * cada, 2), "entra": "aparece", "dura": 0.15})
    return out


def hoja(base):
    """Las cuatro filas de una hoja (retratos y sujetos / objetos y datos / lo que cuelga después / lo último)."""
    return base, base + 280, base + 530, base + 780


# ══════════ s00 · fuera de plazo (el gancho) ══════════
S = Esc("s00", "I · por qué justo entonces: el caso", 4, "de «una deuda es una deuda» a «un reclamo vencido se aprobó por más de lo pedido, y la deuda entera creció casi cinco veces justo cuando había con qué pagarla»",
        "el caso sin nombres ni cifra: la cifra es un hueco en el sello; paga la ESC 3. La pregunta suena hacia el segundo 17, después del caso (gancho_youtube_2026-12-04). Elías, silueta sin nombre y sin banda (C02)")
A = S.A
S.tiende = 0.6
# Gerson, 5 dic. (bloque 0:00-2:00): los primeros segundos no van en el corcho. Abren DENTRO de una ventana-escenario: el Palacio de Gobierno
# de Lima hacia 1850 (RECREACIÓN: la imagen de época de dominio público queda pendiente) con los dos personajes de cuerpo entero, que actúan
# en ciclos de 6 cuadros anclados a la voz (pose a pose, §4 «Directo y pose a pose»). Desde «Días después» (≈ 7,5 s), otros 6 cuadros por
# personaje: una silueta sin nombre aprueba y sella el expediente del intermediario. Después, 1 s de aire, la pregunta en negro y el corcho.
def pose(accion, x, alto, tiempos, en, sale, voltea=False, y_pies=1010, z=0.3):
    """Un ciclo de cuerpo entero (cuerpo_entero_recortar.py) que cambia de pose en los segundos de `tiempos` (uno por cuadro, desde `en`): la lista
    de cuadros a 10 c/s repite cada pose lo que dura. Corre una vez y queda en la última pose; nadie se mueve a la vez que la cámara."""
    f = PZ.figura(accion, x, y_pies, alto, en, bucle=False, cps=10, voltea=voltea, sale=sale, z=z, entra="aparece")
    cuadros = f["cuadros"]["lista"] if f["cuadros"]["desfase"] == 0 else PZ.cuadros_figura(accion)[0]
    marcas = [max(en, t) for t in tiempos] + [sale]
    lista = []
    for i, cu in enumerate(cuadros):
        lista += [cu] * max(1, round((marcas[i + 1] - marcas[i]) * 10))
    f["cuadros"] = dict(f["cuadros"], lista=lista, desfase=0, arranca=round(en, 2))
    f["src"] = lista[0]
    return f


T0 = round(A("Días después") - 0.12, 2)                        # el corte a la segunda acción
t_q0 = round(A("Cómo se enriquecieron") - 0.15, 2)              # entra el negro de la pregunta
fp0, fp1 = A("está fuera de plazo"), S.F("está fuera de plazo")
apr = A("aprueba ese reclamo")
pal = fondo_img(rec("videos/003-la-deuda-defraudada/imagenes/higgsfield/fondos/palacio-lima-1850-recreacion.png"), w=1990, z=-0.25, nivel=0.8)
pal["apaga"] = pal["apaga"] + [{"en": T0, "nivel": 0.5, "dura": 0.7}]     # «Días después»: la plaza se apaga y la silueta se queda en penumbra
esc = [pal,
       # 0-7,5 s: el presidente (izquierda, mira a la derecha) le dice al intermediario que su reclamo venció
       pose("echenique-fuera-de-plazo", 640, 640, [0.2, A("le dice en persona"), A("que el reclamo"), A("ante el Estado"), fp0, fp1 + 0.15], 0.2, T0),
       pose("intermediario-presenta", 1270, 650, [0.2, A("a un intermediario"), A("que gestiona"), fp0 + 0.3, fp1 - 0.35, fp1 + 0.2], 0.2, T0, voltea=True),
       # 7,5-12,8 s: «Días después»: la silueta recibe el expediente, lo sella y lo devuelve
       pose("intermediario-recibe-aprobado", 700, 650, [T0, T0 + 0.25, A("el gobierno") + 0.3, apr + 1.6, A("mucho más"), S.F("de lo pedido") + 0.3], T0, t_q0),
       pose("torrico-sombra-sella", 1240, 640, [T0 + 0.2, A("el gobierno") + 0.3, apr - 0.25, apr + 0.3, apr + 1.2, apr + 1.6], T0 + 0.2, t_q0, voltea=True, z=0.28),
       # lo que la voz dice y la imagen no: el lugar, el año, la cautela del dato y la fuente (§5, «cada dato clave que dice la voz se escribe»)
       Tx("PALACIO DE GOBIERNO · LIMA, 1852", 960, YT + 30, 0.4, 40, fuente="imprenta", w=1300, sale=T0),
       Tx("FUERA DE PLAZO · Q, P. 171", 960, 905, fp0, 34, fuente="maquina", w=900, sale=T0 + 0.6),
       Tx("DÍAS DESPUÉS", 960, YT + 30, T0 + 0.1, 40, fuente="imprenta", w=900, sale=t_q0),
       Tx("APROBADO: MÁS DE LO PEDIDO · Q, P. 171", 960, 905, apr + 0.35, 34, fuente="maquina", w=1100, sale=t_q0)]
S.ventana("V_PALACIO", 1852, -1500, "PALACIO DE GOBIERNO · LIMA", esc, ya=True, hasta=t_q0 + 0.4, rot="RECREACIÓN · LIMA, 1852", recreacion=True, empuje=(960, 540, 1.0))
adentro("V_PALACIO")
S.sfx += [{"en": round(apr + 0.32, 2), "nombre": "sello", "volumen": 0.45}, {"en": round(T0 + 0.25, 2), "nombre": "carpeta", "volumen": 0.3}]
# la pregunta nueva (Gerson, 5 dic.): una sola vez, sobre negro y en grande, con 1 s de aire antes (la voz ya no entra de frente)
t_preg = negro(S, t_q0, max(S.F("dinero del guano") + 0.35, t_q0 + 3.2),
               ["¿Cómo se enriquecieron", "los primeros gobernantes", "con el dinero del guano?"], size=96, clase="cita")
# después de la pregunta, el corcho con las fotos del caso (Gerson, 5 dic.): lo que se vio en el palacio queda clavado como evidencia, de a dos
fotos = "después de la pregunta, el corcho junta el caso que se vio en el palacio (Gerson, 5 dic.)"
foto(S, "ECH0", "echenique", 1852, -330, YP, "El presidente del Perú", en=round(t_preg + 0.2, 2), motivo=fotos, rot=-1.5)
# C02: «un intermediario» es una silueta civil, sin nombre y sin banda; el retrato de Elías llega en la ESC 3, cuando la voz dice su nombre
S.pz("ELI0", "foto", 1852, 40, YP, 210, "un intermediario", en=round(t_preg + 0.5, 2), motivo=fotos, src=RT + "medallon-silueta-civil-1830-chistera.png", persona="silueta-civil-1830-chistera", rot=1.5)
S.pz("FUERA", "ficha", 1852, -150, Y2, 360, "está fuera de plazo", en=round(t_preg + 1.1, 2), motivo=fotos, titulo="FUERA DE PLAZO", texto="EL RECLAMO YA VENCIÓ", sub="Q, P. 171, N. 112", tam=30, rot=-1)   # C06: es un hecho de plazo, sin rojo
S.pz("RELOJ", "recorte", 1852, -420, Y2 + 20, 120, "está fuera de plazo", en=round(t_preg + 1.4, 2), motivo=fotos, src=RC + "reloj-bolsillo.png", prop=prop(RC + "reloj-bolsillo.png"), z=60, rot=-6, cam=False)
S.pz("CARP", "ficha", 1852, 330, Y2 - 30, 340, "aprueba ese reclamo", en=round(t_preg + 2.0, 2), motivo=fotos, titulo="EL EXPEDIENTE", texto=["SUMA APROBADA: ________"], sub="RECLAMO ATADO EN UNA CARPETA", tam=28, rot=1.5)
S.mod("CARP", "aprueba ese reclamo", en=round(t_preg + 2.4, 2), motivo=fotos, sello={"texto": "APROBADO", "en": None})
S.hito("h-aviso-plazo-novoa", "está fuera de plazo", en=round(t_preg + 1.1, 2), barra=None, etiqueta=False)   # C01: ningún hito del gancho asoma recortado
S.hito("h-aprobacion-novoa", "aprueba ese reclamo", en=round(t_preg + 2.0, 2), barra=None, etiqueta=False)    # C01: la cifra no está en el riel del gancho
S.pz("SACO", "recorte", 1852, 660, Y2 - 40, 170, "dinero del guano", en=round(t_preg + 2.9, 2), motivo="el guano de la pregunta, junto al expediente aprobado", src=UT + "saco-guano-abierto.png", prop=prop(UT + "saco-guano-abierto.png"), z=60, rot=-3, cam=False)
S.fl("SACO", "CARP", "dinero", "", "dinero del guano", en=round(t_preg + 3.3, 2), motivo="espera al saco", foco=5.0)
S.hito("h-saldo-1851", "pasó de cinco")
S.pz("PILA51", "recorte", 1851, 200, Y4, 170, "pasó de cinco", src=UT + "pila-vales.png", prop=prop(UT + "pila-vales.png"), z=50, cam=True)
S.pz("T51", "tira", 1851, 200, Y4 + 150, 300, "pasó de cinco", desfase=0.3, texto="1851 · 5 MILLONES DE PESOS", tam=26, rot=-1)
S.hito("h-saldo-1852", "a veinticuatro millones de pesos")
S.pz("PILA52", "recorte", 1852, 150, Y4, round(170 * 4.8 ** 0.5), "a veinticuatro millones de pesos", src=UT + "pila-vales.png", prop=prop(UT + "pila-vales.png"), z=50, cam=True)
S.pz("T52", "tira", 1852, 150, Y4 + 270, 420, "a veinticuatro millones de pesos", desfase=0.3, texto=["1852 · 24 MILLONES DE PESOS", "DEUDA INTERNA RECONOCIDA"], sub="≈ 4,8 VECES · CÁLCULO NUESTRO · Q, P. 170", tam=26, filete="#b3261e", rot=1)
S.pz("FOLIO", "recorte", 1852, 520, Y4 + 20, 160, "reclamo no fue un caso suelto", src=UT + "folio-reclamo.png", prop=prop(UT + "folio-reclamo.png"), z=70, rot=8, desde=[0, -220], cam=True)
S.plano(S.fin - 3.4, ["PILA51", "PILA52", "FOLIO", "T52"], emax=0.9, dura=1.6, peso="solemne", motivo="cierra la escena: las dos pilas a la misma escala (con su rótulo bajo el riel) y el folio que se asienta sobre la pila (lo recoge la ESC 1)")
S.rotulos = []
S.cierra()


# ══════════ s01 · papeles viejos ══════════
YP, Y2 = 2500, 2780            # hoja A (los papeles viejos y el guano); la ventana de Chincha tiene su banda (y = 3200) debajo
HB0, HB1, HB2 = 4300, 4580, 4850   # hoja B (la ley, el expediente, el vale y Midas)
HC0, HC1, HC2 = 6000, 6300, 6600   # hoja C (Echenique, sus gastos y el testigo Clay): A13, una hoja por idea; ninguna pasa de 6 carteles a la vista
S = Esc("s01", "I · por qué justo entonces: el guano y la ley", 3, "de «el guano resolvió las deudas» a «el guano les puso precio a unos papeles que no valían nada, y el gobierno que iba a aprobarlos lo presidía un hombre con gastos que no podía cubrir»",
        "retorno con cambio: la cámara entra en el folio polvoriento del gancho; el mundo de Chincha es una foto con figuras que actúan (§25.3); el reloj de bolsillo sobre la carpeta se queda en el corcho para la ESC 3 y la ESC 5; hoja propia (C12)")
A = S.A
S.plano(A("no era un préstamo nuevo") - 0.2, ["FOLIO"], emax=2.2, dura=1.4, peso="pesado", motivo="«no era un préstamo nuevo: eran papeles viejos»: la cámara entra, `pesado`, en el folio polvoriento del gancho")
S.pz("GUERRA", "ficha", 1849, -430, YP, 400, "deudas de la guerra de independencia", titulo="GUERRA DE INDEPENDENCIA", texto="EXPROPIACIONES Y PRÉSTAMOS FORZOSOS", sub="Q, P. 169", tam=26, rot=-1)
S.pz("RECLAMO", "ficha", 1849, 40, YP + 10, 340, "Imagina que", titulo="RECLAMO", texto="EJEMPLO: EL GANADO QUE SE LLEVÓ EL EJÉRCITO", sub="BONILLA, PP. 20-21", tam=26, rot=1)   # C06: sin rojo
S.pz("GANADO", "recorte", 1849, 400, YP + 40, 380, "Imagina que", desfase=0.2, src=PZ.cuadros_figura("ganado-camina")[0][0], prop=0.5, z=45, desde=[-260, 0], cam=False,
     figuras=[dict(f, dy=f["dy"] + 60) for f in PZ.grupo([("ganado-camina", 0, 1, False)], 190, cps=8)])
S.quita("GANADO", round(A("quedó debiéndote") + 1.6, 2))     # el ganado sale del cuadro; queda el papel
S.pz("BILLETE", "recorte", 1849, -430, Y2, 170, "casi no valieron nada", src=RC + "billete-gobierno.png", prop=prop(RC + "billete-gobierno.png"), z=55, rot=-5, cam=False)
S.pz("DEPREC", "tira", 1849, -150, Y2 + 30, 420, "casi no valieron nada", desfase=0.3, texto="BILLETES «EXTREMADAMENTE DEPRECIADOS»", sub="Q, P. 169", tam=26, rot=-1)
S.pz("CHINCHA", "ficha", 1849, 330, Y2, 360, "las islas de Chincha", titulo="ISLAS DE CHINCHA", texto="FRENTE A PISCO", sub="CANCINO (1950)", tam=28, rot=1.5)
cv = fondo_img(rec(FO + "fondo-chincha-limpio.jpg"), w=2040, z=-0.25, nivel=0.78)     # C23: la ilustración baja al valor del corcho
fin_brazos, sig_brazos = EP.respiro(S.s, "sometidos a trabajo forzoso")
chi = [cv] + [PZ.figura(a, x, 960, 400, A("muchos brazos") + 0.2 + 0.3 * i, semilla=i + 1, z=0.3) for i, (a, x) in enumerate((("chino-carga", 560), ("esclavizado-barreta", 940), ("trabajador-barreta", 1300), ("preso-carretilla", 1650)))]
# C23 + M11: la ventana lleva el sello RECREACIÓN (en su marco y en el riel de cuadro) y la cámara se queda quieta mientras las figuras actúan
S.ventana("V_CHINCHA", 1849, 700, "LAS ISLAS DE CHINCHA", chi, "muchos brazos", sig_brazos - 0.2, y=3200, rot="RECREACIÓN · CHINCHA, EL GUANO", recreacion=True)
# A6: el cursor lleva solo el año; el lugar va DEBAJO de la línea, con su ícono, mientras la cámara está dentro de la foto (fuente: CHINCHA, Cancino 1950)
S.rotulo_abajo(1849, "ISLAS DE CHINCHA", S.A("muchos brazos"), sig_brazos - 0.2, iconos=[UT + "saco-guano-abierto.png"], fila=0, ancla="der")
S.hito("h-arreglo-londres", barra=None)
# A6 con corcho (Gerson, 5 dic.: «acepto tus recomendaciones»): 3 rótulos de abajo sin foto; fe del Escribano §2. LEY DE CONSOLIDACIÓN no va: entra
# con la ficha LEY y la repetiría (condición del Escribano)
S.rotulo_abajo(1849, "ACREEDORES DE LONDRES", S.A("reanudar los pagos"), S.A("el gobierno de Ramón Castilla") - 0.2, iconos=[RC + "bono-londres.png"], fila=0, ancla="izq", corcho=True)
S.pz("DEUDAINT", "tira", 1850, -380, HB2, 520, "la deuda interna", texto=["DEUDA INTERNA:", "LA QUE EL ESTADO TENÍA CON GENTE DEL PAÍS"], tam=28, rot=-1)
S.hito("h-ley-consolidacion", barra=None)
S.pz("LEY", "ficha", 1850, 80, HB0, 380, "para ordenar la deuda interna", desfase=0.2, titulo="16 DE MARZO DE 1850", texto="LEY DE CONSOLIDACIÓN", sub="Q, P. 170, N. 111", tam=28, rot=-1)
foto(S, "CASTILLA", "castilla", 1850, 520, HB0, "Ramón Castilla", pie="CASTILLA · 1845-1851", w=200, rot=2)
S.pz("EXPED", "ficha", 1850, 40, HB1, 340, "una carpeta, el expediente", titulo="EXPEDIENTE", texto=["EL RECLAMO, EN UNA CARPETA ATADA"], tam=26, rot=1)
S.pz("CONSOL", "tira", 1850, 480, HB1, 560, "se le llamó consolidación", texto=["CONSOLIDAR: REVISAR UN RECLAMO VIEJO", "Y FIJAR CUÁNTO RECONOCE EL ESTADO"], sub="Q, PP. 169-170", tam=26, rot=-1)
S.pz("PLAZO", "tira", 1850, -380, HB2 + 160, 320, "un plazo oficial", texto="PLAZO OFICIAL", sub="Q, P. 171", tam=28, rot=1)
S.pz("VALE", "imagen", 1851, -330, HB2 + 20, 300, "entregaba un vale", src=UT + "vale.png", aspecto=asp(UT + "vale.png"), pie="OBLIGACIÓN DEL ESTADO · GANA INTERESES", recreacion=True, rot=-2, z=80)
# C11 (composición: C): el vale entero, masa a la izquierda, y el plazo como contrapeso; la cámara se acerca cuando la voz lo nombra
S.plano(A("entregaba un vale") - 0.2, ["VALE", "PLAZO"], emax=1.2, dura=1.2, motivo="el vale se ve entero cuando la voz lo nombra (C11)")
S.pz("QUIROZ", "foto", 1853, 400, HB0, 190, "Alfonso Quiroz", src=QUIROZ, persona="quiroz", origen=1024, pie="ALFONSO QUIROZ", rot=1.5)
S.expresion("QUIROZ", "neutral")
S.pz("MIDAS", "tira", 1851, 130, HB2 + 40, 640, "toque de Midas", texto=["«EL TOQUE DE MIDAS DE LA CONSOLIDACIÓN»", "MIDAS: EL REY DEL MITO QUE VOLVÍA ORO LO QUE TOCABA"], sub="Q, P. 170", tam=26, rot=1)
S.hito("h-echenique-asume", barra=None)
foto(S, "ECH1", "echenique", 1851, 1060, HC0, "asumió la presidencia José Rufino Echenique", desfase=0.2, pie="ECHENIQUE", w=200, rot=-1.5)   # el presidente de la hoja de esta escena (el del gancho, ECH0, queda en su hoja)
S.pz("CARGO_E", "tira", 1851, -300, HC0 + 30, 330, "asumió la presidencia José Rufino Echenique", desfase=0.3, texto="PRESIDENTE · 1851-1855", sub="Q, P. 551", tam=26, rot=-1)
S.pz("GASTO", "ficha", 1851, 280, HC0 + 10, 380, "había gastado en la elección", titulo="GASTÓ EN LA ELECCIÓN", texto="MÁS DE LO QUE PODÍA GANAR COMO PRESIDENTE", sub="Q, P. 168, N. 108", tam=26, rot=1)
S.hito("h-testimonio-clay", barra=None)
foto(S, "CLAY", "clay", 1851, 1060, HC1 + 40, "Randolph Clay", pie="CLAY · DIPLOMÁTICO EE. UU.", w=190, rot=-1.5)     # C03: testigo, sin bando
S.pz("CASAS", "ficha", 1851, 80, HC2, 400, "los comerciantes que vendían el guano", titulo="CASAS DEL GUANO", texto="VENDEN EL GUANO Y ADELANTAN DINERO", sub="Q, PP. 164-168", tam=26, rot=1)
S.pz("CITA_C", "tira", 1851, 640, HC2, 600, "préstamos personales", desfase=0.5, texto=["«ASEGURAR LA INFLUENCIA DEL NUEVO PRESIDENTE", "MEDIANTE PRÉSTAMOS PERSONALES»"], sub="CLAY, 8 DE FEB. DE 1851", ref="Q, P. 168", tam=24, rot=-1)
S.cuenta("h-arreglo-londres", "h-testimonio-clay", ancla="asumió la presidencia José Rufino Echenique")
S.plano(S.fin - 3.4, ["ECH1", "GASTO", "CLAY"], emax=1.0, dura=1.4, peso="solemne", motivo="cierra la escena (≤ 4 s) en su hoja C: el presidente, sus gastos y el testigo (composición: C)")
S.rotulos = []
S.cierra()


# ══════════ s02 · los dos huecos de la ley ══════════
R0, R1, R2 = 7800, 8050, 8300        # hoja 1: la idea buena y sus dos huecos
R3, R4 = 9550, 9920                   # hoja 2: las cuatro manos y la palabra CORRUPCIÓN (A13: cambio de hoja en vez de 8 carteles a la vista)
S = Esc("s02", "I · por qué justo entonces: los dos huecos", 2, "de «pagar las deudas es una buena idea» a «una buena idea con dos huecos, y lo que entró por ellos tiene un nombre: corrupción»",
        "una idea por cuadro; los carteles de la idea buena salen antes de que entren las dos llaves; las cuatro manos son cuatro siluetas en una fila, una por palabra, con la carpeta que viaja (C10)")
A = S.A
S.pz("LEY2", "ficha", 1850, -380, R0, 380, "La idea de la consolidación era buena", desfase=0.1, titulo="LEY DE CONSOLIDACIÓN", texto="1850", ref="Q, P. 170", tam=28, rot=1)
S.plano(A("La idea de la consolidación era buena") - 0.1, ["LEY2"], emax=1.2, dura=1.0, peso="pesado", motivo="la escena abre en su hoja: la ley, la idea buena (C13)")
S.pz("CIRC", "tira", 1850, 380, R0, 700, "el crédito público", texto=["PRÉSTAMO  →  PAGO  →  CONFIANZA"], sub="«UN FUNDAMENTO IMPORTANTE DEL CRÉDITO PÚBLICO MODERNO EN EL PERÚ»", ref="Q, P. 169", tam=28, rot=-1)
S.quita("CIRC", round(A("Pero la ley dejó dos huecos") + 0.2, 2))
S.pz("HUECO1", "tira", 1850, -380, R1, 520, "reconocer reclamos mal sustentados", texto=["SIN REGLA CLARA:", "DEUDAS MAL SUSTENTADAS"], tam=26, rot=-1)
S.pz("HUECO2", "tira", 1850, 300, R1, 420, "traspasarlos de una persona a otra", texto=["SIN REGLA CLARA:", "TRASPASO"], tam=26, rot=1)
S.pz("ESPEC", "tira", 1851, 60, R2, 600, "el especulador", texto=["ESPECULADOR:", "COMPRA BARATO PARA COBRAR CARO"], ref="Q, P. 170", tam=26, rot=-1)
S.pz("PLATA", "recorte", 1851, 520, R2, 150, "por muy poco", src=RC + "bolsa-monedas.png", prop=prop(RC + "bolsa-monedas.png"), z=55, rot=4, cam=False)
S.pz("SELLO2", "ficha", 1851, 820, R2, 300, "muchas veces mayor", titulo="RECONOCIDO POR", texto="MUCHAS VECES MÁS", ref="Q, PP. 170-171", tam=26, filete="#b3261e", rot=1)
# ── las cuatro manos (C10): cuatro siluetas anónimas en una fila, una por palabra; sin nombre (nunca Carrión ni Albertini) ──
SIL = "videos/003-la-deuda-defraudada/imagenes/v5/siluetas/"
XM = (-540, -180, 180, 540)
S.pz("M1", "foto", 1851, XM[0], R3, 200, "Algunos capitalistas", desfase=0, src=RT + "medallon-silueta-civil-1830.png", persona="silueta-civil-1830", rot=-1.5)
S.pz("M4", "foto", 1851, XM[3], R3, 200, "ciertos funcionarios", desfase=0, src=SIL + "medallon-silueta-rivas-saluda.png", persona="silueta-rivas-saluda", origen=940, rot=1.5)
S.fl("M1", "M4", "favor", "", "ciertos funcionarios", desfase=0.3, foco=6.0)
# cuadros del 5 dic.: de «Algunos capitalistas» a «Alguien lo vendía» (≈ 20 s) la cámara abarcaba la hoja del especulador y la de las manos a la vez
# (1250 px de alto: un plano de mapa con letra ilegible). Cambio de hoja (A13): lo de la hoja 1 sale y la cámara se queda con las dos manos
for _pid in ("LEY2", "HUECO1", "HUECO2", "ESPEC", "PLATA"):
    S.quita(_pid, round(A("Algunos capitalistas") - 0.2, 2))
S.quita("SELLO2", round(A("Algunos capitalistas") + 0.6, 2))   # el sello pide 2 s de lectura: sale ya en el viaje de la cámara
S.plano(A("Algunos capitalistas") - 0.1, ["M1", "M4"], emax=1.0, dura=1.2, peso="pesado", motivo="cambio de hoja: las dos manos de la comisión y del funcionario")
S.plano(A("ciertos funcionarios") + 0.4, ["M1", "M4"], emax=1.0, dura=0.9, peso="pesado", motivo="se queda con las dos manos: la toma automática volvía al sello que ya salió y quedaba a 0,6")
S.mod("M1", "Alguien lo vendía barato", desfase=0, pie="VENDE")
S.pz("M2", "foto", 1851, XM[1], R3, 200, "otro lo compraba", desfase=0, src=SIL + "medallon-silueta-coz-erguido.png", persona="silueta-coz-erguido", origen=940, pie="COMPRA", rot=1)
S.pz("M3", "foto", 1851, XM[2], R3, 200, "un tercero movía el expediente", desfase=0, src=SIL + "medallon-silueta-saco-entrega.png", persona="silueta-saco-entrega", origen=946, pie="MUEVE", rot=-1)
S.mod("M4", "un funcionario lo aprobaba", desfase=0, pie="APRUEBA")
S.mod("M4", "un funcionario lo aprobaba", desfase=0.5, sello={"texto": "APROBADO", "en": None})
# la carpeta que viaja de mano en mano (el objeto del gancho) y el vale a la vista en la mano 2
CP = UT + "carpeta-cerrada.png"
for i, (ancla, quien) in enumerate((("Alguien lo vendía barato", "M1"), ("otro lo compraba", "M2"), ("un tercero movía el expediente", "M3"), ("un funcionario lo aprobaba", "M4"))):
    kw = dict(desde=[-360, 0]) if i else {}
    S.pz(f"CP{i + 1}", "recorte", 1851, XM[i] + 178, R3 + 120, 110, ancla, desfase=0.2 if i else 0.3, src=CP, prop=prop(CP), z=70, rot=6 - 4 * i, cam=False, **kw)
    if i:
        S.quita(f"CP{i}", round(A(ancla) + 0.2, 2))
S.pz("VALE2", "recorte", 1851, XM[1] - 195, R3 + 140, 120, "otro lo compraba", desfase=0.3, src=UT + "vale.png", prop=prop(UT + "vale.png"), z=65, rot=-8, cam=False)
S.pz("EJEMPLO", "tira", 1851, 0, R3 + 250, 420, "Alguien lo vendía barato", desfase=0.4, texto="EJEMPLO DE RECORRIDO", sub="RECONSTRUCCIÓN", ref="Q, PP. 170-171", tam=24, rot=0)
S.plano(A("Alguien lo vendía barato") - 0.2, ["M1", "M2", "M3", "M4"], emax=1.0, dura=1.2, peso="pesado", motivo="la cámara abarca las cuatro manos: vende, compra, mueve, aprueba")
S.pz("CORR", "ficha", 1851, 0, R4, 520, "corrupción", titulo="CORRUPCIÓN", texto=["FUNCIONARIOS COLUDIDOS CON INTERESES PRIVADOS"], ref="Q, P. 38", tam=28, rot=-1)
S.plano(S.fin - 3.8, ["M1", "M2", "M3", "M4", "CORR"], emax=0.9, dura=1.3, peso="solemne", motivo="cierra la sección I (≤ 4 s): las cuatro manos y la palabra (antes abarcaba de la ley a CORR, 2100 px: ilegible en los cuadros del 5 dic.)")
S.rotulos = []
S.cierra()


# ══════════ s03 · el expediente de Novoa ══════════
YP, Y2, _, _ = hoja(11200)          # hoja 1: Novoa, la hacienda, Elías y lo pedido
HA0, HA1 = 12500, 12920             # hoja 2: lo aprobado, la cuenta y lo recibido (los tres importes juntos)
HT0 = 13800                         # hoja 3: Torrico y las cartas de Elías
S = Esc("s03", "II · el expediente de Novoa", 5, "de «así funcionaba» a «así se aprobó un reclamo que el presidente había dado por vencido, y lo que la reclamante recibió fue una parte chica»",
        "el caso del gancho con nombres y cifra; el acta de Novoa se llena con la voz y se sella CONTINÚA; el único silencio del episodio (2 s) deja la cifra sola, en foco y a 60 px (C15)")
A = S.A
# el caso es de 1852 y las cartas de Elías de 1853: cada pieza lleva su año (el cursor marcaba 1854 mientras se contaba 1852); su dx compensa el
# cambio de año para que la hoja quede donde estaba. Solo ABOL (la abolición) queda en 1854.
S.hito("h-reclamo-novoa", "Ignacia Novoa de Arredondo", barra=None)
foto(S, "NOVOA", "novoa", 1852, 1830, YP + 40, "Ignacia Novoa de Arredondo", pie="IGNACIA NOVOA DE ARREDONDO", w=210, rot=-1.5)
S.pz("HACIENDA", "tira", 1852, 480, YP + 20, 340, "una hacienda expropiada", texto="RECLAMO POR UNA HACIENDA EXPROPIADA", ref="Q, P. 171, N. 112", tam=26, rot=1)
S.plano(A("Ignacia Novoa de Arredondo") - 0.3, ["NOVOA", "HACIENDA"], emax=1.2, dura=1.2, peso="pesado", motivo="la escena abre en su hoja: Novoa y su hacienda (C13)")
S.pz("QUIN", "ficha", 1852, 1000, YP, 380, "quinientas personas esclavizadas", titulo="500 PERSONAS ESCLAVIZADAS", texto="CONTADAS ENTRE LOS BIENES DE LA HACIENDA", ref="Q, P. 171", tam=28, rot=-1)   # C06 y C17: sin rojo y no se retira
S.foco("QUIN", "quinientas personas esclavizadas")
S.plano(A("quinientas personas esclavizadas") - 0.2, ["QUIN"], emax=1.2, dura=1.0, peso="solemne", motivo="lo humano, quieto y solo en cuadro (C17)")
S.hito("h-abolicion", "se abolió recién en mil ochocientos cincuenta y cuatro", barra=None)
S.pz("ABOL", "ficha", 1854, 1010, YP + 0, 400, "se abolió recién en mil ochocientos cincuenta y cuatro", titulo="3 DE DICIEMBRE DE 1854", texto="HUANCAYO · SE ABOLE LA ESCLAVITUD", ref="Q, P. 181", tam=26, rot=-1)
# C02: el retrato de Elías (con su banda histórica; decisión de Gerson pendiente, provisional: se deja) llega cuando la voz dice su nombre
foto(S, "ELI1", "elias", 1852, 0, YP + 30, "El intermediario era Domingo Elías", pie="DOMINGO ELÍAS · CAPITALISTA", w=210, rot=1.5)
S.pz("PEDIDO", "ficha", 1852, 630, Y2 + 120, 400, "entre quinientos mil y seiscientos mil", titulo="PEDIDO", texto="500 000 - 600 000 PESOS", ref="Q, P. 171", tam=28, rot=-1)
S.equivale("PEDIDO", "≈ 46-65 MILLONES DE SOLES DE HOY*", "entre quinientos mil y seiscientos mil pesos", nota="larga", nota_tam=18)   # C18: la nota, a 18 px (decisión de Gerson pendiente; provisional)
S.plano(A("entre quinientos mil y seiscientos mil") - 0.2, ["PEDIDO", "PEDIDO_SOLES"], emax=1.3, dura=1.0, peso="pesado", motivo="el pedido y su equivalencia en soles, juntos y con la nota legible (C18)")
# C07: COMIS sale (la comisión sigue en la voz y en fuentes.md): con ella s03 pasaba de 10 rótulos en 60 s; el árbitro pedía fusionarla en PEDIDO si hacía falta, pero la voz la dice antes que el pedido
S.plano(A("no había cumplido el plazo oficial") - 0.2, ["FUERA", "RELOJ", "ECH0", "ELI0"], emax=1.0, dura=0.12, peso="tenso", motivo="corte duro de vuelta al gancho: el plazo vencido de la ESC 0 (C16; el pan de ≈ 6000 px no cabe en 1,6 s: se corta)")
S.pz("APR", "ficha", 1852, 580, HA0, 650, "novecientos cuarenta y ocho mil quinientos", desfase=0.2, titulo="APROBADO", texto="948 500 PESOS EN VALES", ref="Q, P. 171", tam=60, filete="#b3261e", rot=1)
S.hito("h-aprobacion-novoa", "novecientos cuarenta y ocho mil quinientos", barra=None)   # C01: el hito de la ESC 3, anclado a la cifra
S.foco("APR", "novecientos cuarenta y ocho mil quinientos")
S.plano(A("novecientos cuarenta y ocho mil quinientos") - 0.2, ["APR"], emax=1.6, dura=0.12, peso="solemne", motivo="corte duro desde el gancho a la cifra, sola y a 60 px, antes del silencio de 2 s (C15)")
S.pz("VECES", "tira", 1852, 1240, HA0 + 10, 560, "una vez y media", texto=["1,58 VECES 600 000", "1,90 VECES 500 000"], sub="CÁLCULO NUESTRO", tam=26, rot=-1)
foto(S, "TORR", "torrico", 1852, 50, HT0, "Juan Crisóstomo Torrico", pie="TORRICO · MINISTRO", w=200, bando="investigado", rot=-1.5)
S.hito("h-intervencion-torrico", "Juan Crisóstomo Torrico", barra=None)
S.pz("INTERV", "tira", 1852, 50, HT0 + 240, 360, "le aseguró a Novoa", desfase=0.3, texto=["SOLO CON SU INTERVENCIÓN", "PODÍA APROBARSE"], ref="Q, P. 171", tam=24, rot=1)
S.hito("h-primera-carta-elias", "publicó dos cartas a Echenique", barra=None)
S.pz("PERIO", "recorte", 1853, 540, HT0 + 330, 260, "publicó dos cartas a Echenique", src=UT + "periodico.png", prop=prop(UT + "periodico.png"), z=55, rot=-3, cam=False)
S.pz("AGOSTO", "tira", 1853, 1010, HT0 + 330, 440, "publicó dos cartas a Echenique", desfase=0.3, texto="AGOSTO DE 1853 · DOS CARTAS A ECHENIQUE", sub="RECREACIÓN", ref="Q, P. 172, N. 114", tam=24, rot=1)
S.hito("h-segunda-carta-elias", "En la segunda contó el caso de Novoa", barra=None)
S.pz("CARTA2", "tira", 1853, 960, HT0 + 530, 440, "En la segunda contó el caso de Novoa", texto="CARTA DEL 16 DE AGOSTO DE 1853", ref="Q, N. 112", tam=26, rot=-1)
S.pz("RECIB", "ficha", 1852, 580, HA1, 420, "ciento ochenta mil pesos", titulo="NOVOA RECIBIÓ", texto="PROBABLEMENTE ≈ 180 000 EN VALES", ref="Q, N. 113", tam=28, rot=1)
# A4/A14 (nivel Ep. 1): el acta responde las tres preguntas (qué hizo, cuánto se llevó, qué le pasó), con la fe del Escribano (fe_nivel_ep1_2026-12-05 §1.1);
# Novoa no es investigada ni denunciante: sin bando. Sello CONTINÚA: el Ep. 4 retoma «el caso Novoa» (Gerson, 5 dic., con la condición del Escribano)
S.acta(A("no hizo nada para llevar a juicio") - 4.2, None, "EL RECLAMO DE NOVOA", MED("novoa"),
       [("NOMBRE", "IGNACIA NOVOA DE ARREDONDO"), ("CARGO Y AÑOS", "RECLAMANTE, SIN CARGO · 1852"), ("QUÉ HIZO", "RECLAMÓ POR UNA HACIENDA EXPROPIADA"),
        ("CUÁNTO DINERO SE LLEVÓ", "APROBADOS 948 500 EN VALES · COBRÓ PROB. ≈ 180 000"), ("QUÉ LE PASÓ", "SEGÚN ELÍAS, SE APROBÓ SIN CUMPLIR EL PLAZO OFICIAL"),
        ("FUENTE", "QUIROZ, PP. 171-172, N. 112-113")], sello="CONTINÚA")
S.plano(S.fin - 3.4, ["APR", "VECES", "RECIB"], emax=1.0, dura=1.4, peso="solemne", motivo="cierra la escena (≤ 4 s): se releen los tres importes a la vez (pedido, aprobado y recibido)")
S.rotulos = []
S.cierra()


# ══════════ s04 · «me los firmara de preferencia» ══════════
Ya, Yb, Yc, Yd = 15500, 15750, 16000, 16250          # hoja propia (C12): el corcho sigue creciendo hacia abajo
S = Esc("s04", "II · las cartas de La Fuente y el grabado", 3, "de «¿quiénes más?» a «los coroneles, el suegro y un grabado de Lima que retrató a Torrico»",
        "cada carta es un papel; las citas textuales van iluminadas dentro de la carta; la secuencia de los gallinazos es la pieza grande de la escena (transición de 8 s y después el recorrido hasta el cigarro)")
A = S.A
foto(S, "LF", "la-fuente", 1853, -300, Ya, "Antonio Gutiérrez de la Fuente", pie="LA FUENTE · MARISCAL", w=210, bando="investigado", rot=-1.5)
S.pz("ACUS", "tira", 1853, 130, Ya, 380, "acusado de conspiración y de apropiarse de fondos públicos", texto="ABRIL DE 1831 · ACUSACIÓN", ref="Q, P. 153, N. 66", tam=26, rot=1)
S.pz("PECU", "tira", 1853, 560, Ya, 520, "apropiarse de fondos públicos", desfase=0.4, texto=["PECULADO: APROPIARSE DE LOS", "FONDOS PÚBLICOS QUE UNO ADMINISTRA"], ref="DLE", tam=24, rot=-1)
S.pz("VUELVE", "tira", 1853, 130, Yb - 40, 420, "regresó al gobierno", texto="VOLVIÓ AL GOBIERNO", ref="Q, PP. 158 Y 174", tam=26, rot=1)
foto(S, "MEND", "mendiburu", 1853, -300, Yb + 40, "Manuel de Mendiburu", pie="MENDIBURU · HACIENDA", w=200, rot=1.5)
S.pz("ENERO", "ficha", 1852, 740, Yb + 20, 400, "le escribió al ministro de Hacienda", titulo="LIMA · 7 DE ENERO DE 1852", texto="CARTA AL MINISTRO", ref="Q, P. 174, N. 121", tam=26, rot=-1)
S.hito("h-carta-la-fuente-enero", "le escribió al ministro de Hacienda", barra=None)
S.pz("VALES98", "imagen", 1852, 1240, Yb, 300, "eran de otros dos hombres", src=UT + "vale.png", aspecto=asp(UT + "vale.png"), recreacion=True, ref="Q, N. 121", rot=2)
# A7 (G11): la cita central del episodio, una sola vez, sobre negro y en grande; la s07 la recoge («firmar "de preferencia"»). Ya no es tira (PREFER salió)
_, _sig_pref = EP.respiro(S.s, "me los firmara de preferencia")
negro(S, S.A("me los firmara de preferencia") - 0.15, min(_sig_pref - 0.1, max(S.F("me los firmara de preferencia") + 0.4, S.A("me los firmara de preferencia") + 3.4)),
      "«…me los firmara de preferencia»", fuente="LA FUENTE A MENDIBURU · ENERO DE 1852 · Q, PP. 174-175, N. 121", size=108)   # fe §4.2
S.hito("h-carta-la-fuente-junio", "En junio le escribió otra vez", barra=None)
S.pz("JUNIO", "ficha", 1852, 940, Yc, 400, "En junio le escribió otra vez", titulo="LIMA · 3 DE JUNIO DE 1852", texto="SEGUNDA CARTA", ref="Q, P. 175, N. 121", tam=26, rot=1)
S.pz("PERT", "tira", 1852, 1340, Yc, 600, "me pertenecen a mí exclusivamente", texto="«ME PERTENECEN A MÍ EXCLUSIVAMENTE»", sub="RECREACIÓN", ref="Q, N. 121", tam=24, filete="#b3261e", rot=-1)
# C31 · mascota (escalón 1; guion ESC 4: «en el respiro de las cartas, el cuervo…»): llega volando a la segunda carta, la mira de lado y se va. No hay ciclo de
# «quitar el lápiz»: se usa lo que hay (aterriza, espía, se va) y no se inventa una pose
_rc = S.F("reclamaba como suyo el resto de ese expediente")
_cj = caja(EP.piezas["JUNIO"][1])
_cx, _cy = _cj[0] + _cj[2] / 2 + 60, _cj[1] + _cj[3] / 2 - 20
S.mascota(1, 1, "en el respiro de las cartas, el cuervo aterriza junto a la carta de junio, la espía y se va", "cuervo",
          PZ.vuelo(_cx + 260, _cy - 170, _cx, _cy, _rc + 0.2, 1.0, "ladeado", alto=60) + [{"en": _rc + 1.4, "x": _cx, "y": _cy, "pose": "espia"}] + PZ.se_va(_cx, _cy, _cx + 300, _cy - 200, _rc + 2.4, 1.1),
          alto=60, z=40)
foto(S, "TRIS", "tristan", 1853, 1400, Yd + 120, "Pío Tristán", pie="PÍO TRISTÁN", w=190, rot=1.5)
S.pz("T124", "tira", 1853, 1400, Yd + 330, 400, "Pío Tristán", desfase=0.4, texto="124 000 PESOS EN VALES", ref="Q, P. 175", tam=26, rot=-1)
g0 = A("un grabado de Lima retrató a Torrico en una carroza")
G_ANCHO, G_Y, G_DX = 1000, Yd + 900, 500
GR = dict(aspecto=1.778, recreacion=True)
S.pz("GAL1", "imagen", 1855, G_DX - 480, G_Y, G_ANCHO, "un grabado de Lima retrató a Torrico en una carroza", src=GAL + "gallinazos-1-transicion-8s.mp4", pie="CÁNDIDO · ADEFESIOS · 1855", ref="BNP · Q, P. 159, FIG. 3", libre=True,
     video={"desde": 0, "pieHasta": round(g0 + 4.2, 2), "recreacionDesde": round(g0 + 4.2, 2)}, **GR)
S.pz("GAL2", "imagen", 1855, G_DX - 480, G_Y, G_ANCHO, "un grabado de Lima retrató a Torrico en una carroza", en=round(g0 + 8.0, 2), motivo="la segunda mitad de la secuencia: el recorrido continúa al terminar la transición, sin que se note el empalme",
     src=GAL + "gallinazos-2-animacion-15s.mp4", libre=True, video={"desde": 3, "corte": True, "inicio": round(g0 + 8.0, 2)}, **GR)
S.quita("GAL1", round(g0 + 8.0, 2))
S.plano(A("Antonio Gutiérrez de la Fuente") - 0.3, ["LF", "ACUS"], emax=1.2, dura=1.0, peso="pesado", motivo="la escena abre en su hoja: La Fuente y su acusación (C13)")
# ACUSACIÓN (1831) no va abajo: el riel de cuadro empieza en 1851 y el rótulo quedaba fuera (cuadros del 5 dic.)
S.plano(A("En mil ochocientos treinta y uno") - 0.2, ["LF", "ACUS"], emax=1.2, dura=1.0, peso="pesado", ano=1831, motivo="el cursor del riel va a 1831 cuando la voz dice el año de la acusación (A6); la cámara no se mueve")
S.plano(A("Años después") - 0.2, ["LF", "VUELVE"], emax=1.2, dura=1.0, peso="pesado", motivo="el cursor vuelve a los años de la consolidación con «regresó al gobierno»")
S.plano(g0 - 0.2, ["GAL1"], emax=1.0, dura=1.4, peso="pesado", motivo="el grabado: la cámara lo toma entero y se queda hasta el cigarro (la pieza lleva 23 s de video)")
# C26 (composición: C): el cierre se abre 3 s antes de «millones», sobre el grabado vivo y las dos fotos ya clavadas: «del mariscal al suegro del presidente»
S.plano(g0 + 17.0, ["GAL2"], emax=1.0, dura=2.0, peso="solemne", motivo="cierra la sección II: el grabado vivo (C26). Con el suegro y sus vales al lado la toma quedaba a 0,6 (aviso de mapa y cuadros del 5 dic.)")
S.rotulos = []
S.cierra()


# ══════════ s05 · la cuenta y los consolidados ══════════
Ye, Yf, Yg, Yh = 18400, 18650, 18900, 19150          # hoja propia (C12); los años de las piezas, los de su fecha (C12)
S = Esc("s05", "III · la cuenta y los consolidados", 4, "de «hubo expedientes fraudulentos antes de cada plazo» a «así se infló la deuda: el guano puso precio, y los especuladores consiguieron que el Estado reconociera sumas mucho mayores»",
        "vuelven las dos pilas del gancho, a la misma escala; la regla de cien casillas dice lo que son los 16; la palabra del episodio va sola, a pantalla completa")
A = S.A
S.hito("h-plazo-junio", "uno en junio", barra=None)
S.pz("JUN", "tira", 1852, -400, Ye, 400, "uno en junio", texto="JUNIO DE 1852 · PLAZO", ref="Q, P. 170", tam=26, rot=-1)
S.hito("h-plazo-octubre", "otro en octubre", barra=None)
S.pz("OCT", "tira", 1852, 60, Ye, 420, "otro en octubre", texto="OCTUBRE DE 1852 · PLAZO", ref="Q, P. 170", tam=26, rot=1)
S.plano(A("uno en junio") - 0.3, ["JUN", "OCT"], emax=1.2, dura=1.0, peso="pesado", motivo="la escena abre en su hoja: los dos plazos de 1852 (C13); hasta ahí sigue el grabado con que cierra s04 (abrir en 0 dejaba 4 s de corcho vacío)")
S.plano(A("La deuda interna reconocida pasó de cinco") - 0.2, ["PILA51", "PILA52"], emax=0.9, dura=1.6, peso="pesado", motivo="vuelven las dos pilas del gancho a la misma escala: la cuenta")
S.pz("DOC", "tira", 1852, -400, Yf, 520, "los documentos de la consolidación", texto="DOCUMENTACIÓN DE LA CONSOLIDACIÓN", ref="Q, P. 172", tam=24, rot=-1)
S.pz("NOTAR", "tira", 1852, 200, Yf, 420, "registros de los notarios", texto="REGISTROS NOTARIALES", ref="UP 2020, PP. 124-125", tam=24, rot=1)
# C20 (composición: A, simetría sobre 960): la regla de 16 es una foto del corcho con una cuadrícula real de 10 × 10 (casilla de 56 px, ≥ 40 a 1080p),
# 16 llenas; la cámara entra cuando la voz dice la cifra y lo único encendido es la regla. Sale en el respiro de «secuaces».
_r16 = S.A("aproximadamente dieciséis de cada cien pesos")
_, sig16 = EP.respiro(S.s, "funcionarios corruptos y a sus secuaces")
reg = [Tx("≈ 16 DE CADA 100 PESOS EN VALES", 960, 175, _r16 - 0.1, 50, w=1400, respaldo=False, fuente="titulo"),
       *casillas(960 - 4.5 * 66, 290, 100, 16, _r16 + 0.6, por_fila=10, cada=0.05),
       Tx("DE LOS 24 MILLONES: DIRECTAMENTE A FUNCIONARIOS VENALES Y SUS SECUACES · Q, P. 172", 960, 975, _r16 + 1.2, 28, w=1700, respaldo=False)]
S.ventana("V_REG16", 1852, -100, "16 DE CADA 100", reg, "aproximadamente dieciséis de cada cien pesos", sig16 - 0.2, y=Yg + 120, w=760, empuje=(960, 540, 1.02))
# C14 + A7: la palabra del episodio, a pantalla completa, sola y quieta, sobre negro, con su definición debajo (nada más en cuadro durante su respiro)
_, _sig_cons = EP.respiro(S.s, "los consolidados")
negro(S, S.A("los consolidados") - 0.15, _sig_cons - 0.1, "LOS CONSOLIDADOS", fuente="PERSONAS VINCULADAS A LA CORRUPCIÓN O ROBO POLÍTICOS · Q, P. 174, N. 119",
      size=120, letra="titulo", clase="concepto")
S.pz("GRAB2", "imagen", 1855, 220, Yh, 760, "En el pie del grabado de su libro", src=GAL + "gallinazos-readaptacion-1080.png", aspecto=1.778, pie="«CABECILLA DE LOS CONSOLIDADOS»", recreacion=True, ref="Q, P. 159, FIG. 3", rot=1)   # C25: 760 de ancho y sin `libre`
S.acta(A("veintitrés mil cien") - 0.4, "investigado", "JUAN CRISÓSTOMO TORRICO", MED("torrico"),
       [("NOMBRE", "JUAN CRISÓSTOMO TORRICO"), ("CARGO Y AÑOS", "PREMIER Y MINISTRO DE GUERRA · GOBIERNO DE ECHENIQUE"),
        ("QUÉ HIZO", "TUVO «UNA PARTICIPACIÓN MUCHO MAYOR» EN LOS EXPEDIENTES"), ("CUÁNTO DINERO SE LLEVÓ", "OFICIAL: 23 100 EN VALES · EL LIBRO NO DA LO REAL"),
        ("QUÉ LE PASÓ", "EXILIO EN 1855 · EN 1865 FUE MINISTRO EN PARÍS"), ("FUENTE", "QUIROZ, PP. 171, 174, 200, N. 120")], sello="CONTINÚA")   # fe §1.2
# la respuesta a la pregunta del gancho en dos retornos (C19; una toma que juntara hojas tan lejanas sería un plano de mapa ilegible):
S.plano(A("Así se infló la deuda") - 0.2, ["PILA51", "PILA52", "T52"], emax=0.9, dura=1.6, peso="solemne", motivo="«Así se infló la deuda»: vuelven las dos pilas del gancho, la respuesta a su pregunta")
S.plano(A("Y los especuladores") - 0.2, ["M1", "M2", "M3", "M4"], emax=1.0, dura=1.4, peso="pesado", motivo="retorno a la cadena de s02: vende, compra, mueve, aprueba (C19)")
S.rotulos = []
S.cierra()


# ══════════ s06 · la defensa de Echenique ══════════
Y6a, Y6b, Y6c, Y6d = 19900, 20150, 20400, 20650
S = Esc("s06", "III · la defensa de Echenique", 3, "de «Echenique dijo que miles de familias se beneficiaron» a «la consolidación concentró la riqueza del guano y dañó el crédito que debía levantar»",
        "el acta de Echenique se sella CONTINÚA; la grava es una sola pieza; las dos barras (100 y 65) van juntas y sin PBI (G5; Gerson, 5 dic.)")
A = S.A
S.pz("LIB55", "recorte", 1855, -400, Y6a, 260, "publicó su defensa", src=RC + "libro-cuero.png", prop=prop(RC + "libro-cuero.png"), z=55, rot=-3, cam=False)
S.pz("FAM", "ficha", 1855, 0, Y6a, 520, "miles de familias", titulo="BENEFICIO PARA MILES DE FAMILIAS", texto="PARÁFRASIS DE LO QUE SOSTENÍA SU DEFENSA", sub="RECREACIÓN", ref="Q, P. 173, N. 117", tam=26, rot=1)
S.plano(A("publicó su defensa") - 0.3, ["LIB55", "FAM"], emax=1.2, dura=1.0, peso="pesado", motivo="la escena abre en su hoja: el libro y la defensa de Echenique (C13)")
S.pz("CINIC", "tira", 1855, 520, Y6a, 520, "una cínica pretensión", texto="«LA CÍNICA PRETENSIÓN DE ECHENIQUE»", ref="Q, P. 173", tam=26, rot=-1)
S.pz("POCOS", "ficha", 1855, -400, Y6b, 560, "casi todos los vales que aún faltaba pagar", titulo="CASI TODOS LOS VALES PENDIENTES", texto="EN MANOS DE UNOS CUANTOS COMERCIANTES Y ESPECULADORES", ref="Q, P. 173", tam=26, rot=1)
S.pz("FUERA6", "tira", 1855, 280, Y6b, 520, "quedaron fuera", texto="LA MAYORÍA DE LOS RECLAMANTES ORIGINALES QUEDÓ FUERA", ref="Q, P. 173", tam=24, rot=-1)
h_ech = S.acta(A("trece mil ochocientos") - 3.2, "investigado", "DECLARÓ: NO HABERSE BENEFICIADO PERSONALMENTE", MED("echenique"),
       [("NOMBRE", "JOSÉ RUFINO ECHENIQUE"), ("CARGO Y AÑOS", "PRESIDENTE DEL PERÚ · 1851-1855"), ("QUÉ HIZO", "LE DIJO A ELÍAS QUE EL RECLAMO NO CUMPLÍA EL PLAZO"),
        ("CUÁNTO DINERO SE LLEVÓ", "OFICIAL: 13 800 EN VALES · SOSPECHA: HASTA 2 MILLONES"), ("QUÉ LE PASÓ", "SE DEFENDIÓ EN 1855 · EXILIO; VOLVIÓ Y SE REHABILITÓ"),
        ("FUENTE", "QUIROZ, PP. 168, 171, 173, 176, 205, N. 126")], sello="CONTINÚA")   # fe §1.3; DECLARÓ va como sub (Gerson, 5 dic.)
# C31 · mascota (escalón 2; guion ESC 6: «el gato, en el único respiro sin víctimas a la vista»): al cerrarse el acta, entra caminando y se sienta junto al libro de la defensa
_cj = caja(EP.piezas["LIB55"][1])
_gx, _gy = _cj[0] - _cj[2] / 2 - 120, _cj[1] + _cj[3] / 2 - 30
S.mascota(2, 2, "al cerrarse el acta de Echenique, el gato entra caminando y se sienta junto al libro de su defensa", "gato",
          [{"en": h_ech + 0.1, "x": _gx - 330, "y": _gy, "pose": "camina", "alto": 200, "opacidad": 0}, {"en": h_ech + 0.15, "dura": 1.8, "x": _gx, "y": _gy, "pose": "camina", "opacidad": 1},
           {"en": h_ech + 2.0, "x": _gx, "y": _gy, "pose": "sentado"}], alto=200, z=40, sale=S.fin - 0.25)
S.plano(h_ech + 0.2, ["LIB55", "FAM"], emax=1.2, dura=1.0, motivo="vuelve del acta a la defensa de Echenique, con el gato que llega (C27)")
S.pz("GRAVA", "ficha", 1853, 280, Y6c, 560, "como la grava en una máquina", titulo="LA CORRUPCIÓN TRABA LA MÁQUINA", texto="COMO LA GRAVA EN UN ENGRANAJE", ref="Q, PP. 536-537", tam=26, rot=1)
S.hito("h-gobierno-echenique", "abarca todo el gobierno de Echenique")
# C21 (composición: B, dos escalones con el mismo origen en x = 352): las barras 100 y 65 son una foto del corcho con casillas reales (20 y 13 de
# 13/20 = 65 % exacto; casilla de 56 px). Entra con «Ese cálculo es provisional» (el título y el pie dicen qué abarca), la de 100 se llena con
# «El costo estimado» y la de 65, debajo y con el mismo origen, con «sesenta y cinco»; la cámara se queda quieta en el respiro. Sin PBI (G5).
_prov, _ce, _65 = S.A("Ese cálculo es provisional"), S.A("El costo estimado"), S.A("sesenta y cinco de cada cien")
_, sig65 = EP.respiro(S.s, "sesenta y cinco de cada cien")
X0 = 352
bar = [Tx(["COSTO DE LA CORRUPCIÓN", "GOBIERNO DE ECHENIQUE · 1851-1855"], 960, 200, _prov + 0.2, 46, w=1600, respaldo=False, fuente="titulo"),
       Tx("GASTO PÚBLICO = 100", X0 - 28 + 450, 380, _ce, 34, w=900, respaldo=False, alinea="izquierda"),
       *casillas(X0, 450, 20, 20, _ce + 0.3, cada=0.035, color=PAPEL_C),
       Tx("COSTO ESTIMADO = 65", X0 - 28 + 450, 600, _65, 34, w=900, respaldo=False, alinea="izquierda"),
       *casillas(X0, 670, 20, 13, _65 + 0.4, cada=0.06),
       Tx("ESTIMACIÓN PROVISIONAL · TODO EL GOBIERNO DE ECHENIQUE, NO SOLO LA CONSOLIDACIÓN · Q, PP. 535 Y 551, CUADRO A.7", 960, 860, _prov + 1.0, 26, w=1600, respaldo=False)]
S.ventana("V_BARRAS", 1853, -400, "65 DE CADA 100", bar, "Ese cálculo es provisional", sig65 - 0.2, y=Y6c + 120, w=760, empuje=(960, 540, 1.02))
S.plano(S.fin - 3.4, ["GRAVA", "V_BARRAS"], emax=0.9, dura=1.4, peso="solemne", motivo="cierra la sección III (≤ 4 s): la grava y la foto de las barras, juntas")
S.rotulos = []
S.cierra()


# ══════════ s07 · quién lo contó, y hacia Londres ══════════
Y7a, Y7b = 21400, 21650        # hoja 1: la defensa repetida, la tesis y el libro
H7c, H7d = 23000, 23250        # hoja 2: Murrieta, el arreglo de 1849 y los dos encargos
H7e = 24500                    # hoja 3: Lima → Londres (A13: cambio de hoja en vez de 10 carteles a la vista)
S = Esc("s07", "IV · quién lo contó, y hacia Londres", 1, "de «alguien repitió la defensa y Quiroz la desmintió» a «una parte de la deuda inflada en Lima iba a cruzar el mar»",
        "dos fichas (tesis y libro) con el aire que les toca; el último vale cruza hacia Londres y todo queda en negro con la tarjeta del próximo episodio")
A = S.A
S.pz("HIST", "ficha", 1855, -300, Y7a, 600, "Algunos historiadores", titulo="«ALGUNOS HISTORIADORES SE HAN HECHO ECO DE LA INTERESADA JUSTIFICACIÓN QUE ECHENIQUE HICIERA»", ref="Q, P. 173", tam=24, rot=-1)
S.pz("CUETO", "tira", 1855, 400, Y7a, 560, "la historiografía aseguraba", texto="SEGÚN EL PRÓLOGO DE MARCOS CUETO", ref="Q, PP. 17-18", tam=24, rot=1)
S.plano(A("Algunos historiadores") - 0.3, ["HIST", "CUETO"], emax=1.2, dura=1.0, peso="pesado", motivo="la escena abre en su hoja: la justificación que algunos repitieron (C13)")
S.pz("LUJOS", "tira", 1855, 400, Y7b, 480, "derrochado en lujos", texto="LA RIQUEZA, DERROCHADA EN LUJOS", ref="Q, P. 18", tam=24, rot=-1)
S.pz("TESIS", "ficha", 1855, -300, Y7b, 480, "Quiroz encontró que se había exagerado el valor de la deuda", titulo="1980 · TESIS DE QUIROZ", texto="EL VALOR DE LA DEUDA SE HABÍA EXAGERADO", ref="CUETO, PP. 17-18", tam=26, rot=1)
# C22: Quiroz con su tesis (el guion lo pide) y el tachón del corrector sobre «derrochada en lujos» cuando la voz dice lo que encontró
S.pz("QZ7", "foto", 1855, -720, Y7b, 190, "Quiroz encontró que se había exagerado", src=QUIROZ, persona="quiroz", origen=1024, pie="ALFONSO QUIROZ", rot=-1.5)
S.mod("LUJOS", "encontró que se había exagerado", desfase=0.6, tacha={"en": None})
S.pz("LIBRO87", "ficha", 1855, 100, Y7b + 20, 480, "La deuda defraudada, el título de este episodio", titulo="1987 · LA DEUDA DEFRAUDADA", texto="LA TESIS, PUBLICADA COMO LIBRO", ref="Q, N. 113", tam=26, rot=-1)
S.pz("LIBCUERO", "recorte", 1855, 420, Y7b + 40, 170, "La deuda defraudada, el título de este episodio", desfase=0.4, src=RC + "libro-cuero.png", prop=prop(RC + "libro-cuero.png"), z=55, rot=4, cam=False)
S.hito("h-libro-quiroz", "La deuda defraudada, el título de este episodio", barra=None)
S.pz("MURR", "ficha", 1855, -300, H7c, 480, "a la casa de comercio Murrieta, de Londres", titulo="LIMA · 10 DE SEPTIEMBRE DE 1852", texto="CARTA A LA CASA MURRIETA, DE LONDRES", sub="RECREACIÓN", ref="Q, N. 139", tam=26, rot=1)
S.hito("h-carta-murrieta", "a la casa de comercio Murrieta, de Londres", barra=None)
S.pz("ARR49", "tira", 1855, 250, H7c, 480, "el arreglo de la deuda con Londres de mil ochocientos cuarenta y nueve", texto="1849 · ARREGLO DE LA DEUDA EXTERNA", ref="Q, P. 178", tam=24, rot=-1)
S.plano(A("el ministro al que La Fuente le pidió firmar") - 0.2, ["MEND"], emax=1.6, dura=1.6, peso="pesado", motivo="vuelve Mendiburu entre las dos cartas de La Fuente (Ep. 3, ESC 4)")
S.hito("h-mision-mendiburu", "Echenique lo envió a Londres", barra=None)
S.rotulo_abajo(1853, "MENDIBURU A LONDRES", S.A("Echenique lo envió a Londres"), S.A("parte de la deuda que se infló en Lima") - 0.2, iconos=[UT + "contrato-emprestito.png"], fila=0, ancla="centro", corcho=True)
# C22 (composición: A, los dos encargos en espejo sobre 960): dos sobres (imágenes, ya no tiras que describen un sobre que no está); del segundo asoma un vale
S.pz("SOB1", "imagen", 1855, -300, H7d, 300, "Uno era renegociar aquel arreglo", src=UT + "sobre-pago.png", aspecto=asp(UT + "sobre-pago.png"), pie="RENEGOCIAR EL ARREGLO DE 1849", ref="Q, P. 179", recreacion=True, rot=-1.5)
S.pz("SOB2", "imagen", 1855, 300, H7d, 300, "el otro tenía que ver con estos mismos vales", src=UT + "sobre-pago.png", aspecto=asp(UT + "sobre-pago.png"), pie="ESTOS MISMOS VALES", ref="Q, P. 179", recreacion=True, rot=1.5)
S.pz("VALESOB", "recorte", 1855, 330, H7d - 110, 150, "el otro tenía que ver con estos mismos vales", desfase=0.4, src=UT + "vale.png", prop=prop(UT + "vale.png"), z=70, rot=-12, cam=False)
# «iba a cruzar el mar»: Lima → Londres, con una flecha de dinero; el último vale cruza y la mitad queda escrita, chica (C07)
# cuadros del 5 dic.: anclado a «iba a cruzar el mar», el viaje entraba 1,7 s antes del negro de la pregunta y no se leía. Ahora Lima entra con «la deuda
# que se infló en Lima» (≈ 4 s a la vista). MITAD sale: la voz dice «parte», no «la mitad», y el libro da 50 % (p. 172) y 46 % (p. 180) (fe §3)
S.pz("LIMA7", "tira", 1855, -420, H7e, 220, "parte de la deuda que se infló en Lima", desfase=0.3, texto="LIMA", tam=28, rot=-1)
S.pz("VALEFIN", "imagen", 1855, 100, H7e + 90, 220, "parte de la deuda que se infló en Lima", desfase=0.8, src=UT + "vale.png", aspecto=asp(UT + "vale.png"), recreacion=True, rot=3)
S.pz("LOND7", "tira", 1855, 620, H7e, 260, "parte de la deuda que se infló en Lima", desfase=1.3, texto="LONDRES", sub="MENDIBURU, 1853", ref="Q, P. 179", tam=28, rot=1)
S.fl("LIMA7", "LOND7", "dinero", "", "parte de la deuda que se infló en Lima", desfase=1.6, foco=5.0)
S.plano(A("parte de la deuda que se infló en Lima") - 0.2, ["LIMA7", "LOND7", "VALEFIN"], emax=1.0, dura=1.2, peso="pesado", motivo="el viaje: de Lima a Londres, con el último vale en medio")
fin_ext, _ = EP.respiro(S.s, "acreedores de fuera")
# A7: la pregunta que se lleva el Ep. 4, una sola vez, sobre negro y en grande; el negro sigue sin corte hasta la tarjeta del próximo episodio
t_q4 = S.A("Cómo podía un vale")
t_neg = round(fin_ext + 0.2, 2)
negro(S, t_q4 - 0.15, t_neg + 0.6, ["¿Cómo podía un vale que se pagaba aquí", "volverse una deuda con acreedores de fuera?"], size=86, clase="cita")
S.encima += PZ.cierre_negro(t_neg, S.fin, "EL LAVADO", sobre="PRÓXIMO EPISODIO", t_titulo=round(t_neg + 1.4, 2))
S.rotulos = []
S.cierra()
