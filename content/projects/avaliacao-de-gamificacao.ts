import type { Project } from '../types';

const project: Project = {
  slug: 'avaliacao-de-gamificacao',
  cover: 'browser',
  title: { pt: 'Avaliação de Gamificação', en: 'Gamification Evaluation' },
  type: { pt: 'TCC · Pesquisa', en: 'Thesis · Research' },
  summary: {
    pt: 'Ferramenta e revisão sistemática para avaliar estratégias de gamificação em plataformas de ensino de computação.',
    en: 'A tool and a systematic review for evaluating gamification strategies in computing education platforms.',
  },
  stack: ['Python', 'Playwright', 'BeautifulSoup', 'pandas'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/tcc-gamificacao' }],
  coverImage: {
    src: '/projects/avaliacao-de-gamificacao/cover.png',
    alt: {
      pt: 'Relatório de avaliação heurística gerado pela ferramenta sobre a plataforma de exemplo: score geral de 71,4%, 10 de 14 heurísticas cumpridas, classificação Regular e a tabela com heurística, categoria, severidade, status, evidências e recomendações.',
      en: 'Heuristic evaluation report produced by the tool for the sample platform: 71.4% overall score, 10 of 14 heuristics met, a Regular rating and a table with heuristic, category, severity, status, evidence and recommendations.',
    },
  },
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Trabalho de conclusão de curso que combina uma revisão sistemática no protocolo PRISMA com uma avaliação heurística de plataformas.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Uma ferramenta de linha de comando que avalia uma plataforma com quatro analisadores (acessibilidade pela WCAG 2.1, usabilidade pelas heurísticas de Nielsen, gamificação e conteúdo pelo Desenho Universal para a Aprendizagem) e gera um relatório em HTML com recomendações.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['[Ainda em andamento.]'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['A thesis combining a PRISMA systematic review with a heuristic evaluation of platforms.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['A command-line tool that evaluates a platform with four analyzers (WCAG 2.1 accessibility, Nielsen usability heuristics, gamification, and content under Universal Design for Learning) and produces an HTML report with recommendations.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['[In progress.]'] },
    ],
  },
};

export default project;
