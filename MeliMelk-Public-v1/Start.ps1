$ErrorActionPreference='Stop'
$entry='F:\Nexora Real Stat All From AI\MeliMelk-publish\MeliMelk-Public-v1\server.mjs'
if (!(Test-Path -LiteralPath $entry)) { throw 'Install first.' }
$node=(Get-Command node.exe -CommandType Application).Source
& $node $entry
exit $LASTEXITCODE
