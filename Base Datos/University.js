show dbs

use university
show collections

db.students.find({})


db.students.find({"datos_academicos.codigo_carrera": "INF"})

db.students.find(
  {"datos_academicos.codigo_carrera": "INF"},
  {"datos_personales.nombre": 1, "rut": 1, "_id": 0}
)

// Todos los Alumnos que tengan algun Calculo dentro de sus cursos en el año 2022
// Los cursos del alumno estan en inscripciones (rut_alumno + id_oferta); el codigo_curso y el
// periodo salen de ofertas, y el nombre del curso de courses
db.enrollments.aggregate([
  { $lookup: { from: "offerings", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $match: { "oferta.anio": 2022 } },
  { $lookup: { from: "courses", localField: "oferta.codigo_curso", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $match: { "curso.nombre": /Cálculo/ } },
  { $lookup: { from: "students", localField: "rut_alumno", foreignField: "rut", as: "alumno" } },
  { $unwind: "$alumno" },
  {
    $project: {
      _id: 0,
      rut: "$rut_alumno",
      nombre: "$alumno.datos_personales.nombre",
      curso: "$curso.nombre",
      semestre: "$oferta.semestre",
      estado: 1
    }
  }
])

// Todos los Alumnos que tengan algun el curso MAT103
db.enrollments.aggregate([
  { $lookup: { from: "offerings", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $match: { "oferta.codigo_curso": "MAT103" } },
  { $lookup: { from: "students", localField: "rut_alumno", foreignField: "rut", as: "alumno" } },
  { $unwind: "$alumno" },
  { $project: { _id: 0, rut: "$rut_alumno", nombre: "$alumno.datos_personales.nombre", id_oferta: 1, estado: 1 } }
])

// Los cursos que 2020 semestre 1 de alumno Larry Langosta
// (los id_oferta tienen la forma codigo_curso-anio-semestre-seccion, ej. MAT103-2020-1-1)
db.students.aggregate([
  { $match: { "datos_personales.nombre": "Larry Langosta" } },
  {
    $lookup: {
      from: "enrollments",
      localField: "rut",
      foreignField: "rut_alumno",
      pipeline: [
        { $lookup: { from: "offerings", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
        { $unwind: "$oferta" },
        { $match: { "oferta.anio": 2020, "oferta.semestre": 1 } },
        { $project: { _id: 0, id_oferta: 1, notas: 1, promedio: 1, estado: 1 } }
      ],
      as: "cursos"
    }
  },
  { $project: { _id: 0, rut: 1, "datos_personales.nombre": 1, cursos: 1 } }
])


// Alumnos con algun curso en estado Cursando
db.enrollments.aggregate([
  { $match: { estado: "Cursando" } },
  { $group: { _id: "$rut_alumno", cursos_cursando: { $push: "$id_oferta" } } },
  { $lookup: { from: "students", localField: "_id", foreignField: "rut", as: "alumno" } },
  { $unwind: "$alumno" },
  { $project: { _id: 0, rut: "$_id", nombre: "$alumno.datos_personales.nombre", cursos_cursando: 1 } }
])


// Los RUT estan en formato 12345678-K. Se puede buscar por cualquiera de los alumnos existentes
db.students.find({"rut": "17894562-9"})



db.students.find(
  {},
  {"datos_personales.nombre": 1, "datos_academicos.codigo_carrera": 1,"rut": 1, "_id": 0}
)

db.teachers.find(
    {},
    {rut: 1, "datos_personales.nombre": 1,"_id": 0}
)






// Selecionar todos los cursos del año: 2021 y semestre: 2
// Ofertas del periodo y cuantos alumnos tiene cada una
db.offerings.aggregate([
  { $match: { anio: 2021, semestre: 2 } },
  { $lookup: { from: "enrollments", localField: "id_oferta", foreignField: "id_oferta", as: "inscritos" } },
  {
    $project: {
      _id: 0,
      id_oferta: 1,
      codigo_curso: 1,
      seccion: 1,
      rut_docentes: 1,
      alumnos: { $size: "$inscritos" }
    }
  },
  { $sort: { codigo_curso: 1, seccion: 1 } }
])


// Todos los Alumnos que aprobaron Frances II (FRA101)
db.courses.find({"nombre": "Frances II"})

db.enrollments.aggregate([
    { $match: { estado: "Aprobado", id_oferta: /^FRA101-/ } },
    { $lookup: { from: "students", localField: "rut_alumno", foreignField: "rut", as: "alumno" } },
    { $unwind: "$alumno" },
    {
        $project: {
            _id: 0,
            "nombre": "$alumno.datos_personales.nombre",
            "codigo_carrera": "$alumno.datos_academicos.codigo_carrera"
        }
    }
]);

// Todos los Alumnos que han cursodo o estan cursando Frances II
db.enrollments.aggregate([
    { $match: { id_oferta: /^FRA101-/ } },
    { $group: { _id: "$rut_alumno" } },
    { $lookup: { from: "students", localField: "_id", foreignField: "rut", as: "alumno" } },
    { $unwind: "$alumno" },
    {
        $project: {
            _id: 0,
            "nombre": "$alumno.datos_personales.nombre",
            "codigo_carrera": "$alumno.datos_academicos.codigo_carrera"
        }
    }
]);


// Todos los mienbros de la Fraternidad: Los Cascarudos
db.students.find({
    "datos_extracurriculares.fraternidad": "Los Cascarudos"
})

db.students.find(
    { "datos_extracurriculares.fraternidad": "Los Cascarudos" },
    {
        "rut": 1,
        "datos_personales.nombre": 1,
        "datos_academicos.codigo_carrera": 1,
        "_id": 0
    }
)

db.students.find({
    "datos_extracurriculares.fraternidad": "Los Cascarudos"
}).pretty()



// Ver todas las fraternidades existentes
db.students.find(
    { "datos_extracurriculares.fraternidad": { $exists: true, $ne: null } },
    {
        "rut": 1,
        "datos_personales.nombre": 1,
        "datos_extracurriculares.fraternidad": 1,
        "_id": 0
    }
)
