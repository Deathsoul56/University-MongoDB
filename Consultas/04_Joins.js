// ============================================================
// NIVEL 4 - JOINS CON $lookup
// ============================================================
// Objetivo: combinar colecciones. En este modelo las entidades estan separadas
// (students, docentes, courses, ofertas, inscripciones, carreras, departamentos)
// y se relacionan por codigos, no por datos copiados.
// Conceptos: $lookup (localField/foreignField), $lookup con let + pipeline,
//            $unwind y $arrayElemAt sobre el resultado, joins encadenados,
//            join contra un array, left join, anti-join, self-join,
//            $unwind de arrays anidados (la malla curricular)
// Colecciones: todas
//
// SOLO LECTURA. No modifica ningun dato.
// Ejecutar: mongosh < "Consultas/04_Joins.js"
//
// Mapa de relaciones (clave -> clave):
//   students.datos_academicos.codigo_carrera -> carreras.codigo_carrera
//   carreras.codigo_carrera                  -> departamentos.codigo_departamento
//   courses.departamento                     -> departamentos.codigo_departamento
//   docentes.datos_academicos.departamento   -> departamentos.codigo_departamento
//   ofertas.codigo_curso                     -> courses.codigo_curso
//   ofertas.rut_docentes (array)             -> docentes.rut
//   inscripciones.id_oferta                  -> ofertas.id_oferta
//   inscripciones.rut_alumno                 -> students.rut
//
// Buenas practicas:
//  - $lookup siempre devuelve un ARRAY en el campo "as" (vacio si no hay coincidencia).
//  - El campo foreignField debe tener indice; aqui los tienen todas las claves de union.
//  - Filtrar ($match) y agrupar antes de unir reduce el numero de joins.
//  - Nunca se copian nombre ni creditos de courses: se obtienen con $lookup.
//
// Siete de las 10 agregaciones del antiguo Base Datos/Consultas.js (numeros 1, 2, 3, 5, 6, 9 y 10)
// se migraron aqui; cada una lleva la marca [antes: Consultas.js n.X].
// ============================================================

use university

// ============================================================
// A. EL JOIN BASICO: localField / foreignField
// ============================================================

// 4.1 - Cada alumno con el nombre de su carrera ($lookup + $unwind)
db.students.aggregate([
  { $lookup: { from: "carreras", localField: "datos_academicos.codigo_carrera", foreignField: "codigo_carrera", as: "carrera" } },
  { $unwind: "$carrera" },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", carrera: "$carrera.nombre" } },
  { $limit: 10 }
])

// 4.2 - Lo que devuelve $lookup sin $unwind: "carrera" es un ARRAY con los documentos que coinciden
db.students.aggregate([
  { $lookup: { from: "carreras", localField: "datos_academicos.codigo_carrera", foreignField: "codigo_carrera", as: "carrera" } },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", carrera: { codigo_carrera: 1, nombre: 1 } } },
  { $limit: 3 }
])

// 4.3 - Alternativa a $unwind: tomar el primer elemento con $arrayElemAt (no elimina alumnos sin coincidencia)
db.students.aggregate([
  { $lookup: { from: "carreras", localField: "datos_academicos.codigo_carrera", foreignField: "codigo_carrera", as: "carrera" } },
  { $set: { carrera: { $arrayElemAt: ["$carrera", 0] } } },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", carrera: "$carrera.nombre", duracion: "$carrera.duracion_semestres" } },
  { $limit: 10 }
])

// 4.4 - Cada curso con su departamento y su facultad
db.courses.aggregate([
  { $lookup: { from: "departamentos", localField: "departamento", foreignField: "codigo_departamento", as: "dep" } },
  { $unwind: "$dep" },
  { $project: { _id: 0, codigo_curso: 1, curso: "$nombre", departamento: "$dep.nombre", facultad: "$dep.facultad" } },
  { $limit: 10 }
])

// 4.5 - Cada docente con su departamento y su facultad
db.docentes.aggregate([
  { $lookup: { from: "departamentos", localField: "datos_academicos.departamento", foreignField: "codigo_departamento", as: "dep" } },
  { $unwind: "$dep" },
  { $project: { _id: 0, docente: "$datos_personales.nombre", departamento: "$dep.nombre", facultad: "$dep.facultad" } },
  { $limit: 10 }
])

