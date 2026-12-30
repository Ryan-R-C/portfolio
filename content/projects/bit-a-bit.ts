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
      { id: 'contexto', heading: 'Contexto', body: ['O app original foi usado por alunos do ensino médio em Porto Feliz/SP. A nova versão mantém o conteúdo e foi pensada para o pior cenário da escola pública: celular Android de entrada, computador antigo e internet que cai.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Criei o produto, desenvolvi o código e revisei cada etapa. Usei Flutter para ter um só código no Android e no navegador, e um banco de dados dentro do próprio aparelho para o app funcionar offline. As lições são baixadas por módulo e conferidas com SHA-256, uma verificação que percebe se o arquivo chegou corrompido. No servidor, o Supabase guarda no próprio banco de dados as regras de quem pode ver o quê, com testes automáticos. A narração das lições é feita com uma voz sintética de código aberto, o Piper, e uma pessoa ouve cada áudio antes de ele entrar no app.'] },
      { id: 'decisoes-tecnicas', heading: 'Decisões técnicas', body: ['Como os alunos têm de 15 a 17 anos, a privacidade veio antes de qualquer recurso: eles entram só com o código da turma e um apelido, sem e-mail nem foto, seguindo o ECA Digital e a LGPD. Acessibilidade também é requisito, com testes de contraste e de daltonismo que rodam a cada mudança.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['The original app was used by high school students in Porto Feliz, Brazil. The new version keeps the content and is designed for the worst public-school case: an entry-level Android phone, an old lab computer and a connection that keeps dropping.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['I created the product, wrote the code and reviewed every stage. I used Flutter to have a single codebase for Android and the browser, and a database inside the phone itself so the app works offline. Lessons are downloaded per module and checked with SHA-256, a verification that spots a file that arrived corrupted. On the server, Supabase keeps the rules on who can see what inside the database itself, with automated tests. Lesson narration uses an open-source synthetic voice, Piper, and a person listens to every audio before it goes into the app.'] },
      { id: 'technical-decisions', heading: 'Technical decisions', body: ["Since the students are 15 to 17, privacy came before any feature: they join with just a class code and a nickname, with no email or photo, following Brazil's child online-safety law and LGPD. Accessibility is a requirement too, with contrast and color-blindness tests that run on every change."] },
    ],
  },
};

export default project;
