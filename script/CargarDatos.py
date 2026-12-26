"""
Carga los archivos de `Base Datos/` (uno por colección: Alumnos, Docentes, Cursos, Funcionarios,
Departamentos, Carreras, Ofertas e Inscripciones) en una base de MongoDB.

Es el equivalente en Python de ejecutar los .js con mongosh. La base de destino es `university`
por defecto (o la indicada en `MONGO_DB`) y se puede cambiar con `--db`.

Uso:
  py "script/CargarDatos.py" --yes                     # reemplaza los datos de university
  py "script/CargarDatos.py" --db otra_base --origen "C:/ruta/a/otra/carpeta"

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
    C.agregar_args_db(ap)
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
          + (" --yes" if args.db == C.DB_OFICIAL else ""))


if __name__ == "__main__":
    main()
