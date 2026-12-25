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
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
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
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": {
                "antigua_universidad": "Universidad Stanford",
                "semestre_ingreso": 1
            },
            "asignaturas_convalidadas": ["ENG100", "ENG101"],
            "creditos_aprobados": 180,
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
        }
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
            "codigo_carrera": "BIO",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": {
                "carrera_anterior": "Ciencias Físicas",
                "carrera_nueva": "Ciencias Biológicas",
                "anio_cambio": 2021,
                "semestre_cambio": 1
            },
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 990,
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
        }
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
            "codigo_carrera": "AMU",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 510,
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
        }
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
            "codigo_carrera": "AMU",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": null,
            "cambios_carrera": null,
            "cambios_universidad": {
                "antigua_universidad": "Universidad Oxford",
                "semestre_ingreso": 1
            },
            "asignaturas_convalidadas": ["ENG100", "ENG101"],
            "creditos_aprobados": 0,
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
        }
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
            "codigo_carrera": "MEC",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
        }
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
            "codigo_carrera": "INF",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": {
                "carrera_anterior": "Química",
                "carrera_nueva": "Ingeniería Civil Informática",
                "anio_cambio": 2022,
                "semestre_cambio": 1
            },
            "cambios_universidad": null,
            "asignaturas_convalidadas": ["QUI101", "QUI102"],
            "creditos_aprobados": 630,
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
            "fraternidad": "Balde de Carnada"
        }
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
            "codigo_carrera": "PEF",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": {
                "antigua_universidad": "Universidad del Pacífico",
                "semestre_ingreso": 3
            },
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 900,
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
        }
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
            "codigo_carrera": "IND",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
            "fraternidad": "Los Circuitos Integrados"
        }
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
            "codigo_carrera": "AST",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
        }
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
            "codigo_carrera": "BIO",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": {
                "carrera_anterior": "Licenciatura en Astronomía",
                "carrera_nueva": "Licenciatura en Biología",
                "anio_cambio": 2022,
                "semestre_cambio": 1
            },
            "cambios_universidad": null,
            "asignaturas_convalidadas": ["CBC100", "QUI101"],
            "creditos_aprobados": 540,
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
        }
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
            "codigo_carrera": "FEN",
            "anio_ingreso": 2022,
            "estado": "Alumno en Proceso de Matrícula",
            "pga": 4.9,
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
            "deportes": null,
            "fraternidad": null
        }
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
            "codigo_carrera": "ATE",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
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
        }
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
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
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
        }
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
            "codigo_carrera": "IND",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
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
            "codigo_carrera": "FIS",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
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
            "codigo_carrera": "AVI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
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
        }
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
            "codigo_carrera": "ICV",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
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
            "codigo_carrera": "PIN",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 870,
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
            "fraternidad": "Los Maestros"
        }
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
            "codigo_carrera": "IEL",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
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
            "codigo_carrera": "QUI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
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
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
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
            "codigo_carrera": "ALI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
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
        }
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
            "codigo_carrera": "PEM",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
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
            "fraternidad": "Los Maestros"
        }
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
            "codigo_carrera": "FIS",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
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
        }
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
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 570,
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
        }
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
            "codigo_carrera": "AVI",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
        }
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
            "codigo_carrera": "BIO",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
            "fraternidad": "Balde de Carnada"
        }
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
            "codigo_carrera": "IND",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
        }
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
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.3,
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
        }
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
            "codigo_carrera": "AST",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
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
            "codigo_carrera": "AMU",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
            "fraternidad": "Balde de Carnada"
        }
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
            "codigo_carrera": "MEC",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nelson Muntz
    {
        "rut": "18838933-3",
        "datos_personales": {
            "nombre": "Nelson Muntz",
            "fecha_nacimiento": ISODate("2004-10-27"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "nelson_muntz@gmail.com",
            "telefono": "915075463"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "e-sports",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "robótica",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diddy Kong
    {
        "rut": "17104285-2",
        "datos_personales": {
            "nombre": "Diddy Kong",
            "fecha_nacimiento": ISODate("2004-07-25"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "diddy_kong@gmail.com",
            "telefono": "925626756"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Maggie Simpson
    {
        "rut": "13929635-4",
        "datos_personales": {
            "nombre": "Maggie Simpson",
            "fecha_nacimiento": ISODate("2004-04-12"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "maggie_simpson@gmail.com",
            "telefono": "976505386"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "carrera de caracoles",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Trunks
    {
        "rut": "13493167-1",
        "datos_personales": {
            "nombre": "Trunks",
            "fecha_nacimiento": ISODate("2004-05-15"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "trunks@gmail.com",
            "telefono": "950509581"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Robin Buckley
    {
        "rut": "19807973-1",
        "datos_personales": {
            "nombre": "Robin Buckley",
            "fecha_nacimiento": ISODate("2004-04-19"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "robin_buckley@gmail.com",
            "telefono": "932049451"
        },
        "datos_academicos": {
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "natación sincronizada",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Cascarudos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Burro
    {
        "rut": "20037916-0",
        "datos_personales": {
            "nombre": "Burro",
            "fecha_nacimiento": ISODate("2004-05-04"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "burro@gmail.com",
            "telefono": "918585464"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Haymitch Abernathy
    {
        "rut": "19853082-4",
        "datos_personales": {
            "nombre": "Haymitch Abernathy",
            "fecha_nacimiento": ISODate("2004-03-29"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "haymitch_abernathy@gmail.com",
            "telefono": "911704763"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "natación",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Milhouse Van Houten
    {
        "rut": "20037781-8",
        "datos_personales": {
            "nombre": "Milhouse Van Houten",
            "fecha_nacimiento": ISODate("2004-03-02"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "milhouse_van_houten@gmail.com",
            "telefono": "950936733"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "carrera de caracoles",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "surf",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Programadores"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ganondorf
    {
        "rut": "19965805-0",
        "datos_personales": {
            "nombre": "Ganondorf",
            "fecha_nacimiento": ISODate("2004-07-28"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "ganondorf@gmail.com",
            "telefono": "953019285"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Jengibre
    {
        "rut": "19576320-8",
        "datos_personales": {
            "nombre": "Jengibre",
            "fecha_nacimiento": ISODate("2004-04-02"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "jengibre@gmail.com",
            "telefono": "976232085"
        },
        "datos_academicos": {
            "codigo_carrera": "IND",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Vocación de Ingeniero"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "e-sports",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Clark Kent
    {
        "rut": "19807344-K",
        "datos_personales": {
            "nombre": "Clark Kent",
            "fecha_nacimiento": ISODate("2004-04-14"),
            "genero": "Femenino",
            "direccion": "Metrópolis",
            "correo": "clark_kent@gmail.com",
            "telefono": "917148012"
        },
        "datos_academicos": {
            "codigo_carrera": "AST",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "ajedrez",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fred el Pez
    {
        "rut": "19807583-3",
        "datos_personales": {
            "nombre": "Fred el Pez",
            "fecha_nacimiento": ISODate("2004-06-13"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "fred_el_pez@gmail.com",
            "telefono": "999686195"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fred Weasley
    {
        "rut": "19390524-2",
        "datos_personales": {
            "nombre": "Fred Weasley",
            "fecha_nacimiento": ISODate("2004-03-10"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "fred_weasley@gmail.com",
            "telefono": "988013178"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca de Trabajadora"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "karate",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sireno Man
    {
        "rut": "20069803-7",
        "datos_personales": {
            "nombre": "Sireno Man",
            "fecha_nacimiento": ISODate("2004-04-25"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "sireno_man@gmail.com",
            "telefono": "951412798"
        },
        "datos_academicos": {
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Goku
    {
        "rut": "19965637-6",
        "datos_personales": {
            "nombre": "Goku",
            "fecha_nacimiento": ISODate("2004-07-23"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "goku@gmail.com",
            "telefono": "955955761"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Talento Acuático"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Moluscos Brillantes"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // May
    {
        "rut": "19346801-2",
        "datos_personales": {
            "nombre": "May",
            "fecha_nacimiento": ISODate("2004-03-23"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "may@gmail.com",
            "telefono": "972180628"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "e-sports",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Constructores"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Wall-E
    {
        "rut": "19895069-6",
        "datos_personales": {
            "nombre": "Wall-E",
            "fecha_nacimiento": ISODate("2004-11-29"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "walle@gmail.com",
            "telefono": "914337981"
        },
        "datos_academicos": {
            "codigo_carrera": "IND",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.3,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Texanos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Don Cangrejo
    {
        "rut": "20037809-1",
        "datos_personales": {
            "nombre": "Don Cangrejo",
            "fecha_nacimiento": ISODate("2004-11-29"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "don_cangrejo@gmail.com",
            "telefono": "980614849"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Vocación de Ingeniero"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Rock Lee
    {
        "rut": "19896974-5",
        "datos_personales": {
            "nombre": "Rock Lee",
            "fecha_nacimiento": ISODate("2004-11-18"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "rock_lee@gmail.com",
            "telefono": "976351291"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nancy Wheeler
    {
        "rut": "19849760-6",
        "datos_personales": {
            "nombre": "Nancy Wheeler",
            "fecha_nacimiento": ISODate("2004-11-17"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "nancy_wheeler@gmail.com",
            "telefono": "994141191"
        },
        "datos_academicos": {
            "codigo_carrera": "AST",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "natación sincronizada",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "karate",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Químicas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Suki
    {
        "rut": "19687125-K",
        "datos_personales": {
            "nombre": "Suki",
            "fecha_nacimiento": ISODate("2004-08-05"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "suki@gmail.com",
            "telefono": "936280227"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "golf",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Pinceles"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mike Wheeler
    {
        "rut": "19083254-6",
        "datos_personales": {
            "nombre": "Mike Wheeler",
            "fecha_nacimiento": ISODate("2004-04-02"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "mike_wheeler@gmail.com",
            "telefono": "964610979"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "fútbol",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Yoshi
    {
        "rut": "19393053-0",
        "datos_personales": {
            "nombre": "Yoshi",
            "fecha_nacimiento": ISODate("2004-04-01"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "yoshi@gmail.com",
            "telefono": "928660546"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Asami Sato
    {
        "rut": "19905365-5",
        "datos_personales": {
            "nombre": "Asami Sato",
            "fecha_nacimiento": ISODate("2004-12-18"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "asami_sato@gmail.com",
            "telefono": "975809636"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "boxeo",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Iroh
    {
        "rut": "20008289-3",
        "datos_personales": {
            "nombre": "Iroh",
            "fecha_nacimiento": ISODate("2004-09-17"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "iroh@gmail.com",
            "telefono": "946911100"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "buceo",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Portgas D. Ace
    {
        "rut": "20026489-4",
        "datos_personales": {
            "nombre": "Portgas D. Ace",
            "fecha_nacimiento": ISODate("2004-08-31"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "portgas_d_ace@gmail.com",
            "telefono": "983001050"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "karate",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Hal Jordan
    {
        "rut": "20070490-8",
        "datos_personales": {
            "nombre": "Hal Jordan",
            "fecha_nacimiento": ISODate("2004-07-06"),
            "genero": "Masculino",
            "direccion": "Metrópolis",
            "correo": "hal_jordan@gmail.com",
            "telefono": "976547461"
        },
        "datos_academicos": {
            "codigo_carrera": "IND",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Mérito Académico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Balde de Carnada"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Stanley Hudson
    {
        "rut": "18982921-3",
        "datos_personales": {
            "nombre": "Stanley Hudson",
            "fecha_nacimiento": ISODate("2004-05-09"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "stanley_hudson@gmail.com",
            "telefono": "958315140"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "golf",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "robótica",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mako
    {
        "rut": "19651536-4",
        "datos_personales": {
            "nombre": "Mako",
            "fecha_nacimiento": ISODate("2004-10-03"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "mako@gmail.com",
            "telefono": "949802017"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Circuitos Integrados"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Percebe el Pirata
    {
        "rut": "19475085-4",
        "datos_personales": {
            "nombre": "Percebe el Pirata",
            "fecha_nacimiento": ISODate("2004-09-21"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "percebe_el_pirata@gmail.com",
            "telefono": "981388523"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Músculos Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Montgomery Scott
    {
        "rut": "19098025-1",
        "datos_personales": {
            "nombre": "Montgomery Scott",
            "fecha_nacimiento": ISODate("2004-09-09"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "montgomery_scott@gmail.com",
            "telefono": "948977359"
        },
        "datos_academicos": {
            "codigo_carrera": "AST",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.4,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "fútbol",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "tenis",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Sirenas de Coral"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Chico Percebe
    {
        "rut": "19472453-5",
        "datos_personales": {
            "nombre": "Chico Percebe",
            "fecha_nacimiento": ISODate("2004-07-30"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "chico_percebe@gmail.com",
            "telefono": "974610328"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.4,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Jiraiya
    {
        "rut": "19045368-5",
        "datos_personales": {
            "nombre": "Jiraiya",
            "fecha_nacimiento": ISODate("2004-04-05"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "jiraiya@gmail.com",
            "telefono": "961948859"
        },
        "datos_academicos": {
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "buceo",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Itachi Uchiha
    {
        "rut": "20069531-3",
        "datos_personales": {
            "nombre": "Itachi Uchiha",
            "fecha_nacimiento": ISODate("2004-02-20"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "itachi_uchiha@gmail.com",
            "telefono": "983876375"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Músculos Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Korra
    {
        "rut": "17670018-1",
        "datos_personales": {
            "nombre": "Korra",
            "fecha_nacimiento": ISODate("2004-04-27"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "korra@gmail.com",
            "telefono": "911587315"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "buceo",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "natación sincronizada",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bolin
    {
        "rut": "20070202-6",
        "datos_personales": {
            "nombre": "Bolin",
            "fecha_nacimiento": ISODate("2004-10-31"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "bolin@gmail.com",
            "telefono": "956214725"
        },
        "datos_academicos": {
            "codigo_carrera": "AVI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Selina Kyle
    {
        "rut": "19895206-0",
        "datos_personales": {
            "nombre": "Selina Kyle",
            "fecha_nacimiento": ISODate("2004-11-16"),
            "genero": "Masculino",
            "direccion": "Metrópolis",
            "correo": "selina_kyle@gmail.com",
            "telefono": "953088147"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "pesca deportiva",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "fútbol",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Constructores"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Marge Simpson
    {
        "rut": "19803800-8",
        "datos_personales": {
            "nombre": "Marge Simpson",
            "fecha_nacimiento": ISODate("2004-02-06"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "marge_simpson@gmail.com",
            "telefono": "958813454"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Alta Gamma"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Han Solo
    {
        "rut": "17040037-2",
        "datos_personales": {
            "nombre": "Han Solo",
            "fecha_nacimiento": ISODate("2004-05-05"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "han_solo@gmail.com",
            "telefono": "918783033"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "karate",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "golf",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Pescadores Unidos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Eleven
    {
        "rut": "19927505-4",
        "datos_personales": {
            "nombre": "Eleven",
            "fecha_nacimiento": ISODate("2004-06-20"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "eleven@gmail.com",
            "telefono": "922639355"
        },
        "datos_academicos": {
            "codigo_carrera": "IND",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Goten
    {
        "rut": "19806718-0",
        "datos_personales": {
            "nombre": "Goten",
            "fecha_nacimiento": ISODate("2004-09-08"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "goten@gmail.com",
            "telefono": "953499325"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Vocación Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nico Robin
    {
        "rut": "19471870-5",
        "datos_personales": {
            "nombre": "Nico Robin",
            "fecha_nacimiento": ISODate("2004-04-30"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "nico_robin@gmail.com",
            "telefono": "995590530"
        },
        "datos_academicos": {
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Pescadores Unidos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Tsunade
    {
        "rut": "20150383-3",
        "datos_personales": {
            "nombre": "Tsunade",
            "fecha_nacimiento": ISODate("2004-04-03"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "tsunade@gmail.com",
            "telefono": "916777953"
        },
        "datos_academicos": {
            "codigo_carrera": "AST",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "buceo",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "natación sincronizada",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Harley Quinn
    {
        "rut": "19045395-2",
        "datos_personales": {
            "nombre": "Harley Quinn",
            "fecha_nacimiento": ISODate("2004-10-10"),
            "genero": "Femenino",
            "direccion": "Metrópolis",
            "correo": "harley_quinn@gmail.com",
            "telefono": "979177999"
        },
        "datos_academicos": {
            "codigo_carrera": "FEN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Vocación de Ingeniero"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fiona
    {
        "rut": "20008609-0",
        "datos_personales": {
            "nombre": "Fiona",
            "fecha_nacimiento": ISODate("2004-12-12"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "fiona@gmail.com",
            "telefono": "971033268"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "buceo",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Sirenas Doradas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gamora
    {
        "rut": "19697193-9",
        "datos_personales": {
            "nombre": "Gamora",
            "fecha_nacimiento": ISODate("2004-03-07"),
            "genero": "Masculino",
            "direccion": "Nueva York",
            "correo": "gamora@gmail.com",
            "telefono": "974924426"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Circuitos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Poe Dameron
    {
        "rut": "19363528-8",
        "datos_personales": {
            "nombre": "Poe Dameron",
            "fecha_nacimiento": ISODate("2004-07-04"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "poe_dameron@gmail.com",
            "telefono": "933303035"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Deportiva"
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
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Pinceles"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Holandés Volador
    {
        "rut": "19808108-6",
        "datos_personales": {
            "nombre": "Holandés Volador",
            "fecha_nacimiento": ISODate("2004-07-19"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "holandes_volador@gmail.com",
            "telefono": "983736247"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "natación",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Captain Falcon
    {
        "rut": "19847307-3",
        "datos_personales": {
            "nombre": "Captain Falcon",
            "fecha_nacimiento": ISODate("2004-05-26"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "captain_falcon@gmail.com",
            "telefono": "942895938"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Talento Científico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "fútbol",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Circuitos Integrados"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Simba
    {
        "rut": "20185721-K",
        "datos_personales": {
            "nombre": "Simba",
            "fecha_nacimiento": ISODate("2004-11-05"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "simba@gmail.com",
            "telefono": "923814353"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 150,
            "becas": "Beca Estatal"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "ajedrez",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gohan
    {
        "rut": "19611360-6",
        "datos_personales": {
            "nombre": "Gohan",
            "fecha_nacimiento": ISODate("2004-04-06"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "gohan@gmail.com",
            "telefono": "956314593"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Balde de Carnada"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pavel Chekov
    {
        "rut": "19389659-6",
        "datos_personales": {
            "nombre": "Pavel Chekov",
            "fecha_nacimiento": ISODate("2004-12-17"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "pavel_chekov@gmail.com",
            "telefono": "960740799"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Químicas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Leia Organa
    {
        "rut": "19896130-2",
        "datos_personales": {
            "nombre": "Leia Organa",
            "fecha_nacimiento": ISODate("2004-07-15"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "leia_organa@gmail.com",
            "telefono": "937845947"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "carrera de caracoles",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Las Sirenas Doradas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ron Weasley
    {
        "rut": "19294873-8",
        "datos_personales": {
            "nombre": "Ron Weasley",
            "fecha_nacimiento": ISODate("2004-11-15"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "ron_weasley@gmail.com",
            "telefono": "918836706"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Mérito Académico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Constructores"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gato con Botas
    {
        "rut": "20028282-5",
        "datos_personales": {
            "nombre": "Gato con Botas",
            "fecha_nacimiento": ISODate("2004-05-31"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "gato_con_botas@gmail.com",
            "telefono": "929134835"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 3.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 120,
            "becas": "Beca Talento Científico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Circuitos Integrados"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Katniss Everdeen
    {
        "rut": "19696880-6",
        "datos_personales": {
            "nombre": "Katniss Everdeen",
            "fecha_nacimiento": ISODate("2004-05-01"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "katniss_everdeen@gmail.com",
            "telefono": "914108743"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.4,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 150,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "natación",
                    "periodos": ["2022-1", "2022-2"]
                },
                {
                    "nombre": "boxeo",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Anakin Skywalker
    {
        "rut": "19897427-7",
        "datos_personales": {
            "nombre": "Anakin Skywalker",
            "fecha_nacimiento": ISODate("2004-03-13"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "anakin_skywalker@gmail.com",
            "telefono": "945314576"
        },
        "datos_academicos": {
            "codigo_carrera": "INF",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Vocación Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "boxeo",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dustin Henderson
    {
        "rut": "19255011-4",
        "datos_personales": {
            "nombre": "Dustin Henderson",
            "fecha_nacimiento": ISODate("2004-05-24"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "dustin_henderson@gmail.com",
            "telefono": "985113559"
        },
        "datos_academicos": {
            "codigo_carrera": "AVI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 5.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Blue
    {
        "rut": "19446514-9",
        "datos_personales": {
            "nombre": "Blue",
            "fecha_nacimiento": ISODate("2004-08-31"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "blue@gmail.com",
            "telefono": "930939020"
        },
        "datos_academicos": {
            "codigo_carrera": "FEN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "robótica",
                    "periodos": ["2022-1", "2022-2"]
                }
            ],
            "fraternidad": "Pescadores Unidos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Buzz Lightyear
    {
        "rut": "19806063-1",
        "datos_personales": {
            "nombre": "Buzz Lightyear",
            "fecha_nacimiento": ISODate("2004-03-04"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "buzz_lightyear@gmail.com",
            "telefono": "969448987"
        },
        "datos_academicos": {
            "codigo_carrera": "FEN",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Vocación de Ingeniero"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Luna Lovegood
    {
        "rut": "20068728-0",
        "datos_personales": {
            "nombre": "Luna Lovegood",
            "fecha_nacimiento": ISODate("2003-05-20"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "luna_lovegood@gmail.com",
            "telefono": "944863410"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 510,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Rachel Green
    {
        "rut": "19386592-5",
        "datos_personales": {
            "nombre": "Rachel Green",
            "fecha_nacimiento": ISODate("2003-06-03"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "rachel_green@gmail.com",
            "telefono": "962429780"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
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
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Moluscos Brillantes"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Woody
    {
        "rut": "19878170-3",
        "datos_personales": {
            "nombre": "Woody",
            "fecha_nacimiento": ISODate("2003-09-09"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "woody@gmail.com",
            "telefono": "947983078"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca de Pedagogía"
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
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "volleyball",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ginny Weasley
    {
        "rut": "19927206-3",
        "datos_personales": {
            "nombre": "Ginny Weasley",
            "fecha_nacimiento": ISODate("2003-01-20"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "ginny_weasley@gmail.com",
            "telefono": "966700253"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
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
                    "nombre": "natación sincronizada",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dick Grayson
    {
        "rut": "19876155-9",
        "datos_personales": {
            "nombre": "Dick Grayson",
            "fecha_nacimiento": ISODate("2003-11-04"),
            "genero": "Femenino",
            "direccion": "Metrópolis",
            "correo": "dick_grayson@gmail.com",
            "telefono": "911022265"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lisa Simpson
    {
        "rut": "19927633-6",
        "datos_personales": {
            "nombre": "Lisa Simpson",
            "fecha_nacimiento": ISODate("2003-11-04"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "lisa_simpson@gmail.com",
            "telefono": "942464566"
        },
        "datos_academicos": {
            "codigo_carrera": "AVI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 570,
            "becas": "Beca Vocación Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Constructores"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gunther
    {
        "rut": "13830131-1",
        "datos_personales": {
            "nombre": "Gunther",
            "fecha_nacimiento": ISODate("2003-03-24"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "gunther@gmail.com",
            "telefono": "987892334"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "buceo",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Pinceles"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sasuke Uchiha
    {
        "rut": "15564921-6",
        "datos_personales": {
            "nombre": "Sasuke Uchiha",
            "fecha_nacimiento": ISODate("2003-02-10"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "sasuke_uchiha@gmail.com",
            "telefono": "992321041"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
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
                    "nombre": "carrera de caracoles",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "ajedrez",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Cuánticos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Rey Palpatine
    {
        "rut": "15468213-9",
        "datos_personales": {
            "nombre": "Rey Palpatine",
            "fecha_nacimiento": ISODate("2003-04-20"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "rey_palpatine@gmail.com",
            "telefono": "966832889"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Harvey Dent
    {
        "rut": "15312613-5",
        "datos_personales": {
            "nombre": "Harvey Dent",
            "fecha_nacimiento": ISODate("2003-08-09"),
            "genero": "Masculino",
            "direccion": "Metrópolis",
            "correo": "harvey_dent@gmail.com",
            "telefono": "970913562"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 540,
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
                    "nombre": "fútbol",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Músculos Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Rey Neptuno
    {
        "rut": "6975982-3",
        "datos_personales": {
            "nombre": "Rey Neptuno",
            "fecha_nacimiento": ISODate("2003-06-01"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "rey_neptuno@gmail.com",
            "telefono": "963289390"
        },
        "datos_academicos": {
            "codigo_carrera": "FEN",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 570,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Programadores"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Princesa Mindy
    {
        "rut": "18912543-7",
        "datos_personales": {
            "nombre": "Princesa Mindy",
            "fecha_nacimiento": ISODate("2003-07-03"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "princesa_mindy@gmail.com",
            "telefono": "956283546"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca Estatal"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nyota Uhura
    {
        "rut": "13704261-4",
        "datos_personales": {
            "nombre": "Nyota Uhura",
            "fecha_nacimiento": ISODate("2003-03-16"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "nyota_uhura@gmail.com",
            "telefono": "919577773"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "surf",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Las Sirenas de Coral"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Morty Smith
    {
        "rut": "15343440-9",
        "datos_personales": {
            "nombre": "Morty Smith",
            "fecha_nacimiento": ISODate("2003-12-17"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "morty_smith@gmail.com",
            "telefono": "953024738"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "natación sincronizada",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Steve Rogers
    {
        "rut": "15851661-6",
        "datos_personales": {
            "nombre": "Steve Rogers",
            "fecha_nacimiento": ISODate("2003-02-02"),
            "genero": "Femenino",
            "direccion": "Nueva York",
            "correo": "steve_rogers@gmail.com",
            "telefono": "923863658"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 540,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Tim Drake
    {
        "rut": "16357189-7",
        "datos_personales": {
            "nombre": "Tim Drake",
            "fecha_nacimiento": ISODate("2003-06-11"),
            "genero": "Femenino",
            "direccion": "Metrópolis",
            "correo": "tim_drake@gmail.com",
            "telefono": "985547798"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 510,
            "becas": "Beca de Mérito Académico"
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
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Circuitos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Freezer
    {
        "rut": "8343690-5",
        "datos_personales": {
            "nombre": "Freezer",
            "fecha_nacimiento": ISODate("2003-05-15"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "freezer@gmail.com",
            "telefono": "946656201"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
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
                    "nombre": "volleyball",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "natación",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Homero Simpson
    {
        "rut": "19421024-8",
        "datos_personales": {
            "nombre": "Homero Simpson",
            "fecha_nacimiento": ISODate("2003-01-20"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "homero_simpson@gmail.com",
            "telefono": "932022902"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 540,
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
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "surf",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Circuitos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Toad
    {
        "rut": "16977631-8",
        "datos_personales": {
            "nombre": "Toad",
            "fecha_nacimiento": ISODate("2003-10-03"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "toad@gmail.com",
            "telefono": "978773817"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "buceo",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Cascarudos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Peter Parker
    {
        "rut": "14139832-6",
        "datos_personales": {
            "nombre": "Peter Parker",
            "fecha_nacimiento": ISODate("2003-04-29"),
            "genero": "Masculino",
            "direccion": "Nueva York",
            "correo": "peter_parker@gmail.com",
            "telefono": "955815919"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca de Trabajadora"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "golf",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Krillin
    {
        "rut": "18021179-9",
        "datos_personales": {
            "nombre": "Krillin",
            "fecha_nacimiento": ISODate("2003-08-16"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "krillin@gmail.com",
            "telefono": "927744112"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Moluscos Brillantes"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bubble Bass
    {
        "rut": "10403282-6",
        "datos_personales": {
            "nombre": "Bubble Bass",
            "fecha_nacimiento": ISODate("2003-12-08"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "bubble_bass@gmail.com",
            "telefono": "946678066"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Circuitos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Effie Trinket
    {
        "rut": "15506865-5",
        "datos_personales": {
            "nombre": "Effie Trinket",
            "fecha_nacimiento": ISODate("2003-11-25"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "effie_trinket@gmail.com",
            "telefono": "976955683"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 540,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Beth Smith
    {
        "rut": "13713306-7",
        "datos_personales": {
            "nombre": "Beth Smith",
            "fecha_nacimiento": ISODate("2003-10-14"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "beth_smith@gmail.com",
            "telefono": "941798562"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca de Alimentación"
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
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Músculos Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Monica Geller
    {
        "rut": "15428210-6",
        "datos_personales": {
            "nombre": "Monica Geller",
            "fecha_nacimiento": ISODate("2003-01-29"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "monica_geller@gmail.com",
            "telefono": "974174147"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 510,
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
                    "nombre": "karate",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "fútbol",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Damian Wayne
    {
        "rut": "17245854-8",
        "datos_personales": {
            "nombre": "Damian Wayne",
            "fecha_nacimiento": ISODate("2003-06-19"),
            "genero": "Masculino",
            "direccion": "Metrópolis",
            "correo": "damian_wayne@gmail.com",
            "telefono": "956714979"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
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
                    "nombre": "carrera de caracoles",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "surf",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Shrek
    {
        "rut": "24510949-0",
        "datos_personales": {
            "nombre": "Shrek",
            "fecha_nacimiento": ISODate("2003-06-18"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "shrek@gmail.com",
            "telefono": "921885423"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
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
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Las Sirenas Doradas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Drax
    {
        "rut": "12454915-9",
        "datos_personales": {
            "nombre": "Drax",
            "fecha_nacimiento": ISODate("2003-04-28"),
            "genero": "Femenino",
            "direccion": "Nueva York",
            "correo": "drax@gmail.com",
            "telefono": "937329492"
        },
        "datos_academicos": {
            "codigo_carrera": "FEN",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 540,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // George Weasley
    {
        "rut": "17276584-K",
        "datos_personales": {
            "nombre": "George Weasley",
            "fecha_nacimiento": ISODate("2003-03-03"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "george_weasley@gmail.com",
            "telefono": "933275060"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca de Trabajadora"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Jinbe
    {
        "rut": "13818220-7",
        "datos_personales": {
            "nombre": "Jinbe",
            "fecha_nacimiento": ISODate("2003-01-22"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "jinbe@gmail.com",
            "telefono": "953051517"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca Talento Acuático"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "carrera de caracoles",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "golf",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Will Byers
    {
        "rut": "6879999-6",
        "datos_personales": {
            "nombre": "Will Byers",
            "fecha_nacimiento": ISODate("2003-04-19"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "will_byers@gmail.com",
            "telefono": "919180344"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 540,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Circuitos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dawn
    {
        "rut": "15837866-3",
        "datos_personales": {
            "nombre": "Dawn",
            "fecha_nacimiento": ISODate("2003-02-02"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "dawn@gmail.com",
            "telefono": "995246534"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Birdperson
    {
        "rut": "24592191-8",
        "datos_personales": {
            "nombre": "Birdperson",
            "fecha_nacimiento": ISODate("2003-11-06"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "birdperson@gmail.com",
            "telefono": "982977931"
        },
        "datos_academicos": {
            "codigo_carrera": "AVI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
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
                    "nombre": "karate",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Cascarudos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Angela Martin
    {
        "rut": "16714271-0",
        "datos_personales": {
            "nombre": "Angela Martin",
            "fecha_nacimiento": ISODate("2003-10-06"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "angela_martin@gmail.com",
            "telefono": "951141607"
        },
        "datos_academicos": {
            "codigo_carrera": "AST",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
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
                    "nombre": "volleyball",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "ajedrez",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Carl Fredricksen
    {
        "rut": "13006983-5",
        "datos_personales": {
            "nombre": "Carl Fredricksen",
            "fecha_nacimiento": ISODate("2003-01-26"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "carl_fredricksen@gmail.com",
            "telefono": "930886121"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca Vocación Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.3,
            "porcentaje_pago_directo": 0.7,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "fútbol",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mr. Meeseeks
    {
        "rut": "13776790-2",
        "datos_personales": {
            "nombre": "Mr. Meeseeks",
            "fecha_nacimiento": ISODate("2003-03-20"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "mr_meeseeks@gmail.com",
            "telefono": "922984872"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Moluscos Brillantes"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Monkey D. Luffy
    {
        "rut": "16424438-5",
        "datos_personales": {
            "nombre": "Monkey D. Luffy",
            "fecha_nacimiento": ISODate("2003-03-05"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "monkey_d_luffy@gmail.com",
            "telefono": "946573804"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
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
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arthur Curry
    {
        "rut": "15080122-2",
        "datos_personales": {
            "nombre": "Arthur Curry",
            "fecha_nacimiento": ISODate("2003-03-10"),
            "genero": "Femenino",
            "direccion": "Metrópolis",
            "correo": "arthur_curry@gmail.com",
            "telefono": "921735616"
        },
        "datos_academicos": {
            "codigo_carrera": "AST",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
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
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Róbalo Burbuja
    {
        "rut": "18924824-5",
        "datos_personales": {
            "nombre": "Róbalo Burbuja",
            "fecha_nacimiento": ISODate("2003-08-30"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "robalo_burbuja@gmail.com",
            "telefono": "991523005"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca Vocación de Ingeniero"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "buceo",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Draco Malfoy
    {
        "rut": "17412869-3",
        "datos_personales": {
            "nombre": "Draco Malfoy",
            "fecha_nacimiento": ISODate("2003-01-14"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "draco_malfoy@gmail.com",
            "telefono": "982573217"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca de Trabajadora"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "buceo",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "fútbol",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Músculos Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Loki Laufeyson
    {
        "rut": "17376167-8",
        "datos_personales": {
            "nombre": "Loki Laufeyson",
            "fecha_nacimiento": ISODate("2003-04-20"),
            "genero": "Masculino",
            "direccion": "Nueva York",
            "correo": "loki_laufeyson@gmail.com",
            "telefono": "950823810"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "carrera de caracoles",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Thor Odinson
    {
        "rut": "24407609-2",
        "datos_personales": {
            "nombre": "Thor Odinson",
            "fecha_nacimiento": ISODate("2003-09-26"),
            "genero": "Masculino",
            "direccion": "Nueva York",
            "correo": "thor_odinson@gmail.com",
            "telefono": "973545013"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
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
                    "nombre": "natación",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "robótica",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bowser Koopa
    {
        "rut": "18442894-6",
        "datos_personales": {
            "nombre": "Bowser Koopa",
            "fecha_nacimiento": ISODate("2003-01-19"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "bowser_koopa@gmail.com",
            "telefono": "956268517"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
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
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sokka
    {
        "rut": "13634232-0",
        "datos_personales": {
            "nombre": "Sokka",
            "fecha_nacimiento": ISODate("2003-06-15"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "sokka@gmail.com",
            "telefono": "997363906"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
            "becas": "Beca de Mérito Académico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.3,
            "porcentaje_pago_directo": 0.7,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Finn
    {
        "rut": "9032831-K",
        "datos_personales": {
            "nombre": "Finn",
            "fecha_nacimiento": ISODate("2003-11-16"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "finn@gmail.com",
            "telefono": "947253868"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "golf",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "buceo",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Majin Buu
    {
        "rut": "9669351-6",
        "datos_personales": {
            "nombre": "Majin Buu",
            "fecha_nacimiento": ISODate("2003-07-06"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "majin_buu@gmail.com",
            "telefono": "910469888"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 540,
            "becas": "Beca de Mérito Académico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Pescadores Unidos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Luke Skywalker
    {
        "rut": "10608952-3",
        "datos_personales": {
            "nombre": "Luke Skywalker",
            "fecha_nacimiento": ISODate("2003-09-16"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "luke_skywalker@gmail.com",
            "telefono": "931415503"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Primrose Everdeen
    {
        "rut": "15427712-9",
        "datos_personales": {
            "nombre": "Primrose Everdeen",
            "fecha_nacimiento": ISODate("2003-11-24"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "primrose_everdeen@gmail.com",
            "telefono": "921759287"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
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
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                },
                {
                    "nombre": "volleyball",
                    "periodos": ["2021-1", "2021-2", "2021-3", "2021-4"]
                }
            ],
            "fraternidad": "Los Músculos Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Summer Smith
    {
        "rut": "17824303-9",
        "datos_personales": {
            "nombre": "Summer Smith",
            "fecha_nacimiento": ISODate("2003-07-11"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "summer_smith@gmail.com",
            "telefono": "938425678"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 600,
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
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sakura Haruno
    {
        "rut": "15412896-4",
        "datos_personales": {
            "nombre": "Sakura Haruno",
            "fecha_nacimiento": ISODate("2003-12-30"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "sakura_haruno@gmail.com",
            "telefono": "919065699"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 630,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Programadores"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pumba
    {
        "rut": "16415581-1",
        "datos_personales": {
            "nombre": "Pumba",
            "fecha_nacimiento": ISODate("2002-01-07"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "pumba@gmail.com",
            "telefono": "928429494"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "volleyball",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "buceo",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cynthia
    {
        "rut": "25808519-1",
        "datos_personales": {
            "nombre": "Cynthia",
            "fecha_nacimiento": ISODate("2002-06-03"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "cynthia@gmail.com",
            "telefono": "954945069"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
                    "nombre": "karate",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Pinceles"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // William Riker
    {
        "rut": "13004194-9",
        "datos_personales": {
            "nombre": "William Riker",
            "fecha_nacimiento": ISODate("2002-06-08"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "william_riker@gmail.com",
            "telefono": "941335816"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1020,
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
                    "nombre": "golf",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Russell
    {
        "rut": "9006883-0",
        "datos_personales": {
            "nombre": "Russell",
            "fecha_nacimiento": ISODate("2002-06-03"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "russell@gmail.com",
            "telefono": "916406733"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 810,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Moluscos Brillantes"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ryan Howard
    {
        "rut": "9992532-9",
        "datos_personales": {
            "nombre": "Ryan Howard",
            "fecha_nacimiento": ISODate("2002-11-03"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "ryan_howard@gmail.com",
            "telefono": "960491545"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 990,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.3,
            "porcentaje_pago_directo": 0.7,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "natación",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "tenis",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Kakashi Hatake
    {
        "rut": "16935673-4",
        "datos_personales": {
            "nombre": "Kakashi Hatake",
            "fecha_nacimiento": ISODate("2002-06-29"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "kakashi_hatake@gmail.com",
            "telefono": "936821829"
        },
        "datos_academicos": {
            "codigo_carrera": "IND",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1020,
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
                    "nombre": "robótica",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "boxeo",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Pinceles"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ash Ketchum
    {
        "rut": "13677515-4",
        "datos_personales": {
            "nombre": "Ash Ketchum",
            "fecha_nacimiento": ISODate("2002-09-17"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "ash_ketchum@gmail.com",
            "telefono": "964619296"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 840,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Circuitos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Joey Tribbiani
    {
        "rut": "13412798-8",
        "datos_personales": {
            "nombre": "Joey Tribbiani",
            "fecha_nacimiento": ISODate("2002-04-18"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "joey_tribbiani@gmail.com",
            "telefono": "936026588"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1020,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Princesa Zelda
    {
        "rut": "13321862-9",
        "datos_personales": {
            "nombre": "Princesa Zelda",
            "fecha_nacimiento": ISODate("2002-03-01"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "princesa_zelda@gmail.com",
            "telefono": "939501034"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 960,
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
                    "nombre": "karate",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Andy Bernard
    {
        "rut": "15400010-0",
        "datos_personales": {
            "nombre": "Andy Bernard",
            "fecha_nacimiento": ISODate("2002-10-04"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "andy_bernard@gmail.com",
            "telefono": "963907535"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1020,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "golf",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "e-sports",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Circuitos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Isabelle
    {
        "rut": "13915742-7",
        "datos_personales": {
            "nombre": "Isabelle",
            "fecha_nacimiento": ISODate("2002-09-30"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "isabelle@gmail.com",
            "telefono": "970224827"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 870,
            "becas": "Beca Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Peeta Mellark
    {
        "rut": "15256862-2",
        "datos_personales": {
            "nombre": "Peeta Mellark",
            "fecha_nacimiento": ISODate("2002-03-06"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "peeta_mellark@gmail.com",
            "telefono": "997265725"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
                    "nombre": "fútbol",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "boxeo",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Katara
    {
        "rut": "9211985-8",
        "datos_personales": {
            "nombre": "Katara",
            "fecha_nacimiento": ISODate("2002-09-24"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "katara@gmail.com",
            "telefono": "947553165"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 900,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "natación",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Peter Quill
    {
        "rut": "15129088-4",
        "datos_personales": {
            "nombre": "Peter Quill",
            "fecha_nacimiento": ISODate("2002-04-10"),
            "genero": "Masculino",
            "direccion": "Nueva York",
            "correo": "peter_quill@gmail.com",
            "telefono": "966376478"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
                    "nombre": "tenis",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "volleyball",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Steve Harrington
    {
        "rut": "17612041-K",
        "datos_personales": {
            "nombre": "Steve Harrington",
            "fecha_nacimiento": ISODate("2002-07-20"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "steve_harrington@gmail.com",
            "telefono": "954144429"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
                    "nombre": "e-sports",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "pesca deportiva",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sra. Tentáculos
    {
        "rut": "9336817-7",
        "datos_personales": {
            "nombre": "Sra. Tentáculos",
            "fecha_nacimiento": ISODate("2002-12-01"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "sra_tentaculos@gmail.com",
            "telefono": "919358207"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
                    "nombre": "natación sincronizada",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Circuitos Integrados"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Grogu
    {
        "rut": "15537590-6",
        "datos_personales": {
            "nombre": "Grogu",
            "fecha_nacimiento": ISODate("2002-09-18"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "grogu@gmail.com",
            "telefono": "979012477"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 840,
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
                    "nombre": "carrera de caracoles",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Cuánticos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // T'Challa
    {
        "rut": "25884385-1",
        "datos_personales": {
            "nombre": "T'Challa",
            "fecha_nacimiento": ISODate("2002-07-24"),
            "genero": "Femenino",
            "direccion": "Nueva York",
            "correo": "tchalla@gmail.com",
            "telefono": "923439046"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Usopp
    {
        "rut": "15461726-4",
        "datos_personales": {
            "nombre": "Usopp",
            "fecha_nacimiento": ISODate("2002-10-11"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "usopp@gmail.com",
            "telefono": "978249859"
        },
        "datos_academicos": {
            "codigo_carrera": "AVI",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1020,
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
                    "nombre": "e-sports",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Las Sirenas Doradas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Oliver Queen
    {
        "rut": "18638271-4",
        "datos_personales": {
            "nombre": "Oliver Queen",
            "fecha_nacimiento": ISODate("2002-09-19"),
            "genero": "Femenino",
            "direccion": "Metrópolis",
            "correo": "oliver_queen@gmail.com",
            "telefono": "947289356"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Zuko
    {
        "rut": "16640614-5",
        "datos_personales": {
            "nombre": "Zuko",
            "fecha_nacimiento": ISODate("2002-12-12"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "zuko@gmail.com",
            "telefono": "986326930"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
            "becas": "Beca de Mérito Académico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "natación sincronizada",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "surf",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dwight Schrute
    {
        "rut": "14189099-9",
        "datos_personales": {
            "nombre": "Dwight Schrute",
            "fecha_nacimiento": ISODate("2002-06-24"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "dwight_schrute@gmail.com",
            "telefono": "918489678"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
                    "nombre": "e-sports",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "natación sincronizada",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ned Flanders
    {
        "rut": "18607465-3",
        "datos_personales": {
            "nombre": "Ned Flanders",
            "fecha_nacimiento": ISODate("2002-12-04"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "ned_flanders@gmail.com",
            "telefono": "921475260"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 990,
            "becas": "Beca Talento Científico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "fútbol",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Pinceles"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Luigi Mario
    {
        "rut": "17191002-1",
        "datos_personales": {
            "nombre": "Luigi Mario",
            "fecha_nacimiento": ISODate("2002-08-28"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "luigi_mario@gmail.com",
            "telefono": "944850512"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
                    "nombre": "pesca deportiva",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Circuitos Integrados"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bruce Wayne
    {
        "rut": "25180191-6",
        "datos_personales": {
            "nombre": "Bruce Wayne",
            "fecha_nacimiento": ISODate("2002-02-14"),
            "genero": "Masculino",
            "direccion": "Metrópolis",
            "correo": "bruce_wayne@gmail.com",
            "telefono": "981374181"
        },
        "datos_academicos": {
            "codigo_carrera": "AST",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 960,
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
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "pesca deportiva",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Señora Puff
    {
        "rut": "16546587-3",
        "datos_personales": {
            "nombre": "Señora Puff",
            "fecha_nacimiento": ISODate("2002-09-18"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "senora_puff@gmail.com",
            "telefono": "913374741"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 810,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "buceo",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Hikaru Sulu
    {
        "rut": "15218623-1",
        "datos_personales": {
            "nombre": "Hikaru Sulu",
            "fecha_nacimiento": ISODate("2002-02-12"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "hikaru_sulu@gmail.com",
            "telefono": "929354147"
        },
        "datos_academicos": {
            "codigo_carrera": "AVI",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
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
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "tenis",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Cuánticos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Victor Stone
    {
        "rut": "15963518-K",
        "datos_personales": {
            "nombre": "Victor Stone",
            "fecha_nacimiento": ISODate("2002-02-04"),
            "genero": "Femenino",
            "direccion": "Metrópolis",
            "correo": "victor_stone@gmail.com",
            "telefono": "982275394"
        },
        "datos_academicos": {
            "codigo_carrera": "FEN",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 960,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Remy
    {
        "rut": "12830247-6",
        "datos_personales": {
            "nombre": "Remy",
            "fecha_nacimiento": ISODate("2002-11-08"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "remy@gmail.com",
            "telefono": "992485236"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 840,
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
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Balde de Carnada"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bart Simpson
    {
        "rut": "25702714-7",
        "datos_personales": {
            "nombre": "Bart Simpson",
            "fecha_nacimiento": ISODate("2002-04-04"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "bart_simpson@gmail.com",
            "telefono": "967797963"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1020,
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
                    "nombre": "carrera de caracoles",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Constructores"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Samus Aran
    {
        "rut": "25795455-2",
        "datos_personales": {
            "nombre": "Samus Aran",
            "fecha_nacimiento": ISODate("2002-01-05"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "samus_aran@gmail.com",
            "telefono": "981059587"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 960,
            "becas": "Beca de Trabajadora"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Programadores"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Red
    {
        "rut": "13453061-8",
        "datos_personales": {
            "nombre": "Red",
            "fecha_nacimiento": ISODate("2002-09-29"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "red@gmail.com",
            "telefono": "923481407"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 870,
            "becas": "Beca de Trabajadora"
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
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "golf",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Moluscos Brillantes"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lucas Sinclair
    {
        "rut": "12681738-K",
        "datos_personales": {
            "nombre": "Lucas Sinclair",
            "fecha_nacimiento": ISODate("2002-02-24"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "lucas_sinclair@gmail.com",
            "telefono": "924227660"
        },
        "datos_academicos": {
            "codigo_carrera": "AVI",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1020,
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
                    "nombre": "fútbol",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "natación",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Circuitos Integrados"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Tony Stark
    {
        "rut": "15971085-8",
        "datos_personales": {
            "nombre": "Tony Stark",
            "fecha_nacimiento": ISODate("2002-12-07"),
            "genero": "Femenino",
            "direccion": "Nueva York",
            "correo": "tony_stark@gmail.com",
            "telefono": "952263817"
        },
        "datos_academicos": {
            "codigo_carrera": "IND",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "surf",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "karate",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Toph Beifong
    {
        "rut": "17420047-5",
        "datos_personales": {
            "nombre": "Toph Beifong",
            "fecha_nacimiento": ISODate("2002-12-15"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "toph_beifong@gmail.com",
            "telefono": "948441830"
        },
        "datos_academicos": {
            "codigo_carrera": "FEN",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 960,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nala
    {
        "rut": "16636949-5",
        "datos_personales": {
            "nombre": "Nala",
            "fecha_nacimiento": ISODate("2002-07-09"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "nala@gmail.com",
            "telefono": "935706129"
        },
        "datos_academicos": {
            "codigo_carrera": "IND",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
            "becas": "Beca Científica"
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
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "volleyball",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Princesa Peach
    {
        "rut": "19428888-3",
        "datos_personales": {
            "nombre": "Princesa Peach",
            "fecha_nacimiento": ISODate("2002-11-14"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "princesa_peach@gmail.com",
            "telefono": "936983838"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 900,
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
                    "nombre": "golf",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "natación sincronizada",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Jerry Smith
    {
        "rut": "12871193-7",
        "datos_personales": {
            "nombre": "Jerry Smith",
            "fecha_nacimiento": ISODate("2002-01-12"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "jerry_smith@gmail.com",
            "telefono": "950259085"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1020,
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
                    "nombre": "volleyball",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                },
                {
                    "nombre": "e-sports",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Los Texanos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Vegeta
    {
        "rut": "17954078-9",
        "datos_personales": {
            "nombre": "Vegeta",
            "fecha_nacimiento": ISODate("2002-01-24"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "vegeta@gmail.com",
            "telefono": "942277601"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
            "becas": "Beca de Trabajadora"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Misty
    {
        "rut": "26354978-3",
        "datos_personales": {
            "nombre": "Misty",
            "fecha_nacimiento": ISODate("2002-10-23"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "misty@gmail.com",
            "telefono": "938181568"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 1050,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2020-1", "2020-2", "2020-3", "2020-4", "2020-5", "2020-6"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Kevin Malone
    {
        "rut": "16932396-8",
        "datos_personales": {
            "nombre": "Kevin Malone",
            "fecha_nacimiento": ISODate("2005-03-05"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "kevin_malone@gmail.com",
            "telefono": "987612668"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 150,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Balde de Carnada"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ahsoka Tano
    {
        "rut": "16090927-7",
        "datos_personales": {
            "nombre": "Ahsoka Tano",
            "fecha_nacimiento": ISODate("2005-05-08"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "ahsoka_tano@gmail.com",
            "telefono": "961845980"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "boxeo",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "e-sports",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": "Los Texanos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Trafalgar Law
    {
        "rut": "17681970-7",
        "datos_personales": {
            "nombre": "Trafalgar Law",
            "fecha_nacimiento": ISODate("2005-11-10"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "trafalgar_law@gmail.com",
            "telefono": "978840187"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "robótica",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "golf",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Janice Litman
    {
        "rut": "18765115-8",
        "datos_personales": {
            "nombre": "Janice Litman",
            "fecha_nacimiento": ISODate("2005-06-07"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "janice_litman@gmail.com",
            "telefono": "918552120"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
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
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "karate",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": "Pescadores Unidos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Neji Hyuga
    {
        "rut": "17903169-8",
        "datos_personales": {
            "nombre": "Neji Hyuga",
            "fecha_nacimiento": ISODate("2005-03-19"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "neji_hyuga@gmail.com",
            "telefono": "988404537"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "natación",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Azula
    {
        "rut": "26280005-9",
        "datos_personales": {
            "nombre": "Azula",
            "fecha_nacimiento": ISODate("2005-12-14"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "azula@gmail.com",
            "telefono": "919355152"
        },
        "datos_academicos": {
            "codigo_carrera": "PEF",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 5.2,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.8,
            "porcentaje_pago_directo": 0.2,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "robótica",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dory
    {
        "rut": "13491534-K",
        "datos_personales": {
            "nombre": "Dory",
            "fecha_nacimiento": ISODate("2005-03-02"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "dory@gmail.com",
            "telefono": "968597553"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "surf",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nemo
    {
        "rut": "9794130-0",
        "datos_personales": {
            "nombre": "Nemo",
            "fecha_nacimiento": ISODate("2005-03-09"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "nemo@gmail.com",
            "telefono": "975814505"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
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
                    "nombre": "ajedrez electrónico",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "karate",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": "Los Circuitos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Eve
    {
        "rut": "26056555-9",
        "datos_personales": {
            "nombre": "Eve",
            "fecha_nacimiento": ISODate("2005-05-04"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "eve@gmail.com",
            "telefono": "926180548"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Talento Regional"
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
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": "Los Moluscos Brillantes"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // James T. Kirk
    {
        "rut": "26129004-9",
        "datos_personales": {
            "nombre": "James T. Kirk",
            "fecha_nacimiento": ISODate("2005-11-30"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "james_t_kirk@gmail.com",
            "telefono": "953122153"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "fútbol",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Stephen Strange
    {
        "rut": "26260589-2",
        "datos_personales": {
            "nombre": "Stephen Strange",
            "fecha_nacimiento": ISODate("2005-12-19"),
            "genero": "Masculino",
            "direccion": "Nueva York",
            "correo": "stephen_strange@gmail.com",
            "telefono": "940301441"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Alta Gamma"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Din Djarin
    {
        "rut": "16080501-3",
        "datos_personales": {
            "nombre": "Din Djarin",
            "fecha_nacimiento": ISODate("2005-09-24"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "din_djarin@gmail.com",
            "telefono": "936227384"
        },
        "datos_academicos": {
            "codigo_carrera": "FEN",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "e-sports",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "robótica",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": "Exploradores Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Data
    {
        "rut": "15537534-5",
        "datos_personales": {
            "nombre": "Data",
            "fecha_nacimiento": ISODate("2005-02-13"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "data@gmail.com",
            "telefono": "987226614"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Talento Científico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.3,
            "porcentaje_pago_directo": 0.7,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2023-1", "2023-2"]
                },
                {
                    "nombre": "natación",
                    "periodos": ["2023-1", "2023-2"]
                }
            ],
            "fraternidad": "Los Músculos Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Squanchy
    {
        "rut": "18452865-7",
        "datos_personales": {
            "nombre": "Squanchy",
            "fecha_nacimiento": ISODate("2005-03-23"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "squanchy@gmail.com",
            "telefono": "993962517"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca Vocación de Ingeniero"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Balde de Carnada"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Jonathan Byers
    {
        "rut": "15970183-2",
        "datos_personales": {
            "nombre": "Jonathan Byers",
            "fecha_nacimiento": ISODate("2005-07-04"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "jonathan_byers@gmail.com",
            "telefono": "995177788"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Michael Scott
    {
        "rut": "27610513-2",
        "datos_personales": {
            "nombre": "Michael Scott",
            "fecha_nacimiento": ISODate("2005-10-17"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "michael_scott@gmail.com",
            "telefono": "946218464"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 180,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.3,
            "porcentaje_pago_directo": 0.7,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Shikamaru Nara
    {
        "rut": "13033105-K",
        "datos_personales": {
            "nombre": "Shikamaru Nara",
            "fecha_nacimiento": ISODate("2005-05-06"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "shikamaru_nara@gmail.com",
            "telefono": "940139678"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2023,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 210,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sam Wilson
    {
        "rut": "17121342-8",
        "datos_personales": {
            "nombre": "Sam Wilson",
            "fecha_nacimiento": ISODate("2004-06-01"),
            "genero": "Femenino",
            "direccion": "Nueva York",
            "correo": "sam_wilson@gmail.com",
            "telefono": "961611869"
        },
        "datos_academicos": {
            "codigo_carrera": "FIS",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.4,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Cuánticos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Scott Lang
    {
        "rut": "17371721-0",
        "datos_personales": {
            "nombre": "Scott Lang",
            "fecha_nacimiento": ISODate("2004-05-26"),
            "genero": "Femenino",
            "direccion": "Nueva York",
            "correo": "scott_lang@gmail.com",
            "telefono": "967884297"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 360,
            "becas": "Beca Vocación Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "karate",
                    "periodos": ["2022-1", "2022-2", "2022-3"]
                }
            ],
            "fraternidad": "Alta Gamma"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gary Oak
    {
        "rut": "17994009-4",
        "datos_personales": {
            "nombre": "Gary Oak",
            "fecha_nacimiento": ISODate("2002-06-17"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "gary_oak@gmail.com",
            "telefono": "982175640"
        },
        "datos_academicos": {
            "codigo_carrera": "PIN",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 360,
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
                    "nombre": "surf",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                }
            ],
            "fraternidad": "Los Moluscos Brillantes"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fox McCloud
    {
        "rut": "17993146-K",
        "datos_personales": {
            "nombre": "Fox McCloud",
            "fecha_nacimiento": ISODate("2004-06-28"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "fox_mccloud@gmail.com",
            "telefono": "936546618"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 360,
            "becas": "Beca Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2022-1", "2022-2", "2022-3"]
                },
                {
                    "nombre": "pesca deportiva",
                    "periodos": ["2022-1", "2022-2", "2022-3"]
                }
            ],
            "fraternidad": "Los Cascarudos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mario Mario
    {
        "rut": "10954319-5",
        "datos_personales": {
            "nombre": "Mario Mario",
            "fecha_nacimiento": ISODate("2002-09-12"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "mario_mario@gmail.com",
            "telefono": "960540780"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "tenis",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                }
            ],
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Princesa Daisy
    {
        "rut": "13926285-9",
        "datos_personales": {
            "nombre": "Princesa Daisy",
            "fecha_nacimiento": ISODate("2003-05-28"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "princesa_daisy@gmail.com",
            "telefono": "983387249"
        },
        "datos_academicos": {
            "codigo_carrera": "AST",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
            "becas": "Beca Talento Científico"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Circuitos Integrados"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Kirby
    {
        "rut": "15403183-9",
        "datos_personales": {
            "nombre": "Kirby",
            "fecha_nacimiento": ISODate("2002-12-26"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "kirby@gmail.com",
            "telefono": "920125087"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "boxeo",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Groot
    {
        "rut": "19771032-2",
        "datos_personales": {
            "nombre": "Groot",
            "fecha_nacimiento": ISODate("2002-10-31"),
            "genero": "Femenino",
            "direccion": "Nueva York",
            "correo": "groot@gmail.com",
            "telefono": "975140325"
        },
        "datos_academicos": {
            "codigo_carrera": "PEL",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 5.0,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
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
                    "nombre": "surf",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                },
                {
                    "nombre": "buceo",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Clint Barton
    {
        "rut": "18442346-4",
        "datos_personales": {
            "nombre": "Clint Barton",
            "fecha_nacimiento": ISODate("2002-02-22"),
            "genero": "Masculino",
            "direccion": "Nueva York",
            "correo": "clint_barton@gmail.com",
            "telefono": "933542392"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca Vocación Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gale Hawthorne
    {
        "rut": "16783396-9",
        "datos_personales": {
            "nombre": "Gale Hawthorne",
            "fecha_nacimiento": ISODate("2003-05-03"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "gale_hawthorne@gmail.com",
            "telefono": "978304000"
        },
        "datos_academicos": {
            "codigo_carrera": "PEL",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 360,
            "becas": "Beca de Alimentación"
        },
        "financiamiento": {
            "porcentaje_beca": 0.3,
            "porcentaje_pago_directo": 0.7,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Videl
    {
        "rut": "26139134-1",
        "datos_personales": {
            "nombre": "Videl",
            "fecha_nacimiento": ISODate("2003-03-10"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "videl@gmail.com",
            "telefono": "938499097"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.4,
            "porcentaje_pago_directo": 0.6,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "boxeo",
                    "periodos": ["2021-1", "2021-2", "2021-3"]
                }
            ],
            "fraternidad": "Las Industriosas"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Moe Szyslak
    {
        "rut": "12502028-3",
        "datos_personales": {
            "nombre": "Moe Szyslak",
            "fecha_nacimiento": ISODate("2002-12-26"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "moe_szyslak@gmail.com",
            "telefono": "992121864"
        },
        "datos_academicos": {
            "codigo_carrera": "ATE",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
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
                    "nombre": "karate",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Tony Tony Chopper
    {
        "rut": "14162122-K",
        "datos_personales": {
            "nombre": "Tony Tony Chopper",
            "fecha_nacimiento": ISODate("2003-09-23"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "tony_tony_chopper@gmail.com",
            "telefono": "970687492"
        },
        "datos_academicos": {
            "codigo_carrera": "IND",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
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
                    "nombre": "carrera de caracoles",
                    "periodos": ["2021-1", "2021-2", "2021-3"]
                }
            ],
            "fraternidad": "Pescadores Unidos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Franky
    {
        "rut": "15790199-0",
        "datos_personales": {
            "nombre": "Franky",
            "fecha_nacimiento": ISODate("2004-07-30"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "franky@gmail.com",
            "telefono": "915241333"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "e-sports",
                    "periodos": ["2022-1", "2022-2", "2022-3"]
                },
                {
                    "nombre": "robótica",
                    "periodos": ["2022-1", "2022-2", "2022-3"]
                }
            ],
            "fraternidad": "Balde de Carnada"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Finnick Odair
    {
        "rut": "19930467-4",
        "datos_personales": {
            "nombre": "Finnick Odair",
            "fecha_nacimiento": ISODate("2003-08-28"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "finnick_odair@gmail.com",
            "telefono": "958312844"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.3,
            "porcentaje_pago_directo": 0.7,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Piccolo
    {
        "rut": "26651683-5",
        "datos_personales": {
            "nombre": "Piccolo",
            "fecha_nacimiento": ISODate("2004-11-13"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "piccolo@gmail.com",
            "telefono": "958597558"
        },
        "datos_academicos": {
            "codigo_carrera": "MAT",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.9,
            "porcentaje_pago_directo": 0.1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Músculos Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ten Shin Han
    {
        "rut": "26348038-4",
        "datos_personales": {
            "nombre": "Ten Shin Han",
            "fecha_nacimiento": ISODate("2003-01-19"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "ten_shin_han@gmail.com",
            "telefono": "988587327"
        },
        "datos_academicos": {
            "codigo_carrera": "MEC",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.6,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
            "becas": "Beca Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "carrera de caracoles",
                    "periodos": ["2021-1", "2021-2", "2021-3"]
                }
            ],
            "fraternidad": "Los Maestros"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Timón
    {
        "rut": "15342906-5",
        "datos_personales": {
            "nombre": "Timón",
            "fecha_nacimiento": ISODate("2002-12-15"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "timon@gmail.com",
            "telefono": "994525378"
        },
        "datos_academicos": {
            "codigo_carrera": "ALI",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 5.1,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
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
                    "nombre": "golf",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pinocho
    {
        "rut": "16170521-7",
        "datos_personales": {
            "nombre": "Pinocho",
            "fecha_nacimiento": ISODate("2004-04-10"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "pinocho@gmail.com",
            "telefono": "965425814"
        },
        "datos_academicos": {
            "codigo_carrera": "MAT",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": null
        },
        "financiamiento": {
            "porcentaje_beca": 0,
            "porcentaje_pago_directo": 1,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Texanos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Rocket Raccoon
    {
        "rut": "17677545-9",
        "datos_personales": {
            "nombre": "Rocket Raccoon",
            "fecha_nacimiento": ISODate("2004-05-16"),
            "genero": "Femenino",
            "direccion": "Nueva York",
            "correo": "rocket_raccoon@gmail.com",
            "telefono": "920820892"
        },
        "datos_academicos": {
            "codigo_carrera": "ICV",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 360,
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
                    "nombre": "natación",
                    "periodos": ["2022-1", "2022-2", "2022-3"]
                },
                {
                    "nombre": "ajedrez",
                    "periodos": ["2022-1", "2022-2", "2022-3"]
                }
            ],
            "fraternidad": "Pescadores Unidos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Obi-Wan Kenobi
    {
        "rut": "16750260-1",
        "datos_personales": {
            "nombre": "Obi-Wan Kenobi",
            "fecha_nacimiento": ISODate("2002-03-08"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "obiwan_kenobi@gmail.com",
            "telefono": "933462681"
        },
        "datos_academicos": {
            "codigo_carrera": "FEN",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 360,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.3,
            "porcentaje_pago_directo": 0.7,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "carrera de larga distancia",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                },
                {
                    "nombre": "ajedrez",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                }
            ],
            "fraternidad": "Rocosos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Roronoa Zoro
    {
        "rut": "7438536-2",
        "datos_personales": {
            "nombre": "Roronoa Zoro",
            "fecha_nacimiento": ISODate("2002-07-22"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "roronoa_zoro@gmail.com",
            "telefono": "970898737"
        },
        "datos_academicos": {
            "codigo_carrera": "INF",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
            "becas": "Beca Vocación de Profesor"
        },
        "financiamiento": {
            "porcentaje_beca": 0.3,
            "porcentaje_pago_directo": 0.7,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "carrera de caracoles",
                    "periodos": ["2020-1", "2020-2", "2020-3"]
                }
            ],
            "fraternidad": "Pescadores Unidos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Harry Potter
    {
        "rut": "16720449-K",
        "datos_personales": {
            "nombre": "Harry Potter",
            "fecha_nacimiento": ISODate("2004-11-19"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "harry_potter@gmail.com",
            "telefono": "991792770"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.9,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca Deportiva"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Pinceles"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Hinata Hyuga
    {
        "rut": "17850765-6",
        "datos_personales": {
            "nombre": "Hinata Hyuga",
            "fecha_nacimiento": ISODate("2002-08-09"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "hinata_hyuga@gmail.com",
            "telefono": "957438778"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2020,
            "estado": "Alumno Activo",
            "pga": 4.5,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca Artística"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Serena
    {
        "rut": "19038115-3",
        "datos_personales": {
            "nombre": "Serena",
            "fecha_nacimiento": ISODate("2003-03-20"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "serena@gmail.com",
            "telefono": "972866546"
        },
        "datos_academicos": {
            "codigo_carrera": "QUI",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca de Excelencia Académica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Leonard McCoy
    {
        "rut": "15424025-K",
        "datos_personales": {
            "nombre": "Leonard McCoy",
            "fecha_nacimiento": ISODate("2003-08-06"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "leonard_mccoy@gmail.com",
            "telefono": "956927333"
        },
        "datos_academicos": {
            "codigo_carrera": "AMU",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 360,
            "becas": "Beca Vocación Científica"
        },
        "financiamiento": {
            "porcentaje_beca": 0.7,
            "porcentaje_pago_directo": 0.3,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "e-sports",
                    "periodos": ["2021-1", "2021-2", "2021-3"]
                },
                {
                    "nombre": "boxeo",
                    "periodos": ["2021-1", "2021-2", "2021-3"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ralph Wiggum
    {
        "rut": "21051736-7",
        "datos_personales": {
            "nombre": "Ralph Wiggum",
            "fecha_nacimiento": ISODate("2004-08-23"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "ralph_wiggum@gmail.com",
            "telefono": "916186117"
        },
        "datos_academicos": {
            "codigo_carrera": "BIO",
            "anio_ingreso": 2022,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca Científica"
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
                    "periodos": ["2022-1", "2022-2", "2022-3"]
                },
                {
                    "nombre": "buceo",
                    "periodos": ["2022-1", "2022-2", "2022-3"]
                }
            ],
            "fraternidad": null
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bruce Banner
    {
        "rut": "19363734-5",
        "datos_personales": {
            "nombre": "Bruce Banner",
            "fecha_nacimiento": ISODate("2003-01-28"),
            "genero": "Masculino",
            "direccion": "Nueva York",
            "correo": "bruce_banner@gmail.com",
            "telefono": "983557598"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.8,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 390,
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
                    "nombre": "levantamiento de pesas",
                    "periodos": ["2021-1", "2021-2", "2021-3"]
                }
            ],
            "fraternidad": "Los Músculos Marinos"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ness
    {
        "rut": "15343793-9",
        "datos_personales": {
            "nombre": "Ness",
            "fecha_nacimiento": ISODate("2003-02-03"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "ness@gmail.com",
            "telefono": "996370169"
        },
        "datos_academicos": {
            "codigo_carrera": "PEM",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.4,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca de Pedagogía"
        },
        "financiamiento": {
            "porcentaje_beca": 0.5,
            "porcentaje_pago_directo": 0.5,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": null,
            "fraternidad": "Los Moluscos Brillantes"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Jean-Luc Picard
    {
        "rut": "21677964-9",
        "datos_personales": {
            "nombre": "Jean-Luc Picard",
            "fecha_nacimiento": ISODate("2003-04-11"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "jeanluc_picard@gmail.com",
            "telefono": "944316739"
        },
        "datos_academicos": {
            "codigo_carrera": "IEL",
            "anio_ingreso": 2021,
            "estado": "Alumno Activo",
            "pga": 4.7,
            "cambios_carrera": null,
            "cambios_universidad": null,
            "asignaturas_convalidadas": null,
            "creditos_aprobados": 420,
            "becas": "Beca Talento Regional"
        },
        "financiamiento": {
            "porcentaje_beca": 0.6,
            "porcentaje_pago_directo": 0.4,
            "cuotas_impagas": 0
        },
        "datos_extracurriculares": {
            "deportes": [
                {
                    "nombre": "pesca deportiva",
                    "periodos": ["2021-1", "2021-2", "2021-3"]
                }
            ],
            "fraternidad": "Alta Gamma"
        }
    }
]);

db.students.deleteMany({})

db.version()
