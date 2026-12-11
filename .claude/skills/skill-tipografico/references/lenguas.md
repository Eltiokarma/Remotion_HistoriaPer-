# Lenguas y escrituras

Léelo cuando la pieza no esté solo en español o mezcle escrituras. Las fuentes de `assets/fonts/` son subconjuntos
latinos: sirven para español, francés, portugués, inglés, italiano y alemán básico. Para turco, polaco, checo,
árabe, devanagari, chino o japonés no tienen glifos; pide o declara una familia del sistema para esa escritura y
pruébala con un lector de esa lengua.

Regla común: declara el idioma (`lang`) de la página y de cada pasaje en otra lengua. De ahí dependen la partición
de palabras, las mayúsculas, la elección de glifos y la voz del lector de pantalla.

## Puntuación de una pregunta en cuatro ediciones

| Edición | Forma | Nota |
|---|---|---|
| Español | ¿Vienes? | dos signos, pegados a lo que enmarcan |
| Inglés | Are you coming? | signo de cierre pegado |
| Francés (pauta de Sorbonne Université Presses) | Tu viens ? | espacio inseparable antes del signo, para que no salte de renglón solo |
| Francés (Quebec) | Tu viens? | pegado, o con espacio fino si está disponible |

Al traducir, revisa también botones, preguntas breves y títulos. Comprueba la pauta de la edición antes de sustituir
espacios en todo un documento.

## Mayúsculas

En turco, «Diyarbakır» en mayúsculas es «DİYARBAKIR»: la i con punto lo conserva y la ı sin punto sigue sin él. Si
una plantilla pasa los títulos a mayúsculas con `text-transform`, declara el idioma y prueba con nombres reales. Una
fuente sin İ activará otra fuente de otro peso en esa letra.

## Énfasis en japonés y chino

- Japonés, línea horizontal: puntos de énfasis encima de los caracteres (`text-emphasis`), o cambio de familia
  (de minchō, de trazo modulado, a gótica, de grosor uniforme).
- Chino, línea horizontal: puntos debajo.
- Reserva espacio en el lado que corresponda y prueba dos líneas consecutivas con énfasis.
- Saltos en japonés: 「 acompaña al carácter siguiente; 」 、 。 acompañan al precedente. Con `lang="ja"` el navegador
  lo respeta; compruébalo a varias anchuras.

## Árabe

- Las letras se enlazan: no abras el interletrado de un título, deshace uniones que son parte del dibujo.
- La justificación usa el espacio entre palabras o el alargamiento de ciertas uniones (kashida), según el estilo.
  No escribas alargamientos a mano para llenar una línea que cambiará de ancho.
- Marca `lang="ar"` y `dir="rtl"` en el bloque. Revisa cifras, paréntesis y nombres latinos dentro de una frase
  completa: el número se lee de izquierda a derecha dentro de un renglón que avanza al revés.
- El naskh es frecuente en árabe; el urdu tiene tradición de lectura en nastaliq.

## Hindi (devanagari)

En कि la marca de la vocal se dibuja a la izquierda de la consonante aunque se pronuncie después: consonantes y
marcas forman sílabas ortográficas. Si animas o coloreas por unidades, mantén junta cada sílaba. Da interlineado
suficiente para marcas superiores e inferiores y comprueba que el marco no recorta ningún trazo.
