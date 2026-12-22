// ============================================================
// NIVEL 5 - ANALITICA AVANZADA
// ============================================================
// Objetivo: pasar de "calcular totales" a analizar: distribuciones, rankings,
// acumulados, comparaciones entre periodos, estadistica y cohortes.
// Conceptos: $facet, $bucket, $bucketAuto, $setWindowFields (ventanas),
//            $rank $denseRank $documentNumber $shift, acumulados y promedios moviles,
//            $median $percentile $stdDevPop, $topN $bottomN, z-score,
//            tablas cruzadas (pivot) con $arrayToObject, cohortes, $unionWith,
//            co-ocurrencia (pares) y reportes de un solo documento
// Colecciones: students, docentes, funcionarios, inscripciones, ofertas, courses, carreras
//
// SOLO LECTURA. No modifica ningun dato.
// Ejecutar: mongosh < "Consultas/05_Analitica.js"
//
// Requiere MongoDB 7.0 o superior ($median, $percentile) y 5.0 ($setWindowFields).
//
// Ideas clave:
//  - $facet ejecuta varios pipelines sobre LOS MISMOS documentos de entrada y devuelve
//    un solo documento con una lista por cada uno. Dentro de un facet no se usan indices.
//  - Una ventana ($setWindowFields) calcula un valor para cada documento mirando a sus
//    vecinos (los de su particion), SIN colapsarlos como hace $group.
//  - Los periodos son anio + semestre; se ordenan con sortBy sobre ambos campos.
//
// Esta pagina cierra la migracion del antiguo Base Datos/Consultas.js: la consulta 7
// ($facet) es la 5.1; la 4 y la 8 ya estaban cubiertas por 3.10 y 3.37.
// ============================================================

use university

// ============================================================
// A. VARIOS REPORTES EN UNA PASADA: $facet
// ============================================================

// 5.1 - Reporte general de alumnos: total, por estado, por beca y por genero en una sola consulta.   [antes: Consultas.js n.7]
db.students.aggregate([
  { $facet: {
      total: [{ $count: "alumnos" }],
      por_estado: [{ $group: { _id: "$datos_academicos.estado", alumnos: { $sum: 1 } } }],
      por_beca: [{ $group: { _id: { $ifNull: ["$datos_academicos.becas", "Sin beca"] }, alumnos: { $sum: 1 } } }, { $sort: { alumnos: -1 } }],
      por_genero: [{ $group: { _id: "$datos_personales.genero", alumnos: { $sum: 1 } } }]
  } }
])

// 5.2 - Busqueda paginada que devuelve la pagina Y el total de coincidencias a la vez
//       (patron tipico de una API: "mostrando 10 de N")
db.students.aggregate([
  { $match: { "datos_academicos.pga": { $gte: 4.5 } } },
  { $facet: {
      pagina: [{ $sort: { "datos_personales.nombre": 1 } }, { $skip: 20 }, { $limit: 10 }, { $project: { _id: 0, alumno: "$datos_personales.nombre", pga: "$datos_academicos.pga" } }],
      total: [{ $count: "coincidencias" }]
  } }
])

// 5.3 - Tablero de indicadores (KPIs) de alumnos en un solo documento
db.students.aggregate([
  { $facet: {
      alumnos: [{ $count: "total" }],
      pga: [{ $group: { _id: null, promedio: { $avg: "$datos_academicos.pga" }, maximo: { $max: "$datos_academicos.pga" }, minimo: { $min: "$datos_academicos.pga" } } }, { $project: { _id: 0, promedio: { $round: ["$promedio", 2] }, maximo: 1, minimo: 1 } }],
      con_beca: [{ $match: { "datos_academicos.becas": { $ne: null } } }, { $count: "total" }],
      cuotas_impagas: [{ $match: { "financiamiento.cuotas_impagas": { $gt: 0 } } }, { $count: "total" }],
      top_carreras: [{ $sortByCount: "$datos_academicos.codigo_carrera" }, { $limit: 3 }]
  } }
])

