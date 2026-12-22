# Estado do portfólio

Atualizado em 18/12/2026. Até 30 linhas; regras e fatos confirmados ficam no `CLAUDE.md`.

## No ar

- `main` é produção: cada merge publica sozinho em ryancosta.vercel.app.
- O site inteiro entrou no `main` pelo PR #1 (04/12/2026).
- Os links de currículo apontavam para PDFs que não existiam em `public/`; o PR #2 traz os PDFs (sem o telefone). Se o #2 já entrou na `main`, os links funcionam.

Os PRs abertos mudam a cada merge: confira no GitHub antes de começar.

## Próximo passo

1. Garantir que o #2 está na `main` (é ele que corrige os links dos currículos).
2. Depois dele, as pendências que dependem do Ryan: foto com mais resolução e recorte mais fechado, capas de Ensino e Evóikio fora do padrão, e o mobile da página principal com 11 telas (meta: 10).

## Regras para qualquer sessão

- Nada vai para o `main` sem PR e sem o CI verde.
- Nunca escreva o telefone do Ryan em código, commit, texto ou PDF.

## Trama

- Adotada em 18/12 (PR do plugin `trama-agent`). Quando existir a tag `trama-agent-v0.1.0` no trama, o dono aprova a spec com `/trama-agent:approve spec docs/spec/02-rules.md`.
