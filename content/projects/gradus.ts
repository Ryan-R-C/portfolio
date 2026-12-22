import type { Project } from '../types';

const project: Project = {
  slug: 'gradus',
  cover: 'browser',
  title: { pt: 'Gradus', en: 'Gradus' },
  type: { pt: 'Projeto pessoal · Em construção', en: 'Personal project · In progress' },
  summary: {
    pt: 'Plano de carreira com IA em que nenhuma competência é atribuída sem evidência no currículo ou na conversa.',
    en: 'An AI career planner where no skill is assigned without evidence from the résumé or the conversation.',
  },
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Claude Code'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/gradus-ai-career-planner' }],
  coverImage: {
    src: '/projects/gradus/cover.png',
    alt: {
      pt: 'Diagrama das quatro etapas do Gradus: currículo e perfil com competências e o trecho que as sustenta, objetivo com a matriz de competências do alvo, lacunas e entrevista, e plano de 90 dias com ajustes no currículo, provas a construir e trilha de estudo.',
      en: 'Diagram of Gradus\'s four stages: résumé and profile with skills and the excerpt that supports them, goal with the target skills matrix, gaps and interview, and a 90-day plan with résumé fixes, proofs to build and a study track.',
    },
  },
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['A pessoa envia o currículo, conta como se vê e diz aonde quer chegar. O Gradus devolve um plano de 90 dias, e cada lacuna vira uma ação: ajuste no currículo, prova a construir ou trilha de estudo.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Escrevi a especificação com 94 regras numeradas e um plano de 14 etapas antes do código. O desenvolvimento é conduzido por agentes: cada tarefa vira um PR com testes que citam a regra implementada, e o CI confere testes, lint, tipos e os contratos da Clean Architecture.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['[Ainda em andamento.]'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['You send your résumé, describe how you see yourself and say where you want to go. Gradus returns a 90-day plan, and each gap becomes an action: a résumé fix, a proof to build or a study track.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['I wrote a spec with 94 numbered rules and a 14-stage plan before any code. Development is agent-driven: each task becomes a PR with tests that cite the rule they implement, and CI checks tests, lint, types and the Clean Architecture contracts.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['[In progress.]'] },
    ],
  },
};

export default project;
