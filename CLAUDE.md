# CLAUDE.md — portfólio de Ryan Costa

Memória do projeto para sessões futuras. Leia antes de mexer no código ou no conteúdo.

## O que é

Site pessoal de Ryan Costa, **Engenheiro de IA Full Stack Sênior** (o cargo formal na Stefanini, "Desenvolvedor Full Stack Sênior", aparece só na trajetória). Público: recrutadores no Brasil e vagas remotas. Bilíngue PT/EN.

- Repositório: `Ryan-R-C/portfolio`. O PR #1 (site inteiro) foi mergeado no `main` em 04/12/2026. **`main` é o branch de produção: cada push/merge nele publica sozinho em ryancosta.vercel.app.** Trabalho novo vai no branch `claude/zen-ramanujan-x0tq40` (refeito sobre o `main` depois do merge) e entra por um PR novo.
- Design de referência (canvas no claude.ai): https://claude.ai/artifact/6A5gZWagrsayEyxVioW9b7 — artboards de desktop, mobile, hero escuro, componentes e páginas de projeto. O código é a fonte de verdade; o canvas foi mantido em sincronia com os textos, mas ainda tem capas desenhadas em CSS.
- Produção: **https://ryancosta.vercel.app** (projeto Vercel `ryancosta`, time ryanrcs-projects; também responde em ryanrc.vercel.app e ryan-costa.vercel.app). `NEXT_PUBLIC_SITE_URL` definida em produção. Os projetos `new-portfolio` e `new-portfolio-16cx` são o site antigo — não mexer.
- O briefing aprovado ("Contexto para o novo design", 29/11/2026) prevalece sobre a auditoria do site antigo.

## Stack e estrutura

Next.js 15 (App Router, geração estática) na Vercel, TypeScript, CSS global com tokens (`app/globals.css`), fontes `geist`.

| Caminho | Papel |
| --- | --- |
| `content/pt.ts`, `content/en.ts` | Todos os textos, um arquivo por idioma (tipos em `content/types.ts`) |
| `content/projects/<slug>.ts` | Um arquivo por projeto (PT+EN); ordem em `content/projects/index.ts` |
| `app/[lang]/page.tsx` | Página principal |
| `app/[lang]/[section]/[slug]/page.tsx` | Página de projeto (`/pt/projetos/<slug>`, `/en/projects/<slug>`) + `loading.tsx` (esqueleto) |
| `middleware.ts` | `/` → `/pt` ou `/en` (cookie `lang`, senão `Accept-Language`) |
| `lib/og.tsx` + `opengraph-image.tsx` | Imagens de compartilhamento 1200×630 (foto na home, capa no projeto) |
| `content/blur.json` | Prévias borradas das imagens (gerado; ver abaixo) |

Slugs: `admissao-digital` (estudo de caso, em destaque), `evoikio`, `ensino-de-computacao`, `game-de-plataforma`, `vue-time-tracker`, `react-native-news`, `barbearia-do-parra`.

