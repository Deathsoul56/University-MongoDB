# Agent guidance for University-MongoDB

## Working with the user

- **Only `git commit`/`git push` when the user explicitly asks for it.** Do not commit on your own initiative, even after finishing a task. Leave the changes in the working tree and offer to commit instead.

## What this repo is

A MongoDB academic exercise (non-relational DB for a fictional university). There is no package manager, build step, test suite, or CI. Seed data lives in `Base Datos/`, utility scripts live in `script/`, and the report source lives in `Documentacion/`.

## How to run the scripts

- Scripts are written for the MongoDB shell (`mongosh` or the legacy `mongo` shell). Run with:
  - `mongosh < "Base Datos/Alumnos.js"`
  - `mongosh < "Base Datos/Docentes.js"`
  - `mongosh < "Base Datos/Cursos.js"`
  - `mongosh < "Base Datos/University.js"`
- Some commands use legacy helpers (`ISODate`, `ObjectId`, `show dbs`, `show collections`) that `mongosh` supports.
- The path contains a space (`Base Datos`), so quote it when running from a shell.

## Database and collections

- Main database: `university`
- Collections: `students`, `docentes`, `courses`
- `console.js` is a separate tutorial that uses database `school` and collection `students`. It can be run standalone.

## Data loading order and destructive operations

1. Load seed data first: `Alumnos.js`, `Docentes.js`, `Cursos.js`, `Funcionarios.js`, `Departamentos.js`, `Carreras.js` (order among them does not matter). `CargarDatos.py` loads all six without mongosh.
2. `Docentes.js` ends with `db.docentes.deleteMany({})`, so the `docentes` collection is always empty after the script finishes. Re-running it just repeats the insert-then-wipe cycle. This appears to be intentional for resetting, not a bug.
3. `University.js` and `Consultas.js` contain only read-only queries and aggregations against the already-loaded data (`Consultas.js` has 10 aggregation examples: $group, $lookup, $unwind, $facet).
4. `Funcionarios.js` follows the same pattern (insertMany + deleteMany at the end) for the `funcionarios` collection.
5. `Validaciones.py` checks data consistency across collections and against the standards (course-code gaps, duplicate course names, catalogs, RUT validity/uniqueness, course references, derived credits, etc.). Run it after seeding: `py "script/Validaciones.py"` (add `--db university_test` for a test database). Requires `pymongo`.
6. `console.js` uses hardcoded `ObjectId` values for `school.students`. Those IDs will only match if you run the file from scratch on a fresh `school` database.

## Sync courses from Excel

- `Documentacion/Universidad.xlsx` is the source of truth for courses. The sheet `Facultades` lists every course with its code, department, and faculty.
- Run `py "script/SincronizarCursos.py" --dry-run` to preview changes.
- Run `py "script/SincronizarCursos.py" --yes` to insert new courses, update changed ones, and remove MongoDB courses that are no longer in the Excel (it warns if those codes are still referenced in `students` or `docentes`).
- Add `--keep-missing` to keep MongoDB courses that are not in the Excel.
- Add `--update-js` to also regenerate `Base Datos/Cursos.js` from the Excel, so re-running the seed script restores the same courses.
- Use `--mongo-only` to list courses present in MongoDB but missing from the Excel.
- New courses get `Créditos: 30` by default (override with `--default-credits`).

## Sync project files to DataGrip

- `script/SincronizarDataGrip.py` copies the MongoDB shell files from `Base Datos/` into the DataGrip console folder so both copies stay identical.
- Run `py "script/SincronizarDataGrip.py" --dry-run` to preview differences.
- Run `py "script/SincronizarDataGrip.py" --yes` to copy changed files.
- Add `--backup` to keep a timestamped backup of the DataGrip files before overwriting.

## Dashboard (Grafana)

