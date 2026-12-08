# Ep. 1 · Auditoría tipográfica, segunda mitad (10:55–21:35, s06–s10) · 2026-12-08

Pedido de Karma. Criterio: skill **`skill-tipografico`** (cargado; el flujo de 11 pasos y la ficha de síntomas), con
`historia/CLAUDE.md` §5 y `videos/COMPOSICION_PANTALLA.md` como reglas del canal. Es auditoría: **no se cambió nada** del
episodio ni de `src/`. Lo sistémico va con su diff sugerido; Karma decide.

La sesión gemela audita 0:00–10:55. Las dos coinciden en los componentes (riel, fichas, tiras, ventanas, acta): lo
sistémico debería salir igual en los dos informes; si no, gana el que trae la medida.

## Cómo se miró

- Cuadros sin render: `node scripts/cuadros_episodio.mjs 005-la-plata-y-el-mercurio out/tipo2 3 --escala 0.5 --solo s06,…,s10`
  (un cuadro cada 3 s, ~215 cuadros) y una tanda a escala 1 de los casos dudosos (`out/tipo2/e1/`). No se renderizó video.
- Inventario de todos los textos de s06–s10 desde `escenas.json` (familia, cuerpo, ancho, sub, ref) y lectura del código de
  cada componente que los dibuja.
- Contraste con `skill-tipografico/scripts/contraste.py` sobre los colores del código.
- Los avisos de letra chica salen del constructor (`animatic_construir.py`, corrido solo para leerlos; ver «Aparte» al final).
- **Lo que no se comprobó:** la lectura en un teléfono real ni con personas. Los cálculos de celular son geométricos (abajo).

**Paso 1 del skill: qué viene a buscar el espectador.** No lee: escucha a Gerson y *mira* para retener. En cada plano busca
**quién** (nombre y cargo), **cuándo** (fecha), **cuánto** (cifra) y, a veces, **qué dijo** (cita con página). Esas son las
unidades: nombre + cargo, fecha + hecho, cifra + unidad, cita + autor. Tiene ~17 caracteres por segundo y la mirada repartida
con la imagen. La referencia («Q, P. 66») no es para leer en el momento: es para quien pausa.

**Paso 2: el soporte.** 1920 × 1080 en monitor o TV a 2–3 m, y celular en horizontal (~14 cm de ancho de imagen: 1 px de
1080p ≈ 0,07 mm). Con la regla del skill (tele: mín. 23 pt; teléfono: mín. 11 pt ≈ 1,5 mm de altura de x), en el celular un
texto de 1080p necesita **≥ 26 px** de cuerpo para que su minúscula o versalita mida ~1,3 mm. Eso coincide con el «nivel 3 =
26 px» del canal (§24.2): **el piso de 26 px está bien puesto; el problema es lo que queda por debajo de él.**

## Familias en esta mitad y su papel

| Familia (`fuentes.ts`) | Dónde aparece en s06–s10 | Papel | ¿Claro? |
|---|---|---|---|
| Special Elite (`maquina`) | tiras, cuerpo de fichas, pies de foto, rótulos de flecha, cabeceras de bando, campos del acta, rótulos del riel | la voz del expediente: lo que se escribe a máquina | Sí, pero hace de todo (ver S3) |
| IM Fell SC (`imprenta`) | títulos de ficha, carteles de ventana, encabezado y nombre del acta, números del riel | el rótulo impreso, lo que nombra | Sí |
| Plex Mono SemiBold (`mono`) | `sub`, referencias, fichas del riel con memoria, unidades de la regla de la cuenta | dato técnico y nivel 3 | Sí |
| Playfair 600 (`titulo`) | cifras alineadas dentro de IM Fell (`ConCifras`), «59 % DEL GASTO», «SAQUEO PATRIOTA» | la cifra que manda | Sí |
| EB Garamond (`libro`) | citas a pantalla negra (s06, s08), etiquetas de las columnas de la cuenta, «¿HASTA DÓNDE HABÍA LLEGADO?» | la voz del libro: la cita | Sí, pero no todas las citas la usan (S3) |
| Oswald 600 (`afiche`) | pestañas de bando (DENUNCIÓ, INVESTIGADO), sellos | el veredicto | Sí |

Seis familias para seis trabajos que se pueden nombrar: no sobra ninguna. Lo que falla no es el número de familias sino que
**un mismo trabajo** (citar textual, dar la referencia) **sale con voces distintas** según el componente.

---

## Resumen

| # | Gravedad | Qué | Se arregla en |
|---|---|---|---|
| S1 | grave | la fuente de 12 hitos sale «Quiroz p», sin página | `riel_motor.py:73-74` |
| S12 | grave | el título de tramo del riel pierde la tilde de las mayúsculas («REBELION») | `Linea.tsx:259-260` |
| P1 | grave | 11:30: un rótulo de flecha tapa una tira | `animatic_escenas.py:839-840` |
| S2 | media | la referencia sale en cuatro formatos; dos quedaron como nota; 9 bajo 13 px | `riel_compone.py:126`, `grande()` |
| S3 | media | las citas textuales con tres voces y en mayúsculas sostenidas | `Riel/Escena.tsx:143` |
| S4 | media | la ficha: el cuerpo (21,8 px) más chico que su nota (26) y cuatro tamaños | `Riel/Escena.tsx:199-201`, `riel_compone.py:231-237` |
| S5 | media | títulos de ficha partidos donde cae: viudas y fechas partidas | `riel_compone.envuelve`, `Riel/esquema.ts:73` |
| S6 | media | el acta: seis cuerpos, el encabezado empata con el nombre, cifras antiguas | `Acta.tsx:339-341, 381, 394` |
| S7 | media | la tira: cuerpo 28 y nota 26 | `Riel/Escena.tsx:144` |
| S8 | media | la cita a pantalla negra deja leer el corcho detrás | `animatic_a3_construir.py:73` |
| S11 | media | el sello cae sobre el pie y tapa el nombre de la persona | `Riel/Escena.tsx` (`capaSello`) |
| S9, S10, S13 | leve | texto cortado por el cuadro; letra encendida ilegible en planos abiertos; títulos de obra sin forma fija | — |

