show dbs

use university

show collections

db.programs.insertMany([
    // Artes Literarias
    {
        "codigo_carrera": "ALI",
        "nombre": "Artes Literarias",
        "duracion_semestres": 10,
        "creditos_totales": 2040,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["ALI100", "PEL101", "ALI103", "ALI107", "ALI111", "ALI115", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["PEL100", "PEL105", "ALI104", "ALI108", "ALI112", "ALI116", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["PEL106", "PEL112", "ALI105", "ALI109", "ALI113", "ALI117", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["PEL120", "PEL113", "ALI106", "ALI110", "ALI114", "ALI118", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["PEL136", "PEL125", "PEL114", "ALI119", "ALI123", "ALI127", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["PEL137", "PEL126", "PEL133", "ALI120", "ALI124", "ALI128", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["ALI101", "PEL102", "PEL107", "PEL115", "PEL135", "PEL134"]
            },
            {
                "semestre": 8,
                "cursos": ["ALI102", "ALI121", "ALI125", "FIL100", "PEL111", "PEL138"]
            },
            {
                "semestre": 9,
                "cursos": ["CBA100", "CBA103", "CBA101", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBA102", "CBA104", "CBA105", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Artes Musicales
    {
        "codigo_carrera": "AMU",
        "nombre": "Artes Musicales",
        "duracion_semestres": 10,
        "creditos_totales": 1860,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["AMU100", "AMU101", "AMU105", "AMU109", "FIL100", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["AMU102", "AMU106", "PED105", "PED100", "AVI117", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["AMU103", "ATE113", "AMU107", "AMU110", "AMU113", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["AMU104", "AMU120", "AVI123", "ATE114", "AMU108", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["AMU111", "AMU114", "AMU117", "AMU121", "ALI100", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["ALI101", "ATE115", "AMU112", "AMU115", "AMU118", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["AMU122", "ATE150", "ATE116", "AMU116", "AMU119", "PED106"]
            },
            {
                "semestre": 8,
                "cursos": ["AMU123", "ATE117", "PED107", "AMU126", "AMU127", "AMU128"]
            },
            {
                "semestre": 9,
                "cursos": ["CBA100", "CBA103", "CBA101", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBA102", "CBA104", "CBA105", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "generada según el estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Astronomía
    {
        "codigo_carrera": "AST",
        "nombre": "Licenciatura en Astronomía",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "MAT103", "MAT115", "AST100", "FIS100", "INF100", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "AST101", "INF101", "QUI101", "FIL100", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "AST102", "INF102", "FIS101", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT136", "AST106", "FIS106", "AST104", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT108", "MAT109", "AST107", "FIS108", "AST105", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["MAT107", "FIS104", "AST108", "FIS110", "FIS114", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["AST103", "AST109", "AST110", "AST111", "MAT106", "MAT133", "CBC105"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC108", "AST112", "MAT131", "FIS102", "FIS105", "FIS111", "CBC106"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC107", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Artes Teatrales
    {
        "codigo_carrera": "ATE",
        "nombre": "Artes Teatrales",
        "duracion_semestres": 10,
        "creditos_totales": 2040,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["ATE100", "ATE101", "ATE108", "ATE113", "ATE121", "ATE139", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["ATE102", "ATE109", "ATE114", "ATE122", "ATE140", "ATE143", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["ATE103", "ATE110", "ATE115", "ATE123", "ATE141", "ATE145", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["ATE104", "ATE111", "ATE116", "ATE124", "ATE142", "ATE146", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["ATE105", "ATE112", "ATE117", "ATE125", "ATE126", "AMU117", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["ATE106", "ATE127", "ATE134", "ATE149", "ATE152", "ATE138", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["AMU100", "ATE144", "ATE147", "AMU118", "ATE118", "ATE107"]
            },
            {
                "semestre": 8,
                "cursos": ["ATE150", "ATE154", "ATE119", "ATE130", "ATE135", "ATE128"]
            },
            {
                "semestre": 9,
                "cursos": ["CBA100", "CBA103", "CBA101", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBA102", "CBA104", "CBA105", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Artes Visuales
    {
        "codigo_carrera": "AVI",
        "nombre": "Artes Visuales",
        "duracion_semestres": 10,
        "creditos_totales": 2040,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["AVI100", "AVI106", "AVI108", "AVI113", "AVI115", "AVI117", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["AVI123", "AVI101", "AVI107", "AVI109", "AVI114", "AVI118", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["AVI127", "AVI124", "AVI102", "AVI110", "AVI119", "AVI125", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["AVI135", "AVI131", "AVI103", "AVI120", "AVI126", "AVI111", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["AVI133", "AVI104", "AVI121", "AVI112", "AVI137", "AVI136", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["AVI134", "AVI105", "AVI122", "AVI141", "AVI142", "AVI143", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["AVI116", "AVI129", "AVI128", "AVI138", "FIL100", "AMU100"]
            },
            {
                "semestre": 8,
                "cursos": ["AVI130", "AVI139", "AMU101", "ATE143", "ATE121", "ALI100"]
            },
            {
                "semestre": 9,
                "cursos": ["CBA100", "CBA103", "CBA101", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBA102", "CBA104", "CBA105", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Biología
    {
        "codigo_carrera": "BIO",
        "nombre": "Licenciatura en Biología",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "MAT103", "MAT115", "BIO100", "QUI100", "INF100", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "BIO101", "QUI101", "BIO103", "BIO104", "INF101", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["BIO112", "BIO102", "FIS101", "BIO105", "QUI103", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["BIO113", "BIO106", "BIO109", "BIO115", "BIO114", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["BIO107", "BIO110", "BIO119", "BIO116", "BIO121", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["BIO108", "BIO111", "BIO117", "BIO120", "BIO122", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["BIO132", "QUI126", "BIO130", "FIS106", "BIO118", "BIO123", "CBC105"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC108", "BIO143", "BIO128", "BIO124", "BIO125", "BIO126", "CBC106"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC107", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Comercial
    {
        "codigo_carrera": "FEN",
        "nombre": "Ingeniería Comercial",
        "duracion_semestres": 10,
        "creditos_totales": 1980,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "INF100", "IND112", "IND114", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "FEN100", "INF101", "IND100", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "FEN101", "FEN113", "FEN103", "FEN106", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT141", "FEN102", "FEN114", "FEN104", "FEN107", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["IND101", "MAT142", "FEN116", "FEN115", "FEN105", "FEN108", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["IND102", "FEN109", "FEN117", "FEN119", "IND109", "IND103", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["FEN110", "FEN112", "FEN118", "FEN120", "MAT148", "INF103"]
            },
            {
                "semestre": 8,
                "cursos": ["FEN111", "FEN121", "MAT149", "IND115", "MAT100", "IND116"]
            },
            {
                "semestre": 9,
                "cursos": ["FEN122", "FEN125", "FEN123", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["FEN124", "FEN126", "FEN127", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Física
    {
        "codigo_carrera": "FIS",
        "nombre": "Licenciatura en Física",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "MAT103", "MAT115", "QUI100", "FIS100", "INF100", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "FIS101", "INF101", "QUI101", "AST100", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "FIS102", "FIS106", "INF102", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT109", "FIS103", "FIS107", "FIS104", "FIS115", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["FIS108", "FIS105", "FIS114", "FIS110", "FIS116", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["FIS111", "FIS117", "FIS109", "FIS119", "FIS122", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["MAT132", "QUI124", "MAT108", "MAT107", "FIS112", "FIS118", "CBC105"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC108", "FIS113", "FIS120", "FIS121", "FIS123", "FIS124", "CBC106"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC107", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil
    {
        "codigo_carrera": "ICV",
        "nombre": "Ingeniería Civil",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "MAT103", "MAT115", "CIC100", "CIC101", "FIS100", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "INF101", "QUI101", "FIS101", "ICV102", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "INF102", "ICV100", "QUI122", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "ICV101", "IND101", "FIS106", "FIS110", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "IND102", "FEN112", "FIS119", "ICV104", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["ICV117", "FEN119", "ICV103", "ICV105", "ICV107", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["FIL100", "FEN100", "ICV111", "ICV108", "ICV109", "ICV112", "CBC105"]
            },
            {
                "semestre": 8,
                "cursos": ["ICV106", "ICV110", "ICV113", "ICV114", "ICV116", "ICV118", "CBC106"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC108", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil Electrónica
    {
        "codigo_carrera": "IEL",
        "nombre": "Ingeniería Civil Electrónica",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "MAT103", "MAT115", "CIC100", "INF100", "FIS100", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "INF101", "IEL100", "QUI101", "FIL100", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "INF102", "FIS101", "MAT123", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT136", "INF103", "FIS106", "IND101", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "IEL101", "IEL104", "IND118", "INF115", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["MAT108", "IEL102", "IEL105", "IEL106", "INF116", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["INF107", "FEN100", "IEL103", "IEL107", "IEL109", "IEL111", "CBC105"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC108", "IEL108", "IEL110", "IEL112", "FIS110", "FIS104", "CBC106"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC107", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil Industrial
    {
        "codigo_carrera": "IND",
        "nombre": "Ingeniería Civil Industrial",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "MAT103", "MAT115", "CIC100", "CIC101", "IND100", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "INF101", "QUI101", "IND112", "FIL100", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "INF102", "FIS101", "QUI122", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT136", "IND101", "FIS106", "FEN100", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "IND102", "FEN101", "FIS110", "IEL100", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["IND118", "IND103", "FIS119", "CIC103", "IND117", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["INF103", "IND105", "IND106", "IND108", "IND109", "IND110", "IND113"]
            },
            {
                "semestre": 8,
                "cursos": ["IND111", "IND114", "IND115", "IND116", "IND119", "FIS104", "MAT133"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC108", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil Informática
    {
        "codigo_carrera": "INF",
        "nombre": "Ingeniería Civil Informática",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "MAT103", "MAT115", "CIC100", "INF100", "CIC101", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "INF101", "QUI101", "IEL105", "FIL100", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "INF102", "INF105", "FIS101", "INF106", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT123", "INF104", "INF112", "FIS106", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "INF107", "FEN100", "IEL100", "INF103", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["INF108", "INF113", "INF110", "INF118", "INF115", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["MAT135", "IND101", "FIS115", "INF109", "INF111", "INF114", "INF116"]
            },
            {
                "semestre": 8,
                "cursos": ["INF117", "INF119", "INF123", "FIS110", "FIS104", "MAT133", "MAT106"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC108", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Matemáticas
    {
        "codigo_carrera": "MAT",
        "nombre": "Licenciatura en Matemáticas",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "MAT103", "MAT115", "MAT101", "MAT124", "FIS101", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "MAT123", "MAT125", "INF101", "MAT102", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT117", "MAT135", "MAT118", "MAT120", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT106", "MAT136", "MAT132", "MAT129", "MAT148", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT109", "MAT108", "MAT133", "MAT107", "MAT126", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["MAT110", "MAT119", "MAT134", "MAT113", "MAT127", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["MAT121", "INF102", "MAT111", "MAT112", "MAT128", "MAT130", "CBC105"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC108", "MAT149", "MAT114", "MAT122", "MAT131", "MAT137", "CBC106"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC107", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil Mecánica
    {
        "codigo_carrera": "MEC",
        "nombre": "Ingeniería Civil Mecánica",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MEC100", "MEC102", "CBC100", "MAT103", "FIS101", "INF100", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MEC101", "CIC100", "MAT104", "MAT115", "MEC110", "QUI101", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT116", "FIS106", "MEC103", "INF101", "MEC106", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MEC116", "MAT132", "MAT105", "MAT135", "FIS110", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT133", "MEC104", "FIS104", "CIC101", "FIL100", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["MEC115", "MEC107", "MEC108", "MAT106", "MAT107", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["MEC105", "FIS107", "FIS102", "CIC103", "QUI102", "ICV100", "CBC105"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC108", "PRI100", "IEL100", "FIS119", "ICV101", "ICV103", "CBC106"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC107", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "generada según el estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedagogía en Educación Física
    {
        "codigo_carrera": "PEF",
        "nombre": "Pedagogía en Educación Física",
        "duracion_semestres": 10,
        "creditos_totales": 1860,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["PEF100", "PEF101", "PEF102", "PEF103", "PEF104", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["PED100", "PED101", "PEF105", "PEF106", "PEF107", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["PEF108", "PED102", "PEF109", "PEF110", "PEF111", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["PEF112", "PEF113", "PED103", "PED105", "PEF114", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["PEF115", "PEF116", "PEF117", "PED104", "PED106", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["PEF118", "PEF119", "PEF120", "PEF121", "PEF122", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["PED107", "PED108", "PEF123", "PEF124", "PEF125", "PEF126"]
            },
            {
                "semestre": 8,
                "cursos": ["PED109", "PED111", "BIO101", "PEF127", "PEF128", "PEF129"]
            },
            {
                "semestre": 9,
                "cursos": ["PED112", "PED114", "PED113", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["PED117", "PED115", "PED116", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "generada según el estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedagogía en Lenguaje
    {
        "codigo_carrera": "PEL",
        "nombre": "Pedagogía en Lenguaje",
        "duracion_semestres": 10,
        "creditos_totales": 1920,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["PEL101", "PEL100", "PEL103", "PED106", "ALI101", "PEL104", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["PEL102", "PEL105", "PED101", "PED107", "PEL108", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["PEL109", "PEL106", "PEL111", "PED102", "PED108", "PEL117", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["PIN109", "PED109", "PIN107", "PED105", "PED103", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["PED110", "PIN106", "PIN112", "PIN111", "PED104", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["PIN113", "PED111", "PIN118", "PEL119", "PIN120", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["PEL112", "PEL107", "PEL110", "PEL116", "PEL118", "PEL121"]
            },
            {
                "semestre": 8,
                "cursos": ["PEL113", "PEL125", "PEL120", "PEL122", "PEL123", "PEL124"]
            },
            {
                "semestre": 9,
                "cursos": ["PED112", "PED114", "PED113", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["PED117", "PED115", "PED116", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedagogía en Matemáticas
    {
        "codigo_carrera": "PEM",
        "nombre": "Pedagogía en Matemáticas",
        "duracion_semestres": 10,
        "creditos_totales": 2010,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["PEM100", "MAT103", "MAT115", "MAT101", "MAT124", "PED106", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["PEM101", "MAT104", "MAT116", "MAT125", "PED101", "PEM104", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["PEM102", "MAT105", "MAT117", "MAT135", "PED102", "PEM105", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["PED100", "MAT107", "MAT118", "PED107", "PED103", "PEM107", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["PED110", "MAT132", "MAT102", "PED108", "PED104", "PEM106", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["PEM103", "MAT108", "PED111", "PED105", "PED109", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["MAT110", "MAT133", "MAT136", "MAT137", "MAT138", "MAT126"]
            },
            {
                "semestre": 8,
                "cursos": ["MAT111", "MAT119", "MAT120", "INF100", "MAT134", "MAT141"]
            },
            {
                "semestre": 9,
                "cursos": ["PED112", "PED114", "PED113", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["PED117", "PED115", "PED116", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedagogía en Inglés
    {
        "codigo_carrera": "PIN",
        "nombre": "Pedagogía en Inglés",
        "duracion_semestres": 10,
        "creditos_totales": 1860,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["PIN100", "PIN104", "PED106", "PIN103", "PIN116", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["PIN101", "PIN105", "PED101", "PED107", "PIN117", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["PIN102", "PIN108", "PED102", "PED108", "PIN110", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["PIN109", "PED109", "PIN107", "PED105", "PED103", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["PED110", "PIN106", "PIN112", "PIN111", "PED104", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["PIN113", "PED111", "PIN118", "PIN119", "PIN120", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["PIN114", "PED100", "PEL137", "PEL104", "PEL132", "PEL109"]
            },
            {
                "semestre": 8,
                "cursos": ["PIN115", "PIN121", "PEL110", "PEL118", "PEL121", "PEL124"]
            },
            {
                "semestre": 9,
                "cursos": ["PED112", "PED114", "PED113", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["PED117", "PED115", "PED116", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Química
    {
        "codigo_carrera": "QUI",
        "nombre": "Licenciatura en Química",
        "duracion_semestres": 10,
        "creditos_totales": 2100,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "MAT103", "MAT115", "QUI100", "FIS100", "BIO101", "IDIOMA-1"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "QUI101", "INF101", "FIL100", "BIO104", "IDIOMA-2"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "QUI102", "QUI119", "FIS101", "CBC101", "IDIOMA-3"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "QUI103", "FIS106", "QUI117", "QUI122", "CBC102", "IDIOMA-4"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "QUI104", "QUI118", "QUI106", "QUI107", "CBC103", "IDIOMA-5"]
            },
            {
                "semestre": 6,
                "cursos": ["QUI105", "QUI120", "QUI108", "QUI116", "QUI121", "CBC104", "IDIOMA-6"]
            },
            {
                "semestre": 7,
                "cursos": ["QUI125", "BIO114", "FIS110", "QUI109", "FIS107", "FIS115", "CBC105"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC108", "QUI110", "QUI114", "QUI115", "QUI123", "PRI100", "CBC106"]
            },
            {
                "semestre": 9,
                "cursos": ["CIC102", "CIC104", "CBC107", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC109", "CIC105", "CIC106", "ELECTIVO", "ELECTIVO", "ELECTIVO", "ELECTIVO"]
            }
        ],
        "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
    }
])
