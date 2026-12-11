/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs')
const path = require('node:path')
const root=path.resolve(__dirname,`../../output/e034c-${process.env.FIMU_LAB_RUN_ID || '20261201'}`)
const read=name=>JSON.parse(fs.readFileSync(path.join(root,`${name}.json`),'utf8'))
const summary=read('summary'),plans=read('plans')
const f=value=>value.toFixed(2)
const rows=summary.map(s=>`| ${s.name} | ${s.limit} | ${s.page} | ${f(s.baseline.median)} / ${f(s.baseline.p95)} | ${f(s.current.median)} / ${f(s.current.p95)} | ${s.detail.baseline.products} → ${s.detail.current.products} | ${s.detail.baseline.postgresImageRows} → ${s.detail.current.postgresImageRows} |`)
fs.writeFileSync(path.join(root,'comparison.md'),[
  '| Escenario | Límite | Página | Anterior mediana / p95 ms | Actual mediana / p95 ms | Productos materializados | Filas de imágenes PostgreSQL |',
  '|---|---:|---:|---:|---:|---:|---:|',...rows,'',
  '600 muestras medidas, 100 calentamientos y 20 llamadas iniciales; 20 llamadas instrumentadas separadas. Sin HTTP de red. Filas de imágenes observadas en EXPLAIN separado, no instrumentación de la transferencia del protocolo.',
].join('\n'))
function nodes(plan,out=[]){out.push(plan);for(const child of plan.Plans||[])nodes(child,out);return out}
const overview=plans.map(p=>({scenario:p.scenario,variant:p.variant,
  kind:/FROM .*producto_imagenes/.test(p.sql)?'images':/COUNT\(/.test(p.sql)?'count':/SELECT id FROM/.test(p.sql)?'ids':'products',
  executionMs:p.plan['Execution Time'],planningMs:p.plan['Planning Time'],outputRows:p.plan.Plan['Actual Rows'],
  nodes:nodes(p.plan.Plan).map(n=>({type:n['Node Type'],relation:n['Relation Name'],rows:n['Actual Rows'],removed:n['Rows Removed by Filter'],sort:n['Sort Method'],sortSpace:n['Sort Space Used'],sortSpaceType:n['Sort Space Type'],sharedHits:n['Shared Hit Blocks'],sharedReads:n['Shared Read Blocks']}))}))
fs.writeFileSync(path.join(root,'plan-overview.json'),JSON.stringify(overview,null,2))
console.log(fs.readFileSync(path.join(root,'comparison.md'),'utf8'))
console.log(JSON.stringify(overview.filter(p=>p.variant==='current'&&['large-first','large-deep','large-empty','images-six'].includes(p.scenario)),null,2))
