[CmdletBinding(PositionalBinding = $false)]
param(
    [Parameter(Position = 0, ValueFromRemainingArguments = $true)]
    [string[]]$InputPaths,
    [int]$Size = 232,
    [double]$PortraitZoom = 0.74,
    [double]$PortraitTopRatio = 0.02
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

function U([string]$s) {
    [regex]::Replace($s, '\\u([0-9a-fA-F]{4})', { param($m) [char][Convert]::ToInt32($m.Groups[1].Value, 16) })
}

$outDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$supportedExts = @('.png', '.jpg', '.jpeg', '.bmp', '.gif', '.tif', '.tiff')

function Convert-ToZhanfaIcon {
    param([string]$FilePath)

    if (-not (Test-Path -LiteralPath $FilePath -PathType Leaf)) {
        Write-Warning ((U '[\u8DF3\u8FC7] \u627E\u4E0D\u5230\u6587\u4EF6\uFF1A') + $FilePath)
        return
    }

    $ext = [System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()
    if ($ext -notin $supportedExts) {
        Write-Warning ((U '[\u8DF3\u8FC7] \u4E0D\u652F\u6301\u7684\u683C\u5F0F (') + $ext + (U ')\uFF1A') + $FilePath + (U '\uFF08\u82E5\u662F .webp \u8BF7\u53CC\u51FB\u6253\u5F00\u300C\u6218\u6CD5\u56FE\u6807\u53EF\u89C6\u5316\u88C1\u526A\u5668.html\u300D\u88C1\u526A\uFF09'))
        return
    }

    $baseName = [System.IO.Path]::GetFileNameWithoutExtension($FilePath)
    if ($baseName -match '^(yyzf_|zf_)') {
        $outFileName = "$baseName.png"
    } else {
        $outFileName = "yyzf_$baseName.png"
    }
    $outPath = Join-Path $outDir $outFileName

    $resolvedIn = (Resolve-Path -LiteralPath $FilePath).Path
    $tmpSavePath = if ($resolvedIn -ieq $outPath) { "$outPath.tmp.png" } else { $outPath }

    $bytes = [System.IO.File]::ReadAllBytes($resolvedIn)
    $ms = New-Object System.IO.MemoryStream(,$bytes)
    $src = [System.Drawing.Image]::FromStream($ms)
    try {
        $w = $src.Width
        $h = $src.Height

        if ($h -gt $w * 1.12) {
            $cropSize = [int][Math]::Round($w * $PortraitZoom)
            if ($cropSize -lt 32) { $cropSize = [Math]::Min($w, $h) }
            if ($cropSize -gt $h) { $cropSize = $h }
            $cropX = [int][Math]::Round(($w - $cropSize) / 2.0)
            $cropY = [int][Math]::Round($h * $PortraitTopRatio)
            if ($cropY + $cropSize -gt $h) { $cropY = $h - $cropSize }
        } else {
            $cropSize = [Math]::Min($w, $h)
            $cropX = [int][Math]::Round(($w - $cropSize) / 2.0)
            $cropY = [int][Math]::Round(($h - $cropSize) / 2.0)
        }

        $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        try {
            $g.Clear([System.Drawing.Color]::Transparent)
            $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
            $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
            $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

            $tmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
            $gt = [System.Drawing.Graphics]::FromImage($tmp)
            try {
                $gt.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                $gt.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
                $gt.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
                $destRect = New-Object System.Drawing.Rectangle(0, 0, $Size, $Size)
                $srcRect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropSize, $cropSize)
                $gt.DrawImage($src, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
            } finally {
                $gt.Dispose()
            }

            $brush = New-Object System.Drawing.TextureBrush($tmp)
            try {
                $g.FillEllipse($brush, 1, 1, $Size - 2, $Size - 2)
            } finally {
                $brush.Dispose()
                $tmp.Dispose()
            }

            $bmp.Save($tmpSavePath, [System.Drawing.Imaging.ImageFormat]::Png)
        } finally {
            $g.Dispose()
            $bmp.Dispose()
        }
    } finally {
        $src.Dispose()
        $ms.Dispose()
    }

    if ($tmpSavePath -ne $outPath) {
        Move-Item -LiteralPath $tmpSavePath -Destination $outPath -Force
    }

    Write-Host ((U '[\u5B8C\u6210] ') + $outFileName + "  ($Size" + 'x' + "$Size" + (U ' \u900F\u660E\u5706\u5F62 PNG)')) -ForegroundColor Green
    Write-Host ((U '       \u8F93\u51FA\u4F4D\u7F6E\uFF1A') + $outPath)
    Write-Host ((U "       data.js \u914D\u7F6E\uFF1Aimage: 'extension/\u6C38\u591C\u4E4B\u5883/image/zhanfa/") + $outFileName + "'") -ForegroundColor Cyan
    Write-Host ""
}

if (-not $InputPaths -or $InputPaths.Count -eq 0) {
    $serverScript = Join-Path $outDir 'crop_server.mjs'
    $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
    if ($nodeCmd -and (Test-Path -LiteralPath $serverScript)) {
        Write-Host (U '\u672A\u62D6\u5165\u56FE\u7247\uFF0C\u6B63\u5728\u542F\u52A8\u53EF\u89C6\u5316\u88C1\u526A\u5668\uFF08\u652F\u6301\u76F4\u63A5\u5BFC\u51FA\u5230\u6307\u5B9A\u8DEF\u5F84\uFF09...') -ForegroundColor Cyan
        & $nodeCmd.Source $serverScript
        exit $LASTEXITCODE
    }
    $htmlPath = Join-Path $outDir (U '\u6218\u6CD5\u56FE\u6807\u53EF\u89C6\u5316\u88C1\u526A\u5668.html')
    if (Test-Path -LiteralPath $htmlPath) {
        Write-Host (U '\u672A\u62D6\u5165\u56FE\u7247\uFF0C\u6B63\u5728\u6253\u5F00\u53EF\u89C6\u5316\u88C1\u526A\u5668...') -ForegroundColor Cyan
        Start-Process -FilePath $htmlPath
        exit 0
    }
    Write-Host (U '\u672A\u68C0\u6D4B\u5230\u62D6\u5165\u7684\u56FE\u7247\u6587\u4EF6\u3002') -ForegroundColor Yellow
    exit 1
}

Write-Host "========================================" -ForegroundColor Magenta
Write-Host ((U '  \u6C38\u591C\u6218\u6CD5\u56FE\u6807\u81EA\u52A8\u88C1\u526A\u5DE5\u5177 (') + "$Size" + 'x' + "$Size)") -ForegroundColor Magenta
Write-Host "========================================" -ForegroundColor Magenta
Write-Host ""

foreach ($p in $InputPaths) {
    if (Test-Path -LiteralPath $p -PathType Container) {
        Get-ChildItem -LiteralPath $p -File | ForEach-Object {
            Convert-ToZhanfaIcon -FilePath $_.FullName
        }
    } else {
        Convert-ToZhanfaIcon -FilePath $p
    }
}

Write-Host (U '\u5168\u90E8\u5904\u7406\u5B8C\u6BD5\uFF01\u82E5\u9700\u5FAE\u8C03\u6784\u56FE\u4F4D\u7F6E/\u7F29\u653E\uFF0C\u8BF7\u53CC\u51FB\u6253\u5F00\u300C\u6218\u6CD5\u56FE\u6807\u53EF\u89C6\u5316\u88C1\u526A\u5668.html\u300D\u3002') -ForegroundColor Gray