Los números siguen el orden en que se encontraron; la gravedad va en cada título.

## A. Lo sistémico (se arregla una vez)

«Grave» = se lee mal o dice algo falso en pantalla; «media» = se lee, pero la jerarquía o la coherencia fallan en todo el
episodio; «leve» = pulido.

### S1 · GRAVE · La fuente del hito sale cortada: «Quiroz p», sin página

- **Dónde:** las tarjetas de los hitos del riel con memoria en todo el episodio. En esta mitad se ve en 12:45, 13:00–13:12,
  13:51–14:00 («1764 · ÚLTIMA CARTA A AMAT · *Quiroz p*», «1765 · *Quiroz n*»). En `escenas.json` hay **12 hitos** con la
  fuente cortada: `Quiroz p`, `Quiroz pp` o `Quiroz n` (ULLOA LLEGA A HUANCAVELICA, SOBORNO NEGADO, ÚLTIMA CARTA A AMAT, EL PROCESO
  DE HOLGADO, TRES EMPLEADOS PRESOS, DECLARA UN VIEJO MINERO, AMAT DEJA EL CARGO, PLATA PIÑA SIN QUINTAR, SE VENDEN LOS CARGOS DEL
  TESORO, UN CASO: 4 DE JULIO DE 1825 y dos sin rótulo).
- **Causa:** `scripts/riel_motor.py:73-74`. Si la fuente pasa de 34 caracteres se recorta con
  `.split(" (")[0].split(". ")[0].split(";")[0][:40]`. El `split(". ")` parte en el punto de «p. 90»:
  `"Quiroz p. 90 y n. 74 (Panamá…)"` → `"Quiroz p"`.
- **Qué dice el skill:** una referencia que no lleva a ninguna página no es referencia; el lector que pausa no encuentra nada.
  Además choca con la regla innegociable de rigor (CLAUDE §1.1·2): el dato se ve sin su página.
- **Corrección (diff sugerido):**

  ```diff
  --- a/historia/scripts/riel_motor.py
  +++ b/historia/scripts/riel_motor.py
  @@ -71,5 +71,7 @@
           for h in self.linea["hitos"]:
               h.update(riel.get(h["id"], {}))
  -            if len(h["fuente"]) > 34:      # en la etiqueta va la página; la cita completa queda en linea.json
  -                h["fuente"] = h["fuente"].split(" (")[0].split(". ")[0].split(";")[0][:40]
  +            if len(h["fuente"]) > 34:      # en la etiqueta va la página; la cita completa queda en linea.json
  +                # se corta en el paréntesis o en el «;» (otra página), nunca en el punto de «p. 90»
  +                h["fuente"] = h["fuente"].split(" (")[0].split(";")[0].strip()
  ```

  Y, con S2, que la etiqueta pase por el mismo formato que las tiras («Q, P. 90 Y N. 74»).

### S2 · MEDIA · La referencia tiene cuatro formatos y un piso que no se cumple

- **Formatos que conviven en esta mitad:**

  | Pieza | Cómo sale | Componente |
  |---|---|---|
  | tira y ficha del corcho | `Q, P. 66` · `QUIROZ, P. 63` (dos abreviaturas del mismo libro) | `Riel/Escena.tsx:43-52` |
  | cartela de ventana | `Q, P. 112` (mayúsculas) | `Mesa/Escena.tsx:369-371` |
  | cita a pantalla negra | `Q, pp. 83-84` · `Q, p. 126` (minúsculas) | `animatic_a3_construir.py:80-85` (`grande`) |
  | tarjeta de hito del riel | `Quiroz p. 87 y n. 64` (minúsculas, nombre entero) | `linea.json` → `Linea.tsx:338` |
  | acta | `QUIROZ, PP. 83-90` | `Acta.tsx:427` |

- **Referencias que quedaron dentro del texto** (§24.8 dice que el constructor debe sacarlas): `CONSEJO` (13:00) lleva
  `sub='Q, N. 74'` y `CITA74` lleva `sub='AMAT AL CONSEJO · Q, N. 74'`: se ven en Plex Mono SemiBold de 26 px, más grandes que
  todas las demás referencias. Causa: `riel_compone.py:126` (`_REF_Q`) reconoce «Q, P.» y «Q, PP.» pero no «Q, N.».
- **El tamaño:** el constructor avisa de **9 referencias** de esta mitad entre **10,3 y 12,8 px de pantalla** (FAVOR, FIADOR,
  PREMIO6_SOLES, DELITOS, FUENTE_1781, DESPOTICA, RENTAS, CAUSA, CREDITO, HEREDAN). La del acta es de 14 px; la de los hitos, 13 px.
  En un celular, 11 px de 1080p son ~0,8 mm de alto de versal: no se lee ni pausando.
