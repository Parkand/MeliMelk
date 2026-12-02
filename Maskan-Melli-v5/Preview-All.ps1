param([ValidateSet('start','list','approve','revoke')][string]$Action='start',[string]$Id)
$ErrorActionPreference='Stop'
$vault=Join-Path $env:LOCALAPPDATA 'MeliMelk\site-3182\postgres.dpapi'
if (!(Test-Path -LiteralPath $vault)) {throw 'Existing office credential (postgres.dpapi) not found. Run as the Windows user that runs the office.'}
$secret=ConvertTo-SecureString ([IO.File]::ReadAllText($vault))
$previous=$env:PGPASSWORD
try {
 $env:PGPASSWORD=([pscredential]::new('daftar_app',$secret)).GetNetworkCredential().Password
 if ($Action -eq 'start') { & node.exe (Join-Path $PSScriptRoot 'preview.mjs') }
 else { & node.exe (Join-Path $PSScriptRoot 'manage.mjs') $Action $Id }
 if ($LASTEXITCODE -ne 0) {throw "Command failed ($LASTEXITCODE)"}
} finally { $env:PGPASSWORD=$previous; $secret.Dispose() }
