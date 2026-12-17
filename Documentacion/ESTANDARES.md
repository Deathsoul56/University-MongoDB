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
| Funcionarios | `Base Datos/Funcionarios.js` | `funcionarios` en Mongo |
| Valores permitidos (deportes, becas, ...) | `Catalogos/*.csv` | |
| RUTs disponibles | `rut.csv` (no se versiona, está en `.gitignore`) | |

Regla: **todo dato que esté en Mongo debe estar también en su `.js`**. Si agregas algo directo en
DataGrip o mongosh, súbelo al `.js` o se perderá al recargar.

## 2. Nombres de campos

- `snake_case`, minúsculas, **sin tildes ni `ñ`** (`ñ` se escribe `ni`): `anio_ingreso`, `creditos`, `codigo`.
- Sin mayúsculas, espacios ni guiones. Las siglas también van en minúscula: `pga`.
- Las colecciones son `students`, `docentes`, `courses`, `funcionarios`, `departamentos` y `carreras`.
- Un mismo concepto se llama igual en todas las colecciones: `codigo` (de curso), `anio`, `semestre`, `seccion`.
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
  - `pga`: número entre 1.0 y 7.0, o `null`.
  - `porcentaje_beca` y `porcentaje_pago_directo`: números entre 0 y 1 que suman 1.
  - Años, semestres, secciones y créditos: enteros.
  - `paginas` (publicaciones): string (`"123-145"`).

## 5. Identificadores: RUT

- Formato `12345678-K`: sin puntos, con guion, dígito verificador en mayúscula.
- El dígito verificador debe ser válido (módulo 11). `Comun.rut_valido()` y `Comun.corregir_rut()`.
- **Único entre todas las personas**: un RUT no puede repetirse en `students` ni entre `students` y `docentes`.
- Los RUTs nuevos salen de `rut.csv` y no deben estar usados en ningún `.js`.

## 6. Referencias entre colecciones (sin duplicar datos)

`students.cursos[]` y `docentes.cursos[]` **solo guardan el código del curso** y los datos propios de esa
inscripción o dictado. El nombre, los créditos, la facultad y el departamento se obtienen de `courses`
(con `$lookup`). Prohibido copiar `nombre` o `creditos` dentro de alumnos o docentes.

Lo mismo para las demás entidades:

- `courses.departamento` es el **código** del departamento (que coincide con el prefijo del código de
  curso). El nombre del departamento y la facultad se obtienen de `departamentos` con `$lookup`.
- `students.datos_academicos` guarda solo `codigo_carrera`; el nombre de la carrera y su malla se
  obtienen de `carreras`. No se repite el nombre de la carrera en el alumno.
- `docentes.datos_academicos.departamento` también es el código del departamento.
- `funcionarios.datos_laborales.facultad` es texto, pero debe ser una facultad que exista en `departamentos`.

- Todo `codigo` debe existir en `courses.codigo`.
- Un alumno no puede tener el mismo curso dos veces en el mismo `anio` y `semestre`.
- Un alumno no puede cursar antes de su `anio_ingreso`.
- `datos_academicos.creditos_aprobados` es **derivado**: suma de `courses.creditos` de sus cursos `Aprobado`.
- Cada horario de un docente debe corresponder a uno de sus `cursos` (mismo `codigo`, `anio`, `semestre`)
  y su `seccion` debe estar en `secciones`.

## 7. Esquema por colección

### `courses`
```js
{ "codigo": "MAT103", "nombre": "Cálculo I", "departamento": "MAT", "creditos": 30 }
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
  "datos_extracurriculares": { "deportes": [ { "nombre", "periodos": ["2022-1"] } ], "fraternidad" },
  "cursos": [ { "codigo", "anio", "semestre", "seccion", "estado" } ]
}
```
`cambios_carrera` (si existe): `{ carrera_anterior, carrera_nueva, anio_cambio, semestre_cambio }`.
`cambios_universidad` (si existe): `{ antigua_universidad, semestre_ingreso }`.

### `docentes`
```js
{
  "rut": "9157739-9",
  "datos_personales": { "nombre", "fecha_nacimiento", "correo", "telefono", "direccion" },
  "datos_academicos": { "anio_contratacion", "departamento", "cargo": [], "dedicacion",
                        "grado_academico", "areas_de_especializacion": [], "categoria" },
  "cursos": [ { "codigo", "anio", "semestre", "secciones": [1, 2], "modalidad" } ],
  "horarios": [ { "dia", "bloque_horario": [1, 2], "codigo", "anio", "semestre", "seccion" } ]
}
```
Las secciones de trayectoria son **opcionales** y solo se agregan cuando el docente las tiene (los
documentos de una colección pueden variar en esto): `publicaciones`, `proyectos_investigacion`,
`direcciones_tesis`, `premios`, `obras`, `exposiciones`, `exposiciones_individuales`,
`participaciones_colectivas`, `observatorios`. Todas en `snake_case` y con `anio` en lugar de `año`.
Las publicaciones usan `tipo_publicacion`.

### `departamentos`

30 departamentos. La facultad va embebida (no hay colección `facultades`: solo serían 7 documentos con
un nombre y ningún atributo propio). El `codigo` coincide con el prefijo de los códigos de sus cursos.

```js
{ "codigo": "MAT", "nombre": "Matemáticas", "facultad": "Ciencias Básicas" }
```

### `carreras`

19 carreras. La malla se derivó de `Documentacion/Universidad.tex` (16 carreras) y se generó por orden
de código para AMU, MEC y PEF, que no tenían malla en el `.tex` (campo `fuente_malla`).
Los cursos de titulación (Seminario de Titulación I/II, Tesis I, etc.) aún no tienen código en el
catálogo y quedaron fuera de la malla: es un pendiente.

```js
{
  "codigo": "INF",
  "nombre": "Ingeniería Civil Informática",
  "departamento": "INF",
  "duracion_semestres": 6,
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

- Los cursos de titulación no tienen código en el catálogo; al agregarlos habrá que completar las
  mallas (hoy solo la de AST los mencionaba).
- AMU, MEC y PEF tienen malla generada por orden de código, no la oficial del `.tex`.
