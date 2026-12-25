# University-MongoDB

Proyecto de base de datos no relacional MongoDB para la gestión de información universitaria,
con datos ficticios temáticos (Bob Esponja, Marvel, DC, científicos famosos, etc.).

## Colecciones

- **`students`** (230): perfil del alumno (datos personales, académicos, financiamiento, extracurriculares).
- **`teachers`** (51): perfil del docente y su trayectoria.
- **`courses`** (639): catálogo de asignaturas con `codigo_curso`, departamento, créditos, `electivo` y `pre_requisito`.
- **`staff`** (4): personal administrativo (esquema propuesto).
- **`departments`** (31): departamentos con su facultad embebida.
- **`programs`** (19): carreras con su malla curricular de 10 semestres (cursos y cupos de idioma y electivo).
- **`offerings`** (1.535): una por sección de cada curso dictado, con docente, modalidad,
  esquema de evaluación y horarios. Su `id_oferta` es `codigo_curso-anio-semestre-seccion`.
- **`enrollments`** (4.094): una por alumno y oferta, con notas, promedio y estado.

(Conteos de los `.js` de `Base Datos/`; la base `university` debe cargarse con `CargarDatos.py`.)

Alumnos y docentes no tienen cursos embebidos: el join es directo por `id_oferta`. Los nombres,
créditos, facultad, carrera y malla se obtienen con `$lookup` desde `courses`, `departments` y
`programs`. Las ponderaciones de cada oferta suman 1, y el promedio y el PGA se calculan a partir
de las notas (ponderado por créditos).

## Estructura

```
Base Datos/       Datos de ejemplo en scripts de mongosh (respaldo de lo que hay en MongoDB)
  University.js     Consultas basicas
Consultas/        Ejercicios por niveles, de find() basico a ingenieria de datos (ver Consultas/README.md)
Catalogos/        CSV con los valores permitidos y los pools de nombres tematicos
Plantillas/       Plantillas de un documento para agregar datos a mano
Documentacion/    Universidad.xlsx (fuente de verdad de cursos), Universidad.tex, ESTANDARES.md
script/           Herramientas en Python (pymongo, openpyxl)
DashBoard/        Dashboard de estadisticas en Grafana (ver seccion siguiente)
```

## Dashboard

`DashBoard/` contiene un Grafana OSS standalone (sin Docker) conectado a MongoDB con el plugin comunitario
`haohanyang-mongodb-datasource`. Es de solo lectura y sin login para quien lo visita, pensado para mostrarlo en la red interna.

```powershell
cd DashBoard
.\Instalar.ps1     # una sola vez: descarga Grafana y el plugin a DashBoard\.bin (~500 MB)
.\Iniciar.ps1      # levanta Grafana en http://localhost:3000 (imprime tambien las IPs de red)
```

Pestañas disponibles:

- **Resumen general:** tarjetas con totales, alumnos y PGA por carrera, estados, becas, ofertas por periodo, cursos con mayor reprobacion y carga docente.
- **Alumnos:** genero, facultades, distribucion del PGA, fraternidades, deportes mas populares, becas, cambios de carrera y cuotas impagas.
- **Ficha de alumno:** se elige un alumno y muestra sus datos, financiamiento, actividades, avance de la carrera e historial de cursos con notas.
- **Ficha de docente:** se elige un docente y muestra sus datos, trayectoria, carga por periodo y resultados de sus cursos.

MongoDB debe estar corriendo en `127.0.0.1:27017` con la base `university` cargada. Los dashboards son JSON en
`DashBoard/grafana/dashboards/` y Grafana los recarga solo al guardarlos. Detalles, firewall y modo pantalla en
[`DashBoard/README.md`](DashBoard/README.md).

## Uso rapido

Todos los scripts que usan MongoDB aceptan `--db` y `--uri`. Sus valores por defecto salen de las variables
de entorno `MONGO_URI` (por defecto `mongodb://localhost:27017`) y `MONGO_DB` (por defecto `university`).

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
