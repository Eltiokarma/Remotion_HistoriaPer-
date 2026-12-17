# sh01 · aplicación de METODO_SHORTS v1 (2026-12-17)

Ejemplo del método nuevo pedido por Karma: la guía `historia/videos/shorts/METODO_SHORTS.md` (rama
`claude/project-thread-204v20`) aplicada tal cual sobre el sh01 V1b (rama `claude/short-sh01`, commit 5e1d4cd, guion de ~2:02).
Aquí: qué se aplicó, qué no se pudo y qué hay que corregir en la guía.

## Dónde verlo

- **MP4:** `historia/out/sh01_animatic_v2_metodo.mp4` (fuera de git) y en R2: `renders/shorts/ep1/sh01/sh01_animatic_v2_metodo.mp4`
  (huella en `render_r2.json`). Página privada con el video: https://claude.ai/artifact/9mc3QVwNRR4GohSqctf5JL
- 540 × 960, 124,7 s (122,2 + 2,5 del cartel), 11,2 MB. **Sin voz**: es el animatic con la franja de guía abajo.

## Lo que se hizo (un commit por cambio)

| Commit | Paso de la guía | Qué |
|---|---|---|
| `c4e8d6b6` | P6.6 | `scripts/cuadros_raros.py`, copia idéntica de la rama de sh03 |
| `5500d68b` | §3 imagen (área segura) | los rótulos se encierran en el área; se corrigió lo que eso hizo chocar |
| `3582deff` | P6.1–P6.2 | marca de agua «Ni Medio Peso» arriba y abajo, placa de Quiroz, cartel «síguenos para más» (+2,5 s) |
| `bd820ab0` | P5 | música de la biblioteca, atmósfera, 41 efectos, el silencio del golpe |

## Lo medido

- Render: **134 s** de reloj con 4 hilos (y 42 s el audio solo para medir la mezcla). Humano y agente: `null`.
- `cuadros_raros.py`: **ningún cuadro suelto**; 21 cambios de plano, **ninguno de menos de 1 s**.
- Mezcla sin voz: −32,8 LUFS integrados, pico −15,1 dBFS (`ebur128`). Con la voz a −16 LUFS, la música queda ~17–18 dB debajo.
- `silencedetect` (−50 dB, 0,4 s): **un solo tramo**, 100,57–102,13 s = el silencio después del golpe (1,56 s); más el fundido
  final del tema en los últimos 0,8 s del video.
- Efectos: los 41, con su pico en ventana de 50 ms entre −29 y −37 dBFS (calculado del archivo × su volumen).
- Typecheck en verde en cada commit.

## La guía, punto por punto

**Aplicado:** P3 (planos ya hechos, tiempos por palabra vía `tiempos.ts`, `pulido`, elenco `personajes2`, `sinRostro`, sin casitas);
P5 completo (música del 005 en mi menor, tema del canal con su último ataque en el sello, atmósfera del lugar, un efecto por acción
visible, un solo silencio); P6.1 marca, P6.2 placa y cartel, P6.3 sello con la regla de tinta y cola quieta, P6.5 render a 540 × 960,
P6.6 `cuadros_raros.py`, P6.7 MP4 en R2 y roadmap; §3 revisión previa (abajo).

**No se pudo aplicar o queda pendiente:**

| Punto | Por qué |
|---|---|
| P2 puerta (Karma aprueba el texto) y P4 voz | Karma: sin voz nueva ni créditos. Todo lo de audio está anclado a segundos estimados y se mueve solo cuando se llene `FRASES_VOZ` |
| P5.5 «voz −16 LUFS, pico ≤ −1 dBTP» | No hay voz; la música está puesta para ir bajo ella, por eso el animatic suena bajo |
| P3 comprobación automática (`medir_planos.ts`) y P2 `medir_guion.py` | Solo existen en la rama de sh05, escritos para sh05. Se usó `estimar_tiempos.py` de sh01; «nada antes de su palabra» y «un cambio cada 3 s» no se midieron con máquina |
| P6.1 logo de `marca/logo/` | **No existe en ninguna rama.** Marca tipográfica provisional (moneda partida + «NI MEDIO PESO») |
| §1 «Cifras con su equivalente de hoy» (§5) | sh01 usa la escala humana (150 trabajadores), que P2.9 permite. §5 dice «dólares y soles con asterisco»: las dos reglas no dicen lo mismo |
| §3 «vestuario de la época» | Ulloa lleva el traje de `castelfuerte` (virrey de 1724–1736): préstamo ya anotado en `leccion_sh01.md` L16. No se rehízo |
| P1 / rigor | Siguen abiertos D19, D20 (mapa de 1758) y D21 de la biblia: no hay render final hasta cerrarlos |
| §4.8a `KitShort` común | No existe: se escribió `KitSh01.tsx` en la carpeta de sh01 (candidato a subir a común) |

