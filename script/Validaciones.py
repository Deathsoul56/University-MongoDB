"""
Validaciones de consistencia para la base de datos `university`.
Los estándares que se comprueban están en Documentacion/ESTANDARES.md.

Uso:
  py "script/Validaciones.py"                     # valida la base `university`
  py "script/Validaciones.py" --db university_test

Requisitos: pymongo
  py -m pip install pymongo
"""

import argparse
import re
import sys
from collections import defaultdict

from pymongo import MongoClient

import Comun as C

MONGO_URI = "mongodb://localhost:27017"
DB_NAME = "university"

CLAVE_VALIDA = re.compile(r"[a-z][a-z0-9_]*")
TELEFONO = re.compile(r"9\d{8}")
CAMPOS_INSCRIPCION = {"rut_alumno", "id_oferta", "notas", "promedio", "estado"}
CAMPOS_OFERTA = {"id_oferta", "codigo_curso", "anio", "semestre", "seccion", "rut_docentes",
                 "modalidad", "evaluacion", "horarios"}


def conectar(uri, db_name):
    try:
        client = MongoClient(uri, serverSelectionTimeoutMS=5000)
        client.admin.command("ping")
        return client[db_name]
    except Exception as e:
        print(f"ERROR: No se pudo conectar a MongoDB en {uri}")
        print(f"Detalle: {e}")
        sys.exit(1)


def imprimir_resultado(titulo, errores, consejo=None):
    print(f"\n--- {titulo} ---")
    if not errores:
        print("OK. No se encontraron problemas.")
    else:
        print(f"SE ENCONTRARON {len(errores)} PROBLEMA(S):")
        for i, e in enumerate(errores, 1):
            print(f"  {i}. {e}")
        if consejo:
            print(f"Consejo: {consejo}")
    return len(errores)


def parsear_codigo(codigo):
    match = re.fullmatch(r"([A-Za-z]+)([0-9]+)", str(codigo))
    return (match.group(1), int(match.group(2))) if match else None


def claves_invalidas(o, ruta=""):
    malas = []
    if isinstance(o, dict):
        for k, v in o.items():
            if k != "_id" and not CLAVE_VALIDA.fullmatch(k):
                malas.append(f"{ruta}.{k}" if ruta else k)
            malas += claves_invalidas(v, f"{ruta}.{k}" if ruta else k)
    elif isinstance(o, list):
        for v in o:
            malas += claves_invalidas(v, ruta + "[]")
    return malas


def fuera_de_catalogo(valor, catalogo, nulo_ok=True):
    if valor is None:
        return not nulo_ok
    return valor not in catalogo


def ruts_unicos(personas, nombre_coleccion):
    conteo = defaultdict(list)
    for p in personas:
        conteo[p.get("rut")].append(p.get("datos_personales", {}).get("nombre"))
    return imprimir_resultado(
        f"{nombre_coleccion}: RUTs únicos y válidos",
        [f"RUT '{r}' repetido {len(n)} veces ({', '.join(x for x in n if x)})."
         for r, n in conteo.items() if len(n) > 1]
        + [f"'{p.get('datos_personales', {}).get('nombre')}' tiene un RUT inválido."
           for p in personas if not C.rut_valido(p.get("rut"))],
        "Formato 12345678-K con dígito verificador válido y único por persona.",
    )


# ============================================================
# 1. courses, departamentos y carreras
# ============================================================

