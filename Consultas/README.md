# Consultas por niveles

Ejercicios de MongoDB sobre la base `university`, ordenados de lo más simple a ingeniería de datos.
Cada archivo es un script de `mongosh` con consultas numeradas (`1.1`, `1.2`...), comentadas y de **una sola expresión**,
para ejecutarlas completas o copiar una sola en DataGrip.

```powershell
mongosh < "Consultas/01_Basico.js"
```

Los niveles 1 al 5 son **solo lectura**. A partir del nivel 6 hay archivos que escriben datos
(`$out`, `$merge`, migraciones) y lo indican en su encabezado.

## Mapa de niveles

| Nivel | Archivo | Estado | Contenido |
|---|---|---|---|
| 1 | `01_Basico.js` | Listo (40) | `find`, `findOne`, proyección, `sort`, `limit`, `countDocuments`, `distinct` |
| 2 | `02_Filtros.js` | Listo (57) | Comparación, lógicos, nulos, anidados, arrays, `$regex`, fechas, `$expr`, paginación |
| 3 | `03_Agregacion_Basica.js` | Listo (42) | `$match`, `$group`, `$project`, `$addFields`, `$unwind`, `$sortByCount`, operadores de expresión |
| 4 | `04_Joins.js` | Listo (39) | `$lookup` (simple, con array, con `let` + `pipeline`), joins encadenados, self-join, anti-join, left join, malla curricular, ficha de alumno en una consulta |
| 5 | `05_Analitica.js` | Listo (35) | `$facet`, `$bucket`/`$bucketAuto`, ventanas (`$setWindowFields`: ranking, acumulados, promedios móviles, `$shift`), `$median`/`$percentile`, `$topN`, z-score, pivot, cohortes, `$unionWith`, co-ocurrencia |
| 6 | `06_Extraccion.js` | Pendiente | Datasets planos para BI, vistas (`createView`), `$out` y `$merge`, exportación |
| 7 | `07_Calidad_y_Rendimiento.js` | Pendiente | Checks de calidad que devuelven 0 filas si todo está bien, `explain()`, índices |
| 8 | `08_Cargas_Incrementales.js` | Pendiente | Pipelines idempotentes con `$merge`, snapshots, tablas derivadas |
| 9 | `09_Migraciones_CICD.js` | Pendiente | Migraciones versionadas con verificación previa/posterior y rollback, checks para pipelines de CI/CD |

Las 10 agregaciones de `Base Datos/Consultas.js` ya están cubiertas por los niveles 3 al 5: siete en el nivel 4 (cada una lleva la marca
`[antes: Consultas.js n.X]`), la 7 (`$facet`) es la `5.1`, y la 4 (fraternidades) y la 8 (funcionarios) quedaron en `3.10` y `3.37`.
Ese archivo ya se puede eliminar.

`$graphLookup` no se incluyó: el modelo actual no tiene relaciones jerárquicas (prerrequisitos entre cursos, jefaturas) que lo justifiquen.
Si se agregan, tendría su sección en el nivel 5.

## Convenciones

- Una consulta = un encabezado `// N.M - Título` seguido de **una** expresión. Así se pueden ejecutar, copiar o probar de forma individual.
- Los comentarios del `.js` no llevan tildes (igual que el resto de los scripts de `Base Datos/`); los datos sí.
- Un dato faltante se guarda como `null` (el campo siempre existe): "sin beca" es `{ "datos_academicos.becas": null }`.
- En `mongosh`, `find()` muestra 20 documentos por pantalla (`it` para continuar); `.toArray()` los trae todos.
- Se usan `$lookup` y los joins por `id_oferta` descritos en `Documentacion/ESTANDARES.md`; nunca se copian `nombre` ni `creditos` de `courses`.
