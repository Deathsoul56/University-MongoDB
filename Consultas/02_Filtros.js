// ============================================================
// NIVEL 2 - FILTROS Y OPERADORES
// ============================================================
// Objetivo: encontrar solo los documentos que cumplen una condicion.
// Conceptos: igualdad, comparacion ($gt $gte $lt $lte $ne $in $nin),
//            logicos ($and $or $nor $not), existencia y nulos ($exists $type),
//            campos anidados (notacion con punto), arrays ($all $size $elemMatch),
//            texto ($regex), fechas (ISODate), $expr, paginacion (skip/limit)
// Colecciones: students, docentes, courses, carreras, ofertas, inscripciones,
//              funcionarios
//
// SOLO LECTURA. No modifica ningun dato.
// Ejecutar: mongosh < "Consultas/02_Filtros.js"
//
// Convencion del proyecto: un dato faltante se guarda como null (el campo siempre
// existe), por eso "sin beca" se consulta con { "datos_academicos.becas": null }.
// ============================================================

use university

// ============================================================
// A. IGUALDAD
// ============================================================

// 2.1 - Alumnas (genero Femenino)
db.students.find({ "datos_personales.genero": "Femenino" }, { _id: 0, "datos_personales.nombre": 1 })

// 2.2 - Alumnos de Ingenieria Civil Informatica (codigo INF)
db.students.find({ "datos_academicos.codigo_carrera": "INF" }, { _id: 0, "datos_personales.nombre": 1 })

// 2.3 - Cuantos alumnos ingresaron el 2021
db.students.countDocuments({ "datos_academicos.anio_ingreso": 2021 })

// 2.4 - Ofertas del primer semestre de 2022 (varias condiciones = AND implicito)
db.ofertas.find({ anio: 2022, semestre: 1 }, { _id: 0, id_oferta: 1, modalidad: 1 }).limit(10)

// 2.5 - Cursos del departamento de Matematicas
db.courses.find({ departamento: "MAT" }, { _id: 0, codigo_curso: 1, nombre: 1 })

// ============================================================
// B. COMPARACION: $gt $gte $lt $lte $ne $in $nin
// ============================================================

