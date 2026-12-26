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
  - (same for `Funcionarios.js`, `Departamentos.js`, `Carreras.js`, `Ofertas.js`, `Inscripciones.js`)
  - `mongosh < "Base Datos/University.js"`
- Some commands use legacy helpers (`ISODate`, `ObjectId`, `show dbs`, `show collections`) that `mongosh` supports.
- The path contains a space (`Base Datos`), so quote it when running from a shell.

## Database and collections

- Main database: `university`
- Collections: `students`, `teachers`, `courses`, `staff`, `departments`, `programs`, `offerings`, `enrollments`
- `console.js` is a separate tutorial that uses database `school` and collection `students`. It can be run standalone.

## Data loading order and destructive operations

1. Load seed data first: `Alumnos.js`, `Docentes.js`, `Cursos.js`, `Funcionarios.js`, `Departamentos.js`, `Carreras.js`, `Ofertas.js`, `Inscripciones.js` (order among them does not matter). `CargarDatos.py` loads all eight without mongosh. `EsquemasMongo.py` applies $jsonSchema and indexes afterwards.
2. The seed `.js` files (`Alumnos.js`, `Docentes.js`, `Funcionarios.js`...) end with a `deleteMany({})` on their collection, so running one with mongosh leaves that collection empty (insert-then-wipe). This is intentional for resetting, not a bug; `CargarDatos.py` does not use that line (it clears and inserts itself).
3. `University.js` contains only read-only queries against the already-loaded data.
   `Consultas/` (repo root) holds graded exercises (`01_Basico.js` ... see its `README.md` for the level map). Levels 1-5 are read-only; later levels may write ($out, $merge, migrations) and say so in their header. The old `Base Datos/Consultas.js` was deleted: it is fully covered by levels 3-5.
5. `Validaciones.py` checks data consistency across collections and against the standards (course-code gaps, duplicate course names, catalogs, RUT validity/uniqueness, course references, derived credits, etc.). Run it after seeding: `py "script/Validaciones.py"` (defaults to the official `university` database; add `--db NAME` for another one). Requires `pymongo`.
6. `console.js` uses hardcoded `ObjectId` values for `school.students`. Those IDs will only match if you run the file from scratch on a fresh `school` database.

## Sync courses from Excel

- `Documentacion/Universidad.xlsx` is the source of truth for courses. The sheet `Facultades` lists every course with its code, department, and faculty.
- Run `py "script/SincronizarCursos.py" --dry-run` to preview changes.
- Run `py "script/SincronizarCursos.py" --yes` to insert new courses, update changed ones, and remove MongoDB courses that are no longer in the Excel (it warns if those codes are still referenced in `offerings` or in a `programs` malla).
- Add `--keep-missing` to keep MongoDB courses that are not in the Excel.
- Add `--update-js` to also regenerate `Base Datos/Cursos.js` from the Excel, so re-running the seed script restores the same courses.
- Use `--mongo-only` to list courses present in MongoDB but missing from the Excel.
- New courses get `Créditos: 30` by default (override with `--default-credits`), `electivo` `"no"` (`"si"` for languages) and `pre_requisito` `null`. The Excel does not store `electivo`/`pre_requisito`: they live in `Cursos.js` and MongoDB and the sync preserves them.

## Sync project files to DataGrip

