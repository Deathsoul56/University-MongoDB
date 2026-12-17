// Consultas de agregacion sobre el esquema normalizado (ver Documentacion/ESTANDARES.md).
// Son de solo lectura. Ejecutar con mongosh despues de cargar los datos.

use university

// ============================================================
// 1. Resumen por carrera: alumnos, creditos aprobados y PGA promedio
// ============================================================
db.students.aggregate([
  {
    $group: {
      _id: "$datos_academicos.codigo_carrera",
      alumnos: { $sum: 1 },
      creditos_promedio: { $avg: "$datos_academicos.creditos_aprobados" },
      pga_promedio: { $avg: "$datos_academicos.pga" }
    }
  },
  { $sort: { alumnos: -1 } },
  {
    $lookup: {
      from: "carreras",
      localField: "_id",
      foreignField: "codigo_carrera",
      as: "carrera"
    }
  },
  { $unwind: "$carrera" },
  {
    $project: {
      _id: 0,
      codigo: "$_id",
      carrera: "$carrera.nombre",
      alumnos: 1,
      creditos_promedio: { $round: ["$creditos_promedio", 1] },
      pga_promedio: { $round: ["$pga_promedio", 2] }
    }
  }
])

// ============================================================
// 2. Top 10 cursos con mayor tasa de reprobacion
//    (el nombre sale de courses, ya no esta duplicado en students)
// ============================================================
db.students.aggregate([
  { $unwind: "$cursos" },
  { $match: { "cursos.estado": { $in: ["Aprobado", "Reprobado"] } } },
  {
    $group: {
      _id: "$cursos.codigo",
      aprobados: { $sum: { $cond: [{ $eq: ["$cursos.estado", "Aprobado"] }, 1, 0] } },
      reprobados: { $sum: { $cond: [{ $eq: ["$cursos.estado", "Reprobado"] }, 1, 0] } }
    }
  },
  { $match: { reprobados: { $gt: 0 } } },
  {
    $lookup: {
      from: "courses",
      localField: "_id",
      foreignField: "codigo_curso",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $project: {
      _id: 0,
      codigo: "$_id",
      nombre: "$curso.nombre",
      aprobados: 1,
      reprobados: 1,
      tasa_reprobacion: {
        $round: [{ $divide: ["$reprobados", { $add: ["$aprobados", "$reprobados"] }] }, 3]
      }
    }
  },
  { $sort: { tasa_reprobacion: -1, reprobados: -1 } },
  { $limit: 10 }
])

// ============================================================
// 3. Cursos que nadie ha cursado (catalogo sin demanda)
// ============================================================
db.courses.aggregate([
  {
    $lookup: {
      from: "students",
      localField: "codigo_curso",
      foreignField: "cursos.codigo_curso",
      as: "alumnos"
    }
  },
  { $match: { alumnos: { $eq: [] } } },
  {
    $group: {
      _id: "$departamento",
      cursos_sin_alumnos: { $sum: 1 },
      ejemplos: { $push: { codigo: "$codigo", nombre: "$nombre" } }
    }
  },
  {
    $lookup: {
      from: "departamentos",
      localField: "_id",
      foreignField: "codigo_departamento",
      as: "departamento"
    }
  },
  { $unwind: "$departamento" },
  {
    $project: {
      _id: 0,
      departamento: "$departamento.nombre",
      facultad: "$departamento.facultad",
      cursos_sin_alumnos: 1,
      ejemplos: { $slice: ["$ejemplos", 3] }
    }
  },
  { $sort: { cursos_sin_alumnos: -1 } }
])

// ============================================================
// 4. Fraternidades: miembros y deportes que practican
// ============================================================
db.students.aggregate([
  { $match: { "datos_extracurriculares.fraternidad": { $ne: null } } },
  {
    $group: {
      _id: "$datos_extracurriculares.fraternidad",
      miembros: { $sum: 1 },
      nombres: { $push: "$datos_personales.nombre" },
      deportes: { $addToSet: "$datos_extracurriculares.deportes.nombre" }
    }
  },
  {
    $project: {
      _id: 0,
      fraternidad: "$_id",
      miembros: 1,
      nombres: 1,
      deportes: {
        $reduce: {
          input: "$deportes",
          initialValue: [],
          in: { $setUnion: ["$$value", "$$this"] }
        }
      }
    }
  },
  { $sort: { miembros: -1 } }
])

// ============================================================
// 5. Carga docente: cursos, secciones y horarios por docente
// ============================================================
db.docentes.aggregate([
  { $unwind: "$cursos" },
  {
    $lookup: {
      from: "courses",
      localField: "cursos.codigo",
      foreignField: "codigo_curso",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $group: {
      _id: "$rut",
      nombre: { $first: "$datos_personales.nombre" },
      departamento: { $first: "$datos_academicos.departamento" },
      cursos: { $push: "$curso.nombre" },
      secciones_totales: { $sum: { $size: { $ifNull: ["$cursos.secciones", []] } } },
      bloques_semanales: { $sum: { $size: { $ifNull: ["$horarios", []] } } }
    }
  },
  { $sort: { secciones_totales: -1 } },
  {
    $lookup: {
      from: "departamentos",
      localField: "departamento",
      foreignField: "codigo_departamento",
      as: "depto"
    }
  },
  { $unwind: "$depto" },
  {
    $project: {
      _id: 0,
      rut: "$_id",
      nombre: 1,
      departamento: "$depto.nombre",
      cursos: 1,
      secciones_totales: 1,
      bloques_semanales: 1
    }
  }
])

// ============================================================
// 6. Que docente le hizo clase a un alumno (join por codigo + anio + semestre)
//    Ejemplo: Bob Esponja
// ============================================================
db.students.aggregate([
  { $match: { "datos_personales.nombre": "Bob Esponja" } },
  { $unwind: "$cursos" },
  {
    $lookup: {
      from: "docentes",
      let: { codigo: "$cursos.codigo", anio: "$cursos.anio", semestre: "$cursos.semestre" },
      pipeline: [
        { $unwind: "$cursos" },
        {
          $match: {
            $expr: {
              $and: [
                { $eq: ["$cursos.codigo", "$$codigo"] },
                { $eq: ["$cursos.anio", "$$anio"] },
                { $eq: ["$cursos.semestre", "$$semestre"] }
              ]
            }
          }
        },
        { $project: { _id: 0, nombre: "$datos_personales.nombre", secciones: "$cursos.secciones" } }
      ],
      as: "docentes"
    }
  },
  {
    $lookup: {
      from: "courses",
      localField: "cursos.codigo",
      foreignField: "codigo_curso",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $project: {
      _id: 0,
      curso: "$curso.nombre",
      anio: "$cursos.anio",
      semestre: "$cursos.semestre",
      estado: "$cursos.estado",
      docentes: "$docentes.nombre"
    }
  },
  { $sort: { anio: 1, semestre: 1 } }
])

// ============================================================
// 7. Reporte general de estudiantes con $facet (varios cortes en una sola pasada)
// ============================================================
db.students.aggregate([
  {
    $facet: {
      por_estado: [
        { $group: { _id: "$datos_academicos.estado", total: { $sum: 1 } } }
      ],
      por_beca: [
        { $group: { _id: { $ifNull: ["$datos_academicos.becas", "Sin beca"] }, total: { $sum: 1 } } },
        { $sort: { total: -1 } }
      ],
      por_semestre_actual: [
        { $unwind: "$cursos" },
        { $match: { "cursos.estado": "Cursando" } },
        { $group: { _id: { anio: "$cursos.anio", semestre: "$cursos.semestre" }, inscripciones: { $sum: 1 } } },
        { $sort: { "_id.anio": 1, "_id.semestre": 1 } }
      ]
    }
  }
])

// ============================================================
// 8. Funcionarios: dotacion y sueldo promedio por facultad
// ============================================================
db.funcionarios.aggregate([
  {
    $group: {
      _id: "$datos_laborales.facultad",
      funcionarios: { $sum: 1 },
      sueldo_promedio: { $avg: "$datos_laborales.sueldo" },
      cargos: { $addToSet: "$datos_laborales.cargo" }
    }
  },
  {
    $project: {
      _id: 0,
      facultad: "$_id",
      funcionarios: 1,
      sueldo_promedio: { $round: ["$sueldo_promedio", 0] },
      cargos: 1
    }
  },
  { $sort: { funcionarios: -1 } }
])

// ============================================================
// 9. Avance de un alumno en su carrera, usando la malla (coleccion carreras)
// ============================================================
db.students.aggregate([
  { $match: { "datos_personales.nombre": "Bob Esponja" } },
  {
    $lookup: {
      from: "carreras",
      localField: "datos_academicos.codigo_carrera",
      foreignField: "codigo_carrera",
      as: "carrera"
    }
  },
  { $unwind: "$carrera" },
  {
    $project: {
      _id: 0,
      nombre: "$datos_personales.nombre",
      carrera: "$carrera.nombre",
      creditos_aprobados: "$datos_academicos.creditos_aprobados",
      creditos_totales: "$carrera.creditos_totales",
      avance: {
        $round: [{
          $divide: ["$datos_academicos.creditos_aprobados", "$carrera.creditos_totales"]
        }, 3]
      }
    }
  }
])

// ============================================================
// 10. Alumnos en riesgo: promedio bajo en cursos que aun estan cursando
//     (el promedio ya viene calculado con las ponderaciones del docente)
// ============================================================
db.students.aggregate([
  { $unwind: "$cursos" },
  { $match: { "cursos.estado": "Cursando", "cursos.promedio": { $lt: 4.0 } } },
  {
    $lookup: {
      from: "courses",
      localField: "cursos.codigo",
      foreignField: "codigo_curso",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $project: {
      _id: 0,
      alumno: "$datos_personales.nombre",
      curso: "$curso.nombre",
      anio: "$cursos.anio",
      semestre: "$cursos.semestre",
      promedio_parcial: "$cursos.promedio"
    }
  },
  { $sort: { promedio_parcial: 1 } },
  { $limit: 15 }
])