// 5.4 - Inscripciones: resultado por estado y a la vez un histograma de notas ($bucket DENTRO de un facet)
db.inscripciones.aggregate([
  { $facet: {
      por_estado: [{ $group: { _id: "$estado", inscripciones: { $sum: 1 } } }, { $sort: { inscripciones: -1 } }],
      histograma_notas: [
        { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
        { $bucket: { groupBy: "$promedio", boundaries: [1, 3, 4, 5, 6, 7.1], default: "otro", output: { inscripciones: { $sum: 1 } } } }
      ]
  } }
])

// ============================================================
// B. DISTRIBUCIONES: $bucket y $bucketAuto
// ============================================================

// 5.5 - Distribucion del PGA en tramos definidos por nosotros (_id = limite inferior de cada tramo)
db.students.aggregate([
  { $bucket: { groupBy: "$datos_academicos.pga", boundaries: [3.0, 4.0, 4.5, 5.0, 5.5, 7.1], default: "fuera de rango",
      output: { alumnos: { $sum: 1 }, pga_promedio: { $avg: "$datos_academicos.pga" } } } }
])

// 5.6 - Alumnos segun creditos aprobados (de a 300) y su PGA promedio en cada tramo
db.students.aggregate([
  { $bucket: { groupBy: "$datos_academicos.creditos_aprobados", boundaries: [0, 150, 300, 600, 900, 1200, 2000], default: "otro",
      output: { alumnos: { $sum: 1 }, pga_promedio: { $avg: "$datos_academicos.pga" } } } },
  { $project: { alumnos: 1, pga_promedio: { $round: ["$pga_promedio", 2] } } }
])

// 5.7 - Alumnos por tramo de edad ($dateDiff calcula la edad; $$NOW es la fecha actual)
db.students.aggregate([
  { $addFields: { edad: { $dateDiff: { startDate: "$datos_personales.fecha_nacimiento", endDate: "$$NOW", unit: "year" } } } },
  { $bucket: { groupBy: "$edad", boundaries: [15, 20, 25, 30, 35, 100], default: "otro", output: { alumnos: { $sum: 1 } } } }
])

// 5.8 - $bucketAuto: Mongo elige los limites para que cada grupo tenga igual cantidad (cuartiles del PGA)
db.students.aggregate([
  { $bucketAuto: { groupBy: "$datos_academicos.pga", buckets: 4, output: { alumnos: { $sum: 1 } } } }
])

// 5.9 - Histograma de notas finales de las inscripciones ya cerradas
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  { $bucket: { groupBy: "$promedio", boundaries: [1, 2, 3, 4, 5, 6, 7.1], default: "otro", output: { inscripciones: { $sum: 1 } } } }
])

// ============================================================
// C. VENTANAS: $setWindowFields
// ============================================================
// partitionBy = en que grupo se calcula ("para cada carrera")
// sortBy      = en que orden se miran los documentos del grupo
// output      = campos nuevos; con "window" se indica que vecinos entran al calculo

// 5.10 - Los 3 mejores alumnos de cada carrera ($rank dentro de la particion)
db.students.aggregate([
  { $setWindowFields: { partitionBy: "$datos_academicos.codigo_carrera", sortBy: { "datos_academicos.pga": -1 }, output: { posicion: { $rank: {} } } } },
  { $match: { posicion: { $lte: 3 } } },
  { $project: { _id: 0, carrera: "$datos_academicos.codigo_carrera", alumno: "$datos_personales.nombre", pga: "$datos_academicos.pga", posicion: 1 } },
  { $sort: { carrera: 1, posicion: 1, alumno: 1 } },
  { $limit: 30 }
])

// 5.11 - Tres formas de numerar con empates: $rank (1,1,3), $denseRank (1,1,2) y $documentNumber (1,2,3)
db.students.aggregate([
  { $match: { "datos_academicos.codigo_carrera": "INF" } },
  { $setWindowFields: { sortBy: { "datos_academicos.pga": -1 }, output: { rank: { $rank: {} }, denso: { $denseRank: {} }, fila: { $documentNumber: {} } } } },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", pga: "$datos_academicos.pga", rank: 1, denso: 1, fila: 1 } },
  { $limit: 10 }
])

