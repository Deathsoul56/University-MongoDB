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
CAMPOS_CURSO_ALUMNO = {"codigo_curso", "anio", "semestre", "seccion", "estado", "notas", "promedio"}
CAMPOS_CURSO_DOCENTE = {"codigo_curso", "anio", "semestre", "secciones", "modalidad", "evaluacion"}
CAMPOS_HORARIO = {"dia", "bloque_horario", "codigo_curso", "anio", "semestre", "seccion"}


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
    """Devuelve (prefijo, numero) si el código cumple LETRAS+NÚMEROS, sino None."""
    match = re.fullmatch(r"([A-Za-z]+)([0-9]+)", str(codigo))
    if match:
        return match.group(1), int(match.group(2))
    return None


def claves_invalidas(o, ruta=""):
    """Claves que no cumplen snake_case sin tildes (recursivo)."""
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


# ============================================================
# 1. VALIDACIONES DE courses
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
        [f"Código '{c}' repetido {n} veces." for c, n in conteo.items() if n > 1],
        "Elimina o renombra los cursos con código duplicado.",
    )

    formato_invalido = []
    for c in cursos:
        parsed = parsear_codigo(c.get("codigo_curso"))
        if parsed is None:
            formato_invalido.append(f"Código '{c.get('codigo_curso')}' ({c.get('nombre')}) no cumple LETRAS+NÚMEROS.")
        elif parsed[1] < 100:
            formato_invalido.append(f"Código '{c.get('codigo_curso')}' ({c.get('nombre')}) tiene número menor que 100.")
    problemas += imprimir_resultado(
        "courses: formato de código y número >= 100", formato_invalido,
        "Todos los códigos deben tener el formato LETRAS+NÚMEROS y el número debe ser >= 100.",
    )

    saltos = []
    por_prefijo = defaultdict(list)
    for c in cursos:
        parsed = parsear_codigo(c.get("codigo_curso", ""))
        if parsed:
            por_prefijo[parsed[0]].append(parsed[1])
    for prefijo, nums in por_prefijo.items():
        nums_unicos = sorted(set(nums))
        if len(nums_unicos) < 2:
            continue
        for i in range(nums_unicos[0], nums_unicos[-1] + 1):
            if i not in nums_unicos:
                saltos.append(f"Falta código {prefijo}{i} (prefijo {prefijo}, entre {nums_unicos[0]} y {nums_unicos[-1]}).")
    problemas += imprimir_resultado(
        "courses: sin saltos numéricos por prefijo", saltos,
        "Si existe un rango de números para un prefijo, deben existir todos los códigos intermedios.",
    )

    por_nombre = defaultdict(lambda: {"facultades": set(), "codigos": set()})
    for c in cursos:
        fac = departamentos.get(c.get("departamento"), {}).get("facultad")
        por_nombre[c.get("nombre")]["facultades"].add(fac)
        por_nombre[c.get("nombre")]["codigos"].add(c.get("codigo_curso"))
    problemas += imprimir_resultado(
        "courses: nombres de curso no repetidos entre facultades",
        [f"Curso '{n}' aparece en facultades: {', '.join(sorted(v['facultades']))} "
         f"(códigos: {', '.join(sorted(v['codigos']))})."
         for n, v in por_nombre.items() if len(v["facultades"]) > 1],
        "Un curso con el mismo nombre debe pertenecer a una sola facultad.",
    )

    por_depto = defaultdict(list)
    for c in cursos:
        por_depto[(c.get("departamento"), c.get("nombre"))].append(c.get("codigo_curso"))
    problemas += imprimir_resultado(
        "courses: nombres no repetidos dentro de un departamento",
        [f"'{n}' (departamento {d}) repetido en {', '.join(cs)}." for (d, n), cs in por_depto.items() if len(cs) > 1],
        "Dos códigos distintos no deberían tener el mismo nombre en el mismo departamento.",
    )

    invalidos = []
    for c in cursos:
        nombre = c.get("nombre")
        if not nombre or str(nombre).strip() == "":
            invalidos.append(f"Código '{c.get('codigo_curso')}' tiene nombre vacío.")
        cred = c.get("creditos")
        if not isinstance(cred, (int, float)) or cred <= 0:
            invalidos.append(f"Código '{c.get('codigo_curso')}' ({nombre}) tiene créditos inválidos: {cred}.")
    problemas += imprimir_resultado(
        "courses: nombres y créditos válidos", invalidos,
        "Todo curso debe tener nombre no vacío y créditos numéricos mayores a 0.",
    )

    problemas += imprimir_resultado(
        "courses: claves en snake_case",
        sorted({m for c in cursos for m in claves_invalidas(c)}),
        "Las claves deben ser minúsculas, sin tildes ni espacios (codigo, creditos, ...).",
    )
    problemas += imprimir_resultado(
        "courses: departamento es un código válido de departamentos",
        [f"{c.get('codigo_curso')}: departamento '{c.get('departamento')}' no existe en departamentos."
         for c in cursos if c.get("departamento") not in departamentos],
        "courses solo guarda el código del departamento; el nombre y la facultad salen por $lookup.",
    )
    return {c["codigo_curso"]: c for c in cursos if "codigo_curso" in c}, problemas