// 4.6 - Cada oferta con el nombre del curso que dicta
db.ofertas.aggregate([
  { $lookup: { from: "courses", localField: "codigo_curso", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $project: { _id: 0, id_oferta: 1, curso: "$curso.nombre", creditos: "$curso.creditos", modalidad: 1 } },
  { $limit: 10 }
])

// 4.7 - Cada inscripcion con los datos de su oferta
db.inscripciones.aggregate([
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $project: { _id: 0, rut_alumno: 1, id_oferta: 1, anio: "$oferta.anio", semestre: "$oferta.semestre", modalidad: "$oferta.modalidad", promedio: 1, estado: 1 } },
  { $limit: 5 }
])

// 4.8 - Ofertas con los nombres de sus docentes: localField es un ARRAY (rut_docentes) y
//       $lookup trae todos los docentes cuyo rut este en esa lista
db.ofertas.aggregate([
  { $lookup: { from: "docentes", localField: "rut_docentes", foreignField: "rut", as: "docentes" } },
  { $project: { _id: 0, id_oferta: 1, docentes: "$docentes.datos_personales.nombre" } },
  { $limit: 5 }
])

// ============================================================
// B. JOIN + AGRUPACION
// ============================================================

// 4.9 - Resumen por carrera: alumnos, creditos y PGA promedio.
//       Regla: si la clave de agrupacion ya esta en el documento, AGRUPAR PRIMERO y unir despues
//       (el join se hace sobre los grupos, no sobre cada alumno).   [antes: Consultas.js n.1]
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 }, creditos_promedio: { $avg: "$datos_academicos.creditos_aprobados" }, pga_promedio: { $avg: "$datos_academicos.pga" } } },
  { $sort: { alumnos: -1 } },
  { $lookup: { from: "carreras", localField: "_id", foreignField: "codigo_carrera", as: "carrera" } },
  { $unwind: "$carrera" },
  { $project: { _id: 0, codigo_carrera: "$_id", carrera: "$carrera.nombre", alumnos: 1, creditos_promedio: { $round: ["$creditos_promedio", 1] }, pga_promedio: { $round: ["$pga_promedio", 2] } } }
])

// 4.10 - Alumnos por facultad: agrupar por carrera, unir con departamentos y volver a agrupar
//        (la facultad vive en otra coleccion)
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 } } },
  { $lookup: { from: "departamentos", localField: "_id", foreignField: "codigo_departamento", as: "dep" } },
  { $unwind: "$dep" },
  { $group: { _id: "$dep.facultad", alumnos: { $sum: "$alumnos" } } },
  { $sort: { alumnos: -1 } }
])

// 4.11 - Cursos por facultad: aqui se UNE PRIMERO porque la clave de agrupacion (facultad)
//        solo existe en la otra coleccion
db.courses.aggregate([
  { $lookup: { from: "departamentos", localField: "departamento", foreignField: "codigo_departamento", as: "dep" } },
  { $unwind: "$dep" },
  { $group: { _id: "$dep.facultad", cursos: { $sum: 1 } } },
  { $sort: { cursos: -1 } }
])

// 4.12 - Cursos con mayor tasa de reprobacion (al menos 10 notas finales).   [antes: Consultas.js n.2]
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $group: { _id: "$oferta.codigo_curso", aprobados: { $sum: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } }, reprobados: { $sum: { $cond: [{ $eq: ["$estado", "Reprobado"] }, 1, 0] } } } },
  { $match: { reprobados: { $gt: 0 }, $expr: { $gte: [{ $add: ["$aprobados", "$reprobados"] }, 10] } } },
  { $lookup: { from: "courses", localField: "_id", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $project: { _id: 0, codigo_curso: "$_id", nombre: "$curso.nombre", aprobados: 1, reprobados: 1, tasa_reprobacion: { $round: [{ $divide: ["$reprobados", { $add: ["$aprobados", "$reprobados"] }] }, 3] } } },
  { $sort: { tasa_reprobacion: -1, reprobados: -1 } },
  { $limit: 10 }
])

// 4.13 - Aprobacion segun la modalidad de la oferta (Presencial, Virtual, Hibrida...)
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $group: { _id: "$oferta.modalidad", cerradas: { $sum: 1 }, aprobadas: { $sum: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } } } },
  { $project: { cerradas: 1, tasa_aprobacion: { $round: [{ $divide: ["$aprobadas", "$cerradas"] }, 3] } } },
  { $sort: { tasa_aprobacion: -1 } }
])

