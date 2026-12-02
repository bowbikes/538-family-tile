# Renders the seven sketch frames (1920x1080) for slides into sketch\frames\. Windows only: needs Edge and Node.
# Usage: powershell -ExecutionPolicy Bypass -File sketch\render.ps1
# Serves the repo over HTTP on a spare port with ..\serve.mjs, then screenshots each frame with ?shot.
$ErrorActionPreference = 'Stop'
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Microsoft Edge not found' }
$dir  = $PSScriptRoot
$out  = Join-Path $dir 'frames'
$port = 5198
New-Item -ItemType Directory -Force $out | Out-Null

$server = Start-Process node -ArgumentList @((Join-Path $dir '..\serve.mjs'), '--port', $port) -PassThru -WindowStyle Hidden
try {
  for ($i = 0; $i -lt 40; $i++) {
    try { Invoke-WebRequest "http://localhost:$port/sketch/index.html" -UseBasicParsing -TimeoutSec 2 | Out-Null; break } catch { Start-Sleep -Milliseconds 250 }
  }
  $names = @('1-onboarding', '2-family-zone', '3-smart-picks', '4-watch-party-plan', '5-watch-party-live', '6-nudges-share', '7-nudges-come-back')
  for ($s = 1; $s -le $names.Count; $s++) {
    $png = Join-Path $out ($names[$s - 1] + '.png')
    if (Test-Path $png) { Remove-Item $png }
    $edgeArgs = @('--headless=new', '--disable-gpu', '--hide-scrollbars', "--user-data-dir=$env:TEMP\edgeshot-$([guid]::NewGuid())",
                  "--screenshot=$png", '--window-size=1920,1080', '--force-device-scale-factor=1', '--virtual-time-budget=3000',
                  "http://localhost:$port/sketch/index.html?shot&s=$s")
    # Edge logs harmless errors to stderr; PS 5.1 would turn those into terminating errors under Stop.
    $prev = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
    & $edge @edgeArgs 2>&1 | Out-Null
    $ErrorActionPreference = $prev
    # headless Edge returns before its child process writes the file
    for ($w = 0; $w -lt 80 -and -not (Test-Path $png); $w++) { Start-Sleep -Milliseconds 250 }
    if (-not (Test-Path $png)) { throw "not written: $png" }
    Start-Sleep -Milliseconds 400
    "wrote sketch\frames\$($names[$s - 1]).png"
  }
} finally {
  Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
}
