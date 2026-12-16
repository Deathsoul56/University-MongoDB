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
    }
]);

db.students.deleteMany({})

db.version()
