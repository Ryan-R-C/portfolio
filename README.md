# Ryan Costa — portfólio

Site pessoal de Ryan Costa, Engenheiro de IA Full Stack Sênior. Next.js (App Router) com páginas estáticas por idioma e por projeto, hospedado na Vercel.

Direção visual: **V1 Editorial claro** — off-white, tinta quase preta, um azul de destaque, Geist + Geist Mono, modo escuro automático.

## Rodando

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

No ar em **https://ryancosta.vercel.app** (projeto `ryancosta` na Vercel). `NEXT_PUBLIC_SITE_URL` define o domínio usado em `canonical`, `hreflang`, sitemap e Open Graph; sem ela, o padrão é `https://ryancosta.vercel.app`.

## Estrutura

| Caminho | O que é |
| --- | --- |
| `content/pt.ts`, `content/en.ts` | Todos os textos do site, um arquivo por idioma |
| `content/projects/<slug>.ts` | Um arquivo por projeto (PT e EN), ordem em `content/projects/index.ts` |
| `app/[lang]/page.tsx` | Página principal: hero, números, destaque, projetos, sobre, stack, contato |
| `app/[lang]/[section]/[slug]/page.tsx` | Página de projeto (`/pt/projetos/<slug>`, `/en/projects/<slug>`) |
| `app/globals.css` | Tokens de cor (claro/escuro), tipografia, grid e componentes |
| `middleware.ts` | `/` e caminhos sem idioma → `/pt` ou `/en` (cookie `lang` ou `Accept-Language`) |
| `components/` | Cabeçalho com menu mobile, tema, idioma, cards, trajetória, diagrama do fluxo |

Texto entre `[colchetes]` é lacuna a preencher: aparece com sublinhado tracejado para não passar despercebido. Basta trocar o texto no arquivo de conteúdo.

## Pendências antes de publicar

- [ ] Foto: `public/ryan-costa.png` tem 434 × 542 px e ainda mostra microfone e copo; o brief pede recorte mais fechado no rosto e mais resolução.

O cliente do Admissão Digital é confidencial: o site diz apenas "empresa cliente da Stefanini".

## Currículos

`public/Ryan-Costa-Curriculo.pdf` e `public/Ryan-Costa-Resume.pdf` saem do PDF exportado do Google Docs via `scripts/cv-edit.py`, que remove o telefone e alinha cabeçalho, time e formação ao site. Requer `pip install pymupdf` e as fontes Caladea e Liberation Sans, que o script procura em caminhos fixos de Linux (`/usr/share/fonts/truetype/crosextra/` e `/usr/share/fonts/truetype/liberation/`; no Debian/Ubuntu, pacotes `fonts-crosextra-caladea` e `fonts-liberation`). Em outra máquina, ajuste os caminhos no início do script.

## Desempenho

- Imagens servidas por `next/image` só em **WebP**. O AVIF é ~40% menor, mas leva 0,7–0,9 s para codificar cada imagem com o cache vazio (o que acontece a cada deploy), contra ~0,1 s do WebP.
- Prévias borradas (`placeholder="blur"`) em capas, galerias e foto, geradas em `content/blur.json`. **Depois de adicionar ou trocar uma imagem em `public/`, rode:**

```bash
npm run blur
```

- Imagens da galeria com `fetchPriority="low"`, para a capa chegar primeiro (efeito visível com HTTP/2, como na Vercel).
- CSS embutido no HTML (`experimental.inlineCss`): elimina a requisição que bloqueava a renderização. Com 4G real (Lighthouse, aceleração `devtools`, mediana de 3), o primeiro desenho caiu de ~1,6 s para ~0,9 s na home e nas páginas de projeto.
- Foto do hero (LCP no mobile) com `priority` e `fetchPriority="high"`.
- `app/[lang]/[section]/[slug]/loading.tsx` mostra o esqueleto da página de projeto logo no clique quando a página ainda não foi pré-carregada.

## SEO

- `title`, `description`, `canonical` e `hreflang` (pt-BR, en, x-default) em todas as páginas; sitemap com alternâncias de idioma; `robots.txt`.
- Open Graph e Twitter completos (site_name, locale, locale:alternate), imagem 1200 × 630 por página com texto alternativo no idioma da página.
- JSON-LD `Person` na home. Favicon, ícone e apple-touch-icon em `app/` (monograma RC, Geist).
- Lighthouse (mobile, simulado): SEO 100, acessibilidade 100, boas práticas 100, desempenho 93–97.

## Acessibilidade e qualidade

- Contraste AA em toda a paleta; foco visível (anel de 2 px em `accent`) em todo elemento interativo.
- Link "Pular para o conteúdo", um `h1` por página, `lang` correto por idioma.
- Menu mobile com foco preso, Esc para fechar e devolução do foco.
- Tema aplicado antes da primeira pintura (sem piscar); respeita `prefers-reduced-motion`.
- Sem rolagem horizontal de 320 a 1920 px.
