#!/usr/bin/env bash
# Vigila los sorteos: lee, rearma la página y publica cada 5 minutos.
#
# GitHub atrasa mucho las tareas programadas (a veces horas). Por eso no se
# depende de que arranque "a tiempo": una vez en marcha, se queda vigilando
# hasta que termina el día de sorteos o hasta DURACION, y la próxima corrida
# programada toma la posta.
set -uo pipefail
# Descarta cambios locales en cada vuelta: solo se usa dentro de GitHub Actions.
[ "${GITHUB_ACTIONS:-}" = true ] || { echo "Este script es solo para GitHub Actions"; exit 1; }
export TZ=America/Argentina/Buenos_Aires
DURACION=${DURACION:-19800}   # 5 h 30 (GitHub corta a las 6 h)
PAUSA=${PAUSA:-300}
DESDE=900                     # 9:00
HASTA=2300                    # 23:00
git config user.name "robot-resultados"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"

publicar() {
  git add data app.js index.html
  git diff --cached --quiet && return 0
  git commit -qm "Resultados de la Quiniela $(date '+%d/%m %H:%M')"
  git push -q origin HEAD:main && return 0
  # Alguien publicó en el medio: se descarta este intento y se rehace en la próxima vuelta.
  echo "AVISO: no se pudo publicar; se reintenta en la próxima vuelta" >&2
  return 1
}

vuelta() {
  git fetch -q origin main && git reset -q --hard origin/main
  python3 scripts/actualizar_extractos.py || echo "AVISO: falló la lectura del extracto oficial" >&2
  python3 scripts/actualizar_cabezas.py || true
  python3 scripts/completar_oficiales.py || true   # solo baja los días que falta repasar
  python3 scripts/construir.py && publicar
}

sin_sorteos() { # domingos y feriados fijos
  [ "$(date +%u)" = 7 ] || [ "$(date +%m-%d)" = 12-25 ] || [ "$(date +%m-%d)" = 01-01 ]
}

vuelta
while [ "$SECONDS" -lt "$DURACION" ]; do
  hora=$((10#$(date +%H%M)))
  if sin_sorteos || [ "$hora" -lt "$DESDE" ] || [ "$hora" -ge "$HASTA" ]; then break; fi
  sleep "$PAUSA"
  vuelta
done
python3 scripts/control.py
