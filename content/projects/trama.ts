import type { Project } from '../types';

const project: Project = {
  slug: 'trama',
  cover: 'browser',
  title: { pt: 'Trama', en: 'Trama' },
  type: { pt: 'Projeto pessoal · Agentes de IA', en: 'Personal project · AI agents' },
  summary: {
    pt: 'Base aberta de skills, hooks e templates que leva uma conversa até um pull request aprovado, com três aprovações humanas registradas no caminho.',
    en: 'An open base of skills, hooks and templates that takes a conversation to an approved pull request, with three recorded human approvals along the way.',
  },
  stack: ['Python', 'uv', 'Click', 'Pydantic', 'Claude Code', 'GitHub Actions'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/trama' }],
  coverImage: {
    src: '/projects/trama/cover.png',
    alt: {
      pt: 'Logo do Trama, uma máscara de teatro com dois rostos desenhada em linhas brancas sobre fundo preto, ao lado de um terminal com os comandos trama init, trama board add, trama board move, trama board show e trama approvals status rodando num projeto de exemplo.',
      en: 'The Trama logo, a two-faced theater mask drawn in white lines on black, next to a terminal running trama init, trama board add, trama board move, trama board show and trama approvals status on a sample project.',
    },
  },
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Agentes de código escrevem rápido, mas sem processo o resultado é difícil de revisar. O Trama transforma esse fluxo num caminho com três portões: nada vira código antes da aprovação da especificação, do plano e do pull request.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Criei a CLI trama em Python, que gera o esqueleto do projeto a partir de um briefing, gera o plano a partir da especificação aprovada, registra e confere aprovações por hash e autor, mantém um quadro Kanban e valida os contratos por JSON Schema. Escrevi as skills de planejamento, regras, arquitetura, revisão, aprovação e quadro. Cada produto ganha dois repositórios: o do processo, com especificações e aprovações, e o do código.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['[Como transformar regras de governança em verificações automáticas, para que o agente não pule etapas.]'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['Coding agents write fast, but without a process the output is hard to review. Trama turns that flow into a path with three gates: nothing becomes code before the spec, the plan and the pull request are approved.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['I built the trama CLI in Python. It scaffolds a project from a briefing, generates a plan from an approved spec, records and verifies approvals by hash and author, keeps a Kanban board and validates contracts with JSON Schema. I wrote the planning, rules, architecture, review, approval and board skills. Each product gets two repositories: one for the process (specs and approvals) and one for the code.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['[How to turn governance rules into automated checks so the agent can\'t skip steps.]'] },
    ],
  },
};

export default project;
