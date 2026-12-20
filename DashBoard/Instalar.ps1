param(
    [string]$GrafanaVersion = "13.4.0",
    [string]$PluginVersion = "0.5.0",
    [switch]$Forzar
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

$Raiz = $PSScriptRoot
$Bin = Join-Path $Raiz ".bin"
$Descargas = Join-Path $Bin "descargas"
$GrafanaDir = Join-Path $Bin "grafana"
$PluginsDir = Join-Path $Bin "plugins"
New-Item -ItemType Directory -Force $Descargas, $PluginsDir | Out-Null

if ($Forzar -and (Test-Path $GrafanaDir)) { Remove-Item $GrafanaDir -Recurse -Force }
if (-not (Test-Path (Join-Path $GrafanaDir "bin\grafana.exe"))) {
    $zip = Join-Path $Descargas "grafana-$GrafanaVersion.zip"
    if (-not (Test-Path $zip)) {
        Write-Host "Descargando Grafana OSS $GrafanaVersion (~500 MB)..."
        Invoke-WebRequest "https://dl.grafana.com/oss/release/grafana-$GrafanaVersion.windows-amd64.zip" -OutFile $zip
    }
    Write-Host "Extrayendo Grafana..."
    $tmp = Join-Path $Bin "tmp"
    if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
    Expand-Archive $zip -DestinationPath $tmp
    $interno = Get-ChildItem $tmp -Directory | Select-Object -First 1
    Move-Item $interno.FullName $GrafanaDir
    Remove-Item $tmp -Recurse -Force
}

$PluginDir = Join-Path $PluginsDir "haohanyang-mongodb-datasource"
if ($Forzar -and (Test-Path $PluginDir)) { Remove-Item $PluginDir -Recurse -Force }
if (-not (Test-Path $PluginDir)) {
    $base = "https://github.com/haohanyang/mongodb-datasource/releases/download/v$PluginVersion"
    $zip = Join-Path $Descargas "haohanyang-mongodb-datasource-$PluginVersion.zip"
    Write-Host "Descargando plugin MongoDB $PluginVersion..."
    Invoke-WebRequest "$base/haohanyang-mongodb-datasource-$PluginVersion.zip" -OutFile $zip
    $sha = (Invoke-WebRequest "$base/haohanyang-mongodb-datasource-$PluginVersion.zip.sha1").Content
    if ($sha -is [byte[]]) { $sha = [Text.Encoding]::UTF8.GetString($sha) }
    $esperado = ($sha.Trim() -split "\s+")[0]
    $real = (Get-FileHash $zip -Algorithm SHA1).Hash
    if ($esperado -and $real -ne $esperado) { throw "SHA1 del plugin no coincide ($real != $esperado)" }
    Expand-Archive $zip -DestinationPath $PluginsDir
    if (-not (Test-Path $PluginDir)) {
        $extraido = Get-ChildItem $PluginsDir -Directory | Where-Object { Test-Path (Join-Path $_.FullName "plugin.json") } | Select-Object -First 1
        Move-Item $extraido.FullName $PluginDir
    }
}

$claveArchivo = Join-Path $Raiz ".admin-password"
if (-not (Test-Path $claveArchivo)) {
    $clave = -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 16 | ForEach-Object { [char]$_ })
    Set-Content $claveArchivo $clave -NoNewline
    Write-Host "Clave de admin generada en DashBoard\.admin-password"
}

Write-Host "Instalacion lista. Ejecuta .\Iniciar.ps1"
