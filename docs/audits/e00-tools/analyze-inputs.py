"""Read-only input analysis; writes sanitized E00 evidence, never loads .env."""
import hashlib
import json
import re
import statistics
from pathlib import Path
from urllib.parse import urlsplit, parse_qsl, urlencode

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'docs/audits'


def read_json(path):
    raw = path.read_bytes()
    return json.loads(raw.decode('utf-16' if raw[:2] in (b'\xff\xfe', b'\xfe\xff') else 'utf-8-sig'))


def safe_url(value):
    try:
        u = urlsplit(value)
        if u.scheme not in ('http', 'https'):
            return '[non-http-resource]'
        if u.hostname == 'fimu2025.vercel.app':
            path = re.sub(r'/api/productos/\d+', '/api/productos/[id]', u.path)
            query = urlencode([(k, v) for k, v in parse_qsl(u.query) if k in ('page', 'limit', 'categoria')])
            return path + ('?' + query if query else '')
        if u.hostname == 'res.cloudinary.com':
            return 'cloudinary/resource-' + hashlib.sha256(value.encode()).hexdigest()[:12]
        if u.hostname and ('github.com' == u.hostname or u.hostname.endswith('web.dev') or u.hostname.endswith('google.com')):
            return value.split('?')[0]
        return '[external-resource]/' + hashlib.sha256(value.encode()).hexdigest()[:12]
    except ValueError:
        return '[invalid-url]'


def clean(value, key=''):
    if key in ('snippet', 'screenshot', 'data', 'nodeLabel'):
        return '[omitted]'
    if isinstance(value, dict):
        return {k: clean(v, k) for k, v in value.items()}
    if isinstance(value, list):
        return [clean(v) for v in value]
    if isinstance(value, str):
        return re.sub(r'https?://[^\s<>"\)]+', lambda m: safe_url(m[0]), value)
    return value


metric_ids = ['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time',
              'cumulative-layout-shift', 'speed-index', 'server-response-time']
reports = []
for device in ('desktop', 'mobile'):
    for run in (1, 2, 3):
        path = OUT / 'lighthouse' / f'fimu2025-{device}-{run}.json'
        r = read_json(path)
        assert all(k in r for k in ('audits', 'categories', 'configSettings', 'lighthouseVersion', 'fetchTime'))
        assert all(k in r['audits'] and isinstance(r['audits'][k].get('numericValue'), (float, int)) for k in metric_ids)
        assert r['configSettings']['formFactor'] == device
        audits = r['audits']
        failures = [ref['id'] for ref in r['categories']['accessibility']['auditRefs']
                    if audits[ref['id']].get('score') == 0]
        report = dict(file=path.name, sha256=hashlib.sha256(path.read_bytes()).hexdigest(),
                      version=r['lighthouseVersion'], fetchTime=r['fetchTime'],
                      url=r.get('finalDisplayedUrl', r.get('finalUrl')), device=device,
                      settings=r['configSettings'], environment=r.get('environment'), warnings=r.get('runWarnings'),
                      runtimeError=r.get('runtimeError'), categories={k: v['score'] * 100 for k, v in r['categories'].items()},
                      metrics={k: audits[k]['numericValue'] for k in metric_ids}, accessibilityFailed=failures)
        keep = set(failures + ['metrics', 'diagnostics', 'network-requests', 'resource-summary', 'mainthread-work-breakdown',
                              'bootup-time', 'total-byte-weight', 'uses-responsive-images', 'largest-contentful-paint-element'])
        keep.update(k for k, v in audits.items() if 'insight' in k or v.get('details', {}).get('type') == 'opportunity')
        report['diagnostics'] = {k: clean({x: v for x, v in audits[k].items() if x not in ('description',)}) for k in sorted(keep) if k in audits}
        trace_metrics = audits.get('metrics', {}).get('details', {}).get('items', [{}])[0]
        report['metrics']['ttfb-simulated'] = trace_metrics.get('timeToFirstByte')
        report['metrics']['lcp-observed'] = trace_metrics.get('observedLargestContentfulPaint')
        shot = r.get('fullPageScreenshot', {}).get('screenshot', {})
        report['screenshotDimensions'] = {k: shot.get(k) for k in ('width', 'height')}
        reports.append(report)

stats = {}
for device in ('desktop', 'mobile'):
    rows = [r for r in reports if r['device'] == device]
    stats[device] = {}
    for group in ('metrics', 'categories'):
        stats[device][group] = {}
        for key in rows[0][group]:
            vals = [r[group][key] for r in rows]
            stats[device][group][key] = dict(min=min(vals), median=statistics.median(vals), max=max(vals), spread=max(vals)-min(vals))

