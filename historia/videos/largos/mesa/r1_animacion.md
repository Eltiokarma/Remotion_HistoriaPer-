# Flujo de los largos · ronda 1 · silla de animación

2026-12-11. Skills cargados con la herramienta Skill (los dos existen): `diseno-y-animacion` y `design-interface-animation`.

- `diseno-y-animacion`, D·1 «¿Se anima?»: «**Anima el cambio que hay que inferir; congela lo que hay que comparar.**»
- `design-interface-animation`, §1 «La puerta»: «Si ninguno aplica, el cambio es instantáneo.»

Aviso de alcance: los dos skills son de interfaz. Su escala de tiempo (`micro`…`largo`, 120–480 ms) **no se traslada** al video: manda
`historia/CLAUDE.md` §4 (pesos `solemne/pesado/natural/ligero/tenso`), como dice «Quién manda» del skill. Se traslada el método: oficios,
ficha, tres relojes, medir contra lo declarado, interrupción y fidelidad.

## 1. Cómo trabaja un profesional en un documental largo

1. **Decide qué se mueve antes de mover** (`diseno-y-animacion` D·1; `design-interface-animation` §1): seis oficios (identidad, orientación,
   respuesta, atención, explicación, carácter). En el canal `canal-historia/movimiento.md` §1–2 ya los llama motivo y papeles. Sin oficio, quieto.
2. **Pose a pose** (`design-interface-animation` §3, staging y pose a pose): primero los estados clave por párrafo, después los trayectos.
3. **Tres relojes** (§4): primera respuesta, disponibilidad, final visual. En video el reloj lo manda la voz (CLAUDE §4, principio 9): la pieza
   entra en la palabra o hasta 0,5 s después (P1), y lo importante «se mueve más lento y con más masa».
4. **Presupuesto de actividad.** El skill pide un gráfico de intensidad y excepción del tamaño de un control (`diseno-y-animacion`
   «Skills hermanos»; `design-interface-animation` §7). En un largo la excepción es **una escena clímax**, y se declara en cifras: cuánto se
   mueve cada minuto, no solo «intensidad 1–5».
5. **Ficha por movimiento nuevo** que termina en «si se quita, se pierde: …» (D·8); si queda vacía, se quita.
6. **Prueba de la vez cincuenta** (§1, pregunta 4): en 18 minutos, la entrada de cartel que se repite 140 veces es la que más desgasta.

## 2. Qué falló en mi parte (con prueba)

| # | Falla | Prueba |
|---|---|---|
| 1 | **Saturación de carteles:** 30–40 carteles iguales en cuadro; el plano de cierre se abre a «mapa» y deja texto de 10–12 px de 20 a 40 s | `003-…/auditoria_visual_diseno_2026-12-04.md` hallazgos 1 y 3; `lecciones.md` P2, T3 y «Lo que más se repitió» n.º 1 |
| 2 | **Mi auditoría llega en la Fase 5**, con el animatic montado, y se aplicó solo a dos ventanas de muestra | `003-…/pendientes_2026-12-05.md` §3 («sin aplicar todavía»); `producir-episodio/SKILL.md` Fase 5 |
| 3 | **Nadie mide la actividad.** La curva de `escenas.json` (4·3·2·5·4·4·4·3) no coincide con la del guion (4·3·2·5·3·4·3·2); busqué «px/s» y «actividad» en `historia/scripts/` y en `canal-historia/movimiento.md` y no aparecen: solo se comprueban geometría y rótulos | `pendientes_2026-12-05.md` §3; `scripts/riel_comprueba.py` |
| 4 | **Cortes que saltan** (anticipación que arranca antes del cuadro 0, ~225 px; deriva que reinicia con cada escena) | `lecciones.md` M11–M13 (Ep. 2, `salto_cortes_2026-12-04`) |
| 5 | **Piezas que entran antes de nombrarse o salen de golpe; escenas planas** (n.º 2 y 3 de «Lo que más se repitió») | `lecciones.md` P1, M1, M2; notas A4 del Ep. 1 |
| 6 | **Lo que ocurre en movimiento no se ve en una hoja:** un solape de 39 px se informó como «roce de 2–3 cuadros» | `lecciones.md` R4 |
| 7 | La regla «retira lo que ya cumplió» (mía) chocó con «nada se borra» y se rechazó | `arbitraje_visual_2026-12-04.md` §0.2; `lecciones.md` P5 |

