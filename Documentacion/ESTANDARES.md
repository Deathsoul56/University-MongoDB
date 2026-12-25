# Estándares del proyecto University-MongoDB

Este documento define cómo se nombran, tipan y validan los datos. Los scripts de `script/` lo aplican
(`Comun.py`, `Validaciones.py`) y `AGENTS.md` lo resume para los agentes.
Si algo de aquí cambia, cámbialo aquí primero.

## 1. Fuentes de verdad

| Dato | Fuente de verdad | Respaldo / derivado |
|---|---|---|
| Catálogo de cursos | `Documentacion/Universidad.xlsx`, hoja `Facultades` | `courses` en Mongo y `Base Datos/Cursos.js` (los genera `SincronizarCursos.py`) |
| Departamentos | `Base Datos/Departamentos.js` (derivado del Excel) | `departments` en Mongo |
| Carreras y mallas | `Base Datos/Carreras.js` (mallas derivadas de `Universidad.tex`) | `programs` en Mongo |
| Alumnos y docentes | `Base Datos/Alumnos.js` y `Docentes.js` | `students` y `teachers` en Mongo |
| Ofertas (curso + sección) | `Base Datos/Ofertas.js` | `offerings` en Mongo |
| Inscripciones (alumno + oferta) | `Base Datos/Inscripciones.js` | `enrollments` en Mongo |
| Funcionarios | `Base Datos/Funcionarios.js` | `staff` en Mongo |
| Valores permitidos (deportes, becas, ...) | `Catalogos/*.csv` | |
| RUTs disponibles | `rut.csv` (no se versiona, está en `.gitignore`) | |

Regla: **todo dato que esté en Mongo debe estar también en su `.js`**. Si agregas algo directo en
DataGrip o mongosh, súbelo al `.js` o se perderá al recargar.

## 2. Nombres de colecciones y de campos

**Idioma:** las colecciones van en **inglés** y los campos en **español**. Los archivos del proyecto
(`Base Datos/Alumnos.js`, `Plantillas/`, `Catalogos/`, `script/`) mantienen su nombre en español.

| Colección | Archivo en `Base Datos/` | Contenido |
|---|---|---|
| `students` | `Alumnos.js` | Alumnos |
| `teachers` | `Docentes.js` | Docentes |
| `courses` | `Cursos.js` | Catálogo de cursos |
| `staff` | `Funcionarios.js` | Personal administrativo |
| `departments` | `Departamentos.js` | Departamentos (con la facultad embebida) |
| `programs` | `Carreras.js` | Carreras con su malla |
| `offerings` | `Ofertas.js` | Ofertas (una por sección) |
| `enrollments` | `Inscripciones.js` | Inscripciones (alumno + oferta) |

Los campos que apuntan a otra entidad conservan su nombre en español (`codigo_carrera`, `id_oferta`,
`rut_alumno`, `rut_docentes`): son campos, no colecciones. Un alias de `$lookup` (`as:`) también es un
campo y va en español.

- `snake_case`, minúsculas, **sin tildes ni `ñ`** (`ñ` se escribe `ni`): `anio_ingreso`, `creditos`, `codigo_curso`.
- Sin mayúsculas, espacios ni guiones. Las siglas también van en minúscula: `pga`.
- Los códigos indican la entidad para no repetir nombres con significados distintos: `codigo_curso`,
  `codigo_departamento` y `codigo_carrera`. Lo mismo para `anio`, `semestre` y `seccion`, que se llaman
  igual en todas las colecciones.
- Los arrays llevan nombre en plural: `cursos`, `horarios`, `publicaciones`, `deportes`.

## 3. Valores

- Texto en español, con tildes y mayúscula inicial en nombres propios y títulos (`Beca Artística`).
- Valores de catálogos cerrados: se escriben **exactamente** como en `Catalogos/*.csv`.
  Si un valor es legítimo y no está, se agrega al catálogo; no se inventan variantes.
- Los deportes van en minúscula (`natación`, `karate`).
- Categorías docentes en forma masculina genérica (`Profesor Asociado`, `Investigador Senior`).
- Fechas: `ISODate("AAAA-MM-DD")`.

### Catálogos (`Catalogos/`)

