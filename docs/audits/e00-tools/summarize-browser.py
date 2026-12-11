"""Summarize recorded E00 evidence; never access the application or .env."""
import json
import statistics
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'output/playwright'
AUDIT = ROOT / 'docs/audits'

def read(name):
    return json.loads((OUT / name).read_text(encoding='utf-8'))

def stats(values):
    values = [v for v in values if v is not None]
    return 'NM' if not values else f'{min(values):.1f} / {statistics.median(values):.1f} / {max(values):.1f} (n={len(values)})'

rows = sum([read(f'e00-measure-{d}.json')['results'] for d in ['desktop','mobile']], [])
lines = ['# E00 — Evidencia Playwright', '', 'Generado desde las 24 navegaciones conservadas. Unidades ms y bytes. Estadísticas: mínimo / mediana / máximo; NM no significa cero.', '',
         'Chrome 155.0.8059.85, Playwright 1.64.1, Windows, CPU i7-1165G7 (8 hilos), RAM 12.56 GB. Red CDP 1600/750 kbit/s, latencia 150 ms y CPU ×4 en ambos tamaños. Desktop 1365×900 DPR 1; mobile 390×844 DPR 2. Caché fría: contexto nuevo; caliente: mismo contexto después del recorrido y about:blank. Tres pares por ruta, secuenciales, pausa 30 s entre pares. Ventana inicial fija de 10 s. Sin extensiones del perfil personal; headless. Commit local 8466df0; commit desplegado desconocido.', '',
         'Intercepción de seguridad activa: bloquea prefetch de /carrito y cualquier solicitud fuera de la lista inspeccionada. POST /api/sesion solamente establece cookie efímera propia sin escritura DB. No HAR, cookies, cabeceras ni cuerpos privados exportados. No pruebas autenticadas ni compras. Las URLs de imágenes son alias hash.', '',
         '## Corridas originales', '', '| Perfil | Ruta | Corrida | Caché | Cards | Primera tarjeta visible | Primera imagen visible | LCP (elemento) | CLS | Solicitudes | Bytes completos | Estado catálogo |', '|---|---|---:|---|---:|---:|---:|---|---:|---:|---:|---|']
for r in rows:
    i=r['initial']; t=i['timing']; net=r['initialNetwork']; lcp=t['lcp']
    product=next((x for x in net if x['route'].startswith('/api/productos/publico')),None)
    status='completo' if product and product.get('totalMs') is not None and product.get('status')==200 else 'incompleto a 10 s'
    lines.append(f"| {r['device']} | {r['route']} | {r['run']} | {r['cache']} | {i['cards']} | {t['firstCardVisibleMs']} | {t['firstImageVisibleMs']} | {str(round(lcp['ms'],1))+' '+lcp['tag'] if lcp else 'NM'} | {t['cls']:.5f} | {len(net)} | {sum(x['transferBytes'] for x in net)} | {status} |")
lines += ['', 'Bytes: encodedDataLength de solicitudes terminadas; cero en caché no equivale a ausencia de recursos. Los intentos bloqueados cuentan como solicitudes. null significa no observado en la ventana. Cero tarjetas en accesorios solo se interpreta como vacío cuando la API terminó; no inferir vacío de las tres cargas desktop incompletas.', '', '## Estadísticas de portada', '', '| Perfil/caché | Métrica | Mín / mediana / máx |', '|---|---|---|']
for d in ['desktop','mobile']:
    for cache in ['cold','warm']:
        group=[r for r in rows if r['device']==d and r['cache']==cache and r['route']=='/']
        funcs={
            'tarjeta insertada DOM':lambda r:r['initial']['timing']['firstCardDomMs'],
            'tarjeta visible':lambda r:r['initial']['timing']['firstCardVisibleMs'],
            'imagen visible':lambda r:r['initial']['timing']['firstImageVisibleMs'],
            'TTFB navegación':lambda r:r['initial']['navigation'][0]['ttfbMs'],
            'LCP observado':lambda r:r['initial']['timing']['lcp']['ms'],
            'bytes iniciales':lambda r:sum(x['transferBytes'] for x in r['initialNetwork']),
            'ejecución JS CDP':lambda r:r['scriptInitialMs'],
            'modal visible':lambda r:next(x['feedbackMs'] for x in r['interactions'] if x['action']=='modal'),
            'imagen modal lista':lambda r:next(x['imageReadyMs'] for x in r['interactions'] if x['action']=='modal'),
            'imagen zoom lista':lambda r:next(x['imageReadyMs'] for x in r['interactions'] if x['action']=='zoom'),
        }
        for name,fn in funcs.items():lines.append(f'| {d}/{cache} | {name} | {stats([fn(r) for r in group])} |')
