# Auditoría tipográfica del Ep. 1, primera mitad (0:00–10:55, escenas s00 a s05)

8 de diciembre de 2026. Criterio: skill **skill-tipografico** (cargado), más `historia/CLAUDE.md` §5,
`videos/COMPOSICION_PANTALLA.md` y `DIRECCION_EXPEDIENTE.md` §22.5 y §24. La otra mitad (s06 en adelante) la audita
una sesión gemela.

**Es una auditoría: no se cambió nada del episodio ni de `src/`.** Lo sistémico va con el diff sugerido; Karma decide.

## Cómo se miró

- `escenas.json` tal como está en la rama (sin reconstruir), imágenes bajadas de R2 (las de las mascotas, que el filtro
  `--video` no trae porque el código arma su ruta, se bajaron aparte; ver «Lo que no es tipografía»).
- 219 cuadros cada 3 s a escala 0,5 (`out/tipo1/`, no van a git) y 18 a escala 1 de los casos dudosos (`out/tipo1_x1/`).
- Tamaño de pantalla de cada tira y ficha del corcho: tamaño del mundo × escala de la toma de cámara en que entra
  (script en la sesión, tabla en §S2). Contraste de colores lisos con `contraste.py` del skill; contraste sobre imagen,
  medido en los píxeles del cuadro (percentiles 2/98 contra la mediana de la caja), que es aproximado.
- Glifos: tabla de caracteres de los TTF de `public/compartido/fuentes` con fontTools.
- Una prueba de composición con las fuentes reales (`prueba` en la hoja de contactos): mayúsculas frente a versalitas y
  a EB Garamond, interletrado 0 frente a +0,05 em, el «≈» y la referencia a 13, 18 y 20 px.

Etiquetas: **medido** (número de un instrumento), **observado** (lo vi en un cuadro), **inferido**.
Lo que falta comprobar con personas, en celular y en tele, está al final.

**Hoja de contactos:** `auditoria_tipografia_mitad1_hoja.jpg` (12 casos, 324 kB).

## Lo que funciona y no hay que tocar

- **Los contrastes de color liso pasan todos** (medido): tinta sobre papel 14,3:1; letra chica `#4f3c22` sobre papel
  8,8:1; ocre de referencia `#6b5332` sobre papel 6,0:1; papel sobre la cartela 13:1; amarillo `#f3d58a` 11,5:1;
  salmón `#f3a08c` 8,0:1; ocre de referencia de cartela `#cbb488` 8,2:1; cabecera SIN BANDO 7,0:1. El problema del
  episodio no es el color: es el **tamaño en pantalla** y el **texto sin placa sobre imagen** (§S2, P1, P2).
- **Las ventanas a pantalla completa** tienen una jerarquía limpia de tres tamaños, 46 / 34 / 26 (título, dato, letra
  chica), a escala 1:1 en pantalla (la ventana de 640 del mundo, a 3,14 de cámara, da 1,00). Cumple la regla del canal.
- **Las cifras alineadas** (`Cifras.tsx`): el arreglo de Playfair 600 dentro de IM Fell está bien decidido y medido.
- **Las preguntas del expediente, la cita de Ulloa y Juan y «Lo grueso se sacaba más abajo.»** (1:12, 2:36, 6:54):
  EB Garamond en caja baja, centradas, con aire. Son lo mejor compuesto de la mitad y muestran lo que el resto pierde
  al estar todo en mayúsculas.

---

## Sistémico (se arregla una vez)

### S1. Mayúsculas sostenidas en frases largas · **grave**

**Qué pasa (observado).** Todo el texto, salvo las preguntas, la cita y la palabra clave, va en mayúsculas: también
frases de 40 a 72 caracteres y bloques de dos y tres renglones. Ejemplos: «NI LA LANCHA NI EL BARCO LLEVAN BANDERA: EL
LIBRO NO DICE DE QUÉ PAÍS ERAN» (10:12, 72 caracteres, mono), «SACABAN MINERAL DE LA ROCA QUE SOSTENÍA LA MINA / Y
TAPABAN EL HUECO CON DESMONTE» (10:37), «LICENCIA DE VIAJE DE COSTUMBRE, / PERO CON UN SÉQUITO MUY GRANDE: MUCHOS
FRANCESES» (5:18), «TEXTO FUNDADOR DE LA TRADICIÓN ANTICORRUPCIÓN / SEGÚN QUIROZ» (2:46), el CICLO de tres renglones
(8:18), los valores del acta (1:15 y 6:30).

