$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$parts = 1..7 | ForEach-Object { Get-Content -Raw ("NovaCalc-source.zip.b64.part{0:D2}" -f $_) }
$joined = ($parts -join "") -replace '\s',''
$bytes = [Convert]::FromBase64String($joined)
[IO.File]::WriteAllBytes((Join-Path $PSScriptRoot "NovaCalc-Personal.zip"), $bytes)
Expand-Archive -LiteralPath (Join-Path $PSScriptRoot "NovaCalc-Personal.zip") -DestinationPath $PSScriptRoot -Force
Write-Host "NovaCalc source extracted to .\ai-scientific-calculator"
