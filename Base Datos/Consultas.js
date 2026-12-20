// Consultas de agregacion sobre el modelo normalizado (ver Documentacion/ESTANDARES.md).
// Son de solo lectura. Ejecutar con mongosh despues de cargar los datos.
// Modelo: students (perfil), docentes (perfil), ofertas (curso+anio+semestre+seccion, con docente
// y esquema de evaluacion) e inscripciones (rut_alumno + id_oferta, con notas y promedio).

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
      codigo_carrera: "$_id",
      carrera: "$carrera.nombre",
      alumnos: 1,
      creditos_promedio: { $round: ["$creditos_promedio", 1] },
      pga_promedio: { $round: ["$pga_promedio", 2] }
    }
  }
])

// ============================================================
// 2. Top 10 cursos con mayor tasa de reprobacion
//    (inscripciones es plano: no hace falta $unwind)
// ============================================================
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  {
    $lookup: {
      from: "ofertas",
      localField: "id_oferta",
      foreignField: "id_oferta",
      as: "oferta"
    }
  },
  { $unwind: "$oferta" },
  {
    $group: {
      _id: "$oferta.codigo_curso",
      aprobados: { $sum: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } },
      reprobados: { $sum: { $cond: [{ $eq: ["$estado", "Reprobado"] }, 1, 0] } }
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
      codigo_curso: "$_id",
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
      from: "ofertas",
      localField: "codigo_curso",
      foreignField: "codigo_curso",
      as: "ofertas"
    }
  },
  { $match: { ofertas: { $eq: [] } } },
  {
    $group: {
      _id: "$departamento",
      cursos_sin_alumnos: { $sum: 1 },
      ejemplos: { $push: { codigo_curso: "$codigo_curso", nombre: "$nombre" } }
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
// 5. Carga docente: ofertas y secciones por docente
// ============================================================
db.ofertas.aggregate([
  { $unwind: "$rut_docentes" },
  {
    $group: {
      _id: "$rut_docentes",
      ofertas: { $sum: 1 },
      cursos_distintos: { $addToSet: "$codigo_curso" },
      bloques_semanales: { $sum: { $size: { $ifNull: ["$horarios", []] } } }
    }
  },
  {
    $lookup: {
      from: "docentes",
      localField: "_id",
      foreignField: "rut",
      as: "docente"
    }
  },
  { $unwind: "$docente" },
  {
    $project: {
      _id: 0,
      rut: "$_id",
      nombre: "$docente.datos_personales.nombre",
      departamento: "$docente.datos_academicos.departamento",
      ofertas: 1,
      cursos_distintos: { $size: "$cursos_distintos" },
      bloques_semanales: 1
    }
  },
  { $sort: { ofertas: -1 } }
])

// ============================================================
// 6. Que docente le hizo clase a un alumno
//    Join directo por id_oferta: inscripcion -> oferta -> docente
// ============================================================
db.inscripciones.aggregate([
  {
    $lookup: {
      from: "students",
      localField: "rut_alumno",
      foreignField: "rut",
      as: "alumno"
    }
  },
  { $unwind: "$alumno" },
  { $match: { "alumno.datos_personales.nombre": "Bob Esponja" } },
  {
    $lookup: {
      from: "ofertas",
      localField: "id_oferta",
      foreignField: "id_oferta",
      as: "oferta"
    }
  },
  { $unwind: "$oferta" },
  {
    $lookup: {
      from: "docentes",
      localField: "oferta.rut_docentes",
      foreignField: "rut",
      as: "docentes"
    }
  },
  {
    $lookup: {
      from: "courses",
      localField: "oferta.codigo_curso",
      foreignField: "codigo_curso",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $project: {
      _id: 0,
      curso: "$curso.nombre",
      anio: "$oferta.anio",
      semestre: "$oferta.semestre",
      seccion: "$oferta.seccion",
      estado: "$estado",
      promedio: "$promedio",
      docentes: "$docentes.datos_personales.nombre"
    }
  },
  { $sort: { anio: 1, semestre: 1 } }
])

// ============================================================
// 7. Reporte general con $facet (varios cortes en una sola pasada)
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
// ============================================================
db.inscripciones.aggregate([
  { $match: { estado: "Cursando", promedio: { $lt: 4.0 } } },
  {
    $lookup: {
      from: "ofertas",
      localField: "id_oferta",
      foreignField: "id_oferta",
      as: "oferta"
    }
  },
  { $unwind: "$oferta" },
  {
    $lookup: {
      from: "courses",
      localField: "oferta.codigo_curso",
      foreignField: "codigo_curso",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $lookup: {
      from: "students",
      localField: "rut_alumno",
      foreignField: "rut",
      as: "alumno"
    }
  },
  { $unwind: "$alumno" },
  {
    $project: {
      _id: 0,
      alumno: "$alumno.datos_personales.nombre",
      curso: "$curso.nombre",
      anio: "$oferta.anio",
      semestre: "$oferta.semestre",
      promedio_parcial: "$promedio"
    }
  },
  { $sort: { promedio_parcial: 1 } },
  { $limit: 15 }
])
