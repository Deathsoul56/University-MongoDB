"""
Migra los datos de `Base Datos/` al estándar del proyecto (ver Documentacion/ESTANDARES.md).

Qué hace:
  - Renombra los campos a snake_case sin tildes (año -> anio, Código -> codigo, ...).
  - Elimina de students.cursos y docentes.cursos lo que ya está en courses (nombre, creditos)
    y remapea por nombre los códigos que quedaron desfasados respecto del catálogo.
  - Normaliza valores con los catálogos de `Catalogos/` (deportes, becas, categorías, ...).
  - Corrige RUTs inválidos o repetidos y recalcula `creditos_aprobados`.
  - Convierte `telefono` a string y `secciones` a lista.

Uso:
  py "script/MigrarEstandares.py"                    # simulación: solo muestra el reporte
  py "script/MigrarEstandares.py" --salida CARPETA   # escribe los archivos migrados en otra carpeta (prueba)
  py "script/MigrarEstandares.py" --aplicar          # reescribe Alumnos.js, Docentes.js, Cursos.js y Docentes.csv

También rescata de MongoDB los alumnos y docentes que no están en los .js (para no perderlos).
Es una migración de una sola vez. Los archivos originales quedan en git (git checkout para volver).
"""

import argparse
import csv
import difflib
import re
import sys
import unicodedata
from collections import defaultdict

import Comun as C

# Docentes: cursos que no existen en el catálogo -> curso real afín (código viejo -> código nuevo).
# Se aplica por docente. Los de nombre idéntico en courses se remapean solos.
CURSOS_DOCENTES = {
    "Isaac Newton": {"MAT112": "MAT115"},
    "Marie Curie": {"FIS221": "FIS122", "QUI332": "QUI117"},
    "Virginia Woolf": {"LIT301": "PIN111", "FEM412": "ALI123"},
    "Pablo Picasso": {"ART201": "AVI128", "ESC312": "AVI108"},
    "Albert Einstein": {"FIS401": "FIS123", "FIS402": "FIS116"},
    "Rosalind Franklin": {"BIO301": "BIO114", "BIO402": "BIO120"},
    "Stephen Hawking": {"FIS501": "AST112", "FIS502": "AST107"},
    "Jane Goodall": {"BIO601": "BIO109", "ANT502": "FIL100"},
    "Craig Venter": {"BIO701": "BIO117", "BIO702": "BIO116"},
    "Elena Rodríguez": {"ING601": "IND118", "ING702": "IND100"},
    "Sofia García": {"MUS301": "AMU104", "MUS402": "ATE150"},
    "Martín Ramírez": {"MAT501": "MAT102", "MAT602": "MAT117"},
    "Jorge Luis Borges": {"LIT201": "PEL136"},
    "María Teresa Ruiz": {"PED301": "PED106", "PED402": "PED111"},
    "Ana María Gutiérrez": {"ART301": "AVI132", "ART402": "AVI133"},
    "Pedro Ramírez": {"AST301": "AST106"},
}

GENERO_CATEGORIA = {
    "profesora": "profesor", "asociada": "asociado", "adjunta": "adjunto",
    "honoraria": "honorario", "investigadora": "investigador",
}

RENOMBRES = {
    "tipo_de_publicacion": "tipo_publicacion",
    "tipo_de_obra": "tipo_obra",
    "grado_acadmico": "grado_academico",
    "proyectos": "proyectos_investigacion",
    "anio-semestre": "periodos",
    "anio_semestre": "periodos",
}

# Alumnos: registros de curso a descartar (nombre del alumno, código, nombre del curso).
# 'Introducción a las Artes Visuales' ya no existe en el catálogo (AVI100 hoy es 'Dibujo I')
# y el mismo alumno ya tiene AVI100 en ese semestre.
CURSOS_ALUMNOS_DESCARTAR = {
    ("Diego Sánchez", "AVI100", "Introducción a las Artes Visuales"),
}

# Valores históricos que equivalen a uno del catálogo (clave sin tildes/minúsculas -> valor).
EQUIVALENCIAS_BECAS = {"beca de artes": "Beca Artística"}

# Correcciones manuales confirmadas (nombre del alumno -> anio_ingreso correcto).
CORRECCIONES_INGRESO = {"Luisa Fernández": 2020}


def sin_tildes(s):
    return unicodedata.normalize("NFD", str(s)).encode("ascii", "ignore").decode()


def clave(s):
    return " ".join(sin_tildes(s).lower().split())


def snake(k):
    k = k.replace("ñ", "ni").replace("Ñ", "Ni")
    k = sin_tildes(k).replace("-", "_")
    k = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", "_", k)
    return k.lower()