- `script/SincronizarDataGrip.py` copies the MongoDB shell files from `Base Datos/` into the DataGrip console folder so both copies stay identical.
- Run `py "script/SincronizarDataGrip.py" --dry-run` to preview differences.
- Run `py "script/SincronizarDataGrip.py" --yes` to copy changed files.
- Add `--backup` to keep a timestamped backup of the DataGrip files before overwriting.
- The destination folder is never hardcoded: pass `--destino PATH`, set the env var `DATAGRIP_DESTINO`, or let it autodetect the single `%APPDATA%\JetBrains\DataGrip*\consoles\db\*` folder that already holds project files (it stops with a message if it finds none or several). On this machine there is no DataGrip 2026.1 console folder, so pass `--destino` explicitly.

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
- Collections are in **English**, fields in **Spanish** (see `ESTANDARES.md` section 2): `students`, `teachers`, `courses`, `staff`, `departments`, `programs`, `offerings`, `enrollments`. The seed files keep their Spanish names (`Alumnos.js`, `Docentes.js`, `Cursos.js`, `Funcionarios.js`, `Departamentos.js`, `Carreras.js`, `Ofertas.js`, `Inscripciones.js`).
- Collections: `students`, `teachers` (profiles only, no embedded courses), `courses`, `staff`, `departments` (31, with `facultad` embedded), `programs` (19, 10-semester mallas with `IDIOMA-n`/`ELECTIVO` slots), `offerings` (one per section, `id_oferta = codigo_curso-anio-semestre-seccion`, with rut_docentes/modalidad/evaluacion/horarios) and `enrollments` (rut_alumno + id_oferta, with notas/promedio/estado). Joins are direct by `id_oferta`. Course/departamento/carrera codes are `codigo_curso`, `codigo_departamento`, `codigo_carrera` (no bare `codigo` field anywhere). `programs` has no `departamento` field: it is looked up on `codigo_carrera`. `Catalogos/carreras.csv` was removed.
- Allowed values come from `Catalogos/*.csv` (generos, estados_alumno, estados_curso, carreras, becas, fraternidades, deportes, modalidades, dedicaciones, categorias_docente, dias). A legitimate new value is added to the catalog, never as a one-off variant.
- `courses` also has `electivo` (`"si"`/`"no"`: the course can fill an `ELECTIVO` slot of any student) and `pre_requisito` (list of codes or `null`). In a malla a prerequisite must be in an earlier semester when it is in the malla; in `enrollments` a student who took the prerequisite must have passed it in an earlier period. `programs.malla[].cursos` may contain slots `IDIOMA-1..6` and `ELECTIVO` that are not in `courses`.
- Missing data stays `null` (the field is always present). `telefono` is a 9-digit string, `secciones` (docentes) is always a list, RUT is `12345678-K` with a valid check digit and is unique across students AND docentes.
- Students and docentes do NOT have embedded courses: use `enrollments` and `offerings`. Never copy `nombre` or `creditos` from `courses`; use `$lookup`. `creditos_aprobados` and `pga` are derived from inscripciones.
- Grades: the evaluation scheme lives in `offerings.evaluacion` (per offering, transversal to its students); weights must be unique-named, in (0,1] and sum exactly 1. Inscripciones only have `notas` and a derived `promedio`; `estado` is derived from the weighted average (Cursando if grades are missing, Aprobado >= 4.0). Helpers in `Comun.py`: `validar_esquema`, `normalizar_esquema`, `promedio_ponderado`, `estado_desde_notas`, `generar_notas`, `ESQUEMAS`, `calcular_pga`. MongoDB cannot enforce a sum over an array with `$jsonSchema`, so the single scheme per offering + single writer + validator are the guarantee. `EsquemasMongo.py` applies `$jsonSchema` (note: root schemas must declare `_id` or additionalProperties:false rejects it) and unique/multikey/compound indexes.
- Sample data is themed: students are Bob Esponja characters (one franchise per batch), docentes are real historical/public figures with courses in their area.
- Everything in MongoDB must also exist in its `Base Datos/*.js` file (the backup). Never leave data only in the database.
- `ESTANDARES.md` section 10 describes the (already applied) one-time migration to this standard and the manual corrections it included.

## Scripts (`script/`)