## Comandos

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run blur
```

`npm run blur` regenera `content/blur.json`; **rode sempre que adicionar ou trocar imagem em `public/`**. `npm run lint` roda `tsc --noEmit`.

O CI (`.github/workflows/ci.yml`) roda `npm ci`, `npm run lint` e `npm run build` em todo PR e em todo push no `main`. Não faça merge com ele vermelho.

## Onde estamos

O estado de hoje (o que está no ar, PRs abertos e próximo passo) fica em `docs/ESTADO.md`, até 30 linhas. Leia antes de qualquer tarefa e atualize no mesmo PR que muda o estado. Este arquivo guarda regras e fatos confirmados, não diário.

## Regras de design (V1 Editorial claro)

- Tokens como variáveis CSS em `:root` e `[data-theme='dark']`, com fallback por `prefers-color-scheme`. Tema aplicado antes da primeira pintura (`components/ThemeScript.tsx`).
- Geist (corpo/títulos) + Geist Mono (rótulos, datas, tags, números). Um único azul (`--accent`) por bloco.
- Botões 44 px, cantos 8 px; cards cantos 12 px, sem sombra; chips mono 12 px cantos 6 px.
- Seção abre com "NN — Nome" em mono, título grande e linha fina. Espaço entre seções 128 px (72 px no mobile).
- Movimento: só entrada ao rolar (8 px, 200 ms, uma vez) e hover de 150 ms. **Sem animação contínua**, sem parallax; respeitar `prefers-reduced-motion`.
- Acessibilidade: foco visível (anel 2 px accent), um `h1` por página, link "Pular para o conteúdo", menu mobile com foco preso e Esc.
- Nada de citações, coluna "Getting Personal", filtros de portfólio, modal de projeto, bandeiras no seletor de idioma, AngularJS/jQuery/Heroku/WordPress.

## Conteúdo: fatos confirmados pelo Ryan

- Faixa de números: **5+ anos · 7 pessoas (devs, suporte e QA) · +50%**. O "500+/mês" foi retirado da faixa a pedido; continua no destaque do Admissão Digital.
- Time atual: 5 devs plenos, 1 suporte, 1 QA (com PO e Tech Lead). Ryan acompanhou a evolução dos 5 de júnior para pleno.
- Datas: Stefanini ago 2025 – atual; Facilita Jurídico ago 2024 – ago 2025; 42 Dias / Symtropy nov 2021 – ago 2024; freelancer abr 2021; "Hello World" jul 2019.
- Formação: **não aparece no site** (retirada da trajetória a pedido do Ryan). Não reincluir. No currículo: Engenharia de Software, UNINTER, 2022–2027 (em andamento).
- Disponibilidade (hero e blocos de contato, mesmo texto): "Aberto a vagas no Brasil e no exterior" · "Brasil (UTC−3) · remoto" / "Open to roles in Brazil and internationally" · "Brazil (UTC−3) · remote".
- TypeScript: desde 2020 (mesma data do JavaScript).
- Python: primeira linguagem (2019), ainda usada quando é a ferramenta certa; cartão em "Principais" (grade 3 × 2).
- **Admissão Digital — cliente confidencial.** O site diz só "empresa cliente da Stefanini". Nunca nomear o cliente em código, commit, PR ou texto público. Stack: n8n, WhatsApp, OCR, OpenAI TTS (fluxo em áudio para quem não lê), IA generativa.
- Fluxo da admissão: manter na versão básica (5 etapas, sem detalhar cada etapa).
- Agentes de IA (+50%): Codex e Claude Code, documentação em Markdown por camada; tarefas simples de 3 para 1,5 dia.
- Links de projeto apontam para o **código-fonte** (GitHub); Evóikio aponta para o Figma. Ensino de Computação tem dois repositórios (front-end e back-end).
- Não inventar números, empresas nem resultados. Texto entre `[colchetes]` é lacuna e aparece tracejado.

## Imagens

- Em `public/projects/<slug>/` (`cover.png` 16:10 + telas da galeria) e `public/ryan-costa.png` (foto 4:5, 434×542).
- Ao receber imagens: largura máxima 1600 px, salvar sem canal alfa se for todo opaco, texto alternativo em PT e EN (descritivo; nos cards a capa é decorativa, `alt=""`), conferir os dois temas, depois `npm run blur`.
- Pastas `originais/` dos zips enviados são só referência: não vão para o repositório.
- Barbearia do Parra: `screen.png` é um print do site publicado (ryan-r-c.github.io/Barbershop-Client) em 1280 × 800 × 1,25; a capa reaproveita a moldura de navegador da capa anterior (tela em x 201–1398, y 141–889). O ambiente "portfolio" da sessão libera ryan-r-c.github.io e i.ibb.co para refazer o print.
- Depois de trocar uma imagem mantendo o nome, apague `.next/cache/images` antes de conferir localmente: o otimizador do Next serve a versão antiga do cache.
- CSS embutido no HTML (`experimental.inlineCss` em `next.config.ts`): ~0,7 s a menos no primeiro desenho em 4G. Não remover sem medir.
- `stack` de projeto aceita `{ pt, en }` para itens que precisam de tradução (ex.: IA generativa); renderizar com `stackOf(project, locale)`.
- `next/image` só em WebP (AVIF custava 0,7–0,9 s de codificação a frio por imagem). Galeria com `fetchPriority="low"`; 3 colunas quando o total é múltiplo de 3, senão 2.

## Pendências conhecidas

- Foto: só 434 px de largura e ainda mostra microfone e copo (o brief pede recorte mais fechado e mais resolução).
- Capas de Ensino (fundo azul) e Evóikio (azul-marinho) fogem do padrão das demais (fundo neutro, tela centralizada).
- Currículos: `public/Ryan-Costa-Curriculo.pdf` e `public/Ryan-Costa-Resume.pdf` (7 páginas) são gerados por `scripts/cv-edit.py` a partir do PDF exportado do Google Docs: **sem o telefone** (a pedido do Ryan; nunca escrever o número em código, commit ou texto), link para ryancosta.vercel.app, título "Engenheiro de IA Full Stack Sênior" / "Senior Full Stack AI Engineer", time "5 devs plenos (que ele acompanhou de júnior a pleno), 1 suporte e 1 QA" e formação 2022–2027. O Google Docs do Ryan ainda tem o texto antigo; numa nova versão, rodar o script de novo (etapas que já vierem corrigidas falham de propósito — remover a etapa).
- Mobile da página principal: 9.472 px em 390 × 844 = 11,2 telas (meta do brief: 10, ou seja, ≤ 8.440 px). Maiores blocos: projetos 4.478 px (6 cards de ~450 px), stack 1.982 px, destaque 1.371 px. Ajuste fino rende ~600 px; chegar a 10 exige mudar um padrão no mobile (ex.: cards de projeto em carrossel horizontal ou em versão compacta) — decisão do Ryan.

## Fluxo de trabalho

- Verificar mudanças visuais com `next build` + `next start` e capturas Playwright em 1440 e 390 px (também 320 px para rolagem horizontal), temas claro e escuro.
- Commits em português, com as linhas de atribuição do ambiente; enviar para o branch de trabalho e abrir PR para o `main` (só quando o Ryan pedir). Deploy manual na Vercel (`create_deployment` com `target: production` a partir do branch) só em caso de urgência — o normal é o merge no `main`.
- Antes de declarar algo pronto: `npx tsc --noEmit`, `npm run build` e a varredura de links (todas as páginas 200, um `h1`, imagens com `alt`, PDFs 200).

## Trama (plugin trama-agent)

Este repositório adotou a Trama em modo `ADOPTION` (`.trama/config.toml`). Com o plugin `trama-agent`, a skill de entrada `using-trama` entra no início de cada sessão, lê o estado e chama a skill da etapa.

- **Instalar:** ao confiar na pasta, o Claude Code oferece o plugin declarado em `.claude/settings.json`. À mão: `/plugin marketplace add Ryan-R-C/trama#trama-agent-v0.1.0` (o mesmo ref do `.claude/settings.json`; com outro, o Claude Code recusa) e `/plugin install trama-agent@trama`. As skills chamam `uv run trama`, então o CLI precisa estar no PATH: `uv tool install "git+https://github.com/Ryan-R-C/trama@trama-agent-v0.1.0#subdirectory=tools/trama"`, na mesma versão do plugin. Só funciona quando existir no trama a tag `trama-agent-v0.1.0`, que fixa a versão do plugin.
- **Portões:** só o dono digita `/trama-agent:approve spec docs/spec/02-rules.md` e `/trama-agent:approve plan <plano>`. Nenhuma sessão roda `trama approve` nem edita `.trama/approvals/`.
- **Fontes:** regras em `CLAUDE.md`, indexadas com hash em `docs/spec/02-rules.md`. Plano: o "Próximo passo" de `docs/ESTADO.md`. Mudou uma regra? Atualize o hash no mesmo commit; isso reabre o portão da spec.
- **Plano:** quando a Trama chamar `trama-agent:plan`, converta só o próximo pedaço do plano do projeto em tarefas de `docs/plans/`. Não replaneje o projeto.
- **Implementar:** uma tarefa, ou um cartão em Approved ou In Progress, se implementa com o "Fluxo de trabalho" do `CLAUDE.md`: branch por tarefa, PR sem merge, CI verde. Fato novo sobre o dono só com confirmação dele, e nunca o telefone. Não use `trama-agent:implement`, que gera esqueletos em Python no formato do scaffold da Trama.
- **Arquitetura:** o ADR `docs/adr/0001` aponta para as decisões que já existem; não chame `trama-agent:architecture` para redesenhar.
- **Sem o CLI:** se `uv run trama` falhar (CLI não instalado), siga este `CLAUDE.md` como antes e avise o dono. Não trate nenhum portão como aprovado.
- **Revisar:** `npm run lint && npm run build` e o CI do PR; depois, `trama-agent:review <ID>` grava `docs/reviews/<ID>.md`.
