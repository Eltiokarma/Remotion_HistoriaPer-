#!/usr/bin/env bash
# Lee el buzón entre cuentas en TODAS las ramas del remoto, no solo en la propia.
#
# Uso (desde la raíz del repo):
#   bash historia/videos/largos/buzon/leer.sh [para] [--todos] [--marcar]
#     para:      largos | flujo | gerson | todos (por defecto: todos)
#     --todos:   muestra también lo ya leído y los hilos cerrados
#     --marcar:  agrega lo que se muestra a leidos_<para>.txt (tu archivo; súbelo en tu próximo commit)
#
# Cada mensaje se muestra una sola vez (por nombre de archivo), con la rama donde está, para quién es y su tipo.
# Por defecto se esconden: (1) los mensajes que ya están en leidos_<para>.txt, y (2) las PREGUNTAS y PEDIDOS que una
# RESPUESTA con «Estado: cerrado» nombra en «Responde a:». Un AVISO o una DECISIÓN se muestran hasta que se marcan leídos.
# Para leer uno:  git show <rama>:historia/videos/largos/buzon/<archivo>
# Funciona con bash 3 (macOS) y 5.
set -euo pipefail

PARA="todos"; VER_CERRADOS=0; MARCAR=0
for a in "$@"; do
  case "$a" in
    --todos) VER_CERRADOS=1 ;;
    --marcar) MARCAR=1 ;;
    *) PARA="$a" ;;
  esac
done

DIR="historia/videos/largos/buzon"
git fetch --quiet origin 2>/dev/null || echo "(aviso: no se pudo hacer fetch; se leen las ramas que ya están)" >&2

TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
: > "$TMP/mensajes"   # nombre<TAB>rama<TAB>para<TAB>tipo<TAB>estado<TAB>responde_a

campo() { sed -n "s/^- \*\*$1:\*\* *//p" | head -1 | tr -d '\r'; }

ramas="origin/main $(git for-each-ref --format='%(refname:short)' refs/remotes/origin | grep -v -x -e 'origin/HEAD' -e 'origin/main' -e 'origin' || true)"
for rama in $ramas; do
  git rev-parse --verify --quiet "$rama" >/dev/null || continue
  for f in $(git ls-tree --name-only "$rama" "$DIR/" 2>/dev/null | grep -E '/[0-9]{4}-[0-9]{2}-[0-9]{2}_[0-9]{4}_[^/]+\.md$' || true); do
    nombre="${f##*/}"
    if cut -f1 "$TMP/mensajes" | grep -qxF "$nombre"; then continue; fi
    git show "$rama:$f" | head -14 > "$TMP/cab"
    printf '%s\t%s\t%s\t%s\t%s\t%s\n' "$nombre" "${rama#origin/}" \
      "$(campo Para < "$TMP/cab")" "$(campo Tipo < "$TMP/cab")" \
      "$(campo Estado < "$TMP/cab")" "$(campo 'Responde a' < "$TMP/cab")" >> "$TMP/mensajes"
  done
done

# Hilos cerrados por una respuesta: los nombres que aparecen en «Responde a» de un mensaje con Estado cerrado.
awk -F'\t' 'tolower($5) ~ /cerrado/ && $6 != "" && $6 != "—" && $6 != "-" { print $6 }' "$TMP/mensajes" \
  | sed 's/^`//; s/`$//' > "$TMP/cerrados"

LEIDOS="$DIR/leidos_${PARA}.txt"
touch "$TMP/leidos"; [ -f "$LEIDOS" ] && grep -v '^#' "$LEIDOS" > "$TMP/leidos" || true

printf '%-52s %-32s %-8s %-16s %s\n' "MENSAJE" "RAMA" "PARA" "TIPO" "ESTADO"
: > "$TMP/mostrados"
sort "$TMP/mensajes" | while IFS="$(printf '\t')" read -r nombre rama para tipo estado responde; do
  if [ "$PARA" != "todos" ] && [ "${para#*$PARA}" = "$para" ]; then continue; fi
  oculto=0
  if grep -qxF "$nombre" "$TMP/cerrados"; then estado="cerrado (respondido)"; oculto=1; fi
  if grep -qxF "$nombre" "$TMP/leidos"; then estado="$estado · leído"; oculto=1; fi
  [ "$oculto" = 1 ] && [ "$VER_CERRADOS" = 0 ] && continue
  printf '%-52s %-32s %-8s %-16s %s\n' "$nombre" "$rama" "$para" "$tipo" "$estado"
  echo "$nombre" >> "$TMP/mostrados"
done

if [ "$MARCAR" = 1 ]; then
  if [ "$PARA" = "todos" ]; then echo "(--marcar necesita a quién: largos, flujo o gerson)" >&2; exit 1; fi
  [ -f "$LEIDOS" ] || echo "# Mensajes que $PARA ya leyó. Lo escribe solo $PARA (leer.sh --marcar)." > "$LEIDOS"
  grep -vxF -f "$TMP/leidos" "$TMP/mostrados" >> "$LEIDOS" || true
  echo "(marcados como leídos en $LEIDOS: súbelo en tu próximo commit)"
fi