(OUT / 'E00-LIGHTHOUSE-EXTRAIDO.json').write_text(json.dumps(dict(reports=reports, statistics=stats), ensure_ascii=False, indent=2), encoding='utf-8')

lines = ['# E00 — Extracción de seis reportes Lighthouse', '',
         'Generado por `e00-tools/analyze-inputs.py`. Tiempos en ms, CLS sin unidad; puntuaciones 0–100. Fuente: JSON suministrados, no una nueva ejecución.', '',
         '| Archivo | Fecha UTC | Performance | A11y | BP | SEO | FCP | LCP | TBT | CLS | SI | Server response |',
         '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |']
for r in reports:
    c, m = r['categories'], r['metrics']
    lines.append('| ' + ' | '.join([r['file'], r['fetchTime']] + [str(round(c[k])) for k in ('performance', 'accessibility', 'best-practices', 'seo')]
                                  + [f'{m[k]:.4f}' if 'shift' in k else f'{m[k]:.2f}' for k in metric_ids]) + ' |')
lines += ['', '## Mínimo / mediana / máximo', '', '| Perfil | Métrica | Mínimo | Mediana | Máximo |', '| --- | --- | ---: | ---: | ---: |']
for d, groups in stats.items():
    for group in groups.values():
        for k, s in group.items():
            lines.append(f'| {d} | {k} | {s["min"]:.4f} | {s["median"]:.4f} | {s["max"]:.4f} |')
lines += ['', '## Condiciones y diagnósticos por corrida', '']
for r in reports:
    s = r['settings']
    lines += [f'### {r["file"]}', '', f'- SHA-256: `{r["sha256"]}`.',
              f'- Lighthouse {r["version"]}; URL {r["url"]}; canal {s["channel"]}; throttling `{s["throttlingMethod"]}`.',
              f'- Throttling: `{json.dumps(s["throttling"])}`.',
              f'- Screen emulation: `{json.dumps(s["screenEmulation"])}`. Al estar disabled, esos valores no garantizan viewport real.',
              f'- Screenshot de página completa: `{r["screenshotDimensions"]}` (su altura no es la altura de viewport). TTFB simulado: {r["metrics"]["ttfb-simulated"]} ms; LCP observado en traza: {r["metrics"]["lcp-observed"]} ms.',
              f'- Warnings: `{r["warnings"]}`; runtimeError: `{r["runtimeError"]}`; accesibilidad fallida: `{r["accessibilityFailed"]}`.', '',
              '| Auditoría | Score | Valor / ahorro estimado |', '| --- | ---: | --- |']
    for k, a in r['diagnostics'].items():
        if a.get('score') is not None and a['score'] < 1 or k in ('mainthread-work-breakdown', 'total-byte-weight'):
            detail = a.get('displayValue', '')
            savings = a.get('metricSavings') or {x: a.get('details', {}).get(x) for x in ('overallSavingsMs', 'overallSavingsBytes') if a.get('details', {}).get(x) is not None}
            lines.append(f'| {k} | {a.get("score")} | {detail}; {json.dumps(savings)} |')
    lines.append('')
(OUT / 'E00-LIGHTHOUSE-RESUMEN.md').write_text('\n'.join(lines) + '\n', encoding='utf-8')

lock = read_json(ROOT / 'package-lock.json')['packages']
audit_summaries = {}
for path in [ROOT / 'npm-audit.json', OUT / 'npm-audit-production-2026-10-23.json']:
    if not path.exists():
        continue
    a = read_json(path)
    rows = []
    for name, v in a.get('vulnerabilities', {}).items():
        rows.append(dict(package=name, severity=v['severity'], direct=v['isDirect'], fixAvailable=v.get('fixAvailable'),
                         installed=[dict(path=p, version=lock.get(p, {}).get('version'), dev=lock.get(p, {}).get('dev', False),
                                         devOptional=lock.get(p, {}).get('devOptional', False)) for p in v['nodes']],
                         via=v['via'], effects=v['effects']))
    audit_summaries[path.name] = dict(metadata=a.get('metadata'), error=a.get('error'), packages=rows)
(OUT / 'E00-DEPENDENCIAS-EXTRAIDO.json').write_text(json.dumps(audit_summaries, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(dict(reportCount=len(reports), statistics=stats, audits={k:v['metadata'] for k,v in audit_summaries.items()}), ensure_ascii=True, indent=2))
