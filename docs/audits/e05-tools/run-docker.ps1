$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '../../..')).Path
$labRoot = Join-Path $projectRoot 'output/e05-docker-20261201'
$sourceRoot = Join-Path $labRoot 'source'
$evidenceRoot = Join-Path $labRoot 'results'
if (Get-ChildItem -LiteralPath $sourceRoot -Recurse -Force -File | Where-Object { $_.Name -like '.env*' }) { throw 'Environment file in source copy' }
$manifest = Get-Content -LiteralPath (Join-Path $labRoot 'source-manifest.json') -Raw | ConvertFrom-Json
foreach ($entry in $manifest) {
    foreach ($base in @($sourceRoot, $projectRoot)) {
        if ((Get-FileHash -LiteralPath (Join-Path $base $entry.path)).Hash -ne $entry.sha256) { throw "Source changed: $($entry.path)" }
    }
}
if ((Get-FileHash -LiteralPath (Join-Path $sourceRoot 'prisma/schema.prisma')).Hash -ne (Get-FileHash -LiteralPath (Join-Path $projectRoot 'prisma/schema.prisma')).Hash) { throw 'Prisma schema changed' }
New-Item -ItemType Directory -Force $evidenceRoot | Out-Null
docker run --name fimu-e05-validation-20261201 --network none --cap-drop ALL --security-opt no-new-privileges --memory 4g --cpus 2 --pids-limit 512 --shm-size 512m --mount "type=bind,source=$sourceRoot,target=/source,readonly" --mount "type=bind,source=$PSScriptRoot,target=/runner,readonly" --mount "type=bind,source=$evidenceRoot,target=/evidence" --env NEXT_TELEMETRY_DISABLED=1 --env 'DATABASE_URL=postgresql://synthetic:synthetic@127.0.0.1:9/e05?connect_timeout=1' --env 'DIRECT_URL=postgresql://synthetic:synthetic@127.0.0.1:9/e05?connect_timeout=1' --env NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9 --env NEXT_PUBLIC_SUPABASE_ANON_KEY=synthetic-public-key --env NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=e05-synthetic --env NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=e05-synthetic --env RESERVA_WHATSAPP_ENABLED=false fimu-e05-validation:20261201 node /runner/docker-run.cjs
if ($LASTEXITCODE -ne 0) { throw "Validation runner exited $LASTEXITCODE" }
