// ============================================================
// NIVEL 3 - AGREGACION BASICA
// ============================================================
// Objetivo: pasar de "buscar documentos" a "calcular resumenes" con pipelines.
// Un pipeline es una lista de etapas; cada etapa recibe el resultado de la anterior.
// Conceptos: $match, $group (con $sum $avg $min $max $push $addToSet $first),
//            $sort, $skip, $limit, $project, $addFields, $unwind, $count,
//            $sortByCount, $sample, y operadores de expresion
//            ($cond $switch $ifNull $concat $round $size $dateDiff $year)
// Colecciones: students, docentes, courses, carreras, ofertas, inscripciones,
//              funcionarios
//
// SOLO LECTURA. No modifica ningun dato.
// Ejecutar: mongosh < "Consultas/03_Agregacion_Basica.js"
//
// Regla de oro: poner $match lo antes posible (reduce los documentos que
// recorren el resto de las etapas y permite usar indices).
// Aun no se usan joins: eso es el Nivel 4 ($lookup).
// ============================================================

use university

// ============================================================
// A. CONTAR Y AGRUPAR
// ============================================================

// 3.1 - Cuantos alumnos hay (etapa $count)
db.students.aggregate([{ $count: "total_alumnos" }])

// 3.2 - Alumnos por estado ($group con $sum: 1 cuenta documentos)
db.students.aggregate([
  { $group: { _id: "$datos_academicos.estado", alumnos: { $sum: 1 } } }
])

// 3.3 - Alumnos por carrera, de mas a menos
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 } } },
  { $sort: { alumnos: -1 } }
])

// 3.4 - Alumnos por genero
db.students.aggregate([
  { $group: { _id: "$datos_personales.genero", alumnos: { $sum: 1 } } }
])

// 3.5 - Alumnos por anio de ingreso, en orden cronologico
db.students.aggregate([
  { $group: { _id: "$datos_academicos.anio_ingreso", alumnos: { $sum: 1 } } },
  { $sort: { _id: 1 } }
])

// 3.6 - Alumnos por tipo de beca ($ifNull reemplaza el null por un texto)
db.students.aggregate([
  { $group: { _id: { $ifNull: ["$datos_academicos.becas", "Sin beca"] }, alumnos: { $sum: 1 } } },
  { $sort: { alumnos: -1 } }
])

// ============================================================
// B. ACUMULADORES: $sum $avg $min $max $push $addToSet $first
// ============================================================

// 3.7 - Estadisticas globales del PGA (_id: null agrupa TODOS los documentos en uno)
db.students.aggregate([
  { $group: { _id: null, alumnos: { $sum: 1 }, pga_promedio: { $avg: "$datos_academicos.pga" }, pga_minimo: { $min: "$datos_academicos.pga" }, pga_maximo: { $max: "$datos_academicos.pga" } } },
  { $project: { _id: 0, alumnos: 1, pga_promedio: { $round: ["$pga_promedio", 2] }, pga_minimo: 1, pga_maximo: 1 } }
])

// 3.8 - PGA promedio, minimo y maximo por carrera
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 }, pga_promedio: { $avg: "$datos_academicos.pga" }, pga_minimo: { $min: "$datos_academicos.pga" }, pga_maximo: { $max: "$datos_academicos.pga" } } },
  { $project: { alumnos: 1, pga_promedio: { $round: ["$pga_promedio", 2] }, pga_minimo: 1, pga_maximo: 1 } },
  { $sort: { pga_promedio: -1 } }
])

// 3.9 - Creditos aprobados: total y promedio por anio de ingreso
db.students.aggregate([
  { $group: { _id: "$datos_academicos.anio_ingreso", creditos_totales: { $sum: "$datos_academicos.creditos_aprobados" }, creditos_promedio: { $avg: "$datos_academicos.creditos_aprobados" } } },
  { $project: { creditos_totales: 1, creditos_promedio: { $round: ["$creditos_promedio", 0] } } },
  { $sort: { _id: 1 } }
])

// 3.10 - Miembros de cada fraternidad ($push arma una lista con todos los valores)
db.students.aggregate([
  { $match: { "datos_extracurriculares.fraternidad": { $ne: null } } },
  { $group: { _id: "$datos_extracurriculares.fraternidad", miembros: { $sum: 1 }, nombres: { $push: "$datos_personales.nombre" } } },
  { $sort: { miembros: -1 } }
])

