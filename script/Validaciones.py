"""
Validaciones de consistencia para la base de datos `university`.
Los estándares que se comprueban están en Documentacion/ESTANDARES.md.

Uso:
  py "script/Validaciones.py"                # valida la base oficial `university`
  py "script/Validaciones.py" --db otra_base # valida otra base

Requisitos: pymongo
  py -m pip install pymongo
"""

import argparse
import re
import sys
from collections import defaultdict

import Comun as C

CLAVE_VALIDA = re.compile(r"[a-z][a-z0-9_]*")
TELEFONO = re.compile(r"9\d{8}")
DEPARTAMENTOS_IDIOMA = {"CHI", "ENG", "FRA", "GER", "ITA", "JAP"}
CAMPOS_INSCRIPCION = {"rut_alumno", "id_oferta", "notas", "promedio", "estado"}
CAMPOS_OFERTA = {"id_oferta", "codigo_curso", "anio", "semestre", "seccion", "rut_docentes",
                 "modalidad", "evaluacion", "horarios"}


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

    por_codigo = {c["codigo_curso"]: c for c in cursos if "codigo_curso" in c}
    errores = []
    for c in cursos:
        cod = c.get("codigo_curso")
        if c.get("electivo") not in ("si", "no"):
            errores.append(f"{cod}: electivo debe ser 'si' o 'no' (es {c.get('electivo')!r}).")
        elif c["departamento"] in DEPARTAMENTOS_IDIOMA and c["electivo"] != "si":
            errores.append(f"{cod}: los cursos de idioma deben ser electivo='si'.")
    problemas += imprimir_resultado("courses: electivo válido", errores)

    errores = []
    for c in cursos:
        cod = c.get("codigo_curso")
        if "pre_requisito" not in c:
            errores.append(f"{cod}: falta el campo pre_requisito (null si no tiene).")
            continue
        pre = c["pre_requisito"]
        if pre is None:
            continue
        if not isinstance(pre, list) or not pre:
            errores.append(f"{cod}: pre_requisito debe ser null o una lista no vacía.")
            continue
        for p in pre:
            if p not in por_codigo:
                errores.append(f"{cod}: pre_requisito {p} no existe en courses.")
            elif p == cod:
                errores.append(f"{cod}: es prerrequisito de sí mismo.")
    problemas += imprimir_resultado("courses: pre_requisito existe", errores)

    errores = []
    estado = {}

    def visitar(cod, camino):
        if estado.get(cod) == 2:
            return
        if estado.get(cod) == 1:
            errores.append("Ciclo de prerrequisitos: " + " -> ".join(camino[camino.index(cod):] + [cod]))
            return
        estado[cod] = 1
        for p in (por_codigo.get(cod, {}).get("pre_requisito") or []):
            if p in por_codigo:
                visitar(p, camino + [p])
        estado[cod] = 2

    for cod in por_codigo:
        visitar(cod, [cod])
    problemas += imprimir_resultado("courses: pre_requisito sin ciclos", errores)
    return por_codigo, problemas


