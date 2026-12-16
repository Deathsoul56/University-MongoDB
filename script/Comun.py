"""
Utilidades compartidas por los scripts del proyecto University-MongoDB.

- Lectura y escritura de los archivos `Base Datos/*.js` (bloque `insertMany([...])`).
- RUT chileno (dígito verificador módulo 11).
- Catálogos CSV (carpeta `Catalogos/`).

Los estándares que aplica este módulo están en `Documentacion/ESTANDARES.md`.
"""

import csv
import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DIR_JS = RAIZ / "Base Datos"
DIR_CATALOGOS = RAIZ / "Catalogos"

SEPARADOR = "/*" + "-" * 98 + "*/"


# ============================================================
# RUT
# ============================================================

def digito_verificador(cuerpo):
    suma, mult = 0, 2
    for c in reversed(str(cuerpo)):
        suma += int(c) * mult
        mult = 2 if mult == 7 else mult + 1
    r = 11 - suma % 11
    return "K" if r == 10 else "0" if r == 11 else str(r)


def rut_valido(rut):
    m = re.fullmatch(r"(\d{1,8})-([0-9K])", str(rut))
    return bool(m) and digito_verificador(m.group(1)) == m.group(2)


def corregir_rut(rut):
    """Recalcula el dígito verificador conservando el cuerpo del RUT."""
    cuerpo = str(rut).split("-")[0].replace(".", "")
    return f"{cuerpo}-{digito_verificador(cuerpo)}"


# ============================================================
# Catálogos
# ============================================================

def leer_csv(ruta, **kw):
    with open(ruta, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f, **kw))


def catalogo(nombre, columna="valor"):
    """Lista de valores de Catalogos/<nombre>.csv (columna `valor` por defecto)."""
    return [fila[columna] for fila in leer_csv(DIR_CATALOGOS / f"{nombre}.csv")]


# ============================================================
# Archivos .js (insertMany)
# ============================================================

class ISODate(str):
    """Fecha ISO (`YYYY-MM-DD` o con hora). Se escribe como ISODate("...")."""


def _quitar_comentarios(texto):
    """Elimina // y /* */ fuera de strings y pasa los strings 'simples' a "dobles"."""
    salida, i, n = [], 0, len(texto)
    while i < n:
        c = texto[i]
        if c == '"':
            j = i + 1
            while texto[j] != '"':
                j += 2 if texto[j] == "\\" else 1
            salida.append(texto[i:j + 1])
            i = j + 1
        elif c == "'":
            j = i + 1
            while texto[j] != "'":
                j += 2 if texto[j] == "\\" else 1
            salida.append(json.dumps(texto[i + 1:j].replace("\\'", "'"), ensure_ascii=False))
            i = j + 1
        elif texto.startswith("//", i):
            while i < n and texto[i] != "\n":
                i += 1
        elif texto.startswith("/*", i):
            i = texto.index("*/", i) + 2
        else:
            salida.append(c)
            i += 1
    return "".join(salida)


def _fin_del_array(texto, inicio):
    """Índice del `]` que cierra el array que empieza en `inicio` (un `[`)."""
    prof, i, n = 0, inicio, len(texto)
    while i < n:
        c = texto[i]
        if c == '"':
            i += 1
            while texto[i] != '"':
                i += 2 if texto[i] == "\\" else 1
        elif c == "'":
            i += 1
            while texto[i] != "'":
                i += 2 if texto[i] == "\\" else 1
        elif texto.startswith("//", i):
            while i < n and texto[i] != "\n":
                i += 1
        elif texto.startswith("/*", i):
            i = texto.index("*/", i) + 1
        elif c == "[":
            prof += 1
        elif c == "]":
            prof -= 1
            if prof == 0:
                return i
        i += 1
    raise ValueError("array sin cerrar")


def leer_js(ruta):
    """Devuelve (documentos, prefijo, sufijo) de un archivo con un único insertMany([...])."""
    texto = Path(ruta).read_text(encoding="utf-8-sig")
    ini = texto.index("[", texto.index("insertMany("))
    fin = _fin_del_array(texto, ini)
    cuerpo = _quitar_comentarios(texto[ini:fin + 1])
    cuerpo = re.sub(r'ISODate\("([^"]+)"\)', r'"ISODATE:\1"', cuerpo)
    cuerpo = re.sub(r",(\s*[\]}])", r"\1", cuerpo)
    cuerpo = re.sub(r'(:\s*)(\d+-\d+)(?=\s*[,}\n])', r'\1"\2"', cuerpo)

    def convertir(o):
        if isinstance(o, dict):
            return {k: convertir(v) for k, v in o.items()}
        if isinstance(o, list):
            return [convertir(v) for v in o]
        if isinstance(o, str) and o.startswith("ISODATE:"):
            return ISODate(o[8:])
        return o

    return convertir(json.loads(cuerpo)), texto[:ini], texto[fin + 1:]


def _escalar(v):
    if isinstance(v, ISODate):
        return f'ISODate("{v}")'
    return json.dumps(v, ensure_ascii=False)


def _simple(v):
    return not isinstance(v, (dict, list)) or (
        isinstance(v, list) and all(not isinstance(x, (dict, list)) for x in v)
    )


def serializar(v, nivel=0):
    pad = "    " * nivel
    pad1 = "    " * (nivel + 1)
    if isinstance(v, dict):
        if not v:
            return "{}"
        items = [f'{pad1}{json.dumps(k, ensure_ascii=False)}: {serializar(x, nivel + 1)}'
                 for k, x in v.items()]
        return "{\n" + ",\n".join(items) + f"\n{pad}}}"
    if isinstance(v, list):
        if not v:
            return "[]"
        if _simple(v):
            return "[" + ", ".join(_escalar(x) for x in v) + "]"
        items = [pad1 + serializar(x, nivel + 1) for x in v]
        return "[\n" + ",\n".join(items) + f"\n{pad}]"
    return _escalar(v)


def desde_bson(o):
    """Documento leído con pymongo -> estructura con ISODate, sin `_id`."""
    from datetime import datetime
    if isinstance(o, dict):
        return {k: desde_bson(v) for k, v in o.items() if k != "_id"}
    if isinstance(o, list):
        return [desde_bson(v) for v in o]
    if isinstance(o, datetime):
        solo_fecha = (o.hour, o.minute, o.second, o.microsecond) == (0, 0, 0, 0)
        return ISODate(o.strftime("%Y-%m-%d" if solo_fecha else "%Y-%m-%dT%H:%M:%SZ"))
    return o


def serializar_array(docs, comentar=None):
    """Array JS con un separador entre documentos. `comentar(doc)` puede devolver un
    comentario de una línea que se escribe sobre el documento."""
    bloques = []
    for d in docs:
        txt = "    " + serializar(d, 1)
        if comentar and comentar(d):
            txt = f"    // {comentar(d)}\n" + txt
        bloques.append(txt)
    return "[\n" + f",\n\n    {SEPARADOR}\n".join(bloques) + "\n]"


def escribir_js(ruta, docs, prefijo, sufijo, comentar=None):
    """Reescribe el array de insertMany conservando lo que hay antes y después."""
    Path(ruta).write_text(prefijo + serializar_array(docs, comentar) + sufijo, encoding="utf-8")
