"""
Utilidades compartidas por los scripts del proyecto University-MongoDB.

- Conexión a MongoDB, mapa colección <-> archivo `.js` y conversión a BSON.
- Lectura y escritura de los archivos `Base Datos/*.js` (bloque `insertMany([...])`).
- RUT chileno (dígito verificador módulo 11).
- Catálogos CSV (carpeta `Catalogos/`).

La conexión se configura con las variables de entorno `MONGO_URI` y `MONGO_DB`
(por defecto `mongodb://localhost:27017` y `university`) o con `--uri`/`--db` en cada script.
Los estándares que aplica este módulo están en `Documentacion/ESTANDARES.md`.
"""

import csv
import json
import os
import re
import sys
import unicodedata
from datetime import datetime, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DIR_JS = RAIZ / "Base Datos"
DIR_CATALOGOS = RAIZ / "Catalogos"

SEPARADOR = "/*" + "-" * 98 + "*/"

MONGO_URI = os.environ.get("MONGO_URI", "mongodb://localhost:27017")
DB_OFICIAL = "university"
DB_NAME = os.environ.get("MONGO_DB", DB_OFICIAL)

# Colección (en inglés) -> archivo de respaldo en `Base Datos/` (nombre sin extensión, en español).
COLECCIONES = {
    "students": "Alumnos",
    "teachers": "Docentes",
    "courses": "Cursos",
    "staff": "Funcionarios",
    "departments": "Departamentos",
    "programs": "Carreras",
    "offerings": "Ofertas",
    "enrollments": "Inscripciones",
}

# Catálogos de valores permitidos (Catalogos/<nombre>.csv) que usan los validadores.
CATALOGOS_VALIDACION = ("generos", "estados_alumno", "estados_curso", "becas", "fraternidades",
                        "deportes", "modalidades", "dedicaciones", "categorias_docente", "dias",
                        "cargos_funcionario", "tipos_contrato")

# Estándar de mallas (ESTANDARES.md, sección 11.3).
# Carreras STEM (7 ramos por semestre) y cantidad de laboratorios CBC101-107 desde el semestre 3.
LABS_POR_CARRERA = {"IEL": 7, "MEC": 7, "ICV": 6, "INF": 4, "IND": 4,
                    "FIS": 7, "QUI": 7, "BIO": 7, "AST": 7, "MAT": 7}
DEPARTAMENTOS_IDIOMA = ("CHI", "ENG", "FRA", "GER", "ITA", "JAP")
# Cursos exclusivos de una carrera (Análisis Instrumental) y semestre mínimo en que se dan.
EXCLUSIVOS_CARRERA = {"QUI124": "FIS", "QUI125": "QUI", "QUI126": "BIO"}
SEMESTRE_MIN_EXCLUSIVO = 5


# ============================================================
# Consola y MongoDB
# ============================================================

def configurar_salida():
    """Fuerza UTF-8 en la consola (en Windows los acentos salen rotos si no)."""
    sys.stdout.reconfigure(encoding="utf-8")


def agregar_args_db(ap, db_por_defecto=DB_NAME):
    """Agrega --db y --uri al parser de argumentos."""
    ap.add_argument("--db", default=db_por_defecto, help=f"Base de datos. Por defecto: {db_por_defecto}.")
    ap.add_argument("--uri", default=MONGO_URI, help="URI de MongoDB. Por defecto: MONGO_URI o localhost.")


def exigir_confirmacion(db_nombre, yes, accion="modifica"):
    """Protege la base oficial: las operaciones que la modifican piden --yes."""
    if db_nombre == DB_OFICIAL and not yes:
        sys.exit(f"Esto {accion} `{DB_OFICIAL}`. Repite el comando con --yes para confirmar "
                 f"(o indica otra base con --db NOMBRE).")


