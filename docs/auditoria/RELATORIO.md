# Auditoria de segurança e desempenho — cpuhouse.com.br

Data: 2026-12-02 · Hospedagem: **Vercel** (região das funções: `iad1`) atrás do **Cloudflare** (proxy laranja) · Next.js 16.4 (App Router)

Arquivos brutos: [`antes/`](antes/) e [`depois/`](depois/).

## Antes × depois

### MDN HTTP Observatory
| | Antes | Depois |
|---|---|---|
| Nota | **C** | **A+** |
| Pontuação | 50 / 100 | **135** / 100 |
| Testes | 9 / 12 | **12 / 12** |

| Teste | Antes | Depois |
|---|---|---|
| Content Security Policy | −25 (ausente) | ✅ nonce + `strict-dynamic` |
| X-Frame-Options | −20 (ausente) | ✅ `DENY` + `frame-ancestors 'none'` |
| X-Content-Type-Options | −5 (ausente) | ✅ `nosniff` |
| Referrer Policy | não implementado | ✅ `strict-origin-when-cross-origin` |
| Cross-Origin-Opener-Policy | não implementado | ✅ `same-origin` |
| Cross-Origin-Resource-Policy | não implementado | ✅ `same-origin` |
| HSTS | ✅ `max-age=63072000` (Vercel) | igual: `includeSubDomains`/`preload` **aguardam sua decisão** |
| Cookies / CORS / Redirection / SRI | ✅ | ✅ |

### PageSpeed Insights (home)
| | Celular antes | Celular depois | Computador antes | Computador depois |
|---|---|---|---|---|
| Desempenho | 90 | **100** | 98 | **100** |
| Acessibilidade | 97 | **100** | 100 | **100** |
| Práticas recomendadas | 92 | **100** | 100 | **100** |
| SEO | 100 | 100 | 100 | 100 |
| Navegação agêntica | 2/2 | **3/3** | 2/2 | — |
| FCP | 0,9 s | 0,9 s | 0,3 s | 0,3 s |
| LCP | 0,9 s | 0,9 s | 0,7 s | **0,3 s** |
| TBT | 0 ms | 20 ms | 40 ms | **0 ms** |
| CLS | 0 | 0,012 | 0 | 0 |
| Speed Index | 15,3 s | **2,0 s** | 1,4 s | **1,0 s** |

Celular antes: 13:13 BRT · depois: 13:49 BRT. Computador antes: relatório colado (11:52 BRT, versão com foto no Hero). A API do PSI estava sem cota, então os números vieram da interface web.
O Speed Index de 15,3 s no "antes" coincidiu com 3 chunks JS/CSS dando `ERR_TIMED_OUT` (veja "Cloudflare" abaixo); nem toda a melhora vem do código.

## O que foi feito

| Achado | O que era | O que foi feito | Onde |
|---|---|---|---|
| Sem CSP | nenhuma política | CSP com nonce por requisição + `'strict-dynamic'`, `object-src 'none'`, `base-uri`/`form-action 'self'`, `frame-ancestors 'none'`, `upgrade-insecure-requests` | `src/proxy.ts:6-20`, `:36-46` |
| Nonce no HTML | — | layout lê o nonce (força renderização dinâmica) e o JSON-LD o recebe; Next aplica nos scripts do framework | `src/app/layout.tsx:73-74,88`, `src/components/seo/JsonLd.tsx:4,59` |
| Clickjacking, sniffing, isolamento | ausentes | XFO, nosniff, Referrer-Policy, COOP, CORP, Permissions-Policy; `X-Powered-By` removido | `next.config.ts:5-15`, `:18` |
| Trusted Types | ausente | `require-trusted-types-for 'script'` em **report-only** | `src/proxy.ts:23` |
| Cache de imagens | curto | `/images/*` com 1 ano `immutable`; imagens otimizadas com 31 dias | `next.config.ts:20-34` |
| Imagens abaixo da dobra | `priority`/`eager` disputavam banda com o Hero | lazy-load nas imagens de Soluções e Preventiva | `src/components/home/SolutionsShowcase.tsx`, `src/app/page.tsx` |
| Fonte mono pré-carregada | 3 fontes (112 KB) em prioridade alta | JetBrains Mono sem preload (só rótulos pequenos) | `src/app/layout.tsx` (`preload: false`) |
| Áreas de toque do rodapé | links com ~24 px colados | mínimo de 32 px | `src/components/layout/Footer.tsx:76,97,109` |
| **SEO apontando para localhost** | canonical, og:url, sitemap, robots e JSON-LD em produção com `http://localhost:3000` (variável `NEXT_PUBLIC_SITE_URL` não definida na Vercel) | reserva para `VERCEL_PROJECT_PRODUCTION_URL` (domínio de produção preenchido pela Vercel), sem fixar o domínio no código | `src/lib/site-config.ts:9-12` |
| llms.txt | ausente | criado em Markdown com H1, descrição e links | `public/llms.txt` |
| Testes | — | `tests/e2e/tier2-security-headers.spec.ts`: valores dos cabeçalhos, nonce único em todos os `<script>`, cache de imagens, **zero violações de CSP/Trusted Types** nas 12 páginas e em navegação/abas/FAQ/menu mobile | `tests/e2e/` |

