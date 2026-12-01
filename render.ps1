# Renders the nine storyboard frames (1920x1080) for slides into frames\. Windows only: needs Edge and Node.
# Usage: powershell -ExecutionPolicy Bypass -File render.ps1
# Serves the folder over HTTP on a spare port, because Chrome/Edge block @font-face files on file:// pages.
$ErrorActionPreference = 'Stop'
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Microsoft Edge not found' }
$dir  = $PSScriptRoot
$out  = Join-Path $dir 'frames'
$port = 5199
New-Item -ItemType Directory -Force $out | Out-Null

$server = Start-Process node -ArgumentList @((Join-Path $dir 'serve.mjs'), '--port', $port) -PassThru -WindowStyle Hidden
try {
  for ($i = 0; $i -lt 40; $i++) {
    try { Invoke-WebRequest "http://localhost:$port/index.html" -UseBasicParsing -TimeoutSec 2 | Out-Null; break } catch { Start-Sleep -Milliseconds 250 }
  }
  $names = @('01-join', '02-family-tile', '03-watch-party', '04-no-spoilers', '05-watching', '06-full-time', '07-voice-note', '08-mamas-phone', '09-family-goal')
  for ($s = 1; $s -le $names.Count; $s++) {
    $png = Join-Path $out ($names[$s - 1] + '.png')
    if (Test-Path $png) { Remove-Item $png }
    $edgeArgs = @('--headless=new', '--disable-gpu', '--hide-scrollbars', "--user-data-dir=$env:TEMP\edgeshot-$([guid]::NewGuid())",
                  "--screenshot=$png", '--window-size=1920,1080', '--force-device-scale-factor=1', '--virtual-time-budget=5000',
                  "http://localhost:$port/index.html?shot&s=$s")
    # Edge logs harmless errors to stderr; PS 5.1 would turn those into terminating errors under Stop.
    $prev = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
    & $edge @edgeArgs 2>&1 | Out-Null
    $ErrorActionPreference = $prev
    # headless Edge returns before its child process writes the file
    for ($w = 0; $w -lt 80 -and -not (Test-Path $png); $w++) { Start-Sleep -Milliseconds 250 }
    if (-not (Test-Path $png)) { throw "not written: $png" }
    Start-Sleep -Milliseconds 400
    "wrote frames\$($names[$s - 1]).png"
  }
} finally {
  Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
}
