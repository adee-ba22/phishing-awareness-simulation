$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:8085/')
$listener.Start()
Write-Host "Server running at http://localhost:8085/"
while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $req = $context.Request
        $res = $context.Response
        $localPath = $req.Url.LocalPath.TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($localPath)) { $localPath = "index.html" }
        $filePath = Join-Path (Get-Location) $localPath
        if (-not (Test-Path $filePath -PathType Leaf)) {
            $res.StatusCode = 404
            $res.Close()
            continue
        }
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        if ($filePath.EndsWith(".css")) {
            $res.ContentType = "text/css"
        } elseif ($filePath.EndsWith(".js")) {
            $res.ContentType = "application/javascript"
        } else {
            $res.ContentType = "text/html; charset=utf-8"
        }
        $res.ContentLength64 = $bytes.Length
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
        $res.Close()
    } catch {
        # continue loop
    }
}
