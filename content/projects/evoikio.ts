import type { Project } from '../types';

const project: Project = {
  slug: 'evoikio',
  cover: 'phone',
  title: { pt: 'Evóikio', en: 'Evóikio' },
  type: { pt: 'Acadêmico · Design', en: 'Academic · Design' },
  summary: {
    pt: 'Protótipo de app imobiliário centrado na experiência, com chat entre locador e inquilino.',
    en: 'Real estate app prototype built around UX, with landlord–tenant chat.',
  },
  stack: ['Figma'],
  links: [{ kind: 'figma', href: 'https://www.figma.com/design/Y8U4wxI6CvaAF3RtdSdvPQ/Prot%C3%B3tipo-Ev%C3%B3ikio?node-id=0-1' }],
  coverImage: {
    src: '/projects/evoikio/cover.png',
    alt: {
      pt: 'Telas do protótipo do Evóikio em celulares inclinados sobre fundo azul-marinho: login, busca de imóveis em São Paulo, mapa, destinos em destaque e o anúncio de um sobrado em Pinheiros.',
      en: 'Evóikio prototype screens on tilted phones over a navy background: login, property search in São Paulo, a map, featured destinations and a listing for a townhouse in Pinheiros.',
    },
  },
  gallerySlots: 3,
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Trabalho da disciplina de Projeto de Sistemas na graduação: protótipos de baixa e média fidelidade de um app de compra, venda e aluguel de imóveis.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Mapeei telas e fluxos a partir da experiência do usuário; criei um chat interno entre locador e inquilino, avaliações, comentários e compartilhamento de anúncios; prototipei no Figma da baixa à alta fidelidade. Nota máxima.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['Em 2023, depois de um curso de UI Design, revisei espaçamento, tipografia, paleta e componentes, mantendo a identidade original.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['A Systems Design course project at university: low- and mid-fidelity prototypes of an app to buy, sell and rent property.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['I mapped screens and flows from the user experience; designed in-app chat between landlord and tenant, ratings, comments and listing sharing; and prototyped in Figma from low to high fidelity. Top grade.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['In 2023, after a UI Design course, I revisited spacing, typography, palette and components while keeping the original identity.'] },
    ],
  },
};

export default project;
