"""
Recalcula el promedio ponderado de las inscripciones y los datos derivados de los alumnos.

Para cada inscripción usa el esquema de evaluación de su oferta (`ofertas.evaluacion`, cuyas
ponderaciones suman 1), calcula el promedio y deriva el estado: Cursando si faltan notas,
Aprobado si el promedio es >= 4.0 y Reprobado si no.

También recalcula por alumno:
  - `pga`: promedio de los promedios de curso ponderado por créditos (solo cursos completados).
  - `creditos_aprobados`: suma de créditos de los cursos aprobados.

Uso:
  py "script/RecalcularPromedios.py"                          # simulación, todos los alumnos
  py "script/RecalcularPromedios.py" --rut 16483921-4         # simulación, solo un alumno (incremental)
  py "script/RecalcularPromedios.py" --aplicar [--cargar]     # actualiza .js y opcionalmente MongoDB

Es idempotente e incremental: con --rut solo procesa ese alumno. Úsalo después de editar notas.
"""

import argparse
import sys

import Comun as C


def recalcular(alumnos, inscripciones, ofertas, creditos, rut=None):
    """Actualiza promedio y estado de las inscripciones y los derivados de los alumnos.

    Devuelve la lista de cambios. Si se pasa `rut`, solo procesa ese alumno (incremental).
    """
    cambios = []
    por_alumno = {a["rut"]: a for a in alumnos}
    for i in inscripciones:
        if rut and i["rut_alumno"] != rut:
            continue
        oferta = ofertas.get(i["id_oferta"])
        if oferta is None:
            continue
        promedio, completo = C.promedio_ponderado(i.get("notas"), oferta["evaluacion"])
        estado = C.estado_desde_notas(promedio, completo)
        if promedio != i.get("promedio") or estado != i.get("estado"):
            cambios.append({"rut": i["rut_alumno"], "id_oferta": i["id_oferta"],
                            "promedio_antes": i.get("promedio"), "promedio_despues": promedio,
                            "estado_antes": i.get("estado"), "estado_despues": estado})
            i["promedio"], i["estado"] = promedio, estado

    for a in alumnos:
        if rut and a["rut"] != rut:
            continue
        cursos = [dict(i, codigo_curso=ofertas[i["id_oferta"]]["codigo_curso"])
                  for i in inscripciones if i["rut_alumno"] == a["rut"] and i["id_oferta"] in ofertas]
        pga = C.calcular_pga(cursos, creditos)
        aprobados = sum(creditos[i["codigo_curso"]] for i in cursos if i["estado"] == "Aprobado")
        da = a["datos_academicos"]
        if pga != da.get("pga") or aprobados != da.get("creditos_aprobados"):
            cambios.append({"rut": a["rut"], "id_oferta": "PGA/creditos",
                            "promedio_antes": da.get("pga"), "promedio_despues": pga,
                            "estado_antes": da.get("creditos_aprobados"), "estado_despues": aprobados})
            da["pga"], da["creditos_aprobados"] = pga, aprobados
    return cambios


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--rut", help="Solo recalcula este alumno (incremental).")
    ap.add_argument("--aplicar", action="store_true", help="Escribe los cambios en los .js.")
    ap.add_argument("--cargar", action="store_true", help="Además actualiza MongoDB (requiere --aplicar).")
    ap.add_argument("--db", default="university")
    ap.add_argument("--detalle", action="store_true")
    args = ap.parse_args()

    alumnos, pre_a, post_a = C.leer_js(C.DIR_JS / "Alumnos.js")
    inscripciones, pre_i, post_i = C.leer_js(C.DIR_JS / "Inscripciones.js")
    ofertas = {o["id_oferta"]: o for o in C.leer_js(C.DIR_JS / "Ofertas.js")[0]}
    creditos = {c["codigo_curso"]: c["creditos"] for c in C.leer_js(C.DIR_JS / "Cursos.js")[0]}

    cambios = recalcular(alumnos, inscripciones, ofertas, creditos, rut=args.rut)
    print(f"{len(cambios)} cambios" + (f" para el RUT {args.rut}" if args.rut else
                                       f" en {len(inscripciones)} inscripciones."))
    for c in cambios[:20 if not args.detalle else len(cambios)]:
        print(f"  {c['rut']} {c['id_oferta']}: {c['promedio_antes']} -> {c['promedio_despues']} "
              f"({c['estado_antes']} -> {c['estado_despues']})")
    if len(cambios) > 20 and not args.detalle:
        print(f"  ... y {len(cambios) - 20} más (usa --detalle).")

    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar para guardar.")
        return
    if not cambios:
        print("\nNo había nada que actualizar.")
        return

    C.escribir_js(C.DIR_JS / "Inscripciones.js", inscripciones, pre_i, post_i,
                  lambda i: f"{i['rut_alumno']} - {i['id_oferta']}")
    C.escribir_js(C.DIR_JS / "Alumnos.js", alumnos, pre_a, post_a, lambda d: d["datos_personales"]["nombre"])
    print("\nInscripciones.js y Alumnos.js actualizados.")

    if args.cargar:
        from pymongo import MongoClient
        db = MongoClient("mongodb://localhost:27017", serverSelectionTimeoutMS=5000)[args.db]
        for i in inscripciones:
            if any(c["rut"] == i["rut_alumno"] and c["id_oferta"] == i["id_oferta"] for c in cambios):
                db.inscripciones.update_one(
                    {"rut_alumno": i["rut_alumno"], "id_oferta": i["id_oferta"]},
                    {"$set": {"promedio": i["promedio"], "estado": i["estado"]}})
        for a in alumnos:
            if any(c["rut"] == a["rut"] for c in cambios):
                db.students.update_one({"rut": a["rut"]}, {"$set": {
                    "datos_academicos.pga": a["datos_academicos"]["pga"],
                    "datos_academicos.creditos_aprobados": a["datos_academicos"]["creditos_aprobados"]}})
        print(f"{args.db}: inscripciones y alumnos actualizados.")


if __name__ == "__main__":
    main()
