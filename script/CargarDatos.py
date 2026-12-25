"""
Carga los archivos de `Base Datos/` (uno por colección: Alumnos, Docentes, Cursos, Funcionarios,
Departamentos, Carreras, Ofertas e Inscripciones) en una base de MongoDB.

Es el equivalente en Python de ejecutar los .js con mongosh, pero permite elegir la base
de destino, por ejemplo una de pruebas, sin tocar `university`.

Uso:
  py "script/CargarDatos.py" --db university_test
  py "script/CargarDatos.py" --db university_test --origen "C:/ruta/a/otra/carpeta"
  py "script/CargarDatos.py" --db university --yes      # reemplaza los datos reales

Antes de cargar vacía las colecciones de la base de destino.
"""

import argparse
from pathlib import Path

import Comun as C

COLECCIONES = C.COLECCIONES
a_bson = C.a_bson


def main():
    C.configurar_salida()
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--db", required=True, help="Base de destino (ej. university_test).")
    ap.add_argument("--uri", default=C.MONGO_URI)
    ap.add_argument("--origen", type=Path, default=C.DIR_JS, help="Carpeta con los .js. Por defecto: Base Datos.")
    ap.add_argument("--yes", action="store_true", help="Confirma que se puede reemplazar la base `university`.")
    args = ap.parse_args()
    C.exigir_confirmacion(args.db, args.yes, "reemplaza los datos de")

    db = C.conectar(args.db, args.uri)
    for coleccion, archivo in COLECCIONES.items():
        docs, _, _ = C.leer_js(args.origen / f"{archivo}.js")
        if coleccion in db.list_collection_names():
            # el esquema anterior puede rechazar campos nuevos; EsquemasMongo.py lo vuelve a aplicar
            db.command("collMod", coleccion, validator={}, validationLevel="off")
        db[coleccion].delete_many({})
        C.insertar(db, coleccion, docs)
        print(f"{args.db}.{coleccion}: {len(docs)} documentos cargados desde {archivo}.js")
    print("\nVuelve a aplicar los esquemas: py \"script/EsquemasMongo.py\" --db " + args.db
          + (" --yes" if args.db == "university" else ""))


if __name__ == "__main__":
    main()
