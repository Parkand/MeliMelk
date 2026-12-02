$ErrorActionPreference = 'Stop'
$page = Join-Path $PSScriptRoot 'index.html'
if (-not (Test-Path -LiteralPath $page -PathType Leaf)) { throw 'Extract the complete ZIP before starting.' }
Start-Process -FilePath $page
