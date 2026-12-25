// Plantilla de UNA inscripcion (alumno + oferta), en el estandar de
// Documentacion/ESTANDARES.md. Las notas referencian las evaluaciones de la oferta.
// promedio y estado son derivados: se recalculan con RecalcularPromedios.py --rut RUT.
// Solo inserta: no vacia la coleccion (a diferencia de Alumnos.js, Docentes.js, etc.).

show dbs

use university

show collections

db.enrollments.insertMany([
    {
        "rut_alumno": "16483921-4",
        "id_oferta": "MAT103-2022-1-3",
        "notas": [
            {
                "evaluacion": "Informe",
                "nota": 6.2
            },
            {
                "evaluacion": "Presentación",
                "nota": 3.9
            },
            {
                "evaluacion": "Examen",
                "nota": 5.5
            }
        ],
        "promedio": 5.2,
        "estado": "Aprobado"
    }
])