- **Qué dice el skill:** «nada que deba leerse bajo 14 px»; y una misma función, una misma forma (si el lector aprende dónde
  está la página y cómo se escribe, la encuentra al pausar).
- **Corrección propuesta:**
  1. Una sola forma, la de §24.8: **`Q, P. 90 Y N. 74`** (mayúsculas, «Q» para Quiroz, «PP.» para rango). Un normalizador
     en `riel_compone` (`forma_ref`) que usen también `grande()` y la etiqueta del hito.
  2. `_REF_Q = re.compile(r"^Q, ?(PP?|NN?)\. ?\d")` para que «Q, N. 74» salga a la esquina.
  3. Piso de **14 px de pantalla** (hoy 13) y que el motor, en lugar de avisar, ensanche `REF.k` hasta llegar. Si Gerson
     prefiere no agrandar la esquina, que la decisión quede escrita: «la referencia no se lee en celular; está en fuentes.md».

  ```diff
  --- a/historia/scripts/riel_compone.py
  +++ b/historia/scripts/riel_compone.py
  -_REF_Q = re.compile(r"^Q, ?PP?\. ?\d")                  # «Q, P. 94», «Q, PP. 112-113», «Q, P. 93 Y N. 79»
  +_REF_Q = re.compile(r"^Q, ?(PP?|NN?)\. ?\d")            # «Q, P. 94», «Q, PP. 112-113», «Q, P. 93 Y N. 79», «Q, N. 74»
  ```

### S3 · MEDIA · Las citas textuales salen con tres voces, y en mayúsculas sostenidas

- **Lo que se ve:** la misma clase de texto (una frase de época, textual, con su página) aparece:
  - en **EB Garamond, caja baja, sobre negro**: «Ulloa se enfrentó a un bastión…» (12:18), «A pesar de serios intentos…» (s08);
  - en **IM Fell versalitas sobre placa oscura**: «LA MISMA AUTORIDAD DESPÓTICA QUE LOS CORREGIDORES» (15:03, ventana);
  - en **Special Elite, todo mayúsculas, sobre tira**: «UN PURGATORIO DE CONTINUOS DESABRIMIENTOS» (12:12), «LA MALA CONDUCTA DE
    ULLOA Y LA NECESIDAD QUE HAY DE QUE UN HECHO IGUAL NO QUEDE SIN CASTIGO» (13:00, 2 renglones de ~50 caracteres),
    «DE PROMINENTE INEFICACIA», «…ABSUELTOS O REPRENDIDOS LEVEMENTE», «MÚLTIPLES CORRUPTELAS» (15:30–15:51), «QUIZÁS FUERA EL
    PRIMER GOLPE MILITAR MODERNO EN EL PERÚ», «HEREDARON LA INFLUENCIA DE LOS OFICIALES MILITARES» (s10).
- **Qué dice el skill:** «párrafo largo en mayúsculas» está en la lista de lo que delata una composición descuidada; las
  mayúsculas sirven para rótulos breves, con +0,04 a +0,08 em. Las tiras de cita llevan 0,03 em
  (`Riel/Escena.tsx:143`). Y la voz se decide antes que la fuente: una cita es la voz de otro, no el rótulo del expediente.
  Hoy la máquina de escribir le pone a Amat, a Ulloa y a Quiroz la misma voz que a «PRESOS EN 1760».
- **Corrección propuesta** (decisión de diseño; probar primero en `laboratorio/`):
  1. **Cita textual = EB Garamond, caja baja con su mayúscula inicial, entre comillas latinas**, en la tira y en la ventana,
     como ya sale a pantalla negra. Una clase `cita` en la tira (el motor ya la tiene en las ventanas: `clase === 'cita'`).
     La caja cambia de ancho: hay que medirla con `libro` en `riel_compone` (no está medido aquí).
  2. Las tiras que no son cita siguen en mayúsculas de máquina, pero **con 0,05 em** y **como máximo ~35 caracteres por
     renglón**; las de más (DELITOS: 60 caracteres) se parten en dos piezas o se resumen.

  ```diff
  --- a/historia/src/escenas/Riel/Escena.tsx
  +++ b/historia/src/escenas/Riel/Escena.tsx
  @@ tira
  -        {lineas(p.texto).map((l, i) => <div key={i} style={{ fontFamily: fuente.maquina, fontSize: p.tam, lineHeight: 1.14, letterSpacing: '0.03em' }}>{l}</div>)}
  +        {lineas(p.texto).map((l, i) => <div key={i} style={p.clase === 'cita'
  +          ? { fontFamily: fuente.libro, fontStyle: 'italic', fontSize: p.tam * 1.1, lineHeight: 1.18 }
  +          : { fontFamily: fuente.maquina, fontSize: p.tam, lineHeight: 1.14, letterSpacing: '0.05em' }}>{l}</div>)}
  ```

  (más `clase` en `Riel/esquema.ts` y la medida con `libro` en `riel_compone.caja_pieza`).

### S4 · MEDIA · La ficha tiene el cuerpo más chico que su nota, y cuatro tamaños