| Archivo | Se usa en |
|---|---|
| `generos.csv` | `students.datos_personales.genero` |
| `estados_alumno.csv` | `students.datos_academicos.estado` |
| `estados_curso.csv` | `enrollments.estado` |
| `becas.csv` | `students.datos_academicos.becas` |
| `fraternidades.csv` | `students.datos_extracurriculares.fraternidad` |
| `deportes.csv` | `students.datos_extracurriculares.deportes[].nombre` |
| `modalidades.csv` | `offerings.modalidad` |
| `dedicaciones.csv` | `teachers.datos_academicos.dedicacion` |
| `categorias_docente.csv` | `teachers.datos_academicos.categoria` |
| `dias.csv` | `offerings.horarios[].dia` y `staff.horario.dias` |
| `nombres_alumnos.csv` (`nombre`, `franquicia`) | Pool de nombres temáticos que usa `NuevoAlumno.py` |
| `nombres_docentes.csv` (`nombre`, `prefijo`, `tipo`) | Pool de docentes que usa `NuevoDocente.py` (científicos y ficticios) |
| `cargos_funcionario.csv` | `staff.datos_laborales.cargo` |
| `tipos_contrato.csv` | `staff.datos_laborales.tipo_contrato` |

Los CSV tienen la columna `valor` (más `nota`, opcional). `Comun.catalogo("deportes")` los lee.
Las carreras ya no son un CSV: viven en la colección `programs` (`Base Datos/Carreras.js`).

## 4. Nulos y tipos

- **Se mantiene `null`** cuando un dato no llega (fraternidad, beca, `pga`, `horarios`...). El campo
  siempre existe: no se omite. Así todos los documentos de una colección tienen la misma forma.
- Un campo, un tipo:
  - `telefono`: string de 9 dígitos que empieza con 9 (`"912345678"`).
  - `secciones` (docentes): **siempre lista** de números de sección (`[3]`, `[1, 2]`) o `null`.
  - `pga`: número entre 1.0 y 7.0, o `null`. Es **derivado** (ver 6.1), no se escribe a mano.
  - `porcentaje_beca` y `porcentaje_pago_directo`: números entre 0 y 1 que suman 1.
  - Años, semestres, secciones y créditos: enteros.
  - `paginas` (publicaciones): string (`"123-145"`).

## 5. Identificadores: RUT

- Formato `12345678-K`: sin puntos, con guion, dígito verificador en mayúscula.
- El dígito verificador debe ser válido (módulo 11). `Comun.rut_valido()` y `Comun.corregir_rut()`.
- **Único entre todas las personas**: un RUT no puede repetirse en `students` ni entre `students` y `teachers`.
- Los RUTs nuevos salen de `rut.csv` y no deben estar usados en ningún `.js`.

## 6. Referencias entre colecciones (sin duplicar datos)

**Alumnos y docentes no llevan cursos embebidos**: se modelan con dos colecciones:

- **`offerings`**: una por sección de cada curso dictado. Su `id_oferta` es
  `codigo_curso + "-" + anio + "-" + semestre + "-" + seccion` (ej. `MAT103-2022-1-3`).
  Lleva el/los docentes (`rut_docentes`), la modalidad, el esquema de evaluación y los horarios.
- **`enrollments`**: una por alumno y oferta: `{rut_alumno, id_oferta, notas, promedio, estado}`.
  El join alumno ↔ oferta ↔ docente es directo por `id_oferta`.

El nombre y los créditos del curso salen de `courses`; el nombre y la facultad del departamento, de
`departments`; el nombre de la carrera y su malla, de `programs`. Nada de eso se duplica.

Lo mismo para las demás entidades:

- `courses.departamento` es el **código** del departamento (que coincide con el prefijo del código de
  curso). El nombre del departamento y la facultad se obtienen de `departments` con `$lookup`.
- `students.datos_academicos` guarda solo `codigo_carrera`; el nombre de la carrera y su malla se
  obtienen de `programs`. No se repite el nombre de la carrera en el alumno.
- `teachers.datos_academicos.departamento` también es el código del departamento.
- `staff.datos_laborales.facultad` es texto, pero debe ser una facultad que exista en `departments`.

## 6.1 Calificaciones

El **esquema de evaluación lo define el docente** para cada oferta (curso + año + semestre) y es
**transversal** a todos los alumnos de esa oferta. Los alumnos solo tienen notas, nunca ponderaciones.