lines += ['', 'Visibilidad es un proxy comprobado en requestAnimationFrame con geometría e imagen complete/naturalWidth, no timestamp exacto de pintura. El detector de tarjeta visible observa h3: en escritorio el título queda bajo el pliegue por las imágenes de 600 px; NM no significa que la foto sea invisible. Usar imagen visible para presencia visual y DOM para inserción de tarjeta, sin confundir ambas. Interacciones incluyen automatización y dos frames de espera. No son INP, RUM ni percentiles de usuarios. CPU ×4 también en escritorio: no comparar directamente con Lighthouse desktop.', '', '## Solicitudes API iniciales', '', '| Perfil/caché/ruta | Solicitud | Inicio | Espera TTFB | Total | Estado |', '|---|---|---|---|---|---|']
for d in ['desktop','mobile']:
    for cache in ['cold','warm']:
        for route in ['/','/accesorios']:
            group=[r for r in rows if (r['device'],r['cache'],r['route'])==(d,cache,route)]
            urls=sorted({x['route'] for r in group for x in r['initialNetwork'] if x['route'].startswith('/api/')})
            for url in urls:
                calls=[x for r in group for x in r['initialNetwork'] if x['route']==url]
                lines.append(f"| {d}/{cache}/{route} | `{url}` | {stats([x.get('startMs') for x in calls])} | {stats([x.get('waitTtfbMs') for x in calls])} | {stats([x.get('totalMs') for x in calls])} | {dict(Counter(str(x.get('status','pendiente')) for x in calls))} |")
lines += ['', 'TTFB API es receiveHeadersStart−sendEnd de CDP; no es solo duración de DB/servidor. Solicitudes con n<3 no ofrecen una mediana reproducible de tres corridas. Initiator script y tiempos de cada solicitud en JSON de origen.', '', '## Scroll, imágenes y errores', '']
for d in ['desktop','mobile']:
    group=[r for r in rows if r['device']==d and r['route']=='/']
    scroll=[next(x for x in r['interactions'] if x['action']=='scroll') for r in group]
    images=group[0]['initial']['images']
    lines += [f"- {d}: grilla {group[0]['initial']['gridColumns']}; seis tarjetas iniciales; scroll {[(x['cardsBefore'],x['cardsAfter']) for x in scroll]}; nodos DOM {[(x['nodesBefore'],x['nodesAfter']) for x in scroll]}.",
              f"- {d}: imágenes iniciales cargadas {sum(x['loaded'] for x in images)}, fuera del viewport {sum(x['loaded'] and not x['visible'] for x in images)}. Primera imagen natural {images[0]['naturalWidth']}×{images[0]['naturalHeight']}; caja {images[0]['width']}×{images[0]['height']}; srcset={images[0]['srcset']}. object-fit:contain conserva proporción: caja no equivale a píxeles efectivos de foto.",
              f"- {d}: pausas rAF >50 ms durante scroll por corrida: {[len(x['rafGaps']) for x in scroll]}; duración máxima {stats([max([g['duration'] for g in x['rafGaps']],default=0) for x in scroll])}. Es indicio de jank bajo instrumentación, no conteo de renders React."]