// 3.11 - Categorias distintas que hay en cada departamento docente ($addToSet = lista sin repetidos)
db.docentes.aggregate([
  { $group: { _id: "$datos_academicos.departamento", docentes: { $sum: 1 }, categorias: { $addToSet: "$datos_academicos.categoria" } } },
  { $sort: { docentes: -1 } }
])

// 3.12 - El mejor alumno de cada carrera ($sort previo + $first toma el primero de cada grupo)
db.students.aggregate([
  { $sort: { "datos_academicos.pga": -1 } },
  { $group: { _id: "$datos_academicos.codigo_carrera", mejor_alumno: { $first: "$datos_personales.nombre" }, pga: { $first: "$datos_academicos.pga" } } },
  { $sort: { _id: 1 } }
])

// ============================================================
// C. FILTRAR ANTES DE AGRUPAR ($match + $group)
// ============================================================

// 3.13 - PGA promedio de las alumnas por carrera
db.students.aggregate([
  { $match: { "datos_personales.genero": "Femenino" } },
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnas: { $sum: 1 }, pga_promedio: { $avg: "$datos_academicos.pga" } } },
  { $project: { alumnas: 1, pga_promedio: { $round: ["$pga_promedio", 2] } } },
  { $sort: { pga_promedio: -1 } }
])

// 3.14 - Con beca vs sin beca: cantidad y PGA promedio (el _id puede ser una expresion)
db.students.aggregate([
  { $group: { _id: { tiene_beca: { $ne: ["$datos_academicos.becas", null] } }, alumnos: { $sum: 1 }, pga_promedio: { $avg: "$datos_academicos.pga" } } },
  { $project: { _id: 0, tiene_beca: "$_id.tiene_beca", alumnos: 1, pga_promedio: { $round: ["$pga_promedio", 2] } } }
])

// 3.15 - Alumnos con PGA de 5 o mas, por carrera
db.students.aggregate([
  { $match: { "datos_academicos.pga": { $gte: 5 } } },
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos_destacados: { $sum: 1 } } },
  { $sort: { alumnos_destacados: -1 } }
])

// ============================================================
// D. ORDENAR Y PAGINAR RESULTADOS ($sort $skip $limit)
// ============================================================

// 3.16 - Las 5 carreras con mas alumnos
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 } } },
  { $sort: { alumnos: -1 } },
  { $limit: 5 }
])

// 3.17 - Las carreras en los puestos 6 a 10 del mismo ranking ($skip salta los primeros)
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", alumnos: { $sum: 1 } } },
  { $sort: { alumnos: -1, _id: 1 } },
  { $skip: 5 },
  { $limit: 5 }
])

// 3.18 - La carrera con mejor PGA promedio
db.students.aggregate([
  { $group: { _id: "$datos_academicos.codigo_carrera", pga_promedio: { $avg: "$datos_academicos.pga" } } },
  { $sort: { pga_promedio: -1 } },
  { $limit: 1 },
  { $project: { pga_promedio: { $round: ["$pga_promedio", 2] } } }
])

// ============================================================
// E. $project Y $addFields: ELEGIR Y CALCULAR CAMPOS
// ============================================================

// 3.19 - $project para renombrar y aplanar: nombre, rut y carrera en un documento simple
db.students.aggregate([
  { $project: { _id: 0, rut: 1, nombre: "$datos_personales.nombre", carrera: "$datos_academicos.codigo_carrera" } },
  { $limit: 10 }
])

// 3.20 - Edad de cada alumno ($addFields agrega campos sin quitar los demas; $dateDiff mide fechas)
db.students.aggregate([
  { $addFields: { edad: { $dateDiff: { startDate: "$datos_personales.fecha_nacimiento", endDate: "$$NOW", unit: "year" } } } },
  { $project: { _id: 0, nombre: "$datos_personales.nombre", edad: 1 } },
  { $limit: 10 }
])

// 3.21 - Clasificar el rendimiento con $switch y contar cuantos alumnos hay en cada nivel
db.students.aggregate([
  { $addFields: { rendimiento: { $switch: { branches: [
      { case: { $gte: ["$datos_academicos.pga", 5.0] }, then: "Alto" },
      { case: { $gte: ["$datos_academicos.pga", 4.5] }, then: "Medio" }
    ], default: "Bajo" } } } },
  { $group: { _id: "$rendimiento", alumnos: { $sum: 1 } } },
  { $sort: { alumnos: -1 } }
])

