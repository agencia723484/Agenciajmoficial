#!/usr/bin/env python3
"""Completa lo que falte de los últimos días con los extractos oficiales en PDF.

La página de resultados de la Lotería solo muestra el día en curso: si el robot
no llegó a leer un sorteo antes de la medianoche, ese sorteo se perdía. La misma
Lotería publica después el extracto en PDF de cada fecha, con las seis quinielas
(Provincia, Ciudad, Córdoba, Santa Fe, Entre Ríos y Montevideo).

Controles antes de guardar: la fecha del PDF, el nombre del sorteo, los 20
números de 4 cifras de cada quiniela y que el primero coincida con la cabeza
impresa en grande. Si algo no cierra, ese PDF no se usa.

Uso: python3 scripts/completar_oficial.py [--con-hoy]
"""
import base64
import datetime
import json
import re
import sys
import urllib.request
import zlib
from pathlib import Path

URL = "https://loteria.gba.gob.ar/api-loteria/extractos/"
DATOS = Path(__file__).resolve().parent.parent / "data"
DIAS_A_GUARDAR = 7
SORTEOS = ["Previa", "Primera", "Matutina", "Vespertina", "Nocturna"]
LOTERIAS = ["Ciudad", "Santa Fe", "Córdoba", "Entre Ríos", "Montevideo"]
ARCHIVOS = {"QuinielaLaPrevia": "Previa", "QuinielaElPrimero": "Primera", "QuinielaMatutina": "Matutina",
            "QuinielaVespertina": "Vespertina", "QuinielaNocturna": "Nocturna"}
TITULOS = {"Previa": "PREVIA", "Primera": "PRIMER", "Matutina": "MATUTIN", "Vespertina": "VESPERTIN", "Nocturna": "NOCTURN"}
COLUMNAS = {"PROVINCIA": "Provincia", "CIUDAD": "Ciudad", "CORDOBA": "Córdoba", "SANTA FE": "Santa Fe",
            "ENTRE RIOS": "Entre Ríos", "MONTEVIDEO": "Montevideo"}


def ahora():
    """Hora de Argentina (UTC-3, sin cambio de horario)."""
    return datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=3)


def textos_pdf(pdf):
    """[(x, y, texto)] de un PDF de la Lotería (JasperReports: cada texto trae su posición)."""
    for m in re.finditer(rb"stream\r?\n", pdf):
        try:
            c = zlib.decompressobj().decompress(pdf[m.end():]).decode("latin1")
        except zlib.error:
            continue
        if "Tj" in c:
            return [(float(x), float(y), t.strip()) for x, y, t in
                    re.findall(r"1 0 0 1 (-?[\d.]+) (-?[\d.]+) Tm\s+/F\d+ [\d.]+ Tf\s+[^()]*?\(([^()]*)\)Tj", c)]
    return []


def leer_pdf(pdf, fecha, sorteo):
    """{quiniela: [20 números]} o {} si el PDF no pasa los controles."""
    t = textos_pdf(pdf)
    a, m, d = fecha.split("-")
    if not any(x[2] == f"{d}/{m}/{a}" for x in t) or not any(TITULOS[sorteo] in x[2].upper() for x in t):
        return {}
    nombres = sorted((x, y, COLUMNAS[s]) for x, y, s in t if s in COLUMNAS)
    if not nombres or nombres[0][2] != "Provincia" or len({n[2] for n in nombres}) != len(nombres):
        return {}
    techo = min(y for _, y, _ in nombres)
    # Cada número (4 cifras) tiene a su izquierda, en la misma línea, su puesto (1 a 20).
    puestos = [(x, y, int(s)) for x, y, s in t if y < techo and re.fullmatch(r"[1-9]|1\d|20", s)]
    numeros = [(x, y, s) for x, y, s in t if y < techo and re.fullmatch(r"\d{4}", s)]
    # Un juego de columnas (1-10 y 11-20) por quiniela, de izquierda a derecha.
    izq = sorted(p for p in puestos if p[2] == 1)
    if len(izq) != len(nombres):
        return {}
    salida = {}
    for i, (_, _, nombre) in enumerate(nombres):
        desde = izq[i][0] - 5
        hasta = izq[i + 1][0] - 5 if i + 1 < len(izq) else float("inf")
        lista, usados = {}, set()
        for px, py, p in puestos:
            if not desde <= px < hasta:
                continue
            cerca = [n for n in numeros if 0 < n[0] - px < 25 and abs(n[1] - py) < 8]
            if len(cerca) != 1 or p in lista:
                return {}
            lista[p] = cerca[0][2]
            usados.add(cerca[0])
        cabeza = [n[2] for n in numeros if desde <= n[0] < hasta and n not in usados]
        if sorted(lista) != list(range(1, 21)) or cabeza != [lista[1]]:
            return {}
        salida[nombre] = [lista[p] for p in range(1, 21)]
    return salida