class Reporte:
    def __init__(self):
        self.secciones = defaultdict(list)
        self.errores = []

    def add(self, seccion, texto):
        self.secciones[seccion].append(texto)

    def error(self, texto):
        self.errores.append(texto)


def canonico(valor, valores, rep, donde, extra=None):
    """Devuelve el valor del catálogo que equivale a `valor` (ignorando tildes y mayúsculas)."""
    if valor is None:
        return None
    mapa = {clave(v): v for v in valores}
    k = clave(valor)
    if extra:
        k = clave(extra.get(k, k))
    if k in mapa:
        nuevo = mapa[k]
        if nuevo != valor:
            rep.add("Valores normalizados", f"{donde}: '{valor}' -> '{nuevo}'")
        return nuevo
    rep.error(f"{donde}: '{valor}' no está en el catálogo")
    return valor


def convertir_claves(o, ruta=()):
    """snake_case recursivo y renombres puntuales."""
    if isinstance(o, dict):
        nuevo = {}
        for k, v in o.items():
            k2 = snake(k)
            k2 = RENOMBRES.get(k2, k2)
            if k2 == "tipo" and ruta and ruta[-1] == "publicaciones":
                k2 = "tipo_publicacion"
            nuevo[k2] = convertir_claves(v, ruta + (k2,))
        return nuevo
    if isinstance(o, list):
        return [convertir_claves(x, ruta) for x in o]
    return o


# ============================================================
# Cursos
# ============================================================

def migrar_cursos(docs):
    mapa = {"Código": "codigo", "Nombre": "nombre", "Facultad": "facultad",
            "Departamento": "departamento", "Créditos": "creditos"}
    return [{mapa[k]: v for k, v in d.items()} for d in docs]


class Catalogo:
    def __init__(self, cursos):
        self.por_codigo = {c["codigo"]: c for c in cursos}
        self.por_nombre = defaultdict(list)
        for c in cursos:
            self.por_nombre[clave(c["nombre"])].append(c["codigo"])

    def resolver(self, codigo, nombre, rep, donde, manual=None):
        """Código vigente del curso (codigo, nombre) según el catálogo actual."""
        if manual and codigo in manual:
            nuevo = manual[codigo]
            rep.add("Cursos remapeados (propuesta manual)",
                    f"{donde}: {codigo} '{nombre}' -> {nuevo} '{self.por_codigo[nuevo]['nombre']}'")
            return nuevo
        actual = self.por_codigo.get(codigo)
        if actual and clave(actual["nombre"]) == clave(nombre):
            if actual["nombre"] != nombre:
                rep.add("Nombres corregidos (gana el catálogo)", f"{codigo}: '{nombre}' -> '{actual['nombre']}'")
            return codigo
        candidatos = self.por_nombre.get(clave(nombre), [])
        if len(candidatos) == 1:
            rep.add("Cursos remapeados por nombre",
                    f"{donde}: {codigo} '{nombre}' -> {candidatos[0]}"
                    + (f" (hoy {codigo} es '{actual['nombre']}')" if actual else ""))
            return candidatos[0]
        if actual and not candidatos and difflib.SequenceMatcher(
                None, clave(actual["nombre"]), clave(nombre)).ratio() >= 0.92:
            rep.add("Nombres corregidos (gana el catálogo)", f"{codigo}: '{nombre}' -> '{actual['nombre']}'")
            return codigo
        rep.error(f"{donde}: no se pudo resolver {codigo} '{nombre}' (candidatos: {candidatos})")
        return codigo


# ============================================================
# Alumnos
# ============================================================

