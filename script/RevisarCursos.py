"""
Revisión de `electivo` y `pre_requisito` de los cursos con una planilla CSV.

  py "script/RevisarCursos.py" --exportar     # Cursos.js -> Documentacion/RevisionCursos.csv
  py "script/RevisarCursos.py" --importar     # CSV corregido -> Cursos.js (y, con --cargar, MongoDB)

Columnas del CSV (separador `;`): codigo_curso, nombre, electivo (si/no) y pre_requisito
(códigos separados por espacio; vacío = sin prerrequisito). `pre_requisito_nombres` es solo
informativa y se ignora al importar. El CSV es una ayuda de edición; la fuente sigue siendo
`Base Datos/Cursos.js`.
"""

import argparse
import csv
import sys

import Comun as C

RUTA_CSV = C.RAIZ / "Documentacion" / "RevisionCursos.csv"


def exportar():
    cursos = C.leer_coleccion("courses")[0]
    nombres = {c["codigo_curso"]: c["nombre"].strip() for c in cursos}
    with open(RUTA_CSV, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(["codigo_curso", "nombre", "electivo", "pre_requisito", "pre_requisito_nombres"])
        for c in cursos:
            pre = c.get("pre_requisito") or []
            w.writerow([c["codigo_curso"], c["nombre"].strip(), c["electivo"], " ".join(pre),
                        " + ".join(nombres[p] for p in pre)])
    print(f"Exportados {len(cursos)} cursos a {RUTA_CSV}")


def importar(cargar, args):
    cursos, prefijo, sufijo = C.leer_coleccion("courses")
    por_codigo = {c["codigo_curso"]: c for c in cursos}
    cambios = 0
    with open(RUTA_CSV, encoding="utf-8-sig", newline="") as f:
        for fila in csv.DictReader(f, delimiter=";"):
            c = por_codigo.get(fila["codigo_curso"].strip())
            if c is None:
                print(f"AVISO: {fila['codigo_curso']} no existe en Cursos.js; se ignora.")
                continue
            electivo = fila["electivo"].strip().lower()
            pre = fila["pre_requisito"].split() or None
            if electivo not in ("si", "no"):
                sys.exit(f"{c['codigo_curso']}: electivo debe ser si/no (es {electivo!r}).")
            if (c["electivo"], c["pre_requisito"]) != (electivo, pre):
                cambios += 1
            c["electivo"], c["pre_requisito"] = electivo, pre
    C.escribir_coleccion("courses", cursos, prefijo, sufijo, comentar=lambda d: d["nombre"])
    print(f"Cursos.js actualizado ({cambios} curso(s) con cambios).")
    if cargar:
        C.exigir_confirmacion(args.db, args.yes)
        db = C.conectar(args.db, args.uri)
        for c in cursos:
            db.courses.update_one({"codigo_curso": c["codigo_curso"]},
                                  {"$set": {"electivo": c["electivo"], "pre_requisito": c["pre_requisito"]}})
        print(f"MongoDB ({args.db}): campos actualizados.")


def main():
    C.configurar_salida()
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--exportar", action="store_true")
    ap.add_argument("--importar", action="store_true")
    ap.add_argument("--cargar", action="store_true", help="Con --importar, actualiza también MongoDB.")
    ap.add_argument("--yes", "-y", action="store_true")
    C.agregar_args_db(ap)
    args = ap.parse_args()
    if args.exportar == args.importar:
        ap.error("Indica --exportar o --importar.")
    exportar() if args.exportar else importar(args.cargar, args)


if __name__ == "__main__":
    main()