**Qué dice el skill.** «Párrafo largo centrado o en mayúsculas» está en la lista de lo que delata una composición
descuidada. Las mayúsculas sirven para rótulos breves (un nombre, una cabecera, un pie de ventana); en una frase se
pierde la silueta de las palabras y se lee más lento. Además, cuando todo está en mayúsculas, la mayúscula deja de
distinguir nada.

**Corrección propuesta.** Una regla de dos líneas para el canal:
- Mayúsculas solo en **rótulos de hasta cinco palabras o 32 caracteres**: nombres, cargos, cabeceras, pies de ventana,
  fechas, «QUINTO REAL = LA PARTE DEL REY».
- Las **frases** (seis palabras o más, o lo que lleve verbo y complemento) van en **caja baja**.

Hay dos maneras de hacerlo, y la prueba de la hoja (panel «prueba», A, B y C) muestra las dos:
- **B: misma fuente, texto escrito en caja baja.** IM Fell es una fuente de versalitas: la caja baja sale como
  versalitas con la inicial alta. No cambia la voz de la ventana, pero las versalitas tampoco tienen ascendentes ni
  descendentes; gana poco en lectura.
- **C: EB Garamond en caja baja**, la voz que ya tienen las preguntas y las citas. Es la que más gana en lectura
  (se ve en el panel C). Cambia la voz de las ventanas: es una decisión de dirección para Gerson.

Recomiendo probar **C** en tres cartelas de la mitad (10:12, 10:37 y 5:18) y decidir mirándolas en un celular. Es un
cambio de datos en `animatic_escenas.py` (el texto) y de la fuente de esas capas; no toca componentes.

### S2. El corcho no garantiza un tamaño en pantalla · **grave**

**Qué pasa (medido).** Los tamaños del corcho están fijados en px **del mundo** (`tam` 34 / 28 / 24; nivel 3 de 26;
referencia de 13 como mínimo, `Riel/Escena.tsx:36` y `:42`), pero la cámara los muestra entre 0,6 y 1,3. Calculé cuánto
mide en pantalla el cuerpo de cada tira y ficha de esta mitad **en la toma en que entra**:

| min | pieza | escala | cuerpo en pantalla | referencia en pantalla |
|---|---|---|---|---|
| 1:01 | LIBRO (ficha) | 0,83 | 18 px | — |
| 2:11 | LLEGO (tira) | 0,76 | 21 px | — |
| 2:12 | CAPT | 0,76 | 21 px | — |
| 2:21 | LOND | 0,72 | 20 px | — |
| 2:24 | REG46 | 0,72 | 20 px | 10 px |
| 2:28 | COAUTORES | 0,80 | 22 px | 11 px |
| 4:16 | PREMIO_DEF | 1,00 | 22 px | 14 px |
| 5:25 | SOCIOS | 0,77 | 17 px | 11 px |
| 5:30 | CONTRABANDO | 0,75 | 21 px | 10 px |
| 6:06 | FACCION | 0,81 | 23 px | 11 px |
| 7:51 | GUAMAN | 0,95 | 21 px | 13 px |
| 8:18 | CICLO (tira) | 0,60 | 17 px | — |
| 10:42 | PISOS (ficha) | 0,60 | **13 px** | 8 px |

13 de las 22 piezas del corcho que entran en esta mitad lo hacen con el cuerpo por debajo de 24 px de pantalla; la
mediana es 22 px. Las que entran con la cámara cerca (CORREG a 1,2; MINEROS, COMERCIANTES y CASILLAS a 1,3) se leen
bien, a 26–28 px. Las referencias en el corcho quedan entre 8 y 18 px.

**Qué dice el skill.** El tamaño se decide al tamaño y la distancia de uso: «Cuerpo según distancia: teléfono 17 pt
(mín. 11), tele 29 pt (mín. 23)». Un video de 1080 visto en un celular apaisado reduce el cuadro a unos 0,44 pt por
px (inferido: 844 pt de ancho entre 1920 px): 24 px de pantalla son unos 11 pt, el piso del teléfono. Por debajo de
24 px, el texto deja de ser legible en el celular; por debajo de 18, tampoco en la tele.

