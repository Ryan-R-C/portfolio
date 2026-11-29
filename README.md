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

Defina `NEXT_PUBLIC_SITE_URL` na Vercel com o domínio final (usado em `canonical`, `hreflang`, sitemap e Open Graph).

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

- [ ] Admissão Digital: para quem é a plataforma, stack, como a IA conduz a conversa, inclusão de quem não lê, 2–3 decisões (`content/projects/admissao-digital.ts`).
- [ ] Admissão Digital: confirmar as etapas do fluxo (`featured.flow` em `content/pt.ts` / `en.ts`).
- [ ] Agentes de IA (+50%): como foi medido, ferramentas e modelos; grupo IA da Stack.
- [ ] Formação: instituição e previsão de conclusão.
- [ ] TypeScript: ano de início e linha de experiência.
- [ ] Evóikio: URL do Figma (`content/projects/evoikio.ts`).
- [ ] Foto 4:5 em `public/` e troca do `PhotoPlaceholder` por `next/image`.
- [ ] Capas 16:10 por projeto em `public/projects/<slug>/` (hoje são desenhadas em CSS) e telas da galeria.
- [ ] Currículos: `public/Ryan_Rodrigo_Costa_Currículo--Português.pdf` e `public/Ryan_Rodrigo_Costa_Curriculum_Vitae--English.pdf` com o novo título.

## Acessibilidade e qualidade

- Contraste AA em toda a paleta; foco visível (anel de 2 px em `accent`) em todo elemento interativo.
- Link "Pular para o conteúdo", um `h1` por página, `lang` correto por idioma.
- Menu mobile com foco preso, Esc para fechar e devolução do foco.
- Tema aplicado antes da primeira pintura (sem piscar); respeita `prefers-reduced-motion`.
- Sem rolagem horizontal de 320 a 1920 px.
