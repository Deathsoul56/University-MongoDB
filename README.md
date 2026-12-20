# University-MongoDB

Proyecto de base de datos no relacional MongoDB para la gestión de información universitaria,
con datos ficticios temáticos (Bob Esponja, Marvel, DC, científicos famosos, etc.).

## Colecciones

- **`students`** (200): perfil del alumno (datos personales, académicos, financiamiento, extracurriculares).
- **`docentes`** (36): perfil del docente y su trayectoria.
- **`courses`** (618): catálogo de asignaturas con `codigo_curso`, departamento y créditos.
- **`funcionarios`** (4): personal administrativo (esquema propuesto).
- **`departamentos`** (30): departamentos con su facultad embebida.
- **`carreras`** (19): carreras con su malla curricular de 10 semestres.
- **`ofertas`** (1.385): una por sección de cada curso dictado, con docente, modalidad,
  esquema de evaluación y horarios. Su `id_oferta` es `codigo_curso-anio-semestre-seccion`.
- **`inscripciones`** (3.569): una por alumno y oferta, con notas, promedio y estado.

Alumnos y docentes no tienen cursos embebidos: el join es directo por `id_oferta`. Los nombres,
créditos, facultad, carrera y malla se obtienen con `$lookup` desde `courses`, `departamentos` y
`carreras`. Las ponderaciones de cada oferta suman 1, y el promedio y el PGA se calculan a partir
de las notas (ponderado por créditos).

## Estructura

```
Base Datos/       Datos de ejemplo en scripts de mongosh (respaldo de lo que hay en MongoDB)
  University.js     Consultas basicas
  Consultas.js      8 agregaciones ($group, $lookup, $unwind, $facet)
Catalogos/        CSV con los valores permitidos y los pools de nombres tematicos
Plantillas/       Plantillas de un documento para agregar datos a mano
Documentacion/    Universidad.xlsx (fuente de verdad de cursos), Universidad.tex, ESTANDARES.md
script/           Herramientas en Python (pymongo, openpyxl)
```

## Uso rapido

```powershell
# Cargar todos los datos en una base de prueba y validar
py "script/CargarDatos.py" --db university_test
py "script/Validaciones.py" --db university_test

# Cargar en la base real (reemplaza los datos) y validar
py "script/CargarDatos.py" --db university --yes
py "script/EsquemasMongo.py" --db university --yes
py "script/Validaciones.py"

# Agregar alumnos y docentes generados desde los catalogos
py "script/NuevoAlumno.py" --n 3 --aplicar --cargar
py "script/NuevoDocente.py" --n 2 --tipo cientifico --aplicar --cargar

# Sincronizar cursos desde el Excel
py "script/SincronizarCursos.py" --dry-run
py "script/SincronizarCursos.py" --yes --update-js
```

Los generadores no escriben nada sin `--aplicar`. Todo dato que esté en MongoDB debe quedar también
en su archivo `.js` de respaldo.

## Estándares

`Documentacion/ESTANDARES.md` define los nombres de campo (`snake_case` sin tildes), los tipos,
los catálogos, las reglas de RUT y los esquemas. `AGENTS.md` lo resume para los agentes.
El validador comprueba todo eso y termina con código de salida distinto de 0 si hay problemas.