**Corrección propuesta.** El piso se mide en pantalla, no en el mundo: **cuerpo ≥ 24 px de pantalla y letra chica ≥ 18
px de pantalla mientras la pieza se lee** (desde que entra hasta que la voz la deja). Si la toma no da, o se acerca la
cámara o la pieza se agranda, y lo decide el constructor. Un aviso más en el comprobador (en la misma línea que
`composicion_comprueba.py`, que ya conoce las tomas), en Python:

```python
# scripts/composicion_comprueba.py (propuesta): tamaño en pantalla de lo que entra en el corcho
PISO_CUERPO, PISO_CHICA = 24, 18
def escala_en(tomas, t):
    s = None
    for m in sorted(tomas, key=lambda m: m["en"]):
        if m["en"] <= t + 0.5: s = m["escala"]
    return s
for p in props["piezas"]:
    if p["tipo"] not in ("tira", "ficha") or p.get("en", -1) < 0: continue
    s = escala_en(props["tomas"], p["en"])
    cuerpo = p["tam"] * (1 if p["tipo"] == "tira" else 0.78) * s
    ref = max(13, 0.5 * p["tam"]) * s
    if cuerpo < PISO_CUERPO: aviso(p, f"cuerpo a {cuerpo:.0f} px de pantalla (escala {s:.2f})")
    if p.get("ref") and ref < PISO_CHICA: aviso(p, f"referencia a {ref:.0f} px de pantalla")
```

No es un cambio para los planos de mapa (la vista general del corcho, escala ≤ 0,7, al cierre de una escena): ahí el
corcho se mira como imagen y nadie tiene que leer. El aviso es para **la toma en que la pieza entra y la voz la nombra**.

### S3. La ficha tiene la jerarquía al revés · **media**

**Qué pasa (medido en el código).** En la ficha del corcho el cuerpo mide `p.tam * 0.78` (21,8 px del mundo con `tam`
28; `Riel/Escena.tsx:200`) y el `sub` mide `Math.max(26, p.tam * 0.56)` = 26 (`:201`, por el piso de `NIVEL3`). La
letra chica sale **más grande** que el cuerpo, y en Plex SemiBold, que pesa más. Se ve en CORREG (6:55): «CARGO
VENAL DESDE 1678» pesa más que «LA AUTORIDAD DEL REY EN UNA PROVINCIA».

**Qué dice el skill.** Pocos tamaños, bien separados; dos cuerpos casi iguales parecen un error, y uno chico que pesa
más que el principal invierte el orden de lectura.

**Corrección propuesta.** Que el cuerpo de la ficha no baje del nivel 3, y que el nivel 3 sea uno solo (también para la
referencia; ver S5):

```diff
--- a/historia/src/escenas/Riel/Escena.tsx
+++ b/historia/src/escenas/Riel/Escena.tsx
@@ -199,2 +199,2 @@
-          {lineas(p.texto).map((l, i) => <div key={i} style={{ fontFamily: fuente.maquina, fontSize: p.tam * 0.78, lineHeight: 1.2, marginTop: i === 0 && p.titulo ? p.tam * 0.2 : 0 }}>{l}</div>)}
+          {lineas(p.texto).map((l, i) => <div key={i} style={{ fontFamily: fuente.maquina, fontSize: Math.max(p.tam, NIVEL3 + 4), lineHeight: 1.2, marginTop: i === 0 && p.titulo ? p.tam * 0.2 : 0 }}>{l}</div>)}
```

Con `tam` 28: título 31 (imprenta), cuerpo 30 (máquina), sub 26 (mono). Título y cuerpo quedan cerca en tamaño, pero
los separan la familia y el peso, que es lo que ya hace la tira. `riel_compone.caja_pieza` mide la ficha con el mismo
0,78 y hay que cambiarlo allí también, o las cajas quedan cortas.

### S4. Interletrado de las mayúsculas, distinto en cada componente · **media**