# ============================================================
# 2. VALIDACIONES DE students
# ============================================================

def validar_students(db, cursos, cat, carreras, ofertas):
    problemas = 0
    alumnos = list(db.students.find({}, {"_id": 0}))
    etiqueta = lambda a: f"'{a.get('datos_personales', {}).get('nombre')}' (RUT {a.get('rut')})"

    conteo = defaultdict(list)
    for a in alumnos:
        conteo[a.get("rut")].append(a.get("datos_personales", {}).get("nombre"))
    problemas += imprimir_resultado(
        "students: RUTs únicos",
        [f"RUT '{r}' repetido {len(n)} veces ({', '.join(x for x in n if x)})." for r, n in conteo.items() if len(n) > 1],
        "Cada estudiante debe tener un RUT único.",
    )

    problemas += imprimir_resultado(
        "students: RUT con formato y dígito verificador válidos",
        [f"{etiqueta(a)} tiene un RUT inválido." for a in alumnos if not C.rut_valido(a.get("rut"))],
        "Formato 12345678-K, sin puntos. Corrige con Comun.corregir_rut.",
    )

    errores = []
    for a in alumnos:
        for c in a.get("cursos") or []:
            if c.get("codigo_curso") not in cursos:
                errores.append(f"{etiqueta(a)} tiene curso inexistente: {c.get('codigo_curso')}.")
    problemas += imprimir_resultado(
        "students: cursos inscritos existen en courses", errores,
        "Todo curso en students.cursos.codigo debe existir en courses.codigo.",
    )

    errores = []
    for a in alumnos:
        for c in a.get("cursos") or []:
            extra = set(c) - CAMPOS_CURSO_ALUMNO
            if extra:
                errores.append(f"{etiqueta(a)} curso {c.get('codigo_curso')}: campos no permitidos {sorted(extra)}.")
    problemas += imprimir_resultado(
        "students: cursos sin datos duplicados de courses", errores,
        "Solo se guardan codigo, anio, semestre, seccion y estado. El nombre y los créditos salen de courses.",
    )

    errores = []
    for a in alumnos:
        for c in a.get("cursos") or []:
            if fuera_de_catalogo(c.get("estado"), cat["estados_curso"], nulo_ok=False):
                errores.append(f"{etiqueta(a)} tiene estado '{c.get('estado')}' en curso {c.get('codigo_curso')}.")
    problemas += imprimir_resultado(
        "students: estados de cursos válidos", errores,
        f"Estados permitidos: {', '.join(cat['estados_curso'])}.",
    )

    errores = []
    for a in alumnos:
        vistos = defaultdict(int)
        for c in a.get("cursos") or []:
            vistos[(c.get("codigo_curso"), c.get("anio"), c.get("semestre"))] += 1
        for (codigo, anio, sem), n in vistos.items():
            if n > 1:
                errores.append(f"{etiqueta(a)} tiene {n} veces el curso {codigo} en {anio}-{sem}.")
    problemas += imprimir_resultado(
        "students: sin cursos duplicados en mismo año/semestre", errores,
        "Un estudiante no debería tener el mismo curso repetido en el mismo año y semestre.",
    )

    errores = []
    for a in alumnos:
        ingreso = a.get("datos_academicos", {}).get("anio_ingreso")
        for c in a.get("cursos") or []:
            if ingreso and c.get("anio") and c["anio"] < ingreso:
                errores.append(f"{etiqueta(a)} cursó {c['codigo_curso']} en {c['anio']}, antes de su ingreso ({ingreso}).")
    problemas += imprimir_resultado("students: cursos no anteriores al año de ingreso", errores)

    errores = []
    for a in alumnos:
        da = a.get("datos_academicos", {})
        aprobados = sum(cursos[c["codigo_curso"]]["creditos"] for c in a.get("cursos") or []
                        if c.get("estado") == "Aprobado" and c.get("codigo_curso") in cursos)
        if da.get("creditos_aprobados") != aprobados:
            errores.append(f"{etiqueta(a)}: creditos_aprobados={da.get('creditos_aprobados')}, "
                           f"suma de cursos aprobados={aprobados}.")
    problemas += imprimir_resultado(
        "students: creditos_aprobados coincide con los cursos aprobados", errores,
        "Es un campo derivado: debe ser la suma de créditos de los cursos Aprobados.",
    )

    creditos = {k: v.get("creditos", 0) for k, v in cursos.items()}
    errores = []
    for a in alumnos:
        pga = C.calcular_pga(a.get("cursos"), creditos)
        if pga != a.get("datos_academicos", {}).get("pga"):
            errores.append(f"{etiqueta(a)}: pga guardado {a.get('datos_academicos', {}).get('pga')} "
                           f"!= calculado {pga}.")
    problemas += imprimir_resultado(
        "students: pga es el promedio ponderado por créditos", errores,
        "El pga se calcula sobre cursos completados, ponderado por sus créditos.",
    )

    errores = []
    for a in alumnos:
        p, da = a.get("datos_personales", {}), a.get("datos_academicos", {})
        ex, fi = a.get("datos_extracurriculares", {}), a.get("financiamiento", {})
        if fuera_de_catalogo(p.get("genero"), cat["generos"], nulo_ok=False):
            errores.append(f"{etiqueta(a)}: genero '{p.get('genero')}' fuera de catálogo.")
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
            errores.append(f"{etiqueta(a)}: codigo_carrera '{da.get('codigo_carrera')}' no existe en carreras.")
        if "carrera" in da:
            errores.append(f"{etiqueta(a)}: tiene el campo 'carrera' duplicado; el nombre sale de la colección carreras.")
        if fi.get("porcentaje_beca") is not None and fi.get("porcentaje_pago_directo") is not None:
            if abs(fi["porcentaje_beca"] + fi["porcentaje_pago_directo"] - 1) > 1e-9:
                errores.append(f"{etiqueta(a)}: porcentaje_beca + porcentaje_pago_directo no suma 1.")
    problemas += imprimir_resultado(
        "students: valores dentro de los catálogos (Catalogos/*.csv)", errores,
        "Agrega el valor al catálogo si es legítimo, o corrige el dato.",
    )

    errores = []
    for a in alumnos:
        p, da = a.get("datos_personales", {}), a.get("datos_academicos", {})
        if not isinstance(p.get("telefono"), str) or not TELEFONO.fullmatch(p["telefono"]):
            errores.append(f"{etiqueta(a)}: telefono {p.get('telefono')!r} no es un string '9XXXXXXXX'.")
        pga = da.get("pga")
        if pga is not None and not (isinstance(pga, (int, float)) and 1.0 <= pga <= 7.0):
            errores.append(f"{etiqueta(a)}: pga {pga!r} fuera de rango 1.0-7.0.")
    problemas += imprimir_resultado("students: tipos y rangos (telefono, pga)", errores)

    problemas += imprimir_resultado(
        "students: claves en snake_case",
        sorted({m for a in alumnos for m in claves_invalidas(a)}),
        "Las claves deben ser minúsculas, sin tildes ni espacios (anio_ingreso, pga, ...).",
    )
    problemas += imprimir_resultado(
        "students: notas, promedio ponderado y estado coherentes",
        errores_notas(alumnos, ofertas),
        "El promedio se calcula con las ponderaciones del docente (que suman 1) y el estado se deriva de él.",
    )
    return {a["rut"] for a in alumnos if "rut" in a}, problemas


