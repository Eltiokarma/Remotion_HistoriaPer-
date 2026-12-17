# sh02 · El informe secreto · dónde quedó (2026-12-17, 06:10 Lima-1)

Karma pasó este short a Claude Code y pidió detener esta sesión. Rama: `claude/project-thread-5qo468`, hecha desde
`claude/pensive-hawking-svg2mb` (la del flujo vigente). Lo que hay y lo que falta:

## Hecho

- `v1/voz_trabajo.txt`: **borrador completo del guion V1** (37 frases, f00–f36), escrito con las reglas 1–28 y la lista corta de
  `LECCIONES_SHORTS.md`. **Sin voz** (Karma, 17-dic: «no generes audios»). Falta pasarlo por Escribano y por Karma.
- `v1/tiempos_estimados.json`: sílabas y segundos por frase a 5,8 síl/s (`v1/silabas.py`, cuenta aproximada con sinalefa).
  **Total estimado: ~3:29** (198 s de voz + 11 s de pausas). Es largo: ver «Para recortar».
- `biblia.md` (de la V0) sigue igual: **no se reescribió todavía.**

## Estructura del guion V1 (por bloques)

1. **Ancla (f00–f02):** «Sudamérica, mediados del siglo dieciocho» + los dos marinos + la promesa («con una sola frase, dónde
   empezaba el abuso en el Perú»). Ancla «Sudamérica» y no «Virreinato del Perú»: ver hallazgo 2.
2. **Quiénes (f03–f07):** jóvenes de la Armada (19 y 22 años hacia 1735, p. 63), misión de medir la Tierra cerca de Quito
   (pp. 63-64), y la orden aparte de anotar cómo se gobernaba (p. 64, n. 7).
3. **Viaje (f08–f11):** 1736–1744, Quito, Lima, Panamá, Cartagena, puertos de Chile (p. 60); el choque con Araujo, presidente de la
   audiencia de Quito, metido en contrabando, que los amenazó con la cárcel (p. 65); contrabando y sobornos (p. 65).
4. **Informe (f12–f13):** 1748–1749, por encargo de Ensenada, confidencial para los ministros de Fernando VI (p. 60).
5. **De abajo arriba (f14–f23):** el informe «comienza desde los niveles inferiores» (p. 67): tributo de 4 a 9 pesos (p. 67),
   corregidor, cobro a exentos y a la fuerza, doble cuenta (p. 68); juez de residencia sobornado, «incluidos los virreyes» (p. 68);
   venta del corregimiento desde 1678 para pagar guerras en Europa (p. 70); regalos de valor para conseguir el puesto vacante
   (p. 71, n. 28, f. 834); el virrey reparte los puestos (p. 72).
6. **Golpe (f24–f29):** la cita textual de p. 72 (f. 830) con silencio 1,6 s después; «aquellos» = el virrey en colusión con los
   grupos de interés locales (p. 72); respaldaba abusos para gobernar sin oposición (p. 72); unos virreyes cobraban, otros no
   aceptaron nada (n. 32, ff. 834-835); no bastaba con unos funcionarios honrados (p. 70).
7. **Remate (f30–f36):** inédito más de siete décadas, copias a mano (p. 60, n. 2); Barry lo imprime en Londres, 1826, con el
   título «Noticias secretas de América» (p. 61); España sospechó en 1827 que el original salió de los archivos del rey en 1823
   (n. 3, p. 61); a Ulloa la frase lo alcanzó en Huancavelica, 1758–1764 (p. 72); ninguno lo vio impreso (Juan † 1773, Ulloa
   † 1795, p. 60: la resta da más de 50 y más de 30 años, [INF]).

## Hallazgos de rigor (pasar a la biblia)

1. **Páginas:** la misión de medir el meridiano está en **pp. 63-64** (la biblia V0 dice p. 63). El encabezado `## Página N` del
   Markdown de Quiroz es la página impresa.
2. **El mapa de 1748 no es el de 1696:** desde 1739 Quito, Panamá y Cartagena eran del virreinato de Nueva Granada [EXT,
   VERIFICAR]. Por eso no se pinta la extensión del virreinato: solo costas (Natural Earth) y puntos de ciudades. Quiroz dice «la
   América meridional» (p. 60).
3. **Newton:** la nota 6 de Quiroz (p. 64) dice que el globo «se achataba alrededor del ecuador»; Newton predijo el achatamiento en
   los polos. La voz dice solo «la forma exacta del planeta». No repetir la nota.
4. **«Secreto»:** Quiroz dice «confidencial»; «secretas» es el título sensacionalista de Barry (p. 61). El título del short se
   sostiene por eso.
5. **El mar no entra** (Karma aprobó sh02 sin el mar, SERIE_V0).
6. Retratos en R2, dominio público y **póstumos**: `commons-Antonio_de_Ulloa.jpg` (Cortés y Aguilar, h. 1856) y
   `commons-Jorge_Juan_y_Santacilia.jpg` (Tegeo, 1828) (`videos/005-la-plata-y-el-mercurio/fuentes.md`). Araujo, el juez y el
   virrey van como silueta del elenco de sh03 (`personajes2`), sin cara. No hace falta gastar créditos de Higgsfield.

## Falta

1. **Recortar el guion a ~2:30** antes de pasarlo a Karma. Candidatos: f09–f10 (Araujo, −9 s), f06 (la curva, −7 s), f34 (la
   sospecha de 1827, −7 s), f21 o f22 (−6 s), f28 (−6 s). Revisar con la regla 25 (un dato una vez) y la 19 (tabla de repeticiones).
2. `guion.md` con la tabla de repeticiones (dato → voz → pantalla) y la de actores (qué paga, qué cobra, qué gana).
3. Reescribir `biblia.md` (tarjeta de cinco líneas, tres ganchos, ancla, actores, datos con página).
4. `planos.md` plano por plano.
5. Animatic: **`node_modules` no está instalado** en la sesión; `npm install` necesita el sí de Karma. Para no tocar `Root.tsx`
   (compartido), registrar la composición con una entrada propia en `src/shorts/animatic/sh02/`.
6. `leccion_sh02.md` con los hallazgos 1–3.