def conectar(db_nombre=DB_NAME, uri=MONGO_URI, ping=True):
    """Devuelve la base `db_nombre`. Con `ping` verifica la conexión y termina con un
    mensaje claro si MongoDB no responde. pymongo se importa aquí para que los scripts
    que no usan Mongo no lo necesiten."""
    from pymongo import MongoClient
    client = MongoClient(uri, serverSelectionTimeoutMS=5000)
    if ping:
        try:
            client.admin.command("ping")
        except Exception as e:
            sys.exit(f"ERROR: No se pudo conectar a MongoDB en {uri}\nDetalle: {e}")
    return client[db_nombre]


def a_bson(o):
    """Estructura leída de un `.js` (con ISODate) -> documento insertable con pymongo."""
    if isinstance(o, dict):
        return {k: a_bson(v) for k, v in o.items()}
    if isinstance(o, list):
        return [a_bson(v) for v in o]
    if isinstance(o, ISODate):
        fmt = "%Y-%m-%dT%H:%M:%SZ" if "T" in o else "%Y-%m-%d"
        return datetime.strptime(str(o), fmt).replace(tzinfo=timezone.utc)
    return o


def insertar(db, coleccion, docs):
    """Inserta documentos (con ISODate) en una colección; no hace nada con una lista vacía."""
    if docs:
        db[coleccion].insert_many([a_bson(d) for d in docs])
    return len(docs)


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


def slug(nombre):
    """`Árbol Ñandú` -> `arbol_nandu`: minúsculas, sin tildes, separado por guion bajo (para correos)."""
    s = unicodedata.normalize("NFD", nombre).encode("ascii", "ignore").decode().lower()
    return "_".join("".join(ch for ch in s if ch.isalnum() or ch == " ").split())


# ============================================================
# Catálogos
# ============================================================

def leer_csv(ruta, **kw):
    with open(ruta, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f, **kw))


def catalogo(nombre, columna="valor"):
    """Lista de valores de Catalogos/<nombre>.csv (columna `valor` por defecto)."""
    return [fila[columna] for fila in leer_csv(DIR_CATALOGOS / f"{nombre}.csv")]


def cargar_catalogos(nombres=CATALOGOS_VALIDACION):
    """Mapa {nombre: [valores]} con los catálogos que usan Validaciones y EsquemasMongo."""
    return {n: catalogo(n) for n in nombres}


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


# ============================================================
# Evaluación y calificaciones
# ============================================================

# El esquema de evaluación vive en ofertas.evaluacion (una oferta = curso + anio + semestre + seccion)
# y es transversal a todos los alumnos de esa oferta. Los alumnos solo tienen notas.
ESQUEMAS = [
    [{"nombre": "Certamen 1", "ponderacion": 0.3},
     {"nombre": "Certamen 2", "ponderacion": 0.3},
     {"nombre": "Examen", "ponderacion": 0.4}],
    [{"nombre": "Control 1", "ponderacion": 0.25},
     {"nombre": "Control 2", "ponderacion": 0.25},
     {"nombre": "Tarea", "ponderacion": 0.25},
     {"nombre": "Examen", "ponderacion": 0.25}],
    [{"nombre": "Informe", "ponderacion": 0.2},
     {"nombre": "Presentación", "ponderacion": 0.3},
     {"nombre": "Examen", "ponderacion": 0.5}],
]
NOTA_APROBACION = 4.0


def validar_esquema(esquema):
    """Exige nombres únicos, ponderaciones en (0, 1] y suma exactamente 1."""
    if not esquema:
        raise ValueError("El esquema de evaluación está vacío")
    nombres = [e["nombre"] for e in esquema]
    if len(set(nombres)) != len(nombres):
        raise ValueError("Hay evaluaciones con el mismo nombre")
    for e in esquema:
        if not 0 < e["ponderacion"] <= 1:
            raise ValueError(f"Ponderación fuera de rango en '{e['nombre']}': {e['ponderacion']}")
    total = sum(e["ponderacion"] for e in esquema)
    if abs(total - 1) > 1e-6:
        raise ValueError(f"Las ponderaciones suman {total}, deben sumar 1")
    return True


