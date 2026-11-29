# Reglas para prompts de Suno (v5 / v5.5), canciones instrumentales

Dictadas por Gerson el 2026-11-10 y **actualizadas el 2026-11-28 con su modelo de LYRICS y STYLE**. Toda pista de Suno del canal se pide así.

**Ejemplo aplicado:** [`historia/videos/001-el-hombre/musicalizacion.md`](../historia/videos/001-el-hombre/musicalizacion.md) §3. Ese ejemplo es anterior a esta actualización: donde choque con lo de abajo, manda lo de abajo.

**Quién hace qué** (Gerson, 2026-11-28):
- La musicalización la hace Suno, que controla muy bien los instrumentos, los tempos y los acordes.
- Claude escribe los prompts detallados.
- Gerson genera las pistas y las deja en un zip o rar en su Google Drive.
- Claude las baja de ahí, las registra en `fuentes.md` y las monta.

## El modelo de Gerson

**LYRICS:**

```
[Analog Synth]
[Gmaj7] [Dadd9] [Bm7] [Asus4]

[Electric Bass] [Drums] [Analog Synth]
[Gmaj7] [Dadd9] [Bm7] [Asus4]
[Gmaj7] [Dadd9] [Bm7] [Asus4]

[Electric Guitar] [Synth Pad] [Electric Bass] [Drums]
[Bm7] [Gmaj7] [Dadd9] [Asus4]
[Bm7] [Gmaj7] [Dadd9] [Asus4]

[Synth Arpeggio] [Electric Guitar] [Synth Pad] [Electric Bass] [Drums]
[Gmaj7] [Dadd9] [Bm7] [Asus4]
[Gmaj7] [Dadd9] [Bm7] [Asus4]

[Electric Guitar] [Synth Pad]
[Bm7] [Gmaj7] [Dadd9] [Asus4]
```

**STYLE:**

```
Downtempo electronica, warm analog synth motif, rounded melodic bass, crisp drums with relaxed hip-hop swing, hazy electric guitar with tape delay, soft pads and bright arpeggio; instrumental, Spacious reverb, subtle tape grain, widening stereo field; steady 96 BPM, gradual layering into a luminous peak before the opening motif returns
```

En la web de Suno cada frase del STYLE aparece como un enlace (`[frase](https://suno.com/style/…)`). Es solo como la muestra Suno: en el prompt va el texto plano, separado por comas.

## LYRICS

1. **Cada bloque es una línea de instrumentos y debajo su progresión de acordes.** Todo va entre corchetes, un corchete por instrumento y uno por acorde: `[Electric Bass] [Drums]` y `[Gmaj7] [Dadd9] [Bm7] [Asus4]`.
2. **La forma la cuentan los instrumentos que entran y salen.** No se usan nombres de sección («Verse», «Chorus»).
   - La pista empieza con uno o dos instrumentos.
   - Va sumando de bloque en bloque hasta el pico, con todos.
   - Cierra quitando, con los mismos instrumentos del comienzo o casi.
3. **Una línea de acordes es un compás de cuatro acordes.** La progresión se repite (dos líneas) donde la sección se queda, y se reordena o cambia donde la música gira (en el ejemplo, de `Gmaj7–Dadd9–Bm7–Asus4` a `Bm7–Gmaj7–Dadd9–Asus4`).
4. **Bloques separados por una línea en blanco.** Nada de texto suelto, paréntesis ni descripciones dentro de LYRICS: lo descriptivo va en STYLE.
5. **Acordes con extensiones** cuando la emoción lo pide (maj7, add9, sus4, m7, m9, 11, 13). El modo y la tonalidad se eligen con teoría (regla 11) y se explican aparte, no dentro del prompt.

## STYLE

6. **Una lista de frases descriptivas separadas por comas**, cada una concreta: el instrumento con su cualidad («warm analog synth motif», «rounded melodic bass», «hazy electric guitar with tape delay»). No sirve un tag suelto («synth»), y tampoco prosa larga.
7. **Va en este orden:**
   1. género o subgénero;
   2. los instrumentos, cada uno con su cualidad;
   3. «instrumental», pegado a una frase;
   4. espacio y mezcla (reverb, grano, estéreo);
   5. el tempo («steady 96 BPM»);
   6. el arco de la pista en una frase («gradual layering into a luminous peak before the opening motif returns»).
8. **En inglés y con un máximo de 1000 caracteres.**
9. **Negative prompts al final, solo si hacen falta:** `no vocals, no singing, no humming, no voice, no choir` y las exclusiones que pida Gerson («no saxophone»). La palabra «instrumental» ya va en el STYLE.
10. **Los instrumentos del STYLE son los mismos de las líneas de LYRICS**, con el mismo nombre.

## Teoría musical

11. Se fundamenta con teoría: el modo (dórico, frigio, lidio, mixolidio…), las progresiones con extensiones, los voicings y las escalas (pentatónicas, andinas). Cada prompt va acompañado, fuera del prompt, de una o dos frases sobre por qué ese modo, ese tempo y ese arco sirven a la escena.

## Copyright y filtros de Suno

12. Nunca nombres de artistas en el STYLE: se describe el estilo, no se cita.
13. Nada de marcas ni términos registrados en LYRICS. Por ejemplo, «electric piano» en vez de Rhodes, y nada de MPC.

## Flujo

14. **Es iterativo.** Gerson da notas cortas («más alegre», «más oscuro», «sin sax») y Claude resuelve por su cuenta la teoría y la arquitectura del prompt.
15. **Cómo se entregan las pistas.**
    - Gerson sube a su Google Drive un zip o rar por video, con las pistas nombradas como el prompt (por ejemplo `ep1-tension-a.wav`).
    - Claude las baja, las anota en `fuentes.md` (plan, fecha, prompt) y las recorta a cada escena con `scripts/montar_musica.py`.
    - Los WAV originales y los stems no van a git (CLAUDE §1.1·5).

16. **Siempre se reutiliza** (Gerson, 2026-11-29). La biblioteca ya generada (`historia/musica/prompts-suno-ep1-a-ep4.md`: el tema del canal, el Prólogo y los episodios 1 a 4) se usa en cualquier video. Un video nuevo se arma con esas pistas, recortadas a sus beats. Se pide una pista nueva a Suno solo cuando ninguna pista de la biblioteca sirve para un estado, y hay que decir por qué.

## Además, en el canal de historia

- La quena y la pentatónica andina se reservan para el tema del canal, que es gramática de la serie (CLAUDE §1.3).
- Antes de generar hay que tener un plan de pago de Suno, por el uso comercial.