errors=[e for r in rows for e in r['errors']]
http=[{'device':r['device'],'route':x['route'],'status':x['status']} for r in rows for x in r['network'] if x.get('status',0)>=400]
console=Counter(e['text'] for r in rows for e in r['console'])
lines += [f'- Excepciones de página: {len(errors)}; HTTP >=400: {http}.', f'- Consola (incluye bloqueo intencional): `{dict(console)}`.',
          '- Nueva sesión y contador al abrir/cerrar modal observables en network. Polling de detalle cada 10 s por código, con cleanup; no inferir fuga de memoria de una sola pasada o de JSHeapUsedSize. No evidencia actual que justifique virtualizar 10 tarjetas.', '', '## Accesibilidad y navegación', '']
if (OUT/'e00-accessibility.json').exists():
    for r in read('e00-accessibility.json')['results']:
        lines += [f"### {r['device']}", '', f"CSS compilado: {r['initial'].get('gridCss')}. Grilla: {r['initial']['gridColumns']}.",
                  f"Foco al abrir: {r['focusOnOpen']}; roles dialog: {r['dialogRoles']}; Escape modal/zoom: {r['escapeClosedModal']}/{r['escapeClosedZoom']}; scroll fondo: {r['backgroundScrollDelta']} px; foco al cerrar: {r['focusAfterClose']}.",
                  f"Cambio a segunda imagen: {r.get('galleryChangeMs')} ms, una sola observación; no baseline de tres repeticiones. Desktop coincidió con validaciones locales: no atribuir todo al sitio. Historial atrás/adelante: {r['historyBack']} / {r['historyForward']}; observación 1.5 s insuficiente para validar recuperación del catálogo.", '', '| Estado | Regla axe | Impacto | Elementos |', '|---|---|---|---|']
        for state in ['home','modal','zoom','accessories']:
            for v in r.get(state,{}).get('violations',[]):
                targets='; '.join(str(n['target']) for n in v['nodes'])
                lines.append(f"| {state} | {v['id']} | {v['impact']} | `{targets}` |")
        lines += ['', 'No fallos automatizados de alt, jerarquía o etiquetas de formulario en estos estados no certifica todas las rutas. El contraste mobile corresponde a badges de tarjetas 9–10 del fondo, no al texto del modal; axe no excluyó ese fondo porque no está marcado inert/aria-modal.', '']
if (OUT/'e00-mocked-scenarios.json').exists():
    lines += ['## Escenarios con APIs simuladas', '', 'Todas las rutas /api/* se respondieron localmente; nombres SYNTHETIC y sin DB. La carga de HTML/JS sigue usando el sitio publicado. Esperas fijas son ventanas de observación, no latencia exacta de categoría.', '', '| Escenario | Cards iniciales | Primer producto | Calls | Evidencia |', '|---|---:|---:|---:|---|']
    for r in read('e00-mocked-scenarios.json')['results']:
        ev=r.get('categoryResult',{}).get('headings') or r['snapshot'].replace('\n',' ')[:220]
        lines.append(f"| {r['scenario']} | {r['initial']['cards']} | {r['initial']['timing']['firstCardDomMs']} | {len(r['calls'])} | {ev} |")
lines += ['', '## Artefactos', '', '- [Desktop JSON](../../output/playwright/e00-measure-desktop.json), [mobile JSON](../../output/playwright/e00-measure-mobile.json).', '- [Axe, teclado y snapshots](../../output/playwright/e00-accessibility.json), [mocks](../../output/playwright/e00-mocked-scenarios.json).', '- Capturas `output/playwright/e00-{desktop,mobile}-{home,modal,zoom}.png`, solo catálogo público.']
(AUDIT/'E00-PLAYWRIGHT-RESUMEN.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')
print('E00-PLAYWRIGHT-RESUMEN.md actualizado; 24 navegaciones conservadas.')
