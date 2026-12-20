"""
Crea las colecciones `ofertas` e `inscripciones`, separando los cursos de alumnos y docentes.

Modelo resultante:
  - `ofertas`: una por sección de cada curso dictado. Su ID es
    `codigo_curso + "-" + anio + "-" + semestre + "-" + seccion` (ej. "MAT103-2022-1-3").
    Lleva el docente, la modalidad, el esquema de evaluación y los horarios.
  - `inscripciones`: una por alumno y oferta: {rut_alumno, id_oferta, notas, promedio, estado}.
    El join alumno <-> oferta <-> docente es directo por `id_oferta`.
  - `students` y `docentes` quedan solo con el perfil (sin cursos ni horarios embebidos).

Uso:
  py "script/CrearOfertasInscripciones.py"            # simulación
  py "script/CrearOfertasInscripciones.py" --aplicar  # escribe los .js
"""

import argparse
import sys
from collections import defaultdict

import Comun as C


def id_oferta(codigo_curso, anio, semestre, seccion):
    return f"{codigo_curso}-{anio}-{semestre}-{seccion}"


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true")
    args = ap.parse_args()

    alumnos, pre_a, post_a = C.leer_js(C.DIR_JS / "Alumnos.js")
    docentes, pre_d, post_d = C.leer_js(C.DIR_JS / "Docentes.js")

    ofertas = {}
    for d in docentes:
        rut = d["rut"]
        horarios_por_curso = defaultdict(list)
        for h in d.get("horarios") or []:
            clave = (h["codigo_curso"], h["anio"], h["semestre"], h["seccion"])
            horarios_por_curso[clave].append({"dia": h["dia"], "bloque_horario": h["bloque_horario"]})
        for c in d["cursos"]:
            for seccion in c.get("secciones") or []:
                oid = id_oferta(c["codigo_curso"], c["anio"], c["semestre"], seccion)
                if oid not in ofertas:
                    ofertas[oid] = {
                        "id_oferta": oid,
                        "codigo_curso": c["codigo_curso"],
                        "anio": c["anio"],
                        "semestre": c["semestre"],
                        "seccion": seccion,
                        "rut_docentes": [],
                        "modalidad": c.get("modalidad"),
                        "evaluacion": c.get("evaluacion"),
                        "horarios": horarios_por_curso.get(
                            (c["codigo_curso"], c["anio"], c["semestre"], seccion), []),
                    }
                if rut not in ofertas[oid]["rut_docentes"]:
                    ofertas[oid]["rut_docentes"].append(rut)

    inscripciones = []
    sin_oferta = 0
    for a in alumnos:
        for c in a["cursos"]:
            oid = id_oferta(c["codigo_curso"], c["anio"], c["semestre"], c["seccion"])
            if oid not in ofertas:
                sin_oferta += 1
                print(f"  AVISO sin oferta: {a['datos_personales']['nombre']} {oid}")
            inscripciones.append({
                "rut_alumno": a["rut"],
                "id_oferta": oid,
                "notas": c.get("notas"),
                "promedio": c.get("promedio"),
                "estado": c.get("estado"),
            })
        del a["cursos"]
    for d in docentes:
        del d["cursos"]
        d.pop("horarios", None)

    print(f"Ofertas: {len(ofertas)} | Inscripciones: {len(inscripciones)} | Sin oferta: {sin_oferta}")
    print(f"Alumnos sin cursos embebidos: {len(alumnos)} | Docentes sin cursos: {len(docentes)}")
    con_equipo = sum(1 for o in ofertas.values() if len(o["rut_docentes"]) > 1)
    print(f"Ofertas con más de un docente: {con_equipo}")

    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar.")
        return
    if sin_oferta:
        sys.exit("Hay inscripciones sin oferta; revisa antes de aplicar.")

    pre = "show dbs\n\nuse university\n\nshow collections\n\ndb.{col}.insertMany("
    post = ")\n"
    C.escribir_js(C.DIR_JS / "Ofertas.js", list(ofertas.values()), pre.format(col="ofertas"), post,
                  lambda o: o["id_oferta"])
    C.escribir_js(C.DIR_JS / "Inscripciones.js", inscripciones, pre.format(col="inscripciones"), post,
                  lambda i: f"{i['rut_alumno']} - {i['id_oferta']}")
    C.escribir_js(C.DIR_JS / "Alumnos.js", alumnos, pre_a, post_a, lambda d: d["datos_personales"]["nombre"])
    C.escribir_js(C.DIR_JS / "Docentes.js", docentes, pre_d, post_d, lambda d: d["datos_personales"]["nombre"])
    print("\nArchivos escritos: Ofertas.js, Inscripciones.js, Alumnos.js, Docentes.js")


if __name__ == "__main__":
    main()