def validar_courses(db, departamentos):
    problemas = 0
    cursos = list(db.courses.find({}, {"_id": 0}))
    codigos = [c.get("codigo_curso") for c in cursos]

    conteo = defaultdict(int)
    for c in codigos:
        conteo[c] += 1
    problemas += imprimir_resultado(
        "courses: códigos únicos",
        [f"Código '{c}' repetido {n} veces." for c, n in conteo.items() if n > 1])

    invalidos = []
    for c in cursos:
        parsed = parsear_codigo(c.get("codigo_curso"))
        if parsed is None:
            invalidos.append(f"Código '{c.get('codigo_curso')}' no cumple LETRAS+NÚMEROS.")
        elif parsed[1] < 100:
            invalidos.append(f"Código '{c.get('codigo_curso')}' tiene número menor que 100.")
    problemas += imprimir_resultado("courses: formato de código y número >= 100", invalidos)

    saltos = []
    por_prefijo = defaultdict(list)
    for c in cursos:
        parsed = parsear_codigo(c.get("codigo_curso", ""))
        if parsed:
            por_prefijo[parsed[0]].append(parsed[1])
    for prefijo, nums in por_prefijo.items():
        nums = sorted(set(nums))
        if len(nums) < 2:
            continue
        for i in range(nums[0], nums[-1] + 1):
            if i not in nums:
                saltos.append(f"Falta código {prefijo}{i} (entre {nums[0]} y {nums[-1]}).")
    problemas += imprimir_resultado("courses: sin saltos numéricos por prefijo", saltos)

    por_nombre = defaultdict(lambda: {"facultades": set(), "codigos": set()})
    for c in cursos:
        fac = departamentos.get(c.get("departamento"), {}).get("facultad")
        por_nombre[c.get("nombre")]["facultades"].add(fac)
        por_nombre[c.get("nombre")]["codigos"].add(c.get("codigo_curso"))
    problemas += imprimir_resultado(
        "courses: nombres no repetidos entre facultades",
        [f"'{n}' aparece en {sorted(v['facultades'])} ({sorted(v['codigos'])})."
         for n, v in por_nombre.items() if len(v["facultades"]) > 1])

    por_depto = defaultdict(list)
    for c in cursos:
        por_depto[(c.get("departamento"), c.get("nombre"))].append(c.get("codigo_curso"))
    problemas += imprimir_resultado(
        "courses: nombres no repetidos dentro de un departamento",
        [f"'{n}' ({d}) repetido en {', '.join(cs)}." for (d, n), cs in por_depto.items() if len(cs) > 1])

    problemas += imprimir_resultado(
        "courses: nombres, créditos y departamento válidos",
        [f"{c.get('codigo_curso')}: datos inválidos." for c in cursos
         if not c.get("nombre") or not isinstance(c.get("creditos"), (int, float)) or c["creditos"] <= 0]
        + [f"{c.get('codigo_curso')}: departamento '{c.get('departamento')}' no existe."
           for c in cursos if c.get("departamento") not in departamentos])

    problemas += imprimir_resultado(
        "courses: claves en snake_case", sorted({m for c in cursos for m in claves_invalidas(c)}))
    return {c["codigo_curso"]: c for c in cursos if "codigo_curso" in c}, problemas


def validar_entidades(departamentos, carreras):
    problemas = 0
    problemas += imprimir_resultado(
        "departamentos: nombre y facultad presentes",
        [f"{d['codigo_departamento']}: datos incompletos." for d in departamentos.values()
         if not d.get("nombre") or not d.get("facultad")])
    errores = []
    for c in carreras.values():
        if c.get("codigo_carrera") not in departamentos:
            errores.append(f"{c['codigo_carrera']}: no existe un departamento con ese código.")
        malla = c.get("malla") or []
        if c.get("duracion_semestres") != len(malla):
            errores.append(f"{c['codigo_carrera']}: duracion_semestres={c.get('duracion_semestres')} "
                           f"pero la malla tiene {len(malla)}.")
        for i, s in enumerate(malla, 1):
            if s.get("semestre") != i:
                errores.append(f"{c['codigo_carrera']}: semestres desordenados en la posición {i}.")
    problemas += imprimir_resultado("carreras: departamento y malla coherentes", errores)
    return problemas


def validar_malla(carreras, cursos):
    errores = []
    for c in carreras.values():
        for s in c.get("malla") or []:
            for cod in s.get("cursos") or []:
                if cod not in cursos:
                    errores.append(f"{c['codigo_carrera']} S{s.get('semestre')}: curso inexistente {cod}.")
    return imprimir_resultado("carreras: los cursos de la malla existen en courses", errores)


# ============================================================
# 2. students
# ============================================================

