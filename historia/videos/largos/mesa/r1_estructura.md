# Flujo de los largos · ronda 1 · silla de ESTRUCTURA VISUAL

2026-12-11 · skill `estructura-visual-motion` (Block, *The Visual Story*; Shaw, *Design for Motion*).

**Cómo cargué el skill.** Con la herramienta Skill (`estructura-visual-motion`), y además con Read las referencias
`references/estructura-y-secuencia.md` (§3, §7, §10, §11) y `references/proceso-motion.md` (§17). No cargué otros skills.
Frases textuales para comprobar:

- SKILL.md, «Idea central», punto 4: «Si todo está enfatizado, pierdes capacidad de enfatizar.»
- `estructura-y-secuencia.md` §3: «La intensidad no sube uniformemente: intentos fallidos, esperas e información nueva producen subidas y descensos.»
- `proceso-motion.md` §17, fase 6: «revisar la secuencia completa periódicamente.»

Hechos que uso sobre el repo: `historia/CLAUDE.md` §5 («Cada escena declara "intensidad": 1–5; la curva del video sube hacia el
clímax y no es plana») y las reglas declarables `intensidad-plana` y `pico-temprano` (§4 del mismo archivo).

## 1. Cómo trabaja un profesional de mi oficio en un largo

Block arma un largo por **actos**, no por plano: cada acto tiene su propia relación contraste/afinidad, y la curva del
episodio es la suma de esas curvas (§3). El orden de trabajo es el de Block §11, que coincide con Shaw §17:

1. Un **gráfico de intensidad** con la columna de *transformación* («qué cambió»); sin ella la curva «decora una subida genérica» (§3).
2. **Constantes, progresiones y una excepción reservada** (§8): lo que fija el mundo visual del episodio y lo que sube.
3. Un **color script** en masas, por acto (§7): dónde cambia, qué aparece por primera vez, dónde se concentra la diferencia.
4. **Storyboard como herramienta de reescritura**, con un verbo bajo cada miniatura (§10); luego **animatic** para ver duración,
   pausas insuficientes y cortes antes de comprender (§10).
5. **Style frames** (Shaw fase 4) solo después, con tres situaciones distintas para probar que el lenguaje admite variación.
6. **Acabar al servicio de una estructura probada** (Block §11, paso 9) y revisar la secuencia completa de vez en cuando (Shaw fase 6).

En un largo no se pule 18 minutos seguidos: se prueba el **riesgo principal** (fase 5) en la ventana del pico, y el resto se
revisa en baja fidelidad.

## 2. Qué falló en los largos hechos

- **Ep. 3, afinidad casi total y cumbres sin contraste.** `003-la-deuda-defraudada/auditoria_visual_estructura_2026-12-04.md`:
  de las cuatro cumbres del guion, solo los gallinazos eran la imagen más intensa. Las barras 100/65 no eran barras (hallazgo 1),
  «LOS CONSOLIDADOS» era una tira de 100 px (2) y la cifra 948 500, el pico declarado en 5, tenía el peso de cualquier cartel (3).
- **Ep. 3, curva declarada distinta de la del guion.** `pendientes_2026-12-05.md` l.41: `escenas.json` dice 4·3·2·5·4·4·4·3 y el
  guion 4·3·2·5·3·4·3·2. `arbitraje_visual_2026-12-04.md` C30 pidió bajar s04, s06 y s07 a 3·3·2. Nadie medía la curva: se
  declaraba. `npm run validar` seguía acusando «curva de intensidad plana» en s05–s07 (`005-…/revision_gerson_2026-12-05_HI_aplicada.md` l.48).
- **Ep. 3, el contraste de espacio se gastó al principio.** Hallazgo 8: entre t0016 y t0095 (≈ 8 min) no hay otro cambio de espacio
  que el de Chincha al inicio; se vio recién en la auditoría del animatic A1, ya con voz final.
