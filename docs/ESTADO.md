# Estado do portfólio

Atualizado em 22/12/2026. Até 30 linhas; regras e fatos confirmados ficam no `CLAUDE.md`.

## No ar

- `main` é produção: cada merge publica sozinho em ryancosta.vercel.app.
- O site inteiro entrou no `main` pelo PR #1 (04/12/2026).
- Os links de currículo apontavam para PDFs que não existiam em `public/`; o PR #2 traz os PDFs (sem o telefone). Se o #2 já entrou na `main`, os links funcionam.
- PR de 22/12/2026: sete projetos novos (Ipsis, Trama, Extrator de Documentos, Bit a Bit, Gradus, AI Vision Pan/Tilt e Avaliação de Gamificação), com capa. A seção "O que aprendi" de cada um está entre colchetes, à espera do texto do Ryan.

Os PRs abertos mudam a cada merge: confira no GitHub antes de começar.

## Próximo passo

1. Garantir que o #2 está na `main` (é ele que corrige os links dos currículos).
2. Depois dele, as pendências que dependem do Ryan: foto com mais resolução e recorte mais fechado, capas de Ensino e Evóikio fora do padrão, e o mobile da página principal com 11 telas (meta: 10), que cresce com os sete cards novos.

## Regras para qualquer sessão

- Nada vai para o `main` sem PR e sem o CI verde.
- Nunca escreva o telefone do Ryan em código, commit, texto ou PDF.
