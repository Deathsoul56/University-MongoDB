"""
Agrega el sistema de calificaciones al modelo (ver Documentacion/ESTANDARES.md):

  - `docentes.cursos[].evaluacion`: esquema de evaluación con ponderaciones que suman 1,
    definido por el docente para cada oferta (codigo + anio + semestre), transversal a sus alumnos.
  - `students.cursos[].notas` y `.promedio`: solo las notas del alumno; el promedio es ponderado
    y el estado (Aprobado/Reprobado/Cursando) se deriva de él.

Como los alumnos ya tenían cursos, primero asigna un docente a cada oferta que los alumnos
efectivamente cursaron (repartiendo por departamento y creando docentes cuando falta alguno).

Uso:
  py "script/AgregarCalificaciones.py" [--seed 7]            # simulación
  py "script/AgregarCalificaciones.py" --aplicar [--seed 7]  # reescribe Alumnos.js y Docentes.js
"""

import argparse
import random
import re
import sys
from collections import defaultdict

import Comun as C
from NuevoAlumno import slug


def nuevo_docente(nombre, prefijo, rut, departamentos, rnd):
    nombre_departamento = departamentos[prefijo]["nombre"]
    return {
        "rut": rut,
        "datos_personales": {
            "nombre": nombre,
            "fecha_nacimiento": C.ISODate(f"{rnd.randint(1950, 1985)}-01-15"),
            "correo": f"{slug(nombre)}@universidad.cl",
            "telefono": f"9{rnd.randint(10000000, 99999999)}",
            "direccion": f"Departamento de {nombre_departamento}",
        },
        "datos_academicos": {
            "anio_contratacion": rnd.randint(2008, 2020),
            "departamento": prefijo,
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": f"Doctor en {nombre_departamento}",
            "areas_de_especializacion": [nombre_departamento],
            "categoria": "Profesor Asociado",
        },
        "cursos": [],
        "horarios": [],
    }


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true")
    ap.add_argument("--seed", type=int, default=7)
    args = ap.parse_args()
    rnd = random.Random(args.seed)

    alumnos, pre_a, post_a = C.leer_js(C.DIR_JS / "Alumnos.js")
    docentes, pre_d, post_d = C.leer_js(C.DIR_JS / "Docentes.js")
    funcionarios = C.leer_js(C.DIR_JS / "Funcionarios.js")[0]
    departamentos = {d["codigo_departamento"]: d for d in C.leer_js(C.DIR_JS / "Departamentos.js")[0]}
    creditos = {c["codigo_curso"]: c["creditos"] for c in C.leer_js(C.DIR_JS / "Cursos.js")[0]}

    # 1. Ofertas que los alumnos efectivamente cursaron, con sus secciones.
    ofertas = defaultdict(set)
    for a in alumnos:
        for c in a["cursos"]:
            ofertas[(c["codigo_curso"], c["anio"], c["semestre"])].add(c["seccion"])

    # 2. Docentes por departamento y ofertas ya asignadas.
    por_departamento = defaultdict(list)
    for d in docentes:
        por_departamento[d["datos_academicos"]["departamento"]].append(d)
    asignadas = defaultdict(int)
    cubiertas = {}
    for d in docentes:
        for c in d["cursos"]:
            cubiertas.setdefault((c["codigo_curso"], c["anio"], c["semestre"]), []).append((d, c))
            asignadas[d["rut"]] += 1

    ruts_usados = ({a["rut"] for a in alumnos} | {d["rut"] for d in docentes}
                   | {f["rut"] for f in funcionarios})
    pool_ruts = [f["rut"].strip() for f in C.leer_csv(C.RAIZ / "rut.csv")]
    libres = [r for r in dict.fromkeys(pool_ruts) if r not in ruts_usados and C.rut_valido(r)]
    pool_nombres = C.leer_csv(C.DIR_CATALOGOS / "nombres_docentes.csv")
    usados_nombres = {d["datos_personales"]["nombre"] for d in docentes}
    por_prefijo = defaultdict(list)
    for n in pool_nombres:
        if n["nombre"] not in usados_nombres:
            por_prefijo[n["prefijo"]].append(n["nombre"])
    nuevos_docentes = 0

    for (codigo, anio, semestre), secciones in sorted(ofertas.items()):
        prefijo = re.match(r"[A-Za-z]+", codigo).group()
        if (codigo, anio, semestre) in cubiertas:
            # Amplía las secciones para cubrir a todos los alumnos de la oferta.
            for d, c in cubiertas[(codigo, anio, semestre)]:
                actuales = set(c.get("secciones") or [])
                c["secciones"] = sorted(actuales | secciones)
            continue
        candidatos = por_departamento.get(prefijo, [])
        if not candidatos:
            if not por_prefijo.get(prefijo):
                sys.exit(f"No quedan docentes del pool para el departamento {prefijo}")
            if not libres:
                sys.exit("No quedan RUTs libres en rut.csv")
            nombre = por_prefijo[prefijo].pop(0)
            d = nuevo_docente(nombre, prefijo, libres.pop(0), departamentos, rnd)
            docentes.append(d)
            por_departamento[prefijo].append(d)
            nuevos_docentes += 1
            candidatos = por_departamento[prefijo]
        d = min(candidatos, key=lambda x: asignadas[x["rut"]])
        curso = {"codigo_curso": codigo, "anio": anio, "semestre": semestre,
                 "secciones": sorted(secciones), "modalidad": rnd.choice(C.catalogo("modalidades"))}
        d["cursos"].append(curso)
        cubiertas.setdefault((codigo, anio, semestre), []).append((d, curso))
        asignadas[d["rut"]] += 1

    # 3. Esquema de evaluación por oferta (ponderaciones que suman 1).
    for d in docentes:
        for c in d["cursos"]:
            c["evaluacion"] = rnd.choice(C.ESQUEMAS)
            C.validar_esquema(c["evaluacion"])

    # 4. Notas y promedio por alumno.
    esquema_por_oferta = {}
    for clave, lista in cubiertas.items():
        for d, c in lista:
            esquema_por_oferta.setdefault(clave, []).append((c.get("secciones") or [], c["evaluacion"]))
    sin_esquema = 0
    for a in alumnos:
        for c in a["cursos"]:
            clave = (c["codigo_curso"], c["anio"], c["semestre"])
            opciones = esquema_por_oferta.get(clave, [])
            esquema = next((es for secciones, es in opciones if c["seccion"] in secciones), None)
            if esquema is None:
                sin_esquema += 1
                continue
            c["notas"] = C.generar_notas(esquema, c["estado"], rnd)
            promedio, completo = C.promedio_ponderado(c["notas"], esquema)
            c["promedio"] = promedio
            nuevo_estado = C.estado_desde_notas(promedio, completo)
            if nuevo_estado != c["estado"]:
                print(f"AVISO {a['datos_personales']['nombre']} {c['codigo_curso']}: "
                      f"estado {c['estado']} -> {nuevo_estado}")
                c["estado"] = nuevo_estado
        # creditos_aprobados sigue siendo derivado
        a["datos_academicos"]["creditos_aprobados"] = sum(
            creditos[c["codigo_curso"]] for c in a["cursos"] if c["estado"] == "Aprobado")

    print(f"Ofertas cubiertas: {len(cubiertas)} | Docentes nuevos creados: {nuevos_docentes} "
          f"(total {len(docentes)})")
    print(f"Inscripciones sin esquema: {sin_esquema}")
    cargas = sorted((len(d["cursos"]) for d in docentes), reverse=True)
    print(f"Carga por docente: max {cargas[0]}, min {cargas[-1]}, "
          f"promedio {sum(cargas)/len(cargas):.1f}")

    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar.")
        return
    C.escribir_js(C.DIR_JS / "Alumnos.js", alumnos, pre_a, post_a, lambda d: d["datos_personales"]["nombre"])
    C.escribir_js(C.DIR_JS / "Docentes.js", docentes, pre_d, post_d, lambda d: d["datos_personales"]["nombre"])
    print("\nAlumnos.js y Docentes.js actualizados.")


if __name__ == "__main__":
    main()