def errores_notas(alumnos, ofertas):
    errores = []
    for a in alumnos:
        etiqueta = f"'{a.get('datos_personales', {}).get('nombre')}' (RUT {a.get('rut')})"
        for c in a.get("cursos") or []:
            clave = (c.get("codigo_curso"), c.get("anio"), c.get("semestre"))
            esquema = next((es for secciones, es in ofertas.get(clave, []) if c.get("seccion") in secciones), None)
            if esquema is None:
                if c.get("notas") is not None:
                    errores.append(f"{etiqueta} {c.get('codigo_curso')}: tiene notas pero ningún docente "
                                   f"define el esquema de esa oferta y sección.")
                continue
            notas = c.get("notas")
            if notas is None:
                errores.append(f"{etiqueta} {c.get('codigo_curso')}: no tiene notas pese a tener esquema.")
                continue
            nombres = [n.get("evaluacion") for n in notas]
            validas = {e["nombre"] for e in esquema}
            if set(nombres) != validas:
                errores.append(f"{etiqueta} {c.get('codigo_curso')}: evaluaciones {nombres} no calzan con el esquema.")
            if len(set(nombres)) != len(nombres):
                errores.append(f"{etiqueta} {c.get('codigo_curso')}: evaluaciones repetidas.")
            for n in notas:
                nota = n.get("nota")
                if nota is not None and not (isinstance(nota, (int, float)) and 1.0 <= nota <= 7.0):
                    errores.append(f"{etiqueta} {c.get('codigo_curso')}: nota {nota!r} fuera de 1.0-7.0.")
            promedio, completo = C.promedio_ponderado(notas, esquema)
            if promedio != c.get("promedio"):
                errores.append(f"{etiqueta} {c.get('codigo_curso')}: promedio guardado {c.get('promedio')} "
                               f"!= calculado {promedio}.")
            estado = C.estado_desde_notas(promedio, completo)
            if estado != c.get("estado"):
                errores.append(f"{etiqueta} {c.get('codigo_curso')}: estado '{c.get('estado')}' "
                               f"no corresponde a sus notas ({estado}).")
    return errores