**Qué pasa (medido en el código).** La misma IM Fell en mayúsculas lleva interletrado **0** en las cartelas de las
ventanas (`Mesa/Escena.tsx:364`: solo mono y máquina reciben `0.06em`), **0,03 em** en el título de la ficha
(`Riel/Escena.tsx:199`), **0,04** en los rótulos viejos de la Mesa (`Mesa/Escena.tsx:91-92`), **0,05** en los hitos
(`Linea.tsx:333`) y **0,08** en las etiquetas del acta (`Acta.tsx:341`). La máquina va a 0,03 en la tira y 0,06 en las
cartelas; la mono, de 0,02 a 0,12.

**Qué dice el skill.** «Interletrado en mayúsculas breves: +0,04 a +0,08 em»; en prosa, 0. En la prueba (panel D) el
rótulo a +0,05 respira y separa las palabras sin estirarse; a 0, las mayúsculas de IM Fell se tocan.

**Corrección propuesta.** Un valor por familia, en un solo lugar, y que los componentes lo lean:

```diff
--- a/historia/src/estilo/fuentes.ts
+++ b/historia/src/estilo/fuentes.ts
@@ -39,1 +39,12 @@
 };
+
+/**
+ * Interletrado de las mayúsculas, por familia (skill-tipografico: +0,04–0,08 em en rótulos breves; 0 en frases en caja
+ * baja). Un solo valor por familia, para que la misma letra no se vea distinta en la ventana, la ficha y el acta.
+ */
+export const espaciado = {
+  imprenta: '0.05em',
+  maquina: '0.04em',
+  mono: '0.06em',
+  /** frases en caja baja (libro, y las frases que pasen a caja baja según S1) */
+  frase: '0',
+};
```

```diff
--- a/historia/src/escenas/Mesa/Escena.tsx
+++ b/historia/src/escenas/Mesa/Escena.tsx
@@ -364 +364 @@
-        letterSpacing: c.fuente === 'mono' || c.fuente === 'maquina' ? '0.06em' : undefined, fontVariantNumeric: c.fuente === 'titulo' ? 'lining-nums' : undefined,
+        letterSpacing: espaciado[c.fuente as keyof typeof espaciado] ?? undefined, fontVariantNumeric: c.fuente === 'titulo' ? 'lining-nums' : undefined,
```

Y lo mismo en `Riel/Escena.tsx:143, 199`, `Linea.tsx:333` y `Acta.tsx:341`. **Ojo:** +0,05 em ensancha unos 5 % una
línea de 34 px; `riel_compone.ancho_texto` tiene que medir con el mismo valor o algunas cartelas pasarán a dos renglones.
Correr el constructor y la rutina de composición después.

### S5. Referencias: tres tamaños, cuatro formatos y casi ilegibles · **media**

**Qué pasa.**
- *Tamaño (medido):* 13 px en la ventana (`refTam: 13`, p. ej. V_PISCO a 5:33, V_CANETE a 4:01), 17 en otras (V_LIMA,
  V_REPARTO), 23 en V_JUICIO (7:45); 13 px fijos en los hitos (`Linea.tsx:338`); 12–14 en el acta (`Acta.tsx:427`);
  8–18 px en el corcho (S2). La de V_CANETE son **dos renglones de 60 caracteres a 13 px** (4:01).
- *Formato (observado):* «Q, P. 66» (tiras), «Q, p. 72» (cita, 2:36), «Q, p. 122» (palabra clave, 4:24), «Quiroz pp.
  63-64 y n. 7» y «Quiroz p. 65» (hitos, `linea.json`), «QUIROZ, P. 85» (acta), «QUIROZ, P. 84; P. 92» (V_NOCHE).
  Cuatro maneras de escribir lo mismo, a veces en el mismo cuadro (2:12: el hito dice «Quiroz p. 65» y la tira de abajo
  «Q, P. 65»).

**Qué dice el skill.** «Nada que deba leerse bajo 14 px»; y una misma función, una sola forma. La cita con su página es
algo que el canal decidió mostrar (CLAUDE §5): si está para leerse cuando alguien pausa, tiene que poder leerse pausado
en un celular.

**Corrección propuesta.**
- Un solo tamaño de referencia: **18 px de pantalla** en ventanas, hitos y acta; en el corcho, el mismo piso medido en
  pantalla (S2). En la prueba (panel F), 13 px no se lee en el cuadro reducido; 18 sí.
