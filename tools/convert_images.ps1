# Convert source images (BMP, PNG, TIFF, JPG) into web JPEGs at 800px and 1600px on the long side.
# Originals are never changed. Run:
#   powershell -ExecutionPolicy Bypass -File tools\convert_images.ps1 -Source "C:\Users\mofol\ProjectsPortfolio"
param(
  [Parameter(Mandatory = $true)][string]$Source,
  [string]$Out = "",
  [int[]]$Widths = @(800, 1600),
  [long]$Quality = 85
)
# Windows PowerShell 5.1 leaves $PSScriptRoot empty inside param(), so resolve the default here
if (-not $Out) { $Out = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) "..\images\works" }
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force $Out | Out-Null

# JPEG encoder with a fixed quality setting
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, $Quality)

# One pass per file: slug from the file name, then a resized copy per width (never upscaled)
Get-ChildItem $Source -File | Where-Object { $_.Extension -match '^\.(bmp|png|tif|tiff|jpg|jpeg)$' } | ForEach-Object {
  $slug = ($_.BaseName.ToLower() -replace '[^a-z0-9]+', '-').Trim('-')
  $img = [System.Drawing.Image]::FromFile($_.FullName)
  try {
    $long = [Math]::Max($img.Width, $img.Height)
    foreach ($w in $Widths) {
      $scale = [Math]::Min(1.0, $w / $long)
      $nw = [int][Math]::Round($img.Width * $scale); $nh = [int][Math]::Round($img.Height * $scale)
      $bmp = New-Object System.Drawing.Bitmap $nw, $nh
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $g.DrawImage($img, 0, 0, $nw, $nh)
      $file = Join-Path $Out "$slug-$w.jpg"
      $bmp.Save($file, $codec, $params)
      $g.Dispose(); $bmp.Dispose()
      "{0} -> {1}x{2} {3:N0} KB" -f $_.Name, $nw, $nh, ((Get-Item $file).Length / 1KB)
    }
  } finally { $img.Dispose() }
}