La causa común: yo opino sobre cuadros cuando ya está todo fijado, y la intención de movimiento no está escrita en ninguna parte antes.

## 3. Del short al largo

| Pieza del flujo de shorts | Decisión |
|---|---|
| Qué se anima y qué se congela, escrito en V0 | **Adopto**, pero **por escena y por párrafo**, no por short |
| Tabla de movimiento (oficio, peso, recorrido, palabra ancla, «si se quita») | **Adopto** como columna del tablero |
| Curva de actividad medida contra la declarada; «ninguna transición con más actividad que el golpe» | **Adopto y reinterpreto:** el golpe es la escena clímax y la comparación va por ventanas de 10 s, no por segundo |
| Voz de trabajo con la voz real | **Adopto** (el largo ya la tiene: Fase 2 del skill actual). El peso depende de la prosodia |
| Animatic en grises a 540×960 y «un render del animatic no cuenta» | **Ajusto:** el largo no se renderiza entero; se renderizan tramos (R1). Para mi medición basta `escenas.json` + cuadros cada 1 s, sin render de video |
| Tira del golpe, cuadro 0 incluido | **Adopto** por cada transición de cámara y cada entrada importante |
| Prueba con 3 personas sobre todo el video | **No sirve en 18 min**; adapto a muestras de ~2 min (las que ya ve Gerson) |
| Hasta 3 vueltas V2′ sobre la pieza entera | **No sirve:** se itera por escena-llave (§4) |

## 4. Escalera de fidelidad (mi unidad: la escena, y dentro de ella el párrafo audiovisual)

El episodio tiene 8 escenas de 1,5–2 min. Una vuelta completa de 18 min cuesta horas; por eso **la vuelta se hace sobre una escena-llave** y el
resto hereda sus reglas. Las llaves: la del clímax (en el Ep. 3, s03 «la aprobación» y s06 «el 65») y la más densa en carteles.

| Peldaño | Fidelidad que necesito | Qué reviso (mío) | Unidad |
|---|---|---|---|
| **L0** | Palabras: la biblia | Mapa de actividad: por escena, qué se mueve (oficio) y qué se congela; la **escena clímax** y la excepción de movimiento; ≥ 20 % de cámara quieta (CLAUDE §4) | Episodio entero, 1 página |
| **L1** | Tablero por párrafo, en texto | Por párrafo: papeles (protagonista / apoyo / decoración / quieto), peso, cuántos carteles nuevos (tope: ≤ 2 a la vez, ≤ 5 encendidos, ≤ 12 visibles, `lecciones.md` P2/T3 y `arbitraje_visual` §0.1), y si el plano se llena, **a qué hoja se pasa** | Párrafo |
| **L2** | Animatic gris con voz de trabajo: cajas y cámara, sin imágenes finales | **Medida**: px/s de cámara, entradas por minuto y área cambiada por ventana de 10 s, contra la intensidad declarada | Escena-llave primero; el resto, solo medida |
| **L3** | Escena-llave con imágenes y acabado | Tira de 4–6 instantes por transición con cuadro 0; cortes sin salto (M11–M13); lo que entra tras la palabra (P1) | Escena-llave |
| **L4** | Muestra de 2 min a 0,5 | Lo ve Gerson. Yo audito la tira y la curva medida del tramo | Tramo |

Regla de vuelta: si la curva medida no coincide con la declarada en L2, se corrige el guion o el plano, **no se maquilla con movimiento**.

## 5. Qué escribo y qué recibo

