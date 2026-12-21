"""
Aplica validación `$jsonSchema` e índices a las colecciones de la base.

- `$jsonSchema` exige tipos, campos obligatorios, patrones (RUT, teléfono), catálogos (enum)
  y la forma de los documentos. Así MongoDB rechaza datos inválidos en la escritura, no solo
  el validador externo. No puede validar sumas sobre arrays (las ponderaciones se revisan aparte).
- Índices únicos para los identificadores y multikey/compuestos para las consultas habituales.

Uso:
  py "script/EsquemasMongo.py" [--db university_test]
  py "script/EsquemasMongo.py" --db university --yes

Es idempotente: se puede ejecutar varias veces.
"""

import argparse
import sys

from pymongo import MongoClient

import Comun as C

RUT = r"^\d{1,8}-[0-9K]$"
TEL = r"^9\d{8}$"


def enum(nombre, nulo=True):
    valores = C.catalogo(nombre) + ([None] if nulo else [])
    return {"enum": valores}


def obj(props, requeridos=None, adicionales=False, con_id=False):
    # additionalProperties: false rechazaría el _id que MongoDB agrega en cada insert;
    # por eso en los documentos raíz se declara explícitamente.
    if con_id:
        props = dict(props)
        props["_id"] = {"bsonType": ["objectId", "null"]}
    return {"bsonType": "object",
            "required": requeridos or list(props),
            "additionalProperties": adicionales,
            "properties": props}


def personas_academicas(cat, genero_requerido=True):
    # En students y funcionarios el género es obligatorio; en docentes es opcional
    # (sus datos originales no lo tenían).
    requeridos = ["nombre", "fecha_nacimiento", "direccion", "correo", "telefono"]
    if genero_requerido:
        requeridos.append("genero")
    return obj({
        "nombre": {"bsonType": "string"},
        "fecha_nacimiento": {"bsonType": "date"},
        "genero": enum("generos", nulo=False),
        "direccion": {"bsonType": "string"},
        "correo": {"bsonType": "string"},
        "telefono": {"bsonType": "string", "pattern": TEL},
    }, requeridos=requeridos)


def esquemas(cat):
    return {
        "students": obj({
            "rut": {"bsonType": "string", "pattern": RUT},
            "datos_personales": personas_academicas(cat),
            "datos_academicos": obj({
                "codigo_carrera": {"bsonType": "string"},
                "anio_ingreso": {"bsonType": "int"},
                "estado": enum("estados_alumno", nulo=False),
                "pga": {"bsonType": ["null", "number"], "minimum": 1.0, "maximum": 7.0},
                "cambios_carrera": {"bsonType": ["null", "object"]},
                "cambios_universidad": {"bsonType": ["null", "object"]},
                "asignaturas_convalidadas": {"bsonType": ["null", "array"]},
                "creditos_aprobados": {"bsonType": "int", "minimum": 0},
                "becas": enum("becas"),
            }),
            "financiamiento": obj({
                "porcentaje_beca": {"bsonType": "number", "minimum": 0, "maximum": 1},
                "porcentaje_pago_directo": {"bsonType": "number", "minimum": 0, "maximum": 1},
                "cuotas_impagas": {"bsonType": ["null", "int"]},
            }),
            "datos_extracurriculares": obj({
                "deportes": {"bsonType": ["null", "array"], "items": obj({
                    "nombre": enum("deportes", nulo=False),
                    "periodos": {"bsonType": "array", "items": {"bsonType": "string"}},
                })},
                "fraternidad": enum("fraternidades"),
            }),
        }, con_id=True),
        "docentes": obj({
            "rut": {"bsonType": "string", "pattern": RUT},
            "datos_personales": personas_academicas(cat, genero_requerido=False),
            "datos_academicos": obj({
                "anio_contratacion": {"bsonType": "int"},
                "departamento": {"bsonType": "string"},
                "cargo": {"bsonType": "array", "items": {"bsonType": "string"}},
                "dedicacion": enum("dedicaciones", nulo=False),
                "grado_academico": {"bsonType": "string"},
                "areas_de_especializacion": {"bsonType": "array", "items": {"bsonType": "string"}},
                "categoria": enum("categorias_docente", nulo=False),
            }),
            "publicaciones": {"bsonType": ["null", "array"]},
            "proyectos_investigacion": {"bsonType": ["null", "array"]},
            "direcciones_tesis": {"bsonType": ["null", "array"]},
            "premios": {"bsonType": ["null", "array"]},
            "obras": {"bsonType": ["null", "array"]},
            "exposiciones": {"bsonType": ["null", "array"]},
            "exposiciones_individuales": {"bsonType": ["null", "array"]},
            "participaciones_colectivas": {"bsonType": ["null", "array"]},
            "observatorios": {"bsonType": ["null", "array"]},
        }, requeridos=["rut", "datos_personales", "datos_academicos"], con_id=True),
        "courses": obj({
            "codigo_curso": {"bsonType": "string", "pattern": "^[A-Z]+[0-9]{3,}$"},
            "nombre": {"bsonType": "string"},
            "departamento": {"bsonType": "string"},
            "creditos": {"bsonType": "number", "minimum": 1},
        }, con_id=True),
        "departamentos": obj({
            "codigo_departamento": {"bsonType": "string"},
            "nombre": {"bsonType": "string"},
            "facultad": {"bsonType": "string"},
        }, con_id=True),
        "carreras": obj({
            "codigo_carrera": {"bsonType": "string"},
            "nombre": {"bsonType": "string"},
            "duracion_semestres": {"bsonType": "int", "minimum": 1},
            "creditos_totales": {"bsonType": "number", "minimum": 0},
            "malla": {"bsonType": "array", "items": obj({
                "semestre": {"bsonType": "int"},
                "cursos": {"bsonType": "array", "items": {"bsonType": "string"}},
            })},
            "fuente_malla": {"bsonType": "string"},
        }, requeridos=["codigo_carrera", "nombre", "duracion_semestres", "creditos_totales", "malla"], con_id=True),
        "ofertas": obj({
            "id_oferta": {"bsonType": "string"},
            "codigo_curso": {"bsonType": "string"},
            "anio": {"bsonType": "int"},
            "semestre": {"bsonType": "int", "enum": [1, 2]},
            "seccion": {"bsonType": "int", "minimum": 1},
            "rut_docentes": {"bsonType": "array", "items": {"bsonType": "string", "pattern": RUT}},
            "modalidad": enum("modalidades", nulo=False),
            "evaluacion": {"bsonType": "array", "items": obj({
                "nombre": {"bsonType": "string"},
                "ponderacion": {"bsonType": "number", "minimum": 0, "exclusiveMinimum": True, "maximum": 1},
            })},
            "horarios": {"bsonType": "array", "items": obj({
                "dia": enum("dias", nulo=False),
                "bloque_horario": {"bsonType": "array", "items": {"bsonType": "int"}},
            })},
        }, con_id=True),
        "inscripciones": obj({
            "rut_alumno": {"bsonType": "string", "pattern": RUT},
            "id_oferta": {"bsonType": "string"},
            "notas": {"bsonType": ["null", "array"], "items": obj({
                "evaluacion": {"bsonType": "string"},
                "nota": {"bsonType": ["null", "number"], "minimum": 1.0, "maximum": 7.0},
            })},
            "promedio": {"bsonType": ["null", "number"], "minimum": 1.0, "maximum": 7.0},
            "estado": enum("estados_curso", nulo=False),
        }, con_id=True),
        "funcionarios": obj({
            "rut": {"bsonType": "string", "pattern": RUT},
            "datos_personales": personas_academicas(cat),
            "datos_laborales": obj({
                "cargo": enum("cargos_funcionario", nulo=False),
                "facultad": {"bsonType": "string"},
                "unidad": {"bsonType": "string"},
                "anio_contratacion": {"bsonType": "int"},
                "tipo_contrato": enum("tipos_contrato", nulo=False),
                "jornada": enum("dedicaciones", nulo=False),
                "sueldo": {"bsonType": "int", "minimum": 1},
            }),
            "horario": obj({
                "dias": {"bsonType": "array", "items": enum("dias", nulo=False)},
                "entrada": {"bsonType": "string"},
                "salida": {"bsonType": "string"},
            }),
        }, con_id=True),
    }


