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

# ══════════ s00 · fuera de plazo (el gancho) ══════════
S = Esc("s00", "I · por qué justo entonces: el caso", 4, "de «una deuda es una deuda» a «un reclamo vencido se aprobó por más de lo pedido, y la deuda entera creció casi cinco veces justo cuando había con qué pagarla»",
        "el caso sin nombres ni cifra: la cifra es un hueco en el sello; paga la ESC 3. La pregunta suena hacia el segundo 17, después del caso (gancho_youtube_2026-12-04)")
A = S.A
S.tiende = 0.6
S.hito("h-aviso-plazo-novoa", "está fuera de plazo", barra=None)
foto(S, "ECH0", "echenique", 1852, -330, YP, "El presidente del Perú", rot=-1.5)
foto(S, "ELI0", "elias", 1852, 40, YP, "un intermediario", rot=1.5)
S.pz("FUERA", "ficha", 1852, -150, Y2, 360, "está fuera de plazo", desfase=0.2, titulo="FUERA DE PLAZO", texto="EL RECLAMO YA VENCIÓ", sub="Q, P. 171, N. 112", tam=30, filete="#b3261e", rot=-1)
S.pz("RELOJ", "recorte", 1852, -420, Y2 + 20, 120, "está fuera de plazo", desfase=0.5, src=RC + "reloj-bolsillo.png", prop=prop(RC + "reloj-bolsillo.png"), z=60, rot=-6, cam=False)
S.pz("CARP", "ficha", 1852, 330, Y2 - 30, 340, "aprueba ese reclamo", desfase=0.2, titulo="EL EXPEDIENTE", texto=["SUMA APROBADA: ________"], sub="RECLAMO ATADO EN UNA CARPETA", tam=28, rot=1.5)
S.mod("CARP", "aprueba ese reclamo", desfase=0.5, sello={"texto": "APROBADO", "en": None})
S.hito("h-aprobacion-novoa", "aprueba ese reclamo", barra=None)
S.pz("PED", "tira", 1852, 620, Y3, 300, "mucho más de lo pedido", desfase=0.1, texto="LO PEDIDO", tam=28, rot=-1)
S.fl("PED", "CARP", "dinero", "MÁS DE LO PEDIDO", "mucho más de lo pedido", desfase=0.5, foco=6.0)
S.pz("PREG", "ficha", 1851, -420, Y3, 520, "Cómo se infló la deuda", desfase=0.0, titulo="¿CÓMO SE INFLÓ LA DEUDA?", texto="JUSTO CUANDO HABÍA CON QUÉ PAGARLA", sub="LA PREGUNTA DEL EPISODIO", tam=32, filete="#b3261e", rot=-1.2)
S.plano(A("Cómo se infló la deuda") - 0.2, ["PREG"], emax=1.35, dura=1.0, motivo="la pregunta, sola y en foco, después del caso")
S.pz("SACO", "recorte", 1852, 660, Y2 - 40, 170, "había con qué pagarla", src=UT + "saco-guano-abierto.png", prop=prop(UT + "saco-guano-abierto.png"), z=60, rot=-3, cam=False)
S.fl("SACO", "CARP", "dinero", "", "había con qué pagarla", desfase=0.5, foco=5.0)
S.hito("h-saldo-1851", "pasó de cinco")
S.pz("PILA51", "recorte", 1851, 200, Y4, 170, "pasó de cinco", src=UT + "pila-vales.png", prop=prop(UT + "pila-vales.png"), z=50, cam=True)
S.pz("T51", "tira", 1851, 200, Y4 + 150, 300, "pasó de cinco", desfase=0.3, texto="1851 · 5 MILLONES DE PESOS", tam=26, rot=-1)
S.hito("h-saldo-1852", "a veinticuatro millones de pesos")
S.pz("PILA52", "recorte", 1852, 150, Y4, round(170 * 4.8 ** 0.5), "a veinticuatro millones de pesos", src=UT + "pila-vales.png", prop=prop(UT + "pila-vales.png"), z=50, cam=True)
S.pz("T52", "tira", 1852, 150, Y4 + 270, 420, "a veinticuatro millones de pesos", desfase=0.3, texto=["1852 · 24 MILLONES DE PESOS", "DEUDA INTERNA RECONOCIDA"], sub="≈ 4,8 VECES · CÁLCULO NUESTRO · Q, P. 170", tam=26, filete="#b3261e", rot=1)
S.pz("FOLIO", "recorte", 1852, 520, Y4 + 20, 160, "reclamo no fue un caso suelto", src=UT + "folio-reclamo.png", prop=prop(UT + "folio-reclamo.png"), z=70, rot=8, desde=[0, -220], cam=True)
S.plano(S.fin - 3.4, ["PILA51", "PILA52", "FOLIO"], emax=1.0, dura=1.8, peso="solemne", motivo="cierra la escena: las dos pilas a la misma escala y el folio que se asienta sobre la pila (lo recoge la ESC 1)")
S.rotulos = []
S.cierra()


# ══════════ s01 · papeles viejos ══════════
S = Esc("s01", "I · por qué justo entonces: el guano y la ley", 3, "de «el guano resolvió las deudas» a «el guano les puso precio a unos papeles que no valían nada, y el gobierno que iba a aprobarlos lo presidía un hombre con gastos que no podía cubrir»",
        "retorno con cambio: la cámara entra en el folio polvoriento del gancho; el mundo de Chincha es una foto con figuras que actúan (§25.3); el reloj de bolsillo sobre la carpeta se queda en el corcho para la ESC 3 y la ESC 5")
