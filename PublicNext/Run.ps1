param([ValidateSet('install','start','preview')][string]$Action='start')
$ErrorActionPreference='Stop'
Push-Location $PSScriptRoot
$old=$env:PGPASSWORD;$oldMode=$env:MELI_PREVIEW
try {
 if($Action -eq 'install') {
  & npm.cmd ci --no-audit --no-fund
  if($LASTEXITCODE){throw 'Dependency installation failed'}
  & npm.cmd run build
  if($LASTEXITCODE){throw 'Next.js build failed'}
  return
 }
 if(!(Test-Path '.next\BUILD_ID')){throw 'Run install first'}
 $vault=Join-Path $env:LOCALAPPDATA 'MeliMelk\site-3182\postgres.dpapi'
 $secret=ConvertTo-SecureString ([IO.File]::ReadAllText($vault))
 $env:PGPASSWORD=([pscredential]::new('daftar_app',$secret)).GetNetworkCredential().Password
 $env:MELI_PREVIEW=if($Action -eq 'preview'){'1'}else{'0'}
 & npm.cmd start
 if($LASTEXITCODE){throw 'Next.js start failed'}
} finally {$env:PGPASSWORD=$old;$env:MELI_PREVIEW=$oldMode;if($secret){$secret.Dispose()};Pop-Location}