```js
// offerings: el esquema lo define el docente, transversal a sus alumnos
{ "id_oferta": "MAT103-2022-1-3", "codigo_curso": "MAT103", "anio": 2022, "semestre": 1,
  "seccion": 3, "rut_docentes": ["9157739-9"], "modalidad": "Presencial",
  "evaluacion": [ { "nombre": "Certamen 1", "ponderacion": 0.3 },
                  { "nombre": "Certamen 2", "ponderacion": 0.3 },
                  { "nombre": "Examen", "ponderacion": 0.4 } ],
  "horarios": [ { "dia": "Lunes", "bloque_horario": [1, 2] } ] }

// enrollments: el alumno solo tiene notas, promedio y estado
{ "rut_alumno": "16483921-4", "id_oferta": "MAT103-2022-1-3",
  "notas": [ { "evaluacion": "Certamen 1", "nota": 5.5 },
             { "evaluacion": "Certamen 2", "nota": 4.8 },
             { "evaluacion": "Examen", "nota": null } ],
  "promedio": null, "estado": "Cursando" }
```

Reglas:

- **Ponderaciones normalizadas:** nombres únicos, cada una en `(0, 1]` y **suma exactamente 1**.
  Se valida una vez por oferta, no por alumno. `Comun.validar_esquema()` y `Comun.normalizar_esquema()`
  (acepta pesos crudos como 30/30/40 y los normaliza) son el único punto de escritura.
- **Promedio ponderado:** con todas las notas, `Σ(nota × ponderacion)`. Con notas pendientes (`null`),
  promedio parcial renormalizado por lo efectivamente rendido. `Comun.promedio_ponderado()` devuelve
  `(promedio, completo)`.
- **Estado derivado:** `Cursando` si faltan notas; al completar, `Aprobado` si `promedio >= 4.0` y
  `Reprobado` si no. Notas entre 1.0 y 7.0. `promedio` es un campo derivado, como `creditos_aprobados`.
- **PGA (promedio general acumulado):** promedio de los promedios de curso **ponderado por créditos**,
  solo sobre cursos completados (Aprobado o Reprobado; los Cursando no cuentan):
  `pga = Σ(promedio_curso × creditos_curso) / Σ(creditos_curso)`. Se calcula con
  `Comun.calcular_pga()` y también lo actualiza `RecalcularPromedios.py`.
- MongoDB no puede validar una suma sobre un array con `$jsonSchema`; la garantía viene del esquema
  único por oferta + el punto único de escritura + el validador.

Para recalcular los promedios después de editar notas:
```
py "script/RecalcularPromedios.py"                     # simulación
py "script/RecalcularPromedios.py" --aplicar --cargar  # actualiza Alumnos.js y MongoDB
```
La función `recalcular(alumnos, ofertas)` actualiza `promedio` y `estado` en cada curso y devuelve los
cambios. Es idempotente: si las notas no cambiaron, no cambia nada.

- Todo `offerings.codigo_curso` y todo código de `programs.malla[].cursos` debe existir en `courses.codigo_curso`.
- Todo `offerings.rut_docentes[]` debe ser el RUT de un docente existente, y cada `enrollments.rut_alumno`
  el de un alumno existente.
- No puede haber dos inscripciones del mismo alumno en la misma oferta (`rut_alumno` + `id_oferta` único).
- Un alumno no puede cursar el mismo curso en dos secciones del mismo período (`anio` + `semestre`); sí puede
  repetirlo en un período posterior (por reprobación). Lo comprueba `Validaciones.py`; no se puede expresar como
  índice porque `codigo_curso`, `anio` y `semestre` viven en `offerings`, no en `enrollments`.
- Un alumno no puede cursar antes de su `anio_ingreso` (`offerings.anio` de su inscripción).
- `datos_academicos.creditos_aprobados` es **derivado**: suma de `courses.creditos` de sus inscripciones `Aprobado`.
- Los `horarios` viven en `offerings`; cada `dia` debe estar en `Catalogos/dias.csv`.

## 7. Esquema por colección

### `courses`
```js
{ "codigo_curso": "MAT104", "nombre": "Cálculo II", "departamento": "MAT", "creditos": 30,
  "electivo": "no", "pre_requisito": ["MAT103"] }
```
Código: prefijo de letras + número `>= 100`, sin saltos dentro de un prefijo. El mismo nombre no puede
estar en dos facultades ni repetirse en un departamento.

