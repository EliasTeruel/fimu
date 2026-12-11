> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E00 — Extracción de seis reportes Lighthouse

Generado por `e00-tools/analyze-inputs.py`. Tiempos en ms, CLS sin unidad; puntuaciones 0–100. Fuente: JSON suministrados, no una nueva ejecución.

| Archivo | Fecha UTC | Performance | A11y | BP | SEO | FCP | LCP | TBT | CLS | SI | Server response |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| fimu2025-desktop-1.json | 2026-10-24T01:15:14.899Z | 89 | 95 | 100 | 100 | 648.63 | 1482.08 | 0.00 | 0.0309 | 2487.44 | 310.00 |
| fimu2025-desktop-2.json | 2026-10-24T01:15:50.996Z | 85 | 95 | 100 | 100 | 482.53 | 2081.74 | 0.00 | 0.0035 | 2364.30 | 211.00 |
| fimu2025-desktop-3.json | 2026-10-24T01:16:39.004Z | 88 | 95 | 100 | 100 | 500.45 | 1917.77 | 0.00 | 0.0035 | 1926.36 | 226.00 |
| fimu2025-mobile-1.json | 2026-10-24T01:13:03.393Z | 97 | 95 | 100 | 100 | 1049.06 | 1446.06 | 158.50 | 0.0035 | 3224.18 | 237.00 |
| fimu2025-mobile-2.json | 2026-10-24T01:14:16.689Z | 96 | 95 | 100 | 100 | 1086.09 | 1639.09 | 172.00 | 0.0000 | 3358.76 | 295.00 |
| fimu2025-mobile-3.json | 2026-10-24T01:14:47.275Z | 91 | 95 | 100 | 100 | 1163.14 | 1195.14 | 376.00 | 0.0000 | 2553.15 | 248.00 |

## Mínimo / mediana / máximo

| Perfil | Métrica | Mínimo | Mediana | Máximo |
| --- | --- | ---: | ---: | ---: |
| desktop | first-contentful-paint | 482.5321 | 500.4547 | 648.6315 |
| desktop | largest-contentful-paint | 1482.0767 | 1917.7689 | 2081.7439 |
| desktop | total-blocking-time | 0.0000 | 0.0000 | 0.0000 |
| desktop | cumulative-layout-shift | 0.0035 | 0.0035 | 0.0309 |
| desktop | speed-index | 1926.3603 | 2364.3028 | 2487.4407 |
| desktop | server-response-time | 211.0000 | 226.0000 | 310.0000 |
| desktop | ttfb-simulated | 427.0000 | 444.0000 | 593.0000 |
| desktop | lcp-observed | 3875.0000 | 4889.0000 | 5136.0000 |
| desktop | performance | 85.0000 | 88.0000 | 89.0000 |
| desktop | accessibility | 95.0000 | 95.0000 | 95.0000 |
| desktop | best-practices | 100.0000 | 100.0000 | 100.0000 |
| desktop | seo | 100.0000 | 100.0000 | 100.0000 |
| mobile | first-contentful-paint | 1049.0590 | 1086.0924 | 1163.1420 |
| mobile | largest-contentful-paint | 1195.1420 | 1446.0590 | 1639.0924 |
| mobile | total-blocking-time | 158.5000 | 172.0000 | 376.0000 |
| mobile | cumulative-layout-shift | 0.0000 | 0.0000 | 0.0035 |
| mobile | speed-index | 2553.1539 | 3224.1752 | 3358.7619 |
| mobile | server-response-time | 237.0000 | 248.0000 | 295.0000 |
| mobile | ttfb-simulated | 813.0000 | 846.0000 | 889.0000 |
| mobile | lcp-observed | 642.0000 | 779.0000 | 1031.0000 |
| mobile | performance | 91.0000 | 96.0000 | 97.0000 |
| mobile | accessibility | 95.0000 | 95.0000 | 95.0000 |
| mobile | best-practices | 100.0000 | 100.0000 | 100.0000 |
| mobile | seo | 100.0000 | 100.0000 | 100.0000 |

## Condiciones y diagnósticos por corrida

### fimu2025-desktop-1.json

- SHA-256: `4d98faa6458b463e7741dc85afdd9fd6c8c4211a152b92706ef7c5d2acc24dcb`.
- Lighthouse 13.4.1; URL https://fimu2025.vercel.app/; canal devtools; throttling `simulate`.
- Throttling: `{"rttMs": 40, "throughputKbps": 10240, "requestLatencyMs": 0, "downloadThroughputKbps": 0, "uploadThroughputKbps": 0, "cpuSlowdownMultiplier": 1}`.
- Screen emulation: `{"mobile": true, "width": 412, "height": 823, "deviceScaleFactor": 1.75, "disabled": true}`. Al estar disabled, esos valores no garantizan viewport real.
- Screenshot de página completa: `{'width': 966.4000244140625, 'height': 2461.60009765625}` (su altura no es la altura de viewport). TTFB simulado: 593 ms; LCP observado en traza: 5136 ms.
- Warnings: `[]`; runtimeError: `None`; accesibilidad fallida: `['link-name']`.