def migrar_alumno(a, cat, rep, cat_vals):
    nombre = a["datos_personales"]["nombre"]
    a = convertir_claves(a)
    p, ac, ex = a["datos_personales"], a["datos_academicos"], a["datos_extracurriculares"]

    p["telefono"] = str(p["telefono"])
    p["genero"] = canonico(p["genero"], cat_vals["generos"], rep, f"{nombre} genero")
    ac["estado"] = canonico(ac["estado"], cat_vals["estados_alumno"], rep, f"{nombre} estado")
    ac["becas"] = canonico(ac["becas"], cat_vals["becas"], rep, f"{nombre} beca", extra=EQUIVALENCIAS_BECAS)
    ex["fraternidad"] = canonico(ex["fraternidad"], cat_vals["fraternidades"], rep, f"{nombre} fraternidad")
    for d in ex["deportes"] or []:
        d["nombre"] = canonico(d["nombre"], cat_vals["deportes"], rep, f"{nombre} deporte")

    cursos = []
    vistos = {}
    for c in a["cursos"]:
        if (nombre, c["codigo"], c["nombre"]) in CURSOS_ALUMNOS_DESCARTAR:
            rep.add("Cursos descartados", f"{nombre}: {c['codigo']} '{c['nombre']}' {c['anio']}-{c['semestre']}")
            continue
        codigo = cat.resolver(c["codigo"], c["nombre"], rep, nombre)
        nuevo = {"codigo": codigo, "anio": c["anio"], "semestre": c["semestre"],
                 "seccion": c["seccion"], "estado": canonico(c["estado"], cat_vals["estados_curso"], rep, f"{nombre} curso {codigo}")}
        k = (codigo, c["anio"], c["semestre"])
        if k in vistos:
            rep.add("Cursos duplicados (mismo código, año y semestre)",
                    f"{nombre}: {codigo} {c['anio']}-{c['semestre']}: antes {vistos[k]} / ahora {nuevo}")
            if vistos[k] == nuevo:
                continue
        vistos[k] = nuevo
        cursos.append(nuevo)
    a["cursos"] = cursos

    aprobados = sum(cat.por_codigo[c["codigo"]]["creditos"] for c in cursos
                    if c["estado"] == "Aprobado" and c["codigo"] in cat.por_codigo)
    if ac["creditos_aprobados"] != aprobados:
        rep.add("creditos_aprobados recalculados", f"{nombre}: {ac['creditos_aprobados']} -> {aprobados}")
        ac["creditos_aprobados"] = aprobados
    if nombre in CORRECCIONES_INGRESO and ac["anio_ingreso"] != CORRECCIONES_INGRESO[nombre]:
        rep.add("Año de ingreso corregido", f"{nombre}: {ac['anio_ingreso']} -> {CORRECCIONES_INGRESO[nombre]}")
        ac["anio_ingreso"] = CORRECCIONES_INGRESO[nombre]
    return a


# ============================================================
# Docentes
# ============================================================

def categoria_canonica(valor, rep, donde, vals):
    if valor is None:
        return None
    k = " ".join(GENERO_CATEGORIA.get(t, t) for t in clave(valor).split())
    return canonico(valor, vals, rep, donde, extra={clave(valor): k})


def migrar_docente(d, cat, rep, cat_vals):
    nombre = d["datos_personales"]["nombre"]
    manual = CURSOS_DOCENTES.get(nombre, {})
    d = convertir_claves(d)
    p, ac = d["datos_personales"], d["datos_academicos"]
    p["telefono"] = str(p["telefono"])
    ac["categoria"] = categoria_canonica(ac["categoria"], rep, f"{nombre} categoria", cat_vals["categorias_docente"])
    ac["dedicacion"] = canonico(ac["dedicacion"], cat_vals["dedicaciones"], rep, f"{nombre} dedicacion")

    cambios = {}
    cursos = []
    secciones_horario = defaultdict(set)
    for h in d.get("horarios") or []:
        secciones_horario[(h["curso"], h["anio"], h["semestre"])].add(h["seccion"])
    for c in d["cursos"]:
        nuevo = cat.resolver(c["codigo"], c["nombre"], rep, nombre, manual)
        cambios[c["codigo"]] = nuevo
        sec = c.get("secciones")
        if sec is not None and not isinstance(sec, list):
            # El escalar significaba "cantidad de secciones" o "número de sección" según el docente:
            # los horarios (si existen) indican cuáles son.
            en_horario = sorted(secciones_horario.get((c["codigo"], c["anio"], c["semestre"]), []))
            sec = en_horario or list(range(1, sec + 1))
        cursos.append({"codigo": nuevo, "anio": c["anio"], "semestre": c["semestre"], "secciones": sec,
                       "modalidad": canonico(c["modalidad"], cat_vals["modalidades"], rep, f"{nombre} modalidad",
                                             extra={"hibrido": "hibrida"})})
    d["cursos"] = cursos

    if d.get("horarios"):
        for h in d["horarios"]:
            h["codigo"] = cambios.get(h.pop("curso"), None)
            h["dia"] = canonico(h["dia"], cat_vals["dias"], rep, f"{nombre} dia")
        d["horarios"] = [{"dia": h["dia"], "bloque_horario": h["bloque_horario"], "codigo": h["codigo"],
                          "anio": h["anio"], "semestre": h["semestre"], "seccion": h["seccion"]}
                         for h in d["horarios"]]
    return d


# ============================================================
# RUTs
# ============================================================

def resolver_ruts(alumnos, docentes, rep):
    pool = []
    for fila in C.leer_csv(C.RAIZ / "rut.csv"):
        r = fila["rut"].strip()
        if r not in pool:
            pool.append(r)
    usados = set()
    personas = [("alumno", a) for a in alumnos] + [("docente", d) for d in docentes]
    originales = {p["rut"] for _, p in personas}
    libres = [r for r in pool if r not in originales and C.rut_valido(r)]
    for tipo, p in personas:
        rut, nombre = p["rut"], p["datos_personales"]["nombre"]
        nuevo = rut
        if not C.rut_valido(rut):
            nuevo = C.corregir_rut(rut)
            rep.add("RUTs corregidos (dígito verificador)", f"{tipo} {nombre}: {rut} -> {nuevo}")
        if nuevo in usados:
            reemplazo = libres.pop(0)
            rep.add("RUTs repetidos entre personas (se asigna uno libre de rut.csv)",
                    f"{tipo} {nombre}: {nuevo} -> {reemplazo}")
            nuevo = reemplazo
        usados.add(nuevo)
        p["rut"] = nuevo