INDICES = {
    "students": [([("rut", 1)], {"unique": True}), ([("datos_academicos.codigo_carrera", 1)], {})],
    "docentes": [([("rut", 1)], {"unique": True})],
    "courses": [([("codigo_curso", 1)], {"unique": True}), ([("departamento", 1)], {})],
    "departamentos": [([("codigo_departamento", 1)], {"unique": True})],
    "carreras": [([("codigo_carrera", 1)], {"unique": True})],
    "ofertas": [([("id_oferta", 1)], {"unique": True}), ([("codigo_curso", 1)], {}),
                ([("rut_docentes", 1)], {}), ([("codigo_curso", 1), ("anio", 1), ("semestre", 1)], {})],
    "inscripciones": [([("rut_alumno", 1), ("id_oferta", 1)], {"unique": True}),
                      ([("id_oferta", 1)], {}), ([("rut_alumno", 1)], {}), ([("estado", 1)], {})],
    "funcionarios": [([("rut", 1)], {"unique": True})],
}


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--db", default="university_test")
    ap.add_argument("--yes", action="store_true", help="Confirma aplicar sobre la base `university`.")
    args = ap.parse_args()
    if args.db == "university" and not args.yes:
        sys.exit("Para aplicar sobre `university` repite con --yes. Por defecto usa university_test.")

    db = MongoClient("mongodb://localhost:27017", serverSelectionTimeoutMS=5000)[args.db]
    cat = {n: C.catalogo(n) for n in ("generos", "estados_alumno", "estados_curso", "becas", "fraternidades",
                                      "deportes", "modalidades", "dedicaciones", "categorias_docente", "dias",
                                      "cargos_funcionario", "tipos_contrato")}
    esquemas_definicion = esquemas(cat)
    for col, esquema in esquemas_definicion.items():
        db.command({"collMod": col, "validator": {"$jsonSchema": esquema},
                    "validationLevel": "strict", "validationAction": "error"})
        print(f"validador aplicado: {col}")
    for col, lista in INDICES.items():
        for campos, opciones in lista:
            nombre = db[col].create_index(campos, **opciones)
            print(f"índice {col}: {nombre}")


if __name__ == "__main__":
    main()