// 5.12 - Posicion de cada alumno entre todos y a que "top %" pertenece
db.students.aggregate([
  { $setWindowFields: { sortBy: { "datos_academicos.pga": -1 }, output: {
      puesto: { $rank: {} },
      total: { $count: {}, window: { documents: ["unbounded", "unbounded"] } } } } },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", pga: "$datos_academicos.pga", puesto: 1, top_porcentaje: { $round: [{ $multiply: [{ $divide: ["$puesto", "$total"] }, 100] }, 1] } } },
  { $sort: { puesto: 1, alumno: 1 } },
  { $limit: 10 }
])

// 5.13 - Cuanto se aleja cada alumno del PGA promedio de su carrera (sin colapsar los alumnos)
db.students.aggregate([
  { $setWindowFields: { partitionBy: "$datos_academicos.codigo_carrera", output: { pga_carrera: { $avg: "$datos_academicos.pga" } } } },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", carrera: "$datos_academicos.codigo_carrera", pga: "$datos_academicos.pga", pga_carrera: { $round: ["$pga_carrera", 2] }, diferencia: { $round: [{ $subtract: ["$datos_academicos.pga", "$pga_carrera"] }, 2] } } },
  { $sort: { diferencia: -1 } },
  { $limit: 5 }
])

// 5.14 - Ofertas por periodo con el ACUMULADO historico (ventana desde el inicio hasta el documento actual)
db.ofertas.aggregate([
  { $group: { _id: { anio: "$anio", semestre: "$semestre" }, ofertas: { $sum: 1 } } },
  { $setWindowFields: { sortBy: { "_id.anio": 1, "_id.semestre": 1 }, output: { acumulado: { $sum: "$ofertas", window: { documents: ["unbounded", "current"] } } } } },
  { $project: { _id: 0, periodo: { $concat: [{ $toString: "$_id.anio" }, "-", { $toString: "$_id.semestre" }] }, ofertas: 1, acumulado: 1 } }
])

// 5.15 - Variacion de las inscripciones respecto del periodo anterior ($shift mira el documento previo)
db.inscripciones.aggregate([
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $group: { _id: { anio: "$oferta.anio", semestre: "$oferta.semestre" }, inscripciones: { $sum: 1 } } },
  { $setWindowFields: { sortBy: { "_id.anio": 1, "_id.semestre": 1 }, output: { anterior: { $shift: { output: "$inscripciones", by: -1, default: null } } } } },
  { $project: { _id: 0, periodo: { $concat: [{ $toString: "$_id.anio" }, "-", { $toString: "$_id.semestre" }] }, inscripciones: 1, anterior: 1,
      variacion_pct: { $cond: [{ $eq: ["$anterior", null] }, null, { $round: [{ $multiply: [{ $divide: [{ $subtract: ["$inscripciones", "$anterior"] }, "$anterior"] }, 100] }, 1] }] } } }
])

// 5.16 - Tasa de aprobacion por periodo y su promedio movil de los ultimos 3 periodos (ventana [-2, 0])
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $group: { _id: { anio: "$oferta.anio", semestre: "$oferta.semestre" }, tasa: { $avg: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } } } },
  { $setWindowFields: { sortBy: { "_id.anio": 1, "_id.semestre": 1 }, output: { tasa_movil_3: { $avg: "$tasa", window: { documents: [-2, 0] } } } } },
  { $project: { _id: 0, periodo: { $concat: [{ $toString: "$_id.anio" }, "-", { $toString: "$_id.semestre" }] }, tasa: { $round: ["$tasa", 3] }, tasa_movil_3: { $round: ["$tasa_movil_3", 3] } } }
])