- `electivo`: `"si"` o `"no"`. Un curso `"si"` puede ocupar un cupo `ELECTIVO` de cualquier alumno, aunque en
  su carrera de origen sea obligatorio. Todos los cursos de idioma son `"si"`.
- `pre_requisito`: lista de `codigo_curso` o `null` (el campo siempre está presente). Ver sección 11.3.
- `electivo` y `pre_requisito` viven en `Base Datos/Cursos.js` y en MongoDB, no en el Excel;
  `SincronizarCursos.py` los conserva al sincronizar y `RevisarCursos.py` permite editarlos en una planilla.

### `students`
```js
{
  "rut": "16483921-4",
  "datos_personales": { "nombre", "fecha_nacimiento", "genero", "direccion", "correo", "telefono" },
  "datos_academicos": { "codigo_carrera", "anio_ingreso", "estado", "pga",
                        "cambios_carrera", "cambios_universidad", "asignaturas_convalidadas",
                        "creditos_aprobados", "becas" },
  "financiamiento": { "porcentaje_beca", "porcentaje_pago_directo", "cuotas_impagas" },
  "datos_extracurriculares": { "deportes": [ { "nombre", "periodos": ["2022-1"] } ], "fraternidad" }
}
```
Los cursos del alumno están en `enrollments`, no embebidos.

`cambios_carrera` (si existe): `{ carrera_anterior, carrera_nueva, anio_cambio, semestre_cambio }`.
`cambios_universidad` (si existe): `{ antigua_universidad, semestre_ingreso }`.

### `teachers`
```js
{
  "rut": "9157739-9",
  "datos_personales": { "nombre", "fecha_nacimiento", "correo", "telefono", "direccion" },
  "datos_academicos": { "anio_contratacion", "departamento", "cargo": [], "dedicacion",
                        "grado_academico", "areas_de_especializacion": [], "categoria" }
}
```
Los cursos que dicta están en `offerings` (con sus horarios), no embebidos.

Las secciones de trayectoria son **opcionales** y solo se agregan cuando el docente las tiene (los
documentos de una colección pueden variar en esto): `publicaciones`, `proyectos_investigacion`,
`direcciones_tesis`, `premios`, `obras`, `exposiciones`, `exposiciones_individuales`,
`participaciones_colectivas`, `observatorios`. Todas en `snake_case` y con `anio` en lugar de `año`.
Las publicaciones usan `tipo_publicacion`.

### `offerings`
```js
{ "id_oferta": "MAT103-2022-1-3", "codigo_curso": "MAT103", "anio": 2022, "semestre": 1,
  "seccion": 3, "rut_docentes": ["9157739-9"], "modalidad": "Presencial",
  "evaluacion": [ { "nombre": "Certamen 1", "ponderacion": 0.3 } ],
  "horarios": [ { "dia": "Lunes", "bloque_horario": [1, 2] } ] }
```

### `enrollments`
```js
{ "rut_alumno": "16483921-4", "id_oferta": "MAT103-2022-1-3",
  "notas": [ { "evaluacion": "Certamen 1", "nota": 5.5 } ],
  "promedio": 5.5, "estado": "Cursando" }
```

### `departments`

31 departamentos. La facultad va embebida (no hay colección `facultades`: solo serían 7 documentos con
un nombre y ningún atributo propio). El `codigo_departamento` coincide con el prefijo de los códigos de sus cursos.
`CBA` (Común, Bellas Artes) agrupa los cursos de cierre de esa facultad, como `CBC`, `CIC` y `PED` en las demás.

```js
{ "codigo_departamento": "MAT", "nombre": "Matemáticas", "facultad": "Ciencias Básicas" }
```

### `programs`

19 carreras, **todas con malla de 10 semestres (5 años)**. No tienen campo `departamento`: es el
mismo código de la carrera, así que el departamento y la facultad se obtienen por `$lookup` sobre
`codigo_carrera`. Los semestres 1-6 vienen de `Documentacion/Universidad.tex` (16 carreras; AMU, MEC y PEF se
generaron por orden de código) y el resto se construyó con el estándar de la sección 11.3
(`script/ConstruirMallas.py`; campo `fuente_malla`). El `.tex` se regenera desde esta colección con
`script/GenerarMallasTex.py`, así que ambos quedan siempre iguales.

