# Estándares del proyecto University-MongoDB

Este documento define cómo se nombran, tipan y validan los datos. Los scripts de `script/` lo aplican
(`Comun.py`, `Validaciones.py`, `MigrarEstandares.py`) y `AGENTS.md` lo resume para los agentes.
Si algo de aquí cambia, cámbialo aquí primero.

## 1. Fuentes de verdad

| Dato | Fuente de verdad | Respaldo / derivado |
|---|---|---|
| Catálogo de cursos | `Documentacion/Universidad.xlsx`, hoja `Facultades` | `courses` en Mongo y `Base Datos/Cursos.js` (los genera `SincronizarCursos.py`) |
| Departamentos | `Base Datos/Departamentos.js` (derivado del Excel) | `departamentos` en Mongo |
| Carreras y mallas | `Base Datos/Carreras.js` (mallas derivadas de `Universidad.tex`) | `carreras` en Mongo |
| Alumnos y docentes | `Base Datos/Alumnos.js` y `Docentes.js` | `students` y `docentes` en Mongo |
| Ofertas (curso + sección) | `Base Datos/Ofertas.js` | `ofertas` en Mongo |
| Inscripciones (alumno + oferta) | `Base Datos/Inscripciones.js` | `inscripciones` en Mongo |
| Funcionarios | `Base Datos/Funcionarios.js` | `funcionarios` en Mongo |
| Valores permitidos (deportes, becas, ...) | `Catalogos/*.csv` | |
| RUTs disponibles | `rut.csv` (no se versiona, está en `.gitignore`) | |

Regla: **todo dato que esté en Mongo debe estar también en su `.js`**. Si agregas algo directo en
DataGrip o mongosh, súbelo al `.js` o se perderá al recargar.

## 2. Nombres de campos

- `snake_case`, minúsculas, **sin tildes ni `ñ`** (`ñ` se escribe `ni`): `anio_ingreso`, `creditos`, `codigo_curso`.
- Sin mayúsculas, espacios ni guiones. Las siglas también van en minúscula: `pga`.
- Las colecciones son `students`, `docentes`, `courses`, `funcionarios`, `departamentos`, `carreras`,
  `ofertas` e `inscripciones`.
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
| `estados_curso.csv` | `students.cursos[].estado` |
| `becas.csv` | `students.datos_academicos.becas` |
| `fraternidades.csv` | `students.datos_extracurriculares.fraternidad` |
| `deportes.csv` | `students.datos_extracurriculares.deportes[].nombre` |
| `modalidades.csv` | `docentes.cursos[].modalidad` |
| `dedicaciones.csv` | `docentes.datos_academicos.dedicacion` |
| `categorias_docente.csv` | `docentes.datos_academicos.categoria` |
| `dias.csv` | `docentes.horarios[].dia` |
| `nombres_alumnos.csv` (`nombre`, `franquicia`) | Pool de nombres temáticos que usa `NuevoAlumno.py` |
| `nombres_docentes.csv` (`nombre`, `prefijo`, `tipo`) | Pool de docentes que usa `NuevoDocente.py` (científicos y ficticios) |
| `cargos_funcionario.csv` | `funcionarios.datos_laborales.cargo` |
| `tipos_contrato.csv` | `funcionarios.datos_laborales.tipo_contrato` |

Los CSV tienen la columna `valor` (más `nota`, opcional). `Comun.catalogo("deportes")` los lee.
Las carreras ya no son un CSV: viven en la colección `carreras` (`Base Datos/Carreras.js`).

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
- **Único entre todas las personas**: un RUT no puede repetirse en `students` ni entre `students` y `docentes`.
- Los RUTs nuevos salen de `rut.csv` y no deben estar usados en ningún `.js`.

## 6. Referencias entre colecciones (sin duplicar datos)

**Alumnos y docentes no llevan cursos embebidos**: se modelan con dos colecciones:

- **`ofertas`**: una por sección de cada curso dictado. Su `id_oferta` es
  `codigo_curso + "-" + anio + "-" + semestre + "-" + seccion` (ej. `MAT103-2022-1-3`).
  Lleva el/los docentes (`rut_docentes`), la modalidad, el esquema de evaluación y los horarios.
- **`inscripciones`**: una por alumno y oferta: `{rut_alumno, id_oferta, notas, promedio, estado}`.
  El join alumno ↔ oferta ↔ docente es directo por `id_oferta`.

El nombre y los créditos del curso salen de `courses`; el nombre y la facultad del departamento, de
`departamentos`; el nombre de la carrera y su malla, de `carreras`. Nada de eso se duplica.

Lo mismo para las demás entidades:

- `courses.departamento` es el **código** del departamento (que coincide con el prefijo del código de
  curso). El nombre del departamento y la facultad se obtienen de `departamentos` con `$lookup`.
