$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$names = @(
  "part01","part02","part03","part04","part05","part06",
  "part07fix1","part07fix2a","part07fix2b1","part07fix2b1-tail","part07fix2b2","part07fix2-tail","part07fix3","part07fix4"
)
$parts = foreach ($name in $names) { Get-Content -Raw ("NovaCalc-source.zip.b64." + $name) }
$joined = ($parts -join "") -replace '\\s',''
$bytes = [Convert]::FromBase64String($joined)
[IO.File]::WriteAllBytes((Join-Path $PSScriptRoot "NovaCalc-Personal.zip"), $bytes)
Expand-Archive -LiteralPath (Join-Path $PSScriptRoot "NovaCalc-Personal.zip") -DestinationPath $PSScriptRoot -Force
Write-Host "NovaCalc source extracted to .\\ai-scientific-calculator"
