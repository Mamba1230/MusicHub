# Downloads ciadpi.exe (ByeDPI, MIT license) into byedpi\ before the build.
# Called from build-release.ps1; can also be run by hand:  .\scripts\fetch-byedpi.ps1
# NOTE: keep this file ASCII-only (Windows PowerShell 5.1 misreads UTF-8 without BOM).
# If the download fails, put ciadpi.exe and LICENSE into byedpi\ manually
# (https://github.com/hufrea/byedpi/releases).

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$root = Split-Path -Parent $PSScriptRoot
$dir  = Join-Path $root 'byedpi'
$exe  = Join-Path $dir 'ciadpi.exe'

if (Test-Path $exe) { Write-Host 'byedpi\ciadpi.exe already exists - skipping download.'; return }
New-Item -ItemType Directory -Force -Path $dir | Out-Null

$headers = @{ 'User-Agent' = 'MusicHub-build' }
$rel = Invoke-RestMethod -Uri 'https://api.github.com/repos/hufrea/byedpi/releases/latest' -Headers $headers
Write-Host ('ByeDPI release: ' + $rel.tag_name)

# Find the Windows x64 archive by name pattern (exact asset names may change).
$asset = $rel.assets | Where-Object { $_.name -match 'w64|win' -and $_.name -match 'x86_64|x64|amd64' -and $_.name -match '\.zip$' } | Select-Object -First 1
if (-not $asset) { $asset = $rel.assets | Where-Object { $_.name -match 'w64|win' -and $_.name -match '\.zip$' } | Select-Object -First 1 }
if (-not $asset) {
    throw ('No Windows archive in release ' + $rel.tag_name + '. Download it manually and put ciadpi.exe into ' + $dir)
}
Write-Host ('Downloading ' + $asset.name)
$tmp = Join-Path ([IO.Path]::GetTempPath()) ('byedpi-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null
try {
    $zip = Join-Path $tmp $asset.name
    Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $zip -Headers $headers
    Expand-Archive -Path $zip -DestinationPath $tmp -Force
    $found = Get-ChildItem -Path $tmp -Recurse -Filter '*.exe' | Where-Object { $_.Name -match 'ciadpi|byedpi' } | Select-Object -First 1
    if (-not $found) { throw 'ciadpi.exe not found inside the archive' }
    Copy-Item -Force $found.FullName $exe
} finally {
    Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
}

# Keep the MIT license text next to the binary (required when redistributing).
try {
    Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/hufrea/byedpi/main/LICENSE' -OutFile (Join-Path $dir 'LICENSE') -Headers $headers
} catch {
    Write-Warning ('Could not download the ByeDPI LICENSE - put it into ' + $dir + ' manually.')
}

Write-Host ('OK: ' + $exe) -ForegroundColor Green