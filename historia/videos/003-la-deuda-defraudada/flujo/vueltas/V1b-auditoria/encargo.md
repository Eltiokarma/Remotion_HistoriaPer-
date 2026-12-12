# Encargo de Dirección · V1b · auditoría conjunta de la fusión (Ep. 3 fusionado)

- **Pedido de Gerson (2026-12-12, por otra sesión):** antes de generar la voz, la fusión se audita con la guía de los largos
  (`historia/videos/largos/README.md` y `FLUJO_LARGOS.md`), con todos los skills orquestados. Cuando el video esté bien cuadrado
  se genera la voz en ElevenLabs sin volver a preguntarle; los recursos gráficos que falten se generan con **fal.ai** (Higgsfield
  no se usa por ahora, tampoco para la postal del Támesis).
- **Lección del prólogo que no se repite (Gerson):** en los paneos frame a frame, imágenes vecinas con horizonte y punto de fuga
  distintos dejaron edificios fantasma y acantilados dobles en el barrido. Se alinean horizonte, bordes y punto de fuga entre
  imágenes vecinas; se corta por la zona donde más se parecen; cuadros intermedios con desenfoque de movimiento suave; y donde no se
  pueda alinear, corte seco o un movimiento de cámara que tape la unión.
- **La pieza (congelada, commit `e2130552`):** `../../../guion-fusion-v1.md` (2427 palabras), la tira `../V1-episodio/tira/` y la
  biblia `../../biblia.md`, con las notas y decisiones de V0, V0b y V1. Nadie la toca hasta que Dirección decida.
- **Revisión en paralelo (FLUJO §5.4):** las diez sillas (Texto, Escribano, Enseñar, Plataforma, Estructura, Animación, Imagen,
  Pantalla, Sonido, Constructor) escriben `notas_<silla>.md` en esta carpeta, con su skill invocado y una frase textual. Cada nota:
  lugar, qué pasa y qué propone, a quién afecta, prioridad (verdad > emoción > historia > ritmo > imagen > adorno), si bloquea y con
  qué regla, y si es medido, observado o sin ver.
- **Todas:** el checklist de `historia/CLAUDE.md` §13 en lo que se pueda comprobar sobre guion y tira, y la lista «nivel Ep. 1»
  de `historia/.claude/skills/producir-episodio/NIVEL_EP1.md`.
- **Pregunta de puerta:** ¿el video está cuadrado para generar la voz? Es decir: ¿el texto de voz es el definitivo (sin cambios
  que obliguen a regrabar)? ¿Qué recursos gráficos faltan y cómo se generan con fal.ai? ¿Qué uniones de imágenes piden cuidado de
  paneo?
