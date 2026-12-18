# Estado do portfólio

Atualizado em 18/12/2026. Até 30 linhas; regras e fatos confirmados ficam no `CLAUDE.md`.

## No ar

- `main` é produção: cada merge publica sozinho em ryancosta.vercel.app.
- O site inteiro entrou no `main` pelo PR #1 (04/12/2026).
- Na `main`, os links de currículo apontam para PDFs que não existem em `public/`.

## PR aberto

- #2 (`claude/zen-ramanujan-x0tq40`): currículos em PDF sem o telefone, correções da revisão e novo print da Barbearia do Parra. Resolve os links quebrados dos currículos.

## Próximo passo

1. Revisar e fazer o merge do #2.
2. Depois dele, as pendências que dependem do Ryan: foto com mais resolução e recorte mais fechado, capas de Ensino e Evóikio fora do padrão, e o mobile da página principal com 11 telas (meta: 10).

## Regras para qualquer sessão

- Nada vai para o `main` sem PR e sem o CI verde.
- Nunca escreva o telefone do Ryan em código, commit, texto ou PDF.

## Trama

- Adotada em 18/12 (PR do plugin `trama-agent`). Depois do merge dos PRs #29 e #30 do trama, o dono aprova a spec com `/trama-agent:approve spec docs/spec/02-rules.md`.
