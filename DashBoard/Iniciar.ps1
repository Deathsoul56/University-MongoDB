param(
    [int]$Puerto = 3000
)

$ErrorActionPreference = "Stop"

$Raiz = $PSScriptRoot
$Grafana = Join-Path $Raiz ".bin\grafana"
$Exe = Join-Path $Grafana "bin\grafana.exe"
if (-not (Test-Path $Exe)) { throw "Grafana no esta instalado. Ejecuta .\Instalar.ps1 primero." }

$Datos = Join-Path $Raiz ".bin\datos"
New-Item -ItemType Directory -Force (Join-Path $Datos "logs") | Out-Null

$env:GF_PATHS_DATA = $Datos
$env:GF_PATHS_LOGS = Join-Path $Datos "logs"
$env:GF_PATHS_PLUGINS = Join-Path $Raiz ".bin\plugins"
$env:GF_PATHS_PROVISIONING = Join-Path $Raiz "grafana\provisioning"
$env:DASHBOARDS_DIR = Join-Path $Raiz "grafana\dashboards"
$env:GF_DASHBOARDS_DEFAULT_HOME_DASHBOARD_PATH = Join-Path $env:DASHBOARDS_DIR "resumen.json"
$env:GF_SERVER_HTTP_PORT = "$Puerto"

$claveArchivo = Join-Path $Raiz ".admin-password"
if (Test-Path $claveArchivo) { $env:GF_SECURITY_ADMIN_PASSWORD = (Get-Content $claveArchivo -Raw).Trim() }

$ips = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object { $_.IPAddress -notlike "127.*" -and $_.IPAddress -notlike "169.254.*" } |
    Select-Object -ExpandProperty IPAddress
Write-Host "Dashboard local:  http://localhost:$Puerto"
foreach ($ip in $ips) { Write-Host "Dashboard en red: http://${ip}:$Puerto" }
Write-Host "Modo pantalla:    agregar ?kiosk al final de la URL del dashboard"
Write-Host "Admin: usuario 'admin', clave en DashBoard\.admin-password (login en /login)"

& $Exe server --homepath $Grafana --config (Join-Path $Raiz "grafana\grafana.ini")
