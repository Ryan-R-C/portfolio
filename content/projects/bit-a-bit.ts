import type { Project } from '../types';

const project: Project = {
  slug: 'bit-a-bit',
  cover: 'browser',
  title: { pt: 'Bit a Bit', en: 'Bit a Bit' },
  type: { pt: 'TCC 2.0 · Mobile e web', en: 'Thesis 2.0 · Mobile and web' },
  summary: {
    pt: 'Versão nova do app de ensino de computação do meu TCC, reescrita em Flutter para funcionar offline em celulares simples de escola pública.',
    en: 'A new version of my thesis app for teaching computing, rewritten in Flutter to work offline on basic public-school phones.',
  },
  stack: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'PostgreSQL', 'Figma'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/bit-a-bit-digital-inclusion' }],
  coverImage: {
    src: '/projects/bit-a-bit/cover.png',
    alt: {
      pt: 'Componentes do design system em dois painéis, tema claro e tema escuro: cards de lição disponível, concluída e bloqueada, barras de progresso do módulo, barra de navegação, opções de resposta com os estados Certo e Ainda não e painéis de feedback.',
      en: 'Design system components in two panels, light and dark theme: lesson cards (available, completed and locked), module progress bars, a navigation bar, answer options with the Certo (right) and Ainda não (not yet) states and feedback panels.',
    },
  },
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['O app original foi usado por alunos do ensino médio em Porto Feliz/SP. A nova versão mantém o propósito e o conteúdo e foi pensada para o pior cenário da escola pública: celular Android de entrada, computador antigo e internet que cai.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Clean Architecture por funcionalidade, com o domínio em Dart puro e cobertura mínima de 90% no CI. O conteúdo das lições é dado versionado, separado do código, e baixa por módulo para uso offline. O design system espelha os tokens do Figma, com teste de contraste e de daltonismo. Como os alunos têm de 15 a 17 anos, a entrada é por código da turma e apelido, sem e-mail nem foto, seguindo o ECA Digital e a LGPD.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['[Como acessibilidade e privacidade de menores mudam a arquitetura desde o primeiro dia.]'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['The original app was used by high school students in Porto Feliz, Brazil. The new version keeps the purpose and the content and is designed for the worst public-school case: an entry-level Android phone, an old lab computer and an unreliable connection.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['Feature-based Clean Architecture, with the domain in pure Dart and a 90% coverage floor in CI. Lesson content is versioned data, separate from the code, downloaded per module for offline use. The design system mirrors the Figma tokens, with contrast and color-blindness tests. Since students are 15 to 17, they join with a class code and a nickname, with no email or photo, following Brazil\'s child online-safety law and LGPD.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['[How accessibility and minors\' privacy shape the architecture from day one.]'] },
    ],
  },
};

export default project;