def bajar_dia(fecha):
    """({sorteo: {quiniela: [20 números]}}, hubo_pdf_rechazado) de lo ya publicado para esa fecha."""
    req = urllib.request.Request(URL + fecha, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
    with urllib.request.urlopen(req, timeout=90) as r:
        html = json.loads(r.read().decode("utf-8", "replace")).get("html", "")
    dia, rechazado = {}, False
    for parte in html.split("<p>")[1:]:
        sorteo = ARCHIVOS.get(parte.split("<")[0].strip().removesuffix(".pdf"))
        b64 = re.search(r"data:application/pdf;base64,([A-Za-z0-9+/=]+)", parte)
        if not sorteo or not b64:
            continue
        datos = leer_pdf(base64.b64decode(b64.group(1)), fecha, sorteo)
        if datos:
            dia[sorteo] = datos
        else:
            print(f"AVISO: el PDF de {sorteo} del {fecha} no pasó los controles; no se usa.", file=sys.stderr)
            rechazado = True
    return dia, rechazado


def leer_json(nombre):
    try:
        return json.loads((DATOS / nombre).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def escribir_json(nombre, datos):
    (DATOS / nombre).write_text(json.dumps(datos, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def esperadas(sorteo):
    return [q for q in LOTERIAS if q != "Montevideo" or sorteo in ("Matutina", "Nocturna")]


def incompleto(ext, cab, fecha):
    dia = ext.get(fecha, {})
    return any(s not in dia or any(s not in cab.get(fecha, {}).get(q, {}) for q in esperadas(s)) for s in SORTEOS)


def main(con_hoy=False):
    """Devuelve False si ayer (o antes) quedó algo que no se pudo completar por una falla."""
    ext, cab = leer_json("extractos.json"), leer_json("cabezas.json")
    hoy = ahora().date()
    fechas = [hoy - datetime.timedelta(days=n) for n in range(0 if con_hoy else 1, 9)]
    bien, cambios = True, 0
    for f in fechas:
        clave = f.isoformat()
        # Los domingos no hay Quiniela; lo más viejo que lo guardado no interesa.
        # Ayer se controla siempre: las cabezas del día salen de una fuente no oficial y pueden traer errores.
        if f.weekday() == 6 or not (incompleto(ext, cab, clave) or f == hoy - datetime.timedelta(days=1)):
            continue
        if len(ext) >= DIAS_A_GUARDAR and clave < min(ext):
            continue
        try:
            dia, rechazado = bajar_dia(clave)
        except Exception as e:
            print(f"AVISO: no se pudo leer el extracto en PDF del {clave}: {e}", file=sys.stderr)
            bien = bien and f == hoy
            continue
        # De días anteriores manda el PDF y corrige; del día en curso solo suma lo que falta.
        def cambia(viejo, nuevo):
            return viejo != nuevo and (f != hoy or viejo is None)
        for sorteo, quinielas in dia.items():
            if cambia(ext.get(clave, {}).get(sorteo), quinielas["Provincia"]):
                ext.setdefault(clave, {})[sorteo] = quinielas["Provincia"]
                cambios += 1
            for q in LOTERIAS:
                if q in quinielas and cambia(cab.get(clave, {}).get(q, {}).get(sorteo), quinielas[q][0]):
                    cab.setdefault(clave, {}).setdefault(q, {})[sorteo] = quinielas[q][0]
                    cambios += 1
        if f != hoy and (rechazado or not all(s in dia for s in ext.get(clave, {}))):
            bien = False
        print(f"PDF oficial del {clave}: {', '.join(s for s in SORTEOS if s in dia) or 'nada publicado'}")
    if cambios:
        escribir_json("extractos.json", {f: {s: ext[f][s] for s in SORTEOS if s in ext[f]} for f in sorted(ext)[-DIAS_A_GUARDAR:]})
        escribir_json("cabezas.json", {f: {q: {s: cab[f][q][s] for s in SORTEOS if s in cab[f][q]} for q in LOTERIAS if q in cab[f]}
                                       for f in sorted(cab)[-DIAS_A_GUARDAR:]})
    print(f"Completado con PDF oficiales: {cambios} datos")
    return bien


if __name__ == "__main__":
    sys.exit(0 if main("--con-hoy" in sys.argv) else 1)
