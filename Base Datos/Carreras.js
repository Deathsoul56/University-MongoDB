show dbs

use university

show collections

db.carreras.insertMany([
    // Artes Literarias
    {
        "codigo": "ALI",
        "nombre": "Artes Literarias",
        "departamento": "ALI",
        "duracion_semestres": 10,
        "creditos_totales": 1950,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["ALI100", "ALI101", "PEL101", "ALI103", "ALI107", "ALI111", "ALI115"]
            },
            {
                "semestre": 2,
                "cursos": ["PEL100", "PEL105", "PEL102", "ALI104", "ALI108", "ALI112", "ALI116"]
            },
            {
                "semestre": 3,
                "cursos": ["PEL106", "PEL107", "PEL112", "ALI105", "ALI109", "ALI113", "ALI117"]
            },
            {
                "semestre": 4,
                "cursos": ["PEL120", "PEL115", "PEL113", "ALI106", "ALI110", "ALI114", "ALI118"]
            },
            {
                "semestre": 5,
                "cursos": ["PEL136", "PEL125", "PEL114", "PEL135", "ALI119", "ALI123", "ALI127"]
            },
            {
                "semestre": 6,
                "cursos": ["PEL137", "PEL126", "PEL133", "PEL134", "ALI120", "ALI124", "ALI128"]
            },
            {
                "semestre": 7,
                "cursos": ["ALI102", "ALI121", "ALI122", "ALI125", "ALI126", "CBC100"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC101", "CBC102", "CBC103", "CBC104", "CBC105", "CBC106"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC107", "CBC108", "CBC109", "CBC110", "CBC111", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["CIC100", "CIC101", "CIC103", "ENG100", "ENG101"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Artes Musicales
    {
        "codigo": "AMU",
        "nombre": "Artes Musicales",
        "departamento": "AMU",
        "duracion_semestres": 10,
        "creditos_totales": 1800,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "CBC101", "CBC102", "CBC103", "CBC104", "CBC105"]
            },
            {
                "semestre": 2,
                "cursos": ["CBC106", "CBC107", "CBC108", "CBC109", "CBC110", "CBC111"]
            },
            {
                "semestre": 3,
                "cursos": ["CBC112", "CIC100", "CIC101", "CIC103", "AMU100"]
            },
            {
                "semestre": 4,
                "cursos": ["AMU101", "AMU102", "AMU103", "AMU104", "AMU105", "AMU106"]
            },
            {
                "semestre": 5,
                "cursos": ["AMU107", "AMU108", "AMU109", "AMU110", "AMU111", "AMU112"]
            },
            {
                "semestre": 6,
                "cursos": ["AMU113", "AMU114", "AMU115", "AMU116", "AMU117", "AMU118"]
            },
            {
                "semestre": 7,
                "cursos": ["AMU119", "AMU120", "AMU121", "AMU122", "AMU123", "AMU124"]
            },
            {
                "semestre": 8,
                "cursos": ["AMU125", "AMU126", "AMU127", "AMU128", "AMU129", "AMU130"]
            },
            {
                "semestre": 9,
                "cursos": ["AMU131", "ENG100", "ENG101", "ENG102", "ENG103", "ENG104", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["ENG105", "AVI100", "AVI101", "AVI102", "AVI103", "AVI104"]
            }
        ],
        "fuente_malla": "generada + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Astronomía
    {
        "codigo": "AST",
        "nombre": "Licenciatura en Astronomía",
        "departamento": "AST",
        "duracion_semestres": 10,
        "creditos_totales": 1560,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "AST100", "CBC100", "FIS100"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "AST101", "INF101", "QUI101"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "AST102", "INF102", "FIS101", "CBC101"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT136", "AST106", "FIS106", "AST104", "CBC102"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT108", "MAT109", "AST107", "FIS108", "AST105", "CBC103"]
            },
            {
                "semestre": 6,
                "cursos": ["MAT107", "FIS104", "AST108", "FIS110", "FIS114", "CBC104"]
            },
            {
                "semestre": 7,
                "cursos": ["FIS105", "FIS117", "AST109", "AST110", "CBC110"]
            },
            {
                "semestre": 8,
                "cursos": ["FIS118", "FIS120", "AST112", "AST111", "FIS122"]
            },
            {
                "semestre": 9,
                "cursos": ["FIS107", "FIS109", "FIS111", "FIS115", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["FIS102", "FIS119", "FIS123"]
            }
        ],
        "fuente_malla": "Universidad.tex"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Artes Teatrales
    {
        "codigo": "ATE",
        "nombre": "Artes Teatrales",
        "departamento": "ATE",
        "duracion_semestres": 10,
        "creditos_totales": 1980,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["ATE100", "ATE101", "ATE108", "ATE113", "ATE121", "ATE139", "AMU100"]
            },
            {
                "semestre": 2,
                "cursos": ["ATE102", "ATE109", "ATE114", "ATE122", "ATE140", "ATE143", "ATE144"]
            },
            {
                "semestre": 3,
                "cursos": ["ATE103", "ATE110", "ATE115", "ATE123", "ATE141", "ATE145", "ATE150"]
            },
            {
                "semestre": 4,
                "cursos": ["ATE104", "ATE111", "ATE116", "ATE124", "ATE142", "ATE146", "ATE147"]
            },
            {
                "semestre": 5,
                "cursos": ["ATE105", "ATE112", "ATE117", "ATE125", "ATE126", "ATE154", "AMU117"]
            },
            {
                "semestre": 6,
                "cursos": ["ATE106", "ATE127", "ATE134", "ATE149", "ATE152", "ATE138", "AMU118"]
            },
            {
                "semestre": 7,
                "cursos": ["ATE107", "ATE118", "ATE119", "ATE120", "ATE128", "ATE129"]
            },
            {
                "semestre": 8,
                "cursos": ["ATE130", "ATE131", "ATE132", "ATE133", "ATE135", "ATE136"]
            },
            {
                "semestre": 9,
                "cursos": ["ATE137", "ATE148", "ATE151", "ATE153", "ATE155", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC101", "CBC102", "CBC103", "CBC104", "CBC105", "CBC106"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Artes Visuales
    {
        "codigo": "AVI",
        "nombre": "Artes Visuales",
        "departamento": "AVI",
        "duracion_semestres": 10,
        "creditos_totales": 1890,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["AVI100", "AVI106", "AVI108", "AVI113", "AVI115", "AVI117"]
            },
            {
                "semestre": 2,
                "cursos": ["AVI123", "AVI101", "AVI107", "AVI109", "AVI114", "AVI116", "AVI118"]
            },
            {
                "semestre": 3,
                "cursos": ["AVI127", "AVI124", "AVI102", "AVI110", "AVI119", "AVI129", "AVI125"]
            },
            {
                "semestre": 4,
                "cursos": ["AVI135", "AVI131", "AVI103", "AVI120", "AVI126", "AVI128", "AVI111"]
            },
            {
                "semestre": 5,
                "cursos": ["AVI133", "AVI104", "AVI121", "AVI112", "AVI137", "AVI136", "AVI132"]
            },
            {
                "semestre": 6,
                "cursos": ["AVI134", "AVI105", "AVI122", "AVI141", "AVI142", "AVI143"]
            },
            {
                "semestre": 7,
                "cursos": ["AVI130", "AVI138", "AVI139", "AVI140", "CBC100", "CBC101"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC102", "CBC103", "CBC104", "CBC105", "CBC106", "CBC107"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC108", "CBC109", "CBC110", "CBC111", "CBC112", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["CIC101", "CIC103", "ENG100", "ENG101", "ENG102"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Biología
    {
        "codigo": "BIO",
        "nombre": "Licenciatura en Biología",
        "departamento": "BIO",
        "duracion_semestres": 10,
        "creditos_totales": 1860,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "BIO100", "CBC100", "QUI100"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "BIO101", "QUI101", "BIO103", "BIO104"]
            },
            {
                "semestre": 3,
                "cursos": ["BIO112", "BIO102", "FIS101", "BIO105", "QUI103", "BIO132", "CBC101"]
            },
            {
                "semestre": 4,
                "cursos": ["BIO113", "BIO106", "BIO109", "BIO115", "FIS106", "BIO114", "CBC102"]
            },
            {
                "semestre": 5,
                "cursos": ["BIO107", "BIO110", "BIO119", "BIO116", "BIO121", "BIO130", "CBC103"]
            },
            {
                "semestre": 6,
                "cursos": ["BIO108", "BIO111", "BIO117", "BIO120", "BIO122", "BIO143", "CBC104"]
            },
            {
                "semestre": 7,
                "cursos": ["BIO118", "BIO123", "BIO124", "BIO125", "BIO126", "BIO127"]
            },
            {
                "semestre": 8,
                "cursos": ["BIO128", "BIO129", "BIO131", "BIO133", "BIO134", "BIO135"]
            },
            {
                "semestre": 9,
                "cursos": ["BIO136", "BIO137", "BIO138", "BIO139", "BIO140", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["BIO142", "BIO144", "BIO145", "BIO146", "CBC105", "CBC106"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Comercial
    {
        "codigo": "FEN",
        "nombre": "Ingeniería Comercial",
        "departamento": "FEN",
        "duracion_semestres": 10,
        "creditos_totales": 1710,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "CIC100", "CIC101", "INF100"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "FEN100", "INF101", "IND100"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "FEN101", "FEN113", "FEN103", "FEN106"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT141", "FEN102", "FEN114", "FEN104", "FEN107"]
            },
            {
                "semestre": 5,
                "cursos": ["IND101", "MAT142", "FEN116", "FEN115", "FEN105", "FEN108"]
            },
            {
                "semestre": 6,
                "cursos": ["IND102", "FEN109", "FEN117", "FEN119", "IND109", "IND103"]
            },
            {
                "semestre": 7,
                "cursos": ["FEN110", "FEN111", "FEN112", "FEN118", "FEN120", "FEN121"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC100", "CBC101", "CBC102", "CBC103", "CBC104", "CBC105"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC106", "CBC107", "CBC108", "CBC109", "CBC110", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC112", "CIC103", "ENG100", "ENG101", "ENG102"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Física
    {
        "codigo": "FIS",
        "nombre": "Licenciatura en Física",
        "departamento": "FIS",
        "duracion_semestres": 10,
        "creditos_totales": 1860,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "QUI100", "CBC100", "FIS100"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "FIS101", "INF101", "QUI101"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "FIS102", "FIS106", "INF102", "CBC110", "CBC101"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT109", "MAT132", "FIS103", "FIS107", "FIS104", "FIS115", "CBC102"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT108", "FIS108", "FIS105", "FIS114", "FIS110", "FIS116", "CBC103"]
            },
            {
                "semestre": 6,
                "cursos": ["MAT107", "FIS111", "FIS117", "FIS109", "FIS119", "FIS122", "CBC104"]
            },
            {
                "semestre": 7,
                "cursos": ["FIS112", "FIS113", "FIS118", "FIS120", "FIS121", "FIS123"]
            },
            {
                "semestre": 8,
                "cursos": ["FIS124", "CBC105", "CBC106", "CBC107", "CBC108", "CBC109"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC111", "CBC112", "CIC100", "CIC101", "CIC102", "CIC103"]
            },
            {
                "semestre": 10,
                "cursos": ["ENG100", "ENG101", "ENG102", "ENG103", "ENG104", "ENG105"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil
    {
        "codigo": "ICV",
        "nombre": "Ingeniería Civil",
        "departamento": "ICV",
        "duracion_semestres": 10,
        "creditos_totales": 1710,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "CIC100", "CIC101", "FIS100"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "INF101", "QUI101", "FIS101"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "INF102", "ICV100", "QUI122", "FIL100"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "ICV101", "IND101", "FIS106", "FIS110", "FEN100"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "IND102", "FEN112", "FIS119", "ICV104"]
            },
            {
                "semestre": 6,
                "cursos": ["ICV117", "FEN119", "ICV103", "ICV105", "ICV107", "PRI103"]
            },
            {
                "semestre": 7,
                "cursos": ["ICV102", "ICV106", "ICV108", "ICV109", "ICV110", "ICV111"]
            },
            {
                "semestre": 8,
                "cursos": ["ICV112", "ICV113", "ICV114", "ICV115", "ICV116", "ICV118"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC100", "CBC101", "CBC102", "CBC103", "CBC104", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC106", "CBC107", "CBC108", "CBC109", "CBC110", "CBC111"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil Electrónica
    {
        "codigo": "IEL",
        "nombre": "Ingeniería Civil Electrónica",
        "departamento": "IEL",
        "duracion_semestres": 10,
        "creditos_totales": 1710,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "CIC100", "INF100", "FIS100"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "INF101", "IEL100", "QUI101"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "INF102", "FIS101", "MAT123", "FIL100"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT136", "INF103", "FIS106", "IND101", "FEN100"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "IEL101", "IEL104", "IND118", "INF115", "INF107"]
            },
            {
                "semestre": 6,
                "cursos": ["MAT108", "IEL102", "IEL105", "IEL106", "INF116", "FEN119"]
            },
            {
                "semestre": 7,
                "cursos": ["IEL103", "IEL107", "IEL108", "IEL109", "IEL110", "IEL111"]
            },
            {
                "semestre": 8,
                "cursos": ["IEL112", "IEL113", "CBC100", "CBC101", "CBC102", "CBC103"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC104", "CBC105", "CBC106", "CBC107", "CBC108", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC110", "CBC111", "CBC112", "CIC101", "CIC103"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil Industrial
    {
        "codigo": "IND",
        "nombre": "Ingeniería Civil Industrial",
        "departamento": "IND",
        "duracion_semestres": 10,
        "creditos_totales": 1740,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "CIC100", "CIC101", "IND100"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "INF101", "QUI101", "IND112"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "INF102", "FIS101", "QUI122", "FIL100"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT136", "IND101", "FIS106", "FEN112", "FEN100"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "IND102", "FEN101", "FIS110", "IEL100", "INF103"]
            },
            {
                "semestre": 6,
                "cursos": ["IND118", "IND103", "FIS119", "CIC103", "IND117", "FEN119"]
            },
            {
                "semestre": 7,
                "cursos": ["IND104", "IND105", "IND106", "IND107", "IND108", "IND109"]
            },
            {
                "semestre": 8,
                "cursos": ["IND110", "IND111", "IND113", "IND114", "IND115", "IND116"]
            },
            {
                "semestre": 9,
                "cursos": ["IND119", "IND120", "CBC100", "CBC101", "CBC102", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC104", "CBC105", "CBC106", "CBC107", "CBC108", "CBC109"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil Informática
    {
        "codigo": "INF",
        "nombre": "Ingeniería Civil Informática",
        "departamento": "INF",
        "duracion_semestres": 10,
        "creditos_totales": 1680,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "CIC100", "INF100", "CIC101"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "INF101", "QUI101"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "INF102", "INF105", "FIS101", "INF106"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "MAT123", "INF104", "INF112", "FIS106", "IEL105"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "INF107", "FEN100", "IEL100", "FIS115", "INF103"]
            },
            {
                "semestre": 6,
                "cursos": ["IND101", "INF108", "INF113", "INF110", "INF118", "INF115"]
            },
            {
                "semestre": 7,
                "cursos": ["INF109", "INF111", "INF114", "INF116", "INF117", "INF119"]
            },
            {
                "semestre": 8,
                "cursos": ["INF120", "INF121", "INF122", "INF123", "CBC100", "CBC101"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC102", "CBC103", "CBC104", "CBC105", "CBC106", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["CBC108", "CBC109", "CBC110", "CBC111", "CBC112"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Matemáticas
    {
        "codigo": "MAT",
        "nombre": "Licenciatura en Matemáticas",
        "departamento": "MAT",
        "duracion_semestres": 10,
        "creditos_totales": 1710,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "MAT101", "MAT124", "CBC100"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "MAT123", "MAT125", "INF101"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT117", "MAT135", "MAT118", "MAT120", "INF102"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT106", "MAT136", "MAT132", "MAT129", "MAT148"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT109", "MAT108", "MAT133", "MAT107", "MAT126", "MAT149"]
            },
            {
                "semestre": 6,
                "cursos": ["MAT110", "MAT119", "MAT134", "MAT113", "MAT127", "MAT121"]
            },
            {
                "semestre": 7,
                "cursos": ["MAT100", "MAT102", "MAT111", "MAT112", "MAT114", "MAT122"]
            },
            {
                "semestre": 8,
                "cursos": ["MAT128", "MAT130", "MAT131", "MAT137", "MAT138", "MAT139"]
            },
            {
                "semestre": 9,
                "cursos": ["MAT140", "MAT141", "MAT142", "MAT143", "MAT144", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["MAT146", "MAT147", "MAT150", "MAT151", "MAT152", "CBC101"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Civil Mecánica
    {
        "codigo": "MEC",
        "nombre": "Ingeniería Civil Mecánica",
        "departamento": "MEC",
        "duracion_semestres": 10,
        "creditos_totales": 1800,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "CBC101", "CBC102", "CBC103", "CBC104", "CBC105"]
            },
            {
                "semestre": 2,
                "cursos": ["CBC106", "CBC107", "CBC108", "CBC109", "CBC110", "CBC111"]
            },
            {
                "semestre": 3,
                "cursos": ["CBC112", "MEC100", "MEC101", "MEC102", "MEC103", "MEC104"]
            },
            {
                "semestre": 4,
                "cursos": ["MEC105", "MEC106", "MEC107", "MEC108", "MEC109", "MEC110"]
            },
            {
                "semestre": 5,
                "cursos": ["MEC111", "MEC112", "MEC113", "MEC114", "MEC115", "MEC116"]
            },
            {
                "semestre": 6,
                "cursos": ["CIC100", "CIC101", "CIC103", "ENG100", "ENG101"]
            },
            {
                "semestre": 7,
                "cursos": ["ENG102", "ENG103", "ENG104", "ENG105", "INF100", "INF101"]
            },
            {
                "semestre": 8,
                "cursos": ["INF102", "INF103", "INF104", "INF105", "INF106", "INF107"]
            },
            {
                "semestre": 9,
                "cursos": ["INF108", "INF109", "INF110", "INF111", "INF112", "INF113", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["INF114", "INF115", "INF116", "INF117", "INF118", "INF119"]
            }
        ],
        "fuente_malla": "generada + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedagogía en Educación Física
    {
        "codigo": "PEF",
        "nombre": "Pedagogía en Educación Física",
        "departamento": "PEF",
        "duracion_semestres": 10,
        "creditos_totales": 1800,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["CBC100", "CBC101", "CBC102", "CBC103", "CBC104", "CBC105"]
            },
            {
                "semestre": 2,
                "cursos": ["CBC106", "CBC107", "CBC108", "CBC109", "CBC110", "CBC111"]
            },
            {
                "semestre": 3,
                "cursos": ["CBC112", "CIC100", "CIC101", "CIC103", "ENG100"]
            },
            {
                "semestre": 4,
                "cursos": ["ENG101", "ENG102", "ENG103", "ENG104", "ENG105", "PEF100"]
            },
            {
                "semestre": 5,
                "cursos": ["PEF101", "PEF102", "PEF103", "PEF104", "PEF105", "PEF106"]
            },
            {
                "semestre": 6,
                "cursos": ["PEF107", "PEF108", "PEF109", "PEF110", "PEF111", "PEF112"]
            },
            {
                "semestre": 7,
                "cursos": ["PEF113", "PEF114", "PEF115", "PEF116", "PEF117", "PEF118"]
            },
            {
                "semestre": 8,
                "cursos": ["PEF119", "PEF120", "PEF121", "PEF122", "PEF123", "PEF124"]
            },
            {
                "semestre": 9,
                "cursos": ["PEF125", "PEF126", "PEF127", "PEF128", "PEF129", "PEF130", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["PEF131", "PEF132", "PEF133", "PEF134", "PEF135", "PEM100"]
            }
        ],
        "fuente_malla": "generada + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedagogía en Lenguaje
    {
        "codigo": "PEL",
        "nombre": "Pedagogía en Lenguaje",
        "departamento": "PEL",
        "duracion_semestres": 10,
        "creditos_totales": 1770,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["PEL101", "PEL100", "PEL103", "PED106", "ALI101", "PEL104"]
            },
            {
                "semestre": 2,
                "cursos": ["PEL102", "PEL105", "PED101", "PED107", "PEL108"]
            },
            {
                "semestre": 3,
                "cursos": ["PEL109", "PEL106", "PEL111", "PED102", "PED108", "PEL117"]
            },
            {
                "semestre": 4,
                "cursos": ["ENG103", "PIN109", "PED109", "PIN107", "PED105", "PED103"]
            },
            {
                "semestre": 5,
                "cursos": ["ENG104", "PED110", "PIN106", "PIN112", "PIN111", "PED104"]
            },
            {
                "semestre": 6,
                "cursos": ["ENG105", "PIN113", "PED111", "PIN118", "PEL119", "PIN120"]
            },
            {
                "semestre": 7,
                "cursos": ["PEL107", "PEL110", "PEL112", "PEL113", "PEL114", "PEL115"]
            },
            {
                "semestre": 8,
                "cursos": ["PEL116", "PEL118", "PEL120", "PEL121", "PEL122", "PEL123"]
            },
            {
                "semestre": 9,
                "cursos": ["PEL124", "PEL125", "PEL126", "PEL127", "PEL128", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["PEL130", "PEL131", "PEL132", "PEL133", "PEL134", "PEL135"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedagogía en Matemáticas
    {
        "codigo": "PEM",
        "nombre": "Pedagogía en Matemáticas",
        "departamento": "PEM",
        "duracion_semestres": 10,
        "creditos_totales": 1770,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["PEM100", "MAT103", "MAT115", "MAT101", "MAT124", "PED106"]
            },
            {
                "semestre": 2,
                "cursos": ["PEM101", "MAT104", "MAT116", "MAT125", "PED101", "PEM104"]
            },
            {
                "semestre": 3,
                "cursos": ["PEM102", "MAT105", "MAT117", "MAT135", "PED102", "PEM105"]
            },
            {
                "semestre": 4,
                "cursos": ["PED100", "MAT107", "MAT118", "PED107", "PED103", "PEM107"]
            },
            {
                "semestre": 5,
                "cursos": ["PED110", "MAT132", "MAT102", "PED108", "PED104", "PEM106"]
            },
            {
                "semestre": 6,
                "cursos": ["PEM103", "MAT108", "PED111", "PED105", "PED109"]
            },
            {
                "semestre": 7,
                "cursos": ["CBC100", "CBC101", "CBC102", "CBC103", "CBC104", "CBC105"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC106", "CBC107", "CBC108", "CBC109", "CBC110", "CBC111"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC112", "CIC100", "CIC101", "CIC102", "CIC103", "ENG100"]
            },
            {
                "semestre": 10,
                "cursos": ["ENG101", "ENG102", "ENG103", "ENG104", "ENG105", "PEL100"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedagogía en Inglés
    {
        "codigo": "PIN",
        "nombre": "Pedagogía en Inglés",
        "departamento": "PIN",
        "duracion_semestres": 10,
        "creditos_totales": 1770,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["ENG100", "PIN100", "PIN104", "PED106", "PIN103", "PIN116"]
            },
            {
                "semestre": 2,
                "cursos": ["ENG101", "PIN101", "PIN105", "PED101", "PED107", "PIN117"]
            },
            {
                "semestre": 3,
                "cursos": ["ENG102", "PIN102", "PIN108", "PED102", "PED108", "PIN110"]
            },
            {
                "semestre": 4,
                "cursos": ["ENG103", "PIN109", "PED109", "PIN107", "PED105", "PED103"]
            },
            {
                "semestre": 5,
                "cursos": ["ENG104", "PED110", "PIN106", "PIN112", "PIN111", "PED104"]
            },
            {
                "semestre": 6,
                "cursos": ["ENG105", "PIN113", "PED111", "PIN118", "PIN119", "PIN120"]
            },
            {
                "semestre": 7,
                "cursos": ["PIN114", "PIN115", "PIN121", "CBC100", "CBC101", "CBC102"]
            },
            {
                "semestre": 8,
                "cursos": ["CBC103", "CBC104", "CBC105", "CBC106", "CBC107", "CBC108"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC109", "CBC110", "CBC111", "CBC112", "CIC100", "CIC102"]
            },
            {
                "semestre": 10,
                "cursos": ["CIC103", "PEM100", "PEM101", "PEM102", "PEM103"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Licenciatura en Química
    {
        "codigo": "QUI",
        "nombre": "Licenciatura en Química",
        "departamento": "QUI",
        "duracion_semestres": 10,
        "creditos_totales": 1860,
        "malla": [
            {
                "semestre": 1,
                "cursos": ["MAT103", "MAT115", "QUI100", "CBC100", "FIS100"]
            },
            {
                "semestre": 2,
                "cursos": ["MAT104", "MAT116", "QUI101", "INF101", "CBC101"]
            },
            {
                "semestre": 3,
                "cursos": ["MAT105", "MAT135", "QUI102", "CBC111", "QUI119", "FIS101", "CBC102"]
            },
            {
                "semestre": 4,
                "cursos": ["MAT132", "QUI103", "FIS106", "QUI117", "QUI122", "BIO101", "CBC103"]
            },
            {
                "semestre": 5,
                "cursos": ["MAT107", "QUI104", "QUI118", "QUI106", "BIO114", "QUI107", "CBC104"]
            },
            {
                "semestre": 6,
                "cursos": ["FIS110", "QUI105", "QUI120", "QUI108", "QUI116", "QUI121", "CBC106"]
            },
            {
                "semestre": 7,
                "cursos": ["QUI109", "QUI110", "QUI111", "QUI112", "QUI113", "QUI114"]
            },
            {
                "semestre": 8,
                "cursos": ["QUI115", "QUI123", "CBC105", "CBC107", "CBC108", "CBC109"]
            },
            {
                "semestre": 9,
                "cursos": ["CBC110", "CBC112", "CIC100", "CIC101", "CIC102", "CIC103"]
            },
            {
                "semestre": 10,
                "cursos": ["ENG100", "ENG101", "ENG102", "ENG103", "ENG104", "ENG105"]
            }
        ],
        "fuente_malla": "Universidad.tex + extension a 10 semestres"
    }
])
