// Plantilla de UN solo alumno, en el estandar de Documentacion/ESTANDARES.md.
// Uso: copia este archivo, edita los datos y ejecutalo con mongosh.
//   - RUT: toma uno libre de rut.csv (formato 12345678-K, digito verificador valido).
//   - Valores (genero, estado, beca, fraternidad, deportes): solo los de Catalogos/*.csv.
//   - cursos: solo codigo + anio, semestre, seccion, estado. Nada de nombre ni creditos.
// OJO: al igual que Alumnos.js, termina con db.students.deleteMany({}), que vacia la coleccion.
// Si solo quieres agregar este alumno, borra esa ultima linea antes de ejecutar.

show dbs

use university

show collections

db.students.insertMany([
    {
        "rut": "16483921-4",
        "datos_personales": {
            "nombre": "Bob Esponja",
            "fecha_nacimiento": ISODate("1999-05-01"),
            "genero": "Masculino",
            "direccion": "Barrio Residencial, Fondo de Bikini",
            "correo": "bob_esponja@gmail.com",
            "telefono": "919359566"
        },
        "datos_academicos": {
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 150,
            "becas": "Beca Estatal"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "surf",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "golf",
                    "periodos": ["2022-1"]
                }
            ],
            "fraternidad": "Los Cascarudos"
        },
        "cursos": [
            {
                "codigo_curso": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado",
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
                "promedio": 5.2
            },
            {
                "codigo_curso": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado",
                "notas": [
                    {
                        "evaluacion": "Informe",
                        "nota": 4.9
                    },
                    {
                        "evaluacion": "Presentación",
                        "nota": 1.9
                    },
                    {
                        "evaluacion": "Examen",
                        "nota": 6.5
                    }
                ],
                "promedio": 4.8
            },
            {
                "codigo_curso": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado",
                "notas": [
                    {
                        "evaluacion": "Control 1",
                        "nota": 5.3
                    },
                    {
                        "evaluacion": "Control 2",
                        "nota": 5.0
                    },
                    {
                        "evaluacion": "Tarea",
                        "nota": 5.3
                    },
                    {
                        "evaluacion": "Examen",
                        "nota": 5.6
                    }
                ],
                "promedio": 5.3
            },
            {
                "codigo_curso": "INF100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado",
                "notas": [
                    {
                        "evaluacion": "Control 1",
                        "nota": 1.9
                    },
                    {
                        "evaluacion": "Control 2",
                        "nota": 4.7
                    },
                    {
                        "evaluacion": "Tarea",
                        "nota": 3.5
                    },
                    {
                        "evaluacion": "Examen",
                        "nota": 6.0
                    }
                ],
                "promedio": 4.0
            },
            {
                "codigo_curso": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado",
                "notas": [
                    {
                        "evaluacion": "Informe",
                        "nota": 6.0
                    },
                    {
                        "evaluacion": "Presentación",
                        "nota": 6.4
                    },
                    {
                        "evaluacion": "Examen",
                        "nota": 1.9
                    }
                ],
                "promedio": 4.1
            },
            {
                "codigo_curso": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando",
                "notas": [
                    {
                        "evaluacion": "Informe",
                        "nota": 6.4
                    },
                    {
                        "evaluacion": "Presentación",
                        "nota": 6.5
                    },
                    {
                        "evaluacion": "Examen",
                        "nota": null
                    }
                ],
                "promedio": 6.5
            },
            {
                "codigo_curso": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando",
                "notas": [
                    {
                        "evaluacion": "Informe",
                        "nota": 6.6
                    },
                    {
                        "evaluacion": "Presentación",
                        "nota": 3.9
                    },
                    {
                        "evaluacion": "Examen",
                        "nota": null
                    }
                ],
                "promedio": 5.0
            },
            {
                "codigo_curso": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando",
                "notas": [
                    {
                        "evaluacion": "Control 1",
                        "nota": 4.2
                    },
                    {
                        "evaluacion": "Control 2",
                        "nota": 3.9
                    },
                    {
                        "evaluacion": "Tarea",
                        "nota": 3.6
                    },
                    {
                        "evaluacion": "Examen",
                        "nota": null
                    }
                ],
                "promedio": 3.9
            },
            {
                "codigo_curso": "INF101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando",
                "notas": [
                    {
                        "evaluacion": "Control 1",
                        "nota": 6.3
                    },
                    {
                        "evaluacion": "Control 2",
                        "nota": 6.2
                    },
                    {
                        "evaluacion": "Tarea",
                        "nota": 5.6
                    },
                    {
                        "evaluacion": "Examen",
                        "nota": null
                    }
                ],
                "promedio": 6.0
            },
            {
                "codigo_curso": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando",
                "notas": [
                    {
                        "evaluacion": "Control 1",
                        "nota": 6.2
                    },
                    {
                        "evaluacion": "Control 2",
                        "nota": 5.6
                    },
                    {
                        "evaluacion": "Tarea",
                        "nota": 4.4
                    },
                    {
                        "evaluacion": "Examen",
                        "nota": null
                    }
                ],
                "promedio": 5.4
            }
        ]
    }
]);

db.students.deleteMany({})

db.version()