// 3.22 - Etiqueta de texto con $concat y $toUpper: "BOB ESPONJA (16483921-4)"
db.students.aggregate([
  { $project: { _id: 0, etiqueta: { $concat: [{ $toUpper: "$datos_personales.nombre" }, " (", "$rut", ")"] } } },
  { $limit: 10 }
])

// 3.23 - Cobertura de beca como texto porcentual ($multiply, $round, $toString, $concat)
db.students.aggregate([
  { $match: { "financiamiento.porcentaje_beca": { $gt: 0 } } },
  { $project: { _id: 0, nombre: "$datos_personales.nombre", beca: "$datos_academicos.becas", cobertura: { $concat: [{ $toString: { $round: [{ $multiply: ["$financiamiento.porcentaje_beca", 100] }, 0] } }, "%"] } } },
  { $limit: 10 }
])

// 3.24 - Mostrar "Sin fraternidad" cuando el dato es null ($ifNull)
db.students.aggregate([
  { $project: { _id: 0, nombre: "$datos_personales.nombre", fraternidad: { $ifNull: ["$datos_extracurriculares.fraternidad", "Sin fraternidad"] } } },
  { $limit: 10 }
])

// 3.25 - Los 5 docentes con mas cargos ($size cuenta los elementos de un array)
db.docentes.aggregate([
  { $project: { _id: 0, nombre: "$datos_personales.nombre", cantidad_cargos: { $size: "$datos_academicos.cargo" } } },
  { $sort: { cantidad_cargos: -1 } },
  { $limit: 5 }
])

// 3.26 - Alumnos por anio de nacimiento ($year extrae el anio de una fecha)
db.students.aggregate([
  { $group: { _id: { $year: "$datos_personales.fecha_nacimiento" }, alumnos: { $sum: 1 } } },
  { $sort: { _id: 1 } }
])

// ============================================================
// F. ARRAYS: $unwind
// ============================================================
// $unwind convierte cada elemento de un array en un documento propio.
// Un alumno con 3 deportes se transforma en 3 documentos.

// 3.27 - Deportes mas populares
db.students.aggregate([
  { $unwind: "$datos_extracurriculares.deportes" },
  { $group: { _id: "$datos_extracurriculares.deportes.nombre", practicantes: { $sum: 1 } } },
  { $sort: { practicantes: -1 } },
  { $limit: 10 }
])

// 3.28 - Cuantos docentes tiene cada cargo
db.docentes.aggregate([
  { $unwind: "$datos_academicos.cargo" },
  { $group: { _id: "$datos_academicos.cargo", docentes: { $sum: 1 } } },
  { $sort: { docentes: -1 } }
])

// 3.29 - Areas de especializacion mas comunes entre los docentes
db.docentes.aggregate([
  { $unwind: "$datos_academicos.areas_de_especializacion" },
  { $group: { _id: "$datos_academicos.areas_de_especializacion", docentes: { $sum: 1 } } },
  { $sort: { docentes: -1 } },
  { $limit: 10 }
])

// 3.30 - Los alumnos que practican mas deportes (cuenta del array con $size, sin $unwind)
db.students.aggregate([
  { $project: { _id: 0, nombre: "$datos_personales.nombre", deportes: { $size: { $ifNull: ["$datos_extracurriculares.deportes", []] } } } },
  { $sort: { deportes: -1, nombre: 1 } },
  { $limit: 5 }
])

// 3.31 - Deportistas por periodo: dos $unwind seguidos (deporte -> periodo)
db.students.aggregate([
  { $unwind: "$datos_extracurriculares.deportes" },
  { $unwind: "$datos_extracurriculares.deportes.periodos" },
  { $group: { _id: "$datos_extracurriculares.deportes.periodos", registros: { $sum: 1 } } },
  { $sort: { _id: 1 } }
])

// ============================================================
// G. OTRAS COLECCIONES
// ============================================================

// 3.32 - Departamentos con mas cursos en el catalogo
db.courses.aggregate([
  { $group: { _id: "$departamento", cursos: { $sum: 1 } } },
  { $sort: { cursos: -1 } },
  { $limit: 10 }
])

