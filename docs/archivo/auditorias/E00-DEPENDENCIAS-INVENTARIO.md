> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E00 — Inventario íntegro de avisos npm

Fuente: JSON de audit y versiones de lockfile extraídas. Rangos afectados no son versiones corregidas; fixAvailable es sugerencia del resolvedor. Aplicabilidad y plan: [análisis de seguridad](E00-SEGURIDAD-DEPENDENCIAS.md). Los títulos son etiquetas del registro, no confirmación de explotación en Fimu.

## npm-audit.json

{'info': 0, 'low': 1, 'moderate': 5, 'high': 22, 'critical': 1, 'total': 29}

### @babel/core — low

Instalación: `[{"path": "node_modules/@babel/core", "version": "7.28.5", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-4x5r-pxfx-6jf8](https://github.com/advisories/GHSA-4x5r-pxfx-6jf8) | low | `<=7.29.0` | @babel/core: Arbitrary File Read via sourceMappingURL Comment |

### @cloudinary-util/url-loader — high

Instalación: `[{"path": "node_modules/@cloudinary-util/url-loader", "version": "5.10.4", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `{"name": "next-cloudinary", "version": "5.19.0", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| Transitivo: zod | Heredada | Ver paquete | — |

### @humanfs/node — moderate

Instalación: `[{"path": "node_modules/@humanfs/node", "version": "0.16.7", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-p498-v437-472g](https://github.com/advisories/GHSA-p498-v437-472g) | moderate | `<0.16.8` | humanfs: Recursive copy follows symlinked files and copies data from outside the source tree |

### @prisma/config — high

Instalación: `[{"path": "node_modules/@prisma/config", "version": "6.19.0", "dev": false, "devOptional": true}]`. Directa: False. Propuesta npm: `{"name": "prisma", "version": "7.10.1", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| Transitivo: deepmerge-ts | Heredada | Ver paquete | — |
| Transitivo: effect | Heredada | Ver paquete | — |

### ajv — moderate

Instalación: `[{"path": "node_modules/ajv", "version": "6.12.6", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-2g4f-4pwh-qvx6](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) | moderate | `<6.14.0` | ajv has ReDoS when using `$data` option |

### axios — high

Instalación: `[{"path": "node_modules/axios", "version": "1.13.2", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-3p68-rc4w-qgx5](https://github.com/advisories/GHSA-3p68-rc4w-qgx5) | moderate | `>=1.0.0 <1.15.0` | Axios has a NO_PROXY Hostname Normalization Bypass that Leads to SSRF |
| [GHSA-w9j2-pvgh-6h63](https://github.com/advisories/GHSA-w9j2-pvgh-6h63) | moderate | `>=1.0.0 <1.15.1` | Axios: Authentication Bypass via Prototype Pollution Gadget in `validateStatus` Merge Strategy |
| [GHSA-pmwg-cvhr-8vh7](https://github.com/advisories/GHSA-pmwg-cvhr-8vh7) | high | `>=1.0.0 <1.15.1` | Axios: Incomplete Fix for CVE-2025-62718 ÔÇö NO_PROXY Protection Bypassed via RFC 1122 Loopback Subnet (127.0.0.0/8) in Axios 1.15.0 |
| [GHSA-3w6x-2g7m-8v23](https://github.com/advisories/GHSA-3w6x-2g7m-8v23) | moderate | `>=1.0.0 <1.15.2` | Axios: Invisible JSON Response Tampering via Prototype Pollution Gadget in `parseReviver` |
| [GHSA-xhjh-pmcv-23jw](https://github.com/advisories/GHSA-xhjh-pmcv-23jw) | low | `>=1.0.0 <1.15.1` | Axios: Null Byte Injection via Reverse-Encoding in AxiosURLSearchParams |
| [GHSA-445q-vr5w-6q77](https://github.com/advisories/GHSA-445q-vr5w-6q77) | moderate | `>=1.0.0 <1.15.1` | Axios: CRLF Injection in multipart/form-data body via unsanitized blob.type in formDataToStream |
| [GHSA-m7pr-hjqh-92cm](https://github.com/advisories/GHSA-m7pr-hjqh-92cm) | moderate | `>=1.0.0 <1.15.1` | Axios: no_proxy bypass via IP alias allows SSRF |
| [GHSA-5c9x-8gcm-mpgx](https://github.com/advisories/GHSA-5c9x-8gcm-mpgx) | moderate | `>=1.0.0 <1.15.1` | Axios' HTTP adapter-streamed uploads bypass maxBodyLength when maxRedirects: 0 |
| [GHSA-vf2m-468p-8v99](https://github.com/advisories/GHSA-vf2m-468p-8v99) | moderate | `>=1.0.0 <1.15.1` | Axios: HTTP adapter streamed responses bypass maxContentLength |
| [GHSA-pf86-5x62-jrwf](https://github.com/advisories/GHSA-pf86-5x62-jrwf) | high | `>=1.0.0 <1.15.1` | Axios: Prototype Pollution Gadgets - Response Tampering, Data Exfiltration, and Request Hijacking |
| [GHSA-6chq-wfr3-2hj9](https://github.com/advisories/GHSA-6chq-wfr3-2hj9) | high | `>=1.0.0 <1.15.1` | Axios: Header Injection via Prototype Pollution |
| [GHSA-xx6v-rp6x-q39c](https://github.com/advisories/GHSA-xx6v-rp6x-q39c) | moderate | `>=1.0.0 <1.15.1` | Axios: XSRF Token Cross-Origin Leakage via Prototype Pollution Gadget in `withXSRFToken` Boolean Coercion |
| [GHSA-43fc-jf86-j433](https://github.com/advisories/GHSA-43fc-jf86-j433) | high | `>=1.0.0 <=1.13.4` | Axios is Vulnerable to Denial of Service via __proto__ Key in mergeConfig |
| [GHSA-q8qp-cvcw-x6jj](https://github.com/advisories/GHSA-q8qp-cvcw-x6jj) | high | `>=1.0.0 <1.15.2` | Axios has prototype pollution read-side gadgets in HTTP adapter that allow credential injection and request hijacking |
| [GHSA-fvcv-3m26-pcqx](https://github.com/advisories/GHSA-fvcv-3m26-pcqx) | moderate | `>=1.0.0 <1.15.0` | Axios has Unrestricted Cloud Metadata Exfiltration via Header Injection Chain |
| [GHSA-62hf-57xw-28j9](https://github.com/advisories/GHSA-62hf-57xw-28j9) | moderate | `>=1.0.0 <1.15.1` | Axios: unbounded recursion in toFormData causes DoS via deeply nested request data |
| [GHSA-hfxv-24rg-xrqf](https://github.com/advisories/GHSA-hfxv-24rg-xrqf) | high | `>=1.0.0 <1.16.0` | Axios: Regular Expression Denial of Service (ReDoS) via Cookie Name Injection |
| [GHSA-777c-7fjr-54vf](https://github.com/advisories/GHSA-777c-7fjr-54vf) | high | `>=1.7.0 <1.16.0` | Allocation of Resources Without Limits or Throttling in Axios |
| [GHSA-p92q-9vqr-4j8v](https://github.com/advisories/GHSA-p92q-9vqr-4j8v) | high | `>=1.0.0 <1.16.0` | Axios: Proxy-Authorization Credential Leak to Origin Server Across HTTP-to-HTTPS Redirect in Axios Node.js HTTP Adapter |
| [GHSA-j5f8-grm9-p9fc](https://github.com/advisories/GHSA-j5f8-grm9-p9fc) | high | `>=1.0.0 <1.16.0` | Axios: Proxy-Authorization header leaks to redirect target when proxy is re-evaluated to direct connection |
| [GHSA-3g43-6gmg-66jw](https://github.com/advisories/GHSA-3g43-6gmg-66jw) | high | `>=1.0.0 <1.15.2` | axios Vulnerable to Credential Theft and Response Hijacking via Prototype Pollution Gadget in Config Merge |
| [GHSA-35jp-ww65-95wh](https://github.com/advisories/GHSA-35jp-ww65-95wh) | high | `>=1.0.0 <1.16.0` | axios Vulnerable to Full Man-in-the-Middle via Prototype Pollution Gadget in `config.proxy` |
| [GHSA-898c-q2cr-xwhg](https://github.com/advisories/GHSA-898c-q2cr-xwhg) | moderate | `>=1.0.0 <1.16.0` | axios has DoS & Header Injection via Prototype Pollution Read-Side Gadgets in axios merge functions |
| [GHSA-mmx7-hfxf-jppx](https://github.com/advisories/GHSA-mmx7-hfxf-jppx) | moderate | `>=1.0.0 <1.18.0` | Axios: Prototype pollution gadgets can alter axios request construction |
| [GHSA-pmv8-rq9r-6j72](https://github.com/advisories/GHSA-pmv8-rq9r-6j72) | moderate | `>=1.0.0 <1.18.0` | Axios: Deep formToJSON Key Recursion Can Cause Denial of Service |
| [GHSA-mwf2-3pr3-8698](https://github.com/advisories/GHSA-mwf2-3pr3-8698) | moderate | `>=1.13.0 <1.18.0` | Axios: HTTP/2 streamed uploads bypass `maxBodyLength` |
| [GHSA-7q8q-rj6j-mhjq](https://github.com/advisories/GHSA-7q8q-rj6j-mhjq) | moderate | `>=1.0.0 <1.18.0` | Axios: Nested axios option objects can consume polluted prototype values |
| [GHSA-jqh4-m9w3-8hp9](https://github.com/advisories/GHSA-jqh4-m9w3-8hp9) | moderate | `>=1.7.0 <1.18.0` | Axios: Fetch adapter `ReadableStream` uploads bypass `maxBodyLength` |
| [GHSA-42h9-826w-cgv3](https://github.com/advisories/GHSA-42h9-826w-cgv3) | moderate | `>=1.0.0 <1.18.0` | Axios: Excessive recursion in formDataToJSON can cause denial of service |
| [GHSA-vh66-26gq-q6x8](https://github.com/advisories/GHSA-vh66-26gq-q6x8) | moderate | `>=1.7.0 <1.20.0` | Axios: Prototype pollution gadget in fetch adapter can alter outbound requests |
| [GHSA-9fr6-4gfg-395g](https://github.com/advisories/GHSA-9fr6-4gfg-395g) | moderate | `>=1.0.0 <1.20.0` | Axios: Prototype-Pollution Gadget in the Default Instance Allows Inherited Object.prototype.method to Override HTTP Method |
| [GHSA-3pq3-5fj3-cg6v](https://github.com/advisories/GHSA-3pq3-5fj3-cg6v) | high | `>=1.13.0 <1.20.0` | Axios: HTTP/2 adapter bypasses configured DNS lookup and proxy controls |
| [GHSA-542g-h47m-68v8](https://github.com/advisories/GHSA-542g-h47m-68v8) | high | `>=1.13.0 <1.20.0` | Axios: Denial of Service via Unhandled 'error' Event in HTTP/2 ClientHttp2Session Initialization |
| [GHSA-j8rh-479h-cp32](https://github.com/advisories/GHSA-j8rh-479h-cp32) | moderate | `>=1.0.0 <1.20.0` | Axios: Header Injection via Inherited headers After Minimal Interceptor |
| [GHSA-4hqw-qxg8-jxx2](https://github.com/advisories/GHSA-4hqw-qxg8-jxx2) | moderate | `>=1.12.0 <1.20.0` | Axios: Fetch Adapter Header Injection via Inherited FormData getHeaders |

### baseline-browser-mapping — moderate

Instalación: `[{"path": "node_modules/baseline-browser-mapping", "version": "2.8.28", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-w5vr-8v7q-w6rv](https://github.com/advisories/GHSA-w5vr-8v7q-w6rv) | moderate | `>=2.0.0 <2.11.0` | baseline-browser-mapping process termination on invalid input causes denial of service |

### brace-expansion — high

Instalación: `[{"path": "node_modules/@typescript-eslint/typescript-estree/node_modules/brace-expansion", "version": "2.0.2", "dev": true, "devOptional": false}, {"path": "node_modules/brace-expansion", "version": "1.1.12", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-f886-m6hf-6m8v](https://github.com/advisories/GHSA-f886-m6hf-6m8v) | moderate | `<1.1.13` | brace-expansion: Zero-step sequence causes process hang and memory exhaustion |
| [GHSA-f886-m6hf-6m8v](https://github.com/advisories/GHSA-f886-m6hf-6m8v) | moderate | `>=2.0.0 <2.0.3` | brace-expansion: Zero-step sequence causes process hang and memory exhaustion |
| [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp) | high | `>=2.0.0 <2.1.2` | brace-expansion: DoS via exponential-time expansion of consecutive non-expanding {} groups |
| [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp) | high | `<1.1.16` | brace-expansion: DoS via exponential-time expansion of consecutive non-expanding {} groups |
| [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg) | high | `<1.1.17` | brace-expansion: DoS via unbounded expansion length causing an out-of-memory process crash |
| [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg) | high | `>=2.0.0 <2.1.3` | brace-expansion: DoS via unbounded expansion length causing an out-of-memory process crash |
| [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895) | high | `>=2.0.0 <2.1.4` | brace-expansion: DoS via unbounded intermediate arrays, bypassing the CVE-2026-14257 mitigation |
| [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895) | high | `<1.1.18` | brace-expansion: DoS via unbounded intermediate arrays, bypassing the CVE-2026-14257 mitigation |
| [GHSA-q2hr-2g5m-vwhr](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr) | moderate | `<1.1.21` | brace-expansion: Quadratic-time expansion of the `{a},b}` rewrite causes CPU denial of service |
| [GHSA-q2hr-2g5m-vwhr](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr) | moderate | `>=2.0.0 <2.1.7` | brace-expansion: Quadratic-time expansion of the `{a},b}` rewrite causes CPU denial of service |
| [GHSA-qhr7-859c-m2p7](https://github.com/advisories/GHSA-qhr7-859c-m2p7) | high | `<1.1.20` | brace-expansion: DoS via uncontrolled recursion on nested brace groups causing stack exhaustion |
| [GHSA-qhr7-859c-m2p7](https://github.com/advisories/GHSA-qhr7-859c-m2p7) | high | `>=2.0.0 <2.1.6` | brace-expansion: DoS via uncontrolled recursion on nested brace groups causing stack exhaustion |
| [GHSA-6j4f-fj2g-mc7p](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) | high | `<1.1.19` | brace-expansion: DoS via uncontrolled recursion in parseCommaParts causing stack exhaustion |
| [GHSA-6j4f-fj2g-mc7p](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) | high | `>=2.0.0 <2.1.5` | brace-expansion: DoS via uncontrolled recursion in parseCommaParts causing stack exhaustion |

### browserslist — high

Instalación: `[{"path": "node_modules/browserslist", "version": "4.28.0", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-c83g-rgw3-j3cx](https://github.com/advisories/GHSA-c83g-rgw3-j3cx) | high | `<=4.28.6` | Browserslist: Unbounded memory growth (no cache eviction) via distinct query results, leading to eventual OOM |
| [GHSA-73wf-gq98-2v4g](https://github.com/advisories/GHSA-73wf-gq98-2v4g) | high | `<=4.28.6` | Browserslist: Uncaught crash / prototype write via untrusted browserslist-stats.json custom stats (normalizeStats) |

### deepmerge-ts — high

Instalación: `[{"path": "node_modules/deepmerge-ts", "version": "7.1.5", "dev": false, "devOptional": true}]`. Directa: False. Propuesta npm: `{"name": "prisma", "version": "7.10.1", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-ggr8-5vv4-36mx](https://github.com/advisories/GHSA-ggr8-5vv4-36mx) | high | `<8.0.0` | DeepmergeTS has stack exhaustion when merging recursive object graphs |

### defu — high

Instalación: `[{"path": "node_modules/defu", "version": "6.1.4", "dev": false, "devOptional": true}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-737v-mqg7-c878](https://github.com/advisories/GHSA-737v-mqg7-c878) | high | `<=6.1.4` | defu: Prototype pollution via `__proto__` key in defaults argument |

### effect — high

Instalación: `[{"path": "node_modules/effect", "version": "3.18.4", "dev": false, "devOptional": true}]`. Directa: False. Propuesta npm: `{"name": "prisma", "version": "7.10.1", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-38f7-945m-qr2g](https://github.com/advisories/GHSA-38f7-945m-qr2g) | high | `<3.20.0` | Effect `AsyncLocalStorage` context lost/contaminated inside Effect fibers under concurrent load with RPC |

### flatted — high

Instalación: `[{"path": "node_modules/flatted", "version": "3.3.3", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-25h7-pfq9-p65f](https://github.com/advisories/GHSA-25h7-pfq9-p65f) | high | `<3.4.0` | flatted vulnerable to unbounded recursion DoS in parse() revive phase |
| [GHSA-rf6f-7fwh-wjgh](https://github.com/advisories/GHSA-rf6f-7fwh-wjgh) | high | `<=3.4.1` | Prototype Pollution via parse() in NodeJS flatted |

### follow-redirects — moderate

Instalación: `[{"path": "node_modules/follow-redirects", "version": "1.15.11", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-r4q5-vmmm-2653](https://github.com/advisories/GHSA-r4q5-vmmm-2653) | moderate | `<=1.15.11` | follow-redirects leaks Custom Authentication Headers to Cross-Domain Redirect Targets |

### form-data — high

Instalación: `[{"path": "node_modules/form-data", "version": "4.0.5", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-hmw2-7cc7-3qxx](https://github.com/advisories/GHSA-hmw2-7cc7-3qxx) | high | `>=4.0.0 <4.0.6` | form-data: CRLF injection in form-data via unescaped multipart field names and filenames |

### js-yaml — high

Instalación: `[{"path": "node_modules/js-yaml", "version": "4.1.1", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-h67p-54hq-rp68](https://github.com/advisories/GHSA-h67p-54hq-rp68) | moderate | `>=4.0.0 <=4.1.1` | JS-YAML: Quadratic-complexity DoS in merge key handling via repeated aliases |
| [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m) | high | `>=4.0.0 <4.3.0` | js-yaml: YAML merge-key chains can force quadratic CPU consumption |
| [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj) | high | `>=4.0.0 <4.3.1` | JS-YAML: Quadratic CPU consumption in !!omap resolution (3.x and 4.x) ÔÇö CVE-2026-59870 fix not backported |
| [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh) | high | `>=4.0.0 <4.3.2` | js-yaml: maxTotalMergeKeys does not limit CPU use for empty merge sources |

### jws — high

Instalación: `[{"path": "node_modules/jws", "version": "3.2.2", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-869p-cjfg-cm3x](https://github.com/advisories/GHSA-869p-cjfg-cm3x) | high | `<3.2.3` | auth0/node-jws Improperly Verifies HMAC Signature |

### minimatch — high

Instalación: `[{"path": "node_modules/@typescript-eslint/typescript-estree/node_modules/minimatch", "version": "9.0.5", "dev": true, "devOptional": false}, {"path": "node_modules/minimatch", "version": "3.1.2", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) | high | `<3.1.3` | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern |
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) | high | `>=9.0.0 <9.0.6` | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) | high | `<3.1.3` | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) | high | `>=9.0.0 <9.0.7` | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) | high | `<3.1.4` | minimatch ReDoS: nested *() extglobs generate catastrophically backtracking regular expressions |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) | high | `>=9.0.0 <9.0.7` | minimatch ReDoS: nested *() extglobs generate catastrophically backtracking regular expressions |

### nanoid — high

Instalación: `[{"path": "node_modules/nanoid", "version": "3.3.11", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-28wg-ghj8-5hjv](https://github.com/advisories/GHSA-28wg-ghj8-5hjv) | high | `<3.3.16` | nanoid: non-secure generators can loop indefinitely with negative size |
| [GHSA-2v37-7h3g-55p8](https://github.com/advisories/GHSA-2v37-7h3g-55p8) | high | `<3.3.18` | nanoid: custom generators can loop indefinitely when size is zero |
| [GHSA-xwg4-73v4-xw9w](https://github.com/advisories/GHSA-xwg4-73v4-xw9w) | high | `<3.3.12` | nanoid: Integer Overflow or Wraparound |

### next — critical

Instalación: `[{"path": "node_modules/next", "version": "16.0.7", "dev": false, "devOptional": false}]`. Directa: True. Propuesta npm: `{"name": "next", "version": "16.4.3", "isSemVerMajor": false}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-w37m-7fhw-fmv9](https://github.com/advisories/GHSA-w37m-7fhw-fmv9) | moderate | `>=16.0.0-beta.0 <16.0.9` | Next Server Actions Source Code Exposure  |
| [GHSA-mwv6-3258-q52c](https://github.com/advisories/GHSA-mwv6-3258-q52c) | high | `>=16.0.0-beta.0 <16.0.9` | Next Vulnerable to Denial of Service with Server Components |
| [GHSA-9g9p-9gw9-jx7f](https://github.com/advisories/GHSA-9g9p-9gw9-jx7f) | moderate | `>=15.6.0-canary.0 <16.1.5` | Next.js self-hosted applications vulnerable to DoS via Image Optimizer remotePatterns configuration |
| [GHSA-h25m-26qc-wcjf](https://github.com/advisories/GHSA-h25m-26qc-wcjf) | high | `>=16.0.0-beta.0 <16.0.11` | Next.js HTTP request deserialization can lead to DoS when using insecure React Server Components |
| [GHSA-ggv3-7p47-pfv8](https://github.com/advisories/GHSA-ggv3-7p47-pfv8) | moderate | `>=16.0.0-beta.0 <16.1.7` | Next.js: HTTP request smuggling in rewrites |
| [GHSA-3x4c-7xq6-9pq8](https://github.com/advisories/GHSA-3x4c-7xq6-9pq8) | moderate | `>=16.0.0-beta.0 <16.1.7` | Next.js: Unbounded next/image disk cache growth can exhaust storage |
| [GHSA-h27x-g6w4-24gq](https://github.com/advisories/GHSA-h27x-g6w4-24gq) | moderate | `>=16.0.1 <16.1.7` | Next.js: Unbounded postponed resume buffering can lead to DoS |
| [GHSA-mq59-m269-xvcx](https://github.com/advisories/GHSA-mq59-m269-xvcx) | moderate | `>=16.0.1 <16.1.7` | Next.js: null origin can bypass Server Actions CSRF checks |
| [GHSA-jcc7-9wpm-mj36](https://github.com/advisories/GHSA-jcc7-9wpm-mj36) | low | `>=16.0.1 <16.1.7` | Next.js: null origin can bypass dev HMR websocket CSRF checks |
| [GHSA-5f7q-jpqc-wp7h](https://github.com/advisories/GHSA-5f7q-jpqc-wp7h) | moderate | `>=16.0.0-beta.0 <16.1.5` | Next.js has Unbounded Memory Consumption via PPR Resume Endpoint  |
| [GHSA-q4gf-8mx6-v5v3](https://github.com/advisories/GHSA-q4gf-8mx6-v5v3) | high | `>=16.0.0-beta.0 <16.2.3` | Next.js has a Denial of Service with Server Components |
| [GHSA-8h8q-6873-q5fj](https://github.com/advisories/GHSA-8h8q-6873-q5fj) | high | `>=16.0.0 <16.2.5` | Next.js Vulnerable to Denial of Service with Server Components |
| [GHSA-26hh-7cqf-hhc6](https://github.com/advisories/GHSA-26hh-7cqf-hhc6) | high | `>=16.0.0 <16.2.6` | Next.js has a Middleware / Proxy bypass in App Router applications via segment-prefetch routes - Incomplete Fix Follow-Up |
| [GHSA-3g8h-86w9-wvmq](https://github.com/advisories/GHSA-3g8h-86w9-wvmq) | low | `>=16.0.0 <16.2.5` | Next.js's Middleware / Proxy redirects can be cache-poisoned |
| [GHSA-ffhc-5mcf-pf4q](https://github.com/advisories/GHSA-ffhc-5mcf-pf4q) | moderate | `>=16.0.0 <16.2.5` | Next.js vulnerable to cross-site scripting in App Router applications using CSP nonces |
| [GHSA-vfv6-92ff-j949](https://github.com/advisories/GHSA-vfv6-92ff-j949) | low | `>=16.0.0 <16.2.5` | Next.js vulnerable to cache poisoning via collisions in React Server Component cache-busting |
| [GHSA-gx5p-jg67-6x7h](https://github.com/advisories/GHSA-gx5p-jg67-6x7h) | moderate | `>=16.0.0 <16.2.5` | Next.js has cross-site scripting in beforeInteractive scripts with untrusted input |
| [GHSA-mg66-mrh9-m8jx](https://github.com/advisories/GHSA-mg66-mrh9-m8jx) | high | `>=16.0.0 <16.2.5` | Next.js vulnerable to Denial of Service via connection exhaustion in applications using Cache Components |
| [GHSA-h64f-5h5j-jqjh](https://github.com/advisories/GHSA-h64f-5h5j-jqjh) | moderate | `>=16.0.0 <16.2.5` | Next.js has a Denial of Service in the Image Optimization API |
| [GHSA-c4j6-fc7j-m34r](https://github.com/advisories/GHSA-c4j6-fc7j-m34r) | high | `>=16.0.0 <16.2.5` | Next.js vulnerable to server-side request forgery in applications using WebSocket upgrades |
| [GHSA-492v-c6pp-mqqv](https://github.com/advisories/GHSA-492v-c6pp-mqqv) | high | `>=16.0.0 <16.2.5` | Next.js has a Middleware / Proxy bypass through dynamic route parameter injection |
| [GHSA-wfc6-r584-vfw7](https://github.com/advisories/GHSA-wfc6-r584-vfw7) | moderate | `>=16.0.0 <16.2.5` | Next.js vulnerable to cache poisoning in React Server Component responses |
| [GHSA-267c-6grr-h53f](https://github.com/advisories/GHSA-267c-6grr-h53f) | high | `>=16.0.0 <16.2.5` | Next.js has a Middleware / Proxy bypass in App Router applications via segment-prefetch routes |
| [GHSA-36qx-fr4f-26g5](https://github.com/advisories/GHSA-36qx-fr4f-26g5) | high | `>=16.0.0 <16.2.5` | Next.js has a Middleware / Proxy bypass in Pages Router applications using i18n |
| [GHSA-6gpp-xcg3-4w24](https://github.com/advisories/GHSA-6gpp-xcg3-4w24) | high | `>=16.0.0 <16.2.11` | Next.js: Middleware / Proxy bypass in App Router applications using Turbopack and single locale |
| [GHSA-m99w-x7hq-7vfj](https://github.com/advisories/GHSA-m99w-x7hq-7vfj) | high | `>=16.0.0 <16.2.11` | Next.js: Denial of Service in App Router using Server Actions |
| [GHSA-89xv-2m56-2m9x](https://github.com/advisories/GHSA-89xv-2m56-2m9x) | high | `>=16.0.0 <16.2.11` | Next.js: Server-Side Request Forgery in Server Actions on custom servers |
| [GHSA-68g3-v927-f742](https://github.com/advisories/GHSA-68g3-v927-f742) | moderate | `>=16.0.0 <16.2.11` | Next.js: Cache confusion of response bodies for requests with bodies |
| [GHSA-4633-3j49-mh5q](https://github.com/advisories/GHSA-4633-3j49-mh5q) | moderate | `>=16.0.0 <16.2.11` | Next.js: Cache confusion of response bodies for requests with bodies containing invalid UTF-8 byte sequences |
| [GHSA-4c39-4ccg-62r3](https://github.com/advisories/GHSA-4c39-4ccg-62r3) | moderate | `>=16.0.0 <16.2.11` | Next.js: Unbounded Server Action payload in Edge runtime |
| [GHSA-p9j2-gv94-2wf4](https://github.com/advisories/GHSA-p9j2-gv94-2wf4) | high | `>=16.0.0 <16.2.11` | Next.js: Server-Side Request Forgery in rewrites via attacker-controlled destination hostname |
| [GHSA-q8wf-6r8g-63ch](https://github.com/advisories/GHSA-q8wf-6r8g-63ch) | moderate | `>=16.0.0 <16.2.11` | Next.js: Denial of Service in the Image Optimization API using SVGs |
| [GHSA-955p-x3mx-jcvp](https://github.com/advisories/GHSA-955p-x3mx-jcvp) | moderate | `>=16.0.0 <16.2.11` | Next.js: Unauthenticated disclosure of internal Server Function endpoints |
| [GHSA-p293-qw3h-jr36](https://github.com/advisories/GHSA-p293-qw3h-jr36) | critical | `>=16.0.0 <16.3.3` | Next.js: Unauthenticated Remote Code Execution on windows-hosted servers |
| [GHSA-2xp9-vwfh-vxw4](https://github.com/advisories/GHSA-2xp9-vwfh-vxw4) | critical | `>=16.0.0 <16.3.3` | Next.js: Unauthenticated Remote Code Execution in Image Optimization API when AVIF files are used |
| [GHSA-4jqv-mc3x-m676](https://github.com/advisories/GHSA-4jqv-mc3x-m676) | moderate | `>=16.0.0 <16.3.8` | Next.js has cache poisoning of SSG and ISR pages in self-hosted applications |
| [GHSA-39w2-rjm5-chcv](https://github.com/advisories/GHSA-39w2-rjm5-chcv) | low | `>=16.0.0 <16.3.8` | Next.js has information disclosure in development server's Model Context Protocol endpoint |
| [GHSA-f87g-xv8r-7p7x](https://github.com/advisories/GHSA-f87g-xv8r-7p7x) | moderate | `>=16.0.0 <16.3.8` | Next.js has information disclosure in App Router metadata image routes via dynamicParams bypass |
| [GHSA-mcj8-r9mp-w47p](https://github.com/advisories/GHSA-mcj8-r9mp-w47p) | moderate | `>=16.0.0 <16.3.8` | Next.js has cache poisoning in SSG/ISR rendering that leads to cross-user content substitution and persistent denial of service |
| [GHSA-cjq9-62q9-8jv4](https://github.com/advisories/GHSA-cjq9-62q9-8jv4) | high | `>=16.0.0 <16.3.8` | Next.js has Server-Side Request Forgery in Image Optimization |
| [GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw) | critical | `>=16.0.0 <=16.4.0` | Next.js: Unauthenticated Remote Code Execution in Image Optimization API when SVG files are used |
| [GHSA-p3m5-59mp-jv5r](https://github.com/advisories/GHSA-p3m5-59mp-jv5r) | high | `>=16.0.0 <=16.4.0` | Next.js: Denial of Service in App Router using Server Actions |
| [GHSA-673q-mjm6-r5xr](https://github.com/advisories/GHSA-673q-mjm6-r5xr) | critical | `>=16.0.0 <=16.4.0` | Next.js: Unauthenticated Remote Code Execution in `use cache` functions returning typed arrays |
| Transitivo: postcss | Heredada | Ver paquete | — |
| Transitivo: sharp | Heredada | Ver paquete | — |

### next-cloudinary — high

Instalación: `[{"path": "node_modules/next-cloudinary", "version": "6.17.5", "dev": false, "devOptional": false}]`. Directa: True. Propuesta npm: `{"name": "next-cloudinary", "version": "5.19.0", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| Transitivo: @cloudinary-util/url-loader | Heredada | Ver paquete | — |

### picomatch — high

Instalación: `[{"path": "node_modules/picomatch", "version": "2.3.1", "dev": true, "devOptional": false}, {"path": "node_modules/tinyglobby/node_modules/picomatch", "version": "4.0.3", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-3v7f-55p6-f55p](https://github.com/advisories/GHSA-3v7f-55p6-f55p) | moderate | `<2.3.2` | Picomatch: Method Injection in POSIX Character Classes causes incorrect Glob Matching |
| [GHSA-3v7f-55p6-f55p](https://github.com/advisories/GHSA-3v7f-55p6-f55p) | moderate | `>=4.0.0 <4.0.4` | Picomatch: Method Injection in POSIX Character Classes causes incorrect Glob Matching |
| [GHSA-c2c7-rcm5-vvqj](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj) | high | `<2.3.2` | Picomatch has a ReDoS vulnerability via extglob quantifiers |
| [GHSA-c2c7-rcm5-vvqj](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj) | high | `>=4.0.0 <4.0.4` | Picomatch has a ReDoS vulnerability via extglob quantifiers |

### postcss — high

Instalación: `[{"path": "node_modules/next/node_modules/postcss", "version": "8.4.31", "dev": false, "devOptional": false}, {"path": "node_modules/postcss", "version": "8.5.6", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `{"name": "next", "version": "16.4.3", "isSemVerMajor": false}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93) | moderate | `<8.5.10` | PostCSS has XSS via Unescaped </style> in its CSS Stringify Output |
| [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q) | high | `<=8.5.11` | PostCSS: Arbitrary file read and information disclosure via attacker-controlled sourceMappingURL in CSS comments |
| [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp) | moderate | `<=8.5.22` | PostCSS: incomplete fix of GHSA-6g55-p6wh-862q ÔÇö attacker-controlled sourceMappingURL reads arbitrary .map files when `from` is unset |
| [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) | high | `<=8.5.17` | PostCSS: Path Traversal in Previous Source Map Auto-Loading (sourceMappingURL) leads to Arbitrary .map File Disclosure |

### prisma — high

Instalación: `[{"path": "node_modules/prisma", "version": "6.19.0", "dev": false, "devOptional": true}]`. Directa: True. Propuesta npm: `{"name": "prisma", "version": "7.10.1", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| Transitivo: @prisma/config | Heredada | Ver paquete | — |

### qs — moderate

Instalación: `[{"path": "node_modules/qs", "version": "6.14.0", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883) | low | `>=6.7.0 <=6.14.1` | qs's arrayLimit bypass in comma parsing allows denial of service |
| [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p) | moderate | `<6.14.1` | qs's arrayLimit bypass in its bracket notation allows DoS via memory exhaustion |
| [GHSA-q8mj-m7cp-5q26](https://github.com/advisories/GHSA-q8mj-m7cp-5q26) | moderate | `>=6.11.1 <=6.15.1` | qs has a remotely triggerable DoS: qs.stringify crashes with TypeError on null/undefined entries in comma-format arrays when encodeValuesOnly is set |
| [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g) | moderate | `>=2.2.5 <6.16.0` | qs: Denial of Service via Attacker Controlled isBuffer |

### sharp — high

Instalación: `[{"path": "node_modules/sharp", "version": "0.34.5", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `{"name": "next", "version": "16.4.3", "isSemVerMajor": false}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-f88m-g3jw-g9cj](https://github.com/advisories/GHSA-f88m-g3jw-g9cj) | high | `<0.35.0` | sharp inherited vulnerabilities in libvips: CVE-2026-33327, CVE-2026-33328, CVE-2026-35590, CVE-2026-35591 |
| [GHSA-rgj7-g3m4-5g8c](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c) | high | `<0.35.4` | sharp: Vulnerabilities in libheif: GHSA-g89c-p67h-r497 and GHSA-2jg2-4ch7-h545 |
| [GHSA-wq5f-xc86-pv6w](https://github.com/advisories/GHSA-wq5f-xc86-pv6w) | high | `<0.35.5` | sharp : Vulnerability in librsvg dependency CVE-2026-96889 |

### source-map-js — high

Instalación: `[{"path": "node_modules/source-map-js", "version": "1.2.1", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) | high | `>=1.0.0 <1.2.2` | source-map-js allows event-loop denial of service through indexed source-map section offsets |

### ws — high

Instalación: `[{"path": "node_modules/ws", "version": "8.18.3", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-58qx-3vcg-4xpx](https://github.com/advisories/GHSA-58qx-3vcg-4xpx) | moderate | `>=8.0.0 <8.20.1` | ws: Uninitialized memory disclosure |
| [GHSA-96hv-2xvq-fx4p](https://github.com/advisories/GHSA-96hv-2xvq-fx4p) | high | `>=8.0.0 <8.21.0` | ws: Memory exhaustion DoS from tiny fragments and data chunks |

### zod — high

Instalación: `[{"path": "node_modules/@cloudinary-util/url-loader/node_modules/zod", "version": "3.25.76", "dev": false, "devOptional": false}, {"path": "node_modules/zod", "version": "4.1.12", "dev": true, "devOptional": false}]`. Directa: False. Propuesta npm: `{"name": "next-cloudinary", "version": "5.19.0", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) | high | `<4.6.6` | Zod can exhaust memory while validating oversized constrained collections |

## npm-audit-production-2026-10-23.json

{'info': 0, 'low': 0, 'moderate': 2, 'high': 16, 'critical': 1, 'total': 19}

### @cloudinary-util/url-loader — high

Instalación: `[{"path": "node_modules/@cloudinary-util/url-loader", "version": "5.10.4", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `{"name": "next-cloudinary", "version": "5.19.0", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| Transitivo: zod | Heredada | Ver paquete | — |

### @prisma/config — high

Instalación: `[{"path": "node_modules/@prisma/config", "version": "6.19.0", "dev": false, "devOptional": true}]`. Directa: False. Propuesta npm: `{"name": "prisma", "version": "7.10.1", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| Transitivo: deepmerge-ts | Heredada | Ver paquete | — |
| Transitivo: effect | Heredada | Ver paquete | — |

### axios — high

Instalación: `[{"path": "node_modules/axios", "version": "1.13.2", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-3p68-rc4w-qgx5](https://github.com/advisories/GHSA-3p68-rc4w-qgx5) | moderate | `>=1.0.0 <1.15.0` | Axios has a NO_PROXY Hostname Normalization Bypass that Leads to SSRF |
| [GHSA-w9j2-pvgh-6h63](https://github.com/advisories/GHSA-w9j2-pvgh-6h63) | moderate | `>=1.0.0 <1.15.1` | Axios: Authentication Bypass via Prototype Pollution Gadget in `validateStatus` Merge Strategy |
| [GHSA-pmwg-cvhr-8vh7](https://github.com/advisories/GHSA-pmwg-cvhr-8vh7) | high | `>=1.0.0 <1.15.1` | Axios: Incomplete Fix for CVE-2025-62718 — NO_PROXY Protection Bypassed via RFC 1122 Loopback Subnet (127.0.0.0/8) in Axios 1.15.0 |
| [GHSA-3w6x-2g7m-8v23](https://github.com/advisories/GHSA-3w6x-2g7m-8v23) | moderate | `>=1.0.0 <1.15.2` | Axios: Invisible JSON Response Tampering via Prototype Pollution Gadget in `parseReviver` |
| [GHSA-xhjh-pmcv-23jw](https://github.com/advisories/GHSA-xhjh-pmcv-23jw) | low | `>=1.0.0 <1.15.1` | Axios: Null Byte Injection via Reverse-Encoding in AxiosURLSearchParams |
| [GHSA-445q-vr5w-6q77](https://github.com/advisories/GHSA-445q-vr5w-6q77) | moderate | `>=1.0.0 <1.15.1` | Axios: CRLF Injection in multipart/form-data body via unsanitized blob.type in formDataToStream |
| [GHSA-m7pr-hjqh-92cm](https://github.com/advisories/GHSA-m7pr-hjqh-92cm) | moderate | `>=1.0.0 <1.15.1` | Axios: no_proxy bypass via IP alias allows SSRF |
| [GHSA-5c9x-8gcm-mpgx](https://github.com/advisories/GHSA-5c9x-8gcm-mpgx) | moderate | `>=1.0.0 <1.15.1` | Axios' HTTP adapter-streamed uploads bypass maxBodyLength when maxRedirects: 0 |
| [GHSA-vf2m-468p-8v99](https://github.com/advisories/GHSA-vf2m-468p-8v99) | moderate | `>=1.0.0 <1.15.1` | Axios: HTTP adapter streamed responses bypass maxContentLength |
| [GHSA-pf86-5x62-jrwf](https://github.com/advisories/GHSA-pf86-5x62-jrwf) | high | `>=1.0.0 <1.15.1` | Axios: Prototype Pollution Gadgets - Response Tampering, Data Exfiltration, and Request Hijacking |
| [GHSA-6chq-wfr3-2hj9](https://github.com/advisories/GHSA-6chq-wfr3-2hj9) | high | `>=1.0.0 <1.15.1` | Axios: Header Injection via Prototype Pollution |
| [GHSA-xx6v-rp6x-q39c](https://github.com/advisories/GHSA-xx6v-rp6x-q39c) | moderate | `>=1.0.0 <1.15.1` | Axios: XSRF Token Cross-Origin Leakage via Prototype Pollution Gadget in `withXSRFToken` Boolean Coercion |
| [GHSA-43fc-jf86-j433](https://github.com/advisories/GHSA-43fc-jf86-j433) | high | `>=1.0.0 <=1.13.4` | Axios is Vulnerable to Denial of Service via __proto__ Key in mergeConfig |
| [GHSA-q8qp-cvcw-x6jj](https://github.com/advisories/GHSA-q8qp-cvcw-x6jj) | high | `>=1.0.0 <1.15.2` | Axios has prototype pollution read-side gadgets in HTTP adapter that allow credential injection and request hijacking |
| [GHSA-fvcv-3m26-pcqx](https://github.com/advisories/GHSA-fvcv-3m26-pcqx) | moderate | `>=1.0.0 <1.15.0` | Axios has Unrestricted Cloud Metadata Exfiltration via Header Injection Chain |
| [GHSA-62hf-57xw-28j9](https://github.com/advisories/GHSA-62hf-57xw-28j9) | moderate | `>=1.0.0 <1.15.1` | Axios: unbounded recursion in toFormData causes DoS via deeply nested request data |
| [GHSA-hfxv-24rg-xrqf](https://github.com/advisories/GHSA-hfxv-24rg-xrqf) | high | `>=1.0.0 <1.16.0` | Axios: Regular Expression Denial of Service (ReDoS) via Cookie Name Injection |
| [GHSA-777c-7fjr-54vf](https://github.com/advisories/GHSA-777c-7fjr-54vf) | high | `>=1.7.0 <1.16.0` | Allocation of Resources Without Limits or Throttling in Axios |
| [GHSA-p92q-9vqr-4j8v](https://github.com/advisories/GHSA-p92q-9vqr-4j8v) | high | `>=1.0.0 <1.16.0` | Axios: Proxy-Authorization Credential Leak to Origin Server Across HTTP-to-HTTPS Redirect in Axios Node.js HTTP Adapter |
| [GHSA-j5f8-grm9-p9fc](https://github.com/advisories/GHSA-j5f8-grm9-p9fc) | high | `>=1.0.0 <1.16.0` | Axios: Proxy-Authorization header leaks to redirect target when proxy is re-evaluated to direct connection |
| [GHSA-3g43-6gmg-66jw](https://github.com/advisories/GHSA-3g43-6gmg-66jw) | high | `>=1.0.0 <1.15.2` | axios Vulnerable to Credential Theft and Response Hijacking via Prototype Pollution Gadget in Config Merge |
| [GHSA-35jp-ww65-95wh](https://github.com/advisories/GHSA-35jp-ww65-95wh) | high | `>=1.0.0 <1.16.0` | axios Vulnerable to Full Man-in-the-Middle via Prototype Pollution Gadget in `config.proxy` |
| [GHSA-898c-q2cr-xwhg](https://github.com/advisories/GHSA-898c-q2cr-xwhg) | moderate | `>=1.0.0 <1.16.0` | axios has DoS & Header Injection via Prototype Pollution Read-Side Gadgets in axios merge functions |
| [GHSA-mmx7-hfxf-jppx](https://github.com/advisories/GHSA-mmx7-hfxf-jppx) | moderate | `>=1.0.0 <1.18.0` | Axios: Prototype pollution gadgets can alter axios request construction |
| [GHSA-pmv8-rq9r-6j72](https://github.com/advisories/GHSA-pmv8-rq9r-6j72) | moderate | `>=1.0.0 <1.18.0` | Axios: Deep formToJSON Key Recursion Can Cause Denial of Service |
| [GHSA-mwf2-3pr3-8698](https://github.com/advisories/GHSA-mwf2-3pr3-8698) | moderate | `>=1.13.0 <1.18.0` | Axios: HTTP/2 streamed uploads bypass `maxBodyLength` |
| [GHSA-7q8q-rj6j-mhjq](https://github.com/advisories/GHSA-7q8q-rj6j-mhjq) | moderate | `>=1.0.0 <1.18.0` | Axios: Nested axios option objects can consume polluted prototype values |
| [GHSA-jqh4-m9w3-8hp9](https://github.com/advisories/GHSA-jqh4-m9w3-8hp9) | moderate | `>=1.7.0 <1.18.0` | Axios: Fetch adapter `ReadableStream` uploads bypass `maxBodyLength` |
| [GHSA-42h9-826w-cgv3](https://github.com/advisories/GHSA-42h9-826w-cgv3) | moderate | `>=1.0.0 <1.18.0` | Axios: Excessive recursion in formDataToJSON can cause denial of service |
| [GHSA-vh66-26gq-q6x8](https://github.com/advisories/GHSA-vh66-26gq-q6x8) | moderate | `>=1.7.0 <1.20.0` | Axios: Prototype pollution gadget in fetch adapter can alter outbound requests |
| [GHSA-9fr6-4gfg-395g](https://github.com/advisories/GHSA-9fr6-4gfg-395g) | moderate | `>=1.0.0 <1.20.0` | Axios: Prototype-Pollution Gadget in the Default Instance Allows Inherited Object.prototype.method to Override HTTP Method |
| [GHSA-3pq3-5fj3-cg6v](https://github.com/advisories/GHSA-3pq3-5fj3-cg6v) | high | `>=1.13.0 <1.20.0` | Axios: HTTP/2 adapter bypasses configured DNS lookup and proxy controls |
| [GHSA-542g-h47m-68v8](https://github.com/advisories/GHSA-542g-h47m-68v8) | high | `>=1.13.0 <1.20.0` | Axios: Denial of Service via Unhandled 'error' Event in HTTP/2 ClientHttp2Session Initialization |
| [GHSA-j8rh-479h-cp32](https://github.com/advisories/GHSA-j8rh-479h-cp32) | moderate | `>=1.0.0 <1.20.0` | Axios: Header Injection via Inherited headers After Minimal Interceptor |
| [GHSA-4hqw-qxg8-jxx2](https://github.com/advisories/GHSA-4hqw-qxg8-jxx2) | moderate | `>=1.12.0 <1.20.0` | Axios: Fetch Adapter Header Injection via Inherited FormData getHeaders |

### deepmerge-ts — high

Instalación: `[{"path": "node_modules/deepmerge-ts", "version": "7.1.5", "dev": false, "devOptional": true}]`. Directa: False. Propuesta npm: `{"name": "prisma", "version": "7.10.1", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-ggr8-5vv4-36mx](https://github.com/advisories/GHSA-ggr8-5vv4-36mx) | high | `<8.0.0` | DeepmergeTS has stack exhaustion when merging recursive object graphs |

### defu — high

Instalación: `[{"path": "node_modules/defu", "version": "6.1.4", "dev": false, "devOptional": true}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-737v-mqg7-c878](https://github.com/advisories/GHSA-737v-mqg7-c878) | high | `<=6.1.4` | defu: Prototype pollution via `__proto__` key in defaults argument |

### effect — high

Instalación: `[{"path": "node_modules/effect", "version": "3.18.4", "dev": false, "devOptional": true}]`. Directa: False. Propuesta npm: `{"name": "prisma", "version": "7.10.1", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-38f7-945m-qr2g](https://github.com/advisories/GHSA-38f7-945m-qr2g) | high | `<3.20.0` | Effect `AsyncLocalStorage` context lost/contaminated inside Effect fibers under concurrent load with RPC |

### follow-redirects — moderate

Instalación: `[{"path": "node_modules/follow-redirects", "version": "1.15.11", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-r4q5-vmmm-2653](https://github.com/advisories/GHSA-r4q5-vmmm-2653) | moderate | `<=1.15.11` | follow-redirects leaks Custom Authentication Headers to Cross-Domain Redirect Targets |

### form-data — high

Instalación: `[{"path": "node_modules/form-data", "version": "4.0.5", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-hmw2-7cc7-3qxx](https://github.com/advisories/GHSA-hmw2-7cc7-3qxx) | high | `>=4.0.0 <4.0.6` | form-data: CRLF injection in form-data via unescaped multipart field names and filenames |

### jws — high

Instalación: `[{"path": "node_modules/jws", "version": "3.2.2", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-869p-cjfg-cm3x](https://github.com/advisories/GHSA-869p-cjfg-cm3x) | high | `<3.2.3` | auth0/node-jws Improperly Verifies HMAC Signature |

### nanoid — high

Instalación: `[{"path": "node_modules/nanoid", "version": "3.3.11", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-28wg-ghj8-5hjv](https://github.com/advisories/GHSA-28wg-ghj8-5hjv) | high | `<3.3.16` | nanoid: non-secure generators can loop indefinitely with negative size |
| [GHSA-2v37-7h3g-55p8](https://github.com/advisories/GHSA-2v37-7h3g-55p8) | high | `<3.3.18` | nanoid: custom generators can loop indefinitely when size is zero |
| [GHSA-xwg4-73v4-xw9w](https://github.com/advisories/GHSA-xwg4-73v4-xw9w) | high | `<3.3.12` | nanoid: Integer Overflow or Wraparound |

### next — critical

Instalación: `[{"path": "node_modules/next", "version": "16.0.7", "dev": false, "devOptional": false}]`. Directa: True. Propuesta npm: `{"name": "next", "version": "16.4.3", "isSemVerMajor": false}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-w37m-7fhw-fmv9](https://github.com/advisories/GHSA-w37m-7fhw-fmv9) | moderate | `>=16.0.0-beta.0 <16.0.9` | Next Server Actions Source Code Exposure  |
| [GHSA-mwv6-3258-q52c](https://github.com/advisories/GHSA-mwv6-3258-q52c) | high | `>=16.0.0-beta.0 <16.0.9` | Next Vulnerable to Denial of Service with Server Components |
| [GHSA-9g9p-9gw9-jx7f](https://github.com/advisories/GHSA-9g9p-9gw9-jx7f) | moderate | `>=15.6.0-canary.0 <16.1.5` | Next.js self-hosted applications vulnerable to DoS via Image Optimizer remotePatterns configuration |
| [GHSA-h25m-26qc-wcjf](https://github.com/advisories/GHSA-h25m-26qc-wcjf) | high | `>=16.0.0-beta.0 <16.0.11` | Next.js HTTP request deserialization can lead to DoS when using insecure React Server Components |
| [GHSA-ggv3-7p47-pfv8](https://github.com/advisories/GHSA-ggv3-7p47-pfv8) | moderate | `>=16.0.0-beta.0 <16.1.7` | Next.js: HTTP request smuggling in rewrites |
| [GHSA-3x4c-7xq6-9pq8](https://github.com/advisories/GHSA-3x4c-7xq6-9pq8) | moderate | `>=16.0.0-beta.0 <16.1.7` | Next.js: Unbounded next/image disk cache growth can exhaust storage |
| [GHSA-h27x-g6w4-24gq](https://github.com/advisories/GHSA-h27x-g6w4-24gq) | moderate | `>=16.0.1 <16.1.7` | Next.js: Unbounded postponed resume buffering can lead to DoS |
| [GHSA-mq59-m269-xvcx](https://github.com/advisories/GHSA-mq59-m269-xvcx) | moderate | `>=16.0.1 <16.1.7` | Next.js: null origin can bypass Server Actions CSRF checks |
| [GHSA-jcc7-9wpm-mj36](https://github.com/advisories/GHSA-jcc7-9wpm-mj36) | low | `>=16.0.1 <16.1.7` | Next.js: null origin can bypass dev HMR websocket CSRF checks |
| [GHSA-5f7q-jpqc-wp7h](https://github.com/advisories/GHSA-5f7q-jpqc-wp7h) | moderate | `>=16.0.0-beta.0 <16.1.5` | Next.js has Unbounded Memory Consumption via PPR Resume Endpoint  |
| [GHSA-q4gf-8mx6-v5v3](https://github.com/advisories/GHSA-q4gf-8mx6-v5v3) | high | `>=16.0.0-beta.0 <16.2.3` | Next.js has a Denial of Service with Server Components |
| [GHSA-8h8q-6873-q5fj](https://github.com/advisories/GHSA-8h8q-6873-q5fj) | high | `>=16.0.0 <16.2.5` | Next.js Vulnerable to Denial of Service with Server Components |
| [GHSA-26hh-7cqf-hhc6](https://github.com/advisories/GHSA-26hh-7cqf-hhc6) | high | `>=16.0.0 <16.2.6` | Next.js has a Middleware / Proxy bypass in App Router applications via segment-prefetch routes - Incomplete Fix Follow-Up |
| [GHSA-3g8h-86w9-wvmq](https://github.com/advisories/GHSA-3g8h-86w9-wvmq) | low | `>=16.0.0 <16.2.5` | Next.js's Middleware / Proxy redirects can be cache-poisoned |
| [GHSA-ffhc-5mcf-pf4q](https://github.com/advisories/GHSA-ffhc-5mcf-pf4q) | moderate | `>=16.0.0 <16.2.5` | Next.js vulnerable to cross-site scripting in App Router applications using CSP nonces |
| [GHSA-vfv6-92ff-j949](https://github.com/advisories/GHSA-vfv6-92ff-j949) | low | `>=16.0.0 <16.2.5` | Next.js vulnerable to cache poisoning via collisions in React Server Component cache-busting |
| [GHSA-gx5p-jg67-6x7h](https://github.com/advisories/GHSA-gx5p-jg67-6x7h) | moderate | `>=16.0.0 <16.2.5` | Next.js has cross-site scripting in beforeInteractive scripts with untrusted input |
| [GHSA-mg66-mrh9-m8jx](https://github.com/advisories/GHSA-mg66-mrh9-m8jx) | high | `>=16.0.0 <16.2.5` | Next.js vulnerable to Denial of Service via connection exhaustion in applications using Cache Components |
| [GHSA-h64f-5h5j-jqjh](https://github.com/advisories/GHSA-h64f-5h5j-jqjh) | moderate | `>=16.0.0 <16.2.5` | Next.js has a Denial of Service in the Image Optimization API |
| [GHSA-c4j6-fc7j-m34r](https://github.com/advisories/GHSA-c4j6-fc7j-m34r) | high | `>=16.0.0 <16.2.5` | Next.js vulnerable to server-side request forgery in applications using WebSocket upgrades |
| [GHSA-492v-c6pp-mqqv](https://github.com/advisories/GHSA-492v-c6pp-mqqv) | high | `>=16.0.0 <16.2.5` | Next.js has a Middleware / Proxy bypass through dynamic route parameter injection |
| [GHSA-wfc6-r584-vfw7](https://github.com/advisories/GHSA-wfc6-r584-vfw7) | moderate | `>=16.0.0 <16.2.5` | Next.js vulnerable to cache poisoning in React Server Component responses |
| [GHSA-267c-6grr-h53f](https://github.com/advisories/GHSA-267c-6grr-h53f) | high | `>=16.0.0 <16.2.5` | Next.js has a Middleware / Proxy bypass in App Router applications via segment-prefetch routes |
| [GHSA-36qx-fr4f-26g5](https://github.com/advisories/GHSA-36qx-fr4f-26g5) | high | `>=16.0.0 <16.2.5` | Next.js has a Middleware / Proxy bypass in Pages Router applications using i18n |
| [GHSA-6gpp-xcg3-4w24](https://github.com/advisories/GHSA-6gpp-xcg3-4w24) | high | `>=16.0.0 <16.2.11` | Next.js: Middleware / Proxy bypass in App Router applications using Turbopack and single locale |
| [GHSA-m99w-x7hq-7vfj](https://github.com/advisories/GHSA-m99w-x7hq-7vfj) | high | `>=16.0.0 <16.2.11` | Next.js: Denial of Service in App Router using Server Actions |
| [GHSA-89xv-2m56-2m9x](https://github.com/advisories/GHSA-89xv-2m56-2m9x) | high | `>=16.0.0 <16.2.11` | Next.js: Server-Side Request Forgery in Server Actions on custom servers |
| [GHSA-68g3-v927-f742](https://github.com/advisories/GHSA-68g3-v927-f742) | moderate | `>=16.0.0 <16.2.11` | Next.js: Cache confusion of response bodies for requests with bodies |
| [GHSA-4633-3j49-mh5q](https://github.com/advisories/GHSA-4633-3j49-mh5q) | moderate | `>=16.0.0 <16.2.11` | Next.js: Cache confusion of response bodies for requests with bodies containing invalid UTF-8 byte sequences |
| [GHSA-4c39-4ccg-62r3](https://github.com/advisories/GHSA-4c39-4ccg-62r3) | moderate | `>=16.0.0 <16.2.11` | Next.js: Unbounded Server Action payload in Edge runtime |
| [GHSA-p9j2-gv94-2wf4](https://github.com/advisories/GHSA-p9j2-gv94-2wf4) | high | `>=16.0.0 <16.2.11` | Next.js: Server-Side Request Forgery in rewrites via attacker-controlled destination hostname |
| [GHSA-q8wf-6r8g-63ch](https://github.com/advisories/GHSA-q8wf-6r8g-63ch) | moderate | `>=16.0.0 <16.2.11` | Next.js: Denial of Service in the Image Optimization API using SVGs |
| [GHSA-955p-x3mx-jcvp](https://github.com/advisories/GHSA-955p-x3mx-jcvp) | moderate | `>=16.0.0 <16.2.11` | Next.js: Unauthenticated disclosure of internal Server Function endpoints |
| [GHSA-p293-qw3h-jr36](https://github.com/advisories/GHSA-p293-qw3h-jr36) | critical | `>=16.0.0 <16.3.3` | Next.js: Unauthenticated Remote Code Execution on windows-hosted servers |
| [GHSA-2xp9-vwfh-vxw4](https://github.com/advisories/GHSA-2xp9-vwfh-vxw4) | critical | `>=16.0.0 <16.3.3` | Next.js: Unauthenticated Remote Code Execution in Image Optimization API when AVIF files are used |
| [GHSA-4jqv-mc3x-m676](https://github.com/advisories/GHSA-4jqv-mc3x-m676) | moderate | `>=16.0.0 <16.3.8` | Next.js has cache poisoning of SSG and ISR pages in self-hosted applications |
| [GHSA-39w2-rjm5-chcv](https://github.com/advisories/GHSA-39w2-rjm5-chcv) | low | `>=16.0.0 <16.3.8` | Next.js has information disclosure in development server's Model Context Protocol endpoint |
| [GHSA-f87g-xv8r-7p7x](https://github.com/advisories/GHSA-f87g-xv8r-7p7x) | moderate | `>=16.0.0 <16.3.8` | Next.js has information disclosure in App Router metadata image routes via dynamicParams bypass |
| [GHSA-mcj8-r9mp-w47p](https://github.com/advisories/GHSA-mcj8-r9mp-w47p) | moderate | `>=16.0.0 <16.3.8` | Next.js has cache poisoning in SSG/ISR rendering that leads to cross-user content substitution and persistent denial of service |
| [GHSA-cjq9-62q9-8jv4](https://github.com/advisories/GHSA-cjq9-62q9-8jv4) | high | `>=16.0.0 <16.3.8` | Next.js has Server-Side Request Forgery in Image Optimization |
| [GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw) | critical | `>=16.0.0 <=16.4.0` | Next.js: Unauthenticated Remote Code Execution in Image Optimization API when SVG files are used |
| [GHSA-p3m5-59mp-jv5r](https://github.com/advisories/GHSA-p3m5-59mp-jv5r) | high | `>=16.0.0 <=16.4.0` | Next.js: Denial of Service in App Router using Server Actions |
| [GHSA-673q-mjm6-r5xr](https://github.com/advisories/GHSA-673q-mjm6-r5xr) | critical | `>=16.0.0 <=16.4.0` | Next.js: Unauthenticated Remote Code Execution in `use cache` functions returning typed arrays |
| Transitivo: postcss | Heredada | Ver paquete | — |
| Transitivo: sharp | Heredada | Ver paquete | — |

### next-cloudinary — high

Instalación: `[{"path": "node_modules/next-cloudinary", "version": "6.17.5", "dev": false, "devOptional": false}]`. Directa: True. Propuesta npm: `{"name": "next-cloudinary", "version": "5.19.0", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| Transitivo: @cloudinary-util/url-loader | Heredada | Ver paquete | — |

### postcss — high

Instalación: `[{"path": "node_modules/next/node_modules/postcss", "version": "8.4.31", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `{"name": "next", "version": "16.4.3", "isSemVerMajor": false}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93) | moderate | `<8.5.10` | PostCSS has XSS via Unescaped </style> in its CSS Stringify Output |
| [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q) | high | `<=8.5.11` | PostCSS: Arbitrary file read and information disclosure via attacker-controlled sourceMappingURL in CSS comments |
| [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp) | moderate | `<=8.5.22` | PostCSS: incomplete fix of GHSA-6g55-p6wh-862q — attacker-controlled sourceMappingURL reads arbitrary .map files when `from` is unset |
| [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) | high | `<=8.5.17` | PostCSS: Path Traversal in Previous Source Map Auto-Loading (sourceMappingURL) leads to Arbitrary .map File Disclosure |

### prisma — high

Instalación: `[{"path": "node_modules/prisma", "version": "6.19.0", "dev": false, "devOptional": true}]`. Directa: True. Propuesta npm: `{"name": "prisma", "version": "7.10.1", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| Transitivo: @prisma/config | Heredada | Ver paquete | — |

### qs — moderate

Instalación: `[{"path": "node_modules/qs", "version": "6.14.0", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883) | low | `>=6.7.0 <=6.14.1` | qs's arrayLimit bypass in comma parsing allows denial of service |
| [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p) | moderate | `<6.14.1` | qs's arrayLimit bypass in its bracket notation allows DoS via memory exhaustion |
| [GHSA-q8mj-m7cp-5q26](https://github.com/advisories/GHSA-q8mj-m7cp-5q26) | moderate | `>=6.11.1 <=6.15.1` | qs has a remotely triggerable DoS: qs.stringify crashes with TypeError on null/undefined entries in comma-format arrays when encodeValuesOnly is set |
| [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g) | moderate | `>=2.2.5 <6.16.0` | qs: Denial of Service via Attacker Controlled isBuffer |

### sharp — high

Instalación: `[{"path": "node_modules/sharp", "version": "0.34.5", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `{"name": "next", "version": "16.4.3", "isSemVerMajor": false}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-f88m-g3jw-g9cj](https://github.com/advisories/GHSA-f88m-g3jw-g9cj) | high | `<0.35.0` | sharp inherited vulnerabilities in libvips: CVE-2026-33327, CVE-2026-33328, CVE-2026-35590, CVE-2026-35591 |
| [GHSA-rgj7-g3m4-5g8c](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c) | high | `<0.35.4` | sharp: Vulnerabilities in libheif: GHSA-g89c-p67h-r497 and GHSA-2jg2-4ch7-h545 |
| [GHSA-wq5f-xc86-pv6w](https://github.com/advisories/GHSA-wq5f-xc86-pv6w) | high | `<0.35.5` | sharp : Vulnerability in librsvg dependency CVE-2026-96889 |

### source-map-js — high

Instalación: `[{"path": "node_modules/source-map-js", "version": "1.2.1", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) | high | `>=1.0.0 <1.2.2` | source-map-js allows event-loop denial of service through indexed source-map section offsets |

### ws — high

Instalación: `[{"path": "node_modules/ws", "version": "8.18.3", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `true`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-58qx-3vcg-4xpx](https://github.com/advisories/GHSA-58qx-3vcg-4xpx) | moderate | `>=8.0.0 <8.20.1` | ws: Uninitialized memory disclosure |
| [GHSA-96hv-2xvq-fx4p](https://github.com/advisories/GHSA-96hv-2xvq-fx4p) | high | `>=8.0.0 <8.21.0` | ws: Memory exhaustion DoS from tiny fragments and data chunks |

### zod — high

Instalación: `[{"path": "node_modules/@cloudinary-util/url-loader/node_modules/zod", "version": "3.25.76", "dev": false, "devOptional": false}]`. Directa: False. Propuesta npm: `{"name": "next-cloudinary", "version": "5.19.0", "isSemVerMajor": true}`.

| ID | Severidad | Rango afectado | Título |
|---|---|---|---|
| [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) | high | `<4.6.6` | Zod can exhaust memory while validating oversized constrained collections |

