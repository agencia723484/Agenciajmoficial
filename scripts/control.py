#!/usr/bin/env python3
"""Control final del robot: si los datos quedaron atrasados, termina en error.

GitHub marca la corrida en rojo y le manda un correo al dueño del repositorio.
Se controla el último día repasado con los extractos oficiales: no puede tener
más de 5 días (alcanza para un domingo pegado a feriados).
"""
import datetime
import json
import sys
from pathlib import Path

DATOS = Path(__file__).resolve().parent.parent / "data"
MAX_DIAS = 5


def main():
    hoy = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=3)).date()
    try:
        ultimo = max(json.loads((DATOS / "repasados.json").read_text(encoding="utf-8")))
    except (OSError, ValueError):
        sys.exit("ERROR: el robot todavía no pudo repasar ningún día con los extractos oficiales.")
    atraso = (hoy - datetime.date.fromisoformat(ultimo)).days
    if atraso > MAX_DIAS:
        sys.exit(f"ERROR: el último día completo es el {ultimo} (hace {atraso} días). Hay que revisar el robot.")
    print(f"Control: datos completos hasta el {ultimo}.")


if __name__ == "__main__":
    main()
