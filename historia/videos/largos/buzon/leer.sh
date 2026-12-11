#!/usr/bin/env bash
# Lee el buzón entre cuentas en TODAS las ramas del remoto, no solo en la propia.
#
# Uso (desde la raíz del repo):
#   bash historia/videos/largos/buzon/leer.sh [para] [--todos]
#     para:     largos | flujo | gerson | todos (por defecto: todos)
#     --todos:  muestra también los hilos cerrados
#
# Cada mensaje se muestra una sola vez (por nombre de archivo), con la rama donde está, para quién es y su tipo.
# Un mensaje está CERRADO si su propia cabecera dice «Estado: cerrado» o si alguna RESPUESTA lo nombra en
# «Responde a:» y dice «Estado: cerrado». Por defecto solo se listan los abiertos.
# Para leer uno:  git show <rama>:historia/videos/largos/buzon/<archivo>
# Funciona con bash 3 (macOS) y 5.
set -euo pipefail

PARA="todos"; VER_CERRADOS=0
for a in "$@"; do
  case "$a" in
    --todos) VER_CERRADOS=1 ;;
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

printf '%-52s %-32s %-8s %-16s %s\n' "MENSAJE" "RAMA" "PARA" "TIPO" "ESTADO"
sort "$TMP/mensajes" | while IFS="$(printf '\t')" read -r nombre rama para tipo estado responde; do
  if grep -qxF "$nombre" "$TMP/cerrados"; then estado="cerrado (respondido)"; fi
  if [ "$PARA" != "todos" ] && [ "${para#*$PARA}" = "$para" ]; then continue; fi
  case "$(printf '%s' "$estado" | tr 'A-Z' 'a-z')" in
    cerrado*) [ "$VER_CERRADOS" = 1 ] || continue ;;
  esac
  printf '%-52s %-32s %-8s %-16s %s\n' "$nombre" "$rama" "$para" "$tipo" "$estado"
done
