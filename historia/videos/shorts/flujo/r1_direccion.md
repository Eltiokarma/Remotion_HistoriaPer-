# Flujo de los shorts · ronda 1 · silla de Dirección

2026-12-11. Skills cargados: `direccion-historia` (con `referencias.md`) y `canal-historia`. Leídos: `FLUJO_SHORTS.md`,
`SKILLS_SHORTS.md`, `PROTOCOLO_MESA.md`, los dos informes del S6, `muestra2_arbitraje.md`, las tres auditorías del S6 v3 y
`INVENTARIO.md`.

## 1. Cómo trabaja un director

- **Fija una intención y la defiende.** Dice en una frase qué siente el espectador y qué cambia. El skill lo pide así: un `cambio`
  «de X a Y» (§2.1), una `intencion` visual (§4.1) y una curva de `intensidad` (§6). Un ejército coordinado funciona igual: todos
  conocen la intención del mando y cada uno decide el cómo.
- **Monta antes de rodar.** El guion vive en un carrete de cuadros con voz y se rehace muchas veces, porque ahí equivocarse es
  barato. Kurzgesagt hace «una docena de borradores» (`referencias.md`).
- **Revisa los dailies con todo el equipo frente a la misma pieza** y decide él.
- **Corta por emoción** (Murch, §0). La verdad va por encima de todo.

## 2. Por qué el flujo lineal falla en mi parte

1. **Aprueba palabras sin imagen.** La auditoría de estructura lo dice: «el guion es un diagrama de flujo de dos carriles, no una
   secuencia de imágenes». Ningún pulido lo arregla.
2. **La intensidad no tiene cifra.** El golpe valía 5 y en pantalla pesó menos que el camino, que valía 3. Nadie miró la curva
   antes del render.
3. **La mesa arbitra sillas, no intenciones.** El arbitraje 2 resolvió 14 choques regla por regla y nadie preguntó si el short se
   sentía.
4. **La voz del banco impuso el montaje.** Diecisiete tomas recortadas dieron un guion que «suena a extracto».
5. **Prohibir la vista previa hasta D elimina el único ensayo que importa:** ver y oír la pieza entera.

## 3. Qué recibo y qué entrego

| Momento | Recibo de | Formato | Entrego |
|---|---|---|---|
| V0 | Rigor, Material, Plataforma | hechos con página, inventario de R2, gancho | la biblia |
| cada vuelta | todas las sillas | notas en el tablero con su nivel Murch y su regla | decisiones con la regla que las sostiene |
| V2 | Constructor | animatic de 540 × 960 y hoja en grises a 128 px | curva medida contra la declarada y cortes |
| V3 | Dibujo, Color, Alineación | 3 cuadros a tamaño real | cuál vale y por qué |

## 4. Artefacto compartido

1. **Biblia del short** (`shorts/<short>/biblia.md`), en una página. Contiene:
   - la promesa y la emoción;
   - el dato que incomoda, con su fuente;
   - el `cambio` de cada párrafo;
   - la curva con tres cifras por párrafo: escala del protagonista, % de tinta y plano (regla 2 de la auditoría de estructura);
   - el golpe y el silencio;
   - el lugar ancla.

   Solo Dirección la cambia.
2. **Animatic vivo.** Es una composición Remotion que lee la biblia y un `tablero.json`. Cada vuelta reemplaza piezas dentro del
   mismo carrete. Es «la misma pieza» que piden el protocolo y Karma.
3. **Tablero de notas.** Cada nota dice a quién afecta, con la tabla del protocolo, y lleva mi decisión.

## 5. Ciclos y puertas

Cada vuelta sigue el mismo orden. Primero hago el encargo con la intención. Las sillas trabajan en paralelo sobre el carrete. Al
final, la proyección: veo la pieza solo y anoto en qué segundo se cae. Después leo las notas y decido. Una nota de rigor bloquea;
el resto se ordena por el §0.

| Vuelta | Fidelidad | Trabajan | Puerta |
|---|---|---|---|
| **V0 · Intención** | palabras | Dirección, Rigor, Plataforma, Enseñar | La biblia pasa la prueba de fuego (§7) → **Karma** |
| **V1 · Guion y miniaturas** | guion con voz y miniaturas en grises | Texto (taller → Escribano), Dibujo, Sonido (AV-1) | Cada beat tiene un sustantivo y un verbo visibles. El golpe es el cuadro más oscuro y más grande |
| **V2 · Animatic** | miniaturas montadas con voz y maqueta de música | Constructor, Sonido (AV-2), Animación, Alineación | La curva medida coincide con la declarada y se entiende sin texto → **Karma** |
| **V2′** | V2 corregida | quien la nota toque | Como máximo 3 vueltas. Si no pasa, se vuelve a V0 |
| **V3 · Cuadros de estilo** | 3 cuadros finales: ancla, proceso y golpe | Dibujo, Color, Tipografía, Alineación, con sus skills comprobados | Se reconoce la serie → **Karma** |
| **V4 · Muestra** | piezas finales en el carrete | todos (AV-3, AV-4) | Pase final §7 y auditoría → **Karma** y render |

El guion no se congela en V1: la frase se corrige en V2, cuando se oye contra la imagen.

**Voz.** Desde V1 se usa la voz definitiva, el clon de ElevenLabs (`historia/CLAUDE.md` §1.1·1), con una toma por párrafo. La
voz fija los tiempos, así que un animatic con otra voz da tiempos que no sirven. Las tomas del banco obligan a montar extractos.
Regenerar una toma cuesta poco. En V4 se generan las tomas finales y se cotejan con el guion (AV-3).

**Cambio de regla que pido:** permitir el render del animatic a 540 × 960 desde V2. Es el ensayo, no el final.

## 6. Qué ve Karma

1. **V0:** la biblia y 3 miniaturas en grises (ancla, golpe y cierre). Aprueba la intención, no la prosa.
2. **V2, la puerta grande:** el animatic y la curva. Ahí se descubre «recorte del largo» o «parece boceto» cuando arreglarlo
   cuesta horas, no días.
3. **V3:** los 3 cuadros, vistos en un celular.
4. **V4:** la muestra, separando lo medido, lo observado y lo que le toca aprobar a él.

Karma nunca recibe un guion suelto ni una auditoría por silla. Revisa siempre la pieza.
