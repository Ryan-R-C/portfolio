import type { Project } from '../types';

const project: Project = {
  slug: 'barbearia-do-parra',
  cover: 'browser',
  title: { pt: 'Barbearia do Parra', en: "Parra's Barbershop" },
  type: { pt: 'Freelance · Web', en: 'Freelance · Web' },
  summary: {
    pt: 'Site do meu primeiro cliente freelance, com HTML semântico e slider feito do zero.',
    en: 'Site for my first freelance client, with semantic HTML and a hand-built slider.',
  },
  stack: ['HTML', 'CSS', 'JavaScript'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/Barbershop-Client' }],
  coverImage: {
    src: '/projects/barbearia-do-parra/cover.png',
    alt: {
      pt: 'Página inicial do site da Barbearia do Parra, com o título “Um lugar de homem com estilo” e o menu com agendamento.',
      en: "Home page of Parra's Barbershop site, with the headline “Um lugar de homem com estilo” and a booking menu.",
    },
  },
  gallery: [
    {
      src: '/projects/barbearia-do-parra/screen.png',
      alt: {
        pt: 'Topo do site em tela cheia: menu com Sobre, Preços, Mural, Agendar, Facebook e Instagram.',
        en: 'Full-width top of the site: menu with About, Prices, Wall, Booking, Facebook and Instagram.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Meu primeiro cliente como freelancer.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Site com HTML semântico e metodologia BEM, pensando em SEO e responsividade; slider inferior feito do zero em JavaScript, sem Bootstrap.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['Construir componentes sem biblioteca dá controle e aprendizado que um pronto não daria.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['My first client as a freelancer.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['A site with semantic HTML and BEM, built with SEO and responsiveness in mind; the bottom slider was hand-built in JavaScript, without Bootstrap.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['Building components without a library gives control and learning that a ready-made one would not.'] },
    ],
  },
};

export default project;