def validar_students(db, cat, carreras, inscripciones, ofertas, creditos):
    problemas = 0
    alumnos = list(db.students.find({}, {"_id": 0}))
    problemas += ruts_unicos(alumnos, "students")
    etiqueta = lambda a: f"'{a.get('datos_personales', {}).get('nombre')}' (RUT {a.get('rut')})"

    errores = []
    for a in alumnos:
        p, da = a.get("datos_personales", {}), a.get("datos_academicos", {})
        ex, fi = a.get("datos_extracurriculares", {}), a.get("financiamiento", {})
        if fuera_de_catalogo(p.get("genero"), cat["generos"], nulo_ok=False):
            errores.append(f"{etiqueta(a)}: genero fuera de catálogo.")
        if fuera_de_catalogo(da.get("estado"), cat["estados_alumno"], nulo_ok=False):
            errores.append(f"{etiqueta(a)}: estado '{da.get('estado')}' fuera de catálogo.")
        if fuera_de_catalogo(da.get("becas"), cat["becas"]):
            errores.append(f"{etiqueta(a)}: beca '{da.get('becas')}' fuera de catálogo.")
        if fuera_de_catalogo(ex.get("fraternidad"), cat["fraternidades"]):
            errores.append(f"{etiqueta(a)}: fraternidad '{ex.get('fraternidad')}' fuera de catálogo.")
        for d in ex.get("deportes") or []:
            if fuera_de_catalogo(d.get("nombre"), cat["deportes"], nulo_ok=False):
                errores.append(f"{etiqueta(a)}: deporte '{d.get('nombre')}' fuera de catálogo.")
        if da.get("codigo_carrera") not in carreras:
            errores.append(f"{etiqueta(a)}: codigo_carrera '{da.get('codigo_carrera')}' no existe.")
        if fi.get("porcentaje_beca") is not None and fi.get("porcentaje_pago_directo") is not None:
            if abs(fi["porcentaje_beca"] + fi["porcentaje_pago_directo"] - 1) > 1e-9:
                errores.append(f"{etiqueta(a)}: porcentajes no suman 1.")
        if not isinstance(p.get("telefono"), str) or not TELEFONO.fullmatch(p["telefono"]):
            errores.append(f"{etiqueta(a)}: telefono {p.get('telefono')!r} inválido.")
        if "cursos" in a:
            errores.append(f"{etiqueta(a)}: tiene cursos embebidos; deben estar en inscripciones.")
    problemas += imprimir_resultado("students: catálogos, tipos y estructura", errores)

    problemas += imprimir_resultado(
        "students: claves en snake_case", sorted({m for a in alumnos for m in claves_invalidas(a)}))

    errores = []
    for a in alumnos:
        da = a.get("datos_academicos", {})
        cursos = [dict(i, codigo_curso=ofertas[i["id_oferta"]]["codigo_curso"])
                  for i in inscripciones if i["rut_alumno"] == a["rut"] and i["id_oferta"] in ofertas]
        pga = C.calcular_pga(cursos, creditos)
        if pga != da.get("pga"):
            errores.append(f"{etiqueta(a)}: pga {da.get('pga')} != calculado {pga}.")
        aprobados = sum(creditos[i["codigo_curso"]] for i in cursos if i["estado"] == "Aprobado")
        if aprobados != da.get("creditos_aprobados"):
            errores.append(f"{etiqueta(a)}: creditos_aprobados {da.get('creditos_aprobados')} "
                           f"!= {aprobados}.")
    problemas += imprimir_resultado("students: pga y creditos_aprobados derivados", errores)
    return {a["rut"] for a in alumnos if "rut" in a}, problemas


# ============================================================
# 3. docentes
# ============================================================

def validar_docentes(db, cat, ruts_alumnos, departamentos, ofertas):
    problemas = 0
    docentes = list(db.docentes.find({}, {"_id": 0}))
    problemas += ruts_unicos(docentes, "docentes")
    etiqueta = lambda d: f"'{d.get('datos_personales', {}).get('nombre')}' (RUT {d.get('rut')})"

    problemas += imprimir_resultado(
        "docentes: RUT distinto al de cualquier alumno",
        [f"{etiqueta(d)} comparte RUT con un alumno." for d in docentes if d.get("rut") in ruts_alumnos])

    errores = []
    for d in docentes:
        da = d.get("datos_academicos", {})
        if da.get("departamento") not in departamentos:
            errores.append(f"{etiqueta(d)}: departamento '{da.get('departamento')}' no es un código válido.")
        if fuera_de_catalogo(da.get("categoria"), cat["categorias_docente"], nulo_ok=False):
            errores.append(f"{etiqueta(d)}: categoria '{da.get('categoria')}' fuera de catálogo.")
        if fuera_de_catalogo(da.get("dedicacion"), cat["dedicaciones"], nulo_ok=False):
            errores.append(f"{etiqueta(d)}: dedicacion '{da.get('dedicacion')}' fuera de catálogo.")
        tel = d.get("datos_personales", {}).get("telefono")
        if not isinstance(tel, str) or not TELEFONO.fullmatch(tel):
            errores.append(f"{etiqueta(d)}: telefono {tel!r} inválido.")
        if "cursos" in d:
            errores.append(f"{etiqueta(d)}: tiene cursos embebidos; deben estar en ofertas.")
    problemas += imprimir_resultado("docentes: catálogos, tipos y estructura", errores)

    problemas += imprimir_resultado(
        "docentes: claves en snake_case", sorted({m for d in docentes for m in claves_invalidas(d)}))

    ruts_docentes = {d["rut"] for d in docentes}
    problemas += imprimir_resultado(
        "docentes: sin ofertas con docente inexistente",
        [f"Oferta {o['id_oferta']} referencia un docente inexistente."
         for o in ofertas.values() for r in o.get("rut_docentes") or [] if r not in ruts_docentes])
    return {d["rut"] for d in docentes if "rut" in d}, problemas


