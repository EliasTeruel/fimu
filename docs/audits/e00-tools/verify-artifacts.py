"""Local integrity and evidence checks for E00. Does not read .env."""
import ast
import hashlib
import json
import re
from pathlib import Path

root=Path(__file__).resolve().parents[3]
audit=root/'docs/audits'
before=json.loads((audit/'E00-FILES-BEFORE.json').read_text(encoding='utf8'))
changed=[p for p,h in before.items() if not (root/p).is_file() or hashlib.sha256((root/p).read_bytes()).hexdigest()!=h]
lh=json.loads((audit/'E00-LIGHTHOUSE-EXTRAIDO.json').read_text(encoding='utf8'))['reports']
input_changed=[r['file'] for r in lh if hashlib.sha256((audit/'lighthouse'/r['file']).read_bytes()).hexdigest()!=r['sha256']]
json_files=list((root/'output/playwright').glob('*.json'))+list(audit.glob('E00-*.json'))
for p in json_files:json.loads(p.read_text(encoding='utf8'))
for p in (audit/'e00-tools').glob('*.py'):ast.parse(p.read_text(encoding='utf8'))
broken=[]
docs=list(audit.glob('E00-*.md'))+[audit/'2026-10-23-E00-rendimiento-ux.md',root/'docs/RENDIMIENTO-MEDICIONES.md',root/'docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md']
for p in docs:
    for link in re.findall(r'\]\(([^)]+)\)',p.read_text(encoding='utf8')):
        if link.startswith(('http:','https:','#','mailto:')):continue
        target=link.split('#')[0]
        if not (p.parent/target).exists():broken.append({'doc':str(p.relative_to(root)),'target':target})
forbidden=[]
def visit(value,file):
    if isinstance(value,dict):
        for k,v in value.items():
            if k.lower() in {'cookies','authorization','access_token','refresh_token','requestheaders','responseheaders','storage_state'}:forbidden.append({'file':file,'key':k})
            visit(v,file)
    elif isinstance(value,list):
        for v in value:visit(v,file)
for p in (root/'output/playwright').glob('*.json'):visit(json.loads(p.read_text(encoding='utf8')),p.name)
result={'sourceFilesChecked':len(before),'sourceFilesChanged':changed,'lighthouseInputsChecked':len(lh),'lighthouseInputsChanged':input_changed,'jsonFilesParsed':len(json_files),'brokenLocalLinks':broken,'browserPrivateStateKeys':forbidden,
        'scope':'Hashes cover the preexisting source/config/package manifest. Documentation is intentionally changed. Privacy key scan is not a certification of arbitrary free text.'}
(audit/'E00-VERIFICACION-FINAL.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print(json.dumps(result,ensure_ascii=False))
raise SystemExit(bool(changed or input_changed or broken or forbidden))
