// Plantilla de UN solo alumno, en el estandar de Documentacion/ESTANDARES.md.
// Uso: copia este archivo, edita los datos y ejecutalo con mongosh.
//   - RUT: toma uno libre de rut.csv (formato 12345678-K, digito verificador valido).
//   - Valores (genero, estado, beca, fraternidad, deportes): solo los de Catalogos/*.csv.
//   - Los cursos del alumno NO van aqui: se agregan como documentos en `enrollments` (ver Plantillas/Inscripcion.js).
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
        }
    }
]);

db.students.deleteMany({})

db.version()