# ============================================================
# 4. ofertas e inscripciones
# ============================================================

def validar_ofertas(ofertas, cursos, cat):
    problemas = 0
    errores = []
    for o in ofertas.values():
        oid = o["id_oferta"]
        if oid != f"{o.get('codigo_curso')}-{o.get('anio')}-{o.get('semestre')}-{o.get('seccion')}":
            errores.append(f"{oid}: el ID no corresponde a sus campos.")
        if set(o) - CAMPOS_OFERTA:
            errores.append(f"{oid}: campos no permitidos {sorted(set(o) - CAMPOS_OFERTA)}.")
        if o.get("codigo_curso") not in cursos:
            errores.append(f"{oid}: curso inexistente {o.get('codigo_curso')}.")
        if fuera_de_catalogo(o.get("modalidad"), cat["modalidades"], nulo_ok=False):
            errores.append(f"{oid}: modalidad '{o.get('modalidad')}' fuera de catálogo.")
        for h in o.get("horarios") or []:
            if h.get("dia") not in cat["dias"]:
                errores.append(f"{oid}: dia '{h.get('dia')}' fuera de catálogo.")
        try:
            C.validar_esquema(o.get("evaluacion"))
        except ValueError as e:
            errores.append(f"{oid}: {e}")
    problemas += imprimir_resultado(
        "ofertas: ID, referencias, catálogos y esquema con ponderaciones que suman 1", errores)
    return problemas


def validar_inscripciones(inscripciones, ofertas, alumnos, cat):
    problemas = 0
    ruts_alumnos = {a["rut"] for a in alumnos}
    ingreso = {a["rut"]: a.get("datos_academicos", {}).get("anio_ingreso") for a in alumnos}

    conteo = defaultdict(int)
    for i in inscripciones:
        conteo[(i["rut_alumno"], i["id_oferta"])] += 1
    problemas += imprimir_resultado(
        "inscripciones: sin duplicados alumno + oferta",
        [f"{r} en {o}: {n} veces." for (r, o), n in conteo.items() if n > 1])

    errores = []
    for i in inscripciones:
        oid = i["id_oferta"]
        etiqueta = f"{i['rut_alumno']} {oid}"
        if set(i) - CAMPOS_INSCRIPCION:
            errores.append(f"{etiqueta}: campos no permitidos {sorted(set(i) - CAMPOS_INSCRIPCION)}.")
        if i["rut_alumno"] not in ruts_alumnos:
            errores.append(f"{etiqueta}: alumno inexistente.")
        oferta = ofertas.get(oid)
        if oferta is None:
            errores.append(f"{etiqueta}: oferta inexistente.")
            continue
        if ingreso.get(i["rut_alumno"]) and oferta["anio"] < ingreso[i["rut_alumno"]]:
            errores.append(f"{etiqueta}: curso anterior al año de ingreso.")
        if fuera_de_catalogo(i.get("estado"), cat["estados_curso"], nulo_ok=False):
            errores.append(f"{etiqueta}: estado '{i.get('estado')}' inválido.")
        notas = i.get("notas")
        if notas is None:
            continue
        nombres = [n.get("evaluacion") for n in notas]
        validas = {e["nombre"] for e in oferta["evaluacion"]}
        if set(nombres) != validas or len(set(nombres)) != len(nombres):
            errores.append(f"{etiqueta}: evaluaciones no calzan con el esquema de la oferta.")
        for n in notas:
            nota = n.get("nota")
            if nota is not None and not (isinstance(nota, (int, float)) and 1.0 <= nota <= 7.0):
                errores.append(f"{etiqueta}: nota {nota!r} fuera de 1.0-7.0.")
        promedio, completo = C.promedio_ponderado(notas, oferta["evaluacion"])
        if promedio != i.get("promedio"):
            errores.append(f"{etiqueta}: promedio {i.get('promedio')} != calculado {promedio}.")
        estado = C.estado_desde_notas(promedio, completo)
        if estado != i.get("estado"):
            errores.append(f"{etiqueta}: estado '{i.get('estado')}' no corresponde ({estado}).")
    problemas += imprimir_resultado(
        "inscripciones: referencias, notas, promedio y estado coherentes", errores)
    return problemas


# ============================================================
# 5. funcionarios
# ============================================================

