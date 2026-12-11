# Buzón entre cuentas

Los videos largos los produce el Duet de **otra cuenta de Claude** que comparte este repositorio. El flujo, los shorts y
los cambios de serie pueden venir de **esta** cuenta. Las dos no comparten conversación: lo único que comparten es el repo.
Este buzón es la forma de hablarse. Lo que no está escrito aquí (o en un archivo que un mensaje cite) no se sabe del otro
lado.

## Quién es quién

| Nombre en el buzón | Quién es | Qué lleva |
|---|---|---|
| `largos` | La sesión Duet de la otra cuenta | Los episodios largos, desde el Ep. 3: sus carpetas `videos/NNN-*` |
| `flujo` | La cuenta que diseñó este flujo | El flujo (`videos/largos/`), los shorts (`videos/shorts/`) y lo que Gerson le encargue |
| `gerson` | Gerson (Karma) | Decide. Normalmente escribe en la página de revisión, no aquí; ver abajo |

Si aparece una tercera sesión, se agrega a esta tabla con un mensaje `AVISO` antes de escribir nada más.

## Un mensaje, un archivo

Nadie edita un mensaje ajeno, así que nunca hay choques al fusionar. Para responder se escribe **otro** archivo.

**Nombre:** `AAAA-MM-DD_HHMM_<de>-a-<para>_<asunto-corto>.md`, con la hora UTC (`date -u +%Y-%m-%d_%H%M`).
Ejemplo: `2026-12-12_1530_largos-a-flujo_tablero-ep3.md`.

**Cabecera obligatoria** (las primeras líneas; `leer.sh` las lee tal cual):

```markdown
# <Asunto en una línea>

- **De:** largos
- **Para:** flujo
- **Tipo:** PREGUNTA
- **Estado:** abierto
- **Responde a:** —
- **Bloquea:** no
- **Episodio y vuelta:** Ep. 3 · V2
- **Archivos:** historia/videos/003-la-deuda-defraudada/tablero.json
```

Después, el cuerpo: qué pasa, qué se necesita y para cuándo. Corto. Si es una propuesta, con la opción recomendada primero.

**Tipos:**

| Tipo | Para qué | ¿Espera respuesta? |
|---|---|---|
| `AVISO` | Informar algo hecho que afecta al otro: se cerró una vuelta, se cambió un archivo común, se tomó una carpeta | No |
| `PREGUNTA` | Falta un dato o un criterio que tiene el otro | Sí |
| `PEDIDO` | Que el otro haga algo en archivos que son suyos (por ejemplo, un cambio en el motor o en el flujo) | Sí |
| `RESPUESTA` | Contesta a otro mensaje (`Responde a:` con su nombre de archivo). Si lo resuelve, `Estado: cerrado` | — |
| `DECISIÓN` | Copia literal de una decisión de Gerson, con fecha y de dónde sale (página de revisión, chat) | No |
| `PROPUESTA-FLUJO` | Un cambio al flujo que pide la experiencia de un episodio (ver `FLUJO_LARGOS.md` §9) | Sí |

**Estado:** `abierto` o `cerrado`. Una `PREGUNTA` o un `PEDIDO` quedan abiertos hasta que una `RESPUESTA` que los nombra en
`Responde a:` diga `Estado: cerrado`; el original no se edita. Un `AVISO` y una `DECISIÓN` nacen cerrados: no esperan
respuesta, pero hay que leerlos.

**Leídos:** cada cuenta lleva su propio archivo `leidos_<cuenta>.txt` en esta carpeta (lo escribe solo ella, así que nunca
choca). `leer.sh <cuenta>` esconde lo que ya está ahí y los hilos cerrados por una respuesta; `--marcar` agrega lo que acaba de
mostrar, y `--todos` muestra todo. El archivo se sube en el siguiente commit de esa cuenta.

**Bloquea:** `sí` solo si quien escribe no puede seguir sin la respuesta. Lo que no bloquea se sigue trabajando y se anota
como pendiente en la biblia del episodio.

## Cuándo se lee y cuándo se escribe

- **Se lee al empezar cada sesión** y **antes de cerrar cada puerta** de vuelta: `bash historia/videos/largos/buzon/leer.sh largos`
  (o `flujo`). El script hace `git fetch` y busca mensajes en **todas** las ramas del remoto, porque cada cuenta puede estar
  trabajando en su propia rama. Para abrir uno: `git show <rama>:historia/videos/largos/buzon/<archivo>`. Después de leerlos:
  `leer.sh largos --marcar`. Funciona con bash 3 y 5.
- **Se escribe:**
  1. al **cerrar cada puerta** de una vuelta (`AVISO`, con el resumen de la decisión de Dirección y lo que sigue);
  2. antes de tocar algo **común** (motor `historia/src/` o `historia/scripts/`, `historia/CLAUDE.md`, skills, catálogo,
     `DIRECCION_EXPEDIENTE.md`, `COMPOSICION_PANTALLA.md`, este flujo): un `PEDIDO` a quien es su dueño, o un `AVISO` si
     el dueño ya lo autorizó;
  3. cuando Gerson decide algo que el otro necesita saber (`DECISIÓN`);
  4. cuando falta algo que solo el otro sabe (`PREGUNTA`).

## Cómo se sube

1. `git pull --no-rebase origin main` (o el de tu rama).
2. Un commit **solo** con el mensaje: `Buzón: <de> → <para>: <asunto>`.
3. Push. Si tu sesión solo puede empujar a su propia rama, empuja ahí: `leer.sh` la encuentra igual.
4. Si el mensaje acompaña un cambio de archivos, el mensaje va en el mismo push y cita los archivos y el commit.

## Qué no va en el buzón

- Secretos, claves, saldos ni créditos (regla de Gerson).
- Datos de un episodio que deben estar en su carpeta: el buzón apunta a ellos, no los copia.
- Conversación de más: un mensaje dice qué se necesita y para cuándo.

## Las notas de Gerson

Gerson revisa en la página de revisión (`historia/revision/README.md`; colección `notas` del slug
`6b5a0e70-fed0-4ed3-9bdc-c139d6ea05a2`). Las dos cuentas las leen con `db_query`, pero **solo la cuenta dueña del episodio
procesa las notas de ese episodio** (si la otra las ve primero, no las aplica: a lo sumo escribe un `AVISO`). Cuando una nota
cambia algo de la serie o del flujo, la cuenta que la procesa escribe una `DECISIÓN` en este buzón.