// 4.14 - Promedio de notas por facultad del curso: cuatro colecciones encadenadas
//        inscripciones -> ofertas -> courses -> departamentos
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $lookup: { from: "courses", localField: "oferta.codigo_curso", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $lookup: { from: "departamentos", localField: "curso.departamento", foreignField: "codigo_departamento", as: "dep" } },
  { $unwind: "$dep" },
  { $group: { _id: "$dep.facultad", inscripciones: { $sum: 1 }, promedio: { $avg: "$promedio" } } },
  { $project: { inscripciones: 1, promedio: { $round: ["$promedio", 2] } } },
  { $sort: { promedio: -1 } }
])

// 4.15 - Resultados por periodo (anio-semestre): aprobados, reprobados y en curso
db.inscripciones.aggregate([
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $group: { _id: { anio: "$oferta.anio", semestre: "$oferta.semestre" },
      aprobadas: { $sum: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } },
      reprobadas: { $sum: { $cond: [{ $eq: ["$estado", "Reprobado"] }, 1, 0] } },
      cursando: { $sum: { $cond: [{ $eq: ["$estado", "Cursando"] }, 1, 0] } } } },
  { $sort: { "_id.anio": 1, "_id.semestre": 1 } }
])

// ============================================================
// C. JOINS ENCADENADOS: SEGUIR UNA RELACION DE PUNTA A PUNTA
// ============================================================

// 4.16 - Historial de un alumno con curso, docente(s), nota y estado.   [antes: Consultas.js n.6]
//        inscripciones -> ofertas -> courses y ofertas -> docentes
db.inscripciones.aggregate([
  { $match: { rut_alumno: "16483921-4" } },
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $lookup: { from: "courses", localField: "oferta.codigo_curso", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $lookup: { from: "docentes", localField: "oferta.rut_docentes", foreignField: "rut", as: "docentes" } },
  { $sort: { "oferta.anio": 1, "oferta.semestre": 1, "oferta.codigo_curso": 1 } },
  { $project: { _id: 0, periodo: { $concat: [{ $toString: "$oferta.anio" }, "-", { $toString: "$oferta.semestre" }] }, curso: "$curso.nombre", seccion: "$oferta.seccion", docentes: "$docentes.datos_personales.nombre", promedio: 1, estado: 1 } }
])

// 4.17 - Que docentes le hicieron clase a un alumno y en cuantos cursos
db.inscripciones.aggregate([
  { $match: { rut_alumno: "16483921-4" } },
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $unwind: "$oferta.rut_docentes" },
  { $group: { _id: "$oferta.rut_docentes", cursos: { $sum: 1 } } },
  { $lookup: { from: "docentes", localField: "_id", foreignField: "rut", as: "docente" } },
  { $unwind: "$docente" },
  { $project: { _id: 0, docente: "$docente.datos_personales.nombre", cursos: 1 } },
  { $sort: { cursos: -1 } }
])

// 4.18 - A que alumnos les hizo clase un docente (los 10 que mas cursos tomaron con el)
db.ofertas.aggregate([
  { $match: { rut_docentes: "9157739-9" } },
  { $lookup: { from: "inscripciones", localField: "id_oferta", foreignField: "id_oferta", as: "inscripcion" } },
  { $unwind: "$inscripcion" },
  { $group: { _id: "$inscripcion.rut_alumno", cursos_con_el_docente: { $sum: 1 } } },
  { $sort: { cursos_con_el_docente: -1, _id: 1 } },
  { $limit: 10 },
  { $lookup: { from: "students", localField: "_id", foreignField: "rut", as: "alumno" } },
  { $unwind: "$alumno" },
  { $project: { _id: 0, alumno: "$alumno.datos_personales.nombre", cursos_con_el_docente: 1 } }
])

// 4.19 - Acta de notas de una oferta: los alumnos inscritos, con su detalle de notas
db.inscripciones.aggregate([
  { $match: { id_oferta: "MAT103-2022-1-3" } },
  { $lookup: { from: "students", localField: "rut_alumno", foreignField: "rut", as: "alumno" } },
  { $unwind: "$alumno" },
  { $project: { _id: 0, alumno: "$alumno.datos_personales.nombre", notas: 1, promedio: 1, estado: 1 } },
  { $sort: { promedio: -1 } }
])