- **Ep. 3, planos abiertos de ≈ 75 s con letra ilegible** (hallazgo 5): saturado y a la vez esquelético; era visible desde la miniatura.
- **Ep. 1 y Ep. 2: la estructura entró como auditoría tardía.** `producir-episodio/SKILL.md` Fase 5 pone a `estructura-visual-motion`
  después del animatic completo; Block §11 la pone antes del acabado. Resultado: seis hallazgos de 14 pidieron rehacer composición.
- **Ep. 1: la curva sí tuvo pico** (`005-…/escenas.json`: 3·1·3·3·3·4·5·4·4·3·1, el 5 en la séptima escena), pero la medimos a posteriori y
  con la intensidad que cada autor escribió, no con el cuadro.

Resumen: el color script y los style frames no existían como artefactos; la curva era una declaración sin medida.

## 3. Del short al largo

**Adopto tal cual** (de `FLUJO_SHORTS.md` y mi `r2_estructura`): constantes/progresiones/excepción en la biblia, curva medida contra
declarada en cada animatic, y que mi nota bloquee solo si **el golpe no es el pico medido**.

**Ajusto:**

- La unidad de la curva pasa de beat a **escena dentro de un acto**. Un short tiene un golpe; un largo tiene cumbres por acto y un
  pico del episodio (en el Ep. 3, la cifra de Novoa).
- Aparece el **color script por acto**, que en un short sobraba.
- La **excepción reservada** se cuenta por episodio (el rojo de la brasa en el Ep. 3 funcionó porque el rojo no se gastó antes).
- Las «tres cifras» por beat (escala, tinta, plano) se piden solo en las escenas de intensidad ≥ 4 y en las de cambio de espacio.

**No sirve:** un tablero de una fila por beat para 18 minutos (≈ 200 filas; nadie lo lee ni mantiene) ni un animatic completo por
vuelta. La prueba con tres personas se hace una vez por acto-pico, no por episodio.

## 4. Escalera de fidelidad

Unidad de trabajo: **el acto** (3–4 por episodio, de 3–6 min) para la estructura, y **el párrafo audiovisual** solo para las escenas
pico y de cambio de espacio.

| Vuelta | Qué veo | Qué reviso |
|---|---|---|
| E0 · Episodio en una hoja | Curva declarada (escena → intensidad → transformación en una frase), color script en 6–8 masas, constantes, progresiones, excepción | Que el pico esté al 70–85 % del tiempo, no antes (`pico-temprano`); que cada subida tenga su transformación (§3); que el cierre vuelva a afinidad (CLAUDE §5) |
| E1 · Acto en miniaturas grises | 1 miniatura por escena y por cambio de idea, 360 px, con su verbo (§10) | Silueta y gris: ¿el pico es el cuadro más grande y oscuro? ¿hay tres miniaturas seguidas iguales? ¿dónde se gasta el cambio de espacio? |
| E2 · Pico en animatic | Solo la ventana del pico (la de la cifra con su silencio, p. ej. 335–340 s del Ep. 3) con voz de trabajo | La prueba de riesgo (Shaw fase 5): la cámara no se mueve en el silencio; ninguna transición vecina tiene más actividad que el pico |
| E3 · Cuadros de estilo | 3 por acto: el pico, el cambio de espacio, el cierre, con tiempos reales | Que el lenguaje admita variación (Shaw fase 4); rojo y espacio reservados |
| E4 · Episodio en hoja de contacto | 1 cuadro cada 10–20 s + tira a 128 px + curva medida | Medida contra declarada; planos abiertos > 6 s con letra bajo 13 px; secuencia completa (Shaw fase 6) |
| E5 · Auditoría final | Hoja de cuadros + extractos de los picos | Una pasada por componente (`revision-video.md`), sin render del episodio entero |

Los renders de video solo si Gerson los autoriza (`RETOMAR_EP3.md` §2); todo lo anterior sale con cuadros fijos y el Studio.

