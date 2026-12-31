#!/usr/bin/env python3
"""Lee las cabezas (primer premio) de las otras loterías que se juegan en la
agencia (Ciudad, Santa Fe, Córdoba, Entre Ríos y Montevideo) y las guarda en
data/cabezas.json para que la web las muestre como información.

Fuente: la tabla de cabezas del día de numerosconsuerte.com.ar (no es una página
oficial; completar_oficial.py la controla después con los PDF de la Lotería). Para no mostrar datos equivocados, el día se toma
solo si la fila de Provincia de esa tabla coincide con el extracto oficial que
ya guardó actualizar_extractos.py.

Formato: {"AAAA-MM-DD": {"Ciudad": {"Previa": "0000", ...}, ...}, ...}
Si la tabla corrige un número, se actualiza. Conserva los últimos DIAS_A_GUARDAR días.
Si algo falla, avisa y deja el archivo como estaba (no corta el robot).
"""
import datetime
import html as htmlmod
import json
import re
import sys
import unicodedata
import urllib.request
from pathlib import Path

URL = "https://numerosconsuerte.com.ar/wp-json/ncs/v1/tabla"
RAIZ = Path(__file__).resolve().parent.parent
ARCHIVO = RAIZ / "data" / "cabezas.json"
EXTRACTOS = RAIZ / "data" / "extractos.json"
DIAS_A_GUARDAR = 7
# Columnas de la tabla (sin importar el horario que traen al lado) → sorteo.
COLUMNAS = {"prev": "Previa", "prim": "Primera", "mat": "Matutina", "vesp": "Vespertina", "noct": "Nocturna"}
# Filas de la tabla → nombre en la web (solo las quinielas que se juegan en la agencia).
LOTERIAS = {"ciudad": "Ciudad", "provincia": "Provincia", "santa fe": "Santa Fe", "cordoba": "Córdoba", "entre rios": "Entre Ríos", "montevideo": "Montevideo"}
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]


def hoy_ar():
    return (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=3)).strftime("%Y-%m-%d")


def bajar(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "replace")


def simple(texto):
    t = unicodedata.normalize("NFD", htmlmod.unescape(texto)).encode("ascii", "ignore").decode()
    return re.sub(r"\s+", " ", t).strip().lower()


def texto_celda(celda):
    return re.sub(r"<[^>]+>", " ", celda)


def cabeza_de(celda):
    """El número de 4 cifras de la celda; "" si no hay, si es de 3 (Montevideo sale recortado) o si es un turno extra."""
    m = re.search(r'<span class="ncs-n\s*">(.*?)</span>', celda, re.S)
    if not m or simple(texto_celda(celda[:m.start()])) == "turista":
        return ""
    num = simple(texto_celda(m.group(1)))
    return num if re.fullmatch(r"\d{4}", num) else ""


def leer(html):
    """Devuelve (fecha AAAA-MM-DD, {lotería: {sorteo: cabeza}}) o (None, {})."""
    m = re.search(r"resultados del \w+ (\d{1,2}) de (\w+) de (\d{4})", simple(html))
    tabla = re.search(r'<table class="ncs-t">(.*?)</table>', html, re.S)
    if not m or not tabla or m.group(2) not in MESES:
        return None, {}
    fecha = f"{m.group(3)}-{MESES.index(m.group(2)) + 1:02d}-{int(m.group(1)):02d}"
    tabla = tabla.group(1)
    encabezado = [simple(texto_celda(c)) for c in re.findall(r"<th[^>]*>(.*?)</th>", tabla, re.S)]
    sorteos = [COLUMNAS.get(c.split(" ")[0]) for c in encabezado[1:]]
    if sorteos != list(COLUMNAS.values()):
        return None, {}  # cambió la tabla: mejor no adivinar
    datos = {}
    for fila in re.findall(r"<tr[^>]*>(.*?)</tr>", tabla, re.S):
        celdas = re.findall(r"<td[^>]*>(.*?)</td>", fila, re.S)
        if len(celdas) != len(sorteos) + 1:
            continue
        nombre = LOTERIAS.get(simple(texto_celda(celdas[0])))
        cabezas = {s: n for s, n in zip(sorteos, map(cabeza_de, celdas[1:])) if n}
        if nombre and cabezas:
            datos[nombre] = cabezas
    return fecha, datos


def main():
    actual = {}
    if ARCHIVO.exists():
        try:
            actual = json.loads(ARCHIVO.read_text(encoding="utf-8"))
        except ValueError:
            actual = {}
    try:
        fecha, datos = leer(json.loads(bajar(URL)).get("html", ""))
    except Exception as e:  # sin conexión, página caída, etc.
        print(f"AVISO: no se pudieron leer las cabezas: {e}", file=sys.stderr)
        return
    if not fecha or not datos:
        print("AVISO: no se encontró la tabla de cabezas", file=sys.stderr)
        return
    if fecha != hoy_ar():
        # A la mañana la tabla sigue mostrando el día anterior: de eso se ocupan los PDF oficiales.
        print(f"Cabezas: la tabla todavía muestra el {fecha}; se espera.")
        return
    # Control: la fila de Provincia tiene que coincidir con el extracto oficial.
    try:
        oficial = json.loads(EXTRACTOS.read_text(encoding="utf-8")).get(fecha, {})
    except (OSError, ValueError):
        oficial = {}
    prov = datos.pop("Provincia", {})
    comunes = [s for s in prov if s in oficial and oficial[s]]
    if not comunes:
        print(f"Cabezas del {fecha}: todavía no hay extracto oficial de Provincia para controlarlas; se espera.")
        return
    distintas = [s for s in comunes if oficial[s][0] != prov[s]]
    if distintas:
        print(f"AVISO: la tabla no coincide con el extracto oficial ({', '.join(distintas)}); no se guarda.", file=sys.stderr)
        return
    cambios = 0
    for loteria, cabezas in datos.items():
        for sorteo, num in cabezas.items():
            if actual.get(fecha, {}).get(loteria, {}).get(sorteo) != num:
                actual.setdefault(fecha, {}).setdefault(loteria, {})[sorteo] = num
                cambios += 1
    orden_lot = [v for v in LOTERIAS.values() if v != "Provincia"]
    orden_sor = list(COLUMNAS.values())
    fechas = sorted(actual)[-DIAS_A_GUARDAR:]
    final = {f: {l: {s: actual[f][l][s] for s in orden_sor if s in actual[f][l]} for l in orden_lot if l in actual[f]} for f in fechas}
    ARCHIVO.parent.mkdir(parents=True, exist_ok=True)
    ARCHIVO.write_text(json.dumps(final, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Cabezas del {fecha}: {sum(len(v) for v in datos.values())} leídas · nuevas: {cambios}")


if __name__ == "__main__":
    main()