A = S.A
S.plano(A("no era un préstamo nuevo") - 0.2, ["FOLIO"], emax=2.2, dura=1.4, peso="pesado", motivo="«no era un préstamo nuevo: eran papeles viejos»: la cámara entra, `pesado`, en el folio polvoriento del gancho")
S.pz("GUERRA", "ficha", 1849, -430, YP, 400, "deudas de la guerra de independencia", titulo="GUERRA DE INDEPENDENCIA", texto="EXPROPIACIONES Y PRÉSTAMOS FORZOSOS", sub="Q, P. 169", tam=26, rot=-1)
S.pz("RECLAMO", "ficha", 1849, 40, YP + 10, 340, "Imagina que", titulo="RECLAMO", texto="EJEMPLO: EL GANADO QUE SE LLEVÓ EL EJÉRCITO", sub="BONILLA, PP. 20-21", tam=26, filete="#b3261e", rot=1)
S.pz("GANADO", "recorte", 1849, 400, YP + 40, 380, "Imagina que", desfase=0.2, src=PZ.cuadros_figura("ganado-camina")[0][0], prop=0.5, z=45, desde=[-260, 0], cam=False,
     figuras=[dict(f, dy=f["dy"] + 60) for f in PZ.grupo([("ganado-camina", 0, 1, False)], 190, cps=8)])
S.quita("GANADO", round(A("quedó debiéndote") + 1.6, 2))     # el ganado sale del cuadro; queda el papel
S.pz("BILLETE", "recorte", 1849, -430, Y2, 170, "casi no valieron nada", src=RC + "billete-gobierno.png", prop=prop(RC + "billete-gobierno.png"), z=55, rot=-5, cam=False)
S.pz("DEPREC", "tira", 1849, -150, Y2 + 30, 420, "casi no valieron nada", desfase=0.3, texto="BILLETES «EXTREMADAMENTE DEPRECIADOS»", sub="Q, P. 169", tam=26, rot=-1)
S.pz("CHINCHA", "ficha", 1849, 330, Y2, 360, "las islas de Chincha", titulo="ISLAS DE CHINCHA", texto="FRENTE A PISCO", sub="CANCINO (1950)", tam=28, rot=1.5)
cv = fondo_img(rec(FO + "fondo-chincha-limpio.jpg"), w=2040, z=-0.25, nivel=0.9)
fin_brazos, sig_brazos = EP.respiro(S.s, "sometidos a trabajo forzoso")
chi = [cv] + [PZ.figura(a, x, 960, 400, A("muchos brazos") + 0.2 + 0.3 * i, semilla=i + 1, z=0.3) for i, (a, x) in enumerate((("chino-carga", 560), ("esclavizado-barreta", 940), ("trabajador-barreta", 1300), ("preso-carretilla", 1650)))]
S.ventana("V_CHINCHA", 1849, 700, "LAS ISLAS DE CHINCHA", chi, "muchos brazos", sig_brazos - 0.2, rot="CHINCHA · EL GUANO")
S.hito("h-arreglo-londres", barra=None)
S.pz("DEUDAINT", "tira", 1850, -380, Y3, 520, "la deuda interna", texto=["DEUDA INTERNA:", "LA QUE EL ESTADO TENÍA CON GENTE DEL PAÍS"], tam=28, filete="#b3261e", rot=-1)
S.hito("h-ley-consolidacion", barra=None)
S.pz("LEY", "ficha", 1850, 80, YP, 380, "para ordenar la deuda interna", desfase=0.2, titulo="16 DE MARZO DE 1850", texto="LEY DE CONSOLIDACIÓN", sub="Q, P. 170, N. 111", tam=28, rot=-1)
foto(S, "CASTILLA", "castilla", 1850, 520, YP, "Ramón Castilla", pie="CASTILLA · 1845-1851", w=200, rot=2)
S.pz("EXPED", "ficha", 1850, 40, Y2 + 30, 340, "una carpeta, el expediente", titulo="EXPEDIENTE", texto=["EL RECLAMO, EN UNA CARPETA ATADA"], tam=26, rot=1)
S.pz("CONSOL", "tira", 1850, 480, Y2 + 30, 560, "se le llamó consolidación", texto=["CONSOLIDAR: REVISAR UN RECLAMO VIEJO", "Y FIJAR CUÁNTO RECONOCE EL ESTADO"], sub="Q, PP. 169-170", tam=26, rot=-1)
S.pz("PLAZO", "tira", 1850, -380, Y3 + 160, 320, "un plazo oficial", texto="PLAZO OFICIAL", sub="Q, P. 171", tam=28, filete="#b3261e", rot=1)
S.pz("VALE", "imagen", 1851, -330, Y3 + 20, 300, "entregaba un vale", src=UT + "vale.png", aspecto=asp(UT + "vale.png"), pie="OBLIGACIÓN DEL ESTADO · GANA INTERESES", recreacion=True, rot=-2)
S.pz("QUIROZ", "foto", 1853, 400, YP, 190, "Alfonso Quiroz", src=QUIROZ, persona="quiroz", origen=1024, pie="ALFONSO QUIROZ", rot=1.5)
S.expresion("QUIROZ", "neutral")
S.pz("MIDAS", "tira", 1851, 130, Y3 + 40, 640, "toque de Midas", texto=["«EL TOQUE DE MIDAS DE LA CONSOLIDACIÓN»", "MIDAS: EL REY DEL MITO QUE VOLVÍA ORO LO QUE TOCABA"], sub="Q, P. 170", tam=26, filete="#b3261e", rot=1)
S.hito("h-echenique-asume", barra=None)
S.mod("ECH0", "asumió la presidencia José Rufino Echenique", desfase=0.2, pie="ECHENIQUE")
S.pz("CARGO_E", "tira", 1851, -140, Y2 + 150, 330, "asumió la presidencia José Rufino Echenique", desfase=0.3, texto="PRESIDENTE · 1851-1855", sub="Q, P. 551", tam=26, rot=-1)
S.pz("GASTO", "ficha", 1851, 660, Y2 + 100, 380, "había gastado en la elección", titulo="GASTÓ EN LA ELECCIÓN", texto="MÁS DE LO QUE PODÍA GANAR COMO PRESIDENTE", sub="Q, P. 168, N. 108", tam=26, rot=1)
S.hito("h-testimonio-clay", barra=None)
foto(S, "CLAY", "clay", 1851, 700, Y3 + 40, "Randolph Clay", pie="CLAY · DIPLOMÁTICO EE. UU.", w=190, bando="denuncio", rot=-1.5)
S.pz("CASAS", "ficha", 1851, 330, Y3 + 400, 400, "los comerciantes que vendían el guano", titulo="CASAS DEL GUANO", texto="VENDEN EL GUANO Y ADELANTAN DINERO", sub="Q, PP. 164-168", tam=26, rot=1)
S.pz("CITA_C", "tira", 1851, 700, Y3 + 400, 600, "préstamos personales", desfase=0.5, texto=["«ASEGURAR LA INFLUENCIA DEL NUEVO PRESIDENTE", "MEDIANTE PRÉSTAMOS PERSONALES»"], sub="CLAY, 8 DE FEB. DE 1851", ref="Q, P. 168", tam=24, rot=-1)
S.cuenta("h-arreglo-londres", "h-testimonio-clay", ancla="asumió la presidencia José Rufino Echenique")
S.plano(S.fin - 3.4, ["LEY", "VALE", "ECH0", "CLAY", "MIDAS"], emax=0.9, dura=2.0, peso="solemne", motivo="cierra la escena: el corcho con lo que clavó (papeles dormidos, ley, vale y el presidente con gastos)")
S.rotulos = []
S.cierra()


