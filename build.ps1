$ErrorActionPreference = "Stop"
$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if (-not (Test-Path $csc)) {
    throw "csc.exe bulunamadi: $csc"
}

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$src = Join-Path $root "src\installer\SpoticoreInstaller.cs"
$outExe = Join-Path $root "Spoticore-Kurulum.exe"

Write-Host "Derleniyor: $outExe ..."
& $csc /nologo /codepage:65001 /target:winexe /optimize+ /out:$outExe `
    /reference:System.dll `
    /reference:System.Core.dll `
    /reference:System.Drawing.dll `
    /reference:System.Windows.Forms.dll `
    /reference:System.IO.Compression.dll `
    /reference:System.IO.Compression.FileSystem.dll `
    $src

if ($LASTEXITCODE -ne 0) {
    throw "Derleme basarisiz (ExitCode=$LASTEXITCODE)"
}

Write-Host "Basariyla derlendi: $outExe"