// 5.17 - Avance de un alumno en el tiempo: creditos aprobados por periodo y acumulados
db.inscripciones.aggregate([
  { $match: { rut_alumno: "16483921-4", estado: "Aprobado" } },
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $lookup: { from: "courses", localField: "oferta.codigo_curso", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $group: { _id: { anio: "$oferta.anio", semestre: "$oferta.semestre" }, creditos: { $sum: "$curso.creditos" } } },
  { $setWindowFields: { sortBy: { "_id.anio": 1, "_id.semestre": 1 }, output: { creditos_acumulados: { $sum: "$creditos", window: { documents: ["unbounded", "current"] } } } } },
  { $project: { _id: 0, periodo: { $concat: [{ $toString: "$_id.anio" }, "-", { $toString: "$_id.semestre" }] }, creditos: 1, creditos_acumulados: 1 } }
])

// 5.18 - Los 3 cursos con mas inscritos en cada periodo. Segunda forma de hacer "top-N por grupo":
//        $topN dentro de $group (a diferencia de $documentNumber, admite varios criterios de orden: aqui inscritos y, en empate, codigo)
db.inscripciones.aggregate([
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $group: { _id: { anio: "$oferta.anio", semestre: "$oferta.semestre", codigo_curso: "$oferta.codigo_curso" }, inscritos: { $sum: 1 } } },
  { $group: { _id: { anio: "$_id.anio", semestre: "$_id.semestre" },
      top3: { $topN: { n: 3, sortBy: { inscritos: -1, "_id.codigo_curso": 1 }, output: { codigo_curso: "$_id.codigo_curso", inscritos: "$inscritos" } } } } },
  { $sort: { "_id.anio": 1, "_id.semestre": 1 } },
  { $unwind: { path: "$top3", includeArrayIndex: "puesto" } },
  { $lookup: { from: "courses", localField: "top3.codigo_curso", foreignField: "codigo_curso", as: "curso" } },
  { $unwind: "$curso" },
  { $project: { _id: 0, periodo: { $concat: [{ $toString: "$_id.anio" }, "-", { $toString: "$_id.semestre" }] }, puesto: { $add: ["$puesto", 1] }, curso: "$curso.nombre", inscritos: "$top3.inscritos" } },
  { $limit: 15 }
])

// 5.19 - Pareto: que porcentaje acumulado de los alumnos concentran las primeras carreras
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 } } },
  { $setWindowFields: { sortBy: { alumnos: -1, _id: 1 }, output: {
      acumulado: { $sum: "$alumnos", window: { documents: ["unbounded", "current"] } },
      total: { $sum: "$alumnos", window: { documents: ["unbounded", "unbounded"] } } } } },
  { $project: { _id: 1, alumnos: 1, porcentaje_acumulado: { $round: [{ $multiply: [{ $divide: ["$acumulado", "$total"] }, 100] }, 1] } } },
  { $sort: { porcentaje_acumulado: 1 } }
])

// ============================================================
// D. ESTADISTICA Y TOP-N POR GRUPO
// ============================================================

// 5.20 - Mediana y cuartiles del PGA por carrera ($median y $percentile, MongoDB 7+)
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 },
      mediana: { $median: { input: "$datos_academicos.pga", method: "approximate" } },
      cuartiles: { $percentile: { input: "$datos_academicos.pga", p: [0.25, 0.75], method: "approximate" } } } },
  { $sort: { mediana: -1 } },
  { $limit: 5 }
])

// 5.21 - Dispersion del PGA por carrera: desviacion estandar y coeficiente de variacion
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 }, promedio: { $avg: "$datos_academicos.pga" }, desviacion: { $stdDevPop: "$datos_academicos.pga" } } },
  { $project: { alumnos: 1, promedio: { $round: ["$promedio", 2] }, desviacion: { $round: ["$desviacion", 3] }, coef_variacion: { $round: [{ $divide: ["$desviacion", "$promedio"] }, 3] } } },
  { $sort: { desviacion: -1 } },
  { $limit: 5 }
])