# ══════════ s02 · los dos huecos de la ley ══════════
S = Esc("s02", "I · por qué justo entonces: los dos huecos", 2, "de «pagar las deudas es una buena idea» a «una buena idea con dos huecos, y lo que entró por ellos tiene un nombre: corrupción»",
        "una idea por cuadro; los carteles de la idea buena salen antes de que entren las dos llaves; las cuatro manos van una por palabra en una fila (§25.3)")
A = S.A
S.pz("CIRC", "tira", 1850, -380, Y3 + 420, 700, "el crédito público", texto=["PRÉSTAMO  →  PAGO  →  CONFIANZA"], sub="«UN FUNDAMENTO IMPORTANTE DEL CRÉDITO PÚBLICO MODERNO EN EL PERÚ»", ref="Q, P. 169", tam=28, rot=-1)
S.quita("CIRC", round(A("Pero la ley dejó dos huecos") + 0.2, 2))
S.pz("LEY2", "ficha", 1850, 80, Y3 + 420, 380, "Pero la ley dejó dos huecos", titulo="LEY DE CONSOLIDACIÓN", texto="1850", ref="Q, P. 170", tam=28, rot=1)
S.pz("HUECO1", "tira", 1850, -380, Y4 + 130, 520, "reconocer reclamos mal sustentados", texto=["SIN REGLA CLARA:", "DEUDAS MAL SUSTENTADAS"], tam=26, filete="#b3261e", rot=-1)
S.pz("HUECO2", "tira", 1850, 520, Y4 + 130, 420, "traspasarlos de una persona a otra", texto=["SIN REGLA CLARA:", "TRASPASO"], tam=26, filete="#b3261e", rot=1)
S.pz("ESPEC", "tira", 1851, 540, Y3 + 260, 600, "el especulador", texto=["ESPECULADOR:", "COMPRA BARATO PARA COBRAR CARO"], ref="Q, P. 170", tam=26, rot=-1)
S.pz("PLATA", "recorte", 1851, 120, Y4 + 130, 150, "por muy poco", src=RC + "bolsa-monedas.png", prop=prop(RC + "bolsa-monedas.png"), z=55, rot=4, cam=False)
S.pz("SELLO2", "ficha", 1851, 330, Y4 + 130, 300, "muchas veces mayor", titulo="RECONOCIDO POR", texto="MUCHAS VECES MÁS", ref="Q, PP. 170-171", tam=26, filete="#b3261e", rot=1)
S.pz("M1", "ficha", 1851, -420, Y4 + 420, 250, "Alguien lo vendía barato", titulo="1", texto="VENDE BARATO", tam=24, rot=-1)
S.pz("M2", "ficha", 1851, -120, Y4 + 420, 250, "otro lo compraba", titulo="2", texto="COMPRA", tam=24, rot=1)
S.pz("M3", "ficha", 1851, 180, Y4 + 420, 250, "un tercero movía el expediente", titulo="3", texto="MUEVE EL EXPEDIENTE", tam=24, rot=-1)
S.pz("M4", "ficha", 1851, 480, Y4 + 420, 250, "un funcionario lo aprobaba", titulo="4", texto="APRUEBA", tam=24, filete="#b3261e", rot=1)
S.pz("EJEMPLO", "tira", 1851, 80, Y4 + 600, 360, "cuatro manos", texto="EJEMPLO DE RECORRIDO", sub="RECONSTRUCCIÓN", ref="Q, PP. 170-171", tam=24, rot=0)
S.pz("CORR", "ficha", 1852, 700, YP, 520, "corrupción", titulo="CORRUPCIÓN", texto=["FUNCIONARIOS COLUDIDOS CON INTERESES PRIVADOS"], ref="Q, P. 38", tam=28, filete="#b3261e", rot=-1)
S.plano(S.fin - 3.0, ["LEY2", "HUECO1", "HUECO2", "CORR"], emax=0.9, dura=2.0, peso="solemne", motivo="cierra la sección I: el corcho con la ley, sus dos huecos y la palabra")
S.rotulos = []
S.cierra()