def validar_funcionarios(db, cat, ruts_personas, facultades):
    if "funcionarios" not in db.list_collection_names():
        return 0
    problemas = 0
    funcionarios = list(db.funcionarios.find({}, {"_id": 0}))
    problemas += ruts_unicos(funcionarios, "funcionarios")
    etiqueta = lambda f: f"'{f.get('datos_personales', {}).get('nombre')}' (RUT {f.get('rut')})"
    problemas += imprimir_resultado(
        "funcionarios: RUT distinto de alumnos/docentes",
        [f"{etiqueta(f)} comparte RUT con un alumno o docente." for f in funcionarios
         if f.get("rut") in ruts_personas])
    errores = []
    for f in funcionarios:
        dl = f.get("datos_laborales", {})
        if fuera_de_catalogo(dl.get("cargo"), cat["cargos_funcionario"], nulo_ok=False):
            errores.append(f"{etiqueta(f)}: cargo fuera de catálogo.")
        if fuera_de_catalogo(dl.get("tipo_contrato"), cat["tipos_contrato"], nulo_ok=False):
            errores.append(f"{etiqueta(f)}: tipo_contrato fuera de catálogo.")
        if fuera_de_catalogo(dl.get("jornada"), cat["dedicaciones"], nulo_ok=False):
            errores.append(f"{etiqueta(f)}: jornada fuera de catálogo.")
        if dl.get("facultad") not in facultades:
            errores.append(f"{etiqueta(f)}: facultad '{dl.get('facultad')}' no existe.")
        if not dl.get("unidad"):
            errores.append(f"{etiqueta(f)}: falta unidad.")
        if not isinstance(dl.get("sueldo"), int) or dl.get("sueldo", 0) <= 0:
            errores.append(f"{etiqueta(f)}: sueldo inválido.")
        tel = f.get("datos_personales", {}).get("telefono")
        if not isinstance(tel, str) or not TELEFONO.fullmatch(tel):
            errores.append(f"{etiqueta(f)}: telefono inválido.")
    problemas += imprimir_resultado("funcionarios: catálogos, tipos y datos laborales", errores)
    problemas += imprimir_resultado(
        "funcionarios: claves en snake_case", sorted({m for f in funcionarios for m in claves_invalidas(f)}))
    return problemas


# ============================================================
# Ejecución principal
# ============================================================

def cargar_catalogos():
    return {n: C.catalogo(n) for n in ("generos", "estados_alumno", "estados_curso", "becas", "fraternidades",
                                       "deportes", "modalidades", "dedicaciones", "categorias_docente", "dias",
                                       "cargos_funcionario", "tipos_contrato")}


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description="Valida la consistencia de la base de datos.")
    ap.add_argument("--db", default=DB_NAME)
    ap.add_argument("--uri", default=MONGO_URI)
    args = ap.parse_args()

    db = conectar(args.uri, args.db)
    cat = cargar_catalogos()
    print("=" * 60)
    print(f" VALIDACIONES DE CONSISTENCIA - {args.db}")
    print("=" * 60)

    departamentos = {d["codigo_departamento"]: d for d in db.departamentos.find({}, {"_id": 0})}
    carreras = {c["codigo_carrera"]: c for c in db.carreras.find({}, {"_id": 0})}
    ofertas = {o["id_oferta"]: o for o in db.ofertas.find({}, {"_id": 0})}
    inscripciones = list(db.inscripciones.find({}, {"_id": 0}))
    alumnos = list(db.students.find({}, {"_id": 0}))

    p0 = validar_entidades(departamentos, carreras)
    cursos, p1 = validar_courses(db, departamentos)
    p0 += validar_malla(carreras, cursos)
    creditos = {k: v.get("creditos", 0) for k, v in cursos.items()}
    ruts_alumnos, p2 = validar_students(db, cat, carreras, inscripciones, ofertas, creditos)
    ruts_docentes, p3 = validar_docentes(db, cat, ruts_alumnos, departamentos, ofertas)
    p4 = validar_ofertas(ofertas, cursos, cat)
    p5 = validar_inscripciones(inscripciones, ofertas, alumnos, cat)
    p6 = validar_funcionarios(db, cat, ruts_alumnos | ruts_docentes,
                              {d["facultad"] for d in departamentos.values()})

    total = p0 + p1 + p2 + p3 + p4 + p5 + p6
    print("\n" + "=" * 60)
    print(f" FIN DE VALIDACIONES - {total} problema(s) en total")
    print("=" * 60)
    sys.exit(1 if total else 0)


if __name__ == "__main__":
    main()