# ============================================================
# 3. VALIDACIONES DE docentes
# ============================================================

def validar_docentes(db, cursos, cat, ruts_alumnos, departamentos):
    problemas = 0
    docentes = list(db.docentes.find({}, {"_id": 0}))
    etiqueta = lambda d: f"'{d.get('datos_personales', {}).get('nombre')}' (RUT {d.get('rut')})"

    conteo = defaultdict(list)
    for d in docentes:
        conteo[d.get("rut")].append(d.get("datos_personales", {}).get("nombre"))
    problemas += imprimir_resultado(
        "docentes: RUTs únicos",
        [f"RUT '{r}' repetido {len(n)} veces ({', '.join(x for x in n if x)})." for r, n in conteo.items() if len(n) > 1],
        "Cada docente debe tener un RUT único.",
    )
    problemas += imprimir_resultado(
        "docentes: RUT distinto al de cualquier alumno",
        [f"{etiqueta(d)} comparte RUT con un alumno." for d in docentes if d.get("rut") in ruts_alumnos],
        "Una persona no puede tener el mismo RUT como alumno y como docente.",
    )
    problemas += imprimir_resultado(
        "docentes: RUT con formato y dígito verificador válidos",
        [f"{etiqueta(d)} tiene un RUT inválido." for d in docentes if not C.rut_valido(d.get("rut"))],
        "Formato 12345678-K, sin puntos.",
    )

    errores = []
    for d in docentes:
        for c in d.get("cursos") or []:
            if c.get("codigo_curso") not in cursos:
                errores.append(f"{etiqueta(d)} dicta curso inexistente: {c.get('codigo_curso')}.")
    problemas += imprimir_resultado(
        "docentes: cursos dictados existen en courses", errores,
        "Todo curso en docentes.cursos.codigo debe existir en courses.codigo.",
    )

    errores = []
    for d in docentes:
        for c in d.get("cursos") or []:
            extra = set(c) - CAMPOS_CURSO_DOCENTE
            if extra:
                errores.append(f"{etiqueta(d)} curso {c.get('codigo_curso')}: campos no permitidos {sorted(extra)}.")
            if c.get("secciones") is not None and not isinstance(c["secciones"], list):
                errores.append(f"{etiqueta(d)} curso {c.get('codigo_curso')}: secciones debe ser lista o null.")
        for h in d.get("horarios") or []:
            extra = set(h) - CAMPOS_HORARIO
            if extra:
                errores.append(f"{etiqueta(d)} horario {h.get('codigo_curso')}: campos no permitidos {sorted(extra)}.")
    problemas += imprimir_resultado(
        "docentes: estructura de cursos y horarios", errores,
        "cursos: codigo, anio, semestre, secciones (lista), modalidad. horarios: ver ESTANDARES.md.",
    )

    errores = []
    for d in docentes:
        dictados = {(c.get("codigo_curso"), c.get("anio"), c.get("semestre")): c.get("secciones") for c in d.get("cursos") or []}
        for h in d.get("horarios") or []:
            clave = (h.get("codigo_curso"), h.get("anio"), h.get("semestre"))
            if clave not in dictados:
                errores.append(f"{etiqueta(d)} tiene horario de {clave[0]} {clave[1]}-{clave[2]} que no dicta.")
            elif dictados[clave] is not None and h.get("seccion") not in dictados[clave]:
                errores.append(f"{etiqueta(d)}: horario de {clave[0]} sección {h.get('seccion')} "
                               f"no está en sus secciones {dictados[clave]}.")
    problemas += imprimir_resultado(
        "docentes: horarios consistentes con cursos dictados", errores,
        "Cada horario debe coincidir con un curso de docentes.cursos (codigo, anio, semestre, seccion).",
    )

    errores = []
    for d in docentes:
        da = d.get("datos_academicos", {})
        if da.get("departamento") not in departamentos:
            errores.append(f"{etiqueta(d)}: departamento '{da.get('departamento')}' no es un código válido.")
        if fuera_de_catalogo(da.get("categoria"), cat["categorias_docente"], nulo_ok=False):
            errores.append(f"{etiqueta(d)}: categoria '{da.get('categoria')}' fuera de catálogo.")
        if fuera_de_catalogo(da.get("dedicacion"), cat["dedicaciones"], nulo_ok=False):
            errores.append(f"{etiqueta(d)}: dedicacion '{da.get('dedicacion')}' fuera de catálogo.")
        for c in d.get("cursos") or []:
            if fuera_de_catalogo(c.get("modalidad"), cat["modalidades"], nulo_ok=False):
                errores.append(f"{etiqueta(d)}: modalidad '{c.get('modalidad')}' fuera de catálogo.")
        for h in d.get("horarios") or []:
            if fuera_de_catalogo(h.get("dia"), cat["dias"], nulo_ok=False):
                errores.append(f"{etiqueta(d)}: dia '{h.get('dia')}' fuera de catálogo.")
        tel = d.get("datos_personales", {}).get("telefono")
        if not isinstance(tel, str) or not TELEFONO.fullmatch(tel):
            errores.append(f"{etiqueta(d)}: telefono {tel!r} no es un string '9XXXXXXXX'.")
    problemas += imprimir_resultado(
        "docentes: departamento, catálogos y teléfono", errores,
        "Agrega el valor al catálogo si es legítimo, o corrige el dato.",
    )

    problemas += imprimir_resultado(
        "docentes: claves en snake_case",
        sorted({m for d in docentes for m in claves_invalidas(d)}),
        "Las claves deben ser minúsculas, sin tildes ni espacios.",
    )

    errores = []
    for d in docentes:
        for c in d.get("cursos") or []:
            try:
                C.validar_esquema(c.get("evaluacion"))
            except ValueError as e:
                errores.append(f"{etiqueta(d)} {c.get('codigo_curso')} {c.get('anio')}-{c.get('semestre')}: {e}")
    problemas += imprimir_resultado(
        "docentes: esquemas de evaluación con ponderaciones que suman 1", errores,
        "Cada curso del docente debe tener evaluacion con nombres únicos y ponderaciones en (0,1] que sumen 1.",
    )
    return {d["rut"] for d in docentes if "rut" in d}, problemas


