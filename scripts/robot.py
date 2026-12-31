#!/usr/bin/env python3
"""Robot de resultados: queda despierto durante el horario de los sorteos.

GitHub no respeta los horarios programados cuando está cargado (en las fiestas
arrancó 2 a 4 veces por día en vez de cada 10 minutos). Por eso cada arranque
hace varias vueltas, una cada 5 minutos, hasta que están todos los números del
día, termina el horario o se cumple el máximo; en ese último caso pide relevo.

Cada vuelta: trae lo último publicado, lee la página oficial, las cabezas y los
PDF oficiales de lo que falte, rearma la página y publica si hubo cambios.
Uso:  python3 scripts/robot.py [--prueba]     (prueba: una vuelta, sin publicar)
"""
import os
import subprocess
import sys
import time
from pathlib import Path

import actualizar_cabezas
import actualizar_extractos
import completar_oficial

RAIZ = Path(__file__).resolve().parent.parent
ESPERA = 5 * 60
MAXIMO = 5 * 3600
DESDE, HASTA = 9 * 60, 23 * 60 + 50   # 9:00 a 23:50 hs de Argentina
CADA_PDF_HOY = 30 * 60
PUBLICA = ["data/extractos.json", "data/cabezas.json", "app.js"]


def git(*args, ok=False):
    return subprocess.run(["git", *args], cwd=RAIZ, check=not ok).returncode


def publicar():
    """Sube los cambios. Si alguien publicó en el medio, se rehace en la próxima vuelta."""
    subprocess.run([sys.executable, "scripts/construir.py"], cwd=RAIZ, check=True)
    if git("diff", "--quiet", "--", *PUBLICA, ok=True) == 0:
        print("Sin cambios")
        return True
    git("add", *PUBLICA)
    git("commit", "-q", "-m", "Resultados de la Quiniela " + completar_oficial.ahora().strftime("%d/%m %H:%M"))
    return git("push", "origin", "HEAD:main", ok=True) == 0


def falta_algo(sorteos, fecha):
    ext = completar_oficial.leer_json("extractos.json").get(fecha, {})
    cab = completar_oficial.leer_json("cabezas.json").get(fecha, {})
    return any(s not in ext or any(s not in cab.get(q, {}) for q in completar_oficial.esperadas(s)) for s in sorteos)


def main():
    prueba = "--prueba" in sys.argv
    inicio, ultimo_pdf, vuelta = time.time(), 0.0, 0
    leyo = pdf_bien = publico = False
    seguir = False
    while True:
        vuelta += 1
        t = completar_oficial.ahora()
        hoy = t.strftime("%Y-%m-%d")
        print(f"--- Vuelta {vuelta} · {t:%d/%m %H:%M} hs", flush=True)
        if not prueba:
            git("fetch", "-q", "origin", "main", ok=True)
            git("reset", "-q", "--hard", "origin/main")
        sorteos = None
        try:
            html = actualizar_extractos.bajar(actualizar_extractos.URL)
            actualizar_extractos.main(html)
            sorteos = actualizar_extractos.sorteos_del_dia(html, hoy)
            leyo = True
        except Exception as e:
            print(f"AVISO: no se pudo leer la página oficial: {e}", file=sys.stderr)
        try:
            actualizar_cabezas.main()
        except Exception as e:
            print(f"AVISO: no se pudieron leer las cabezas: {e}", file=sys.stderr)
        if not ultimo_pdf or time.time() - ultimo_pdf > CADA_PDF_HOY:
            ultimo_pdf = time.time()
            try:
                pdf_bien = completar_oficial.main(con_hoy=t.hour >= 11)
            except Exception as e:
                print(f"AVISO: no se pudieron completar los días anteriores: {e}", file=sys.stderr)
        if prueba:
            subprocess.run([sys.executable, "scripts/construir.py"], cwd=RAIZ, check=True)
            git("diff", "--stat")
            break
        publico = publicar()
        minutos = t.hour * 60 + t.minute
        en_horario = t.weekday() != 6 and DESDE <= minutos < HASTA
        # Sin sorteos listados después de las 11 es feriado; si la página falló (None) se reintenta.
        terminado = sorteos is not None and minutos >= 11 * 60 and not falta_algo(sorteos, hoy)
        if publico and (not en_horario or terminado):
            break
        if time.time() - inicio > MAXIMO:
            seguir = en_horario
            break
        if not en_horario and vuelta >= 5:
            break
        sys.stdout.flush()
        time.sleep(ESPERA if publico else 20)
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as f:
            f.write(f"seguir={'si' if seguir else 'no'}\n")
    # En rojo si algo quedó sin leer: GitHub avisa por mail en vez de fallar en silencio.
    return 0 if leyo and pdf_bien and (publico or prueba) else 1


if __name__ == "__main__":
    sys.exit(main())
