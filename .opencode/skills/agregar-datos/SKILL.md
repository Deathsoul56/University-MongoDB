---
name: agregar-datos
description: Use when adding or generating students, docentes, funcionarios or courses in this University-MongoDB project (e.g. "agrega 3 alumnos", "nuevo docente", "agrega un curso", "crea un funcionario"). Covers the fast generator script, the manual templates and the catalogs/RUT rules.
---

# Agregar datos al proyecto University-MongoDB

Antes de tocar datos, lee `Documentacion/ESTANDARES.md` (fuente de verdad) y el resumen en `AGENTS.md`.
Regla de oro: **todo dato que esté en MongoDB debe quedar también en su archivo `.js` de respaldo**.

## 1. Alumnos: camino rápido (script)
```powershell
py "script/NuevoAlumno.py" --n 3                              # simulación, no escribe nada
py "script/NuevoAlumno.py" --n 2 --franquicia Marvel --aplicar
py "script/NuevoAlumno.py" --n 1 --carrera INF --anio-ingreso 2022 --aplicar --cargar
```

- Toma RUTs libres de `rut.csv`, nombres de `Catalogos/nombres_alumnos.csv` y valores de `Catalogos/*.csv`.
- `--aplicar` agrega los documentos a `Base Datos/Alumnos.js`. `--cargar` además los inserta en MongoDB.
- `--seed N` hace el resultado reproducible. `--semestres N` controla cuántos semestres cursó (sus inscripciones se agregan a `Inscripciones.js`).
- Sin `--aplicar` solo imprime: úsalo primero para revisar.
- Después de aplicar: `py "script/Validaciones.py"` debe dar 0 problemas.

Si se acaban los nombres del pool, agrega más a `nombres_alumnos.csv` (columnas `nombre,franquicia`),
respetando una franquicia por lote. Si se acaban los RUTs, agrega más a `rut.csv`.

## 1b. Docentes: camino rápido (script)

```powershell
py "script/NuevoDocente.py" --n 3                             # simulación
py "script/NuevoDocente.py" --n 2 --tipo cientifico --aplicar
py "script/NuevoDocente.py" --n 1 --prefijo FIS --aplicar --cargar
```

Consume `Catalogos/nombres_docentes.csv` (`nombre,prefijo,tipo`: científicos famosos y doctores
ficticios como Dr. House o Dr. Doom). El `prefijo` define el área y por tanto los cursos que dicta.
Genera horarios coherentes con esos cursos y una publicación. Los cursos se guardan como ofertas
en `Ofertas.js` (y se insertan en `offerings` con `--cargar`). Mismas reglas de `--aplicar`/`--cargar`
y validación posterior.

## 2. Alumnos y docentes: camino manual (plantillas)

`Plantillas/Alumno.js` y `Plantillas/Docente.js` tienen un documento completo de ejemplo.
Copia el archivo, edítalo y ejecútalo con mongosh. **Borra el `deleteMany({})` final** si solo quieres
insertar (las plantillas lo traen porque imitan a los archivos de datos).

Después de editar un `.js` a mano, recarga y valida:
```powershell
py "script/CargarDatos.py" --db university_test   # primero en una base de prueba
py "script/Validaciones.py" --db university_test
py "script/CargarDatos.py" --db university --yes  # solo cuando valide
py "script/Validaciones.py"
```

## 3. Cursos: siempre desde el Excel

No agregues cursos a mano en `Cursos.js`: edita `Documentacion/Universidad.xlsx` (hoja `Facultades`) y luego:
```powershell
py "script/SincronizarCursos.py" --dry-run
py "script/SincronizarCursos.py" --yes --update-js
```
El código debe ser prefijo de letras + número >= 100, sin dejar huecos dentro del prefijo.
El prefijo del curso ES el código del departamento (colección `departments`), así que un prefijo
nuevo requiere agregar ese departamento a `Base Datos/Departamentos.js`.
Cada curso tiene además `electivo` (`"si"`/`"no"`: puede ocupar un cupo `ELECTIVO` de cualquier alumno;
los idiomas son `"si"`) y `pre_requisito` (lista de códigos o `null`). Viven solo en `Cursos.js` y MongoDB, no
en el Excel; `SincronizarCursos.py` los conserva y un curso nuevo parte con `"no"` y `null`. Se editan en
`Documentacion/RevisionCursos.csv` con `py "script/RevisarCursos.py" --exportar` / `--importar --cargar`.
Un curso nuevo solo cuenta para los alumnos si está en una malla (`ConstruirMallas.py`) o si es electivo.
Si creaste cursos directamente en `Cursos.js`, refléjalos en el Excel con
`py "script/ActualizarExcelCursos.py" --aplicar` (con el Excel cerrado).
Si renumeras códigos, revisa las referencias en `offerings.codigo_curso` y en las mallas
de `programs` (el remapeo por nombre lo hizo la migración antigua `MigrarEstandares.py`, que está solo en el historial de git y trabajaba
sobre el formato antiguo con cursos embebidos).

## 4. Funcionarios

Colección `staff` (personal administrativo), con datos de ejemplo en
`Base Datos/Funcionarios.js`, plantilla en `Plantillas/Funcionario.js` y catálogos
`cargos_funcionario.csv` y `tipos_contrato.csv`. Su esquema (ESTANDARES.md sección 7) aún es una
propuesta. `CargarDatos.py` y `Validaciones.py` ya la cubren; no hay generador automático todavía.

## 5. Consultas de ejemplo

`Base Datos/University.js` tiene consultas básicas y `Consultas/` los ejercicios por niveles (de `find()`
a analítica), todos de solo lectura en los niveles 1 a 5. Ver `Consultas/README.md`.

## 6. Calificaciones, ofertas e inscripciones

El esquema de evaluación va en `offerings.evaluacion` y las notas en `enrollments.notas`, con
`promedio` y `estado` derivados. La `id_oferta` es `codigo_curso-anio-semestre-seccion`, así el join
alumno ↔ oferta ↔ docente es directo. Alumnos y docentes NO tienen cursos embebidos.

Si agregas una oferta nueva, dale un esquema cuyas ponderaciones sumen 1 (`Comun.ESQUEMAS` tiene tres
listos, o `Comun.normalizar_esquema()` normaliza pesos crudos). Si agregas una inscripción, sus notas
deben referenciar las evaluaciones de ese esquema; `Comun.generar_notas()` las crea coherentes con el
estado. Nunca escribas `promedio` ni `pga` a mano: se recalculan con
`py "script/RecalcularPromedios.py" --rut RUT --aplicar --cargar` (incremental por alumno).

Después de cargar datos, aplica validación e índices en la base con `script/EsquemasMongo.py`.

## 7. Checklist antes de terminar

- [ ] RUT válido (módulo 11) y único frente a alumnos y docentes.
- [ ] Valores solo de los catálogos; si falta uno legítimo, se agrega al CSV del catálogo.
- [ ] Alumnos y docentes sin clave `cursos`: los cursos van en `offerings` e `enrollments` (nunca `nombre` ni `creditos`).
- [ ] `creditos_aprobados` coherente con los cursos aprobados (el generador lo calcula solo).
- [ ] `py "script/Validaciones.py"` en 0 problemas.
- [ ] El dato quedó en el `.js`, no solo en MongoDB.
