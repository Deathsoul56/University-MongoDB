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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bernhard Riemann
    {
        "rut": "15353897-2",
        "datos_personales": {
            "nombre": "Bernhard Riemann",
            "fecha_nacimiento": ISODate("1985-08-05"),
            "correo": "bernhard_riemann@universidad.cl",
            "telefono": "969017042",
            "direccion": "Departamento de Matemáticas"
        },
        "datos_academicos": {
            "anio_contratacion": 2010,
            "departamento": "MAT",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Matemáticas",
            "areas_de_especializacion": ["Matemáticas"],
            "categoria": "Profesor Asociado"
        },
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
    // Dr. Moreau
    {
        "rut": "15715770-1",
        "datos_personales": {
            "nombre": "Dr. Moreau",
            "fecha_nacimiento": ISODate("1974-01-12"),
            "correo": "dr_moreau@universidad.cl",
            "telefono": "936142855",
            "direccion": "Departamento de Biología"
        },
        "datos_academicos": {
            "anio_contratacion": 2018,
            "departamento": "BIO",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctor en Biología",
            "areas_de_especializacion": ["Biología"],
            "categoria": "Profesor Asistente"
        },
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
    // Paul Halmos
    {
        "rut": "15465035-0",
        "datos_personales": {
            "nombre": "Paul Halmos",
            "fecha_nacimiento": ISODate("1980-10-26"),
            "correo": "paul_halmos@universidad.cl",
            "telefono": "941430054",
            "direccion": "Departamento de Matemáticas"
        },
        "datos_academicos": {
            "anio_contratacion": 2011,
            "departamento": "PEM",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctor en Matemáticas",
            "areas_de_especializacion": ["Matemáticas"],
            "categoria": "Profesor Emérito"
        },
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Introducción a la Enseñanza de la Matemáticas",
                "anio": 2022,
                "revista": "Revista de Matemáticas",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Milton Friedman
    {
        "rut": "17544694-K",
        "datos_personales": {
            "nombre": "Milton Friedman",
            "fecha_nacimiento": ISODate("1965-04-04"),
            "correo": "milton_friedman@universidad.cl",
            "telefono": "990870403",
            "direccion": "Departamento de Economía"
        },
        "datos_academicos": {
            "anio_contratacion": 2018,
            "departamento": "FEN",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctor en Economía",
            "areas_de_especializacion": ["Economía"],
            "categoria": "Investigador Senior"
        },
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Economía I",
                "anio": 2022,
                "revista": "Revista de Economía",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // John Dewey
    {
        "rut": "17564295-1",
        "datos_personales": {
            "nombre": "John Dewey",
            "fecha_nacimiento": ISODate("1973-10-14"),
            "correo": "john_dewey@universidad.cl",
            "telefono": "992970731",
            "direccion": "Departamento de Común"
        },
        "datos_academicos": {
            "anio_contratacion": 2017,
            "departamento": "PED",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Común",
            "areas_de_especializacion": ["Común"],
            "categoria": "Profesor Adjunto"
        },
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Gestión Escolar",
                "anio": 2022,
                "revista": "Revista de Común",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Aristóteles
    {
        "rut": "17858944-K",
        "datos_personales": {
            "nombre": "Aristóteles",
            "fecha_nacimiento": ISODate("1962-04-10"),
            "correo": "aristoteles@universidad.cl",
            "telefono": "936344309",
            "direccion": "Departamento de Común"
        },
        "datos_academicos": {
            "anio_contratacion": 2012,
            "departamento": "CBC",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Común",
            "areas_de_especializacion": ["Común"],
            "categoria": "Profesor Adjunto"
        },
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Introducción a las Ciencias",
                "anio": 2022,
                "revista": "Revista de Común",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Jonas Salk
    {
        "rut": "16387699-K",
        "datos_personales": {
            "nombre": "Jonas Salk",
            "fecha_nacimiento": ISODate("1970-03-19"),
            "correo": "jonas_salk@universidad.cl",
            "telefono": "920417682",
            "direccion": "Departamento de Biología"
        },
        "datos_academicos": {
            "anio_contratacion": 2016,
            "departamento": "BIO",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Biología",
            "areas_de_especializacion": ["Biología"],
            "categoria": "Profesor Titular"
        },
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
    // Charles Darwin
    {
        "rut": "17587735-5",
        "datos_personales": {
            "nombre": "Charles Darwin",
            "fecha_nacimiento": ISODate("1968-04-28"),
            "correo": "charles_darwin@universidad.cl",
            "telefono": "912907421",
            "direccion": "Departamento de Biología"
        },
        "datos_academicos": {
            "anio_contratacion": 2020,
            "departamento": "BIO",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Medio tiempo",
            "grado_academico": "Doctor en Biología",
            "areas_de_especializacion": ["Biología"],
            "categoria": "Profesor Titular"
        },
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
    // Dr. Peter Venkman
    {
        "rut": "17473475-5",
        "datos_personales": {
            "nombre": "Dr. Peter Venkman",
            "fecha_nacimiento": ISODate("1960-08-19"),
            "correo": "dr_peter_venkman@universidad.cl",
            "telefono": "961127890",
            "direccion": "Departamento de Filosofía"
        },
        "datos_academicos": {
            "anio_contratacion": 2015,
            "departamento": "FIL",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo parcial",
            "grado_academico": "Doctor en Filosofía",
            "areas_de_especializacion": ["Filosofía"],
            "categoria": "Profesor Investigador"
        },
        "publicaciones": [
            {
                "titulo": "Avances en la enseñanza de Ética",
                "anio": 2022,
                "revista": "Revista de Filosofía",
                "tipo_publicacion": "Artículo de revista"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dr. Emmett Brown
    {
        "rut": "16740308-5",
        "datos_personales": {
            "nombre": "Dr. Emmett Brown",
            "fecha_nacimiento": ISODate("1965-01-03"),
            "correo": "dr_emmett_brown@universidad.cl",
            "telefono": "922308929",
            "direccion": "Departamento de Física"
        },
        "datos_academicos": {
            "anio_contratacion": 2017,
            "departamento": "FIS",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Física",
            "areas_de_especializacion": ["Física"],
            "categoria": "Profesor Adjunto"
        },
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
    // Edwin Hubble
    {
        "rut": "16954805-6",
        "datos_personales": {
            "nombre": "Edwin Hubble",
            "fecha_nacimiento": ISODate("1971-03-12"),
            "correo": "edwin_hubble@universidad.cl",
            "telefono": "959874576",
            "direccion": "Departamento de Astronomía"
        },
        "datos_academicos": {
            "anio_contratacion": 2021,
            "departamento": "AST",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Astronomía",
            "areas_de_especializacion": ["Astronomía"],
            "categoria": "Profesor Emérito"
        },
        "publicaciones": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Julio Cortázar
    {
        "rut": "17411599-0",
        "datos_personales": {
            "nombre": "Julio Cortázar",
            "fecha_nacimiento": ISODate("1953-07-23"),
            "correo": "julio_cortazar@universidad.cl",
            "telefono": "961260465",
            "direccion": "Departamento de Artes Literarias"
        },
        "datos_academicos": {
            "anio_contratacion": 2014,
            "departamento": "ALI",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Artes Literarias",
            "areas_de_especializacion": ["Artes Literarias"],
            "categoria": "Profesor Titular"
        },
        "publicaciones": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Werner Heisenberg
    {
        "rut": "16393141-9",
        "datos_personales": {
            "nombre": "Werner Heisenberg",
            "fecha_nacimiento": ISODate("1968-01-05"),
            "correo": "werner_heisenberg@universidad.cl",
            "telefono": "975061304",
            "direccion": "Departamento de Física"
        },
        "datos_academicos": {
            "anio_contratacion": 2021,
            "departamento": "FIS",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Física",
            "areas_de_especializacion": ["Física"],
            "categoria": "Profesor Emérito"
        },
        "publicaciones": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Robert Oppenheimer
    {
        "rut": "15966356-6",
        "datos_personales": {
            "nombre": "Robert Oppenheimer",
            "fecha_nacimiento": ISODate("1979-02-06"),
            "correo": "robert_oppenheimer@universidad.cl",
            "telefono": "919352031",
            "direccion": "Departamento de Física"
        },
        "datos_academicos": {
            "anio_contratacion": 2013,
            "departamento": "FIS",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Física",
            "areas_de_especializacion": ["Física"],
            "categoria": "Investigador Senior"
        },
        "publicaciones": []
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Vera Rubin
    {
        "rut": "16618863-6",
        "datos_personales": {
            "nombre": "Vera Rubin",
            "fecha_nacimiento": ISODate("1956-11-01"),
            "correo": "vera_rubin@universidad.cl",
            "telefono": "984788566",
            "direccion": "Departamento de Astronomía"
        },
        "datos_academicos": {
            "anio_contratacion": 2022,
            "departamento": "AST",
            "cargo": ["Académico", "Investigador"],
            "dedicacion": "Tiempo completo",
            "grado_academico": "Doctor en Astronomía",
            "areas_de_especializacion": ["Astronomía"],
            "categoria": "Profesor Asistente"
        },
        "publicaciones": []
    }
])

/*-------------------------------------------------------------------------------*/

db.docentes.deleteMany({})