- `Comun.py`: shared helpers imported by every script: MongoDB connection (`conectar`, `agregar_args_db`, `exigir_confirmacion`), the collection <-> `.js` map (`COLECCIONES`, `leer_coleccion`, `escribir_coleccion`, `insertar`, `a_bson`), RUT, catalogs (`cargar_catalogos`), `slug` and the grading helpers. New scripts must use these instead of repeating `MongoClient(...)` or `C.leer_js(C.DIR_JS / "X.js")`.
- Connection settings: every script that talks to MongoDB takes `--db` and `--uri`, whose defaults come from the env vars `MONGO_URI` (default `mongodb://localhost:27017`) and `MONGO_DB` (default `university`). No machine-specific path or URI is hardcoded.
- `Validaciones.py [--db NAME]`: checks every standard above, including that a student cannot take the same course in two sections of the same period, and fails if any collection is empty. Exit code 1 if there are problems. Run it after any data change.
- `CargarDatos.py [--db NAME] [--origen DIR]`: loads the eight `.js` files (one per collection) into a database without mongosh (it switches off the old `$jsonSchema`; rerun `EsquemasMongo.py` afterwards). The official `university` database is the default and requires `--yes`; use `--db NAME` for another database.
- `RecalcularPromedios.py [--rut RUT] [--aplicar] [--cargar] [--detalle]`: recomputes enrollments' `promedio` (weighted with the offering's scheme) and `estado`, plus each student's `pga` and `creditos_aprobados`. Idempotent and incremental with `--rut`. Run it after editing notas.
- `EsquemasMongo.py [--db NAME] [--yes]`: applies `$jsonSchema` validators and indexes to all collections. Defaults to `university`, which requires `--yes`.
- `ConstruirMallas.py [--aplicar] [--carrera COD] [--ver]`: rebuilds the 19 mallas with the malla standard (`ESTANDARES.md` section 11.3): 7 ramos per semester in STEM (5-7 elsewhere), `IDIOMA-1..6` slots, labs `CBC101-107` from semester 3 (counts in `Comun.LABS_POR_CARRERA`), 5th year = 3 mandatory courses + 4 `ELECTIVO` slots, no CBC/CIC in non-STEM carreras. Keeps the official semesters 1-6 (`fuente_malla` containing `Universidad.tex`), relaxes prerequisites that an official malla contradicts, and marks courses that no malla uses as `electivo = "si"`. Dry-run by default; after `--aplicar` run `GenerarMallasTex.py --aplicar`, `GenerarInscripciones.py --aplicar` and reload `university`.
- `GenerarInscripciones.py [--aplicar] [--seed N]`: regenerates `offerings` and `enrollments` of every student following his carrera's malla (language option A: one language, 6 levels; option B: two languages, 3 levels each; PIN never takes English). Reuses existing offerings, only fails a course nobody downstream depends on. Run `RecalcularPromedios.py --aplicar` afterwards.
- `RevisarCursos.py --exportar | --importar [--cargar]`: edit `electivo` and `pre_requisito` in a CSV (`Documentacion/RevisionCursos.csv`) and write them back to `Cursos.js` (and MongoDB with `--cargar`).
- `ActualizarExcelCursos.py [--aplicar]`: writes the courses of `Cursos.js` into the sheet `Facultades` of `Universidad.xlsx` (XML patch, keeps charts and other sheets). Close Excel first. Use it when courses are created/renumbered in `Cursos.js` instead of the Excel.
- `GenerarMallasTex.py [--aplicar]`: regenerates the "Carreras Universitarias" section of `Universidad.tex` from the `programs` collection (visual `mallasection`/`semestrebox` format), keeping the document and the DB in sync. Compile with pdflatex afterwards.
- `Plantillas/`: single-document templates to add data by hand (`Alumno.js`, `Docente.js`, `Funcionario.js`). They end with a `deleteMany({})` like the seed files, so remove that line before running them to only insert.
- `NuevoAlumno.py --n N [--carrera COD] [--franquicia F] [--seed S] [--aplicar] [--cargar]`: generates students from `rut.csv` + `Catalogos/nombres_alumnos.csv` + the catalogs, with courses taken from the carrera's `malla` and derived credits. Dry-run by default; `--aplicar` appends to `Alumnos.js`, `--cargar` also inserts into MongoDB.
- `NuevoDocente.py --n N [--tipo cientifico|ficticio] [--prefijo PRE] [--seed S] [--aplicar] [--cargar]`: generates docentes from `Catalogos/nombres_docentes.csv` (famous scientists + fictional doctors), with courses of their area, consistent horarios and publicaciones. Same dry-run/apply semantics. Both generators exclude RUTs already used by students, docentes AND funcionarios.
- `.opencode/skills/agregar-datos/SKILL.md`: step-by-step workflow for adding students/docentes/funcionarios/courses (generator, templates, catalogs, validation checklist).
- `SincronizarCursos.py`, `SincronizarDataGrip.py`: see below.
- Root CSVs: `rut.csv` (pool of valid RUTs, git-ignored) and `Docentes.csv` (name + RUT of each docente, kept in sync by the migration). The obsolete `Cursos.csv` was deleted; the Excel is the only source of truth for courses.
- `staff` (administrative staff) is a newer collection: seed data in `Base Datos/Funcionarios.js` (4 people), template `Plantillas/Funcionario.js`, catalogs `cargos_funcionario.csv` and `tipos_contrato.csv`, and it is covered by `CargarDatos.py` and `Validaciones.py`. Its schema is still a proposal (ESTANDARES.md section 7).

## Conventions and quirks

- The `.js` files are generated/rewritten by scripts with a fixed format (4-space indent, one `/*----*/` separator between documents, `// Nombre` above each person). Edit by hand if you must, but keep valid JSON-like syntax; `Comun.leer_js` also accepts comments, trailing commas, single quotes and `ISODate(...)`.
- Course codes are referenced (not formally) from `offerings.codigo_curso` and `programs.malla[].cursos`; MongoDB does not enforce these references, so the validator is what keeps them consistent. When the Excel renumbers courses, `offerings` and the `programs` mallas must be remapped by name (the old `MigrarEstandares.py` migration did it by name; see git history).
- Students and docentes have no `cursos` array: it was split into `offerings` + `enrollments`. A `cursos` key in a student/docente is a validation error. The only `cursos` arrays left are `programs.malla[].cursos` (codes) and the in-memory structures of the generators.
- The one-time migrations (`MigrarEstandares.py`, `RenombrarCodigos.py`, `RefactorEntidades.py`, `AgregarCalificaciones.py`, `CrearOfertasInscripciones.py`, `ExtenderMallas.py`; `DistribuirLabs.py` was never committed) were removed from the working tree; they only exist in git history and read the OLD embedded format.
- `mongosh` is not on this machine's PATH; use `CargarDatos.py` and pymongo for scripted checks. In the agent's shell `py` may not resolve either; `python` works (`py` is the launcher the user types).
- Console output on Windows may show garbled accents; run Python with `py -X utf8` or read files with an explicit UTF-8 encoding.

## Documentation

- `Documentacion/Universidad.tex` is the LaTeX report source. Build artifacts (`*.aux`, `*.log`, `*.synctex.gz`, `*.toc`) are already ignored by `.gitignore`.