# ══════════ s03 · el expediente de Novoa ══════════
S = Esc("s03", "II · el expediente de Novoa", 5, "de «así funcionaba» a «así se aprobó un reclamo que el presidente había dado por vencido, y lo que la reclamante recibió fue una parte chica»",
        "el caso del gancho con nombres y cifra; el acta de Novoa se llena con la voz y se sella CONTINÚA; el único silencio del episodio (2 s) deja la cifra sola")
A = S.A
S.hito("h-reclamo-novoa", "Ignacia Novoa de Arredondo", barra=None)
foto(S, "NOVOA", "novoa", 1854, 1350, YP + 40, "Ignacia Novoa de Arredondo", pie="IGNACIA NOVOA DE ARREDONDO", w=210, rot=-1.5)
S.pz("HACIENDA", "tira", 1854, 150, YP + 20, 340, "una hacienda expropiada", texto="RECLAMO POR UNA HACIENDA EXPROPIADA", ref="Q, P. 171, N. 112", tam=26, rot=1)
S.pz("QUIN", "ficha", 1854, 560, YP, 380, "quinientas personas esclavizadas", titulo="500 PERSONAS ESCLAVIZADAS", texto="CONTADAS ENTRE LOS BIENES DE LA HACIENDA", ref="Q, P. 171", tam=28, filete="#b3261e", rot=-1)
S.quita("QUIN", round(A("En el Perú la esclavitud") + 0.1, 2))
S.hito("h-abolicion", "se abolió recién en mil ochocientos cincuenta y cuatro", barra=None)
S.pz("ABOL", "ficha", 1854, 960, YP, 430, "se abolió recién en mil ochocientos cincuenta y cuatro", titulo="3 DE DICIEMBRE DE 1854", texto="HUANCAYO · SE ABOLE LA ESCLAVITUD", ref="Q, P. 181", tam=26, rot=-1)
S.mod("ELI0", "El intermediario era Domingo Elías", desfase=0.2, pie="DOMINGO ELÍAS · CAPITALISTA")
S.pz("PEDIDO", "ficha", 1854, 150, Y2 + 120, 400, "entre quinientos mil y seiscientos mil", titulo="PEDIDO", texto="500 000 - 600 000 PESOS", ref="Q, P. 171", tam=28, rot=-1)
S.equivale("PEDIDO", "≈ 46-65 MILLONES DE SOLES DE HOY*", "entre quinientos mil y seiscientos mil pesos", nota="larga")
S.pz("COMIS", "tira", 1854, 560, Y2 + 120, 360, "a cambio de una comisión", texto="COMISIÓN ESPERADA · 200 000", tam=26, rot=1)
S.pz("VENC", "ficha", 1854, 960, Y2 + 120, 360, "no había cumplido el plazo oficial", titulo="FUERA DE PLAZO", texto="EL RECLAMO YA VENCIÓ", tam=28, filete="#b3261e", rot=-1)
S.pz("APR", "ficha", 1854, 180, Y3 + 120, 420, "novecientos cuarenta y ocho mil quinientos", desfase=0.2, titulo="APROBADO", texto="948 500 PESOS EN VALES", ref="Q, P. 171", tam=34, filete="#b3261e", rot=1)
S.hito("h-aprobacion-novoa", "el gobierno aprobó el expediente", barra=None)
S.pz("VECES", "tira", 1854, 660, Y3 + 130, 560, "una vez y media", texto=["1,58 VECES 600 000", "1,90 VECES 500 000"], sub="CÁLCULO NUESTRO", tam=26, rot=-1)
foto(S, "TORR", "torrico", 1854, -250, Y3 + 120, "Juan Crisóstomo Torrico", pie="TORRICO · MINISTRO", w=200, bando="investigado", rot=-1.5)
S.hito("h-intervencion-torrico", "Juan Crisóstomo Torrico", barra=None)
S.pz("INTERV", "tira", 1854, -250, Y3 + 370, 360, "le aseguró a Novoa", desfase=0.3, texto=["SOLO CON SU INTERVENCIÓN", "PODÍA APROBARSE"], ref="Q, P. 171", tam=24, rot=1)
S.hito("h-primera-carta-elias", "publicó dos cartas a Echenique", barra=None)
S.pz("PERIO", "recorte", 1854, -200, Y4 + 140, 260, "publicó dos cartas a Echenique", src=UT + "periodico.png", prop=prop(UT + "periodico.png"), z=55, rot=-3, cam=False)
S.pz("AGOSTO", "tira", 1854, 220, Y4 + 140, 440, "publicó dos cartas a Echenique", desfase=0.3, texto="AGOSTO DE 1853 · DOS CARTAS A ECHENIQUE", sub="RECREACIÓN", ref="Q, P. 172, N. 114", tam=24, rot=1)
S.hito("h-segunda-carta-elias", "En la segunda contó el caso de Novoa", barra=None)
S.pz("CARTA2", "tira", 1854, 220, Y4 + 330, 440, "En la segunda contó el caso de Novoa", texto="CARTA DEL 16 DE AGOSTO DE 1853", ref="Q, N. 112", tam=26, filete="#b3261e", rot=-1)
S.pz("RECIB", "ficha", 1854, 700, Y4 + 140, 420, "ciento ochenta mil pesos", titulo="NOVOA RECIBIÓ", texto="PROBABLEMENTE ≈ 180 000 EN VALES", ref="Q, N. 113", tam=28, rot=1)
S.acta(A("no hizo nada para llevar a juicio") - 4.2, "investigado", "EL RECLAMO DE NOVOA", MED("novoa"),
       [("NOMBRE", "IGNACIA NOVOA DE ARREDONDO"), ("PEDÍA", "500 000 A 600 000 PESOS"), ("SE APROBÓ", "948 500 PESOS EN VALES"), ("RECIBIÓ", "PROBABLEMENTE ≈ 180 000"), ("FUENTE", "QUIROZ, PP. 171-172")],
       sello="CONTINÚA")