// 5.22 - Los 3 mejores y los 3 peores alumnos de cada carrera en un solo $group ($topN y $bottomN)
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera",
      mejores: { $topN: { n: 3, sortBy: { "datos_academicos.pga": -1 }, output: { alumno: "$datos_personales.nombre", pga: "$datos_academicos.pga" } } },
      peores: { $bottomN: { n: 3, sortBy: { "datos_academicos.pga": -1 }, output: { alumno: "$datos_personales.nombre", pga: "$datos_academicos.pga" } } } } },
  { $sort: { _id: 1 } },
  { $limit: 5 }
])

// 5.23 - Valores atipicos: alumnos con PGA a 1.5 desviaciones o mas del promedio de su carrera (z-score)
db.students.aggregate([
  { $setWindowFields: { partitionBy: "$datos_academicos.codigo_carrera", output: { media: { $avg: "$datos_academicos.pga" }, desviacion: { $stdDevPop: "$datos_academicos.pga" } } } },
  { $match: { desviacion: { $gt: 0 } } },
  { $addFields: { z: { $divide: [{ $subtract: ["$datos_academicos.pga", "$media"] }, "$desviacion"] } } },
  { $match: { $expr: { $gte: [{ $abs: "$z" }, 1.5] } } },
  { $project: { _id: 0, alumno: "$datos_personales.nombre", carrera: "$datos_academicos.codigo_carrera", pga: "$datos_academicos.pga", z: { $round: ["$z", 2] } } },
  { $sort: { z: -1 } }
])

// ============================================================
// E. TABLAS CRUZADAS (PIVOT) Y COHORTES
// ============================================================

// 5.24 - Tabla cruzada carrera x genero (columnas fijas con $cond)
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera",
      mujeres: { $sum: { $cond: [{ $eq: ["$datos_personales.genero", "Femenino"] }, 1, 0] } },
      hombres: { $sum: { $cond: [{ $eq: ["$datos_personales.genero", "Masculino"] }, 1, 0] } },
      total: { $sum: 1 } } },
  { $sort: { total: -1 } }
])

// 5.25 - Pivot dinamico: una fila por carrera y UNA COLUMNA POR ANIO DE INGRESO ($arrayToObject crea las columnas)
db.students.aggregate([
  { $group: { _id: { carrera: "$datos_academicos.codigo_carrera", anio: "$datos_academicos.anio_ingreso" }, alumnos: { $sum: 1 } } },
  { $sort: { "_id.anio": 1 } },
  { $group: { _id: "$_id.carrera", columnas: { $push: { k: { $toString: "$_id.anio" }, v: "$alumnos" } } } },
  { $replaceRoot: { newRoot: { $mergeObjects: [{ carrera: "$_id" }, { $arrayToObject: "$columnas" }] } } },
  { $sort: { carrera: 1 } }
])

// 5.26 - Cohortes: tasa de aprobacion segun el anio de ingreso del alumno
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  { $lookup: { from: "students", localField: "rut_alumno", foreignField: "rut", as: "alumno" } },
  { $unwind: "$alumno" },
  { $group: { _id: "$alumno.datos_academicos.anio_ingreso", cerradas: { $sum: 1 }, aprobadas: { $sum: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } } } },
  { $project: { cohorte: "$_id", _id: 0, cerradas: 1, tasa_aprobacion: { $round: [{ $divide: ["$aprobadas", "$cerradas"] }, 3] } } },
  { $sort: { cohorte: 1 } }
])

// 5.27 - Matriz cohorte x periodo: como evoluciona la aprobacion de cada generacion semestre a semestre
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  { $lookup: { from: "students", localField: "rut_alumno", foreignField: "rut", as: "alumno" } },
  { $unwind: "$alumno" },
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $group: { _id: { cohorte: "$alumno.datos_academicos.anio_ingreso", anio: "$oferta.anio", semestre: "$oferta.semestre" }, tasa: { $avg: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } } } },
  { $project: { _id: 0, cohorte: "$_id.cohorte", periodo: { $concat: [{ $toString: "$_id.anio" }, "-", { $toString: "$_id.semestre" }] }, tasa: { $round: ["$tasa", 3] } } },
  { $sort: { cohorte: 1, periodo: 1 } },
  { $limit: 20 }
])