- **Lo que se ve:** VEEDORES (11:03–12:12), PANAMÁ (12:39), CONSEJO (13:00), EMPLEADOS (16:47), MINEROS, CASILLAS… Con `tam=28`:
  título IM Fell **31,4 px** (`tam*1.12`), cuerpo Special Elite **21,8 px** (`tam*0.78`), `sub` Plex Mono **26 px**
  (`max(26, tam*0.56)`), referencia **14 px**. El cuerpo de la ficha —lo que explica el título— queda **por debajo del piso
  de 26 px del propio canal** (§24.2: «nada con texto baja de 26 px del mundo») y **más chico que el `sub`**, que es nivel 3.
  Cuatro cuerpos en una pieza de 400 px, dos de ellos casi iguales (21,8 y 26).
- **Dónde:** `src/escenas/Riel/Escena.tsx:199-201`; la medida, `scripts/riel_compone.py:231-237`.
- **Qué dice el skill:** «pocos tamaños y bien separados; dos cuerpos casi iguales parecen un error»; el canal pide 2–3
  tamaños por plano (COMPOSICION §3.5) y la ficha sola ya trae cuatro.
- **Corrección:** tres niveles — título **34** (`tam*1.2`), cuerpo y `sub` **26** (mismo nivel; los distingue la familia y el
  color, no el tamaño), referencia 14. La ficha crece ~10 % de alto; el motor la recoloca solo.

  ```diff
  --- a/historia/src/escenas/Riel/Escena.tsx
  +++ b/historia/src/escenas/Riel/Escena.tsx
  @@ ficha
  -          {p.titulo ? <div style={{ fontFamily: fuente.imprenta, fontSize: p.tam * 1.12, lineHeight: 1.04, letterSpacing: '0.03em' }}><ConCifras texto={p.titulo} /></div> : null}
  -          {lineas(p.texto).map((l, i) => <div key={i} style={{ fontFamily: fuente.maquina, fontSize: p.tam * 0.78, lineHeight: 1.2, marginTop: i === 0 && p.titulo ? p.tam * 0.2 : 0 }}>{l}</div>)}
  +          {p.titulo ? <div style={{ fontFamily: fuente.imprenta, fontSize: p.tam * 1.2, lineHeight: 1.08, letterSpacing: '0.03em', textWrap: 'balance' }}><ConCifras texto={p.titulo} /></div> : null}
  +          {lineas(p.texto).map((l, i) => <div key={i} style={{ fontFamily: fuente.maquina, fontSize: subDe(p.tam, 0.78), lineHeight: 1.2, marginTop: i === 0 && p.titulo ? p.tam * 0.24 : 0 }}>{l}</div>)}
  --- a/historia/scripts/riel_compone.py
  +++ b/historia/scripts/riel_compone.py
  -        h += len(envuelve(p["titulo"], "imprenta", tam * 1.12, disp, 0.03)) * tam * 1.12 * 1.04 + tam * 0.2
  +        h += len(envuelve(p["titulo"], "imprenta", tam * 1.2, disp, 0.03)) * tam * 1.2 * 1.08 + tam * 0.24
  -            h += len(envuelve(l, "maquina", tam * 0.78, disp)) * tam * 0.78 * 1.2
  +            h += len(envuelve(l, "maquina", sub_de(tam, 0.78), disp)) * sub_de(tam, 0.78) * 1.2
  ```

### S5 · MEDIA · Los títulos de ficha se parten donde cae, no donde dice

- **Lo que se ve:** «LOS VEEDORES DE LA / **MINA**» (11:03, viuda de una palabra en título y también en el cuerpo: «…VIGILAR
  LA / **MINA**»); «PANAMÁ · 5 DE / DICIEMBRE DE 1764» (12:39: la fecha partida en dos); «AMAT AL CONSEJO · / LIMA, 3 DE MARZO DE
  / **1765**» (13:00: tres renglones, el año solo y el segundo renglón termina en «DE»).
- **Causa:** `riel_compone.envuelve` (l. 107) y el navegador parten por palabras, con relleno voraz; `titulo` solo acepta un
  string (`Riel/esquema.ts:73`), así que no se puede cortar a mano.
- **Qué dice el skill:** «línea final de una sola palabra en un título» y «número separado de su unidad» son descuidos; un
  título se corta por sentido (§5: «un título no cabe → busca un corte por sentido»). Las unidades del paso 1 (lugar · fecha)
  tienen que sobrevivir el ancho.
- **Corrección:** (a) `textWrap: 'balance'` en el título (en el diff de S4) y la misma regla en `envuelve` (repartir las
  palabras en el mismo número de renglones con el largo más parejo); (b) `titulo` como `string | string[]` para cortes a mano;
  (c) espacio indivisible entre número y mes y entre «·» y lo que sigue en las fechas («5 DE DICIEMBRE», «3 DE MARZO DE 1765»),
  aplicado por el constructor al escribir la ficha.

### S6 · MEDIA · El acta tiene seis cuerpos y el nombre empata con el encabezado

- **Lo que se ve (13:21–13:39, acta de Ulloa):** «ACTA DEL EXPEDIENTE» IM Fell **46**, nombre IM Fell **46**, cargo **30**,
  valores de las filas **28**, `sub` (DENUNCIANTE · EP. 1) **26**, etiquetas (NOMBRE, QUÉ HIZO…) **25**, referencia **14**. Seis
  cuerpos; dos pares casi iguales (30/28 y 26/25). El encabezado, que es igual en todas las actas, pesa lo mismo que el
  nombre, que es lo único que distingue esta acta de la de Amat (prueba de la tarjeta equivocada del skill).
