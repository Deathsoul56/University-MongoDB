// Plantilla de UN solo docente, en el estandar de Documentacion/ESTANDARES.md.
// Uso: copia este archivo, edita los datos y ejecutalo con mongosh.
//   - RUT: uno libre de rut.csv, unico tambien frente a los alumnos.
//   - categoria, dedicacion, modalidad, dia: solo valores de Catalogos/*.csv.
//   - cursos: codigo + anio, semestre, secciones (lista) y modalidad. Sin nombre.
//   - Cada horario debe corresponder a un curso (mismo codigo, anio, semestre y seccion).
//   - Secciones de trayectoria (publicaciones, proyectos_investigacion, obras, ...) son
//     opcionales: agregalas solo si el docente las tiene.
// OJO: termina con db.docentes.deleteMany({}). Borra esa linea si solo quieres insertar.

show dbs

use university

show collections

db.docentes.insertMany([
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
            "departamento": "Ciencias Básicas",
            "cargo": ["Rector", "Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Ciencias Físicas",
            "areas_de_especializacion": ["Física", "Filosofía", "Química", "Teología", "Matemáticas", "Astronomía", "Economía"],
            "categoria": "Profesor Titular"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Presencial"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Presencial"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Presencial"
            },
            {
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Presencial"
            }
        ],
        "horarios": [
            {
                "dia": "Lunes",
                "bloque_horario": [1, 2],
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3
            },
            {
                "dia": "Lunes",
                "bloque_horario": [4, 5],
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Martes",
                "bloque_horario": [1, 2],
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Lunes",
                "bloque_horario": [1, 2],
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3
            },
            {
                "dia": "Martes",
                "bloque_horario": [1, 2],
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2
            }
        ],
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

db.docentes.deleteMany({})