"""
Recalcula el promedio ponderado de cada curso de cada alumno y lo guarda en `students.cursos[]`.
También recalcula el `pga` del alumno: promedio de los promedios de curso ponderado por créditos,
solo sobre cursos completados (Aprobado o Reprobado).

Usa el esquema de evaluación que el docente definió para esa oferta (curso + año + semestre),
cuyas ponderaciones suman 1. También actualiza el `estado` del curso, que se deriva del promedio:
Cursando si faltan notas, Aprobado si el promedio es >= 4.0 y Reprobado si no.

Uso:
  py "script/RecalcularPromedios.py"                     # simulación: muestra qué cambiaría
  py "script/RecalcularPromedios.py" --aplicar           # actualiza Alumnos.js
  py "script/RecalcularPromedios.py" --aplicar --cargar  # además actualiza MongoDB

Es idempotente: si las notas no cambiaron, no cambia nada. Úsalo después de editar notas.
"""

import argparse
import sys
from collections import defaultdict

import Comun as C


def construir_ofertas(docentes):
    """Mapa (codigo, anio, semestre) -> [(secciones, esquema)] a partir de los docentes."""
    ofertas = defaultdict(list)
    for d in docentes:
        for c in d["cursos"]:
            ofertas[(c["codigo_curso"], c["anio"], c["semestre"])].append(
                (c.get("secciones") or [], c.get("evaluacion")))
    return ofertas


def esquema_de(ofertas, curso):
    clave = (curso["codigo_curso"], curso["anio"], curso["semestre"])
    return next((es for secciones, es in ofertas.get(clave, [])
                 if curso["seccion"] in secciones), None)


def recalcular(alumnos, ofertas, creditos=None):
    """Actualiza promedio y estado en cada curso, y el PGA del alumno.

    Devuelve la lista de cambios realizados. `creditos` es el mapa {codigo: creditos}
    necesario para el PGA (ponderado por créditos de los cursos completados).
    """
    cambios = []
    for a in alumnos:
        nombre = a["datos_personales"]["nombre"]
        for c in a["cursos"]:
            esquema = esquema_de(ofertas, c)
            if esquema is None:
                continue
            promedio, completo = C.promedio_ponderado(c.get("notas"), esquema)
            estado = C.estado_desde_notas(promedio, completo)
            if promedio != c.get("promedio") or estado != c.get("estado"):
                cambios.append({
                    "alumno": nombre,
                    "rut": a["rut"],
                    "codigo_curso": c["codigo_curso"],
                    "promedio_antes": c.get("promedio"),
                    "promedio_despues": promedio,
                    "estado_antes": c.get("estado"),
                    "estado_despues": estado,
                })
                c["promedio"], c["estado"] = promedio, estado
        if creditos is not None:
            pga = C.calcular_pga(a["cursos"], creditos)
            if pga != a["datos_academicos"].get("pga"):
                cambios.append({
                    "alumno": nombre, "rut": a["rut"], "codigo_curso": "PGA",
                    "promedio_antes": a["datos_academicos"].get("pga"),
                    "promedio_despues": pga,
                    "estado_antes": "-", "estado_despues": "-",
                })
                a["datos_academicos"]["pga"] = pga
    return cambios


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true", help="Escribe los cambios en Alumnos.js.")
    ap.add_argument("--cargar", action="store_true", help="Además actualiza MongoDB (requiere --aplicar).")
    ap.add_argument("--db", default="university", help="Base a actualizar si usas --cargar.")
    ap.add_argument("--detalle", action="store_true", help="Muestra cada cambio, no solo el resumen.")
    args = ap.parse_args()

    alumnos, pre, post = C.leer_js(C.DIR_JS / "Alumnos.js")
    docentes = C.leer_js(C.DIR_JS / "Docentes.js")[0]
    creditos = {c["codigo_curso"]: c["creditos"] for c in C.leer_js(C.DIR_JS / "Cursos.js")[0]}
    ofertas = construir_ofertas(docentes)
    cambios = recalcular(alumnos, ofertas, creditos)

    cursos = sum(len(a["cursos"]) for a in alumnos)
    print(f"{len(alumnos)} alumnos, {cursos} cursos revisados, {len(cambios)} cambios.")
    for c in cambios[:20 if not args.detalle else len(cambios)]:
        print(f"  {c['alumno']} {c['codigo_curso']}: promedio {c['promedio_antes']} -> {c['promedio_despues']}, "
              f"estado {c['estado_antes']} -> {c['estado_despues']}")
    if len(cambios) > 20 and not args.detalle:
        print(f"  ... y {len(cambios) - 20} más (usa --detalle).")

    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar para guardar.")
        return
    if not cambios:
        print("\nNo había nada que actualizar.")
        return

    C.escribir_js(C.DIR_JS / "Alumnos.js", alumnos, pre, post, lambda d: d["datos_personales"]["nombre"])
    print("\nAlumnos.js actualizado.")

    if args.cargar:
        from pymongo import MongoClient
        from CargarDatos import a_bson
        db = MongoClient("mongodb://localhost:27017", serverSelectionTimeoutMS=5000)[args.db]
        ruts = {c["rut"] for c in cambios}
        for a in alumnos:
            if a["rut"] in ruts:
                db.students.update_one({"rut": a["rut"]}, {"$set": {
                    "cursos": a_bson(a["cursos"]),
                    "datos_academicos.pga": a["datos_academicos"]["pga"],
                }})
        print(f"{args.db}.students: {len(ruts)} alumnos actualizados.")


if __name__ == "__main__":
    main()