# ============================================================
# 4. VALIDACIONES DE funcionarios
# ============================================================

def validar_funcionarios(db, cat, ruts_personas, facultades):
    problemas = 0
    if "funcionarios" not in db.list_collection_names():
        return problemas
    funcionarios = list(db.funcionarios.find({}, {"_id": 0}))
    etiqueta = lambda f: f"'{f.get('datos_personales', {}).get('nombre')}' (RUT {f.get('rut')})"

    conteo = defaultdict(int)
    for f in funcionarios:
        conteo[f.get("rut")] += 1
    problemas += imprimir_resultado(
        "funcionarios: RUTs únicos y distintos de alumnos/docentes",
        [f"RUT '{r}' repetido {n} veces." for r, n in conteo.items() if n > 1]
        + [f"{etiqueta(f)} comparte RUT con un alumno o docente." for f in funcionarios if f.get("rut") in ruts_personas],
    )
    problemas += imprimir_resultado(
        "funcionarios: RUT con formato y dígito verificador válidos",
        [f"{etiqueta(f)} tiene un RUT inválido." for f in funcionarios if not C.rut_valido(f.get("rut"))],
    )

    errores = []
    for f in funcionarios:
        dl = f.get("datos_laborales", {})
        if fuera_de_catalogo(dl.get("cargo"), cat["cargos_funcionario"], nulo_ok=False):
            errores.append(f"{etiqueta(f)}: cargo '{dl.get('cargo')}' fuera de catálogo.")
        if fuera_de_catalogo(dl.get("tipo_contrato"), cat["tipos_contrato"], nulo_ok=False):
            errores.append(f"{etiqueta(f)}: tipo_contrato '{dl.get('tipo_contrato')}' fuera de catálogo.")
        if fuera_de_catalogo(dl.get("jornada"), cat["dedicaciones"], nulo_ok=False):
            errores.append(f"{etiqueta(f)}: jornada '{dl.get('jornada')}' fuera de catálogo.")
        if not dl.get("unidad"):
            errores.append(f"{etiqueta(f)}: falta unidad.")
        if dl.get("facultad") not in facultades:
            errores.append(f"{etiqueta(f)}: facultad '{dl.get('facultad')}' no existe en departamentos.")
        if fuera_de_catalogo(f.get("datos_personales", {}).get("genero"), cat["generos"], nulo_ok=False):
            errores.append(f"{etiqueta(f)}: genero fuera de catálogo.")
        for dia in (f.get("horario") or {}).get("dias") or []:
            if dia not in cat["dias"]:
                errores.append(f"{etiqueta(f)}: dia '{dia}' fuera de catálogo.")
        tel = f.get("datos_personales", {}).get("telefono")
        if not isinstance(tel, str) or not TELEFONO.fullmatch(tel):
            errores.append(f"{etiqueta(f)}: telefono {tel!r} no es un string '9XXXXXXXX'.")
        if not isinstance(dl.get("sueldo"), int) or dl.get("sueldo", 0) <= 0:
            errores.append(f"{etiqueta(f)}: sueldo inválido {dl.get('sueldo')!r}.")
    problemas += imprimir_resultado("funcionarios: catálogos, tipos y datos laborales", errores)

    problemas += imprimir_resultado(
        "funcionarios: claves en snake_case",
        sorted({m for f in funcionarios for m in claves_invalidas(f)}),
    )
    return problemas