| Auditoría | Score | Valor / ahorro estimado |
| --- | ---: | --- |
| lcp-breakdown-insight | 0 | ; {"LCP": 0} |
| lcp-discovery-insight | 0 | ; {"LCP": 0} |
| legacy-javascript-insight | 0.5 | Est savings of 14 KiB; {"FCP": 0, "LCP": 0} |
| link-name | 0 | ; {} |
| mainthread-work-breakdown | 1 | 1.3 s; {"TBT": 0} |
| network-dependency-tree-insight | 0 | ; {"LCP": 0} |
| render-blocking-insight | 0.5 | ; {"FCP": 0, "LCP": 0} |
| total-byte-weight | 1 | Total size was 467 KiB; {} |
| unused-javascript | 0 | Est savings of 81 KiB; {"FCP": 0, "LCP": 100} |

### fimu2025-desktop-2.json

- SHA-256: `b9dc594b90e9ead37433d216226fa86641d752f98f48de83c02eb90138a62900`.
- Lighthouse 13.4.1; URL https://fimu2025.vercel.app/; canal devtools; throttling `simulate`.
- Throttling: `{"rttMs": 40, "throughputKbps": 10240, "requestLatencyMs": 0, "downloadThroughputKbps": 0, "uploadThroughputKbps": 0, "cpuSlowdownMultiplier": 1}`.
- Screen emulation: `{"mobile": true, "width": 412, "height": 823, "deviceScaleFactor": 1.75, "disabled": true}`. Al estar disabled, esos valores no garantizan viewport real.
- Screenshot de página completa: `{'width': 966.4000244140625, 'height': 2461.60009765625}` (su altura no es la altura de viewport). TTFB simulado: 427 ms; LCP observado en traza: 4889 ms.
- Warnings: `[]`; runtimeError: `None`; accesibilidad fallida: `['link-name']`.

| Auditoría | Score | Valor / ahorro estimado |
| --- | ---: | --- |
| lcp-breakdown-insight | 0 | ; {"LCP": 0} |
| lcp-discovery-insight | 0 | ; {"LCP": 0} |
| legacy-javascript-insight | 0.5 | Est savings of 14 KiB; {"FCP": 0, "LCP": 0} |
| link-name | 0 | ; {} |
| mainthread-work-breakdown | 1 | 1.0 s; {"TBT": 0} |
| network-dependency-tree-insight | 0 | ; {"LCP": 0} |
| render-blocking-insight | 0.5 | ; {"FCP": 0, "LCP": 0} |
| total-byte-weight | 1 | Total size was 467 KiB; {} |
| unused-javascript | 0 | Est savings of 93 KiB; {"FCP": 0, "LCP": 100} |

### fimu2025-desktop-3.json

- SHA-256: `aa12332661ba8fed1e40946b4ff453178ecb3fdb02082636e868e2f06b98b951`.
- Lighthouse 13.4.1; URL https://fimu2025.vercel.app/; canal devtools; throttling `simulate`.
- Throttling: `{"rttMs": 40, "throughputKbps": 10240, "requestLatencyMs": 0, "downloadThroughputKbps": 0, "uploadThroughputKbps": 0, "cpuSlowdownMultiplier": 1}`.
- Screen emulation: `{"mobile": true, "width": 412, "height": 823, "deviceScaleFactor": 1.75, "disabled": true}`. Al estar disabled, esos valores no garantizan viewport real.
- Screenshot de página completa: `{'width': 966.4000244140625, 'height': 2461.60009765625}` (su altura no es la altura de viewport). TTFB simulado: 444 ms; LCP observado en traza: 3875 ms.
- Warnings: `[]`; runtimeError: `None`; accesibilidad fallida: `['link-name']`.

| Auditoría | Score | Valor / ahorro estimado |
| --- | ---: | --- |
| lcp-breakdown-insight | 0 | ; {"LCP": 0} |
| lcp-discovery-insight | 0 | ; {"LCP": 0} |
| legacy-javascript-insight | 0.5 | Est savings of 14 KiB; {"FCP": 0, "LCP": 0} |
| link-name | 0 | ; {} |
| mainthread-work-breakdown | 1 | 0.8 s; {"TBT": 0} |
| network-dependency-tree-insight | 0 | ; {"LCP": 0} |
| render-blocking-insight | 0.5 | ; {"FCP": 0, "LCP": 0} |
| total-byte-weight | 1 | Total size was 467 KiB; {} |
| unused-javascript | 0 | Est savings of 93 KiB; {"FCP": 0, "LCP": 100} |

### fimu2025-mobile-1.json

