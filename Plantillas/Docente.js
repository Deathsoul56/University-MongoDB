// Plantilla de UN solo docente, en el estandar de Documentacion/ESTANDARES.md.
// Uso: copia este archivo, edita los datos y ejecutalo con mongosh.
//   - RUT: uno libre de rut.csv, unico tambien frente a los alumnos.
//   - categoria y dedicacion: solo valores de Catalogos/*.csv.
//   - Los cursos que dicta NO van aqui: se agregan como documentos en `offerings`
//     (ver Plantillas/Oferta.js), con rut_docentes, modalidad, evaluacion y horarios.
//   - Secciones de trayectoria (publicaciones, proyectos_investigacion, obras, ...) son
//     opcionales: agregalas solo si el docente las tiene.
// OJO: termina con db.teachers.deleteMany({}). Borra esa linea si solo quieres insertar.

show dbs

use university

show collections

db.teachers.insertMany([
    {
        "rut": "9157739-9",
        "datos_personales": {
            "nombre": "Isaac Newton",
            "fecha_nacimiento": ISODate("1643-01-04"),
            "correo": "isaac_newton@cambridge.uk",
            "telefono": "975949566",
            "direccion": "Westminster Abbey"
        },
        "datos_academicos": {
            "anio_contratacion": 2022,
            "departamento": "MAT",
            "cargo": ["Rector", "Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Ciencias Físicas",
            "areas_de_especializacion": ["Física", "Filosofía", "Química", "Teología", "Matemáticas", "Astronomía", "Economía"],
            "categoria": "Profesor Titular"
        },
        "publicaciones": [
            {
                "titulo": "De analysi per aequationes numero terminorum infinitas",
                "anio": 1711,
                "tipo_publicacion": "Libro"
            },
            {
                "titulo": "Method of Fluxions ",
                "anio": 1736,
                "tipo_publicacion": "Libro"
            }
        ]
    }
])

/*-------------------------------------------------------------------------------*/

db.teachers.deleteMany({})