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
            "departamento": "MAT",
            "cargo": ["Rector", "Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Ciencias Físicas",
            "areas_de_especializacion": ["Física", "Filosofía", "Química", "Teología", "Matemáticas", "Astronomía", "Economía"],
            "categoria": "Profesor Titular"
        },
        "cursos": [
            {
                "codigo_curso": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                ]
            },
            {
                "codigo_curso": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                ]
            },
            {
                "codigo_curso": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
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
                ]
            },
            {
                "codigo_curso": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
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
                ]
            },
            {
                "codigo_curso": "MAT103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Presencial",
                "evaluacion": [
                    {
                        "nombre": "Certamen 1",
                        "ponderacion": 0.3
                    },
                    {
                        "nombre": "Certamen 2",
                        "ponderacion": 0.3
                    },
                    {
                        "nombre": "Examen",
                        "ponderacion": 0.4
                    }
                ]
            },
            {
                "codigo_curso": "MAT104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
                "evaluacion": [
                    {
                        "nombre": "Certamen 1",
                        "ponderacion": 0.3
                    },
                    {
                        "nombre": "Certamen 2",
                        "ponderacion": 0.3
                    },
                    {
                        "nombre": "Examen",
                        "ponderacion": 0.4
                    }
                ]
            },
            {
                "codigo_curso": "MAT105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario",
                "evaluacion": [
                    {
                        "nombre": "Control 1",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Control 2",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Tarea",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Examen",
                        "ponderacion": 0.25
                    }
                ]
            },
            {
                "codigo_curso": "MAT109",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Presencial",
                "evaluacion": [
                    {
                        "nombre": "Certamen 1",
                        "ponderacion": 0.3
                    },
                    {
                        "nombre": "Certamen 2",
                        "ponderacion": 0.3
                    },
                    {
                        "nombre": "Examen",
                        "ponderacion": 0.4
                    }
                ]
            },
            {
                "codigo_curso": "MAT115",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
                "evaluacion": [
                    {
                        "nombre": "Control 1",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Control 2",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Tarea",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Examen",
                        "ponderacion": 0.25
                    }
                ]
            },
            {
                "codigo_curso": "MAT117",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
                "evaluacion": [
                    {
                        "nombre": "Control 1",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Control 2",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Tarea",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Examen",
                        "ponderacion": 0.25
                    }
                ]
            },
            {
                "codigo_curso": "MAT124",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                ]
            },
            {
                "codigo_curso": "MAT135",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Presencial",
                "evaluacion": [
                    {
                        "nombre": "Control 1",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Control 2",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Tarea",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Examen",
                        "ponderacion": 0.25
                    }
                ]
            },
            {
                "codigo_curso": "MAT135",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Presencial",
                "evaluacion": [
                    {
                        "nombre": "Control 1",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Control 2",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Tarea",
                        "ponderacion": 0.25
                    },
                    {
                        "nombre": "Examen",
                        "ponderacion": 0.25
                    }
                ]
            }
        ],
        "horarios": [
            {
                "dia": "Lunes",
                "bloque_horario": [1, 2],
                "codigo_curso": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3
            },
            {
                "dia": "Lunes",
                "bloque_horario": [4, 5],
                "codigo_curso": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Martes",
                "bloque_horario": [1, 2],
                "codigo_curso": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Lunes",
                "bloque_horario": [1, 2],
                "codigo_curso": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3
            },
            {
                "dia": "Martes",
                "bloque_horario": [1, 2],
                "codigo_curso": "MAT116",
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