Además de códigos de curso, `malla[].cursos` admite **cupos** que no existen en `courses`: `IDIOMA-1` a
`IDIOMA-6` (semestres 1 a 6) y `ELECTIVO` (4 por semestre en el 5° año). `creditos_totales` es 30 por cada
ramo de la malla, cupos incluidos.

```js
{
  "codigo_carrera": "INF",
  "nombre": "Ingeniería Civil Informática",
  "duracion_semestres": 10,
  "creditos_totales": 2100,
  "malla": [ { "semestre": 1, "cursos": ["CBC100", "MAT103", "MAT115", "CIC100", "INF100", "CIC101", "IDIOMA-1"] } ],
  "fuente_malla": "Universidad.tex (semestres 1-6) + estándar de mallas"
}
```

### `staff` (colección nueva, esquema propuesto)

Personal administrativo. Hay datos de ejemplo en `Base Datos/Funcionarios.js` y validación en
`Validaciones.py`; el esquema sigue siendo una propuesta abierta a cambios. El RUT también debe ser único frente a alumnos y docentes.

```js
{
  "rut": "11111111-1",
  "datos_personales": { "nombre", "fecha_nacimiento", "genero", "direccion", "correo", "telefono" },
  "datos_laborales": { "cargo", "facultad", "unidad", "anio_contratacion",
                       "tipo_contrato", "jornada", "sueldo" },
  "horario": { "dias": ["Lunes"], "entrada": "08:30", "salida": "17:30" }
}
```
`cargo` viene de `cargos_funcionario.csv`, `tipo_contrato` de `tipos_contrato.csv`, `jornada` reutiliza
`dedicaciones.csv`, `dias` el catálogo `dias.csv`, y la
`facultad` usa los nombres de `departments.facultad`; `unidad` es texto libre. `sueldo` es un entero en pesos.

## 8. Temática de los nombres

Los datos de ejemplo siguen una temática para que sean reconocibles y distintos de datos reales.
Se mantiene así:

- **Alumnos**: personajes de Bob Esponja (Bob Esponja, Patricio Estrella, Arenita Mejillas, ...). Para
  un lote nuevo se puede usar otra franquicia (Marvel, DC, ...), pero **una franquicia por lote** y
  dejando anotada su temática. Los alumnos más recientes del proyecto tienen nombres realistas.
- **Docentes**: personajes históricos o públicos reales (Isaac Newton, Marie Curie, Pablo Picasso, ...),
  con cursos afines a su área.
- **Fraternidades**: nombres colectivos temáticos (`Los Cascarudos`, `Las Sirenas Doradas`).
- Correo: `nombre_apellido@gmail.com` en minúsculas y sin tildes (alumnos); dominio real del personaje
  en docentes cuando sea evidente.

## 9. Validar

```
py "script/Validaciones.py"                      # base university
py "script/Validaciones.py" --db university_test # base de pruebas
```
Comprueba todo lo anterior: unicidad y validez de RUT, referencias a `courses`, catálogos, tipos,
`creditos_aprobados`, horarios, claves en `snake_case`, huecos en los códigos de curso.
Termina con código de salida distinto de 0 si hay problemas.

Para probar sin riesgo, carga los `.js` en una base aparte:
`py "script/CargarDatos.py" --db university_test`.

## 9.1 Agregar datos a mano

`Plantillas/` contiene plantillas de un solo documento (`Alumno.js`, `Docente.js`, `Funcionario.js`,
`Oferta.js` e `Inscripcion.js`).
Se copia la plantilla, se editan los datos siguiendo este estándar y se ejecuta con mongosh.
Las de alumno, docente y funcionario terminan con un `deleteMany({})`: bórralo si solo quieres insertar.

## 9.2 Agregar alumnos con el generador

`script/NuevoAlumno.py` genera alumnos completos y coherentes con este estándar, consumiendo
`rut.csv`, `Catalogos/nombres_alumnos.csv` y los demás catálogos:

```
py "script/NuevoAlumno.py" --n 3                              # simulación
py "script/NuevoAlumno.py" --n 2 --franquicia Marvel --aplicar
py "script/NuevoAlumno.py" --n 1 --carrera INF --anio-ingreso 2022 --aplicar --cargar
```

`--aplicar` agrega los alumnos a `Alumnos.js`; `--cargar` además los inserta en MongoDB.
`--semestres N` define cuántos semestres cursó, siguiendo la **malla de su carrera** (colección
`programs`), y `--seed N` hace el resultado reproducible.
El detalle del flujo está en `.opencode/skills/agregar-datos/SKILL.md`.