- SHA-256: `02fdcc1035c24ca58c31f28240f33bff92026c839e636c1d7086faebcd5d5c44`.
- Lighthouse 13.4.1; URL https://fimu2025.vercel.app/; canal devtools; throttling `simulate`.
- Throttling: `{"rttMs": 150, "throughputKbps": 1638.4, "requestLatencyMs": 562.5, "downloadThroughputKbps": 1474.5600000000002, "uploadThroughputKbps": 675, "cpuSlowdownMultiplier": 4}`.
- Screen emulation: `{"mobile": true, "width": 412, "height": 823, "deviceScaleFactor": 1.75, "disabled": true}`. Al estar disabled, esos valores no garantizan viewport real.
- Screenshot de página completa: `{'width': 412, 'height': 1468}` (su altura no es la altura de viewport). TTFB simulado: 846 ms; LCP observado en traza: 779 ms.
- Warnings: `[]`; runtimeError: `None`; accesibilidad fallida: `['link-name']`.

| Auditoría | Score | Valor / ahorro estimado |
| --- | ---: | --- |
| image-delivery-insight | 0.5 | Est savings of 27 KiB; {"FCP": 0, "LCP": 0} |
| legacy-javascript-insight | 0.5 | Est savings of 14 KiB; {"FCP": 0, "LCP": 0} |
| link-name | 0 | ; {} |
| mainthread-work-breakdown | 0 | 2.4 s; {"TBT": 150} |
| network-dependency-tree-insight | 0 | ; {"LCP": 0} |
| render-blocking-insight | 0.5 | ; {"FCP": 0, "LCP": 0} |
| total-byte-weight | 1 | Total size was 437 KiB; {} |
| unused-javascript | 0.5 | Est savings of 93 KiB; {"FCP": 0, "LCP": 0} |

### fimu2025-mobile-2.json

- SHA-256: `37b5ee02d7edef150dda7941bcf6f53684664a99a72ab5a60caad73f49eef14f`.
- Lighthouse 13.4.1; URL https://fimu2025.vercel.app/; canal devtools; throttling `simulate`.
- Throttling: `{"rttMs": 150, "throughputKbps": 1638.4, "requestLatencyMs": 562.5, "downloadThroughputKbps": 1474.5600000000002, "uploadThroughputKbps": 675, "cpuSlowdownMultiplier": 4}`.
- Screen emulation: `{"mobile": true, "width": 412, "height": 823, "deviceScaleFactor": 1.75, "disabled": true}`. Al estar disabled, esos valores no garantizan viewport real.
- Screenshot de página completa: `{'width': 412, 'height': 1468}` (su altura no es la altura de viewport). TTFB simulado: 889 ms; LCP observado en traza: 1031 ms.
- Warnings: `[]`; runtimeError: `None`; accesibilidad fallida: `['link-name']`.

| Auditoría | Score | Valor / ahorro estimado |
| --- | ---: | --- |
| image-delivery-insight | 0.5 | Est savings of 27 KiB; {"FCP": 0, "LCP": 0} |
| legacy-javascript-insight | 0.5 | Est savings of 14 KiB; {"FCP": 0, "LCP": 0} |
| link-name | 0 | ; {} |
| mainthread-work-breakdown | 0 | 2.6 s; {"TBT": 150} |
| network-dependency-tree-insight | 0 | ; {"LCP": 0} |
| render-blocking-insight | 0.5 | ; {"FCP": 0, "LCP": 0} |
| total-byte-weight | 1 | Total size was 437 KiB; {} |
| unused-javascript | 0.5 | Est savings of 49 KiB; {"FCP": 0, "LCP": 0} |

### fimu2025-mobile-3.json

- SHA-256: `0b6797d0ef8d5a01fffa1e581c08847f0c95a507157e4ee1f4a514a9b677bbe2`.
- Lighthouse 13.4.1; URL https://fimu2025.vercel.app/; canal devtools; throttling `simulate`.
- Throttling: `{"rttMs": 150, "throughputKbps": 1638.4, "requestLatencyMs": 562.5, "downloadThroughputKbps": 1474.5600000000002, "uploadThroughputKbps": 675, "cpuSlowdownMultiplier": 4}`.
- Screen emulation: `{"mobile": true, "width": 412, "height": 823, "deviceScaleFactor": 1.75, "disabled": true}`. Al estar disabled, esos valores no garantizan viewport real.
- Screenshot de página completa: `{'width': 412, 'height': 1468}` (su altura no es la altura de viewport). TTFB simulado: 813 ms; LCP observado en traza: 642 ms.
- Warnings: `[]`; runtimeError: `None`; accesibilidad fallida: `['link-name']`.

| Auditoría | Score | Valor / ahorro estimado |
| --- | ---: | --- |
| image-delivery-insight | 0.5 | Est savings of 27 KiB; {"FCP": 0, "LCP": 0} |
| legacy-javascript-insight | 0.5 | Est savings of 14 KiB; {"FCP": 0, "LCP": 0} |
| link-name | 0 | ; {} |
| mainthread-work-breakdown | 0 | 2.4 s; {"TBT": 400} |
| network-dependency-tree-insight | 0 | ; {"LCP": 0} |
| render-blocking-insight | 0.5 | ; {"FCP": 0, "LCP": 0} |
| total-byte-weight | 1 | Total size was 437 KiB; {} |
| unused-javascript | 0.5 | Est savings of 44 KiB; {"FCP": 0, "LCP": 0} |