S.plano(S.fin - 3.4, ["PEDIDO", "APR", "RECIB"], emax=1.0, dura=2.2, peso="solemne", motivo="cierra la escena: se releen los tres importes a la vez (pedido, aprobado y recibido)")
S.rotulos = []
S.cierra()


# ══════════ s04 · «me los firmara de preferencia» ══════════
Ya, Yb, Yc, Yd = 1960, 2210, 2460, 2710          # el corcho sigue creciendo hacia abajo: esta escena cuelga debajo de las anteriores
S = Esc("s04", "II · las cartas de La Fuente y el grabado", 4, "de «¿quiénes más?» a «los coroneles, el suegro y un grabado de Lima que retrató a Torrico»",
        "cada carta es un papel; las citas textuales van iluminadas dentro de la carta; la secuencia de los gallinazos es la pieza grande de la escena (transición de 8 s y después el recorrido hasta el cigarro)")
A = S.A
foto(S, "LF", "la-fuente", 1853, -300, Ya, "Antonio Gutiérrez de la Fuente", pie="LA FUENTE · MARISCAL", w=210, bando="investigado", rot=-1.5)
S.pz("ACUS", "tira", 1853, 130, Ya, 380, "acusado de conspiración y de apropiarse de fondos públicos", texto="ABRIL DE 1831 · ACUSACIÓN", ref="Q, P. 153, N. 66", tam=26, filete="#b3261e", rot=1)
S.pz("PECU", "tira", 1853, 560, Ya, 520, "apropiarse de fondos públicos", desfase=0.4, texto=["PECULADO: APROPIARSE DE LOS", "FONDOS PÚBLICOS QUE UNO ADMINISTRA"], ref="DLE", tam=24, rot=-1)
S.pz("VUELVE", "tira", 1853, 130, Yb - 40, 420, "regresó al gobierno", texto="VOLVIÓ AL GOBIERNO", ref="Q, PP. 158 Y 174", tam=26, rot=1)
foto(S, "MEND", "mendiburu", 1853, -300, Yb + 40, "Manuel de Mendiburu", pie="MENDIBURU · HACIENDA", w=200, rot=1.5)
S.pz("ENERO", "ficha", 1853, 500, Yb + 20, 400, "le escribió al ministro de Hacienda", titulo="LIMA · 7 DE ENERO DE 1852", texto="CARTA AL MINISTRO", ref="Q, P. 174, N. 121", tam=26, rot=-1)
S.hito("h-carta-la-fuente-enero", "le escribió al ministro de Hacienda", barra=None)
S.pz("VALES98", "imagen", 1853, 1000, Yb, 300, "eran de otros dos hombres", src=UT + "vale.png", aspecto=asp(UT + "vale.png"), pie="98 000 PESOS · CARRIÓN · ALBERTINI", recreacion=True, ref="Q, N. 121", rot=2)
S.pz("PREFER", "tira", 1853, 130, Yc, 640, "me los firmara de preferencia", texto="«ME LOS FIRMARA DE PREFERENCIA»", sub="U.: USTED", ref="Q, P. 174, N. 121", tam=28, filete="#b3261e", rot=-1)
S.hito("h-carta-la-fuente-junio", "En junio le escribió otra vez", barra=None)
S.pz("JUNIO", "ficha", 1853, 700, Yc, 400, "En junio le escribió otra vez", titulo="LIMA · 3 DE JUNIO DE 1852", texto="SEGUNDA CARTA", ref="Q, P. 175, N. 121", tam=26, rot=1)
S.pz("PERT", "tira", 1853, 1100, Yc, 600, "me pertenecen a mí exclusivamente", texto="«ME PERTENECEN A MÍ EXCLUSIVAMENTE»", sub="RECREACIÓN", ref="Q, N. 121", tam=24, filete="#b3261e", rot=-1)
S.pz("OFIC", "ficha", 1853, 130, Yd, 460, "En enero decía que unos vales eran de otros", desfase=0.3, titulo="82 500 PESOS EN VALES", texto="REGISTRO OFICIAL", ref="Q, N. 121", tam=26, rot=1)
foto(S, "TRIS", "tristan", 1853, 1400, Yd + 120, "Pío Tristán", pie="PÍO TRISTÁN", w=190, rot=1.5)
S.pz("T124", "tira", 1853, 1400, Yd + 330, 400, "Pío Tristán", desfase=0.4, texto="124 000 PESOS EN VALES", ref="Q, P. 175", tam=26, rot=-1)
g0 = A("un grabado de Lima retrató a Torrico en una carroza")
G_ANCHO, G_Y, G_DX = 1000, Yd + 900, 500
GR = dict(aspecto=1.778, recreacion=True)
S.pz("GAL1", "imagen", 1853, G_DX, G_Y, G_ANCHO, "un grabado de Lima retrató a Torrico en una carroza", src=GAL + "gallinazos-1-transicion-8s.mp4", pie="CÁNDIDO · ADEFESIOS · LIMA, 1855 · BNP", ref="Q, P. 159, FIG. 3", libre=True,
     video={"desde": 0, "pieHasta": round(g0 + 4.2, 2), "recreacionDesde": round(g0 + 4.2, 2)}, **GR)
