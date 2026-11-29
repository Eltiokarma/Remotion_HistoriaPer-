# Lecciones del animatic del Prólogo (P1 → P6), para todo video nuevo

Gerson, 29 de noviembre de 2026: «todas las mejoras que hicimos en este Prólogo desde la primera versión son las mismas
cosas de las que tenemos que tener cuidado para el otro video». Esta lista se aplica antes de entregar cualquier animatic y
se marca en su informe, punto por punto. Las herramientas están en `src/escenas/Mesa` y `scripts/mesa_lib.py`.

## Voz

1. **Guion para el oído antes de generar la voz:** ninguna palabra ni verbo repetido en dos oraciones seguidas; nada que se
   preste a doble sentido o a chiste; ninguna frase suelta (una pregunta retórica que no se responde va solo en pantalla).
2. **Emoción pareja**, sin picos: un tono por escena; solo bajan las frases de pérdida o muerte.
3. **Ningún silencio largo dentro de la voz** (el de 6 s tras la muerte de Quiroz se quitó): pausas de 1,5 s como máximo,
   salvo el único silencio deliberado del episodio (CLAUDE §6), de 1,5 a 2 s.
4. Las alertas «REVISAR» del script de voz se escuchan con Scribe: suelen ser cifras transcritas en dígitos.

## Imágenes

5. **Nada se recorta con máscaras ni se mueve copiando la misma imagen** (deformaba mesas y edificios). Cada cosa que se
   mueve se genera aparte en Higgsfield: el lugar sin cielo (transparente), el cielo como imagen ancha propia, los muebles,
   los vehículos y las figuras como recortes completos, con margen y sin cortes (la isla cortada se rehízo).
6. **Mundo vivo con capas:** cielo lejos que se corre despacio, lugar a media distancia, objetos cerca; aves procedurales;
   luces que respiran. Profundidad `z` por capa y acercamientos lentos con motivo: «entrar al mundo».
7. **Sombra de contacto** (`piso`) para lo que se apoya; nada flota.
8. **Corrección de color** por fuente (`ajustar_fuentes`) y grado común de la escena: nada se ve «mal pegado».
9. **Libros distintos**, cada uno con su portada de Higgsfield (de frente, sin texto) y su título escrito grande en tinta
   oscura sobre la etiqueta clara (`libro()`). Nunca el mismo libro para obras distintas.
10. Personas reales: retrato de dominio público, redibujo de una foto que da Gerson, o silueta sin cara. Nunca una cara
    inventada.

## Texto en pantalla (auditado con diseño y animación)

11. **Etiquetas pegadas al objeto que nombran**, con jerarquía: nombre o cifra grande (imprenta), cargo o unidad debajo en
    ocre. Nunca en una esquina lejos del objeto.
12. **Los rótulos de fondo oscuro (ficha, tira, pie) van en el carril de abajo** (`a_carriles`), uno a la izquierda y otro a
    la derecha si coinciden: no tapan lo escrito arriba. Como máximo dos textos a la vez.
13. **Contraste medido (WCAG, 4,5:1):** sobre la mesa, papel, ocre o amarillo; el rojo solo sobre papel (sobre la madera da
    1,8:1); sobre una ilustración, placa oscura (`respaldo`).
14. **Tamaños:** nada de monoespaciada chica para lo que hay que leer; textos de pantalla en imprenta, 30 px o más.
15. **Ningún texto pisa a otro ni se sale del cuadro:** se revisa con una hoja de cuadros cada 8 s y en cada aparición de
    texto; las etiquetas de objetos vecinos se escalonan.
16. Un texto se queda hasta que termina su párrafo; en las pausas no entra nada nuevo.

## Gráficos

17. **Línea de tiempo con la `regla`** (años, marcas de década, guías punteadas a cada objeto), nunca una flecha suelta.
18. **Datos dibujados en el mismo mundo** (la regresión en tinta sobre papel), no componentes viejos de otro estilo.
19. Colores de barras y cifras que se distingan del fondo (la barra roja se perdía contra la madera: amarillo claro).

## Sonido

20. **Sin ambientes sintetizados** (cuarto, ciudad, mar, agua, viento sonaban a estática) hasta tener grabaciones reales.
21. **Música continua en cada escena** (`musica_construir.py`): cubre toda la escena, sin silencios internos de la pista
    (`silenceremove`), con fundidos cortos; ninguna escena vacía, ningún corte seco.
22. Se mide la mezcla final: cuartos de segundo por debajo de −55 dB (solo el silencio deliberado) y el siseo por encima de
    5 kHz. La versión liviana lleva el audio a 128 kb/s.

## Antes de entregar

23. `npm run validar` sin errores; hoja de cuadros revisada; informe con esta lista marcada.
