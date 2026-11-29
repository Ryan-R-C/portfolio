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
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/computer-education-for-teenagers-app' }],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Começou como meu TCC em Engenharia de Software. Usa gamificação para ensinar história da computação, história da internet e arquitetura de computadores a jovens.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Front-end em React, back-end em Node.js com Express e banco MongoDB.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['Como a gamificação muda o engajamento num produto educacional.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['It started as my Software Engineering thesis. It uses gamification to teach teens the history of computing, the history of the internet and computer architecture.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['React front end, Node.js and Express back end, MongoDB database.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['How gamification changes engagement in an educational product.'] },
    ],
  },
};

export default project;