S.pz("GAL2", "imagen", 1853, G_DX, G_Y, G_ANCHO, "un grabado de Lima retrató a Torrico en una carroza", en=round(g0 + 8.0, 2), motivo="la segunda mitad de la secuencia: el recorrido continúa al terminar la transición, sin que se note el empalme",
     src=GAL + "gallinazos-2-animacion-15s.mp4", libre=True, video={"desde": 3, "corte": True, "inicio": round(g0 + 8.0, 2)}, **GR)
S.quita("GAL1", round(g0 + 8.0, 2))
S.plano(g0 - 0.2, ["GAL1"], emax=1.0, dura=1.4, peso="pesado", motivo="el grabado: la cámara lo toma entero y se queda hasta el cigarro (la pieza lleva 23 s de video)")
S.plano(S.fin - 3.0, ["PREFER", "PERT", "OFIC", "GAL2"], emax=0.7, dura=2.0, peso="solemne", motivo="cierra la sección II: el corcho con las cartas, el registro oficial y el grabado")
S.rotulos = []
S.cierra()


# ══════════ s05 · la cuenta y los consolidados ══════════
Ye, Yf, Yg, Yh = 1960, 2210, 2460, 2710          # debajo de las pilas del gancho, a la izquierda de las cartas de La Fuente
S = Esc("s05", "III · la cuenta y los consolidados", 4, "de «hubo expedientes fraudulentos antes de cada plazo» a «así se infló la deuda: el guano puso precio, y los especuladores consiguieron que el Estado reconociera sumas mucho mayores»",
        "vuelven las dos pilas del gancho, a la misma escala; la regla de cien casillas dice lo que son los 16; la palabra del episodio va sola, a pantalla completa")
A = S.A
S.hito("h-plazo-junio", "uno en junio", barra=None)
S.pz("JUN", "tira", 1849, -400, Ye, 400, "uno en junio", texto="JUNIO DE 1852 · PLAZO", ref="Q, P. 170", tam=26, rot=-1)
S.hito("h-plazo-octubre", "otro en octubre", barra=None)
S.pz("OCT", "tira", 1849, 60, Ye, 420, "otro en octubre", texto="OCTUBRE DE 1852 · PLAZO", ref="Q, P. 170", tam=26, filete="#b3261e", rot=1)
S.plano(A("La deuda interna reconocida pasó de cinco") - 0.2, ["PILA51", "PILA52"], emax=0.9, dura=1.6, peso="pesado", motivo="vuelven las dos pilas del gancho a la misma escala: la cuenta")
S.pz("DOC", "tira", 1849, -400, Yf, 520, "los documentos de la consolidación", texto="DOCUMENTACIÓN DE LA CONSOLIDACIÓN", ref="Q, P. 172", tam=24, rot=-1)
S.pz("NOTAR", "tira", 1849, 200, Yf, 420, "registros de los notarios", texto="REGISTROS NOTARIALES", ref="UP 2020, PP. 124-125", tam=24, rot=1)
casillas = ["■" * 16 + "□" * 34, "□" * 50]
S.pz("REG16", "tira", 1849, -400, Yg, 860, "aproximadamente dieciséis de cada cien pesos", texto=["16 DE CADA 100 PESOS: A FUNCIONARIOS CORRUPTOS Y SUS SECUACES", *casillas], ref="Q, P. 172, N. 116", tam=22, filete="#b3261e", rot=-1)
S.pz("REG30", "ficha", 1849, 520, Yg, 520, "aproximadamente dieciséis de cada cien pesos", desfase=0.5, titulo="MÁS DEL 30 % · POR COMISIONES ILEGALES", texto="MISMA BASE · NO SE SUMAN", ref="Q, N. 116", tam=24, rot=1)
S.pz("CONSOLID", "ficha", 1849, -50, Yh, 900, "los consolidados", titulo="LOS CONSOLIDADOS", texto="PERSONAS VINCULADAS A LA CORRUPCIÓN O EL ROBO POLÍTICO", ref="Q, P. 174, N. 119", tam=46, filete="#b3261e", rot=0)
S.quita("CONSOLID", round(A("En el pie del grabado de su libro") + 0.3, 2))
S.plano(A("los consolidados") - 0.2, ["CONSOLID"], emax=1.5, dura=1.0, peso="solemne", motivo="la palabra del episodio, quieta y sola, a pantalla completa")
S.pz("GRAB2", "imagen", 1849, 700, Yh, 640, "En el pie del grabado de su libro", src=GAL + "gallinazos-readaptacion-1080.png", aspecto=1.778, pie="«CABECILLA DE LOS CONSOLIDADOS»", recreacion=True, ref="Q, P. 159, FIG. 3", libre=True, rot=1)
S.acta(A("veintitrés mil cien") - 0.4, "investigado", "JUAN CRISÓSTOMO TORRICO", MED("torrico"),
       [("NOMBRE", "JUAN CRISÓSTOMO TORRICO"), ("OFICIALMENTE", "23 100 PESOS EN VALES · REGISTRO OFICIAL"), ("PERO", "«UNA PARTICIPACIÓN MUCHO MAYOR» EN LOS EXPEDIENTES MÁS IMPORTANTES"), ("FUENTE", "QUIROZ, N. 120")], sello="CONTINÚA")
