param([string]$Source,[string]$Dest)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$im=[Drawing.Image]::FromFile($Source)
try {
 if ($im.Width*$im.Height -gt 40000000) { throw 'Oversize image' }
 $scale=[Math]::Min(1,1800/[Math]::Max($im.Width,$im.Height))
 $b=New-Object Drawing.Bitmap ([int][Math]::Max(1,$im.Width*$scale)),([int][Math]::Max(1,$im.Height*$scale))
 try {$g=[Drawing.Graphics]::FromImage($b);try {$g.Clear([Drawing.Color]::White);$g.DrawImage($im,0,0,$b.Width,$b.Height)} finally {$g.Dispose()};$b.Save($Dest,[Drawing.Imaging.ImageFormat]::Jpeg)} finally {$b.Dispose()}
} finally {$im.Dispose()}