// 2.6 - Alumnos con PGA de 5.0 o mas ($gte = mayor o igual)
db.students.find({ "datos_academicos.pga": { $gte: 5.0 } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.pga": 1 })

// 2.7 - Alumnos con PGA entre 4.0 y 4.5 (rango: $gte y $lt sobre el mismo campo)
db.students.find({ "datos_academicos.pga": { $gte: 4.0, $lt: 4.5 } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.pga": 1 })

// 2.8 - Alumnos con menos de 200 creditos aprobados
db.students.find({ "datos_academicos.creditos_aprobados": { $lt: 200 } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.creditos_aprobados": 1 })

// 2.9 - Alumnos que NO estan en estado "Alumno Activo" ($ne = distinto de)
db.students.find({ "datos_academicos.estado": { $ne: "Alumno Activo" } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.estado": 1 })

// 2.10 - Alumnos de tres carreras de ingenieria ($in = esta en la lista)
db.students.find({ "datos_academicos.codigo_carrera": { $in: ["INF", "IEL", "ICV"] } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.codigo_carrera": 1 })

// 2.11 - Alumnos que NO son de esas tres carreras ($nin = no esta en la lista)
db.students.countDocuments({ "datos_academicos.codigo_carrera": { $nin: ["INF", "IEL", "ICV"] } })

// 2.12 - Docentes contratados antes del 2000
db.docentes.find({ "datos_academicos.anio_contratacion": { $lt: 2000 } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.anio_contratacion": 1 })

// 2.13 - Carreras con mas de 1800 creditos totales
db.carreras.find({ creditos_totales: { $gt: 1800 } }, { _id: 0, nombre: 1, creditos_totales: 1 })

// ============================================================
// C. OPERADORES LOGICOS: $and $or $nor $not
// ============================================================

// 2.14 - Alumnas de Informatica con PGA sobre 4.5 ($and explicito)
db.students.find({ $and: [{ "datos_personales.genero": "Femenino" }, { "datos_academicos.codigo_carrera": "INF" }, { "datos_academicos.pga": { $gt: 4.5 } }] }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.pga": 1 })

// 2.15 - Alumnos de Informatica O con PGA de 5.2 o mas ($or)
db.students.find({ $or: [{ "datos_academicos.codigo_carrera": "INF" }, { "datos_academicos.pga": { $gte: 5.2 } }] }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.codigo_carrera": 1, "datos_academicos.pga": 1 })

// 2.16 - Alumnos que no son de Informatica ni tienen PGA sobre 5 ($nor = ninguna se cumple)
db.students.countDocuments({ $nor: [{ "datos_academicos.codigo_carrera": "INF" }, { "datos_academicos.pga": { $gt: 5 } }] })

// 2.17 - PGA que NO es menor a 4.0 ($not niega un operador)
db.students.countDocuments({ "datos_academicos.pga": { $not: { $lt: 4.0 } } })

// 2.18 - Combinar: (Informatica O Electronica) Y con beca ($or dentro de un $and implicito)
db.students.find({ $or: [{ "datos_academicos.codigo_carrera": "INF" }, { "datos_academicos.codigo_carrera": "IEL" }], "datos_academicos.becas": { $ne: null } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.becas": 1 })

// ============================================================
// D. EXISTENCIA Y NULOS
// ============================================================

// 2.19 - Alumnos SIN beca (el dato faltante es null)
db.students.countDocuments({ "datos_academicos.becas": null })

// 2.20 - Alumnos CON beca
db.students.find({ "datos_academicos.becas": { $ne: null } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.becas": 1 })

// 2.21 - Alumnos que cambiaron de carrera
db.students.find({ "datos_academicos.cambios_carrera": { $ne: null } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.cambios_carrera": 1 })

// 2.22 - Alumnos que vienen de otra universidad
db.students.find({ "datos_academicos.cambios_universidad": { $ne: null } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.cambios_universidad": 1 })

// 2.23 - Alumnos que no pertenecen a ninguna fraternidad (null tambien encuentra campos ausentes)
db.students.countDocuments({ "datos_extracurriculares.fraternidad": null })

// 2.24 - $exists: documentos que TIENEN el campo "premios" (solo algunos docentes lo traen)
db.docentes.find({ premios: { $exists: true } }, { _id: 0, "datos_personales.nombre": 1, premios: 1 })

// 2.25 - $type: alumnos cuyo PGA es de tipo numerico decimal (double)
db.students.countDocuments({ "datos_academicos.pga": { $type: "double" } })

// ============================================================
// E. DOCUMENTOS ANIDADOS (notacion con punto)
// ============================================================

// 2.26 - Alumnos con 80% o mas de beca (financiamiento es un subdocumento)
db.students.find({ "financiamiento.porcentaje_beca": { $gte: 0.8 } }, { _id: 0, "datos_personales.nombre": 1, "financiamiento.porcentaje_beca": 1 })

// 2.27 - Alumnos con cuotas impagas
db.students.find({ "financiamiento.cuotas_impagas": { $gt: 0 } }, { _id: 0, "datos_personales.nombre": 1, "financiamiento.cuotas_impagas": 1 })

// 2.28 - Alumnos que pagan todo directamente (sin beca)
db.students.countDocuments({ "financiamiento.porcentaje_pago_directo": 1 })

// 2.29 - Alumnos que pertenecen a una fraternidad concreta
db.students.find({ "datos_extracurriculares.fraternidad": "Los Texanos" }, { _id: 0, "datos_personales.nombre": 1 })

// 2.30 - Funcionarios con jornada completa y sueldo sobre 900.000
db.funcionarios.find({ "datos_laborales.jornada": "Tiempo completo", "datos_laborales.sueldo": { $gt: 900000 } }, { _id: 0, "datos_personales.nombre": 1, "datos_laborales.cargo": 1, "datos_laborales.sueldo": 1 })

// ============================================================
// F. ARRAYS: $all $size $elemMatch
// ============================================================

// 2.31 - Docentes que tienen el cargo "Rector" (un valor dentro de un array)
db.docentes.find({ "datos_academicos.cargo": "Rector" }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.cargo": 1 })

// 2.32 - Docentes especializados en Fisica Y Matematicas a la vez ($all)
db.docentes.find({ "datos_academicos.areas_de_especializacion": { $all: ["Física", "Matemáticas"] } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.areas_de_especializacion": 1 })

// 2.33 - Docentes con exactamente tres cargos ($size)
db.docentes.find({ "datos_academicos.cargo": { $size: 3 } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.cargo": 1 })

// 2.34 - Alumnos que practican karate (array de subdocumentos: se consulta con punto)
db.students.find({ "datos_extracurriculares.deportes.nombre": "karate" }, { _id: 0, "datos_personales.nombre": 1 })

// 2.35 - Alumnos que jugaron golf en el periodo 2022-1: DOS condiciones sobre el MISMO elemento ($elemMatch)
db.students.find({ "datos_extracurriculares.deportes": { $elemMatch: { nombre: "golf", periodos: "2022-1" } } }, { _id: 0, "datos_personales.nombre": 1 })

// 2.36 - Docentes con publicaciones de tipo "Libro" anteriores a 1800
db.docentes.find({ publicaciones: { $elemMatch: { tipo_publicacion: "Libro", anio: { $lt: 1800 } } } }, { _id: 0, "datos_personales.nombre": 1 })

// 2.37 - Alumnos con asignaturas convalidadas
db.students.find({ "datos_academicos.asignaturas_convalidadas": { $ne: null } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.asignaturas_convalidadas": 1 })

// 2.38 - Carreras que tienen la Practica Profesional (CIC102) en el semestre 9 de su malla
db.carreras.find({ malla: { $elemMatch: { semestre: 9, cursos: "CIC102" } } }, { _id: 0, codigo_carrera: 1, nombre: 1 })

// 2.39 - Ofertas dictadas por un docente (rut_docentes es un array: basta nombrar el valor)
db.ofertas.find({ rut_docentes: "9157739-9" }, { _id: 0, id_oferta: 1, modalidad: 1 }).limit(10)

// ============================================================
// G. TEXTO: $regex
// ============================================================

// 2.40 - Alumnos cuyo nombre empieza con "A"
db.students.find({ "datos_personales.nombre": { $regex: /^A/ } }, { _id: 0, "datos_personales.nombre": 1 })

// 2.41 - Alumnos cuyo nombre contiene "esponja" sin importar mayusculas (opcion i)
db.students.find({ "datos_personales.nombre": { $regex: /esponja/i } }, { _id: 0, "datos_personales.nombre": 1 })

// 2.42 - Alumnos con correo gmail (termina en gmail.com)
db.students.countDocuments({ "datos_personales.correo": { $regex: /gmail\.com$/ } })

// 2.43 - Cursos cuyo nombre contiene "Calculo" (con tilde)
db.courses.find({ nombre: { $regex: /cálculo/i } }, { _id: 0, codigo_curso: 1, nombre: 1 })

// 2.44 - Laboratorios del plan comun: codigo que empieza con CBC y nombre que contiene "laboratorio"
db.courses.find({ codigo_curso: { $regex: /^CBC/ }, nombre: { $regex: /laboratorio/i } }, { _id: 0, codigo_curso: 1, nombre: 1 })

// ============================================================
// H. FECHAS
// ============================================================

// 2.45 - Alumnos nacidos antes de 1996
db.students.find({ "datos_personales.fecha_nacimiento": { $lt: ISODate("1996-01-01") } }, { _id: 0, "datos_personales.nombre": 1, "datos_personales.fecha_nacimiento": 1 })

// 2.46 - Alumnos nacidos durante 2001 (rango de fechas: >= inicio y < inicio del anio siguiente)
db.students.find({ "datos_personales.fecha_nacimiento": { $gte: ISODate("2001-01-01"), $lt: ISODate("2002-01-01") } }, { _id: 0, "datos_personales.nombre": 1, "datos_personales.fecha_nacimiento": 1 })

// 2.47 - Docentes nacidos antes de 1700 (fechas historicas tambien funcionan)
db.docentes.find({ "datos_personales.fecha_nacimiento": { $lt: ISODate("1700-01-01") } }, { _id: 0, "datos_personales.nombre": 1, "datos_personales.fecha_nacimiento": 1 })

// ============================================================
// I. COMPARAR DOS CAMPOS DEL MISMO DOCUMENTO: $expr
// ============================================================

// 2.48 - Alumnos que pagan directo mas de lo que cubre su beca
db.students.find({ $expr: { $gt: ["$financiamiento.porcentaje_pago_directo", "$financiamiento.porcentaje_beca"] } }, { _id: 0, "datos_personales.nombre": 1, financiamiento: 1 }).limit(10)

// 2.49 - Alumnos cuyo anio de ingreso es igual a 2020 y tienen mas de 600 creditos (AND con $expr)
db.students.find({ $expr: { $and: [{ $eq: ["$datos_academicos.anio_ingreso", 2020] }, { $gt: ["$datos_academicos.creditos_aprobados", 600] }] } }, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.creditos_aprobados": 1 })

// ============================================================
// J. FILTROS SOBRE OFERTAS E INSCRIPCIONES
// ============================================================

// 2.50 - Ofertas virtuales del 2023
db.ofertas.find({ anio: 2023, modalidad: "Virtual" }, { _id: 0, id_oferta: 1, modalidad: 1 }).limit(10)

// 2.51 - Inscripciones reprobadas
db.inscripciones.find({ estado: "Reprobado" }, { _id: 0, rut_alumno: 1, id_oferta: 1, promedio: 1 }).limit(10)

// 2.52 - Inscripciones en curso con promedio parcial bajo 4.0 (alumnos en riesgo)
db.inscripciones.find({ estado: "Cursando", promedio: { $lt: 4.0 } }, { _id: 0, rut_alumno: 1, id_oferta: 1, promedio: 1 })

// 2.53 - Inscripciones de un alumno (por RUT)
db.inscripciones.find({ rut_alumno: "16483921-4" }, { _id: 0, id_oferta: 1, promedio: 1, estado: 1 })

// 2.54 - Inscripciones donde alguna nota individual es un 7.0 ($elemMatch sobre las notas)
db.inscripciones.find({ notas: { $elemMatch: { nota: 7.0 } } }, { _id: 0, rut_alumno: 1, id_oferta: 1, promedio: 1 }).limit(10)

// ============================================================
// K. PAGINACION Y CONTEO CON FILTRO
// ============================================================

// 2.55 - Pagina 1 de alumnos activos: 10 por pagina, ordenados por nombre
db.students.find({ "datos_academicos.estado": "Alumno Activo" }, { _id: 0, "datos_personales.nombre": 1 }).sort({ "datos_personales.nombre": 1 }).skip(0).limit(10)

// 2.56 - Pagina 3 de la misma lista (skip = (pagina - 1) * tamano_de_pagina)
db.students.find({ "datos_academicos.estado": "Alumno Activo" }, { _id: 0, "datos_personales.nombre": 1 }).sort({ "datos_personales.nombre": 1 }).skip(20).limit(10)

// 2.57 - Cuantos alumnos cumplen un filtro compuesto (sin traer los documentos)
db.students.countDocuments({ "datos_academicos.pga": { $gte: 5 }, "datos_academicos.becas": { $ne: null } })