// 3.33 - Ofertas por periodo (_id compuesto: anio y semestre)
db.ofertas.aggregate([
  { $group: { _id: { anio: "$anio", semestre: "$semestre" }, ofertas: { $sum: 1 } } },
  { $sort: { "_id.anio": 1, "_id.semestre": 1 } }
])

// 3.34 - Ofertas por modalidad
db.ofertas.aggregate([
  { $group: { _id: "$modalidad", ofertas: { $sum: 1 } } },
  { $sort: { ofertas: -1 } }
])

// 3.35 - Inscripciones por estado, con su promedio de notas
db.inscripciones.aggregate([
  { $group: { _id: "$estado", inscripciones: { $sum: 1 }, promedio: { $avg: "$promedio" } } },
  { $project: { inscripciones: 1, promedio: { $round: ["$promedio", 2] } } }
])

// 3.36 - Tasa de aprobacion global entre las inscripciones ya cerradas
db.inscripciones.aggregate([
  { $match: { estado: { $in: ["Aprobado", "Reprobado"] } } },
  { $group: { _id: null, cerradas: { $sum: 1 }, aprobadas: { $sum: { $cond: [{ $eq: ["$estado", "Aprobado"] }, 1, 0] } } } },
  { $project: { _id: 0, cerradas: 1, aprobadas: 1, tasa_aprobacion: { $round: [{ $divide: ["$aprobadas", "$cerradas"] }, 3] } } }
])

// 3.37 - Funcionarios: dotacion y sueldo promedio por facultad
db.funcionarios.aggregate([
  { $group: { _id: "$datos_laborales.facultad", funcionarios: { $sum: 1 }, sueldo_promedio: { $avg: "$datos_laborales.sueldo" }, masa_salarial: { $sum: "$datos_laborales.sueldo" } } },
  { $sort: { masa_salarial: -1 } }
])

// 3.38 - Cuantos cursos tiene la malla de cada carrera ($reduce recorre el array de semestres)
db.carreras.aggregate([
  { $project: { _id: 0, codigo_carrera: 1, nombre: 1, cursos_en_malla: { $reduce: { input: "$malla", initialValue: 0, in: { $add: ["$$value", { $size: "$$this.cursos" }] } } } } },
  { $sort: { cursos_en_malla: -1 } }
])

// ============================================================
// H. ATAJOS UTILES
// ============================================================

// 3.39 - $sortByCount: el atajo de "$group + $sum + $sort" (alumnos por carrera)
db.students.aggregate([{ $sortByCount: "$datos_academicos.codigo_carrera" }])

// 3.40 - $sample: tres alumnos elegidos al azar (el resultado cambia en cada ejecucion)
db.students.aggregate([{ $sample: { size: 3 } }, { $project: { _id: 0, "datos_personales.nombre": 1 } }])

// 3.41 - $match + $count: cuantos alumnos tienen PGA sobre 5 (sin traer los documentos)
db.students.aggregate([{ $match: { "datos_academicos.pga": { $gt: 5 } } }, { $count: "alumnos_con_pga_sobre_5" }])

// ============================================================
// I. EJERCICIO INTEGRADOR: EL ORDEN DE LAS ETAPAS IMPORTA
// ============================================================

// 3.42 - Ranking de carreras con mas de 10 alumnos: PGA promedio y porcentaje de alumnos con beca.
//        $group calcula -> $match filtra los grupos (como HAVING en SQL) -> $project da formato -> $sort ordena
db.students.aggregate([
  { $group: {
      _id: "$datos_academicos.codigo_carrera",
      alumnos: { $sum: 1 },
      pga_promedio: { $avg: "$datos_academicos.pga" },
      con_beca: { $sum: { $cond: [{ $ne: ["$datos_academicos.becas", null] }, 1, 0] } }
  } },
  { $match: { alumnos: { $gt: 10 } } },
  { $project: {
      alumnos: 1,
      pga_promedio: { $round: ["$pga_promedio", 2] },
      porcentaje_con_beca: { $round: [{ $multiply: [{ $divide: ["$con_beca", "$alumnos"] }, 100] }, 1] }
  } },
  { $sort: { pga_promedio: -1 } }
])