## 9.3 Agregar docentes con el generador

`script/NuevoDocente.py` funciona igual, pero consume `Catalogos/nombres_docentes.csv`
(científicos famosos y doctores ficticios, con el prefijo del área que dictan):

```
py "script/NuevoDocente.py" --n 3                             # simulación
py "script/NuevoDocente.py" --n 2 --tipo cientifico --aplicar
py "script/NuevoDocente.py" --n 1 --prefijo FIS --aplicar --cargar
```

Genera cursos de su área (con secciones y modalidad), horarios coherentes con esos cursos y una
publicación. `--cursos 1|2` y `--anio` controlan la carga docente.

## 9.4 Consultas de agregación

Las consultas de agregación viven en `Consultas/` (niveles 1 a 5 listos, ver `Consultas/README.md`). El
antiguo `Base Datos/Consultas.js` se eliminó: sus 10 agregaciones están en los niveles 3 a 5 (marca
`[antes: Consultas.js n.X]`) y cubren resumen por carrera, tasa de reprobación, cursos sin demanda,
fraternidades y deportes, carga docente, qué docente le hizo clase a un alumno (join directo por
`id_oferta`), reporte con `$facet`, funcionarios, avance en la malla y alumnos en riesgo.

## 10. Migración al estándar: ya aplicada

Un script de migración de una sola vez (`MigrarEstandares.py`, ya eliminado; queda en el historial de git) convirtió los `.js` antiguos a este estándar y se recargó la base
`university`. La validación queda en 0 problemas. El remapeo
de códigos de curso (cuando el Excel renumeró cursos, alumnos y docentes se remapearon por nombre)
y como herramienta reutilizable; **no hace falta volver a ejecutarlo**.

Correcciones puntuales aplicadas además de la conversión de formato:

- Se eliminó del Excel el curso duplicado `IND117 Teoría Organizacional` y se renumeraron los códigos
  IND siguientes, sin dejar huecos (`Taller de Aplicación Industrial` quedó en IND117).
- `Luisa Fernández`: `anio_ingreso` corregido a 2020.
- Se rescató de MongoDB a `Diego Sánchez`, que no estaba en `Alumnos.js`; su `AVI100 Introducción a las
  Artes Visuales` se descartó (ya no existe y duplicaba `Dibujo I`) y su beca pasó a `Beca Artística`.
- 12 RUTs con dígito verificador inválido se recalcularon; Stephen Hawking recibió un RUT libre porque
  compartía el suyo con Larry Langosta.
- `Cursos.csv` se eliminó: estaba desactualizado respecto del Excel.

Las fraternidades `Los Maestroa`, `Valde de Carnada` y `Las Circuitos Integrados` tenían errores y se
corrigieron a `Los Maestros`, `Balde de Carnada` y `Los Circuitos Integrados` (catálogo, `Alumnos.js` y MongoDB).

## 11. Refactorización a entidades (aplicada)

Una migración de una sola vez (`RefactorEntidades.py`, eliminada; queda en el historial de git) creó las
colecciones `departments` y `programs`, y dejó `courses`, `students` y `teachers` referenciando
por código, como se describe en las secciones 6 y 7. `Catalogos/carreras.csv` se eliminó: la fuente
de verdad de las carreras es `Base Datos/Carreras.js`.

Los pendientes de esta etapa (cursos de titulación, mallas generadas y semestres 7-10 provisorios) se
resolvieron con el estándar de la sección 11.3.

## 11.1 Mallas de 10 semestres (aplicado; reemplazado por 11.3)

`script/ExtenderMallas.py` extendió las 19 mallas a 10 semestres (5 años), con 6 cursos por semestre,
sin cursos repetidos y con `CIC102 Práctica Profesional` en el semestre 9.
`script/GenerarMallasTex.py` regenera la sección "Carreras Universitarias" del `.tex` desde la
colección `programs` (formato `mallasection` + `semestrebox`), así el documento y la base no se
desincronizan. El catálogo de idiomas ya tiene 10 niveles.

## 11.2 Laboratorios en las mallas (aplicado; reemplazado por 11.3)