- Un solo formato. Propongo **«QUIROZ, P. 66»** en todas partes (solo cuatro letras más que «Q, P. 66», y no obliga a
  adivinar quién es Q). Si Gerson prefiere la abreviatura, «Q, P. 66» en todas partes, también en `linea.json` y en la
  cita, y la primera vez que aparece se escribe entera.
- La nota de la equivalencia de V_CANETE (dos renglones) no es una referencia: es una aclaración. Se acorta a un renglón
  («≈ CÁLCULO NUESTRO, NO ESTÁ EN QUIROZ») y el detalle va a la descripción del video.

### S6. Caracteres que IM Fell no tiene · **leve**

**Qué pasa (medido).** IM Fell (versalitas e itálica) no trae «≈» (U+2248) ni «●» (U+25CF). En «≈ 25 MILLONES DE SOLES
DE HOY*» (4:01) y «≈ DE UNA A DOS SEMANAS DE TRABAJO EN LA MINA*» (7:04) el «≈» sale de otra fuente de respaldo, más
fino y de otro dibujo (panel G de la prueba). Los puntos del mapa de Quito (2:10) son texto «●» en imprenta: también
salen de respaldo.

**Qué dice el skill.** «Una letra que la fuente no tiene activa otra fuente y altera la línea entera.»

**Corrección propuesta.** Que el «≈» entre en la racha de cifras, que ya va en Playfair (que sí lo tiene):

```diff
--- a/historia/src/components/texto/Cifras.tsx
+++ b/historia/src/components/texto/Cifras.tsx
@@ -14 +14 @@
-export const RACHA_CIFRAS = /\d(?:[\d.,]|\s(?=\d)|[-–](?=\d))*(?:\s?%)?/g;
+export const RACHA_CIFRAS = /(?:≈\s?)?\d(?:[\d.,]|\s(?=\d)|[-–](?=\d))*(?:\s?%)?/g;
```

En «≈ DE UNA A DOS…» el «≈» no va pegado a una cifra; ahí conviene escribir «UNAS UNA A DOS SEMANAS…» o «ENTRE UNA Y
DOS SEMANAS…», que además se oye mejor. Los puntos del mapa deberían ser una capa de dibujo (un círculo), no una letra.
`riel_compone.ancho_texto` mide las rachas con Playfair: hay que darle la misma expresión.

### S7. Cortes de renglón sin control · **media**

**Qué pasa (observado).** Las cartelas cortan donde se acaba el ancho, no donde termina el sentido:
- «CERCA DE 100 MILLONES DE PESOS EN 10 / AÑOS» (6:18): la cifra queda separada de su unidad y la última línea es una
  sola palabra.
- «3 BARCOS FRANCESES · / PISCO» (5:36): el punto medio queda colgando al final del renglón.
- «EN EL PERÚ, DESDE 1736: LA / DÉCIMA» (9:35): el artículo arriba y la palabra que importa sola abajo.
- «EN PISCO, UN INTERINO OCUPA / EL LUGAR DEL TITULAR FRANCISCO / ESPINOSA» (5:55): el nombre partido.

**Qué dice el skill.** «Mantén unidos con espacio indivisible el número y su unidad»; «línea final de una sola palabra
en un título» y «número separado de su unidad al final del renglón» están en la lista de descuidos; «un título que no
cabe: busca un corte por sentido».

**Corrección propuesta.** Dos cosas, las dos baratas:
1. En el constructor, unir con espacio indivisible la cifra y lo que mide, y el artículo con su sustantivo cuando sea
   corto:
   ```python
   # animatic_escenas.py (o riel_lib.capa_txt): antes de medir y de escribir la capa
   import re
   def junta(s):
       s = re.sub(r"(\d) (?=[A-ZÁÉÍÓÚÑ%])", "\\1\u00a0", s)          # 10 AÑOS, 3 MILLONES, 25 %
       s = re.sub(r"\b(LA|EL|LOS|LAS|UN|UNA|DE|EN|Y) (?=\S)", "\\1\u00a0", s)  # LA DÉCIMA, EN PISCO
       return s.replace(" · ", "\u00a0· ")                          # el punto medio no abre renglón
   ```
