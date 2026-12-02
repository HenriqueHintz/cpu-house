# DESIGN.md — Especificação do Design System CPU House (v2 · Editorial Humano & Widescreen)

## 1. Identidade & Direção Criativa
- **Marca:** CPU House — Consultoria e Soluções em TI (Desde 2007 · Lauro de Freitas, BA · Atendimento local e remoto em todo o Brasil).
- **Tom de Voz:** Humano, próximo, direto e tecnicamente seguro em 1ª pessoa do plural. Fala como engenheiros reais conversando com gestores — sem jargão oco, sem clichês de IA (*"TI blindada"*, *"100% produtiva"*) e sem emojis.
- **Arquétipo Visual:** Editorial Corporativo de Engenharia — superfícies claras, tipografia firme com escala fluida para monitores grandes, composições variadas entre seções (fim da repetição de grades de 3 cards idênticos e pílulas de *eyebrow* em toda seção) e fotografia documental integrada.

## 2. Paleta de Cores Semânticas (Modo Claro Único)
| Token | Hex | Uso Semântico & Contraste WCAG |
|---|---|---|
| `--background` | `#F8FAFC` | Fundo primário da aplicação (`rgb(248, 250, 252)`) |
| `--background-alt` | `#F1F5F9` | Superfície secundária para alternância de ritmo entre cenas |
| `--surface` | `#FFFFFF` | Painéis, vitrines documentais (incluindo fundo puro do diagrama e-Cidade) e tabelas |
| `--surface-tint` | `#EFF6FA` | Realce sutil institucional |
| `--foreground` | `#0F172A` | Texto principal (`16.8:1` sobre `#F8FAFC`) |
| `--muted-foreground` | `#475569` | Texto de apoio e descrições (`7.1:1` sobre `#F8FAFC`) |
| `--brand` / `--brand-ink` | `#0B4F6C` | Azul-petróleo institucional para ações primárias, links e destaques (`8.4:1`) |
| `--brand-hover` | `#083D54` | Estado hover de botões primários |
| `--petroleum` / `--petroleum-deep` | `#0B4F6C` / `#082F44` | Superfície escura institucional para o palco de soluções e chamada final |
| `--accent` | `#0EA5E9` | Uso estrito em indicadores vetoriais, barra de progresso e detalhes sobre fundo escuro |
| `--border` / `--border-strong` | `#E2E8F0` / `#CBD5E1` | Linhas divisórias editoriais de `1px` |
| `--ring` | `#0B4F6C` | Anel `:focus-visible` de alto contraste |

## 3. Tipografia & Escala Fluida Widescreen
- **Display (`H1–H3`):** `Manrope` (`--font-display`, peso `600–700`, `letter-spacing: -0.025em` a `-0.035em`, `text-wrap: balance`).
- **Corpo:** `Inter` (`--font-sans`, leitura confortável limitada a `60–68ch` mesmo em telas ultrawide).
- **Técnica (`Mono`):** `JetBrains Mono` (`--font-mono`, restrita a métricas `tabular-nums`, escopos IP, hostnames e metadados reais).
- **Escala Fluida (`clamp` calibrado até `2560px`):**
  - `Hero H1`: `clamp(2.25rem, 1.35rem + 2.45vw, 4.25rem)` (`36px` mobile → `50px` em 1440px → `68px` em widescreen)
  - `Page H1`: `clamp(2rem, 1.3rem + 1.9vw, 3.5rem)`
  - `Section H2`: `clamp(1.75rem, 1.2rem + 1.4vw, 3rem)`
  - `Lead / Intro`: `clamp(1.0625rem, 0.96rem + 0.35vw, 1.3125rem)`
  - `Body`: `1rem` (`16px`) padrão, escalando para `1.0625rem–1.125rem` (`17px–18px`) em `2xl:` (`>= 1536px`).

## 4. Grid & Arquitetura Widescreen (`.site-container`)
Para eliminar o aspecto encolhido em monitores Full HD, QHD e Ultrawide sem prejudicar telas menores:
- `< 1440px`: `max-width: 1280px` com padding lateral `20px–40px`.
- `>= 1440px`: `max-width: 1420px` com padding lateral `48px`.
- `>= 1800px` (Full HD / Widescreen): `max-width: 1620px` com padding lateral `56px`.
- `>= 2200px` (QHD / Ultrawide): `max-width: 1760px` com padding lateral `64px`.

## 5. Regras Anti-Slop & Acessibilidade
- Proibido repetir *eyebrow* de pílula com ponto colorido em todas as seções; o título sustenta a própria hierarquia.
- Proibido spotlight radial seguidor de mouse em todos os cartões e grades quadriculadas "cyber" em banners escuros.
- Diagramas com rótulos nas bordas (como `sol-ecidade-modulos.webp`) usam obrigatoriamente `object-contain` sobre superfície `#FFFFFF` com margem interna generosa.
- Respeito integral a `prefers-reduced-motion: reduce`, zero emojis, zero formulários de login e contraste WCAG 2.1 AA validado.
