// Plantilla de UN solo funcionario (personal administrativo), coleccion NUEVA: `funcionarios`.
// Esquema propuesto, pendiente de tu aprobacion: ver Documentacion/ESTANDARES.md seccion 7.
// Uso: copia este archivo, edita los datos y ejecutalo con mongosh.
//   - RUT: uno libre de rut.csv, unico frente a alumnos y docentes.
//   - cargo y tipo_contrato: solo valores de Catalogos/cargos_funcionario.csv y tipos_contrato.csv.
//   - jornada: reutiliza Catalogos/dedicaciones.csv.
//   - facultad/unidad: usa los mismos nombres que en courses (facultad, departamento).
// OJO: termina con db.funcionarios.deleteMany({}). Borra esa linea si solo quieres insertar.

show dbs

use university

show collections

db.funcionarios.insertMany([
    {
        "rut": "11111111-1",
        "datos_personales": {
            "nombre": "Señora Puff",
            "fecha_nacimiento": ISODate("1975-03-12"),
            "genero": "Femenino",
            "direccion": "Escuela de Navegación, Fondo de Bikini",
            "correo": "senora_puff@gmail.com",
            "telefono": "934567812"
        },
        "datos_laborales": {
            "cargo": "Secretaria de Escuela",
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
    }
])

db.funcionarios.deleteMany({})
