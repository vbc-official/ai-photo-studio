<#
.SYNOPSIS
PowerShell runner for ai-photo-studio.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-photo-studio'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Muốn tạo ảnh sản phẩm mới hoặc thay nền ảnh chụp điện thoại thành ảnh studio/lifestyle chuyên nghiệp',
    'Cần bộ ảnh bán hàng đa góc (packshot, flat-lay, in-use, before/after) cho gian hàng Shopee, Lazada, TikTok Shop hoặc Facebook/Instagram Ads',
    'Yêu cầu prompt tạo ảnh AI (Midjourney, Flux, Gemini Image/Nano Banana, Seedream) giữ đúng màu sắc, chất liệu và nhận diện thương hiệu'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Photo Studio - Create studio product photos and ad creatives | Tạo ảnh sản phẩm và ảnh quảng cáo'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