// 5.28 - Alumnos con beca vs sin beca: tasa de aprobacion y promedio de sus notas finales
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  { $lookup: { from: "students", localField: "rut_alumno", foreignField: "rut", as: "alumno" } },
  { $unwind: "$alumno" },
  { $group: { _id: { con_beca: { $ne: ["$alumno.datos_academicos.becas", null] } }, cerradas: { $sum: 1 }, tasa_aprobacion: { $avg: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } }, promedio_notas: { $avg: "$promedio" } } },
  { $project: { _id: 0, con_beca: "$_id.con_beca", cerradas: 1, tasa_aprobacion: { $round: ["$tasa_aprobacion", 3] }, promedio_notas: { $round: ["$promedio_notas", 2] } } }
])

// ============================================================
// F. UNIR COLECCIONES: $unionWith
// ============================================================
// $unionWith apila los documentos de otra coleccion (como UNION ALL en SQL).
// Los documentos deben llevar la misma forma: se normalizan con $project.

// 5.29 - Directorio unificado de toda la comunidad: alumnos + docentes + funcionarios
db.students.aggregate([
  { $project: { _id: 0, tipo: { $literal: "Alumno" }, rut: 1, nombre: "$datos_personales.nombre", correo: "$datos_personales.correo" } },
  { $unionWith: { coll: "docentes", pipeline: [{ $project: { _id: 0, tipo: { $literal: "Docente" }, rut: 1, nombre: "$datos_personales.nombre", correo: "$datos_personales.correo" } }] } },
  { $unionWith: { coll: "funcionarios", pipeline: [{ $project: { _id: 0, tipo: { $literal: "Funcionario" }, rut: 1, nombre: "$datos_personales.nombre", correo: "$datos_personales.correo" } }] } },
  { $sort: { nombre: 1 } },
  { $limit: 20 }
])

// 5.30 - Dominios de correo mas usados en toda la comunidad
db.students.aggregate([
  { $project: { _id: 0, correo: "$datos_personales.correo" } },
  { $unionWith: { coll: "docentes", pipeline: [{ $project: { _id: 0, correo: "$datos_personales.correo" } }] } },
  { $unionWith: { coll: "funcionarios", pipeline: [{ $project: { _id: 0, correo: "$datos_personales.correo" } }] } },
  { $group: { _id: { $arrayElemAt: [{ $split: ["$correo", "@"] }, 1] }, personas: { $sum: 1 } } },
  { $sort: { personas: -1 } },
  { $limit: 5 }
])

// 5.31 - Cumpleaños por mes en toda la comunidad ($month extrae el mes de una fecha)
db.students.aggregate([
  { $project: { _id: 0, fecha: "$datos_personales.fecha_nacimiento" } },
  { $unionWith: { coll: "docentes", pipeline: [{ $project: { _id: 0, fecha: "$datos_personales.fecha_nacimiento" } }] } },
  { $unionWith: { coll: "funcionarios", pipeline: [{ $project: { _id: 0, fecha: "$datos_personales.fecha_nacimiento" } }] } },
  { $group: { _id: { $month: "$fecha" }, personas: { $sum: 1 } } },
  { $sort: { _id: 1 } }
])

// ============================================================
// G. RELACIONES DENTRO DE UN DOCUMENTO: CO-OCURRENCIA
// ============================================================