2. En la capa de texto de la Mesa, `textWrap: 'balance'` (lo soporta el Chrome del render): reparte los renglones a lo
   ancho y evita la palabra sola abajo.
   ```diff
   --- a/historia/src/escenas/Mesa/Escena.tsx
   +++ b/historia/src/escenas/Mesa/Escena.tsx
   @@ -362 +362 @@
   -      <div style={{ ...base, width: c.w, textAlign: c.alinea === 'izquierda' ? 'left' : c.alinea === 'derecha' ? 'right' : 'center',
   +      <div style={{ ...base, width: c.w, textWrap: 'balance', textAlign: c.alinea === 'izquierda' ? 'left' : c.alinea === 'derecha' ? 'right' : 'center',
   ```
   Hay que comprobar que `riel_compone` cuente los mismos renglones (balance no cambia cuántos son, solo dónde corta;
   la caja tiene el ancho `c.w` fijo). Y mejor aún, en los casos de arriba, cortar a mano por sentido con una lista:
   `["CERCA DE 100 MILLONES DE PESOS", "EN 10 AÑOS"]`.

### S8. Seis familias, y dos con el papel cruzado · **leve**

**Qué pasa (observado).** En esta mitad se usan seis familias: Special Elite (máquina: corcho, acta, pies de ventana),
IM Fell (imprenta: cartelas de ventana, títulos de ficha, hitos), Playfair (cifras; y además el título «PLATA PIÑA»,
9:18, y los «+» y «=» de V_INGENIO), Plex Mono (letra chica), EB Garamond (preguntas, cita, palabra clave) y Oswald
(sellos del acta). Cada una tiene un papel nombrable, con dos cruces:
- **Plex Mono** es la letra chica (referencias, `sub`, segunda línea), pero también se usa para **frases de cuerpo**:
  «LOS BARCOS VAN SIN BANDERA» (5:33), «CÓMPLICES DE LA DOBLE CUENTA» (7:10), ««EL MEDIO PREFERIDO»» (10:09) y la de 72
  caracteres de 10:12. El espectador no sabe si leer eso como dato o como nota al pie.
- **«PLATA PIÑA»** es el único título de ventana en Playfair; todos los demás títulos de ventana (46 px) van en IM Fell.

**Qué dice el skill.** «Otra familia, solo si aporta una diferencia que puedas nombrar»; «más familias que trabajos» es
un descuido.

**Corrección propuesta.** Datos, no código: las frases en mono pasan a imprenta 34 (o a caja baja, según S1), y «PLATA
PIÑA» a imprenta 46. La mono se queda solo para la letra chica.

---

## Puntual (en orden de minuto)