# ============================================================
# 5. VALIDACIONES DE departamentos y carreras
# ============================================================

def validar_entidades(departamentos, carreras):
    problemas = 0
    problemas += imprimir_resultado(
        "departamentos: nombre y facultad presentes",
        [f"{d['codigo_departamento']}: datos incompletos." for d in departamentos.values()
         if not d.get("nombre") or not d.get("facultad")],
    )
    errores = []
    for c in carreras.values():
        if c.get("codigo_carrera") not in departamentos:
            errores.append(f"{c['codigo_carrera']}: no existe un departamento con ese código.")
        malla = c.get("malla") or []
        if c.get("duracion_semestres") != len(malla):
            errores.append(f"{c['codigo_carrera']}: duracion_semestres={c.get('duracion_semestres')} "
                           f"pero la malla tiene {len(malla)} semestres.")
        for i, s in enumerate(malla, 1):
            if s.get("semestre") != i:
                errores.append(f"{c['codigo_carrera']}: semestres desordenados o incompletos en la posición {i}.")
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
# Ejecución principal
# ============================================================

def cargar_catalogos():
    cat = {n: C.catalogo(n) for n in ("generos", "estados_alumno", "estados_curso", "becas", "fraternidades",
                                      "deportes", "modalidades", "dedicaciones", "categorias_docente", "dias",
                                      "cargos_funcionario", "tipos_contrato")}
    return cat


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description="Valida la consistencia de la base de datos.")
    ap.add_argument("--db", default=DB_NAME, help=f"Base a validar. Por defecto: {DB_NAME}.")
    ap.add_argument("--uri", default=MONGO_URI)
    args = ap.parse_args()

    db = conectar(args.uri, args.db)
    cat = cargar_catalogos()
    print("=" * 60)
    print(f" VALIDACIONES DE CONSISTENCIA - {args.db}")
    print("=" * 60)

    departamentos = {d["codigo_departamento"]: d for d in db.departamentos.find({}, {"_id": 0})}
    carreras = {c["codigo_carrera"]: c for c in db.carreras.find({}, {"_id": 0})}
    ofertas = defaultdict(list)
    for d in db.docentes.find({}, {"cursos": 1, "_id": 0}):
        for c in d.get("cursos") or []:
            ofertas[(c.get("codigo_curso"), c.get("anio"), c.get("semestre"))].append(
                (c.get("secciones") or [], c.get("evaluacion")))
    p0 = validar_entidades(departamentos, carreras)
    cursos, p1 = validar_courses(db, departamentos)
    p0 += validar_malla(carreras, cursos)
    ruts_alumnos, p2 = validar_students(db, cursos, cat, carreras, ofertas)
    ruts_docentes, p3 = validar_docentes(db, cursos, cat, ruts_alumnos, departamentos)
    p4 = validar_funcionarios(db, cat, ruts_alumnos | ruts_docentes,
                              {d["facultad"] for d in departamentos.values()})

    total = p0 + p1 + p2 + p3 + p4
    print("\n" + "=" * 60)
    print(f" FIN DE VALIDACIONES - {total} problema(s) en total")
    print("=" * 60)
    sys.exit(1 if total else 0)


if __name__ == "__main__":
    main()