def normalizar_esquema(pesos):
    """Convierte pesos arbitrarios ([30, 30, 40] o [1, 1, 2]) en un esquema que suma 1.

    `pesos` es una lista de (nombre, peso). Así quien escribe el esquema no puede dejarlo
    desnormalizado.
    """
    total = sum(p for _, p in pesos)
    if total <= 0:
        raise ValueError("La suma de los pesos debe ser positiva")
    esquema = [{"nombre": n, "ponderacion": round(p / total, 6)} for n, p in pesos]
    return esquema


def promedio_ponderado(notas, esquema):
    """Devuelve (promedio, completo).

    - Sin notas pendientes: suma(nota * ponderacion), pues las ponderaciones suman 1.
    - Con notas pendientes (None): promedio parcial renormalizado por lo rendido y completo=False.
    - Sin ninguna nota rendida: (None, False).
    """
    pesos = {e["nombre"]: e["ponderacion"] for e in esquema}
    suma = pesos_rendidos = 0.0
    completo = True
    for e in esquema:
        nota = next((n.get("nota") for n in notas or [] if n["evaluacion"] == e["nombre"]), None)
        if nota is None:
            completo = False
            continue
        suma += nota * pesos[e["nombre"]]
        pesos_rendidos += pesos[e["nombre"]]
    if pesos_rendidos == 0:
        return None, False
    promedio = suma if completo else suma / pesos_rendidos
    return round(promedio, 1), completo


def estado_desde_notas(promedio, completo):
    if not completo:
        return "Cursando"
    return "Aprobado" if promedio >= NOTA_APROBACION else "Reprobado"


def generar_notas(esquema, estado, rnd):
    """Notas aleatorias coherentes con un estado (Aprobado, Reprobado o Cursando)."""
    if estado == "Cursando":
        return [{"evaluacion": e["nombre"],
                 "nota": None if i == len(esquema) - 1 else round(rnd.uniform(3.5, 6.8), 1)}
                for i, e in enumerate(esquema)]
    for _ in range(200):
        notas = [{"evaluacion": e["nombre"], "nota": round(rnd.uniform(1.5, 7.0), 1)} for e in esquema]
        promedio, completo = promedio_ponderado(notas, esquema)
        if completo and ((estado == "Aprobado" and promedio >= NOTA_APROBACION)
                         or (estado == "Reprobado" and promedio < NOTA_APROBACION)):
            return notas
    raise ValueError(f"No se pudieron generar notas para estado {estado}")


def calcular_pga(cursos_alumno, creditos):
    """PGA del alumno: promedio de los promedios de curso ponderado por créditos.

    PGA = sum(promedio_curso * creditos_curso) / sum(creditos_curso), solo sobre cursos
    completados (Aprobado o Reprobado). Los cursos en Cursando no cuentan, porque su
    promedio es parcial. Devuelve None si no hay cursos completados.

    `creditos` es un mapa {codigo: creditos} sacado de la colección courses.
    """
    suma = total_creditos = 0.0
    for c in cursos_alumno or []:
        if c.get("estado") not in ("Aprobado", "Reprobado") or c.get("promedio") is None:
            continue
        cred = creditos.get(c["codigo_curso"], 0)
        suma += c["promedio"] * cred
        total_creditos += cred
    if total_creditos == 0:
        return None
    return round(suma / total_creditos, 1)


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


def ruta_js(coleccion):
    """Ruta del archivo de respaldo de una colección (ej. `offerings` -> Base Datos/Ofertas.js)."""
    return DIR_JS / f"{COLECCIONES[coleccion]}.js"


def leer_coleccion(coleccion):
    """Devuelve (documentos, prefijo, sufijo) del `.js` de una colección."""
    return leer_js(ruta_js(coleccion))


def escribir_coleccion(coleccion, docs, prefijo, sufijo, comentar=None):
    """Reescribe el `.js` de una colección conservando prefijo y sufijo."""
    escribir_js(ruta_js(coleccion), docs, prefijo, sufijo, comentar)