// 4.20 - Resumen de una oferta en un solo documento: curso, docentes, inscritos, aprobados y promedio
db.ofertas.aggregate([
  { $match: { id_oferta: "MAT103-2022-1-3" } },
  { $lookup: { from: "courses", localField: "codigo_curso", foreignField: "codigo_curso", as: "curso" } },
  { $lookup: { from: "docentes", localField: "rut_docentes", foreignField: "rut", as: "docentes" } },
  { $lookup: { from: "inscripciones", localField: "id_oferta", foreignField: "id_oferta", as: "inscripciones" } },
  { $project: { _id: 0, id_oferta: 1, curso: { $arrayElemAt: ["$curso.nombre", 0] }, docentes: "$docentes.datos_personales.nombre", modalidad: 1,
      inscritos: { $size: "$inscripciones" },
      aprobados: { $size: { $filter: { input: "$inscripciones", as: "i", cond: { $eq: ["$$i.estado", "Aprobado"] } } } },
      promedio_curso: { $round: [{ $avg: "$inscripciones.promedio" }, 2] } } }
])

// ============================================================
// D. $lookup CON PIPELINE: let + pipeline
// ============================================================
// Permite filtrar, ordenar o agrupar DENTRO del join y usar condiciones distintas
// de la igualdad. "let" pasa campos del documento actual como $$variables.
// Con $expr + $eq sobre un campo indexado el join sigue usando el indice.

// 4.21 - Docentes con su cantidad de ofertas: localField contra un foreignField que es array
db.docentes.aggregate([
  { $lookup: { from: "ofertas", localField: "rut", foreignField: "rut_docentes", as: "ofertas" } },
  { $project: { _id: 0, docente: "$datos_personales.nombre", ofertas: { $size: "$ofertas" } } },
  { $sort: { ofertas: -1 } },
  { $limit: 5 }
])

// 4.22 - Lo mismo con let + pipeline: el conteo se hace dentro del join y no se traen las ofertas
db.docentes.aggregate([
  { $lookup: { from: "ofertas", let: { rut_docente: "$rut" }, pipeline: [
      { $match: { $expr: { $in: ["$$rut_docente", "$rut_docentes"] } } },
      { $count: "total" }
  ], as: "carga" } },
  { $project: { _id: 0, docente: "$datos_personales.nombre", ofertas: { $ifNull: [{ $first: "$carga.total" }, 0] } } },
  { $sort: { ofertas: -1 } },
  { $limit: 5 }
])

// 4.23 - Los 5 alumnos con mas cursos aprobados (solo se cuentan las inscripciones aprobadas)
db.students.aggregate([
  { $lookup: { from: "inscripciones", let: { rut_alumno: "$rut" }, pipeline: [
      { $match: { $expr: { $and: [{ $eq: ["$rut_alumno", "$$rut_alumno"] }, { $eq: ["$estado", "Aprobado"] }] } } },
      { $count: "total" }
  ], as: "aprobadas" } },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", cursos_aprobados: { $ifNull: [{ $first: "$aprobadas.total" }, 0] } } },
  { $sort: { cursos_aprobados: -1, alumno: 1 } },
  { $limit: 5 }
])

// 4.24 - La mejor nota final de cada alumno (sort + limit DENTRO del join); se muestran las 5 mas altas
db.students.aggregate([
  { $lookup: { from: "inscripciones", let: { rut_alumno: "$rut" }, pipeline: [
      { $match: { $expr: { $and: [{ $eq: ["$rut_alumno", "$$rut_alumno"] }, { $eq: ["$estado", "Aprobado"] }] } } },
      { $sort: { promedio: -1 } },
      { $limit: 1 },
      { $project: { _id: 0, id_oferta: 1, promedio: 1 } }
  ], as: "mejor" } },
  { $unwind: "$mejor" },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", id_oferta: "$mejor.id_oferta", mejor_promedio: "$mejor.promedio" } },
  { $sort: { mejor_promedio: -1, alumno: 1 } },
  { $limit: 5 }
])

