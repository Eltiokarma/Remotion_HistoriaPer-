# sh04 · RETOMA (2026-12-17, sesión cortada por pedido de Karma: «Pásalos a Code»)

Rama: parte de `claude/pensive-hawking-svg2mb` (flujo con reglas 1–28). Ya leídos: CLAUDE.md, FLUJO_SHORTS.md (reglas 1–28),
LECCIONES_SHORTS.md (lista corta), SERIE_V0.md, `biblia.md` (V0, de 45–75 s) y el modelo de sh03 (`partido/guiones.md`).
**Restricción de Karma (17-dic): no generar audio** (ni ElevenLabs ni voz de Higgsfield); no gastar créditos sin decir cuántos.

## Dónde quedé

Lectura de fuentes hecha y guion en borrador (abajo). **Falta escribir:** `biblia.md` nueva (tarjeta, 3 ganchos, ancla, tabla de
actores), `guion.md` (con duración a 5,8 síl/s: `python3 silabas.py "frase"` cuenta sílabas), `planos.md`, animatic y
`leccion_sh04.md`. Para el animatic sin tocar `src/Root.tsx` (compartido): una entrada propia con `registerRoot` en
`src/shorts/animatic/sh04/` y `npx remotion render <esa entrada>`, a 540 × 960, en `out/`.

## Datos leídos (Quiroz 2013, `historia/bibliografia/quiroz-2013-texto/Texto_extraido_por_pagina.txt`, página del libro)

- p. 91 (pie de la fig. 2): Amat, virrey 1761-1776, «virrey militar que personifica el abuso del poder»; retrato de Cristóbal de
  Aguilar, 1769. Retrato de dominio público ya en R2: `commons-Manuel_de_Amat_y_Junyent.jpg` (Pedro Díaz, 1773; licencia en
  `videos/005-la-plata-y-el-mercurio/fuentes.md` l. 436) y `medallon-amat.png` (`videos/expediente/ROSTROS.md`).
- p. 106: «distinguidos servicios militares en Europa»; «contribuyó a elevar el patronazgo y la corrupción sistemática a nuevas
  alturas»; residencia «uno de los más largos y complicados que se encuentran en los archivos»; cargos «desde el fraude y la
  corrupción de alto vuelo a otros de poca monta, como la apropiación de joyas y propiedades»; la Perricholi (Micaela Villegas,
  «a la cual apodaba Perricholi») «amasó una fortuna gracias a los favores del virrey».
- n. 108: «Residencia a Manuel Amat y Junyent por Melchor Jacot Ortiz Rojano regente de la Audiencia de Lima, año 1777, 121
  piezas, Consejos, legs. 20332-20343 y 20348-20349, AHN» (Archivo Histórico Nacional, Madrid).
- p. 107: Amat acusó a Torre Tagle (oidor jubilado) de defraudar a los soldados del Real Felipe del Callao y **apresó** al conde
  del Valle de Oselle; «la mayoría de los acusados chocaban directamente con los intereses del séquito más íntimo de Amat».
- p. 108: asesor José Perfecto Salas «implicado en varios de los juicios»; indicios de que infló el número de soldados; venta de
  bienes de los jesuitas (1767) «abrió amplias oportunidades para los malos manejos»; «se le exigió fiadores para garantizar la
  elevada suma de 100.000 pesos con que responder a los juicios»; quejas de Torre Tagle, Pedro de Tagle, Oselle, Bellavista.
- p. 109: «Estos y otros particulares demandaron a Amat por más de 750.000 pesos» (más de 7 veces la garantía [INF]).
- n. 112: demandas particulares en piezas de los **años 1778-1803**; pleito de los herederos del oidor Bravo del Rivero
  «contra los del virrey Amat» (sin fecha).
- n. 67: de Salas, «sus contrincantes creían que se llevaba entre 2 y 3 millones de pesos» al irse a Chile.
- p. 88: según Ulloa, Amat se enfureció porque Ulloa no le dio «el soborno acostumbrado de 10.000 pesos» que gravaba el puesto
  de gobernador de Huancavelica.
- p. 68: según el «Discurso» (Juan y Ulloa, informe confidencial, p. 110), las autoridades, «incluidos los virreyes»,
  sobornaban al juez de la averiguación.
- p. 69: residencias de «prominente ineficacia»; jueces que favorecían al investigado o eran de su círculo; «la mayoría de las
  veces» absueltos o reprendidos levemente por tecnicismos, prescripción o rechazo de pruebas; «aun así» son fuentes que guardan
  las quejas «de aquellos que se atrevían a cuestionar al enjuiciado».
- **[VERIFICAR]** la sentencia de Amat (no está en Quiroz: no se dice); su muerte (no está en Quiroz); «pieza» = cuaderno de hojas
  cosidas [INF, cotejar con el DLE]. El mapa de 1776: el virreinato pierde el Alto Perú ese año (p. 110): rotular «límites
  aproximados».

## Guion en borrador (sin tabla de repeticiones ni cotejo final)

Gancho elegido: escena (ancla de la regla 1). Otros: dato («Ciento veintiún piezas…») y paradoja (el juicio que casi nunca
castigaba y hoy cuenta lo que pasó). Promesa F04 → respuesta en el golpe F29.

