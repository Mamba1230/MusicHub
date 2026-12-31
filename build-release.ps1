# MusicHub — одна команда сборки релиза.
# Запуск: npm run build:release  (или напрямую: .\build-release.ps1)
# Собирает во временную папку .build-tmp (VS Code её не держит),
# копирует готовый Setup в dist\ и удаляет временную папку.

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$tmp  = Join-Path $root '.build-tmp'

if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }

# ByeDPI (ciadpi.exe, MIT) — скачивается, если ещё не лежит в byedpi\
& (Join-Path $root 'scripts\fetch-byedpi.ps1')

Push-Location $root
try {
    npx electron-builder --win --x64 --config.win.target=nsis --config.directories.output=$tmp
    if ($LASTEXITCODE -ne 0) { throw "electron-builder failed with exit code $LASTEXITCODE" }
} finally {
    Pop-Location
}

$version = (Get-Content (Join-Path $root 'package.json') -Raw | ConvertFrom-Json).version
$src = Join-Path $tmp "MusicHub.Setup.$version.exe"
if (-not (Test-Path $src)) { throw "Setup not found: $src" }

Copy-Item -Force $src (Join-Path $root 'dist')
Remove-Item -Recurse -Force $tmp

Write-Host ''
Write-Host "OK: dist\MusicHub.Setup.$version.exe" -ForegroundColor Green