// 5.32 - Pares de deportes que mas se practican juntos (analisis de "canasta": dos $unwind del mismo array)
db.students.aggregate([
  { $match: { "datos_extracurriculares.deportes.1": { $exists: true } } },
  { $project: { a: "$datos_extracurriculares.deportes.nombre", b: "$datos_extracurriculares.deportes.nombre" } },
  { $unwind: "$a" },
  { $unwind: "$b" },
  { $match: { $expr: { $lt: ["$a", "$b"] } } },
  { $group: { _id: { deporte_1: "$a", deporte_2: "$b" }, alumnos: { $sum: 1 } } },
  { $sort: { alumnos: -1, "_id.deporte_1": 1, "_id.deporte_2": 1 } },
  { $limit: 10 }
])

// 5.33 - El deporte mas practicado dentro de cada fraternidad (agrupar dos veces: primero par, luego fraternidad)
db.students.aggregate([
  { $match: { "datos_extracurriculares.fraternidad": { $ne: null } } },
  { $unwind: "$datos_extracurriculares.deportes" },
  { $group: { _id: { fraternidad: "$datos_extracurriculares.fraternidad", deporte: "$datos_extracurriculares.deportes.nombre" }, practicantes: { $sum: 1 } } },
  { $sort: { practicantes: -1, "_id.deporte": 1 } },
  { $group: { _id: "$_id.fraternidad", deporte_mas_practicado: { $first: "$_id.deporte" }, practicantes: { $first: "$practicantes" } } },
  { $sort: { _id: 1 } },
  { $limit: 10 }
])

// ============================================================
// H. REPORTES COMPLETOS EN UN SOLO DOCUMENTO
// ============================================================

// 5.34 - Panel academico: resumen, resultados por modalidad, por periodo y cursos mas inscritos.
//        Se une primero con ofertas y despues un $facet reparte los mismos documentos en 4 reportes.
db.inscripciones.aggregate([
  { $lookup: { from: "ofertas", localField: "id_oferta", foreignField: "id_oferta", as: "oferta" } },
  { $unwind: "$oferta" },
  { $facet: {
      resumen: [{ $group: { _id: null, inscripciones: { $sum: 1 },
          aprobadas: { $sum: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } },
          reprobadas: { $sum: { $cond: [{ $eq: ["$estado", "Reprobado"] }, 1, 0] } },
          cursando: { $sum: { $cond: [{ $eq: ["$estado", "Cursando"] }, 1, 0] } } } }, { $project: { _id: 0 } }],
      por_modalidad: [{ $match: { estado: { $in: ["Aprobado", "Reprobado"] } } }, { $group: { _id: "$oferta.modalidad", tasa_aprobacion: { $avg: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } } } }, { $project: { tasa_aprobacion: { $round: ["$tasa_aprobacion", 3] } } }, { $sort: { tasa_aprobacion: -1 } }],
      por_periodo: [{ $group: { _id: { anio: "$oferta.anio", semestre: "$oferta.semestre" }, inscripciones: { $sum: 1 } } }, { $sort: { "_id.anio": 1, "_id.semestre": 1 } }],
      cursos_mas_inscritos: [{ $group: { _id: "$oferta.codigo_curso", inscripciones: { $sum: 1 } } }, { $sort: { inscripciones: -1, _id: 1 } }, { $limit: 5 }]
  } }
])

// 5.35 - Tablero comparativo de carreras: tamano, PGA promedio y la posicion de cada carrera en ambos rankings
//        (dos $setWindowFields seguidos, cada uno con su sortBy; los empates comparten posicion)
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 }, pga_promedio: { $avg: "$datos_academicos.pga" } } },
  { $setWindowFields: { sortBy: { alumnos: -1 }, output: { ranking_tamano: { $rank: {} } } } },
  { $setWindowFields: { sortBy: { pga_promedio: -1 }, output: { ranking_pga: { $rank: {} } } } },
  { $lookup: { from: "carreras", localField: "_id", foreignField: "codigo_carrera", as: "carrera" } },
  { $unwind: "$carrera" },
  { $project: { _id: 0, carrera: "$carrera.nombre", alumnos: 1, pga_promedio: { $round: ["$pga_promedio", 2] }, ranking_tamano: 1, ranking_pga: 1 } },
  { $sort: { ranking_tamano: 1, carrera: 1 } }
])