// 4.25 - Join con una condicion extra: cada carrera con sus alumnos de PGA 5.0 o mas
db.carreras.aggregate([
  { $lookup: { from: "students", let: { codigo: "$codigo_carrera" }, pipeline: [
      { $match: { $expr: { $and: [{ $eq: ["$datos_academicos.codigo_carrera", "$$codigo"] }, { $gte: ["$datos_academicos.pga", 5.0] }] } } },
      { $project: { _id: 0, nombre: "$datos_personales.nombre", pga: "$datos_academicos.pga" } }
  ], as: "destacados" } },
  { $project: { _id: 0, carrera: "$nombre", cantidad: { $size: "$destacados" }, destacados: 1 } },
  { $sort: { cantidad: -1 } },
  { $limit: 5 }
])

// 4.26 - Self-join: una coleccion unida consigo misma. Cuantos colegas tiene cada docente en su departamento
db.docentes.aggregate([
  { $lookup: { from: "docentes", localField: "datos_academicos.departamento", foreignField: "datos_academicos.departamento", as: "mismo_departamento" } },
  { $project: { _id: 0, docente: "$datos_personales.nombre", departamento: "$datos_academicos.departamento", colegas: { $subtract: [{ $size: "$mismo_departamento" }, 1] } } },
  { $sort: { colegas: -1, docente: 1 } },
  { $limit: 5 }
])

// ============================================================
// E. LA MALLA CURRICULAR: ARRAYS ANIDADOS + JOIN
// ============================================================
// carreras.malla es un array de semestres y cada semestre tiene un array de codigos de curso.

// 4.27 - La malla de Ingenieria Civil Informatica con el nombre de cada curso, por semestre
db.carreras.aggregate([
  { $match: { codigo_carrera: "INF" } },
  { $unwind: "$malla" },
  { $unwind: "$malla.cursos" },
  { $lookup: { from: "courses", localField: "malla.cursos", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $group: { _id: "$malla.semestre", cursos: { $push: { codigo_curso: "$curso.codigo_curso", nombre: "$curso.nombre" } } } },
  { $sort: { _id: 1 } }
])

// 4.28 - Cursos y creditos de cada semestre de esa misma malla (carga academica semestral)
db.carreras.aggregate([
  { $match: { codigo_carrera: "INF" } },
  { $unwind: "$malla" },
  { $unwind: "$malla.cursos" },
  { $lookup: { from: "courses", localField: "malla.cursos", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $group: { _id: "$malla.semestre", cursos: { $sum: 1 }, creditos: { $sum: "$curso.creditos" } } },
  { $sort: { _id: 1 } }
])

// 4.29 - Los 5 alumnos con mayor avance en su carrera (creditos aprobados / creditos de la carrera).   [antes: Consultas.js n.9]
db.students.aggregate([
  { $lookup: { from: "carreras", localField: "datos_academicos.codigo_carrera", foreignField: "codigo_carrera", as: "carrera" } },
  { $unwind: "$carrera" },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", carrera: "$carrera.nombre", creditos_aprobados: "$datos_academicos.creditos_aprobados", creditos_totales: "$carrera.creditos_totales",
      avance: { $round: [{ $divide: ["$datos_academicos.creditos_aprobados", "$carrera.creditos_totales"] }, 3] } } },
  { $sort: { avance: -1 } },
  { $limit: 5 }
])

// 4.30 - Que cursos de su malla le faltan por aprobar a un alumno (diferencia de conjuntos).
//        Une students -> carreras (la malla) y students -> inscripciones -> ofertas (lo aprobado)
db.students.aggregate([
  { $match: { rut: "16483921-4" } },
  { $lookup: { from: "carreras", localField: "datos_academicos.codigo_carrera", foreignField: "codigo_carrera", as: "carrera" } },
  { $unwind: "$carrera" },
  { $lookup: { from: "inscripciones", let: { rut_alumno: "$rut" }, pipeline: [
      { $match: { $expr: { $and: [{ $eq: ["$rut_alumno", "$$rut_alumno"] }, { $eq: ["$estado", "Aprobado"] }] } } },
      { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
      { $unwind: "$oferta" },
      { $project: { _id: 0, codigo_curso: "$oferta.codigo_curso" } }
  ], as: "aprobadas" } },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", carrera: "$carrera.nombre",
      malla: { $reduce: { input: "$carrera.malla", initialValue: [], in: { $concatArrays: ["$$value", "$$this.cursos"] } } },
      aprobados: "$aprobadas.codigo_curso" } },
  { $project: { alumno: 1, carrera: 1, cursos_en_malla: { $size: "$malla" }, aprobados_de_la_malla: { $size: { $setIntersection: ["$malla", "$aprobados"] } }, pendientes: { $setDifference: ["$malla", "$aprobados"] } } },
  { $addFields: { cantidad_pendientes: { $size: "$pendientes" } } }
])