`CBC101` a `CBC107` (Laboratorio I a VII) son **cursos prácticos**: el alumno hace experimentos,
recolecta datos y los analiza (regresiones lineales, ajuste de curvas, etc.). No son exclusivos de las
ciencias básicas: las ingenierías también los llevan. Por eso acompañan a la carrera completa y no se
amontonan al final: un laboratorio por semestre, del 3 al 9 (si la malla oficial ya traía laboratorios
en los semestres 1-6, como Física, Química, Biología y Astronomía, la secuencia arranca ahí), con
`CBC100 Introducción a las Ciencias` en el semestre 1. `CBC108` a `CBC112` (Metodología, Investigación
Científica y Análisis Instrumental) siguen al final como cierre de carrera.

`script/DistribuirLabs.py` lo aplica a IEL, INF, ICV, IND, FIS, QUI, BIO, AST y MAT (idempotente). En los
semestres 1-6 el laboratorio es un séptimo curso (como en las mallas oficiales de ciencias); en 7-9 reemplaza
a un curso de relleno. Quedan fuera MEC, AMU y PEF (mallas generadas por orden de código, que habría que
rehacer) y las demás carreras. Los cursos de relleno de los semestres 7-10 son provisorios.
Los laboratorios no tienen un campo propio en `courses`: se identifican por el prefijo `CBC101-107`.
Las inscripciones existentes se generaron con las mallas anteriores y no se regeneraron.
## 11.3 Estándar de mallas (aplicado)

Reglas con las que se rehicieron las 19 mallas. `script/ConstruirMallas.py` las aplica y
`Validaciones.py` las comprueba. Reemplazan a 11.1 y 11.2.

**Ramos por semestre.** STEM (Ciencias Básicas y Ciencias de la Ingeniería): exactamente **7** por semestre
(ley), contando idioma, lab y electivos. Otras facultades: entre 5 y 7 (6 o 7 en los semestres 1-8, 7 en el
5° año).

**Idioma (todas las carreras).** Cupos `IDIOMA-1` a `IDIOMA-6` en los semestres 1 a 6. El alumno elige:
un idioma en los 6 niveles (`x100` a `x105`) o dos idiomas, 3 niveles cada uno (`idioma_1` niveles 1-3 en los
semestres 1-3 e `idioma_2` niveles 1-3 en los semestres 4-6). El catálogo son los 6 idiomas de la Facultad de
Idiomas (Chino, Inglés, Francés, Alemán, Italiano, Japonés). `PIN` (Pedagogía en Inglés) debe elegir un idioma
distinto al inglés. La elección se guarda en `enrollments` (el curso real); la malla solo guarda el cupo.
Los idiomas también se pueden elegir como electivo (uno por semestre).

**Laboratorios** (`CBC101` a `CBC107`, cursos prácticos de experimentos, recolección de datos, regresiones y
ajuste de curvas). Parten en el semestre 3, consecutivos, y la cantidad depende de la carrera: IEL 7,
MEC 7, ICV 6, INF 4, IND 4; las ciencias (FIS, QUI, BIO, AST, MAT) 7 (`Comun.LABS_POR_CARRERA`). Las demás
carreras (Artes, Pedagogías, Comercial) no llevan labs ni ningún curso `CBC` o `CIC`. `CBC100 Introducción a las
Ciencias` va en el semestre 1 de las carreras STEM.

**Análisis Instrumental.** Es un curso del departamento de Química: `QUI124` (Física), `QUI125` (Química) y
`QUI126` (Biología). Cada uno es exclusivo de su carrera (FIS, QUI, BIO) y se da desde el tercer año
(semestre 5 o posterior; hoy en el semestre 7). Sus prerrequisitos son `FIS106`, `QUI106` y `BIO104`.
Antes eran `CBC110-112`.

**5° año (semestres 9 y 10).** 4 cupos `ELECTIVO` + 3 cursos obligatorios por semestre:

| Grupo | Semestre 9 | Semestre 10 |
|---|---|---|
| STEM | `CIC102` Práctica Profesional, `CIC104` Seminario de Titulación, `CBC108` Metodología (o `CBC107` Laboratorio VII si la carrera lleva 7 labs; en ese caso `CBC108` va en el semestre 8) | `CBC109` Investigación Científica, `CIC105` Proyecto de Título, `CIC106` Examen de Título |
| Comercial (FEN) | `FEN122` Práctica Profesional, `FEN125` Seminario de Titulación, `FEN123` Metodología | `FEN124` Investigación Aplicada, `FEN126` Proyecto de Título, `FEN127` Examen de Título |
| Bellas Artes | `CBA100` Práctica Profesional Artística, `CBA103` Seminario de Titulación, `CBA101` Metodología | `CBA102` Investigación Artística, `CBA104` Proyecto de Título, `CBA105` Examen de Título |
| Pedagogías | `PED112` Práctica Profesional Docente, `PED114` Seminario de Titulación, `PED113` Metodología | `PED117` Investigación Educativa, `PED115` Proyecto de Título, `PED116` Examen de Título |