1. Lima, mil setecientos setenta y seis. 2. El virrey del Perú, Manuel de Amat, deja el cargo después de quince años.
3. Pero antes de dejarlo ir, le exigen una garantía de cien mil pesos. 4. ¿Para qué? Para responder a un juicio que, casi
doscientos cincuenta años después, todavía se puede abrir. [PAUSA 1.2]
5. El virrey gobernaba el Perú en nombre del rey de España, que vivía al otro lado del mar. 6. Amat era un militar que venía de
servir en las guerras de Europa. 7. Y cuando una autoridad dejaba su cargo, el rey la sometía a un juicio de residencia. 8. Un
juez revisaba lo que había hecho en su gobierno, y los que se atrevían podían presentar sus quejas contra él. 9. Por eso la
garantía: si el juicio lo encontraba culpable, ahí estaba la plata para pagar. 10. Y como la suma era alta, le exigieron
fiadores: gente que se comprometía a pagar por él si él no pagaba. [PAUSA 1.2]
11. Y Amat tenía mucho de qué responder. 12. Las acusaciones contra su gobierno iban desde el fraude y la corrupción de alto vuelo
hasta cosas chicas, como quedarse con joyas y propiedades. («acusaciones», no «cargos»: cargo ya es el puesto, regla G5.)
13. Según el marino Antonio de Ulloa, que gobernó la mina de mercurio de Huancavelica, quien recibía ese puesto debía pagarle al
virrey un soborno acostumbrado de diez mil pesos. 14. Ulloa se negó, y Amat se volvió contra él. 15. Su asesor legal, el abogado
que lo aconsejaba, José Perfecto Salas, aparecía en varios de esos juicios; cuando dejó Lima, sus enemigos creían que se llevaba
entre dos y tres millones de pesos. 16. Y una actriz de Lima, Micaela Villegas, a la que el virrey llamaba la Perricholi, hizo
fortuna gracias a sus favores. [PAUSA 1.2] (decisión para Karma: la V0 dejaba a la Perricholi solo como reconocimiento)
17. ¿Y quiénes se atrevieron a quejarse? 18. Gente poderosa: el marqués de Torre Tagle, un mercader rico que había sido juez de
la Audiencia, el tribunal del rey en Lima; el conde del Valle de Oselle y el marqués de Bellavista. 19. A dos de ellos, Amat ya
los había atacado: a Torre Tagle lo acusó de defraudar a los soldados del Callao, y al conde del Valle de Oselle lo metió preso.
20. Ahora les tocaba a ellos: ellos y otros más lo demandaron por más de setecientos cincuenta mil pesos. 21. Más de siete veces
la garantía. [PAUSA 1.2]
22. ¿Y esos juicios castigaban de verdad a los que mandaban? 23. La mayoría de las veces, no: el acusado salía absuelto, o con un
regaño leve. 24. Los jueces solían favorecer al acusado, o eran de su mismo círculo de amigos e intereses. 25. Y si no, el caso
se caía por un tecnicismo: porque se vencía el plazo o porque el juez rechazaba las pruebas. 26. El mismo Ulloa, en un informe
secreto que escribió con otro marino, contó que las autoridades, incluidos los virreyes, simplemente sobornaban al juez. [PAUSA 1.0]
27. Aun así, esos juicios guardaron algo: las quejas originales de los que se atrevieron a acusar al que mandaba. 28. El juicio de
Amat es uno de los más largos y complicados que se encuentran en los archivos: ciento veintiún piezas, cada una un cuaderno de
hojas cosidas. 29. **Y todavía se pueden abrir.** [SILENCIO 1.5 · golpe: el legajo de 1777 empalma con el estante de hoy]
30. Están en el Archivo Histórico Nacional, en Madrid. Y por esos papeles sabemos buena parte de lo que acabas de escuchar. [PAUSA 1.0]
31. ¿Y qué pasó con Amat? 32. ¿Era corrupto? El historiador que estudió su caso dice que ayudó a llevar la corrupción a nuevas
alturas. 33. Cómo terminó su juicio, ese historiador no lo cuenta. 34. Las demandas de su juicio siguieron hasta mil ochocientos
tres. Y hubo una que ya no era contra él, sino contra sus herederos. 35. Para irse, le pidieron cien mil pesos. Para contar lo que
hizo, quedaron ciento veintiún piezas. (anillo; sello y 2–3 s quietos; epílogo aparte «1778 → 1803 · las demandas siguen», regla 28)

Actores de la cadena (para la biblia): rey/Consejo (manda la residencia, guarda el expediente) · Amat (gobierna; según Ulloa cobra
10 000 por el puesto de Huancavelica; da la garantía por fiadores) · fiadores (responden por 100 000) · Salas (asesor, implicado) ·
la Perricholi (gana fortuna) · el juez Jacot (regente; la fuente no dice cómo falló: no se le carga nada) · los quejosos (Torre
Tagle, Oselle, Bellavista y otros: demandan > 750 000; antes atacados por Amat) · hoy: el AHN.