- **Las cifras del nombre:** «ANTONIO DE ULLOA (1716-1795)» sale con las **cifras de estilo antiguo de IM Fell**: el campo no
  pasa por `ConCifras` (`Acta.tsx:339-340`), a diferencia de todos los demás textos en IM Fell (§24.2·1).
- **Corrección:** encabezado **34**, nombre **46**, cargo y filas **28**, etiquetas **22** (claramente debajo del valor),
  referencia 14 → cuatro cuerpos. Y `ConCifras` en el campo cuando la familia es `imprenta`:

  ```diff
  --- a/historia/src/components/expediente/Acta.tsx
  +++ b/historia/src/components/expediente/Acta.tsx
  @@
  -  const campo = (c: CampoActa, tam: number, fam: string = fuente.maquina) =>
  -    c.valor === '' ? enBlanco(tam) : reserva(c.valor, aMaquina(c.valor, t, c.en, cps), { fontFamily: fam, fontSize: tam, color: TINTA, lineHeight: 1.22 });
  -  const etiqueta = (s: string) => <div style={{ fontFamily: fuente.imprenta, fontSize: densa ? 19 : 25, color: ETIQUETA, letterSpacing: '0.08em', lineHeight: 1, marginBottom: densa ? 2 : 4 }}>{s}</div>;
  +  const campo = (c: CampoActa, tam: number, fam: string = fuente.maquina) => {
  +    if (c.valor === '') return enBlanco(tam);
  +    const escrito = aMaquina(c.valor, t, c.en, cps);
  +    return reserva(c.valor, fam === fuente.imprenta ? <ConCifras texto={escrito} /> : escrito, { fontFamily: fam, fontSize: tam, color: TINTA, lineHeight: 1.22 });
  +  };
  +  const etiqueta = (s: string) => <div style={{ fontFamily: fuente.imprenta, fontSize: densa ? 18 : 22, color: ETIQUETA, letterSpacing: '0.08em', lineHeight: 1, marginBottom: densa ? 2 : 4 }}>{s}</div>;
  @@ encabezado
  -            <div style={{ fontFamily: fuente.imprenta, fontSize: 46, color: TINTA, letterSpacing: '0.06em' }}>{encabezado}</div>
  +            <div style={{ fontFamily: fuente.imprenta, fontSize: 34, color: TINTA, letterSpacing: '0.06em' }}>{encabezado}</div>
  @@ cargo
  -            {campo(cargo, densa ? 23 : 30)}
  +            {campo(cargo, densa ? 23 : 28)}
  ```

  (`reserva` recibe hoy un string en el segundo argumento; con este cambio recibe un nodo: hay que tiparlo `ReactNode`.)

### S7 · MEDIA · La tira: cuerpo 28 y nota 26, dos tamaños casi iguales

- **Lo que se ve:** PELIGRO (11:05: «YERNO Y CONCUÑADO…» 28 px / «SEGÚN ULLOA» 26 px), PREMIO6_SOLES, RELEVO («PIDIÓ EL RELEVO UNA Y
  OTRA VEZ» / «DEJA EL PERÚ EN 1764»), DEMANDAS, TRADICION, HERENCIA, SIGUE. La nota es Plex Mono SemiBold ocre y el cuerpo Special
  Elite: se separan por familia, peso y color, **y además** por un tamaño que casi no cambia (7 %). Tres recursos para un
  nivel, y el cuarto (tamaño) a medias.
- **Dónde:** `Riel/Escena.tsx:144` (`subDe(p.tam, 0.62)` → 26 con `tam` 28).
- **Qué dice el skill:** dos cuerpos casi iguales parecen un error; escala o peso, uno por nivel.
- **Corrección:** el `sub` de la tira al **mismo cuerpo** que el texto (`subDe(p.tam, 1)`): queda un solo tamaño por tira y lo
  ordenan la familia y el color, que ya lo hacen. Alternativa si se quiere que la nota se vea menor: tira a `tam` 32 y nota a
  26 (salto de 1,23). La primera no mueve el tamaño de ninguna caja más de 2 px por renglón.

### S8 · MEDIA · La cita a pantalla negra deja ver el corcho escrito detrás

- **Lo que se ve:** 12:18–12:24, «Ulloa se enfrentó a un bastión…»: detrás del velo se leen todavía la tira «PIDIÓ EL RELEVO
  UNA Y OTRA VEZ / DEJA EL PERÚ EN 1764» y las bandas del riel («LA VENTA DE CARGOS · 1633-1812», «AMAT, VIRREY · 1761-1776»).
  La cita compite con texto que está a 20 px de ella.
- **Dónde:** `animatic_a3_construir.py:73` (`velo(…, opacidad=0.85)`), que usa `grande()`.
- **Qué dice el skill:** texto sobre imagen → zona reservada primero, placa después; y medir en la peor zona (aquí, letra clara
  de otra pieza).
- **Corrección:** velo de cita a **0,94** (o 1 con un desenfoque del fondo), o correr la cámara a un trozo vacío del corcho
  antes de la cita. En `grande()`: `velo(en - 0.3, sale, opacidad=0.94)`.

### S9 · LEVE · El texto que la cámara corta por el borde

