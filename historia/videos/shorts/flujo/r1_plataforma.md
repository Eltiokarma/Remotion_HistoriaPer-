# Flujo de los shorts · ronda 1 · silla PLATAFORMA

2026-12-11 · skill cargado: `experto-youtube`. Leí `FLUJO_SHORTS.md`, `SKILLS_SHORTS.md`, `ep1/PROTOCOLO_MESA.md`, los dos
informes del S6, `mesa/muestra2_arbitraje.md`, las tres auditorías y el inventario. No hay Analytics de shorts: todo lo
de plataforma es hipótesis.

## 1. Cómo trabaja de verdad alguien de mi oficio

Un editor de formato corto no aprueba un gancho leyendo. **Lo ve en el celular, a velocidad real y varias veces seguidas**, y
pregunta a alguien del público. Tres hábitos del skill:

- **El empaque va antes de producir.** «Si cuesta decir en una línea qué tiene esta historia que alguien querría descubrir, el
  problema es el enfoque y conviene resolverlo antes de gastar horas en guion y animación.» En un short, el empaque es el
  cuadro 0 y los primeros 2 s.
- **El ciclo es intentar, fallar, analizar y ajustar**, y **se cambia una cosa por vez**.
- **Se anota la predicción antes de ver**, del tipo «aquí se van a ir porque…», y después se contrasta. Así se entrena el
  criterio.

## 2. Por qué el flujo lineal falla en mi parte

- **Mis pruebas solo existen en el tiempo.** Lo que yo mido no está en un texto: el gancho que se entiende en 2 s, el robo a
  los 10 s, el bucle que empalma. En el S6 v3 aprobé «gancho, robo a los 10,5 s, bucle» sobre **una tabla del guion**. El
  arbitraje lo dice: «estimado sobre la tabla; se mide en el render». Nadie lo vio hasta el final, y para entonces cambiar el
  gancho costaba un short entero.
- **Gané de más sin ver la imagen.** Plataforma ganó el orden de la voz (ARB2, pase de equilibrio), y la imagen se tuvo que
  acomodar a ese orden. Estructura visual dio el veredicto: «el clímax pesa menos que el promedio». Un gancho fuerte en la voz
  con un cuadro débil no retiene.
- **Un rechazo no es un diagnóstico.** «Verde, parece boceto» describe. Hay que ubicar el eslabón: ¿no entran, se van o no
  entienden? Eso se ve en una pieza que corre, no en informes por silla.
- **El flujo termina al publicar.** El flujo lineal no tiene una vuelta que lleve los datos del short 1 al guion del short 3.

## 3. Qué recibo, qué entrego

| Recibo | De | Cuándo | Formato |
|---|---|---|---|
| La idea en una frase y a quién va | Dirección | vuelta 0 | una línea en la biblia |
| Tres ganchos distintos (voz + cuadro 0 en palabras) | Texto | vuelta 0 | biblia |
| El cuadro 0 y el cuadro del golpe a 360 px de ancho | Imagen | vuelta 1 | PNG en la biblia |
| Un animatic con voz temporal y tiempos reales | Constructor + Sonido | vuelta 2 | MP4 vertical de baja calidad |
| La muestra | Constructor | vuelta 4 | MP4 |

**Entrego** una ficha de plataforma por short: la promesa del cuadro 0; la pregunta que abre y dónde se paga; la duración
objetivo; el bucle; **la predicción anotada** («se irán en el segundo X porque…»); y la prueba con 3 personas. Al publicar
entrego además el título, la descripción, el orden de publicación y **un solo experimento** por tanda.

## 4. Artefacto compartido

1. **La biblia del short.** Es una página por short que todos leen y nadie duplica. Lleva la frase, la promesa, el
   protagonista, el golpe, las cifras de intensidad que pide Estructura, la ficha de plataforma y las decisiones abiertas con
   su dueño.
2. **El animatic vivo.** Es un solo MP4 por short que **se reemplaza en cada vuelta**. Todas las sillas critican esa misma
   pieza con su minuto exacto («en 0:11 no se ve quién roba»). Hoy cada silla revisa un objeto distinto: el guion, un cuadro
   o la tabla.
3. **El tablero** con una fila por short, el peldaño de la escalera en que va y quién tiene la pelota.

## 5. Propuesta: vueltas sobre una escalera de fidelidad

Cada vuelta termina con **todas las sillas sobre la misma pieza**. Dirección decide qué se cambia, una cosa por vez si es
posible.

| Vuelta | Pieza | Costo | Qué hago yo | Puerta |
|---|---|---|---|---|
| 0 · Palabras | Frase, tres ganchos, cuadro 0 y golpe descritos, 5 a 10 títulos | minutos | Elijo 1 o 2 ganchos por promesa: qué espera aprender quien ve el cuadro 0 | ¿cabe en una frase? Si no cabe, no hay short |
| 1 · Miniaturas | 8 a 12 viñetas en grises + guion de voz | horas | Miro el cuadro 0 a 360 px junto a otros shorts del nicho: ¿se entiende sin sonido? | ¿el golpe es el cuadro más fuerte? (regla 8 de Estructura) |
| 2 · Animatic | Viñetas con la voz temporal, tiempos reales, sin acabado | horas | Lo veo 5 veces en el celular y anoto qué pasa en 0–3 s, en el primer pago, en el giro y en el empalme del bucle. Mi predicción queda escrita | **Prueba con 3 personas sin contexto:** «¿qué entendiste que iba a explicar?», «¿en qué momento te perdiste?», «¿cuándo entendiste que el rey perdía dos veces?». Nunca «¿te gustó?» |
| 3 · Cuadros de estilo | 2 a 4 cuadros finales en los tiempos del animatic | 1 día | Compruebo que el cuadro 0 final cumple lo prometido en la vuelta 0 | Karma |
| 4 · Muestra | El short construido | días | Repito la prueba de 3 personas y contrasto con mi predicción | Karma |
| 5 · Publicado | Analytics | semanas | Miro «vistos contra se desplazaron», la retención de 0–3 s y los clics al largo, contra la línea base de la serie | Lo aprendido entra en la vuelta 0 del siguiente short |

Se puede volver atrás desde cualquier peldaño. Si en la vuelta 2 nadie entiende el robo, se reescribe en la vuelta 0, que
cuesta minutos.

**Voz temporal.** Desde plataforma hay que usar **la misma voz y el mismo motor del final** (ElevenLabs), en una toma por tramo,
como manda `historia/CLAUDE.md` §1.1·1, y se regenera entera cuando cambia el texto. Una TTS distinta miente sobre la cadencia, y los primeros 2 s y el empalme del bucle dependen del ritmo real.
Los cortes del banco solo sirven si el short final va a usar el banco. Es una hipótesis: se confirma comparando el animatic
con la voz final.

## 6. Cuándo ve Karma y qué

1. **Vuelta 0**, una página: la frase, los dos ganchos y tres títulos. La pregunta para ella: «¿esta promesa te haría
   detenerte?».
2. **Vuelta 2**, el animatic en su celular, con el resultado de las 3 personas al lado. Es el punto que faltó en el S6: aquí
   cambiar es barato.
3. **Vuelta 3**, los cuadros de estilo.
4. **Vuelta 4**, la muestra.
5. **Después de los 2 a 4 primeros publicados**, una lectura de datos con hipótesis y un solo cambio para la tanda
   siguiente.

Lo que no le llega: los informes por silla, salvo que los pida.