| min | escena · pieza | gravedad | qué pasa | corrección |
|---|---|---|---|---|
| 0:03–0:21 | s00 · mapa de apertura | media | «CAPITAL DEL VIRREINATO» y «LA MINA DE MERCURIO DEL REY» bajo LIMA y HUANCAVELICA: mono clara, chica, sobre el mapa sin placa (observado a escala 0,5: no se leen). | Placa o halo continuo, o quitarlas: la voz ya lo dice y el mapa se reconoce sin ellas. |
| 1:01 | s00 · LIBRO | media | «HISTORIA DE LA CORRUPCIÓN EN EL PERÚ» entre comillas y en mayúsculas; a 0,83 de cámara, el cuerpo a 18 px (S2). | El título de un libro va en cursiva (skill §6): *Historia de la corrupción en el Perú* en EB Garamond cursiva, caja baja. Acercar la cámara en esa toma. |
| 1:15–1:30 | s00 · acta de Vega | leve | Valores en máquina a 17 px de pantalla, etiquetas a 25 en ocre, referencia a 14 (observado a escala 1). Se lee a 1080, justo; en celular, no. | Que el acta ocupe más cuadro en la toma (es una pieza simétrica, puede ir a 0,75 del alto) o valores a 22. |
| 2:03–2:08 | s01 · V_QUITO, ORDEN APARTE | **grave** | Tres renglones en mayúsculas, color tinta con halo claro, **sin cartela**, sobre el paisaje: 2,2:1 medido en la caja (`animatic_escenas.py:310`, `respaldo=False`). Es la orden que explica por qué Ulloa y Juan escriben. | Cartela como las demás (`respaldo=True`, color papel). Y en caja baja (S1). |
| 2:11–2:24 | s01 · LLEGO, CAPT, LOND, REG46 | media | Entran a 0,72–0,76 de cámara: 20–21 px. | S2: acercar la toma cuando entra cada una. |
| 2:12 | s01 · hitos y OCT44 | leve | El hito dice «1744 · BARCOS SEPARADOS · CAPTURAN A ULLOA» con «Quiroz p. 65» y la tira debajo repite «OCTUBRE DE 1744 · BARCOS SEPARADOS» con «Q, P. 65». | S5 (un formato). La repetición es de composición: la tira debería decir lo que el hito no dice (el mes). |
| 2:46 | s01 · V_DISCURSO | leve | «TEXTO FUNDADOR DE LA TRADICIÓN ANTICORRUPCIÓN / SEGÚN QUIROZ» en mayúsculas, alineado al centro en dos renglones de largo muy distinto. | Caja baja (S1); el «según Quiroz» como letra chica debajo, no como segundo renglón del mismo cuerpo. |
| 3:48 | s02 · CARGO VENAL (V_REMATE) | media | «CARGO VENAL: / UN CARGO QUE SE PAGABA PARA OBTENERLO» en amarillo **sin cartela** sobre la madera: el color pasa (6,4–9,6:1 contra la madera lisa, medido) pero las vetas cruzan las letras. | Cartela. Es una definición: es de lo que más se tiene que leer. |
| 4:01 | s02 · V_CANETE, ≈ 25 MILLONES | media | «≈» de otra fuente (S6); nota de dos renglones a 13 px (S5). | S5 y S6. |
| 4:24 | s02 · palabra clave «premio» | media | La palabra queda encima de la ficha «LO QUE EL VIRREY GANABA», que se transparenta detrás del velo oscuro (observado a escala 1): letra sobre letra. Su pie «LA PALABRA DE QUIROZ · Q, p. 122» a unos 13 px. | Velo opaco detrás de la palabra clave, o correr la cámara para que caiga sobre corcho limpio. Pie a 18 px y en el formato de S5. |
| 4:45–5:18 | s03 · V_LIMA | leve | Tamaños 46 («FUERTEMENTE ENDEUDADO», salmón) y 34 en la misma columna; correcto. Pero la frase de 5:18 tiene 47 caracteres en mayúsculas. | S1. |
| 5:25 | s03 · SOCIOS | media | Entra a 0,77: cuerpo a 17 px. | S2. |
| 5:36 | s03 · V_PISCO | media | «3 BARCOS FRANCESES · / PISCO» (S7); «LOS BARCOS VAN SIN BANDERA» en mono como frase (S8). | `["3 BARCOS FRANCESES", "EN PISCO"]` o una sola línea más ancha. |
| 5:55 | s03 · V_PISCO, ESPINOSA | leve | Nombre propio partido en dos renglones (S7). | Espacio indivisible entre nombre y apellido. |
| 6:18 | s03 · V_MADRID | media | «EN 10 / AÑOS» (S7). | S7. |
| 6:30 | s03 · acta de Castelldosrius | leve | «SEPARADO DEL CARGO EN 1709; MURIÓ EN LIMA EN 1710, ESPERANDO SU APELACIÓN» en dos renglones de máquina en mayúsculas a ~17 px. | Como el acta de Vega; y S1 si los valores largos pasan a caja baja. |
| 7:04 | s04 · V_PUEBLO | leve | «≈ DE UNA A DOS SEMANAS…»: «≈» de respaldo (S6); la referencia «Q, PP. 67-68 Y N. 16» a 17 px y la de la nota a 13. | S5, S6. |
| 8:18 | s04 · CICLO | media | Tres renglones numerados en una tira a 0,6 de cámara: 17 px; el `sub` «EL CICLO · SÍNTESIS NUESTRA» a 16. Es la síntesis del episodio. | Es de lo que más se tiene que leer: acercar la cámara o mostrarla en una ventana. |
| 9:00–9:10 | s05 · V_HORNO | leve | Los rótulos de los pasos 3 y 4 entran con la cartela vacía un instante (9:03, observado: la caja negra se ve sin letra). | Que la caja entre con la letra (misma curva de opacidad), no antes. |
| 9:18 | s05 · PLATA PIÑA | leve | Único título de ventana en Playfair (S8). | Imprenta 46. |
| 9:35 | s05 · V_FUNDICION | media | «LA / DÉCIMA» (S7). (`animatic_escenas.py:731`) | Corte por sentido: `["EN EL PERÚ, DESDE 1736:", "LA DÉCIMA"]`. |
| 9:45 | s05 · SIN SELLO | media | El tachado llega 1,1 s después de la letra (`tacha = ley + 1,6`, la letra en `ley + 0,5`): 29 caracteres a 17 c/s piden 1,7 s. Y la raya roja pasa por la mitad de la mayúscula salmón: tachada, ya no se lee. | Tachado a `ley + 2,3` como mínimo; o tachar solo «PROHIBIDO», que es lo que se incumple. |
| 10:12 | s05 · V_PLAYA | media | La frase de 72 caracteres en mono mayúscula a 26 px, en un solo renglón al pie (S1, S8). | Dos renglones en imprenta 34, en caja baja; o acortarla: «Sin bandera: el libro no dice de qué país eran». |
| 10:37 | s05 · V_ROCA | leve | Dos renglones largos en mayúsculas amarillas (S1). | Caja baja. |
| 10:42 | s05 · PISOS | **grave** | La ficha que ordena lo desviado en cuatro pisos entra con la cámara a 0,6: título a 19 px, cuerpo a **13 px**, referencia a 8. Es el resumen de la primera mitad y no se puede leer. | Acercar la cámara a la ficha cuando entra (≥ 1,1) y alejarse después. |