- `students.datos_academicos` guarda solo `codigo_carrera`; el nombre de la carrera y su malla se
  obtienen de `carreras`. No se repite el nombre de la carrera en el alumno.
- `docentes.datos_academicos.departamento` también es el código del departamento.
- `funcionarios.datos_laborales.facultad` es texto, pero debe ser una facultad que exista en `departamentos`.

## 6.1 Calificaciones

El **esquema de evaluación lo define el docente** para cada oferta (curso + año + semestre) y es
**transversal** a todos los alumnos de esa oferta. Los alumnos solo tienen notas, nunca ponderaciones.

```js
// ofertas: el esquema lo define el docente, transversal a sus alumnos
{ "id_oferta": "MAT103-2022-1-3", "codigo_curso": "MAT103", "anio": 2022, "semestre": 1,
  "seccion": 3, "rut_docentes": ["9157739-9"], "modalidad": "Presencial",
  "evaluacion": [ { "nombre": "Certamen 1", "ponderacion": 0.3 },
                  { "nombre": "Certamen 2", "ponderacion": 0.3 },
                  { "nombre": "Examen", "ponderacion": 0.4 } ],
  "horarios": [ { "dia": "Lunes", "bloque_horario": [1, 2] } ] }

// inscripciones: el alumno solo tiene notas, promedio y estado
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

- Todo `codigo_curso` debe existir en `courses.codigo_curso`.
- Un alumno no puede tener el mismo curso dos veces en el mismo `anio` y `semestre`.
- Un alumno no puede cursar antes de su `anio_ingreso`.
- `datos_academicos.creditos_aprobados` es **derivado**: suma de `courses.creditos` de sus cursos `Aprobado`.
- Cada horario de un docente debe corresponder a uno de sus `cursos` (mismo `codigo_curso`, `anio`, `semestre`)
  y su `seccion` debe estar en `secciones`.

## 7. Esquema por colección

### `courses`
```js
{ "codigo_curso": "MAT103", "nombre": "Cálculo I", "departamento": "MAT", "creditos": 30 }
```
Código: prefijo de letras + número `>= 100`, sin saltos dentro de un prefijo. El mismo nombre no puede
estar en dos facultades ni repetirse en un departamento.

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
Los cursos del alumno están en `inscripciones`, no embebidos.
```
`cambios_carrera` (si existe): `{ carrera_anterior, carrera_nueva, anio_cambio, semestre_cambio }`.
`cambios_universidad` (si existe): `{ antigua_universidad, semestre_ingreso }`.

### `docentes`
```js
{
  "rut": "9157739-9",
  "datos_personales": { "nombre", "fecha_nacimiento", "correo", "telefono", "direccion" },
  "datos_academicos": { "anio_contratacion", "departamento", "cargo": [], "dedicacion",
                        "grado_academico", "areas_de_especializacion": [], "categoria" }
}
```
Los cursos que dicta están en `ofertas` (con sus horarios), no embebidos.

### `ofertas`
```js
{ "id_oferta": "MAT103-2022-1-3", "codigo_curso": "MAT103", "anio": 2022, "semestre": 1,
  "seccion": 3, "rut_docentes": ["9157739-9"], "modalidad": "Presencial",
  "evaluacion": [ { "nombre": "Certamen 1", "ponderacion": 0.3 } ],
  "horarios": [ { "dia": "Lunes", "bloque_horario": [1, 2] } ] }
```

### `inscripciones`
```js
{ "rut_alumno": "16483921-4", "id_oferta": "MAT103-2022-1-3",
  "notas": [ { "evaluacion": "Certamen 1", "nota": 5.5 } ],
  "promedio": 5.5, "estado": "Cursando" }
```
Las secciones de trayectoria son **opcionales** y solo se agregan cuando el docente las tiene (los
documentos de una colección pueden variar en esto): `publicaciones`, `proyectos_investigacion`,
`direcciones_tesis`, `premios`, `obras`, `exposiciones`, `exposiciones_individuales`,
`participaciones_colectivas`, `observatorios`. Todas en `snake_case` y con `anio` en lugar de `año`.
Las publicaciones usan `tipo_publicacion`.

### `departamentos`

30 departamentos. La facultad va embebida (no hay colección `facultades`: solo serían 7 documentos con
un nombre y ningún atributo propio). El `codigo_departamento` coincide con el prefijo de los códigos de sus cursos.

```js
{ "codigo_departamento": "MAT", "nombre": "Matemáticas", "facultad": "Ciencias Básicas" }
```

### `carreras`

