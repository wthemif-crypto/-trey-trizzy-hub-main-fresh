param(
  [string]$SourceImage = "public/brand/trey-trizzy-logo-source.png"
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

function New-ResizedBitmap {
  param(
    [Parameter(Mandatory = $true)]
    [System.Drawing.Bitmap]$SourceBitmap,
    [Parameter(Mandatory = $true)]
    [int]$Size
  )

  $bitmap = New-Object System.Drawing.Bitmap($Size, $Size)
  $bitmap.SetResolution(96, 96)

  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

  $graphics.Clear([System.Drawing.Color]::Transparent)
  $graphics.DrawImage($SourceBitmap, 0, 0, $Size, $Size)
  $graphics.Dispose()

  return $bitmap
}

function Save-Png {
  param(
    [Parameter(Mandatory = $true)]
    [System.Drawing.Bitmap]$Bitmap,
    [Parameter(Mandatory = $true)]
    [string]$Path
  )

  $directory = Split-Path -Parent $Path
  if ($directory) {
    New-Item -ItemType Directory -Force -Path $directory | Out-Null
  }

  $Bitmap.Save([System.IO.Path]::GetFullPath($Path), [System.Drawing.Imaging.ImageFormat]::Png)
}

function Save-IcoFromPngBytes {
  param(
    [Parameter(Mandatory = $true)]
    [byte[]]$PngBytes,
    [Parameter(Mandatory = $true)]
    [string]$Path,
    [int]$Size = 32
  )

  $directory = Split-Path -Parent $Path
  if ($directory) {
    New-Item -ItemType Directory -Force -Path $directory | Out-Null
  }

  $stream = New-Object System.IO.MemoryStream
  $writer = New-Object System.IO.BinaryWriter($stream)

  $writer.Write([UInt16]0)
  $writer.Write([UInt16]1)
  $writer.Write([UInt16]1)
  $writer.Write([byte]($Size % 256))
  $writer.Write([byte]($Size % 256))
  $writer.Write([byte]0)
  $writer.Write([byte]0)
  $writer.Write([UInt16]1)
  $writer.Write([UInt16]32)
  $writer.Write([UInt32]$PngBytes.Length)
  $writer.Write([UInt32]22)
  $writer.Write($PngBytes)
  $writer.Flush()

  [System.IO.File]::WriteAllBytes($Path, $stream.ToArray())
  $writer.Dispose()
  $stream.Dispose()
}

$resolvedSource = (Resolve-Path -LiteralPath $SourceImage).Path
[System.Drawing.Image]$sourceBitmapImage = [System.Drawing.Image]::FromFile($resolvedSource)
$squareBitmap = $null

try {
  $cropSize = [Math]::Min($sourceBitmapImage.Width, $sourceBitmapImage.Height)
  $offsetX = [Math]::Floor(($sourceBitmapImage.Width - $cropSize) / 2)
  $offsetY = [Math]::Floor(($sourceBitmapImage.Height - $cropSize) / 2)

  $squareBitmap = New-Object System.Drawing.Bitmap($cropSize, $cropSize)
  $squareGraphics = [System.Drawing.Graphics]::FromImage($squareBitmap)
  $squareGraphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $squareGraphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $squareGraphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $squareGraphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $squareGraphics.DrawImage(
    $sourceBitmapImage,
    [System.Drawing.Rectangle]::new(0, 0, $cropSize, $cropSize),
    [System.Drawing.Rectangle]::new($offsetX, $offsetY, $cropSize, $cropSize),
    [System.Drawing.GraphicsUnit]::Pixel
  )
  $squareGraphics.Dispose()

  $outputs = @(
    @{ Size = 16; Path = "public/favicon-16x16.png" },
    @{ Size = 32; Path = "public/favicon-32x32.png" },
    @{ Size = 48; Path = "public/favicon-48x48.png" },
    @{ Size = 180; Path = "public/apple-icon.png" },
    @{ Size = 192; Path = "public/icon-192.png" },
    @{ Size = 512; Path = "public/icon-512.png" },
    @{ Size = 512; Path = "app/icon.png" },
    @{ Size = 180; Path = "app/apple-icon.png" },
    @{ Size = 1225; Path = "public/brand/trey-trizzy-logo-square.png" }
  )

  foreach ($output in $outputs) {
    $bitmap = New-ResizedBitmap -SourceBitmap $squareBitmap -Size $output.Size
    try {
      Save-Png -Bitmap $bitmap -Path $output.Path
    } finally {
      $bitmap.Dispose()
    }
  }

  $faviconBitmap = New-ResizedBitmap -SourceBitmap $squareBitmap -Size 32
  try {
    $memoryStream = New-Object System.IO.MemoryStream
    $faviconBitmap.Save($memoryStream, [System.Drawing.Imaging.ImageFormat]::Png)
    Save-IcoFromPngBytes -PngBytes $memoryStream.ToArray() -Path "app/favicon.ico" -Size 32
    $memoryStream.Dispose()
  } finally {
    $faviconBitmap.Dispose()
  }
} finally {
  $sourceBitmapImage.Dispose()
  if ($null -ne $squareBitmap) {
    $squareBitmap.Dispose()
  }
}