## 5. Artefactos compartidos

| Qué | Dónde | Quién escribe | Cuándo | Formato |
|---|---|---|---|---|
| Curva declarada y transformación por escena | biblia del episodio, tabla | Yo; Dirección firma | E0 | una fila por escena: id, minuto, intensidad 1–5, «al principio… cambia… al final…» |
| Constantes / progresiones / excepción | biblia | Yo | E0 | 3 listas cortas, cada una observable |
| Color script | biblia | Yo (Pantalla fija los valores) | cierre de E1 | 6–8 masas por acto, con el cambio que lleva cada una |
| Intensidad medida | tablero, columna por escena | Constructor la calcula; yo la leo | E2 en adelante | escala_pct del dominante, actividad px/s, cambios de espacio por minuto; bandera «declarada ≠ medida» |
| Verbo por miniatura | tablero | Yo con Imagen | E1 | un verbo del §10 |
| Qué sostiene la voz en cada escena | tablero | Enseñar | E1 | texto |
| Minutos de silencio y pausas | tablero | Sonido | E1 | segundos reales (`voz_palabras.json`) |
| Notas de revisión | `notas_<acto>_vN.md` | Todas las sillas | cada vuelta | segundo, silla afectada, prioridad |

Recibo de Mairena el mapa de giros por acto; de Dirección, el pico elegido; de Imagen, las miniaturas; de Animación, la curva de actividad;
de Sonido, los silencios. No edito columnas ajenas.

## 6. Puertas

**Preguntas:** (E0) ¿cada subida de la curva tiene una transformación en una frase? (E1) ¿el pico es el cuadro más grande y oscuro en
grises y a 160 px se ve la cifra? (E2) ¿hay un cambio de espacio reservado que aún no se gastó? (E4) ¿la curva medida cumple la declarada?

**Bloquea (3 cosas):**

1. el pico declarado no es el pico medido (lo que pasó con la cifra de Novoa);
2. una escena pico sin plano propio (misma escala y peso que sus vecinas);
3. un dato cuantitativo dibujado de modo que no se pueda extraer (las barras 100/65), porque Block y Shaw §13 piden que la
   proporción se conserve.

**Solo avisa:** planos abiertos largos, curva con subidas monótonas, cambios de espacio gastados antes del 40 % del episodio, rojo
fuera de lo reservado, el color script sin distribuir, sticker (hallazgo 13), cortes duros solo en actas.

## 7. Impactos en las otras sillas

| Si cambio… | Aviso a… |
|---|---|
| El pico del episodio | Dirección (biblia), Mairena (giro), Sonido (silencio), Plataforma (gancho y miniatura) |
| La intensidad de una escena | Animación (peso y px/s), Constructor (`escenas.json`, reglas) |
| El color script | Pantalla (valores, contraste), Imagen (qué se genera) |
| Qué se reserva (rojo, cambio de espacio) | Imagen, Pantalla, Sonido |
| La escala del dominante en una escena | Pantalla (rejilla, mínimo de letra), Enseñar (cuánto cabe) |

## 8. Coordinación entre dos cuentas

- La **biblia** y su tabla de curva se escriben en un solo archivo por episodio y se versionan por fecha; solo Dirección cambia la curva.
- El registro de **decisiones** (qué se reservó y qué se gastó) en el repo, para que la otra cuenta no vuelva a gastar el rojo.
- La **curva medida** sale de un script que la otra cuenta pueda correr (la ejecuta el Constructor; yo solo defino qué mide).
- Al entrar un episodio a medias (Ep. 3, guion v7): E0 se rehace primero con las 8 escenas de `escenas.json` y la curva del guion, y se
  resuelve la discrepancia 4·3·2·5·4·4·4·3 contra 4·3·2·5·3·4·3·2 antes de tocar nada visual.
- Cada vuelta deja una nota con fecha en `notas_<acto>_vN.md`, para no depender de esta conversación.