# ============================================================
# Main
# ============================================================

def rescatar_de_mongo(coleccion, docs, rep):
    """Documentos que están en MongoDB pero no en el .js (se agregan para no perderlos)."""
    try:
        from pymongo import MongoClient
        db = MongoClient("mongodb://localhost:27017", serverSelectionTimeoutMS=3000)["university"]
        faltan = list(db[coleccion].find({"rut": {"$nin": [d["rut"] for d in docs]}}))
    except Exception as e:
        rep.add("Avisos", f"No se pudo revisar MongoDB ({coleccion}): {e.__class__.__name__}")
        return docs
    for d in faltan:
        rep.add("Rescatados de MongoDB (no estaban en el .js)",
                f"{coleccion}: {d['datos_personales']['nombre']} ({d['rut']})")
    return docs + [C.desde_bson(d) for d in faltan]


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true", help="Escribe los archivos (por defecto solo simula).")
    ap.add_argument("--salida", type=C.Path, help="Escribe los archivos migrados en esta carpeta "
                    "(deja intactos los originales; sirve para probar).")
    args = ap.parse_args()

    cat_vals = {n: C.catalogo(n) for n in ("generos", "estados_alumno", "estados_curso", "becas", "fraternidades",
                                           "deportes", "modalidades", "dedicaciones", "categorias_docente", "dias")}
    rep = Reporte()

    cursos_raw, pre_c, post_c = C.leer_js(C.DIR_JS / "Cursos.js")
    alumnos_raw, pre_a, post_a = C.leer_js(C.DIR_JS / "Alumnos.js")
    docentes_raw, pre_d, post_d = C.leer_js(C.DIR_JS / "Docentes.js")
    alumnos_raw = rescatar_de_mongo("students", alumnos_raw, rep)
    docentes_raw = rescatar_de_mongo("docentes", docentes_raw, rep)

    cursos = migrar_cursos(cursos_raw)
    cat = Catalogo(cursos)
    alumnos = [migrar_alumno(a, cat, rep, cat_vals) for a in alumnos_raw]
    docentes = [migrar_docente(d, cat, rep, cat_vals) for d in docentes_raw]
    resolver_ruts(alumnos, docentes, rep)

    for titulo, items in rep.secciones.items():
        print(f"\n=== {titulo} ({len(items)}) ===")
        for i in items:
            print("  " + i)
    print(f"\n=== Errores sin resolver ({len(rep.errores)}) ===")
    for e in rep.errores:
        print("  " + e)

    if not (args.aplicar or args.salida):
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar para reescribir los archivos "
              "o --salida CARPETA para probar sin tocar los originales.")
        return
    if rep.errores:
        print("\nHay errores sin resolver; no se aplica la migración.")
        sys.exit(1)

    def nombre_persona(d):
        return d["datos_personales"]["nombre"]

    destino_js = args.salida or C.DIR_JS
    destino_csv = args.salida or C.RAIZ
    destino_js.mkdir(parents=True, exist_ok=True)
    C.escribir_js(destino_js / "Alumnos.js", alumnos, pre_a, post_a, nombre_persona)
    C.escribir_js(destino_js / "Docentes.js", docentes, pre_d, post_d, nombre_persona)
    escribir_cursos(destino_js / "Cursos.js", cursos, pre_c, post_c)

    with open(destino_csv / "Docentes.csv", "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, quoting=csv.QUOTE_ALL, lineterminator="\n")
        w.writerow(["nombre", "rut"])
        for d in docentes:
            w.writerow([nombre_persona(d), d["rut"]])
    print(f"\nArchivos escritos en {destino_js}: Alumnos.js, Docentes.js, Cursos.js (y Docentes.csv en {destino_csv})")


def escribir_cursos(ruta, cursos, prefijo, sufijo):
    """Cursos.js usa un formato compacto (un campo por línea, sin separadores)."""
    bloques = []
    for c in cursos:
        campos = ",\n".join(f'  {C.json.dumps(k)}: {C._escalar(v)}' for k, v in c.items())
        bloques.append("{\n" + campos + "\n}")
    ruta.write_text(prefijo + "[\n" + ",\n".join(bloques) + "\n]" + sufijo, encoding="utf-8")


if __name__ == "__main__":
    main()
