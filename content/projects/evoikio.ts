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
  gallery: [
    {
      src: '/projects/evoikio/identidade-visual.png',
      caption: { pt: 'Identidade visual', en: 'Visual identity' },
      alt: {
        pt: 'Identidade visual do Evóikio: logotipo com o símbolo de cubos azuis, duas variações do símbolo e paleta de nove cores, do azul-marinho #01013C ao branco.',
        en: 'Evóikio visual identity: logo with the blue cube symbol, two symbol variations and a nine-color palette from navy #01013C to white.',
      },
    },
    {
      src: '/projects/evoikio/fluxo-navegacao.png',
      caption: { pt: 'Fluxo de navegação', en: 'Navigation flow' },
      alt: {
        pt: 'Fluxo de navegação em onze telas: login, recuperação de senha, início, minha conta, resultados de busca, mapa, anúncio de imóvel, lista de conversas, chat e favoritos.',
        en: 'Navigation flow across eleven screens: login, password recovery, home, my account, search results, map, property listing, conversation list, chat and favorites.',
      },
    },
    {
      src: '/projects/evoikio/style-guide.png',
      caption: { pt: 'Guia de estilo', en: 'Style guide' },
      alt: {
        pt: 'Guia de estilo: paleta de cores com os códigos, tipografia Poppins, conjunto de ícones e botões.',
        en: 'Style guide: color palette with hex codes, Poppins typography, an icon set and buttons.',
      },
    },
    {
      src: '/projects/evoikio/componentes.png',
      caption: { pt: 'Componentes', en: 'Components' },
      alt: {
        pt: 'Biblioteca de componentes: variações do card de imóvel, barras de navegação inferior, botões de ação, campo de formulário e destaques de destino.',
        en: 'Component library: property card variations, bottom navigation bars, action buttons, a form field and destination highlights.',
      },
    },
    {
      src: '/projects/evoikio/exploracoes-cards.png',
      caption: { pt: 'Exploração do card de anúncio', en: 'Listing card explorations' },
      alt: {
        pt: 'Onze variações do card de anúncio “Sobrado em Pinheiros”, testando a posição do preço, dos ícones e das ações.',
        en: 'Eleven variations of the “Sobrado em Pinheiros” listing card, testing where the price, icons and actions go.',
      },
    },
    {
      src: '/projects/evoikio/mockup-login-chat.png',
      caption: { pt: 'Login e chat', en: 'Login and chat' },
      alt: {
        pt: 'Mockup em dois celulares: tela de login e conversa entre interessado e locador para marcar uma visita ao sobrado.',
        en: 'Two-phone mockup: the login screen and a chat between a prospective tenant and the landlord to book a visit to the townhouse.',
      },
    },
    {
      src: '/projects/evoikio/mockup-produto-inicio.png',
      caption: { pt: 'Anúncio e início', en: 'Listing and home' },
      alt: {
        pt: 'Mockup em dois celulares: anúncio do sobrado com preço, descrição e imóveis relacionados, e a tela inicial com busca e destinos em destaque.',
        en: 'Two-phone mockup: the townhouse listing with price, description and related properties, and the home screen with search and featured destinations.',
      },
    },
    {
      src: '/projects/evoikio/mockup-resultados-mapa.png',
      caption: { pt: 'Resultados e mapa', en: 'Results and map' },
      alt: {
        pt: 'Mockup em três celulares: resultados da busca, detalhe do anúncio e mapa com opções de salvar, iniciar e ver rotas.',
        en: 'Three-phone mockup: search results, listing detail and a map with save, start and route options.',
      },
    },
  ],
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