- `DashBoard/` contains a standalone Grafana OSS setup (no Docker) with the community MongoDB plugin, anonymous read-only access (no login) and file provisioning. See `DashBoard/README.md`.
- Setup/run: `DashBoard\Instalar.ps1` once, then `DashBoard\Iniciar.ps1` (port 3000). `DashBoard/.bin/` and `.admin-password` are git-ignored.
- Dashboards are JSON files in `DashBoard/grafana/dashboards/`; Grafana reloads them in ~10 s. Each panel runs an aggregation pipeline (`targets[0].collection` + `queryText`, JSON) against `university`. Test the pipeline with pymongo before putting it in a panel.
- Selector dashboards (`alumno.json`, `docente.json`) use a query variable (`templating.list`, plugin returns `value`/`text`) and reference it as `"${alumno}"` / `"${docente}"` inside `queryText`. Don't use `?kiosk` on them (it hides variables).

## OpenCode skills

- `.opencode/skills/curriculum-grid/SKILL.md` contains guidance for editing or extending curriculum grids (`mallas curriculares`) in `Documentacion/Universidad.tex`, including changing from 6 to 10 semesters.

## Standards (read before touching data)

`Documentacion/ESTANDARES.md` is the source of truth for naming, types, catalogs, RUT rules and schemas. Summary:

- Field names: `snake_case`, lowercase, no accents, `ñ` -> `ni` (`anio`, `codigo_curso`, `creditos`, `pga`). Same concept, same name in every collection.
- Six collections: `students`, `docentes`, `courses`, `funcionarios`, `departamentos` (30, with `facultad` embedded), `carreras` (19, with per-semester `malla`, all 10 semesters). References are by code: `courses.departamento` = departamento code (= course-code prefix). Course/departamento/carrera codes are `codigo_curso`, `codigo_departamento`, `codigo_carrera` (no bare `codigo` field anywhere), `students.datos_academicos.codigo_carrera` = carrera code, `docentes.datos_academicos.departamento` = departamento code. Names/facultad/malla come via `$lookup`. `carreras` has no `departamento` field: it is the same code, so the departamento/facultad is looked up on `codigo_carrera`. `Catalogos/carreras.csv` was removed; carreras live in `Base Datos/Carreras.js`.
- Allowed values come from `Catalogos/*.csv` (generos, estados_alumno, estados_curso, carreras, becas, fraternidades, deportes, modalidades, dedicaciones, categorias_docente, dias). A legitimate new value is added to the catalog, never as a one-off variant.
- Missing data stays `null` (the field is always present). `telefono` is a 9-digit string, `secciones` (docentes) is always a list, RUT is `12345678-K` with a valid check digit and is unique across students AND docentes.
- `students.cursos[]` and `docentes.cursos[]` store only `codigo_curso` plus their own data (`anio`, `semestre`, `seccion(es)`, `estado`/`modalidad`). Never copy `nombre` or `creditos` from `courses`; use `$lookup`. `creditos_aprobados` is derived from the approved courses.
- Grades: the evaluation scheme lives in `docentes.cursos[].evaluacion` (per course+year+semester, transversal to its students); weights must be unique-named, in (0,1] and sum exactly 1. Students only have `notas` and a derived `promedio`; `estado` is derived from the weighted average (Cursando if grades are missing, Aprobado >= 4.0). Helpers in `Comun.py`: `validar_esquema`, `normalizar_esquema`, `promedio_ponderado`, `estado_desde_notas`, `generar_notas`, `ESQUEMAS`. MongoDB cannot enforce a sum over an array with `$jsonSchema`, so the single scheme per offering + single writer + validator are the guarantee.
- Sample data is themed: students are Bob Esponja characters (one franchise per batch), docentes are real historical/public figures with courses in their area.
- Everything in MongoDB must also exist in its `Base Datos/*.js` file (the backup). Never leave data only in the database.
- `ESTANDARES.md` section 10 describes the (already applied) one-time migration to this standard and the manual corrections it included.

## Scripts (`script/`)