**§3 revisión previa:** guion (sin cambios de texto: tabla de repeticiones de `guion.md` §4 sin filas dobles; gancho en tres frases;
final con pregunta; tramo más largo sin pausa 21,0 s); imagen (sin casitas; rótulos en el área segura, comprobado en hojas de
cuadros; ningún plano de menos de 1 s; `pulido` encendido); sonido (música en todo salvo el silencio; atmósfera bajo la música;
efectos en acciones visibles); entrega (marca, placa, cartel; `cuadros_raros.py` limpio; `ebur128` medido). No comprobado: «tapando
el audio cada plano dice algo» y el pase de objetos (necesitan ojo humano); la escucha la hace Karma.

## Correcciones que pide la guía

1. **El área segura se contradice.** §1 dice «nada abajo de y = 1760»; §3 dice «x 96–936 / y 216–1500». La placa de sh03 (ronda 10)
   está en y 1774, fuera de las dos. Y con 840 px de ancho no cabe un rótulo de más de ~26 caracteres a 52 px (o ~33 a 40 px): la
   ficha de Ulloa («marino del rey · gobernador, nov. 1758», 38) hubo que achicarla. **Propuesta:** una sola área (x 96–936,
   y 216–1500), con el máximo de caracteres por línea, y la placa y el cartel dentro.
2. **La marca de agua compite con los rótulos por el área segura.** La guía pide las dos cosas dentro del área y sin taparse, pero
   no dice dónde va la marca. Aquí: franjas reservadas y 216–256 y 1460–1500, y los rótulos en y 264–1456. **Propuesta:** escribir
   esas franjas en la guía. Y el logo de `marca/logo/` no existe: hay que hacerlo o decir que la marca es tipográfica.
3. **«Picos de −29 a −37 dBFS» no dice cómo se mide.** Con el pico de muestra, los mismos efectos dan −11 a −25 dBFS; con la ventana
   de 50 ms que usó sh03, −29 a −37. **Propuesta:** «pico en ventana de 50 ms».
4. **El nivel de la música choca con `historia/CLAUDE.md` §6** (20–24 dB bajo la voz) contra la guía (unos 18 dB, Karma 17-dic).
   Manda Karma, pero conviene anotar la excepción en el CLAUDE.md. Falta además decir cómo se mezcla un animatic sin voz (aquí:
   igual que con voz, y avisarlo).
5. **El tema del canal y «su último ataque cae en el sello».** El tema provisional tiene el ataque a 15,4 s: si del silencio al sello
   hay más (en sh01, 17,5 s), no alcanza y queda un hueco sin música. Aquí se tendió un puente con otro tramo de la tensión.
   **Propuesta:** decirlo en P5.1.
6. **Trampa nueva para §6:** una pista larga con una curva de volumen fina tumba el render: Remotion arma una expresión de ffmpeg con
   un `if` por valor distinto y ffmpeg la rechaza («Missing ')' or too many args»). Arreglo: redondear el volumen a pasos de 0,04.
7. **P6.7 «el MP4 en R2 con su manifiesto»:** `recursos.mjs` no sube renders (solo imágenes, Suno y WAV). Se subió con curl a
   `renders/…` y la huella quedó en `render_r2.json`. **Propuesta:** un `recursos.mjs subir-render <archivo>`.
8. **Herramientas que la guía da por comunes y no lo son:** `medir_guion.py` y `medir_planos.ts` (solo en sh05), `KitShort` y el
   `MapaVirreinato` con el año (propuestos en §4.8). Marcarlos como «por hacer» para que nadie los busque.
9. **El cartel «en los últimos 2,5 s»:** no dice si se suman al short. sh03 sumó 2,5 s y aquí también; escribirlo.
10. **«Misma letra y lugar en toda la serie» para la placa:** el lugar de sh03 queda fuera del área segura; hay que elegir uno
    (propuesta: el de sh01, borde derecho en x 936, y 1346–1446).