## Contra la regla del canal de 2–3 tamaños por plano

- **Ventanas:** cumplen (46 / 34 / 26, más la referencia, que el manual no cuenta). Salvo V_JUICIO, donde la referencia
  sale a 23 y queda casi igual al nivel 3 (26): parece un error de tamaño, no una decisión.
- **Corcho:** en un plano con tiras, fichas y fotos conviven el título de ficha (31), el cuerpo de la tira (28), el `sub`
  (26), el cuerpo de la ficha (22), el pie de foto (~20) y la referencia (14), todo multiplicado por la misma escala de
  cámara: **cinco o seis tamaños**, varios a 2–4 px de distancia. Con S3 (cuerpo de ficha = `tam`) y S5 (una sola letra
  chica) quedan tres: 31, 28 y 26 del mundo, más la referencia.
- **Riel:** imprenta 46 (años) y 36 (fecha del hito), máquina 26–27, mono 21 y 13: también cinco. El riel es una pieza
  aparte y repetida, y se lee como tal; lo único urgente es la referencia de 13 px (S5).

## Lo que no es tipografía pero apareció

- `node scripts/recursos.mjs bajar --video 005-la-plata-y-el-mercurio` no baja los ciclos de las mascotas
  (`compartido/imagenes/expediente/mascotas/…/ciclos/v6/…`): el código arma esos nombres con variables y el filtro
  `delVideo` no los encuentra. El render de cuadros se cae a los 54 s con «Error loading image … cuervo-roba-der-02.png».
  Los bajé aparte (492 archivos del manifiesto, sin subir nada). Arreglo propuesto: que `delVideo` incluya siempre la
  carpeta `compartido/imagenes/expediente/mascotas/`.
- 2:12: la tira OCT44 repite el hito de 1744 (composición, no letra).

## Qué falta probar con personas

Lo de arriba lo midió una máquina o lo vi yo en cuadros. Falta:
1. **Celular**: el episodio (o la hoja de contactos a tamaño real) en un teléfono apaisado y en vertical. Pregunta
   concreta: ¿se lee la tira de 2:21 («LONDRES · LA ROYAL SOCIETY / LO HACE MIEMBRO», 20 px) sin pausar? ¿Y la ficha
   PISOS de 10:42?
2. **Mayúsculas frente a caja baja (S1)**: tres cartelas en las dos versiones, mostradas a alguien que no conoce el
   guion, a 3 s cada una. Contar qué recuerda de cada una.
3. **Referencia (S5)**: con el video en pausa en un celular, ¿se lee «Q, P. 66» a 13 y a 18 px? ¿Se entiende «Q» sin
   explicarlo?