- `Comun.py`: shared helpers (RUT, catalogs, reading/writing the `.js` files). Imported by the other scripts.
- `Validaciones.py [--db NAME]`: checks every standard above. Exit code 1 if there are problems. Run it after any data change.
- `CargarDatos.py --db NAME [--origen DIR]`: loads the three `.js` files into a database without mongosh. Use `--db university_test` to try changes safely; `--db university` needs `--yes`.
- `MigrarEstandares.py [--salida DIR | --aplicar]`: one-time migration of the old `.js` format to the standard (dry-run by default).
- `RefactorEntidades.py [--aplicar]`: one-time migration that created `departamentos`/`carreras` and switched the other collections to code references. Kept for reference; its inputs are the pre-refactor files.
- `AgregarCalificaciones.py [--aplicar] [--seed N]`: one-time migration that assigned a docente to every offering students took (creating 15 docentes, 36 total), added the evaluation scheme to all offerings and generated students' notas/promedio. Kept for reference.
- `RecalcularPromedios.py [--aplicar] [--cargar] [--detalle]`: recomputes every student's course `promedio` (weighted with the docente's scheme), derived `estado`, and the student's `pga` (credit-weighted average over completed courses, via `Comun.calcular_pga`), in `Alumnos.js` and optionally MongoDB. Idempotent; dry-run by default. Run it after editing notas.
- `ExtenderMallas.py [--aplicar]`: extends all carreras' mallas to 10 semesters (5 years), dedupes courses and puts `CIC102 Práctica Profesional` in semester 9.
- `GenerarMallasTex.py [--aplicar]`: regenerates the "Carreras Universitarias" section of `Universidad.tex` from the `carreras` collection (visual `mallasection`/`semestrebox` format), keeping the document and the DB in sync. Compile with pdflatex afterwards.
- `Plantillas/`: single-document templates to add data by hand (`Alumno.js`, `Docente.js`, `Funcionario.js`). They end with a `deleteMany({})` like the seed files, so remove that line before running them to only insert.
- `NuevoAlumno.py --n N [--carrera COD] [--franquicia F] [--seed S] [--aplicar] [--cargar]`: generates students from `rut.csv` + `Catalogos/nombres_alumnos.csv` + the catalogs, with courses taken from the carrera's `malla` and derived credits. Dry-run by default; `--aplicar` appends to `Alumnos.js`, `--cargar` also inserts into MongoDB.
- `NuevoDocente.py --n N [--tipo cientifico|ficticio] [--prefijo PRE] [--seed S] [--aplicar] [--cargar]`: generates docentes from `Catalogos/nombres_docentes.csv` (famous scientists + fictional doctors), with courses of their area, consistent horarios and publicaciones. Same dry-run/apply semantics. Both generators exclude RUTs already used by students, docentes AND funcionarios.
- `.opencode/skills/agregar-datos/SKILL.md`: step-by-step workflow for adding students/docentes/funcionarios/courses (generator, templates, catalogs, validation checklist).
- `SincronizarCursos.py`, `SincronizarDataGrip.py`: see below.
- Root CSVs: `rut.csv` (pool of valid RUTs, git-ignored) and `Docentes.csv` (name + RUT of each docente, kept in sync by the migration). The obsolete `Cursos.csv` was deleted; the Excel is the only source of truth for courses.
- `funcionarios` (administrative staff) is a newer collection: seed data in `Base Datos/Funcionarios.js` (4 people), template `Plantillas/Funcionario.js`, catalogs `cargos_funcionario.csv` and `tipos_contrato.csv`, and it is covered by `CargarDatos.py` and `Validaciones.py`. Its schema is still a proposal (ESTANDARES.md section 7).

## Conventions and quirks

- The `.js` files are generated/rewritten by scripts with a fixed format (4-space indent, one `/*----*/` separator between documents, `// Nombre` above each person). Edit by hand if you must, but keep valid JSON-like syntax; `Comun.leer_js` also accepts comments, trailing commas, single quotes and `ISODate(...)`.
- Course codes are duplicated in `students.cursos.codigo_curso`, `docentes.cursos.codigo_curso` and `courses.codigo_curso`; they are not formally referenced, so the validator is what keeps them consistent. When the Excel renumbers courses, students/docentes must be remapped by name (see `MigrarEstandares.py` for how it was done).
- `students.cursos` is an embedded array per student, not a separate collection.
- `mongosh` is not on this machine's PATH; use `CargarDatos.py` and pymongo for scripted checks.
- Console output on Windows may show garbled accents; run Python with `py -X utf8` or read files with an explicit UTF-8 encoding.

## Documentation

- `Documentacion/Universidad.tex` is the LaTeX report source. Build artifacts (`*.aux`, `*.log`, `*.synctex.gz`, `*.toc`) are already ignored by `.gitignore`.