S.plano(A("Así se infló la deuda") - 0.2, ["PILA52", "REG16", "GRAB2"], emax=0.6, dura=2.0, peso="solemne", motivo="la cámara se abre: pila, regla y grabado juntos (la respuesta a la pregunta del gancho)")
S.rotulos = []
S.cierra()


# ══════════ s06 · la defensa de Echenique ══════════
Y6a, Y6b, Y6c, Y6d = 3000, 3250, 3500, 3750
S = Esc("s06", "III · la defensa de Echenique", 4, "de «Echenique dijo que miles de familias se beneficiaron» a «la consolidación concentró la riqueza del guano y dañó el crédito que debía levantar»",
        "el acta de Echenique se sella CONTINÚA; la grava es una sola pieza; las dos barras (100 y 65) van juntas y la segunda base (PBI) llega en el respiro")
A = S.A
S.pz("LIB55", "recorte", 1849, -400, Y6a, 260, "publicó su defensa", src=RC + "libro-cuero.png", prop=prop(RC + "libro-cuero.png"), z=55, rot=-3, cam=False)
S.pz("FAM", "ficha", 1849, 0, Y6a, 520, "miles de familias", titulo="BENEFICIO PARA MILES DE FAMILIAS", texto="PARÁFRASIS DE LO QUE SOSTENÍA SU DEFENSA", sub="RECREACIÓN", ref="Q, P. 173, N. 117", tam=26, rot=1)
S.pz("CINIC", "tira", 1849, 520, Y6a, 520, "una cínica pretensión", texto="«LA CÍNICA PRETENSIÓN DE ECHENIQUE»", ref="Q, P. 173", tam=26, filete="#b3261e", rot=-1)
S.pz("POCOS", "ficha", 1849, -400, Y6b, 560, "casi todos los vales que aún faltaba pagar", titulo="CASI TODOS LOS VALES PENDIENTES", texto="EN MANOS DE UNOS CUANTOS COMERCIANTES Y ESPECULADORES", ref="Q, P. 173", tam=26, rot=1)
S.pz("FUERA6", "tira", 1849, 280, Y6b, 520, "quedaron fuera", texto="LOS DUEÑOS ORIGINALES QUEDARON FUERA", ref="Q, P. 173", tam=24, rot=-1)
S.acta(A("trece mil ochocientos") - 3.2, "investigado", "JOSÉ RUFINO ECHENIQUE", MED("echenique"),
       [("NOMBRE", "JOSÉ RUFINO ECHENIQUE"), ("DECLARÓ", "NO HABERSE BENEFICIADO PERSONALMENTE"), ("OFICIALMENTE", "13 800 PESOS EN VALES · REGISTRO OFICIAL"), ("FUENTE", "QUIROZ, N. 126")], sello="CONTINÚA")
S.pz("GRAVA", "ficha", 1849, 280, Y6c, 560, "como la grava en una máquina", titulo="LA CORRUPCIÓN TRABA LA MÁQUINA", texto="COMO LA GRAVA EN UN ENGRANAJE", ref="Q, PP. 536-537", tam=26, rot=1)
S.hito("h-gobierno-echenique", "abarca todo el gobierno de Echenique")
S.pz("A7", "ficha", 1849, -400, Y6c, 560, "abarca todo el gobierno de Echenique", titulo="CUADRO A.7", texto="COSTO DE LA CORRUPCIÓN POR GOBIERNO", ref="Q, P. 551", tam=26, rot=-1)
S.pz("B100", "tira", 1849, -400, Y6d, 600, "sesenta y cinco de cada cien", texto="GASTO PÚBLICO = 100", tam=28, rot=-1)
S.pz("B65", "tira", 1849, -400, Y6d + 170, 390, "sesenta y cinco de cada cien", desfase=0.4, texto="65 · COSTO ESTIMADO", tam=28, filete="#b3261e", rot=1)
fin65, _ = EP.respiro(S.s, "sesenta y cinco de cada cien pesos que gastaba el Estado")
S.pz("PBI", "tira", 1849, 330, Y6d + 80, 560, "sesenta y cinco de cada cien", en=round(fin65 + 0.3, 2), motivo="entra en el respiro que sigue a la cifra: la segunda base va aparte", texto=["≈ 5 % DEL PBI", "MISMO COSTO, OTRA BASE"], ref="Q, P. 551", tam=26, rot=-1)
S.plano(S.fin - 3.0, ["A7", "B100", "B65", "PBI"], emax=0.9, dura=2.0, peso="solemne", motivo="cierra la sección III: el corcho con el cuadro, las dos barras y la segunda base")
S.rotulos = []
S.cierra()


