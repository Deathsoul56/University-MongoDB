show dbs

use university

show collections

db.funcionarios.insertMany([
    // Perch Perkins
    {
        "rut": "19430768-3",
        "datos_personales": {
            "nombre": "Perch Perkins",
            "fecha_nacimiento": ISODate("1975-01-15"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "perch_perkins@universidad.cl",
            "telefono": "910000000"
        },
        "datos_laborales": {
            "cargo": "Secretario de Escuela",
            "facultad": "Ciencias de la Ingenieria",
            "unidad": "Escuela de Ingeniería",
            "anio_contratacion": 2015,
            "tipo_contrato": "Indefinido",
            "jornada": "Tiempo completo",
            "sueldo": 950000
        },
        "horario": {
            "dias": ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
            "entrada": "08:30",
            "salida": "17:30"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Realista Fishhead
    {
        "rut": "19527356-1",
        "datos_personales": {
            "nombre": "Realista Fishhead",
            "fecha_nacimiento": ISODate("1978-02-15"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "realista_fishhead@universidad.cl",
            "telefono": "911111111"
        },
        "datos_laborales": {
            "cargo": "Encargado de Admisión",
            "facultad": "Ciencias Básicas",
            "unidad": "Dirección de Admisión",
            "anio_contratacion": 2018,
            "tipo_contrato": "Indefinido",
            "jornada": "Tiempo completo",
            "sueldo": 1100000
        },
        "horario": {
            "dias": ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
            "entrada": "08:30",
            "salida": "17:30"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nancy Suzy Fish
    {
        "rut": "19603305-K",
        "datos_personales": {
            "nombre": "Nancy Suzy Fish",
            "fecha_nacimiento": ISODate("1981-03-15"),
            "genero": "Femenino",
            "direccion": "Fondo de Bikini",
            "correo": "nancy_suzy_fish@universidad.cl",
            "telefono": "912222222"
        },
        "datos_laborales": {
            "cargo": "Encargado de Biblioteca",
            "facultad": "Bellas Artes",
            "unidad": "Biblioteca Central",
            "anio_contratacion": 2012,
            "tipo_contrato": "Indefinido",
            "jornada": "Tiempo completo",
            "sueldo": 1050000
        },
        "horario": {
            "dias": ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
            "entrada": "08:30",
            "salida": "17:30"
        }
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Oficial John
    {
        "rut": "19696804-0",
        "datos_personales": {
            "nombre": "Oficial John",
            "fecha_nacimiento": ISODate("1984-04-15"),
            "genero": "Masculino",
            "direccion": "Fondo de Bikini",
            "correo": "oficial_john@universidad.cl",
            "telefono": "913333333"
        },
        "datos_laborales": {
            "cargo": "Guardia",
            "facultad": "Ciencias Básicas",
            "unidad": "Dirección de Seguridad",
            "anio_contratacion": 2021,
            "tipo_contrato": "Plazo Fijo",
            "jornada": "Tiempo completo",
            "sueldo": 650000
        },
        "horario": {
            "dias": ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
            "entrada": "08:30",
            "salida": "17:30"
        }
    }
])

db.funcionarios.deleteMany({})
