// ============================================================
// NIVEL 1 - LECTURA BASICA
// ============================================================
// Objetivo: primer contacto con MongoDB. Listar, contar, buscar un documento,
//           elegir campos, ordenar, limitar y ver valores distintos.
// Conceptos: find, findOne, proyeccion, sort, limit, countDocuments, distinct
// Colecciones: students, docentes, courses, carreras, departamentos,
//              funcionarios, ofertas, inscripciones
//
// SOLO LECTURA. No modifica ningun dato.
// Ejecutar: mongosh < "Consultas/01_Basico.js"
//
// Nota: en mongosh, find() muestra 20 documentos por pantalla (escribir `it`
// para ver mas). Con .toArray() se obtienen todos de una vez.
// Cada consulta esta numerada (1.1, 1.2...) y es una sola expresion.
// ============================================================

use university

// ============================================================
// A. CONOCER LA BASE
// ============================================================

// 1.1 - Que colecciones existen
db.getCollectionNames()

// 1.2 - Ver la forma de un documento: un alumno cualquiera
db.students.findOne()

// 1.3 - Ver la forma de un docente
db.docentes.findOne()

// 1.4 - Ver la forma de una oferta (una seccion de un curso en un periodo)
db.ofertas.findOne()

// ============================================================
// B. LISTAR TODO
// ============================================================

// 1.5 - Listar todos los alumnos (documentos completos; se ven 20, escribir `it` para mas)
db.students.find()

// 1.6 - Listar todos los alumnos mostrando solo RUT y nombre
db.students.find({}, { _id: 0, rut: 1, "datos_personales.nombre": 1 })

// 1.7 - Listar todas las carreras
db.carreras.find({}, { _id: 0, codigo_carrera: 1, nombre: 1, duracion_semestres: 1, creditos_totales: 1 }).toArray()

// 1.8 - Listar todos los docentes (nombre, departamento y categoria)
db.docentes.find({}, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.departamento": 1, "datos_academicos.categoria": 1 }).toArray()

// 1.9 - Listar todos los departamentos con su facultad
db.departamentos.find({}, { _id: 0 }).toArray()

// 1.10 - Listar el catalogo de cursos (se ven 20)
db.courses.find({}, { _id: 0 })

// 1.11 - Listar los funcionarios (personal administrativo)
db.funcionarios.find({}, { _id: 0, "datos_personales.nombre": 1, "datos_laborales.cargo": 1, "datos_laborales.facultad": 1 }).toArray()

// ============================================================
// C. CONTAR
// ============================================================

// 1.12 - Cuantos alumnos hay
db.students.countDocuments()

// 1.13 - Cuantos docentes, cursos y carreras hay
[db.docentes.countDocuments(), db.courses.countDocuments(), db.carreras.countDocuments()]

// 1.14 - Cuantas ofertas e inscripciones hay
[db.ofertas.countDocuments(), db.inscripciones.countDocuments()]

// 1.15 - Conteo rapido leyendo solo la metadata (no aplica filtros, es instantaneo)
db.students.estimatedDocumentCount()

// 1.16 - Extra: cuantos documentos tiene cada coleccion, en una sola linea
db.getCollectionNames().map(n => n + ": " + db.getCollection(n).countDocuments())

// ============================================================
// D. BUSCAR UN SOLO DOCUMENTO
// ============================================================

// 1.17 - Un alumno por su RUT (identificador de negocio)
db.students.findOne({ rut: "16483921-4" })

// 1.18 - Un alumno por su nombre (campo dentro de un documento anidado)
db.students.findOne({ "datos_personales.nombre": "Bob Esponja" }, { _id: 0, rut: 1, datos_personales: 1 })

// 1.19 - Una carrera por su codigo
db.carreras.findOne({ codigo_carrera: "INF" }, { _id: 0, nombre: 1, duracion_semestres: 1, creditos_totales: 1 })

// 1.20 - Un curso por su codigo
db.courses.findOne({ codigo_curso: "MAT103" }, { _id: 0 })

// 1.21 - Un docente por su nombre
db.docentes.findOne({ "datos_personales.nombre": "Isaac Newton" }, { _id: 0, rut: 1, datos_personales: 1, "datos_academicos.categoria": 1 })

// ============================================================
// E. PROYECCION: ELEGIR QUE CAMPOS VER
// ============================================================

// 1.22 - Incluir campos (1): solo nombre y correo de los alumnos, sin el _id
db.students.find({}, { _id: 0, "datos_personales.nombre": 1, "datos_personales.correo": 1 })

// 1.23 - Excluir campos (0): una carrera completa menos su malla (que es muy larga)
db.carreras.find({}, { malla: 0, _id: 0 }).toArray()

// 1.24 - Datos de contacto de los alumnos
db.students.find({}, { _id: 0, "datos_personales.nombre": 1, "datos_personales.correo": 1, "datos_personales.telefono": 1 })

// 1.25 - Datos de contratacion de los docentes
db.docentes.find({}, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.anio_contratacion": 1, "datos_academicos.dedicacion": 1 }).toArray()

// ============================================================
// F. ORDENAR Y LIMITAR
// ============================================================

// 1.26 - Los 10 primeros alumnos en orden alfabetico (1 = ascendente)
db.students.find({}, { _id: 0, "datos_personales.nombre": 1 }).sort({ "datos_personales.nombre": 1 }).limit(10)

// 1.27 - Los 5 alumnos con mejor PGA (-1 = descendente)
db.students.find({}, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.pga": 1 }).sort({ "datos_academicos.pga": -1 }).limit(5)

// 1.28 - Los 5 alumnos con peor PGA
db.students.find({}, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.pga": 1 }).sort({ "datos_academicos.pga": 1 }).limit(5)

// 1.29 - Carreras ordenadas de la que tiene menos a la que tiene mas creditos
db.carreras.find({}, { _id: 0, nombre: 1, creditos_totales: 1 }).sort({ creditos_totales: 1 }).toArray()

// 1.30 - El docente mas antiguo (menor anio de contratacion)
db.docentes.find({}, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.anio_contratacion": 1 }).sort({ "datos_academicos.anio_contratacion": 1 }).limit(1)

// 1.31 - Los 10 primeros cursos del catalogo ordenados por codigo
db.courses.find({}, { _id: 0 }).sort({ codigo_curso: 1 }).limit(10)

// 1.32 - Ordenar por dos criterios: carrera y luego PGA de mayor a menor (primeros 10)
db.students.find({}, { _id: 0, "datos_personales.nombre": 1, "datos_academicos.codigo_carrera": 1, "datos_academicos.pga": 1 }).sort({ "datos_academicos.codigo_carrera": 1, "datos_academicos.pga": -1 }).limit(10)

// ============================================================
// G. VALORES DISTINTOS (distinct)
// ============================================================

// 1.33 - Estados posibles de un alumno
db.students.distinct("datos_academicos.estado")

// 1.34 - Generos registrados
db.students.distinct("datos_personales.genero")

// 1.35 - Anios de ingreso de los alumnos
db.students.distinct("datos_academicos.anio_ingreso")

// 1.36 - Tipos de beca que existen (null = alumno sin beca)
db.students.distinct("datos_academicos.becas")

// 1.37 - Facultades de la universidad
db.departamentos.distinct("facultad")

// 1.38 - Categorias de los docentes
db.docentes.distinct("datos_academicos.categoria")

// 1.39 - Modalidades en las que se dictan las ofertas
db.ofertas.distinct("modalidad")

// 1.40 - Estados posibles de una inscripcion
db.inscripciones.distinct("estado")
