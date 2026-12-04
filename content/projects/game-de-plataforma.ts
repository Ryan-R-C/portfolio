import type { Project } from '../types';

const project: Project = {
  slug: 'game-de-plataforma',
  cover: 'browser',
  title: { pt: 'Game de Plataforma', en: 'Platform Game' },
  type: { pt: 'Estudo · Jogo', en: 'Study · Game' },
  summary: {
    pt: 'Jogo de plataforma feito do zero em JavaScript puro e canvas, inspirado em Super Mario World.',
    en: 'Platformer built from scratch in plain JavaScript and canvas, inspired by Super Mario World.',
  },
  stack: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/Plataformer-js-game' }],
  coverImage: {
    src: '/projects/game-de-plataforma/cover.png',
    alt: {
      pt: 'Fase do jogo: personagem astronauta pulando sobre plataformas num cenário verde e azul.',
      en: 'Game level: an astronaut character jumping across platforms in a green and blue scene.',
    },
  },
  gallery: [
    {
      src: '/projects/game-de-plataforma/screen.png',
      alt: {
        pt: 'Cena do jogo em tela cheia, com o personagem no alto de uma plataforma.',
        en: 'Full-screen game scene with the character on top of a platform.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Jogo de plataforma feito do zero, sem frameworks nem bibliotecas.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Personagem que anda e pula; a fase reinicia ao ser concluída ou quando o jogador cai. Renderização em canvas e entidades como objetos reutilizáveis. Estudei as mecânicas de Super Mario World por engenharia reversa.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['Organizar e manter legível um código de jogo sem framework.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['A platformer built from scratch, with no frameworks or libraries.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['A character that walks and jumps; the level restarts when completed or when the player falls. Canvas rendering and entities as reusable objects. I reverse-engineered Super Mario World mechanics to study them.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['Keeping game code organized and readable without a framework.'] },
    ],
  },
};

export default project;
