// Plantilla de UNA oferta (seccion de un curso dictado), en el estandar de
// Documentacion/ESTANDARES.md. id_oferta = codigo_curso-anio-semestre-seccion.
// El esquema de evaluacion lo define el docente y sus ponderaciones deben sumar 1.
// Solo inserta: no vacia la coleccion (a diferencia de Alumnos.js, Docentes.js, etc.).

show dbs

use university

show collections

db.offerings.insertMany([
    {
        "id_oferta": "MAT103-2022-1-1",
        "codigo_curso": "MAT103",
        "anio": 2022,
        "semestre": 1,
        "seccion": 1,
        "rut_docentes": ["9157739-9"],
        "modalidad": "Presencial",
        "evaluacion": [
            {
                "nombre": "Informe",
                "ponderacion": 0.2
            },
            {
                "nombre": "Presentación",
                "ponderacion": 0.3
            },
            {
                "nombre": "Examen",
                "ponderacion": 0.5
            }
        ],
        "horarios": []
    }
])