| Artefacto | Qué escribo / recibo | De quién | Vuelta | Formato |
|---|---|---|---|---|
| Biblia del episodio | Escribo: mapa «se mueve / se congela», escena clímax, excepción de movimiento | — | L0 | 6–10 líneas |
| Tablero por párrafo | Escribo: oficio, papeles, peso, recorrido px, palabra ancla, «si se quita» | — | L1 | columna `movimiento` |
| Tablero | Recibo: intensidad 1–5 con cifras, tomas y planos | Dirección y Estructura | L1 | columna `estructura` |
| Tablero | Recibo: texto y rótulos con su palabra | Texto y Escribano | L1 | columnas `texto` |
| Narración con tiempos | Recibo | Sonido (`narracion_tiempos.json`) | L2 | json |
| Hoja de actividad | Escribo: curva medida vs declarada, por ventana de 10 s | — | L2 y L4 | tabla + gráfico |
| Pesos de pantalla (zonas, tamaños) | Recibo | Pantalla | L1 | constantes |
| Piezas con pose inicial y final | Recibo | Imagen | L3 | recortes y ciclos |

## 6. Mis puertas

**Bloquea (3):**
1. ¿Hay **una escena clímax** declarada y es la de mayor actividad medida? (el golpe no compite con sus transiciones).
2. ¿Ningún plano supera el presupuesto de carteles (≤ 2 nuevos, ≤ 5 encendidos, ≤ 12 visibles) y ninguna toma de mapa (escala < 0,7) pasa de 4 s?
3. ¿Hay corte sin salto: ninguna toma que abre escena con anticipación (M11) ni deriva con reloj de escena (M12)?

**Avisa:** ≥ 20 % de cámara quieta; toda cámara con motivo anotado; cada movimiento nuevo con ficha; la variante de movimiento reducido no aplica a video, y lo declaro. El tope «px/s» lo calibro con el Ep. 1 (el que Gerson aprobó): hoy es **hipótesis**, el skill da ≈ 1000 px/s para UI y no para cámara.

## 7. Impactos

| Si cambio… | Aviso a |
|---|---|
| Qué se congela en un párrafo | Imagen (no hace ciclo), Sonido (no hay foley de movimiento) |
| Recorrido o duración de una toma de cámara | Sonido (E2: el ambiente entra 12 cuadros antes) y Pantalla (zonas seguras, empuje 1,02) |
| Cuántos carteles a la vez / cuándo se pasa de hoja | Texto y Escribano (se parte un rótulo), Pantalla, Constructor |
| La escena clímax | Dirección (última palabra), Estructura, Plataforma (retención) |
| Un peso de movimiento declarado | Sonido (hit point) |

## 8. Coordinación entre cuentas

- **Qué debe quedar escrito:** la tabla de movimiento y el mapa de actividad **en el repo**, no en la conversación; cada decisión con su regla y su archivo.
- **Dónde:** `tablero` y biblia del episodio (nombres los fija Dirección en la síntesis); la hoja de actividad junto al episodio, con fecha y versión del `escenas.json` medido.
- **Cuándo:** antes de cada vuelta, la otra cuenta deja en el repo el estado (qué escena-llave, qué versión). Si la cuenta que mide no puede renderizar, entrega la tabla y la otra confirma con cuadros.
- **Qué no se puede dar por hecho:** el agente no ve ni oye el video en movimiento (R5): lo medido va marcado «medido», lo visto «observado», el resto «sin ver».

## Entrada del Ep. 3 (guion v7, animatic A2 a medias)

No se rehace nada. Primero **mido** el animatic A2 existente (L2 retroactivo): la hoja de actividad de las 8 escenas y la escena-llave real. Después aplico L1 en s03 y s06 (donde la auditoría de diseño ya halló los problemas) y propongo L0 como biblia retroactiva.

## Las 3 propuestas más importantes

1. Mover mi voto del final (Fase 5) al **L0/L1**: la intención de movimiento se escribe antes de montar.
2. **Medir la actividad** (px/s, entradas por minuto, área cambiada) contra la intensidad declarada, por ventanas de 10 s, y bloquear solo tres cosas (§6).
3. **Iterar por escena-llave**, no por episodio: el 18 min no cabe en una vuelta.