# ══════════ s07 · quién lo contó, y hacia Londres ══════════
Y7a, Y7b, Y7c, Y7d = 4400, 4650, 4900, 5150
S = Esc("s07", "IV · quién lo contó, y hacia Londres", 3, "de «alguien repitió la defensa y Quiroz la desmintió» a «una parte de la deuda inflada en Lima iba a cruzar el mar»",
        "dos fichas (tesis y libro) con el aire que les toca; el último vale cruza hacia Londres y todo queda en negro con la tarjeta del próximo episodio")
A = S.A
S.pz("HIST", "ficha", 1855, -300, Y7a, 600, "Algunos historiadores", titulo="«ALGUNOS HISTORIADORES SE HAN HECHO ECO DE LA INTERESADA JUSTIFICACIÓN QUE ECHENIQUE HICIERA»", ref="Q, P. 173", tam=24, rot=-1)
S.pz("CUETO", "tira", 1855, 400, Y7a, 560, "la historiografía aseguraba", texto="SEGÚN EL PRÓLOGO DE MARCOS CUETO", ref="Q, PP. 17-18", tam=24, rot=1)
S.pz("LUJOS", "tira", 1855, 400, Y7b, 480, "derrochado en lujos", texto="LA RIQUEZA, DERROCHADA EN LUJOS", ref="Q, P. 18", tam=24, rot=-1)
S.pz("TESIS", "ficha", 1855, -300, Y7b, 480, "Quiroz encontró que se había exagerado el valor de la deuda", titulo="1980 · TESIS DE QUIROZ", texto="EL VALOR DE LA DEUDA SE HABÍA EXAGERADO", ref="CUETO, P. 17", tam=26, filete="#b3261e", rot=1)
S.pz("LIBRO87", "ficha", 1855, 100, Y7b + 20, 480, "La deuda defraudada, el título de este episodio", titulo="1987 · LA DEUDA DEFRAUDADA", texto="LA TESIS, PUBLICADA COMO LIBRO", ref="Q, N. 113", tam=26, rot=-1)
S.hito("h-libro-quiroz", "La deuda defraudada, el título de este episodio", barra=None)
S.pz("MURR", "ficha", 1855, -300, Y7c, 480, "a la casa de comercio Murrieta, de Londres", titulo="LIMA · 10 DE SEPTIEMBRE DE 1852", texto="CARTA A LA CASA MURRIETA, DE LONDRES", sub="RECREACIÓN", ref="Q, N. 139", tam=26, rot=1)
S.hito("h-carta-murrieta", "a la casa de comercio Murrieta, de Londres", barra=None)
S.pz("ARR49", "tira", 1855, 250, Y7c, 480, "el arreglo de la deuda con Londres de mil ochocientos cuarenta y nueve", texto="1849 · ARREGLO DE LA DEUDA EXTERNA", ref="Q, P. 178", tam=24, rot=-1)
S.plano(A("el ministro al que La Fuente le pidió firmar") - 0.2, ["MEND", "ENERO", "JUNIO"], emax=0.9, dura=1.6, peso="pesado", motivo="vuelve Mendiburu entre las dos cartas de La Fuente (Ep. 3, ESC 4)")
S.hito("h-mision-mendiburu", "Echenique lo envió a Londres", barra=None)
S.pz("SOB1", "tira", 1855, -300, Y7d, 520, "Uno era renegociar aquel arreglo", texto="RENEGOCIAR EL ARREGLO DE 1849", ref="Q, P. 179", tam=24, rot=1)
S.pz("SOB2", "tira", 1855, 300, Y7d, 480, "estos mismos vales", texto="UN VALE ASOMA DEL SOBRE CERRADO", ref="Q, P. 179", tam=24, filete="#b3261e", rot=-1)
S.pz("MITAD", "tira", 1855, 750, Y7d, 540, "iba a cruzar el mar", texto="≈ 50 % SE VOLVIÓ DEUDA EXTERNA", ref="Q, P. 172", tam=22, rot=1)
fin_ext, _ = EP.respiro(S.s, "acreedores de fuera")
S.pz("VALEFIN", "imagen", 1855, 330, Y7d + 260, 260, "con acreedores de fuera", src=UT + "vale.png", aspecto=asp(UT + "vale.png"), recreacion=True, rot=3)
S.plano(S.fin - 9.5, ["VALEFIN"], emax=1.4, dura=1.4, peso="pesado", motivo="el último vale solo, en cuadro, antes del negro")
t_neg = round(fin_ext + 0.2, 2)
S.encima += PZ.cierre_negro(t_neg, S.fin, "EL LAVADO", sobre="PRÓXIMO EPISODIO", t_titulo=round(t_neg + 1.4, 2))
S.rotulos = []
S.cierra()