// ============================================================
// F. ANTI-JOIN Y LEFT JOIN: LO QUE NO TIENE COINCIDENCIA
// ============================================================
// Si no hay coincidencia, $lookup deja el array vacio; filtrar "array vacio" es un anti-join.

// 4.31 - Cuantos cursos del catalogo nunca se han ofrecido
db.courses.aggregate([
  { $lookup: { from: "ofertas", localField: "codigo_curso", foreignField: "codigo_curso", as: "ofertas" } },
  { $match: { ofertas: { $eq: [] } } },
  { $count: "cursos_sin_ofertas" }
])

// 4.32 - Esos cursos sin ofertas, por departamento y facultad, con tres ejemplos.   [antes: Consultas.js n.3]
db.courses.aggregate([
  { $lookup: { from: "ofertas", localField: "codigo_curso", foreignField: "codigo_curso", as: "ofertas" } },
  { $match: { ofertas: { $eq: [] } } },
  { $group: { _id: "$departamento", cursos_sin_ofertas: { $sum: 1 }, ejemplos: { $push: { codigo_curso: "$codigo_curso", nombre: "$nombre" } } } },
  { $lookup: { from: "departamentos", localField: "_id", foreignField: "codigo_departamento", as: "departamento" } },
  { $unwind: "$departamento" },
  { $project: { _id: 0, departamento: "$departamento.nombre", facultad: "$departamento.facultad", cursos_sin_ofertas: 1, ejemplos: { $slice: ["$ejemplos", 3] } } },
  { $sort: { cursos_sin_ofertas: -1 } }
])

// 4.33 - Cuantos alumnos nunca han reprobado un curso (anti-join con pipeline: busca una reprobacion y corta en 1)
db.students.aggregate([
  { $lookup: { from: "inscripciones", let: { rut_alumno: "$rut" }, pipeline: [
      { $match: { $expr: { $and: [{ $eq: ["$rut_alumno", "$$rut_alumno"] }, { $eq: ["$estado", "Reprobado"] }] } } },
      { $limit: 1 }
  ], as: "reprobaciones" } },
  { $match: { reprobaciones: { $eq: [] } } },
  { $count: "alumnos_sin_reprobaciones" }
])

// 4.34 - Departamentos que no tienen ningun docente asignado (anti-join)
db.departamentos.aggregate([
  { $lookup: { from: "docentes", localField: "codigo_departamento", foreignField: "datos_academicos.departamento", as: "docentes" } },
  { $match: { docentes: { $eq: [] } } },
  { $project: { _id: 0, codigo_departamento: 1, nombre: 1, facultad: 1 } }
])

// 4.35 - Left join: TODOS los departamentos con su cantidad de docentes, incluidos los que tienen cero
db.departamentos.aggregate([
  { $lookup: { from: "docentes", localField: "codigo_departamento", foreignField: "datos_academicos.departamento", as: "docentes" } },
  { $project: { _id: 0, codigo_departamento: 1, nombre: 1, docentes: { $size: "$docentes" } } },
  { $sort: { docentes: 1, nombre: 1 } }
])

// ============================================================
// G. REPORTES COMPLETOS
// ============================================================

// 4.36 - Carga docente: ofertas, cursos distintos y bloques horarios por docente (top 10).   [antes: Consultas.js n.5]
db.ofertas.aggregate([
  { $unwind: "$rut_docentes" },
  { $group: { _id: "$rut_docentes", ofertas: { $sum: 1 }, cursos_distintos: { $addToSet: "$codigo_curso" }, bloques_semanales: { $sum: { $size: { $ifNull: ["$horarios", []] } } } } },
  { $lookup: { from: "docentes", localField: "_id", foreignField: "rut", as: "docente" } },
  { $unwind: "$docente" },
  { $project: { _id: 0, rut: "$_id", nombre: "$docente.datos_personales.nombre", departamento: "$docente.datos_academicos.departamento", ofertas: 1, cursos_distintos: { $size: "$cursos_distintos" }, bloques_semanales: 1 } },
  { $sort: { ofertas: -1 } },
  { $limit: 10 }
])