En los planos cercanos del corcho quedan piezas con texto cortadas por el cuadro: «…ITOS QUE AMAT DEJÓ PASAR SIN CASTIGO»
(15:30–15:36), «RIMERAS DECISIONES: A FAVOR…» (11:57, 12:33), «RECRE / SEGÚN» (11:42–11:45), «…ENDIENTE DE AMAT» (14:30–14:45).
Media palabra invita a leer y no deja. No es tipografía en sentido estricto (es encuadre, §22.2), pero el arreglo es de
texto: una pieza con texto que el encuadre corta en más de un 15 % de su ancho se atenúa al nivel único o queda fuera.
Propuesta para `riel_comprueba`: aviso «texto cortado por el cuadro».

### S10 · LEVE · Pies de foto y rótulos que no se leen con la cámara abierta

En los planos abiertos del corcho (11:15–11:21, 11:51, 12:33–12:42, 13:42–14:00) los pies de foto («AMAT», «HOLGADO · FISCAL»,
«MESÍA · OIDOR DE LIMA») y el cuerpo de las fichas bajan a 8–11 px de pantalla. Si el plano es de **reconocer** (de quién es
cada cara, qué grupo es), basta que se lean las pestañas de bando y los nombres; el resto ya se atenúa. Lo que falla es
que en 11:15–11:21 la ficha VEEDORES sigue **encendida** con su cuerpo a ~9 px: o se acerca la cámara o se atenúa. Sin
diff: es el presupuesto de atención de §22.4 aplicado también a la letra, y lo puede medir el mismo aviso que ya mide la
referencia (piso de 26 px × escala de la cámara para lo encendido).

### S11 · MEDIA · El sello tapa el nombre de la persona

- **Lo que se ve:** «ACUSADO» sobre «ULLOA · GOBERNADOR» (11:36–11:57), «DEPUESTO» sobre «PEZUELA» (19:42–20:36: el nombre se
  adivina debajo, gris). El sello cae, por diseño, en la franja del pie (§24.1·1: al 82 % de la foto, «no sobre la cara»).
- **Qué dice el skill:** el nombre por el que se busca la pieza es lo que no se puede perder; el veredicto se agrega a la
  persona, no la reemplaza. Con el pie tapado, el espectador ve «DEPUESTO» y una cara sin nombre.
- **Corrección:** el sello cae **encima del pie, sin taparlo** (al 66–70 % de la foto, sobre el pecho, que no es la cara), o
  el pie sube a la pestaña cuando hay sello. Es un número en `capaSello` (`y: '82%'`) y su espejo en `riel_compone`
  (`franja_sello`); hay que mirar que no toque la cara en los retratos de medio cuerpo.

### S12 · GRAVE · El título del tramo del riel pierde la tilde de las mayúsculas

- **Lo que se ve:** «REFORMA, REBELION Y DERRUMBE» (15:15–15:24). En `linea.json` dice «Reforma, rebelión y derrumbe»: la
  tilde se pierde al dibujar.
- **Causa:** `src/components/expediente/Linea.tsx:259-260`: el título lleva `overflow: 'hidden'` (para la elipsis) con
  `lineHeight: 1`; la caja mide un cuerpo de alto y la tilde de una mayúscula queda por encima: se recorta. Pasa con
  cualquier tramo que tenga Á, É, Í, Ó o Ú.
- **Qué dice el skill:** «una letra que la fuente no tiene activa otra fuente»; aquí la fuente la tiene y la corta la caja.
  Es un error de ortografía en pantalla.
- **Corrección:**

  ```diff
  --- a/historia/src/components/expediente/Linea.tsx
  +++ b/historia/src/components/expediente/Linea.tsx
  -          <div key={`t${s.x0}`} style={{ position: 'absolute', left, top: y + ALTO_RIEL / 2 - 32, maxWidth: ancho, overflow: 'hidden', textOverflow: 'ellipsis',
  -            fontFamily: fuente.maquina, fontSize: 26, lineHeight: 1, color: LETRA_CHICA, letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>{texto}</div>
  +          <div key={`t${s.x0}`} style={{ position: 'absolute', left, top: y + ALTO_RIEL / 2 - 38, maxWidth: ancho, overflow: 'hidden', textOverflow: 'ellipsis',
  +            fontFamily: fuente.maquina, fontSize: 26, lineHeight: 1, paddingTop: 6, color: LETRA_CHICA, letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>{texto}</div>
  ```

  (6 px arriba para la tilde y el mismo corrimiento en `top`: el renglón no se mueve.) Conviene buscar otros textos con
  `overflow: 'hidden'` y `lineHeight` ≤ 1 en `src/`.

### S13 · LEVE · Los títulos de obra no tienen una forma fija

«HISTORIA DE LA CORRUPCIÓN EN EL PERÚ» sale entre comillas en la ficha LIBRO (s06, en el corcho) y sin comillas en el rótulo
de franja de s08 («…EN EL PERÚ (2013)»); «NOTICIAS SECRETAS DE AMÉRICA» sale entre comillas latinas en la ventana de Londres
(20:39). El skill: «cursiva: títulos de obras»; las comillas latinas quedan para las citas. Propuesta: título de obra en
**IM Fell cursiva** (`imprentaItalica`, ya cargada en `fuentes.ts`) y sin comillas, en las tres piezas. Así la comilla vuelve
a significar «esto es textual».

## B. Lo puntual (por minuto)

Minuto del episodio · pieza (id) · archivo · gravedad · corrección. Lo que ya está en A no se repite aquí salvo cuando el
caso tiene algo propio.