19 carreras, **todas con malla de 10 semestres (5 años)**. No tienen campo `departamento`: es el
mismo código de la carrera, así que el departamento y la facultad se obtienen por `$lookup` sobre
`codigo_carrera`. La malla se derivó de
`Documentacion/Universidad.tex` (16 carreras) y se generó por orden de código para AMU, MEC y PEF;
después se extendió a 10 semestres con `script/ExtenderMallas.py` (campo `fuente_malla`).
Los cursos de titulación (Seminario de Titulación I/II, Tesis I, etc.) aún no tienen código en el
catálogo: por ahora el cierre se hace con `CIC102 Práctica Profesional` en el semestre 9.
El `.tex` se regenera desde esta colección con `script/GenerarMallasTex.py`, así que ambos quedan
siempre iguales.

```js
{
  "codigo_carrera": "INF",
  "nombre": "Ingeniería Civil Informática",
  "duracion_semestres": 10,
  "creditos_totales": 990,
  "malla": [ { "semestre": 1, "cursos": ["MAT103", "MAT115", "CIC100", "INF100", "CIC101"] } ],
  "fuente_malla": "Universidad.tex"
}
```

### `funcionarios` (colección nueva, esquema propuesto)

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
`dedicaciones.csv`, `dias` el catálogo `dias.csv`, y `facultad`/`unidad` usan los mismos nombres que
`courses.facultad` y `courses.departamento`. `sueldo` es un entero en pesos.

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

`Plantillas/` contiene plantillas de un solo documento (`Alumno.js`, `Docente.js` y `Funcionario.js`).
Se copia la plantilla, se editan los datos siguiendo este estándar y se ejecuta con mongosh.
Antes de ejecutar, borra el `deleteMany({})` final si solo quieres insertar.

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
`carreras`), y `--seed N` hace el resultado reproducible.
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

`Base Datos/Consultas.js` reúne 8 consultas de solo lectura sobre el esquema normalizado:
resumen por carrera, tasa de reprobación por curso, cursos sin demanda, fraternidades y deportes,
carga docente, qué docente le hizo clase a un alumno (join por código + año + semestre), un reporte
con `$facet` y dotación/sueldos de funcionarios.

## 10. Migración al estándar: ya aplicada

`script/MigrarEstandares.py` convirtió los `.js` antiguos a este estándar y se recargó la base
`university`. La validación queda en 0 problemas. El script se conserva como referencia del remapeo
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

Pendiente menor (no afecta la validación): las fraternidades `Los Maestroa` y `Valde de Carnada`
tienen posible error de ortografía y están marcadas en el catálogo para revisarlas.

## 11. Refactorización a entidades (aplicada)

`script/RefactorEntidades.py` (migración de una sola vez, conservada como referencia) creó las
colecciones `departamentos` y `carreras`, y dejó `courses`, `students` y `docentes` referenciando
por código, como se describe en las secciones 6 y 7. `Catalogos/carreras.csv` se eliminó: la fuente
de verdad de las carreras es `Base Datos/Carreras.js`.

Pendientes de esta etapa:

- Los cursos de titulación no tienen código en el catálogo; al agregarlos habrá que incorporarlos
  al cierre de las mallas (hoy el cierre usa `CIC102 Práctica Profesional`).
- AMU, MEC y PEF tienen malla generada por orden de código, no la oficial del `.tex`.
- Los semestres 7 a 10 se completaron con tronco común y electivos de la misma facultad, no con una
  malla oficial revisada por carrera.

## 11.1 Mallas de 10 semestres (aplicado)

`script/ExtenderMallas.py` extendió las 19 mallas a 10 semestres (5 años), con 6 cursos por semestre,
sin cursos repetidos y con `CIC102 Práctica Profesional` en el semestre 9.
`script/GenerarMallasTex.py` regenera la sección "Carreras Universitarias" del `.tex` desde la
colección `carreras` (formato `mallasection` + `semestrebox`), así el documento y la base no se
desincronizan. El catálogo de idiomas ya tiene 10 niveles.

## 13. Ofertas e inscripciones (aplicado)

`script/CrearOfertasInscripciones.py` separó los cursos embebidos de alumnos y docentes en dos
colecciones: `ofertas` (1.385, una por sección, con su ID `codigo_curso-anio-semestre-seccion`) e
`inscripciones` (3.569). Alumnos y docentes quedaron solo con su perfil.
`script/EsquemasMongo.py` aplica `$jsonSchema` e índices a todas las colecciones (RUT e IDs únicos,
índices multikey y compuestos para las consultas habituales). El recálculo es incremental por alumno
con `RecalcularPromedios.py --rut RUT`.

## 12. Sistema de calificaciones (aplicado)

`script/AgregarCalificaciones.py` (migración de una sola vez) asignó un docente a cada oferta que los
alumnos cursaron (creando 15 docentes nuevos del pool, quedando 36), agregó el esquema de evaluación
a todas las ofertas y generó las notas y promedios de los 200 alumnos coherentes con su estado.
Las reglas están en la sección 6.1. El pool de docentes quedó ampliado a 123 nombres para cubrir
todos los departamentos.
