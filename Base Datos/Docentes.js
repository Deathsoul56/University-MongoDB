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
            "departamento": "Ciencias Naturales",
            "cargo": ["Profesora", "Investigadora"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctora en Física",
            "areas_de_especializacion": ["Física", "Química", "Radioactividad"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo": "FIS122",
                "anio": 2022,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual"
            },
            {
                "codigo": "QUI117",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Presencial"
            }
        ],
        "horarios": [
            {
                "dia": "Miércoles",
                "bloque_horario": [3, 4, 5],
                "codigo": "FIS122",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [1, 2],
                "codigo": "QUI117",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Viernes",
                "bloque_horario": [1, 2],
                "codigo": "QUI117",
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
            "departamento": "Humanidades",
            "cargo": ["Profesora", "Escritora"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Licenciatura en Letras",
            "areas_de_especializacion": ["Literatura", "Feminismo", "Psicología"],
            "categoria": "Profesor Adjunto"
        },
        "cursos": [
            {
                "codigo": "PIN111",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida"
            },
            {
                "codigo": "ALI123",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Presencial"
            }
        ],
        "horarios": [
            {
                "dia": "Martes",
                "bloque_horario": [3, 4, 5],
                "codigo": "PIN111",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [1, 2],
                "codigo": "PIN111",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Viernes",
                "bloque_horario": [3, 4],
                "codigo": "ALI123",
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
            "departamento": "Artes Visuales",
            "cargo": ["Profesor", "Artista"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Autodidacta",
            "areas_de_especializacion": ["Pintura", "Escultura", "Cerámica"],
            "categoria": "Profesor Invitado"
        },
        "cursos": [
            {
                "codigo": "AVI128",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Presencial"
            },
            {
                "codigo": "AVI108",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Taller"
            }
        ],
        "horarios": [
            {
                "dia": "Lunes",
                "bloque_horario": [3, 4, 5],
                "codigo": "AVI128",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [1, 2, 3, 4, 5],
                "codigo": "AVI108",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            },
            {
                "dia": "Viernes",
                "bloque_horario": [1, 2, 3, 4, 5],
                "codigo": "AVI108",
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
            "departamento": "Física Teórica",
            "cargo": ["Profesor Emérito", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Física",
            "areas_de_especializacion": ["Física Teórica", "Relatividad", "Mecánica Cuántica"],
            "categoria": "Profesor Emérito"
        },
        "cursos": [
            {
                "codigo": "FIS123",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Presencial"
            },
            {
                "codigo": "FIS116",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Presencial"
            }
        ],
        "horarios": null,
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
            "departamento": "Biofísica",
            "cargo": ["Investigadora Principal", "Profesora Asociada"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Química Física",
            "areas_de_especializacion": ["Cristalografía de rayos X", "Estructura del ADN", "Virología"],
            "categoria": "Profesor Investigador"
        },
        "cursos": [
            {
                "codigo": "BIO114",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Presencial"
            },
            {
                "codigo": "BIO120",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida"
            }
        ],
        "horarios": [
            {
                "dia": "Lunes",
                "bloque_horario": [2, 3],
                "codigo": "BIO114",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [4, 5],
                "codigo": "BIO114",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Jueves",
                "bloque_horario": [1, 2, 3],
                "codigo": "BIO120",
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
            "departamento": "Física Teórica y Matemática Aplicada",
            "cargo": ["Profesor Lucasiano de Matemáticas", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Física Teórica",
            "areas_de_especializacion": ["Cosmología", "Relatividad General", "Agujeros Negros", "Física Cuántica"],
            "categoria": "Profesor Emérito"
        },
        "cursos": [
            {
                "codigo": "AST112",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual"
            },
            {
                "codigo": "AST107",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual"
            }
        ],
        "horarios": null,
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
            "departamento": "Primatología y Antropología",
            "cargo": ["Profesora Visitante", "Investigadora"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctora en Etología",
            "areas_de_especializacion": ["Primatología", "Conservación", "Comportamiento Animal", "Antropología"],
            "categoria": "Profesor Honorario"
        },
        "cursos": [
            {
                "codigo": "BIO109",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida"
            },
            {
                "codigo": "FIL100",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual"
            }
        ],
        "horarios": null,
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
            "departamento": "Genómica y Biología Sintética",
            "cargo": ["Investigador Principal", "Profesor Adjunto"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Fisiología y Farmacología",
            "areas_de_especializacion": ["Genómica", "Biología Sintética", "Microbiología", "Biotecnología"],
            "categoria": "Profesor Investigador"
        },
        "cursos": [
            {
                "codigo": "BIO117",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Híbrida"
            },
            {
                "codigo": "BIO116",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Virtual"
            }
        ],
        "horarios": null,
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
            "departamento": "Ingeniería Industrial",
            "cargo": ["Investigadora Principal", "Profesora Asociada"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Ciencias de la Ingeniería",
            "areas_de_especializacion": ["Procesos Industriales", "Optimización de Sistemas", "Industria 4.0", "Gestión de Operaciones"],
            "categoria": "Profesor Investigador"
        },
        "cursos": [
            {
                "codigo": "IND118",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Presencial"
            },
            {
                "codigo": "IND100",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida"
            }
        ],
        "horarios": null,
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
            "departamento": "Música",
            "cargo": ["Profesora", "Compositora"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Música",
            "areas_de_especializacion": ["Teoría musical", "Composición electroacústica", "Música contemporánea", "Análisis musical"],
            "categoria": "Profesor Asistente"
        },
        "cursos": [
            {
                "codigo": "AMU104",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Presencial"
            },
            {
                "codigo": "ATE150",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller"
            }
        ],
        "horarios": [
            {
                "dia": "Martes",
                "bloque_horario": [3, 4, 5],
                "codigo": "AMU104",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [1, 2, 3, 4, 5],
                "codigo": "ATE150",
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
            "departamento": "Matemáticas",
            "cargo": ["Investigador Principal", "Profesor Titular"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Matemáticas",
            "areas_de_especializacion": ["Teoría de números algebraica", "Geometría algebraica", "Códigos correctores de errores"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo": "MAT102",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario"
            },
            {
                "codigo": "MAT117",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario"
            }
        ],
        "horarios": null,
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
            "departamento": "Humanidades",
            "cargo": ["Profesor", "Escritor"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Letras",
            "areas_de_especializacion": ["Literatura hispanoamericana", "Ficción corta", "Poesía", "Ensayo"],
            "categoria": "Profesor Titular"
        },
        "cursos": [
            {
                "codigo": "PEL136",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Presencial"
            }
        ],
        "horarios": [
            {
                "dia": "Miércoles",
                "bloque_horario": [3, 4, 5],
                "codigo": "PEL136",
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
            "departamento": "Educación",
            "cargo": ["Profesora Titular", "Investigadora"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Educación",
            "areas_de_especializacion": ["Pedagogía crítica", "Educación inclusiva", "Formación docente"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo": "PED106",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario"
            },
            {
                "codigo": "PED111",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Taller"
            }
        ],
        "horarios": [
            {
                "dia": "Martes",
                "bloque_horario": [1, 3],
                "codigo": "PED106",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [3, 4],
                "codigo": "PED111",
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
            "departamento": "Artes Visuales",
            "cargo": ["Profesora Titular", "Artista Visual"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctora en Artes Visuales",
            "areas_de_especializacion": ["Arte contemporáneo", "Performance", "Videoarte", "Teoría del arte"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo": "AVI132",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario"
            },
            {
                "codigo": "AVI133",
                "anio": 2023,
                "semestre": 2,
                "secciones": null,
                "modalidad": "Taller"
            }
        ],
        "horarios": [
            {
                "dia": "Miércoles",
                "bloque_horario": [],
                "codigo": "AVI132",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Viernes",
                "bloque_horario": [],
                "codigo": "AVI133",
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
            "departamento": "Astronomía",
            "cargo": ["Investigador Principal", "Profesor Asociado"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Astrofísica",
            "areas_de_especializacion": ["Galaxias activas", "Agujeros negros supermasivos", "Cosmología observacional"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo": "AST106",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Seminario"
            }
        ],
        "horarios": null,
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
            "departamento": "Industrial",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctor en Industrial",
            "areas_de_especializacion": ["Industrial"],
            "categoria": "Investigador Senior"
        },
        "cursos": [
            {
                "codigo": "IND100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida"
            },
            {
                "codigo": "IND103",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Presencial"
            }
        ],
        "horarios": [
            {
                "dia": "Martes",
                "bloque_horario": [7, 8],
                "codigo": "IND100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [7, 8],
                "codigo": "IND100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Viernes",
                "bloque_horario": [3, 4],
                "codigo": "IND103",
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
            "departamento": "Matemáticas",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Matemáticas",
            "areas_de_especializacion": ["Matemáticas"],
            "categoria": "Profesor Invitado"
        },
        "cursos": [
            {
                "codigo": "MAT100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida"
            },
            {
                "codigo": "MAT103",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Híbrida"
            }
        ],
        "horarios": [
            {
                "dia": "Martes",
                "bloque_horario": [5, 6],
                "codigo": "MAT100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [5, 6],
                "codigo": "MAT100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Jueves",
                "bloque_horario": [3, 4],
                "codigo": "MAT103",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            },
            {
                "dia": "Lunes",
                "bloque_horario": [1, 2],
                "codigo": "MAT103",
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
            "departamento": "Biología",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Biología",
            "areas_de_especializacion": ["Biología"],
            "categoria": "Profesor Titular"
        },
        "cursos": [
            {
                "codigo": "BIO100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Virtual"
            },
            {
                "codigo": "BIO103",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Seminario"
            }
        ],
        "horarios": [
            {
                "dia": "Martes",
                "bloque_horario": [1, 2],
                "codigo": "BIO100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Lunes",
                "bloque_horario": [5, 6],
                "codigo": "BIO100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [3, 4],
                "codigo": "BIO103",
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
            "departamento": "Física",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Física",
            "areas_de_especializacion": ["Física"],
            "categoria": "Profesor Asociado"
        },
        "cursos": [
            {
                "codigo": "FIS100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1],
                "modalidad": "Virtual"
            },
            {
                "codigo": "FIS103",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1],
                "modalidad": "Híbrida"
            }
        ],
        "horarios": [
            {
                "dia": "Lunes",
                "bloque_horario": [3, 4],
                "codigo": "FIS100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Viernes",
                "bloque_horario": [3, 4],
                "codigo": "FIS103",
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
            "departamento": "Informática",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctor en Informática",
            "areas_de_especializacion": ["Informática"],
            "categoria": "Profesor Adjunto"
        },
        "cursos": [
            {
                "codigo": "INF100",
                "anio": 2023,
                "semestre": 1,
                "secciones": [1, 2],
                "modalidad": "Híbrida"
            },
            {
                "codigo": "INF103",
                "anio": 2023,
                "semestre": 2,
                "secciones": [1, 2],
                "modalidad": "Seminario"
            }
        ],
        "horarios": [
            {
                "dia": "Viernes",
                "bloque_horario": [7, 8],
                "codigo": "INF100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 1
            },
            {
                "dia": "Jueves",
                "bloque_horario": [7, 8],
                "codigo": "INF100",
                "anio": 2023,
                "semestre": 1,
                "seccion": 2
            },
            {
                "dia": "Lunes",
                "bloque_horario": [5, 6],
                "codigo": "INF103",
                "anio": 2023,
                "semestre": 2,
                "seccion": 1
            },
            {
                "dia": "Miércoles",
                "bloque_horario": [3, 4],
                "codigo": "INF103",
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
    }
])

/*-------------------------------------------------------------------------------*/

db.docentes.deleteMany({})