| Minuto | Pieza | Dónde | Grav. | Qué pasa y qué dice el skill | Corrección |
|---|---|---|---|---|---|
| **P1** 11:27–11:39 | rótulo de la flecha HOLGADO→ULLOA2 y tira `FAVOR` (s06) | `animatic_escenas.py:839-840` | grave | «LE ABRE JUICIO DE RESIDENCIA» queda encima de «PRIMERAS DECISIONES: A FAVOR DE ULLOA»: texto sobre texto, las dos se leen a medias. `riel_comprueba` mide tira contra tira, no rótulo de flecha contra tira | bajar `FAVOR` unos 70 px (medir con el motor) o pasar el rótulo al otro lado (`lado=1`); y que `riel_comprueba` sume los rótulos de flecha a las cajas que no se pisan |
| **P2** 15:15–15:24 | tarjetas de hito 1780 y 1781 (riel) | `Linea.tsx` (tarjetas de memoria) | media | «1780 · REBELIÓN DE T…» queda tapada por «1781 · EJECUTAN A TÚPAC AMARU II»: dos hitos a un año de distancia se pisan | escalonar en dos filas las tarjetas que se tocan (ya hay `fila` en los datos del riel) |
| **P3** 11:42–11:45, 13:03 | tiras `RECREA6`, `RECREA6B` | s06 | leve | «RECRE / SEGÚN» cortadas por el borde derecho; la marca de recreación no se alcanza a leer | ver S9 |
| **P4** 14:09–14:27 | V_CUZCO: «PEDÍA ABOLIR:», «EL TRIBUTO», «LA MITA», «EL CORREGIDOR», «EL REPARTO» | `animatic_escenas.py:948-950` | media | «PEDÍA ABOLIR:» está a media altura (y 520) y sus dos ítems abajo (y 986), en la misma fila y con la misma placa que los rótulos de la imagen (EL CORREGIDOR, EL REPARTO). El ojo agrupa por fila: lee «EL REPARTO · EL TRIBUTO · LA MITA» como una lista. Es el error de la papeleta mariposa: el dato se separó de lo que explica | una sola cartela: «PEDÍA ABOLIR:» con «EL TRIBUTO» y «LA MITA» debajo, alineados a la izquierda; los rótulos de la imagen pegados a su objeto. «EL REPARTO» además está ~6 px más bajo que sus vecinos («casi alineado») |
| **P6** 17:36–17:54 | V_CUENTA, los cuatro pisos | `animatic_escenas.py:1167-1170` | media | la lista de cuatro va en cuatro placas separadas, centradas, de anchos distintos: el borde izquierdo salta en cada renglón y no se recorre como serie. Debajo, la advertencia «PROVISIONALMENTE», «DE MODO CONSERVADOR» es una cita en Plex Mono amarillo (una cuarta voz para citar, S3) | una placa con los cuatro renglones alineados a la izquierda (I, II, III, IV en columna); la advertencia en Garamond, como las otras citas |
| **P7** 17:57–18:57 | V_CUENTA, «dos varas» | `DosVaras.tsx:77, 84, 133, 144`; `animatic_escenas.py:1174-1185` | media | en un mismo plano: 46 («59 % DEL GASTO»), 34 («LOS MISMOS 2 MILLONES…»), 26 (rótulos de columna, «1750-1759 · LLEGA ULLOA»), 24 (regla), 20 (partes y unidad), 16 («casi N»), 13 (referencias). Siete cuerpos donde el canal pide 2–3. El «casi N» —el número que dice la voz— es el más chico (16 px dentro de una ventana que la pantalla ve al 83 %: ~13 px). La unidad «MILLONES DE PESOS AL AÑO» queda a ~17 px. Contraste de las partes sobre la columna ocre: 3,95:1 (con trazo oscuro; sin él no llega a 4,5) | todo lo que está dentro del gráfico a **26 px** (regla, unidad, partes y «casi N»): quedan 46 / 34 / 26. «PBI ≈ LA PLATA × 10» → «PBI ≈ LA PLATA POR 10» (COMPOSICION §2: la operación con palabras) |
| **P8** 19:03–19:12 | V_CUENTA, décadas | `animatic_escenas.py:1205` | leve | la referencia va dentro del título: «LAS SIETE DÉCADAS DEL EPISODIO · Q, CUADRO 1.2, P. 125» (S2: `separa_ref` no conoce «Q, CUADRO») | `ref="Q, CUADRO 1.2, P. 125"` aparte, como en la l. 1174 |
| **P9** 19:15–19:24 | tira `RESUMEN9` | `animatic_escenas.py:1218` | media | el dato dice `"1750-59 · 59 %     1760-69 · 55 %"`: los cinco espacios los junta el navegador y en pantalla sale «59 % 1760-69 · 55 %»: el porcentaje se pega a la década siguiente. Y la nota trae la referencia adentro («… · Q, CUADRO 1.2, P. 125») | dos renglones («1750-59 · 59 %» / «1760-69 · 55 %») o « — » entre los pares; la referencia a `ref` |
| **P10** 19:42–20:36 | ficha `COMERC10`, flecha COMERC10→PEZUELA, ficha `T300` (s10) | `animatic_escenas.py:1234-1237` | media | «SEGÚN UNA CARTA DE 1818» sale dos veces en el mismo plano (rótulo rojo de la flecha y nota de `T300`, que además deja «1818» solo en el segundo renglón). El título «LIMA, 1818 · UNA / CARTA» se parte en el peor lugar (S5) | quitar la nota de `T300` (la flecha ya lo dice) o cambiar el rótulo de la flecha por la relación («SOBORNO OFRECIDO»); título en dos renglones a mano: «LIMA, 1818» / «UNA CARTA» |
| **P11** 20:39–20:48 | V_LONDRES | `animatic_escenas.py:1268` | leve | «NOTICIAS SECRETAS DE AMÉRICA» entre comillas y en versalitas (S13) | IM Fell cursiva, sin comillas |
| **P12** 21:23–21:35 | tarjeta final (`cierre_negro`) | `riel_piezas.py:399-403` | media | tres renglones, tres familias: «PRÓXIMO EPISODIO» en Plex Mono ocre 46, «SAQUEO PATRIOTA» en Playfair 150, la pregunta en IM Fell 34 al 85 %. El título manda bien (bloque compacto, buen aire). Pero la pregunta —el gancho del episodio que viene, lo único que el espectador se lleva para volver— es lo más chico y lo más apagado de la tarjeta: a 34 px junto a 150 se lee como pie de página | «PRÓXIMO EPISODIO» en IM Fell 34 con 0,12 em (misma familia que la pregunta: quedan dos familias); la pregunta en **EB Garamond cursiva 48**, opacidad 1. Probar en `laboratorio/` y mirarla en `sello.png` del skill (160 px de ancho) |
| **P13** — | tira `SIGUE` y ficha `PROXIMO` (s10) | `animatic_escenas.py:1289-1290` | leve | entran a los 136,2 y 136,6 s de la escena, que dura ~135,3 s en el episodio: no se ven nunca (y `SIGUE` lleva `tam=54`, fuera de la escala del corcho). Regla madre: lo que no se ve no es una decisión | quitarlas o adelantarlas; si se adelantan, `tam` a 34 |
| — 12:18, 17:09, 17:18 | citas a pantalla negra (s06, s08) | — | bien | EB Garamond 44–48 en caja baja, centradas, con su referencia debajo: la mejor composición de cita del episodio. «y perdió»» en un renglón propio es un corte por sentido, no una viuda: queda | modelo para S3 |
| — 16:57 | rótulo de franja inferior (s08) | — | bien | Plex Mono sobre placa oscura, dos renglones, se lee | — |

