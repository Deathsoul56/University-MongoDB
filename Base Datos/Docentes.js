show dbs

use university

show collections

db.docentes.insertMany([
    // Isaac Newton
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
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Marie Curie
    {
        "rut": "18934562-3",
        "datos_personales": {
            "nombre": "Marie Curie",
            "fecha_nacimiento": ISODate("1867-11-07"),
            "correo": "marie_curie@sorbonne.fr",
            "telefono": "969847321",
            "direccion": "1 Rue Pierre et Marie Curie, Paris"
        },
        "datos_academicos": {
            "anio_contratacion": 2021,
            "departamento": "FIS",
            "cargo": ["Profesora", "Investigadora"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctora en Física",
            "areas_de_especializacion": ["Física", "Química", "Radioactividad"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "FIS122",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI117",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "FIS100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "FIS101",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "FIS101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Taller",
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
                "codigo_curso": "FIS101",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS103",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS103",
                "anio": 2023,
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
                "codigo_curso": "FIS104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS105",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "FIS105",
                "anio": 2023,
                "semestre": 2,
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
                "codigo_curso": "FIS106",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS106",
                "anio": 2023,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS107",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS108",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS108",
                "anio": 2023,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "FIS109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "FIS110",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "FIS111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "FIS113",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "FIS114",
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
                "codigo_curso": "FIS115",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "FIS117",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS118",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "FIS120",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS123",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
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
                "dia": "Miércoles",
                "bloque_horario": [3, 4, 5],
                "codigo_curso": "FIS122",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [1, 2],
                "codigo_curso": "QUI117",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Viernes",
                "bloque_horario": [1, 2],
                "codigo_curso": "QUI117",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            }
        ],
        "publicaciones": [
            {
                "titulo": "Investigaciones sobre los fenómenos radiactivos",
                "anio": 1904,
                "tipo_publicacion": "Artículo"
            },
            {
                "titulo": "Tratado de Radioactividad",
                "anio": 1911,
                "tipo_publicacion": "Libro"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Virginia Woolf
    {
        "rut": "25874123-4",
        "datos_personales": {
            "nombre": "Virginia Woolf",
            "fecha_nacimiento": ISODate("1882-01-25"),
            "correo": "virginia_woolf@bloomsbury.com",
            "telefono": "925057212",
            "direccion": "22 Hyde Park Gate, London"
        },
        "datos_academicos": {
            "anio_contratacion": 1917,
            "departamento": "PIN",
            "cargo": ["Profesora", "Escritora"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Licenciatura en Letras",
            "areas_de_especializacion": ["Literatura", "Feminismo", "Psicología"],
            "categoria": "Profesor Adjunto"
        },
        "cursos": [
            {
                "codigo_curso": "PIN111",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "ALI123",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "PIN100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "PIN100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "PIN101",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "PIN101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "PIN101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "PIN102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "PIN102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "PIN103",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "PIN103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "PIN103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "PIN104",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "PIN104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "PIN104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "PIN105",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "PIN105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "PIN106",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PIN106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "PIN107",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "PIN108",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "PIN109",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "PIN110",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "PIN111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "PIN112",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "PIN113",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PIN116",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PIN116",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "PIN117",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PIN117",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "PIN118",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "PIN119",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "PIN120",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "dia": "Martes",
                "bloque_horario": [3, 4, 5],
                "codigo_curso": "PIN111",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [1, 2],
                "codigo_curso": "PIN111",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Viernes",
                "bloque_horario": [3, 4],
                "codigo_curso": "ALI123",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            }
        ],
        "publicaciones": [
            {
                "titulo": "Una Habitación Propia",
                "anio": 1929,
                "tipo_publicacion": "Novela"
            },
            {
                "titulo": "Al Faro",
                "anio": 1927,
                "tipo_publicacion": "Novela"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pablo Picasso
    {
        "rut": "18594861-7",
        "datos_personales": {
            "nombre": "Pablo Picasso",
            "fecha_nacimiento": ISODate("1881-10-25"),
            "correo": "pablo_picasso@atelier.fr",
            "telefono": "955361331",
            "direccion": "7 Rue des Grands-Augustins, Paris"
        },
        "datos_academicos": {
            "anio_contratacion": 1904,
            "departamento": "AVI",
            "cargo": ["Profesor", "Artista"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Autodidacta",
            "areas_de_especializacion": ["Pintura", "Escultura", "Cerámica"],
            "categoria": "Profesor Invitado"
        },
        "cursos": [
            {
                "codigo_curso": "AVI128",
                "anio": 2023,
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
                "codigo_curso": "AVI108",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Taller",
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
                "codigo_curso": "AVI100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI100",
                "anio": 2022,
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
                "codigo_curso": "AVI101",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Taller",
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
                "codigo_curso": "AVI101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AVI102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "AVI103",
                "anio": 2021,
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
                "codigo_curso": "AVI104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "AVI105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "AVI106",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "AVI107",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "AVI108",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "AVI108",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "AVI109",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "AVI110",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "AVI111",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Taller",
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
                "codigo_curso": "AVI112",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "AVI113",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "AVI113",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AVI115",
                "anio": 2020,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AVI116",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AVI116",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI117",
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
                "codigo_curso": "AVI118",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "AVI120",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "AVI122",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "AVI123",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AVI125",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "AVI126",
                "anio": 2021,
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
                "codigo_curso": "AVI128",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AVI131",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "AVI132",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AVI134",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI136",
                "anio": 2022,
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
                "codigo_curso": "AVI138",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "AVI142",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
            }
        ],
        "horarios": [
            {
                "dia": "Lunes",
                "bloque_horario": [3, 4, 5],
                "codigo_curso": "AVI128",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [1, 2, 3, 4, 5],
                "codigo_curso": "AVI108",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            },
            {
                "dia": "Viernes",
                "bloque_horario": [1, 2, 3, 4, 5],
                "codigo_curso": "AVI108",
                "anio": 2023,
                "semestre": 2,
                "seccion": 2
            }
        ],
        "exposiciones": [
            {
                "titulo": "Les Demoiselles d'Avignon",
                "anio": 1907,
                "lugar": "París"
            },
            {
                "titulo": "Guernica",
                "anio": 1937,
                "lugar": "París"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Albert Einstein
    {
        "rut": "17824895-2",
        "datos_personales": {
            "nombre": "Albert Einstein",
            "fecha_nacimiento": ISODate("1879-03-14"),
            "correo": "albert_einstein@princeton.edu",
            "telefono": "987654321",
            "direccion": "112 Mercer Street, Princeton, New Jersey"
        },
        "datos_academicos": {
            "anio_contratacion": 1933,
            "departamento": "FIS",
            "cargo": ["Profesor Emérito", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Física",
            "areas_de_especializacion": ["Física Teórica", "Relatividad", "Mecánica Cuántica"],
            "categoria": "Profesor Emérito"
        },
        "cursos": [
            {
                "codigo_curso": "FIS123",
                "anio": 2023,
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
                "codigo_curso": "FIS116",
                "anio": 2023,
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
                "codigo_curso": "FIS100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "FIS101",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "FIS101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "FIS102",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "FIS102",
                "anio": 2023,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "FIS103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "FIS104",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Taller",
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
                "codigo_curso": "FIS105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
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
                "codigo_curso": "FIS106",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "FIS106",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "FIS107",
                "anio": 2020,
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
            },
            {
                "codigo_curso": "FIS107",
                "anio": 2023,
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
                "codigo_curso": "FIS108",
                "anio": 2022,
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
                "codigo_curso": "FIS109",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "FIS109",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "FIS110",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "FIS112",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "FIS113",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS114",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS116",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "FIS117",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS119",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS121",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "FIS124",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
            }
        ],
        "horarios": [],
        "publicaciones": [
            {
                "titulo": "Sobre la electrodinámica de los cuerpos en movimiento",
                "anio": 1905,
                "tipo_publicacion": "Artículo"
            },
            {
                "titulo": "¿La inercia de un cuerpo depende de su contenido de energía?",
                "anio": 1905,
                "tipo_publicacion": "Artículo"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Rosalind Franklin
    {
        "rut": "15673890-5",
        "datos_personales": {
            "nombre": "Rosalind Franklin",
            "fecha_nacimiento": ISODate("1920-07-25"),
            "correo": "rosalind_franklin@kcl.ac.uk",
            "telefono": "924488402",
            "direccion": "King's College London, Strand, London WC2R 2LS, UK"
        },
        "datos_academicos": {
            "anio_contratacion": 1951,
            "departamento": "BIO",
            "cargo": ["Investigadora Principal", "Profesora Asociada"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Química Física",
            "areas_de_especializacion": ["Cristalografía de rayos X", "Estructura del ADN", "Virología"],
            "categoria": "Profesor Investigador"
        },
        "cursos": [
            {
                "codigo_curso": "BIO114",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "BIO120",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "BIO100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 3],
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
                "codigo_curso": "BIO101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "BIO101",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "BIO102",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO103",
                "anio": 2023,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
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
                "codigo_curso": "BIO106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "BIO107",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO108",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO111",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO112",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO114",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO116",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO117",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO119",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO122",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO126",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO132",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Taller",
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
                "bloque_horario": [2, 3],
                "codigo_curso": "BIO114",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [4, 5],
                "codigo_curso": "BIO114",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Jueves",
                "bloque_horario": [1, 2, 3],
                "codigo_curso": "BIO120",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            }
        ],
        "publicaciones": [
            {
                "titulo": "Molecular Configuration in Sodium Thymonucleate",
                "anio": 1953,
                "tipo_publicacion": "Artículo científico",
                "revista": "Nature"
            },
            {
                "titulo": "The structure of sodium thymonucleate fibres. I. The influence of water content",
                "anio": 1953,
                "tipo_publicacion": "Artículo científico",
                "revista": "Acta Crystallographica"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Stephen Hawking
    {
        "rut": "19805478-K",
        "datos_personales": {
            "nombre": "Stephen Hawking",
            "fecha_nacimiento": ISODate("1942-01-08"),
            "correo": "stephen_hawking@cam.ac.uk",
            "telefono": "906682141",
            "direccion": "Centre for Theoretical Cosmology, Cambridge CB3 0WA, UK"
        },
        "datos_academicos": {
            "anio_contratacion": 1979,
            "departamento": "AST",
            "cargo": ["Profesor Lucasiano de Matemáticas", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Física Teórica",
            "areas_de_especializacion": ["Cosmología", "Relatividad General", "Agujeros Negros", "Física Cuántica"],
            "categoria": "Profesor Emérito"
        },
        "cursos": [
            {
                "codigo_curso": "AST112",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "AST107",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "AST100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "AST101",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "AST101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "AST102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "AST103",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AST103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "AST104",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "AST104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "AST105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AST105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "AST106",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AST107",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST107",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST108",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AST108",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "AST109",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "AST110",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST111",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "AST112",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
        "horarios": [],
        "publicaciones": [
            {
                "titulo": "Una breve historia del tiempo",
                "anio": 1988,
                "tipo_publicacion": "Libro"
            },
            {
                "titulo": "El universo en una cáscara de nuez",
                "anio": 2001,
                "tipo_publicacion": "Libro"
            },
            {
                "titulo": "Particle Creation by Black Holes",
                "anio": 1975,
                "tipo_publicacion": "Artículo científico",
                "revista": "Communications in Mathematical Physics"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Jane Goodall
    {
        "rut": "17654321-3",
        "datos_personales": {
            "nombre": "Jane Goodall",
            "fecha_nacimiento": ISODate("1934-04-03"),
            "correo": "jane_goodall@janegoodall.org",
            "telefono": "982252618",
            "direccion": "Jane Goodall Institute, 1595 Spring Hill Road, Suite 550, Vienna, VA 22182, USA"
        },
        "datos_academicos": {
            "anio_contratacion": 1965,
            "departamento": "BIO",
            "cargo": ["Profesora Visitante", "Investigadora"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctora en Etología",
            "areas_de_especializacion": ["Primatología", "Conservación", "Comportamiento Animal", "Antropología"],
            "categoria": "Profesor Honorario"
        },
        "cursos": [
            {
                "codigo_curso": "BIO109",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "FIL100",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO102",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO103",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO104",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO104",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO105",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "BIO106",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO107",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO108",
                "anio": 2023,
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
                "codigo_curso": "BIO109",
                "anio": 2023,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "BIO113",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "BIO114",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO116",
                "anio": 2022,
                "semestre": 1,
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
            },
            {
                "codigo_curso": "BIO118",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "BIO119",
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
                "codigo_curso": "BIO123",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO127",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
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
            }
        ],
        "horarios": [],
        "publicaciones": [
            {
                "titulo": "In the Shadow of Man",
                "anio": 1971,
                "tipo_publicacion": "Libro"
            },
            {
                "titulo": "Through a Window: My Thirty Years with the Chimpanzees of Gombe",
                "anio": 1990,
                "tipo_publicacion": "Libro"
            },
            {
                "titulo": "Chimpanzee Food Choices and Used Tools in the Gombe National Park",
                "anio": 1964,
                "tipo_publicacion": "Artículo científico",
                "revista": "Nature"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Craig Venter
    {
        "rut": "14785236-3",
        "datos_personales": {
            "nombre": "Craig Venter",
            "fecha_nacimiento": ISODate("1946-10-14"),
            "correo": "craig_venter@jcvi.org",
            "telefono": "927631012",
            "direccion": "J. Craig Venter Institute, 4120 Capricorn Lane, La Jolla, CA 92037, USA"
        },
        "datos_academicos": {
            "anio_contratacion": 1998,
            "departamento": "BIO",
            "cargo": ["Investigador Principal", "Profesor Adjunto"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Fisiología y Farmacología",
            "areas_de_especializacion": ["Genómica", "Biología Sintética", "Microbiología", "Biotecnología"],
            "categoria": "Profesor Investigador"
        },
        "cursos": [
            {
                "codigo_curso": "BIO117",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO116",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "BIO101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO103",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO104",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "BIO105",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO106",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO107",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO108",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "BIO109",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO110",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO112",
                "anio": 2021,
                "semestre": 1,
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
                "codigo_curso": "BIO113",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "BIO115",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO116",
                "anio": 2022,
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
                "codigo_curso": "BIO118",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO120",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO124",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO128",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
            }
        ],
        "horarios": [],
        "publicaciones": [
            {
                "titulo": "The Sequence of the Human Genome",
                "anio": 2001,
                "tipo_publicacion": "Artículo científico",
                "revista": "Science"
            },
            {
                "titulo": "Creation of a Bacterial Cell Controlled by a Chemically Synthesized Genome",
                "anio": 2010,
                "tipo_publicacion": "Artículo científico",
                "revista": "Science"
            },
            {
                "titulo": "A Life Decoded: My Genome: My Life",
                "anio": 2007,
                "tipo_publicacion": "Libro"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Elena Rodríguez
    {
        "rut": "13579246-2",
        "datos_personales": {
            "nombre": "Elena Rodríguez",
            "fecha_nacimiento": ISODate("1975-09-18"),
            "correo": "elena.rodriguez@universidad.cl",
            "telefono": "931784085",
            "direccion": "Av. Beauchef 851, Santiago, Región Metropolitana, Chile"
        },
        "datos_academicos": {
            "anio_contratacion": 2010,
            "departamento": "IND",
            "cargo": ["Investigadora Principal", "Profesora Asociada"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Ciencias de la Ingeniería",
            "areas_de_especializacion": ["Procesos Industriales", "Optimización de Sistemas", "Industria 4.0", "Gestión de Operaciones"],
            "categoria": "Profesor Investigador"
        },
        "cursos": [
            {
                "codigo_curso": "IND118",
                "anio": 2023,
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
                "codigo_curso": "IND100",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "IND100",
                "anio": 2021,
                "semestre": 1,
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
                "codigo_curso": "IND101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "IND103",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "IND104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "IND105",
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
                "codigo_curso": "IND106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "IND108",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "IND110",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "IND112",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "IND114",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "IND116",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Seminario",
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
            }
        ],
        "horarios": [],
        "publicaciones": [
            {
                "titulo": "Implementación de tecnologías de Industria 4.0 en procesos de manufactura: un estudio de caso en Chile",
                "anio": 2021,
                "tipo_publicacion": "Artículo científico",
                "revista": "Journal of Industrial Engineering and Management"
            },
            {
                "titulo": "Optimización multifuncional para la planificación de la producción en industrias de proceso continuo",
                "anio": 2018,
                "tipo_publicacion": "Artículo científico",
                "revista": "Computers & Industrial Engineering"
            },
            {
                "titulo": "Gestión de la Cadena de Suministro en la Era Digital",
                "anio": 2022,
                "tipo_publicacion": "Libro"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sofia García
    {
        "rut": "13852587-2",
        "datos_personales": {
            "nombre": "Sofia García",
            "fecha_nacimiento": ISODate("1985-03-21"),
            "correo": "sofia.garcia@uc.cl",
            "telefono": "960763540",
            "direccion": "Av. Providencia 2121, Santiago, Región Metropolitana, Chile"
        },
        "datos_academicos": {
            "anio_contratacion": 2018,
            "departamento": "AMU",
            "cargo": ["Profesora", "Compositora"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Música",
            "areas_de_especializacion": ["Teoría musical", "Composición electroacústica", "Música contemporánea", "Análisis musical"],
            "categoria": "Profesor Asistente"
        },
        "cursos": [
            {
                "codigo_curso": "AMU104",
                "anio": 2023,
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
                "codigo_curso": "ATE150",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "AMU100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "AMU100",
                "anio": 2021,
                "semestre": 1,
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
            },
            {
                "codigo_curso": "AMU100",
                "anio": 2021,
                "semestre": 2,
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
                "codigo_curso": "AMU100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "AMU100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "AMU101",
                "anio": 2020,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AMU101",
                "anio": 2021,
                "semestre": 1,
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
            },
            {
                "codigo_curso": "AMU101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Taller",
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
                "codigo_curso": "AMU101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "AMU102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "AMU102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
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
                "codigo_curso": "AMU103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Taller",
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
                "codigo_curso": "AMU104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "AMU104",
                "anio": 2022,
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
                "codigo_curso": "AMU105",
                "anio": 2021,
                "semestre": 2,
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
                "codigo_curso": "AMU105",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "AMU106",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AMU106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "AMU107",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Taller",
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
                "codigo_curso": "AMU108",
                "anio": 2022,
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
                "codigo_curso": "AMU109",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AMU109",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AMU109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "AMU110",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "AMU110",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "AMU110",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "AMU111",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "AMU112",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AMU113",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "AMU113",
                "anio": 2021,
                "semestre": 1,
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
                "codigo_curso": "AMU114",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AMU114",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "AMU115",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AMU117",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "AMU120",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AMU121",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "AMU122",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Taller",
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
                "dia": "Martes",
                "bloque_horario": [3, 4, 5],
                "codigo_curso": "AMU104",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [1, 2, 3, 4, 5],
                "codigo_curso": "ATE150",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            }
        ],
        "obras": [
            {
                "titulo": "Paisajes Sonoros Urbanos",
                "anio": 2020,
                "tipo_obra": "Composición electroacústica"
            },
            {
                "titulo": "Interacciones",
                "anio": 2022,
                "tipo_obra": "Composición para conjunto de cámara y electrónica"
            }
        ],
        "proyectos_investigacion": [
            {
                "titulo": "Investigación sobre la percepción de la música electroacústica en jóvenes",
                "anio": 2023,
                "estado": "En curso"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Martín Ramírez
    {
        "rut": "8244198-0",
        "datos_personales": {
            "nombre": "Martín Ramírez",
            "fecha_nacimiento": ISODate("1972-11-05"),
            "correo": "martin.ramirez@uchile.cl",
            "telefono": "965074084",
            "direccion": "Av. Bernardo O'Higgins 340, Santiago, Región Metropolitana, Chile"
        },
        "datos_academicos": {
            "anio_contratacion": 2005,
            "departamento": "MAT",
            "cargo": ["Investigador Principal", "Profesor Titular"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Matemáticas",
            "areas_de_especializacion": ["Teoría de números algebraica", "Geometría algebraica", "Códigos correctores de errores"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo_curso": "MAT102",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "MAT117",
                "anio": 2023,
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
                "codigo_curso": "MAT101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "MAT103",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "anio": 2020,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "MAT105",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "MAT107",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Taller",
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
                "codigo_curso": "MAT116",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "MAT117",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "MAT125",
                "anio": 2021,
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
            },
            {
                "codigo_curso": "MAT135",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "MAT136",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
        "horarios": [],
        "proyectos_investigacion": [
            {
                "titulo": "Estudio de las curvas elípticas sobre cuerpos finitos y sus aplicaciones en criptografía",
                "anio": 2022,
                "financiamiento": "Fondecyt",
                "estado": "En curso"
            }
        ],
        "publicaciones": [
            {
                "titulo": "On the distribution of points on certain hyperelliptic curves",
                "anio": 2010,
                "revista": "Journal of Number Theory"
            },
            {
                "titulo": "Algebraic curves over finite fields with many rational points",
                "anio": 2015,
                "revista": "Finite Fields and Their Applications"
            },
            {
                "titulo": "Codes from algebraic curves and their applications",
                "anio": 2018,
                "libro": "Handbook of Coding Theory"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Jorge Luis Borges
    {
        "rut": "6692662-1",
        "datos_personales": {
            "nombre": "Jorge Luis Borges",
            "fecha_nacimiento": ISODate("1899-09-24"),
            "correo": "jorgeluisborges@argentina.com",
            "telefono": "928221652",
            "direccion": "Buenos Aires, Argentina"
        },
        "datos_academicos": {
            "anio_contratacion": 1955,
            "departamento": "PEL",
            "cargo": ["Profesor", "Escritor"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Letras",
            "areas_de_especializacion": ["Literatura hispanoamericana", "Ficción corta", "Poesía", "Ensayo"],
            "categoria": "Profesor Titular"
        },
        "cursos": [
            {
                "codigo_curso": "PEL136",
                "anio": 2023,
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
                "codigo_curso": "PEL100",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "PEL105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "PEL106",
                "anio": 2022,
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
                "codigo_curso": "PEL107",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEL112",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEL113",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEL115",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "PEL120",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario",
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
            }
        ],
        "horarios": [
            {
                "dia": "Miércoles",
                "bloque_horario": [3, 4, 5],
                "codigo_curso": "PEL136",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            }
        ],
        "obras": [
            {
                "titulo": "Ficciones",
                "anio": 1944,
                "genero": "Cuento"
            },
            {
                "titulo": "El Aleph",
                "anio": 1949,
                "genero": "Cuento"
            }
        ],
        "premios": [
            {
                "nombre": "Premio Miguel de Cervantes",
                "anio": 1980
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // María Teresa Ruiz
    {
        "rut": "8178061-7",
        "datos_personales": {
            "nombre": "María Teresa Ruiz",
            "fecha_nacimiento": ISODate("1953-07-24"),
            "correo": "maria.ruiz@uchile.cl",
            "telefono": "956206032",
            "direccion": "Santiago, Chile"
        },
        "datos_academicos": {
            "anio_contratacion": 1985,
            "departamento": "PED",
            "cargo": ["Profesora Titular", "Investigadora"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Educación",
            "areas_de_especializacion": ["Pedagogía crítica", "Educación inclusiva", "Formación docente"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo_curso": "PED106",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "PED111",
                "anio": 2023,
                "semestre": 2,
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
                "codigo_curso": "PED100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "PED101",
                "anio": 2020,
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
                "codigo_curso": "PED101",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PED101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "PED101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PED102",
                "anio": 2020,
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
                "codigo_curso": "PED102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "PED102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "PED103",
                "anio": 2021,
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
                "codigo_curso": "PED103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "PED104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "PED105",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PED105",
                "anio": 2021,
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
                "codigo_curso": "PED106",
                "anio": 2020,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "PED106",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "PED106",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "PED107",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "PED107",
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
                "codigo_curso": "PED107",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "PED108",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "PED108",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PED109",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "PED109",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "PED110",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "PED110",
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
                "codigo_curso": "PED111",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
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
            }
        ],
        "horarios": [
            {
                "dia": "Martes",
                "bloque_horario": [1, 3],
                "codigo_curso": "PED106",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [3, 4],
                "codigo_curso": "PED111",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            }
        ],
        "proyectos_investigacion": [
            {
                "titulo": "Impacto de la pandemia en la formación docente inicial",
                "anio": 2020,
                "financiamiento": "Fondecyt",
                "estado": "Finalizado"
            }
        ],
        "publicaciones": [
            {
                "titulo": "La inclusión educativa en Chile: desafíos y oportunidades",
                "anio": 2018,
                "editorial": "LOM",
                "tipo_publicacion": "Libro"
            },
            {
                "titulo": "Pedagogía crítica y transformación social",
                "anio": 2022,
                "revista": "Revista de Educación",
                "volumen": 55,
                "numero": 2,
                "paginas": "123-145"
            }
        ],
        "direcciones_tesis": [
            {
                "nombre_estudiante": "Juan Pérez",
                "titulo_tesis": "La participación estudiantil en la toma de decisiones escolares",
                "anio": 2022
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ana María Gutiérrez
    {
        "rut": "9854746-0",
        "datos_personales": {
            "nombre": "Ana María Gutiérrez",
            "fecha_nacimiento": ISODate("1970-11-05"),
            "correo": "ana.gutierrez@uc.cl",
            "telefono": "975218870",
            "direccion": "Santiago, Chile"
        },
        "datos_academicos": {
            "anio_contratacion": 2000,
            "departamento": "AVI",
            "cargo": ["Profesora Titular", "Artista Visual"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Artes Visuales",
            "areas_de_especializacion": ["Arte contemporáneo", "Performance", "Videoarte", "Teoría del arte"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo_curso": "AVI132",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "AVI133",
                "anio": 2023,
                "semestre": 2,
                "secciones": null,
                "modalidad": "Taller",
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
                "codigo_curso": "AVI100",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "AVI100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "AVI101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "AVI102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "AVI103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "AVI105",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "AVI106",
                "anio": 2020,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "AVI107",
                "anio": 2020,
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
                "codigo_curso": "AVI107",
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
                "codigo_curso": "AVI108",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI108",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI110",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "AVI111",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "AVI112",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "AVI113",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI114",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "AVI115",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "AVI116",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "AVI117",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "AVI118",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI119",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AVI121",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "AVI123",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AVI124",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "AVI125",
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
                "codigo_curso": "AVI127",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AVI129",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI132",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "AVI133",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "AVI135",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AVI137",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "AVI141",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AVI143",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Taller",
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
                "dia": "Miércoles",
                "bloque_horario": [],
                "codigo_curso": "AVI132",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Viernes",
                "bloque_horario": [],
                "codigo_curso": "AVI133",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            }
        ],
        "exposiciones_individuales": [
            {
                "titulo": "Cuerpos en tránsito",
                "anio": 2015,
                "lugar": "Galería Nacional de Bellas Artes, Santiago"
            }
        ],
        "participaciones_colectivas": [
            {
                "titulo": "Bienal de Santiago",
                "anio": 2019,
                "lugar": "Santiago"
            }
        ],
        "proyectos_investigacion": [
            {
                "titulo": "El cuerpo como medio expresivo en el arte contemporáneo",
                "anio": 2021,
                "financiamiento": "FONDART",
                "estado": "Finalizado"
            }
        ],
        "publicaciones": [
            {
                "titulo": "Performance y política en Chile",
                "anio": 2017,
                "editorial": "Universidad de Chile",
                "tipo_publicacion": "Libro"
            }
        ],
        "direcciones_tesis": [
            {
                "nombre_estudiante": "Sofía Ramírez",
                "titulo_tesis": "La videoinstalación como herramienta de activismo feminista",
                "anio": 2022
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedro Ramírez
    {
        "rut": "7515374-0",
        "datos_personales": {
            "nombre": "Pedro Ramírez",
            "fecha_nacimiento": ISODate("1975-03-21"),
            "correo": "pedro.ramirez@uchile.cl",
            "telefono": "963630680",
            "direccion": "Santiago, Chile"
        },
        "datos_academicos": {
            "anio_contratacion": 2010,
            "departamento": "AST",
            "cargo": ["Investigador Principal", "Profesor Asociado"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Astrofísica",
            "areas_de_especializacion": ["Galaxias activas", "Agujeros negros supermasivos", "Cosmología observacional"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo_curso": "AST106",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AST101",
                "anio": 2020,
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
                "codigo_curso": "AST101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "AST102",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "AST102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "AST103",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AST104",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST104",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST105",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AST105",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST106",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "AST106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "AST107",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AST107",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AST108",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "AST109",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "AST109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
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
                "codigo_curso": "AST110",
                "anio": 2022,
                "semestre": 1,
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
                "codigo_curso": "AST111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "AST112",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
            }
        ],
        "horarios": [],
        "proyectos_investigacion": [
            {
                "titulo": "Formación y evolución de los agujeros negros supermasivos",
                "anio": 2018,
                "financiamiento": "Fondecyt",
                "estado": "En curso"
            }
        ],
        "publicaciones": [
            {
                "titulo": "La relación entre los agujeros negros supermasivos y las galaxias anfitrionas",
                "anio": 2015,
                "revista": "Astrophysical Journal",
                "volumen": 800,
                "numero": 2,
                "paginas": "123-145"
            }
        ],
        "observatorios": [
            {
                "nombre": "Observatorio Paranal",
                "telescopio": "Very Large Telescope (VLT)"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Frederick Taylor
    {
        "rut": "22038728-3",
        "datos_personales": {
            "nombre": "Frederick Taylor",
            "fecha_nacimiento": ISODate("1981-01-16"),
            "correo": "frederick_taylor@universidad.cl",
            "telefono": "919410895",
            "direccion": "Departamento de Industrial"
        },
        "datos_academicos": {
            "anio_contratacion": 2018,
            "departamento": "IND",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctor en Industrial",
            "areas_de_especializacion": ["Industrial"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo_curso": "IND100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "IND103",
                "anio": 2023,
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
                "codigo_curso": "IND100",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "IND102",
                "anio": 2021,
                "semestre": 2,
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
                "codigo_curso": "IND104",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "IND105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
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
                "codigo_curso": "IND106",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "IND107",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "IND109",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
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
                "codigo_curso": "IND111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "IND113",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "IND115",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
            }
        ],
        "horarios": [
            {
                "dia": "Martes",
                "bloque_horario": [7, 8],
                "codigo_curso": "IND100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [7, 8],
                "codigo_curso": "IND100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Viernes",
                "bloque_horario": [3, 4],
                "codigo_curso": "IND103",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            }
        ],
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Tecnologías de la información",
                "anio": 2022,
                "revista": "Revista de Industrial",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Emmy Noether
    {
        "rut": "19927431-7",
        "datos_personales": {
            "nombre": "Emmy Noether",
            "fecha_nacimiento": ISODate("1960-02-27"),
            "correo": "emmy_noether@universidad.cl",
            "telefono": "933356315",
            "direccion": "Departamento de Matemáticas"
        },
        "datos_academicos": {
            "anio_contratacion": 2022,
            "departamento": "MAT",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Matemáticas",
            "areas_de_especializacion": ["Matemáticas"],
            "categoria": "Profesor Invitado"
        },
        "cursos": [
            {
                "codigo_curso": "MAT100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "MAT103",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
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
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "semestre": 1,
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
                "codigo_curso": "MAT108",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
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
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "MAT116",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "MAT118",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Taller",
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
                "codigo_curso": "MAT132",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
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
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "dia": "Martes",
                "bloque_horario": [5, 6],
                "codigo_curso": "MAT100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [5, 6],
                "codigo_curso": "MAT100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Jueves",
                "bloque_horario": [3, 4],
                "codigo_curso": "MAT103",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            },
            {
                "dia": "Lunes",
                "bloque_horario": [1, 2],
                "codigo_curso": "MAT103",
                "anio": 2023,
                "semestre": 2,
                "seccion": 2
            }
        ],
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Introducción a las Matemáticas",
                "anio": 2022,
                "revista": "Revista de Matemáticas",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Alexander Fleming
    {
        "rut": "19853871-K",
        "datos_personales": {
            "nombre": "Alexander Fleming",
            "fecha_nacimiento": ISODate("1965-03-18"),
            "correo": "alexander_fleming@universidad.cl",
            "telefono": "919306006",
            "direccion": "Departamento de Biología"
        },
        "datos_academicos": {
            "anio_contratacion": 2017,
            "departamento": "BIO",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Biología",
            "areas_de_especializacion": ["Biología"],
            "categoria": "Profesor Titular"
        },
        "cursos": [
            {
                "codigo_curso": "BIO100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO103",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO101",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "BIO101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "BIO103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO106",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO107",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "BIO108",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "BIO109",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO110",
                "anio": 2022,
                "semestre": 1,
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
                "codigo_curso": "BIO112",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO114",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "BIO115",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO117",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "BIO119",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "BIO121",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO125",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "BIO129",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Taller",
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
            }
        ],
        "horarios": [
            {
                "dia": "Martes",
                "bloque_horario": [1, 2],
                "codigo_curso": "BIO100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Lunes",
                "bloque_horario": [5, 6],
                "codigo_curso": "BIO100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [3, 4],
                "codigo_curso": "BIO103",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            }
        ],
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Introducción a la Biología",
                "anio": 2022,
                "revista": "Revista de Biología",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Erwin Schrödinger
    {
        "rut": "20130684-1",
        "datos_personales": {
            "nombre": "Erwin Schrödinger",
            "fecha_nacimiento": ISODate("1959-12-24"),
            "correo": "erwin_schrodinger@universidad.cl",
            "telefono": "974286694",
            "direccion": "Departamento de Física"
        },
        "datos_academicos": {
            "anio_contratacion": 2010,
            "departamento": "FIS",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Física",
            "areas_de_especializacion": ["Física"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "FIS100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS103",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "FIS102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "FIS103",
                "anio": 2020,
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
                "codigo_curso": "FIS103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS104",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "FIS104",
                "anio": 2023,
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
                "codigo_curso": "FIS105",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "FIS106",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "FIS106",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "FIS107",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "FIS108",
                "anio": 2020,
                "semestre": 2,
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
                "codigo_curso": "FIS108",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS109",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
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
                "codigo_curso": "FIS110",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "FIS111",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS112",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS114",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "FIS115",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "FIS116",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "FIS118",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "FIS119",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FIS122",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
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
            }
        ],
        "horarios": [
            {
                "dia": "Lunes",
                "bloque_horario": [3, 4],
                "codigo_curso": "FIS100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Viernes",
                "bloque_horario": [3, 4],
                "codigo_curso": "FIS103",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            }
        ],
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Introducción a la Física",
                "anio": 2022,
                "revista": "Revista de Física",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dennis Ritchie
    {
        "rut": "20073348-7",
        "datos_personales": {
            "nombre": "Dennis Ritchie",
            "fecha_nacimiento": ISODate("1984-10-09"),
            "correo": "dennis_ritchie@universidad.cl",
            "telefono": "928697976",
            "direccion": "Departamento de Informática"
        },
        "datos_academicos": {
            "anio_contratacion": 2022,
            "departamento": "INF",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctor en Informática",
            "areas_de_especializacion": ["Informática"],
            "categoria": "Profesor Adjunto"
        },
        "cursos": [
            {
                "codigo_curso": "INF100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "INF103",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "INF100",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "INF100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "INF100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "INF101",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "INF101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "INF101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "INF101",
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
                "codigo_curso": "INF101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "INF102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "INF102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "INF102",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "INF106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "dia": "Viernes",
                "bloque_horario": [7, 8],
                "codigo_curso": "INF100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [7, 8],
                "codigo_curso": "INF100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Lunes",
                "bloque_horario": [5, 6],
                "codigo_curso": "INF103",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [3, 4],
                "codigo_curso": "INF103",
                "anio": 2023,
                "semestre": 2,
                "seccion": 2
            }
        ],
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Introducción a la Programación",
                "anio": 2022,
                "revista": "Revista de Informática",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gabriel García Márquez
    {
        "rut": "25864112-4",
        "datos_personales": {
            "nombre": "Gabriel García Márquez",
            "fecha_nacimiento": ISODate("1970-01-15"),
            "correo": "gabriel_garcia_marquez@universidad.cl",
            "telefono": "930246633",
            "direccion": "Departamento de Artes Literarias"
        },
        "datos_academicos": {
            "anio_contratacion": 2014,
            "departamento": "ALI",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Artes Literarias",
            "areas_de_especializacion": ["Artes Literarias"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "ALI100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "ALI100",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "ALI100",
                "anio": 2022,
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
                "codigo_curso": "ALI100",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "ALI101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "ALI101",
                "anio": 2021,
                "semestre": 2,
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
                "codigo_curso": "ALI101",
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
                "codigo_curso": "ALI101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ALI102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ALI102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "ALI102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ALI103",
                "anio": 2021,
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
                "codigo_curso": "ALI103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "ALI104",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "ALI104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ALI104",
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
                "codigo_curso": "ALI105",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Taller",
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
                "codigo_curso": "ALI106",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "ALI106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "ALI107",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "ALI107",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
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
                "codigo_curso": "ALI108",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "ALI108",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "ALI108",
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
                "codigo_curso": "ALI109",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "ALI109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Taller",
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
                "codigo_curso": "ALI110",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "ALI111",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "ALI111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "ALI111",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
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
                "codigo_curso": "ALI112",
                "anio": 2021,
                "semestre": 2,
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
                "codigo_curso": "ALI112",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ALI113",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "ALI114",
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
                "codigo_curso": "ALI115",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "ALI115",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "ALI116",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "ALI116",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "ALI117",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ALI118",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // William Shakespeare
    {
        "rut": "16657871-K",
        "datos_personales": {
            "nombre": "William Shakespeare",
            "fecha_nacimiento": ISODate("1975-01-15"),
            "correo": "william_shakespeare@universidad.cl",
            "telefono": "962472380",
            "direccion": "Departamento de Artes Teatrales"
        },
        "datos_academicos": {
            "anio_contratacion": 2015,
            "departamento": "ATE",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Artes Teatrales",
            "areas_de_especializacion": ["Artes Teatrales"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "ATE100",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ATE100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "ATE100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "ATE101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "ATE101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Taller",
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
                "codigo_curso": "ATE101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ATE102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ATE102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ATE103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "ATE104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ATE105",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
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
                "codigo_curso": "ATE106",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "ATE107",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "ATE108",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "ATE108",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ATE109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "ATE110",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ATE111",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ATE112",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ATE113",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "ATE114",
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
            },
            {
                "codigo_curso": "ATE121",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "ATE122",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "ATE139",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "ATE139",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "ATE143",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "ATE144",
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // René Descartes
    {
        "rut": "17961936-9",
        "datos_personales": {
            "nombre": "René Descartes",
            "fecha_nacimiento": ISODate("1958-01-15"),
            "correo": "rene_descartes@universidad.cl",
            "telefono": "912871813",
            "direccion": "Departamento de Común"
        },
        "datos_academicos": {
            "anio_contratacion": 2008,
            "departamento": "CBC",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Común",
            "areas_de_especializacion": ["Común"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "CBC100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "CBC100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC101",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC101",
                "anio": 2021,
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
                "codigo_curso": "CBC101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "CBC101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC101",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC102",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "CBC102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "CBC102",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC103",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "CBC103",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC103",
                "anio": 2021,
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
                "codigo_curso": "CBC103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "CBC103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "CBC103",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC104",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC104",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "CBC104",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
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
                "codigo_curso": "CBC104",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC105",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC105",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC106",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC106",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC106",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "CBC106",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC107",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC107",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC107",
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
                "codigo_curso": "CBC107",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC107",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC108",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC108",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC108",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "CBC108",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC108",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC109",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC109",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC109",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "CBC109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC109",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC110",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC110",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CBC111",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "CBC111",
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
                "codigo_curso": "CBC112",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CBC112",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CBC112",
                "anio": 2022,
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Confucio
    {
        "rut": "26191570-7",
        "datos_personales": {
            "nombre": "Confucio",
            "fecha_nacimiento": ISODate("1985-01-15"),
            "correo": "confucio@universidad.cl",
            "telefono": "913740078",
            "direccion": "Departamento de Chino"
        },
        "datos_academicos": {
            "anio_contratacion": 2020,
            "departamento": "CHI",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Chino",
            "areas_de_especializacion": ["Chino"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "CHI100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "CHI101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "CHI102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "CHI103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Taller",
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
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // René Descartes
    {
        "rut": "18336231-3",
        "datos_personales": {
            "nombre": "René Descartes",
            "fecha_nacimiento": ISODate("1982-01-15"),
            "correo": "rene_descartes@universidad.cl",
            "telefono": "991354422",
            "direccion": "Departamento de Común"
        },
        "datos_academicos": {
            "anio_contratacion": 2016,
            "departamento": "CIC",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Común",
            "areas_de_especializacion": ["Común"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "CIC100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CIC100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CIC100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CIC101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CIC101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "CIC101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Taller",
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
                "codigo_curso": "CIC102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "CIC102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "CIC103",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "CIC103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Noam Chomsky
    {
        "rut": "18088680-K",
        "datos_personales": {
            "nombre": "Noam Chomsky",
            "fecha_nacimiento": ISODate("1962-01-15"),
            "correo": "noam_chomsky@universidad.cl",
            "telefono": "970066221",
            "direccion": "Departamento de Ingles"
        },
        "datos_academicos": {
            "anio_contratacion": 2010,
            "departamento": "ENG",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Ingles",
            "areas_de_especializacion": ["Ingles"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "ENG100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "ENG100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "ENG100",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "ENG100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ENG101",
                "anio": 2020,
                "semestre": 2,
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
                "codigo_curso": "ENG101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ENG101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ENG102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "ENG102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ENG102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "ENG102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ENG103",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ENG103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ENG103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ENG104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ENG105",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "ENG105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Adam Smith
    {
        "rut": "12720361-K",
        "datos_personales": {
            "nombre": "Adam Smith",
            "fecha_nacimiento": ISODate("1956-01-15"),
            "correo": "adam_smith@universidad.cl",
            "telefono": "963453132",
            "direccion": "Departamento de Economía"
        },
        "datos_academicos": {
            "anio_contratacion": 2015,
            "departamento": "FEN",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Economía",
            "areas_de_especializacion": ["Economía"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "FEN100",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FEN100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FEN101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FEN101",
                "anio": 2022,
                "semestre": 1,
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
                "codigo_curso": "FEN101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "FEN102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "FEN102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FEN103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "FEN104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FEN105",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FEN106",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FEN107",
                "anio": 2022,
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
                "codigo_curso": "FEN108",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FEN109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "FEN110",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "FEN111",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "FEN112",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "FEN119",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Victor Hugo
    {
        "rut": "19001845-8",
        "datos_personales": {
            "nombre": "Victor Hugo",
            "fecha_nacimiento": ISODate("1951-01-15"),
            "correo": "victor_hugo@universidad.cl",
            "telefono": "977867728",
            "direccion": "Departamento de Frances"
        },
        "datos_academicos": {
            "anio_contratacion": 2016,
            "departamento": "FRA",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Frances",
            "areas_de_especializacion": ["Frances"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "FRA100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "FRA100",
                "anio": 2022,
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
                "codigo_curso": "FRA101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "FRA101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "FRA102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "FRA103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Johann Wolfgang von Goethe
    {
        "rut": "10864638-1",
        "datos_personales": {
            "nombre": "Johann Wolfgang von Goethe",
            "fecha_nacimiento": ISODate("1977-01-15"),
            "correo": "johann_wolfgang_von_goethe@universidad.cl",
            "telefono": "998115205",
            "direccion": "Departamento de Aleman"
        },
        "datos_academicos": {
            "anio_contratacion": 2015,
            "departamento": "GER",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Aleman",
            "areas_de_especializacion": ["Aleman"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "GER100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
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
                "codigo_curso": "GER101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gustave Eiffel
    {
        "rut": "18393864-9",
        "datos_personales": {
            "nombre": "Gustave Eiffel",
            "fecha_nacimiento": ISODate("1982-01-15"),
            "correo": "gustave_eiffel@universidad.cl",
            "telefono": "951309941",
            "direccion": "Departamento de Civil"
        },
        "datos_academicos": {
            "anio_contratacion": 2019,
            "departamento": "ICV",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Civil",
            "areas_de_especializacion": ["Civil"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "ICV100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ICV100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "ICV101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ICV101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ICV102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ICV102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "ICV103",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ICV103",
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
                "codigo_curso": "ICV104",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ICV104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "ICV105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "ICV105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "ICV106",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "ICV106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "ICV107",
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
                "codigo_curso": "ICV108",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ICV109",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ICV110",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "ICV111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "ICV112",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "ICV113",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "ICV114",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ICV115",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "ICV116",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "ICV117",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nikola Tesla
    {
        "rut": "20968696-1",
        "datos_personales": {
            "nombre": "Nikola Tesla",
            "fecha_nacimiento": ISODate("1960-01-15"),
            "correo": "nikola_tesla@universidad.cl",
            "telefono": "946109495",
            "direccion": "Departamento de Electrónica"
        },
        "datos_academicos": {
            "anio_contratacion": 2015,
            "departamento": "IEL",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Electrónica",
            "areas_de_especializacion": ["Electrónica"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "IEL100",
                "anio": 2021,
                "semestre": 1,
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
                "codigo_curso": "IEL100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "IEL100",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "IEL101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "IEL101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "IEL102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "IEL102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "IEL103",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "IEL103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "IEL104",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "IEL104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "IEL105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "IEL105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "IEL106",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "IEL106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "IEL107",
                "anio": 2022,
                "semestre": 1,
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
                "codigo_curso": "IEL108",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "IEL109",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "IEL110",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Taller",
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
                "codigo_curso": "IEL111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "IEL112",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "IEL113",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nikolaus Otto
    {
        "rut": "22299439-K",
        "datos_personales": {
            "nombre": "Nikolaus Otto",
            "fecha_nacimiento": ISODate("1965-01-15"),
            "correo": "nikolaus_otto@universidad.cl",
            "telefono": "937543830",
            "direccion": "Departamento de Mecanica"
        },
        "datos_academicos": {
            "anio_contratacion": 2011,
            "departamento": "MEC",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Mecanica",
            "areas_de_especializacion": ["Mecanica"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "MEC100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "MEC100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "MEC101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "MEC101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "MEC102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "MEC102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "MEC103",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "MEC103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "MEC104",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "MEC104",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "MEC105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "MEC105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "MEC106",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "MEC106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "MEC107",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "MEC108",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "MEC109",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "MEC110",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "MEC111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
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
                "codigo_curso": "MEC112",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "MEC113",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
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
                "codigo_curso": "MEC114",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "MEC115",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "MEC116",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pierre de Coubertin
    {
        "rut": "20902826-3",
        "datos_personales": {
            "nombre": "Pierre de Coubertin",
            "fecha_nacimiento": ISODate("1955-01-15"),
            "correo": "pierre_de_coubertin@universidad.cl",
            "telefono": "929024111",
            "direccion": "Departamento de Educacion Fisica"
        },
        "datos_academicos": {
            "anio_contratacion": 2019,
            "departamento": "PEF",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Educacion Fisica",
            "areas_de_especializacion": ["Educacion Fisica"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "PEF100",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "PEF100",
                "anio": 2020,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "PEF100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEF101",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "PEF101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "PEF101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "PEF102",
                "anio": 2020,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "PEF102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "PEF103",
                "anio": 2020,
                "semestre": 1,
                "secciones": [1],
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
                "codigo_curso": "PEF103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "PEF104",
                "anio": 2020,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "PEF104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "PEF105",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "PEF105",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "PEF106",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "PEF106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "PEF108",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "PEF109",
                "anio": 2021,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "PEF110",
                "anio": 2020,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "PEF111",
                "anio": 2021,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEF112",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "PEF113",
                "anio": 2022,
                "semestre": 1,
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
                "codigo_curso": "PEF119",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEF119",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Seminario",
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
                "codigo_curso": "PEF120",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEF121",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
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
                "codigo_curso": "PEF122",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEF123",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "PEF124",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "PEF125",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEF126",
                "anio": 2022,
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // George Pólya
    {
        "rut": "12485806-2",
        "datos_personales": {
            "nombre": "George Pólya",
            "fecha_nacimiento": ISODate("1974-01-15"),
            "correo": "george_polya@universidad.cl",
            "telefono": "989077952",
            "direccion": "Departamento de Matemáticas"
        },
        "datos_academicos": {
            "anio_contratacion": 2009,
            "departamento": "PEM",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Matemáticas",
            "areas_de_especializacion": ["Matemáticas"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "PEM100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEM100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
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
                "codigo_curso": "PEM101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1],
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
                "codigo_curso": "PEM101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "PEM102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "PEM102",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "PEM103",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "PEM104",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "PEM104",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "PEM105",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "PEM105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "PEM106",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Seminario",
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
                "codigo_curso": "PEM107",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
            }
        ],
        "horarios": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dmitri Mendeléyev
    {
        "rut": "12272095-0",
        "datos_personales": {
            "nombre": "Dmitri Mendeléyev",
            "fecha_nacimiento": ISODate("1980-01-15"),
            "correo": "dmitri_mendeleyev@universidad.cl",
            "telefono": "984802452",
            "direccion": "Departamento de Química"
        },
        "datos_academicos": {
            "anio_contratacion": 2018,
            "departamento": "QUI",
            "cargo": ["Académico"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Química",
            "areas_de_especializacion": ["Química"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo_curso": "QUI100",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "QUI100",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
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
                "codigo_curso": "QUI100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI101",
                "anio": 2020,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI101",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "QUI101",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI101",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2, 3],
                "modalidad": "Taller",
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
                "codigo_curso": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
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
                "codigo_curso": "QUI101",
                "anio": 2023,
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
                "codigo_curso": "QUI102",
                "anio": 2021,
                "semestre": 1,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI102",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "QUI102",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "QUI102",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario",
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
                "codigo_curso": "QUI103",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "QUI103",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI103",
                "anio": 2023,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Taller",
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
                "codigo_curso": "QUI104",
                "anio": 2021,
                "semestre": 1,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI104",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI104",
                "anio": 2023,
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
                "codigo_curso": "QUI105",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI105",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "QUI105",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "QUI106",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "QUI106",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "QUI106",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI107",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "QUI107",
                "anio": 2022,
                "semestre": 2,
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
                "codigo_curso": "QUI107",
                "anio": 2023,
                "semestre": 2,
                "secciones": [3],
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
                "codigo_curso": "QUI108",
                "anio": 2021,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI108",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "QUI108",
                "anio": 2023,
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
                "codigo_curso": "QUI109",
                "anio": 2021,
                "semestre": 2,
                "secciones": [2, 3],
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
                "codigo_curso": "QUI109",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2, 3],
                "modalidad": "Seminario",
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
                "codigo_curso": "QUI109",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller",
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
                "codigo_curso": "QUI110",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Virtual",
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
                "codigo_curso": "QUI111",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Seminario",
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
                "codigo_curso": "QUI112",
                "anio": 2022,
                "semestre": 1,
                "secciones": [2],
                "modalidad": "Híbrida",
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
                "codigo_curso": "QUI113",
                "anio": 2022,
                "semestre": 1,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "QUI114",
                "anio": 2022,
                "semestre": 1,
                "secciones": [1, 2],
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
                "codigo_curso": "QUI115",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 2],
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
                "codigo_curso": "QUI116",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "QUI117",
                "anio": 2022,
                "semestre": 2,
                "secciones": [2],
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
                "codigo_curso": "QUI118",
                "anio": 2022,
                "semestre": 2,
                "secciones": [3],
                "modalidad": "Híbrida",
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
                "codigo_curso": "QUI119",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1, 3],
                "modalidad": "Virtual",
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
            }
        ],
        "horarios": []
    }
])

/*-------------------------------------------------------------------------------*/

db.docentes.deleteMany({})