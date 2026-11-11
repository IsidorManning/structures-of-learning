param(
  [Parameter(Mandatory=$true)]
  [string]$DiagramName,

  [Parameter(Mandatory=$true)]
  [string]$NoteFolder
)

$ErrorActionPreference = "Stop"

# ---- CONFIG ----
$BasePath = "Mathematics/"
$DiagramSubfolder = "diagrams"
$Debug = $false 
# ----------------

# ---- CLIPBOARD ----
$TikZ = Get-Clipboard -Raw

if ($Debug) {
  Write-Host "DEBUG: Clipboard type = $($TikZ.GetType().FullName)"
  Write-Host "DEBUG: Clipboard length = $($TikZ.Length)"
  if ($TikZ.Length -gt 0) {
    Write-Host ("DEBUG: First 60 chars = " + $TikZ.Substring(0, [Math]::Min(60, $TikZ.Length)).Replace("`r","<CR>").Replace("`n","<LF>"))
  }
}

if ($TikZ -notmatch '\\begin\{tikzcd\}') {
  if ($Debug) {
    Write-Host "DEBUG: Clipboard preview (escaped newlines):"
    Write-Host ($TikZ.Replace("`r","<CR>").Replace("`n","<LF>"))
  }
  throw "Clipboard does not contain \begin{tikzcd}. Copy the LaTeX from Quiver first."
}

# ---- PATHS (construct BEFORE using) ----
# Build relative target dir:
$TargetDirRel = Join-Path $BasePath (Join-Path $NoteFolder $DiagramSubfolder)

if ([string]::IsNullOrWhiteSpace($TargetDirRel)) {
  throw "Internal error: TargetDirRel is empty."
}

# Ensure folder exists (relative is fine here)
New-Item -ItemType Directory -Force -Path $TargetDirRel | Out-Null

# Now resolve to absolute
$AbsTargetDir = (Resolve-Path -Path $TargetDirRel).Path

$TexPath = Join-Path $AbsTargetDir "$DiagramName.tex"
$PdfPath = Join-Path $AbsTargetDir "$DiagramName.pdf"
$SvgPath = Join-Path $AbsTargetDir "$DiagramName.svg"

if ($Debug) {
  Write-Host "DEBUG: TargetDirRel = $TargetDirRel"
  Write-Host "DEBUG: AbsTargetDir = $AbsTargetDir"
  Write-Host "DEBUG: TexPath      = $TexPath"
  Write-Host "DEBUG: PdfPath      = $PdfPath"
  Write-Host "DEBUG: SvgPath      = $SvgPath"
}

# ---- TEMPLATE ----
$Tex = @"
\documentclass[tikz,border=2pt]{standalone}

\usepackage{amsmath}
\usepackage{tikz-cd}
\usepackage{quiver}
\usepackage{xcolor}

\pagecolor{white}

\begin{document}

$TikZ

\end{document}
"@

Set-Content -Path $TexPath -Value $Tex -Encoding UTF8

# ---- BUILD ----
& pdflatex @(
  '-interaction=nonstopmode'
  '-halt-on-error'
  "-output-directory=$AbsTargetDir"
  $TexPath
)

if (!(Test-Path $PdfPath)) {
  throw "pdflatex failed; PDF not found: $PdfPath"
}

& dvisvgm @(
  '--pdf'
  '--exact'
  '-n'
  '-o'
  $SvgPath
  $PdfPath
)

if (!(Test-Path $SvgPath)) {
  throw "dvisvgm failed; SVG not found: $SvgPath"
}

# ---- CLEANUP ----
@(
  "$DiagramName.aux",
  "$DiagramName.log",
  "$DiagramName.out",
  "$DiagramName.pdf",
  "$DiagramName.synctex.gz"
) | ForEach-Object {
  Remove-Item (Join-Path $AbsTargetDir $_) -ErrorAction SilentlyContinue
}

Write-Host "Diagram written to $SvgPath"