**Campos de `courses`.**
- `electivo` (`"si"`/`"no"`): un curso `"si"` puede ocupar un cupo electivo de **cualquier** alumno. Son electivos
  todos los idiomas, una lista de cursos avanzados o de alta demanda (IA, Data Science, Mecánica Cuántica,
  Ciber Seguridad, Econometría...) y los cursos que ninguna malla incluye como obligatorios.
- `pre_requisito`: lista de `codigo_curso` o `null`. En toda malla que incluya el prerrequisito, este debe estar en
  un semestre anterior (`Validaciones.py`). Si la malla no lo incluye no se exige (convalidación). En
  `enrollments` se exige solo si el alumno cursó el prerrequisito: debe estar Aprobado en un período anterior.
  Un alumno solo reprueba un curso si ningún curso posterior suyo depende de él.
- Las mallas oficiales de `Universidad.tex` mandan: si ponen un curso en el mismo semestre que su prerrequisito
  (19 casos, p. ej. `MAT118`/`MAT117`), el prerrequisito se cambió por el del nivel anterior o se quitó.
- Los prerrequisitos y los electivos se propusieron por reglas (series I-II-III, cadenas de Cálculo, Física,
  Programación...) y se pueden corregir en `Documentacion/RevisionCursos.csv`
  (`py "script/RevisarCursos.py" --exportar` / `--importar --cargar`).

**Cursos nuevos (21).** `CIC104-106`, `FEN122-127`, `CBA100-105` (con el departamento nuevo `CBA`, Común de
Bellas Artes), `PED112-117`, más la renumeración `CBC110-112` -> `QUI124-126`. Están en el Excel
(`script/ActualizarExcelCursos.py` escribe en la hoja `Facultades` los cursos de `Cursos.js`).

**Construcción.** Se conservan los semestres 1-6 oficiales (lo que el idioma y los labs desplazaron se reubica
en los semestres 7-8); MEC, AMU y PEF parten de cero. El relleno usa cursos propios y de servicio (MAT, FIS, QUI,
INF, CIC, FIL, PED...) respetando los prerrequisitos. Los cursos de especialidad de un departamento solo son
obligatorios en su propia carrera.

**Representación.** En `programs.malla[].cursos` los cupos son `IDIOMA-1` a `IDIOMA-6` y `ELECTIVO`.

**Datos.** `offerings` y `enrollments` de los 230 alumnos se regeneraron con `script/GenerarInscripciones.py` (cada
alumno sigue su malla, con su elección de idioma) y se recalcularon `pga` y `creditos_aprobados` con
`RecalcularPromedios.py`.

## 12. Sistema de calificaciones (aplicado)

Una migración de una sola vez (`AgregarCalificaciones.py`, eliminada) asignó un docente a cada oferta que los
alumnos cursaron (creando 15 docentes nuevos del pool, quedando 36), agregó el esquema de evaluación
a todas las ofertas y generó las notas y promedios de los 200 alumnos coherentes con su estado.
Las reglas están en la sección 6.1. El pool de docentes quedó ampliado a 123 nombres para cubrir
todos los departamentos.

## 13. Ofertas e inscripciones (aplicado)

Una migración de una sola vez (`CrearOfertasInscripciones.py`, eliminada) separó los cursos embebidos de alumnos y docentes en dos
colecciones: `offerings` (una por sección, con su ID `codigo_curso-anio-semestre-seccion`) e
`enrollments`. Alumnos y docentes quedaron solo con su perfil. Las cifras de esta sección y la
anterior son las de la migración; los conteos actuales salen de los `.js` de `Base Datos/`.
`script/EsquemasMongo.py` aplica `$jsonSchema` e índices a todas las colecciones (RUT e IDs únicos,
índices multikey y compuestos para las consultas habituales). El recálculo es incremental por alumno
con `RecalcularPromedios.py --rut RUT`.
