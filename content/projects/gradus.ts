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
  gallery: [
    {
      src: '/projects/gradus/classificacao.png',
      caption: { pt: 'Lacuna vira ação', en: 'Gap becomes action' },
      alt: {
        pt: 'Árvore de decisão da RN-510: se a pessoa pulou, a lacuna fica a confirmar; com exemplo válido e nível suficiente vira ajuste no currículo; sem nível suficiente ou sem conhecimento vira trilha de estudo; se diz que conhece sem exemplo, vira prova a construir.',
        en: 'RN-510 decision tree: if the person skipped, the gap is to confirm; with a valid example and enough level it becomes a résumé fix; without enough level or knowledge it becomes a study track; if they claim to know it without an example, a proof to build.',
      },
    },
    {
      src: '/projects/gradus/camadas.png',
      caption: { pt: 'Camadas e contratos', en: 'Layers and contracts' },
      alt: {
        pt: 'Camadas do backend (api, use_cases, adapters, ports e domain) com as importações permitidas e os quatro contratos que o import-linter confere no CI; api e use_cases ainda em construção.',
        en: 'Backend layers (api, use_cases, adapters, ports and domain) with the allowed imports and the four contracts import-linter checks in CI; api and use_cases still being built.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Ferramentas de carreira com IA tendem a elogiar e a inventar habilidades. Para um plano ter valor, cada competência atribuída precisa apontar o trecho do currículo ou da conversa que a comprova.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Defini o produto, as 94 regras que ele segue e o plano de 14 etapas, e reviso cada entrega. O código é escrito por agentes de IA e só entra depois de passar pelos testes automáticos e pelas verificações de arquitetura. Antes de qualquer texto chegar ao modelo de linguagem, o Presidio e o spaCy, bibliotecas que reconhecem nomes e contatos, removem os dados pessoais. O modelo só extrai informações e escreve, e as lacunas, as prioridades e as horas de estudo saem de regras fixas, com base em matrizes de competências ligadas aos catálogos oficiais de profissões: a ESCO, na Europa, e a CBO, no Brasil.'] },
      { id: 'decisoes-tecnicas', heading: 'Decisões técnicas', body: ['Separei o que a IA propõe do que o código decide. Com as mesmas entradas, o plano sai sempre igual, e uma evidência só vale se for um trecho literal do texto da pessoa, conferido pelo código.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['AI career tools tend to flatter and to make up skills. For a plan to be worth anything, every skill it assigns has to point to the part of the résumé or the conversation that proves it.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['I defined the product, the 94 rules it follows and the 14-stage plan, and I review every delivery. The code is written by AI agents and only goes in after passing the automated tests and the architecture checks. Before any text reaches the language model, Presidio and spaCy, libraries that recognize names and contact details, remove personal data. The model only extracts information and writes, while gaps, priorities and study hours come from fixed rules, based on skill matrices tied to official occupation catalogs: ESCO in Europe and CBO in Brazil.'] },
      { id: 'technical-decisions', heading: 'Technical decisions', body: ["I separated what the AI proposes from what the code decides. With the same inputs the plan always comes out the same, and evidence only counts if it's a literal excerpt of the person's text, checked by the code."] },
    ],
  },
};

export default project;