def validar_entidades(departamentos, carreras):
    problemas = 0
    problemas += imprimir_resultado(
        "departments: nombre y facultad presentes",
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
    problemas += imprimir_resultado("programs: departamento y malla coherentes", errores)
    return problemas


def es_cupo(cod):
    """Los cupos de la malla (IDIOMA-n, ELECTIVO) no son cursos de `courses`."""
    return cod == "ELECTIVO" or re.fullmatch(r"IDIOMA-[1-6]", cod) is not None


def validar_malla(carreras, cursos):
    errores = []
    previos = []
    for c in carreras.values():
        vistos = set()
        en_malla = {cod for s in c.get("malla") or [] for cod in s.get("cursos") or [] if not es_cupo(cod)}
        for s in c.get("malla") or []:
            for cod in s.get("cursos") or []:
                if es_cupo(cod):
                    continue
                if cod not in cursos:
                    errores.append(f"{c['codigo_carrera']} S{s.get('semestre')}: curso inexistente {cod}.")
                    continue
                for p in cursos[cod].get("pre_requisito") or []:
                    if p in en_malla and p not in vistos:
                        previos.append(f"{c['codigo_carrera']} S{s.get('semestre')}: {cod} requiere {p}, "
                                       f"que no está en un semestre anterior de la malla.")
            vistos.update(cod for cod in s.get("cursos") or [] if not es_cupo(cod))
    return (imprimir_resultado("programs: los cursos de la malla existen en courses", errores)
            + imprimir_resultado("programs: los prerrequisitos de la malla están en semestres anteriores",
                                 previos,
                                 "Si el prerrequisito no está en la malla no se exige (convalidación)."))


def validar_estandar_malla(carreras, cursos, departamentos):
    """Estándar de mallas (ESTANDARES.md 11.3): ramos por semestre, idioma, labs y 5° año."""
    errores = []
    for cod, c in carreras.items():
        malla = {s["semestre"]: s.get("cursos") or [] for s in c.get("malla") or []}
        stem = cod in C.LABS_POR_CARRERA
        for sem, lista in malla.items():
            n = len(lista)
            if stem and n != 7:
                errores.append(f"{cod} S{sem}: {n} ramos; las carreras STEM llevan 7.")
            if not stem and not 5 <= n <= 7:
                errores.append(f"{cod} S{sem}: {n} ramos; las otras carreras llevan entre 5 y 7.")
            if len(set(lista) - {"ELECTIVO"}) != len([x for x in lista if x != "ELECTIVO"]):
                errores.append(f"{cod} S{sem}: hay cursos repetidos.")
        for k in range(1, 7):
            if malla.get(k, []).count(f"IDIOMA-{k}") != 1:
                errores.append(f"{cod} S{k}: falta el cupo IDIOMA-{k}.")
        for sem, lista in malla.items():
            for x in lista:
                if x.startswith("IDIOMA-") and x != f"IDIOMA-{sem}":
                    errores.append(f"{cod} S{sem}: cupo {x} en un semestre que no corresponde.")
        for sem in (9, 10):
            if malla.get(sem, []).count("ELECTIVO") != 4:
                errores.append(f"{cod} S{sem}: el 5° año lleva 4 cupos ELECTIVO.")
        for sem in range(1, 9):
            if "ELECTIVO" in malla.get(sem, []):
                errores.append(f"{cod} S{sem}: los electivos solo existen en el 5° año.")
        labs = C.LABS_POR_CARRERA.get(cod, 0)
        esperados = {f"CBC{100 + k}": 2 + k for k in range(1, labs + 1)}
        for sem, lista in malla.items():
            for x in lista:
                if re.fullmatch(r"CBC10[1-7]", x) and esperados.get(x) != sem:
                    errores.append(f"{cod} S{sem}: {x} fuera de lugar (los labs parten en el semestre 3).")
        for x, sem in esperados.items():
            if x not in malla.get(sem, []):
                errores.append(f"{cod}: falta el laboratorio {x} en el semestre {sem}.")
        for sem, lista in malla.items():
            for x in lista:
                dep = cursos.get(x, {}).get("departamento")
                if not stem and dep in ("CBC", "CIC"):
                    errores.append(f"{cod} S{sem}: {x} (curso {dep}) no corresponde a una carrera no STEM.")
                if dep in C.DEPARTAMENTOS_IDIOMA:
                    errores.append(f"{cod} S{sem}: {x} es un curso de idioma; la malla usa el cupo IDIOMA-n.")
                if x in C.EXCLUSIVOS_CARRERA:
                    if C.EXCLUSIVOS_CARRERA[x] != cod:
                        errores.append(f"{cod} S{sem}: {x} es exclusivo de {C.EXCLUSIVOS_CARRERA[x]}.")
                    elif sem < C.SEMESTRE_MIN_EXCLUSIVO:
                        errores.append(f"{cod} S{sem}: {x} se da desde el semestre {C.SEMESTRE_MIN_EXCLUSIVO}.")
        for x, dueno in C.EXCLUSIVOS_CARRERA.items():
            if dueno == cod and not any(x in l for l in malla.values()):
                errores.append(f"{cod}: falta su curso exclusivo {x}.")
        todos = [x for l in malla.values() for x in l if not es_cupo(x)]
        if len(todos) != len(set(todos)):
            errores.append(f"{cod}: la malla repite cursos entre semestres.")
        if c.get("creditos_totales") != 30 * sum(len(l) for l in malla.values()):
            errores.append(f"{cod}: creditos_totales no coincide con 30 x ramos de la malla.")
    return imprimir_resultado("programs: estándar de mallas (7 ramos STEM, idioma, labs, 5° año)", errores)


def validar_prerrequisitos_inscripciones(inscripciones, ofertas, cursos):
    """Si un alumno cursó el prerrequisito de un curso, lo aprobó en un período anterior."""
    por_alumno = defaultdict(lambda: defaultdict(list))
    for i in inscripciones:
        o = ofertas.get(i["id_oferta"])
        if o:
            por_alumno[i["rut_alumno"]][o["codigo_curso"]].append((o["anio"] * 10 + o["semestre"], i["estado"]))
    errores = []
    for rut, tomados in por_alumno.items():
        for cod, regs in tomados.items():
            for p in cursos.get(cod, {}).get("pre_requisito") or []:
                if p not in tomados:
                    continue
                for periodo, _ in regs:
                    if not any(e == "Aprobado" and t < periodo for t, e in tomados[p]):
                        errores.append(f"{rut}: cursó {cod} sin tener aprobado {p} en un período anterior.")
                        break
    return imprimir_resultado("enrollments: prerrequisitos aprobados antes de cursar", errores,
                              "Solo se exige si el alumno cursó el prerrequisito.")


def validar_idiomas(alumnos, inscripciones, ofertas):
    """Los cursos de idioma de cada alumno siguen la opción A (un idioma) o B (dos de 3 niveles)."""
    por_alumno = defaultdict(list)
    for i in inscripciones:
        o = ofertas.get(i["id_oferta"])
        if o and o["codigo_curso"][:3] in C.DEPARTAMENTOS_IDIOMA:
            por_alumno[i["rut_alumno"]].append((o["anio"], o["semestre"], o["codigo_curso"]))
    carrera = {a["rut"]: a["datos_academicos"]["codigo_carrera"] for a in alumnos}
    errores = []
    for rut, lista in por_alumno.items():
        secuencia = [(c[:3], int(c[3:]) - 100) for _, _, c in sorted(lista)]
        base = secuencia[0][0]
        for k, (dep, nivel) in enumerate(secuencia):
            opcion_a = dep == base and nivel == k
            opcion_b = (k < 3 and dep == base and nivel == k) or (k >= 3 and dep != base and nivel == k - 3)
            if not (opcion_a or opcion_b):
                errores.append(f"{rut}: el idioma número {k + 1} ({dep}{100 + nivel}) rompe la secuencia.")
                break
        if len(secuencia) > 3:
            segundo = {d for d, _ in secuencia[3:]}
            if len(segundo) != 1:
                errores.append(f"{rut}: cambia de idioma más de una vez.")
        if carrera.get(rut) == "PIN" and any(d == "ENG" for d, _ in secuencia):
            errores.append(f"{rut}: los alumnos de PIN no pueden elegir inglés como idioma.")
    return imprimir_resultado("enrollments: idioma (un idioma en 6 niveles o dos de 3 niveles)", errores)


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
    docentes = list(db.teachers.find({}, {"_id": 0}))
    problemas += ruts_unicos(docentes, "teachers")
    etiqueta = lambda d: f"'{d.get('datos_personales', {}).get('nombre')}' (RUT {d.get('rut')})"

    problemas += imprimir_resultado(
        "teachers: RUT distinto al de cualquier alumno",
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
    problemas += imprimir_resultado("teachers: catálogos, tipos y estructura", errores)

    problemas += imprimir_resultado(
        "teachers: claves en snake_case", sorted({m for d in docentes for m in claves_invalidas(d)}))

    ruts_docentes = {d["rut"] for d in docentes}
    problemas += imprimir_resultado(
        "teachers: sin ofertas con docente inexistente",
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
        "offerings: ID, referencias, catálogos y esquema con ponderaciones que suman 1", errores)
    return problemas


def validar_inscripciones(inscripciones, ofertas, alumnos, cat):
    problemas = 0
    ruts_alumnos = {a["rut"] for a in alumnos}
    ingreso = {a["rut"]: a.get("datos_academicos", {}).get("anio_ingreso") for a in alumnos}

    conteo = defaultdict(int)
    for i in inscripciones:
        conteo[(i["rut_alumno"], i["id_oferta"])] += 1
    problemas += imprimir_resultado(
        "enrollments: sin duplicados alumno + oferta",
        [f"{r} en {o}: {n} veces." for (r, o), n in conteo.items() if n > 1])

    por_curso = defaultdict(list)
    for i in inscripciones:
        oferta = ofertas.get(i["id_oferta"])
        if oferta:
            por_curso[(i["rut_alumno"], oferta["codigo_curso"], oferta["anio"], oferta["semestre"])].append(
                oferta["seccion"])
    problemas += imprimir_resultado(
        "enrollments: un alumno no cursa el mismo curso en dos secciones del mismo período",
        [f"{r} tiene {c} en {a}-{s} en las secciones {sorted(sec)}."
         for (r, c, a, s), sec in por_curso.items() if len(sec) > 1],
        "Un curso se puede repetir en otro período (por reprobación), no en el mismo.")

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
        "enrollments: referencias, notas, promedio y estado coherentes", errores)
    return problemas


# ============================================================
# 5. funcionarios
# ============================================================

def validar_funcionarios(db, cat, ruts_personas, facultades):
    if "staff" not in db.list_collection_names():
        return 0
    problemas = 0
    funcionarios = list(db.staff.find({}, {"_id": 0}))
    problemas += ruts_unicos(funcionarios, "staff")
    etiqueta = lambda f: f"'{f.get('datos_personales', {}).get('nombre')}' (RUT {f.get('rut')})"
    problemas += imprimir_resultado(
        "staff: RUT distinto de alumnos/docentes",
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
    problemas += imprimir_resultado("staff: catálogos, tipos y datos laborales", errores)
    problemas += imprimir_resultado(
        "staff: claves en snake_case", sorted({m for f in funcionarios for m in claves_invalidas(f)}))
    return problemas


# ============================================================
# Ejecución principal
# ============================================================

def main():
    C.configurar_salida()
    ap = argparse.ArgumentParser(description="Valida la consistencia de la base de datos.")
    C.agregar_args_db(ap)
    args = ap.parse_args()

    db = C.conectar(args.db, args.uri)
    cat = C.cargar_catalogos()
    print("=" * 60)
    print(f" VALIDACIONES DE CONSISTENCIA - {args.db}")
    print("=" * 60)

    vacias = [c for c in C.COLECCIONES if db[c].estimated_document_count() == 0]
    if vacias:
        imprimir_resultado(
            "colecciones con datos", [f"{c}: vacía o inexistente." for c in vacias],
            f'Carga los datos con: py "script/CargarDatos.py" --db {args.db}')
        sys.exit(1)

    departamentos = {d["codigo_departamento"]: d for d in db.departments.find({}, {"_id": 0})}
    carreras = {c["codigo_carrera"]: c for c in db.programs.find({}, {"_id": 0})}
    ofertas = {o["id_oferta"]: o for o in db.offerings.find({}, {"_id": 0})}
    inscripciones = list(db.enrollments.find({}, {"_id": 0}))
    alumnos = list(db.students.find({}, {"_id": 0}))

    p0 = validar_entidades(departamentos, carreras)
    cursos, p1 = validar_courses(db, departamentos)
    p0 += validar_malla(carreras, cursos)
    p0 += validar_estandar_malla(carreras, cursos, departamentos)
    creditos = {k: v.get("creditos", 0) for k, v in cursos.items()}
    ruts_alumnos, p2 = validar_students(db, cat, carreras, inscripciones, ofertas, creditos)
    ruts_docentes, p3 = validar_docentes(db, cat, ruts_alumnos, departamentos, ofertas)
    p4 = validar_ofertas(ofertas, cursos, cat)
    p5 = validar_inscripciones(inscripciones, ofertas, alumnos, cat)
    p5 += validar_prerrequisitos_inscripciones(inscripciones, ofertas, cursos)
    p5 += validar_idiomas(alumnos, inscripciones, ofertas)
    p6 = validar_funcionarios(db, cat, ruts_alumnos | ruts_docentes,
                              {d["facultad"] for d in departamentos.values()})

    total = p0 + p1 + p2 + p3 + p4 + p5 + p6
    print("\n" + "=" * 60)
    print(f" FIN DE VALIDACIONES - {total} problema(s) en total")
    print("=" * 60)
    sys.exit(1 if total else 0)


if __name__ == "__main__":
    main()
