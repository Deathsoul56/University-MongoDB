"""
Carga los archivos de `Base Datos/` (Alumnos, Docentes, Cursos) en una base de MongoDB.

Es el equivalente en Python de ejecutar los .js con mongosh, pero permite elegir la base
de destino, por ejemplo una de pruebas, sin tocar `university`.

Uso:
  py "script/CargarDatos.py" --db university_test
  py "script/CargarDatos.py" --db university_test --origen "C:/ruta/a/otra/carpeta"
  py "script/CargarDatos.py" --db university --yes      # reemplaza los datos reales

Antes de cargar vacía las tres colecciones de la base de destino.
"""

import argparse
import sys
from datetime import datetime, timezone
from pathlib import Path

from pymongo import MongoClient

import Comun as C

COLECCIONES = {
    "students": "Alumnos",
    "docentes": "Docentes",
    "courses": "Cursos",
    "funcionarios": "Funcionarios",
    "departamentos": "Departamentos",
    "carreras": "Carreras",
    "ofertas": "Ofertas",
    "inscripciones": "Inscripciones",
}


def a_bson(o):
    if isinstance(o, dict):
        return {k: a_bson(v) for k, v in o.items()}
    if isinstance(o, list):
        return [a_bson(v) for v in o]
    if isinstance(o, C.ISODate):
        fmt = "%Y-%m-%dT%H:%M:%SZ" if "T" in o else "%Y-%m-%d"
        return datetime.strptime(str(o), fmt).replace(tzinfo=timezone.utc)
    return o


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--db", required=True, help="Base de destino (ej. university_test).")
    ap.add_argument("--uri", default="mongodb://localhost:27017")
    ap.add_argument("--origen", type=Path, default=C.DIR_JS, help="Carpeta con los .js. Por defecto: Base Datos.")
    ap.add_argument("--yes", action="store_true", help="Confirma que se puede reemplazar la base `university`.")
    args = ap.parse_args()

    if args.db == "university" and not args.yes:
        print("Esto reemplaza los datos de `university`. Repite el comando con --yes para confirmar.")
        sys.exit(1)

    db = MongoClient(args.uri, serverSelectionTimeoutMS=5000)[args.db]
    for coleccion, archivo in COLECCIONES.items():
        docs, _, _ = C.leer_js(args.origen / f"{archivo}.js")
        db[coleccion].delete_many({})
        db[coleccion].insert_many([a_bson(d) for d in docs])
        print(f"{args.db}.{coleccion}: {len(docs)} documentos cargados desde {archivo}.js")


if __name__ == "__main__":
    main()
