#!/usr/bin/env python3
"""Repasa los últimos días con los extractos oficiales en PDF de la Lotería.

La página de resultados de la Lotería muestra solo los sorteos del día: si el
robot llega después de medianoche, la Nocturna se pierde. Este repaso busca los
PDF oficiales de cada día ya terminado y completa (o corrige) lo que falte en
data/extractos.json y data/cabezas.json. Los PDF traen las seis quinielas:
Provincia, Ciudad, Santa Fe, Córdoba, Entre Ríos y Montevideo.

Los días ya repasados se anotan en data/repasados.json para no bajarlos de nuevo.
Si algo falla, avisa y deja los archivos como estaban (no corta el robot).
Necesita pypdf.
"""
import base64
import datetime
import io
import json
import re
import sys
import urllib.request
from pathlib import Path

URL = "https://loteria.gba.gob.ar/api-loteria/extractos/"
DATOS = Path(__file__).resolve().parent.parent / "data"
DIAS = 7
SORTEOS = {"PREVIA": "Previa", "PRIMERO": "Primera", "MATUTINA": "Matutina", "VESPERTINA": "Vespertina",
           "NOCTURNA": "Nocturna", "MONT.MAT.": "Matutina", "MONT. NOCT.": "Nocturna"}
LOTERIAS = {"PROVINCIA": "Provincia", "CIUDAD": "Ciudad", "SANTA FE": "Santa Fe", "CORDOBA": "Córdoba",
            "ENTRE RIOS": "Entre Ríos", "MONTEVIDEO": "Montevideo"}
ORDEN = ["Previa", "Primera", "Matutina", "Vespertina", "Nocturna"]


def bajar(fecha):
    req = urllib.request.Request(URL + fecha, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.load(r).get("html", "")


def leer_texto(texto, fecha):
    """Texto de un PDF → {(lotería, sorteo): [20 números]}. Vacío si no es de esa fecha."""
    a, m, d = fecha.split("-")
    if f"{d}/{m}/{a}" not in texto:
        return {}
    nombres = "|".join(LOTERIAS)
    partes = re.split(rf"^({nombres})\s*\n([A-Z][A-Z. ]+?)\s*\n\d\d:\d\d\s*$", texto, flags=re.M)
    salida = {}
    for lot, sorteo, cuerpo in zip(partes[1::3], partes[2::3], partes[3::3]):
        if sorteo not in SORTEOS:
            continue
        nums = re.findall(r"^(\d{1,2}) (\d{4})\s*$", cuerpo, re.M)[:20]
        if [int(p) for p, _ in nums] == list(range(1, 21)):
            salida[(LOTERIAS[lot], SORTEOS[sorteo])] = [n for _, n in nums]
    return salida


def leer_dia(html, fecha):
    from pypdf import PdfReader
    datos = {}
    for nombre, b64 in re.findall(r'<p>([^<]*\.pdf)</p>\s*<a\s+href="data:application/pdf;base64,([^"]+)"', html):
        if not nombre.startswith("Quiniela") or "Plus" in nombre or "Extraordinaria" in nombre:
            continue
        texto = "\n".join(p.extract_text() for p in PdfReader(io.BytesIO(base64.b64decode(b64))).pages)
        datos.update(leer_texto(texto, fecha))
    return datos


def cargar(nombre, vacio):
    try:
        return json.loads((DATOS / nombre).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return vacio


def guardar(nombre, datos):
    (DATOS / nombre).write_text(json.dumps(datos, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def main():
    hoy = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=3)).date()
    ext, cab, vistos = cargar("extractos.json", {}), cargar("cabezas.json", {}), cargar("repasados.json", [])
    cambios = 0
    for n in range(1, DIAS + 2):
        dia = hoy - datetime.timedelta(days=n)
        fecha = dia.isoformat()
        if dia.weekday() == 6 or fecha in vistos:
            continue
        try:
            datos = leer_dia(bajar(fecha), fecha)
        except Exception as e:
            print(f"AVISO: no se pudo repasar el {fecha}: {e}", file=sys.stderr)
            continue
        if ("Provincia", "Nocturna") not in datos:
            print(f"{fecha}: sin extractos oficiales completos (feriado o todavía no publicados).")
            continue
        for (lot, sorteo), nums in datos.items():
            if lot == "Provincia":
                viejo = ext.get(fecha, {}).get(sorteo)
                ext.setdefault(fecha, {})[sorteo] = nums
                nuevo = nums
            else:
                viejo = cab.get(fecha, {}).get(lot, {}).get(sorteo)
                cab.setdefault(fecha, {}).setdefault(lot, {})[sorteo] = nums[0]
                nuevo = nums[0]
            if viejo != nuevo:
                cambios += 1
                print(f"{fecha} {lot} {sorteo}: {'corregido' if viejo else 'completado'}")
        vistos.append(fecha)
    lots = [v for v in LOTERIAS.values() if v != "Provincia"]
    ext = {f: {s: ext[f][s] for s in ORDEN if s in ext[f]} for f in sorted(ext)[-DIAS:]}
    cab = {f: {l: {s: cab[f][l][s] for s in ORDEN if s in cab[f][l]} for l in lots if l in cab[f]} for f in sorted(cab)[-DIAS:]}
    guardar("extractos.json", ext)
    guardar("cabezas.json", cab)
    guardar("repasados.json", sorted(vistos)[-2 * DIAS:])
    print(f"Repaso con los extractos oficiales: {cambios} datos nuevos o corregidos.")


if __name__ == "__main__":
    main()
