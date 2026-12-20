# Dashboard (Grafana + MongoDB)

MVP de dashboard para mostrar estadisticas de la base `university`. Grafana OSS corre como proceso standalone en Windows
(sin Docker), se conecta a MongoDB con el plugin comunitario [`haohanyang-mongodb-datasource`](https://github.com/haohanyang/mongodb-datasource)
y queda accesible en la red interna **sin login** (los visitantes anonimos tienen rol `Viewer`, solo lectura).

## Uso rapido

```powershell
cd DashBoard
.\Instalar.ps1     # una sola vez: descarga Grafana OSS y el plugin a DashBoard\.bin (~500 MB)
.\Iniciar.ps1      # levanta Grafana en el puerto 3000
```

- Local: <http://localhost:3000>
- Red interna: `http://<ip-del-equipo>:3000` (el script imprime las IPs). Abrir el puerto en el firewall de Windows (PowerShell como administrador):
  ```powershell
  New-NetFirewallRule -DisplayName "Grafana 3000" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow -Profile Private,Domain
  ```
- Modo pantalla (sin menus, ideal para TV): agregar `?kiosk` a la URL, por ejemplo `http://localhost:3000/d/universidad-resumen?kiosk`.
- MongoDB debe estar corriendo en `127.0.0.1:27017` con la base `university` cargada (`script/CargarDatos.py`).

## Acceso de administracion

Los visitantes no necesitan login. Para editar desde la interfaz entrar en `/login` con usuario `admin` y la clave guardada en
`DashBoard\.admin-password` (se genera en `Instalar.ps1`, esta ignorada por git). Lo recomendable es editar los JSON del repo.

## Estructura

```
DashBoard/
  Instalar.ps1                  descarga Grafana + plugin a .bin/ (ignorado por git)
  Iniciar.ps1                   arranca Grafana con la configuracion del repo
  grafana/
    grafana.ini                 acceso anonimo Viewer, puerto 3000, plugin sin firmar permitido
    provisioning/
      datasources/mongodb.yml   datasource `mongodb-university` -> 127.0.0.1:27017/university
      dashboards/dashboards.yml carga los .json de grafana/dashboards cada 10 s
    dashboards/
      resumen.json              dashboard "Universidad - Resumen general" (pagina de inicio)
      alumnos.json              dashboard "Universidad - Alumnos" (fraternidades, deportes, becas, PGA, etc.)
      alumno.json               "Universidad - Ficha de alumno": selector de alumno + toda su informacion
      docente.json              "Universidad - Ficha de docente": selector de docente + toda su informacion
```

## Fichas con selector (alumno / docente)

`alumno.json` y `docente.json` usan una **variable de dashboard** (`alumno` / `docente`) definida con una consulta a MongoDB que devuelve
`value` (RUT) y `text` ("Nombre (RUT)"). Todas las consultas de los paneles filtran con `"${alumno}"` / `"${docente}"`.
El selector se abre y permite escribir para buscar. Se puede enlazar directo a una persona con `?var-alumno=<RUT>` o `?var-docente=<RUT>`.

- **Ficha de alumno:** datos personales y academicos, financiamiento, fraternidad y deportes, PGA, creditos, avance de la malla, cursos
  aprobados/reprobados/cursando, promedio y cursos por periodo e historial completo (docente, notas por evaluacion, promedio, estado).
- **Ficha de docente:** datos personales y academicos (con departamento y facultad), secciones, cursos, inscripciones atendidas,
  aprobacion y promedio de sus alumnos, publicaciones/obras/premios/proyectos/exposiciones, carga por periodo y detalle por curso.
- **No usar `?kiosk` en estas dos pestañas:** ese modo oculta los selectores. Usar la vista normal.
- Las tablas largas (historial, cursos dictados) tienen alto fijo de 30 filas aprox.; si una persona tiene mas filas, la tabla hace scroll.

## Pestañas (navegacion entre dashboards)

Cada dashboard lleva un enlace de tipo `dashboards` filtrado por la etiqueta `universidad`, que Grafana muestra como botones
arriba a la izquierda. Para agregar una pestaña nueva basta crear otro `.json` en `grafana/dashboards/` con
`"tags": ["universidad"]` y copiar el bloque `links` de un dashboard existente. Los botones tambien aparecen en modo `?kiosk`.
URLs: `/d/universidad-resumen` y `/d/universidad-alumnos`.

## Editar dashboards (con agente o a mano)

- Cada dashboard es un `.json` en `grafana/dashboards/`. Al guardarlo, Grafana lo recarga solo en ~10 s (no hace falta reiniciar).
- Cada panel consulta MongoDB con una agregacion JSON en `targets[0].queryText` (junto a `collection` y `queryLanguage: "json"`).
  Es el mismo estilo de `Base Datos/Consultas.js`.
- Convenciones usadas: las consultas hacen `$project` con `_id: 0`; las tarjetas (stat) devuelven un campo `valor`; los graficos de barras
  y tortas devuelven un campo texto (categoria) y uno numerico; las tablas fijan el orden de columnas con la transformacion `organize`
  (el plugin no garantiza el orden).
- Para cambios de datasource editar `provisioning/datasources/mongodb.yml` y reiniciar Grafana.

## Notas

- El plugin no esta firmado por Grafana Labs; por eso `grafana.ini` incluye `allow_loading_unsigned_plugins`.
- Las versiones se fijan en `Instalar.ps1` (`-GrafanaVersion`, `-PluginVersion`). Usa `-Forzar` para reinstalar.
- MongoDB local no tiene autenticacion. Si se expone a otras maquinas, crear un usuario de solo lectura y configurar
  `authType: username-password`, `username` y `secureJsonData.password` en el datasource.
- Los datos tienen `anio`/`semestre` y no fechas, por eso los paneles usan barras por categoria y se oculta el selector de tiempo.
