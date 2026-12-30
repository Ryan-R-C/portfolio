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
      pt: 'Visão geral do TCC: a revisão sistemática (strings de busca, triagem PRISMA, extração de dados), a ferramenta de avaliação heurística com seus analisadores e o resumo do relatório de exemplo, com score de 71,4%, 10 de 14 heurísticas cumpridas e classificação Regular.',
      en: 'Thesis overview: the systematic review (search strings, PRISMA screening, data extraction), the heuristic evaluation tool with its analyzers and the summary of the sample report, with a 71.4% score, 10 of 14 heuristics met and a Fair rating.',
    },
  },
  gallery: [
    {
      src: '/projects/avaliacao-de-gamificacao/ferramenta.png',
      caption: { pt: 'Como a ferramenta avalia', en: 'How the tool evaluates' },
      alt: {
        pt: 'Fluxo da ferramenta: os arquivos da plataforma passam por quatro analisadores com 27 heurísticas, um scorecard ponderado classifica o resultado de Excelente a Precisa de melhorias, e o relatório sai em HTML, JSON, Markdown ou CSV.',
        en: 'Tool flow: the platform files go through four analyzers with 27 heuristics, a weighted scorecard rates the result from Excelente (excellent) to Precisa de melhorias (needs improvement), and the report comes out as HTML, JSON, Markdown or CSV.',
      },
    },
    {
      src: '/projects/avaliacao-de-gamificacao/prisma.png',
      caption: { pt: 'Protocolo PRISMA', en: 'PRISMA protocol' },
      alt: {
        pt: 'Protocolo da revisão sistemática: cinco bases de busca, as etapas de identificação, remoção de duplicatas, triagem, elegibilidade e inclusão, e os critérios de inclusão e exclusão.',
        en: 'Systematic review protocol: five search databases, the identification, deduplication, screening, eligibility and inclusion steps, and the inclusion and exclusion criteria.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['TCC que combina uma revisão sistemática da literatura, no protocolo PRISMA, com a avaliação heurística de plataformas de ensino que usam elementos de jogo, como pontos, níveis e medalhas.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Desenvolvi uma ferramenta de linha de comando que lê os arquivos da plataforma, aplica 14 critérios e entrega um relatório com nota, classificação e recomendações. Os critérios cobrem quatro áreas: acessibilidade, pelas diretrizes internacionais WCAG 2.1; usabilidade, pelas heurísticas de Nielsen; gamificação; e Desenho Universal para a Aprendizagem, que verifica se o conteúdo funciona para alunos com necessidades diferentes.'] },
      { id: 'decisoes-tecnicas', heading: 'Decisões técnicas', body: ['Uma avaliação heurística feita à mão depende de quem avalia e é difícil de repetir. Transformei cada critério numa verificação automática que registra a evidência encontrada, a gravidade e o que fazer, para que a avaliação seja repetível e auditável.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['A thesis that combines a systematic literature review, following the PRISMA protocol, with a heuristic evaluation of learning platforms that use game elements, such as points, levels and badges.'] },
      { id: 'what-i-did', heading: 'What I did', body: ["I built a command-line tool that reads the platform's files, applies 14 criteria and delivers a report with a score, a rating and recommendations. The criteria cover four areas: accessibility, under the international WCAG 2.1 guidelines; usability, under Nielsen's heuristics; gamification; and Universal Design for Learning, which checks whether content works for students with different needs."] },
      { id: 'technical-decisions', heading: 'Technical decisions', body: ['A manual heuristic evaluation depends on who does it and is hard to repeat. I turned each criterion into an automated check that records the evidence found, how serious it is and what to do, so the evaluation is repeatable and auditable.'] },
    ],
  },
};

export default project;
