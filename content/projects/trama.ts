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
  gallery: [
    {
      src: '/projects/trama/pipeline.png',
      caption: { pt: 'Do briefing ao merge', en: 'From briefing to merge' },
      alt: {
        pt: 'Fluxo do Trama: briefing, entrevista, regras e arquitetura, portão 1 (trama approve spec), plano e quadro, portão 2 (trama approve plan), implementação com um branch por tarefa, revisão, pull request, portão 3 (trama approve pr) e merge feito por uma pessoa.',
        en: 'Trama flow: briefing, interview, rules and architecture, gate 1 (trama approve spec), plan and board, gate 2 (trama approve plan), implementation with one branch per task, review, pull request, gate 3 (trama approve pr) and a merge done by a person.',
      },
    },
    {
      src: '/projects/trama/plugin.png',
      caption: { pt: 'O que o plugin instala', en: 'What the plugin installs' },
      alt: {
        pt: 'Hooks do plugin trama-agent: início da sessão carrega a skill using-trama; scope_guard antes de editar; secrets_guard antes de ler, editar ou rodar comandos; formatter depois de editar; final_check no fim do turno. Ao lado, os cinco subagentes e as doze skills.',
        en: 'Hooks of the trama-agent plugin: session start loads the using-trama skill; scope_guard before edits; secrets_guard before reads, edits or commands; formatter after edits; final_check at the end of the turn. Beside them, the five subagents and the twelve skills.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Agentes de IA programam rápido, mas sem um processo o resultado fica difícil de revisar e de confiar. Faltava um jeito de deixar o agente trabalhar sozinho sem abrir mão do controle humano sobre o que entra no código.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Criei o Trama, um plugin para o Claude Code, desenvolvi o código e reviso cada entrega. Nenhum código é escrito antes de uma pessoa aprovar a especificação, o plano e o pull request, e uma ferramenta em Python guarda cada aprovação com o hash do documento, uma espécie de impressão digital que denuncia qualquer alteração feita depois. Guardas automáticas, os hooks, param o agente quando ele sai do escopo, expõe uma senha ou tenta aprovar o próprio trabalho, e subagentes especializados planejam, programam e revisam arquitetura e segurança em paralelo. Hoje o Trama conduz o desenvolvimento de cinco dos meus outros projetos.'] },
      { id: 'decisoes-tecnicas', heading: 'Decisões técnicas', body: ['Uma regra só vale se o código a confere. Por isso a aprovação é sempre digitada pela pessoa no próprio terminal, a sessão do agente não tem permissão para aprovar, e um comando que recebe uma entrada inválida para com erro em vez de seguir adiante.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['AI agents write code fast, but without a process the result is hard to review and to trust. What was missing was a way to let the agent work on its own without giving up human control over what goes into the code.'] },
      { id: 'what-i-did', heading: 'What I did', body: ["I built Trama, a plugin for Claude Code, wrote the code and review every delivery. No code is written until a person approves the spec, the plan and the pull request, and a Python tool stores each approval with the document's hash, a kind of fingerprint that reveals any later change. Automatic guards called hooks stop the agent when it goes out of scope, exposes a password or tries to approve its own work, and specialized subagents plan, code and review architecture and security in parallel. Today Trama drives the development of five of my other projects."] },
      { id: 'technical-decisions', heading: 'Technical decisions', body: ["A rule only counts if the code enforces it. That's why approvals are always typed by a person in their own terminal, the agent's session has no permission to approve, and a command that gets invalid input stops with an error instead of carrying on."] },
    ],
  },
};

export default project;
