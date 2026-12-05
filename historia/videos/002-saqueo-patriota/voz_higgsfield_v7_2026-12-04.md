# Ep. 2 · Voz con Higgsfield, guion v7 (4 de diciembre de 2026): gancho C

**Qué cambió.** Gerson eligió el gancho C, «Las dos orillas», y pidió la pregunta con «Cuán»: «¿Cuán endeudado nace un país
que acaba de independizarse?». El texto está en [`guion-v7.md`](guion-v7.md) y las decisiones de redacción, en
[`gancho_v7_redaccion_2026-12-04.md`](gancho_v7_redaccion_2026-12-04.md). Se usó la misma voz y el mismo método que en la
[v6](voz_higgsfield_v6_2026-12-03.md):
- el clon «Joder Jolines» de Higgsfield (`c46b4749-…`), con `elevenlabs_v4`;
- `stability` 0,65 y `similarity_boost` 0,8;
- etiquetas de emoción por frase;
- una toma por escena.

| Escena | Qué se hizo | Job | Toma bruta | Armada | Créditos |
|---|---|---|---|---|---|
| s00 | Regrabada entera: 8 frases, 736 caracteres. Se hicieron dos tomas y se eligió la B | `3c630e4b-5127-4093-b8b8-69f461d84fb5` (A, descartada: `d109e2bc-…`) | 36,91 s | 39,49 s · −16,0 LUFS · cotejo 100 % | 3,45 + 3,45 |
| s04 | Regrabada: el abogado se presenta aquí, en dos frases (17 frases, 1701 caracteres) | `69b511a1-9089-44fd-b561-e6ed369af515` | 83,49 s | 95,47 s · −15,7 · 98 % | 8,05 |
| s02 | Se cortó de la toma v6 la frase «Según Quiroz, abusaron…», de 5,47 s a 10,22 s, en los dos silencios más bajos y con 10 ms de fundido. No se regrabó | — | 89,52 s | 104,82 s · −15,8 · 98 % | 0 |
| **Total** | | | | | **14,95** (de la lista de transacciones, 07:32) |

**Por qué la B.** Se midió el tono con pyin en los últimos 3 s de cada toma, contra los primeros 3,5 s de s01:
- **toma B:** el corte s00→s01 baja −0,6 semitonos;
- **toma A:** baja −2,2 semitonos.

En la pregunta, las dos tienen el mismo tono: 124,7 Hz la B y 126,2 Hz la A.

**La pregunta.** Empieza a los 13,2 s de la escena. El primer cuadro ya es el mapa, porque el retraso de 1 s de la ESC 0
quedó en 0.

**Archivos.**
- Las tomas v6 de s00, s02 y s04 quedan en `voz-pruebas/higgsfield-v6/tomas-v6-anterior/`.
- `voz-provisional/tiempos.json` lleva, para s00, s02 y s04, tiempos estimados a partir del guion v7 (2,4 palabras por
  segundo, más las pausas del guion). Solo sirven para marcar los respiros y la entrada.

**Lo flojo.** El empalme de s02 hay que oírlo. Si se nota el corte, se regraba s02, unos 9 créditos.

## v7b · 5 de diciembre de 2026: s02, s08 y s09

Pedido de Gerson del 5 de diciembre: el riel cierra en 1849, la voz dice que la ley de 1850 la firmó Castilla (la tarjeta de
Echenique se queda) y entran los cambios del Ep. 1 (`NIVEL_EP1.md`): en s02, la frase de las tres preguntas del expediente; en
s09, el eco de la pregunta central y el cierre reescrito. Mismo modelo y ajustes (`elevenlabs_v4`, estabilidad 0,65,
similitud 0,8, la voz «Joder Jolines» de Higgsfield), una toma por escena.

| Escena | Qué se hizo | Job | Toma bruta | Armada |
|---|---|---|---|---|
| s02 | Regrabada: 21 frases, con «¿Qué hizo? ¿Cuánto dinero se llevó? ¿Qué le pasó?» | `ce1e8c21-4da1-44f6-9efa-a38cccac58cd` | 96,21 s | 111,62 s · −15,7 LUFS |
| s09 | Regrabada: 34 frases, con Castilla (ley de 1850) y Echenique (13 800 pesos en vales); corte de 5 s antes de «Próximo episodio» | `fb5da3bd-310b-4388-a18d-8a10f5ef4df5` | 170,24 s | 203,05 s · −15,8 LUFS |
| s08 | Regrabada para el salto de tono a s09: la última frase baja (`[serious] [slowly]`). Dos tomas; se eligió la B | `ba4a2ef3-1a8f-4d4b-b806-9f5d5ad01698` (A, descartada: `0c9d7e1d-…`) | 87,41 s | 99,24 s · −15,8 LUFS · cotejo 99 % |

Cotejo de s02 y s09 contra el guion: entre 98 y 99 %.

**Por qué se regrabó s08.** Con la s08 anterior, el corte s08→s09 bajaba −3,5 semitonos (pyin, últimos 3 s contra los primeros
3,5 s de s09). Con la toma B baja −1,1: dentro del límite de 2.

**Archivos.** Las tomas anteriores de s02, s08 y s09 quedan en `voz-pruebas/higgsfield-v6/tomas-v7-anterior/`.
**Episodio armado:** ≈ 1080,8 s (18:00,8).