// 4.37 - Alumnos en riesgo: cursos en progreso con promedio parcial bajo 4.0.   [antes: Consultas.js n.10]
db.inscripciones.aggregate([
  { $match: { estado: "Cursando", promedio: { $lt: 4.0 } } },
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $lookup: { from: "courses", localField: "oferta.codigo_curso", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $lookup: { from: "students", localField: "rut_alumno", foreignField: "rut", as: "alumno" } },
  { $unwind: "$alumno" },
  { $project: { _id: 0, alumno: "$alumno.datos_personales.nombre", curso: "$curso.nombre", anio: "$oferta.anio", semestre: "$oferta.semestre", promedio_parcial: "$promedio" } },
  { $sort: { promedio_parcial: 1 } },
  { $limit: 15 }
])

// 4.38 - Ranking de docentes por tasa de aprobacion de sus alumnos (con al menos 20 notas finales)
db.ofertas.aggregate([
  { $unwind: "$rut_docentes" },
  { $lookup: { from: "inscripciones", localField: "id_oferta", foreignField: "id_oferta", as: "i" } },
  { $unwind: "$i" },
  { $match: { "i.estado": { $in: ["Aprobado", "Reprobado"] } } },
  { $group: { _id: "$rut_docentes", cerradas: { $sum: 1 }, aprobadas: { $sum: { $cond: [{ $eq: ["$i.estado", "Aprobado"] }, 1, 0] } } } },
  { $match: { cerradas: { $gte: 20 } } },
  { $lookup: { from: "docentes", localField: "_id", foreignField: "rut", as: "docente" } },
  { $unwind: "$docente" },
  { $project: { _id: 0, docente: "$docente.datos_personales.nombre", cerradas: 1, tasa_aprobacion: { $round: [{ $divide: ["$aprobadas", "$cerradas"] }, 3] } } },
  { $sort: { tasa_aprobacion: -1, cerradas: -1 } }
])

// 4.39 - Integrador: la ficha de un alumno en UNA sola consulta (carrera, facultad, avance y resultados).
//        Es la consulta que alimenta la "Ficha de alumno" del dashboard de Grafana.
db.students.aggregate([
  { $match: { rut: "16483921-4" } },
  { $lookup: { from: "carreras", localField: "datos_academicos.codigo_carrera", foreignField: "codigo_carrera", as: "carrera" } },
  { $unwind: "$carrera" },
  { $lookup: { from: "departamentos", localField: "datos_academicos.codigo_carrera", foreignField: "codigo_departamento", as: "dep" } },
  { $unwind: "$dep" },
  { $lookup: { from: "inscripciones", let: { rut_alumno: "$rut" }, pipeline: [
      { $match: { $expr: { $eq: ["$rut_alumno", "$$rut_alumno"] } } },
      { $group: { _id: null,
          aprobados: { $sum: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } },
          reprobados: { $sum: { $cond: [{ $eq: ["$estado", "Reprobado"] }, 1, 0] } },
          cursando: { $sum: { $cond: [{ $eq: ["$estado", "Cursando"] }, 1, 0] } },
          promedio_cerrados: { $avg: { $cond: [{ $in: ["$estado", ["Aprobado", "Reprobado"]] }, "$promedio", null] } } } },
      { $project: { _id: 0 } }
  ], as: "cursos" } },
  { $unwind: "$cursos" },
  { $project: { _id: 0, rut: 1, alumno: "$datos_personales.nombre", carrera: "$carrera.nombre", facultad: "$dep.facultad", pga: "$datos_academicos.pga",
      creditos_aprobados: "$datos_academicos.creditos_aprobados", creditos_totales: "$carrera.creditos_totales",
      avance: { $round: [{ $divide: ["$datos_academicos.creditos_aprobados", "$carrera.creditos_totales"] }, 3] },
      aprobados: "$cursos.aprobados", reprobados: "$cursos.reprobados", cursando: "$cursos.cursando", promedio_cerrados: { $round: ["$cursos.promedio_cerrados", 2] } } }
])