**Decisão de arquitetura (CSP com nonce):** é o único caminho para A+ sem `'unsafe-inline'` em scripts. O custo é que as páginas deixaram de ser estáticas e são renderizadas a cada visita. Hoje o TTFB medido em produção ficou entre **0,39 e 0,56 s**, porque a função roda em `iad1` (EUA). Mesmo assim o PSI deu 100 nos dois perfis. Para reduzir o TTFB, veja "Região da Vercel" abaixo.

## Rodada 2 — JS não usado e CSS bloqueante (2026-12-02, tarde)

| Diagnóstico do PSI | Antes | Depois (Lighthouse local, mesma máquina) |
|---|---|---|
| JS não usado | 80 KiB | **26 KiB** |
| Solicitações que bloqueiam a renderização | CSS de 13,4 KiB (130–190 ms) | **nenhuma** |
| JS inicial (gzip, navegadores modernos) | ~250 KB | **~205 KB** |
| Desempenho local da home (ruído alto) | 58 (produção atual) | 71 |

- **GSAP, ScrollTrigger e Lenis** passam a ser carregados depois da hidratação (`src/lib/motion/gsap.ts`), e o **Motion** usa `LazyMotion` + `m` com o motor de animação carregado sob demanda (`src/lib/motion/features.ts`, `MotionLenisProvider`). As animações continuam iguais; elas só começam alguns milissegundos depois.
- `@gsap/react` foi removido (não é mais usado).
- **CSS inline** (`experimental.inlineCss`): o Tailwind gera ~13 KB e agora vai dentro do HTML, sem requisição bloqueante. O problema de trace do Lighthouse (`NO_NAVSTART`) da primeira tentativa não se repetiu.
- **Trusted Types:** os chunks carregados sob demanda atribuem `script.src`, o que gerava um aviso report-only. `src/instrumentation-client.ts` cria uma política `default` que só aceita scripts de `/_next/` na própria origem.

## Verificação
- `eslint`, `tsc --noEmit` e `next build`: ok.
- Playwright contra o build de produção (`next start`): **161 de 161 passaram**.
- Console do navegador no build de produção: zero erros de CSP; abas, menu, animações e fontes funcionando.
- Pós-deploy: cabeçalhos conferidos com `curl` (`depois/headers-https.txt`), Observatory A+ 135, PSI 100/100/100/100 (celular e computador).

## O que ficou de fora e por quê
- **HSTS `includeSubDomains` + `preload`:** o DNS responde para qualquer subdomínio (curinga no Cloudflare: mail., webmail., painel., cpanel. etc.) e `suporte.cpuhouse.com.br` está em uso. Qualquer subdomínio sem HTTPS válido quebraria, e o preload é difícil de desfazer. **Aguarda sua confirmação.**
- **Trusted Types em report-only:** nenhuma violação nos testes, mas o React tem caminhos com `innerHTML` (criação de `<script>` no cliente e `dangerouslySetInnerHTML`) que podem rodar numa re-renderização após falha de hidratação. Ativar de vez poderia quebrar a página nesse cenário.
- **Fallbacks da CSP para navegadores antigos** (`'unsafe-inline' https: http:`, sugeridos pelo Lighthouse, gravidade média, fora da pontuação): não adicionados, para não arriscar a nota do Observatory em troca de navegadores sem suporte a CSP3.
- **Animações não compostas (4 elementos):** são as animações SVG da ilustração do Hero. Diagnóstico fora da pontuação.
- **JS legado (14 KB próprios):** são polyfills embutidos no próprio Next (`Array.prototype.at` etc.), não configuráveis pelo projeto. Os outros 10 KB são do `beacon.min.js` do Cloudflare (veja abaixo).
- **Cloudflare Web Analytics (`beacon.min.js` + `/cdn-cgi/rum`):** é injetado pelo Cloudflare, não pelo código. Responde pelo item de cache de 1 dia, por metade do "JS legado" e pelo fim da cadeia crítica. Só sai desativando no painel do Cloudflare (passo manual 3).
- **Lighthouse local nas 11 páginas internas:** só `/faq` foi medida localmente. A máquina local tem muito ruído (a mesma URL de produção marcou 48 local contra 90 no PSI), então os números de referência são os do PSI.
- O prompt citava o "carrossel do Hero": ele não existe mais (o Hero agora é a ilustração isométrica).

## Passos manuais para você (hospedagem e DNS)
1. **Vercel → Settings → Environment Variables:** defina `NEXT_PUBLIC_SITE_URL=https://cpuhouse.com.br` em Production. O código já tem a reserva automática, mas o valor explícito é mais seguro.
2. **Vercel → Settings → Domains:** o `www.cpuhouse.com.br` redireciona com **307** (temporário). Altere para **308** (permanente) para o domínio principal.
3. **Cloudflare:** o domínio está com proxy laranja na frente da Vercel. A Vercel recomenda **DNS only** (nuvem cinza), e no PSI de antes houve timeouts de chunks JS/CSS passando pelo Cloudflare. Se mantiver o proxy, desative **Web Analytics / RUM** (Analytics & Logs → Web Analytics → desativar a configuração automática) para remover o `beacon.min.js` (10 KB, cache de 1 dia, polyfills legados).
4. **Região das funções:** fixar `gru1` (São Paulo) deve baixar o TTFB, hoje de 0,4–0,56 s com as funções nos EUA. Pode ser feito com um `vercel.json` no repositório (`{"regions": ["gru1"]}`) ou em Settings → Functions.
5. **HSTS preload** (só se você confirmar que todos os subdomínios têm HTTPS): adicionar `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` e enviar o domínio em https://hstspreload.org/.
