import type { Project } from '../types';

const project: Project = {
  slug: 'ensino-de-computacao',
  cover: 'browser',
  title: { pt: 'Ensino de Computação para Jovens', en: 'Computer Education for Teens' },
  type: { pt: 'TCC · Full stack', en: 'Thesis · Full stack' },
  summary: {
    pt: 'Plataforma gamificada que ensina fundamentos de computação para jovens.',
    en: 'Gamified platform that teaches computing fundamentals to teens.',
  },
  stack: ['React', 'Node.js', 'Express', 'MongoDB'],
  links: [
    { kind: 'github', href: 'https://github.com/Ryan-R-C/computer-education-for-teenagers-app', label: { pt: 'GitHub · front-end', en: 'GitHub · front end' } },
    { kind: 'github', href: 'https://github.com/Ryan-R-C/computer-education-backend', label: { pt: 'GitHub · back-end', en: 'GitHub · back end' } },
  ],
  coverImage: {
    src: '/projects/ensino-de-computacao/cover.png',
    alt: {
      pt: 'Quatro telas do app em celulares sobre fundo azul: boas-vindas com o mascote robô, trilhas de História da Computação, da Internet e Arquitetura de Computadores, um quiz e a correção de uma resposta sobre o ENIAC.',
      en: 'Four app screens on phones over a blue background: welcome with the robot mascot, tracks on History of Computing, the Internet and Computer Architecture, a quiz and the answer feedback for a question about ENIAC.',
    },
  },
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Começou como meu TCC em Engenharia de Software. Usa gamificação para ensinar história da computação, história da internet e arquitetura de computadores a jovens.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Front-end em React, back-end em Node.js com Express e banco MongoDB. A plataforma foi aplicada com alunos do ensino médio da Escola Monsenhor Seckler, em Porto Feliz/SP.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['Como a gamificação muda o engajamento num produto educacional.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['It started as my Software Engineering thesis. It uses gamification to teach teens the history of computing, the history of the internet and computer architecture.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['React front end, Node.js and Express back end, MongoDB database. The platform was used with high school students at Escola Monsenhor Seckler, in Porto Feliz, Brazil.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['How gamification changes engagement in an educational product.'] },
    ],
  },
};

export default project;
