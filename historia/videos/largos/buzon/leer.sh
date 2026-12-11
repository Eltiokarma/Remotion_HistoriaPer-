#!/usr/bin/env bash
# Lee el buzón entre cuentas en TODAS las ramas del remoto, no solo en la propia.
# Uso (desde la raíz del repo):  bash historia/videos/largos/buzon/leer.sh [para]
#   para: largos | flujo | gerson | todos (por defecto: todos)
# Muestra cada mensaje una sola vez (por nombre de archivo), con la rama donde está, para quién es,
# su tipo y si sigue abierto. Para leer uno:  git show <rama>:historia/videos/largos/buzon/<archivo>
set -euo pipefail
PARA="${1:-todos}"
DIR="historia/videos/largos/buzon"
git fetch --quiet origin 2>/dev/null || echo "(aviso: no se pudo hacer fetch; se leen las ramas que ya están)"
declare -A visto
printf '%-48s %-34s %-8s %-10s %-8s\n' "MENSAJE" "RAMA" "PARA" "TIPO" "ESTADO"
for rama in origin/main $(git for-each-ref --format='%(refname:short)' refs/remotes/origin | grep -v -e '^origin/HEAD$' -e '^origin/main$' -e '^origin$'); do
  for f in $(git ls-tree --name-only "$rama" "$DIR/" 2>/dev/null | grep -E '/[0-9]{4}-[0-9]{2}-[0-9]{2}_[0-9]{4}_.*\.md$' || true); do
    nombre="${f##*/}"
    [[ -n "${visto[$nombre]:-}" ]] && continue
    visto[$nombre]=1
    cab="$(git show "$rama:$f" | head -12)"
    para=$(sed -n 's/^- \*\*Para:\*\* *//p' <<<"$cab" | head -1)
    tipo=$(sed -n 's/^- \*\*Tipo:\*\* *//p' <<<"$cab" | head -1)
    estado=$(sed -n 's/^- \*\*Estado:\*\* *//p' <<<"$cab" | head -1)
    if [[ "$PARA" != "todos" && "$para" != *"$PARA"* ]]; then continue; fi
    printf '%-48s %-34s %-8s %-10s %-8s\n' "$nombre" "${rama#origin/}" "$para" "$tipo" "$estado"
  done
done | sort
