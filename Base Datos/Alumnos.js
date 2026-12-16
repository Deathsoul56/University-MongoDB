show dbs

use university

show collections

db.students.insertMany([
    // Bob Esponja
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
            "carrera": "Ingeniería Civil Informática",
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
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
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "INF101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Patricio Estrella
    {
        "rut": "17894562-9",
        "datos_personales": {
            "nombre": "Patricio Estrella",
            "fecha_nacimiento": ISODate("1998-05-05"),
            "genero": "Masculino",
            "direccion": "Barrio Residencial, Fondo de Bikini",
            "correo": "patricio_estrella@gmail.com",
            "telefono": "923456789"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil Informática",
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": {
                "antigua_universidad": "Universidad Stanford",
                "semestre_ingreso": 1
            },
            "asignaturas_convalidadas": ["ENG100", "ENG101"],
            "creditos_aprobados": 120,
            "becas": "Beca Estatal"
        },
        "financiamiento": {
            "porcentaje_beca": 0.75,
            "porcentaje_pago_directo": 0.25,
            "cuotas_impagas": 1
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "boxeo",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Rocosos"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "INF101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "INF106",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arenita Mejillas
    {
        "rut": "14376931-3",
        "datos_personales": {
            "nombre": "Arenita Mejillas",
            "fecha_nacimiento": ISODate("1995-08-17"),
            "genero": "Femenino",
            "direccion": "Cúpula de Cristal, Fondo de Bikini",
            "correo": "arenita_mejillas@gmail.com",
            "telefono": "981804542"
        },
        "datos_academicos": {
            "carrera": "Licenciatura en Biología",
            "codigo_carrera": "BIO",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 6.8,
            "cambios_carrera": {
                "carrera_anterior": "Ciencias Físicas",
                "carrera_nueva": "Ciencias Biológicas",
                "anio_cambio": 2021,
                "semestre_cambio": 1
            },
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 720,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.95,
            "porcentaje_pago_directo": 0.05,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2020-1", "2020-2", "2021-1"]
                },
                {
                    "nombre": "surf",
                    "periodos": ["2020-1", "2021-1"]
                },
                {
                    "nombre": "natación",
                    "periodos": ["2021-1"]
                }
            ],
            "fraternidad": "Los Texanos"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT116",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "QUI101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "QUI102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO112",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT132",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO114",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG103",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO113",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO119",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO116",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO106",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO109",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO119",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO117",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG105",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Calamardo Tentáculos
    {
        "rut": "19808255-4",
        "datos_personales": {
            "nombre": "Calamardo Tentáculos",
            "fecha_nacimiento": ISODate("1994-10-22"),
            "genero": "Masculino",
            "direccion": "Barrio Residencial, Fondo de Bikini",
            "correo": "calamardo_tentaculos@gmail.com",
            "telefono": "919572536"
        },
        "datos_academicos": {
            "carrera": "Artes Musicales",
            "codigo_carrera": "AMU",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 5.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 480,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 1
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2021-1", "2021-2", "2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Cascarudos"
        },
        "cursos": [
            {
                "codigo": "AMU100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU109",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU113",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU105",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU102",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU110",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU114",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU120",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU106",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "AMU103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU110",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU114",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU121",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU106",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AMU104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "AMU111",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AMU115",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "AMU122",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG103",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Calamarino Tentáculos
    {
        "rut": "17135964-3",
        "datos_personales": {
            "nombre": "Calamarino Tentáculos",
            "fecha_nacimiento": ISODate("1994-10-22"),
            "genero": "Masculino",
            "direccion": "Condominio Abraham Lincoln, Fondo de Bikini",
            "correo": "calamarino_tentaculos@gmail.com",
            "telefono": "946832915"
        },
        "datos_academicos": {
            "carrera": "Artes Musicales",
            "codigo_carrera": "AMU",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 6.4,
            "cambios_carrera": null,
            "cambios_universidad": {
                "antigua_universidad": "Universidad Oxford",
                "semestre_ingreso": 1
            },
            "asignaturas_convalidadas": ["ENG100", "ENG101"],
            "creditos_aprobados": 150,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.2,
            "porcentaje_pago_directo": 0.8,
            "cuotas_impagas": 1
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Alta Gamma"
        },
        "cursos": [
            {
                "codigo": "AMU100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU101",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU109",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU113",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AMU117",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Perlita Cangrejo
    {
        "rut": "19697000-2",
        "datos_personales": {
            "nombre": "Perlita Cangrejo",
            "fecha_nacimiento": ISODate("2000-03-15"),
            "genero": "Femenino",
            "direccion": "Calle del Tesoro 281, Fondo de Bikini",
            "correo": "perlita_cangrejo@gmail.com",
            "telefono": "980415623"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil Mecánica",
            "codigo_carrera": "MEC",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 150,
            "becas": "Beca de Trabajadora"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "natación",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "volleyball",
                    "periodos": ["2022-2"]
                }
            ],
            "fraternidad": "Las Sirenas Doradas"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ICV117",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "INF101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sheldon Plankton
    {
        "rut": "20169506-6",
        "datos_personales": {
            "nombre": "Sheldon Plankton",
            "fecha_nacimiento": ISODate("1997-11-30"),
            "genero": "Masculino",
            "direccion": "Cubeta de Chum 123, Fondo de Bikini",
            "correo": "sheldon_plankton@gmail.com",
            "telefono": "974853158"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil Informática",
            "codigo_carrera": "INF",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 6.2,
            "cambios_carrera": {
                "carrera_anterior": "Química",
                "carrera_nueva": "Ingeniería Civil Informática",
                "anio_cambio": 2022,
                "semestre_cambio": 1
            },
            "cambios_universidad": null,
            "asignaturas_convalidadas": ["QUI101", "QUI102"],
            "creditos_aprobados": 360,
            "becas": "Beca Talento Científico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "ajedrez",
                    "periodos": ["2021-1", "2021-2", "2022-1", "2022-2"]
                },
                {
                    "nombre": "robótica",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Valde de Carnada"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "QUI101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT116",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "QUI102",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF102",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT135",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG102",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Larry Langosta
    {
        "rut": "20987654-K",
        "datos_personales": {
            "nombre": "Larry Langosta",
            "fecha_nacimiento": ISODate("1996-07-20"),
            "genero": "Masculino",
            "direccion": "Playa Goo Lagoon 476, Fondo de Bikini",
            "correo": "larry_langosta@gmail.com",
            "telefono": "957812085"
        },
        "datos_academicos": {
            "carrera": "Pedagogía en Educación Física",
            "codigo_carrera": "PEF",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 5.8,
            "cambios_carrera": null,
            "cambios_universidad": {
                "antigua_universidad": "Universidad del Pacífico",
                "semestre_ingreso": 3
            },
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 960,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 1
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2020-2", "2021-1", "2021-2", "2022-1", "2022-2"]
                },
                {
                    "nombre": "surf",
                    "periodos": ["2020-1", "2020-2", "2021-1", "2021-2", "2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Músculos Marinos"
        },
        "cursos": [
            {
                "codigo": "PED101",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "PEF102",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF103",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED106",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF104",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED102",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "PEF100",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "PEF106",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED105",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF110",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF105",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF108",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED107",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF111",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED103",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF109",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED108",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF119",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "PEF120",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF112",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF119",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF121",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF122",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED109",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF113",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED111",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF123",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF124",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF125",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEF126",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED110",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Karen Computadora
    {
        "rut": "21098765-7",
        "datos_personales": {
            "nombre": "Karen Computadora",
            "fecha_nacimiento": ISODate("1999-12-05"),
            "genero": "Femenino",
            "direccion": "Laboratorio Submarino 789, Fondo de Bikini",
            "correo": "karen_computadora@gmail.com",
            "telefono": "998765432"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil Industrial",
            "codigo_carrera": "IND",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 6.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 660,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2020-1", "2020-2", "2021-1", "2021-2", "2022-1", "2022-2"]
                },
                {
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2", "2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Circuitos Integrados"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT116",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF100",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT105",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS106",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "IND101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT135",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "IND102",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "IND103",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FEN100",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "IND104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "IND105",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FEN101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "IND106",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "FEN119",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gary el Caracol
    {
        "rut": "22109876-5",
        "datos_personales": {
            "nombre": "Gary el Caracol",
            "fecha_nacimiento": ISODate("2001-05-10"),
            "genero": "Masculino",
            "direccion": "Casa de Bob Esponja, Fondo de Bikini",
            "correo": "gary_caracol@gmail.com",
            "telefono": "914763708"
        },
        "datos_academicos": {
            "carrera": "Licenciatura en Astronomía",
            "codigo_carrera": "AST",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 990,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "carrera de caracoles",
                    "periodos": ["2020-1", "2020-2", "2021-2"]
                }
            ],
            "fraternidad": "Los Moluscos Brillantes"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT116",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "QUI101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT105",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT135",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT132",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT136",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST106",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS106",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST104",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC102",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG103",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT108",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT109",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST107",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST105",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS108",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT107",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AST108",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS110",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS114",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG105",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sirenita Cascabel
    {
        "rut": "19894992-2",
        "datos_personales": {
            "nombre": "Sirenita Cascabel",
            "fecha_nacimiento": ISODate("1998-09-15"),
            "genero": "Femenino",
            "direccion": "Arrecife de Coral 456, Fondo de Bikini",
            "correo": "sirenita_cascabel@gmail.com",
            "telefono": "981467381"
        },
        "datos_academicos": {
            "carrera": "Licenciatura en Biología",
            "codigo_carrera": "BIO",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 5.9,
            "cambios_carrera": {
                "carrera_anterior": "Licenciatura en Astronomía",
                "carrera_nueva": "Licenciatura en Biología",
                "anio_cambio": 2022,
                "semestre_cambio": 1
            },
            "cambios_universidad": null,
            "asignaturas_convalidadas": ["CBC100", "QUI101"],
            "creditos_aprobados": 390,
            "becas": "Beca de Mérito Académico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "natación sincronizada",
                    "periodos": ["2021-1", "2021-2", "2022-1", "2022-2"]
                },
                {
                    "nombre": "buceo",
                    "periodos": ["2021-1", "2021-2", "2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Sirenas de Coral"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FRA100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT103",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "MAT116",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "AST101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "QUI101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FRA101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "QUI100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FRA102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO132",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "FRA103",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Don Cangrejo Jr.
    {
        "rut": "20543210-8",
        "datos_personales": {
            "nombre": "Don Cangrejo Jr.",
            "fecha_nacimiento": ISODate("2000-07-22"),
            "genero": "Masculino",
            "direccion": "Avenida del Dinero 23, Fondo de Bikini",
            "correo": "don_cangrejo_jr@gmail.com",
            "telefono": "901585244"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Comercial",
            "codigo_carrera": "FEN",
            "anio_ingreso": 2022,
            "estado": "Alumno en Proceso de Matrícula",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "GER100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "FEN100",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "INF101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "IND100",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "GER101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Vicente Plano
    {
        "rut": "20038869-0",
        "datos_personales": {
            "nombre": "Vicente Plano",
            "fecha_nacimiento": ISODate("2002-02-28"),
            "genero": "Masculino",
            "direccion": "Muelle Azul, Fondo de Bikini",
            "correo": "pepe_pescador@gmail.com",
            "telefono": "930374212"
        },
        "datos_academicos": {
            "carrera": "Artes Teatrales",
            "codigo_carrera": "ATE",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Talento Acuático"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "pesca deportiva",
                    "periodos": ["2022-1"]
                }
            ],
            "fraternidad": "Pescadores Unidos"
        },
        "cursos": [
            {
                "codigo": "ATE100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ATE101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ATE108",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ATE113",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ATE121",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ATE139",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "AMU100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "GER100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ATE102",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ATE109",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ATE114",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Reprobado"
            },
            {
                "codigo": "ATE122",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ATE139",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ATE143",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "ATE144",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "GER101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Estela Marina
    {
        "rut": "21024567-7",
        "datos_personales": {
            "nombre": "Estela Marina",
            "fecha_nacimiento": ISODate("2001-07-15"),
            "genero": "Femenino",
            "direccion": "Playa Estrella 4084, Fondo de Bikini",
            "correo": "estela_marina@gmail.com",
            "telefono": "912345678"
        },
        "datos_academicos": {
            "carrera": "Pedagogía en Ingles",
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 6.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.75,
            "porcentaje_pago_directo": 0.25,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "natación",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "buceo",
                    "periodos": ["2022-2"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        },
        "cursos": [
            {
                "codigo": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED106",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN116",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "PIN101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "PIN105",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "PED101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "PED107",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "PIN117",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Luisa Fernández
    {
        "rut": "19860931-5",
        "datos_personales": {
            "nombre": "Luisa Fernández",
            "fecha_nacimiento": ISODate("1998-08-16"),
            "genero": "Femenino",
            "direccion": "Av. Libertad 1234, Santiago",
            "correo": "luisa.fernandez@gmail.com",
            "telefono": "945548320"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil Industrial",
            "codigo_carrera": "IND",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 150,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": [],
            "fraternidad": "Las Industriosas"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT116",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "INF100",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Carlos Mendoza
    {
        "rut": "20008948-0",
        "datos_personales": {
            "nombre": "Carlos Mendoza",
            "fecha_nacimiento": ISODate("1995-04-03"),
            "genero": "Masculino",
            "direccion": "Calle Einstein 567, Concepción",
            "correo": "carlos.mendoza@gmail.com",
            "telefono": "948548828"
        },
        "datos_academicos": {
            "carrera": "Licenciatura en Física",
            "codigo_carrera": "FIS",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": [],
            "fraternidad": "Los Cuánticos"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "QUI100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "INF100",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ana María Soto
    {
        "rut": "19446902-0",
        "datos_personales": {
            "nombre": "Ana María Soto",
            "fecha_nacimiento": ISODate("1999-04-21"),
            "genero": "Femenino",
            "direccion": "Pasaje de los Colores 789, Valparaíso",
            "correo": "anamaria.soto@gmail.com",
            "telefono": "952385664"
        },
        "datos_academicos": {
            "carrera": "Artes Visuales",
            "codigo_carrera": "AVI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": [],
            "fraternidad": "Los Pinceles"
        },
        "cursos": [
            {
                "codigo": "AVI100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI106",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI108",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI113",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "AVI115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI117",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI107",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI109",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI113",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI118",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI123",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Javier Rojas
    {
        "rut": "19788771-0",
        "datos_personales": {
            "nombre": "Javier Rojas",
            "fecha_nacimiento": ISODate("1997-09-05"),
            "genero": "Masculino",
            "direccion": "Av. Construcción 4321, La Serena",
            "correo": "javier.rojas@gmail.com",
            "telefono": "985511564"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil",
            "codigo_carrera": "ICV",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": [],
            "fraternidad": "Los Constructores"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "INF101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Valentina Castro
    {
        "rut": "20069378-7",
        "datos_personales": {
            "nombre": "Valentina Castro",
            "fecha_nacimiento": ISODate("2001-06-15"),
            "genero": "Femenino",
            "direccion": "Av. Los Peces 234, Fondo de Bikini",
            "correo": "valentina.castro@gmail.com",
            "telefono": "912488854"
        },
        "datos_academicos": {
            "carrera": "Pedagogía en Ingles",
            "codigo_carrera": "PIN",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 6.3,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 900,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "volleyball",
                    "periodos": ["2020-1", "2020-2", "2021-1", "2021-2"]
                }
            ],
            "fraternidad": "Los Maestroa"
        },
        "cursos": [
            {
                "codigo": "ENG100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN104",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED106",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN103",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN116",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN105",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED107",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN117",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN108",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED108",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN110",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG103",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN109",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED109",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN107",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED105",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED103",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED110",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN106",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN112",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PIN111",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG105",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "PIN113",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "PED111",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "PIN118",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "PIN119",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "PIN120",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Rodrigo Pérez
    {
        "rut": "20009327-5",
        "datos_personales": {
            "nombre": "Rodrigo Pérez",
            "fecha_nacimiento": ISODate("2001-03-15"),
            "genero": "Masculino",
            "direccion": "Av. Circuito 789, Santiago",
            "correo": "rodrigo.perez@gmail.com",
            "telefono": "912345678"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil Electrónica",
            "codigo_carrera": "IEL",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 120,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "ajedrez",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Circuitos"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "INF100",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "IEL100",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Camila Vargas
    {
        "rut": "18892255-4",
        "datos_personales": {
            "nombre": "Camila Vargas",
            "fecha_nacimiento": ISODate("1995-11-23"),
            "genero": "Femenino",
            "direccion": "Av. Los Químicos 567, Santiago",
            "correo": "camila.vargas@gmail.com",
            "telefono": "940166055"
        },
        "datos_academicos": {
            "carrera": "Licenciatura en Química",
            "codigo_carrera": "QUI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "volleyball",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Químicas"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "QUI100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "INF101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Felipe Muñoz
    {
        "rut": "19927245-4",
        "datos_personales": {
            "nombre": "Felipe Muñoz",
            "fecha_nacimiento": ISODate("1997-06-15"),
            "genero": "Masculino",
            "direccion": "Av. Los Bytes 567, Santiago",
            "correo": "felipe.munoz@gmail.com",
            "telefono": "945678123"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil Informática",
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Vocación de Ingeniero"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "ajedrez",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Programadores"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "CIC101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FRA100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "INF101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "QUI101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "FRA101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Isabella Contreras
    {
        "rut": "19806539-0",
        "datos_personales": {
            "nombre": "Isabella Contreras",
            "fecha_nacimiento": ISODate("2001-03-15"),
            "genero": "Femenino",
            "direccion": "Av. Providencia 1234, Santiago",
            "correo": "isabella.contreras@universidad.cl",
            "telefono": "956789012"
        },
        "datos_academicos": {
            "carrera": "Artes Literarias",
            "codigo_carrera": "ALI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": [],
            "fraternidad": null
        },
        "cursos": [
            {
                "codigo": "ALI100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI107",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI111",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI115",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ALI108",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ALI112",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "ALI116",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Matías Herrera
    {
        "rut": "20070231-K",
        "datos_personales": {
            "nombre": "Matías Herrera",
            "fecha_nacimiento": ISODate("2001-06-15"),
            "genero": "Masculino",
            "direccion": "Av. Los Profesores 456, Santiago",
            "correo": "matias.herrera@universidad.cl",
            "telefono": "945678123"
        },
        "datos_academicos": {
            "carrera": "Pedagogía en Matemáticas",
            "codigo_carrera": "PEM",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 570,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": [],
            "fraternidad": "Los Maestroa"
        },
        "cursos": [
            {
                "codigo": "PEM100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT103",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Reprobado"
            },
            {
                "codigo": "MAT101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT124",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED106",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEM101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Reprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT116",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT125",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEM104",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Reprobado"
            },
            {
                "codigo": "PEM102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT105",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT117",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "MAT135",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEM105",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PED100",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT107",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT117",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "MAT118",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "PED107",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "PED103",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "PEM107",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG102",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Martín González
    {
        "rut": "19965731-3",
        "datos_personales": {
            "nombre": "Martín González",
            "fecha_nacimiento": ISODate("1997-05-12"),
            "genero": "Masculino",
            "direccion": "Av. Los Científicos 123, Santiago",
            "correo": "martin.gonzalez@gmail.com",
            "telefono": "912345678"
        },
        "datos_academicos": {
            "carrera": "Licenciatura en Física",
            "codigo_carrera": "FIS",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 480,
            "becas": "Beca Vocación Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "ajedrez",
                    "periodos": ["2021-1", "2021-2", "2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Cuánticos"
        },
        "cursos": [
            {
                "codigo": "MAT103",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "QUI100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CHI100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT115",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "FIS101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "INF101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "QUI101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "CHI101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT135",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "FIS106",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "INF102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CHI102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "MAT105",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS103",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS106",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS104",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "FIS115",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC102",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "CHI103",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Catalina Ramírez
    {
        "rut": "20069841-K",
        "datos_personales": {
            "nombre": "Catalina Ramírez",
            "fecha_nacimiento": ISODate("2002-03-22"),
            "genero": "Femenino",
            "direccion": "Calle Los Escritores 789, Santiago",
            "correo": "catalina.ramirez@universidad.cl",
            "telefono": "932456789"
        },
        "datos_academicos": {
            "carrera": "Artes Literarias",
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 5.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 660,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": null
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2021-1", "2021-2", "2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Cascarudos"
        },
        "cursos": [
            {
                "codigo": "ALI100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Reprobado"
            },
            {
                "codigo": "ALI103",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI107",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI111",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI115",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEL100",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEL105",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI102",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI104",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI108",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "ALI112",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI116",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEL106",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEL107",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEL112",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI108",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI105",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI109",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "ALI113",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ALI117",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "PEL120",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "PEL115",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "PEL113",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ALI109",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ALI106",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "ALI110",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ALI114",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "ALI118",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG103",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diego Sánchez
    {
        "rut": "19474939-2",
        "datos_personales": {
            "nombre": "Diego Sánchez",
            "fecha_nacimiento": ISODate("1999-01-01"),
            "genero": "Masculino",
            "direccion": "Av. Del Arte 123, Fondo de Bikini",
            "correo": "diego.sanchez@universidad.cl",
            "telefono": "912345678"
        },
        "datos_academicos": {
            "carrera": "Artes Visuales",
            "codigo_carrera": "AVI",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 5.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1140,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "fútbol",
                    "periodos": ["2021-1"]
                }
            ],
            "fraternidad": "Los Pinceles"
        },
        "cursos": [
            {
                "codigo": "AVI100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI106",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI108",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "AVI113",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI115",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI117",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI123",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI107",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI108",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI109",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI114",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI116",
                "anio": 2020,
                "semestre": 2,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "AVI118",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG101",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI127",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI124",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI110",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI116",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI119",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI129",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI125",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Reprobado"
            },
            {
                "codigo": "ENG102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI135",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI131",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI103",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI125",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI120",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI126",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI128",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI111",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "ENG103",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI133",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI121",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI112",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI137",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI136",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI132",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Reprobado"
            },
            {
                "codigo": "ENG104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "AVI134",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI105",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI122",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI132",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI138",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI141",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI142",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AVI143",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "ENG105",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Padmé Amidala
    {
        "rut": "19106848-3",
        "datos_personales": {
            "nombre": "Padmé Amidala",
            "fecha_nacimiento": ISODate("2004-11-04"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "padme_amidala@gmail.com",
            "telefono": "938621040"
        },
        "datos_academicos": {
            "carrera": "Licenciatura en Biología",
            "codigo_carrera": "BIO",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 150,
            "becas": "Beca Vocación Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "buceo",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Valde de Carnada"
        },
        "cursos": [
            {
                "codigo": "BIO100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "BIO105",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO106",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO107",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO108",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "BIO109",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dinah Lance
    {
        "rut": "20241380-3",
        "datos_personales": {
            "nombre": "Dinah Lance",
            "fecha_nacimiento": ISODate("2003-04-27"),
            "genero": "Femenino",
            "direccion": "Metrópolis",
            "correo": "dinah_lance@gmail.com",
            "telefono": "994419900"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil Industrial",
            "codigo_carrera": "IND",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 6.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 120,
            "becas": "Beca de Mérito Académico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "fútbol",
                    "periodos": ["2021-1", "2021-2"]
                },
                {
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2"]
                }
            ],
            "fraternidad": "Los Moluscos Brillantes"
        },
        "cursos": [
            {
                "codigo": "CBC100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Reprobado"
            },
            {
                "codigo": "CBC102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC103",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC104",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC105",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC106",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC107",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC108",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC109",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Manchitas
    {
        "rut": "19389774-6",
        "datos_personales": {
            "nombre": "Manchitas",
            "fecha_nacimiento": ISODate("2004-02-05"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "manchitas@gmail.com",
            "telefono": "974330544"
        },
        "datos_academicos": {
            "carrera": "Pedagogía en Ingles",
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 120,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        },
        "cursos": [
            {
                "codigo": "CBC100",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "CBC101",
                "anio": 2022,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC102",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC103",
                "anio": 2022,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC104",
                "anio": 2022,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC105",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC106",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC107",
                "anio": 2022,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC108",
                "anio": 2022,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC109",
                "anio": 2022,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Natasha Romanoff
    {
        "rut": "20008815-8",
        "datos_personales": {
            "nombre": "Natasha Romanoff",
            "fecha_nacimiento": ISODate("2003-12-03"),
            "genero": "Femenino",
            "direccion": "Nueva York",
            "correo": "natasha_romanoff@gmail.com",
            "telefono": "912401718"
        },
        "datos_academicos": {
            "carrera": "Licenciatura en Astronomía",
            "codigo_carrera": "AST",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 5.3,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 150,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2021-1", "2021-2"]
                },
                {
                    "nombre": "carrera de caracoles",
                    "periodos": ["2021-1", "2021-2"]
                }
            ],
            "fraternidad": "Los Constructores"
        },
        "cursos": [
            {
                "codigo": "AST100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST103",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST104",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "AST105",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "AST106",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "AST107",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AST108",
                "anio": 2021,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "AST109",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Wanda Maximoff
    {
        "rut": "21455149-7",
        "datos_personales": {
            "nombre": "Wanda Maximoff",
            "fecha_nacimiento": ISODate("2002-12-17"),
            "genero": "Masculino",
            "direccion": "Nueva York",
            "correo": "wanda_maximoff@gmail.com",
            "telefono": "914062724"
        },
        "datos_academicos": {
            "carrera": "Artes Musicales",
            "codigo_carrera": "AMU",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 6.4,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 150,
            "becas": "Beca Talento Científico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "boxeo",
                    "periodos": ["2020-1", "2020-2"]
                }
            ],
            "fraternidad": "Valde de Carnada"
        },
        "cursos": [
            {
                "codigo": "CBC100",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC101",
                "anio": 2020,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC102",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC103",
                "anio": 2020,
                "semestre": 1,
                "seccion": 1,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC104",
                "anio": 2020,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC105",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC106",
                "anio": 2020,
                "semestre": 2,
                "seccion": 1,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC107",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC108",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC109",
                "anio": 2020,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            }
        ]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Brock
    {
        "rut": "19927198-9",
        "datos_personales": {
            "nombre": "Brock",
            "fecha_nacimiento": ISODate("2003-02-12"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "brock@gmail.com",
            "telefono": "990703142"
        },
        "datos_academicos": {
            "carrera": "Ingeniería Civil Mecánica",
            "codigo_carrera": "MEC",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 120,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2021-1", "2021-2"]
                },
                {
                    "nombre": "ajedrez",
                    "periodos": ["2021-1", "2021-2"]
                }
            ],
            "fraternidad": "Las Industriosas"
        },
        "cursos": [
            {
                "codigo": "CBC100",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC101",
                "anio": 2021,
                "semestre": 1,
                "seccion": 1,
                "estado": "Reprobado"
            },
            {
                "codigo": "CBC102",
                "anio": 2021,
                "semestre": 1,
                "seccion": 2,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC103",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC104",
                "anio": 2021,
                "semestre": 1,
                "seccion": 3,
                "estado": "Aprobado"
            },
            {
                "codigo": "CBC105",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC106",
                "anio": 2021,
                "semestre": 2,
                "seccion": 3,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC107",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC108",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            },
            {
                "codigo": "CBC109",
                "anio": 2021,
                "semestre": 2,
                "seccion": 2,
                "estado": "Cursando"
            }
        ]
    }
]);

db.students.deleteMany({})

db.version()