## C. Contraste medido

Con `skill-tipografico/scripts/contraste.py`, sobre los colores del código (y sobre fondos muestreados en los cuadros cuando
el fondo es una imagen). Pasa casi todo; lo que no, está marcado.

| Texto | Fondo | Relación | Nota |
|---|---|---|---|
| tinta `#231a12` | papel `#f1eadb` | 14,3:1 | tiras, fichas |
| nota `#4f3c22` | papel | 8,8:1 | `sub` |
| referencia `#6b5332` | papel | 6,0:1 (5,9 en el parche del sello) | atenuada baja a ~4,7 (§24.8) |
| papel `#f1eadb` | cartela oscura | 13,3:1 | ventanas |
| ocre de acento `#f3d58a` | cartela | 11,1:1 | |
| referencia de cartela `#cbb488` | cartela | 7,9:1 | |
| salmón `#f3a08c` | cartela | 7,7:1 | |
| números de la regla `#dccba6` | madera de la cuenta (muestreada `#67503b`) | **4,7:1** | justo; con letra de 24 px y fina, flojo |
| números de las partes `#ede4d3` | columna GASTO `#8a6a3e` | **3,95:1** | no llega a 4,5; lo salva el trazo oscuro |
| números de las partes | columna DESVIADO `#7b2d18` | 7,5:1 | |
| letra de cabecera `#f6f0e2` | SIN BANDO `#5e4f3c` | 7,0:1 | |
| cursor del riel `#231a12` | oro `#a8862f` | 5,0:1 | |

## Lo que falta probar con personas

- Leer en un **celular real**, en horizontal, una tira de 28 px, una ficha con el cuerpo a 21,8 y a 26 px, y una referencia a
  11, 13 y 14 px. La prueba: pausar y pedir que dicten la página. Si con 14 px no la dictan, la referencia no se lee en
  celular y hay que escribirlo.
- La cita en Garamond frente a la cita a máquina (S3): mostrar a tres personas las dos versiones de `CITA74` y preguntar
  «¿quién dice esto?» sin explicar. Si la de Garamond se lee como «otra voz» y la de máquina como «una nota», S3 queda
  probado; si no, se queda como está.

## Aparte: lo que encontré y no es tipografía

1. **El constructor no reproduce el `escenas.json` de git.** Corrido para leer sus avisos, `animatic_construir.py` dejó un
   `escenas.json` distinto en ~5 900 líneas (casi todo: ciclos de las mascotas y recortes de las caras de Ulloa). Lo devolví
   tal como estaba (`git checkout`); no se cambió nada. Para el próximo que corra el constructor: revisar si es una deriva
   (imágenes nuevas en R2) o si el `escenas.json` de git quedó viejo.
2. **`recursos.mjs bajar --video` no baja todo lo que usa el episodio.** Faltaban los ciclos del gato y el cuervo
   (`mascotas/*/ciclos/v6/…`, rutas que el código arma con variables), el cuervo de chinche y otras: `cuadros_episodio.mjs`
   falló dos veces en s08 por «Error loading image». Las bajé de R2 a mano (sin subir nada). El filtro `delVideo` de
   `recursos.mjs` tendría que incluir las carpetas de mascotas enteras.
3. Hacía falta `pip install pyloudnorm` para que el constructor corra en una sesión nueva.

