"""Render the supplied npm advisory inventory without fetching or changing packages."""
import json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'E00-DEPENDENCIAS-EXTRAIDO.json').read_text(encoding='utf8'))
lines=['# E00 — Inventario íntegro de avisos npm', '', 'Fuente: JSON de audit y versiones de lockfile extraídas. Rangos afectados no son versiones corregidas; fixAvailable es sugerencia del resolvedor. Aplicabilidad y plan: [análisis de seguridad](E00-SEGURIDAD-DEPENDENCIAS.md). Los títulos son etiquetas del registro, no confirmación de explotación en Fimu.', '']
for source,report in data.items():
    lines += [f'## {source}', '', str(report['metadata']['vulnerabilities']), '']
    for p in report['packages']:
        lines += [f"### {p['package']} — {p['severity']}", '', f"Instalación: `{json.dumps(p['installed'])}`. Directa: {p['direct']}. Propuesta npm: `{json.dumps(p['fixAvailable'])}`.", '', '| ID | Severidad | Rango afectado | Título |', '|---|---|---|---|']
        for v in p['via']:
            if isinstance(v,str):lines.append(f'| Transitivo: {v} | Heredada | Ver paquete | — |')
            else:lines.append(f"| [{v['url'].split('/')[-1]}]({v['url']}) | {v['severity']} | `{v['range']}` | {v['title'].replace('|','/')} |")
        lines.append('')
(root/'E00-DEPENDENCIAS-INVENTARIO.md').write_text('\n'.join(lines)+'\n',encoding='utf8')
print('Inventario actualizado.')
