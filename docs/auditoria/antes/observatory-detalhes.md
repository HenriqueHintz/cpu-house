# MDN HTTP Observatory — antes (2026-12-02 16:12 UTC)

Nota **C — 50/100** · 9/12 testes passaram · https://developer.mozilla.org/en-US/observatory/analyze?host=cpuhouse.com.br

| Teste | Pontos | Resultado |
|---|---|---|
| Content Security Policy | −25 | Falhou: cabeçalho CSP ausente |
| Cookies | – | Nenhum cookie |
| CORS | 0 | Passou (ACAO `*` em conteúdo público) |
| Redirection | 0 | Passou: HTTP → HTTPS no mesmo host |
| Referrer Policy | – | Não implementado (recomendado `strict-origin-when-cross-origin`) |
| HSTS | 0 | Passou: `max-age=63072000` (vem da Vercel); sem `includeSubDomains`/`preload` |
| Subresource Integrity | 0 | Passou (só scripts do mesmo domínio) |
| X-Content-Type-Options | −5 | Falhou: ausente |
| X-Frame-Options | −20 | Falhou: ausente (recomendado `frame-ancestors`) |
| Cross-Origin-Embedder-Policy | 0 | Não implementado |
| Cross-Origin-Opener-Policy | 0 | Não implementado |
| Cross-Origin-Resource-Policy | – | Não implementado |
